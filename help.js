(() => {
  const guides = {
    home: ['打开网页：点击列表中的课程名称，进入对应的复习或刷题工具。', '切换课程：进入任意课程后，可直接通过右下角的导航条切换到其他课程或返回首页。', '查看教程：每个课程网页的右下角都有“使用说明”，点击可查看该网页的功能与操作。'],
    politics: ['选择模式：顶部可切换“顺序刷题”“随机抽题”“错题本”和“模拟考”。随机抽题时可以重新打乱。', '筛选题目：在题目上方选择全部、单选、多选或收藏，并可按主题模块筛选。', '开始答题：单选题点击一个选项；多选题选完后点击“提交答案”。查看结果后可切换上一题、下一题或重做。', '收藏与错题：点击题目下方的收藏按钮保存题目；答错的题目可在顶部“错题本”中集中复习。', '答题卡：通过答题卡直接跳到指定题目，查看进度和正确率；也可设置答对自动进入下一题。手机上点击顶部“答题卡”打开。', '模拟考：点击“模拟考”开始计时，答完点击“交卷评分”，然后可查看成绩、逐题复盘或再考一套。', '进度保存在当前浏览器。答题卡中的“清空进度”会删除已保存记录；更换浏览器或清除浏览器数据可能丢失记录。'],
    chemistry: ['全卷刷题：顶部选择“全卷刷题”，通过左侧答题卡跳题，或用章节筛选缩小范围，再用上一题、下一题切换。', '答题与解析：判断、选择题直接选择选项；填空后点击“核对答案与解析”；计算题可查看分步解答并自行标记对错。', '即时解析：使用答题卡下方的“即时解析”开关调整解析显示方式；点击题目中的标记按钮可收藏。', '错题与收藏：点击顶部对应栏目，查看已答错和标记的题目，选择“去重做”返回题目。', '考点速查：打开“课件考点速查”阅读各章节知识点与公式；在页面中的验算工具输入数值，可查看计算结果。', '成绩诊断：打开顶部“成绩诊断”，查看成绩和薄弱章节，并选择专项刷题。顶部计时器可点击暂停或继续。', '记录保存在当前浏览器；“清空记录”会重置学习记录，更换浏览器或清除浏览器数据可能丢失记录。'],
    python: ['选择模块：使用导航切换“考情与模拟卷”“零基础通关”“极速刷单选”“程序填空特训”“编程大题实战”和“速记与语法表”。', '考情与基础：先在考情页了解题型和复习重点；零基础通关可切换 GUI、文件、函数和方法等学习内容。', '单选练习：进入“极速刷单选”，按考纲、模拟卷或章节筛选并点击选项；答错的题目会进入“错题本”筛选项，方便重做。', '程序填空：选择题目并填写答案，按页面提示核对答案、查看解析。', '编程大题：选择题目，在编辑区编写代码并点击“模拟运行”，查看输出或与模拟窗口交互；网页使用浏览器内存模拟，不会操作电脑真实文件。', '速记与语法表：通过分类筛选内容，点击“开启背诵遮罩”，再逐项查看答案；需要时可重新遮挡。', '单选进度和错题等记录保存在当前浏览器，清空记录、更换浏览器或清除浏览器数据可能使记录丢失。'],
    physics: ['章节讲义：在左侧选择章节，阅读知识点和例题。手机上点击左上角菜单打开章节目录；点击配图可放大。', '刷题自测：切换到顶部的“刷题自测”，按章节、题型、掌握状态筛选，也可以输入题号或关键词搜索。', '题目解析：先尝试解题，再点击“查看思路点拨”或查看解答；用“已掌握”“有点模糊”“未掌握”记录学习情况，也可收藏题目。', '错题与收藏：切换顶部“错题与收藏”，集中查看未掌握、薄弱和收藏的题目。', '公式与动画：点击顶部“公式速查”查看公式；部分章节提供动画，可以调整参数、暂停或切换演示。', '学习记录保存在当前浏览器中。点击“重置记录”会清空掌握状态、错题和收藏；更换浏览器或清除浏览器数据后可能无法保留。']
  };
  const pages = [
    { key: 'home', label: '首页', title: 'LLai 的学习空间', path: '' },
    { key: 'politics', label: '习概课', title: '2026习概课', path: 'pages/2026%E4%B9%A0%E6%A6%82%E8%AF%BE.html' },
    { key: 'python', label: 'Python', title: 'Python 考试复习', path: 'pages/python-exam/index.html' },
    { key: 'chemistry', label: '工程化学', title: '工程化学基础', path: 'pages/%E5%B7%A5%E7%A8%8B%E5%8C%96%E5%AD%A6%E5%9F%BA%E7%A1%80.html' },
    { key: 'physics', label: '大学物理', title: '大学物理 · 力学', path: 'pages/physics.html' }
  ];
  const script = document.currentScript;
  const key = script.dataset.guide;
  if (!guides[key]) return;
  const baseUrl = new URL('./', script.src).href;
  const isSubpage = key !== 'home';
  const navLinks = pages.map(p => {
    const active = p.key === key;
    return `<a href="${baseUrl}${p.path}"${active ? ' aria-current="page"' : ''} title="${p.title}">${p.label}</a>`;
  }).join('');
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host{position:fixed;right:16px;bottom:16px;z-index:2147483000;font-family:"Microsoft YaHei","PingFang SC",system-ui,sans-serif;color:#182d45;font-size:13px;line-height:1.4;--ink:#182d45;--blue:#315c88;--paper:#f4f8fc;--line:#c9d8e5;--muted:#60758a}
    .dock{display:flex;align-items:center;gap:8px;max-width:calc(100vw - 32px)}
    .nav-bar{display:flex;align-items:center;gap:2px;background:rgba(244,248,252,.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid var(--line);border-radius:999px;padding:3px 4px;box-shadow:0 4px 16px rgba(24,45,69,.14)}
    .nav-bar a{display:inline-flex;align-items:center;white-space:nowrap;padding:6px 11px;border-radius:999px;color:var(--ink);text-decoration:none;font-weight:500;transition:background-color .16s ease,color .16s ease}
    .nav-bar a:hover{background:rgba(49,92,136,.1);color:var(--blue)}
    .nav-bar a[aria-current="page"]{background:var(--blue);color:#fff;font-weight:600}
    .nav-bar a:focus-visible{outline:2px solid #ebad36;outline-offset:2px}
    .nav-sep{width:1px;height:16px;background:var(--line);margin:0 3px;flex-shrink:0}
    .nav-toggle{display:none;align-items:center;justify-content:center;gap:5px;cursor:pointer;background:rgba(244,248,252,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:7px 13px;font-family:inherit;font-size:13px;font-weight:600;box-shadow:0 4px 16px rgba(24,45,69,.14);user-select:none}
    .nav-toggle:hover{border-color:var(--blue);color:var(--blue)}
    .nav-toggle:focus-visible{outline:2px solid #ebad36;outline-offset:2px}
    .collapse-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border:0;border-radius:999px;background:transparent;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:0;flex-shrink:0}
    .collapse-btn:hover{background:rgba(49,92,136,.1);color:var(--ink)}
    .collapse-btn:focus-visible{outline:2px solid #ebad36;outline-offset:1px}
    .nav-wrap{position:relative;display:flex;align-items:center}
    .nav-wrap.collapsed .nav-bar{display:none}
    .nav-wrap.collapsed .nav-toggle{display:inline-flex}
    .nav-menu{display:none;position:absolute;right:0;bottom:44px;min-width:176px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 8px 28px rgba(24,45,69,.18);flex-direction:column;gap:2px}
    .nav-menu.open{display:flex}
    .nav-menu-title{font-size:12px;color:var(--muted);padding:6px 10px 4px;border-bottom:1px solid #e6edf3;margin-bottom:2px;font-weight:600}
    .nav-menu a{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:8px;color:var(--ink);text-decoration:none;font-size:13.5px;font-weight:500}
    .nav-menu a:hover{background:var(--paper);color:var(--blue)}
    .nav-menu a[aria-current="page"]{background:#e6eff7;color:var(--blue);font-weight:650}
    .nav-menu a[aria-current="page"]::after{content:"当前";font-size:11px;font-weight:500;opacity:.85}
    .nav-menu a:focus-visible{outline:2px solid #ebad36;outline-offset:1px}
    details{position:relative;display:flex;flex-direction:column;align-items:flex-end}
    summary{display:block;cursor:pointer;list-style:none;background:#244f70;color:#fff;border:1px solid #fff;border-radius:999px;padding:8px 15px;font-weight:650;box-shadow:0 3px 12px #102f4033;user-select:none;white-space:nowrap}
    summary::-webkit-details-marker{display:none}
    summary:focus-visible{outline:3px solid #ebad36;outline-offset:3px}
    .panel{position:absolute;right:0;bottom:48px;width:min(360px,calc(100vw - 32px));max-height:calc(100dvh - 90px);overflow-y:auto;box-sizing:border-box;background:#fff;border:1px solid #bfd1db;border-radius:12px;padding:16px 18px;box-shadow:0 8px 28px #102f4033;font-size:14px;line-height:1.6}
    .panel strong{font-size:15px}
    .panel ol{margin:8px 0 0;padding-left:20px}
    .panel li+li{margin-top:8px}
    @media(max-width:720px){
      .nav-bar{display:none!important}
      .nav-toggle{display:inline-flex!important}
    }
    @media(prefers-reduced-motion:reduce){
      .nav-bar a{transition:none}
    }
  </style><div class="dock">${isSubpage ? `<div class="nav-wrap"><nav class="nav-bar" aria-label="课程切换导航">${navLinks}<span class="nav-sep" aria-hidden="true"></span><button type="button" class="collapse-btn" title="收起导航条" aria-label="收起导航条">×</button></nav><button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav-menu"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="9.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="1.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.5"/></svg>切换课程</button><nav id="site-nav-menu" class="nav-menu" aria-label="LLai 学习空间页面列表"><div class="nav-menu-title">LLai 学习空间</div>${pages.map(p => {
    const active = p.key === key;
    return `<a href="${baseUrl}${p.path}"${active ? ' aria-current="page"' : ''}><span>${p.title}</span></a>`;
  }).join('')}</nav></div>` : ''}<details><summary>使用说明</summary><div class="panel"><strong>功能与使用方法</strong><ol>${guides[key].map(item => `<li>${item}</li>`).join('')}</ol></div></details></div>`;
  document.body.appendChild(host);
  const details = root.querySelector('details');
  document.querySelectorAll('[data-open-guide]').forEach(button => {
    button.addEventListener('click', () => {
      details.open = true;
      root.querySelector('summary').focus();
    });
  });
  const navWrap = root.querySelector('.nav-wrap');
  const navToggle = root.querySelector('.nav-toggle');
  const navMenu = root.querySelector('.nav-menu');
  const collapseBtn = root.querySelector('.collapse-btn');
  const closeMenu = () => {
    if (!navMenu) return;
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };
  if (collapseBtn && navWrap) {
    collapseBtn.addEventListener('click', () => {
      navWrap.classList.add('collapsed');
      navToggle.focus();
    });
  }
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', event => {
      event.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) details.open = false;
    });
    details.addEventListener('toggle', () => {
      if (details.open) closeMenu();
    });
    document.addEventListener('click', event => {
      if (!host.contains(event.target)) closeMenu();
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (details.open) {
      details.open = false;
      root.querySelector('summary').focus();
    } else if (navMenu && navMenu.classList.contains('open')) {
      closeMenu();
      navToggle.focus();
    }
  });
})();
