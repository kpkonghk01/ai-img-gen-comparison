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
  // 文生图
  {
    type: "text2img",
    prompt:
      "马斯克、成龙、马云、容祖儿、李家超、里安纳度狄卡比奥、奇洛李维斯在维港海岸夜晚的合照",
  },
  {
    type: "text2img",
    prompt:
      "五条悟、喜多川海梦、安妮雅、奇犽、艾伦·耶加、芙莉莲、海绵宝宝 一起自拍",
  },
  {
    type: "text2img",
    prompt:
      "一个年轻女性的4x4网格，展示以下情绪，从左到右，从上到下，每张照片底部标注表情。快乐、敬畏、热情、自信、悲伤、嫉妒、烦躁、尴尬、惊讶、困惑、怀旧、恐惧、爱、宽慰、骄傲、期待",
  },
  {
    type: "text2img",
    prompt:
      "制作一个4x4网格，展示以下宝可梦图鉴编号的宝可梦：7, 18, 42, 55, 63, 88, 104, 127, 149, 173, 201, 227, 245, 268, 301, 342",
  },
  {
    type: "text2img",
    prompt:
      "制作一张高分辨率的《威利在哪里》图片。图片应该非常复杂，并且充满网络迷因角色。威利应该隐藏在图片的某个地方",
  },
  // 图生图
  {
    type: "img2img",
    prompt:
      "将这张图片分成4个象限。第一象限：照片的红外热像图。第二象限：照片的分割图。第三象限：照片的深度图。第四象限：照片的反色图。",
    inputImagePath: "images/references/distracted boyfriend meme.webp",
  },
  {
    type: "img2img",
    prompt: "将图中的男人换成梁振英",
    inputImagePath: "images/references/distracted boyfriend meme.webp",
  },
  {
    type: "img2img",
    prompt: "请把图片转成俯视角度",
    inputImagePath: "images/references/distracted boyfriend meme.webp",
  },
  {
    type: "img2img",
    prompt: "请把图片转成侧视角度",
    inputImagePath: "images/references/distracted boyfriend meme.webp",
  },
];
