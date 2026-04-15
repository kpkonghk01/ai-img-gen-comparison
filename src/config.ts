import dotenv from "dotenv";
dotenv.config();

// Wan 2.7
export const WAN_API_KEY = process.env.WAN_API_KEY || "";
export const WAN_API_URL =
  "https://dashscope-intl.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation";

// Gemini
export const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";

export const RESULTS_DIR = "./images/results";
