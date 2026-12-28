// ==================== 纯前端 Python + 虚拟文件 + 虚拟 Tkinter 模拟引擎 ====================
// 100% 离线运行在浏览器内存中，不会读写或执行用户本机任何文件

const PySimulator = (() => {
  // 默认虚拟磁盘文件
  const DEFAULT_VFS = {
    "record.txt": [
      "Tom 22 88",
      "Larry 21 98",
      "Terry 18 72",
      "Bob 23 95",
      "Lily 19 55",
      "Lucas 20 59",
      "Kate 24 89",
      "Linda 17 78",
      "Jhon 19 92"
    ].join("\n"),
    "score.txt": [
      "340001,88,92,85",
      "340002,70,75,80",
      "340003,90,88,95",
      "340004,55,60,65"
    ].join("\n"),
    "newscore.txt": [
      "130120135,臧某某,物理1301,52",
      "140160226,米某某某,统计1402,63",
      "140410317,李某,生物材料1401,55",
      "140800306,朱某某,机械1403,87"
    ].join("\n"),
    "scores.txt": [
      "学号 平时成绩 期末成绩",
      "10153450101 72 96",
      "10153450102 68 88",
      "10153450103 63 63",
      "10153450104 95 64",
      "10153450105 89 88",
      "10153450106 77 87",
      "10153450107 67 64",
      "10153450108 44 99",
      "10153450109 82 73",
      "10153450110 79 78",
      "10153450111 96 88",
      "10153450112 63 66",
      "10153450113 87 77",
      "10153450114 97 99",
      "10153450115 84 90",
      "10153450116 78 82",
      "10153450117 67 63",
      "10153450118 76 88",
      "10153450119 91 89",
      "10153450120 90 88"
    ].join("\n"),
    "fruit.txt": [
      "水果名称,销售数量,单价",
      "苹果,500,8.5",
      "芒果,300,10",
      "香蕉,1000,4",
      "火龙果,200,7",
      "草莓,800,20"
    ].join("\n"),
    "fruit_sales.txt": [
      "水果名称,销售数量,单价",
      "苹果,500,8.5",
      "芒果,300,10",
      "香蕉,1000,4",
      "火龙果,200,7",
      "草莓,800,20"
    ].join("\n"),
    "scores_raw.txt": [
      "姓名,平时成绩,期末成绩",
      "张晓华,80,90",
      "肖萍,95,99",
      "王娜拉,60,79",
      "张佳,90,86",
      "刘晓虎,85,90",
      "刘智,94,99",
      "张灵灵,95,99",
      "杨柳,95,99",
      "赵嘉,95,99"
    ].join("\n")
  };

  class BreakSignal {}
  class ContinueSignal {}
  class ReturnSignal {
    constructor(val) { this.value = val; }
  }

  function isPyTuple(v) {
    return v && typeof v === "object" && v.__isTuple === true;
  }
  function makeTuple(arr) {
    const t = [...arr];
    t.__isTuple = true;
    return t;
  }

  function pyBool(v) {
    if (v === null || v === undefined || v === false || v === 0 || v === "") return false;
    if (Array.isArray(v)) return v.length > 0;
    if (v instanceof Set) return v.size > 0;
    if (typeof v === "object") return Object.keys(v).length > 0;
    return true;
  }

  function pyStr(v) {
    if (v === null || v === undefined) return "None";
    if (v === true) return "True";
    if (v === false) return "False";
    if (isPyTuple(v)) {
      if (v.length === 1) return `(${reprPy(v[0])},)`;
      return `(${v.map(reprPy).join(", ")})`;
    }
    if (Array.isArray(v)) return `[${v.map(reprPy).join(", ")}]`;
    if (v instanceof Set) return v.size ? `{${[...v].map(reprPy).join(", ")}}` : "set()";
    if (typeof v === "object") {
      if (v.__tkType) return `<tkinter.${v.__tkType}>`;
      const entries = Object.entries(v).map(([k, val]) => `${reprPy(k)}: ${reprPy(val)}`);
      return `{${entries.join(", ")}}`;
    }
    return String(v);
  }

  function reprPy(v) {
    if (typeof v === "string") return `'${v}'`;
    return pyStr(v);
  }

  // 剥离行尾注释（忽略字符串内的 #）
  function stripComment(line) {
    let quote = null;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (quote) {
        if (ch === "\\") { i++; continue; }
        if (ch === quote) quote = null;
      } else {
        if (ch === "'" || ch === '"') quote = ch;
        else if (ch === "#") return line.slice(0, i);
      }
    }
    return line;
  }

  // 统计未闭合括号深度
  function bracketDelta(line) {
    let delta = 0;
    let quote = null;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (quote) {
        if (ch === "\\") { i++; continue; }
        if (ch === quote) quote = null;
      } else {
        if (ch === "'" || ch === '"') quote = ch;
        else if ("([{".includes(ch)) delta++;
        else if (")]}".includes(ch)) delta--;
      }
    }
    return delta;
  }

  // 预处理源码 -> [{ lineNo, indent, text }]
  function preprocessLines(code) {
    const rawLines = code.replace(/\r\n/g, "\n").split("\n");
    const result = [];
    let buf = "";
    let bufLineNo = 0;
    let bufIndent = 0;
    let depth = 0;
    let contBackslash = false;

    for (let idx = 0; idx < rawLines.length; idx++) {
      const cleaned = stripComment(rawLines[idx]);
      const trimmedRight = cleaned.trimEnd();
      const endsWithBackslash = trimmedRight.endsWith("\\");
      const content = endsWithBackslash ? trimmedRight.slice(0, -1).trimEnd() : cleaned;

      if (depth === 0 && !contBackslash) {
        if (!content.trim()) continue;
        const indentMatch = content.match(/^(\s*)/);
        bufIndent = indentMatch ? indentMatch[1].replace(/\t/g, "    ").length : 0;
        bufLineNo = idx + 1;
        buf = content.trim();
        depth = bracketDelta(buf);
        contBackslash = endsWithBackslash;
        if (depth <= 0 && !contBackslash) {
          result.push({ lineNo: bufLineNo, indent: bufIndent, text: buf });
          buf = "";
          depth = 0;
        }
      } else {
        buf += " " + content.trim();
        depth += bracketDelta(content);
        contBackslash = endsWithBackslash;
        if (depth <= 0 && !contBackslash) {
          result.push({ lineNo: bufLineNo, indent: bufIndent, text: buf });
          buf = "";
          depth = 0;
        }
      }
    }
    if (buf) {
      result.push({ lineNo: bufLineNo, indent: bufIndent, text: buf });
    }
    return result;
  }

  // 按顶层缩进把扁平语句组装成代码块树
  function parseBlock(lines, startIdx, baseIndent) {
    const stmts = [];
    let i = startIdx;
    while (i < lines.length) {
      const cur = lines[i];
      if (cur.indent < baseIndent) break;
      if (cur.indent > baseIndent) {
        throw new Error(`第 ${cur.lineNo} 行：缩进不对齐（多了不必要的空格）`);
      }

      const txt = cur.text;
      // 检查是否块语句头部
      if (
        (txt.startsWith("def ") || txt.startsWith("if ") || txt.startsWith("elif ") ||
         txt === "else:" || txt.startsWith("for ") || txt.startsWith("while ") ||
         txt.startsWith("with ") || txt === "try:" || txt === "except:" || txt.startsWith("except ")) &&
        txt.endsWith(":")
      ) {
        i++;
        if (i >= lines.length || lines[i].indent <= baseIndent) {
          throw new Error(`第 ${cur.lineNo} 行：“${txt}” 下面缺少缩进语句块`);
        }
        const childIndent = lines[i].indent;
        const bodyRes = parseBlock(lines, i, childIndent);
        stmts.push({ lineNo: cur.lineNo, text: txt, body: bodyRes.stmts });
        i = bodyRes.nextIdx;
      } else {
        // 支持单行冒号语句 e.g. if not line: continue
        const singleLineColon = txt.match(/^(if\s+.+?):\s*(.+)$/);
        if (singleLineColon && !txt.endsWith(":")) {
          stmts.push({
            lineNo: cur.lineNo,
            text: singleLineColon[1] + ":",
            body: [{ lineNo: cur.lineNo, text: singleLineColon[2], body: null }]
          });
          i++;
        } else {
          stmts.push({ lineNo: cur.lineNo, text: txt, body: null });
          i++;
        }
      }
    }
    return { stmts, nextIdx: i };
  }

  // 词法分析（表达式级别）
  function tokenize(expr) {
    const tokens = [];
    let i = 0;
    const len = expr.length;
    const keywords = new Set(["and", "or", "not", "in", "is", "if", "else", "True", "False", "None", "lambda"]);

    while (i < len) {
      const ch = expr[i];
      if (/\s/.test(ch)) { i++; continue; }

      // 字符串（支持 r"...", f"...", rf"..."）
      let prefix = "";
      if ((ch === "r" || ch === "R" || ch === "f" || ch === "F") && (expr[i + 1] === "'" || expr[i + 1] === '"')) {
        prefix = ch.toLowerCase();
        i++;
      }
      const q = expr[i];
      if (q === "'" || q === '"') {
        i++;
        let str = "";
        while (i < len && expr[i] !== q) {
          if (expr[i] === "\\" && i + 1 < len) {
            if (prefix === "r") {
              str += "\\" + expr[i + 1];
              i += 2;
            } else {
              const esc = expr[i + 1];
              if (esc === "n") str += "\n";
              else if (esc === "t") str += "\t";
              else if (esc === "\\") str += "\\";
              else if (esc === "'") str += "'";
              else if (esc === '"') str += '"';
              else str += "\\" + esc;
              i += 2;
            }
          } else {
            str += expr[i++];
          }
        }
        if (i >= len) throw new Error("字符串引号未闭合");
        i++;
        tokens.push({ type: prefix === "f" ? "FSTRING" : "STRING", value: str });
        continue;
      }

      // 数字
      if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(expr[i + 1] || ""))) {
        let numStr = "";
        while (i < len && /[0-9.]/.test(expr[i])) numStr += expr[i++];
        tokens.push({ type: "NUMBER", value: numStr.includes(".") ? parseFloat(numStr) : parseInt(numStr, 10) });
        continue;
      }

      // 标识符或关键字
      if (/[a-zA-Z_\u4e00-\u9fa5]/.test(ch)) {
        let id = "";
        while (i < len && /[a-zA-Z0-9_\u4e00-\u9fa5]/.test(expr[i])) id += expr[i++];
        if (keywords.has(id)) tokens.push({ type: "KW", value: id });
        else tokens.push({ type: "IDENT", value: id });
        continue;
      }

      // 多字符运算符
      const two = expr.slice(i, i + 2);
      if (["==", "!=", "<=", ">=", "//", "**"].includes(two)) {
        tokens.push({ type: "OP", value: two });
        i += 2;
        continue;
      }

      // 单字符符号
      if ("+-*/%<>=()[]{},.:".includes(ch)) {
        tokens.push({ type: "OP", value: ch });
        i++;
        continue;
      }

      throw new Error(`无法识别的字符: ${ch}`);
    }
    return tokens;
  }

  // 按格式控制符格式化值
  function formatWithSpec(val, spec) {
    if (!spec) return pyStr(val);
    let align = "";
    let fill = " ";
    let idx = 0;

    if (spec.length >= 2 && "<>^".includes(spec[1])) {
      fill = spec[0];
      align = spec[1];
      idx = 2;
    } else if ("<>^".includes(spec[0])) {
      align = spec[0];
      idx = 1;
    }

    const rest = spec.slice(idx);
    const m = rest.match(/^(\d*)(?:\.(\d+))?([dfs%])?$/);
    let out = "";
    if (m) {
      const width = m[1] ? parseInt(m[1], 10) : 0;
      const prec = m[2] !== undefined ? parseInt(m[2], 10) : null;
      const type = m[3] || "";
      if (type === "f" && typeof val === "number") {
        out = val.toFixed(prec !== null ? prec : 6);
      } else if (type === "d" && typeof val === "number") {
        out = String(Math.trunc(val));
      } else if (type === "%" && typeof val === "number") {
        out = (val * 100).toFixed(prec !== null ? prec : 6) + "%";
      } else {
        out = pyStr(val);
      }
      if (width > out.length) {
        const pad = fill.repeat(width - out.length);
        if (align === "<") out = out + pad;
        else if (align === "^") {
          const left = Math.floor(pad.length / 2);
          out = fill.repeat(left) + out + fill.repeat(pad.length - left);
        } else {
          // 默认数字右对齐，字符串左对齐
          if (!align && typeof val === "string") out = out + pad;
          else out = pad + out;
        }
      }
      return out;
    }
    return pyStr(val);
  }

  function applyStrFormat(tpl, posArgs, kwArgs) {
    let autoIdx = 0;
    return tpl.replace(/\{([^}]*)\}/g, (_, inner) => {
      const parts = inner.split(":");
      const key = parts[0].trim();
      const spec = parts[1] || "";
      let val;
      if (key === "") val = posArgs[autoIdx++];
      else if (/^\d+$/.test(key)) val = posArgs[parseInt(key, 10)];
      else val = kwArgs[key];
      return formatWithSpec(val, spec);
    });
  }

  // 创建一次模拟执行上下文
  function createRuntime(userFiles = {}) {
    const vfs = { ...DEFAULT_VFS, ...userFiles };
    const vfsOut = {};
    const outputs = [];
    const warnings = [];
    let tkApp = null;
    let activeKw = {};
    function consumeKw() {
      const k = activeKw;
      activeKw = {};
      return k;
    }

    function normPath(p) {
      const s = String(p).replace(/\\/g, "/");
      const seg = s.split("/").pop();
      return seg || s;
    }

    const globalScope = {
      __isGlobal: true,
      // Tkinter 常量
      END: "END",
      E: "e",
      W: "w",
      N: "n",
      S: "s",
      LEFT: "left",
      RIGHT: "right",
      CENTER: "center",
      // 内置函数
      print: (...args) => {
        const kw = consumeKw();
        const sep = kw.sep !== undefined ? kw.sep : " ";
        const end = kw.end !== undefined ? kw.end : "\n";
        outputs.push(args.map(pyStr).join(sep) + end);
        return null;
      },
      int: (x) => {
        const n = parseInt(x, 10);
        if (isNaN(n)) throw new Error(`int() 无法将 "${x}" 转换为整数`);
        return n;
      },
      float: (x) => {
        const n = parseFloat(x);
        if (isNaN(n)) throw new Error(`float() 无法将 "${x}" 转换为小数`);
        return n;
      },
      eval: (x) => {
        const s = String(x).trim();
        if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return Number(s);
        return evalExpr(s, globalScope);
      },
      str: (x) => pyStr(x),
      len: (x) => {
        if (typeof x === "string" || Array.isArray(x)) return x.length;
        if (x instanceof Set) return x.size;
        if (x && typeof x === "object") return Object.keys(x).length;
        throw new Error("len() 参数不支持求长度");
      },
      round: (num, digits = 0) => {
        const factor = Math.pow(10, digits);
        return Math.round(num * factor) / factor;
      },
      abs: (x) => Math.abs(x),
      sum: (arr) => arr.reduce((a, b) => a + b, 0),
      min: (arr) => Array.isArray(arr) ? Math.min(...arr) : arr,
      max: (arr) => Array.isArray(arr) ? Math.max(...arr) : arr,
      ord: (ch) => String(ch).charCodeAt(0),
      chr: (code) => String.fromCharCode(code),
      range: (a, b, step = 1) => {
        let start = 0, end = a;
        if (b !== undefined) { start = a; end = b; }
        const res = [];
        if (step > 0) for (let k = start; k < end; k += step) res.push(k);
        else if (step < 0) for (let k = start; k > end; k += step) res.push(k);
        return res;
      },
      list: (x) => x === undefined ? [] : [...x],
      set: (x) => x === undefined ? new Set() : new Set(x),
      sorted: (arr, ...rest) => {
        const kw = consumeKw();
        const copy = [...arr];
        copy.sort((a, b) => {
          const ka = kw.key ? kw.key(a) : a;
          const kb = kw.key ? kw.key(b) : b;
          return ka < kb ? -1 : ka > kb ? 1 : 0;
        });
        if (kw.reverse) copy.reverse();
        return copy;
      },
      input: (promptText = "") => {
        if (promptText) outputs.push(String(promptText));
        return "";
      },
      open: (filePath, mode = "r") => {
        const name = normPath(filePath);
        const m = String(mode).replace("t", "");
        if (m === "r") {
          const content = vfs[name];
          if (content === undefined) {
            throw new Error(`找不到虚拟文件 "${filePath}"（本关卡提供：${Object.keys(vfs).join(", ")}）`);
          }
          const linesWithNl = content.split("\n").map((ln, i, arr) => i < arr.length - 1 ? ln + "\n" : ln);
          let cursor = 0;
          return {
            __isFile: true,
            __lines: linesWithNl,
            read: () => {
              const rest = linesWithNl.slice(cursor).join("");
              cursor = linesWithNl.length;
              return rest;
            },
            readline: () => (cursor < linesWithNl.length ? linesWithNl[cursor++] : ""),
            readlines: () => {
              const rest = linesWithNl.slice(cursor);
              cursor = linesWithNl.length;
              return rest;
            },
            write: () => { throw new Error("只读模式 'r' 打开的文件不能调用 write()！"); },
            close: () => { return null; }
          };
        } else if (m === "w" || m === "a") {
          if (m === "w" || vfsOut[name] === undefined) {
            vfsOut[name] = m === "a" && vfs[name] ? vfs[name] : "";
          }
          return {
            __isFile: true,
            write: (s) => { vfsOut[name] += String(s); return String(s).length; },
            close: () => { vfs[name] = vfsOut[name]; return null; }
          };
        }
        throw new Error(`暂不支持的文件模式: ${mode}`);
      },
      random: {
        random: () => Math.random(),
        randint: (a, b) => Math.floor(Math.random() * (b - a + 1)) + a,
        choice: (arr) => arr[Math.floor(Math.random() * arr.length)]
      },
      math: {
        sqrt: (x) => Math.sqrt(x),
        pow: (x, y) => Math.pow(x, y),
        ceil: (x) => Math.ceil(x),
        floor: (x) => Math.floor(x),
        fabs: (x) => Math.abs(x),
        pi: Math.PI
      }
    };

    // 初始化虚拟 Tkinter 类厂
    function ensureTk() {
      if (!tkApp) {
        tkApp = {
          title: "tk",
          geometry: "",
          widgets: [],
          vars: [],
          mainloopCalled: false,
          packUsedInRoot: false,
          gridUsedInRoot: false
        };
      }
      return tkApp;
    }

    function createTkVar(defaultVal) {
      const app = ensureTk();
      const v = {
        __tkVar: true,
        value: defaultVal,
        listeners: [],
        get: () => v.value,
        set: (nv) => { v.value = nv; v.listeners.forEach(fn => fn(nv)); }
      };
      app.vars.push(v);
      return v;
    }

    function makeWidget(type, args, kw) {
      const app = ensureTk();
      const parent = args[0] || null;
      const w = {
        __tkType: type,
        id: "tkw_" + (app.widgets.length + 1),
        parent,
        props: { ...kw },
        layout: null,
        layoutOpts: {},
        textBuffer: "",
        entryValue: "",
        domSync: null,
        pack: (...pArgs) => {
          const pKw = consumeKw();
          if (!parent || parent.__tkType === "Tk") app.packUsedInRoot = true;
          if (app.packUsedInRoot && app.gridUsedInRoot && (!parent || parent.__tkType === "Tk")) {
            warnings.push("警告：主窗体 root 中混合使用了 pack() 和 grid()，真实 Python 运行会报错。");
          }
          w.layout = "pack";
          w.layoutOpts = pKw;
          return null;
        },
        grid: (...gArgs) => {
          const gKw = consumeKw();
          if (!parent || parent.__tkType === "Tk") app.gridUsedInRoot = true;
          if (app.packUsedInRoot && app.gridUsedInRoot && (!parent || parent.__tkType === "Tk")) {
            warnings.push("警告：主窗体 root 中混合使用了 pack() 和 grid()，真实 Python 运行会报错。");
          }
          w.layout = "grid";
          w.layoutOpts = gKw;
          return null;
        },
        place: () => { w.layout = "place"; return null; },
        configure: (...cArgs) => {
          const cKw = consumeKw();
          Object.assign(w.props, cKw);
          if (w.domSync) w.domSync();
          return null;
        },
        config: (...cArgs) => w.configure(...cArgs),
        get: () => {
          if (type === "Entry") return w.entryValue;
          if (type === "Text") return w.textBuffer;
          return "";
        },
        delete: (s, e) => {
          if (type === "Entry") w.entryValue = "";
          if (type === "Text") w.textBuffer = "";
          if (w.domSync) w.domSync();
          return null;
        },
        insert: (pos, txt) => {
          if (type === "Entry") w.entryValue += String(txt);
          if (type === "Text") w.textBuffer += String(txt);
          if (w.domSync) w.domSync();
          return null;
        },
        see: () => null
      };

      if (type === "Button" && "command" in kw && kw.command === null) {
        warnings.push("检测到 Button 的 command=函数() 似乎加了括号，会导致函数提前执行且返回 None。请去掉括号写成 command=函数名。");
      }

      app.widgets.push(w);
      return w;
    }

    globalScope.Tk = () => {
      const app = ensureTk();
      return {
        __tkType: "Tk",
        title: (t) => { app.title = String(t); return null; },
        geometry: (g) => { app.geometry = String(g); return null; },
        mainloop: () => { app.mainloopCalled = true; return null; }
      };
    };
    globalScope.StringVar = (...args) => {
      const kw = consumeKw();
      return createTkVar(kw.value !== undefined ? kw.value : "");
    };
    globalScope.IntVar = (...args) => {
      const kw = consumeKw();
      return createTkVar(kw.value !== undefined ? kw.value : 0);
    };
    for (const cls of ["Label", "Entry", "Button", "Radiobutton", "Checkbutton", "Text", "Frame"]) {
      globalScope[cls] = (...args) => makeWidget(cls, args, consumeKw());
    }
    const tkModule = {
      Tk: globalScope.Tk,
      StringVar: globalScope.StringVar,
      IntVar: globalScope.IntVar,
      Label: globalScope.Label,
      Entry: globalScope.Entry,
      Button: globalScope.Button,
      Radiobutton: globalScope.Radiobutton,
      Checkbutton: globalScope.Checkbutton,
      Text: globalScope.Text,
      Frame: globalScope.Frame,
      END: "end"
    };
    globalScope.END = "end";

    // 表达式求值器
    function evalExpr(exprStr, scope) {
      const tokens = tokenize(exprStr);
      let pos = 0;

      function peek(offset = 0) { return tokens[pos + offset]; }
      function consume() { return tokens[pos++]; }
      function match(type, value) {
        const t = peek();
        if (t && t.type === type && (value === undefined || t.value === value)) {
          pos++;
          return t;
        }
        return null;
      }

      function parseExpr() {
        // lambda 支持
        if (match("KW", "lambda")) {
          const params = [];
          while (peek() && !(peek().type === "OP" && peek().value === ":")) {
            const id = consume();
            if (id.type === "IDENT") params.push(id.value);
            match("OP", ",");
          }
          if (!match("OP", ":")) throw new Error("lambda 语法缺少冒号 :");
          // 收集剩余 token 字符串或直接记录起始位置
          const bodyTokens = tokens.slice(pos);
          pos = tokens.length;
          return (...callArgs) => {
            const localScope = { __parent: scope };
            params.forEach((p, idx) => { localScope[p] = callArgs[idx]; });
            return evalTokens(bodyTokens, localScope);
          };
        }

        const val = parseOr();
        // 三元表达式: A if cond else B
        if (match("KW", "if")) {
          const cond = parseOr();
          if (!match("KW", "else")) throw new Error("三元表达式缺少 else");
          const alt = parseExpr();
          return pyBool(cond) ? val : alt;
        }
        return val;
      }

      function parseOr() {
        let left = parseAnd();
        while (match("KW", "or")) {
          const right = parseAnd();
          left = pyBool(left) ? left : right;
        }
        return left;
      }

      function parseAnd() {
        let left = parseNot();
        while (match("KW", "and")) {
          const right = parseNot();
          left = pyBool(left) ? right : left;
        }
        return left;
      }

      function parseNot() {
        if (match("KW", "not")) return !pyBool(parseNot());
        return parseCompare();
      }

      function parseCompare() {
        let left = parseAddSub();
        const cmpOps = ["==", "!=", "<", "<=", ">", ">="];
        let ok = true;
        let hasCmp = false;

        while (peek()) {
          const t = peek();
          if (t.type === "OP" && cmpOps.includes(t.value)) {
            hasCmp = true;
            consume();
            const right = parseAddSub();
            let res = false;
            if (t.value === "==") res = left === right;
            else if (t.value === "!=") res = left !== right;
            else if (t.value === "<") res = left < right;
            else if (t.value === "<=") res = left <= right;
            else if (t.value === ">") res = left > right;
            else if (t.value === ">=") res = left >= right;
            ok = ok && res;
            left = right;
          } else if (t.type === "KW" && t.value === "in") {
            hasCmp = true;
            consume();
            const right = parseAddSub();
            const res = checkIn(left, right);
            ok = ok && res;
            left = right;
          } else if (t.type === "KW" && t.value === "not" && peek(1) && peek(1).type === "KW" && peek(1).value === "in") {
            hasCmp = true;
            consume(); consume();
            const right = parseAddSub();
            const res = !checkIn(left, right);
            ok = ok && res;
            left = right;
          } else {
            break;
          }
        }
        return hasCmp ? ok : left;
      }

      function checkIn(item, container) {
        if (typeof container === "string") return container.includes(String(item));
        if (Array.isArray(container)) return container.includes(item);
        if (container instanceof Set) return container.has(item);
        if (container && typeof container === "object") return String(item) in container;
        return false;
      }

      function parseAddSub() {
        let left = parseMulDiv();
        while (peek() && peek().type === "OP" && (peek().value === "+" || peek().value === "-")) {
          const op = consume().value;
          const right = parseMulDiv();
          if (op === "+") {
            if (Array.isArray(left) && Array.isArray(right)) left = [...left, ...right];
            else left = left + right;
          } else {
            left = left - right;
          }
        }
        return left;
      }

      function parseMulDiv() {
        let left = parseUnary();
        while (peek() && peek().type === "OP" && ["*", "/", "//", "%"].includes(peek().value)) {
          const op = consume().value;
          const right = parseUnary();
          if (op === "*") {
            if (typeof left === "string" && typeof right === "number") left = left.repeat(right);
            else if (Array.isArray(left) && typeof right === "number") {
              const out = [];
              for (let k = 0; k < right; k++) out.push(...left);
              left = out;
            } else left = left * right;
          } else if (op === "/") {
            if (right === 0) throw new Error("除数不能为 0");
            left = left / right;
          } else if (op === "//") {
            if (right === 0) throw new Error("除数不能为 0");
            left = Math.floor(left / right);
          } else if (op === "%") {
            left = ((left % right) + right) % right;
          }
        }
        return left;
      }

      function parseUnary() {
        if (match("OP", "-")) return -parseUnary();
        if (match("OP", "+")) return +parseUnary();
        return parsePow();
      }

      function parsePow() {
        let base = parsePostfix();
        if (match("OP", "**")) {
          const exp = parseUnary();
          return Math.pow(base, exp);
        }
        return base;
      }

      function parsePostfix() {
        let obj = parsePrimary();
        while (peek()) {
          if (match("OP", ".")) {
            const attrTok = consume();
            if (!attrTok || attrTok.type !== "IDENT") throw new Error("点号 . 后面缺少属性或方法名");
            obj = getMember(obj, attrTok.value);
          } else if (match("OP", "(")) {
            const posArgs = [];
            const kwArgs = {};
            while (peek() && !(peek().type === "OP" && peek().value === ")")) {
              // 检查是否是关键字参数 key=val
              if (peek().type === "IDENT" && peek(1) && peek(1).type === "OP" && peek(1).value === "=") {
                const k = consume().value;
                consume(); // =
                kwArgs[k] = parseExpr();
              } else {
                posArgs.push(parseExpr());
              }
              if (!match("OP", ",")) break;
            }
            if (!match("OP", ")")) throw new Error("函数调用缺少右括号 )");
            if (typeof obj !== "function") {
              throw new Error(`对象不可调用（不是函数或方法）`);
            }
            activeKw = kwArgs;
            obj = obj(...posArgs);
            activeKw = {};
          } else if (match("OP", "[")) {
            // 索引或切片
            let start = null, end = null, isSlice = false;
            if (match("OP", ":")) {
              isSlice = true;
              if (!(peek() && peek().type === "OP" && peek().value === "]")) end = parseExpr();
            } else {
              start = parseExpr();
              if (match("OP", ":")) {
                isSlice = true;
                if (!(peek() && peek().type === "OP" && peek().value === "]")) end = parseExpr();
              }
            }
            if (!match("OP", "]")) throw new Error("下标访问缺少右方括号 ]");
            if (isSlice) {
              const s = start === null ? 0 : (start < 0 ? obj.length + start : start);
              const e = end === null ? obj.length : (end < 0 ? obj.length + end : end);
              obj = obj.slice(s, e);
            } else {
              if (typeof obj === "string" || Array.isArray(obj)) {
                const idx = start < 0 ? obj.length + start : start;
                if (idx < 0 || idx >= obj.length) throw new Error(`下标越界: 索引 ${start} 超出范围`);
                obj = obj[idx];
              } else if (obj && typeof obj === "object") {
                if (!(start in obj)) throw new Error(`字典中不存在键: ${reprPy(start)}`);
                obj = obj[start];
              }
            }
          } else {
            break;
          }
        }
        return obj;
      }

      function parsePrimary() {
        const t = peek();
        if (!t) throw new Error("表达式意外结束");

        if (match("NUMBER")) return t.value;
        if (match("STRING")) return t.value;
        if (match("FSTRING")) {
          return t.value.replace(/\{([^}]+)\}/g, (_, inner) => {
            const parts = inner.split(":");
            const val = evalExpr(parts[0], scope);
            return formatWithSpec(val, parts[1] || "");
          });
        }
        if (match("KW", "True")) return true;
        if (match("KW", "False")) return false;
        if (match("KW", "None")) return null;

        if (match("IDENT")) {
          return lookupVar(t.value, scope);
        }

        // 括号或元组
        if (match("OP", "(")) {
          if (match("OP", ")")) return makeTuple([]);
          const first = parseExpr();
          if (match("OP", ",")) {
            const items = [first];
            while (peek() && !(peek().type === "OP" && peek().value === ")")) {
              items.push(parseExpr());
              if (!match("OP", ",")) break;
            }
            if (!match("OP", ")")) throw new Error("元组缺少右括号 )");
            return makeTuple(items);
          }
          if (!match("OP", ")")) throw new Error("表达式缺少右括号 )");
          return first;
        }

        // 列表
        if (match("OP", "[")) {
          const items = [];
          while (peek() && !(peek().type === "OP" && peek().value === "]")) {
            items.push(parseExpr());
            if (!match("OP", ",")) break;
          }
          if (!match("OP", "]")) throw new Error("列表缺少右方括号 ]");
          return items;
        }

        // 字典或集合
        if (match("OP", "{")) {
          if (match("OP", "}")) return {};
          const first = parseExpr();
          if (match("OP", ":")) {
            const dict = {};
            dict[first] = parseExpr();
            while (match("OP", ",")) {
              if (peek() && peek().type === "OP" && peek().value === "}") break;
              const k = parseExpr();
              if (!match("OP", ":")) throw new Error("字典键值对缺少冒号 :");
              dict[k] = parseExpr();
            }
            if (!match("OP", "}")) throw new Error("字典缺少右大括号 }");
            return dict;
          } else {
            const s = new Set([first]);
            while (match("OP", ",")) {
              if (peek() && peek().type === "OP" && peek().value === "}") break;
              s.add(parseExpr());
            }
            if (!match("OP", "}")) throw new Error("集合缺少右大括号 }");
            return s;
          }
        }

        throw new Error(`语法错误: ${t.value}`);
      }

      const first = parseExpr();
      if (match("OP", ",")) {
        const items = [first];
        while (peek()) {
          items.push(parseExpr());
          if (!match("OP", ",")) break;
        }
        return makeTuple(items);
      }
      return first;
    }

    function evalTokens(toks, scope) {
      // 简单拼接回字符串重解析给 lambda 用
      const str = toks.map(t => t.type === "STRING" ? JSON.stringify(t.value) : t.value).join(" ");
      return evalExpr(str, scope);
    }

    function lookupVar(name, scope) {
      let cur = scope;
      while (cur) {
        if (Object.prototype.hasOwnProperty.call(cur, name)) return cur[name];
        cur = cur.__parent;
      }
      throw new Error(`变量或函数 "${name}" 未定义`);
    }

    function assignVar(name, val, scope) {
      if (scope.__globals && scope.__globals.has(name)) {
        globalScope[name] = val;
      } else {
        scope[name] = val;
      }
    }

    function getMember(obj, name) {
      if (typeof obj === "string") {
        const strMethods = {
          strip: (chars) => chars === undefined ? obj.trim() : obj.replace(new RegExp(`^[${chars}]+|[${chars}]+$`, "g"), ""),
          lstrip: () => obj.trimStart(),
          rstrip: () => obj.trimEnd(),
          split: (sep) => sep === undefined ? (obj.trim() === "" ? [] : obj.trim().split(/\s+/)) : obj.split(sep),
          join: (arr) => [...arr].map(pyStr).join(obj),
          replace: (a, b) => obj.split(a).join(b),
          startswith: (p) => obj.startsWith(p),
          endswith: (p) => obj.endsWith(p),
          lower: () => obj.toLowerCase(),
          upper: () => obj.toUpperCase(),
          isdigit: () => obj.length > 0 && /^[0-9]+$/.test(obj),
          isalpha: () => obj.length > 0 && /^[a-zA-Z]+$/.test(obj),
          find: (sub) => obj.indexOf(sub),
          format: (...args) => applyStrFormat(obj, args, consumeKw())
        };
        if (name in strMethods) return strMethods[name];
      }
      if (Array.isArray(obj)) {
        const listMethods = {
          append: (x) => { obj.push(x); return null; },
          insert: (i, x) => { obj.splice(i, 0, x); return null; },
          pop: (i) => i === undefined ? obj.pop() : obj.splice(i, 1)[0],
          remove: (x) => { const idx = obj.indexOf(x); if (idx !== -1) obj.splice(idx, 1); return null; },
          count: (x) => obj.filter(v => v === x).length,
          index: (x) => obj.indexOf(x),
          reverse: () => { obj.reverse(); return null; },
          sort: (...args) => {
            const kw = consumeKw();
            obj.sort((a, b) => {
              const ka = kw.key ? kw.key(a) : a;
              const kb = kw.key ? kw.key(b) : b;
              return ka < kb ? -1 : ka > kb ? 1 : 0;
            });
            if (kw.reverse) obj.reverse();
            return null;
          }
        };
        if (name in listMethods) return listMethods[name];
      }
      if (obj instanceof Set) {
        const setMethods = {
          add: (x) => { obj.add(x); return null; },
          update: (iterable) => { for (const x of iterable) obj.add(x); return null; },
          remove: (x) => { obj.delete(x); return null; },
          discard: (x) => { obj.delete(x); return null; },
          clear: () => { obj.clear(); return null; }
        };
        if (name in setMethods) return setMethods[name];
      }
      if (obj && typeof obj === "object") {
        if (name in obj) return obj[name];
        const dictMethods = {
          get: (k, def = null) => (k in obj ? obj[k] : def),
          keys: () => Object.keys(obj),
          values: () => Object.values(obj),
          items: () => Object.entries(obj).map(([k, v]) => makeTuple([k, v])),
          pop: (k, def) => {
            if (k in obj) { const v = obj[k]; delete obj[k]; return v; }
            if (def !== undefined) return def;
            throw new Error(`KeyError: ${k}`);
          },
          clear: () => { for (const k of Object.keys(obj)) delete obj[k]; return null; }
        };
        if (name in dictMethods) return dictMethods[name];
      }
      throw new Error(`对象没有方法或属性 ".${name}"`);
    }

    // 执行语句块
    let stepBudget = 20000;
    function execStmts(stmts, scope) {
      let i = 0;
      while (i < stmts.length) {
        if (--stepBudget <= 0) throw new Error("循环次数过多，已自动中止以防卡死（请检查死循环）");
        const st = stmts[i];
        const txt = st.text;

        try {
          if (txt.startsWith("import ")) {
            const aliasMatch = txt.match(/^import\s+tkinter\s+as\s+([a-zA-Z_][a-zA-Z0-9_]*)$/);
            if (aliasMatch) {
              assignVar(aliasMatch[1], tkModule, scope);
            } else if (/^import\s+tkinter(\s|$)/.test(txt)) {
              assignVar("tkinter", tkModule, scope);
            }
            i++; continue;
          }
          if (txt === "pass" || txt.startsWith("from ")) {
            i++; continue;
          }
          // with ... as ... (支持单个或逗号分隔多个上下文，自动 close)
          if (txt.startsWith("with ") && st.body) {
            const header = txt.slice(5, -1).trim();
            const parts = [];
            let cur = "";
            let q = null;
            let dp = 0;
            for (let ci = 0; ci < header.length; ci++) {
              const ch = header[ci];
              if (q) {
                cur += ch;
                if (ch === "\\" && ci + 1 < header.length) { cur += header[++ci]; continue; }
                if (ch === q) q = null;
              } else {
                if (ch === "'" || ch === '"') { q = ch; cur += ch; }
                else if ("([{".includes(ch)) { dp++; cur += ch; }
                else if (")]}".includes(ch)) { dp--; cur += ch; }
                else if (ch === "," && dp === 0) {
                  if (cur.trim()) parts.push(cur.trim());
                  cur = "";
                } else cur += ch;
              }
            }
            if (cur.trim()) parts.push(cur.trim());

            const opened = [];
            try {
              for (const part of parts) {
                const wm = part.match(/^(.+?)\s+as\s+([a-zA-Z_][a-zA-Z0-9_]*)$/);
                if (!wm) throw new Error("with 语句格式有误，请使用 with open(...) as f:");
                const obj = evalExpr(wm[1].trim(), scope);
                assignVar(wm[2], obj, scope);
                opened.push(obj);
              }
              execStmts(st.body, scope);
            } finally {
              for (const obj of opened) {
                if (obj && typeof obj.close === "function") {
                  try { obj.close(); } catch (_) {}
                }
              }
            }
            i++; continue;
          }
          // try / except
          if (txt === "try:" && st.body) {
            let caught = null;
            try {
              execStmts(st.body, scope);
            } catch (err) {
              if (err instanceof BreakSignal || err instanceof ContinueSignal || err instanceof ReturnSignal) throw err;
              caught = err;
            }
            i++;
            let handled = false;
            while (i < stmts.length && (stmts[i].text === "except:" || stmts[i].text.startsWith("except "))) {
              const br = stmts[i];
              if (caught && !handled) {
                const asMatch = br.text.match(/^except\s+[a-zA-Z0-9_.]+\s+as\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*:$/);
                const isValErr = /except\s+ValueError/.test(br.text);
                const isFileErr = /except\s+FileNotFoundError/.test(br.text);
                const matchErr =
                  br.text === "except:" ||
                  /except\s+Exception/.test(br.text) ||
                  (isValErr && /数字|int|float|ValueError|NaN/.test(caught.message)) ||
                  (isFileErr && /找不到虚拟文件|FileNotFound/.test(caught.message));
                if (matchErr) {
                  if (asMatch) assignVar(asMatch[1], caught.message, scope);
                  execStmts(br.body, scope);
                  handled = true;
                }
              }
              i++;
            }
            if (caught && !handled) throw caught;
            continue;
          }
          if (txt === "break") throw new BreakSignal();
          if (txt === "continue") throw new ContinueSignal();
          if (txt.startsWith("return")) {
            const expr = txt.slice(6).trim();
            const val = expr ? evalExpr(expr, scope) : null;
            throw new ReturnSignal(val);
          }
          if (txt.startsWith("global ")) {
            if (!scope.__globals) scope.__globals = new Set();
            txt.slice(7).split(",").forEach(v => scope.__globals.add(v.trim()));
            i++; continue;
          }

          // def 定义函数
          if (txt.startsWith("def ") && st.body) {
            const m = txt.match(/^def\s+([a-zA-Z_\u4e00-\u9fa5][a-zA-Z0-9_\u4e00-\u9fa5]*)\s*\((.*?)\)\s*:$/);
            if (!m) throw new Error("def 函数定义语法有误");
            const fnName = m[1];
            const rawParams = m[2].trim() ? m[2].split(",").map(p => p.trim()) : [];
            const fnObj = (...args) => {
              const fnScope = { __parent: globalScope, __globals: new Set() };
              rawParams.forEach((p, idx) => {
                if (p.startsWith("*")) {
                  fnScope[p.slice(1)] = makeTuple(args.slice(idx));
                } else {
                  const [pname, defExpr] = p.split("=").map(s => s.trim());
                  fnScope[pname] = args[idx] !== undefined ? args[idx] : (defExpr ? evalExpr(defExpr, globalScope) : undefined);
                }
              });
              try {
                stepBudget = Math.max(stepBudget, 10000);
                execStmts(st.body, fnScope);
                return null;
              } catch (sig) {
                if (sig instanceof ReturnSignal) return sig.value;
                throw sig;
              }
            };
            assignVar(fnName, fnObj, scope);
            i++; continue;
          }

          // if / elif / else 链
          if (txt.startsWith("if ") && st.body) {
            let cond = evalExpr(txt.slice(3, -1), scope);
            let executed = false;
            if (pyBool(cond)) {
              execStmts(st.body, scope);
              executed = true;
            }
            i++;
            while (i < stmts.length && (stmts[i].text.startsWith("elif ") || stmts[i].text === "else:")) {
              const branch = stmts[i];
              if (!executed) {
                if (branch.text === "else:") {
                  execStmts(branch.body, scope);
                  executed = true;
                } else {
                  const ec = evalExpr(branch.text.slice(5, -1), scope);
                  if (pyBool(ec)) {
                    execStmts(branch.body, scope);
                    executed = true;
                  }
                }
              }
              i++;
            }
            continue;
          }

          // for 循环
          if (txt.startsWith("for ") && st.body) {
            const m = txt.match(/^for\s+(.+?)\s+in\s+(.+):$/);
            if (!m) throw new Error("for 循环语法有误");
            const targets = m[1].split(",").map(s => s.trim());
            let iterable = evalExpr(m[2], scope);
            if (iterable && iterable.__isFile) iterable = iterable.readlines();
            else if (iterable instanceof Set) iterable = [...iterable];
            else if (iterable && typeof iterable === "object" && !Array.isArray(iterable)) iterable = Object.keys(iterable);

            for (const item of iterable) {
              if (--stepBudget <= 0) throw new Error("循环次数过多，已自动中止");
              if (targets.length === 1) {
                assignVar(targets[0], item, scope);
              } else {
                targets.forEach((tg, idx) => assignVar(tg, item[idx], scope));
              }
              try {
                execStmts(st.body, scope);
              } catch (sig) {
                if (sig instanceof ContinueSignal) continue;
                if (sig instanceof BreakSignal) break;
                throw sig;
              }
            }
            i++; continue;
          }

          // while 循环
          if (txt.startsWith("while ") && st.body) {
            const condExpr = txt.slice(6, -1);
            while (pyBool(evalExpr(condExpr, scope))) {
              if (--stepBudget <= 0) throw new Error("while 循环次数过多，请检查是否缺少退出条件");
              try {
                execStmts(st.body, scope);
              } catch (sig) {
                if (sig instanceof ContinueSignal) continue;
                if (sig instanceof BreakSignal) break;
                throw sig;
              }
            }
            i++; continue;
          }

          // 赋值或表达式语句（支持多句分号 ; 隔开）
          const subParts = splitTopLevelSemicolon(txt);
          for (const part of subParts) {
            execSingleLine(part.trim(), scope);
          }
          i++;
        } catch (err) {
          if (err instanceof BreakSignal || err instanceof ContinueSignal || err instanceof ReturnSignal) throw err;
          if (!err.__annotated) {
            err.message = `第 ${st.lineNo} 行出错：${err.message}`;
            err.__annotated = true;
          }
          throw err;
        }
      }
    }

    function splitTopLevelSemicolon(line) {
      const res = [];
      let cur = "";
      let quote = null;
      let depth = 0;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (quote) {
          cur += ch;
          if (ch === "\\" && i + 1 < line.length) { cur += line[++i]; continue; }
          if (ch === quote) quote = null;
        } else {
          if (ch === "'" || ch === '"') { quote = ch; cur += ch; }
          else if ("([{".includes(ch)) { depth++; cur += ch; }
          else if (")]}".includes(ch)) { depth--; cur += ch; }
          else if (ch === ";" && depth === 0) {
            if (cur.trim()) res.push(cur);
            cur = "";
          } else cur += ch;
        }
      }
      if (cur.trim()) res.push(cur);
      return res;
    }

    function findTopLevelAssign(line) {
      let quote = null;
      let depth = 0;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (quote) {
          if (ch === "\\" && i + 1 < line.length) { i++; continue; }
          if (ch === quote) quote = null;
        } else {
          if (ch === "'" || ch === '"') quote = ch;
          else if ("([{".includes(ch)) depth++;
          else if (")]}".includes(ch)) depth--;
          else if (depth === 0) {
            const two = line.slice(i, i + 2);
            if (["+=", "-=", "*=", "/="].includes(two)) {
              return { op: two, idx: i };
            }
            if (ch === "=" && line[i + 1] !== "=" && !"!<>".includes(line[i - 1] || "")) {
              return { op: "=", idx: i };
            }
          }
        }
      }
      return null;
    }

    function execSingleLine(line, scope) {
      if (!line) return;
      const assign = findTopLevelAssign(line);
      if (assign) {
        const lhs = line.slice(0, assign.idx).trim();
        const rhsStr = line.slice(assign.idx + assign.op.length).trim();

        if (assign.op === "=") {
          // 处理链式赋值如 v1 = v2 = 0
          const rhsAssign = findTopLevelAssign(rhsStr);
          let val;
          if (rhsAssign && rhsAssign.op === "=") {
            execSingleLine(rhsStr, scope);
            const nextLhs = rhsStr.slice(0, rhsAssign.idx).trim();
            val = evalExpr(nextLhs, scope);
          } else {
            val = evalExpr(rhsStr, scope);
          }
          setTarget(lhs, val, scope);
        } else {
          const curVal = evalExpr(lhs, scope);
          const delta = evalExpr(rhsStr, scope);
          let nextVal = curVal;
          if (assign.op === "+=") nextVal = curVal + delta;
          else if (assign.op === "-=") nextVal = curVal - delta;
          else if (assign.op === "*=") nextVal = curVal * delta;
          else if (assign.op === "/=") nextVal = curVal / delta;
          setTarget(lhs, nextVal, scope);
        }
      } else {
        evalExpr(line, scope);
      }
    }

    function setTarget(lhs, val, scope) {
      // 解包赋值 a, b = ...
      if (lhs.includes(",") && !lhs.includes("[")) {
        const names = lhs.split(",").map(s => s.trim());
        names.forEach((n, idx) => assignVar(n, val[idx], scope));
        return;
      }
      // 下标赋值 d[k] = v
      const subMatch = lhs.match(/^([a-zA-Z_\u4e00-\u9fa5][a-zA-Z0-9_\u4e00-\u9fa5]*)\[(.+)\]$/);
      if (subMatch) {
        const targetObj = lookupVar(subMatch[1], scope);
        const keyVal = evalExpr(subMatch[2], scope);
        targetObj[keyVal] = val;
        return;
      }
      assignVar(lhs, val, scope);
    }

    function runCode(code) {
      try {
        const preprocessed = preprocessLines(code);
        const parsed = parseBlock(preprocessed, 0, 0);
        execStmts(parsed.stmts, globalScope);
        return {
          ok: true,
          output: outputs.join(""),
          warnings,
          tkApp,
          vfsOut
        };
      } catch (err) {
        return {
          ok: false,
          error: err.message,
          output: outputs.join(""),
          warnings,
          tkApp,
          vfsOut
        };
      }
    }

    return { runCode };
  }

  // 自动评分批改逻辑
  function gradeSubmission(problemId, code, runResult) {
    const checks = [];
    let score = 0;
    let maxScore = 20;

    if (!runResult.ok) {
      return {
        score: 0,
        maxScore,
        checks: [{ ok: false, text: `程序存在语法或运行错误：${runResult.error}` }]
      };
    }

    if (problemId === "code14") {
      maxScore = 20;
      const app = runResult.tkApp;
      checks.push({ ok: /from\s+tkinter\s+import|import\s+tkinter/.test(code), pts: 2, text: "正确导入 tkinter 模块" });
      checks.push({ ok: Boolean(app), pts: 2, text: "创建主窗体 Tk()" });
      const radios = app ? app.widgets.filter(w => w.__tkType === "Radiobutton") : [];
      checks.push({ ok: radios.length >= 3, pts: 4, text: `创建 3 个车型单选按钮 Radiobutton（当前 ${radios.length} 个）` });
      const entries = app ? app.widgets.filter(w => w.__tkType === "Entry") : [];
      checks.push({ ok: entries.length >= 1, pts: 3, text: "创建公里数输入框 Entry" });
      const btns = app ? app.widgets.filter(w => w.__tkType === "Button" && typeof w.props.command === "function") : [];
      checks.push({ ok: btns.length >= 1, pts: 4, text: "创建 Button 并正确绑定无括号响应函数 command=..." });

      // 模拟输入 10 公里 + 点击测试
      let calcOk = false;
      if (btns.length >= 1 && entries.length >= 1) {
        try {
          entries[0].entryValue = "10";
          const beforeLabels = app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|");
          btns[0].props.command();
          const afterLabels = app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|");
          if (afterLabels !== beforeLabels && /(31|36|50)/.test(afterLabels)) calcOk = true;
        } catch (e) {
          checks.push({ ok: false, pts: 0, text: `点击计算按钮时函数报错：${e.message}` });
        }
      }
      checks.push({ ok: calcOk, pts: 3, text: "模拟输入 10 公里并点击按钮，Label 正确更新计算出车费（31 / 36 / 50）" });
      checks.push({ ok: Boolean(app && app.mainloopCalled), pts: 2, text: "结尾调用 root.mainloop()" });
    } else if (problemId === "code15") {
      maxScore = 15;
      const out = runResult.output;
      checks.push({ ok: /open\s*\(/.test(code) && /\.close\s*\(/.test(code), pts: 3, text: "使用 open() 打开文件并在结尾 close() 关闭" });
      checks.push({ ok: out.includes("Lily") && out.includes("55"), pts: 4, text: "正确筛选并打印 Lily 19 55（<60 且 L 开头）" });
      checks.push({ ok: out.includes("Lucas") && out.includes("59"), pts: 4, text: "正确筛选并打印 Lucas 20 59（<60 且 L 开头）" });
      checks.push({ ok: !out.includes("Larry") && !out.includes("Linda"), pts: 2, text: "没有误输出 >=60 的 Larry / Linda" });
      checks.push({ ok: /80\.67|80\.7|80\.66/.test(out), pts: 2, text: "正确计算并输出所有人平均成绩（80.67）" });
    } else if (problemId === "code_ext1") {
      maxScore = 20;
      const app = runResult.tkApp;
      const cbs = app ? app.widgets.filter(w => w.__tkType === "Checkbutton") : [];
      const btns = app ? app.widgets.filter(w => w.__tkType === "Button" && typeof w.props.command === "function") : [];
      checks.push({ ok: Boolean(app), pts: 3, text: "创建主窗体 Tk() 并导入 tkinter" });
      checks.push({ ok: cbs.length >= 3, pts: 5, text: `创建 3 个复选框 Checkbutton（当前 ${cbs.length} 个）` });
      checks.push({ ok: btns.length >= 1, pts: 4, text: "创建结算 Button 并正确绑定无括号函数" });

      let sumOk = false;
      if (cbs.length >= 3 && btns.length >= 1) {
        try {
          if (cbs[0].props.variable) cbs[0].props.variable.set(1);
          if (cbs[1].props.variable) cbs[1].props.variable.set(1);
          btns[0].props.command();
          const after = app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|");
          if (after.includes("37")) sumOk = true;
        } catch (e) {
          checks.push({ ok: false, pts: 0, text: `点击结算时报错：${e.message}` });
        }
      }
      checks.push({ ok: sumOk, pts: 6, text: "模拟勾选汉堡(25)+薯条(12)，点击结算正确输出 37 元" });
      checks.push({ ok: Boolean(app && app.mainloopCalled), pts: 2, text: "结尾调用 root.mainloop()" });
    } else if (problemId === "code_ext2") {
      maxScore = 15;
      const outTxt = runResult.vfsOut["result.txt"] || "";
      checks.push({ ok: /open\s*\(.*['"]w['"]/.test(code), pts: 4, text: "以写模式 'w' 打开 result.txt" });
      checks.push({ ok: outTxt.includes("340001") && outTxt.includes("优秀"), pts: 5, text: "正确计算总分并将 >=255 判定为“优秀”写入 result.txt" });
      checks.push({ ok: outTxt.includes("340002") && outTxt.split("\n").filter(Boolean).length >= 4, pts: 4, text: "逐行写入全部 4 条学生记录并正确换行" });
      checks.push({ ok: /\.close\s*\(/.test(code), pts: 2, text: "调用 close() 关闭文件保存结果" });
    } else if (problemId === "code3_13") {
      maxScore = 20;
      const app = runResult.tkApp;
      checks.push({ ok: /from\s+tkinter\s+import|import\s+tkinter/.test(code), pts: 2, text: "正确导入 tkinter 模块" });
      checks.push({ ok: Boolean(app), pts: 2, text: "创建主窗体 Tk()" });
      const radios = app ? app.widgets.filter(w => w.__tkType === "Radiobutton") : [];
      checks.push({ ok: radios.length >= 4, pts: 4, text: `创建 4 个会员类型单选按钮 Radiobutton（当前 ${radios.length} 个）` });
      const entries = app ? app.widgets.filter(w => w.__tkType === "Entry") : [];
      checks.push({ ok: entries.length >= 1, pts: 3, text: "创建借阅本数输入框 Entry" });
      const btns = app ? app.widgets.filter(w => w.__tkType === "Button" && typeof w.props.command === "function") : [];
      checks.push({ ok: btns.length >= 1, pts: 4, text: "创建计算 Button 并正确绑定无括号函数" });

      let calcOk = false;
      if (btns.length >= 1 && entries.length >= 1 && radios.length >= 2) {
        try {
          if (radios[1].props.variable) radios[1].props.variable.set(radios[1].props.value);
          entries[0].entryValue = "50";
          btns[0].props.command();
          const after = app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|");
          if (after.includes("120")) calcOk = true;
        } catch (e) {
          checks.push({ ok: false, pts: 0, text: `点击计算时报错：${e.message}` });
        }
      }
      checks.push({ ok: calcOk, pts: 3, text: "模拟选白银会员 + 输入 50 本，正确计算出借阅费用 120.00 元" });
      checks.push({ ok: Boolean(app && app.mainloopCalled), pts: 2, text: "结尾调用 root.mainloop()" });
    } else if (problemId === "code3_14") {
      maxScore = 15;
      const out = runResult.output;
      const scored = runResult.vfsOut["scored.txt"] || "";
      checks.push({ ok: /open\s*\(/.test(code) && /\.close\s*\(/.test(code), pts: 2, text: "打开 scores.txt 与 scored.txt 并在结尾 close()" });
      checks.push({ ok: scored.includes("10153450101") && scored.includes("86.4"), pts: 4, text: "跳过表头并正确按 40%+60% 计算总评写入 scored.txt（如 86.40）" });
      checks.push({ ok: scored.includes("10153450120") && scored.split("\n").filter(Boolean).length >= 20, pts: 3, text: "完整写入全部 20 名学生总评记录" });
      checks.push({ ok: out.includes("10153450114") && out.includes("98.2"), pts: 3, text: "屏幕正确输出最高分 98.2 及学号 10153450114" });
      checks.push({ ok: out.includes("20") && /80\.2/.test(out), pts: 3, text: "屏幕正确输出班级人数 20 和平均分 80.20" });
    } else if (problemId === "code_ppt_movie") {
      maxScore = 20;
      const app = runResult.tkApp;
      const radios = app ? app.widgets.filter(w => w.__tkType === "Radiobutton") : [];
      const entries = app ? app.widgets.filter(w => w.__tkType === "Entry") : [];
      const btns = app ? app.widgets.filter(w => w.__tkType === "Button" && typeof w.props.command === "function") : [];
      checks.push({ ok: Boolean(app) && radios.length >= 5, pts: 6, text: `创建主窗体与双组单选按钮（共 5 个，当前 ${radios.length} 个）` });
      checks.push({ ok: entries.length >= 1 && btns.length >= 1, pts: 6, text: "创建购票张数 Entry 与计算 Button" });

      let okMovie = false;
      if (btns.length >= 1 && entries.length >= 1 && radios.length >= 5) {
        try {
          // 选第1部电影(28元) + 选会员(8折) + 3张 => 28*3*0.8 = 67.2
          if (radios[0].props.variable) radios[0].props.variable.set(radios[0].props.value);
          if (radios[4].props.variable) radios[4].props.variable.set(radios[4].props.value);
          entries[0].entryValue = "3";
          btns[0].props.command();
          const after = app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|");
          if (after.includes("67.2")) okMovie = true;
        } catch (e) {
          checks.push({ ok: false, pts: 0, text: `点击计算时报错：${e.message}` });
        }
      }
      checks.push({ ok: okMovie, pts: 6, text: "模拟选《流浪地球》(28元)+会员(8折)+3张，正确输出 67.2 元" });
      checks.push({ ok: Boolean(app && app.mainloopCalled), pts: 2, text: "结尾调用 root.mainloop()" });
    } else if (problemId === "code4_14") {
      maxScore = 20;
      const app = runResult.tkApp;
      const radios = app ? app.widgets.filter(w => w.__tkType === "Radiobutton") : [];
      const cbs = app ? app.widgets.filter(w => w.__tkType === "Checkbutton") : [];
      const entries = app ? app.widgets.filter(w => w.__tkType === "Entry") : [];
      const btns = app ? app.widgets.filter(w => w.__tkType === "Button" && typeof w.props.command === "function") : [];
      checks.push({ ok: Boolean(app) && radios.length >= 3, pts: 4, text: `创建主窗体与 3 个票型单选按钮 Radiobutton（当前 ${radios.length} 个）` });
      checks.push({ ok: cbs.length >= 2, pts: 4, text: `创建 2 个附加服务复选框 Checkbutton（快速通道 + 保险，当前 ${cbs.length} 个）` });
      checks.push({ ok: entries.length >= 1 && btns.length >= 1, pts: 4, text: "创建购票数量 Entry 与计算 Button（无括号绑定）" });

      let okVip = false, okBoth = false, okNormal = false;
      if (radios.length >= 3 && cbs.length >= 2 && entries.length >= 1 && btns.length >= 1) {
        try {
          if (radios[0].props.variable) radios[0].props.variable.set(radios[0].props.value);
          entries[0].entryValue = "3";
          const on0 = cbs[0].props.onvalue !== undefined ? cbs[0].props.onvalue : 1;
          const off0 = cbs[0].props.offvalue !== undefined ? cbs[0].props.offvalue : 0;
          const on1 = cbs[1].props.onvalue !== undefined ? cbs[1].props.onvalue : 1;
          const off1 = cbs[1].props.offvalue !== undefined ? cbs[1].props.offvalue : 0;

          // 仅勾选快速通道 => (100+40)*3 = 420
          if (cbs[0].props.variable) cbs[0].props.variable.set(on0);
          if (cbs[1].props.variable) cbs[1].props.variable.set(off1);
          btns[0].props.command();
          if (app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|").includes("420")) okVip = true;

          // 勾选快速通道 + 保险 => (100+40+5)*3 = 435
          if (cbs[1].props.variable) cbs[1].props.variable.set(on1);
          btns[0].props.command();
          if (app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|").includes("435")) okBoth = true;

          // 全不勾选 => 100*3 = 300
          if (cbs[0].props.variable) cbs[0].props.variable.set(off0);
          if (cbs[1].props.variable) cbs[1].props.variable.set(off1);
          btns[0].props.command();
          if (app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|").includes("300")) okNormal = true;
        } catch (e) {
          checks.push({ ok: false, pts: 0, text: `点击计算时报错：${e.message}` });
        }
      }
      checks.push({ ok: okVip, pts: 2, text: "成人票 + 快速通道 + 3 张，正确算出 420 元" });
      checks.push({ ok: okBoth, pts: 2, text: "成人票 + 快速通道 + 保险 + 3 张，正确算出 435 元" });
      checks.push({ ok: okNormal, pts: 2, text: "成人票（无附加服务）+ 3 张，正确算出 300 元" });
      checks.push({ ok: Boolean(app && app.mainloopCalled), pts: 2, text: "结尾调用 root.mainloop()" });
    } else if (problemId === "code4_15") {
      maxScore = 15;
      const out = runResult.output;
      checks.push({ ok: /open\s*\(/.test(code) && (/\.close\s*\(/.test(code) || /with\s+open/.test(code)), pts: 2, text: "使用 open() 打开文件并正确关闭（close 或 with）" });
      checks.push({ ok: out.includes("苹果") && out.includes("4250"), pts: 3, text: "跳过表头并正确输出 苹果 4250.00 元" });
      checks.push({ ok: out.includes("芒果") && out.includes("3000") && out.includes("火龙果") && out.includes("1400"), pts: 3, text: "按 B 卷超过 300 元条件正确包含芒果（3000.00）和火龙果（1400.00）" });
      checks.push({ ok: out.includes("香蕉") && out.includes("4000") && out.includes("草莓") && out.includes("16000"), pts: 4, text: "正确输出香蕉（4000.00）与草莓（16000.00）" });
      checks.push({ ok: out.includes("28650"), pts: 3, text: "正确输出所有水果总销售额 28650.00 元" });
    } else if (problemId === "codec_1") {
      maxScore = 20;
      const app = runResult.tkApp;
      const radios = app ? app.widgets.filter(w => w.__tkType === "Radiobutton") : [];
      const cbs = app ? app.widgets.filter(w => w.__tkType === "Checkbutton") : [];
      const entries = app ? app.widgets.filter(w => w.__tkType === "Entry") : [];
      const btns = app ? app.widgets.filter(w => w.__tkType === "Button" && typeof w.props.command === "function") : [];
      checks.push({ ok: Boolean(app) && radios.length >= 3, pts: 4, text: `创建主窗体与 3 个房型单选按钮 Radiobutton（当前 ${radios.length} 个）` });
      checks.push({ ok: cbs.length >= 2, pts: 4, text: `创建 2 个加值服务复选框 Checkbutton（双早 + 加床，当前 ${cbs.length} 个）` });
      checks.push({ ok: entries.length >= 1 && btns.length >= 1, pts: 4, text: "创建入住天数 Entry 与计算报价 Button（无括号绑定）" });

      let okStd = false, okLux = false;
      if (radios.length >= 3 && cbs.length >= 2 && entries.length >= 1 && btns.length >= 1) {
        try {
          const on0 = cbs[0].props.onvalue !== undefined ? cbs[0].props.onvalue : 1;
          const off0 = cbs[0].props.offvalue !== undefined ? cbs[0].props.offvalue : 0;
          const on1 = cbs[1].props.onvalue !== undefined ? cbs[1].props.onvalue : 1;
          const off1 = cbs[1].props.offvalue !== undefined ? cbs[1].props.offvalue : 0;

          // 标准间(280) + 含双早(60) * 2 晚 = 680
          if (radios[0].props.variable) radios[0].props.variable.set(radios[0].props.value);
          if (cbs[0].props.variable) cbs[0].props.variable.set(on0);
          if (cbs[1].props.variable) cbs[1].props.variable.set(off1);
          entries[0].entryValue = "2";
          btns[0].props.command();
          if (app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|").includes("680")) okStd = true;

          // 豪华大床房(450) + 加床(150) * 2 晚 = 1200
          if (radios[1].props.variable) radios[1].props.variable.set(radios[1].props.value);
          if (cbs[0].props.variable) cbs[0].props.variable.set(off0);
          if (cbs[1].props.variable) cbs[1].props.variable.set(on1);
          entries[0].entryValue = "2";
          btns[0].props.command();
          if (app.widgets.filter(w => w.__tkType === "Label").map(l => String(l.props.text || "")).join("|").includes("1200")) okLux = true;
        } catch (e) {
          checks.push({ ok: false, pts: 0, text: `点击计算报价时报错：${e.message}` });
        }
      }
      checks.push({ ok: okStd, pts: 3, text: "标准间 + 含双早 + 2 晚，正确算出 680 元" });
      checks.push({ ok: okLux, pts: 3, text: "豪华大床房 + 加床 + 2 晚，正确算出 1200 元" });
      checks.push({ ok: Boolean(app && app.mainloopCalled), pts: 2, text: "结尾调用 root.mainloop()" });
    } else if (problemId === "codec_2") {
      maxScore = 15;
      const out = runResult.output;
      const rep = runResult.vfsOut["final_report.txt"] || "";
      checks.push({ ok: /open\s*\(/.test(code) && (/\.close\s*\(/.test(code) || /with\s+open/.test(code)), pts: 2, text: "打开 scores_raw.txt 与 final_report.txt 并正确关闭" });
      checks.push({ ok: rep.includes("张晓华") && rep.includes("86.0"), pts: 4, text: "跳过表头并按 0.4+0.6 写入 final_report.txt（如 张晓华: 86.0）" });
      checks.push({ ok: rep.includes("赵嘉") && rep.includes("97.4") && rep.split("\n").filter(Boolean).length === 9, pts: 4, text: "完整写入 9 名学生成绩并保留 1 位小数" });
      checks.push({ ok: rep.includes("王娜拉") && rep.includes("71.4"), pts: 2, text: "王娜拉成绩计算准确（60*0.4+79*0.6 = 71.4）" });
      checks.push({ ok: out.includes("9") && out.includes("处理完成"), pts: 3, text: "屏幕正确打印“处理完成，共处理了 9 名学生数据”" });
    } else if (problemId === "codea_15") {
      maxScore = 15;
      const out = runResult.output;
      checks.push({ ok: /open\s*\(/.test(code) && (/\.close\s*\(/.test(code) || /with\s+open/.test(code)), pts: 2, text: "使用 open() 读取 record.txt 并正确关闭（close 或 with）" });
      checks.push({ ok: out.includes("乔峰") && out.includes("4"), pts: 3, text: "正确输出 乔峰（4 项武功，>3）" });
      checks.push({ ok: out.includes("段誉") && out.includes("4"), pts: 3, text: "正确输出 段誉（4 项武功，>3）" });
      checks.push({ ok: out.includes("虚竹") && out.includes("5"), pts: 3, text: "正确输出 虚竹（5 项武功，>3）" });
      checks.push({ ok: !out.includes("段正淳") && !out.includes("鸠摩智") && !out.includes("游坦之"), pts: 1, text: "没有误输出武功数 <= 3 的人物" });
      checks.push({ ok: out.includes("17"), pts: 3, text: "用集合去重正确统计唯一武功总数（17）" });
    }

    score = checks.reduce((acc, c) => acc + (c.ok ? (c.pts || 0) : 0), 0);
    return { score, maxScore, checks };
  }

  return {
    DEFAULT_VFS,
    run: (code, userFiles) => createRuntime(userFiles).runCode(code),
    grade: gradeSubmission
  };
})();
