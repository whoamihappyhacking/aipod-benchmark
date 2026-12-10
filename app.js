// 懒猫微服 AI 算力舱 · 极简直播版
(function () {
  const state = { tab: 'featured', search: '', limit: 4 };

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

  function hwClass(hw) {
    if (hw === 'Thor×4') return 'thor4';
    if (hw === 'Thor×2') return 'thor2';
    return 'thor';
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
    if (m.group === 'video') return '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="14" height="14" rx="2"/><path d="M16 10l6-3v10l-6-3Z"/></svg>';
    if (m.group === 'image') return '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/><path d="M21 15l-5-5L5 21"/></svg>';
    if (m.group === 'audio') return '<svg viewBox="0 0 24 24"><path d="M4 12v-1m4 4V9m4 8V7m4 6v-2m4 4V9"/></svg>';
    return '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4M18 9h4m-4 6h4"/></svg>';
  }

  function fmtMetric(str) {
    return String(str).replace(
      /(~?<?[\d,.]+)\s*(秒\/条|秒\/张|条\/天|张\/天|条\/秒|张\/分|张\/秒|条\/s|张\/s|页\/s|次\/s|分钟|小时|ms|TPS|秒|条|张|s|×)/g,
      '$1<span class="u">$2</span>'
    );
  }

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
        state.limit = 4;
        renderFilterPills();
        renderCards();
      });
    });
  }

  function renderColPanel({ title, data, hw, isFocus }) {
    const maxV = Math.max(data.thorNum, data.sparkNum, data.m5uNum);
    const hThor  = Math.max(6, (data.thorNum  / maxV) * 100).toFixed(1);
    const hSpark = Math.max(6, (data.sparkNum / maxV) * 100).toFixed(1);
    const hM5u   = Math.max(6, (data.m5uNum   / maxV) * 100).toFixed(1);

    return `
      <div class="col-panel ${isFocus ? 'prefill-focus' : ''}">
        <div class="col-panel-head">
          <span class="col-panel-title">${title}</span>
          <span class="col-ratio-tag">${data.ratio}</span>
        </div>
        <div class="col-stage">
          <div class="col-item"><span class="col-val num">${fmtMetric(data.thor)}</span><div class="col-bar thor" style="height:${hThor}%"></div></div>
          <div class="col-item"><span class="col-val muted num">${fmtMetric(data.spark)}</span><div class="col-bar spark" style="height:${hSpark}%"></div></div>
          <div class="col-item"><span class="col-val dim num">${fmtMetric(data.m5u)}</span><div class="col-bar m5u" style="height:${hM5u}%"></div></div>
        </div>
        <div class="col-labels">
          <span class="col-lbl thor">${hwCountLabel(hw)}</span>
          <span class="col-lbl">${sparkCountLabel(hw)}</span>
          <span class="col-lbl">1× M5U</span>
        </div>
      </div>
    `;
  }

  function renderCards() {
    const kw = state.search.trim().toLowerCase();
    const full = MODELS.filter(m => {
      if (kw) return (m.name + m.tag + m.raw).toLowerCase().includes(kw);
      if (state.tab === 'featured') return m.featured;
      if (state.tab === 'all') return true;
      return m.group === state.tab;
    });

    const list = kw ? full : full.slice(0, state.limit);
    const grid = document.getElementById('cardsGrid');
    if (!list.length) {
      grid.innerHTML = `<div style="text-align:center;padding:40px;color:#64748b">未找到匹配模型</div>`;
      document.getElementById('showMoreWrap').innerHTML = '';
      return;
    }

    grid.innerHTML = list.map(m => {
      const topHtml = `
        <div class="card-top">
          <div class="card-title-row">
            <div class="model-icon">${modelIconSvg(m)}</div>
            <div class="card-title">${m.name}</div>
          </div>
          <div class="badges">
            ${m.isNew ? '<span class="badge" style="background:#ffb340;color:#000">NEW</span>' : ''}
            <span class="badge ${hwClass(m.hw)}">${hwCountLabel(m.hw)}</span>
            ${m.ctx ? `<span class="badge ctx num">${m.ctx}</span>` : ''}
          </div>
        </div>
      `;

      if (m.llm) {
        const { prefill, ttft, decode } = m.llm;
        return `
          <article class="card" data-id="${m.id}">
            ${topHtml}
            <div class="col-charts-3">
              ${renderColPanel({ title: 'Prefill 预填充', data: prefill, hw: m.hw, isFocus: true })}
              ${renderColPanel({ title: 'TTFT 首字延迟', data: ttft, hw: m.hw, isFocus: false })}
              ${renderColPanel({ title: 'Decode 解码', data: decode, hw: m.hw, isFocus: false })}
            </div>
          </article>
        `;
      }

      return `
        <article class="card" data-id="${m.id}">
          ${topHtml}
          <div class="tri-metrics">
            ${m.metrics3.map(x => `
              <div class="tri-box">
                <div class="tri-val num">${fmtMetric(x.val)}</div>
                <div class="tri-lbl">${x.label}</div>
              </div>
            `).join('')}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.card').forEach(c => c.addEventListener('click', () => openModal(c.dataset.id)));

    const more = document.getElementById('showMoreWrap');
    if (!kw && full.length > state.limit) {
      more.innerHTML = `<button class="btn-more" id="btnMoreModels">展开更多（${list.length} / ${full.length}）</button>`;
      document.getElementById('btnMoreModels').addEventListener('click', () => { state.limit += 12; renderCards(); });
    } else {
      more.innerHTML = '';
    }
  }

  // ==================== 极简 PK 舞台 ====================
  const sparkState = { point: 'price', model: 'qwen4' };
  const m5uState   = { point: 'price', model: 'ds' };

  const SPARK_POINTS = [
    { id: 'price', num: '01', title: '价格更划算' },
    { id: 'perf',  num: '02', title: '性能直接翻倍' },
    { id: 'accel', num: '03', title: '独享加速单元' },
    { id: 'speed', num: '04', title: '实测部署更快' }
  ];

  const M5U_POINTS = [
    { id: 'price', num: '01', title: '同价买 4 台集群' },
    { id: 'perf',  num: '02', title: '8,280T 算力碾压' },
    { id: 'speed', num: '03', title: 'Prefill 快 8.1×' },
    { id: 'team',  num: '04', title: '团队并发 + 协助' }
  ];

  function renderSparkStage() {
    document.getElementById('sparkNavGrid').innerHTML = SPARK_POINTS.map(p => `
      <button class="pk-nav-card ${sparkState.point === p.id ? 'active' : ''}" data-pt="${p.id}">
        <span class="pk-nav-num">${p.num}</span>
        <div class="pk-nav-title">${p.title}</div>
      </button>
    `).join('');
    document.querySelectorAll('#sparkNavGrid .pk-nav-card').forEach(b => {
      b.addEventListener('click', () => { sparkState.point = b.dataset.pt; renderSparkStage(); });
    });

    const stage = document.getElementById('sparkStage');
    if (sparkState.point === 'price') {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">拒绝网红溢价</div><span class="stage-badge">省数千元 · 1台顶2台</span></div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× 雷神索尔 T5000</span><span class="sbar-val num">¥43,999</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:84%"></div></div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× DGX Spark（京东全新）</span><span class="sbar-val opp num">¥45,000 – ¥52,000</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:100%"></div></div>
          </div>
        </div>
      `;
    } else if (sparkState.point === 'perf') {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">1 台 T5000 = 2 台 Spark · 4 台 = 8 台</div><span class="stage-badge">2.07× 算力</span></div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× 雷神索尔 T5000 (SM120)</span><span class="sbar-val num">2,070 TFLOPS</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:100%"></div></div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× DGX Spark (GB10)</span><span class="sbar-val opp num">1,000 TOPS</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:48%"></div></div>
          </div>
        </div>
      `;
    } else if (sparkState.point === 'accel') {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">模型推理专用加速单元 (SM120)</div><span class="stage-badge">大模型算子专精</span></div>
        <div class="accel-grid">
          <div class="accel-col thor-col">
            <div class="accel-col-title">1× 雷神索尔 T5000 (SM120)</div>
            <div class="accel-chips">
              <div class="accel-chip">第 5 代 Tensor Core (TC Gen5)<span>2,070T · MXFP4/FP8</span></div>
              <div class="accel-chip">Transformer Engine Gen2<span>✓ 动态精度加速</span></div>
              <div class="accel-chip">TMA 张量内存加速器<span>✓ 异步零等待搬运</span></div>
              <div class="accel-chip">MIG 多实例硬件隔离<span>✓ 并发稳不掉速</span></div>
            </div>
          </div>
          <div class="accel-col">
            <div class="accel-col-title">1× DGX Spark (GB10)</div>
            <div class="accel-chips">
              <div class="accel-chip" style="border-left-color:var(--spark-top)">FP4 计算吞吐<span>1,000T (仅一半)</span></div>
              <div class="accel-chip missing">专项算子编译优化<span>✕ 裸机通用栈</span></div>
              <div class="accel-chip missing">MIG 多实例切分<span>✕ 受限</span></div>
              <div class="accel-chip missing">模型广场一键部署<span>✕ 无</span></div>
            </div>
          </div>
        </div>
      `;
    } else {
      const models = {
        qwen4: { thorV: '6,299 TPS', thorW: 100, sparkV: '~2,850 TPS', sparkW: 45, ratio: '快 2.2×' },
        qwen38: { thorV: '2,500 TPS', thorW: 100, sparkV: '~1,200 TPS', sparkW: 48, ratio: '快 2.1×' },
        minimax: { thorV: '64.9 秒', thorW: 100, sparkV: '无一键镜像', sparkW: 25, ratio: '开箱即用' }
      };
      const cur = models[sparkState.model];
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">实测模型速度对比</div><span class="stage-badge">${cur.ratio}</span></div>
        <div class="stage-model-tabs">
          <button class="stage-mtab ${sparkState.model === 'qwen4' ? 'active' : ''}" data-m="qwen4">Qwen 4 35B</button>
          <button class="stage-mtab ${sparkState.model === 'qwen38' ? 'active' : ''}" data-m="qwen38">Qwen 3.8 Flash</button>
          <button class="stage-mtab ${sparkState.model === 'minimax' ? 'active' : ''}" data-m="minimax">MiniMax H3</button>
        </div>
        <div class="stage-vcols">
          <div class="stage-vcol"><div class="col-val num" style="font-size:22px">${cur.thorV}</div><div class="stage-vbar thor" style="height:${cur.thorW}%"></div></div>
          <div class="stage-vcol"><div class="col-val muted num" style="font-size:18px">${cur.sparkV}</div><div class="stage-vbar spark" style="height:${cur.sparkW}%"></div></div>
        </div>
        <div class="stage-vlabels"><span style="color:var(--blue)">1× T5000</span><span style="color:var(--ink-2)">1× DGX Spark</span></div>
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
      </button>
    `).join('');
    document.querySelectorAll('#m5uNavGrid .pk-nav-card').forEach(b => {
      b.addEventListener('click', () => { m5uState.point = b.dataset.pt; renderM5uStage(); });
    });

    const stage = document.getElementById('m5uStage');
    if (m5uState.point === 'price') {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">512G 预算：4 台集群 = 8 台 Spark 算力</div><span class="stage-badge">可拆可合</span></div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">4× T5000 集群 + 微服 (512GB)</span><span class="sbar-val num">¥180,396</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:92%"></div></div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× Mac Studio M5 Ultra (512GB)</span><span class="sbar-val opp num">¥172,999 起</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:100%"></div></div>
          </div>
        </div>
      `;
    } else if (m5uState.point === 'perf') {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">8,280 TFLOPS · 原生 FP8 + MXFP4</div><span class="stage-badge">算力绝对碾压</span></div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">4× 雷神索尔 T5000 集群</span><span class="sbar-val num">8,280 TFLOPS</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:100%"></div></div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× Mac Studio M5 Ultra</span><span class="sbar-val opp num">无硬件 FP4 / MXFP4</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:25%"></div></div>
          </div>
        </div>
      `;
    } else if (m5uState.point === 'speed') {
      const m5models = {
        ds: { thorV: '12,965 TPS', thorW: 100, m5V: '~1,600 TPS', m5W: 12, ratio: '快 8.1× · 首字快 30×' },
        glm: { thorV: '6,162 TPS', thorW: 100, m5V: '~1,500 TPS', m5W: 24, ratio: '快 4.1× · 1M 上下文' }
      };
      const cur = m5models[m5uState.model];
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">512G 满血大模型 32K Prefill</div><span class="stage-badge">${cur.ratio}</span></div>
        <div class="stage-model-tabs">
          <button class="stage-mtab ${m5uState.model === 'ds' ? 'active' : ''}" data-m="ds">DeepSeek V4.1 TP4</button>
          <button class="stage-mtab ${m5uState.model === 'glm' ? 'active' : ''}" data-m="glm">GLM 5.3 Flash TP4</button>
        </div>
        <div class="stage-vcols">
          <div class="stage-vcol"><div class="col-val num" style="font-size:22px">${cur.thorV}</div><div class="stage-vbar thor" style="height:${cur.thorW}%"></div></div>
          <div class="stage-vcol"><div class="col-val muted num" style="font-size:18px">${cur.m5V}</div><div class="stage-vbar spark" style="height:${cur.m5W}%"></div></div>
        </div>
        <div class="stage-vlabels"><span style="color:var(--blue)">4× T5000 集群</span><span style="color:var(--ink-2)">1× M5 Ultra (llama.cpp)</span></div>
      `;
      stage.querySelectorAll('.stage-mtab').forEach(b => {
        b.addEventListener('click', () => { m5uState.model = b.dataset.m; renderM5uStage(); });
      });
    } else {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">团队多人并发 + 工程师远程护航</div><span class="stage-badge">16 并发不掉速</span></div>
        <div class="accel-grid">
          <div class="accel-col thor-col">
            <div class="accel-col-title">4× T5000 + 微服</div>
            <div class="accel-chips">
              <div class="accel-chip">8–16 路并发<span>✓ 420.7 TPS</span></div>
              <div class="accel-chip">76 款全模态 CUDA<span>✓ 一键装</span></div>
              <div class="accel-chip">7×18h 工程师协助<span>✓ 省心</span></div>
            </div>
          </div>
          <div class="accel-col">
            <div class="accel-col-title">1× M5 Ultra</div>
            <div class="accel-chips">
              <div class="accel-chip missing">多人并发<span>✕ 几乎为零</span></div>
              <div class="accel-chip missing">前沿视频/语音<span>✕ 缺生态</span></div>
              <div class="accel-chip missing">远程协助部署<span>✕ 无</span></div>
            </div>
          </div>
        </div>
      `;
    }
  }

  function renderPricing() {
    const bundles = [
      { tag: '1× 纯算力', name: '单台算力舱', price: '¥43,999', specs: '128G · 2,070T · 1TB 固态' },
      { tag: '直播主推', name: '算力舱 + 微服', price: '¥48,399', hot: true, specs: '128G + 1350H (7盘位) · 模型广场' },
      { tag: '2× 双机 1M', name: '2 台算力舱 + 微服', price: '¥92,398', specs: '256G · 4,140T (=4台 Spark)' },
      { tag: '4× 企业集群', name: '4 台集群 + 微服', price: '¥180,396', specs: '512G · 8,280T (=8台 Spark)' }
    ];
    document.getElementById('bundleGrid').innerHTML = bundles.map(b => `
      <div class="bundle-card ${b.hot ? 'hot' : ''}">
        <span class="bundle-tag">${b.tag}</span>
        <div class="bundle-name">${b.name}</div>
        <div class="bundle-price num">${b.price}</div>
        <div class="bundle-specs num">${b.specs}</div>
      </div>
    `).join('');
  }

  function openModal(id) {
    const m = MODELS.find(x => x.id === id);
    if (!m) return;
    document.getElementById('modalBody').innerHTML = `
      <h3 style="font-size:20px;font-weight:800;margin-bottom:10px;padding-right:32px">${m.name}</h3>
      <div style="background:var(--surface-2);border:1px solid var(--line);padding:14px;font-size:13.5px;line-height:1.7;color:var(--ink-2)">
        <div class="num" style="margin-bottom:6px;color:var(--ink)"><b>显存/磁盘：</b>${m.vram} · ${m.disk}</div>
        <div class="num"><b>懒猫微服实测：</b>${m.raw}</div>
      </div>
    `;
    document.getElementById('modalBg').classList.add('open');
  }

  document.getElementById('modalClose').addEventListener('click', () => document.getElementById('modalBg').classList.remove('open'));
  document.getElementById('modalBg').addEventListener('click', e => { if (e.target.id === 'modalBg') e.target.classList.remove('open'); });
  document.getElementById('searchInput').addEventListener('input', e => { state.search = e.target.value; renderCards(); });

  let activeQa = 'q1';

  function renderQA() {
    const qaData = [
      {
        id: 'q1',
        num: 'Q1',
        title: '不会配环境 / 不会 Linux？',
        html: `
          <div class="dual-path">
            <div class="path-box">
              <span class="path-role-tag">普通用户 · 不用学 Linux</span>
              <div class="path-headline">选模型 ＋ 选软件 ＝ 直接用</div>
              <div class="path-eq">
                <div class="eq-node"><div class="eq-node-title">Qwen 4 等模型</div></div>
                <span class="eq-op">＋</span>
                <div class="eq-node"><div class="eq-node-title">Codex / 小龙虾</div></div>
                <span class="eq-op">＝</span>
                <div class="eq-node result"><div class="eq-node-title">直接用</div></div>
              </div>
            </div>

            <div class="path-box dev">
              <span class="path-role-tag">开发者 · 完全开放</span>
              <div class="path-headline">懂 Linux？给完整开发机</div>
              <div class="path-eq">
                <div class="eq-node"><div class="eq-node-title">SSH 直连</div></div>
                <span class="eq-op">→</span>
                <div class="eq-node"><div class="eq-node-title">2,070T 算力</div></div>
                <span class="eq-op">＝</span>
                <div class="eq-node result"><div class="eq-node-title">自由开发</div></div>
              </div>
            </div>
          </div>

          <div class="qa-trust-bar">
            <span>不用移植模型 · 零配置</span>
            <span>7 天无理由 ＋ 7×18h 工程师远程协助</span>
          </div>
        `
      },
      {
        id: 'q2',
        num: 'Q2',
        title: '为什么建议「算力舱 + 微服」？',
        html: `
          <div class="dual-path">
            <div class="path-box warn">
              <span class="path-role-tag">只买 1 台裸算力机</span>
              <div class="path-headline">全部挤在一起抢资源</div>
              <div class="path-eq">
                <div class="eq-node"><div class="eq-node-title">99% GPU 推理</div></div>
                <span class="eq-op">＋</span>
                <div class="eq-node"><div class="eq-node-title">网关 / Agent / NAS</div></div>
                <span class="eq-op">＝</span>
                <div class="eq-node result"><div class="eq-node-title">互相拖慢</div></div>
              </div>
            </div>

            <div class="path-box">
              <span class="path-role-tag">算力舱 ＋ 懒猫微服</span>
              <div class="path-headline">双机分工 · 互不干扰</div>
              <div class="split-stack">
                <div class="split-bar gpu">算力舱 T5000<span>99% GPU 专攻推理</span></div>
                <div class="split-bar nas">微服 1350H · 7盘位<span>模型广场 · 网关 · Agent · NAS</span></div>
              </div>
            </div>
          </div>

          <div class="qa-trust-bar">
            <span>只加 ¥4,400</span>
            <span>换全套 AI 控制台 ＋ 7 盘位私有云</span>
          </div>
        `
      },
      {
        id: 'q3',
        num: 'Q3',
        title: '买硬件 vs 充云端 API 哪个划算？',
        html: `
          <div class="dual-path">
            <div class="path-box warn">
              <span class="path-role-tag">充云端 API / 积分</span>
              <div class="path-headline">年年交费 · 数据还要上传</div>
              <div class="path-eq">
                <div class="eq-node"><div class="eq-node-title">按 Token 计费</div></div>
                <span class="eq-op">＋</span>
                <div class="eq-node"><div class="eq-node-title">视频按条扣积分</div></div>
                <span class="eq-op">＝</span>
                <div class="eq-node result"><div class="eq-node-title">无底洞账单</div></div>
              </div>
            </div>

            <div class="path-box">
              <span class="path-role-tag">买断算力舱 ＋ 微服</span>
              <div class="path-headline">24h 无限跑 · 数据不出内网</div>
              <div class="split-stack">
                <div class="split-bar gpu">每天 2,787 条视频 / 26,181 张图<span>0 积分成本</span></div>
                <div class="split-bar nas">源码 · 合同 · 客户资料<span>100% 本地私有</span></div>
              </div>
            </div>
          </div>

          <div class="qa-trust-bar">
            <span>一次投入用多年</span>
            <span>数据物理隔离 · 团队无限调用</span>
          </div>
        `
      }
    ];

    document.getElementById('qaTabs').innerHTML = qaData.map(q => `
      <button class="qa-tab ${activeQa === q.id ? 'active' : ''}" data-qa="${q.id}" type="button">
        <span class="qa-num">${q.num}</span>
        <div class="qa-title">${q.title}</div>
      </button>
    `).join('');

    const cur = qaData.find(x => x.id === activeQa) || qaData[0];
    document.getElementById('qaStage').innerHTML = cur.html;

    document.querySelectorAll('#qaTabs .qa-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeQa = btn.dataset.qa;
        renderQA();
      });
    });
  }

  // ==================== 直播悬浮摄像头 ====================
  let camStream = null;
  const camDock = document.getElementById('camDock');
  const camVideo = document.getElementById('camVideo');
  const camToggleBtn = document.getElementById('camToggleBtn');

  async function startCam() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('当前浏览器不支持摄像头调用，请使用 HTTPS 打开的 Safari 或 Chrome。');
      return;
    }
    try {
      camStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 960 }, facingMode: 'user' },
        audio: false
      });
      camVideo.srcObject = camStream;
      camDock.classList.add('show');
      camToggleBtn.classList.add('on');
      camToggleBtn.textContent = '关闭镜头';
    } catch (err) {
      alert('未能开启摄像头，请检查浏览器摄像头权限：' + err.message);
    }
  }

  function stopCam() {
    if (camStream) {
      camStream.getTracks().forEach(t => t.stop());
      camStream = null;
    }
    camVideo.srcObject = null;
    camDock.classList.remove('show');
    camToggleBtn.classList.remove('on');
    camToggleBtn.textContent = '开启主播镜头';
  }

  camToggleBtn.addEventListener('click', () => (camStream ? stopCam() : startCam()));
  document.getElementById('camCloseBtn').addEventListener('click', stopCam);
  document.getElementById('camMirrorBtn').addEventListener('click', () => camVideo.classList.toggle('mirror'));
  document.getElementById('camSizeBtn').addEventListener('click', (e) => {
    const big = camDock.classList.toggle('large');
    e.target.textContent = big ? '标准' : '放大';
  });

  // 拖拽悬浮窗
  (function enableDrag() {
    const handle = document.getElementById('camDragHandle');
    let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
    handle.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      const rect = camDock.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      camDock.style.right = 'auto';
      camDock.style.bottom = 'auto';
      camDock.style.left = origLeft + 'px';
      camDock.style.top = origTop + 'px';
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      camDock.style.left = Math.max(0, Math.min(window.innerWidth - camDock.offsetWidth, origLeft + e.clientX - startX)) + 'px';
      camDock.style.top = Math.max(0, Math.min(window.innerHeight - camDock.offsetHeight, origTop + e.clientY - startY)) + 'px';
    });
    window.addEventListener('mouseup', () => { dragging = false; });
  })();

  // ==================== 鼠标光圈 & 临时画笔/画圈标注 ====================
  const haloToggleBtn = document.getElementById('haloToggleBtn');
  const cursorHalo = document.getElementById('cursorHalo');
  let haloOn = false;

  haloToggleBtn.addEventListener('click', () => {
    haloOn = !haloOn;
    cursorHalo.classList.toggle('show', haloOn);
    haloToggleBtn.classList.toggle('on', haloOn);
    haloToggleBtn.textContent = haloOn ? '关闭光圈' : '鼠标光圈';
  });

  window.addEventListener('mousemove', (e) => {
    if (!haloOn) return;
    cursorHalo.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  }, { passive: true });
  window.addEventListener('mousedown', () => { if (haloOn) cursorHalo.classList.add('down'); });
  window.addEventListener('mouseup', () => { if (haloOn) cursorHalo.classList.remove('down'); });

  const drawToggleBtn = document.getElementById('drawToggleBtn');
  const drawCanvas = document.getElementById('drawCanvas');
  const drawBar = document.getElementById('drawBar');
  const ctx = drawCanvas.getContext('2d');

  let drawBarOpen = false;
  let drawTool = 'pen';
  let drawColor = '#ff3b30';
  let strokes = [];
  let activeStroke = null;

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    drawCanvas.width = window.innerWidth * dpr;
    drawCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawStrokes();
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function drawOneStroke(s) {
    ctx.save();
    ctx.strokeStyle = s.color;
    ctx.fillStyle = s.color;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (s.tool === 'pen') {
      if (s.pts.length < 2) {
        ctx.beginPath();
        ctx.arc(s.pts[0].x, s.pts[0].y, 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(s.pts[0].x, s.pts[0].y);
        for (let i = 1; i < s.pts.length - 1; i++) {
          const midX = (s.pts[i].x + s.pts[i + 1].x) / 2;
          const midY = (s.pts[i].y + s.pts[i + 1].y) / 2;
          ctx.quadraticCurveTo(s.pts[i].x, s.pts[i].y, midX, midY);
        }
        const last = s.pts[s.pts.length - 1];
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
      }
    } else if (s.tool === 'circle') {
      const cx = (s.x0 + s.x1) / 2;
      const cy = (s.y0 + s.y1) / 2;
      const rx = Math.max(4, Math.abs(s.x1 - s.x0) / 2);
      const ry = Math.max(4, Math.abs(s.y1 - s.y0) / 2);
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (s.tool === 'line' || s.tool === 'arrow') {
      ctx.beginPath();
      ctx.moveTo(s.x0, s.y0);
      ctx.lineTo(s.x1, s.y1);
      ctx.stroke();
      if (s.tool === 'arrow') {
        const angle = Math.atan2(s.y1 - s.y0, s.x1 - s.x0);
        const headLen = 16;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x1 - headLen * Math.cos(angle - Math.PI / 6), s.y1 - headLen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(s.x1 - headLen * Math.cos(angle + Math.PI / 6), s.y1 - headLen * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function redrawStrokes() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    strokes.forEach(drawOneStroke);
    if (activeStroke) drawOneStroke(activeStroke);
  }

  function setDrawTool(tool) {
    drawTool = tool;
    document.querySelectorAll('.draw-tool').forEach(b => b.classList.toggle('active', b.dataset.tool === tool));
    drawCanvas.classList.toggle('drawing', drawBarOpen && tool !== 'pointer');
  }

  function toggleDrawBar(force) {
    drawBarOpen = typeof force === 'boolean' ? force : !drawBarOpen;
    drawBar.classList.toggle('show', drawBarOpen);
    drawToggleBtn.classList.toggle('on', drawBarOpen);
    drawToggleBtn.textContent = drawBarOpen ? '退出标注' : '画笔标注';
    if (drawBarOpen && drawTool === 'pointer') setDrawTool('pen');
    drawCanvas.classList.toggle('drawing', drawBarOpen && drawTool !== 'pointer');
  }

  drawToggleBtn.addEventListener('click', () => toggleDrawBar());
  document.getElementById('drawCloseBtn').addEventListener('click', () => toggleDrawBar(false));

  document.querySelectorAll('.draw-tool').forEach(btn => {
    btn.addEventListener('click', () => setDrawTool(btn.dataset.tool));
  });
  document.querySelectorAll('.draw-color').forEach(btn => {
    btn.addEventListener('click', () => {
      drawColor = btn.dataset.color;
      document.querySelectorAll('.draw-color').forEach(b => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('drawUndoBtn').addEventListener('click', () => {
    strokes.pop();
    redrawStrokes();
  });
  document.getElementById('drawClearBtn').addEventListener('click', () => {
    strokes = [];
    redrawStrokes();
  });

  drawCanvas.addEventListener('pointerdown', (e) => {
    if (!drawBarOpen || drawTool === 'pointer') return;
    drawCanvas.setPointerCapture(e.pointerId);
    if (drawTool === 'pen') {
      activeStroke = { tool: 'pen', color: drawColor, pts: [{ x: e.clientX, y: e.clientY }] };
    } else {
      activeStroke = { tool: drawTool, color: drawColor, x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY };
    }
    redrawStrokes();
  });

  drawCanvas.addEventListener('pointermove', (e) => {
    if (!activeStroke) return;
    if (activeStroke.tool === 'pen') {
      activeStroke.pts.push({ x: e.clientX, y: e.clientY });
    } else {
      activeStroke.x1 = e.clientX;
      activeStroke.y1 = e.clientY;
    }
    redrawStrokes();
  });

  function finishStroke() {
    if (!activeStroke) return;
    strokes.push(activeStroke);
    activeStroke = null;
    redrawStrokes();
  }
  drawCanvas.addEventListener('pointerup', finishStroke);
  drawCanvas.addEventListener('pointercancel', finishStroke);

  window.addEventListener('keydown', (e) => {
    if (!drawBarOpen) return;
    if (e.key === '1') setDrawTool('pointer');
    else if (e.key === '2') setDrawTool('pen');
    else if (e.key === '3') setDrawTool('circle');
    else if (e.key === '4') setDrawTool('arrow');
    else if (e.key === '5') setDrawTool('line');
    else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      strokes.pop();
      redrawStrokes();
    } else if (e.key.toLowerCase() === 'c' && !e.metaKey && !e.ctrlKey) {
      strokes = [];
      redrawStrokes();
    } else if (e.key === 'Escape') {
      if (drawTool !== 'pointer') setDrawTool('pointer');
      else toggleDrawBar(false);
    }
  });

  renderFilterPills();
  renderCards();
  renderSparkStage();
  renderM5uStage();
  renderPricing();
  renderQA();
})();
