import { testCases } from "./testCasesSC.js";
import type { TestCase } from "./testCasesSC.js";
import fs from "fs";
import path from "path";
import { RESULTS_DIR } from "./config.js";

import { GoogleGenAI } from "@google/genai";
import * as fsPromise from "fs/promises";
import { GEMINI_API_KEY } from "./config.js";

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

import { WAN_API_KEY, WAN_API_URL } from "./config.js";

// MessageContent type covers both text and image for Wan
type MessageContent = { text: string } | { image: string };

async function generateImageWithWan(
  tc: TestCase,
  idx: number,
): Promise<Buffer> {
  let content: MessageContent[] = [{ text: tc.prompt }];
  if (tc.type === "img2img") {
    const imgRaw = await fsPromise.readFile(tc.inputImagePath);
    const b64 = imgRaw.toString("base64");
    content.push({ image: `data:image/webp;base64,${b64}` });
  }
  const payload = {
    model: "wan2.7-image-pro",
    input: {
      messages: [
        {
          role: "user",
          content,
        },
      ],
    },
    parameters: {
      size: "2K",
      n: 1,
      enable_sequential: false,
    },
  };

  const resp = await fetch(WAN_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${WAN_API_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  if (!resp.ok) {
    const errMsg = await resp.text();
    throw new Error(`Wan API HTTP error ${resp.status}: ${errMsg}`);
  }
  const data = await resp.json();

  // Drill down to output.choices[0].message.content[0].image
  try {
    const imgUrl = data?.output?.choices?.[0]?.message?.content?.[0]?.image;
    if (!imgUrl) throw new Error("No image field in response");
    const imgResp = await fetch(imgUrl);
    if (!imgResp.ok)
      throw new Error(`Image download failed: ${imgResp.status}`);
    const arrayBuffer = await imgResp.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (err) {
    throw new Error(`Wan API response error: ${JSON.stringify(data)}`);
  }
}

// Fix Gemini - add safe optional chaining and type guard
async function generateImageWithGemini(
  tc: TestCase,
  idx: number,
): Promise<Buffer> {
  let contents;
  if (tc.type === "text2img") {
    contents = tc.prompt;
  } else if (tc.type === "img2img") {
    const image = await fsPromise.readFile(tc.inputImagePath);
    const base64Image = image.toString("base64");
    contents = [
      { text: tc.prompt },
      {
        inlineData: {
          mimeType: "image/webp",
          data: base64Image,
        },
      },
    ];
  } else {
    throw new Error("Unknown test case type");
  }
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    contents,
  });
  const candidates = response?.candidates?.[0];
  const parts = candidates?.content?.parts;
  if (Array.isArray(parts)) {
    for (const part of parts) {
      if (part.inlineData && typeof part.inlineData.data === "string") {
        return Buffer.from(part.inlineData.data, "base64");
      }
    }
  }
  throw new Error("No image found in Gemini response");
}

async function saveResultImage(
  buffer: Buffer,
  testIdx: number,
  model: string,
  type: string,
) {
  const filename = `${String(testIdx).padStart(2, "0")}_${model}_${type}.webp`;
  const outDir = RESULTS_DIR;
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  const filePath = path.join(outDir, filename);
  fs.writeFileSync(filePath, buffer);
  return filePath;
}

async function main() {
  for (let i = 0; i < testCases.length; ++i) {
    const tc = testCases[i]!;
    console.log(
      `Running test ${i + 1} / ${testCases.length}: ${tc.prompt.slice(0, 60)}...`,
    );

    // Gemini
    try {
      const geminiResult = await generateImageWithGemini(tc, i);
      await saveResultImage(geminiResult, i, "gemini", tc.type);
    } catch (e) {
      console.error(`Gemini failed for test #${i}:`, e);
    }

    // Wan 2.7
    try {
      const wanResult = await generateImageWithWan(tc, i);
      await saveResultImage(wanResult, i, "wan27", tc.type);
    } catch (e) {
      console.error(`Wan 2.7 failed for test #${i}:`, e);
    }
  }
  console.log("All tests complete.");
}

main().catch(console.error);
