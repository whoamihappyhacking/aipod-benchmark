// 懒猫微服 AI 算力舱 · 产品介绍与直播销售主控
(function () {
  const state = {
    tab: 'featured',
    search: '',
    limit: 6
  };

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

  function hlText(str) {
    return String(str).replace(
      /(?<![A-Za-z\d])(~?[\d,.]+(?:–[\d,.]+)?(?:\s*(?:秒|分钟|小时|条|张|×)|(?:\s?(?:ms|TPS|s|K|M))(?![A-Za-z])))/g,
      '<span class="hl-num">$1</span>'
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
        state.limit = 6;
        renderFilterPills();
        renderCards();
      });
    });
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

  function renderCards() {
    const kw = state.search.trim().toLowerCase();
    const full = MODELS.filter(m => {
      if (kw) return (m.name + m.tag + m.quantLine + m.raw).toLowerCase().includes(kw);
      if (state.tab === 'featured') return m.featured;
      if (state.tab === 'all') return true;
      return m.group === state.tab;
    });

    const list = kw ? full : full.slice(0, state.limit);
    const grid = document.getElementById('cardsGrid');
    if (!list.length) {
      grid.innerHTML = `<div style="text-align:center;padding:48px;color:#64748b">未找到匹配模型</div>`;
      document.getElementById('showMoreWrap').innerHTML = '';
      return;
    }

    grid.innerHTML = list.map(m => {
      const topHtml = `
        <div class="card-top">
          <div class="card-title-row">
            <div class="model-icon">${modelIconSvg(m)}</div>
            <div>
              <div class="card-title">${m.name}</div>
              <div class="card-sub">${m.tag}</div>
            </div>
          </div>
          <div class="badges">
            ${m.isNew ? '<span class="badge" style="background:#ffb340;color:#000">NEW</span>' : ''}
            <span class="badge ${hwClass(m.hw)}">${hwCountLabel(m.hw)}</span>
            ${m.ctx ? `<span class="badge ctx num">${m.ctx}</span>` : ''}
          </div>
        </div>
        <div class="quant-pill">${hlText(m.quantLine)}</div>
      `;

      if (m.llm) {
        const { prefill, ttft, decode } = m.llm;
        return `
          <article class="card" data-id="${m.id}">
            ${topHtml}
            <div class="col-charts-3">
              ${renderColPanel({ title: 'PREFILL 预填充', dir: '越高越好 ↑', data: prefill, hw: m.hw, isFocus: true })}
              ${renderColPanel({ title: 'TTFT 首字延迟', dir: '越低越好 ↓', data: ttft, hw: m.hw, isFocus: false })}
              ${renderColPanel({ title: 'DECODE 解码', dir: '越高越好 ↑', data: decode, hw: m.hw, isFocus: false, subText: decode.sub })}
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

    grid.querySelectorAll('.card').forEach(c => {
      c.addEventListener('click', () => openModal(c.dataset.id));
    });

    const more = document.getElementById('showMoreWrap');
    if (!kw && full.length > state.limit) {
      more.innerHTML = `<button class="btn-more" id="btnMoreModels">展开更多模型（当前显示 ${list.length} / ${full.length} 款）</button>`;
      document.getElementById('btnMoreModels').addEventListener('click', () => {
        state.limit += 12;
        renderCards();
      });
    } else {
      more.innerHTML = '';
    }
  }

  // ==================== PK 互动舞台 ====================
  const sparkState = { point: 'price', model: 'qwen4' };
  const m5uState   = { point: 'price', model: 'ds' };

  const SPARK_POINTS = [
    { id: 'price', num: '01 / 告别网红溢价', title: '价格更划算', sub: 'Spark 涨价至 ¥4.5–5.2万，我们反只要 ¥43,999' },
    { id: 'perf',  num: '02 / 1台顶2台', title: '性能直接翻倍', sub: 'SM120 2,070 TFLOPS vs 1,000 TOPS' },
    { id: 'accel', num: '03 / 硬件独占', title: '独享专用加速单元', sub: 'PVA v3 + OFA 光流 + 双路 NVENC/NVDEC + VIC' },
    { id: 'speed', num: '04 / 算子优化实测', title: '实测部署更快', sub: 'Qwen 4 · Qwen 3.8 Flash Next · MiniMax H3' }
  ];

  const M5U_POINTS = [
    { id: 'price', num: '01 / 同预算四机', title: '同价买 4 台集群', sub: '¥180,396 全套 = 8 台 Spark 算力' },
    { id: 'perf',  num: '02 / 算力碾压', title: '8,280T vs 1,600 级', sub: '原生 FP8 + MXFP4 · 苹果无硬件 FP4' },
    { id: 'speed', num: '03 / 满血模型实测', title: '32K Prefill 快 8.1×', sub: 'DeepSeek V4.1 TP4 · GLM 5.3 Flash TP4' },
    { id: 'team',  num: '04 / 企业级护航', title: '团队并发 + 工程师', sub: '8–16 路并发 · 7×18h 在线远程协助' }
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
        <div class="stage-head"><div class="stage-title">01 / 告别网红溢价：本该贵一倍的性能，反比涨价后的 Spark 更便宜</div><span class="stage-badge">省数千元 · 1台顶2台</span></div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× 雷神索尔 T5000（纯算力舱 ¥43,999 / 含 1350H 7盘位微服 ¥48,399）</span><span class="sbar-val num">¥43,999 起</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:84%"></div></div>
            <div class="sbar-note">内置 1TB 固态，支持 2 台 (¥92,398) / 4 台 (¥180,396) 扩容 + 7×18h 工程师远程协助</div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× NVIDIA DGX Spark（128GB 京东全新现货）</span><span class="sbar-val opp num">¥45,000 – ¥52,000</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:100%"></div></div>
            <div class="sbar-note">网红溢价严重，且纯裸机无模型广场、无专属工程师远程部署</div>
          </div>
        </div>
      `;
    } else if (sparkState.point === 'perf') {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">02 / 性能直接翻倍：1 台 T5000 = 2 台 Spark · 4 台集群 = 8 台 Spark</div><span class="stage-badge">SM120 算力 2.07×</span></div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× 雷神索尔 T5000（SM120 架构，继承自 GB300）</span><span class="sbar-val num">2,070 TFLOPS (FP4)</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:100%"></div></div>
            <div class="sbar-note">知道 T5000 的人还少，但性能是 Spark 的双倍，4 台集群等于 8 台 Spark 算力</div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× NVIDIA DGX Spark（GB10 桌面芯片）</span><span class="sbar-val opp num">1,000 TOPS (FP4)</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:48%"></div></div>
            <div class="sbar-note">FP4 计算吞吐仅为 Thor T5000 的一半</div>
          </div>
        </div>
      `;
    } else if (sparkState.point === 'accel') {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">03 / 独享专用硬件加速单元：全模态推理与视频处理管线</div><span class="stage-badge">Spark 缺失视觉/光流专核</span></div>
        <div class="accel-grid">
          <div class="accel-col thor-col">
            <div class="accel-col-title">1× 雷神索尔 T5000 (SM120)<span>全套独立加速器</span></div>
            <div class="accel-chips">
              <div class="accel-chip">SM120 GPU + MIG 切分<span>2,070 TFLOPS</span></div>
              <div class="accel-chip">PVA v3 可编程视觉加速器<span>✓ 独立硬件</span></div>
              <div class="accel-chip">OFA 光流加速器<span>✓ 实时运动估计</span></div>
              <div class="accel-chip">双路 NVENC + 双路 NVDEC<span>✓ 10×4K60 硬解</span></div>
              <div class="accel-chip">VIC 视频图像合成器<span>✓ 零 CPU 合成</span></div>
            </div>
          </div>
          <div class="accel-col">
            <div class="accel-col-title">1× NVIDIA DGX Spark (GB10)<span>纯文本开发机定位</span></div>
            <div class="accel-chips">
              <div class="accel-chip" style="border-left-color:var(--spark-top)">GB10 GPU 核心<span>1,000 TOPS</span></div>
              <div class="accel-chip missing">PVA 可编程视觉加速器<span>✕ 缺失</span></div>
              <div class="accel-chip missing">OFA 硬件光流加速器<span>✕ 缺失</span></div>
              <div class="accel-chip missing">双路多流视频硬编解码集群<span>✕ 受限</span></div>
              <div class="accel-chip missing">76 款模型广场一键安装<span>✕ 需手动配环境</span></div>
            </div>
          </div>
        </div>
      `;
    } else {
      const models = {
        qwen4: { metric: 'Qwen 4 35B A3B · Prefill 预填充 (TPS)', thorV: '6,299 TPS', thorW: 100, sparkV: '~2,850 TPS', sparkW: 45, ratio: 'Prefill 快 2.2× · 解码 277.1 vs ~95', note: '12 并发高达 502.5 TPS，23K/64K 长文稳超 6,000 TPS' },
        qwen38: { metric: 'Qwen 3.8 Flash Next · Prefill 预填充 (TPS)', thorV: '2,500 TPS', thorW: 100, sparkV: '~1,200 TPS', sparkW: 48, ratio: 'Prefill 快 2.1× · 8并发 315.6 TPS', note: '单流峰值 161.1 TPS，TTFT 0.124s，支持图文视觉理解' },
        minimax: { metric: 'MiniMax H3 · 5 秒 640×384 视频出片', thorV: '64.9 秒（一键出片）', thorW: 100, sparkV: '无开箱视频镜像（需手动编译）', sparkW: 25, ratio: '视频管线开箱即用', note: '专项算子优化 + 懒猫模型广场一键部署，10s 视频仅 130.4 秒' }
      };
      const cur = models[sparkState.model];
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">04 / 专项算子优化实测对比（点击切换模型）</div><span class="stage-badge">${cur.ratio}</span></div>
        <div class="stage-model-tabs">
          <button class="stage-mtab ${sparkState.model === 'qwen4' ? 'active' : ''}" data-m="qwen4">Qwen 4 35B A3B</button>
          <button class="stage-mtab ${sparkState.model === 'qwen38' ? 'active' : ''}" data-m="qwen38">Qwen 3.8 Flash Next</button>
          <button class="stage-mtab ${sparkState.model === 'minimax' ? 'active' : ''}" data-m="minimax">MiniMax H3 视频</button>
        </div>
        <div style="font-size:13px;font-weight:700;color:var(--ink-2);margin-bottom:10px">${cur.metric}</div>
        <div class="stage-vcols">
          <div class="stage-vcol"><div class="col-val num" style="font-size:18px">${cur.thorV}</div><div class="stage-vbar thor" style="height:${cur.thorW}%"></div></div>
          <div class="stage-vcol"><div class="col-val muted num" style="font-size:15px">${cur.sparkV}</div><div class="stage-vbar spark" style="height:${cur.sparkW}%"></div></div>
        </div>
        <div class="stage-vlabels"><span style="color:var(--blue)">1× 雷神索尔 T5000</span><span style="color:var(--ink-2)">1× DGX Spark (X 博主 MAI)</span></div>
        <div class="sbar-note" style="margin-top:12px">${cur.note}</div>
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
        <div class="stage-head"><div class="stage-title">01 / 同为 512GB 预算：4 台算力集群 + 微服 = 8 台 Spark 算力</div><span class="stage-badge">可拆可合 · 企业首选</span></div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">4× 雷神索尔 T5000 集群 + 1× 懒猫微服 (512GB)</span><span class="sbar-val num">¥180,396</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:92%"></div></div>
            <div class="sbar-note">既能 4 台 TP4 跑满血 512G DeepSeek V4.1，也能拆成 4 个独立节点给不同部门用</div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× Apple Mac Studio M5 Ultra (512GB + 1TB 官网)</span><span class="sbar-val opp num">¥172,999 起（16TB ¥229,249）</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:100%"></div></div>
            <div class="sbar-note">单机焊死无法拆分，且只适合单人桌面使用</div>
          </div>
        </div>
      `;
    } else if (m5uState.point === 'perf') {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">02 / 算力绝对碾压：8,280 TFLOPS vs 1,600 级算力</div><span class="stage-badge">原生 FP8 + MXFP4</span></div>
        <div class="stage-bars">
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">4× 雷神索尔 T5000 集群（4× SM120 Tensor Core）</span><span class="sbar-val num">8,280 TFLOPS (FP4)</span></div>
            <div class="sbar-track"><div class="sbar-fill thor" style="width:100%"></div></div>
            <div class="sbar-note">英伟达原生硬件级 FP8 + MXFP4 计算加速，长上下文吞吐不掉速</div>
          </div>
          <div class="sbar-item">
            <div class="sbar-top"><span class="sbar-name">1× Apple Mac Studio M5 Ultra（80 核 GPU）</span><span class="sbar-val opp num">无原生硬件 FP4 / MXFP4</span></div>
            <div class="sbar-track"><div class="sbar-fill spark" style="width:28%"></div></div>
            <div class="sbar-note">算力与英伟达不在一个量级，Prefill 阶段明显吃紧</div>
          </div>
        </div>
      `;
    } else if (m5uState.point === 'speed') {
      const m5models = {
        ds: { metric: 'DeepSeek V4.1 Flash TP4 · 32K Prefill (TPS)', thorV: '12,965 TPS', thorW: 100, m5V: '~1,600 TPS', m5W: 12, ratio: 'Prefill 快 8.1× · 首字快 30×', note: 'TTFT 21.7ms vs ~650ms；单流 220.3 TPS vs ~55 TPS（读 32K 代码库 2.5s vs 20.5s）' },
        glm: { metric: 'GLM 5.3 Flash TP4 · 32K Prefill (TPS)', thorV: '6,162 TPS', thorW: 100, m5V: '~1,500 TPS', m5W: 24, ratio: 'Prefill 快 4.1× · 1M 上下文 3,082 TPS', note: 'TTFT 150ms vs ~720ms；16 并发高达 353.1 TPS，约 3.85M KV 缓存池' }
      };
      const cur = m5models[m5uState.model];
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">03 / 满血 512G 大模型实测对比（点击切换模型）</div><span class="stage-badge">${cur.ratio}</span></div>
        <div class="stage-model-tabs">
          <button class="stage-mtab ${m5uState.model === 'ds' ? 'active' : ''}" data-m="ds">DeepSeek V4.1 TP4</button>
          <button class="stage-mtab ${m5uState.model === 'glm' ? 'active' : ''}" data-m="glm">GLM 5.3 Flash TP4</button>
        </div>
        <div style="font-size:13px;font-weight:700;color:var(--ink-2);margin-bottom:10px">${cur.metric}</div>
        <div class="stage-vcols">
          <div class="stage-vcol"><div class="col-val num" style="font-size:18px">${cur.thorV}</div><div class="stage-vbar thor" style="height:${cur.thorW}%"></div></div>
          <div class="stage-vcol"><div class="col-val muted num" style="font-size:15px">${cur.m5V}</div><div class="stage-vbar spark" style="height:${cur.m5W}%"></div></div>
        </div>
        <div class="stage-vlabels"><span style="color:var(--blue)">4× 雷神索尔 T5000 集群</span><span style="color:var(--ink-2)">1× Mac Studio M5 Ultra (llama.cpp)</span></div>
        <div class="sbar-note" style="margin-top:12px">${cur.note}</div>
      `;
      stage.querySelectorAll('.stage-mtab').forEach(b => {
        b.addEventListener('click', () => { m5uState.model = b.dataset.m; renderM5uStage(); });
      });
    } else {
      stage.innerHTML = `
        <div class="stage-head"><div class="stage-title">04 / 企业级团队并发 + 7×18 小时工程师在线远程协助</div><span class="stage-badge">8并发 420.7 / 16并发 353.1 TPS</span></div>
        <div class="accel-grid">
          <div class="accel-col thor-col">
            <div class="accel-col-title">4× 雷神索尔 T5000 + 懒猫微服<span>老板/企业最省心</span></div>
            <div class="accel-chips">
              <div class="accel-chip">vLLM 连续批处理 + 微服 AI 网关<span>8–16 人同时用不掉速</span></div>
              <div class="accel-chip">76 款模型广场点卡一键部署<span>开箱即用零折腾</span></div>
              <div class="accel-chip">7 天无理由 + 7×18h 工程师在线远程协助<span>有人工服务才省心</span></div>
            </div>
          </div>
          <div class="accel-col">
            <div class="accel-col-title">1× Apple Mac Studio M5 Ultra<span>个人桌面工作站</span></div>
            <div class="accel-chips">
              <div class="accel-chip missing">多用户并发能力几乎为零<span>团队用排队卡顿</span></div>
              <div class="accel-chip missing">MiniMax / Pika 等前沿视频模型<span>缺 CUDA 生态适配</span></div>
              <div class="accel-chip missing">无专项算子优化与工程师远程部署<span>纯靠自己折腾</span></div>
            </div>
          </div>
        </div>
      `;
    }
  }

  function renderPricing() {
    const bundles = [
      { name: '单台算力舱（不含微服）', price: '¥43,999', specs: '128GB · 2,070 TFLOPS · 1TB 固态', desc: '纯算力机节点，适合已有微服的用户扩充 GPU 算力。' },
      { name: '单台算力舱 + 懒猫微服', price: '¥48,399', hot: true, specs: '128GB + 1350H 微服 (7盘位)', desc: '主推套装：解锁模型广场一键部署 + 7×18h 工程师协助。' },
      { name: '2 台算力舱 + 1 台微服', price: '¥92,398', specs: '256GB · 4,140 TFLOPS (=4台 Spark)', desc: '解锁 DeepSeek V4.1 / GLM 5.3 1M 上下文与双机视频。' },
      { name: '4 台算力舱集群 + 1 台微服', price: '¥180,396', specs: '512GB · 8,280 TFLOPS (=8台 Spark)', desc: '企业满血 512G 集群，16 路团队并发，32K 读库 2.5 秒。' }
    ];
    document.getElementById('bundleGrid').innerHTML = bundles.map(b => `
      <div class="bundle-card ${b.hot ? 'hot' : ''}">
        <div class="bundle-name">${b.name}</div>
        <div class="bundle-price num">${b.price}</div>
        <div class="bundle-specs num">${b.specs}</div>
        <div class="bundle-desc">${b.desc}</div>
      </div>
    `).join('');
  }

  function openModal(id) {
    const m = MODELS.find(x => x.id === id);
    if (!m) return;
    document.getElementById('modalBody').innerHTML = `
      <div class="badges" style="margin-bottom:10px">
        <span class="badge ${hwClass(m.hw)}">${hwCountLabel(m.hw)}</span>
        ${m.ctx ? `<span class="badge ctx num">${m.ctx} 上下文</span>` : ''}
      </div>
      <h3 style="font-size:20px;font-weight:800;margin-bottom:6px;padding-right:32px">${m.name}</h3>
      <div style="font-size:13px;color:var(--blue);font-weight:700;margin-bottom:14px">${hlText(m.quantLine)}</div>
      <div style="background:var(--surface-2);border:1px solid var(--line);padding:14px;font-size:13px;line-height:1.7;color:var(--ink-2)">
        <div class="num" style="margin-bottom:6px;color:var(--ink)"><b>资源需求：</b>显存 ${m.vram} · 磁盘 ${m.disk}</div>
        <div class="num"><b>懒猫微服实测：</b>${m.raw}</div>
      </div>
    `;
    document.getElementById('modalBg').classList.add('open');
  }

  document.getElementById('modalClose').addEventListener('click', () => document.getElementById('modalBg').classList.remove('open'));
  document.getElementById('modalBg').addEventListener('click', e => { if (e.target.id === 'modalBg') e.target.classList.remove('open'); });
  document.getElementById('searchInput').addEventListener('input', e => { state.search = e.target.value; renderCards(); });

  if (typeof SYNC_META !== 'undefined') {
    const s = document.getElementById('syncSub');
    if (s) s.textContent = `已自动同步 AI Pod v${SYNC_META.appVersion}（${SYNC_META.appUpdatedAt.slice(0, 10)}）共 ${SYNC_META.totalThor} 款实测模型；默认展示前 6 款明星模型，可按分类或点下方展开查看全部。`;
  }

  renderFilterPills();
  renderCards();
  renderSparkStage();
  renderM5uStage();
  renderPricing();
})();
