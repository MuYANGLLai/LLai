// ==================== 状态管理 (LocalStorage 持久化) ====================
const STORAGE_KEY = "py_exam_prep_v1";

let state = {
  answers: {},          // { [questionId]: selectedIndex }
  wrongIds: [],         // [questionId, ...]
  masteredMethods: [],  // [methodDrillId, ...]
  userCode: {},         // { [codingId]: codeString }
  mcqFilter: "scope",
  mcqIndex: 0,
  blankIndex: 0,
  codingIndex: 0,
  bootcampTab: "gui",
  guiLessonStep: 0,
  fileLessonStep: 0,
  funcLessonStep: 0,
  methodCat: "全部",
  methodIndex: 0,
  maskMode: false
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      state.answers = saved.answers || {};
      state.wrongIds = saved.wrongIds || [];
      state.masteredMethods = saved.masteredMethods || [];
      state.userCode = saved.userCode || {};
    }
  } catch (e) {
    console.warn("Failed to load state", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      answers: state.answers,
      wrongIds: state.wrongIds,
      masteredMethods: state.masteredMethods,
      userCode: state.userCode
    }));
  } catch (e) {
    console.warn("Failed to save state", e);
  }
}

// ==================== 全局导航切换 ====================
function switchTab(tabId) {
  document.querySelectorAll(".nav-tab").forEach(btn => {
    const isActive = btn.dataset.tab === tabId;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
    if (isActive && typeof btn.scrollIntoView === "function") {
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  });
  document.querySelectorAll(".tab-panel").forEach(panel => {
    const isActive = panel.id === `tab-${tabId}`;
    panel.classList.toggle("active", isActive);
    panel.hidden = !isActive;
  });
}

document.querySelectorAll(".nav-tab").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// ==================== 侧边栏统计更新 ====================
function updateHeaderStats() {
  const scopeQuestions = EXAM_DATA.mcq.filter(q => !q.outOfScope);
  const total = scopeQuestions.length;
  const answeredIds = Object.keys(state.answers);
  const doneCount = scopeQuestions.filter(q => state.answers[q.id] !== undefined).length;
  const correctCount = answeredIds.filter(id => {
    const q = EXAM_DATA.mcq.find(x => x.id === id);
    return q && state.answers[id] === q.answer;
  }).length;
  const acc = answeredIds.length ? Math.round((correctCount / answeredIds.length) * 100) : 0;

  document.getElementById("stat-done").textContent = doneCount;
  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-acc").textContent = `${acc}%`;
  document.getElementById("stat-wrong").textContent = state.wrongIds.length;

  const wrongChip = document.getElementById("wrong-chip-count");
  if (wrongChip) wrongChip.textContent = state.wrongIds.length;
  const scopeChip = document.getElementById("scope-chip-count");
  if (scopeChip) scopeChip.textContent = total;

  const navMcq = document.getElementById("nav-mcq-count");
  if (navMcq) navMcq.textContent = total;
  const navBlanks = document.getElementById("nav-blanks-count");
  if (navBlanks) navBlanks.textContent = EXAM_DATA.blanks.length;
  const navCoding = document.getElementById("nav-coding-count");
  if (navCoding) navCoding.textContent = EXAM_DATA.coding.length;
}

// ==================== TAB: 极速刷单选 ====================
function getFilteredMcq() {
  const f = state.mcqFilter;
  if (f === "scope") return EXAM_DATA.mcq.filter(q => !q.outOfScope);
  if (f === "mock2") return EXAM_DATA.mcq.filter(q => q.fromMock && !q.mockSet);
  if (f === "mock3") return EXAM_DATA.mcq.filter(q => q.mockSet === 3);
  if (f === "mockB") return EXAM_DATA.mcq.filter(q => q.mockSet === "B");
  if (f === "mockC") return EXAM_DATA.mcq.filter(q => q.mockSet === "C");
  if (f === "wrong") return EXAM_DATA.mcq.filter(q => state.wrongIds.includes(q.id));
  if (f.startsWith("ch")) {
    const chNum = parseInt(f.slice(2), 10);
    return EXAM_DATA.mcq.filter(q => q.chapter === chNum);
  }
  return EXAM_DATA.mcq;
}

function setMcqFilter(filter) {
  state.mcqFilter = filter;
  state.mcqIndex = 0;
  document.querySelectorAll("#mcq-filters .chip").forEach(c => {
    c.classList.toggle("active", c.dataset.filter === filter);
  });
  renderMcq();
}

document.querySelectorAll("#mcq-filters .chip").forEach(chip => {
  chip.addEventListener("click", () => setMcqFilter(chip.dataset.filter));
});

function renderMcq() {
  const container = document.getElementById("mcq-container");
  const list = getFilteredMcq();

  if (list.length === 0) {
    container.innerHTML = `
      <div class="alert alert-success" style="margin: 16px 0;">
        <strong>当前筛选列表为空</strong>${state.mcqFilter === "wrong" ? "，错题本已经清空。" : "。"}
      </div>
      <button type="button" class="btn btn-primary" onclick="setMcqFilter('scope')">回到 1–8 章全部题库</button>
    `;
    return;
  }

  if (state.mcqIndex >= list.length) state.mcqIndex = list.length - 1;
  if (state.mcqIndex < 0) state.mcqIndex = 0;

  const q = list[state.mcqIndex];
  const userAns = state.answers[q.id];
  const answered = userAns !== undefined;
  const isCorrect = answered && userAns === q.answer;
  const pct = Math.round(((state.mcqIndex + 1) / list.length) * 100);
  const letters = ["A", "B", "C", "D"];

  const tagsHtml = `
    <span class="tag tag-blue">第 ${q.chapter} 章</span>
    ${q.fromMock ? (
      q.mockSet === 3 ? '<span class="tag tag-purple">模拟卷 A 原题</span>' :
      q.mockSet === "B" ? '<span class="tag tag-purple">模拟卷 B 原题</span>' :
      q.mockSet === "C" ? '<span class="tag tag-purple">模拟卷 C 原题</span>' :
      '<span class="tag tag-purple">模拟卷 2 原题</span>'
    ) : '<span class="tag tag-green">考纲高频预测</span>'}
    ${q.outOfScope ? '<span class="tag tag-amber">超纲 · 了解即可</span>' : ''}
  `;

  const optionsHtml = q.options.map((opt, idx) => {
    let cls = "option-btn";
    if (answered) {
      cls += " locked";
      if (idx === q.answer) cls += " correct";
      else if (idx === userAns) cls += " wrong";
    }
    return `
      <button type="button" class="${cls}" onclick="selectMcqOption('${q.id}', ${idx})">
        <span class="opt-letter">${letters[idx]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `;
  }).join("");

  const expHtml = answered ? `
    <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
      <strong>${isCorrect ? "回答正确" : `回答错误，正确答案是 ${letters[q.answer]}`}</strong>
      <div style="margin-top: 6px;">${escapeHtml(q.explanation)}</div>
    </div>
  ` : "";

  const navDotsHtml = list.map((item, idx) => {
    const a = state.answers[item.id];
    let cls = "q-dot";
    if (idx === state.mcqIndex) cls += " current";
    if (a !== undefined) cls += (a === item.answer ? " right" : " wrong");
    return `<button type="button" class="${cls}" onclick="jumpMcq(${idx})">${idx + 1}</button>`;
  }).join("");

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px; font-size:0.84rem; color:var(--text-muted);">
      <div style="display:flex; gap:6px; flex-wrap:wrap;">${tagsHtml}</div>
      <div class="tabular">第 <strong>${state.mcqIndex + 1}</strong> / ${list.length} 题</div>
    </div>
    <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
    <div class="quiz-question-stem">${escapeHtml(q.question)}</div>
    <div class="options-list">${optionsHtml}</div>
    ${expHtml}
    <div class="quiz-footer">
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn" onclick="prevMcq()" ${state.mcqIndex === 0 ? "disabled" : ""}>上一题</button>
        <button type="button" class="btn btn-primary" onclick="nextMcq()" ${state.mcqIndex === list.length - 1 ? "disabled" : ""}>下一题</button>
        ${answered ? `<button type="button" class="btn btn-sm" onclick="retryMcq('${q.id}')">重做本题</button>` : ""}
      </div>
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <span class="kbd-hint">快捷键：<kbd>1-4</kbd> / <kbd>A-D</kbd> 作答 · <kbd>←</kbd> <kbd>→</kbd> 切题</span>
        <button type="button" class="btn btn-sm" onclick="resetMcqProgress()">清空刷题记录</button>
      </div>
    </div>
    <div class="q-nav-grid">${navDotsHtml}</div>
  `;
}

function selectMcqOption(qId, optIdx) {
  if (state.answers[qId] !== undefined) return;
  const q = EXAM_DATA.mcq.find(x => x.id === qId);
  if (!q) return;
  state.answers[qId] = optIdx;
  if (optIdx !== q.answer) {
    if (!state.wrongIds.includes(qId)) state.wrongIds.push(qId);
  } else {
    state.wrongIds = state.wrongIds.filter(id => id !== qId);
  }
  saveState();
  updateHeaderStats();
  renderMcq();
}

function retryMcq(qId) {
  delete state.answers[qId];
  saveState();
  updateHeaderStats();
  renderMcq();
}

function prevMcq() {
  if (state.mcqIndex > 0) {
    state.mcqIndex--;
    renderMcq();
  }
}

function nextMcq() {
  const list = getFilteredMcq();
  if (state.mcqIndex < list.length - 1) {
    state.mcqIndex++;
    renderMcq();
  }
}

function jumpMcq(idx) {
  state.mcqIndex = idx;
  renderMcq();
}

function resetMcqProgress() {
  if (!confirm("确定清空所有单选题的作答记录和错题本吗？")) return;
  state.answers = {};
  state.wrongIds = [];
  saveState();
  updateHeaderStats();
  renderMcq();
}

// 键盘快捷键支持（仅在单选 Tab 激活且焦点不在输入框时生效）
document.addEventListener("keydown", (e) => {
  const mcqActive = document.getElementById("tab-mcq").classList.contains("active");
  if (!mcqActive) return;
  if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

  const list = getFilteredMcq();
  if (!list.length) return;
  const q = list[state.mcqIndex];

  const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
  const lower = e.key.toLowerCase();
  if (keyMap[lower] !== undefined && state.answers[q.id] === undefined) {
    selectMcqOption(q.id, keyMap[lower]);
  } else if (e.key === "ArrowRight" || e.key === "Enter") {
    nextMcq();
  } else if (e.key === "ArrowLeft") {
    prevMcq();
  }
});

// ==================== TAB: 程序填空特训 ====================
function renderBlankTabs() {
  const tabsEl = document.getElementById("blank-tabs");
  const labels = [
    "模拟卷2·11 密码",
    "模拟卷2·12 字典录入",
    "模拟卷2·13 汇率",
    "高频·词频排序",
    "高频·递归阶乘",
    "高频·集合去重",
    "作业·函数 8_3",
    "作业·文件 7_4",
    "作业·GUI 登录 10_1",
    "作业·GUI 点餐 10_3",
    "模拟卷A·11 均值标准差",
    "模拟卷A·12 句子词频",
    "模拟卷A·13 平方和函数",
    "PPT35·找最多人名",
    "模拟卷B·11 奇数和+最大值",
    "模拟卷B·12 英汉字典",
    "模拟卷B·13 双函数阶乘和",
    "模拟卷C·11 集合去重降序",
    "模拟卷C·12 数字与大写统计",
    "模拟卷C·13 斐波那契递归"
  ];
  tabsEl.innerHTML = EXAM_DATA.blanks.map((item, idx) => `
    <button type="button" class="chip ${idx === state.blankIndex ? "active" : ""}" onclick="selectBlank(${idx})">
      ${labels[idx] || item.title}
    </button>
  `).join("");
}

function selectBlank(idx) {
  state.blankIndex = idx;
  renderBlankTabs();
  renderBlankQuestion();
}

function normalizeCode(str) {
  return str.trim().replace(/\s+/g, " ").replace(/\s*\(\s*/g, "(").replace(/\s*\)\s*/g, ")").replace(/\s*,\s*/g, ",");
}

function renderBlankQuestion() {
  const item = EXAM_DATA.blanks[state.blankIndex];
  const container = document.getElementById("blank-container");

  const codeHtml = item.codeLines.map(line => {
    const escaped = escapeHtml(line);
    return escaped.replace(/___(\d+)___/g, (_, num) => {
      return `<input type="text" class="blank-input" data-blank="${num}" placeholder="第 ${num} 空" autocomplete="off" spellcheck="false" />`;
    });
  }).join("\n");

  container.innerHTML = `
    <div class="card">
      <div class="card-title">
        <span>${escapeHtml(item.title)}</span>
        <span class="tag tag-purple">${escapeHtml(item.tag)}</span>
      </div>
      <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:10px;">${escapeHtml(item.desc)}</p>
      <div class="console-preview"><strong>预期运行结果</strong>\n${escapeHtml(item.console)}</div>
      <div class="code-block" id="blank-code-block">${codeHtml}</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:16px;">
        <button type="button" class="btn btn-primary" onclick="checkBlanks()">核对答案</button>
        <button type="button" class="btn" onclick="toggleBlankHint()">逐空提示</button>
        <button type="button" class="btn btn-success" onclick="fillBlankAnswers()">填入标准答案</button>
        <button type="button" class="btn" onclick="clearBlanks()">清空重填</button>
      </div>

      <div id="blank-result" style="margin-top:14px;"></div>
      <div id="blank-hints" class="explanation-box" style="display:none;">
        <strong>逐空思路提示</strong>
        <ul style="margin-top:6px; padding-left:18px;">
          ${item.hints.map(h => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>
      <div id="blank-exp" class="explanation-box" style="display:none; border-inline-start-color:var(--violet); background:var(--violet-soft);">
        <strong>考点解析与避坑</strong>
        <div style="margin-top:5px;">${escapeHtml(item.explanation)}</div>
      </div>
    </div>
  `;
}

function checkBlanks() {
  const item = EXAM_DATA.blanks[state.blankIndex];
  const inputs = document.querySelectorAll("#blank-code-block .blank-input");
  let right = 0;
  const total = inputs.length;

  inputs.forEach(inp => {
    const num = inp.dataset.blank;
    const validList = item.answers[num].map(normalizeCode);
    const val = normalizeCode(inp.value);
    inp.classList.remove("correct", "wrong");
    if (validList.includes(val)) {
      inp.classList.add("correct");
      right++;
    } else {
      inp.classList.add("wrong");
    }
  });

  const resEl = document.getElementById("blank-result");
  if (right === total) {
    resEl.innerHTML = `<div class="alert alert-success">全部答对（${right}/${total}）。</div>`;
  } else {
    resEl.innerHTML = `<div class="alert alert-warning">当前答对 <strong>${right}/${total}</strong> 空，标红的空请检查语法，或点击“逐空提示” / “填入标准答案”。</div>`;
  }
  document.getElementById("blank-exp").style.display = "block";
}

function toggleBlankHint() {
  const el = document.getElementById("blank-hints");
  el.style.display = el.style.display === "none" ? "block" : "none";
}

function fillBlankAnswers() {
  const item = EXAM_DATA.blanks[state.blankIndex];
  document.querySelectorAll("#blank-code-block .blank-input").forEach(inp => {
    const num = inp.dataset.blank;
    inp.value = item.answers[num][0];
    inp.classList.remove("wrong");
    inp.classList.add("correct");
  });
  document.getElementById("blank-exp").style.display = "block";
}

function clearBlanks() {
  document.querySelectorAll("#blank-code-block .blank-input").forEach(inp => {
    inp.value = "";
    inp.classList.remove("correct", "wrong");
  });
  document.getElementById("blank-result").innerHTML = "";
}

// ==================== TAB: 编程大题实战 ====================
function renderCodingTabs() {
  const tabsEl = document.getElementById("coding-tabs");
  const labels = [
    "模拟卷2·14 网约车 GUI",
    "模拟卷2·15 record 文件",
    "预测·点餐 Checkbutton",
    "预测·成绩写入 result",
    "模拟卷A·1 图书借阅 GUI",
    "模拟卷3·14 scores 文件",
    "PPT70·电影选票 GUI",
    "模拟卷B·1 游乐园 GUI",
    "模拟卷B·2 fruit_sales 文件",
    "模拟卷C·1 酒店预订 GUI",
    "模拟卷C·2 scores_raw 文件",
    "模拟卷A·2 武侠 record 文件"
  ];
  tabsEl.innerHTML = EXAM_DATA.coding.map((item, idx) => `
    <button type="button" class="chip ${idx === state.codingIndex ? "active" : ""}" onclick="selectCoding(${idx})">
      ${labels[idx] || item.title}
    </button>
  `).join("");
}

function selectCoding(idx) {
  state.codingIndex = idx;
  renderCodingTabs();
  renderCodingQuestion();
}

function renderCodingQuestion() {
  const item = EXAM_DATA.coding[state.codingIndex];
  const container = document.getElementById("coding-container");
  const currentCode = state.userCode[item.id] !== undefined ? state.userCode[item.id] : (item.starterCode || "");

  const inputFileHtml = item.inputFileName ? `
    <div style="margin-top:12px;">
      <details>
        <summary style="cursor:pointer; font-weight:500; font-size:0.85rem; color:var(--accent);">查看虚拟输入文件 ${escapeHtml(item.inputFileName)} 内容</summary>
        <div class="console-preview" style="margin-top:8px;">${escapeHtml((item.vfsOverride && item.vfsOverride[item.inputFileName]) || PySimulator.DEFAULT_VFS[item.inputFileName] || "")}</div>
      </details>
    </div>
  ` : "";

  const expectedHtml = item.expectedOutput ? `
    <div class="console-preview"><strong>预期控制台输出</strong>\n${escapeHtml(item.expectedOutput)}</div>
  ` : "";

  container.innerHTML = `
    <div class="card">
      <div class="card-title">
        <span>${escapeHtml(item.title)}</span>
        <span class="tag ${item.isMock ? "tag-purple" : "tag-green"}">${escapeHtml(item.chapter)}</span>
      </div>
      <div class="alert alert-info" style="margin-bottom:12px;">${escapeHtml(item.fileHint)}（注：本网页为<strong>浏览器内存模拟运行</strong>，不会操作你电脑上的真实文件。）</div>
      <div style="white-space:pre-line; font-size:0.92rem; color:var(--text); line-height:1.65;">${escapeHtml(item.prompt)}</div>
      ${inputFileHtml}
      ${expectedHtml}
    </div>

    <div class="ide-grid" style="margin-bottom:20px;">
      <!-- 左侧：代码编写区 -->
      <div class="editor-shell">
        <div class="editor-toolbar">
          <span>代码编写区（Tab 缩进 · 自动保存）</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" onclick="fillStarterCode()">起步骨架</button>
            <button type="button" class="btn btn-sm" onclick="fillSolutionCode()">填入参考答案</button>
            <button type="button" class="btn btn-sm" onclick="clearCodingEditor()">清空</button>
          </div>
        </div>
        <textarea id="coding-editor" class="code-textarea" spellcheck="false" placeholder="在此编写 Python 代码...">${escapeHtml(currentCode)}</textarea>
        <div class="editor-toolbar footer-bar">
          <span>纯浏览器沙盒执行</span>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-primary" onclick="runUserCoding(false)">模拟运行</button>
            <button type="button" class="btn btn-success" onclick="runUserCoding(true)">提交批改</button>
          </div>
        </div>
      </div>

      <!-- 右侧：模拟运行台 -->
      <div class="runner-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <strong style="font-size:0.92rem; color:var(--text);">模拟运行台</strong>
          <span class="tag tag-blue">内存沙盒</span>
        </div>
        <div id="sim-warnings"></div>
        <div id="sim-tk-stage"></div>
        <div>
          <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:4px;">控制台输出 (print)</div>
          <div class="sim-console" id="sim-console-out">点击「模拟运行」查看输出或弹出虚拟 GUI 窗口。</div>
        </div>
        <div id="sim-vfs-out"></div>
        <div id="sim-grade-out"></div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <span>分步思路与参考代码（含逐行中文注释）</span>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-sm" id="btn-toggle-code" onclick="toggleCodeVisibility()">展开参考代码</button>
          <button type="button" class="btn btn-sm" id="btn-copy-code" onclick="copyCodingSolution()">复制参考代码</button>
        </div>
      </div>
      <ul class="point-list" style="margin-bottom:12px;">
        ${item.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
      <div id="coding-solution-wrap" style="display:none;">
        <div class="code-block" id="coding-solution-code">${escapeHtml(item.code)}</div>
      </div>
    </div>
  `;

  const editor = document.getElementById("coding-editor");
  editor.addEventListener("input", () => {
    state.userCode[item.id] = editor.value;
    saveState();
  });
  editor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.value = editor.value.substring(0, start) + "    " + editor.value.substring(end);
      editor.selectionStart = editor.selectionEnd = start + 4;
      state.userCode[item.id] = editor.value;
      saveState();
    }
  });
}

function fillStarterCode() {
  const item = EXAM_DATA.coding[state.codingIndex];
  const editor = document.getElementById("coding-editor");
  editor.value = item.starterCode || "";
  state.userCode[item.id] = editor.value;
  saveState();
}

function fillSolutionCode() {
  const item = EXAM_DATA.coding[state.codingIndex];
  const editor = document.getElementById("coding-editor");
  editor.value = item.code;
  state.userCode[item.id] = editor.value;
  saveState();
}

function clearCodingEditor() {
  const item = EXAM_DATA.coding[state.codingIndex];
  const editor = document.getElementById("coding-editor");
  editor.value = "";
  state.userCode[item.id] = "";
  saveState();
}

function runUserCoding(doGrade) {
  const item = EXAM_DATA.coding[state.codingIndex];
  const code = document.getElementById("coding-editor").value;
  const res = PySimulator.run(code, item.vfsOverride);

  const warnEl = document.getElementById("sim-warnings");
  const tkEl = document.getElementById("sim-tk-stage");
  const conEl = document.getElementById("sim-console-out");
  const vfsEl = document.getElementById("sim-vfs-out");
  const gradeEl = document.getElementById("sim-grade-out");

  if (res.warnings && res.warnings.length > 0) {
    warnEl.innerHTML = res.warnings.map(w => `<div class="alert alert-warning" style="margin-bottom:6px; padding:8px 12px;">${escapeHtml(w)}</div>`).join("");
  } else {
    warnEl.innerHTML = "";
  }

  conEl.classList.remove("has-error");
  if (!res.ok) {
    conEl.classList.add("has-error");
    conEl.textContent = `运行报错：\n${res.error}\n\n${res.output ? "--- 报错前已输出 ---\n" + res.output : ""}`;
  } else {
    conEl.textContent = res.output ? res.output : (res.tkApp ? "虚拟 GUI 窗体已启动，请在上方窗口中交互测试。" : "程序运行完成（无 print 输出）。");
  }

  tkEl.innerHTML = "";
  if (res.tkApp) {
    renderDynamicTkApp(res.tkApp, tkEl, conEl);
  }

  const outFiles = Object.entries(res.vfsOut || {});
  if (outFiles.length > 0) {
    vfsEl.innerHTML = outFiles.map(([fname, txt]) => `
      <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:4px;">已生成虚拟文件 <strong>${escapeHtml(fname)}</strong></div>
      <div class="console-preview" style="margin:0;">${escapeHtml(txt)}</div>
    `).join("");
  } else {
    vfsEl.innerHTML = "";
  }

  if (doGrade) {
    const g = PySimulator.grade(item.id, code, res);
    gradeEl.innerHTML = `
      <div class="grade-box">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>自动批改报告</strong>
          <span class="grade-score">${g.score} / ${g.maxScore} 分</span>
        </div>
        <ul class="grade-check-list">
          ${g.checks.map(c => `<li><span class="status-dot ${c.ok ? "ok" : "fail"}" aria-hidden="true"></span><span>${escapeHtml(c.text)}</span></li>`).join("")}
        </ul>
      </div>
    `;
  } else {
    gradeEl.innerHTML = "";
  }
}

function renderDynamicTkApp(app, mountEl, conEl) {
  const win = document.createElement("div");
  win.className = "tk-window";
  win.style.width = "100%";
  win.style.maxWidth = "320px";

  const titleBar = document.createElement("div");
  titleBar.className = "tk-titlebar";
  titleBar.innerHTML = `<span>tk · ${escapeHtml(app.title || "Window")}</span><span>─ □ ×</span>`;
  win.appendChild(titleBar);

  const body = document.createElement("div");
  body.className = "tk-body";
  win.appendChild(body);

  const laidOut = app.widgets.filter(w => w.layout !== null && w.__tkType !== "Frame");
  if (laidOut.length === 0) {
    body.innerHTML = `<div style="color:var(--negative); font-size:0.82rem;">窗口为空。请检查是否忘记对控件调用 .pack() 或 .grid()。</div>`;
  }

  laidOut.forEach((w) => {
    if (w.__tkType === "Label") {
      const div = document.createElement("div");
      div.style.margin = "5px 0";
      div.style.fontWeight = "600";
      div.style.whiteSpace = "pre-line";
      const sync = () => { div.textContent = w.props.text !== undefined ? String(w.props.text) : ""; };
      sync();
      w.domSync = sync;
      body.appendChild(div);
    } else if (w.__tkType === "Entry") {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.className = "tk-entry";
      inp.value = w.entryValue || "";
      inp.placeholder = "在此输入内容...";
      inp.addEventListener("input", () => { w.entryValue = inp.value; });
      w.domSync = () => { inp.value = w.entryValue || ""; };
      body.appendChild(inp);
    } else if (w.__tkType === "Text") {
      const ta = document.createElement("textarea");
      ta.style.width = "95%";
      ta.style.height = "90px";
      ta.style.margin = "6px 0";
      ta.style.fontFamily = "var(--font-mono)";
      ta.style.fontSize = "0.8rem";
      ta.readOnly = true;
      const sync = () => { ta.value = w.textBuffer || ""; ta.scrollTop = ta.scrollHeight; };
      sync();
      w.domSync = sync;
      body.appendChild(ta);
    } else if (w.__tkType === "Button") {
      const wrap = document.createElement("div");
      wrap.style.margin = "7px 0";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tk-btn";
      btn.textContent = w.props.text || "Button";
      btn.addEventListener("click", () => {
        if (typeof w.props.command === "function") {
          try {
            w.props.command();
          } catch (e) {
            conEl.classList.add("has-error");
            conEl.textContent = `点击按钮后函数执行报错：\n${e.message}`;
          }
        } else {
          conEl.classList.add("has-error");
          conEl.textContent = "该按钮未绑定有效函数，请检查 Button(..., command=函数名) 是否漏写或误加了括号。";
        }
      });
      wrap.appendChild(btn);
      body.appendChild(wrap);
    } else if (w.__tkType === "Radiobutton") {
      const lbl = document.createElement("label");
      lbl.style.display = "flex";
      lbl.style.alignItems = "center";
      lbl.style.gap = "7px";
      lbl.style.width = "168px";
      lbl.style.margin = "4px auto";
      lbl.style.cursor = "pointer";
      const radio = document.createElement("input");
      radio.type = "radio";
      const varObj = w.props.variable;
      radio.name = varObj ? "tk_radio_group_" + app.vars.indexOf(varObj) : "tk_radio_default";
      const val = w.props.value !== undefined ? w.props.value : "";
      if (varObj && varObj.get() === val) radio.checked = true;
      radio.addEventListener("change", () => {
        if (radio.checked && varObj) varObj.set(val);
        if (radio.checked && typeof w.props.command === "function") {
          try { w.props.command(); } catch (e) {}
        }
      });
      lbl.appendChild(radio);
      lbl.appendChild(document.createTextNode(String(w.props.text || "")));
      body.appendChild(lbl);
    } else if (w.__tkType === "Checkbutton") {
      const lbl = document.createElement("label");
      lbl.style.display = "flex";
      lbl.style.alignItems = "center";
      lbl.style.gap = "7px";
      lbl.style.width = "180px";
      lbl.style.margin = "4px auto";
      lbl.style.cursor = "pointer";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      const varObj = w.props.variable;
      const onVal = w.props.onvalue !== undefined ? w.props.onvalue : 1;
      const offVal = w.props.offvalue !== undefined ? w.props.offvalue : 0;
      if (varObj && varObj.get() === onVal) cb.checked = true;
      cb.addEventListener("change", () => {
        if (varObj) varObj.set(cb.checked ? onVal : offVal);
      });
      lbl.appendChild(cb);
      lbl.appendChild(document.createTextNode(String(w.props.text || "")));
      body.appendChild(lbl);
    }
  });

  if (!app.mainloopCalled) {
    const tip = document.createElement("div");
    tip.style.fontSize = "0.75rem";
    tip.style.color = "var(--amber)";
    tip.style.marginTop = "8px";
    tip.textContent = "提示：代码末尾请补上 root.mainloop()";
    body.appendChild(tip);
  }

  mountEl.appendChild(win);
}

function toggleCodeVisibility() {
  const wrap = document.getElementById("coding-solution-wrap");
  const btn = document.getElementById("btn-toggle-code");
  const hidden = wrap.style.display === "none";
  wrap.style.display = hidden ? "block" : "none";
  btn.textContent = hidden ? "收起参考代码" : "展开参考代码";
}

function copyCodingSolution() {
  const item = EXAM_DATA.coding[state.codingIndex];
  const btn = document.getElementById("btn-copy-code");
  navigator.clipboard.writeText(item.code).then(() => {
    if (btn) {
      btn.textContent = "已复制";
      setTimeout(() => { btn.textContent = "复制参考代码"; }, 1400);
    }
  }).catch(() => {
    if (btn) {
      btn.textContent = "请手动复制";
      setTimeout(() => { btn.textContent = "复制参考代码"; }, 1400);
    }
  });
}

// ==================== TAB: 速记与语法表 ====================
let syntaxFilterKind = "all";

function renderCheatsheet() {
  const grid = document.getElementById("cheatsheet-grid");
  grid.innerHTML = EXAM_DATA.cheatsheet.map(ch => `
    <div class="chapter-card">
      <h3>
        <span>${ch.chapter}</span>
        <span class="tag tag-blue">${ch.weight}</span>
      </h3>
      <ul class="point-list">
        ${ch.points.map(p => {
          const rendered = p.replace(/\{\{(.+?)\}\}/g, '<span class="cloze" onclick="this.classList.toggle(\'revealed\')">$1</span>');
          return `<li>${rendered}</li>`;
        }).join("")}
      </ul>
    </div>
  `).join("");
  renderSyntaxTable();
}

function renderSyntaxTable() {
  const wrap = document.getElementById("syntax-table-wrap");
  if (!wrap || !EXAM_DATA.syntaxTable) return;
  const rows = syntaxFilterKind === "all"
    ? EXAM_DATA.syntaxTable
    : EXAM_DATA.syntaxTable.filter(r => r.kind === syntaxFilterKind);

  const badgeMap = {
    fn: '<span class="kind-badge kind-fn">函数</span>',
    mt: '<span class="kind-badge kind-mt">方法</span>',
    mod: '<span class="kind-badge kind-mod">库函数</span>'
  };

  wrap.innerHTML = `
    <table class="styled-table">
      <thead>
        <tr>
          <th style="width:152px;">类型 / 分组</th>
          <th style="width:236px;">调用格式（注意有无点号）</th>
          <th>作用说明</th>
          <th style="width:260px;">代码示例</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr>
            <td>${badgeMap[r.kind] || ""}<span style="font-size:0.78rem; color:var(--text-secondary);">${escapeHtml(r.cat.replace(/（.*?）/, ""))}</span></td>
            <td><span class="syntax-pill">${escapeHtml(r.syntax)}</span></td>
            <td>${escapeHtml(r.desc)}</td>
            <td><code class="inline-code">${escapeHtml(r.example)}</code></td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

document.querySelectorAll("#syntax-filters .chip").forEach(chip => {
  chip.addEventListener("click", () => {
    syntaxFilterKind = chip.dataset.skind;
    document.querySelectorAll("#syntax-filters .chip").forEach(c => {
      c.classList.toggle("active", c.dataset.skind === syntaxFilterKind);
    });
    renderSyntaxTable();
  });
});

document.getElementById("btn-toggle-mask").addEventListener("click", () => {
  state.maskMode = !state.maskMode;
  document.body.classList.toggle("mask-mode", state.maskMode);
  document.getElementById("btn-toggle-mask").textContent = state.maskMode
    ? "关闭背诵遮罩"
    : "开启背诵遮罩";
  document.getElementById("btn-reset-mask").style.display = state.maskMode ? "inline-flex" : "none";
  if (!state.maskMode) {
    document.querySelectorAll(".cloze.revealed").forEach(el => el.classList.remove("revealed"));
  }
});

document.getElementById("btn-reset-mask").addEventListener("click", () => {
  document.querySelectorAll(".cloze.revealed").forEach(el => el.classList.remove("revealed"));
});

// ==================== 工具函数 ====================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inferDrillKind(drill) {
  const ctx = drill.context || "";
  if (/(?:random|math|tk)\.[_]+/.test(ctx)) return { cls: "kind-mod", label: "库函数" };
  if (/\.[_]+/.test(ctx)) return { cls: "kind-mt", label: "方法" };
  return { cls: "kind-fn", label: "函数" };
}

// ==================== TAB: 零基础通关 & 方法默写 ====================
document.querySelectorAll("#bootcamp-tabs .chip").forEach(chip => {
  chip.addEventListener("click", () => switchBootcampTab(chip.dataset.bctab));
});

function switchBootcampTab(tabName) {
  state.bootcampTab = tabName;
  document.querySelectorAll("#bootcamp-tabs .chip").forEach(c => {
    c.classList.toggle("active", c.dataset.bctab === tabName);
  });
  renderBootcamp();
}

function goBlankById(id) {
  const idx = EXAM_DATA.blanks.findIndex(b => b.id === id);
  if (idx !== -1) {
    switchTab("blanks");
    selectBlank(idx);
  }
}

function demoGuiPreviewCalc() {
  const el = document.getElementById("gui-demo-bill");
  if (el) el.textContent = "费用：31.0 元（已执行 calc）";
}

function renderBootcamp() {
  const container = document.getElementById("bootcamp-container");
  if (!container) return;

  if (state.bootcampTab === "gui") {
    const guiSteps = [
      {
        code: "from tkinter import *\nroot = Tk()\nroot.title('打车计费')",
        explain: "第 1 步：创建空白主窗口，标题设为“打车计费”。此时窗口里还没有任何控件。",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>tk · 打车计费</span><span>─ □ ×</span></div><div class="tk-body" style="min-height:92px; color:#6b7280;">（空白窗口，尚未放入控件）</div></div>`
      },
      {
        code: "Label(root, text='请选择车型：').pack()",
        explain: "第 2 步：创建文字标签（Label），并调用 .pack() 放上窗口。漏写 .pack() 将不会显示。",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>tk · 打车计费</span><span>─ □ ×</span></div><div class="tk-body"><div>请选择车型：</div></div></div>`
      },
      {
        code: "var = StringVar(value='Young')\nRadiobutton(root, text='Young', variable=var, value='Young').pack()\nRadiobutton(root, text='Luxurious', variable=var, value='Luxurious').pack()",
        explain: "第 3 步：添加单选按钮（Radiobutton）。同组按钮绑定同一个变量 var，各自设置不同 value 即可互斥。",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>tk · 打车计费</span><span>─ □ ×</span></div><div class="tk-body"><div>请选择车型：</div><div style="margin:6px 0;"><label><input type="radio" checked disabled> Young</label> &nbsp; <label><input type="radio" disabled> Luxurious</label></div></div></div>`
      },
      {
        code: "ent = Entry(root)\nent.pack()",
        explain: "第 4 步：添加单行输入框（Entry）。因为后续要用 ent.get() 读取输入，必须拆成两行写，避免变量变成 None。",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>tk · 打车计费</span><span>─ □ ×</span></div><div class="tk-body"><div>请选择车型：</div><div style="margin:6px 0;"><label><input type="radio" checked disabled> Young</label> &nbsp; <label><input type="radio" disabled> Luxurious</label></div><input class="tk-entry" value="10" readonly /></div></div>`
      },
      {
        code: "def calc():\n    fee = 11 + float(ent.get()) * 2.0\n    lbl.config(text='费用：' + str(fee))\nButton(root, text='计算', command=calc).pack()\nlbl = Label(root, text='等待计算'); lbl.pack()\nroot.mainloop()",
        explain: "第 5 步：添加按钮并通过 command=calc 绑定函数（不加括号），最后写 root.mainloop() 启动事件循环。",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>tk · 打车计费</span><span>─ □ ×</span></div><div class="tk-body"><div>请选择车型：</div><div style="margin:6px 0;"><label><input type="radio" checked disabled> Young</label> &nbsp; <label><input type="radio" disabled> Luxurious</label></div><input class="tk-entry" value="10" readonly /><div><button type="button" class="tk-btn" onclick="demoGuiPreviewCalc()">计算</button></div><div class="tk-bill" id="gui-demo-bill">等待计算（可点按钮体验）</div></div></div>`
      }
    ];
    const gs = state.guiLessonStep % guiSteps.length;
    const curGui = guiSteps[gs];

    container.innerHTML = `
      <div class="lesson-hero">
        <h3>零基础理解 Tkinter GUI：买画板、贴控件、接事件</h3>
        <p>界面编程本质只有三件事：1. <strong>Tk()</strong> 建空白窗口；2. 创建 <strong>Label / Entry / Button</strong> 并用 <strong>.pack()</strong> 布局；3. 给按钮绑定 <strong>command=函数名</strong>。</p>
        <div class="sim-stepper">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <strong style="font-size:0.88rem; color:var(--text);">交互演示：分步查看代码如何生成窗口</strong>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${guiSteps.map((_, idx) => `<button type="button" class="chip ${idx === gs ? "active" : ""}" onclick="state.guiLessonStep=${idx}; renderBootcamp();">第 ${idx + 1} 步</button>`).join("")}
            </div>
          </div>
          <div class="grid-2" style="align-items:center;">
            <div>
              <div class="mini-code" style="font-size:0.82rem; margin-bottom:8px;">${escapeHtml(curGui.code)}</div>
              <div style="font-size:0.86rem; color:var(--accent); font-weight:500;">${escapeHtml(curGui.explain)}</div>
            </div>
            <div>${curGui.preview}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>Tkinter 5 步标准骨架（20 分大题通用）</span>
          <div class="card-actions">
            <button type="button" class="btn btn-sm" onclick="goBlankById('b_hw_gui1')">练登录界面 (10_1)</button>
            <button type="button" class="btn btn-sm" onclick="goBlankById('b_hw_gui2')">练点餐复选框 (10_3)</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="switchTab('coding'); selectCoding(0);">写模拟卷 14 题</button>
          </div>
        </div>
        <div class="anatomy-grid">
          <div class="anatomy-step">
            <div class="step-num">STEP 1 · 导库</div>
            <h4>固定开头</h4>
            <p>导入全部控件名，无需反复写 <code class="inline-code">tkinter.</code>。</p>
            <div class="mini-code">from tkinter import *</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">STEP 2 · 主窗口</div>
            <h4>创建画板</h4>
            <p>注意 <code class="inline-code">Tk()</code> 的 T 大写、k 小写。</p>
            <div class="mini-code">root = Tk()
root.title("标题")
root.geometry("320x260")</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">STEP 3 · 响应函数</div>
            <h4>取值、计算、更新</h4>
            <p>如需修改外部数值变量，先写 <code class="inline-code">global</code>。</p>
            <div class="mini-code">def calc():
    s = ent.get()
    lb.config(text=...)</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">STEP 4 · 控件布局</div>
            <h4>创建后调用布局</h4>
            <p>每个控件需调用 <code class="inline-code">.pack()</code> 或 <code class="inline-code">.grid()</code>。</p>
            <div class="mini-code">ent = Entry(root)
ent.pack()
Button(root, text="算",
  command=calc).pack()</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">STEP 5 · 事件循环</div>
            <h4>固定结尾</h4>
            <p>缺少这句，窗口不会停留响应点击。</p>
            <div class="mini-code">root.mainloop()</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><span>6 大核心控件速查表</span></div>
        <div class="table-wrapper" role="region" tabindex="0" aria-label="Tkinter 6大核心控件">
          <table class="styled-table">
            <thead>
              <tr>
                <th>控件类名</th>
                <th>用途说明</th>
                <th>变量 / 事件绑定</th>
                <th>读值 / 改值写法</th>
                <th>对应作业与考题</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code class="inline-code">Label</code></td>
                <td>文字标签</td>
                <td>需要改字时命名保存，如 <code class="inline-code">lb = Label(...)</code></td>
                <td><code class="inline-code">lb.config(text="新文字")</code></td>
                <td>10_1、10_3、模拟卷 14</td>
              </tr>
              <tr>
                <td><code class="inline-code">Entry</code></td>
                <td>单行输入框</td>
                <td>命名保存 <code class="inline-code">ent = Entry(root)</code></td>
                <td>取值：<code class="inline-code">ent.get()</code>（字符串）<br>清空：<code class="inline-code">ent.delete(0, END)</code></td>
                <td>10_1、10_2、10_3、14</td>
              </tr>
              <tr>
                <td><code class="inline-code">Text</code></td>
                <td>多行文本框</td>
                <td>命名保存 <code class="inline-code">txt = Text(root)</code></td>
                <td>追加：<code class="inline-code">txt.insert(END, "内容\\n")</code></td>
                <td>10_2 水果统计</td>
              </tr>
              <tr>
                <td><code class="inline-code">Button</code></td>
                <td>操作按钮</td>
                <td><code class="inline-code">command=函数名</code>（不加括号）</td>
                <td>带参数用 <code class="inline-code">command=lambda: f(x)</code></td>
                <td>10_1、10_2、10_3、14</td>
              </tr>
              <tr>
                <td><code class="inline-code">Radiobutton</code></td>
                <td>单选按钮（互斥）</td>
                <td>同组共用 1 个 <code class="inline-code">StringVar()</code> / <code class="inline-code">IntVar()</code>，各设不同 <code class="inline-code">value</code></td>
                <td><code class="inline-code">var.get()</code></td>
                <td>模拟卷 2/3/4 GUI</td>
              </tr>
              <tr>
                <td><code class="inline-code">Checkbutton</code></td>
                <td>复选框（多选）</td>
                <td>每个独立绑定 1 个 <code class="inline-code">IntVar()</code></td>
                <td><code class="inline-code">var.get() == 1</code></td>
                <td>10_3 点餐、模拟卷 4·14</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">布局原则：pack() 与 grid()</div>
          <ul class="point-list">
            <li><code class="inline-code">.pack()</code>：按顺序从上往下堆叠，考试优先使用 <code class="inline-code">.pack(pady=5)</code>，不易出错。</li>
            <li><code class="inline-code">.grid(row=行, column=列)</code>：按网格对齐（从 0 开始计数），适合标签与输入框左右并排。</li>
            <li><strong>同一容器内不可混用 pack 和 grid。</strong>可在 <code class="inline-code">frame = Frame(root); frame.pack()</code> 内部使用 <code class="inline-code">grid()</code>。</li>
          </ul>
        </div>
        <div class="card">
          <div class="card-title">常见报错检查清单</div>
          <div class="pitfall-item"><strong>1. 变量变为 None：</strong><code class="inline-code">ent = Entry(root).pack()</code> 会把返回值 None 赋给 ent，应拆成两行。</div>
          <div class="pitfall-item"><strong>2. 忘记类型转换：</strong><code class="inline-code">ent.get()</code> 返回字符串，算钱前需 <code class="inline-code">float()</code> 或 <code class="inline-code">int()</code>。</div>
          <div class="pitfall-item"><strong>3. command 误加括号：</strong>写成 <code class="inline-code">command=calc()</code> 会在启动时立即执行，点击时反而无响应。</div>
        </div>
      </div>
    `;
  } else if (state.bootcampTab === "file") {
    const fileSteps = [
      {
        title: "f1 = open('record.txt', 'r', encoding='utf-8')",
        desc: "第 1 步：以只读模式 'r' 打开文本文件，并指定 utf-8 编码。",
        data: "原始行内容：'Lily 19 55\\n'（末尾含隐藏换行符 \\n）"
      },
      {
        title: "line = line.strip()",
        desc: "第 2 步：去掉首尾空格与末尾换行符 \\n。",
        data: "清洗后：'Lily 19 55'"
      },
      {
        title: "parts = line.split()",
        desc: "第 3 步：按空白符切分为字符串列表（逗号分隔则写 split(',')）。",
        data: "parts = ['Lily', '19', '55']  →  parts[0]='Lily', parts[2]='55'"
      },
      {
        title: "score = float(parts[2])",
        desc: "第 4 步：将数字文本转为浮点数，之后才能进行比较或求和。",
        data: "score = 55.0"
      },
      {
        title: "if score < 60 and parts[0].startswith('L'): print(line)",
        desc: "第 5 步：按条件筛选输出，循环结束后调用 f1.close() 关闭文件。",
        data: "输出：Lily 19 55"
      }
    ];
    const fs = state.fileLessonStep % fileSteps.length;
    const curFile = fileSteps[fs];

    container.innerHTML = `
      <div class="lesson-hero">
        <h3>零基础理解文件读写：打开、逐行切分、计算并关闭</h3>
        <p>所有 <code class="inline-code">.txt</code> 处理题都遵循同一流程：<strong>open 打开</strong>、<strong>strip 去换行 + split 切列</strong>、<strong>转数值计算</strong>、<strong>close 关闭</strong>。</p>
        <div class="sim-stepper">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <strong style="font-size:0.88rem; color:var(--text);">数据变形追踪：一行文本如何变为可计算的数据</strong>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${fileSteps.map((_, idx) => `<button type="button" class="chip ${idx === fs ? "active" : ""}" onclick="state.fileLessonStep=${idx}; renderBootcamp();">第 ${idx + 1} 步</button>`).join("")}
            </div>
          </div>
          <div class="mini-code" style="margin-bottom:8px;">${escapeHtml(curFile.title)}</div>
          <div style="font-size:0.86rem; color:var(--accent); font-weight:500; margin-bottom:8px;">${escapeHtml(curFile.desc)}</div>
          <div class="data-pill">${escapeHtml(curFile.data)}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>文件处理 5 步流水线（15 分大题通用）</span>
          <div class="card-actions">
            <button type="button" class="btn btn-sm" onclick="goBlankById('b_hw_file')">练文件填空 (7_4)</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="switchTab('coding'); selectCoding(1);">写模拟卷 15 题</button>
          </div>
        </div>
        <div class="anatomy-grid">
          <div class="anatomy-step">
            <div class="step-num">STEP 1 · 打开</div>
            <h4>路径加 r 与编码</h4>
            <p>Windows 路径防转义加 <code class="inline-code">r</code>，中文加 <code class="inline-code">encoding="utf-8"</code>。</p>
            <div class="mini-code">f1 = open(r"C:\\素材\\record.txt", "r", encoding="utf-8")
lines = f1.readlines()
f1.close()</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">STEP 2 · 清洗</div>
            <h4>去换行并跳空行</h4>
            <p>先 <code class="inline-code">.strip()</code>，再过滤空行。</p>
            <div class="mini-code">for line in lines:
    line = line.strip()
    if line == "":
        continue</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">STEP 3 · 切分</div>
            <h4>统一分隔符</h4>
            <p>空格用 <code class="inline-code">split()</code>；逗号用 <code class="inline-code">split(",")</code>。</p>
            <div class="mini-code">line = line.replace("，", ",")
parts = line.split(",")</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">STEP 4 · 计算</div>
            <h4>转换数值类型</h4>
            <p>切出的元素都是字符串，计算前用 <code class="inline-code">int()</code> / <code class="inline-code">float()</code>。</p>
            <div class="mini-code">name = parts[0]
score = float(parts[2])
total += score</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">STEP 5 · 写入</div>
            <h4>write() 自加换行</h4>
            <p>写入新文件用模式 <code class="inline-code">'w'</code>，结尾调用 <code class="inline-code">close()</code>。</p>
            <div class="mini-code">f2 = open("out.txt", "w", encoding="utf-8")
f2.write(str(res) + "\\n")
f2.close()</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">三个读取方法与三种打开模式</div>
          <div class="table-wrapper" role="region" tabindex="0" aria-label="文件方法与打开模式">
            <table class="styled-table">
              <thead><tr><th>方法 / 模式</th><th>返回值与行为</th><th>适用场景</th></tr></thead>
              <tbody>
                <tr><td><code class="inline-code">f.read()</code></td><td>整个文件的单个字符串</td><td>词频统计（统一 lower / replace）</td></tr>
                <tr><td><code class="inline-code">f.readline()</code></td><td>读取一行字符串</td><td>跳过首行表头（scores.txt / fruit.txt）</td></tr>
                <tr><td><code class="inline-code">f.readlines()</code></td><td>列表（每行一个元素）</td><td>配合 <code class="inline-code">for</code> 循环逐行处理</td></tr>
                <tr><td><code class="inline-code">'r'</code> / <code class="inline-code">'w'</code> / <code class="inline-code">'a'</code></td><td>只读 / 覆盖写 / 追加写</td><td>模拟卷第 6 题考过 <code class="inline-code">'a'</code></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">往期 4 次文件作业复盘</div>
          <ul class="point-list">
            <li><strong>7_1 各班人数：</strong><code class="inline-code">data = line.split(',')</code> 取第 3 列 <code class="inline-code">banji = data[2]</code>，用 <code class="inline-code">d.get(banji, 0) + 1</code> 计数。</li>
            <li><strong>7_2 各年级人数：</strong>切片取学号前两位 <code class="inline-code">nianji = data[0][0:2]</code>。</li>
            <li><strong>7_3 成绩分段：</strong>转整数 <code class="inline-code">score = int(data[3])</code>，再用 <code class="inline-code">if-elif-else</code> 分段统计。</li>
            <li><strong>7_4 写入新文件：</strong><code class="inline-code">f2 = open('studentinfo.txt', 'w', encoding='utf-8')</code>，逐行 <code class="inline-code">f2.write(... + '\\n')</code> 后 <code class="inline-code">f2.close()</code>。</li>
          </ul>
        </div>
      </div>
    `;
  } else if (state.bootcampTab === "func") {
    const funcExamples = [
      {
        label: "1. 带 return 的函数",
        code: "def convert(money, fx):\n    rate = {'usd': 6.38, 'euro': 8.27}\n    ans = round(money / rate[fx], 1)\n    return ans\n\nres = convert(100, 'euro')\nprint('结果是:', res)",
        trace: "1. 遇到 def 先定义函数，不立即执行\n2. 调用 convert(100, 'euro')，传入 money=100, fx='euro'\n3. 计算 round(100 / 8.27, 1) 得到 12.1\n4. return 12.1 将结果交还外层变量 res\n5. 输出：结果是: 12.1"
      },
      {
        label: "2. 漏写 return 只写 print",
        code: "def bad_add(a, b):\n    print(a + b)   # 只打印，没有返回\n\nres = bad_add(3, 5)\nprint('res 收到的是:', res)",
        trace: "1. 函数内部 print(8) 仅在屏幕显示 8\n2. 未执行 return，函数默认返回 None\n3. 外层 res 接收到 None\n4. 第二行输出：res 收到的是: None"
      },
      {
        label: "3. 可变参数 *args",
        code: "def total_len(first, *others):\n    print('第一个:', first)\n    print('其余打包为元组:', others)\n\ntotal_len('香蕉', '草莓', '苹果')",
        trace: "1. '香蕉' 赋给 first\n2. 其余参数被打包进元组 others = ('草莓', '苹果')\n3. 可用 for f in others: 遍历处理"
      }
    ];
    const fnIdx = state.funcLessonStep % funcExamples.length;
    const curFn = funcExamples[fnIdx];

    container.innerHTML = `
      <div class="lesson-hero">
        <h3>零基础理解函数：把函数当成输入输出黑盒</h3>
        <p><strong>def 函数名(形参):</strong> 定义逻辑，调用时才执行；<strong>return 结果</strong> 把计算结果交回调用处（如 <code class="inline-code">res = 函数名(实参)</code>）。</p>
        <div class="sim-stepper">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <strong style="font-size:0.88rem; color:var(--text);">执行流程追踪：切换三种常见写法</strong>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${funcExamples.map((ex, idx) => `<button type="button" class="chip ${idx === fnIdx ? "active" : ""}" onclick="state.funcLessonStep=${idx}; renderBootcamp();">${escapeHtml(ex.label)}</button>`).join("")}
            </div>
          </div>
          <div class="grid-2">
            <div class="mini-code" style="font-size:0.82rem;">${escapeHtml(curFn.code)}</div>
            <div class="console-preview" style="margin:0;"><strong>执行轨迹</strong>\n${escapeHtml(curFn.trace)}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>作业 8_1 至 8_3 与模拟卷的函数阶梯</span>
          <div class="card-actions">
            <button type="button" class="btn btn-sm" onclick="goBlankById('b_hw_func')">练作业 8_3 可变参数</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="goBlankById('b13')">练模拟卷 13 题</button>
          </div>
        </div>
        <div class="anatomy-grid">
          <div class="anatomy-step">
            <div class="step-num">阶梯 1 · 8_1</div>
            <h4>无参有返回值</h4>
            <p>调用 <code class="inline-code">countApple()</code> 返回结果。</p>
            <div class="mini-code">def countApple():
    # 统计苹果数量
    return cnt
n = countApple()</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">阶梯 2 · 8_2</div>
            <h4>单参有返回值</h4>
            <p>形参接收传入的对象，通用复用。</p>
            <div class="mini-code">def countOne(onefruit):
    # 统计 onefruit
    return cnt
n = countOne("香蕉")</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">阶梯 3 · 8_3</div>
            <h4>可变参数 *args</h4>
            <p>多余实参会被打包为元组，供循环遍历。</p>
            <div class="mini-code">def countSel(one, *others):
    total = get_cnt(one)
    for f in others:
        total += get_cnt(f)
    return total</div>
          </div>
          <div class="anatomy-step">
            <div class="step-num">阶梯 4 · 模拟卷 13</div>
            <h4>多参 + 接收返回值</h4>
            <p>根据外层调用方式反推参数顺序与 return。</p>
            <div class="mini-code">def convert(money, fx):
    ex = round(money/rate[fx], 1)
    return ex
res = convert(100, 'euro')</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">最容易混淆的两个概念</div>
          <div class="pitfall-item">
            <strong>1. return 与 print()：</strong><br>
            <code class="inline-code">print(x)</code> 只在终端打印，不返回数据，外层赋值会得到 <code class="inline-code">None</code>。需要把结果交给外部变量继续使用时，必须写 <code class="inline-code">return</code>。
          </div>
          <div class="pitfall-item">
            <strong>2. 何时写 global 变量名：</strong><br>
            只读取外部列表或字典时不需要 <code class="inline-code">global</code>；在函数内对外部整数或字符串重新赋值（如 <code class="inline-code">total += 1</code>）时，开头必须声明 <code class="inline-code">global total</code>。
          </div>
        </div>
        <div class="card">
          <div class="card-title">考试高频函数语法</div>
          <ul class="point-list">
            <li><strong>多返回值：</strong><code class="inline-code">return a, b</code> 自动打包为元组 <code class="inline-code">(a, b)</code> 返回。</li>
            <li><strong>默认参数：</strong><code class="inline-code">def f(x, y=10):</code> 默认参数必须写在必选参数右侧。</li>
            <li><strong>匿名函数：</strong><code class="inline-code">lambda x: x[1]</code> 常用于排序 key 与 GUI 按钮传参。</li>
            <li><strong>形参与实参：</strong>定义时的形参名与调用时的实参名无需相同，按位置对应传递即可。</li>
          </ul>
        </div>
      </div>
    `;
  } else if (state.bootcampTab === "methods") {
    renderMethodDrills(container);
  }
}

function getFilteredMethodDrills() {
  if (state.methodCat === "全部") return EXAM_DATA.methodDrills;
  return EXAM_DATA.methodDrills.filter(d => d.cat === state.methodCat);
}

function setMethodCat(cat) {
  state.methodCat = cat;
  state.methodIndex = 0;
  renderMethodDrills(document.getElementById("bootcamp-container"));
}

function renderMethodDrills(container) {
  const list = getFilteredMethodDrills();
  if (state.methodIndex >= list.length) state.methodIndex = list.length - 1;
  if (state.methodIndex < 0) state.methodIndex = 0;

  const d = list[state.methodIndex];
  const dKind = inferDrillKind(d);
  const cats = ["全部", "字符串", "列表字典", "内置随机", "文件读写", "Tkinter GUI"];
  const masteredCount = EXAM_DATA.methodDrills.filter(x => state.masteredMethods.includes(x.id)).length;
  const isMastered = state.masteredMethods.includes(d.id);

  container.innerHTML = `
    <div class="card">
      <div class="card-title">
        <span>方法与函数看场景默写</span>
        <span class="tag tag-green tabular">已掌握 ${masteredCount} / ${EXAM_DATA.methodDrills.length}</span>
      </div>
      <div class="filter-bar">
        ${cats.map(c => `<button type="button" class="chip ${state.methodCat === c ? "active" : ""}" onclick="setMethodCat('${c}')">${c}</button>`).join("")}
      </div>

      <div class="drill-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="kind-badge ${dKind.cls}">${dKind.label}</span>
            <span class="tag tag-purple">${escapeHtml(d.cat)}</span>
            ${isMastered ? '<span class="tag tag-green">已掌握</span>' : ''}
          </div>
          <span class="tabular" style="font-size:0.84rem; color:var(--text-muted);">第 <strong>${state.methodIndex + 1}</strong> / ${list.length} 题</span>
        </div>
        <div class="drill-prompt">${escapeHtml(d.scene)}</div>
        <div class="drill-context">${escapeHtml(d.context)}</div>

        <div class="drill-input-row">
          <input type="text" id="method-drill-input" class="drill-input" placeholder="输入名称（如 strip / get / sorted）..." autocomplete="off" spellcheck="false" onkeydown="if(event.key==='Enter') checkMethodDrill()" />
          <button type="button" class="btn btn-primary" onclick="checkMethodDrill()">核对</button>
          <button type="button" class="btn" onclick="showMethodHint()">提示</button>
          <button type="button" class="btn btn-success" onclick="revealMethodAnswer()">看答案</button>
        </div>

        <div id="method-drill-feedback" style="margin-top:12px;"></div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn" onclick="prevMethodDrill()" ${state.methodIndex === 0 ? "disabled" : ""}>上一个</button>
          <button type="button" class="btn btn-primary" onclick="nextMethodDrill()" ${state.methodIndex === list.length - 1 ? "disabled" : ""}>下一个</button>
        </div>
        <button type="button" class="btn btn-sm" onclick="resetMethodMastery()">重置默写进度</button>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <span>高频方法与函数口袋速查</span>
        <span class="tag tag-blue">含函数 / 方法 / 库函数区分</span>
      </div>
      <div class="cheat-grid-3">
        ${["字符串", "列表字典", "内置随机", "文件读写", "Tkinter GUI"].map(cat => {
          const items = EXAM_DATA.methodDrills.filter(x => x.cat === cat);
          return `
            <div class="chapter-card">
              <h3><span>${cat}</span><span class="tag tag-blue tabular">${items.length}</span></h3>
              <ul class="point-list">
                ${items.map(it => {
                  const k = inferDrillKind(it);
                  const modMatch = k.cls === "kind-mod" ? (it.context || "").match(/(random|math|tk)\.[_]+/) : null;
                  const base = k.cls === "kind-mt" ? `.${it.answers[0]}()` : modMatch ? `${modMatch[1]}.${it.answers[0]}()` : `${it.answers[0]}()`;
                  const callFmt = base.replace(/\(\)\(\)$/, "()");
                  return `<li><span class="kind-badge ${k.cls}">${k.label}</span><code class="inline-code">${escapeHtml(callFmt)}</code>：${escapeHtml(it.scene)}</li>`;
                }).join("")}
              </ul>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;

  setTimeout(() => {
    const inp = document.getElementById("method-drill-input");
    if (inp) inp.focus();
  }, 20);
}

function checkMethodDrill() {
  const list = getFilteredMethodDrills();
  const d = list[state.methodIndex];
  const inp = document.getElementById("method-drill-input");
  const fb = document.getElementById("method-drill-feedback");
  const val = inp.value.trim().replace(/\(\)$/, "");
  const valid = d.answers.map(a => a.replace(/\(\)$/, ""));

  inp.classList.remove("correct", "wrong");
  if (valid.includes(val)) {
    inp.classList.add("correct");
    if (!state.masteredMethods.includes(d.id)) {
      state.masteredMethods.push(d.id);
      saveState();
    }
    fb.innerHTML = `<div class="alert alert-success">正确：<strong>${escapeHtml(d.answers[0])}</strong> — ${escapeHtml(d.note)}</div>`;
  } else {
    inp.classList.add("wrong");
    fb.innerHTML = `<div class="alert alert-warning">提示：${escapeHtml(d.hint)}（或点击“看答案”核对）</div>`;
  }
}

function showMethodHint() {
  const d = getFilteredMethodDrills()[state.methodIndex];
  document.getElementById("method-drill-feedback").innerHTML = `<div class="alert alert-info">记忆线索：${escapeHtml(d.hint)}</div>`;
}

function revealMethodAnswer() {
  const d = getFilteredMethodDrills()[state.methodIndex];
  const inp = document.getElementById("method-drill-input");
  inp.value = d.answers[0];
  inp.classList.remove("wrong");
  inp.classList.add("correct");
  document.getElementById("method-drill-feedback").innerHTML = `<div class="alert alert-info">标准答案：<strong>${escapeHtml(d.answers[0])}</strong><br>${escapeHtml(d.note)}</div>`;
}

function prevMethodDrill() {
  if (state.methodIndex > 0) {
    state.methodIndex--;
    renderMethodDrills(document.getElementById("bootcamp-container"));
  }
}

function nextMethodDrill() {
  const list = getFilteredMethodDrills();
  if (state.methodIndex < list.length - 1) {
    state.methodIndex++;
    renderMethodDrills(document.getElementById("bootcamp-container"));
  }
}

function resetMethodMastery() {
  state.masteredMethods = [];
  saveState();
  renderMethodDrills(document.getElementById("bootcamp-container"));
}

// ==================== 初始化 ====================
loadState();
updateHeaderStats();
renderBootcamp();
renderMcq();
renderBlankTabs();
renderBlankQuestion();
renderCodingTabs();
renderCodingQuestion();
renderCheatsheet();
