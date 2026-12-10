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
      badge: '1× 纯算力机',
      price: '¥43,999',
      vram: '128 GB',
      tflops: '2,070 TFLOPS',
      disk: '1TB (2×M.2)',
      desc: '纯 GPU 算力节点（无模型广场平台），适合已有微服的用户直接扩充算力。'
    },
    {
      name: '单台算力舱 + 懒猫微服',
      badge: '1× 完整套装',
      price: '¥48,399',
      vram: '128 GB',
      tflops: '2,070 TFLOPS',
      disk: '1T + 2.5T(7盘位)',
      desc: '解锁模型广场一键部署、AI 网关、Agent 与私有云 NAS，开箱即用。'
    },
    {
      name: '2 台算力舱 + 1 台微服',
      badge: '2× 双机协同',
      price: '¥92,398',
      vram: '256 GB',
      tflops: '4,140 TFLOPS',
      disk: '2×1T + 2.5T',
      desc: '解锁 DeepSeek V4.1 / GLM 5.3 1M 上下文与双机视频生成，算力相当于 4 台 Spark。'
    },
    {
      name: '4 台算力舱集群 + 1 台微服',
      badge: '4× 集群 TP4',
      price: '¥180,396',
      vram: '512 GB',
      tflops: '8,280 TFLOPS',
      disk: '4×1T + 2.5T',
      desc: '512G 满血企业集群（算力相当于 8 台 Spark），32K Prefill 12,965 TPS，16 路并发。'
    }
  ];

  const sparkState = { point: 'price', model: 'qwen4' };
  const m5uState   = { point: 'price', model: 'ds' };

  const SPARK_POINTS = [
    { id: 'price', num: '01 / 告别网红溢价', title: '价格更划算', sub: 'Spark 涨价到 ¥4.5–5.2万，我们反只要 ¥43,999' },
    { id: 'perf',  num: '02 / 1台顶2台', title: '性能直接翻倍', sub: 'SM120 2,070 TFLOPS vs 1,000 TOPS (2.07×)' },
    { id: 'accel', num: '03 / 硬件独占', title: '独享专用加速单元', sub: 'PVA v3 + OFA 光流 + 双路 NVENC/NVDEC + VIC' },
    { id: 'speed', num: '04 / 算子优化实测', title: '实测部署更快', sub: 'Qwen 4 · Qwen 3.8 Flash Next · MiniMax H3' }
  ];

  const M5U_POINTS = [
    { id: 'price', num: '01 / 同预算四机', title: '同价买 4 台集群', sub: '¥180,396 全套交付 = 8 台 Spark 算力' },
    { id: 'perf',  num: '02 / 算力碾压', title: '8,280T vs 1,600 级', sub: '原生 FP8 + MXFP4 · 苹果无硬件 FP4' },
    { id: 'speed', num: '03 / 满血模型实测', title: '32K Prefill 快 8.1×', sub: 'DeepSeek V4.1 TP4 · GLM 5.3 Flash TP4' },
    { id: 'team',  num: '04 / 企业级护航', title: '团队并发 + 工程师', sub: '8–16 路并发 · 开箱即用 · 7×18h 远程协助' }
  ];

  function renderSparkStage() {
    document.getElementById('sparkNavGrid').innerHTML = SPARK_POINTS.map(p => `
      <button class="pk-nav-card ${sparkState.point === p.id ? 'active' : ''}" data-pt="${p.id}">
        <span class="pk-nav-num">${p.num}</span>
        <div class="pk-nav-title">${p.title}</div>
        <div class="pk-nav-sub">${p.sub}</div>
      </button>
    `).join('');

    document.querySelectorAll('#sparkNavGrid .pk-nav-card').forEach(b => {
      b.addEventListener('click', () => { sparkState.point = b.dataset.pt; renderSparkStage(); });
    });

    const stage = document.getElementById('sparkStage');
    if (sparkState.point === 'price') {
      stage.innerHTML = `
        <div class="stage-head">
          <div class="stage-title">01 / 告别网红溢价：本该贵一倍的性能，反比涨价后的 Spark 更便宜</div>
          <span class="stage-badge">省数千元 · 1台顶2台</span>
        </div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× 雷神索尔 T5000（纯算力舱 ¥43,999 / 含 1350H 7盘位微服 ¥48,399）</span><span class="sbar-val num">¥43,999 起</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:84%"></div></div>
            <div class="sbar-note">内置 1TB 固态（2×M.2 槽位）；加配微服即享模型广场一键部署 + 7×18h 工程师远程协助，可随时扩容 2台/4台</div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× NVIDIA DGX Spark (128GB 网红溢价机 · 京东全新现货)</span><span class="sbar-val opp num">¥45,000 – ¥52,000</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:100%"></div></div>
            <div class="sbar-note">全面涨价溢价严重，且纯裸机无模型广场、无专属工程师远程部署服务</div>
          </div>
        </div>
      `;
    } else if (sparkState.point === 'perf') {
      stage.innerHTML = `
        <div class="stage-head">
          <div class="stage-title">02 / 性能直接翻倍：1 台 T5000 = 2 台 Spark · 4 台集群 = 8 台 Spark</div>
          <span class="stage-badge">SM120 算力 2.07×</span>
        </div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× 雷神索尔 T5000（SM120 架构，继承自 GB300）</span><span class="sbar-val num">2,070 TFLOPS (Sparse FP4)</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:100%"></div></div>
            <div class="sbar-note">只是目前知道 T5000 的人还少，不代表它弱——单台即双倍算力，组 4 台相当于 8 台 Spark！</div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× NVIDIA DGX Spark（GB10 桌面芯片）</span><span class="sbar-val opp num">1,000 TOPS (Sparse FP4)</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:48%"></div></div>
            <div class="sbar-note">同为 128GB 统一内存，但 FP4 算力仅为 Thor T5000 的一半</div>
          </div>
        </div>
      `;
    } else if (sparkState.point === 'accel') {
      stage.innerHTML = `
        <div class="stage-head">
          <div class="stage-title">03 / 独享专用硬件加速单元：不止会算文本，更是全模态引擎</div>
          <span class="stage-badge">DGX Spark 缺失视觉/光流专核</span>
        </div>
        <div class="accel-grid">
          <div class="accel-col thor-col">
            <div class="accel-col-title">1× 雷神索尔 T5000 (SM120)<span>全套独立加速管线</span></div>
            <div class="accel-chips">
              <div class="accel-chip">SM120 GPU + MIG 切分<span>2,070 TFLOPS</span></div>
              <div class="accel-chip">PVA v3 可编程视觉加速器<span>✓ 独立硬件</span></div>
              <div class="accel-chip">OFA 光流加速器<span>✓ 实时运动估计</span></div>
              <div class="accel-chip">双路 NVENC + 双路 NVDEC<span>✓ 10×4K60 硬解</span></div>
              <div class="accel-chip">VIC 视频图像合成器<span>✓ 零 CPU 缩放合成</span></div>
            </div>
          </div>
          <div class="accel-col">
            <div class="accel-col-title">1× NVIDIA DGX Spark (GB10)<span>纯文本开发机定位</span></div>
            <div class="accel-chips">
              <div class="accel-chip" style="border-left-color:var(--spark-top)">GB10 GPU 核心<span>1,000 TOPS</span></div>
              <div class="accel-chip missing">PVA 可编程视觉加速器<span>✕ 缺失</span></div>
              <div class="accel-chip missing">OFA 硬件光流加速器<span>✕ 缺失</span></div>
              <div class="accel-chip missing">双路多流视频硬编解码集群<span>✕ 受限</span></div>
              <div class="accel-chip missing">76 款全模态应用商店一键装<span>✕ 需手动配环境</span></div>
            </div>
          </div>
        </div>
      `;
    } else {
      const models = {
        qwen4: { label: 'Qwen 4 35B A3B', metric: 'Prefill 预填充速度 (TPS)', thorV: '6,299 TPS', thorW: 100, sparkV: '~2,850 TPS', sparkW: 45, ratio: 'Prefill 快 2.2× · 解码 277.1 vs ~95 TPS', note: 'Thor 12 并发高达 502.5 TPS，23K/64K 长文稳超 6,000 TPS' },
        qwen38: { label: 'Qwen 3.8 Flash Next', metric: 'Prefill 预填充速度 (TPS)', thorV: '2,500 TPS', thorW: 100, sparkV: '~1,200 TPS', sparkW: 48, ratio: 'Prefill 快 2.1× · 8并发 315.6 TPS', note: 'Thor 单流峰值 161.1 TPS，TTFT 0.124s，支持图文视觉理解' },
        minimax: { label: 'MiniMax H3 视频生成', metric: '5秒 640×384 视频出片（越快越好）', thorV: '64.9 秒（开箱一键）', thorW: 100, sparkV: '无开箱工作流（需手动编译）', sparkW: 25, ratio: '视频管线开箱即用', note: 'Thor 依托硬件视频管线与懒猫商店一键部署，10s 视频仅 130.4 秒' }
      };
      const cur = models[sparkState.model];
      stage.innerHTML = `
        <div class="stage-head">
          <div class="stage-title">04 / 实测模型部署速度对比（点击切换模型）</div>
          <span class="stage-badge">${cur.ratio}</span>
        </div>
        <div class="stage-model-tabs">
          <button class="stage-mtab ${sparkState.model === 'qwen4' ? 'active' : ''}" data-m="qwen4">Qwen 4 35B A3B</button>
          <button class="stage-mtab ${sparkState.model === 'qwen38' ? 'active' : ''}" data-m="qwen38">Qwen 3.8 Flash Next</button>
          <button class="stage-mtab ${sparkState.model === 'minimax' ? 'active' : ''}" data-m="minimax">MiniMax H3 视频</button>
        </div>
        <div style="font-size:13px;font-weight:700;color:var(--ink-2);margin-bottom:10px">${cur.metric}</div>
        <div class="stage-vcols">
          <div class="stage-vcol">
            <div class="col-val num" style="font-size:18px">${cur.thorV}</div>
            <div class="stage-vbar thor" style="height:${cur.thorW}%"></div>
          </div>
          <div class="stage-vcol">
            <div class="col-val muted num" style="font-size:15px">${cur.sparkV}</div>
            <div class="stage-vbar spark" style="height:${cur.sparkW}%"></div>
          </div>
        </div>
        <div class="stage-vlabels">
          <span style="color:var(--blue)">1× 雷神索尔 T5000</span>
          <span style="color:var(--ink-2)">1× DGX Spark（X 博主 MAI 参考）</span>
        </div>
        <div class="sbar-note" style="margin-top:14px">${cur.note}</div>
      `;
      stage.querySelectorAll('.stage-mtab').forEach(b => {
        b.addEventListener('click', () => { sparkState.model = b.dataset.m; renderSparkStage(); });
      });
    }
  }

  function renderM5uStage() {
    document.getElementById('m5uNavGrid').innerHTML = M5U_POINTS.map(p => `
      <button class="pk-nav-card ${m5uState.point === p.id ? 'active' : ''}" data-pt="${p.id}">
        <span class="pk-nav-num">${p.num}</span>
        <div class="pk-nav-title">${p.title}</div>
        <div class="pk-nav-sub">${p.sub}</div>
      </button>
    `).join('');

    document.querySelectorAll('#m5uNavGrid .pk-nav-card').forEach(b => {
      b.addEventListener('click', () => { m5uState.point = b.dataset.pt; renderM5uStage(); });
    });

    const stage = document.getElementById('m5uStage');
    if (m5uState.point === 'price') {
      stage.innerHTML = `
        <div class="stage-head">
          <div class="stage-title">01 / 同为 512GB 预算：四机算力集群 vs 单台工作站</div>
          <span class="stage-badge">同价位买 4 台集群 + 微服</span>
        </div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">4× 雷神索尔 T5000 集群 + 1× 懒猫微服（512GB 全套交付）</span><span class="sbar-val num">¥180,396</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:92%"></div></div>
            <div class="sbar-note">可拆可合：既能 4 台 TP4 跑 1M 满血模型，也能拆成 4 套独立 128G 算力节点</div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× Apple Mac Studio M5 Ultra (512GB + 1TB SSD 官网)</span><span class="sbar-val opp num">¥172,999 起 <small style="font-size:12px">(16TB ¥229,249)</small></span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:100%"></div></div>
            <div class="sbar-note">单机一次买断，无法拆分，加选硬盘最高飙至近 23 万元</div>
          </div>
        </div>
      `;
    } else if (m5uState.point === 'perf') {
      stage.innerHTML = `
        <div class="stage-head">
          <div class="stage-title">02 / 矩阵算力与低精度硬件：原生 FP8 + MXFP4 专精</div>
          <span class="stage-badge">8,280 TFLOPS FP4</span>
        </div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">4× 雷神索尔 T5000 集群（4× SM120 Tensor Core）</span><span class="sbar-val num">8,280 TFLOPS (FP4)</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:100%"></div></div>
            <div class="sbar-note">硬件级 FP8 + MXFP4 计算加速，长上下文吞吐不掉速</div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× Apple Mac Studio M5 Ultra（80 核 GPU）</span><span class="sbar-val opp num">无原生硬件 FP4 / MXFP4</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:30%"></div></div>
            <div class="sbar-note">依赖 1.2 TB/s 带宽做软件 4-bit 量化，Prefill 算力吃紧</div>
          </div>
        </div>
      `;
    } else if (m5uState.point === 'speed') {
      const m5models = {
        ds: { label: 'DeepSeek V4.1 Flash TP4', metric: '32K Prefill 预填充速度 (TPS)', thorV: '12,965 TPS', thorW: 100, m5V: '~1,600 TPS', m5W: 12, ratio: 'Prefill 快 8.1× · 首字快 30×', note: 'TTFT 21.7ms vs ~650ms；单流 220.3 TPS vs ~55 TPS（读 32K 代码库 2.5s vs 20.5s）' },
        glm: { label: 'GLM 5.3 Flash TP4', metric: '32K Prefill 预填充速度 (TPS)', thorV: '6,162 TPS', thorW: 100, m5V: '~1,500 TPS', m5W: 24, ratio: 'Prefill 快 4.1× · 1M 上下文 3,082 TPS', note: 'TTFT 150ms vs ~720ms；16 并发高达 353.1 TPS，约 3.85M KV 缓存池' }
      };
      const cur = m5models[m5uState.model];
      stage.innerHTML = `
        <div class="stage-head">
          <div class="stage-title">03 / 旗舰大模型实测对比（点击切换模型）</div>
          <span class="stage-badge">${cur.ratio}</span>
        </div>
        <div class="stage-model-tabs">
          <button class="stage-mtab ${m5uState.model === 'ds' ? 'active' : ''}" data-m="ds">DeepSeek V4.1 TP4</button>
          <button class="stage-mtab ${m5uState.model === 'glm' ? 'active' : ''}" data-m="glm">GLM 5.3 Flash TP4</button>
        </div>
        <div style="font-size:13px;font-weight:700;color:var(--ink-2);margin-bottom:10px">${cur.metric}</div>
        <div class="stage-vcols">
          <div class="stage-vcol">
            <div class="col-val num" style="font-size:18px">${cur.thorV}</div>
            <div class="stage-vbar thor" style="height:${cur.thorW}%"></div>
          </div>
          <div class="stage-vcol">
            <div class="col-val muted num" style="font-size:15px">${cur.m5V}</div>
            <div class="stage-vbar spark" style="height:${cur.m5W}%"></div>
          </div>
        </div>
        <div class="stage-vlabels">
          <span style="color:var(--blue)">4× 雷神索尔 T5000 集群</span>
          <span style="color:var(--ink-2)">1× Mac Studio M5 Ultra (llama.cpp)</span>
        </div>
        <div class="sbar-note" style="margin-top:14px">${cur.note}</div>
      `;
      stage.querySelectorAll('.stage-mtab').forEach(b => {
        b.addEventListener('click', () => { m5uState.model = b.dataset.m; renderM5uStage(); });
      });
    } else {
      stage.innerHTML = `
        <div class="stage-head">
          <div class="stage-title">04 / 企业级团队并发 + 7×18 小时工程师护航（老板最省心）</div>
          <span class="stage-badge">8并发 420.7 / 16并发 353.1 TPS</span>
        </div>
        <div class="accel-grid">
          <div class="accel-col thor-col">
            <div class="accel-col-title">4× 雷神索尔 T5000 + 懒猫微服<span>企业级全套交付</span></div>
            <div class="accel-chips">
              <div class="accel-chip">vLLM 连续批处理 + 微服 AI 网关<span>8–16 路并发不掉速</span></div>
              <div class="accel-chip">76 款模型广场点卡一键部署<span>开箱即用零折腾</span></div>
              <div class="accel-chip">7 天无理由 + 7×18h 工程师在线远程协助<span>有人工服务才省心</span></div>
            </div>
          </div>
          <div class="accel-col">
            <div class="accel-col-title">1× Apple Mac Studio M5 Ultra<span>个人桌面工作站</span></div>
            <div class="accel-chips">
              <div class="accel-chip missing">多用户高并发能力几乎为零<span>团队用排队卡顿</span></div>
              <div class="accel-chip missing">MiniMax / Pika 等前沿视频模型<span>缺 CUDA 生态适配</span></div>
              <div class="accel-chip missing">无专项算子优化与工程师远程部署<span>纯靠自己折腾</span></div>
            </div>
          </div>
        </div>
      `;
    }
  }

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
          <div><div class="bundle-spec-val">${b.disk}</div><div class="bundle-spec-lbl">内置存储</div></div>
        </div>
        <div class="bundle-desc">${b.desc}</div>
      </div>
    `).join('');

    document.getElementById('archStrip').innerHTML = `
      <div class="arch-card">
        <div class="arch-title">为什么强烈建议「算力舱 + 懒猫微服」配套购买？</div>
        <div class="arch-list">
          <div class="arch-item"><b>算力舱专注 99% 满载推理</b>大模型推理时 GPU 跑满 99%，内置 1TB NVMe 固态（2 个 M.2 槽位），只干最重的计算。</div>
          <div class="arch-item"><b>微服承担控制台与生态底座</b>i5-1350H (12核16线程) + 16G DDR5，专跑模型广场一键部署、AI 网关、Harness、Agent 与 NAS。</div>
          <div class="arch-item"><b>7 盘位海量扩展不抢资源</b>微服含 512G 系统盘 + 2TB 数据盘，额外富余 3 个 M.2 NVMe + 2 个 2.5 寸 SATA 3.0 盘位。</div>
          <div class="arch-item"><b>专项算子编译 + 一键部署</b>针对 Thor T5000 底层算子深度编译优化，模型广场点一下卡片即可部署，免去配环境折腾。</div>
        </div>
      </div>
      <div class="arch-card service">
        <div class="arch-title">企业级交付与售后保障（省心省时间）</div>
        <div class="service-badges">
          <div class="service-pill">退换货保障<span>7 天无理由</span></div>
          <div class="service-pill">工程师在线远程协助部署<span>7×18 小时</span></div>
          <div class="service-pill">企业/高管专属省心体验<span>开箱即用</span></div>
        </div>
      </div>
    `;

    renderSparkStage();
    renderM5uStage();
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
