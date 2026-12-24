// ==================== 状态管理 (LocalStorage 持久化) ====================
const STORAGE_KEY = "py_exam_prep_v1";

let state = {
  answers: {},      // { [questionId]: selectedIndex }
  wrongIds: [],     // [questionId, ...]
  masteredMethods: [], // [methodDrillId, ...]
  userCode: {},     // { [codingId]: codeString }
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
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === `tab-${tabId}`);
  });
}

document.querySelectorAll(".nav-tab").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// ==================== 顶部统计更新 ====================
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
}

// ==================== TAB 2: 极速刷单选 ====================
function getFilteredMcq() {
  const f = state.mcqFilter;
  if (f === "scope") return EXAM_DATA.mcq.filter(q => !q.outOfScope);
  if (f === "mock2") return EXAM_DATA.mcq.filter(q => q.fromMock && q.mockSet !== 3);
  if (f === "mock3") return EXAM_DATA.mcq.filter(q => q.mockSet === 3);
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
      <div class="alert alert-success" style="margin: 20px 0;">
        🎉 <strong>当前筛选列表为空！</strong>${state.mcqFilter === "wrong" ? "你的错题本已经清空啦，太棒了！" : ""}
      </div>
      <button class="btn btn-primary" onclick="setMcqFilter('scope')">回到 1–8 章全部题库</button>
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
    ${q.fromMock ? (q.mockSet === 3 ? '<span class="tag tag-purple">模拟卷3原题</span>' : '<span class="tag tag-purple">模拟卷2原题</span>') : '<span class="tag tag-green">考纲高频预测</span>'}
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
      <button class="${cls}" onclick="selectMcqOption('${q.id}', ${idx})">
        <span class="opt-letter">${letters[idx]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `;
  }).join("");

  const expHtml = answered ? `
    <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
      <strong>${isCorrect ? "✅ 回答正确！" : `❌ 回答错误！正确答案是 ${letters[q.answer]}`}</strong>
      <div style="margin-top: 6px;">${escapeHtml(q.explanation)}</div>
    </div>
  ` : "";

  const navDotsHtml = list.map((item, idx) => {
    const a = state.answers[item.id];
    let cls = "q-dot";
    if (idx === state.mcqIndex) cls += " current";
    if (a !== undefined) cls += (a === item.answer ? " right" : " wrong");
    return `<button class="${cls}" onclick="jumpMcq(${idx})">${idx + 1}</button>`;
  }).join("");

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-size:0.85rem; color:var(--text-muted);">
      <div>${tagsHtml}</div>
      <div>第 <strong>${state.mcqIndex + 1}</strong> / ${list.length} 题</div>
    </div>
    <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
    <div class="quiz-question-stem">${escapeHtml(q.question)}</div>
    <div class="options-list">${optionsHtml}</div>
    ${expHtml}
    <div class="quiz-footer">
      <div style="display:flex; gap:8px;">
        <button class="btn" onclick="prevMcq()" ${state.mcqIndex === 0 ? "disabled" : ""}>← 上一题</button>
        <button class="btn btn-primary" onclick="nextMcq()" ${state.mcqIndex === list.length - 1 ? "disabled" : ""}>下一题 →</button>
        ${answered ? `<button class="btn btn-sm" onclick="retryMcq('${q.id}')">重做本题</button>` : ""}
      </div>
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <span class="kbd-hint">快捷键：<kbd>1-4</kbd> / <kbd>A-D</kbd> 选答案 · <kbd>←</kbd> <kbd>→</kbd> 切题</span>
        <button class="btn btn-sm" onclick="resetMcqProgress()">清空刷题记录</button>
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

// ==================== TAB 3: 程序填空特训 ====================
function renderBlankTabs() {
  const tabsEl = document.getElementById("blank-tabs");
  const labels = [
    "模拟卷2·11题",
    "模拟卷2·12题",
    "模拟卷2·13题",
    "高频·词频排序",
    "高频·递归阶乘",
    "高频·集合去重",
    "作业·函数8_3",
    "作业·文件7_4",
    "作业·GUI登录10_1",
    "作业·GUI点餐10_3",
    "🆕 模拟卷3·11题(均值标准差)",
    "🆕 模拟卷3·12题(句子词频)",
    "🆕 PPT35页·找最多人名",
    "🔥 模拟卷4·11题(奇数和+最大值)",
    "🔥 模拟卷4·12题(英汉字典)",
    "🔥 模拟卷4·13题(双函数阶乘和)"
  ];
  tabsEl.innerHTML = EXAM_DATA.blanks.map((item, idx) => `
    <button class="chip ${idx === state.blankIndex ? "active" : ""}" onclick="selectBlank(${idx})">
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
      return `<input type="text" class="blank-input" data-blank="${num}" placeholder="【${num}】" autocomplete="off" spellcheck="false" />`;
    });
  }).join("\n");

  container.innerHTML = `
    <div class="card">
      <div class="card-title">
        <span>${escapeHtml(item.title)}</span>
        <span class="tag tag-purple">${escapeHtml(item.tag)}</span>
      </div>
      <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:10px;">${escapeHtml(item.desc)}</p>
      <div class="console-preview"><strong>预期运行结果：</strong>\n${escapeHtml(item.console)}</div>
      <div class="code-block" id="blank-code-block">${codeHtml}</div>

      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
        <button class="btn btn-primary" onclick="checkBlanks()">✅ 核对答案</button>
        <button class="btn" onclick="toggleBlankHint()">💡 查看逐空提示</button>
        <button class="btn btn-success" onclick="fillBlankAnswers()">👁️ 填入标准答案</button>
        <button class="btn" onclick="clearBlanks()">🔄 清空重填</button>
      </div>

      <div id="blank-result" style="margin-top:14px;"></div>
      <div id="blank-hints" class="explanation-box" style="display:none;">
        <strong>💡 逐空思路提示：</strong>
        <ul style="margin-top:6px; padding-left:18px;">
          ${item.hints.map(h => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>
      <div id="blank-exp" class="explanation-box" style="display:none; border-left-color:var(--purple); background:var(--purple-soft);">
        <strong>📌 考点解析与避坑：</strong>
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
    resEl.innerHTML = `<div class="alert alert-success">🎉 全部答对（${right}/${total}）！这道填空题你已经稳稳拿下！</div>`;
  } else {
    resEl.innerHTML = `<div class="alert alert-warning">当前答对 <strong>${right}/${total}</strong> 空，标红的空请检查语法或点击“查看逐空提示” / “填入标准答案”。</div>`;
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

// ==================== TAB 4: 编程大题实战 ====================
function renderCodingTabs() {
  const tabsEl = document.getElementById("coding-tabs");
  const labels = [
    "模拟卷2·14 网约车GUI(20分)",
    "模拟卷2·15 record文件(15分)",
    "预测·点餐Checkbutton(20分)",
    "预测·成绩写入result(15分)",
    "🆕 模拟卷3·13 图书借阅GUI(20分)",
    "🆕 模拟卷3·14 scores文件(15分)",
    "🆕 PPT70页·电影选票GUI(20分)",
    "🔥 模拟卷4·14 游乐园GUI(单+复选)",
    "🔥 模拟卷4·15 fruit文件(15分)"
  ];
  tabsEl.innerHTML = EXAM_DATA.coding.map((item, idx) => `
    <button class="chip ${idx === state.codingIndex ? "active" : ""}" onclick="selectCoding(${idx})">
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
    <div style="margin-top:10px;">
      <details>
        <summary style="cursor:pointer; font-weight:600; font-size:0.86rem; color:var(--primary);">📂 点此查看虚拟输入文件 ${escapeHtml(item.inputFileName)} 内容</summary>
        <div class="console-preview" style="margin-top:8px;">${escapeHtml(PySimulator.DEFAULT_VFS[item.inputFileName] || "")}</div>
      </details>
    </div>
  ` : "";

  const expectedHtml = item.expectedOutput ? `
    <div class="console-preview"><strong>预期控制台输出：</strong>\n${escapeHtml(item.expectedOutput)}</div>
  ` : "";

  container.innerHTML = `
    <div class="card">
      <div class="card-title">
        <span>${escapeHtml(item.title)}</span>
        <span class="tag ${item.isMock ? "tag-purple" : "tag-green"}">${escapeHtml(item.chapter)}</span>
      </div>
      <div class="alert alert-info" style="margin-bottom:10px;">📌 ${escapeHtml(item.fileHint)}（注：本网页为<strong>浏览器内存模拟运行</strong>，不会操作你电脑上的真实文件）</div>
      <div style="white-space:pre-line; font-size:0.93rem;">${escapeHtml(item.prompt)}</div>
      ${inputFileHtml}
      ${expectedHtml}
    </div>

    <div class="ide-grid" style="margin-bottom:18px;">
      <!-- 左侧：在线写代码区 -->
      <div class="editor-shell">
        <div class="editor-toolbar">
          <span>📝 代码编写区（支持 Tab 缩进 · 自动保存）</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn btn-sm" onclick="fillStarterCode()">🧩 起步骨架</button>
            <button class="btn btn-sm" onclick="fillSolutionCode()">📖 填入参考答案</button>
            <button class="btn btn-sm" onclick="clearCodingEditor()">🔄 清空</button>
          </div>
        </div>
        <textarea id="coding-editor" class="code-textarea" spellcheck="false" placeholder="在这里写 Python 代码...">${escapeHtml(currentCode)}</textarea>
        <div class="editor-toolbar" style="border-top:1px solid #1e293b;">
          <span style="font-size:0.78rem; color:#94a3b8;">写完点右边按钮直接在网页里模拟运行</span>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-primary" onclick="runUserCoding(false)">▶ 模拟运行</button>
            <button class="btn btn-success" onclick="runUserCoding(true)">✅ 提交批改</button>
          </div>
        </div>
      </div>

      <!-- 右侧：模拟运行结果 / 虚拟 Tkinter 窗体 / 批改报告 -->
      <div class="runner-panel">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:0.95rem;">🖥️ 网页模拟运行台</strong>
          <span class="tag tag-blue">纯浏览器沙盒</span>
        </div>
        <div id="sim-warnings"></div>
        <div id="sim-tk-stage"></div>
        <div>
          <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:4px;">控制台输出 (print)：</div>
          <div class="sim-console" id="sim-console-out">点击左侧「▶ 模拟运行」查看输出或弹出虚拟 GUI 窗口...</div>
        </div>
        <div id="sim-vfs-out"></div>
        <div id="sim-grade-out"></div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <span>🪜 分步思路 & 标准参考代码（卡壳时点开对照）</span>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-sm" id="btn-toggle-code" onclick="toggleCodeVisibility()">👁️ 展开参考代码</button>
          <button class="btn btn-sm" onclick="copyCodingSolution()">📋 复制参考代码</button>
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
  const res = PySimulator.run(code);

  const warnEl = document.getElementById("sim-warnings");
  const tkEl = document.getElementById("sim-tk-stage");
  const conEl = document.getElementById("sim-console-out");
  const vfsEl = document.getElementById("sim-vfs-out");
  const gradeEl = document.getElementById("sim-grade-out");

  // 警告信息
  if (res.warnings && res.warnings.length > 0) {
    warnEl.innerHTML = res.warnings.map(w => `<div class="alert alert-warning" style="margin-bottom:6px; padding:8px 12px;">${escapeHtml(w)}</div>`).join("");
  } else {
    warnEl.innerHTML = "";
  }

  // 控制台输出或报错
  conEl.classList.remove("has-error");
  if (!res.ok) {
    conEl.classList.add("has-error");
    conEl.textContent = `❌ 运行报错：\n${res.error}\n\n${res.output ? "--- 报错前已输出 ---\n" + res.output : ""}`;
  } else {
    conEl.textContent = res.output ? res.output : (res.tkApp ? "✅ 虚拟 GUI 窗体已启动！请在上方模拟窗口中点击交互测试。" : "✅ 程序运行完成（无 print 输出）。");
  }

  // 渲染动态生成的虚拟 Tkinter 窗口
  tkEl.innerHTML = "";
  if (res.tkApp) {
    renderDynamicTkApp(res.tkApp, tkEl, conEl);
  }

  // 渲染写入的虚拟输出文件
  const outFiles = Object.entries(res.vfsOut || {});
  if (outFiles.length > 0) {
    vfsEl.innerHTML = outFiles.map(([fname, txt]) => `
      <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:4px;">📄 已生成虚拟文件 <strong>${escapeHtml(fname)}</strong>：</div>
      <div class="console-preview" style="margin:0;">${escapeHtml(txt)}</div>
    `).join("");
  } else {
    vfsEl.innerHTML = "";
  }

  // 批改得分
  if (doGrade) {
    const g = PySimulator.grade(item.id, code, res);
    gradeEl.innerHTML = `
      <div class="grade-box">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>📋 自动批改报告</strong>
          <span class="grade-score">${g.score} / ${g.maxScore} 分</span>
        </div>
        <ul class="grade-check-list">
          ${g.checks.map(c => `<li>${c.ok ? "✅" : "❌"} ${escapeHtml(c.text)}</li>`).join("")}
        </ul>
      </div>
    `;
  } else {
    gradeEl.innerHTML = "";
  }
}

// 根据用户自己写的 Tkinter 代码动态渲染可交互窗口
function renderDynamicTkApp(app, mountEl, conEl) {
  const win = document.createElement("div");
  win.className = "tk-window";
  win.style.width = "100%";
  win.style.maxWidth = "320px";

  const titleBar = document.createElement("div");
  titleBar.className = "tk-titlebar";
  titleBar.innerHTML = `<span>🐍 ${escapeHtml(app.title || "tk")}</span><span>─ □ ×</span>`;
  win.appendChild(titleBar);

  const body = document.createElement("div");
  body.className = "tk-body";
  win.appendChild(body);

  const laidOut = app.widgets.filter(w => w.layout !== null && w.__tkType !== "Frame");
  if (laidOut.length === 0) {
    body.innerHTML = `<div style="color:#dc2626; font-size:0.82rem;">⚠️ 窗口里空空的！检查是不是忘了对控件调用 .pack() 或 .grid()？</div>`;
  }

  laidOut.forEach((w, idx) => {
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
      ta.style.fontFamily = "Consolas, monospace";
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
      btn.className = "tk-btn";
      btn.textContent = w.props.text || "Button";
      btn.addEventListener("click", () => {
        if (typeof w.props.command === "function") {
          try {
            w.props.command();
          } catch (e) {
            conEl.classList.add("has-error");
            conEl.textContent = `❌ 点击按钮后函数执行报错：\n${e.message}`;
          }
        } else {
          conEl.classList.add("has-error");
          conEl.textContent = "⚠️ 这个按钮没有绑定有效函数（请检查 Button(..., command=函数名) 是否漏写或加了括号）。";
        }
      });
      wrap.appendChild(btn);
      body.appendChild(wrap);
    } else if (w.__tkType === "Radiobutton") {
      const lbl = document.createElement("label");
      lbl.style.display = "flex";
      lbl.style.alignItems = "center";
      lbl.style.gap = "7px";
      lbl.style.width = "160px";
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
      lbl.style.width = "175px";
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
    tip.style.color = "#d97706";
    tip.style.marginTop = "8px";
    tip.textContent = "⚠️ 提示：代码最后别忘了写 root.mainloop()";
    body.appendChild(tip);
  }

  mountEl.appendChild(win);
}

function toggleCodeVisibility() {
  const wrap = document.getElementById("coding-solution-wrap");
  const btn = document.getElementById("btn-toggle-code");
  const hidden = wrap.style.display === "none";
  wrap.style.display = hidden ? "block" : "none";
  btn.textContent = hidden ? "🙈 收起参考代码" : "👁️ 展开参考代码";
}

function copyCodingSolution() {
  const item = EXAM_DATA.coding[state.codingIndex];
  navigator.clipboard.writeText(item.code).then(() => {
    alert("✅ 代码已复制到剪贴板，可直接粘贴到 IDLE 运行测试！");
  }).catch(() => {
    alert("复制失败，请手动选中代码复制。");
  });
}

// ==================== TAB 5: 第1-8章速记卡 ====================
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
          <th style="width:150px;">类型 / 分组</th>
          <th style="width:230px;">正确写法（看有没有点！）</th>
          <th>作用说明</th>
          <th style="width:250px;">真实代码例子</th>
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
    ? "👁️ 关闭背诵遮罩模式"
    : "🙈 开启背诵遮罩模式";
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

// ==================== TAB: 三大弱项通关 & 方法默写 ====================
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

function renderBootcamp() {
  const container = document.getElementById("bootcamp-container");
  if (!container) return;

  if (state.bootcampTab === "gui") {
    const guiSteps = [
      {
        code: "from tkinter import *\nroot = Tk()\nroot.title('打车计费')",
        explain: "【第1步】买一块空白画板（窗口），起个标题叫“打车计费”。此时里面空空的，什么都没有。",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>🐍 打车计费</span><span>─ □ ×</span></div><div class="tk-body" style="min-height:90px; color:#94a3b8;">（空白窗口，还没有贴控件）</div></div>`
      },
      {
        code: "Label(root, text='请选择车型：').pack()",
        explain: "【第2步】造一张写着“请选择车型：”的文字贴纸（Label），调用 .pack() 贴到画板上！（不写 .pack() 就看不见）",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>🐍 打车计费</span><span>─ □ ×</span></div><div class="tk-body"><div>请选择车型：</div></div></div>`
      },
      {
        code: "var = StringVar(value='Young')\nRadiobutton(root, text='Young', variable=var, value='Young').pack()\nRadiobutton(root, text='Luxurious', variable=var, value='Luxurious').pack()",
        explain: "【第3步】放单选圆圈（Radiobutton）。为了让两个圆圈互斥（选了这个就不能选那个），它们必须绑定【同一个变量 var】，但 value 不同！",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>🐍 打车计费</span><span>─ □ ×</span></div><div class="tk-body"><div>请选择车型：</div><div style="margin:6px 0;"><label><input type="radio" checked disabled> Young</label> &nbsp; <label><input type="radio" disabled> Luxurious</label></div></div></div>`
      },
      {
        code: "ent = Entry(root)\nent.pack()",
        explain: "【第4步】放一个单行输入框（Entry）。注意！因为待会函数里要用 ent.get() 读里面的内容，所以必须起名 ent = Entry(root) 再换行 ent.pack()。",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>🐍 打车计费</span><span>─ □ ×</span></div><div class="tk-body"><div>请选择车型：</div><div style="margin:6px 0;"><label><input type="radio" checked disabled> Young</label> &nbsp; <label><input type="radio" disabled> Luxurious</label></div><input class="tk-entry" value="10" readonly /></div></div>`
      },
      {
        code: "def calc():\n    fee = 11 + float(ent.get()) * 2.0\n    lbl.config(text='费用：' + str(fee))\nButton(root, text='计算', command=calc).pack()\nlbl = Label(root, text='等待计算'); lbl.pack()\nroot.mainloop()",
        explain: "【第5步】放按钮（Button）并把电线 command=calc 接到处理函数上（千万不加括号！），最后挂上 root.mainloop() 等人来点按钮！",
        preview: `<div class="tk-window"><div class="tk-titlebar"><span>🐍 打车计费</span><span>─ □ ×</span></div><div class="tk-body"><div>请选择车型：</div><div style="margin:6px 0;"><label><input type="radio" checked disabled> Young</label> &nbsp; <label><input type="radio" disabled> Luxurious</label></div><input class="tk-entry" value="10" readonly /><div><button class="tk-btn" onclick="alert('你点到了按钮！程序就会自动去执行 calc()，把下面的“等待计算”改成“费用：31.0”！')">计算</button></div><div class="tk-bill">等待计算（点“计算”按钮试试）</div></div></div>`
      }
    ];
    const gs = state.guiLessonStep % guiSteps.length;
    const curGui = guiSteps[gs];

    container.innerHTML = `
      <div class="lesson-hero">
        <h3>🎨 零基础秒懂 GUI 编程：其实就像「买画板 → 贴贴纸 → 接电线」！</h3>
        <p style="font-size:0.9rem; color:#334155;">不用怕！Python 的 Tkinter 界面编程本质只有 3 件事：① <strong>Tk()</strong> 买画板；② <strong>Label / Entry / Button</strong> 是不同贴纸，每张贴纸写完必须贴上 <strong>.pack()</strong>；③ 按钮要接一根电线 <strong>command=函数名</strong>，点它就会执行你的函数！</p>
        <div class="sim-stepper">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <strong>👀 交互演示：一步步看代码怎么“变”出窗口</strong>
            <div style="display:flex; gap:6px;">
              ${guiSteps.map((_, idx) => `<button class="chip ${idx === gs ? "active" : ""}" onclick="state.guiLessonStep=${idx}; renderBootcamp();">第${idx + 1}步</button>`).join("")}
            </div>
          </div>
          <div class="grid-2" style="align-items:center;">
            <div>
              <div class="mini-code" style="font-size:0.83rem; margin-bottom:8px;">${escapeHtml(curGui.code)}</div>
              <div style="font-size:0.88rem; color:#1e40af; font-weight:600;">${escapeHtml(curGui.explain)}</div>
            </div>
            <div>${curGui.preview}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>🧱 Tkinter 万能 5 步骨架（考试 20 分照着顺序写！）</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="goBlankById('b_hw_gui1')">练：登录界面(10_1) →</button>
            <button class="btn btn-primary btn-sm" onclick="goBlankById('b_hw_gui2')">练：点餐复选框(10_3) →</button>
            <button class="btn btn-success btn-sm" onclick="switchTab('coding'); selectCoding(0);">练：模拟卷14题 →</button>
          </div>
        </div>
        <div class="anatomy-grid">
          <div class="anatomy-step">
            <div class="step-num">STEP 1 · 导库</div>
            <h4>固定开头第一句</h4>
            <p>导入所有控件名，后面就不用写 tkinter.Label 这么长了。</p>
            <div class="mini-code">from tkinter import *</div>
          </div>
          <div class="anatomy-step step-2">
            <div class="step-num">STEP 2 · 建主窗体</div>
            <h4>搭出空白画板</h4>
            <p>记住 Tk() 的 T 大写，k 小写。</p>
            <div class="mini-code">root = Tk()
root.title("标题")
root.geometry("320x260")</div>
          </div>
          <div class="anatomy-step step-3">
            <div class="step-num">STEP 3 · 写响应函数</div>
            <h4>拿输入 → 算 → 改界面</h4>
            <p>如果修改外部总价等变量，第一行加 <code class="inline-code">global</code>。</p>
            <div class="mini-code">def calc():
    s = ent.get()
    lb.config(text=...)</div>
          </div>
          <div class="anatomy-step step-4">
            <div class="step-num">STEP 4 · 摆控件+布局</div>
            <h4>造一个，摆一个</h4>
            <p>每个控件都要 <code class="inline-code">.pack()</code> 或 <code class="inline-code">.grid()</code> 才会显示！</p>
            <div class="mini-code">ent = Entry(root)
ent.pack()
Button(root, text="算",
  command=calc).pack()</div>
          </div>
          <div class="anatomy-step step-5">
            <div class="step-num">STEP 5 · 启动循环</div>
            <h4>固定最后一行</h4>
            <p>没有这句，窗口不会停留等待点击。</p>
            <div class="mini-code">root.mainloop()</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title"><span>🎛️ 6 大核心控件“怎么读？怎么改？怎么绑？”一张表记死</span></div>
        <div style="overflow-x:auto;">
          <table class="styled-table">
            <thead>
              <tr>
                <th>控件类名</th>
                <th>作用（比喻）</th>
                <th>绑什么变量/事件？</th>
                <th>读值/改值方法</th>
                <th>对应你的作业</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code class="inline-code">Label</code></td>
                <td>文字标签（小黑板）</td>
                <td>一般不绑，要改字就给它起个变量名如 <code class="inline-code">lb = Label(...)</code></td>
                <td>改文字：<code class="inline-code">lb.config(text="新文字")</code></td>
                <td>10_1、10_3、模拟卷14题</td>
              </tr>
              <tr>
                <td><code class="inline-code">Entry</code></td>
                <td>单行输入框（输入条）</td>
                <td>一定要起变量名 <code class="inline-code">ent = Entry(root)</code></td>
                <td>取值：<code class="inline-code">ent.get()</code>（返回字符串）<br>清空：<code class="inline-code">ent.delete(0, END)</code></td>
                <td>10_1、10_2、10_3、14题</td>
              </tr>
              <tr>
                <td><code class="inline-code">Text</code></td>
                <td>多行文本框（大记事本）</td>
                <td>起变量名 <code class="inline-code">txt = Text(root)</code></td>
                <td>末尾追加：<code class="inline-code">txt.insert(END, "内容\\n")</code></td>
                <td>10_2 水果统计</td>
              </tr>
              <tr>
                <td><code class="inline-code">Button</code></td>
                <td>普通按钮（门铃开关）</td>
                <td><code class="inline-code">command=函数名</code>（<strong>千万别加括号！</strong>）</td>
                <td>需传参时用 <code class="inline-code">command=lambda: f(x)</code></td>
                <td>10_1、10_2、10_3、14题</td>
              </tr>
              <tr>
                <td><code class="inline-code">Radiobutton</code></td>
                <td>单选按钮（互斥圆圈）</td>
                <td>同组<strong>共用 1 个</strong> <code class="inline-code">var = StringVar()</code> 或 <code class="inline-code">IntVar()</code>，各设不同 <code class="inline-code">value</code></td>
                <td>取选中项：<code class="inline-code">var.get()</code></td>
                <td>模拟卷 14 题（网约车）</td>
              </tr>
              <tr>
                <td><code class="inline-code">Checkbutton</code></td>
                <td>复选框（多选方框）</td>
                <td><strong>每个各自 1 个</strong> <code class="inline-code">var = IntVar()</code></td>
                <td>判断是否勾选：<code class="inline-code">var.get() == 1</code></td>
                <td>10_3 自助点餐</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">📐 布局口诀：pack() vs grid()</div>
          <ul class="point-list">
            <li><code class="inline-code">.pack()</code>：最省事！按代码顺序<strong>从上往下堆</strong>，考试来不及想坐标时全用 <code class="inline-code">.pack(pady=5)</code> 就够了。</li>
            <li><code class="inline-code">.grid(row=行, column=列)</code>：像 Excel 表格对齐（从 <strong>0</strong> 开始数），比如登录框的“用户名：”放 <code class="inline-code">row=0, column=0</code>，输入框放 <code class="inline-code">row=0, column=1</code>。</li>
            <li><strong>铁律：同一个容器内不能混用 pack 和 grid！</strong> 你作业 <code class="inline-code">10_1.py</code> 里先放了一个 <code class="inline-code">frame = Frame(root); frame.pack()</code>，再在 <code class="inline-code">frame</code> 里面用 <code class="inline-code">grid()</code>，外层 <code class="inline-code">root</code> 依然用 <code class="inline-code">pack()</code>，这样才不冲突。</li>
          </ul>
        </div>
        <div class="card">
          <div class="card-title">⚡ 考场必记 3 个“手滑报错点”</div>
          <div class="pitfall-item"><strong>坑1：先 pack 后取变量变成 None！</strong><br>错误写法：<code class="inline-code">ent = Entry(root).pack()</code> → 这样 <code class="inline-code">ent</code> 会变成 <code class="inline-code">None</code>！<br>正确写法：要取值的控件必须分两行写：<code class="inline-code">ent = Entry(root)</code> 再 <code class="inline-code">ent.pack()</code>。</div>
          <div class="pitfall-item"><strong>坑2：忘记转数字类型！</strong><br><code class="inline-code">ent.get()</code> 拿到的永远是<strong>字符串</strong>！拿去算钱或算距离前必须套 <code class="inline-code">float(ent.get())</code> 或 <code class="inline-code">eval(ent.get())</code>。</div>
          <div class="pitfall-item"><strong>坑3：按钮写成了 command=calc()！</strong><br>一加括号，程序刚启动就会立刻执行一次，点按钮反而没反应。</div>
        </div>
      </div>
    `;
  } else if (state.bootcampTab === "file") {
    const fileSteps = [
      {
        title: "第1步：f1 = open('record.txt', 'r', encoding='utf-8')",
        desc: "在电脑硬盘里找到 record.txt 这本“记事本”，用只读('r')方式打开。就像把本子翻开准备看。",
        data: "文件里第5行原始内容：'Lily 19 55\\n'（注意末尾自带隐形换行符 \\n！）"
      },
      {
        title: "第2步：line = line.strip()",
        desc: "把这行两头多余的空格和末尾的 \\n 换行符剪干净。",
        data: "清洗后变成：'Lily 19 55'"
      },
      {
        title: "第3步：parts = line.split()",
        desc: "用剪刀按空格把这行字剪成一排“小格子（列表）”，第0格是名字，第1格是年龄，第2格是成绩。",
        data: "列表 parts = ['Lily', '19', '55']  →  parts[0]='Lily'，parts[2]='55'"
      },
      {
        title: "第4步：score = float(parts[2])",
        desc: "关键一步！刚剪出来的 '55' 带引号（是文字，不能和数字 60 比大小），必须用 float() 或 int() 脱掉引号变成真数字！",
        data: "转化后：score = 55.0（现在可以算平均分、比 < 60 了！）"
      },
      {
        title: "第5步：if score < 60 and parts[0].startswith('L'): print(line)",
        desc: "判断：55.0 < 60 成立，且 'Lily' 以 'L' 开头也成立 → 打印！全部行处理完后别忘 f1.close() 合上本子。",
        data: "控制台输出：Lily 19 55"
      }
    ];
    const fs = state.fileLessonStep % fileSteps.length;
    const curFile = fileSteps[fs];

    container.innerHTML = `
      <div class="lesson-hero">
        <h3>📂 零基础秒懂文件编程：就是「翻开记事本 → 一行行剪成小格子 → 算完合上本子」！</h3>
        <p style="font-size:0.9rem; color:#334155;">考题里的 <code class="inline-code">.txt</code> 文件其实就是一行一行的纯文字。Python 读它永远只做 3 个动作：<strong>① open 打开</strong> → <strong>② strip 去换行 + split 切开</strong> → <strong>③ close 关闭</strong>。</p>
        <div class="sim-stepper">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <strong>🔍 数据变形跟踪器：看一行文字怎么变成可计算的成绩</strong>
            <div style="display:flex; gap:6px;">
              ${fileSteps.map((_, idx) => `<button class="chip ${idx === fs ? "active" : ""}" onclick="state.fileLessonStep=${idx}; renderBootcamp();">第${idx + 1}步</button>`).join("")}
            </div>
          </div>
          <div class="mini-code" style="margin-bottom:8px;">${escapeHtml(curFile.title)}</div>
          <div style="font-size:0.88rem; color:#1e40af; font-weight:600; margin-bottom:6px;">${escapeHtml(curFile.desc)}</div>
          <div class="data-pill">📦 当前数据状态：${escapeHtml(curFile.data)}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>🏭 文件处理万能 5 步流水线（背完稳拿 15 分大题）</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="goBlankById('b_hw_file')">练：文件读写填空(7_4) →</button>
            <button class="btn btn-success btn-sm" onclick="switchTab('coding'); selectCoding(1);">练：模拟卷15题 →</button>
          </div>
        </div>
        <div class="anatomy-grid">
          <div class="anatomy-step">
            <div class="step-num">STEP 1 · 打开读取</div>
            <h4>注意路径 r"..." 与编码</h4>
            <p>Windows 路径防转义加 <code class="inline-code">r</code>，中文加 <code class="inline-code">encoding="utf-8"</code>。</p>
            <div class="mini-code">f1 = open(r"C:\\素材\\record.txt", "r", encoding="utf-8")
lines = f1.readlines()
f1.close()</div>
          </div>
          <div class="anatomy-step step-2">
            <div class="step-num">STEP 2 · 逐行清洗</div>
            <h4>去换行 + 跳空行</h4>
            <p>每行末尾都带着 <code class="inline-code">\\n</code>，必须先 <code class="inline-code">.strip()</code>。</p>
            <div class="mini-code">for line in lines:
    line = line.strip()
    if line == "":
        continue</div>
          </div>
          <div class="anatomy-step step-3">
            <div class="step-num">STEP 3 · 切出字段</div>
            <h4>统一分隔符再 split</h4>
            <p>空格分隔写 <code class="inline-code">split()</code>；逗号分隔写 <code class="inline-code">split(",")</code>。</p>
            <div class="mini-code"># 如有中文逗号先替换:
line = line.replace("，", ",")
parts = line.split(",")</div>
          </div>
          <div class="anatomy-step step-4">
            <div class="step-num">STEP 4 · 转类型计算</div>
            <h4>下标取值 + 转数字</h4>
            <p>split 出来的元素全都是字符串，比大小/算平均前必须转 <code class="inline-code">int()</code> 或 <code class="inline-code">float()</code>。</p>
            <div class="mini-code">name = parts[0]
score = float(parts[2])
total += score</div>
          </div>
          <div class="anatomy-step step-5">
            <div class="step-num">STEP 5 · 输出或写入</div>
            <h4>write() 自己加 \\n</h4>
            <p>要写新文件就开 <code class="inline-code">'w'</code>，结尾别忘了 <code class="inline-code">close()</code>。</p>
            <div class="mini-code">f2 = open("out.txt", "w", encoding="utf-8")
f2.write(str(res) + "\\n")
f2.close()</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">📖 三个读取方法 + 三种打开模式区分</div>
          <table class="styled-table">
            <thead><tr><th>方法 / 模式</th><th>含义与返回值类型</th><th>什么时候用？</th></tr></thead>
            <tbody>
              <tr><td><code class="inline-code">f.read()</code></td><td>返回<strong>整个文件的大字符串</strong></td><td>词频统计（一次全部 lower/replace）</td></tr>
              <tr><td><code class="inline-code">f.readline()</code></td><td>每次只读<strong>一行字符串</strong></td><td>文件很大、一行一行读时</td></tr>
              <tr><td><code class="inline-code">f.readlines()</code></td><td>返回<strong>列表</strong>（每行是一个元素）</td><td><strong>作业 7_1~7_4 最常用！</strong>配合 for 循环</td></tr>
              <tr><td><code class="inline-code">'r'</code> / <code class="inline-code">'w'</code> / <code class="inline-code">'a'</code></td><td>只读 / 覆盖写(清空旧内容) / 追加写(接在末尾)</td><td>模拟卷第 6 题原题考过 <code class="inline-code">'a'</code>！</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <div class="card-title">🎯 你的 4 次文件作业秒懂复盘</div>
          <ul class="point-list">
            <li><strong>7_1 统计各班人数：</strong><code class="inline-code">data = line.split(',')</code> 取出第3列 <code class="inline-code">banji = data[2]</code>，用字典计数器 <code class="inline-code">class_dict[banji] = class_dict.get(banji, 0) + 1</code>。</li>
            <li><strong>7_2 统计各年级人数：</strong>学号前两位代表年级，直接对第1列切片 <code class="inline-code">nianji = data[0][0:2]</code>。</li>
            <li><strong>7_3 成绩分段统计：</strong>先把第4列转整数 <code class="inline-code">score = int(data[3])</code>，再用 <code class="inline-code">if-elif-else</code> 从高到低判断归入哪个分数段。</li>
            <li><strong>7_4 追加写入新文件：</strong>打开 <code class="inline-code">f2 = open('studentinfo.txt', 'w', encoding='utf-8')</code>，循环里拼接 <code class="inline-code">f2.write(line + ',' + province + '\\n')</code>，最后 <code class="inline-code">f2.close()</code>。</li>
          </ul>
        </div>
      </div>
    `;
  } else if (state.bootcampTab === "func") {
    const funcExamples = [
      {
        label: "① 正常带 return 的函数（模拟卷13题）",
        code: "def convert(money, fx):\n    rate = {'usd': 6.38, 'euro': 8.27}\n    ans = round(money / rate[fx], 1)\n    return ans\n\nres = convert(100, 'euro')\nprint('结果是:', res)",
        trace: "1. 程序先跳过 def（只是造机器，不运行）\n2. 看到 convert(100, 'euro')，把 100 塞进 money，把 'euro' 塞进 fx\n3. 算出 100 / 8.27 = 12.1\n4. return 12.1 把值从机器出口吐出来，交给外面的 res\n5. 最终输出：结果是: 12.1"
      },
      {
        label: "② 忘记写 return 只写 print（常见大坑！）",
        code: "def bad_add(a, b):\n    print(a + b)   # 错把 print 当返回\n\nres = bad_add(3, 5)\nprint('res 收到的是:', res)",
        trace: "1. 函数里 print(3 + 5) 在屏幕上打印了 8\n2. 但函数没有写 return！机器出口空空如也\n3. 外面 res = bad_add(3, 5) 只能接到一个空值 None\n4. 最终第二行会输出：res 收到的是: None！"
      },
      {
        label: "③ 带 *args 可变参数（作业 8_3）",
        code: "def total_len(first, *others):\n    print('第一个:', first)\n    print('剩下的打包成元组:', others)\n\ntotal_len('香蕉', '草莓', '苹果')",
        trace: "1. '香蕉' 进入了普通口 first\n2. 后面多出来的 '草莓', '苹果' 被带星号的 *others 一网打尽\n3. 在函数里面，others 是一个元组：('草莓', '苹果')\n4. 你可以直接用 for f in others: 逐个遍历它们！"
      }
    ];
    const fnIdx = state.funcLessonStep % funcExamples.length;
    const curFn = funcExamples[fnIdx];

    container.innerHTML = `
      <div class="lesson-hero">
        <h3>🔧 零基础秒懂函数：把函数当成一台「自动奶茶机」</h3>
        <p style="font-size:0.9rem; color:#334155;">• <strong>def 机器名(投料口):</strong> —— 这是在“造机器”，写好放在那不会自己动，直到外面喊它的名字（调用）才启动！<br>• <strong>return 结果</strong> —— 这是“出杯口”，把做好的结果递给外面的变量（<code class="inline-code">res = 机器名(原料)</code>）。</p>
        <div class="sim-stepper">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <strong>⚙️ 交互追踪：点击切换 3 种函数写法看运行流程</strong>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${funcExamples.map((ex, idx) => `<button class="chip ${idx === fnIdx ? "active" : ""}" onclick="state.funcLessonStep=${idx}; renderBootcamp();">${escapeHtml(ex.label)}</button>`).join("")}
            </div>
          </div>
          <div class="grid-2">
            <div class="mini-code" style="font-size:0.83rem;">${escapeHtml(curFn.code)}</div>
            <div class="console-preview" style="margin:0; font-size:0.84rem; color:#0f172a;"><strong>▶ 执行轨迹：</strong>\n${escapeHtml(curFn.trace)}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>🔧 函数的“黑盒 3 件套” + 你作业 8_1~8_3 的 3 个进阶阶梯</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="goBlankById('b_hw_func')">练：作业8_3可变参数 →</button>
            <button class="btn btn-success btn-sm" onclick="goBlankById('b13')">练：模拟卷13题函数 →</button>
          </div>
        </div>
        <div class="anatomy-grid">
          <div class="anatomy-step">
            <div class="step-num">阶梯 1 · 作业 8_1</div>
            <h4>无参数，有返回值</h4>
            <p>机器里原料写死了（固定数苹果），只需调用 <code class="inline-code">countApple()</code> 吐出数字。</p>
            <div class="mini-code">def countApple():
    # ... 统计苹果 ...
    return cnt
n = countApple()</div>
          </div>
          <div class="anatomy-step step-2">
            <div class="step-num">阶梯 2 · 作业 8_2</div>
            <h4>1 个参数，有返回值</h4>
            <p>括号里的 <code class="inline-code">onefruit</code> 是“投料口占位符”，调用时传啥就统计啥。</p>
            <div class="mini-code">def countOne(onefruit):
    # ... 统计 onefruit ...
    return cnt
n = countOne("香蕉")</div>
          </div>
          <div class="anatomy-step step-3">
            <div class="step-num">阶梯 3 · 作业 8_3</div>
            <h4>不定数量参数 *args</h4>
            <p>加了 <code class="inline-code">*</code> 的形参，能把多传进来的参数打包成一个<strong>元组</strong>，用 for 遍历！</p>
            <div class="mini-code">def countSel(one, *others):
    total = get_cnt(one)
    for f in others:
        total += get_cnt(f)
    return total</div>
          </div>
          <div class="anatomy-step step-4">
            <div class="step-num">阶梯 4 · 模拟卷 13 题</div>
            <h4>多参数 + 接住返回值</h4>
            <p>看懂调用 <code class="inline-code">y = convert(rmb, type)</code>，就能反推出函数头和 return。</p>
            <div class="mini-code">def convert(money, fx):
    ex = round(money/rate[fx], 1)
    return ex
res = convert(100, 'euro')</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">🆚 最容易写错的两个对比</div>
          <div class="pitfall-item">
            <strong>1. <code class="inline-code">return</code> vs <code class="inline-code">print()</code>：</strong><br>
            • <code class="inline-code">print(x)</code> 只是在屏幕上亮一下，外面用 <code class="inline-code">a = func()</code> 接到的是空值 <code class="inline-code">None</code>！<br>
            • 只要题目说“函数返回结果”或外面写了 <code class="inline-code">res = func(...)</code>，函数结尾必须写 <code class="inline-code">return ...</code>。
          </div>
          <div class="pitfall-item">
            <strong>2. 什么时候必须写 <code class="inline-code">global 变量名</code>？</strong><br>
            • 如果函数里只是<strong>读取</strong>外面的列表/字典（如 <code class="inline-code">fruits</code>、<code class="inline-code">prices</code>），<strong>不用写 global</strong>。<br>
            • 如果函数里要给外面的整数/字符串<strong>重新赋值（比如 <code class="inline-code">total = 0</code> 或 <code class="inline-code">total += 1</code>）</strong>，第一行必须写 <code class="inline-code">global total</code>！（就像你作业 <code class="inline-code">10_3.py</code> 里的 <code class="inline-code">ok()</code>）
          </div>
        </div>
        <div class="card">
          <div class="card-title">📌 考试高频函数语法 4 条记住</div>
          <ul class="point-list">
            <li><strong>多返回值：</strong><code class="inline-code">return a, b</code> 会自动打包成一个<strong>元组</strong> <code class="inline-code">(a, b)</code> 返回（模拟卷第 7 题原题）。</li>
            <li><strong>默认参数：</strong><code class="inline-code">def f(x, y=10):</code> 默认参数必须放在必需参数的<strong>右边</strong>。</li>
            <li><strong>匿名函数：</strong><code class="inline-code">lambda x: x[1]</code> 常用于排序 <code class="inline-code">sort(key=lambda x: x[1], reverse=True)</code> 和 GUI 按钮传参 <code class="inline-code">command=lambda: calc(1)</code>。</li>
            <li><strong>形参名不用纠结：</strong>函数定义里的形参名（如 <code class="inline-code">money</code>）和外面调用时的实参名（如 <code class="inline-code">rmb</code>）可以不一样，按位置一一对应传值！</li>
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
  const cats = ["全部", "字符串", "列表字典", "内置随机", "文件读写", "Tkinter GUI"];
  const masteredCount = EXAM_DATA.methodDrills.filter(x => state.masteredMethods.includes(x.id)).length;
  const isMastered = state.masteredMethods.includes(d.id);

  container.innerHTML = `
    <div class="card">
      <div class="card-title">
        <span>🧠 方法 & 函数「看场景默写」训练</span>
        <span class="tag tag-green">已记住 ${masteredCount} / ${EXAM_DATA.methodDrills.length} 个</span>
      </div>
      <div class="filter-bar">
        ${cats.map(c => `<button class="chip ${state.methodCat === c ? "active" : ""}" onclick="setMethodCat('${c}')">${c}</button>`).join("")}
      </div>

      <div class="drill-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <span class="tag tag-purple">${escapeHtml(d.cat)}</span>
            ${isMastered ? '<span class="tag tag-green">✅ 已掌握</span>' : ''}
          </div>
          <span style="font-size:0.84rem; color:var(--text-muted);">第 <strong>${state.methodIndex + 1}</strong> / ${list.length} 题</span>
        </div>
        <div class="drill-prompt">${escapeHtml(d.scene)}</div>
        <div class="drill-context">${escapeHtml(d.context)}</div>

        <div class="drill-input-row">
          <input type="text" id="method-drill-input" class="drill-input" placeholder="输入方法名或函数名（如 strip / get / config）..." autocomplete="off" spellcheck="false" onkeydown="if(event.key==='Enter') checkMethodDrill()" />
          <button class="btn btn-primary" onclick="checkMethodDrill()">✅ 核对</button>
          <button class="btn" onclick="showMethodHint()">💡 提示</button>
          <button class="btn btn-success" onclick="revealMethodAnswer()">👁️ 看答案</button>
        </div>

        <div id="method-drill-feedback" style="margin-top:12px;"></div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div style="display:flex; gap:8px;">
          <button class="btn" onclick="prevMethodDrill()" ${state.methodIndex === 0 ? "disabled" : ""}>← 上一个</button>
          <button class="btn btn-primary" onclick="nextMethodDrill()" ${state.methodIndex === list.length - 1 ? "disabled" : ""}>下一个 →</button>
        </div>
        <button class="btn btn-sm" onclick="resetMethodMastery()">重置默写进度</button>
      </div>
    </div>

    <div class="card">
      <div class="card-title"><span>📋 考前 3 分钟「高频方法口袋速查表」</span><span class="mnemonic-badge">忘词了随时抬头看</span></div>
      <div class="cheat-grid-3">
        ${["字符串", "列表字典", "内置随机", "文件读写", "Tkinter GUI"].map(cat => {
          const items = EXAM_DATA.methodDrills.filter(x => x.cat === cat);
          return `
            <div class="chapter-card">
              <h3><span>${cat}</span><span class="tag tag-blue">${items.length} 个</span></h3>
              <ul class="point-list">
                ${items.map(it => `<li><code class="inline-code">${escapeHtml(it.answers[0])}</code>：${escapeHtml(it.scene)}</li>`).join("")}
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
    fb.innerHTML = `<div class="alert alert-success">🎉 记住了！<strong>${escapeHtml(d.answers[0])}</strong> — ${escapeHtml(d.note)}</div>`;
  } else {
    inp.classList.add("wrong");
    fb.innerHTML = `<div class="alert alert-warning">❌ 再想想！${escapeHtml(d.hint)}（或者点「看答案」记一下）</div>`;
  }
}

function showMethodHint() {
  const d = getFilteredMethodDrills()[state.methodIndex];
  document.getElementById("method-drill-feedback").innerHTML = `<div class="alert alert-info">💡 记忆线索：${escapeHtml(d.hint)}</div>`;
}

function revealMethodAnswer() {
  const d = getFilteredMethodDrills()[state.methodIndex];
  const inp = document.getElementById("method-drill-input");
  inp.value = d.answers[0];
  inp.classList.remove("wrong");
  inp.classList.add("correct");
  document.getElementById("method-drill-feedback").innerHTML = `<div class="alert alert-info">👁️ 标准答案：<strong>${escapeHtml(d.answers[0])}</strong><br>${escapeHtml(d.note)}</div>`;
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
