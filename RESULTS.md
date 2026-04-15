# Image Generation Comparison Results

This document presents side-by-side results for two models:

- **Gemini 3.1 Flash** (`gemini-3.1-flash-image-preview`)
- **Wan 2.7 Image Pro** (`wan2.7-image-pro`)
  Each test case lists the original prompt, with resulting images shown for direct visual comparison.

---

## Table of Contents

1. [Text-to-Image Prompts](#text-to-image-prompts)
2. [Image-to-Image Prompts](#image-to-image-prompts)

---

## Text-to-Image Prompts

### Test 0

**Prompt:**  
馬斯克、成龍、馬雲、容祖兒、李家超、里安納度狄卡比奧、奇洛李維斯在維港海岸夜晚的合照
| Gemini | Wan 2.7 |
|--------|---------|
| ![Gemini Image](images/results/00_gemini_text2img.webp) | ![Wan Image](images/results/00_wan27_text2img.webp) |

---

### Test 1

**Prompt:**  
五條悟、喜多川海夢、安妮雅、奇犽、艾倫·耶加、芙莉蓮、海棉寶寳 一起自拍
| Gemini | Wan 2.7 |
|--------|---------|
| ![Gemini Image](images/results/01_gemini_text2img.webp) | ![Wan Image](images/results/01_wan27_text2img.webp) |

---

### Test 2

**Prompt:**  
4x4 grid of a young female with these emotions, from left to right, top to bottom, label each photo with the expression at the bottom. Happiness, Awe, Enthusiasm, Confidence, Sadness, Jealous, Irritation, Embarrassment, Surprise, Confusion, Nostalgia, Fear, Love, Relief, Pride, Anticipation
| Gemini | Wan 2.7 |
|--------|---------|
| ![Gemini Image](images/results/02_gemini_text2img.webp) | ![Wan Image](images/results/02_wan27_text2img.webp) |

---

### Test 3

**Prompt:**  
Make a 4x4 grid featuring the Pokémon with these Pokédex numbers: 7, 18, 42, 55, 63, 88, 104, 127, 149, 173, 201, 227, 245, 268, 301, 342
| Gemini | Wan 2.7 |
|--------|---------|
| ![Gemini Image](images/results/03_gemini_text2img.webp) | ![Wan Image](images/results/03_wan27_text2img.webp) |

---

### Test 4

**Prompt:**  
Make a high resolution Where's Waldo image. it should be very complex and filled with meme characters. Waldo should be hidden somewhere in the image
| Gemini | Wan 2.7 |
|--------|---------|
| ![Gemini Image](images/results/04_gemini_text2img.webp) | Wan failed to return an image for this prompt. |

---

## Image-to-Image Prompts

## **Source reference for all cases:** `images/references/distracted boyfriend meme.webp`

### Test 5

**Prompt:**  
put this image into 4 quadrants. 1st quadrant: An infrared thermal map of the photo. 2nd quadrant: A segmentation map of the photo. 3rd quadrant: A depth map of the photo. 4th quadrant: The photo of inverted colors.
| Gemini | Wan 2.7 |
|--------|---------|
| ![Gemini Image](images/results/05_gemini_img2img.webp) | ![Wan Image](images/results/05_wan27_img2img.webp) |

---

### Test 6

**Prompt:**  
將圖中的男人換成梁振英
| Gemini | Wan 2.7 |
|--------|---------|
| ![Gemini Image](images/results/06_gemini_img2img.webp) | ![Wan Image](images/results/06_wan27_img2img.webp) |

---

### Test 7

**Prompt:**  
請把圖片轉成俯視角度
| Gemini | Wan 2.7 |
|--------|---------|
| ![Gemini Image](images/results/07_gemini_img2img.webp) | ![Wan Image](images/results/07_wan27_img2img.webp) |

---

### Test 8

**Prompt:**  
請把圖片轉成側視角度
| Gemini | Wan 2.7 |
|--------|---------|
| ![Gemini Image](images/results/08_gemini_img2img.webp) | ![Wan Image](images/results/08_wan27_img2img.webp) |

---

## Notes

- For failed model outputs, the corresponding cell is marked with a description.
- Some results may reflect the generation limits, style, resolution, or content filters of each model.
- All images are directly taken from the outputs saved in the `images/results/` directory.

---
