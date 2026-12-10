// 懒猫微服 AI 算力舱 · Apple Pro Dark × 极客湾评测级交互
(function () {
  const state = {
    page: 'models',
    tab: 'featured',
    search: ''
  };

  function hwClass(hw) {
    if (hw === 'Thor×4') return 'thor4';
    if (hw === 'Thor×2') return 'thor2';
    return 'thor';
  }

  // ==================== 页面切换 ====================
  document.querySelectorAll('#mainTabs .main-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.page = btn.dataset.page;
      document.querySelectorAll('#mainTabs .main-tab').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === `page-${state.page}`));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // ==================== 界面 1：极客湾双条模型卡片 ====================
  function renderFilterPills() {
    const el = document.getElementById('filterPills');
    el.innerHTML = FILTER_TABS.map(t => `
      <button class="pill ${state.tab === t.id ? 'active' : ''}" data-tab="${t.id}">
        ${t.label.replace('🔥 ', '')}<span class="num">${t.count}</span>
      </button>
    `).join('');

    el.querySelectorAll('.pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.tab = btn.dataset.tab;
        renderFilterPills();
        renderCards();
      });
    });
  }

  function hwCountLabel(hw) {
    if (hw === 'Thor×4') return '4× Thor';
    if (hw === 'Thor×2') return '2× Thor';
    return '1× Thor';
  }

  function sparkCountLabel(hw) {
    if (hw === 'Thor×4') return '4× Spark';
    if (hw === 'Thor×2') return '2× Spark';
    return '1× Spark';
  }

  function modelIconSvg(m) {
    const n = m.name.toLowerCase();
    const img = (file, alt) => `<img src="icons/${file}" alt="${alt}" loading="lazy" />`;

    if (n.includes('deepseek')) return img('deepseek-color.svg', 'DeepSeek');
    if (n.includes('qwen')) return img('qwen-color.svg', 'Qwen');
    if (n.includes('glm')) return img('zhipu-color.svg', 'GLM');
    if (n.includes('gemma')) return img('gemma-color.svg', 'Gemma');
    if (n.includes('nemotron')) return img('nvidia-color.svg', 'NVIDIA');
    if (n.includes('minimax')) return img('minimax-color.svg', 'MiniMax');
    if (n.includes('pika')) return img('pika.svg', 'Pika');
    if (n.includes('whisper')) return img('openai.svg', 'OpenAI Whisper');
    if (n.includes('hy4') || n.includes('hy-')) return img('hunyuan-color.svg', 'Hunyuan');
    if (n.includes('cohere')) return img('cohere-color.svg', 'Cohere');
    if (n.includes('ernie') || n.includes('pp-')) return img('baidu-color.svg', 'Baidu');
    if (n.includes('fun-') || n.includes('paraformer') || n.includes('sensevoice')) return img('alibabacloud-color.svg', 'Alibaba');
    if (n.includes('demucs') || n.includes('wav2vec')) return img('meta-color.svg', 'Meta');
    if (n.includes('clipstral')) return img('mistral-color.svg', 'Mistral');

    if (m.group === 'video') {
      return '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="14" height="14" rx="2"/><path d="M16 10l6-3v10l-6-3Z"/></svg>';
    }
    if (m.group === 'image') {
      return '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/><path d="M21 15l-5-5L5 21"/></svg>';
    }
    if (m.group === 'audio') {
      return '<svg viewBox="0 0 24 24"><path d="M4 12v-1m4 4V9m4 8V7m4 6v-2m4 4V9"/></svg>';
    }
    if (m.group === 'ocr_rag') {
      return '<svg viewBox="0 0 24 24"><path d="M4 7V4h3M17 4h3v3M4 17v3h3M17 20h3v-3"/><rect x="7" y="8" width="10" height="8" rx="1"/></svg>';
    }
    return '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4M18 9h4m-4 6h4"/></svg>';
  }

  // 格式化带单位的数值（将数字与 秒 / s / ms / TPS / 条 / 张 / 分钟 / × 拆分排版）
  function fmtMetric(str) {
    return String(str).replace(
      /(~?<?[\d,.]+)\s*(秒\/条|秒\/张|条\/天|张\/天|条\/秒|张\/分|张\/秒|条\/s|张\/s|页\/s|次\/s|分钟|小时|ms|TPS|秒|条|张|s|×)/g,
      '$1<span class="u">$2</span>'
    );
  }

  // 高亮短句中的关键数字（避免误匹配 M4 Max / M5 Ultra 中的 M4/M5）
  function hlText(str) {
    return String(str).replace(
      /(?<![A-Za-z\d])(~?[\d,.]+(?:–[\d,.]+)?(?:\s*(?:秒|分钟|小时|条|张|×)|(?:\s?(?:ms|TPS|s|K|M))(?![A-Za-z])))/g,
      '<span class="hl-num">$1</span>'
    );
  }

  function renderColPanel({ title, dir, data, hw, isFocus, subText }) {
    const maxV = Math.max(data.thorNum, data.sparkNum, data.m5uNum);
    const hThor  = Math.max(6, (data.thorNum  / maxV) * 100).toFixed(1);
    const hSpark = data.sparkNum === 0 ? '2' : Math.max(6, (data.sparkNum / maxV) * 100).toFixed(1);
    const hM5u   = Math.max(6, (data.m5uNum   / maxV) * 100).toFixed(1);

    return `
      <div class="col-panel ${isFocus ? 'prefill-focus' : ''}">
        <div class="col-panel-head">
          <span class="col-panel-title">${title}</span>
          <span class="col-panel-dir">${dir}</span>
        </div>
        <div class="col-stage">
          <div class="col-item">
            <span class="col-val num">${fmtMetric(data.thor)}</span>
            <div class="col-bar thor" style="height:${hThor}%"></div>
          </div>
          <div class="col-item">
            <span class="col-val muted num">${fmtMetric(data.spark)}</span>
            <div class="col-bar spark" style="height:${hSpark}%"></div>
          </div>
          <div class="col-item">
            <span class="col-val dim num">${fmtMetric(data.m5u)}</span>
            <div class="col-bar m5u" style="height:${hM5u}%"></div>
          </div>
        </div>
        <div class="col-labels">
          <span class="col-lbl thor">${hwCountLabel(hw)}</span>
          <span class="col-lbl">${sparkCountLabel(hw)}</span>
          <span class="col-lbl">1× M5 Ultra</span>
        </div>
        <div class="col-sub">
          <span>${subText || (data.unit ? `单位: ${data.unit}` : '三机同台对比')}</span>
          <span class="col-ratio-tag">${data.ratio}</span>
        </div>
      </div>
    `;
  }

  function renderLlmCard(m) {
    const { prefill, ttft, decode } = m.llm;
    return `
      <article class="card" data-id="${m.id}">
        <div class="card-top">
          <div class="card-title-row">
            <div class="model-icon">${modelIconSvg(m)}</div>
            <div>
              <div class="card-title">${m.name}</div>
              <div class="card-sub">${m.tag}</div>
            </div>
          </div>
          <div class="badges">
            ${m.isNew ? '<span class="badge thor" style="background:#ffb340;color:#000;border-color:#ffb340">NEW</span>' : ''}
            <span class="badge ${hwClass(m.hw)}">${hwCountLabel(m.hw)}</span>
            <span class="badge ctx num">${m.ctx}</span>
          </div>
        </div>

        <div class="quant-pill">${hlText(m.quantLine)}</div>

        <div class="col-charts-3">
          ${renderColPanel({ title: 'PREFILL 预填充', dir: '越高越好 ↑', data: prefill, hw: m.hw, isFocus: true })}
          ${renderColPanel({ title: 'TTFT 首字延迟', dir: '越低越好 ↓', data: ttft, hw: m.hw, isFocus: false })}
          ${renderColPanel({ title: 'DECODE 解码', dir: '越高越好 ↑', data: decode, hw: m.hw, isFocus: false, subText: decode.sub })}
        </div>

        <div class="card-foot num">
          <span>VRAM ${m.vram} · DISK ${m.disk}</span>
          <span>RAW DATA →</span>
        </div>
      </article>
    `;
  }

  function renderMediaCard(m) {
    return `
      <article class="card" data-id="${m.id}">
        <div class="card-top">
          <div class="card-title-row">
            <div class="model-icon">${modelIconSvg(m)}</div>
            <div>
              <div class="card-title">${m.name}</div>
              <div class="card-sub">${m.tag}</div>
            </div>
          </div>
          <div class="badges">
            ${m.isNew ? '<span class="badge thor" style="background:#ffb340;color:#000;border-color:#ffb340">NEW</span>' : ''}
            <span class="badge ${hwClass(m.hw)}">${hwCountLabel(m.hw)}</span>
          </div>
        </div>

        <div class="quant-pill">${hlText(m.quantLine)}</div>

        <div class="tri-metrics">
          ${m.metrics3.map(x => `
            <div class="tri-box">
              <div class="tri-val num">${fmtMetric(x.val)}</div>
              <div class="tri-lbl">${x.label}</div>
            </div>
          `).join('')}
        </div>

        <div class="card-foot num">
          <span>VRAM ${m.vram} · DISK ${m.disk}</span>
          <span>RAW DATA →</span>
        </div>
      </article>
    `;
  }

  function renderCards() {
    const kw = state.search.trim().toLowerCase();
    const list = MODELS.filter(m => {
      if (kw) return (m.name + m.tag + m.quantLine + m.raw).toLowerCase().includes(kw);
      if (state.tab === 'featured') return m.featured;
      if (state.tab === 'all') return true;
      return m.group === state.tab;
    });

    const grid = document.getElementById('cardsGrid');
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:56px;color:#63636e">未找到匹配模型</div>`;
      return;
    }

    grid.innerHTML = list.map(m => m.llm ? renderLlmCard(m) : renderMediaCard(m)).join('');
    grid.querySelectorAll('.card').forEach(c => {
      c.addEventListener('click', () => openModal(c.dataset.id));
    });
  }

  // ==================== 界面 2：速度量化 ====================
  function renderQuant() {
    const maxSec = Math.max(...QUANT_CODE_REPO.map(r => r.sec));
    document.getElementById('quantGrid').innerHTML = `
      <div class="q-card wide">
        <div class="q-head">
          <h2>01 / 写代码 · 读取 32K 代码仓库（约 2 万行代码）耗时柱形图</h2>
          <span>LOWER IS BETTER ↓ · 越矮越快</span>
        </div>
        <div class="vchart-wrap">
          ${QUANT_CODE_REPO.map(r => {
            const hPct = Math.max(5, (r.sec / maxSec) * 100).toFixed(1);
            const barCls = r.isM5u ? 'm5u' : r.isSpark ? 'spark' : '';
            const valCls = r.isM5u ? 'm5u' : r.isSpark ? 'spark' : '';
            return `
              <div class="vchart-col">
                <div class="vchart-val num ${valCls}">${r.sec}<span class="u">秒</span></div>
                <div class="vchart-bar ${barCls}" style="height:${hPct}%"></div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="vchart-labels">
          ${QUANT_CODE_REPO.map(r => `
            <div>
              <div class="vchart-name">${r.name}</div>
              <div class="vchart-meta num">${r.prefill}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="q-card">
        <div class="q-head">
          <h2>02 / 视频生成 · 单条耗时 &amp; 24h 产能</h2>
          <span>VIDEO THROUGHPUT</span>
        </div>
        <div class="q-rows">
          <div class="q-row">
            <div><div class="q-row-title">Pika H3 Flex Turbo LoRA</div><div class="q-row-sub">5 秒 · 640×384</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('2,787 条/天')}</div><div class="q-row-small">${fmtMetric('31.0 秒/条')}</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">MiniMax H3 Sol</div><div class="q-row-sub">5.125 秒 · 960×544</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('2,526 条/天')}</div><div class="q-row-small">${fmtMetric('34.2 秒/条')}</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">MiniMax H3 Duo（Thor×2）</div><div class="q-row-sub">832×480 · 20 步完整</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('2,322 条/天')}</div><div class="q-row-small">${fmtMetric('37.2 秒/条')}</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">Pika H3 Flex 高清</div><div class="q-row-sub">5 秒 · 1344×768</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('811 条/天')}</div><div class="q-row-small">${fmtMetric('106.5 秒/条')}</div></div>
          </div>
        </div>
      </div>

      <div class="q-card">
        <div class="q-head">
          <h2>03 / 图片生成 · 单张耗时 &amp; 24h 产能</h2>
          <span>IMAGE THROUGHPUT</span>
        </div>
        <div class="q-rows">
          <div class="q-row">
            <div><div class="q-row-title">Qwen Image 2.1 Turbo</div><div class="q-row-sub">512×512 · 8 步 · 支持编辑</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('26,181 张/天')}</div><div class="q-row-small">${fmtMetric('3.3 秒/张')}</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">Qwen Image 2.1 Heretic</div><div class="q-row-sub">512×512 · 20 步 · 18G 显存</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('15,157 张/天')}</div><div class="q-row-small">${fmtMetric('5.7 秒/张')}</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">MiniMax-H3-Image（2K 旗舰）</div><div class="q-row-sub">2048×2048 · 6 步 · 参考图编辑</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('6,471 张/天')}</div><div class="q-row-small">${fmtMetric('13.35 秒/张')}</div></div>
          </div>
        </div>
      </div>

      <div class="q-card">
        <div class="q-head">
          <h2>04 / 语音实战 · 处理 30 分钟音频耗时</h2>
          <span>AUDIO PIPELINE</span>
        </div>
        <div class="q-rows">
          <div class="q-row">
            <div><div class="q-row-title">Whisper Large V3 Turbo（识别）</div><div class="q-row-sub">100 种语言 · 4 并发 148× 实时</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('12.1 秒')}</div><div class="q-row-small">30 分钟音频</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">SenseVoiceSmall（中文识别）</div><div class="q-row-sub">仅 1G 显存 · 109× 实时</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('16.5 秒')}</div><div class="q-row-small">30 分钟中文</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">Nemotron 3 Diarization（多人分离）</div><div class="q-row-sub">最多 8 人 · 1h 仅 39.75s</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('19.9 秒')}</div><div class="q-row-small">30 分钟会议</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">Hy-SimulMT（英译中语音直译）</div><div class="q-row-sub">支持中英实时语音流</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('8.7 分钟')}</div><div class="q-row-small">30 分钟直译</div></div>
          </div>
        </div>
      </div>

      <div class="q-card">
        <div class="q-head">
          <h2>05 / 文档 OCR &amp; 语音合成吞吐</h2>
          <span>BATCH &amp; REALTIME</span>
        </div>
        <div class="q-rows">
          <div class="q-row">
            <div><div class="q-row-title">PP-OCRv6 Tiny（票证识别）</div><div class="q-row-sub">896×528 登机牌 · 仅 29M 磁盘</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('4,086 张/分')}</div><div class="q-row-small">${fmtMetric('68.1 张/秒')}</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">Unlimited-OCR-2（长文档 PDF）</div><div class="q-row-sub">支持百页连续高精度识别</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('72 秒')}</div><div class="q-row-small">100 页中文 PDF</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">Kokoro-82M（语音合成）</div><div class="q-row-sub">157 种音色 · 中文短句 101ms</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('15.45 条/秒')}</div><div class="q-row-small">4 并发吞吐</div></div>
          </div>
          <div class="q-row">
            <div><div class="q-row-title">Sophon-Realtime 4B（全双工）</div><div class="q-row-sub">首字 110ms · 首音 640ms</div></div>
            <div class="q-row-num num"><div class="q-row-big">${fmtMetric('2.49×')} <span class="u">双路</span></div><div class="q-row-small">RTF 0.56</div></div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 页面 3/4/5：套餐价格 + 1× Spark PK + 4× M5 Ultra PK ====================
  const BUNDLE_PRICES = [
    {
      name: '单台算力舱（不含微服）',
      badge: '1× Thor',
      price: '¥43,999',
      vram: '128 GB',
      tflops: '2,070 TFLOPS',
      tdp: '40–130 W',
      desc: '已有懒猫微服用户直接加购，单机畅跑 50+ 主流模型。'
    },
    {
      name: '单台算力舱 + 懒猫微服',
      badge: '1× 完整套装',
      price: '¥48,399',
      vram: '128 GB',
      tflops: '2,070 TFLOPS',
      tdp: '40–130 W',
      desc: '个人极客与工作室一步到位，插电联网即享私有 AI 超算。'
    },
    {
      name: '2 台算力舱 + 1 台微服',
      badge: '2× 双机协同',
      price: '¥92,398',
      vram: '256 GB',
      tflops: '4,140 TFLOPS',
      tdp: '双机互联',
      desc: '解锁 DeepSeek V4.1 / GLM 5.3 1M 上下文与双机视频生成。'
    },
    {
      name: '4 台算力舱集群 + 1 台微服',
      badge: '4× 集群 TP4',
      price: '¥180,396',
      vram: '512 GB',
      tflops: '8,280 TFLOPS',
      tdp: '四机 TP4',
      desc: '研发团队满血引擎，32K Prefill 12,965 TPS，支持 16 路并发。'
    }
  ];

  const SPARK_VS_DATA = [
    { k: '京东全新价 (RMB)', thor: '¥43,999（含微服 ¥48,399）', opp: '约 ¥45,000–¥52,000', bar: [88, 100], verdict: '同价甚至更优', vClass: 'win' },
    { k: '核心架构与算力', thor: 'SM120 (GB300 同代) · 2,070 TFLOPS FP4 + MIG', opp: 'GB10 · 1,000 TOPS FP4', bar: [100, 48], verdict: '算力翻倍 2.07×', vClass: 'crush' },
    { k: '专用硬件加速器', thor: '独立 PVA v3 + OFA 光流 + 双路 NVENC/NVDEC + VIC', opp: '无独立 PVA / OFA 视觉加速单元', bar: [100, 25], verdict: '全套专用硬件管线', vClass: 'crush' },
    { k: 'Qwen 4 35B A3B', thor: 'Prefill 6,299 · 单流 277.1 · 12并发 502.5 TPS', opp: 'Prefill ~2,850 · 解码 ~95 TPS（X 博主 MAI）', bar: [100, 45], verdict: 'Prefill 快 2.2× / 解码 2.9×', vClass: 'crush' },
    { k: 'Qwen 3.8 Flash Next', thor: 'Prefill 2,500 · 单流 161.1 · 8并发 315.6 TPS', opp: 'Prefill ~1,200 · 解码 ~98 TPS', bar: [100, 48], verdict: 'Prefill 快 2.1× / 视觉理解', vClass: 'crush' },
    { k: 'MiniMax H3 视频', thor: '5s 64.9s / 10s 130.4s（硬件管线一键出片）', opp: '无开箱视频工作流 · 需自行适配编译', bar: [100, 20], verdict: '视频生成开箱即用', vClass: 'win' },
    { k: '扩展与功耗', thor: '可扩 2×(256G)/4×(512G) · 40W–130W', opp: '单机 128G 封顶 · ~170W', bar: [76, 100], verdict: '可扩容更省电', vClass: 'win' }
  ];

  const M5U_VS_DATA = [
    { k: '512G 全新价 (RMB)', thor: '¥180,396（4台集群 + 微服）', opp: '¥172,999 起（顶配 ¥229,249）', bar: [95, 100], verdict: '同预算四机集群', vClass: 'win' },
    { k: '算力与精度', thor: '8,280 TFLOPS (FP4) · 原生 FP8+MXFP4', opp: '80 核 GPU（无硬件 FP4）· 1.2 TB/s', bar: [100, 32], verdict: '矩阵算力完胜', vClass: 'crush' },
    { k: 'DeepSeek V4.1 TP4', thor: 'Prefill 12,965 · TTFT 21.7ms · 220.3 TPS', opp: 'Prefill ~1,600 · TTFT ~650ms · ~55 TPS', bar: [100, 12], verdict: 'Prefill 快 8.1×', vClass: 'crush' },
    { k: 'GLM 5.3 Flash TP4', thor: 'Prefill 6,162（1M 3,082）· 115.8 TPS', opp: 'Prefill ~1,500 · ~52 TPS', bar: [100, 24], verdict: 'Prefill 快 4.1×', vClass: 'crush' },
    { k: '团队并发与生态', thor: '8并发 420.7 / 16并发 353.1 · 76 款 CUDA', opp: '单人桌面为主 · 视频/语音生态缺适配', bar: [100, 20], verdict: '团队并发完胜', vClass: 'crush' }
  ];

  function renderHardware() {
    document.getElementById('bundleGrid').innerHTML = BUNDLE_PRICES.map(b => `
      <div class="bundle-card">
        <div class="bundle-head">
          <div class="bundle-name">${b.name}</div>
          <span class="badge thor">${b.badge}</span>
        </div>
        <div class="bundle-price num">${b.price}</div>
        <div class="bundle-specs num">
          <div><div class="bundle-spec-val">${b.vram}</div><div class="bundle-spec-lbl">统一显存</div></div>
          <div><div class="bundle-spec-val" style="color:var(--blue)">${b.tflops}</div><div class="bundle-spec-lbl">FP4 算力</div></div>
          <div><div class="bundle-spec-val">${b.tdp}</div><div class="bundle-spec-lbl">形态功耗</div></div>
        </div>
        <div class="bundle-desc">${b.desc}</div>
      </div>
    `).join('');

    const renderVs = (rows) => rows.map(r => `
      <div class="spec-row">
        <div class="spec-k">${r.k}</div>
        <div>
          <div class="spec-thor num">${r.thor}</div>
          ${r.bar ? `<div class="spec-bar"><div class="spec-bar-fill-thor" style="width:${r.bar[0]}%"></div></div>` : ''}
        </div>
        <div>
          <div class="spec-mac num">${r.opp}</div>
          ${r.bar ? `<div class="spec-bar"><div class="spec-bar-fill-opp" style="width:${r.bar[1]}%"></div></div>` : ''}
        </div>
        <span class="verdict ${r.vClass}">${r.verdict}</span>
      </div>
    `).join('');

    document.getElementById('sparkPkStrip').innerHTML = `
      <div class="pk-box"><div class="pk-box-lbl">SM120 算力 (FP4 TFLOPS)</div><div class="pk-box-vals num"><span class="pk-v-thor">2,070</span><span class="pk-v-opp">Spark 1,000 (2.07×)</span></div></div>
      <div class="pk-box"><div class="pk-box-lbl">Qwen 4 35B A3B Prefill</div><div class="pk-box-vals num"><span class="pk-v-thor">6,299 TPS</span><span class="pk-v-opp">Spark ~2,850 (快 2.2×)</span></div></div>
      <div class="pk-box"><div class="pk-box-lbl">Qwen 3.8 Flash Next</div><div class="pk-box-vals num"><span class="pk-v-thor">2,500 TPS</span><span class="pk-v-opp">Spark ~1,200 (快 2.1×)</span></div></div>
    `;

    document.getElementById('m5uPkStrip').innerHTML = `
      <div class="pk-box"><div class="pk-box-lbl">512G 全新官方价 (RMB)</div><div class="pk-box-vals num"><span class="pk-v-thor">¥180,396</span><span class="pk-v-opp">M5 Ultra ¥172,999 起</span></div></div>
      <div class="pk-box"><div class="pk-box-lbl">DeepSeek V4.1 32K Prefill</div><div class="pk-box-vals num"><span class="pk-v-thor">12,965 TPS</span><span class="pk-v-opp">M5U ~1,600 (快 8.1×)</span></div></div>
      <div class="pk-box"><div class="pk-box-lbl">DeepSeek V4.1 首字 TTFT</div><div class="pk-box-vals num"><span class="pk-v-thor">21.7 ms</span><span class="pk-v-opp">M5U ~650 ms (快 30×)</span></div></div>
    `;

    document.getElementById('sparkVsBody').innerHTML = renderVs(SPARK_VS_DATA);
    document.getElementById('m5uVsBody').innerHTML = renderVs(M5U_VS_DATA);
  }

  // ==================== 详情弹窗 ====================
  function openModal(id) {
    const m = MODELS.find(x => x.id === id);
    if (!m) return;
    document.getElementById('modalBody').innerHTML = `
      <div class="badges" style="margin-bottom:12px">
        <span class="badge ${hwClass(m.hw)}">${m.hw}</span>
        ${m.ctx ? `<span class="badge ctx num">${m.ctx} CONTEXT</span>` : ''}
      </div>
      <h3 style="font-size:20px;font-weight:700;margin-bottom:6px;padding-right:32px">${m.name}</h3>
      <div style="font-size:13px;color:var(--blue);font-weight:600;margin-bottom:16px">${hlText(m.quantLine)}</div>
      <div style="background:var(--surface-2);border:1px solid var(--line);border-radius:2px;padding:16px;font-size:13px;line-height:1.75;color:var(--ink-2)">
        <div class="num" style="margin-bottom:8px;color:var(--ink)"><b>资源需求：</b>显存 ${m.vram} · 磁盘 ${m.disk}</div>
        <div class="num"><b>原始实测（懒猫微服实测）：</b>${m.raw}</div>
      </div>
      ${m.llm ? `
        <div style="margin-top:12px;font-size:12px;color:var(--ink-3);display:flex;flex-wrap:wrap;gap:6px 12px">
          <span>竞品参考来源：</span>
          <a class="source-link" href="https://x.com" target="_blank" rel="noopener noreferrer">DGX Spark · X 博主 MAI 实测参考 ↗</a>
          <a class="source-link" href="https://github.com/ggml-org/llama.cpp/discussions/4167" target="_blank" rel="noopener noreferrer">M5 Ultra · llama.cpp #4167 ↗</a>
          <a class="source-link" href="https://www.apple.com/mac-studio/specs/" target="_blank" rel="noopener noreferrer">Mac Studio 官方规格 ↗</a>
        </div>
      ` : ''}
    `;
    document.getElementById('modalBg').classList.add('open');
  }

  document.getElementById('modalClose').addEventListener('click', () => document.getElementById('modalBg').classList.remove('open'));
  document.getElementById('modalBg').addEventListener('click', e => { if (e.target.id === 'modalBg') e.target.classList.remove('open'); });
  document.getElementById('searchInput').addEventListener('input', e => { state.search = e.target.value; renderCards(); });

  if (typeof SYNC_META !== 'undefined') {
    const k = document.getElementById('syncKicker');
    if (k) {
      k.textContent = `BENCHMARK LAB · ${SYNC_META.totalThor} THOR MODELS · AI POD v${SYNC_META.appVersion} (${SYNC_META.appUpdatedAt.slice(0, 10)})`;
    }
  }

  renderFilterPills();
  renderCards();
  renderQuant();
  renderHardware();
})();
