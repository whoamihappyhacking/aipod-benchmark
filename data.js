// 懒猫微服 AI 算力舱（AGX Thor）自动同步数据集
// 自动同步自: https://lcmdcloud.github.io/model-store/data.json
// 版本: AI Pod v2.3.579 (2026-12-31 21:20:05) · 同步时间: 2027-01-01 12:00:11

const SYNC_META = {
  "appVersion": "2.3.579",
  "appUpdatedAt": "2026-12-31 21:20:05",
  "syncedAt": "2027-01-01 12:00:11",
  "totalThor": 96,
  "sourceUrl": "https://lcmdcloud.github.io/model-store/data.json"
};

const FILTER_TABS = [
  {
    "id": "featured",
    "label": "主流推荐",
    "count": 24
  },
  {
    "id": "llm",
    "label": "大语言模型",
    "count": 24
  },
  {
    "id": "video",
    "label": "视频生成",
    "count": 5
  },
  {
    "id": "image",
    "label": "图像生成",
    "count": 7
  },
  {
    "id": "audio",
    "label": "语音与翻译",
    "count": 28
  },
  {
    "id": "ocr_rag",
    "label": "OCR 与检索",
    "count": 32
  },
  {
    "id": "all",
    "label": "全部模型",
    "count": 96
  }
];

const MODELS = [
  {
    "id": "m-2d1201e5",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "GLM 5.3 Flash TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "16并发 413.2 TPS · MXFP4 4.25bpw",
    "vram": "108G",
    "disk": "≥41.3G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 5.2s · 4× DGX Spark 约 7.8s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "6,328",
        "thorNum": 6328.0,
        "spark": "~4,200",
        "sparkNum": 4200,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 4.2x"
      },
      "ttft": {
        "thor": "66.7ms",
        "thorNum": 66.7,
        "spark": "~210ms",
        "sparkNum": 210,
        "m5u": "~720ms",
        "m5uNum": 720,
        "unit": "",
        "ratio": "快 10.8x"
      },
      "decode": {
        "thor": "139.1",
        "thorNum": 139.1,
        "spark": "~68",
        "sparkNum": 68,
        "m5u": "~52",
        "m5uNum": 52,
        "unit": "TPS",
        "ratio": "快 2.7x",
        "sub": "16并发 413.2 TPS"
      }
    },
    "raw": "X5：单流 139.1 TPS · 16并发 413.2 TPS · Prefill 6328 TPS · TTFT 66.7 ms · 1M 上下文 · MXFP4 4.25bpw"
  },
  {
    "id": "m-db58a9e1",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Qwen 4 35B A3B TP2",
    "hw": "Thor×2",
    "ctx": "3M",
    "tag": "8并发 341.2 TPS · 满血 BF16 零量化",
    "vram": "103G",
    "disk": "≥107.2G/台",
    "quantLine": "32K 代码库读入：2× Thor 仅 5.1s · 2× DGX Spark 约 7.1s · 1× M5 Ultra 约 16.4s",
    "llm": {
      "prefill": {
        "thor": "6,400",
        "thorNum": 6400.0,
        "spark": "~4,600",
        "sparkNum": 4600,
        "m5u": "~2,000",
        "m5uNum": 2000,
        "unit": "TPS",
        "ratio": "快 3.2x"
      },
      "ttft": {
        "thor": "113ms",
        "thorNum": 113.0,
        "spark": "~180ms",
        "sparkNum": 180,
        "m5u": "~310ms",
        "m5uNum": 310,
        "unit": "",
        "ratio": "快 2.7x"
      },
      "decode": {
        "thor": "113",
        "thorNum": 113.0,
        "spark": "~76",
        "sparkNum": 76,
        "m5u": "~110",
        "m5uNum": 110,
        "unit": "TPS",
        "ratio": "快 1.5x",
        "sub": "8并发 341.2 TPS"
      }
    },
    "raw": "X5：单流 113.0 TPS · 8并发 341.2 TPS · Prefill 6400 TPS · TTFT 113 ms · 3M 上下文 · 满血 BF16 零量化"
  },
  {
    "id": "m-32a52613",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "DeepSeek V4.1 Flash 1214 未审查版 TP2",
    "hw": "Thor×2",
    "ctx": "1M",
    "tag": "8并发 136.8 TPS · VQ3B + FP8 + MXFP4",
    "vram": "108G",
    "disk": "≥197.5G/台",
    "quantLine": "32K 代码库读入：2× Thor 仅 7.6s · 2× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "4,314",
        "thorNum": 4314.0,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 3.1x"
      },
      "ttft": {
        "thor": "28.3ms",
        "thorNum": 28.3,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 17.7x"
      },
      "decode": {
        "thor": "118.9",
        "thorNum": 118.9,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 2.0x",
        "sub": "8并发 136.8 TPS"
      }
    },
    "raw": "X5：单流 118.9 TPS · 8并发 136.8 TPS · Prefill 4314 TPS · TTFT 28.3 ms · 1M 上下文 · VQ3B + FP8 + MXFP4"
  },
  {
    "id": "m-3167b03a",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "Qwen 3.8 Flash Next",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8并发 184.4 TPS · NVFP4",
    "vram": "103G",
    "disk": "≥128.4G",
    "quantLine": "32K 代码库读入：1× Thor 仅 6.2s · 1× DGX Spark 约 27.3s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "5,285",
        "thorNum": 5285.0,
        "spark": "~1,200",
        "sparkNum": 1200,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 4.4x"
      },
      "ttft": {
        "thor": "133ms",
        "thorNum": 133.0,
        "spark": "~280ms",
        "sparkNum": 280,
        "m5u": "~620ms",
        "m5uNum": 620,
        "unit": "",
        "ratio": "快 4.7x"
      },
      "decode": {
        "thor": "64.7",
        "thorNum": 64.7,
        "spark": "~98",
        "sparkNum": 98,
        "m5u": "~60",
        "m5uNum": 60,
        "unit": "TPS",
        "ratio": "快 1.1x",
        "sub": "8并发 184.4 TPS"
      }
    },
    "raw": "X5：单流 64.7 TPS · 8并发 184.4 TPS · Prefill 5285 TPS · TTFT 133 ms · 256K 上下文 · NVFP4\nX3：单流 44.6 TPS · 8并发 165.9 TPS · Prefill 952 TPS · TTFT 156 ms · 256K 上下文 · E8P-Q2A8"
  },
  {
    "id": "m-f15b5a79",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "Qwen 3.8 27B 未审查版 DSpine",
    "hw": "Thor",
    "ctx": "900K",
    "tag": "8并发 169.9 TPS · NVFP4",
    "vram": "62G",
    "disk": "≥21.2G",
    "quantLine": "32K 代码库读入：1× Thor 仅 7.4s · 1× DGX Spark 约 21.1s · 1× M5 Ultra 约 18.2s",
    "llm": {
      "prefill": {
        "thor": "4,428",
        "thorNum": 4428.0,
        "spark": "~1,550",
        "sparkNum": 1550,
        "m5u": "~1,800",
        "m5uNum": 1800,
        "unit": "TPS",
        "ratio": "快 2.9x"
      },
      "ttft": {
        "thor": "84.8ms",
        "thorNum": 84.8,
        "spark": "~190ms",
        "sparkNum": 190,
        "m5u": "~320ms",
        "m5uNum": 320,
        "unit": "",
        "ratio": "快 3.8x"
      },
      "decode": {
        "thor": "83.5",
        "thorNum": 83.5,
        "spark": "~120",
        "sparkNum": 120,
        "m5u": "~85",
        "m5uNum": 85,
        "unit": "TPS",
        "ratio": "快 1.0x",
        "sub": "8并发 169.9 TPS"
      }
    },
    "raw": "X5：单流 83.5 TPS · 8并发 169.9 TPS · Prefill 4428 TPS · TTFT 84.8 ms · 900K 上下文 · NVFP4\nX3：单流 28.4 TPS · 8并发 48.2 TPS · Prefill 323 TPS · TTFT 313 ms · 256K 上下文 · NVFP4"
  },
  {
    "id": "m-215120f9",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Qwen3-30B-A3B-Instruct-2507-FP8",
    "hw": "Thor",
    "ctx": "32K",
    "tag": "4并发 126.0 TPS · FP8 + BF16 KV",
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
        "sub": "4并发 126.0 TPS"
      }
    },
    "raw": "X5：单流 66.5 TPS · 4并发 126.0 TPS · Prefill 3644 TPS · TTFT 96.1 ms · 32K 上下文 · FP8 + BF16 KV\nX3：单流 46.5 TPS · 4并发 93.4 TPS · Prefill 1980 TPS · TTFT 130.5 ms · 32K 上下文 · 严格 FP8 零降精度"
  },
  {
    "id": "m-de555b14",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "Qwen 4 35B A3B",
    "hw": "Thor",
    "ctx": "1M",
    "tag": "12并发 539.6 TPS · NVFP4 + FP8 + DFlash2",
    "vram": "53.8G",
    "disk": "≥45.0G",
    "quantLine": "32K 代码库读入：1× Thor 仅 3062.4s · 1× DGX Spark 约 11.5s · 1× M5 Ultra 约 16.4s",
    "llm": {
      "prefill": {
        "thor": "10.7",
        "thorNum": 10.7,
        "spark": "~2,850",
        "sparkNum": 2850,
        "m5u": "~2,000",
        "m5uNum": 2000,
        "unit": "TPS",
        "ratio": "快 1.0x"
      },
      "ttft": {
        "thor": "58ms",
        "thorNum": 58.0,
        "spark": "~190ms",
        "sparkNum": 190,
        "m5u": "~310ms",
        "m5uNum": 310,
        "unit": "",
        "ratio": "快 5.3x"
      },
      "decode": {
        "thor": "201.6",
        "thorNum": 201.6,
        "spark": "~95",
        "sparkNum": 95,
        "m5u": "~110",
        "m5uNum": 110,
        "unit": "TPS",
        "ratio": "快 2.1x",
        "sub": "12并发 539.6 TPS"
      }
    },
    "raw": "X5：单流 201.6 TPS · 12并发 539.6 TPS · Prefill 10.7K TPS · TTFT 58 ms · 1M 上下文 · NVFP4 + FP8 + DFlash2\nX3：单流 60.6 TPS · 12并发 126.7 TPS · Prefill 963 TPS · TTFT 286 ms · 1M 上下文 · Q4_K_M + MTP"
  },
  {
    "id": "m-e9cf2067",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Qwen 3.5 4B",
    "hw": "Thor",
    "ctx": "32K",
    "tag": "4并发 127.3 TPS · IQ4_NL",
    "vram": "8G",
    "disk": "≥3.2G",
    "quantLine": "32K 代码库读入：1× Thor 仅 16.4s · 1× DGX Spark 约 34.1s · 1× M5 Ultra 约 14.9s",
    "llm": {
      "prefill": {
        "thor": "1,992",
        "thorNum": 1992.0,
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
        "sub": "4并发 127.3 TPS"
      }
    },
    "raw": "X5：单流 119.2 TPS · 8并发 最高 8路 · Prefill 1992 TPS · TTFT 64.3 ms · 32K 上下文 · IQ4_NL\nX3：单流 64.0 TPS · 4并发 127.3 TPS · Prefill 1117 TPS · TTFT 123 ms · 32K 上下文 · IQ4_NL"
  },
  {
    "id": "m-e8368686",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "DeepSeek V4.1 Flash 1214 未审查版 TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "8并发 533.4 TPS · FP8 + MXFP4",
    "vram": "98G",
    "disk": "≥121.0G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 2849.4s · 4× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "11.5",
        "thorNum": 11.5,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 1.0x"
      },
      "ttft": {
        "thor": "17.8ms",
        "thorNum": 17.8,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 28.1x"
      },
      "decode": {
        "thor": "182.1",
        "thorNum": 182.1,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 3.0x",
        "sub": "8并发 533.4 TPS"
      }
    },
    "raw": "X5：单流 182.1 TPS · 8并发 533.4 TPS · Prefill 11.5K TPS · TTFT 17.8 ms · 1M 上下文 · FP8 + MXFP4"
  },
  {
    "id": "m-7349ccb7",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Qwen 3.5 9B 未审查版",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8并发 199.0 TPS · Q4_K_M + MTP",
    "vram": "20G",
    "disk": "≥7.9G",
    "quantLine": "32K 代码库读入：1× Thor 仅 11.4s · 1× DGX Spark 约 23.7s · 1× M5 Ultra 约 15.6s",
    "llm": {
      "prefill": {
        "thor": "2,874",
        "thorNum": 2874.0,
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
        "thorNum": 60.9,
        "spark": "~48",
        "sparkNum": 48,
        "m5u": "~120",
        "m5uNum": 120,
        "unit": "TPS",
        "ratio": "快 1.3x",
        "sub": "8并发 199.0 TPS"
      }
    },
    "raw": "X5：单流 60.9 TPS · 8并发 199.0 TPS · Prefill 2874 TPS · TTFT 1.43 s · 256K 上下文 · Q4_K_M + MTP\nX3：单流 43.2 TPS · 8并发 123.9 TPS · Prefill 1020 TPS · TTFT 4.03 s · 256K 上下文 · Q4_K_M + MTP"
  },
  {
    "id": "m-40102f25",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "GLM 5.3 Flash",
    "hw": "Thor×2",
    "ctx": "1M",
    "tag": "8并发 130.0 TPS · MXFP4 4.25bpw",
    "vram": "116G",
    "disk": "≥80.6G/台",
    "quantLine": "32K 代码库读入：2× Thor 仅 16.9s · 2× DGX Spark 约 34.5s · 1× M5 Ultra 约 27.3s",
    "llm": {
      "prefill": {
        "thor": "1,940",
        "thorNum": 1940.0,
        "spark": "~950",
        "sparkNum": 950,
        "m5u": "~1,200",
        "m5uNum": 1200,
        "unit": "TPS",
        "ratio": "快 2.0x"
      },
      "ttft": {
        "thor": "153ms",
        "thorNum": 153.0,
        "spark": "~340ms",
        "sparkNum": 340,
        "m5u": "~680ms",
        "m5uNum": 680,
        "unit": "",
        "ratio": "快 4.4x"
      },
      "decode": {
        "thor": "74.1",
        "thorNum": 74.1,
        "spark": "~46",
        "sparkNum": 46,
        "m5u": "~50",
        "m5uNum": 50,
        "unit": "TPS",
        "ratio": "快 1.6x",
        "sub": "8并发 130.0 TPS"
      }
    },
    "raw": "X5：单流 74.1 TPS · 8并发 130.0 TPS · Prefill 1940 TPS · TTFT 153 ms · 1M 上下文 · MXFP4 4.25bpw"
  },
  {
    "id": "m-2384424d",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "GLM 5.3 TP4",
    "hw": "Thor×4",
    "ctx": "442K",
    "tag": "8并发 78.0 TPS · EXLR8 K4",
    "vram": "120G",
    "disk": "≥100.4G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 28.7s · 4× DGX Spark 约 38.6s · 1× M5 Ultra 约 117.0s",
    "llm": {
      "prefill": {
        "thor": "1,142",
        "thorNum": 1142.0,
        "spark": "~850",
        "sparkNum": 850,
        "m5u": "~280",
        "m5uNum": 280,
        "unit": "TPS",
        "ratio": "快 4.1x"
      },
      "ttft": {
        "thor": "120ms",
        "thorNum": 120.0,
        "spark": "~850ms",
        "sparkNum": 850,
        "m5u": "~3.20s",
        "m5uNum": 3200,
        "unit": "",
        "ratio": "快 26.7x"
      },
      "decode": {
        "thor": "60.4",
        "thorNum": 60.4,
        "spark": "~34",
        "sparkNum": 34,
        "m5u": "~28",
        "m5uNum": 28,
        "unit": "TPS",
        "ratio": "快 2.2x",
        "sub": "8并发 78.0 TPS"
      }
    },
    "raw": "X5：单流 60.4 TPS · 8并发 78.0 TPS · Prefill 1142 TPS · TTFT 120 ms · 442K 上下文 · EXLR8 K4"
  },
  {
    "id": "m-a56df703",
    "group": "llm",
    "featured": true,
    "isNew": true,
    "name": "GLM 5.4 TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "8并发 87.3 TPS · VQ3B + MXFP4 + INT4 KV",
    "vram": "120G",
    "disk": "≥76.6G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 27.1s · 4× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "1,209",
        "thorNum": 1209.0,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 1.0x"
      },
      "ttft": {
        "thor": "150ms",
        "thorNum": 150.5,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 3.3x"
      },
      "decode": {
        "thor": "43.7",
        "thorNum": 43.7,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 1.0x",
        "sub": "8并发 87.3 TPS"
      }
    },
    "raw": "X5：单流 43.7 TPS · 8并发 87.3 TPS · Prefill 1209 TPS · TTFT 150.5 ms · 1M 上下文 · VQ3B + MXFP4 + INT4 KV"
  },
  {
    "id": "m-6a78f49d",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Nemotron 3.5 Bolt E4B",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "4并发 173.7 TPS · Q4_K_M",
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
        "thorNum": 108.3,
        "spark": "~88",
        "sparkNum": 88,
        "m5u": "~120",
        "m5uNum": 120,
        "unit": "TPS",
        "ratio": "快 1.2x",
        "sub": "4并发 173.7 TPS"
      }
    },
    "raw": "X5：单流 108.3 TPS · 并发 94.0 TPS · Prefill 3709 TPS · TTFT 180 ms · 256K 上下文 · Q4_K_M\nX3：单流 86.4 TPS · 4并发 173.7 TPS · Prefill 1301 TPS · TTFT 423 ms · 256K 上下文 · Q4_K_M"
  },
  {
    "id": "m-b6643866",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Gemma 4 31B IT Heretic",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8并发 158.9 TPS · NVFP4",
    "vram": "54.1G",
    "disk": "≥37.3G",
    "quantLine": "32K 代码库读入：1× Thor 仅 15.0s · 1× DGX Spark 约 31.2s · 1× M5 Ultra 约 21.1s",
    "llm": {
      "prefill": {
        "thor": "2,189",
        "thorNum": 2189.0,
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
        "thorNum": 36.8,
        "spark": "~29",
        "sparkNum": 29,
        "m5u": "~55",
        "m5uNum": 55,
        "unit": "TPS",
        "ratio": "快 1.3x",
        "sub": "8并发 158.9 TPS"
      }
    },
    "raw": "X5：单流 36.8 TPS · 8并发 158.9 TPS · Prefill 2189 TPS · TTFT 185 ms · 256K 上下文 · NVFP4\nX3：单流 17.1 TPS · 8并发 54.1 TPS · Prefill 165.5 TPS · TTFT 1.15 s · 256K 上下文 · Q4_K_M"
  },
  {
    "id": "m-da2872f8",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "MiniCPM5-2B",
    "hw": "Thor",
    "ctx": "128K",
    "tag": "4并发 163.5 TPS · Q8_0",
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
        "thorNum": 85.5,
        "spark": "~72",
        "sparkNum": 72,
        "m5u": "~110",
        "m5uNum": 110,
        "unit": "TPS",
        "ratio": "快 1.2x",
        "sub": "4并发 163.5 TPS"
      }
    },
    "raw": "X5：单流 85.5 TPS · 并发 单路 · Prefill 7459 TPS · TTFT 183 ms · 128K 上下文 · Q8_0\nX3：单流 48.9 TPS · 4并发 163.5 TPS · Prefill 2773 TPS · TTFT 1.83 s · 128K 上下文 · Q8_0"
  },
  {
    "id": "m-6714f621",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Inkling 2 Mini 未审查版",
    "hw": "Thor",
    "ctx": "1M",
    "tag": "8并发 437.9 TPS · NVFP4 / BF16",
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
        "sub": "8并发 437.9 TPS"
      }
    },
    "raw": "X5：单流 99.5 TPS · 8并发 437.9 TPS · Prefill 6710 TPS · TTFT 113 ms · 1M 上下文 · NVFP4 / BF16\nX3：单流 34.6 TPS · 8并发 110.2 TPS · Prefill 1371 TPS · TTFT 288 ms · 256K 上下文 · NVFP4 + MXFP8"
  },
  {
    "id": "m-71d58086",
    "group": "llm",
    "featured": true,
    "isNew": false,
    "name": "Flint",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8并发 412.5 TPS · Q4_1",
    "vram": "48.2G",
    "disk": "≥25.1G",
    "quantLine": "32K 代码库读入：1× Thor 仅 19.4s · 1× DGX Spark 约 40.0s · 1× M5 Ultra 约 22.6s",
    "llm": {
      "prefill": {
        "thor": "1,691",
        "thorNum": 1691.0,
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
        "sub": "8并发 412.5 TPS"
      }
    },
    "raw": "X5：单流 231.5 TPS · 8并发 412.5 TPS · Prefill 1691 TPS · TTFT 470 ms · 256K 上下文 · Q4_1\nX3：单流 125.4 TPS · 8并发 273.2 TPS · Prefill 1108 TPS · TTFT 774 ms · 256K 上下文 · Q4_1"
  },
  {
    "id": "m-198f049f",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "LingSante 3.1 Air VL",
    "hw": "Thor",
    "ctx": "256K",
    "tag": "8并发 219.2 TPS · MXFP4 + NVFP4 + MTP",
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
        "sub": "8并发 219.2 TPS"
      }
    },
    "raw": "X5：单流 75.5 TPS · 8并发 219.2 TPS · Prefill 3228 TPS · 双机 TP2 108.4 TPS · 128K–256K 上下文 · MXFP4 + NVFP4 + MTP\nX3：模型档位 IQ2_M · 最高规格 64GB UMA · Prefill — · 双机 TP2 — · 128K–256K 上下文 · IQ2_M"
  },
  {
    "id": "m-c41482fa",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Hy4 Flash",
    "hw": "Thor×2",
    "ctx": "1M",
    "tag": "8并发 227.7 TPS · NVFP4 + DFly2",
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
        "thorNum": 270.0,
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
        "sub": "8并发 227.7 TPS"
      }
    },
    "raw": "X5：单流 76.5 TPS · 8并发 227.7 TPS · Prefill 3013 TPS · TTFT 270 ms · 1M 上下文 · NVFP4 + DFly2"
  },
  {
    "id": "m-5c5d24dc",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Muse Glimmer 1.5",
    "hw": "Thor",
    "ctx": "1M",
    "tag": "8并发 171.1 TPS · NVFP4 + DFlash2",
    "vram": "29G",
    "disk": "≥18.6G",
    "quantLine": "32K 代码库读入：1× Thor 仅 5.9s · 1× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "5,585",
        "thorNum": 5585.0,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 4.0x"
      },
      "ttft": {
        "thor": "95ms",
        "thorNum": 95.0,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 5.3x"
      },
      "decode": {
        "thor": "112.6",
        "thorNum": 112.6,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 1.9x",
        "sub": "8并发 171.1 TPS"
      }
    },
    "raw": "X5：单流 112.6 TPS · 8并发 171.1 TPS · Prefill 5585 TPS · TTFT 95 ms · 1M 上下文 · NVFP4 + DFlash2\nX3：单流 20.1 TPS · Prefill 238 TPS · 最高规格 512K · 支持模态 图文多模态 · 512K 上下文 · INT4-Q4_K + DFlash2"
  },
  {
    "id": "m-bb9fce92",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Mistral 5 Nano 未审查版",
    "hw": "Thor",
    "ctx": "1M",
    "tag": "8并发 138.2 TPS · MXFP4 + MXFP8 + DFlash2",
    "vram": "75.8G",
    "disk": "≥84.7G",
    "quantLine": "32K 代码库读入：1× Thor 仅 8.2s · 1× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "3,988",
        "thorNum": 3988.0,
        "spark": "~1,400",
        "sparkNum": 1400,
        "m5u": "~1,500",
        "m5uNum": 1500,
        "unit": "TPS",
        "ratio": "快 2.8x"
      },
      "ttft": {
        "thor": "470ms",
        "thorNum": 470.0,
        "spark": "~350ms",
        "sparkNum": 350,
        "m5u": "~500ms",
        "m5uNum": 500,
        "unit": "",
        "ratio": "快 1.1x"
      },
      "decode": {
        "thor": "53.5",
        "thorNum": 53.5,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 1.0x",
        "sub": "8并发 138.2 TPS"
      }
    },
    "raw": "X5：单流 53.5 TPS · 8并发 138.2 TPS · Prefill 3988 TPS · TTFT 470 ms · 1M 上下文 · MXFP4 + MXFP8 + DFlash2"
  },
  {
    "id": "m-54c2aa10",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Kimi K3.1 Pro TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "8并发 111.5 TPS · 1.21bpw + NVFP4",
    "vram": "112G",
    "disk": "≥98.3G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 52.4s · 4× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "625",
        "thorNum": 625.0,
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
        "thor": "38.2",
        "thorNum": 38.2,
        "spark": "~60",
        "sparkNum": 60,
        "m5u": "~65",
        "m5uNum": 65,
        "unit": "TPS",
        "ratio": "快 1.0x",
        "sub": "8并发 111.5 TPS"
      }
    },
    "raw": "X5：单流 38.2 TPS · 8并发 111.5 TPS · Prefill 625 TPS · TTFT 6.6 ms · 1M 上下文 · 1.21bpw + NVFP4"
  },
  {
    "id": "m-91e4901c",
    "group": "llm",
    "featured": false,
    "isNew": false,
    "name": "Amazon Ergo TP4",
    "hw": "Thor×4",
    "ctx": "1M",
    "tag": "4并发 37.8 TPS · EXL3 + W8A16 + DSpark",
    "vram": "112G",
    "disk": "≥93.5G/台",
    "quantLine": "32K 代码库读入：4× Thor 仅 57.4s · 4× DGX Spark 约 23.4s · 1× M5 Ultra 约 21.8s",
    "llm": {
      "prefill": {
        "thor": "571",
        "thorNum": 571.0,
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
        "sub": "4并发 37.8 TPS"
      }
    },
    "raw": "X5：单流 33.1 TPS · 4并发 37.8 TPS · Prefill 571 TPS · TTFT 135 ms · 1M 上下文 · EXL3 + W8A16 + DSpark"
  },
  {
    "id": "m-5fb6cf06",
    "group": "video",
    "featured": true,
    "isNew": false,
    "name": "MiniMax H3",
    "hw": "Thor",
    "tag": "视频生成 · MXFP8 + FP8 + INT8",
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
    "raw": "X5：短片生成 1s · 15.9s · 标准生成 5s · 53.0s · 最高规格 1344×768 · 采样步数 8步 · 9图参考 · MXFP8 + FP8 + INT8\nX3：标准生成 5s · 394s · 大图/长片 10s · 531s · 最高规格 832×480 · 采样步数 8步生成 · INT8"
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
    "raw": "X5：短片生成 1s · 5.02s · 标准生成 5.1s · 28.1s · 最高规格 1344×768 · 大图/长片 1–15 s · FP8 + NVFP4"
  },
  {
    "id": "m-36e90f66",
    "group": "video",
    "featured": true,
    "isNew": false,
    "name": "Pika H3 Flex Turbo",
    "hw": "Thor",
    "tag": "视频生成 · NVFP4 / FP8 USP",
    "vram": "110G",
    "disk": "≥131.0G",
    "quantLine": "单条约 15 秒 · 24h 日产能 5,760 条",
    "metrics3": [
      {
        "label": "实测生成耗时",
        "val": "15 秒"
      },
      {
        "label": "24h 日产能",
        "val": "5,760 条"
      },
      {
        "label": "显存占用",
        "val": "110G"
      }
    ],
    "raw": "X5：最高规格 768p / 2K(TP2) · 大图/长片 4–15 s · 采样步数 2/4/8 步 · 双机 TP2 2560×1440 · NVFP4 / FP8 USP\nX3：最高规格 832×480 · 大图/长片 5s / 15s · 采样步数 4 步推理 · 支持模态 T2VA / I2VA · BF16"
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
    "quantLine": "单条约 36.3 秒 · 24h 日产能 2,380 条",
    "metrics3": [
      {
        "label": "实测生成耗时",
        "val": "36.3 秒"
      },
      {
        "label": "24h 日产能",
        "val": "2,380 条"
      },
      {
        "label": "显存占用",
        "val": "96G"
      }
    ],
    "raw": "X5：生成耗时 36.3 s · 标准生成 采样 31.6s · 最高规格 832×480 · 采样步数 56帧 · 20步 · BF16"
  },
  {
    "id": "m-1e39be3c",
    "group": "video",
    "featured": true,
    "isNew": true,
    "name": "Vidu-S3 Avatar Mini",
    "hw": "Thor",
    "tag": "视频生成 · NVFP4 + TRT 10.16",
    "vram": "26G",
    "disk": "≥22.2G",
    "quantLine": "单条约 5 秒 · 24h 日产能 17,280 条",
    "metrics3": [
      {
        "label": "实测生成耗时",
        "val": "5 秒"
      },
      {
        "label": "24h 日产能",
        "val": "17,280 条"
      },
      {
        "label": "显存占用",
        "val": "26G"
      }
    ],
    "raw": "X5：短片生成 5s · 3.94s · 标准生成 5s · 7.06s · 最高规格 768×1280 · 端到端 30.5 / 17 fps · NVFP4 + TRT 10.16\nX3：短片生成 5s · 45.5s · 标准生成 5s · 69.5s · 最高规格 768×1280 · 支持模态 音图数字人 · NVFP4 + TRT 10.16"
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
    "raw": "X5：生成耗时 512 · 1.78s · 大图/长片 1024 · 7.43s · 采样步数 8 步极速 · 加速比 1.56× · INT8\nX3：生成耗时 512 · 9.47s · 大图/长片 1024 · 37.6s · 采样步数 8 步极速 · 加速比 1.42× · INT8"
  },
  {
    "id": "m-2435fce1",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "Qwen Image 2.1 Heretic",
    "hw": "Thor",
    "tag": "图像生成 · W4A8 / NVFP4 / BF16",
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
    "raw": "X5：生成耗时 512 · 4.49s · 采样步数 25 步采样 · 最高规格 1024×1024 · 加速比 1.69× · W4A8 / NVFP4 / BF16\nX3：生成耗时 512 · 21.1s · 大图/长片 1024 · 89.3s · 采样步数 20 步采样 · 加速比 1.03× · W4A8 / BF16 / GGUF"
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
    "raw": "X5：生成耗时 6.65 s · 局部编辑 17.23 s · 最高规格 2048×2048 · 采样步数 6 步生图 · NVFP4 + MXFP8\nX3：生成耗时 49.1 s · 局部编辑 2K 参考图 · 最高规格 2048×2048 · 采样步数 6 步 · 3.1× · W8A8 / W4A16"
  },
  {
    "id": "m-500a2f00",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "Nemotron-Labs-Image-30B-A3B",
    "hw": "Thor",
    "tag": "图像生成 · FP8 + SDPA",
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
    "raw": "X5：生成耗时 86.72 s · 单流 48.3 tok/s · 最高规格 1024×1024 · 加速比 2.16× · FP8 + SDPA\nX3：生成耗时 108.1 s · 单流 38.8 tok/s · 最高规格 1024×1024 · 加速比 4.00× · FP8 + Marlin W8A16"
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
    "raw": "X5：生成耗时 0.74 s · 单流 306.6 tok/s · 8并发 825 tok/s · TTFT 320 ms · 32K 上下文 · SGLang FP8\nX3：生成耗时 1.19 s · 单流 213.7 tok/s · 8并发 634+ tok/s · TTFT 749 ms · 32K 上下文 · SGLang INT8"
  },
  {
    "id": "m-0836fc97",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "Ideogram 4.6 Dev",
    "hw": "Thor",
    "tag": "图像生成 · NVFP4 + FA4",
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
    "raw": "X5：生成耗时 4.17 s · 局部编辑 6.27 s · 最高规格 1024×1024 · 采样步数 12 步 · 3.21× · NVFP4 + FA4\nX3：生成耗时 24.78 s · 局部编辑 35.68 s · 最高规格 1024×1024 · 采样步数 12 步 · 2.56× · INT8 W8A8"
  },
  {
    "id": "m-97014364",
    "group": "image",
    "featured": false,
    "isNew": false,
    "name": "ComfyUI 2",
    "hw": "Thor",
    "tag": "图像生成 · 随工作流模型",
    "vram": "按需占用",
    "disk": "按需配置",
    "quantLine": "X5：架构模式 节点式画布 · 支持模态 图像 / 视频 · 文件管理 内置管理器 · 部署方式 指定算力舱 ·",
    "metrics3": [
      {
        "label": "显存占用",
        "val": "按需占用"
      },
      {
        "label": "磁盘空间",
        "val": "按需配置"
      },
      {
        "label": "加速精度",
        "val": "随工作流模型"
      }
    ],
    "raw": "X5：架构模式 节点式画布 · 支持模态 图像 / 视频 · 文件管理 内置管理器 · 部署方式 指定算力舱 · 随工作流模型\nX3：架构模式 节点式画布 · 支持模态 图像 / 视频 · 文件管理 内置管理器 · 部署方式 指定算力舱 · 随工作流模型"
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
    "quantLine": "X5：首音延迟 0.10 s · 短句合成 0.44 s · 4并发 5.93 条/s · 加速比 5.46× · BF16\nX",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "0.10 秒"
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
    "raw": "X5：首音延迟 0.10 s · 短句合成 0.44 s · 4并发 5.93 条/s · 加速比 5.46× · BF16\nX3：首音延迟 0.30 s · 短句合成 0.85 s · 4并发 2.34 条/s · 加速比 8.36× · W4/W8 + BF16"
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
    "quantLine": "X5：短音频 8.7 ms · 长音频 10.9s · 14.4ms · 最高规格 最长 300s · 内置任务",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "8.7 ms"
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
    "raw": "X5：短音频 8.7 ms · 长音频 10.9s · 14.4ms · 最高规格 最长 300s · 内置任务 11 种语言 · BF16\nX3：短音频 21.1 ms · 长音频 15s · 31.8ms · 加速比 2.71× · 最高规格 最长 300s · INT8 W8A8"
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
    "quantLine": "X5：短音频 81 / 134 ms · 长音频 417 / 962 ms · 模型档位 0.6B / 1.7B",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "134 ms"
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
    "raw": "X5：短音频 81 / 134 ms · 长音频 417 / 962 ms · 模型档位 0.6B / 1.7B · 加速比 4.54× · 满精度 BF16\nX3：短音频 88 ms · 长音频 326 ms · 实时倍率 51.9× 实时 · 加速比 1.94× · Marlin INT4"
  },
  {
    "id": "m-fa8737b7",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "IndexTTS 2.5",
    "hw": "Thor",
    "tag": "语音合成 · NVFP4 + FP8",
    "vram": "3.5G",
    "disk": "≥7.5G",
    "quantLine": "X5：短句合成 0.32 / 0.37 s · 长句合成 1.39 / 1.54 s · 实时倍率 8.9× 实时 · 加速比 ",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "0.37 秒"
      },
      {
        "label": "显存占用",
        "val": "3.5G"
      },
      {
        "label": "磁盘空间",
        "val": "≥7.5G"
      }
    ],
    "raw": "X5：短句合成 0.32 / 0.37 s · 长句合成 1.39 / 1.54 s · 实时倍率 8.9× 实时 · 加速比 6.27× · NVFP4 + FP8\nX3：短句合成 0.89 / 1.04 s · 长句合成 2.55 / 3.00 s · 实时倍率 4.6× 实时 · 加速比 6.54× · NVFP4 + BF16"
  },
  {
    "id": "m-2e3e4d4a",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Fun-CosyVoice3-0.5B",
    "hw": "Thor",
    "tag": "语音合成 · vLLM FP16 + TRT BF16",
    "vram": "5.7G",
    "disk": "≥13.9G",
    "quantLine": "X5：短句合成 1.62–1.87 s · 长句合成 4.36–4.98 s · 4并发 6.10× 实时 · 最高规格 MP3",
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
    "raw": "X5：短句合成 1.62–1.87 s · 长句合成 4.36–4.98 s · 4并发 6.10× 实时 · 最高规格 MP3/Opus/AAC · vLLM FP16 + TRT BF16\nX3：短句合成 1.17–1.25 s · 长句合成 5.40–6.69 s · 实时倍率 3.61× 实时 · 4并发 4.70× 实时 · FP16 + TRT BF16"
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
    "quantLine": "X5：短音频 6.71 ms · 长音频 16.9s · 23.7ms · 实时倍率 715× 实时 · 8并发",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "6.71 ms"
      },
      {
        "label": "显存占用",
        "val": "1.5G"
      },
      {
        "label": "磁盘空间",
        "val": "≥0.7G"
      }
    ],
    "raw": "X5：短音频 6.71 ms · 长音频 16.9s · 23.7ms · 实时倍率 715× 实时 · 8并发 252.7 rps · Q4_K\nX3：短音频 9.33 ms · 长音频 16.9s · 32.9ms · 实时倍率 515× 实时 · 8并发 212.8 rps · Q4_K + NEON"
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
    "quantLine": "X5：短音频 5s · 11.5ms · 长音频 60s · 156ms · 4并发 480× 实时 · 加速比",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "11.5 ms"
      },
      {
        "label": "显存占用",
        "val": "16G"
      },
      {
        "label": "磁盘空间",
        "val": "≥0.6G"
      }
    ],
    "raw": "X5：短音频 5s · 11.5ms · 长音频 60s · 156ms · 4并发 480× 实时 · 加速比 3.69× · Q8_0\nX3：短音频 5s · 21.1ms · 长音频 60s · 560ms · 4并发 153× 实时 · 加速比 1.98× · FP16 / Q8_0"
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
    "quantLine": "X5：长音频 16.9s → 0.93s · 实时倍率 18.9× 实时 · 4并发 25.0× 实时 · 模型",
    "metrics3": [
      {
        "label": "实测耗时",
        "val": "16.9 秒"
      },
      {
        "label": "显存占用",
        "val": "47G"
      },
      {
        "label": "磁盘空间",
        "val": "≥21.2G"
      }
    ],
    "raw": "X5：长音频 16.9s → 0.93s · 实时倍率 18.9× 实时 · 4并发 25.0× 实时 · 模型档位 30B-A4B · IQ4_NL\nX3：长音频 16.9s → 1.92s · 实时倍率 8.80× 实时 · 4并发 21.2× 实时 · 加速比 1.75× · IQ4_NL + MTP"
  },
  {
    "id": "m-1c3ddada",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Paraformer-zh",
    "hw": "Thor",
    "tag": "语音识别 · Split TRT BF16",
    "vram": "2.5G",
    "disk": "≥6.3G",
    "quantLine": "X5：短音频 29.5 ms · 长音频 16.9s · 58.3ms · 实时倍率 290.5× 实时 · 4",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "29.5 ms"
      },
      {
        "label": "显存占用",
        "val": "2.5G"
      },
      {
        "label": "磁盘空间",
        "val": "≥6.3G"
      }
    ],
    "raw": "X5：短音频 29.5 ms · 长音频 16.9s · 58.3ms · 实时倍率 290.5× 实时 · 4并发 515.8× 实时 · Split TRT BF16\nX3：短音频 34.2 ms · 长音频 46.0–70.4 ms · 实时倍率 368.1× 实时 · 4并发 131.1× 实时 · Split TRT BF16"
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
    "quantLine": "X5：短句合成 26.6 / 30.7 ms · 4并发 44.3 条/s · 加速比 3.14× · 内置任务 中英双语 · ",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "30.7 ms"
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
    "raw": "X5：短句合成 26.6 / 30.7 ms · 4并发 44.3 条/s · 加速比 3.14× · 内置任务 中英双语 · FP32\nX3：短句合成 100.9 ms · 长句合成 345.9 ms · 加速比 冷启 3.61× · 内置任务 中英双语 · FP16 / FP32"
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
    "quantLine": "X5：短音频 57.3 ms · 长音频 147 / 265 ms · 实时倍率 72.0× 实时 · 4并发 ",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "57.3 ms"
      },
      {
        "label": "显存占用",
        "val": "6G"
      },
      {
        "label": "磁盘空间",
        "val": "≥16.5G"
      }
    ],
    "raw": "X5：短音频 57.3 ms · 长音频 147 / 265 ms · 实时倍率 72.0× 实时 · 4并发 172.8× 实时 · 满精度 FP16\nX3：短音频 140 ms · 长音频 218 / 323 ms · 实时倍率 46.0× 实时 · 4并发 76.2× 实时 · FP16 + INT4"
  },
  {
    "id": "m-f26e156b",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Cohere Transcribe 2",
    "hw": "Thor",
    "tag": "语音识别 · FP16 / BF16",
    "vram": "8G",
    "disk": "≥19.9G",
    "quantLine": "X5：实时倍率 2B · 253.8× · 8并发 2B · 392.5× · 短音频 Nano · 18ms ",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "18 ms"
      },
      {
        "label": "显存占用",
        "val": "8G"
      },
      {
        "label": "磁盘空间",
        "val": "≥19.9G"
      }
    ],
    "raw": "X5：实时倍率 2B · 253.8× · 8并发 2B · 392.5× · 短音频 Nano · 18ms · 并发吞吐 Nano · 801× · FP16 / BF16\nX3：实时倍率 2B · 130.3× · 8并发 2B · 173.9× · 短音频 Nano · 32ms · 并发吞吐 Nano · 404× · FP16 / BF16"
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
    "quantLine": "X5：短句合成 0.34 / 0.41 s · 局部编辑 0.67 s · 长句合成 8s · 0.73s · 加速比 2.85",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "0.41 秒"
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
    "raw": "X5：短句合成 0.34 / 0.41 s · 局部编辑 0.67 s · 长句合成 8s · 0.73s · 加速比 2.85× · BF16 + FP32\nX3：短句合成 0.85 / 1.06 s · 局部编辑 1.56 s · 长句合成 8s · 1.97s · 加速比 2.97× · INT8 + BF16 + FP16"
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
    "quantLine": "X5：单流 0.67 s · 4并发 5.89 条/s · 模型档位 14B · 支持模态 中英同传 · FP8\nX3：单流 2",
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
    "raw": "X5：单流 0.67 s · 4并发 5.89 条/s · 模型档位 14B · 支持模态 中英同传 · FP8\nX3：单流 2.18 s · 4并发 0.83 条/s · 加速比 1.66× · 支持模态 中英同传 · INT4 + BF16"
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
    "quantLine": "X5：单次延迟 0.86 ms · 并发吞吐 1983 条/s · 部署方式 CPU · 支持模态 多语种离线 · INT8\nX",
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
    "raw": "X5：单次延迟 0.86 ms · 并发吞吐 1983 条/s · 部署方式 CPU · 支持模态 多语种离线 · INT8\nX3：单次延迟 15.6 ms · 8并发 347 条/s · 12并发 403 条/s · 加速比 1.70× · INT8"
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
    "quantLine": "X5：短音频 10s · 4.5ms · 长音频 30s · 7.1ms · 向量维度 192 维声纹 · 加速",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "4.5 ms"
      },
      {
        "label": "显存占用",
        "val": "4G"
      },
      {
        "label": "磁盘空间",
        "val": "≥1.0G"
      }
    ],
    "raw": "X5：短音频 10s · 4.5ms · 长音频 30s · 7.1ms · 向量维度 192 维声纹 · 加速比 9.99× · FP32\nX3：短音频 10s · 8.7ms · 长音频 30s · 19.3ms · 向量维度 192 维声纹 · 批量耗时 8 段聚类 · FP16"
  },
  {
    "id": "m-c1a8e752",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "Wav2Vec2-XLSR-53 IPA",
    "hw": "Thor",
    "tag": "语音识别 · TRT FP16",
    "vram": "3.7G",
    "disk": "≥3.0G",
    "quantLine": "X5：短音频 10.8 ms · 长音频 16s · 32.3ms · 实时倍率 521.0× 实时 · 4并发",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "10.8 ms"
      },
      {
        "label": "显存占用",
        "val": "3.7G"
      },
      {
        "label": "磁盘空间",
        "val": "≥3.0G"
      }
    ],
    "raw": "X5：短音频 10.8 ms · 长音频 16s · 32.3ms · 实时倍率 521.0× 实时 · 4并发 734.8× 实时 · TRT FP16\nX3：短音频 15.0 ms · 长音频 16s · 50.1ms · 实时倍率 319.0× 实时 · 4并发 394.5× 实时 · TRT FP16"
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
    "quantLine": "X5：短音频 10s · 10.8ms · 长音频 30s · 45.9ms · 加速比 3.17× · 内置任",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "10.8 ms"
      },
      {
        "label": "显存占用",
        "val": "8G"
      },
      {
        "label": "磁盘空间",
        "val": "≥0.3G"
      }
    ],
    "raw": "X5：短音频 10s · 10.8ms · 长音频 30s · 45.9ms · 加速比 3.17× · 内置任务 VAD / Overlap · FP32\nX3：短音频 10s · 13.2ms · 长音频 30s · 58.2ms · 加速比 3.82× · 内置任务 VAD / Overlap · FP32 / TF32"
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
    "quantLine": "X5：端到端 24s → 0.23s · 单次延迟 推理 0.15s · 加速比 4.33× · 最高规格 44",
    "metrics3": [
      {
        "label": "实测耗时",
        "val": "24 秒"
      },
      {
        "label": "显存占用",
        "val": "6G"
      },
      {
        "label": "磁盘空间",
        "val": "≥3.7G"
      }
    ],
    "raw": "X5：端到端 24s → 0.23s · 单次延迟 推理 0.15s · 加速比 4.33× · 最高规格 44.1kHz · 180s · FP32\nX3：端到端 30s → 0.44s · 单次延迟 推理 0.35s · 加速比 4.07× · 最高规格 44.1kHz · 180s · FP16"
  },
  {
    "id": "m-3b20c319",
    "group": "audio",
    "featured": true,
    "isNew": true,
    "name": "TinyASR",
    "hw": "Thor",
    "tag": "语音识别 · 无损 BF16 / 0 显存 CPU",
    "vram": "2.1G",
    "disk": "≥0.7G",
    "quantLine": "X5：短音频 25.9 ms · 长音频 16.9s · 160ms · 实时倍率 142× 实时 · 8并发 ",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "25.9 ms"
      },
      {
        "label": "显存占用",
        "val": "2.1G"
      },
      {
        "label": "磁盘空间",
        "val": "≥0.7G"
      }
    ],
    "raw": "X5：短音频 25.9 ms · 长音频 16.9s · 160ms · 实时倍率 142× 实时 · 8并发 586× 实时 · 无损 BF16 / 0 显存 CPU\nX3：短音频 37.1 ms · 长音频 16.0s · 154ms · 实时倍率 104× 实时 · 4并发 220× 实时 · 无损 FP16 / 0 显存 CPU"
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
    "quantLine": "X5：30s 音乐 1.66 s · 60s 音乐 2.50 s · 实时倍率 24.0× 实时 · 采样步数 8 步极速 · ",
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
    "raw": "X5：30s 音乐 1.66 s · 60s 音乐 2.50 s · 实时倍率 24.0× 实时 · 采样步数 8 步极速 · BF16\nX3：30s 音乐 3.47 s · 60s 音乐 5.74 s · 实时倍率 10.5× 实时 · 采样步数 8 步极速 · BF16"
  },
  {
    "id": "m-3e80f6e2",
    "group": "audio",
    "featured": false,
    "isNew": false,
    "name": "ACE Music V1 Flash",
    "hw": "Thor",
    "tag": "音乐生成 · W4A16 + MXFP8",
    "vram": "16G",
    "disk": "≥16.1G",
    "quantLine": "X5：30s 人声 8.28 s · 30s 纯乐 8.32 s · 实时倍率 3.60× 实时 · LM 解码 144.4 t",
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
    "raw": "X5：30s 人声 8.28 s · 30s 纯乐 8.32 s · 实时倍率 3.60× 实时 · LM 解码 144.4 tok/s · W4A16 + MXFP8\nX3：30s 人声 14.95 s · 30s 纯乐 14.60 s · 实时倍率 2.05× 实时 · LM 解码 99.5 tok/s · W4A16 + BF16"
  },
  {
    "id": "m-be0d2e80",
    "group": "audio",
    "featured": true,
    "isNew": true,
    "name": "Breeze TTS 2",
    "hw": "Thor",
    "tag": "语音合成 · NVFP4 + FP8",
    "vram": "5.7G",
    "disk": "≥7.8G",
    "quantLine": "X5：首音延迟 57.0 ms · 实时倍率 0.306 (3.27× 实时) · 4并发 10.13× 实时 · 最高规格 2",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "57.0 ms"
      },
      {
        "label": "显存占用",
        "val": "5.7G"
      },
      {
        "label": "磁盘空间",
        "val": "≥7.8G"
      }
    ],
    "raw": "X5：首音延迟 57.0 ms · 实时倍率 0.306 (3.27× 实时) · 4并发 10.13× 实时 · 最高规格 24kHz · 12.5Hz · NVFP4 + FP8\nX3：首音延迟 101.0 ms · 实时倍率 0.546 (1.83× 实时) · 加速比 2.6× · 最高规格 24kHz · 12.5Hz · NVFP4 + FP8"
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
    "quantLine": "X5：单流 2B · 169 TPS · 模型档位 9B · 84 TPS · 最高规格 35B · 95 TPS · 内置任务",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "169 TPS"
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
    "raw": "X5：单流 2B · 169 TPS · 模型档位 9B · 84 TPS · 最高规格 35B · 95 TPS · 内置任务 2B / 9B / 35B · NVFP4\nX3：单流 2B · 169 TPS · 模型档位 9B · 56 TPS · 最高规格 35B · 83 TPS · 内置任务 2B / 9B / 35B · INT4"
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
    "quantLine": "X5：单流 161.5 TPS · 模型档位 45.9 / 69.2 · TTFT 31.8 ms · 最高规格 1.8B/7B",
    "metrics3": [
      {
        "label": "核心速度",
        "val": "161.5 TPS"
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
    "raw": "X5：单流 161.5 TPS · 模型档位 45.9 / 69.2 · TTFT 31.8 ms · 最高规格 1.8B/7B/30B · W4A16 + FP8\nX3：单流 129.6 TPS · 模型档位 37.8 / 43.6 · TTFT 32.9 ms · 最高规格 1.8B/7B/30B · MXFP4 / FP8"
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
    "quantLine": "X5：长音频 66s → 11.6s · 实时倍率 5.7× 实时 · 支持模态 流式语音 · 内置任务 中英互译 · Q4_K",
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
    "raw": "X5：长音频 66s → 11.6s · 实时倍率 5.7× 实时 · 支持模态 流式语音 · 内置任务 中英互译 · Q4_K_M\nX3：长音频 66s → 22.5s · 实时倍率 2.9× 实时 · 支持模态 流式语音 · 内置任务 中英互译 · Q4_K_M"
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
    "quantLine": "X5：短音频 69.6 ms · 长音频 16.9s · 331ms · 实时倍率 51.2× 实时 · 4并发",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "69.6 ms"
      },
      {
        "label": "显存占用",
        "val": "5G"
      },
      {
        "label": "磁盘空间",
        "val": "≥11.5G"
      }
    ],
    "raw": "X5：短音频 69.6 ms · 长音频 16.9s · 331ms · 实时倍率 51.2× 实时 · 4并发 152.7× 实时 · TRT BF16 + vLLM FP8\nX3：短音频 128.0 ms · 长音频 16.9s · 625ms · 实时倍率 27.1× 实时 · 4并发 78.9× 实时 · TRT BF16 + BF16 LLM"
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
    "quantLine": "X5：短音频 6.7s → 163ms · 实时倍率 41.3× 实时 · 4并发 212.6 ms · 并发吞",
    "metrics3": [
      {
        "label": "实测延迟",
        "val": "163 ms"
      },
      {
        "label": "显存占用",
        "val": "32G"
      },
      {
        "label": "磁盘空间",
        "val": "≥6.6G"
      }
    ],
    "raw": "X5：短音频 6.7s → 163ms · 实时倍率 41.3× 实时 · 4并发 212.6 ms · 并发吞吐 16.1 条/s · BF16\nX3：长音频 16.9s → 2.43s · 实时倍率 6.96× 实时 · 4并发 5.03 s · 加速比 2.42× · BF16"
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
    "quantLine": "X5：单次延迟 7.31 ms · 8K 长文 178.4 ms · 模型档位 0.6B / 4B / 8B · 加速比 1.6",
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
    "raw": "X5：单次延迟 7.31 ms · 8K 长文 178.4 ms · 模型档位 0.6B / 4B / 8B · 加速比 1.64× · 8K 上下文 · BF16\nX3：单次延迟 17.3 ms · 8K 长文 651 ms · 4并发 78.6 req/s · 模型档位 0.6B / 4B / 8B · 8K 上下文 · BF16"
  },
  {
    "id": "m-c58e52f9",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "Qwen3 Reranker 8B",
    "hw": "Thor",
    "tag": "检索重排 · FP8 Safe (无损)",
    "vram": "14.2G",
    "disk": "≥15.9G",
    "quantLine": "X5：单次延迟 62.4 ms · 批量耗时 32文档 1.54s · 并发吞吐 30,359 tok/s · 加速比 9.07",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "62.4 ms"
      },
      {
        "label": "显存占用",
        "val": "14.2G"
      },
      {
        "label": "磁盘空间",
        "val": "≥15.9G"
      }
    ],
    "raw": "X5：单次延迟 62.4 ms · 批量耗时 32文档 1.54s · 并发吞吐 30,359 tok/s · 加速比 9.07× · 32K 上下文 · FP8 Safe (无损)\nX3：单次延迟 496.9 ms · 批量耗时 32文档 6.38s · 并发吞吐 4,312 tok/s · 加速比 2.71× · 32K 上下文 · W8A16 INT8 (无损)"
  },
  {
    "id": "m-962aeea6",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Qwen3-VL",
    "hw": "Thor",
    "tag": "视觉语言模型 · Online FP8 W8A8",
    "vram": "20G",
    "disk": "≥21.5G",
    "quantLine": "X5：单流 54.0 / 31.5 · 8并发 372 / 232 · Prefill 9674 TPS · TTFT 122 ",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "122 ms"
      },
      {
        "label": "显存占用",
        "val": "20G"
      },
      {
        "label": "磁盘空间",
        "val": "≥21.5G"
      }
    ],
    "raw": "X5：单流 54.0 / 31.5 · 8并发 372 / 232 · Prefill 9674 TPS · TTFT 122 ms · 32K–128K 上下文 · Online FP8 W8A8\nX3：单流 34.4 / 19.8 · 8并发 245 / 147 · 模型档位 4B / 8B · 最高规格 JP6 / JP7 · 32K–128K 上下文 · FP8 Marlin W8A16"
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
    "quantLine": "X5：单页解析 0.32 s · 长页/大图 4.67 s · 加速比 1.27× · 最高规格 百页连续 · BF16\nX3：",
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
    "raw": "X5：单页解析 0.32 s · 长页/大图 4.67 s · 加速比 1.27× · 最高规格 百页连续 · BF16\nX3：单页解析 1.92 s · 加速比 1.05× · 最高规格 百页连续 · 支持模态 ZH / EN · BF16 + INT8 Head"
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
    "quantLine": "X5：文本延迟 3.26 ms · 图像延迟 22.50 ms · 音频延迟 10.43 ms · 视频延迟 38.18 ms ",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "3.26 ms"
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
    "raw": "X5：文本延迟 3.26 ms · 图像延迟 22.50 ms · 音频延迟 10.43 ms · 视频延迟 38.18 ms · 8K 上下文 · BF16\nX3：文本延迟 6.56 ms · 图像延迟 61.54 ms · 音频延迟 16.94 ms · 视频延迟 100.0 ms · 8K 上下文 · BF16"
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
    "quantLine": "X5：单次延迟 3.68 ms · 批量耗时 8条 6.26ms · 向量维度 1024 维 · 加速比 2.75× · FP1",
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
    "raw": "X5：单次延迟 3.68 ms · 批量耗时 8条 6.26ms · 向量维度 1024 维 · 加速比 2.75× · FP16\nX3：单次延迟 6.88 ms · 批量耗时 8条 14.1ms · 4并发 257.3 req/s · 向量维度 1024 维 · FP16"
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
    "quantLine": "X5：单次延迟 3.81 ms · 批量耗时 8文档 4.25ms · 加速比 2.88× · 支持模态 多语种精排 · FP1",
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
    "raw": "X5：单次延迟 3.81 ms · 批量耗时 8文档 4.25ms · 加速比 2.88× · 支持模态 多语种精排 · FP16\nX3：单次延迟 7.01 ms · 批量耗时 8文档 10.3ms · 4并发 250.0 req/s · 加速比 4.61× · FP16"
  },
  {
    "id": "m-098b788a",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "Nemotron-3.5 Embed 8B",
    "hw": "Thor",
    "tag": "文本向量 · NVFP4",
    "vram": "8.3G",
    "disk": "≥6.2G",
    "quantLine": "X5：单次延迟 20.7 ms · 并发吞吐 19,302 tok/s · 8K 长文 867 ms · 向量维度 384–40",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "20.7 ms"
      },
      {
        "label": "显存占用",
        "val": "8.3G"
      },
      {
        "label": "磁盘空间",
        "val": "≥6.2G"
      }
    ],
    "raw": "X5：单次延迟 20.7 ms · 并发吞吐 19,302 tok/s · 8K 长文 867 ms · 向量维度 384–4096 维 · 32K 上下文 · NVFP4\nX3：单次延迟 58.2 ms · 并发吞吐 1,957 tok/s · 8K 长文 5.87 s · 向量维度 384–4096 维 · 32K 上下文 · NVFP4 (W4A16)"
  },
  {
    "id": "m-d1f249a1",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "Nemotron-3.5 Rerank 8B",
    "hw": "Thor",
    "tag": "检索重排 · NVFP4",
    "vram": "8.3G",
    "disk": "≥6.1G",
    "quantLine": "X5：单次延迟 22.3 ms · 批量耗时 50文档 0.88s · 并发吞吐 19,436 tok/s · 8K 长文 83",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "22.3 ms"
      },
      {
        "label": "显存占用",
        "val": "8.3G"
      },
      {
        "label": "磁盘空间",
        "val": "≥6.1G"
      }
    ],
    "raw": "X5：单次延迟 22.3 ms · 批量耗时 50文档 0.88s · 并发吞吐 19,436 tok/s · 8K 长文 839 ms · 32K 上下文 · NVFP4\nX3：单次延迟 593 ms · 批量耗时 50文档 7.85s · 并发吞吐 2,038 tok/s · 8K 长文 5.71 s · 32K 上下文 · NVFP4 (W4A16)"
  },
  {
    "id": "m-bdfa83ac",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Sophon-Realtime 4B Flash",
    "hw": "Thor",
    "tag": "实时语音 · BF16",
    "vram": "24G",
    "disk": "≥16.2G",
    "quantLine": "X5：首音延迟 0.26 s · TTFT 70 ms · 实时倍率 RTF 0.285 · 双路 5.56× 吞吐 · BF1",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "70 ms"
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
    "raw": "X5：首音延迟 0.26 s · TTFT 70 ms · 实时倍率 RTF 0.285 · 双路 5.56× 吞吐 · BF16\nX3：首音延迟 0.37 s · TTFT 60 ms · 实时倍率 RTF 0.301 · 双路 3.41× 吞吐 · Marlin INT4 + BF16"
  },
  {
    "id": "m-947e63da",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Sophon-Realtime 32B",
    "hw": "Thor",
    "tag": "实时语音 · FP8 + BF16",
    "vram": "86G",
    "disk": "≥42.0G",
    "quantLine": "X5：首音延迟 2.12 s · TTFT 180 ms · 实时倍率 RTF 0.533 · 双路 2.91× 吞吐 · FP",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "180 ms"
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
    "raw": "X5：首音延迟 2.12 s · TTFT 180 ms · 实时倍率 RTF 0.533 · 双路 2.91× 吞吐 · FP8 + BF16\nX3：首音延迟 3.38 s · TTFT 460 ms · 实时倍率 RTF 1.044 · 双路 首音 4.05s · FP8 + W8"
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
    "quantLine": "X5：单页解析 1.79 s · 10页 PDF 4.93 s · 8并发 2.25 页/s · 加速比 2.26× · AWQ",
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
    "raw": "X5：单页解析 1.79 s · 10页 PDF 4.93 s · 8并发 2.25 页/s · 加速比 2.26× · AWQ W4A16 + FP8\nX3：单页解析 3.17 s · 10页 PDF 9.21 s · 8并发 1.50 页/s · 加速比 +46% · MXFP4-H32"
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
    "quantLine": "X5：单次延迟 3.91 ms · 4并发 449.1 张/s · 长页/大图 18.72 ms · 并发吞吐 76.8 张/s",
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
    "raw": "X5：单次延迟 3.91 ms · 4并发 449.1 张/s · 长页/大图 18.72 ms · 并发吞吐 76.8 张/s · FP16\nX3：单次延迟 6.85 ms · 4并发 269.6 张/s · 长页/大图 34.43 ms · 并发吞吐 40.2 张/s · FP16"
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
    "quantLine": "X5：单页解析 11.38 ms · 批量耗时 双图 21.4ms · 加速比 3.75× · 内置任务 文/表/图检测 · F",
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
    "raw": "X5：单页解析 11.38 ms · 批量耗时 双图 21.4ms · 加速比 3.75× · 内置任务 文/表/图检测 · FP16\nX3：单页解析 61.64 ms · 批量耗时 4图 170.7ms · 加速比 1.82× · 内置任务 文/表/图检测 · FP16"
  },
  {
    "id": "m-fb741239",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "MinerU 4.5",
    "hw": "Thor",
    "tag": "文字识别 · FP32 / FP16 / BF16",
    "vram": "6G",
    "disk": "≥0.9G",
    "quantLine": "X5：单页解析 71.47 ms · 并发吞吐 13.99 页/s · LM 解码 238.2 tok/s · 加速比 1.97",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "71.47 ms"
      },
      {
        "label": "显存占用",
        "val": "6G"
      },
      {
        "label": "磁盘空间",
        "val": "≥0.9G"
      }
    ],
    "raw": "X5：单页解析 71.47 ms · 并发吞吐 13.99 页/s · LM 解码 238.2 tok/s · 加速比 1.97× · FP32 / FP16 / BF16\nX3：单页解析 97.92 ms · 并发吞吐 10.21 页/s · LM 解码 151.0 tok/s · 加速比 2.00× · FP32 / FP16 / BF16"
  },
  {
    "id": "m-bdbcf56a",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "MiniCPM-o 5.5",
    "hw": "Thor",
    "tag": "全模态理解 · NVFP4 (pico-minicpmo55)",
    "vram": "28G",
    "disk": "≥25.2G",
    "quantLine": "X5：单流 88.4 TPS · Prefill 8269 TPS · TTFT 97.8 ms · 实时倍率 0.168x ·",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "97.8 ms"
      },
      {
        "label": "显存占用",
        "val": "28G"
      },
      {
        "label": "磁盘空间",
        "val": "≥25.2G"
      }
    ],
    "raw": "X5：单流 88.4 TPS · Prefill 8269 TPS · TTFT 97.8 ms · 实时倍率 0.168x · 256K 上下文 · NVFP4 (pico-minicpmo55)\nX3：单流 37.9 TPS · Prefill 640 TPS · 最高规格 128K · 支持模态 视听语全双工 · 128K 上下文 · GGUF Q4_K_M + F16 Omni"
  },
  {
    "id": "m-170abd5a",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "WeMM-Video",
    "hw": "Thor",
    "tag": "全模态理解 · NVFP4 (pico-wemm)",
    "vram": "6G",
    "disk": "≥11.2G",
    "quantLine": "X5：单流 103.1 TPS · 音频延迟 0.55 s · 视频延迟 2.28 s · 支持模态 音视文全模态 · 8K 上",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "0.55 秒"
      },
      {
        "label": "显存占用",
        "val": "6G"
      },
      {
        "label": "磁盘空间",
        "val": "≥11.2G"
      }
    ],
    "raw": "X5：单流 103.1 TPS · 音频延迟 0.55 s · 视频延迟 2.28 s · 支持模态 音视文全模态 · 8K 上下文 · NVFP4 (pico-wemm)\nX3：单流 57.1 TPS · 音频延迟 1.10 s · 视频延迟 3.89 s · 支持模态 音视文全模态 · 8K 上下文 · NVFP4 (pico-wemm)"
  },
  {
    "id": "m-40873021",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Kandinsky ImageSR 2.0",
    "hw": "Thor",
    "tag": "图像处理 · MXFP8 + SDPA",
    "vram": "16G",
    "disk": "≥15.5G",
    "quantLine": "X5：512 超分 0.79 s · 1024 超分 6.89 s · 加速比 2.71× · 最高规格 2× 无损超分 · M",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "0.79 秒"
      },
      {
        "label": "显存占用",
        "val": "16G"
      },
      {
        "label": "磁盘空间",
        "val": "≥15.5G"
      }
    ],
    "raw": "X5：512 超分 0.79 s · 1024 超分 6.89 s · 加速比 2.71× · 最高规格 2× 无损超分 · MXFP8 + SDPA\nX3：512 超分 2.17 s · 1024 超分 19.30 s · 加速比 2.13× · 最高规格 2× 无损超分 · INT8 + FP16"
  },
  {
    "id": "m-663b5922",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Dust Research v1 9B",
    "hw": "Thor",
    "tag": "3D 生成 · Q4_K_M",
    "vram": "18G",
    "disk": "≥6.7G",
    "quantLine": "X5：单流 42.8 TPS · 8并发 246.1 TPS · Prefill 3231 TPS · TTFT 1.26 s ",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "1.26 秒"
      },
      {
        "label": "显存占用",
        "val": "18G"
      },
      {
        "label": "磁盘空间",
        "val": "≥6.7G"
      }
    ],
    "raw": "X5：单流 42.8 TPS · 8并发 246.1 TPS · Prefill 3231 TPS · TTFT 1.26 s · 256K 上下文 · Q4_K_M\nX3：单流 25.9 TPS · 8并发 158.0 TPS · Prefill 759.6 TPS · TTFT — · 256K 上下文 · Q4_K_M"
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
    "quantLine": "X5：文本延迟 3.99 ms · 图像延迟 10.07 ms · 批量耗时 8图 29.6ms · 向量维度 768 维 · ",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "3.99 ms"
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
    "raw": "X5：文本延迟 3.99 ms · 图像延迟 10.07 ms · 批量耗时 8图 29.6ms · 向量维度 768 维 · FP8\nX3：文本延迟 8.28 ms · 图像延迟 16.70 ms · 批量耗时 8图 69.0ms · 向量维度 768 维 · FP16"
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
    "quantLine": "X5：单次延迟 8.80 ms · 8并发 33.57 ms · 并发吞吐 223 req/s · 加速比 2.80× · FP",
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
    "raw": "X5：单次延迟 8.80 ms · 8并发 33.57 ms · 并发吞吐 223 req/s · 加速比 2.80× · FP16\nX3：单次延迟 17.43 ms · 4并发 36.48 ms · 并发吞吐 105 req/s · 加速比 2.46× · FP16"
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
    "quantLine": "X5：文本延迟 10.52 ms · 图像延迟 66.96 ms · 视频延迟 62.95 ms · 模型档位 0.6B – 2",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "10.52 ms"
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
    "raw": "X5：文本延迟 10.52 ms · 图像延迟 66.96 ms · 视频延迟 62.95 ms · 模型档位 0.6B – 26B · 8K 上下文 · BF16\nX3：文本延迟 32.52 ms · 图像延迟 158.2 ms · 视频延迟 150.0 ms · 模型档位 0.6B – 26B · 8K 上下文 · BF16"
  },
  {
    "id": "m-95ab2309",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "Liquid AI d1 2B",
    "hw": "Thor",
    "tag": "多模态决策 · BF16",
    "vram": "6.7G",
    "disk": "≥4.8G",
    "quantLine": "X5：文本延迟 15.1 ms · 图像延迟 86–97 ms · 音频延迟 25.6 ms · 8K 长文 356 ms · ",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "15.1 ms"
      },
      {
        "label": "显存占用",
        "val": "6.7G"
      },
      {
        "label": "磁盘空间",
        "val": "≥4.8G"
      }
    ],
    "raw": "X5：文本延迟 15.1 ms · 图像延迟 86–97 ms · 音频延迟 25.6 ms · 8K 长文 356 ms · 8K–64K 上下文 · BF16\nX3：文本延迟 37.5 ms · 端到端 505 ms (4K) · 加速比 1.79× (4K) · 模型档位 2.17B / 1.92B · 8K–64K 上下文 · BF16"
  },
  {
    "id": "m-dcf6148f",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "YOLO26",
    "hw": "Thor",
    "tag": "计算机视觉 · TensorRT FP16",
    "vram": "4.4G",
    "disk": "≥1.0G",
    "quantLine": "X5：4路帧率 242.3 FPS · P50 延迟 15.9 ms · 内置任务 全 5 类任务 · 模型档位 n / s /",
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
    "raw": "X5：4路帧率 242.3 FPS · P50 延迟 15.9 ms · 内置任务 全 5 类任务 · 模型档位 n / s / m / l / x · TensorRT FP16\nX3：4路帧率 139.5 FPS · P50 延迟 28.9 ms · 内置任务 全 5 类任务 · 最高规格 JP6 & JP7 · TensorRT FP16"
  },
  {
    "id": "m-131bc0c0",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "BEN3",
    "hw": "Thor",
    "tag": "图像处理 · TensorRT FP16",
    "vram": "6G",
    "disk": "≥1.6G",
    "quantLine": "X5：1080p 抠图 29.9 ms · 端到端 58.3 ms · 720p 视频 32.0 FPS · 加速比 4.08×",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "29.9 ms"
      },
      {
        "label": "显存占用",
        "val": "6G"
      },
      {
        "label": "磁盘空间",
        "val": "≥1.6G"
      }
    ],
    "raw": "X5：1080p 抠图 29.9 ms · 端到端 58.3 ms · 720p 视频 32.0 FPS · 加速比 4.08× · TensorRT FP16\nX3：1080p 抠图 96.4 ms · 端到端 139.2 ms · 720p 视频 16帧 1.53s · 加速比 2.54× · Outlier-BF16 + FP16"
  },
  {
    "id": "m-f93c3e41",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "LLaDA 3.0 Live",
    "hw": "Thor",
    "tag": "实时语音 · NVFP4 + FP8 (pico)",
    "vram": "18G",
    "disk": "≥9.9G",
    "quantLine": "X5：单流 138.1 TPS · 单次延迟 43.9 ms · 实时倍率 RTF 0.131 · 8并发 308 ms · 6",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "43.9 ms"
      },
      {
        "label": "显存占用",
        "val": "18G"
      },
      {
        "label": "磁盘空间",
        "val": "≥9.9G"
      }
    ],
    "raw": "X5：单流 138.1 TPS · 单次延迟 43.9 ms · 实时倍率 RTF 0.131 · 8并发 308 ms · 64K 上下文 · NVFP4 + FP8 (pico)\nX3：单流 82.0 TPS · 单次延迟 74.8 ms · 实时倍率 RTF 0.205 · 4并发 260 ms · 32K 上下文 · NVFP4 + FP8 (pico)"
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
    "quantLine": "X5：单次延迟 60.67 ms · 批量耗时 4图 107.8ms · 4并发 143.8 ms · 加速比 5.42× · ",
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
    "raw": "X5：单次延迟 60.67 ms · 批量耗时 4图 107.8ms · 4并发 143.8 ms · 加速比 5.42× · FP16\nX3：单次延迟 86.89 ms · 批量耗时 3图 242.0ms · 4并发 305.8 ms · 加速比 3.38× · INT8 W8A16 / BF16"
  },
  {
    "id": "m-604adfc9",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Fish Audio Realtime1 Mini Thinker",
    "hw": "Thor",
    "tag": "实时语音 · NVFP4 + MTP",
    "vram": "25.9G",
    "disk": "≥24.3G",
    "quantLine": "X5：单流 123.7 TPS · 并发 153.5 TPS · Prefill 444 TPS · TTFT 81 ms · ",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "81 ms"
      },
      {
        "label": "显存占用",
        "val": "25.9G"
      },
      {
        "label": "磁盘空间",
        "val": "≥24.3G"
      }
    ],
    "raw": "X5：单流 123.7 TPS · 并发 153.5 TPS · Prefill 444 TPS · TTFT 81 ms · 256K 上下文 · NVFP4 + MTP\nX3：单流 51.7 TPS · 并发 67.7 TPS · Prefill 366 TPS · TTFT 139 ms · 64K 上下文 · NVFP4 + MTP"
  },
  {
    "id": "m-c7648048",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "PaddleOCR-VL 1.8",
    "hw": "Thor",
    "tag": "文字识别 · 纯 BF16 零量化",
    "vram": "12G",
    "disk": "≥8.3G",
    "quantLine": "X5：TTFT 135.5 ms · 单流 291.8 tok/s · 8并发 2.44 页/s · 加速比 1.65× · 纯",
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
    "raw": "X5：TTFT 135.5 ms · 单流 291.8 tok/s · 8并发 2.44 页/s · 加速比 1.65× · 纯 BF16 零量化\nX3：TTFT 368.1 ms · 单流 199.0 tok/s · 8并发 1.30 页/s · 加速比 1.21× · 纯 BF16 零量化"
  },
  {
    "id": "m-49c81f81",
    "group": "ocr_rag",
    "featured": false,
    "isNew": false,
    "name": "Apple FLiTo 3D",
    "hw": "Thor",
    "tag": "3D 生成 · BF16",
    "vram": "14.5G",
    "disk": "≥9.7G",
    "quantLine": "X5：端到端 2.06 s · 生成耗时 SDF 1.39 s · 大图/长片 PBR 43.7 s · 1080p 抠图 22",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "229 ms"
      },
      {
        "label": "显存占用",
        "val": "14.5G"
      },
      {
        "label": "磁盘空间",
        "val": "≥9.7G"
      }
    ],
    "raw": "X5：端到端 2.06 s · 生成耗时 SDF 1.39 s · 大图/长片 PBR 43.7 s · 1080p 抠图 229 ms · BF16\nX3：端到端 3.70 s · 生成耗时 SDF 2.89 s · 大图/长片 PBR 75.8 s · 1080p 抠图 290 ms · BF16"
  },
  {
    "id": "m-82fd1ada",
    "group": "ocr_rag",
    "featured": true,
    "isNew": true,
    "name": "H2O-Lightning-4B",
    "hw": "Thor",
    "tag": "多模态决策 · BF16",
    "vram": "16G",
    "disk": "≥9.8G",
    "quantLine": "X5：Prefill 10,674 tok/s · 8并发 11,719 tok/s · 图像延迟 79 / 246 ms · ",
    "metrics3": [
      {
        "label": "单次耗时",
        "val": "246 ms"
      },
      {
        "label": "显存占用",
        "val": "16G"
      },
      {
        "label": "磁盘空间",
        "val": "≥9.8G"
      }
    ],
    "raw": "X5：Prefill 10,674 tok/s · 8并发 11,719 tok/s · 图像延迟 79 / 246 ms · 视频延迟 87 / 129 ms · 16K–128K 上下文 · BF16\nX3：Prefill 3,580 tok/s · 8并发 3,760 tok/s · 图像延迟 129 / 774 ms · 视频延迟 213 / 401 ms · 16K–128K 上下文 · BF16"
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
    "quantLine": "X5：向量维度 1024 维 · 支持模态 图 / 文 / 16帧视频 · 架构模式 CUDA Graph · 部署方式 cuD",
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
    "raw": "X5：向量维度 1024 维 · 支持模态 图 / 文 / 16帧视频 · 架构模式 CUDA Graph · 部署方式 cuDNN SDPA · BF16\nX3：向量维度 1024 维 · 支持模态 图 / 文 / 视频 · 架构模式 CUDA Graph · 部署方式 FlashAttn-2 · BF16"
  }
];

const QUANT_CODE_REPO = [
  {
    "name": "Thor · MiniCPM5-2B",
    "prefill": "7,459 TPS",
    "sec": 4.4,
    "ctx": "128K 上下文",
    "highlight": true
  },
  {
    "name": "Thor · Inkling 2 Mini",
    "prefill": "6,710 TPS",
    "sec": 4.9,
    "ctx": "1M 上下文",
    "highlight": true
  },
  {
    "name": "Thor×2 · Qwen 4 35B A3B TP2",
    "prefill": "6,400 TPS",
    "sec": 5.1,
    "ctx": "3M 上下文",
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
    "models": "支持 85 款单机模型",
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
    "models": "全系 96 款满血运行",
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
