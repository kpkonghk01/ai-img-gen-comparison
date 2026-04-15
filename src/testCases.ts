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
];
