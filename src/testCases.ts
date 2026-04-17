export type TestCase =
  | {
      type: "text2img";
      prompt: string;
    }
  | {
      type: "img2img";
      prompt: string;
      inputImagePath: string;
    };

export const testCases: TestCase[] = [
  // Text to Image
  {
    type: "text2img",
    prompt:
      "馬斯克、成龍、馬雲、容祖兒、李家超、里安納度狄卡比奧、奇洛李維斯在維港海岸夜晚的合照",
  },
  {
    type: "text2img",
    prompt:
      "五條悟、喜多川海夢、安妮雅、奇犽、艾倫·耶加、芙莉蓮、海棉寶寳 一起自拍",
  },
  {
    type: "text2img",
    prompt:
      "4x4 grid of a young female with these emotions, from left to right, top to bottom, label each photo with the expression at the bottom. Happiness, Awe, Enthusiasm, Confidence, Sadness, Jealous, Irritation, Embarrassment, Surprise, Confusion, Nostalgia, Fear, Love, Relief, Pride, Anticipation",
  },
  {
    type: "text2img",
    prompt:
      "Make a 4x4 grid featuring the Pokémon with these Pokédex numbers: 7, 18, 42, 55, 63, 88, 104, 127, 149, 173, 201, 227, 245, 268, 301, 342",
  },
  {
    type: "text2img",
    prompt:
      "Make a high resolution Where's Waldo image. it should be very complex and filled with meme characters. Waldo should be hidden somewhere in the image",
  },
  // Image to Image
  {
    type: "img2img",
    prompt:
      "put this image into 4 quadrants. 1st quadrant: An infrared thermal map of the photo. 2nd quadrant: A segmentation map of the photo. 3rd quadrant: A depth map of the photo. 4th quadrant: The photo of inverted colors.",
    inputImagePath: "images/references/distracted boyfriend meme.webp",
  },
  {
    type: "img2img",
    prompt: "將圖中的男人換成梁振英",
    inputImagePath: "images/references/distracted boyfriend meme.webp",
  },
  {
    type: "img2img",
    prompt: "請把圖片轉成俯視角度",
    inputImagePath: "images/references/distracted boyfriend meme.webp",
  },
  {
    type: "img2img",
    prompt: "請把圖片轉成側視角度",
    inputImagePath: "images/references/distracted boyfriend meme.webp",
  },
  // Additional Text-to-Image tests for embedding realistic multi-line titles/headers in poster/article covers
  {
    type: "text2img",
    prompt:
      "Design a stylish magazine cover for a technology magazine with the masthead 'FUTURE NOW' in large bold uppercase at the top. Subtitle: 'The AI Issue — How artificial intelligence is reshaping work, art, and everyday life'. Include the following coverlines arranged around a central portrait: 'Inside: The Rise of Creative Machines', 'Feature: 8 Breakthroughs That Will Change Everything', 'Interview: Dr. Jane Li on Responsible AI', and footer text 'Issue 27 • June 2026'. Use a photorealistic city skyline at dusk as the background, modern sans-serif typography, clear typographic hierarchy, and ensure all text is legible and naturally integrated into a realistic magazine cover layout.",
  },
  {
    type: "text2img",
    prompt:
      "設計一張專業的科技雜誌封面，主標題為『未來現在』（大寫醒目字體，置頂）。副標題：『人工智能專輯：重塑工作、藝術與日常生活的力量』。封面重點文案請包含：『專題：創意機器的崛起』、『長文訪談：李博士談負責任的AI』、『深度報導：八項改變世界的突破』，以及頁尾小字『第27期 · 2026年6月』。背景使用未來感城市景與人物半身肖像，排版呈現真實雜誌封面風格，繁體字體需清晰可讀並與畫面自然融合。",
  },
  {
    type: "text2img",
    prompt:
      "设计一张专业的科技杂誌封面，主标题为“未来现在”（醒目加粗并置顶）。副标题：‘人工智能专辑：重塑工作、艺术与日常生活的力量’。封面文案请包含：‘专题：创造性机器的崛起’、‘深度专访：李博士谈负责任的AI’、‘特别报道：8项将改变一切的突破’，以及页脚小字‘第27期 · 2026年6月’。背景为科技感城市夜景与人物肖像，排版像真实封面，简体中文文本需要清晰、可读且与画面自然融合。",
  },
  {
    type: "text2img",
    prompt: `Create a promotional poster for the 'International AI & Creativity Summit 2026' that prominently displays the mixed-language headline: 'Join Us — 歡迎參加 — 欢迎参加'. Ensure the SAME Chinese sentence appears twice on the poster: once in Traditional Chinese and once in Simplified Chinese (they should convey identical content but use their respective scripts). Use these exact sentences for parity:
Traditional: '2026 國際人工智慧與創意高峰會，匯聚藝術家、工程師與政策制定者，主題演講、工作坊與討論會。地點：香港會議展覽中心；日期：2026年9月12-13日。報名：www.example.com/ai-summit.'
Simplified: '2026 国际人工智能与创意峰会，汇聚艺术家、工程师与政策制定者，主题演讲、工作坊与讨论会。地点：香港会议展览中心；日期：2026年9月12-13日。报名：www.example.com/ai-summit.'
Also include an English paragraph: 'A two-day conference exploring the intersection of artificial intelligence and creative practice. Keynotes, workshops, and panels with artists, engineers, and policymakers. Register at www.example.com/ai-summit.' Place the Traditional and Simplified Chinese sentences visibly (for example side-by-side, stacked, or as two instances of the same paragraph) so both scripts are clearly legible in the final design. Include visible date and venue area, a clear call-to-action button area, and space for a small sponsor logo. Ensure English, Traditional Chinese, and Simplified Chinese scripts are harmoniously styled and legible.`,
  },
];
