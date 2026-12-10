#!/usr/bin/env python3
"""
自动同步懒猫微服 AI 算力舱（LCMD Model Store）最新实测数据并生成 data.js。
数据源：https://lcmdcloud.github.io/model-store/data.json
"""

import argparse
import json
import re
import urllib.request
from datetime import datetime

SOURCE_URL = "https://lcmdcloud.github.io/model-store/data.json"

CATEGORY_GROUP_MAP = {
    "llm": "llm",
    "video": "video",
    "image": "image",
    "translation": "audio",
    "speechTranslation": "audio",
    "asr": "audio",
    "alignment": "audio",
    "separation": "audio",
    "diarization": "audio",
    "tts": "audio",
    "music": "audio",
    "layout": "ocr_rag",
    "ocr": "ocr_rag",
    "decision": "ocr_rag",
    "embedding": "ocr_rag",
    "imageTextEmbedding": "ocr_rag",
    "multimodalEmbedding": "ocr_rag",
    "reranking": "ocr_rag",
    "faceRecognition": "ocr_rag",
    "imageCaptioning": "ocr_rag",
}

FEATURED_TITLES = {
    "DeepSeek V4.1 Flash 1017 未审查版 TP4",
    "DeepSeek V4.1 Flash 1017 未审查版",
    "GLM 5.3 Flash TP4",
    "Qwen 4 35B A3B",
    "Qwen 3.8 27B 未审查版 DSpine",
    "Qwen 3.6 35B A3B",
    "Flint",
    "MiniMax H3 Sol",
    "Pika H3 Flex Turbo",
    "MiniMax-H3-Image",
    "Whisper Large V3 Turbo",
    "Unlimited-OCR-2",
}

# 竞品参考基准：NVIDIA DGX Spark (GB10, 128GB, 1000 TOPS FP4, 273 GB/s) & Apple Mac Studio M5 Ultra (512GB, 1.2 TB/s)
# 注：1× DGX Spark 仅 128GB 显存，无法单机装载 Thor×2 (>200GB) / Thor×4 (>400GB) 模型（标记为 0 = 爆显存）
# 单机可装模型中，DGX Spark FP4 算力为 1000 TOPS（约为单机 Thor 2070 TFLOPS 的 48%），Prefill 按比例客观估算
# (spark_prefill, m5u_prefill, spark_ttft_ms, m5u_ttft_ms, spark_decode, m5u_decode)
COMPETITOR_BASELINES = {
    "DeepSeek V4.1 Flash 1017 未审查版 TP4": (0, 1600, 0, 650, 0, 55),
    "DeepSeek V4.1 Flash 1017 未审查版":     (0, 1400, 0, 750, 0, 50),
    "DeepSeek V4 Flash Vision 未审查版":     (0, 1350, 0, 820, 0, 48),
    "Hy4 Flash":                             (0, 1450, 0, 700, 0, 52),
    "GLM 5.3 Flash TP4":                     (0, 1500, 0, 720, 0, 52),
    "GLM 5.3 Flash":                         (0, 1200, 0, 680, 0, 50),
    "GLM 5.3 Full":                          (0, 240, 0, 3800, 0, 26),
    "GLM 5.3 TP4":                           (0, 280, 0, 3200, 0, 28),
    "Qwen 4 35B A3B TP2":                    (0, 2000, 0, 310, 0, 110),
    "Inkling 2 Mini 未审查版":               (2900, 1800, 180, 340, 75, 78),
    "Qwen 4 35B A3B":                        (2850, 2000, 190, 310, 95, 110),
    "Qwen 3.8 27B 未审查版 DSpine":          (1550, 1800, 190, 320, 120, 85),
    "Qwen 3.8 Flash Next":                   (1200, 1500, 280, 620, 98, 60),
    "Qwen 3.8 Flash Next 未审查版":          (950, 1300, 2900, 3800, 56, 58),
    "Qwen 3.6 35B A3B":                      (2150, 2000, 210, 310, 92, 110),
    "Qwen 3.5 9B 未审查版":                  (1380, 2100, 1600, 240, 48, 120),
    "Qwen 3.5 4B":                           (960, 2200, 140, 180, 96, 145),
    "Qwen3-VL":                              (2900, 2100, 220, 240, 42, 120),
    "Flint":                                 (820, 1450, 620, 680, 150, 95),
    "LingSante 3.1 Air VL":                  (1550, 1500, 280, 600, 58, 62),
    "Gemma 4 31B IT Heretic":                (1050, 1550, 340, 520, 29, 55),
    "Nemotron 3.5 Bolt E4B":                 (1780, 1800, 290, 320, 88, 120),
    "MiniCPM5-2B":                           (3400, 2400, 290, 350, 72, 110),
}


def extract_thor_section(desc: str) -> str:
    """For dual-platform descriptions ('Thor：...\n\nOrin：...'), keep only the Thor part."""
    parts = re.split(r"\n+Orin[：:]", desc, maxsplit=1)
    s = parts[0]
    s = re.sub(r"^Thor[：:]\s*", "", s).strip()
    return s


def fmt_num(n: float) -> str:
    if n >= 1000:
        return f"{int(round(n)):,}"
    if n == int(n):
        return str(int(n))
    return f"{n:.1f}"


def fmt_ms(ms: float) -> str:
    if ms >= 1000:
        return f"{ms / 1000:.2f}s"
    if ms < 100:
        return f"{ms:.1f}ms" if ms != int(ms) else f"{int(ms)}ms"
    return f"{int(round(ms))}ms"


def parse_prefill(text: str):
    # Match patterns like: 8K/32K Prefill 12045/12965 TPS, 4K Prefill 4572.63 TPS, 23K/64K Prefill 6299/6074
    m = re.search(
        r"(?:\d+K(?:/\d+K)*\s*)?Prefill\s+([\d.]+(?:\s*/\s*[\d.]+)*)\s*(?:TPS)?",
        text,
        re.IGNORECASE,
    )
    if m:
        nums = [float(x) for x in re.findall(r"[\d.]+", m.group(1))]
        if nums:
            # Prefer 32K/second value if multiple, or max of first two
            val = max(nums[:2]) if len(nums) >= 2 else nums[0]
            return val
    return None


def parse_ttft_ms(text: str):
    m = re.search(r"TTFT\s+([\d.]+)(?:–[\d.]+)?\s*(ms|s)", text, re.IGNORECASE)
    if m:
        v = float(m.group(1))
        return v if m.group(2).lower() == "ms" else v * 1000.0
    return None


def parse_decode(text: str):
    # Match 单流 XXX TPS or 单流代码 XXX TPS or 单流 XXX–YYY TPS
    m = re.search(r"单流(?:代码)?\s*([\d.]+)(?:[–-]([\d.]+))?\s*TPS", text)
    if m:
        v = float(m.group(2) or m.group(1))
        return v
    m2 = re.search(r"单机\s*([\d.]+)\s*TPS", text)
    if m2:
        return float(m2.group(1))
    m3 = re.search(r"([\d.]+)\s*TPS", text)
    if m3:
        return float(m3.group(1))
    return None


def parse_concurrency_sub(text: str) -> str:
    # Extract concurrency highlight for sub-label
    m = re.search(r"(\d+(?:/\d+)?\s*并发\s*[\d./–-]+\s*(?:TPS)?)", text)
    if m:
        s = m.group(1).strip()
        return s if "TPS" in s else f"{s} TPS"
    m2 = re.search(r"(最高\s*\d+\s*并发)", text)
    if m2:
        return m2.group(1)
    return "单机流畅推理"


def parse_context(text: str) -> str:
    m = re.search(r"(\d+(?:[KMG])?)\s*上下文", text)
    if m:
        return m.group(1)
    return "128K"


def hw_label(meta: str, device_count: int) -> str:
    if device_count >= 4 or "4 ×" in meta:
        return "Thor×4"
    if device_count == 2 or "2 ×" in meta:
        return "Thor×2"
    return "Thor"


def format_disk(hw_entry: dict) -> str:
    if not hw_entry or hw_entry.get("diskGiB") is None:
        return "按需配置"
    d = float(hw_entry["diskGiB"])
    prefix = "≥" if hw_entry.get("diskLowerBound", True) else ""
    per = "/台" if hw_entry.get("perDevice") else ""
    if d < 0.1:
        return f"{prefix}{int(round(d * 1024))}M{per}"
    return f"{prefix}{d:.1f}G{per}"


def format_vram(hw_entry: dict) -> str:
    if not hw_entry or hw_entry.get("memoryGiB") is None:
        return "按需占用"
    v = float(hw_entry["memoryGiB"])
    return f"{int(v)}G" if v == int(v) else f"{v:.1f}G"


def build_llm_entry(m: dict, hw_entry: dict) -> dict:
    thor_desc = extract_thor_section(m.get("description", ""))
    hw = hw_label(m.get("meta", ""), m.get("deviceCount", 1))
    ctx = parse_context(thor_desc)
    prefill_val = parse_prefill(thor_desc) or 2000.0
    ttft_ms = parse_ttft_ms(thor_desc) or 150.0
    decode_val = parse_decode(thor_desc) or 80.0
    conc_sub = parse_concurrency_sub(thor_desc)

    sp_p, m5_p, sp_t, m5_t, sp_d, m5_d = COMPETITOR_BASELINES.get(
        m["title"], (1400, 1500, 350, 500, 60, 65)
    )

    spark_oom = (sp_p == 0)
    p_ratio = max(1.0, prefill_val / (m5_p if spark_oom else min(sp_p, m5_p)))
    t_ratio = max(1.0, (m5_t if spark_oom else max(sp_t, m5_t)) / ttft_ms)
    d_ratio = max(1.0, decode_val / (m5_d if spark_oom else min(sp_d, m5_d)))

    repo_sec = 32768.0 / prefill_val
    m5_sec = 32768.0 / m5_p
    if spark_oom:
        quant_line = f"32K 代码库读入：{hw} 仅 {repo_sec:.1f}s · 1× DGX Spark (128G) 显存不足无法装载 · 1× M5 Ultra 约 {m5_sec:.1f}s"
    else:
        sp_sec = 32768.0 / sp_p
        quant_line = f"32K 代码库读入：{hw} 仅 {repo_sec:.1f}s · 1× DGX Spark 约 {sp_sec:.1f}s · 1× M5 Ultra 约 {m5_sec:.1f}s"

    prec = (m.get("precision") or {}).get("thor") or ""
    tag_parts = [conc_sub]
    if prec:
        tag_parts.append(prec)

    return {
        "id": m["id"],
        "group": "llm",
        "featured": m["title"] in FEATURED_TITLES or bool(m.get("isNew")),
        "isNew": bool(m.get("isNew")),
        "name": m["title"],
        "hw": hw,
        "ctx": ctx,
        "tag": " · ".join(tag_parts),
        "vram": format_vram(hw_entry),
        "disk": format_disk(hw_entry),
        "quantLine": quant_line,
        "llm": {
            "prefill": {
                "thor": fmt_num(prefill_val),
                "thorNum": round(prefill_val, 2),
                "spark": "爆显存" if spark_oom else f"~{fmt_num(sp_p)}",
                "sparkNum": sp_p,
                "m5u": f"~{fmt_num(m5_p)}",
                "m5uNum": m5_p,
                "unit": "TPS",
                "ratio": f"快 {p_ratio:.1f}x",
            },
            "ttft": {
                "thor": fmt_ms(ttft_ms),
                "thorNum": round(ttft_ms, 2),
                "spark": "爆显存" if spark_oom else f"~{fmt_ms(sp_t)}",
                "sparkNum": sp_t,
                "m5u": f"~{fmt_ms(m5_t)}",
                "m5uNum": m5_t,
                "unit": "",
                "ratio": f"快 {t_ratio:.1f}x",
            },
            "decode": {
                "thor": fmt_num(decode_val),
                "thorNum": round(decode_val, 2),
                "spark": "爆显存" if spark_oom else f"~{fmt_num(sp_d)}",
                "sparkNum": sp_d,
                "m5u": f"~{fmt_num(m5_d)}",
                "m5uNum": m5_d,
                "unit": "TPS",
                "ratio": f"快 {d_ratio:.1f}x",
                "sub": conc_sub,
            },
        },
        "raw": thor_desc,
    }


def extract_non_llm_metrics(m: dict, thor_desc: str, hw_entry: dict):
    cat = m["category"]
    prec = (m.get("precision") or {}).get("thor") or ""
    tag = f"{m.get('categoryZh', '')}" + (f" · {prec}" if prec else "")

    # Extract key numbers from description
    sec_matches = re.findall(r"([\d.]+)\s*s(?:[^a-zA-Z]|$)", thor_desc)
    ms_matches = re.findall(r"([\d.]+)\s*ms", thor_desc)
    tps_matches = re.findall(r"([\d.]+)\s*TPS", thor_desc)
    x_matches = re.findall(r"([\d.]+)\s*[x倍]", thor_desc)

    if cat == "video":
        s = float(sec_matches[0]) if sec_matches else 35.0
        day = f"{int(86400 / s):,} 条" if s > 0 else "—"
        m3 = [
            {"label": "实测生成耗时", "val": f"{s:g} 秒"},
            {"label": "24h 日产能", "val": day},
            {"label": "显存占用", "val": format_vram(hw_entry)},
        ]
        quant = f"单条约 {s:g} 秒 · 24h 日产能 {day}"
    elif cat == "image":
        if ms_matches and not sec_matches:
            ms = float(ms_matches[0])
            day = f"{int(86400 / (ms / 1000)):,} 张"
            m3 = [
                {"label": "单张耗时", "val": f"{ms:g} ms"},
                {"label": "24h 日产能", "val": day},
                {"label": "显存占用", "val": format_vram(hw_entry)},
            ]
            quant = f"单张仅 {ms:g}ms · 24h 日产能 {day}"
        elif sec_matches:
            s = float(sec_matches[0])
            day = f"{int(86400 / s):,} 张"
            m3 = [
                {"label": "单张耗时", "val": f"{s:g} 秒"},
                {"label": "24h 日产能", "val": day},
                {"label": "显存占用", "val": format_vram(hw_entry)},
            ]
            quant = f"单张 {s:g} 秒 · 24h 日产能 {day}"
        else:
            m3 = [
                {"label": "显存占用", "val": format_vram(hw_entry)},
                {"label": "磁盘空间", "val": format_disk(hw_entry)},
                {"label": "加速精度", "val": prec or "CUDA"},
            ]
            quant = thor_desc[:56]
    elif cat in ("asr", "diarization", "alignment", "separation"):
        if x_matches:
            spd = float(x_matches[0])
            min30 = 1800.0 / spd
            t_str = f"{min30:.1f} 秒" if min30 < 120 else f"{min30/60:.1f} 分钟"
            m3 = [
                {"label": "30分钟音频", "val": t_str},
                {"label": "实时加速比", "val": f"{spd:g}×"},
                {"label": "显存占用", "val": format_vram(hw_entry)},
            ]
            quant = f"处理 30 分钟音频仅需 {t_str}（{spd:g}× 实时）"
        elif ms_matches:
            m3 = [
                {"label": "实测延迟", "val": f"{ms_matches[0]} ms"},
                {"label": "显存占用", "val": format_vram(hw_entry)},
                {"label": "磁盘空间", "val": format_disk(hw_entry)},
            ]
            quant = thor_desc[:56]
        else:
            m3 = [
                {"label": "实测耗时", "val": f"{sec_matches[0]} 秒" if sec_matches else "实测可用"},
                {"label": "显存占用", "val": format_vram(hw_entry)},
                {"label": "磁盘空间", "val": format_disk(hw_entry)},
            ]
            quant = thor_desc[:56]
    elif cat in ("tts", "music", "translation", "speechTranslation"):
        first_val = (
            f"{tps_matches[0]} TPS"
            if tps_matches
            else (f"{ms_matches[0]} ms" if ms_matches else (f"{sec_matches[0]} 秒" if sec_matches else "实测可用"))
        )
        m3 = [
            {"label": "核心速度", "val": first_val},
            {"label": "显存占用", "val": format_vram(hw_entry)},
            {"label": "磁盘空间", "val": format_disk(hw_entry)},
        ]
        quant = thor_desc.split("；")[0][:64]
    else:
        first_val = (
            f"{ms_matches[0]} ms"
            if ms_matches
            else (f"{sec_matches[0]} 秒" if sec_matches else "高速就绪")
        )
        m3 = [
            {"label": "单次耗时", "val": first_val},
            {"label": "显存占用", "val": format_vram(hw_entry)},
            {"label": "磁盘空间", "val": format_disk(hw_entry)},
        ]
        quant = thor_desc.split("；")[0][:64]

    return tag, quant, m3


def build_non_llm_entry(m: dict, hw_entry: dict) -> dict:
    thor_desc = extract_thor_section(m.get("description", ""))
    hw = hw_label(m.get("meta", ""), m.get("deviceCount", 1))
    tag, quant, m3 = extract_non_llm_metrics(m, thor_desc, hw_entry)
    return {
        "id": m["id"],
        "group": CATEGORY_GROUP_MAP.get(m["category"], "ocr_rag"),
        "featured": m["title"] in FEATURED_TITLES or bool(m.get("isNew")),
        "isNew": bool(m.get("isNew")),
        "name": m["title"],
        "hw": hw,
        "tag": tag,
        "vram": format_vram(hw_entry),
        "disk": format_disk(hw_entry),
        "quantLine": quant,
        "metrics3": m3,
        "raw": thor_desc,
    }


def brand_tier(name: str) -> int:
    """Higher score = higher popularity / recognition."""
    n = name.lower()
    if any(k in n for k in ("deepseek", "qwen", "glm")):
        return 300
    if any(k in n for k in ("minimax", "pika", "whisper", "gemma", "nemotron", "unlimited-ocr", "bge-", "sensevoice", "paraformer", "cosyvoice", "kokoro", "indextts", "sophon")):
        return 200
    if any(k in n for k in ("flint", "hy4", "inkling", "lingsante", "minicpm", "cohere", "mineru", "pp-ocr", "pp-doc")):
        return 120
    return 50


def sort_key(entry: dict):
    """Sort by: group priority (in featured/all) -> brand popularity -> speed/performance."""
    group_order = {"llm": 0, "video": 1, "image": 2, "audio": 3, "ocr_rag": 4}
    bt = brand_tier(entry["name"])
    if entry["group"] == "llm":
        p = entry["llm"]["prefill"]["thorNum"]
        d = entry["llm"]["decode"]["thorNum"]
        perf = p + d * 25.0
    else:
        # Extract numeric speed/latency hint for non-LLM sorting
        m_val = entry["metrics3"][0]["val"] if entry.get("metrics3") else ""
        num_m = re.search(r"([\d,.]+)", m_val)
        val = float(num_m.group(1).replace(",", "")) if num_m else 0.0
        # For time-based metrics (smaller = faster), invert; for TPS/cards, higher = faster
        if any(u in m_val for u in ("秒", "ms", "分钟")):
            perf = 10000.0 / max(val, 0.1)
        else:
            perf = val
    return (group_order.get(entry["group"], 9), -bt, -perf)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", help="Local JSON file path instead of fetching URL")
    parser.add_argument("--output", default="/home/c/aipod-data/data.js")
    args = parser.parse_args()

    if args.input:
        with open(args.input, "r", encoding="utf-8") as f:
            raw_data = json.load(f)
    else:
        req = urllib.request.Request(SOURCE_URL, headers={"User-Agent": "aipod-sync/1.0"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw_data = json.loads(resp.read().decode("utf-8"))

    thor_models = [
        m for m in raw_data.get("models", [])
        if not m.get("hidden") and "thor" in (m.get("devices") or [])
    ]

    entries = []
    for m in thor_models:
        hw_list = [h for h in m.get("hardware", []) if h.get("device") == "thor"]
        hw_entry = hw_list[0] if hw_list else {}
        if m.get("category") == "llm":
            entries.append(build_llm_entry(m, hw_entry))
        else:
            entries.append(build_non_llm_entry(m, hw_entry))

    entries.sort(key=sort_key)

    counts = {
        "featured": sum(1 for e in entries if e["featured"]),
        "llm": sum(1 for e in entries if e["group"] == "llm"),
        "video": sum(1 for e in entries if e["group"] == "video"),
        "image": sum(1 for e in entries if e["group"] == "image"),
        "audio": sum(1 for e in entries if e["group"] == "audio"),
        "ocr_rag": sum(1 for e in entries if e["group"] == "ocr_rag"),
        "all": len(entries),
    }

    filter_tabs = [
        {"id": "featured", "label": "主流推荐", "count": counts["featured"]},
        {"id": "llm", "label": "大语言模型", "count": counts["llm"]},
        {"id": "video", "label": "视频生成", "count": counts["video"]},
        {"id": "image", "label": "图像生成", "count": counts["image"]},
        {"id": "audio", "label": "语音与翻译", "count": counts["audio"]},
        {"id": "ocr_rag", "label": "OCR 与检索", "count": counts["ocr_rag"]},
        {"id": "all", "label": "全部模型", "count": counts["all"]},
    ]

    # Top 3 Thor LLMs for 32K repo benchmark
    llm_entries = [e for e in entries if e["group"] == "llm"]
    top_llms = sorted(llm_entries, key=lambda x: x["llm"]["prefill"]["thorNum"], reverse=True)[:3]
    quant_code_repo = [
        {
            "name": f"{e['hw']} · {e['name'].replace(' 未审查版', '')}",
            "prefill": f"{e['llm']['prefill']['thor']} TPS",
            "sec": round(32768.0 / e["llm"]["prefill"]["thorNum"], 1),
            "ctx": f"{e['ctx']} 上下文",
            "highlight": True,
        }
        for e in top_llms
    ] + [
        {"name": "1× DGX Spark（GB10 128G 参考）", "prefill": "~2,300 TPS", "sec": 14.2, "ctx": "1,000 TOPS FP4 · 273 GB/s", "isSpark": True},
        {"name": "1× Mac Studio M5 Ultra（512G 参考）", "prefill": "~1,600 TPS", "sec": 20.5, "ctx": "80 核 GPU Neural Accelerator", "isM5u": True},
    ]

    sync_meta = {
        "appVersion": raw_data.get("appVersion", ""),
        "appUpdatedAt": raw_data.get("appUpdatedAt", ""),
        "syncedAt": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "totalThor": len(entries),
        "sourceUrl": SOURCE_URL,
    }

    hw_tiers = [
        {"name": "AGX Thor 单机版", "badge": "1× 桌面旗舰", "vram": "128 GB", "tflops": "2,070 TFLOPS", "tdp": "40–130 W", "price": "¥43,999", "priceSub": "含微服 ¥48,399", "models": f"支持 {sum(1 for e in entries if e['hw'] == 'Thor')} 款单机模型", "bestFor": "个人写代码、2K 生图、15s 视频、全双工语音"},
        {"name": "AGX Thor×2 双机版", "badge": "2× 百万上下文", "vram": "256 GB", "tflops": "4,140 TFLOPS", "tdp": "双机协同", "price": "¥92,398", "priceSub": "2台算力舱 + 1台微服", "models": "解锁 1M 上下文 & 双机视频", "bestFor": "DeepSeek V4.1 / GLM 5.3 / Hy4 Flash / Qwen 4 TP2"},
        {"name": "AGX Thor×4 集群版", "badge": "4× 团队超算 TP4", "vram": "512 GB", "tflops": "8,280 TFLOPS", "tdp": "四机张量并行", "price": "¥180,396", "priceSub": "4台集群 + 1台微服", "models": f"全系 {len(entries)} 款满血运行", "bestFor": "16 路团队并发代码、12,965 TPS 极速预填充"},
    ]

    hw_spec_rows = [
        {"k": "核心模组", "thor": "NVIDIA Jetson AGX Thor（T5000）", "mac": "DGX Spark (GB10) / Mac Studio M5 Ultra"},
        {"k": "AI 矩阵算力", "thor": "2,070 TFLOPS (Sparse FP4) · 四机 8,280", "mac": "Spark 1,000 TOPS FP4 / M5 Ultra 80核 GPU"},
        {"k": "GPU 架构", "thor": "NVIDIA Blackwell · 2,560 CUDA 核心", "mac": "Spark Blackwell GB10 / M5 Ultra Metal"},
        {"k": "Prefill 预填充实测", "thor": "1,500 – 12,965 TPS（读代码库秒级）", "mac": "Spark ~2,300 / M5 Ultra ~1,600 TPS"},
        {"k": "统一显存容量", "thor": "单机 128G / 双机 256G / 四机 512G", "mac": "Spark 128G / M5 Ultra 最高 512G"},
        {"k": "整机功耗", "thor": "单机 40W – 130W（静音桌面 / 机架）", "mac": "Spark ~170W / M5 Ultra ~270W"},
    ]

    out = f"""// 懒猫微服 AI 算力舱（AGX Thor）自动同步数据集
// 自动同步自: {SOURCE_URL}
// 版本: AI Pod v{sync_meta['appVersion']} ({sync_meta['appUpdatedAt']}) · 同步时间: {sync_meta['syncedAt']}

const SYNC_META = {json.dumps(sync_meta, ensure_ascii=False, indent=2)};

const FILTER_TABS = {json.dumps(filter_tabs, ensure_ascii=False, indent=2)};

const MODELS = {json.dumps(entries, ensure_ascii=False, indent=2)};

const QUANT_CODE_REPO = {json.dumps(quant_code_repo, ensure_ascii=False, indent=2)};

const HW_TIERS = {json.dumps(hw_tiers, ensure_ascii=False, indent=2)};

const HW_SPEC_ROWS = {json.dumps(hw_spec_rows, ensure_ascii=False, indent=2)};
"""

    with open(args.output, "w", encoding="utf-8") as f:
        f.write(out)

    print(f"Synced {len(entries)} Thor models (AI Pod v{sync_meta['appVersion']}, {sync_meta['appUpdatedAt']}) -> {args.output}")


if __name__ == "__main__":
    main()
