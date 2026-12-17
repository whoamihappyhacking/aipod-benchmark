// 懒猫微服 AI 算力舱（AGX Thor）自动同步数据集
// 自动同步自: https://lcmdcloud.github.io/model-store/data.json
// 版本: AI Pod v2.3.518 (2026-12-17 16:26:51) · 同步时间: 2026-12-17 10:42:32

const SYNC_META = {
  "appVersion": "2.3.518",
  "appUpdatedAt": "2026-12-17 16:26:51",
  "syncedAt": "2026-12-17 10:42:32",
  "totalThor": 82,
  "sourceUrl": "https://lcmdcloud.github.io/model-store/data.json"
};

const FILTER_TABS = [
  {
    "id": "featured",
    "label": "主流推荐",
    "count": 23
  },
  {
    "id": "llm",
    "label": "大语言模型",
    "count": 27
  },
  {
    "id": "video",
    "label": "视频生成",
    "count": 4
  },
  {
    "id": "image",
    "label": "图像生成",
    "count": 8
  },
  {
    "id": "audio",
    "label": "语音与翻译",
    "count": 28
  },
  {
    "id": "ocr_rag",
    "label": "OCR 与检索",
    "count": 15
  },
  {
    "id": "all",
    "label": "全部模型",
    "count": 82
  }
];

const MODELS = [
  {
    "id": "m-e8368686",
    "group": "llm",
    "featured": true,
    "isNew": true,
    "name": "DeepSeek V4.1 Flash 1214 未审查版 TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "8 并发 544.4 TPS · FP8 + MXFP4",
    "vram": "98G",
    "disk": "≥121.0G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 2.2s · 4× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "14,567",
        "thorNum": 14567.0,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 10.4x"
      },
      "ttft": {
        "thor": "17.7ms",
        "thorNum": 17.7,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 28.2x"
      },
      "decode": {
        "thor": "236.1",
        "thorNum": 236.1,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 3.9x",
        "sub": "8 并发 544.4 TPS"
      }
    },
    "raw": "单流 236.1 TPS（代码 200.5 / Agentic 200.2），8 并发 544.4 TPS（代码 645.8 / JSON 849.9），8K/32K Prefill 12553/14567 TPS，TTFT 17.7ms；纯 CUDA 视觉与视频，1M 上下文；FP8 + MXFP4"
  },
  {
    "id": "m-e37087be",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "DeepSeek V4.1 Flash 1017 未审查版 TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "8 并发 436.5 TPS · FP8 + MXFP4",
    "vram": "104G",
    "disk": "≥123.2G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 2.4s · 4× DGX Spark 约 3.7s · 1× M5 Ultra 约 20.5s",
    "llm": {
      "prefill": {
        "thor": "13,839",
        "thorNum": 13839.0,
        "spark": "~8,800",
        "sparkNum": 8800,
        "m5u": "~1,600",
        "m5uNum": 1600,
        "unit": "TPS",
        "ratio": "快 8.6x"
      },
      "ttft": {
        "thor": "18.6ms",
        "thorNum": 18.6,
        "spark": "~48ms",
        "sparkNum": 48,
        "m5u": "~650ms",
        "m5uNum": 650,
        "unit": "",
        "ratio": "快 34.9x"
      },
      "decode": {
        "thor": "198.8",
        "thorNum": 198.8,
        "spark": "~74.5",
        "sparkNum": 74.5,
        "m5u": "~55",
        "m5uNum": 55,
        "unit": "TPS",
        "ratio": "快 3.6x",
        "sub": "8 并发 436.5 TPS"
      }
    },
    "raw": "单流 198.8 TPS（代码 175.8 / Agentic 182.4），8 并发 436.5 TPS（代码 538.5 / JSON 728.5），8K/32K Prefill 11501/13839 TPS，TTFT 18.6ms；支持视觉与视频理解，1M 上下文；FP8 + MXFP4"
  },
  {
    "id": "m-2d1201e5",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "GLM 5.3 Flash TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "8/16 并发 252.9/373.2 TPS · NVFP4",
    "vram": "108G",
    "disk": "≥182.6G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 5.5s · 4× DGX Spark 约 7.8s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "6,012",
        "thorNum": 6012.0,
        "spark": "~4,200",
        "sparkNum": 4200,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 4.0x"
      },
      "ttft": {
        "thor": "160ms",
        "thorNum": 160.0,
        "spark": "~210ms",
        "sparkNum": 210,
        "m5u": "~720ms",
        "m5uNum": 720,
        "unit": "",
        "ratio": "快 4.5x"
      },
      "decode": {
        "thor": "117.6",
        "thorNum": 117.6,
        "spark": "~68",
        "sparkNum": 68,
        "m5u": "~52",
        "m5uNum": 52,
        "unit": "TPS",
        "ratio": "快 2.3x",
        "sub": "8/16 并发 252.9/373.2 TPS"
      }
    },
    "raw": "单流 117.6 TPS（JSON 130.7 / 正文 63.1），8/16 并发 252.9/373.2 TPS（JSON 329.9/428.6），16K/32K Prefill 5897/6012 TPS（1M 3082），TTFT 0.16–0.19s；支持图文多模态与工具调用，1M 上下文；NVFP4"
  },
  {
    "id": "m-db58a9e1",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Qwen 4 35B A3B TP2",
    "hw": "Thor×2",
    "ctx": "3M",
    "tag": "4 并发 255.0 TPS · 满血BF16零量化",
    "vram": "109G",
    "disk": "≥116.6G/台",
    "quantLine": "32K 代码库读入：2× Thor 仅 5.5s · 2× DGX Spark 约 7.1s · 1× M5 Ultra 约 16.4s",
    "llm": {
      "prefill": {
        "thor": "5,954",
        "thorNum": 5953.5,
        "spark": "~4,600",
        "sparkNum": 4600,
        "m5u": "~2,000",
        "m5uNum": 2000,
        "unit": "TPS",
        "ratio": "快 3.0x"
      },
      "ttft": {
        "thor": "159ms",
        "thorNum": 159.0,
        "spark": "~180ms",
        "sparkNum": 180,
        "m5u": "~310ms",
        "m5uNum": 310,
        "unit": "",
        "ratio": "快 1.9x"
      },
      "decode": {
        "thor": "109.6",
        "thorNum": 109.6,
        "spark": "~76",
        "sparkNum": 76,
        "m5u": "~110",
        "m5uNum": 110,
        "unit": "TPS",
        "ratio": "快 1.4x",
        "sub": "4 并发 255.0 TPS"
      }
    },
    "raw": "单流 109.6 TPS（纯解码 113.3，峰值 124.3，4 并发 255.0），8 并发 325.2 TPS（纯解码 344.1，单流 44.4），4K/16K Prefill 5675.4/5953.5 TPS，TTFT 159–165ms，支持图文多模态、思考与工具调用，3M 上下文；满血BF16零量化"
  },
  {
    "id": "m-f15b5a79",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "Qwen 3.8 27B 未审查版 DSpine",
    "hw": "Thor",
    "ctx": "900K",
    "tag": "8 并发 725.07 TPS · NVFP4",
    "vram": "108.8G",
    "disk": "≥23.0G",
    "quantLine": "32K 代码库读入：1× Thor 仅 10.2s · 1× DGX Spark 约 21.1s · 1× M5 Ultra 约 18.2s",
    "llm": {
      "prefill": {
        "thor": "3,204",
        "thorNum": 3203.5,
        "spark": "~1,550",
        "sparkNum": 1550,
        "m5u": "~1,800",
        "m5uNum": 1800,
        "unit": "TPS",
        "ratio": "快 2.1x"
      },
      "ttft": {
        "thor": "85.6ms",
        "thorNum": 85.6,
        "spark": "~190ms",
        "sparkNum": 190,
        "m5u": "~320ms",
        "m5uNum": 320,
        "unit": "",
        "ratio": "快 3.7x"
      },
      "decode": {
        "thor": "202.6",
        "thorNum": 202.64,
        "spark": "~120",
        "sparkNum": 120,
        "m5u": "~85",
        "m5uNum": 85,
        "unit": "TPS",
        "ratio": "快 2.4x",
        "sub": "8 并发 725.07 TPS"
      }
    },
    "raw": "单流 202.64 TPS（峰值 205.08），8 并发 725.07 TPS，4K Prefill 3203.5 TPS，TTFT 85.6ms，900K 上下文；NVFP4"
  },
  {
    "id": "m-962aeea6",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Qwen3-VL",
    "hw": "Thor",
    "ctx": "128K",
    "tag": "8 并发 232.01 TPS · Online FP8 W8A8",
    "vram": "20G",
    "disk": "≥21.5G",
    "quantLine": "32K 代码库读入：1× Thor 仅 5.2s · 1× DGX Spark 约 11.3s · 1× M5 Ultra 约 15.6s",
    "llm": {
      "prefill": {
        "thor": "6,317",
        "thorNum": 6316.65,
        "spark": "~2,900",
        "sparkNum": 2900,
        "m5u": "~2,100",
        "m5uNum": 2100,
        "unit": "TPS",
        "ratio": "快 3.0x"
      },
      "ttft": {
        "thor": "122ms",
        "thorNum": 122.0,
        "spark": "~220ms",
        "sparkNum": 220,
        "m5u": "~240ms",
        "m5uNum": 240,
        "unit": "",
        "ratio": "快 2.0x"
      },
      "decode": {
        "thor": "31.5",
        "thorNum": 31.46,
        "spark": "~42",
        "sparkNum": 42,
        "m5u": "~120",
        "m5uNum": 120,
        "unit": "TPS",
        "ratio": "快 1.0x",
        "sub": "8 并发 232.01 TPS"
      }
    },
    "raw": "8B 单流 31.46 TPS（8 并发 232.01，4K Prefill 6316.65，TTFT 0.122s），4B 单流 54.00 TPS（8 并发 372.46，4K Prefill 9674.33）；视觉理解与多物体英文识别定位（bbox），32K–128K 上下文；Online FP8 W8A8"
  },
  {
    "id": "m-3167b03a",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "Qwen 3.8 Flash Next",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8 并发 315.60 TPS · NVFP4",
    "vram": "108G",
    "disk": "≥118.0G",
    "quantLine": "32K 代码库读入：1× Thor 仅 13.1s · 1× DGX Spark 约 27.3s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "2,500",
        "thorNum": 2500.0,
        "spark": "~1,200",
        "sparkNum": 1200,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 2.1x"
      },
      "ttft": {
        "thor": "124ms",
        "thorNum": 124.0,
        "spark": "~280ms",
        "sparkNum": 280,
        "m5u": "~620ms",
        "m5uNum": 620,
        "unit": "",
        "ratio": "快 5.0x"
      },
      "decode": {
        "thor": "147.1",
        "thorNum": 147.11,
        "spark": "~98",
        "sparkNum": 98,
        "m5u": "~60",
        "m5uNum": 60,
        "unit": "TPS",
        "ratio": "快 2.5x",
        "sub": "8 并发 315.60 TPS"
      }
    },
    "raw": "单流 147.11 TPS（峰值 161.07），8 并发 315.60 TPS，4K/32K Prefill 2009/2500 TPS，TTFT 0.124–0.327s，支持图文视觉，256K 上下文；NVFP4"
  },
  {
    "id": "m-215120f9",
    "group": "llm",
    "featured": true,
    "isNew": true,
    "name": "Qwen3-30B-A3B-Instruct-2507-FP8",
    "hw": "Thor",
    "ctx": "32K",
    "tag": "4 并发 126.0 TPS · 严格 FP8 + BF16 KV",
    "vram": "52G",
    "disk": "≥35.6G",
    "quantLine": "32K 代码库读入：1× Thor 仅 9.0s · 1× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "3,644",
        "thorNum": 3644.0,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 2.6x"
      },
      "ttft": {
        "thor": "96.1ms",
        "thorNum": 96.1,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 5.2x"
      },
      "decode": {
        "thor": "66.5",
        "thorNum": 66.5,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 1.1x",
        "sub": "4 并发 126.0 TPS"
      }
    },
    "raw": "单流 66.5 TPS（+21.2%），4 并发 126.0 TPS，8K Prefill 3644 TPS，4K 前缀缓存 10.96×，TTFT 96.1ms，32K 上下文；严格 FP8 + BF16 KV"
  },
  {
    "id": "m-e9cf2067",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Qwen 3.5 4B",
    "hw": "Thor",
    "ctx": "32K",
    "tag": "最高 8 并发 · IQ4_NL",
    "vram": "8G",
    "disk": "≥3.2G",
    "quantLine": "32K 代码库读入：1× Thor 仅 16.5s · 1× DGX Spark 约 34.1s · 1× M5 Ultra 约 14.9s",
    "llm": {
      "prefill": {
        "thor": "1,992",
        "thorNum": 1991.7,
        "spark": "~960",
        "sparkNum": 960,
        "m5u": "~2,200",
        "m5uNum": 2200,
        "unit": "TPS",
        "ratio": "快 2.1x"
      },
      "ttft": {
        "thor": "64.3ms",
        "thorNum": 64.3,
        "spark": "~140ms",
        "sparkNum": 140,
        "m5u": "~180ms",
        "m5uNum": 180,
        "unit": "",
        "ratio": "快 2.8x"
      },
      "decode": {
        "thor": "119.2",
        "thorNum": 119.2,
        "spark": "~96",
        "sparkNum": 96,
        "m5u": "~145",
        "m5uNum": 145,
        "unit": "TPS",
        "ratio": "快 1.2x",
        "sub": "最高 8 并发"
      }
    },
    "raw": "单流 119.2 TPS，支持最高 8 并发，4.5K Prefill 1991.7 TPS，TTFT 64.3ms（1.6K 0.415s），32K 上下文；IQ4_NL"
  },
  {
    "id": "m-de555b14",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "Qwen 4 35B A3B",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8 并发 391.5 TPS · NVFP4 + FP8 + DFlash2（T4000 64GB 单流 135.7–185.5 TPS / 4 并发 199.4–286.5 TPS）",
    "vram": "53.8G",
    "disk": "≥45.0G",
    "quantLine": "32K 代码库读入：1× Thor 仅 3523.4s · 1× DGX Spark 约 11.5s · 1× M5 Ultra 约 16.4s",
    "llm": {
      "prefill": {
        "thor": "9.3",
        "thorNum": 9.3,
        "spark": "~2,850",
        "sparkNum": 2850,
        "m5u": "~2,000",
        "m5uNum": 2000,
        "unit": "TPS",
        "ratio": "快 1.0x"
      },
      "ttft": {
        "thor": "70ms",
        "thorNum": 70.0,
        "spark": "~190ms",
        "sparkNum": 190,
        "m5u": "~310ms",
        "m5uNum": 310,
        "unit": "",
        "ratio": "快 4.4x"
      },
      "decode": {
        "thor": "187.3",
        "thorNum": 187.3,
        "spark": "~95",
        "sparkNum": 95,
        "m5u": "~110",
        "m5uNum": 110,
        "unit": "TPS",
        "ratio": "快 2.0x",
        "sub": "8 并发 391.5 TPS"
      }
    },
    "raw": "单流 150.2–187.3 TPS（结构化 242.3 / 4K 缓存 260.0），8 并发 391.5 TPS（代码 4 并发 302.6），4K–96K Prefill 9.3K–9.5K TPS（120K 8861 TPS），TTFT 70ms，热启 22.5s；硬件视频理解（NVDEC）、结构化输出，支持 256K 上下文；NVFP4 + FP8 + DFlash2（T4000 64GB 单流 135.7–185.5 TPS / 4 并发 199.4–286.5 TPS）"
  },
  {
    "id": "m-7349ccb7",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Qwen 3.5 9B 未审查版",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8 并发 198.98 TPS · Q4_K_M + MTP",
    "vram": "20G",
    "disk": "≥7.9G",
    "quantLine": "32K 代码库读入：1× Thor 仅 11.4s · 1× DGX Spark 约 23.7s · 1× M5 Ultra 约 15.6s",
    "llm": {
      "prefill": {
        "thor": "2,874",
        "thorNum": 2874.28,
        "spark": "~1,380",
        "sparkNum": 1380,
        "m5u": "~2,100",
        "m5uNum": 2100,
        "unit": "TPS",
        "ratio": "快 2.1x"
      },
      "ttft": {
        "thor": "1.43s",
        "thorNum": 1430.0,
        "spark": "~1.60s",
        "sparkNum": 1600,
        "m5u": "~240ms",
        "m5uNum": 240,
        "unit": "",
        "ratio": "快 1.1x"
      },
      "decode": {
        "thor": "60.9",
        "thorNum": 60.92,
        "spark": "~48",
        "sparkNum": 48,
        "m5u": "~120",
        "m5uNum": 120,
        "unit": "TPS",
        "ratio": "快 1.3x",
        "sub": "8 并发 198.98 TPS"
      }
    },
    "raw": "单流 60.92 TPS（峰值 70.49），8 并发 198.98 TPS，4K Prefill 2874.28 TPS，TTFT 1.43s，图文多模态、思考与工具调用，256K 上下文；Q4_K_M + MTP"
  },
  {
    "id": "m-3e412fb5",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Qwen 3.8 Flash Next 未审查版",
    "hw": "Thor",
    "ctx": "320K",
    "tag": "8 并发 60.81–111.04 TPS · NVFP4 + FP8",
    "vram": "112G",
    "disk": "≥125.9G",
    "quantLine": "32K 代码库读入：1× Thor 仅 16.8s · 1× DGX Spark 约 34.5s · 1× M5 Ultra 约 25.2s",
    "llm": {
      "prefill": {
        "thor": "1,953",
        "thorNum": 1953.27,
        "spark": "~950",
        "sparkNum": 950,
        "m5u": "~1,300",
        "m5uNum": 1300,
        "unit": "TPS",
        "ratio": "快 2.1x"
      },
      "ttft": {
        "thor": "2.61s",
        "thorNum": 2610.0,
        "spark": "~2.90s",
        "sparkNum": 2900,
        "m5u": "~3.80s",
        "m5uNum": 3800,
        "unit": "",
        "ratio": "快 1.5x"
      },
      "decode": {
        "thor": "78.5",
        "thorNum": 78.46,
        "spark": "~56",
        "sparkNum": 56,
        "m5u": "~58",
        "m5uNum": 58,
        "unit": "TPS",
        "ratio": "快 1.4x",
        "sub": "8 并发 60.81–111.04 TPS"
      }
    },
    "raw": "单流 33.72–78.46 TPS，8 并发 60.81–111.04 TPS，18K Prefill 1953.27 TPS，5K TTFT 2.61s，320K 上下文；NVFP4 + FP8"
  },
  {
    "id": "m-32a52613",
    "group": "llm",
    "featured": true,
    "isNew": true,
    "name": "DeepSeek V4.1 Flash 1214 未审查版 TP2",
    "hw": "Thor×2",
    "ctx": "1M",
    "tag": "4 并发 84.44 TPS · EXL3 2.92bpw",
    "vram": "108G",
    "disk": "≥584.4G/台",
    "quantLine": "32K 代码库读入：2× Thor 仅 19.9s · 2× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "1,646",
        "thorNum": 1646.0,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 1.2x"
      },
      "ttft": {
        "thor": "300ms",
        "thorNum": 300.0,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 1.7x"
      },
      "decode": {
        "thor": "66.8",
        "thorNum": 66.79,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 1.1x",
        "sub": "4 并发 84.44 TPS"
      }
    },
    "raw": "单流 JSON 66.79 TPS（代码 62.28 / 文本 47.07），4 并发 84.44 TPS（峰值 86.7），20K Prefill 1646 TPS（多轮复用 56.9K TPS / 0.33s），TTFT 0.30s；纯 CUDA 视觉与分块并发，1M 上下文；EXL3 2.92bpw"
  },
  {
    "id": "m-aec5738d",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "DeepSeek V4.1 Flash 1017 未审查版",
    "hw": "Thor×2",
    "ctx": "1M",
    "tag": "8 并发 88.20 TPS · EXL3 2.52bpw",
    "vram": "108G",
    "disk": "≥449.6G/台",
    "quantLine": "32K 代码库读入：2× Thor 仅 21.7s · 2× DGX Spark 约 29.8s · 1× M5 Ultra 约 23.4s",
    "llm": {
      "prefill": {
        "thor": "1,508",
        "thorNum": 1508.04,
        "spark": "~1,100",
        "sparkNum": 1100,
        "m5u": "~1,400",
        "m5uNum": 1400,
        "unit": "TPS",
        "ratio": "快 1.4x"
      },
      "ttft": {
        "thor": "244ms",
        "thorNum": 244.0,
        "spark": "~380ms",
        "sparkNum": 380,
        "m5u": "~750ms",
        "m5uNum": 750,
        "unit": "",
        "ratio": "快 3.1x"
      },
      "decode": {
        "thor": "62.9",
        "thorNum": 62.85,
        "spark": "~48",
        "sparkNum": 48,
        "m5u": "~50",
        "m5uNum": 50,
        "unit": "TPS",
        "ratio": "快 1.3x",
        "sub": "8 并发 88.20 TPS"
      }
    },
    "raw": "单流 62.85 TPS（结构化峰值 80.22），8 并发 88.20 TPS（同代码 194.82），32K/128K Prefill 1508.04/1438.45 TPS，TTFT 0.244s；支持 1M 上下文；EXL3 2.52bpw"
  },
  {
    "id": "m-40102f25",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "GLM 5.3 Flash",
    "hw": "Thor×2",
    "ctx": "1M",
    "tag": "8 并发 129.10 TPS · EXL3 4bpw",
    "vram": "120G",
    "disk": "≥165.8G/台",
    "quantLine": "32K 代码库读入：2× Thor 仅 26.7s · 2× DGX Spark 约 34.5s · 1× M5 Ultra 约 27.3s",
    "llm": {
      "prefill": {
        "thor": "1,228",
        "thorNum": 1228.3,
        "spark": "~950",
        "sparkNum": 950,
        "m5u": "~1,200",
        "m5uNum": 1200,
        "unit": "TPS",
        "ratio": "快 1.3x"
      },
      "ttft": {
        "thor": "200ms",
        "thorNum": 200.0,
        "spark": "~340ms",
        "sparkNum": 340,
        "m5u": "~680ms",
        "m5uNum": 680,
        "unit": "",
        "ratio": "快 3.4x"
      },
      "decode": {
        "thor": "61.3",
        "thorNum": 61.27,
        "spark": "~46",
        "sparkNum": 46,
        "m5u": "~50",
        "m5uNum": 50,
        "unit": "TPS",
        "ratio": "快 1.3x",
        "sub": "8 并发 129.10 TPS"
      }
    },
    "raw": "单流 61.27 TPS，8 并发 129.10 TPS，8K/16K/32K Prefill 1191.8/1228.3/1212.5 TPS，TTFT 0.200s；约 2.7M KV 池，1M 上下文；EXL3 4bpw"
  },
  {
    "id": "m-2384424d",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "GLM 5.3 TP4",
    "hw": "Thor×4",
    "ctx": "442K",
    "tag": "8 并发 78.0 TPS · EXLR8 K4",
    "vram": "120G",
    "disk": "≥100.4G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 29.2s · 4× DGX Spark 约 38.6s · 1× M5 Ultra 约 117.0s",
    "llm": {
      "prefill": {
        "thor": "1,124",
        "thorNum": 1124.0,
        "spark": "~850",
        "sparkNum": 850,
        "m5u": "~280",
        "m5uNum": 280,
        "unit": "TPS",
        "ratio": "快 4.0x"
      },
      "ttft": {
        "thor": "520ms",
        "thorNum": 520.0,
        "spark": "~850ms",
        "sparkNum": 850,
        "m5u": "~3.20s",
        "m5uNum": 3200,
        "unit": "",
        "ratio": "快 6.2x"
      },
      "decode": {
        "thor": "55.9",
        "thorNum": 55.9,
        "spark": "~34",
        "sparkNum": 34,
        "m5u": "~28",
        "m5uNum": 28,
        "unit": "TPS",
        "ratio": "快 2.0x",
        "sub": "8 并发 78.0 TPS"
      }
    },
    "raw": "单流 55.9 TPS（代码 45.2 / 正文 29.1），8 并发 78.0 TPS，32K Prefill 1124 TPS（128K 1038），TTFT 0.52s（热 0.12s）；442K 上下文；EXLR8 K4"
  },
  {
    "id": "m-798e6e1d",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "GLM 5.3 Full",
    "hw": "Thor×2",
    "ctx": "40K",
    "tag": "4 并发 33.9 TPS · EXLR8",
    "vram": "120G",
    "disk": "≥213.7G/台",
    "quantLine": "32K 代码库读入：2× Thor 仅 208.1s · 2× DGX Spark 约 252.1s · 1× M5 Ultra 约 136.5s",
    "llm": {
      "prefill": {
        "thor": "157.5",
        "thorNum": 157.5,
        "spark": "~130",
        "sparkNum": 130,
        "m5u": "~240",
        "m5uNum": 240,
        "unit": "TPS",
        "ratio": "快 1.2x"
      },
      "ttft": {
        "thor": "118ms",
        "thorNum": 118.0,
        "spark": "~2.80s",
        "sparkNum": 2800,
        "m5u": "~3.80s",
        "m5uNum": 3800,
        "unit": "",
        "ratio": "快 32.2x"
      },
      "decode": {
        "thor": "26.8",
        "thorNum": 26.8,
        "spark": "~18",
        "sparkNum": 18,
        "m5u": "~26",
        "m5uNum": 26,
        "unit": "TPS",
        "ratio": "快 1.5x",
        "sub": "4 并发 33.9 TPS"
      }
    },
    "raw": "单流代码 26.8 TPS（正文 14.6），4 并发 33.9 TPS，8K Prefill 157.5 TPS（缓存 TTFT 0.118s）；4 共享槽，40K 上下文，INT4 KV + 48GB SSD 卸载；EXLR8"
  },
  {
    "id": "m-6a78f49d",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Nemotron 3.5 Bolt E4B",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "单机流畅推理 · Q4_K_M",
    "vram": "24.1G",
    "disk": "≥6.8G",
    "quantLine": "32K 代码库读入：1× Thor 仅 8.8s · 1× DGX Spark 约 18.4s · 1× M5 Ultra 约 18.2s",
    "llm": {
      "prefill": {
        "thor": "3,709",
        "thorNum": 3709.0,
        "spark": "~1,780",
        "sparkNum": 1780,
        "m5u": "~1,800",
        "m5uNum": 1800,
        "unit": "TPS",
        "ratio": "快 2.1x"
      },
      "ttft": {
        "thor": "180ms",
        "thorNum": 180.0,
        "spark": "~290ms",
        "sparkNum": 290,
        "m5u": "~320ms",
        "m5uNum": 320,
        "unit": "",
        "ratio": "快 1.8x"
      },
      "decode": {
        "thor": "108.3",
        "thorNum": 108.29,
        "spark": "~88",
        "sparkNum": 88,
        "m5u": "~120",
        "m5uNum": 120,
        "unit": "TPS",
        "ratio": "快 1.2x",
        "sub": "单机流畅推理"
      }
    },
    "raw": "单流 108.29 TPS，多并发 94.02 TPS，3K Prefill 3709.0 TPS，TTFT 0.180s，256K 上下文；Q4_K_M"
  },
  {
    "id": "m-b6643866",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Gemma 4 31B IT Heretic",
    "hw": "Thor",
    "ctx": "128K",
    "tag": "8 并发 158.93 TPS · NVFP4",
    "vram": "54.1G",
    "disk": "≥37.3G",
    "quantLine": "32K 代码库读入：1× Thor 仅 15.0s · 1× DGX Spark 约 31.2s · 1× M5 Ultra 约 21.1s",
    "llm": {
      "prefill": {
        "thor": "2,189",
        "thorNum": 2189.15,
        "spark": "~1,050",
        "sparkNum": 1050,
        "m5u": "~1,550",
        "m5uNum": 1550,
        "unit": "TPS",
        "ratio": "快 2.1x"
      },
      "ttft": {
        "thor": "185ms",
        "thorNum": 185.0,
        "spark": "~340ms",
        "sparkNum": 340,
        "m5u": "~520ms",
        "m5uNum": 520,
        "unit": "",
        "ratio": "快 2.8x"
      },
      "decode": {
        "thor": "36.8",
        "thorNum": 36.76,
        "spark": "~29",
        "sparkNum": 29,
        "m5u": "~55",
        "m5uNum": 55,
        "unit": "TPS",
        "ratio": "快 1.3x",
        "sub": "8 并发 158.93 TPS"
      }
    },
    "raw": "单流 36.76 TPS，8 并发 158.93 TPS，6K Prefill 2189.15 TPS，TTFT 0.185s；NVFP4"
  },
  {
    "id": "m-da2872f8",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "MiniCPM5-2B",
    "hw": "Thor",
    "ctx": "128K",
    "tag": "单机流畅推理 · Q8_0",
    "vram": "6.8G",
    "disk": "≥2.8G",
    "quantLine": "32K 代码库读入：1× Thor 仅 4.4s · 1× DGX Spark 约 9.6s · 1× M5 Ultra 约 13.7s",
    "llm": {
      "prefill": {
        "thor": "7,459",
        "thorNum": 7459.0,
        "spark": "~3,400",
        "sparkNum": 3400,
        "m5u": "~2,400",
        "m5uNum": 2400,
        "unit": "TPS",
        "ratio": "快 3.1x"
      },
      "ttft": {
        "thor": "183ms",
        "thorNum": 183.0,
        "spark": "~290ms",
        "sparkNum": 290,
        "m5u": "~350ms",
        "m5uNum": 350,
        "unit": "",
        "ratio": "快 1.9x"
      },
      "decode": {
        "thor": "85.5",
        "thorNum": 85.54,
        "spark": "~72",
        "sparkNum": 72,
        "m5u": "~110",
        "m5uNum": 110,
        "unit": "TPS",
        "ratio": "快 1.2x",
        "sub": "单机流畅推理"
      }
    },
    "raw": "单流 85.54 TPS（单路），5K Prefill 7459 TPS，TTFT 0.183s（5K 0.68s），128K 上下文；Q8_0"
  },
  {
    "id": "m-6714f621",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Inkling 2 Mini 未审查版",
    "hw": "Thor",
    "ctx": "1M",
    "tag": "8 并发 437.9 TPS · NVFP4 / BF16",
    "vram": "59.8G",
    "disk": "≥37.8G",
    "quantLine": "32K 代码库读入：1× Thor 仅 4.9s · 1× DGX Spark 约 11.3s · 1× M5 Ultra 约 18.2s",
    "llm": {
      "prefill": {
        "thor": "6,710",
        "thorNum": 6710.0,
        "spark": "~2,900",
        "sparkNum": 2900,
        "m5u": "~1,800",
        "m5uNum": 1800,
        "unit": "TPS",
        "ratio": "快 3.7x"
      },
      "ttft": {
        "thor": "113ms",
        "thorNum": 113.0,
        "spark": "~180ms",
        "sparkNum": 180,
        "m5u": "~340ms",
        "m5uNum": 340,
        "unit": "",
        "ratio": "快 3.0x"
      },
      "decode": {
        "thor": "99.5",
        "thorNum": 99.5,
        "spark": "~75",
        "sparkNum": 75,
        "m5u": "~78",
        "m5uNum": 78,
        "unit": "TPS",
        "ratio": "快 1.3x",
        "sub": "8 并发 437.9 TPS"
      }
    },
    "raw": "单流 99.5 TPS（代码 112.3，峰值 140.7），8 并发 437.9 TPS（代码 312.4），8K/32K/128K Prefill 6710/6245/5047 TPS，TTFT 113ms，支持思维链、多模态与工具调用，1M 上下文；默认 NVFP4（可选 BF16）"
  },
  {
    "id": "m-71d58086",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "Flint",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8 并发 412.54 TPS · Q4_1",
    "vram": "48.2G",
    "disk": "≥25.1G",
    "quantLine": "32K 代码库读入：1× Thor 仅 19.4s · 1× DGX Spark 约 40.0s · 1× M5 Ultra 约 22.6s",
    "llm": {
      "prefill": {
        "thor": "1,691",
        "thorNum": 1691.32,
        "spark": "~820",
        "sparkNum": 820,
        "m5u": "~1,450",
        "m5uNum": 1450,
        "unit": "TPS",
        "ratio": "快 2.1x"
      },
      "ttft": {
        "thor": "470ms",
        "thorNum": 470.0,
        "spark": "~620ms",
        "sparkNum": 620,
        "m5u": "~680ms",
        "m5uNum": 680,
        "unit": "",
        "ratio": "快 1.4x"
      },
      "decode": {
        "thor": "231.5",
        "thorNum": 231.5,
        "spark": "~150",
        "sparkNum": 150,
        "m5u": "~95",
        "m5uNum": 95,
        "unit": "TPS",
        "ratio": "快 2.4x",
        "sub": "8 并发 412.54 TPS"
      }
    },
    "raw": "单流 231.50 TPS，8 并发 412.54 TPS，8K Prefill 1691.32 TPS，TTFT 0.470s，256K 上下文；Q4_1"
  },
  {
    "id": "m-198f049f",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "LingSante 3.1 Air VL",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8 并发 219.2 TPS · MXFP4 + NVFP4 + MTP",
    "vram": "100G",
    "disk": "≥75.5G",
    "quantLine": "32K 代码库读入：1× Thor 仅 10.2s · 1× DGX Spark 约 21.1s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "3,228",
        "thorNum": 3228.0,
        "spark": "~1,550",
        "sparkNum": 1550,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 2.2x"
      },
      "ttft": {
        "thor": "150ms",
        "thorNum": 150.0,
        "spark": "~280ms",
        "sparkNum": 280,
        "m5u": "~600ms",
        "m5uNum": 600,
        "unit": "",
        "ratio": "快 4.0x"
      },
      "decode": {
        "thor": "75.5",
        "thorNum": 75.5,
        "spark": "~58",
        "sparkNum": 58,
        "m5u": "~62",
        "m5uNum": 62,
        "unit": "TPS",
        "ratio": "快 1.3x",
        "sub": "8 并发 219.2 TPS"
      }
    },
    "raw": "单机 75.5 TPS（8 并发 219.2 TPS），双机 TP=2 108.4 TPS（峰值 115.1 / 16 并发 515.2 TPS），4K Prefill 3228 TPS；支持视觉理解、思维链与工具调用，128K–256K 上下文；64GB Orin 自动切分 IQ2_M；MXFP4 + NVFP4 + MTP"
  },
  {
    "id": "m-c41482fa",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Hy4 Flash",
    "hw": "Thor×2",
    "ctx": "1M",
    "tag": "8 并发 227.7 TPS · NVFP4 + DFly2",
    "vram": "108G",
    "disk": "≥161.8G/台",
    "quantLine": "32K 代码库读入：2× Thor 仅 10.9s · 2× DGX Spark 约 18.2s · 1× M5 Ultra 约 22.6s",
    "llm": {
      "prefill": {
        "thor": "3,013",
        "thorNum": 3013.0,
        "spark": "~1,800",
        "sparkNum": 1800,
        "m5u": "~1,450",
        "m5uNum": 1450,
        "unit": "TPS",
        "ratio": "快 2.1x"
      },
      "ttft": {
        "thor": "270ms",
        "thorNum": 269.8,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~700ms",
        "m5uNum": 700,
        "unit": "",
        "ratio": "快 2.6x"
      },
      "decode": {
        "thor": "76.5",
        "thorNum": 76.5,
        "spark": "~58",
        "sparkNum": 58,
        "m5u": "~52",
        "m5uNum": 52,
        "unit": "TPS",
        "ratio": "快 1.5x",
        "sub": "8 并发 227.7 TPS"
      }
    },
    "raw": "单流 76.5 TPS（峰值 90.5，TPOT 11.1ms），8 并发 227.7 TPS，4K/16K Prefill 3013/2772 TPS，多模态视觉 2.15s（TTFT 269.8ms）；支持思维链、视觉理解与工具调用，1M 上下文；NVFP4 + DFly2"
  },
  {
    "id": "m-663b5922",
    "group": "llm",
    "featured": true,
    "isNew": true,
    "name": "Dust Research v1 9B",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8 并发 246.14 TPS · Q4_K_M",
    "vram": "18G",
    "disk": "≥6.7G",
    "quantLine": "32K 代码库读入：1× Thor 仅 10.1s · 1× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "3,231",
        "thorNum": 3231.05,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 2.3x"
      },
      "ttft": {
        "thor": "1.26s",
        "thorNum": 1262.0,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 1.0x"
      },
      "decode": {
        "thor": "38.4",
        "thorNum": 38.37,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 1.0x",
        "sub": "8 并发 246.14 TPS"
      }
    },
    "raw": "单流 38.37 TPS（ngram-mod 42.82），8 并发 246.14 TPS，4K Prefill 3231.05 TPS，TTFT 1.262s，Sand3D 文本/CAD/图像转 3D 代码生成，256K 上下文；Q4_K_M"
  },
  {
    "id": "m-54c2aa10",
    "group": "llm",
    "featured": true,
    "isNew": true,
    "name": "Kimi K3.1 Pro TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "8 并发 107.7 TPS · 1.21bpw + NVFP4",
    "vram": "112G",
    "disk": "≥98.3G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 54.5s · 4× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "601",
        "thorNum": 601.0,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 1.0x"
      },
      "ttft": {
        "thor": "6.6ms",
        "thorNum": 6.6,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 75.8x"
      },
      "decode": {
        "thor": "32.5",
        "thorNum": 32.5,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 1.0x",
        "sub": "8 并发 107.7 TPS"
      }
    },
    "raw": "单流 21.3 ~ 32.5 TPS，8 并发 107.7 TPS，2K/12K/16K Prefill 601/470/526 TPS，缓存 TTFT 6.6ms；支持视觉理解、思维链与工具调用，1M 上下文；1.21bpw + NVFP4"
  },
  {
    "id": "m-91e4901c",
    "group": "llm",
    "featured": true,
    "isNew": true,
    "name": "Amazon Ergo TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "4 并发 37.0 TPS · EXL3 + W8A16 INT8 + DSpark 4-bit",
    "vram": "112G",
    "disk": "≥93.5G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 59.0s · 4× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "555",
        "thorNum": 555.0,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 1.0x"
      },
      "ttft": {
        "thor": "135ms",
        "thorNum": 135.0,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 3.7x"
      },
      "decode": {
        "thor": "33.1",
        "thorNum": 33.1,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 1.0x",
        "sub": "4 并发 37.0 TPS"
      }
    },
    "raw": "单流 22.4 ~ 33.1 TPS（代码 30.6 / 推理 33.1），4 并发 37.0 TPS（峰值 37.8），4K/8K/16K/32K Prefill 481/555/571/569 TPS，缓存 TTFT 135ms；支持思维链与工具调用，1M 上下文（195K NIAH 100%）；EXL3 + W8A16 INT8 + DSpark 4-bit"
  },
  {
    "id": "m-5fb6cf06",
    "group": "video",
    "featured": true,
    "isNew": false,
    "name": "MiniMax H3",
    "hw": "Thor",
    "tag": "视频生成 · MXFP8 + FP8 + INT8 AdaLN",
    "vram": "102G",
    "disk": "≥240.9G",
    "quantLine": "单条约 1 秒 · 24h 日产能 86,400 条",
    "metrics3": [
      {
        "label": "实测生成耗时",
        "val": "1 秒"
      },
      {
        "label": "24h 日产能",
        "val": "86,400 条"
      },
      {
        "label": "显存占用",
        "val": "102G"
      }
    ],
    "raw": "1s 640×384 15.85s（1.12x），5s 640×384/832×480 52.95s/85.57s（1.23x/1.26x），显存降 6.8 GB；多模态参考支持最高 9 图/12 素材（1344×768 5s 8 步 2.79x 提速、峰值显存降至 44.3 GB）；MXFP8 + FP8 + INT8 AdaLN"
  },
  {
    "id": "m-9ae28a8b",
    "group": "video",
    "featured": true,
    "isNew": false,
    "name": "MiniMax H3 Sol",
    "hw": "Thor",
    "tag": "视频生成 · FP8 + NVFP4",
    "vram": "118G",
    "disk": "≥221.4G",
    "quantLine": "单条约 1 秒 · 24h 日产能 86,400 条",
    "metrics3": [
      {
        "label": "实测生成耗时",
        "val": "1 秒"
      },
      {
        "label": "24h 日产能",
        "val": "86,400 条"
      },
      {
        "label": "显存占用",
        "val": "118G"
      }
    ],
    "raw": "1s 640×384 5.28s（1.16x），5.125s 960×544 28.12s（1.22x），Stage 2 显存降 25.9 GB；支持 1–15s、640×384 至 1344×768（暂不支持 Orin）；FP8 + NVFP4"
  },
  {
    "id": "m-c5499b25",
    "group": "video",
    "featured": false,
    "isNew": false,
    "name": "MiniMax H3 Duo",
    "hw": "Thor×2",
    "tag": "视频生成 · BF16",
    "vram": "96G",
    "disk": "≥56.8G/台",
    "quantLine": "单条约 2.33 秒 · 24h 日产能 37,081 条",
    "metrics3": [
      {
        "label": "实测生成耗时",
        "val": "2.33 秒"
      },
      {
        "label": "24h 日产能",
        "val": "37,081 条"
      },
      {
        "label": "显存占用",
        "val": "96G"
      }
    ],
    "raw": "双 Thor 协同；832×480 2.33s（56 帧）20 步 36.25s（采样 31.60s）；BF16"
  },
  {
    "id": "m-36e90f66",
    "group": "video",
    "featured": true,
    "isNew": false,
    "name": "Pika H3 Flex Turbo",
    "hw": "Thor",
    "tag": "视频生成 · Orin (64GB)：轻量 4 步 BF16 T2VA & 16:9 I2VA（480p / 640×384 / 832×480，5s / 15s）",
    "vram": "110G",
    "disk": "≥131.0G",
    "quantLine": "单条约 8 秒 · 24h 日产能 10,800 条",
    "metrics3": [
      {
        "label": "实测生成耗时",
        "val": "8 秒"
      },
      {
        "label": "24h 日产能",
        "val": "10,800 条"
      },
      {
        "label": "显存占用",
        "val": "110G"
      }
    ],
    "raw": "2×Thor (2×128GB)：唯一开启真 2K（2560×1440, 4~8s）与 FP8 USP+4×25GbE TMR 加速；支持 Ref2VA/TTS 配音/4 档字幕\n\n1×Thor (128GB)：SM110a NVFP4 T2VA/FL2VA/Ref2VA（2/4/8 步，480p/768p，4~15s）+ Qwen3-4B 拆词 + Qwen3-TTS 配音/字幕（不含 2K）\n\nOrin (64GB)：轻量 4 步 BF16 T2VA & 16:9 I2VA（480p/640×384/832×480，5s/15s）"
  },
  {
    "id": "m-8a5de8a1",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "Qwen Image 2.1 Turbo",
    "hw": "Thor",
    "tag": "图像生成 · INT8",
    "vram": "36G",
    "disk": "≥17.8G",
    "quantLine": "单张 1.78 秒 · 24h 日产能 48,539 张",
    "metrics3": [
      {
        "label": "单张耗时",
        "val": "1.78 秒"
      },
      {
        "label": "24h 日产能",
        "val": "48,539 张"
      },
      {
        "label": "显存占用",
        "val": "36G"
      }
    ],
    "raw": "512×512 8 步生图 1.78s/张（1.56x），1024×1024 7.43s/张（1.39x）；INT8"
  },
  {
    "id": "m-2435fce1",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "Qwen Image 2.1 Heretic",
    "hw": "Thor",
    "tag": "图像生成 · W4A8",
    "vram": "18G",
    "disk": "≥13.3G",
    "quantLine": "单张 4.49 秒 · 24h 日产能 19,242 张",
    "metrics3": [
      {
        "label": "单张耗时",
        "val": "4.49 秒"
      },
      {
        "label": "24h 日产能",
        "val": "19,242 张"
      },
      {
        "label": "显存占用",
        "val": "18G"
      }
    ],
    "raw": "512×512 25 步生图 4.49s/张（1.69x）；W4A8（支持 BF16/NVFP4/GGUF）"
  },
  {
    "id": "m-2d7b0ec4",
    "group": "image",
    "featured": true,
    "isNew": false,
    "name": "MiniMax-H3-Image",
    "hw": "Thor",
    "tag": "图像生成 · NVFP4 + MXFP8",
    "vram": "52G",
    "disk": "≥132.5G",
    "quantLine": "单张 6.65 秒 · 24h 日产能 12,992 张",
    "metrics3": [
      {
        "label": "单张耗时",
        "val": "6.65 秒"
      },
      {
        "label": "24h 日产能",
        "val": "12,992 张"
      },
      {
        "label": "显存占用",
        "val": "52G"
      }
    ],
    "raw": "2048×2048 6 步生图 6.65s/张（编辑 17.23s），T5000 实测占用 47.3–50.1 GiB / T4000 峰值 32.4 GB；NVFP4 + MXFP8"
  },
  {
    "id": "m-500a2f00",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "Nemotron-Labs-Image-30B-A3B",
    "hw": "Thor",
    "tag": "图像生成 · FP8 + cuDNN SDPA",
    "vram": "86G",
    "disk": "≥131.0G",
    "quantLine": "单张 86.72 秒 · 24h 日产能 996 张",
    "metrics3": [
      {
        "label": "单张耗时",
        "val": "86.72 秒"
      },
      {
        "label": "24h 日产能",
        "val": "996 张"
      },
      {
        "label": "显存占用",
        "val": "86G"
      }
    ],
    "raw": "1024×1024 生图 86.72s/张（48.25 tok/s，2.16x）；FP8 + cuDNN SDPA"
  },
  {
    "id": "m-131bc0c0",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "BEN3",
    "hw": "Thor",
    "tag": "图像生成 · TensorRT FP16",
    "vram": "6G",
    "disk": "≥1.6G",
    "quantLine": "单张 0.5 秒 · 24h 日产能 172,800 张",
    "metrics3": [
      {
        "label": "单张耗时",
        "val": "0.5 秒"
      },
      {
        "label": "24h 日产能",
        "val": "172,800 张"
      },
      {
        "label": "显存占用",
        "val": "6G"
      }
    ],
    "raw": "1024/1080p 抠图 29.3ms/29.9ms（3.99x/4.08x，端到端 58.3ms），16 帧 720p 视频 0.50s（32.0fps）；TensorRT FP16"
  },
  {
    "id": "m-97b09777",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "ERNIE Unlimited SVG",
    "hw": "Thor",
    "tag": "图像生成 · SGLang FP8",
    "vram": "11G",
    "disk": "≥14.8G",
    "quantLine": "单张 0.74 秒 · 24h 日产能 116,756 张",
    "metrics3": [
      {
        "label": "单张耗时",
        "val": "0.74 秒"
      },
      {
        "label": "24h 日产能",
        "val": "116,756 张"
      },
      {
        "label": "显存占用",
        "val": "11G"
      }
    ],
    "raw": "冷图 TTFT 320ms，解码 306.6 tok/s（2.49x），完整 SVG 0.74s，8 并发 825 tok/s；SGLang FP8"
  },
  {
    "id": "m-40873021",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "Kandinsky ImageSR 2.0",
    "hw": "Thor",
    "tag": "图像生成 · MXFP8 + cuDNN SDPA",
    "vram": "16G",
    "disk": "≥15.5G",
    "quantLine": "单张 0.79 秒 · 24h 日产能 109,367 张",
    "metrics3": [
      {
        "label": "单张耗时",
        "val": "0.79 秒"
      },
      {
        "label": "24h 日产能",
        "val": "109,367 张"
      },
      {
        "label": "显存占用",
        "val": "16G"
      }
    ],
    "raw": "512×512→x2 超分 0.79s/张（2.63x），1024×1024→x2 6.89s/张（2.71x），显存峰值 9.83 GB；MXFP8 + cuDNN SDPA"
  },
  {
    "id": "m-0836fc97",
    "group": "image",
    "featured": true,
    "isNew": true,
    "name": "Ideogram 4.6 Dev",
    "hw": "Thor",
    "tag": "图像生成 · SGLang NVFP4 + FA4",
    "vram": "26G",
    "disk": "≥42.0G",
    "quantLine": "单张 4.17 秒 · 24h 日产能 20,719 张",
    "metrics3": [
      {
        "label": "单张耗时",
        "val": "4.17 秒"
      },
      {
        "label": "24h 日产能",
        "val": "20,719 张"
      },
      {
        "label": "显存占用",
        "val": "26G"
      }
    ],
    "raw": "1024×1024 12 步生图 4.17s（3.21x），局部编辑 6.27s（3.00x），峰值显存 21.2 GB；SGLang NVFP4 + FA4"
  },
  {
    "id": "m-2400e66f",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Qwen3-TTS 0.6B",
    "hw": "Thor",
    "tag": "语音合成 · BF16",
    "vram": "8G",
    "disk": "≥18.4G",
    "quantLine": "中文短句 0.44s（2.10x），首音 0.10s，长段 2.66x，4 并发 5.93 条/s（5.46x）",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "0.44 秒"
      },
      {
        "label": "显存占用",
        "val": "8G"
      },
      {
        "label": "磁盘空间",
        "val": "≥18.4G"
      }
    ],
    "raw": "中文短句 0.44s（2.10x），首音 0.10s，长段 2.66x，4 并发 5.93 条/s（5.46x）；BF16"
  },
  {
    "id": "m-71857922",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Qwen3-ASR",
    "hw": "Thor",
    "tag": "语音识别 · 满精度 BF16",
    "vram": "8G",
    "disk": "≥17.7G",
    "quantLine": "处理 30 分钟音频仅需 6.6 分钟（4.54× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "6.6 分钟"
      },
      {
        "label": "实时加速比",
        "val": "4.54×"
      },
      {
        "label": "显存占用",
        "val": "8G"
      }
    ],
    "raw": "0.6B/1.7B 短音频 81ms/134ms，长音频 417ms/962ms（最高 4.54x）；满精度 BF16"
  },
  {
    "id": "m-53a3b60d",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Qwen3 ForcedAligner",
    "hw": "Thor",
    "tag": "语音对齐 · BF16",
    "vram": "8G",
    "disk": "≥3.9G",
    "quantLine": "10.93s 音频对齐 14.4ms（短音频 8.7ms）；BF16",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "14.4 ms"
      },
      {
        "label": "显存占用",
        "val": "8G"
      },
      {
        "label": "磁盘空间",
        "val": "≥3.9G"
      }
    ],
    "raw": "10.93s 音频对齐 14.4ms（短音频 8.7ms）；BF16"
  },
  {
    "id": "m-bdfa83ac",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Sophon-Realtime 4B Flash",
    "hw": "Thor",
    "tag": "语音合成 · BF16",
    "vram": "24G",
    "disk": "≥16.2G",
    "quantLine": "首音 0.31s（p50 0.26s，2.20x），首字 0.07s（2.00x），RTF 0.285（2.19x），双路吞吐 ",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "0.31 秒"
      },
      {
        "label": "显存占用",
        "val": "24G"
      },
      {
        "label": "磁盘空间",
        "val": "≥16.2G"
      }
    ],
    "raw": "首音 0.31s（p50 0.26s，2.20x），首字 0.07s（2.00x），RTF 0.285（2.19x），双路吞吐 5.56x（2.42x）；BF16"
  },
  {
    "id": "m-fa8737b7",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "IndexTTS 2.5",
    "hw": "Thor",
    "tag": "语音合成 · FP16 / FP32",
    "vram": "12G",
    "disk": "≥24.6G",
    "quantLine": "中文短句 0.49s（2.66x），英文短句 0.60s（2.81x），长句最高 4.62x",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "0.49 秒"
      },
      {
        "label": "显存占用",
        "val": "12G"
      },
      {
        "label": "磁盘空间",
        "val": "≥24.6G"
      }
    ],
    "raw": "中文短句 0.49s（2.66x），英文短句 0.60s（2.81x），长句最高 4.62x；FP16 / FP32"
  },
  {
    "id": "m-2e3e4d4a",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Fun-CosyVoice3-0.5B",
    "hw": "Thor",
    "tag": "语音合成 · vLLM FP16 + TRT BF16 Flow",
    "vram": "5.7G",
    "disk": "≥13.9G",
    "quantLine": "中/英短句 1.62–1.87s，长句 9.65–10.61s（4 并发 2.34x）",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "1.87 秒"
      },
      {
        "label": "显存占用",
        "val": "5.7G"
      },
      {
        "label": "磁盘空间",
        "val": "≥13.9G"
      }
    ],
    "raw": "中/英短句 1.62–1.87s，长句 9.65–10.61s（4 并发 2.34x）；vLLM FP16 + TRT BF16 Flow"
  },
  {
    "id": "m-947e63da",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Sophon-Realtime 32B",
    "hw": "Thor",
    "tag": "语音合成 · FP8 + BF16",
    "vram": "86G",
    "disk": "≥42.0G",
    "quantLine": "首音 2.12s（1.71x），首字 0.18s（2.46x），RTF 0.533（2.34x），双路吞吐 2.91x（2.20",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "2.12 秒"
      },
      {
        "label": "显存占用",
        "val": "86G"
      },
      {
        "label": "磁盘空间",
        "val": "≥42.0G"
      }
    ],
    "raw": "首音 2.12s（1.71x），首字 0.18s（2.46x），RTF 0.533（2.34x），双路吞吐 2.91x（2.20x）；FP8 + BF16"
  },
  {
    "id": "m-009832f2",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "SenseVoiceSmall Q4_K",
    "hw": "Thor",
    "tag": "语音识别 · Q4_K",
    "vram": "1.5G",
    "disk": "≥0.7G",
    "quantLine": "处理 30 分钟音频仅需 5.5 秒（327× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "5.5 秒"
      },
      {
        "label": "实时加速比",
        "val": "327×"
      },
      {
        "label": "显存占用",
        "val": "1.5G"
      }
    ],
    "raw": "zh-short 6.71ms（327x），16.9s 长音频 23.69ms（715x），MP3 14.9ms，36s 73.2ms，8 并发 252.7 rps；Q4_K"
  },
  {
    "id": "m-41c89cc5",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Nemotron 3 Diarization",
    "hw": "Thor",
    "tag": "说话人分离 · Q8_0",
    "vram": "16G",
    "disk": "≥0.6G",
    "quantLine": "处理 30 分钟音频仅需 14.3 分钟（2.1× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "14.3 分钟"
      },
      {
        "label": "实时加速比",
        "val": "2.1×"
      },
      {
        "label": "显存占用",
        "val": "16G"
      }
    ],
    "raw": "5s/60s 音频 11.5ms/156.1ms（2.10x/3.69x），4 并发 480x RT；Q8_0"
  },
  {
    "id": "m-1c3ddada",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Paraformer-zh",
    "hw": "Thor",
    "tag": "语音识别 · Split TRT BF16 + GPU CIF",
    "vram": "2.5G",
    "disk": "≥6.3G",
    "quantLine": "处理 30 分钟音频仅需 24.2 秒（74.3× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "24.2 秒"
      },
      {
        "label": "实时加速比",
        "val": "74.3×"
      },
      {
        "label": "显存占用",
        "val": "2.5G"
      }
    ],
    "raw": "短音频 29.5ms（74.3x），16.9s 长音频 58.3ms（290.5x 实时），4 并发 515.8x；Split TRT BF16 + GPU CIF"
  },
  {
    "id": "m-f7c51325",
    "group": "audio",
    "featured": true,
    "isNew": false,
    "name": "Whisper Large V3 Turbo",
    "hw": "Thor",
    "tag": "语音识别 · 满精度 FP16",
    "vram": "6G",
    "disk": "≥16.5G",
    "quantLine": "处理 30 分钟音频仅需 25.0 秒（72× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "25.0 秒"
      },
      {
        "label": "实时加速比",
        "val": "72×"
      },
      {
        "label": "显存占用",
        "val": "6G"
      }
    ],
    "raw": "短音频 57.3/61.0ms，长音频 147/265ms，72.0 倍实时（2.19x），4 并发 172.8 倍实时；满精度 FP16"
  },
  {
    "id": "m-e1e9fd2b",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Kokoro-82M v1.1-zh",
    "hw": "Thor",
    "tag": "语音合成 · FP32",
    "vram": "7G",
    "disk": "≥19.8G",
    "quantLine": "中/英文短句 26.6ms/30.7ms（3.14x/3.02x），4 并发 44.30 条/s",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "26.6 ms"
      },
      {
        "label": "显存占用",
        "val": "7G"
      },
      {
        "label": "磁盘空间",
        "val": "≥19.8G"
      }
    ],
    "raw": "中/英文短句 26.6ms/30.7ms（3.14x/3.02x），4 并发 44.30 条/s；FP32"
  },
  {
    "id": "m-433aa524",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Nemotron 3.5 Transcribe",
    "hw": "Thor",
    "tag": "语音识别 · IQ4_NL",
    "vram": "47G",
    "disk": "≥21.2G",
    "quantLine": "处理 30 分钟音频仅需 95.2 秒（18.9× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "95.2 秒"
      },
      {
        "label": "实时加速比",
        "val": "18.9×"
      },
      {
        "label": "显存占用",
        "val": "47G"
      }
    ],
    "raw": "16.93s 中文音频 0.93s（18.9 倍实时），4 并发 25.0 倍实时；IQ4_NL"
  },
  {
    "id": "m-f26e156b",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Cohere Transcribe 2",
    "hw": "Thor",
    "tag": "语音识别",
    "vram": "8G",
    "disk": "≥19.9G",
    "quantLine": "处理 30 分钟音频仅需 7.1 秒（253.8× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "7.1 秒"
      },
      {
        "label": "实时加速比",
        "val": "253.8×"
      },
      {
        "label": "显存占用",
        "val": "8G"
      }
    ],
    "raw": "2.0 单路 253.8x / 8 并发 392.5x（10s 39ms）；Nano 单路 489.8x / 8 并发 801.2x（10s 18ms）"
  },
  {
    "id": "m-db2e8f17",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Confucius4-T3PO",
    "hw": "Thor",
    "tag": "语言翻译 · FP8",
    "vram": "40G",
    "disk": "≥29.6G",
    "quantLine": "单流 0.67s，4 并发 5.89 条/s",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "0.67 秒"
      },
      {
        "label": "显存占用",
        "val": "40G"
      },
      {
        "label": "磁盘空间",
        "val": "≥29.6G"
      }
    ],
    "raw": "单流 0.67s，4 并发 5.89 条/s；FP8"
  },
  {
    "id": "m-f5f634ea",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Firefox Translations 机器翻译",
    "hw": "Thor",
    "tag": "语言翻译 · INT8",
    "vram": "1G",
    "disk": "≥2.5G",
    "quantLine": "延迟 0.86ms，1983 条/s",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "0.86 ms"
      },
      {
        "label": "显存占用",
        "val": "1G"
      },
      {
        "label": "磁盘空间",
        "val": "≥2.5G"
      }
    ],
    "raw": "延迟 0.86ms，1983 条/s；INT8"
  },
  {
    "id": "m-75300309",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "AuK",
    "hw": "Thor",
    "tag": "语音合成 · BF16 + FP32",
    "vram": "36G",
    "disk": "≥33.6G",
    "quantLine": "2s 英/3s 中/2s 编辑 0.34s/0.41s/0.67s（2.62x/2.64x/2.23x），8s 长句 0.73s",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "2 秒"
      },
      {
        "label": "显存占用",
        "val": "36G"
      },
      {
        "label": "磁盘空间",
        "val": "≥33.6G"
      }
    ],
    "raw": "2s 英/3s 中/2s 编辑 0.34s/0.41s/0.67s（2.62x/2.64x/2.23x），8s 长句 0.73s（2.85x）；BF16 + FP32"
  },
  {
    "id": "m-c1a8e752",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Wav2Vec2-XLSR-53 IPA",
    "hw": "Thor",
    "tag": "语音识别 · TRT FP16 + CUDA Graph",
    "vram": "3.7G",
    "disk": "≥3.0G",
    "quantLine": "处理 30 分钟音频仅需 3.5 秒（521× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "3.5 秒"
      },
      {
        "label": "实时加速比",
        "val": "521×"
      },
      {
        "label": "显存占用",
        "val": "3.7G"
      }
    ],
    "raw": "短音频 11.0–11.3ms，16s 长音频 32.2–32.5ms（521.0x 实时），4 并发 623.8x；TRT FP16 + CUDA Graph"
  },
  {
    "id": "m-4724886a",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "CAM++",
    "hw": "Thor",
    "tag": "说话人分离 · FP32",
    "vram": "4G",
    "disk": "≥1.0G",
    "quantLine": "处理 30 分钟音频仅需 5.3 分钟（5.68× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "5.3 分钟"
      },
      {
        "label": "实时加速比",
        "val": "5.68×"
      },
      {
        "label": "显存占用",
        "val": "4G"
      }
    ],
    "raw": "10s/30s 声纹提取 4.5ms/7.1ms（5.68x/9.99x）；FP32"
  },
  {
    "id": "m-23f10645",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Demucs",
    "hw": "Thor",
    "tag": "人声分离 · FP32",
    "vram": "6G",
    "disk": "≥3.7G",
    "quantLine": "处理 30 分钟音频仅需 6.9 分钟（4.33× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "6.9 分钟"
      },
      {
        "label": "实时加速比",
        "val": "4.33×"
      },
      {
        "label": "显存占用",
        "val": "6G"
      }
    ],
    "raw": "23.98s 音频四轨分离 0.23s（推理 0.15s，4.33x）；FP32"
  },
  {
    "id": "m-59398dfc",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Pyannote Segmentation 3.0",
    "hw": "Thor",
    "tag": "说话人分离 · FP32",
    "vram": "8G",
    "disk": "≥0.3G",
    "quantLine": "处理 30 分钟音频仅需 9.5 分钟（3.17× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "9.5 分钟"
      },
      {
        "label": "实时加速比",
        "val": "3.17×"
      },
      {
        "label": "显存占用",
        "val": "8G"
      }
    ],
    "raw": "10s/30s 音频分段 10.8ms/45.9ms（3.17x/1.86x）；FP32"
  },
  {
    "id": "m-337fa519",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "ACE-Step 1.5 XL-Turbo",
    "hw": "Thor",
    "tag": "音乐生成 · BF16",
    "vram": "14G",
    "disk": "≥35.3G",
    "quantLine": "30s 音乐生成 1.66s（18.09×），60s 2.50s（24.01×）",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "30 秒"
      },
      {
        "label": "显存占用",
        "val": "14G"
      },
      {
        "label": "磁盘空间",
        "val": "≥35.3G"
      }
    ],
    "raw": "30s 音乐生成 1.66s（18.09×），60s 2.50s（24.01×）；Triton Snake1d + cuDNN SDPA；BF16"
  },
  {
    "id": "m-3e80f6e2",
    "group": "audio",
    "featured": true,
    "isNew": true,
    "name": "ACE Music V1 Flash",
    "hw": "Thor",
    "tag": "音乐生成 · W4A16 + MXFP8",
    "vram": "16G",
    "disk": "≥16.1G",
    "quantLine": "30s 人声歌曲 8.28s（3.53× 实时），纯音乐 8.32s（3.60×），LM 144.4 tok/s",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "30 秒"
      },
      {
        "label": "显存占用",
        "val": "16G"
      },
      {
        "label": "磁盘空间",
        "val": "≥16.1G"
      }
    ],
    "raw": "30s 人声歌曲 8.28s（3.53× 实时），纯音乐 8.32s（3.60×），LM 144.4 tok/s；W4A16 + MXFP8"
  },
  {
    "id": "m-d8581589",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Fun-ASR-Nano-2512",
    "hw": "Thor",
    "tag": "语音识别 · TRT BF16 + vLLM FP8",
    "vram": "5G",
    "disk": "≥11.5G",
    "quantLine": "处理 30 分钟音频仅需 39.4 秒（45.7× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "39.4 秒"
      },
      {
        "label": "实时加速比",
        "val": "45.7×"
      },
      {
        "label": "显存占用",
        "val": "5G"
      }
    ],
    "raw": "短音频 75.5ms，16.9s 长音频 370.3ms（45.7 倍实时），4 并发 9.4x；TRT BF16 + vLLM FP8"
  },
  {
    "id": "m-e80a0380",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Confucius4-R2T2",
    "hw": "Thor",
    "tag": "语音识别 · BF16",
    "vram": "32G",
    "disk": "≥6.6G",
    "quantLine": "处理 30 分钟音频仅需 43.6 秒（41.3× 实时）",
    "metrics3": [
      {
        "label": "30分钟音频",
        "val": "43.6 秒"
      },
      {
        "label": "实时加速比",
        "val": "41.3×"
      },
      {
        "label": "显存占用",
        "val": "32G"
      }
    ],
    "raw": "6.74s 中文音频 163.1ms（41.3 倍实时，4 并发 212.6ms / 16.1 条/s）；BF16"
  },
  {
    "id": "m-4bad2023",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Hy-SimulMT 语音翻译",
    "hw": "Thor",
    "tag": "语音翻译 · Q4_K_M",
    "vram": "22G",
    "disk": "≥19.2G",
    "quantLine": "66s 英语译中文 11.60s",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "66 秒"
      },
      {
        "label": "显存占用",
        "val": "22G"
      },
      {
        "label": "磁盘空间",
        "val": "≥19.2G"
      }
    ],
    "raw": "66s 英语译中文 11.60s；Q4_K_M"
  },
  {
    "id": "m-602eccf0",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Index Translate 翻译",
    "hw": "Thor",
    "tag": "语言翻译 · NVFP4",
    "vram": "39G",
    "disk": "≥19.3G",
    "quantLine": "2B/9B/35B 单流 169/84/95 TPS",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "95 TPS"
      },
      {
        "label": "显存占用",
        "val": "39G"
      },
      {
        "label": "磁盘空间",
        "val": "≥19.3G"
      }
    ],
    "raw": "2B/9B/35B 单流 169/84/95 TPS；NVFP4"
  },
  {
    "id": "m-8b3eb687",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Hy-MT3 翻译",
    "hw": "Thor",
    "tag": "语言翻译 · W4A16 + FP8",
    "vram": "8G",
    "disk": "≥19.3G",
    "quantLine": "1.8B/7B/30B-A3B 单流 161.5/45.9/69.2 TPS，TTFT 31.8/49.9/90.6ms",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "69.2 TPS"
      },
      {
        "label": "显存占用",
        "val": "8G"
      },
      {
        "label": "磁盘空间",
        "val": "≥19.3G"
      }
    ],
    "raw": "1.8B/7B/30B-A3B 单流 161.5/45.9/69.2 TPS，TTFT 31.8/49.9/90.6ms；W4A16 + FP8"
  },
  {
    "id": "m-46818159",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Qwen3-Embedding",
    "hw": "Thor",
    "tag": "文本向量 · BF16",
    "vram": "6G",
    "disk": "≥3.2G",
    "quantLine": "0.6B 128-token 单条 7.31ms（1.25x），8K 长文本 178.4ms（1.64x）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "7.31 ms"
      },
      {
        "label": "显存占用",
        "val": "6G"
      },
      {
        "label": "磁盘空间",
        "val": "≥3.2G"
      }
    ],
    "raw": "0.6B 128-token 单条 7.31ms（1.25x），8K 长文本 178.4ms（1.64x）；BF16"
  },
  {
    "id": "m-95fe7e1f",
    "group": "ocr_rag",
    "featured": true,
    "isNew": false,
    "name": "Unlimited-OCR-2",
    "hw": "Thor",
    "tag": "文字识别 · BF16",
    "vram": "20G",
    "disk": "≥8.6G",
    "quantLine": "短图 0.32s（1.24x），长页 4.67s（1.27x）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "0.32 秒"
      },
      {
        "label": "显存占用",
        "val": "20G"
      },
      {
        "label": "磁盘空间",
        "val": "≥8.6G"
      }
    ],
    "raw": "短图 0.32s（1.24x），长页 4.67s（1.27x）；BF16"
  },
  {
    "id": "m-68d84338",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "BGE-M3 稠密向量",
    "hw": "Thor",
    "tag": "文本向量 · FP16",
    "vram": "9G",
    "disk": "≥2.1G",
    "quantLine": "单条 3.68ms（1.89x），8 条批量 6.26ms（2.75x）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "3.68 ms"
      },
      {
        "label": "显存占用",
        "val": "9G"
      },
      {
        "label": "磁盘空间",
        "val": "≥2.1G"
      }
    ],
    "raw": "单条 3.68ms（1.89x），8 条批量 6.26ms（2.75x）；FP16"
  },
  {
    "id": "m-c52d76b0",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "BGE-Reranker-v2-M3 重排",
    "hw": "Thor",
    "tag": "检索重排 · FP16",
    "vram": "7G",
    "disk": "≥2.1G",
    "quantLine": "单次重排 3.81ms（2.75x），8 文档 4.25ms（2.88x）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "3.81 ms"
      },
      {
        "label": "显存占用",
        "val": "7G"
      },
      {
        "label": "磁盘空间",
        "val": "≥2.1G"
      }
    ],
    "raw": "单次重排 3.81ms（2.75x），8 文档 4.25ms（2.88x）；FP16"
  },
  {
    "id": "m-fe00a7b9",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "EmbeddingGemma 2",
    "hw": "Thor",
    "tag": "多模态向量 · BF16",
    "vram": "6G",
    "disk": "≥5.4G",
    "quantLine": "文本/图片/音频/视频 3.26/22.50/10.43/38.18ms（最高 3.82x）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "38.18 ms"
      },
      {
        "label": "显存占用",
        "val": "6G"
      },
      {
        "label": "磁盘空间",
        "val": "≥5.4G"
      }
    ],
    "raw": "文本/图片/音频/视频 3.26/22.50/10.43/38.18ms（最高 3.82x）；BF16"
  },
  {
    "id": "m-08da84f7",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "MinerU2.5",
    "hw": "Thor",
    "tag": "文字识别 · AWQ W4A16 + FP8",
    "vram": "8G",
    "disk": "≥17.7G",
    "quantLine": "单页 1.79s（1.75x），10 页 PDF 4.93s（2.26x），8 并发 2.25 页/s（+50%）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "1.79 秒"
      },
      {
        "label": "显存占用",
        "val": "8G"
      },
      {
        "label": "磁盘空间",
        "val": "≥17.7G"
      }
    ],
    "raw": "单页 1.79s（1.75x），10 页 PDF 4.93s（2.26x），8 并发 2.25 页/s（+50%）；AWQ W4A16 + FP8"
  },
  {
    "id": "m-15b19fe3",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "PP-OCRv6",
    "hw": "Thor",
    "tag": "文字识别 · FP16",
    "vram": "3G",
    "disk": "≥30M",
    "quantLine": "Small 短图 3.91ms（1.15x，C4 449.1 张/s），登机牌 18.72ms（1.11x，C4 76.8 张/",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "3.91 ms"
      },
      {
        "label": "显存占用",
        "val": "3G"
      },
      {
        "label": "磁盘空间",
        "val": "≥30M"
      }
    ],
    "raw": "Small 短图 3.91ms（1.15x，C4 449.1 张/s），登机牌 18.72ms（1.11x，C4 76.8 张/s）；FP16"
  },
  {
    "id": "m-7ff856b7",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "PP-DocLayoutV3",
    "hw": "Thor",
    "tag": "版面分析 · FP16",
    "vram": "11G",
    "disk": "≥3.9G",
    "quantLine": "单图版面分析 11.38ms（3.43x），双图 21.43ms（3.75x）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "11.38 ms"
      },
      {
        "label": "显存占用",
        "val": "11G"
      },
      {
        "label": "磁盘空间",
        "val": "≥3.9G"
      }
    ],
    "raw": "单图版面分析 11.38ms（3.43x），双图 21.43ms（3.75x）；FP16"
  },
  {
    "id": "m-ff1fd81e",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "buffalo_l 人脸识别",
    "hw": "Thor",
    "tag": "人脸识别 · FP16",
    "vram": "3G",
    "disk": "≥0.2G",
    "quantLine": "单图 8.80ms（2.33x），8 并发 33.57ms（2.80x，223 req/s）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "8.80 ms"
      },
      {
        "label": "显存占用",
        "val": "3G"
      },
      {
        "label": "磁盘空间",
        "val": "≥0.2G"
      }
    ],
    "raw": "单图 8.80ms（2.33x），8 并发 33.57ms（2.80x，223 req/s）；FP16"
  },
  {
    "id": "m-dcf6148f",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "YOLO26",
    "hw": "Thor",
    "tag": "计算机视觉 · TensorRT FP16 + CUDA Graph",
    "vram": "4.4G",
    "disk": "≥1.0G",
    "quantLine": "yolo26s 4 路并发 242.3 FPS（p50 15.9ms），单部署默认内置检测/分割/姿态/旋转框/分类全 5 类任",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "15.9 ms"
      },
      {
        "label": "显存占用",
        "val": "4.4G"
      },
      {
        "label": "磁盘空间",
        "val": "≥1.0G"
      }
    ],
    "raw": "yolo26s 4 路并发 242.3 FPS（p50 15.9ms），单部署默认内置检测/分割/姿态/旋转框/分类全 5 类任务，支持 n/s/m/l/x 五档规格；TensorRT FP16 + CUDA Graph"
  },
  {
    "id": "m-4a5f3b44",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "ZH-CLIP 中文图文向量",
    "hw": "Thor",
    "tag": "图文向量 · FP8",
    "vram": "1.8G",
    "disk": "≥3.0G",
    "quantLine": "单文/单图/8 图 3.99/10.07/29.60ms，32 图 84.16ms（1.58x）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "29.60 ms"
      },
      {
        "label": "显存占用",
        "val": "1.8G"
      },
      {
        "label": "磁盘空间",
        "val": "≥3.0G"
      }
    ],
    "raw": "单文/单图/8 图 3.99/10.07/29.60ms，32 图 84.16ms（1.58x）；FP8"
  },
  {
    "id": "m-6f85263f",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "BLIP 图片描述",
    "hw": "Thor",
    "tag": "图片描述 · FP16",
    "vram": "12G",
    "disk": "≥5.4G",
    "quantLine": "单图 60.67ms（3.31x），4 并发 143.83ms（5.42x），4 图批量 107.81ms",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "60.67 ms"
      },
      {
        "label": "显存占用",
        "val": "12G"
      },
      {
        "label": "磁盘空间",
        "val": "≥5.4G"
      }
    ],
    "raw": "单图 60.67ms（3.31x），4 并发 143.83ms（5.42x），4 图批量 107.81ms；FP16"
  },
  {
    "id": "m-76dcf06f",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Decision 3.0",
    "hw": "Thor",
    "tag": "多模态决策 · BF16",
    "vram": "8G",
    "disk": "≥4.3G",
    "quantLine": "0.6B 短文本/长文本/图片/视频 10.52/45.74/66.96/62.95ms（1.17x–1.86x）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "62.95 ms"
      },
      {
        "label": "显存占用",
        "val": "8G"
      },
      {
        "label": "磁盘空间",
        "val": "≥4.3G"
      }
    ],
    "raw": "0.6B 短文本/长文本/图片/视频 10.52/45.74/66.96/62.95ms（1.17x–1.86x）；BF16"
  },
  {
    "id": "m-c7648048",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "PaddleOCR-VL 1.8",
    "hw": "Thor",
    "tag": "文字识别 · 纯 BF16",
    "vram": "12G",
    "disk": "≥8.3G",
    "quantLine": "平均首字 135.5ms（1.65×），整页解码 291.8 tok/s，8 并发 2.44 页/s（+18.7%）",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "135.5 ms"
      },
      {
        "label": "显存占用",
        "val": "12G"
      },
      {
        "label": "磁盘空间",
        "val": "≥8.3G"
      }
    ],
    "raw": "平均首字 135.5ms（1.65×），整页解码 291.8 tok/s，8 并发 2.44 页/s（+18.7%）；纯 BF16"
  },
  {
    "id": "m-54a5efab",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Clipstral",
    "hw": "Thor",
    "tag": "多模态向量 · BF16",
    "vram": "4G",
    "disk": "≥4.5G",
    "quantLine": "支持图像、16 帧视频与多语言文本统一 1024 维向量输出",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "高速就绪"
      },
      {
        "label": "显存占用",
        "val": "4G"
      },
      {
        "label": "磁盘空间",
        "val": "≥4.5G"
      }
    ],
    "raw": "支持图像、16 帧视频与多语言文本统一 1024 维向量输出；cuDNN SDPA + CUDA Graph；BF16"
  }
];

const QUANT_CODE_REPO = [
  {
    "name": "Thor×4 · DeepSeek V4.1 Flash 1214 TP4",
    "prefill": "14,567 TPS",
    "sec": 2.2,
    "ctx": "1M 上下文",
    "highlight": true
  },
  {
    "name": "Thor×4 · DeepSeek V4.1 Flash 1017 TP4",
    "prefill": "13,839 TPS",
    "sec": 2.4,
    "ctx": "1M 上下文",
    "highlight": true
  },
  {
    "name": "Thor · MiniCPM5-2B",
    "prefill": "7,459 TPS",
    "sec": 4.4,
    "ctx": "128K 上下文",
    "highlight": true
  },
  {
    "name": "1× DGX Spark（GB10 128G 参考）",
    "prefill": "~2,300 TPS",
    "sec": 14.2,
    "ctx": "1,000 TOPS FP4 · 273 GB/s",
    "isSpark": true
  },
  {
    "name": "1× Mac Studio M5 Ultra（512G 参考）",
    "prefill": "~1,600 TPS",
    "sec": 20.5,
    "ctx": "80 核 GPU Neural Accelerator",
    "isM5u": true
  }
];

const HW_TIERS = [
  {
    "name": "AGX Thor 单机版",
    "badge": "1× 桌面旗舰",
    "vram": "128 GB",
    "tflops": "2,070 TFLOPS",
    "tdp": "40–130 W",
    "price": "¥43,999",
    "priceSub": "含微服 ¥48,399",
    "models": "支持 69 款单机模型",
    "bestFor": "个人写代码、2K 生图、15s 视频、全双工语音"
  },
  {
    "name": "AGX Thor×2 双机版",
    "badge": "2× 百万上下文",
    "vram": "256 GB",
    "tflops": "4,140 TFLOPS",
    "tdp": "双机协同",
    "price": "¥92,398",
    "priceSub": "2台算力舱 + 1台微服",
    "models": "解锁 1M 上下文 & 双机视频",
    "bestFor": "DeepSeek V4.1 / GLM 5.3 / Hy4 Flash / Qwen 4 TP2"
  },
  {
    "name": "AGX Thor×4 集群版",
    "badge": "4× 团队超算 TP4",
    "vram": "512 GB",
    "tflops": "8,280 TFLOPS",
    "tdp": "四机张量并行",
    "price": "¥180,396",
    "priceSub": "4台集群 + 1台微服",
    "models": "全系 82 款满血运行",
    "bestFor": "16 路团队并发代码、12,965 TPS 极速预填充"
  }
];

const HW_SPEC_ROWS = [
  {
    "k": "核心模组",
    "thor": "NVIDIA Jetson AGX Thor（T5000）",
    "mac": "DGX Spark (GB10) / Mac Studio M5 Ultra"
  },
  {
    "k": "AI 矩阵算力",
    "thor": "2,070 TFLOPS (Sparse FP4) · 四机 8,280",
    "mac": "Spark 1,000 TOPS FP4 / M5 Ultra 80核 GPU"
  },
  {
    "k": "GPU 架构",
    "thor": "NVIDIA Blackwell · 2,560 CUDA 核心",
    "mac": "Spark Blackwell GB10 / M5 Ultra Metal"
  },
  {
    "k": "Prefill 预填充实测",
    "thor": "1,500 – 12,965 TPS（读代码库秒级）",
    "mac": "Spark ~2,300 / M5 Ultra ~1,600 TPS"
  },
  {
    "k": "统一显存容量",
    "thor": "单机 128G / 双机 256G / 四机 512G",
    "mac": "Spark 128G / M5 Ultra 最高 512G"
  },
  {
    "k": "整机功耗",
    "thor": "单机 40W – 130W（静音桌面 / 机架）",
    "mac": "Spark ~170W / M5 Ultra ~270W"
  }
];
