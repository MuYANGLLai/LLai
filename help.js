(() => {
  const guides = {
    home: ['打开网页：点击列表中的课程名称，进入对应的复习或刷题工具。', '切换课程：使用浏览器的返回按钮回到学习空间，再选择其他课程。', '查看教程：每个课程网页的右下角都有“使用说明”，点击可查看该网页的功能与操作。'],
    politics: ['选择模式：顶部可切换“顺序刷题”“随机抽题”“错题本”和“模拟考”。随机抽题时可以重新打乱。', '筛选题目：在题目上方选择全部、单选、多选或收藏，并可按主题模块筛选。', '开始答题：单选题点击一个选项；多选题选完后点击“提交答案”。查看结果后可切换上一题、下一题或重做。', '收藏与错题：点击题目下方的收藏按钮保存题目；答错的题目可在顶部“错题本”中集中复习。', '答题卡：通过答题卡直接跳到指定题目，查看进度和正确率；也可设置答对自动进入下一题。手机上点击顶部“答题卡”打开。', '模拟考：点击“模拟考”开始计时，答完点击“交卷评分”，然后可查看成绩、逐题复盘或再考一套。', '进度保存在当前浏览器。答题卡中的“清空进度”会删除已保存记录；更换浏览器或清除浏览器数据可能丢失记录。'],
    chemistry: ['全卷刷题：顶部选择“全卷刷题”，通过左侧答题卡跳题，或用章节筛选缩小范围，再用上一题、下一题切换。', '答题与解析：判断、选择题直接选择选项；填空后点击“核对答案与解析”；计算题可查看分步解答并自行标记对错。', '即时解析：使用答题卡下方的“即时解析”开关调整解析显示方式；点击题目中的标记按钮可收藏。', '错题与收藏：点击顶部对应栏目，查看已答错和标记的题目，选择“去重做”返回题目。', '考点速查：打开“课件考点速查”阅读各章节知识点与公式；在页面中的验算工具输入数值，可查看计算结果。', '成绩诊断：打开顶部“成绩诊断”，查看成绩和薄弱章节，并选择专项刷题。顶部计时器可点击暂停或继续。', '记录保存在当前浏览器；“清空记录”会重置学习记录，更换浏览器或清除浏览器数据可能丢失记录。'],
    python: ['选择模块：使用导航切换“考情与模拟卷”“零基础通关”“极速刷单选”“程序填空特训”“编程大题实战”和“速记与语法表”。', '考情与基础：先在考情页了解题型和复习重点；零基础通关可切换 GUI、文件、函数和方法等学习内容。', '单选练习：进入“极速刷单选”，按考纲、模拟卷或章节筛选并点击选项；答错的题目会进入“错题本”筛选项，方便重做。', '程序填空：选择题目并填写答案，按页面提示核对答案、查看解析。', '编程大题：选择题目，在编辑区编写代码并点击“模拟运行”，查看输出或与模拟窗口交互；网页使用浏览器内存模拟，不会操作电脑真实文件。', '速记与语法表：通过分类筛选内容，点击“开启背诵遮罩”，再逐项查看答案；需要时可重新遮挡。', '单选进度和错题等记录保存在当前浏览器，清空记录、更换浏览器或清除浏览器数据可能使记录丢失。'],
    physics: ['章节讲义：在左侧选择章节，阅读知识点和例题。手机上点击左上角菜单打开章节目录；点击配图可放大。', '刷题自测：切换到顶部的“刷题自测”，按章节、题型、掌握状态筛选，也可以输入题号或关键词搜索。', '题目解析：先尝试解题，再点击“查看思路点拨”或查看解答；用“已掌握”“有点模糊”“未掌握”记录学习情况，也可收藏题目。', '错题与收藏：切换顶部“错题与收藏”，集中查看未掌握、薄弱和收藏的题目。', '公式与动画：点击顶部“公式速查”查看公式；部分章节提供动画，可以调整参数、暂停或切换演示。', '学习记录保存在当前浏览器中。点击“重置记录”会清空掌握状态、错题和收藏；更换浏览器或清除浏览器数据后可能无法保留。']
  };
  const key = document.currentScript.dataset.guide;
  if (!guides[key]) return;
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host{position:fixed;right:16px;bottom:16px;z-index:2147483000;font-family:system-ui,"Microsoft YaHei",sans-serif;color:#183047;font-size:14px;line-height:1.6}
    details{display:flex;flex-direction:column;align-items:flex-end}summary{display:block;cursor:pointer;list-style:none;background:#244f70;color:white;border:1px solid #fff;border-radius:999px;padding:8px 15px;font-weight:650;box-shadow:0 3px 12px #102f4033;user-select:none}summary::-webkit-details-marker{display:none}summary:focus-visible{outline:3px solid #ebad36;outline-offset:3px}
    .panel{position:absolute;right:0;bottom:48px;width:min(360px,calc(100vw - 32px));max-height:calc(100dvh - 90px);overflow-y:auto;box-sizing:border-box;background:#fff;border:1px solid #bfd1db;border-radius:12px;padding:16px 18px;box-shadow:0 8px 28px #102f4033}.panel strong{font-size:15px}.panel ol{margin:8px 0 0;padding-left:20px}.panel li+li{margin-top:8px}
  </style><details><summary>使用说明</summary><div class="panel"><strong>功能与使用方法</strong><ol>${guides[key].map(item => `<li>${item}</li>`).join('')}</ol></div></details>`;
  document.body.appendChild(host);
  const details = root.querySelector('details');
  document.querySelectorAll('[data-open-guide]').forEach(button => {
    button.addEventListener('click', () => {
      details.open = true;
      root.querySelector('summary').focus();
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && details.open) {
      details.open = false;
      root.querySelector('summary').focus();
    }
  });
})();
