(() => {
  const guides = {
    home: ['选择网页名称即可打开对应的学习工具。', '返回学习空间可切换其他网页。'],
    politics: ['选择顺序刷题、随机抽题、错题本或模拟考。', '可按题型和主题筛选；多选题选择后点击“提交答案”。', '使用答题卡跳题、收藏题目，模拟考结束后点击“交卷评分”。'],
    chemistry: ['在“全卷刷题”中使用答题卡或章节筛选选择题目。', '选择或填写答案，查看解析；主观题可自行标记对错。', '通过顶部切换错题与收藏、考点速查和成绩诊断。'],
    python: ['使用导航切换考情总览、零基础通关、单选、填空和编程大题。', '选择题目或筛选范围后练习，错题可在错题本中查看。', '在“速记与语法表”中开启背诵遮罩，点击内容复习。'],
    physics: ['选择章节，阅读讲义或切换到“刷题自测”。', '按章节、题型或关键词筛选题目，查看解析并标记掌握情况。', '在“错题与收藏”复习标记的题目；点击“公式速查”查看公式。']
  };
  const key = document.currentScript.dataset.guide;
  if (!guides[key]) return;
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host{position:fixed;right:16px;bottom:16px;z-index:2147483000;font-family:system-ui,"Microsoft YaHei",sans-serif;color:#183047;font-size:14px;line-height:1.6}
    details{display:flex;flex-direction:column;align-items:flex-end}summary{display:block;cursor:pointer;list-style:none;background:#244f70;color:white;border:1px solid #fff;border-radius:999px;padding:8px 15px;font-weight:650;box-shadow:0 3px 12px #102f4033;user-select:none}summary::-webkit-details-marker{display:none}summary:focus-visible{outline:3px solid #ebad36;outline-offset:3px}
    .panel{position:absolute;right:0;bottom:48px;width:min(310px,calc(100vw - 32px));box-sizing:border-box;background:#fff;border:1px solid #bfd1db;border-radius:12px;padding:16px 18px;box-shadow:0 8px 28px #102f4033}.panel strong{font-size:15px}.panel ol{margin:8px 0 0;padding-left:20px}.panel li+li{margin-top:5px}
  </style><details><summary>使用说明</summary><div class="panel"><strong>快速上手</strong><ol>${guides[key].map(item => `<li>${item}</li>`).join('')}</ol></div></details>`;
  document.body.appendChild(host);
  const details = root.querySelector('details');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && details.open) {
      details.open = false;
      root.querySelector('summary').focus();
    }
  });
})();
