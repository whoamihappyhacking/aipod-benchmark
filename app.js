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

  function renderQA() {
    const qaData = [
      {
        num: 'Q1',
        title: '不会配环境 / 不会 Linux 怎么办？',
        rows: [
          {
            tag: '普通用户',
            tagCls: '',
            title: '不用学 Linux · 不用移植模型 · <b>选好软件直接用</b>',
            sub: '你只需要知道要用什么模型（如 Qwen 4）、接什么软件（Codex / 小龙虾），开机即用'
          },
          {
            tag: '开发者',
            tagCls: 'dark',
            title: '懂 Linux？<b>给完整开发机环境</b>',
            sub: 'SSH 直连，2,070T FP4 算力全部开放，自由部署、编译、二次开发'
          }
        ],
        barLeft: '零配置开箱即用',
        barRight: '7 天无理由 ＋ 7×18h 工程师远程协助'
      },
      {
        num: 'Q2',
        title: '为什么建议「算力舱 + 懒猫微服」一起买？',
        rows: [
          {
            tag: '只买裸算力机',
            tagCls: 'warn',
            title: '99% GPU 推理 ＋ 网关 / Agent / NAS 全挤在一起抢资源',
            sub: '模型满载跑大模型时，外围智能体和存储服务容易互相拖慢'
          },
          {
            tag: '算力舱 ＋ 微服',
            tagCls: '',
            title: '<b>双机物理分工</b>：算力舱专攻推理 · 微服专管应用与存储',
            sub: '算力舱 T5000 跑满 GPU；微服（1350H · 7 盘位）稳稳承载模型广场、AI 网关、Agent、私有云'
          }
        ],
        barLeft: '只加 ¥4,400',
        barRight: '换全套 AI 控制台 ＋ 7 盘位私有云'
      },
      {
        num: 'Q3',
        title: '本地买硬件 vs 充云端 API 有什么区别？',
        rows: [
          {
            tag: '1 · 能力边界',
            tagCls: '',
            title: '能做云端做不了的事：可跑<b>未审查模型（拒答率仅 3%）</b>',
            sub: '云端 API 严格审查动辄拒答；本地部署未审查版大模型，专业、敏感、复杂场景全都能聊'
          },
          {
            tag: '2 · 生成速度',
            tagCls: '',
            title: '本地实测 <b>100–200+ TPS</b>，比很多线上 API（~80 TPS）更快',
            sub: '云端一到高峰期就限流排队、算力缩水；本地独享满血算力，随时响应不卡顿'
          },
          {
            tag: '3 · 模型智力',
            tagCls: 'dark',
            title: '<b>100% 透明固定</b>，绝不在背后偷偷给你降智',
            sub: '云端（如 GPT）人多时可能动态缩水降智；本地权重与量化部署好就永久锁定，未来只会换更强模型'
          },
          {
            tag: '4 · 资产保值',
            tagCls: 'warn',
            title: '<b>NVIDIA 旗舰硬件</b>不用了还能卖掉回血，API 用完即归零',
            sub: '充云端 API 花完就没了；本地买断英伟达算力硬件，24 小时无限跑，日后还能二手变现'
          }
        ],
        barLeft: '一次买断用多年 · 数据 100% 不出内网',
        barRight: '硬件可保值回血 · 团队无限调用'
      },
      {
        num: 'Q4',
        title: '买 1 台、2 台还是 4 台集群，我该怎么选？',
        rows: [
          {
            tag: '买 1 台 · ¥43,999 起',
            tagCls: 'warn',
            title: '<b>个人 / 1–2 人并发</b>：AI 编程 · 千问 4 · 日产 2,700+ 条视频',
            sub: '预算有限或个人/小团队自用，轻松搞定千问 4、Web Coding 与 AI 视频生成'
          },
          {
            tag: '买 2 台 · ¥92,398',
            tagCls: '',
            title: '<b>入门满血 DeepSeek V4.1（100 万上下文）</b>的起步门槛',
            sub: '想跑满血 DeepSeek V4.1 Flash 1017 1M 上下文，双机 90+ TPS 即可起步'
          },
          {
            tag: '买 4 台 · ¥180,396',
            tagCls: 'dark',
            title: '对标 512G M5 Ultra：满血 DeepSeek V4.1 飙到 <b>270+ TPS</b>',
            sub: '觉得双机 90+ TPS 还不够快，直接上四台集群，速度追平甚至反超线上 API，价格更划算'
          }
        ],
        barLeft: '按需求与预算一步到位',
        barRight: '未来随时可加机器横向扩集群'
      },
      {
        num: 'Q5',
        title: '放家里或办公室，吵不吵、费不费电、占地方吗？',
        rows: [
          {
            tag: '超低功耗 · 电费',
            tagCls: '',
            title: '满载仅 <b>130W</b>，一天跑满电费最高也就 <b>2 块钱左右</b>',
            sub: '支持 40–70W 安静档 / 70–130W 性能档；跑满一天 1.几度电（民用 ¥0.5/度，商用 ¥1.2/度）'
          },
          {
            tag: '体积 · 摆放',
            tagCls: 'dark',
            title: '<b>巴掌大小</b>直接摆桌面，插网线、插电就能跑',
            sub: '不用机房不用机柜，就算买 2 台、4 台集群，随便放办公桌一角就行'
          },
          {
            tag: '静音运行',
            tagCls: '',
            title: '<b>安静不吵</b>，没有传统服务器刺耳风噪',
            sub: '放在工位旁或家里书房，日常安静运转不打扰办公与休息'
          }
        ],
        barLeft: '巴掌大小 · 静音省电',
        barRight: '一天最高 ~2 元电费 · 24 小时随便跑'
      },
      {
        num: 'Q6',
        title: '以后出了更强的新模型，这台机器还能用上吗？',
        rows: [
          {
            tag: '官方极速跟进',
            tagCls: '',
            title: '新模型一发布，<b>模型广场第一时间上线</b>，跑得比社区更快',
            sub: '我们连软件与算子优化一并交付，例如刚发布的千问 35B A3B 当周即上线，峰值飙到 300+ TPS'
          },
          {
            tag: '免费升级智力',
            tagCls: 'dark',
            title: '硬件不用换，你所有智能体的智力<b>全部免费提升</b>',
            sub: '买本地机器就是在投资未来，新模型上架直接一键切换，不额外花一分钱'
          },
          {
            tag: '对比云端涨价',
            tagCls: 'warn',
            title: '线上每次出新模型往往<b>涨价调价</b>，本地完全不受制于人',
            sub: '不用担心 API 换代涨价或停服，最新开源 SOTA 模型永远第一时间为你所用'
          }
        ],
        barLeft: '软件与模型广场持续免费更新',
        barRight: '一次买硬件 · 智力永久免费升级'
      },
      {
        num: 'Q7',
        title: '为什么不自己装台式机插 4090 / 5090 显卡？',
        rows: [
          {
            tag: '老黄刀法阉割',
            tagCls: 'warn',
            title: '4090 / 5090 是游戏卡：<b>AI 底层与多机互联直接被阉割</b>',
            sub: '想要横向多机部署根本搞不定；雷神 Thor T5000 原生面向 AI 推理，官方原生支持多机集群扩展'
          },
          {
            tag: '未来超大模型',
            tagCls: '',
            title: '后续上新方案（如 <b>Kimi K3.1 Pro 集群版</b>），买 5090 根本没法扩',
            sub: '企业买算力舱随时加机器就能组集群跑超大模型，5090 遇到新代超大模型只能原地淘汰'
          },
          {
            tag: '显存容量硬伤',
            tagCls: 'warn',
            title: '消费级卡只有 <b>24G–32G 显存</b>，旗舰大模型根本塞不进去',
            sub: '靠显存+内存交替运行，上下文一拉长掉进内存立刻变慢；Thor 单台即享 128G 统一显存（四台 512G）'
          },
          {
            tag: '整机与软件',
            tagCls: 'dark',
            title: '光卡就四五万＋全套配件，<b>自己从零搭效果还不到我一半</b>',
            sub: 'DIY 只有裸硬件；算力舱出厂带 76 款专项优化模型＋微服控制台，插电直接开跑'
          }
        ],
        barLeft: '原生支持多机集群 · 无游戏卡刀法阉割',
        barRight: '单台 128G 统一显存 · ¥43,999 起'
      },
      {
        num: 'Q8',
        title: '公司团队怎么多人共用？写代码软件和手机怎么接？',
        rows: [
          {
            tag: '记忆不丢 · 无限量',
            tagCls: '',
            title: 'AI 软件消费 Token，算力舱生产 Token：<b>保留你全部记忆与工作流</b>',
            sub: 'Codex、小龙虾、飞书、微信等智能体直接接入，工作流零改动，背后直接变成无限 Token'
          },
          {
            tag: '两分钟全员配好',
            tagCls: '',
            title: '<b>不限团队人数</b>：填一个地址 ＋ 密钥，两分钟一键配置完成',
            sub: '支持内网 IP 直连或标准 API 接口分发，团队新成员拿来就能接'
          },
          {
            tag: '出差随时随地用',
            tagCls: 'dark',
            title: '配套微服自带<b>内网穿透</b>：出差旅游，手机也能连回公司算力舱',
            sub: '不管去深圳还是去新疆，掏出手机就能继续用家里的无限算力处理工作'
          },
          {
            tag: '英伟达强多并发',
            tagCls: '',
            title: 'NVIDIA 架构<b>多并发能力远超苹果与 AMD</b>，团队同时用照样流畅',
            sub: '英伟达看家本领就是高并发吞吐，多人同时写代码、跑 Agent 不排队'
          }
        ],
        barLeft: '不限人数 · 保留记忆与工作流',
        barRight: '微服内网穿透 · 手机外出照样用'
      },
      {
        num: 'Q9',
        title: '涉密企业 / 物理断网的内网环境能用吗？',
        rows: [
          {
            tag: '第一步 · 下载部署',
            tagCls: '',
            title: '仅在<b>初次下载模型或版本更新时</b>需要联网拉取权重',
            sub: '先联网把需要的大模型和插件一次性下好、部署测试完成'
          },
          {
            tag: '第二步 · 断网运行',
            tagCls: 'dark',
            title: '部署好直接切入<b>纯物理内网</b>，拔掉外网线照样正常跑',
            sub: '适合源码、财务、病历、合同等涉密场景，100% 数据留在内网不出大门'
          }
        ],
        barLeft: '一次下载 · 永久离线运行',
        barRight: '数据物理隔离 · 100% 不上传云端'
      },
      {
        num: 'Q10',
        title: '买回去用不起来、速度不满意、或硬件故障怎么办？',
        rows: [
          {
            tag: '7 天无理由退换',
            tagCls: '',
            title: '速度不达标、效果不满意、功能觉得不够用：<b>支持 7 天无理由退换</b>',
            sub: '先拿回去实测你的真实业务和模型，满意再留，买得零心理负担'
          },
          {
            tag: '官方分件质保',
            tagCls: 'dark',
            title: '微服整机质保 <b>5 年</b> · 算力仓整机 <b>1 年</b>（风扇 <b>5 年</b> / 硬盘 <b>2 年</b>）',
            sub: '日常使用只要非人为损坏，硬件故障官方直接负责维修兜底'
          },
          {
            tag: 'VIP 群真人工程师',
            tagCls: '',
            title: '<b>7×18 小时真人工程师</b>进专属 VIP 群：小众模型 / Codex / Agent 帮到底',
            sub: '广场暂未收录的小众模型部署、Codex 或 Agent Harness 配置卡点，工程师真人远程直接帮你检查调通'
          }
        ],
        barLeft: '7 天无理由退换 ＋ 长周期官方质保',
        barRight: '专属 VIP 群 · 7×18h 真人工程师兜底'
      }
    ];

    document.getElementById('qaStack').innerHTML = qaData.map(q => `
      <div class="qa-item">
        <div class="qa-q-head">
          <span class="qa-num">${q.num}</span>
          <div class="qa-title">${q.title}</div>
        </div>
        <div class="qa-rows">
          ${q.rows.map(r => `
            <div class="qa-row">
              <div class="qa-tag ${r.tagCls}">${r.tag}</div>
              <div class="qa-row-main">
                <div class="qa-row-title">${r.title}</div>
                <div class="qa-row-sub">${r.sub}</div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="qa-trust-bar">
          <span>${q.barLeft}</span>
          <span>${q.barRight}</span>
        </div>
      </div>
    `).join('');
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
        video: { width: { ideal: 1920 }, height: { ideal: 1080 }, facingMode: 'user' },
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

  let camMirror = true;
  let camSizeIdx = 0;
  const camSizes = [
    { cls: '', nextLabel: '放大' },
    { cls: 'size-lg', nextLabel: '超大' },
    { cls: 'size-xl', nextLabel: '全屏' },
    { cls: 'size-full', nextLabel: '还原' }
  ];
  const camZoomSteps = [1, 1.5, 2, 3];
  let camZoomIdx = 0;
  let camPanX = 0, camPanY = 0;

  function applyCamTransform() {
    const z = camZoomSteps[camZoomIdx];
    const sx = camMirror ? -z : z;
    camVideo.style.transform = `translate(${camPanX}px, ${camPanY}px) scale(${sx}, ${z})`;
    camVideo.style.cursor = z > 1 ? 'grab' : 'default';
  }
  applyCamTransform();

  function clampCamDock() {
    if (!camDock.style.left) return;
    const left = parseFloat(camDock.style.left) || 0;
    const top = parseFloat(camDock.style.top) || 0;
    camDock.style.left = Math.max(8, Math.min(window.innerWidth - camDock.offsetWidth - 8, left)) + 'px';
    camDock.style.top = Math.max(8, Math.min(window.innerHeight - camDock.offsetHeight - 8, top)) + 'px';
  }

  camToggleBtn.addEventListener('click', () => (camStream ? stopCam() : startCam()));
  document.getElementById('camCloseBtn').addEventListener('click', stopCam);
  document.getElementById('camMirrorBtn').addEventListener('click', () => {
    camMirror = !camMirror;
    applyCamTransform();
  });
  document.getElementById('camSizeBtn').addEventListener('click', (e) => {
    camDock.classList.remove('size-lg', 'size-xl', 'size-full');
    camSizeIdx = (camSizeIdx + 1) % camSizes.length;
    const cur = camSizes[camSizeIdx];
    if (cur.cls) camDock.classList.add(cur.cls);
    e.target.textContent = cur.nextLabel;
    requestAnimationFrame(clampCamDock);
  });
  document.getElementById('camZoomBtn').addEventListener('click', (e) => {
    camZoomIdx = (camZoomIdx + 1) % camZoomSteps.length;
    const z = camZoomSteps[camZoomIdx];
    if (z === 1) { camPanX = 0; camPanY = 0; }
    e.target.textContent = z + 'x';
    applyCamTransform();
  });

  // 画面放大时可拖拽画面局部平移（看展品细节）
  (function enableVideoPan() {
    let panning = false, sx = 0, sy = 0, ox = 0, oy = 0;
    camVideo.addEventListener('mousedown', (e) => {
      if (camZoomSteps[camZoomIdx] <= 1) return;
      panning = true;
      sx = e.clientX;
      sy = e.clientY;
      ox = camPanX;
      oy = camPanY;
      camVideo.style.cursor = 'grabbing';
    });
    window.addEventListener('mousemove', (e) => {
      if (!panning) return;
      const z = camZoomSteps[camZoomIdx];
      const maxX = (camVideo.clientWidth * (z - 1)) / 2;
      const maxY = (camVideo.clientHeight * (z - 1)) / 2;
      camPanX = Math.max(-maxX, Math.min(maxX, ox + e.clientX - sx));
      camPanY = Math.max(-maxY, Math.min(maxY, oy + e.clientY - sy));
      applyCamTransform();
    });
    window.addEventListener('mouseup', () => {
      if (!panning) return;
      panning = false;
      applyCamTransform();
    });
  })();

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
