// 课程范围：第1章 ~ 第8章（模拟卷2分析 + 高频考纲题库）
const EXAM_DATA = {
  // 1. 单选题题库（含模拟卷2全部原题 + 第1-8章高频预测题）
  mcq: [
    // ===== 模拟卷2 原题 (1-10) =====
    {
      id: "m1",
      chapter: 1,
      fromMock: true,
      outOfScope: false,
      question: "【模拟卷2 第1题】以下哪一项是计算思维中的抽象过程？",
      options: [
        "直接编写代码来解决问题",
        "利用机器学习技术进行计算",
        "实现硬件加速",
        "将问题转换为符号表示并进行模型构建"
      ],
      answer: 3,
      explanation: "计算思维的本质是「抽象」和「自动化」。课件第一章明确指出：计算思维中的抽象完全用符号来表示，将现实问题转化为符号表示与模型构建，最终能够机械地一步步自动执行。"
    },
    {
      id: "m2",
      chapter: 2,
      fromMock: true,
      outOfScope: false,
      question: "【模拟卷2 第2题】在Python中，以下哪个变量名是合法的？",
      options: ["2act", "my variable", "class", "myV"],
      answer: 3,
      explanation: "Python标识符命名规则：允许字母、数字、下划线和汉字，但①不能以数字开头（排除 2act）；②中间不能有空格（排除 my variable）；③不能与保留字重名（class 是保留字）。因此只有 myV 合法。"
    },
    {
      id: "m3",
      chapter: 3,
      fromMock: true,
      outOfScope: false,
      question: "【模拟卷2 第3题】以下哪种数字类型属于Python内置支持的数值类型？",
      options: ["Fraction", "Decimal", "Complex", "BigInteger"],
      answer: 2,
      explanation: "Python内置支持四种数字类型：整数(int)、浮点数(float)、复数(complex)、布尔值(bool)。Fraction 和 Decimal 需要从标准库 fractions / decimal 导入，BigInteger 不是 Python 类型。"
    },
    {
      id: "m4",
      chapter: 4,
      fromMock: true,
      outOfScope: false,
      question: "【模拟卷2 第4题】关于循环结构的分类，以下哪一项正确？",
      options: [
        "Python只有for循环结构",
        "确定次数循环使用while语句实现",
        "循环结构包括确定次数循环和非确定次数循环",
        "无限循环只能由嵌套循环实现"
      ],
      answer: 2,
      explanation: "课件第四章 4.3 明确分类：根据循环执行次数的确定性，循环分为「确定次数循环（for循环）」和「非确定次数循环（while循环）」。"
    },
    {
      id: "m5",
      chapter: 5,
      fromMock: true,
      outOfScope: false,
      question: "【模拟卷2 第5题】以下关于 Python 字典的描述，哪一项是正确的？",
      options: [
        "字典的键必须是字符串类型",
        "字典中的键值对是无序的",
        "字典不支持删除操作",
        "字典的值必须是数字类型"
      ],
      answer: 1,
      explanation: "课件第五章 5.3 明确将字典定义为「键-值数据项的组合，元素之间是无序的」。A错（键可以是数字、元组等不可变类型）；C错（支持 del、pop、clear）；D错（值可以是任意类型）。"
    },
    {
      id: "m6",
      chapter: 6,
      fromMock: true,
      outOfScope: false,
      question: "【模拟卷2 第6题】以下关于 Python 文件读取与打开模式的描述，哪一项是正确的？",
      options: [
        "read() 方法每次读取一行内容",
        "readlines() 方法将文件内容按行读取为一个字符串",
        "文件的打开模式 \"a\" 表示以追加方式写入文件",
        "文件的打开模式 \"w\" 表示以追加方式写入文件"
      ],
      answer: 2,
      explanation: "read() 读取整个文件返回字符串；readline() 每次读一行；readlines() 按行读取返回列表；\"w\" 是覆盖写模式，\"a\" 是追加写模式。"
    },
    {
      id: "m7",
      chapter: 7,
      fromMock: true,
      outOfScope: false,
      question: "【模拟卷2 第7题】以下关于 Python 函数的描述，哪一项是正确的？",
      options: [
        "使用 return 语句时，函数可以返回多个值，这些值会作为一个元组返回",
        "Python 中的函数参数默认为必需参数",
        "函数参数的顺序可以随意改变，只要在调用时指定参数名",
        "函数内部修改不可变类型（如整数、字符串）会影响原始数据"
      ],
      answer: 0,
      explanation: "本题模拟卷标准答案为 A：Python 函数 return a, b 时会自动打包成一个元组返回。注：D 明显错误；B 和 C 在特定前提下也成立，但单选考试最核心考查的是「多值返回以元组形式返回」。"
    },
    {
      id: "m8",
      chapter: 9,
      fromMock: true,
      outOfScope: true,
      question: "【模拟卷2 第8题 · 超纲了解】哪个Python工具可以用于交互式代码开发？",
      options: ["NumPy", "Jupyter Notebook", "Scikit-learn", "Matplotlib"],
      answer: 1,
      explanation: "Jupyter Notebook 是交互式笔记本开发环境。NumPy 用于数值数组计算，Scikit-learn 是机器学习库，Matplotlib 是绘图库。（注：此题对应第9章，期末只考到第8章，了解即可）"
    },
    {
      id: "m9",
      chapter: 10,
      fromMock: true,
      outOfScope: true,
      question: "【模拟卷2 第9题 · 超纲了解】在 Python 中进行文本分词时，以下哪一项是正确的分词概念？",
      options: [
        "分词只是将句子按空格切分为单个字符",
        "分词是将文本按照语言规则切分成一个个有意义的词语",
        "分词只适用于英文文本，无法处理中文文本",
        "分词的主要目的是将每个词语的字母顺序反转"
      ],
      answer: 1,
      explanation: "分词（Tokenization/Word Segmentation）是将连续文本切分为有意义的词语序列（中文常用 jieba 库）。（注：对应第10章，期末只考到第8章）"
    },
    {
      id: "m10",
      chapter: 11,
      fromMock: true,
      outOfScope: true,
      question: "【模拟卷2 第10题 · 超纲了解】在使用 Python 中的大语言模型（如 GPT）时，以下哪一项是正确描述？",
      options: [
        "大语言模型通过深度神经网络和大量数据训练，生成上下文相关的文本",
        "大语言模型只能生成短句，不能生成长篇文章",
        "提示词（Prompt）只能是一个简单的词语，不能包含完整的句子",
        "提示词（Prompt）是用来训练模型的标签数据集"
      ],
      answer: 0,
      explanation: "大语言模型基于深度神经网络与海量语料训练，通过 Prompt（提示词）引导生成上下文相关文本。（注：对应第11章，期末只考到第8章）"
    },

    // ===== 第1章 高频预测题 =====
    {
      id: "c1_1",
      chapter: 1,
      fromMock: false,
      outOfScope: false,
      question: "第一代到第四代电子计算机所使用的主要逻辑元件依次是？",
      options: [
        "晶体管 → 电子管 → 集成电路 → 大规模集成电路",
        "电子管 → 晶体管 → 中小规模集成电路 → 大规模/超大规模集成电路",
        "继电器 → 电子管 → 晶体管 → 量子芯片",
        "电子管 → 集成电路 → 晶体管 → 超大规模集成电路"
      ],
      answer: 1,
      explanation: "课件第一章 slide 23：第一代电子管（ENIAC）、第二代晶体管、第三代中小规模集成电路、第四代大规模与超大规模集成电路。"
    },
    {
      id: "c1_2",
      chapter: 1,
      fromMock: false,
      outOfScope: false,
      question: "以下关于计算思维（Computational Thinking）本质与特征的说法，错误的是？",
      options: [
        "计算思维的本质是抽象和自动化",
        "计算思维是概念化的，不是程序化的",
        "计算思维是计算机的思维方式，而不是人的思维方式",
        "计算思维是数学思维和工程思维的互补与融合"
      ],
      answer: 2,
      explanation: "课件第一章 slide 44 明确指出：计算思维是「人的，不是计算机的思维方式」，是人类求解问题的一条途径。"
    },

    // ===== 第2章 高频预测题 =====
    {
      id: "c2_1",
      chapter: 2,
      fromMock: false,
      outOfScope: false,
      question: "关于编译型语言和解释型语言，以下说法正确的是？",
      options: [
        "Python 是编译型语言，执行前必须生成独立可执行文件",
        "解释方式便于维护源代码且具有良好的跨平台可移植性",
        "解释执行的目标代码运行速度一定比编译执行更快",
        "汇编语言属于高级程序设计语言"
      ],
      answer: 1,
      explanation: "课件第二章 slide 10-11：Python 是解释型（脚本）语言，解释的好处是便于维护源代码和跨平台可移植性好；机器语言和汇编语言统称为低级语言。"
    },
    {
      id: "c2_2",
      chapter: 2,
      fromMock: false,
      outOfScope: false,
      question: "执行 x = input(\"请输入数字：\")，用户输入 123 后回车，变量 x 的数据类型是？",
      options: ["int", "float", "str", "list"],
      answer: 2,
      explanation: "课件第二章 slide 61：input() 函数从控制台获得的返回值永远是字符串类型（str），若要参与数值计算，需用 eval()、int() 或 float() 转换。"
    },
    {
      id: "c2_3",
      chapter: 2,
      fromMock: false,
      outOfScope: false,
      question: "在 Python 中，表达式 17 // 5 和 17 % 5 的结果分别是？",
      options: ["3.4 和 2", "3 和 2", "3 和 3", "4 和 2"],
      answer: 1,
      explanation: "// 表示整数商（地板除），17 // 5 = 3；% 表示取余，17 % 5 = 2。另注意 ** 表示幂运算。"
    },

    // ===== 第3章 高频预测题 =====
    {
      id: "c3_1",
      chapter: 3,
      fromMock: false,
      outOfScope: false,
      question: "将二进制数 1101 转换为十进制数，结果是？",
      options: ["11", "12", "13", "14"],
      answer: 2,
      explanation: "按位权展开：1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 8 + 4 + 0 + 1 = 13。十进制转二进制整数部分用「除2取余法」。"
    },
    {
      id: "c3_2",
      chapter: 3,
      fromMock: false,
      outOfScope: false,
      question: "标准 ASCII 码采用几位二进制编码，共可表示多少个字符？",
      options: ["7位，128个", "8位，256个", "16位，65536个", "4位，16个"],
      answer: 0,
      explanation: "课件第三章 slide 55：标准 ASCII 码采用 7 位二进制编码，最高位为 0，范围为 0~127，共 2⁷ = 128 个字符。"
    },
    {
      id: "c3_3",
      chapter: 3,
      fromMock: false,
      outOfScope: false,
      question: "已知 s = \"Python\"，则切片表达式 s[1:4] 和 s[-2:] 的结果分别是？",
      options: [
        "\"Pyt\" 和 \"on\"",
        "\"yth\" 和 \"on\"",
        "\"ytho\" 和 \"hon\"",
        "\"yth\" 和 \"no\""
      ],
      answer: 1,
      explanation: "字符串切片遵循「左闭右开」[N, M) 原则：索引 1 是 'y'，2 是 't'，3 是 'h'（不含4），故 s[1:4] 为 \"yth\"；s[-2:] 从倒数第2个到末尾为 \"on\"。"
    },
    {
      id: "c3_4",
      chapter: 3,
      fromMock: false,
      outOfScope: false,
      question: "表达式 chr(ord('a') + 2) 的计算结果是？",
      options: ["'b'", "'c'", "99", "'C'"],
      answer: 1,
      explanation: "ord('a') 返回字符 'a' 的 Unicode 编码 97，97 + 2 = 99，chr(99) 返回对应的字符 'c'。这也是模拟卷第11题生成小写字母表的核心原理！"
    },
    {
      id: "c3_5",
      chapter: 3,
      fromMock: false,
      outOfScope: false,
      question: "执行 \"{0:.2f}\".format(3.14159) 的输出结果是？",
      options: ["3.14", "3.141", "3.15", "03.14"],
      answer: 0,
      explanation: "format() 格式控制中，.2f 表示浮点数四舍五入保留 2 位小数。"
    },

    // ===== 第4章 高频预测题 =====
    {
      id: "c4_1",
      chapter: 4,
      fromMock: false,
      outOfScope: false,
      question: "在 Python 中，range(1, 10, 2) 生成的整数序列是？",
      options: [
        "1, 3, 5, 7, 9",
        "1, 2, 4, 6, 8, 10",
        "1, 3, 5, 7, 9, 11",
        "0, 2, 4, 6, 8"
      ],
      answer: 0,
      explanation: "range(start, end, step) 是左闭右开区间 [1, 10)，步长为 2，所以依次产生 1, 3, 5, 7, 9。"
    },
    {
      id: "c4_2",
      chapter: 4,
      fromMock: false,
      outOfScope: false,
      question: "关于循环中的 break 和 continue 语句，以下描述正确的是？",
      options: [
        "break 结束本次循环，继续下一次循环",
        "continue 直接跳出整个当前循环体",
        "break 跳出当前整个循环，continue 跳过本次循环剩余语句进入下一次循环",
        "break 和 continue 只能用在 while 循环中"
      ],
      answer: 2,
      explanation: "课件第四章 slide 67：break 中断当前整个循环（跳出循环结构）；continue 仅中断本次循环，继续判断下一次循环。两者在 for 和 while 中均可使用。"
    },
    {
      id: "c4_3",
      chapter: 4,
      fromMock: false,
      outOfScope: false,
      question: "逻辑表达式 (5 % 3 == 1) or (not 3 > 5) 的值是？",
      options: ["True", "False", "1", "报错"],
      answer: 0,
      explanation: "5 % 3 == 2，故左侧为 False；3 > 5 为 False，not False 为 True；False or True 结果为 True。"
    },

    // ===== 第5章 高频预测题 =====
    {
      id: "c5_1",
      chapter: 5,
      fromMock: false,
      outOfScope: false,
      question: "以下组合数据类型中，属于「不可变序列」的是？",
      options: ["列表 (list)", "元组 (tuple)", "集合 (set)", "字典 (dict)"],
      answer: 1,
      explanation: "课件第五章 slide 9：元组是不可变序列（定义后不能增删改元素）；列表是可变序列；集合和字典不是序列（无索引切片）。"
    },
    {
      id: "c5_2",
      chapter: 5,
      fromMock: false,
      outOfScope: false,
      question: "关于列表排序方法 ls.sort() 和内置函数 sorted(ls)，以下说法正确的是？",
      options: [
        "ls.sort() 返回新列表，不改变原列表",
        "sorted(ls) 对原列表进行永久性排序，返回 None",
        "ls.sort() 直接修改原列表（永久排序），sorted(ls) 返回排序后的新列表（临时排序）",
        "两者都不能进行降序排序"
      ],
      answer: 2,
      explanation: "课件第五章 slide 30-31：ls.sort() 原地永久排序；sorted(ls) 返回新列表不改变原列表。两者都可通过 reverse=True 实现降序。"
    },
    {
      id: "c5_3",
      chapter: 5,
      fromMock: false,
      outOfScope: false,
      question: "在 Python 中，创建一个空集合和创建一个空字典的正确方式分别是？",
      options: [
        "s = {} 和 d = dict()",
        "s = set() 和 d = {}",
        "s = [] 和 d = {}",
        "s = () 和 d = {}"
      ],
      answer: 1,
      explanation: "高频必考坑点！{} 创建的是空字典，创建空集合必须使用 set()。"
    },
    {
      id: "c5_4",
      chapter: 5,
      fromMock: false,
      outOfScope: false,
      question: "已知集合 S = {1, 2, 3}，T = {2, 3, 4}，则 S & T 和 S - T 的结果分别是？",
      options: [
        "{1, 2, 3, 4} 和 {1}",
        "{2, 3} 和 {1}",
        "{2, 3} 和 {4}",
        "{1, 4} 和 {1}"
      ],
      answer: 1,
      explanation: "集合操作符：| 并集、& 交集、- 差集（在S中但不在T中）、^ 补集/对称差。所以 S & T = {2, 3}，S - T = {1}。"
    },
    {
      id: "c5_5",
      chapter: 5,
      fromMock: false,
      outOfScope: false,
      question: "访问字典 d 中可能不存在的键 k 时，为避免报错并指定默认值 0，应使用？",
      options: ["d[k]", "d.get(k, 0)", "d.pop(k)", "d.keys(k, 0)"],
      answer: 1,
      explanation: "课件第五章 slide 78-79：d[k] 在键不存在时会触发 KeyError；d.get(k, 0) 在键不存在时安全返回默认值 0（词频统计常用 counts[w] = counts.get(w, 0) + 1）。"
    },

    // ===== 第6章 高频预测题 =====
    {
      id: "c6_1",
      chapter: 6,
      fromMock: false,
      outOfScope: false,
      question: "在 Windows 系统中，使用 open() 读取一个 UTF-8 编码的中文文本文件时，为避免乱码或解码报错，正确的写法是？",
      options: [
        "open('data.txt', 'w', encoding='utf-8')",
        "open('data.txt', 'r', encoding='utf-8')",
        "open('data.txt', 'rb', encoding='utf-8')",
        "open('data.txt', 'a')"
      ],
      answer: 1,
      explanation: "课件第六章 slide 22-24：Windows 默认编码为 ANSI(GBK)，读取 UTF-8 文件时需显式指定 encoding='utf-8'，且读取模式为 'r'。"
    },
    {
      id: "c6_2",
      chapter: 6,
      fromMock: false,
      outOfScope: false,
      question: "读取文本文件每行后，常使用 line.strip().split() 进行处理，这两个方法的作用依次是？",
      options: [
        "按空格合并字符串 → 去除中间空格",
        "去除行首尾空白符（含换行符\\n） → 按空白符切分为列表",
        "转为小写 → 替换标点",
        "删除第一行 → 返回字典"
      ],
      answer: 1,
      explanation: "课件第六章 slide 31-32：strip() 去除首尾空格及 \\n 换行符；split() 默认按空白符分割并返回字符串列表。这是第15题读取 record.txt 的核心套路！"
    },

    // ===== 第7章 高频预测题 =====
    {
      id: "c7_1",
      chapter: 7,
      fromMock: false,
      outOfScope: false,
      question: "在函数内部如果要修改外部定义的全局变量的值，必须使用哪个关键字声明？",
      options: ["local", "global", "return", "def"],
      answer: 1,
      explanation: "课件第七章 slide 32-33：若需在函数内部修改全局变量的值，必须显式使用 global 关键字声明。"
    },
    {
      id: "c7_2",
      chapter: 7,
      fromMock: false,
      outOfScope: false,
      question: "面向对象编程（OOP）的三大基本特征是？",
      options: [
        "顺序、分支、循环",
        "抽象、自动化、模块化",
        "封装、继承、多态",
        "类、方法、变量"
      ],
      answer: 2,
      explanation: "课件第七章 slide 78：面向对象编程具有三大特性——封装、继承、多态。"
    },
    {
      id: "c7_3",
      chapter: 7,
      fromMock: false,
      outOfScope: false,
      question: "在 Python 类定义中，每当创建一个新实例时都会自动执行的初始化魔术方法是？",
      options: ["__main__()", "__init__()", "__str__()", "__class__()"],
      answer: 1,
      explanation: "课件第七章 slide 67-68：__init__(self, ...) 是类的初始化方法，创建实例时自动调用。"
    },
    {
      id: "c7_4",
      chapter: 7,
      fromMock: false,
      outOfScope: false,
      question: "使用 lambda 定义匿名函数 f = lambda x, y: x * y，调用 f(3, 4) 的结果是？",
      options: ["7", "12", "81", "报错"],
      answer: 1,
      explanation: "lambda 用于定义一行简单的匿名函数，lambda x, y: x * y 等价于返回 x * y 的函数，f(3, 4) 返回 12。"
    },

    // ===== 第8章 高频预测题 =====
    {
      id: "c8_1",
      chapter: 8,
      fromMock: false,
      outOfScope: false,
      question: "在 Python 的 tkinter 模块中，关于控件布局方法 pack() 和 grid()，以下说法正确的是？",
      options: [
        "同一个父容器中可以随意混合使用 pack() 和 grid()",
        "pack() 默认自上而下排列控件，grid() 基于二维网格行列定位，两者不能在同一父容器中混用",
        "grid() 的起始行号和列号是从 1 开始的",
        "不调用任何布局方法，控件也能自动显示在窗口中"
      ],
      answer: 1,
      explanation: "课件第八章 slide 16-20：grid() 与 pack() 不能混合使用；grid() 的行/列号从 0 开始；控件必须调用 pack()/grid()/place() 之一才会显示。"
    },
    {
      id: "c8_2",
      chapter: 8,
      fromMock: false,
      outOfScope: false,
      question: "在 tkinter 中，创建按钮绑定无参响应函数 calc 时，正确的写法是？",
      options: [
        "Button(root, text='计算', command=calc())",
        "Button(root, text='计算', command=calc)",
        "Button(root, text='计算', click=calc)",
        "Button(root, text='计算', value=calc)"
      ],
      answer: 1,
      explanation: "课件第八章 slide 32 重点强调：直接调用函数为 command=函数名，「注意函数名后面不要加括号」！若需传参则用 command=lambda: func(arg)。"
    },
    {
      id: "c8_3",
      chapter: 8,
      fromMock: false,
      outOfScope: false,
      question: "在 tkinter 中，要获取单行输入框 Entry 实例 ent 中用户输入的内容，以及动态更新标签 lbl 的文本，分别应使用？",
      options: [
        "ent.read() 和 lbl.write()",
        "ent.get() 和 lbl.configure(text=...)（或 lbl.config(text=...)）",
        "ent.input() 和 lbl.print()",
        "ent.text() 和 lbl.set()"
      ],
      answer: 1,
      explanation: "课件第八章 slide 24-30：Entry 取值用 get()，清空用 delete(0, END)；Label 更新文本用 configure(text=...) 或绑定的 StringVar 的 set() 方法。"
    },
    {
      id: "c8_4",
      chapter: 8,
      fromMock: false,
      outOfScope: false,
      question: "在 tkinter 中，创建一组互斥的单选按钮（Radiobutton）时，关键是要让它们？",
      options: [
        "拥有相同的 text 属性",
        "绑定同一个 variable（如 IntVar() 或 StringVar()），但各自设置不同的 value 值",
        "分别绑定不同的 variable，且设置相同的 value 值",
        "使用 Checkbutton 替代"
      ],
      answer: 1,
      explanation: "课件第八章 slide 39-42：同一组单选按钮必须共享同一个 variable（例如 var = IntVar()），并赋予互不相同的 value，这样才能互斥，并通过 var.get() 获取当前选中的值。这也是模拟卷第14题的核心！"
    },
    {
      id: "hw_f1",
      chapter: 7,
      fromMock: false,
      outOfScope: false,
      question: "【作业强化 · 函数】定义函数 def countSelectedFruit(one, *others): 并调用 countSelectedFruit('苹果', '香蕉', '梨')，则函数体内 others 的类型和值分别是？",
      options: [
        "列表 ['香蕉', '梨']",
        "元组 ('香蕉', '梨')",
        "字典 {'香蕉': 1, '梨': 1}",
        "字符串 '香蕉,梨'"
      ],
      answer: 1,
      explanation: "来自你 11月16日作业 8_3.py：带单个星号的可变参数 *args（如 *otherfruits）会把多余的位置实参自动打包成一个「元组」tuple。"
    },
    {
      id: "hw_f2",
      chapter: 7,
      fromMock: false,
      outOfScope: false,
      question: "【作业强化 · 函数】若函数体内只写了 print(res) 而没有写 return res，那么执行 x = func() 后，变量 x 的值是？",
      options: ["res 的值", "0", "None", "程序报错"],
      answer: 2,
      explanation: "高频混淆点！print() 只是把结果打印到屏幕，并没有把值交回给调用者；函数没有写 return 时默认返回 None。要让外面变量接收结果必须写 return。"
    },
    {
      id: "hw_f3",
      chapter: 7,
      fromMock: false,
      outOfScope: false,
      question: "【作业强化 · 函数】在类似你 11月30日点餐作业 10_3.py 的代码中，按钮函数 ok() 需要修改外部全局变量 total 的值，函数第一行必须写什么？",
      options: [
        "nonlocal total",
        "global total",
        "return total",
        "不用写任何声明，直接 total = 0 即可"
      ],
      answer: 1,
      explanation: "在函数内部「读取」全局变量可以不用声明，但只要对全局变量「重新赋值/修改」（如 total = 0 或 total += 5），必须先写 global total，否则 Python 会报 UnboundLocalError。"
    },
    {
      id: "hw_file1",
      chapter: 6,
      fromMock: false,
      outOfScope: false,
      question: "【作业强化 · 文件】参考你 11月9日作业 7_1.py，执行 lines = f1.readlines() 后，变量 lines 中每个元素的末尾通常会带着什么字符（除最后一行外）？",
      options: ["逗号 ','", "换行符 '\\n'", "制表符 '\\t'", "空字符串 ''"],
      answer: 1,
      explanation: "readlines() 读取每行时不会去掉行尾的换行符 '\\n'，所以循环中第一件事永远是 line = line.strip()！"
    },
    {
      id: "hw_file2",
      chapter: 6,
      fromMock: false,
      outOfScope: false,
      question: "【作业强化 · 文件】参考你 11月9日作业 7_4.py，向新文件 f2 逐行写入数据并保证每条记录占一行，正确的写法是？",
      options: [
        "f2.write(line + ',' + province)",
        "f2.write(line + ',' + province + '\\n')",
        "f2.writeline(line + ',' + province)",
        "print(line, file=f2.close())"
      ],
      answer: 1,
      explanation: "文件对象的 write() 方法不会像 print() 那样自动换行！写入一行数据结尾必须手动拼接 '\\n'。"
    },
    {
      id: "hw_gui1",
      chapter: 8,
      fromMock: false,
      outOfScope: false,
      question: "【作业强化 · GUI】在你 11月30日登录作业 10_1.py 中，主窗体 root 内同时用到了 pack() 和 grid() 却没有报错，原因是什么？",
      options: [
        "新版本 Python 允许随意混用 pack() 和 grid()",
        "因为先创建了 Frame(root) 并对 Frame 调用 pack()，再把 Label/Entry 用 grid() 放进了 Frame 里（各自属于不同父容器）",
        "因为 Label 只能用 grid()，Button 只能用 pack()",
        "因为设置了 sticky=E"
      ],
      answer: 1,
      explanation: "核心规则：同一父容器内不能混用 pack() 和 grid()；但通过 Frame() 嵌套一个子容器，Frame 自身在 root 里用 pack()，Frame 里面的控件用 grid()，就是非常标准的布局技巧！"
    },
    {
      id: "hw_gui2",
      chapter: 8,
      fromMock: false,
      outOfScope: false,
      question: "【作业强化 · GUI】参考你 11月30日水果统计作业 10_2.py，向多行文本框 Text 控件 txt 末尾追加一行文字，以及清空单行输入框 ent 的内容，分别应调用？",
      options: [
        "txt.append(text) 和 ent.clear()",
        "txt.insert(END, text) 和 ent.delete(0, END)",
        "txt.write(text) 和 ent.remove()",
        "txt.config(text=...) 和 ent.set('')"
      ],
      answer: 1,
      explanation: "GUI 高频必记：Text 插入末尾用 txt.insert(END, 字符串)；Entry 清空内容用 ent.delete(0, END)；Label 修改文字用 lb.config(text=...) 或 lb.configure(text=...)。"
    },
    {
      id: "hw_gui3",
      chapter: 8,
      fromMock: false,
      outOfScope: false,
      question: "【作业强化 · GUI】对比单选按钮 Radiobutton（模拟卷14题）与复选框 Checkbutton（作业10_3点餐），两者绑定 variable 最大的区别是？",
      options: [
        "Radiobutton 同一组必须共享 1 个 variable（不同 value）；Checkbutton 每个选项通常各自绑定独立的 IntVar()",
        "Checkbutton 不需要调用 .get() 获取状态",
        "Radiobutton 只能绑定 StringVar，Checkbutton 只能绑定 IntVar",
        "两者没有任何区别，写法完全相同"
      ],
      answer: 0,
      explanation: "一句口诀记住：单选互斥「多按钮共用 1 个变量，靠 value 区分谁被选中」；多选独立「每个复选框各自 1 个 IntVar()，get()==1 表示勾选，==0 表示未选」。"
    },

    // ===== 模拟卷3 原题 (1-10) + 复习PPT高频考点 =====
    {
      id: "m3_1",
      chapter: 1,
      fromMock: true,
      mockSet: 3,
      outOfScope: false,
      question: "【模拟卷3 第1题】关于计算思维在解决实际问题中的应用描述，以下哪一项是正确描述？",
      options: [
        "计算思维只适用于计算机科学领域的问题，对于其他领域问题帮助不大",
        "在解决交通拥堵问题时，计算思维可以通过分析交通流量数据，建立数学模型，但无法提出实际可行的解决方案",
        "利用计算思维解决问题时，首先需要对问题进行抽象和分解，然后设计算法，最后通过编程实现并验证算法的有效性",
        "计算思维强调的是人的思维过程，与计算机技术和工具的使用没有关系"
      ],
      answer: 2,
      explanation: "计算思维求解问题的标准流程：抽象与分解问题 → 设计求解算法 → 编程自动化实现并验证结果（对应第一章操作性定义）。"
    },
    {
      id: "m3_2",
      chapter: 3,
      fromMock: true,
      mockSet: 3,
      outOfScope: false,
      question: "【模拟卷3 第2题】在Python中，以下哪个是合法的浮点数表示？",
      options: ["30", "'5'", "2e3.5", "5e-2"],
      answer: 3,
      explanation: "高频坑点！30 是整数 int；'5' 带引号是字符串 str；科学计数法 e/E 后面的指数必须是整数，2e3.5 非法；5e-2 表示 5×10⁻² = 0.05，是合法浮点数！"
    },
    {
      id: "m3_3",
      chapter: 4,
      fromMock: true,
      mockSet: 3,
      outOfScope: false,
      question: "【模拟卷3 第3题】关于 Python 中的条件语句，以下哪项正确？",
      options: [
        "if-elif-else结构中必须有else部分",
        "条件表达式只能使用比较运算符（如 ==、>、< 等）",
        "多个条件判断可以使用逻辑运算符and、or和not来组合",
        "条件语句不能嵌套使用"
      ],
      answer: 2,
      explanation: "复习PPT Slide 38：条件连接符用 and / or / not；else 分支是可选的；条件表达式可以是任何产生布尔结果的表达式；分支语句允许嵌套。"
    },
    {
      id: "m3_4",
      chapter: 5,
      fromMock: true,
      mockSet: 3,
      outOfScope: false,
      question: "【模拟卷3 第4题】以下关于Python列表的描述，错误的是？",
      options: [
        "列表中的元素可以是不同的数据类型",
        "可以使用切片操作获取列表的子列表",
        "列表的长度是固定的，不能动态改变",
        "可以使用append()方法向列表末尾添加元素"
      ],
      answer: 2,
      explanation: "列表（list）是可变序列，可以通过 append()、insert()、del、pop()、remove() 动态增加或删除元素，长度不是固定的（元组 tuple 才是不可变的）。"
    },
    {
      id: "m3_5",
      chapter: 6,
      fromMock: true,
      mockSet: 3,
      outOfScope: false,
      question: "【模拟卷3 第5题】在Python中，使用文件操作时，以下哪种打开模式可以同时进行读取和写入操作？",
      options: ["'r'", "'w'", "'a'", "'r+'"],
      answer: 3,
      explanation: "'r' 只读；'w' 覆盖写；'a' 追加写；带有 '+' 号的模式如 'r+' 表示读写模式，可以同时读取和写入。"
    },
    {
      id: "m3_6",
      chapter: 7,
      fromMock: true,
      mockSet: 3,
      outOfScope: false,
      question: "【模拟卷3 第6题】以下关于 Python 函数的描述中，哪一项是错误的？",
      options: [
        "函数可以返回多个值，使用元组来接收",
        "函数名必须以字母开头，后面可以跟数字、字母或下划线",
        "函数可以没有参数，也可以有多个参数",
        "函数必须有返回值"
      ],
      answer: 3,
      explanation: "复习PPT Slide 44 明确区分「函数无返回值」和「函数有返回值」。函数不一定要写 return，没有 return 时默认返回 None。"
    },
    {
      id: "m3_7",
      chapter: 9,
      fromMock: true,
      mockSet: 3,
      outOfScope: true,
      question: "【模拟卷3 第7题 · 超纲了解】以下哪个Python库常用于数据可视化？",
      options: ["Pandas", "Matplotlib", "TensorFlow", "PyTorch"],
      answer: 1,
      explanation: "Matplotlib 是 Python 最常用的绘图/数据可视化库；Pandas 用于数据分析；TensorFlow 和 PyTorch 是深度学习框架。（注：对应第9章，期末只考到第8章）"
    },
    {
      id: "m3_8",
      chapter: 3,
      fromMock: true,
      mockSet: 3,
      outOfScope: false,
      question: "【模拟卷3 第8题】在Python中处理字符串时，以下哪个方法可以用来查找子串在字符串中的位置？",
      options: ["find()", "replace()", "split()", "join()"],
      answer: 0,
      explanation: "s.find(sub) 返回子串第一次出现的索引下标（找不到返回 -1）。replace() 用于替换，split() 用于切分列表，join() 用于拼接字符串。"
    },
    {
      id: "m3_9",
      chapter: 10,
      fromMock: true,
      mockSet: 3,
      outOfScope: true,
      question: "【模拟卷3 第9题 · 超纲了解】当使用Python中的机器学习库进行模型训练时，以下哪项不是常见的步骤？",
      options: ["数据预处理", "模型选择与初始化", "模型微调", "模型评估与调优"],
      answer: 2,
      explanation: "传统机器学习库（如 Scikit-learn）常规流程是数据预处理 → 模型选择与训练 → 模型评估与调优；“模型微调（Fine-tuning）”通常属于预训练大模型阶段。（注：超纲了解即可）"
    },
    {
      id: "m3_10",
      chapter: 11,
      fromMock: true,
      mockSet: 3,
      outOfScope: true,
      question: "【模拟卷3 第10题 · 超纲了解】关于大模型原理和应用的描述，下列哪项是错误的？",
      options: [
        "提示工程旨在通过设计合适的提示，让模型理解任务需求，减少不必要的偏差或误解。",
        "提示词越长越好。",
        "预训练是使用大量无标注数据训练语言模型的过程，它可以赋予了模型一定的通用性，适应多种不同下游任务的能力。",
        "AIGC 的全称是 \"Artificial Intelligence Generated Content\"。"
      ],
      answer: 1,
      explanation: "提示词（Prompt）讲究结构清晰、约束明确，并非越长越好。（注：对应第11章，期末只考到第8章）"
    },
    {
      id: "ppt_1",
      chapter: 3,
      fromMock: false,
      outOfScope: false,
      question: "【复习PPT Slide 14/18】执行 print(\"{0:-^5}\".format(\"py\")) 以及比较 \"a\" >= \"A\" 的结果分别是？",
      options: [
        "\"--py-\" 和 False",
        "\"-py--\" 和 True",
        "\"py---\" 和 True",
        "\"--py-\" 和 True"
      ],
      answer: 1,
      explanation: "复习PPT Slide 14 & 18：{0:-^5} 表示宽度5、用'-'填充、居中对齐('^')，\"py\"占2位剩3个'-'，居中为\"-py--\"（或左1右2）；字符编码顺序 '0'~'9' < 'A'~'Z' < 'a'~'z' < 汉字，故 \"a\">=\"A\" 为 True！"
    },
    {
      id: "ppt_2",
      chapter: 6,
      fromMock: false,
      outOfScope: false,
      question: "【复习PPT Slide 63】若文本文件 scores.txt 的第 1 行是表头“学号 姓名 性别 语文 数学 英语”，读取数据前应先用哪条语句跳过表头，并在最后确保写入文件真正生效？",
      options: [
        "先 f1.read()，最后无需关闭",
        "先 f1.readline() 读走第一行，最后必须调用 f2.close()",
        "先 f1.readlines()，最后用 f2.open()",
        "直接用 int() 转换第一行即可"
      ],
      answer: 1,
      explanation: "复习PPT Slide 63 重点提示！若数据文件第一行是标题/表头，循环前必须先调用一次 f1.readline() 把表头读掉；写文件末尾必须 f2.close()，文件才真正存盘生效！"
    },
    // ==================== 模拟卷 B（完整版 10 道单选） ====================
    {
      id: "mb_1",
      chapter: 1,
      fromMock: true,
      mockSet: "B",
      outOfScope: false,
      question: "【模拟卷B 第1题】关于计算思维中的“分解”思想，以下描述正确的是：",
      options: [
        "将一个复杂问题拆解成若干个更容易解决的小问题。",
        "忽略问题的细节，只关注主要特征。",
        "设计一系列指令一步步解决问题。",
        "通过实验验证算法的正确性。"
      ],
      answer: 0,
      explanation: "分解（Decomposition）是把复杂问题拆解为若干更小的子问题；B 是抽象（Abstraction），C 是算法设计（Algorithm）。"
    },
    {
      id: "mb_2",
      chapter: 3,
      fromMock: true,
      mockSet: "B",
      outOfScope: false,
      question: "【模拟卷B 第2题】在 Python 中，以下哪个表达式的结果为 False？",
      options: [
        "not (3 > 5)",
        "'abc' < 'abd'",
        "[1, 2] + [3] == [1, 2, 3]",
        "(1, 2, 3) == [1, 2, 3]"
      ],
      answer: 3,
      explanation: "D 选项中 (1, 2, 3) 是元组（tuple），[1, 2, 3] 是列表（list），类型不同，比较结果为 False。"
    },
    {
      id: "mb_3",
      chapter: 5,
      fromMock: true,
      mockSet: "B",
      outOfScope: false,
      question: "【模拟卷B 第3题】关于 Python 的元组(Tuple)，以下说法错误的是：",
      options: [
        "元组使用小括号 () 表示。",
        "元组中的元素一旦定义，不能修改(不可变)。",
        "元组中不能包含列表作为元素。",
        "只有一个元素的元组需要在元素后加逗号，如 (1,)。"
      ],
      answer: 2,
      explanation: "元组本身不能增删替换元素位置，但内部可以包含列表等可变对象，例如 ([1, 2], 3) 是完全合法的。"
    },
    {
      id: "mb_4",
      chapter: 3,
      fromMock: true,
      mockSet: "B",
      outOfScope: false,
      question: "【模拟卷B 第4题】运行代码 print(\"{:.2f}\".format(3.14159)) 的输出结果是：",
      options: [
        "3.14159",
        "3.14",
        "3.15",
        "3.1"
      ],
      answer: 1,
      explanation: "{:.2f} 表示按浮点数保留 2 位小数并四舍五入，3.14159 输出为 3.14。"
    },
    {
      id: "mb_5",
      chapter: 2,
      fromMock: true,
      mockSet: "B",
      outOfScope: false,
      question: "【模拟卷B 第5题】想要安装第三方的 Python 库(如 pandas)，通常在命令行使用的工具命令是：",
      options: [
        "import",
        "pip install",
        "setup",
        "python run"
      ],
      answer: 1,
      explanation: "pip 是 Python 的包管理工具，安装第三方库使用 pip install 库名；import 用于在代码里导入已安装的库。"
    },
    {
      id: "mb_6",
      chapter: 6,
      fromMock: true,
      mockSet: "B",
      outOfScope: false,
      question: "【模拟卷B 第6题】在 Python 文件操作中，若想以“追加”模式写入文件，应使用的模式字符是：",
      options: [
        "'r'",
        "'w'",
        "'a'",
        "'x'"
      ],
      answer: 2,
      explanation: "'a'（append）表示追加写入，保留原内容并在末尾继续写；'r' 只读，'w' 覆盖写入，'x' 独占创建。"
    },
    {
      id: "mb_7",
      chapter: 7,
      fromMock: true,
      mockSet: "B",
      outOfScope: false,
      question: "【模拟卷B 第7题】下列关于 Python 函数的描述，正确的是：",
      options: [
        "函数内部定义的变量(局部变量)在函数外部也可以直接使用。",
        "def 关键字用于调用函数。",
        "函数的参数可以设置默认值，设置了默认值的参数必须放在形参列表的最后。",
        "一个函数只能有一条 return 语句。"
      ],
      answer: 2,
      explanation: "默认参数必须放在必选参数之后；局部变量仅在函数内有效；def 用于定义函数；函数体可写多条 return，但单次调用最多执行一条。"
    },
    {
      id: "mb_8",
      chapter: 9,
      fromMock: true,
      mockSet: "B",
      outOfScope: true,
      question: "【模拟卷B 第8题 · 超纲了解】以下哪个 Python 库最适合用于处理表格数据(如 Excel 文件、CSV 文件)？",
      options: [
        "math",
        "pandas",
        "turtle",
        "time"
      ],
      answer: 1,
      explanation: "pandas 提供 DataFrame 表格结构，是处理 Excel/CSV 数据最常用的库。（超纲了解即可）"
    },
    {
      id: "mb_9",
      chapter: 10,
      fromMock: true,
      mockSet: "B",
      outOfScope: true,
      question: "【模拟卷B 第9题 · 超纲了解】在人工智能领域，通过给模型提供大量带标签的数据(如猫和狗的图片及对应名称)进行训练，这种学习方式被称为：",
      options: [
        "监督学习 (Supervised Learning)",
        "无监督学习 (Unsupervised Learning)",
        "强化学习 (Reinforcement Learning)",
        "生成式对抗网络 (GAN)"
      ],
      answer: 0,
      explanation: "使用带标签的数据进行训练属于监督学习；无监督学习使用无标签数据。（超纲了解即可）"
    },
    {
      id: "mb_10",
      chapter: 11,
      fromMock: true,
      mockSet: "B",
      outOfScope: true,
      question: "【模拟卷B 第10题 · 超纲了解】关于生成式人工智能(AIGC)和提示工程(Prompt Engineering)，以下说法错误的是：",
      options: [
        "提示词(Prompt)的质量直接影响大模型的输出结果。",
        "角色设定(Role Play)是优化提示词的常见技巧之一。",
        "大语言模型(LLM)不仅能生成文本，还能理解上下文。",
        "大模型生成的知识永远是准确的，不需要人工核验。"
      ],
      answer: 3,
      explanation: "大模型存在“幻觉”现象，可能输出错误信息，重要结论必须人工核验。（超纲了解即可）"
    },
    // ==================== 模拟卷 C（完整版 10 道单选） ====================
    {
      id: "mc_1",
      chapter: 1,
      fromMock: true,
      mockSet: "C",
      outOfScope: false,
      question: "【模拟卷C 第1题】计算思维的核心特征不包括以下哪一项？",
      options: [
        "抽象 (Abstraction)",
        "自动化 (Automation)",
        "分解 (Decomposition)",
        "制造 (Manufacturing)"
      ],
      answer: 3,
      explanation: "计算思维的核心特征包括抽象、分解、算法设计、模式识别与自动化，不包含“制造”。"
    },
    {
      id: "mc_2",
      chapter: 2,
      fromMock: true,
      mockSet: "C",
      outOfScope: false,
      question: "【模拟卷C 第2题】下列哪个标识符在 Python 中是合法的？",
      options: [
        "2024_year",
        "if",
        "My_Name",
        "student-id"
      ],
      answer: 2,
      explanation: "A 以数字开头不合法；B 是保留关键字不合法；D 含中划线（减号）不合法；C 仅由字母和下划线组成，合法。"
    },
    {
      id: "mc_3",
      chapter: 5,
      fromMock: true,
      mockSet: "C",
      outOfScope: false,
      question: "【模拟卷C 第3题】表达式 [1, 2, 3] * 3 的执行结果是？",
      options: [
        "[3, 6, 9]",
        "[1, 2, 3, 1, 2, 3, 1, 2, 3]",
        "[[1, 2, 3], [1, 2, 3], [1, 2, 3]]",
        "报错，列表不支持乘法"
      ],
      answer: 1,
      explanation: "列表乘以整数 n 表示将列表元素重复拼接 n 次，结果为 [1, 2, 3, 1, 2, 3, 1, 2, 3]。"
    },
    {
      id: "mc_4",
      chapter: 3,
      fromMock: true,
      mockSet: "C",
      outOfScope: false,
      question: "【模拟卷C 第4题】下列关于字符串处理的描述，错误的是？",
      options: [
        "strip() 方法用于去除字符串两端的空白字符。",
        "'abc'.upper() 的结果是 'abc'",
        "replace() 方法可以替换字符串中的指定内容。",
        "字符串是不可变对象，不能直接修改其中某个下标的字符。"
      ],
      answer: 1,
      explanation: ".upper() 将字母全部转为大写，因此 'abc'.upper() 的结果是 'ABC'，不是 'abc'。"
    },
    {
      id: "mc_5",
      chapter: 5,
      fromMock: true,
      mockSet: "C",
      outOfScope: false,
      question: "【模拟卷C 第5题】想要定义一个空集合，应该使用以下哪种方式？",
      options: [
        "s = {}",
        "s = []",
        "s = set()",
        "s = (,)"
      ],
      answer: 2,
      explanation: "{} 创建的是空字典，[] 是空列表，空集合必须用函数 set() 创建。"
    },
    {
      id: "mc_6",
      chapter: 6,
      fromMock: true,
      mockSet: "C",
      outOfScope: false,
      question: "【模拟卷C 第6题】在文件操作中，若想打开文件进行写入，且如果文件不存在则创建，如果存在则覆盖原内容，应使用哪个模式？",
      options: [
        "'r'",
        "'w'",
        "'a'",
        "'x'"
      ],
      answer: 1,
      explanation: "'w'（write）模式不存在则新建、存在则清空覆盖原内容。"
    },
    {
      id: "mc_7",
      chapter: 7,
      fromMock: true,
      mockSet: "C",
      outOfScope: false,
      question: "【模拟卷C 第7题】代码 def func(a, b=10): return a+b，调用 func(5) 的结果是？",
      options: [
        "5",
        "10",
        "15",
        "报错，缺少参数"
      ],
      answer: 2,
      explanation: "形参 b 有默认值 10，调用 func(5) 时 a=5、b 取默认值 10，返回 5 + 10 = 15。"
    },
    {
      id: "mc_8",
      chapter: 9,
      fromMock: true,
      mockSet: "C",
      outOfScope: true,
      question: "【模拟卷C 第8题 · 超纲了解】在 Python 数据分析中，常用于生成词云图（Word Cloud）的库是？",
      options: [
        "pandas",
        "jieba",
        "wordcloud",
        "requests"
      ],
      answer: 2,
      explanation: "wordcloud 用于生成词云图；jieba 用于中文分词；pandas 用于表格数据分析。（超纲了解即可）"
    },
    {
      id: "mc_9",
      chapter: 10,
      fromMock: true,
      mockSet: "C",
      outOfScope: true,
      question: "【模拟卷C 第9题 · 超纲了解】关于“过拟合 (Overfitting)”现象，以下描述正确的是？",
      options: [
        "模型在训练集上表现很差，测试集上也很差",
        "模型在训练集上表现很好，但在测试集（新数据）上表现很差",
        "模型能很好地泛化到未知数据",
        "通常是因为训练数据太少或模型太简单导致的"
      ],
      answer: 1,
      explanation: "过拟合指模型把训练数据死记硬背下来，训练集表现很好但泛化差、测试集表现差。（超纲了解即可）"
    },
    {
      id: "mc_10",
      chapter: 11,
      fromMock: true,
      mockSet: "C",
      outOfScope: true,
      question: "【模拟卷C 第10题 · 超纲了解】大型语言模型（如 Transformer 架构）中，“Token”指的是？",
      options: [
        "模型的 API 密钥",
        "文本处理的基本单位（可以是字、词或子词）",
        "模型的训练时间单位",
        "神经网络的层数"
      ],
      answer: 1,
      explanation: "Token（词元）是大模型切分和理解文本的基本单位，可能是字、词或子词。（超纲了解即可）"
    }
  ],

  // 2. 程序填空题（模拟卷2 第11-13题原题 + 3道高频仿真实战题）
  blanks: [
    {
      id: "b11",
      title: "【模拟卷2 第11题 · 原题】随机生成8位小写字母密码",
      tag: "模拟卷原题 · Ch3/4/5",
      desc: "编写程序，利用随机数生成由小写字符组成的密码，长度为8。",
      console: "生成的密码是： kflqkeyn",
      codeLines: [
        "___1___   #引入随机函数库",
        "source = []",
        "for i in range(26):",
        "    ___2___(chr(i + ord('a')))",
        "password = []",
        "#循环生成每个密码字码",
        "for i in ___3___:",
        "    index = ___4___   #随机选择索引值",
        "    password.append(___5___)",
        "passwordStr = \"\".join(password)",
        "print(\"生成的密码是：\", passwordStr)"
      ],
      answers: {
        1: ["import random"],
        2: ["source.append"],
        3: ["range(8)", "range(0,8)", "range(0, 8)"],
        4: ["random.randint(0,25)", "random.randint(0, 25)", "random.randrange(26)", "random.randrange(0,26)", "random.randrange(0, 26)"],
        5: ["source[index]"]
      },
      hints: [
        "【1】导入随机数标准库",
        "【2】向列表 source 末尾追加元素的方法",
        "【3】密码长度为 8，需要循环 8 次",
        "【4】source 有 26 个元素，合法下标是 0 到 25（注意 randint 两端闭区间！）",
        "【5】根据随机下标 index 从 source 中取出对应字符"
      ],
      explanation: "核心考点：① import random；② 列表追加用 source.append(...)；③ 确定次数循环 8 次用 range(8)；④ random.randint(0, 25) 生成 [0, 25] 的闭区间随机整数（切忌写成 randint(0, 26) 导致越界！）；⑤ 通过索引 source[index] 取字母。"
    },
    {
      id: "b12",
      title: "【模拟卷2 第12题 · 原题】字典循环录入学生选课门数",
      tag: "模拟卷原题 · Ch4/5",
      desc: "循环录入每名同学 stuID 选修的课程数目，存放在字典变量中。用户可以多次输入，学号和选课门数之间用空格分隔。直接回车表示输入结束。遍历字典，显示所有录入同学信息。",
      console: "请输入学生学号和选课门数（3401 12）：340001 3\n请输入学生学号和选课门数（3401 12）：340004 5\n请输入学生学号和选课门数（3401 12）：340001 3\n此学生已输入\n请输入学生学号和选课门数（3401 12）：340005 1\n请输入学生学号和选课门数（3401 12）：\n已录入的学生选修课程信息如下：\n 学号      门数\n*****************\n 340001    3\n 340004    5\n 340005    1",
      codeLines: [
        "stuInfo = {}",
        "while ___1___:",
        "    stuStr = input(\"请输入学生学号和选课门数（3401 12）：\")",
        "    if stuStr == \"\":",
        "        ___2___   #中止循环",
        "    item = ___3___   #切割字符串",
        "    if item[0] in stuInfo:",
        "        print(\"此学生已输入\")",
        "    else:",
        "        ___4___ = eval(item[1])   #将该学生添加到字典",
        "print(\"已录入的学生选修课程信息如下：\")",
        "print(\" 学号      门数\")",
        "print(\"*****************\")",
        "for ID in ___5___:",
        "    print(\" {:<6} {:>4d}\".format(ID, stuInfo[ID]))"
      ],
      answers: {
        1: ["True"],
        2: ["break"],
        3: ["stuStr.split()", "stuStr.split(' ')", "stuStr.split(\" \")"],
        4: ["stuInfo[item[0]]"],
        5: ["stuInfo", "stuInfo.keys()"]
      },
      hints: [
        "【1】半路循环（死循环 + break）的条件，注意首字母大写",
        "【2】直接回车时跳出整个循环的关键字",
        "【3】按空格把字符串 stuStr 切分成列表",
        "【4】以学号 item[0] 为键，添加到字典 stuInfo 中",
        "【5】遍历字典中所有的键（学号 ID）"
      ],
      explanation: "核心考点：① while True + break 是课件第四章强调的「半路循环」经典模板；② stuStr.split() 将输入按空格切成 [学号, 门数]；③ 字典添加元素用 stuInfo[item[0]] = eval(item[1])；④ 遍历字典的键可直接写 for ID in stuInfo: 或 stuInfo.keys()。"
    },
    {
      id: "b13",
      title: "【模拟卷2 第13题 · 原题】函数实现简易汇率计算器",
      tag: "模拟卷原题 · Ch5/7 含易错坑",
      desc: "使用函数实现一个简易的汇率计算器。输入人民币金额，输出对应的外币金额（小数点后保留一位）。",
      console: "请输入人民币金额：100\n请输入要换算的外币种类(usd, euro, yen, pound)：euro\n100人民币换算成欧元是12.1",
      codeLines: [
        "def ___1___:",
        "    rate = {'usd':6.38,'euro':8.27,'yen':0.08,'pound':10.05}",
        "    exchange = round(money/rate[fx], ___2___)",
        "    ___3___",
        "def ___4___():",
        "    rmb = int(input(\"请输入人民币金额：\"))",
        "    money_type = input(\"请输入要换算的外币种类(usd, euro, yen, pound)：\")",
        "    name = {'usd':\"美元\",'euro':\"欧元\",'yen':\"日元\",'pound':\"英镑\"}",
        "    ___5___ = convert(rmb, money_type)",
        "    print(\"{}人民币换算成{}是{}\".format(rmb, name[money_type], coverted_money))",
        "main()"
      ],
      answers: {
        1: ["convert(money,fx)", "convert(money, fx)"],
        2: ["1"],
        3: ["return exchange"],
        4: ["main"],
        5: ["coverted_money"]
      },
      hints: [
        "【1】观察下面调用 convert(rmb, money_type) 以及函数体内使用的变量名 money 和 fx！",
        "【2】题目要求小数点后保留一位，round(数值, 位数)",
        "【3】将计算结果 exchange 返回给调用者",
        "【4】看程序最后一行调用了什么函数",
        "【5】注意拼写坑：仔细看下一行 print 里写的是什么变量名（少了字母 n）"
      ],
      explanation: "考场避坑点：第5空下方的 print 语句里原题把变量拼成了 coverted_money（漏了字母 n），所以第5空必须严格顺着题目填 coverted_money！第1空通过上下文倒推：调用处是 convert(rmb, money_type)，函数体用了 money 和 fx，因此函数头必为 convert(money, fx)。"
    },
    {
      id: "b_ext1",
      title: "【高频变式 1】英文文章词频统计与 Top3 排序",
      tag: "课件第6章核心例题 · Ch5/6/7",
      desc: "读取文本文件 article.txt，统计每个英文单词出现的次数（不区分大小写），并按词频从高到低输出前 3 个单词。",
      console: "the : 1138\nof : 669\nhamlet : 462",
      codeLines: [
        "f = open(\"article.txt\", \"r\", encoding=\"utf-8\")",
        "text = f.read().___1___()   # 统一转为小写",
        "f.close()",
        "for ch in [',', '.', '!', '?']:",
        "    text = text.replace(ch, \" \")",
        "words = text.___2___()",
        "counts = {}",
        "for w in words:",
        "    counts[w] = counts.___3___(w, 0) + 1",
        "items = list(counts.___4___())",
        "items.sort(key=lambda x: ___5___, reverse=True)",
        "for i in range(3):",
        "    print(items[i][0], \":\", items[i][1])"
      ],
      answers: {
        1: ["lower"],
        2: ["split"],
        3: ["get"],
        4: ["items"],
        5: ["x[1]"]
      },
      hints: [
        "【1】将字符串全部变为小写的方法名",
        "【2】按空白符把字符串切分为单词列表",
        "【3】字典安全取值方法（不存在时返回默认值0）",
        "【4】获取字典所有 (键, 值) 键值对的方法",
        "【5】按每个元组的第2个元素（出现次数）排序"
      ],
      explanation: "这是课件第六章 slide 36-44 的重头戏！记住词频统计五步曲：lower() 转小写 → replace 去标点 → split() 分词 → counts.get(w, 0) + 1 计数 → list(counts.items()) 配合 sort(key=lambda x: x[1], reverse=True) 降序排列。"
    },
    {
      id: "b_ext2",
      title: "【高频变式 2】递归函数计算阶乘",
      tag: "课件第7章重点 · Ch7",
      desc: "编写递归函数 fact(n) 计算正整数 n 的阶乘，并在主程序中调用输出 5! 的结果。",
      console: "5的阶乘是：120",
      codeLines: [
        "def fact(n):",
        "    if ___1___:   # 基准情形：n为0或1时返回1",
        "        return ___2___",
        "    else:",
        "        return ___3___   # 递归情形",
        "num = 5",
        "res = ___4___",
        "print(\"{}的阶乘是：{}\".___5___(num, res))"
      ],
      answers: {
        1: ["n==0 or n==1", "n == 0 or n == 1", "n<=1", "n <= 1", "n==1", "n == 1"],
        2: ["1"],
        3: ["n*fact(n-1)", "n * fact(n-1)", "n * fact(n - 1)"],
        4: ["fact(num)", "fact(5)"],
        5: ["format"]
      },
      hints: [
        "【1】递归终止条件（如 n <= 1 或 n == 0 or n == 1）",
        "【2】0! 和 1! 的结果",
        "【3】n! = n × (n-1)!",
        "【4】调用函数计算 num 的阶乘",
        "【5】字符串格式化方法"
      ],
      explanation: "课件第七章 slide 52-55 明确强调递归函数的两个要素：① 基准情形（Base Case，防止无限递归）；② 递归情形（Recursive Case，规模逐步减小：n * fact(n - 1)）。"
    },
    {
      id: "b_ext3",
      title: "【高频变式 3】集合去重统计收货人名单",
      tag: "课件第5章经典例题 · Ch4/5",
      desc: "循环输入快递收货人姓名，自动去除重复姓名，输入 EXIT 时结束并打印所有收货人名单。",
      console: "请输入收货人姓名，输入EXIT时退出: 张三\n请输入收货人姓名，输入EXIT时退出: 李四\n请输入收货人姓名，输入EXIT时退出: 张三\n请输入收货人姓名，输入EXIT时退出: EXIT\n共有 2 位收货人",
      codeLines: [
        "contact_set = ___1___   # 创建空集合",
        "while True:",
        "    name = input(\"请输入收货人姓名，输入EXIT时退出: \")",
        "    if name == \"EXIT\":",
        "        ___2___",
        "    contact_set.___3___(name)   # 向集合添加元素",
        "print(\"共有 {} 位收货人\".format(___4___))",
        "for person in ___5___:",
        "    print(person)"
      ],
      answers: {
        1: ["set()"],
        2: ["break"],
        3: ["add"],
        4: ["len(contact_set)"],
        5: ["contact_set"]
      },
      hints: [
        "【1】注意！创建空集合不能写 {}，要写什么？",
        "【2】退出循环的关键字",
        "【3】集合添加单个元素的方法（列表是 append，集合是？）",
        "【4】获取集合中元素个数的内置函数",
        "【5】遍历集合变量"
      ],
      explanation: "课件第五章 slide 64-65 原例题！必记易混点：空集合用 set()，添加元素用 add()（不是 append），求长度用 len()。"
    },
    {
      id: "b_hw_func",
      title: "【作业重构特训 1 · 函数】带可变参数的多水果随机统计 (对应作业 8_3)",
      tag: "函数专项 · Ch5/7",
      desc: "编写函数 countSelectedFruit(onefruit, *otherfruits)，模拟随机抽取 100 次水果，统计并【返回】所选水果的总次数。",
      console: "第1次共得到 42 个香蕉、草莓、苹果",
      codeLines: [
        "import random",
        "fruits = ['香蕉', '草莓', '苹果', '梨子', '西瓜', '芒果', '葡萄']",
        "___1___ countSelectedFruit(onefruit, ___2___):   # 定义带可变参数的函数",
        "    fruit_count = {}",
        "    for i in range(100):",
        "        fruit = random.___3___(fruits)   # 从列表随机选1个",
        "        fruit_count[fruit] = fruit_count.___4___(fruit, 0) + 1",
        "    total = fruit_count.get(onefruit, 0)",
        "    for f in otherfruits:",
        "        total += fruit_count.get(f, 0)",
        "    ___5___ total   # 把总次数返回给调用处",
        "n1 = countSelectedFruit('香蕉', '草莓', '苹果')",
        "print(\"第1次共得到\", n1, \"个\")"
      ],
      answers: {
        1: ["def"],
        2: ["*otherfruits"],
        3: ["choice"],
        4: ["get"],
        5: ["return"]
      },
      hints: [
        "【1】定义函数的关键字",
        "【2】可变长位置参数（元组参数），前面加一个星号",
        "【3】random 库中从非空序列随机挑选 1 个元素的方法",
        "【4】字典安全计数套路：存在取原值，不存在取默认值 0",
        "【5】将计算好的结果送出函数外部（注意不是 print！）"
      ],
      explanation: "函数万能 3 件套：① def 定义；② 形参接收原料（单个星号 *otherfruits 收成元组）；③ return 把成品送出函数，外面才能用 n1 = ... 接住。"
    },
    {
      id: "b_hw_file",
      title: "【作业重构特训 2 · 文件】读取成绩文件并追加省份写入新文件 (对应作业 7_4)",
      tag: "文件专项 · Ch6",
      desc: "读取 newscore.txt（每行：学号,姓名,班级,成绩），清洗全角逗号后为每位同学随机分配省份，写入新文件 studentinfo.txt。",
      console: "studentinfo.txt 写入完成",
      codeLines: [
        "import random",
        "f1 = open('newscore.txt', 'r', ___1___='utf-8')",
        "lines = f1.___2___()   # 一次性读取所有行到列表",
        "f1.close()",
        "province_list = ['上海市', '江苏省', '浙江省', '安徽省']",
        "f2 = open('studentinfo.txt', ___3___, encoding='utf-8')   # 覆盖写入模式",
        "for line in lines:",
        "    line = line.___4___()   # 去掉首尾空格和换行符",
        "    if line == '': continue",
        "    line = line.replace('，', ',')",
        "    province = random.choice(province_list)",
        "    f2.write(line + ',' + province + ___5___)   # 写入后换行",
        "f2.close()"
      ],
      answers: {
        1: ["encoding"],
        2: ["readlines"],
        3: ["'w'", "\"w\""],
        4: ["strip"],
        5: ["'\\n'", "\"\\n\""]
      },
      hints: [
        "【1】指定文件字符编码的关键字参数名",
        "【2】按行读取整个文件并返回列表的方法（注意有 s）",
        "【3】写入新建/覆盖文件的打开模式字符（带引号）",
        "【4】去除字符串首尾空白与 \\n 的方法",
        "【5】write() 不会自动换行，末尾必须手动拼上什么转义符（带引号）？"
      ],
      explanation: "文件编程 5 步流水线：open(..., encoding='utf-8') → readlines() → for line in lines: line.strip() → 处理字段 → f2.write(... + '\\n') + close()。"
    },
    {
      id: "b_hw_gui1",
      title: "【作业重构特训 3 · GUI】账号密码登录界面 (对应作业 10_1)",
      tag: "GUI专项 · Ch8",
      desc: "使用 Tkinter 制作登录窗体：输入框获取用户名与密码，点击「登录」按钮判断是否为 'aaa'，并在底部标签显示结果。",
      console: "（弹窗显示：用户名 / 密码输入框 + 登录按钮 + 结果标签）",
      codeLines: [
        "from tkinter import *",
        "def login():",
        "    if ent_user.___1___() != \"aaa\":   # 获取输入框内容",
        "        lb_result.___2___(text=\"用户名不存在\")   # 动态改标签文字",
        "    elif ent_pwd.get() != \"aaa\":",
        "        lb_result.config(text=\"密码不正确\")",
        "    else:",
        "        lb_result.config(text=\"登录成功\")",
        "root = ___3___()   # 创建主窗体",
        "root.title(\"用户登录\")",
        "ent_user = Entry(root); ent_user.pack()",
        "ent_pwd = Entry(root); ent_pwd.pack()",
        "Button(root, text=\"登录\", ___4___=login).pack()   # 绑定按钮点击函数",
        "lb_result = Label(root, text=\"\"); lb_result.pack()",
        "root.___5___()   # 启动界面事件循环"
      ],
      answers: {
        1: ["get"],
        2: ["config", "configure"],
        3: ["Tk"],
        4: ["command"],
        5: ["mainloop"]
      },
      hints: [
        "【1】从 Entry 输入框取出文本的方法",
        "【2】更新 Label 文本属性的方法（config 或 configure 均可）",
        "【3】创建 Tkinter 根窗体的类名（注意首字母大写）",
        "【4】Button 绑定响应函数的参数名（注意后面 login 不加括号！）",
        "【5】让窗口持续显示并等待点击事件的主循环方法"
      ],
      explanation: "GUI 最核心 5 个词：Tk() 建窗口、.get() 拿输入、command=函数 绑按钮、.config(text=...) 改标签、mainloop() 兜底显示。"
    },
    {
      id: "b_hw_gui2",
      title: "【作业重构特训 4 · GUI】Checkbutton 自助点餐与结算 (对应作业 10_3)",
      tag: "GUI专项 · Ch8",
      desc: "用复选框勾选汉堡包(12元)、蛋挞(7元)，点击「OK」统计点餐金额并保存到全局变量 total，再输入付款金额计算找零。",
      console: "（弹窗显示：您点了汉堡包和蛋挞，一共19元）",
      codeLines: [
        "from tkinter import *",
        "prices = {\"汉堡包\": 12, \"蛋挞\": 7}",
        "total = 0",
        "def ok():",
        "    ___1___ total   # 声明要修改外面的全局变量",
        "    total = 0",
        "    picked = []",
        "    for name, var in items:",
        "        if var.___2___() == 1:   # 判断复选框是否被勾选",
        "            picked.append(name)",
        "            total += prices[name]",
        "    lb_order.config(text=\"已点：{}，共{}元\".format(\"、\".join(picked), total))",
        "root = Tk()",
        "items = []",
        "for name in [\"汉堡包\", \"蛋挞\"]:",
        "    var = ___3___()   # 创建复选框绑定的整数状态变量",
        "    ___4___(root, text=name, variable=var).pack()",
        "    items.append((name, var))",
        "Button(root, text=\"OK\", command=___5___).pack()   # 绑定无括号函数名",
        "lb_order = Label(root, text=\"\"); lb_order.pack()",
        "root.mainloop()"
      ],
      answers: {
        1: ["global"],
        2: ["get"],
        3: ["IntVar"],
        4: ["Checkbutton"],
        5: ["ok"]
      },
      hints: [
        "【1】函数内修改外面的 total 必须先用哪个关键字声明？",
        "【2】读取 IntVar() 状态值的方法（1表示选中，0表示未选）",
        "【3】Tkinter 的整型控制变量类（注意大小写驼峰）",
        "【4】复选框控件类名（注意不是 Radiobutton，也不是 CheckButton）",
        "【5】只填函数名本身，千万别加括号！"
      ],
      explanation: "你 10_3.py 作业的精髓就在这 5 空：global 改外层总价、IntVar() + Checkbutton 管多选状态、var.get() == 1 判选中、command=ok 不加括号。"
    },
    {
      id: "b3_11",
      title: "【模拟卷A 第11题 · 原题】随机列表计算均值与标准差",
      tag: "模拟卷A原题 · Ch3/4/5",
      desc: "编写程序，生成包含随机数的列表，计算这批数据的均值和标准差，并输出结果。",
      console: "数据列表: [12, 45, 78, ...]\n均值: 51.3\n标准差: 24.6",
      codeLines: [
        "___1___",
        "import math",
        "# 生成包含10个随机数的列表",
        "data = []",
        "for i in range(10):",
        "    ___2___(random.randint(1, 100))",
        "avg = ___3___   # 计算均值",
        "# 计算标准差",
        "var = sum([(x - avg) ** 2 for x in data]) / len(data)",
        "std_dev = ___4___   # 计算标准差",
        "# 输出结果",
        "print(\"数据列表: \", data)",
        "print(\"均值: \", avg)",
        "print(\"标准差: \", ___5___)"
      ],
      answers: {
        1: ["import random"],
        2: ["data.append"],
        3: ["sum(data)/len(data)", "sum(data) / len(data)"],
        4: ["math.sqrt(var)", "var**0.5", "var ** 0.5"],
        5: ["std_dev", "var"]
      },
      hints: [
        "【1】下面用到了 random.randint(...)，所以开头要导入哪个库？",
        "【2】向列表 data 末尾追加元素",
        "【3】均值 = 列表总和 sum(data) 除以 元素个数 len(data)",
        "【4】上面已导入 import math 且算出了方差 var，标准差 = 方差开平方根",
        "【5】打印标准差变量名 std_dev"
      ],
      explanation: "注意：① 上面给了 import math，第4空标准差开根号标准写法是 math.sqrt(var)（var ** 0.5 数学上也等价）；② 均值是 sum(data) / len(data)；③ A 卷原参考答案第 5 空误写了 var，实际标准差变量应为 std_dev（本页两者均判对）。"
    },
    {
      id: "b3_12",
      title: "【模拟卷A 第12题 · 原题】英文句子去标点并统计单词个数",
      tag: "模拟卷A原题 · Ch3/5",
      desc: "用户输入一个英文句子，删掉句子中的标点符号（假设只包含 , . ! 三种标点符号），统计这段话中各个单词的个数并输出结果。",
      console: "请输入一句英文句子: Hello, world! Hello.\n各个单词的个数:\nhello:2\nworld:1",
      codeLines: [
        "sentence = input(\"请输入一句英文句子: \")",
        "# 删除标点符号",
        "for punctuation in [',', '.', '!']:",
        "    sentence = ___1___(punctuation, \"\")",
        "# 将句子转换为小写并分割成单词",
        "words = ___2___",
        "# 统计单词出现次数",
        "word_count = {}",
        "for word in ___3___:",
        "    word_count[word] = ___4___ + 1",
        "# 输出结果",
        "print(\"各个单词的个数:\")",
        "for word in ___5___:",
        "    print(\"{}:{}\".format(word, word_count[word]))"
      ],
      answers: {
        1: ["sentence.replace"],
        2: ["sentence.lower().split()", "sentence.lower().split(' ')", "sentence.lower().split(\" \")"],
        3: ["words"],
        4: ["word_count.get(word,0)", "word_count.get(word, 0)"],
        5: ["word_count", "word_count.keys()"]
      },
      hints: [
        "【1】把句子中的标点 punctuation 替换成空串 \"\"（注意写法带上 sentence.）",
        "【2】先把 sentence 转小写 .lower()，再按空格切分 .split()（链式调用）",
        "【3】遍历切分后的单词列表",
        "【4】字典安全计数经典写法：word_count.get(word, 0)",
        "【5】遍历字典的所有键（word）"
      ],
      explanation: "这道题几乎和复习PPT Slide 33 + 课件第6章词频统计完全一致！链式调用 sentence.lower().split() 和 word_count.get(word, 0) + 1 务必熟记。"
    },
    {
      id: "ba_13",
      title: "【模拟卷A 第13题 · 原题】函数计算列表数字平方和",
      tag: "模拟卷A原题 · Ch4/7",
      desc: "使用一个函数实现计算一个列表中所有数字的平方和的功能。输入一组空格分隔的整数并输出其平方和。",
      console: "请输入一组整数（用空格分隔，按enter结束）：1 8 5 7 12 4\n列表的平方和是: 299",
      codeLines: [
        "def calculate_square_sum(___1___):",
        "    \"\"\"计算列表中所有元素的平方和\"\"\"",
        "    square_sum = sum(x ** 2 for x in numbers)",
        "    return ___2___",
        "if __name__ == \"__main__\":",
        "    user_input = input(\"请输入一组整数（用空格分隔，按enter结束）: \")",
        "    number_list = [___3___ for num in user_input.split()]",
        "    # 计算平方和",
        "    result = ___4___",
        "    print(\"列表的平方和是:\", ___5___)"
      ],
      answers: {
        1: ["numbers"],
        2: ["square_sum"],
        3: ["int(num)"],
        4: ["calculate_square_sum(number_list)"],
        5: ["result"]
      },
      hints: [
        "【1】观察函数体内部 sum(x ** 2 for x in numbers) 用了哪个参数名",
        "【2】返回刚刚算出来的平方和变量",
        "【3】列表推导式里把每个字符串 num 转成整数",
        "【4】调用函数 calculate_square_sum 并传入 number_list",
        "【5】打印保存函数返回值的变量名"
      ],
      explanation: "典型“上下对照填函数”：① 函数体内使用 numbers，因此形参必填 numbers；② 结尾 return square_sum；③ 列表推导式用 int(num) 转整型；④ 主程序调用 calculate_square_sum(number_list) 并打印 result。"
    },
    {
      id: "b_ppt_names",
      title: "【复习PPT Slide 35 重点】统计字符串中出现次数最多的人名",
      tag: "复习PPT原题 · Ch5",
      desc: "给定包含重复人名（空格分隔）的字符串 s，用字典统计每个人名出现次数，并找出出现次数最多的人名。",
      console: "{'双儿': 3, ..., '郭靖': 5}\n郭靖",
      codeLines: [
        "ls = s.___1___()   # 按空格切分人名列表",
        "d = ___2___        # 创建空字典",
        "for i in ls:",
        "    d[i] = d.___3___(i, 0) + 1",
        "max_name, max_cnt = \"\", 0",
        "for k in ___4___:   # 遍历字典的键",
        "    if d[k] > max_cnt:",
        "        max_name, max_cnt = ___5___",
        "print(max_name)"
      ],
      answers: {
        1: ["split"],
        2: ["{}"],
        3: ["get"],
        4: ["d", "d.keys()"],
        5: ["k,d[k]", "k, d[k]"]
      },
      hints: [
        "【1】把长字符串按空格切分为人名列表",
        "【2】创建空字典的符号",
        "【3】字典计数安全取值方法",
        "【4】遍历字典 d",
        "【5】打擂台更新最大值：把当前人名 k 和次数 d[k] 同时赋给 max_name, max_cnt"
      ],
      explanation: "复习PPT Slide 34-35 原题！“打擂台求最大值”是考试极高频逻辑：先设 max_name, max_cnt = '', 0，再遍历字典一旦 d[k] > max_cnt 就同时更新 max_name, max_cnt = k, d[k]。"
    },
    {
      id: "b4_11",
      title: "【模拟卷B 第11题 · 原题】随机整数列表求奇数和与最大值",
      tag: "模拟卷B原题 · Ch4/5",
      desc: "生成 20 个 [10, 50] 之间的随机整数存入列表，计算并输出这些数中所有奇数的和以及最大值。",
      console: "生成的列表: [28, 35, 13, ...]\n所有奇数之和: 327\n列表中的最大值: 49",
      codeLines: [
        "import random",
        "nums = []",
        "# 生成随机数列表",
        "for i in range(20):",
        "    nums.append(random.randint(___1___))",
        "print(\"生成的列表:\", nums)",
        "odd_sum = ___2___",
        "max_val = nums[0]",
        "for n in nums:",
        "    # 判断是否为奇数",
        "    if ___3___:",
        "        odd_sum += n",
        "    # 寻找最大值",
        "    if n > max_val:",
        "        ___4___",
        "print(\"所有奇数之和:\", odd_sum)",
        "print(\"列表中的最大值:\", ___5___)"
      ],
      answers: {
        1: ["10,50", "10, 50"],
        2: ["0"],
        3: ["n%2==1", "n % 2 == 1", "n%2!=0", "n % 2 != 0", "n%2", "n % 2"],
        4: ["max_val=n", "max_val = n"],
        5: ["max_val"]
      },
      hints: [
        "【1】randint(a, b) 两端都是闭区间，范围 [10, 50] 直接填两个边界值",
        "【2】累加奇数和的初始值",
        "【3】用取余运算符 % 判断奇数",
        "【4】当发现更大的 n 时更新 max_val",
        "【5】最终存放最大值的变量名"
      ],
      explanation: "考点：① random.randint(10, 50) 包含两端；② 累加器 odd_sum 初值为 0；③ 判断奇数写 n % 2 == 1（或 n % 2 != 0）；④ 打擂台更新 max_val = n，最后打印 max_val。"
    },
    {
      id: "b4_12",
      title: "【模拟卷B 第12题 · 原题】简易英汉字典查询与添加",
      tag: "模拟卷B原题 · Ch4/5",
      desc: "模拟一个简单的英汉字典查询功能。用户输入英文单词，程序输出中文释义；如果单词不存在，提示用户添加；输入 q 退出并打印当前词库数量。",
      console: "请输入要查询的英文单词(输入 q 退出):coding\ncoding 的意思是:编程\n请输入要查询的英文单词(输入 q 退出):apple\n字典中未找到该单词。\n是否添加该单词?(y/n): y\n请输入中文释义:苹果\n添加成功!\n请输入要查询的英文单词(输入 q 退出):q\n当前词库数量: 5",
      codeLines: [
        "dictionary = {",
        "    'python': '蟒蛇',",
        "    'coding': '编程',",
        "    'university': '大学',",
        "    'student': '学生'",
        "}",
        "while True:",
        "    word = ___1___(\"请输入要查询的英文单词(输入 q 退出):\").strip()",
        "    if word == 'q':",
        "        ___2___  # 退出循环",
        "    if word in ___3___:",
        "        print(f\"{word} 的意思是:{dictionary[word]}\")",
        "    else:",
        "        print(\"字典中未找到该单词。\")",
        "        add_new = input(\"是否添加该单词?(y/n): \")",
        "        if add_new == 'y':",
        "            meaning = input(\"请输入中文释义:\")",
        "            ___4___ = meaning",
        "            print(\"添加成功!\")",
        "print(\"当前词库数量:\", ___5___)"
      ],
      answers: {
        1: ["input"],
        2: ["break"],
        3: ["dictionary", "dictionary.keys()"],
        4: ["dictionary[word]"],
        5: ["len(dictionary)"]
      },
      hints: [
        "【1】从键盘读取字符串的函数",
        "【2】跳出 while True 循环的关键字",
        "【3】判断键 word 是否在字典 dictionary 中",
        "【4】向 dictionary 添加键值对 (word: meaning) 的左侧写法",
        "【5】获取字典键值对总数的函数调用"
      ],
      explanation: "典型「while True + break 半路循环 + 字典增查」模板。注意本题字典变量名为 dictionary，最后直接用 len(dictionary) 求词条数量。"
    },
    {
      id: "b4_13",
      title: "【模拟卷B 第13题 · 原题】双函数嵌套计算列表阶乘之和",
      tag: "模拟卷B原题 · Ch4/7（函数重点）",
      desc: "使用函数实现：计算一个整数列表中所有元素的阶乘之和。例如输入 [2, 3]，计算 2! + 3! = 2 + 6 = 8。",
      console: "请输入一组整数(空格分隔):2 3\n阶乘之和为:8",
      codeLines: [
        "def factorial(n):",
        "    res = 1",
        "    for i in range(1, ___1___):",
        "        ___2___",
        "    return res",
        "def sum_factorials(lst):",
        "    total = 0",
        "    for num in lst:",
        "        total += ___3___(num)  # 调用阶乘函数",
        "    return total",
        "if __name__ == \"__main__\":",
        "    user_input = input(\"请输入一组整数(空格分隔):\")",
        "    num_list = [int(x) for x in user_input.___4___()]",
        "    result = sum_factorials(___5___)",
        "    print(f\"阶乘之和为:{result}\")"
      ],
      answers: {
        1: ["n+1", "n + 1"],
        2: ["res*=i", "res *= i", "res=res*i", "res = res * i", "res=i*res", "res = i * res"],
        3: ["factorial"],
        4: ["split"],
        5: ["num_list"]
      },
      hints: [
        "【1】range() 左闭右开，要包含 n 本身结束值填什么",
        "【2】把 i 累乘进 res 的赋值语句",
        "【3】调用上面定义的阶乘函数名",
        "【4】把空格分隔的字符串切分成列表的方法",
        "【5】传给 sum_factorials 的整数列表变量名"
      ],
      explanation: "标准双函数嵌套：① range(1, n+1) 取到 1~n；② res *= i 完成累乘；③ sum_factorials 内调用 factorial(num)；④ user_input.split() 切分转整型列表后传参 num_list。"
    },
    {
      id: "bc_11",
      title: "【模拟卷C 第11题 · 原题】集合自动去重并降序排列",
      tag: "模拟卷C原题 · Ch4/5",
      desc: "随机生成 10 个 [1, 20] 之间的整数存入集合（自动去重），再转为列表并降序排列输出。",
      console: "集合内容: {2, 4, 5, 7, 9, 11, 14, 16, 18, 20}\n排序后的列表: [20, 18, 16, 14, 11, 9, 7, 5, 4, 2]\n列表长度: 10",
      codeLines: [
        "import random",
        "nums_set = set()",
        "# 循环直到集合中有 10 个不同的元素",
        "___1___ len(nums_set) < 10:",
        "    # 生成 1-20 随机数并添加",
        "    n = random.___2___(1, 20)",
        "    nums_set.___3___",
        "print(\"集合内容:\", nums_set)",
        "nums_list = list(nums_set)",
        "# 降序排列",
        "nums_list.sort(key=None, reverse=___4___)",
        "print(\"排序后的列表:\", nums_list)",
        "print(\"列表长度:\", ___5___)"
      ],
      answers: {
        1: ["while"],
        2: ["randint"],
        3: ["add(n)"],
        4: ["True"],
        5: ["len(nums_list)"]
      },
      hints: [
        "【1】按条件持续循环直到集合长度达到 10",
        "【2】random 库生成指定闭区间随机整数的函数名",
        "【3】集合添加元素的方法调用（注意列表用 append，集合用 add）",
        "【4】sort() 降序时 reverse 参数设为哪个布尔值",
        "【5】计算 nums_list 长度的函数调用"
      ],
      explanation: "注意高频区分：集合去重用 set()，添加元素用 .add(n)（不是 .append）；未知循环次数用 while 条件循环；sort(reverse=True) 原地降序排序。"
    },
    {
      id: "bc_12",
      title: "【模拟卷C 第12题 · 原题】统计字符串中数字与大写字母个数",
      tag: "模拟卷C原题 · Ch3/4",
      desc: "从键盘输入一个字符串，分别统计其中“数字字符”和“大写字母”的个数。",
      console: "请输入句子内容：Hello Python 2026!\n数字个数: 4\n大写字母个数: 2",
      codeLines: [
        "text = ___1___('请输入句子内容：')",
        "digit_count = 0",
        "upper_count = 0",
        "for char in ___2___:",
        "    # 判断是否为数字",
        "    if ___3___:",
        "        digit_count += 1",
        "    # 判断是否为大写字母",
        "    ___4___ char >= 'A' and char <= 'Z':",
        "        upper_count += ___5___",
        "print(f\"数字个数: {digit_count}\")",
        "print(f\"大写字母个数: {upper_count}\")"
      ],
      answers: {
        1: ["input"],
        2: ["text"],
        3: ["char.isdigit()", "isdigit(char)"],
        4: ["elif"],
        5: ["1"]
      },
      hints: [
        "【1】从键盘读取用户输入字符串的函数",
        "【2】需要逐字符遍历的字符串变量名",
        "【3】判断字符是否为数字的方法（标准 Python 写法：对象.isdigit()）",
        "【4】与 if 衔接的多分支关键字",
        "【5】每匹配到一个大写字母计数器加几"
      ],
      explanation: "特别说明：C 卷原参考答案第 3 空误写成了 isdigit(char)，在真实 Python 中 isdigit 是字符串方法，正确写法应为 char.isdigit()（或 '0' <= char <= '9'）。本页两种写法均判定通过。"
    },
    {
      id: "bc_13",
      title: "【模拟卷C 第13题 · 原题】递归函数计算斐波那契数列第 n 项",
      tag: "模拟卷C原题 · Ch7（递归重点）",
      desc: "使用递归函数计算斐波那契数列第 n 项：F(1)=1，F(2)=1，F(n)=F(n-1)+F(n-2)。",
      console: "请输入项数 n: 10\n第 10 项斐波那契数是: 55",
      codeLines: [
        "def fib(n):",
        "    if n == 1 or n == 2:",
        "        ___1___",
        "    else:",
        "        return ___2___ + fib(n-2)",
        "def main():",
        "    num = ___3___(input(\"请输入项数 n: \"))",
        "    if num <= 0:",
        "        print(\"请输入正整数\")",
        "    else:",
        "        result = ___4___",
        "        print(f\"第 {num} 项斐波那契数是: {result}\")",
        "if __name__ == \"__main__\":",
        "    ___5___"
      ],
      answers: {
        1: ["return 1"],
        2: ["fib(n-1)", "fib(n - 1)"],
        3: ["int"],
        4: ["fib(num)"],
        5: ["main()"]
      },
      hints: [
        "【1】递归终止条件：第 1、2 项直接返回什么",
        "【2】斐波那契递推公式前半项",
        "【3】将输入字符串转为整数的函数",
        "【4】调用 fib 计算第 num 项",
        "【5】程序入口调用 main 函数"
      ],
      explanation: "递归函数必备两要素：① 终止条件（if n == 1 or n == 2: return 1）；② 递归调用（return fib(n-1) + fib(n-2)）。缺一不可。"
    }
  ],

  // 3. 编程/论述大题（模拟卷2 第14、15题 + 2道高频预测大题）
  coding: [
    {
      id: "code14",
      title: "【模拟卷2 第14题 · 20分】Tkinter 简易网约车计费程序 (exam2_1.py)",
      chapter: "第8章 · 图形化用户界面",
      isMock: true,
      hasSimulator: true,
      starterCode: `from tkinter import *

# 1. 先写按钮点击后要执行的函数
def calc():
    car_type = var.get()       # 获取选中的车型
    dist = float(ent.get())    # 获取输入的公里数（别忘转小数！）
    # TODO: 根据 car_type 算 fee = 起步价 + dist * 单价
    # TODO: 用 lbl_bill.config(text=...) 把结果显示到标签上

# 2. 搭主窗体
root = Tk()
root.title("E-Hailing")
root.geometry("300x260")

Label(root, text="Please select the type of the car:").pack()

# 3. 三个单选按钮共用 1 个 StringVar
var = StringVar(value="Young")
Radiobutton(root, text="Young", variable=var, value="Young").pack()
# TODO: 补全 Comfortable 和 Luxurious 两个单选按钮

Label(root, text="Please input the distance:").pack()
ent = Entry(root)
ent.pack()

# 4. 按钮绑定（千万别写 command=calc()！）
Button(root, text="Calculate", command=calc).pack()

lbl_bill = Label(root, text="Bill")
lbl_bill.pack()

# 5. 兜底启动主循环
root.mainloop()`,
      fileHint: "保存路径要求：C:\\KS\\exam2_1.py（上机考试务必看清保存目录和文件名！）",
      prompt: `设计一个简易的网约车计费程序，按照不同车型和行驶公里数，计算打车费用：
• Young 型车：起步价 11 元，2.0 元/公里
• Comfortable 型车：起步价 14 元，2.2 元/公里
• Luxurious 型车：起步价 20 元，3.0 元/公里
用单选按钮（Radiobutton）选择车型，在输入框（Entry）中输入行驶公里数，单击 'Calculate' 按钮，在底部标签（Label）中显示车型、行驶距离及打车费用。
公式：打车费用 = 起步价 + 公里数 × 每公里单价`,
      steps: [
        "1. 导入模块：from tkinter import *",
        "2. 创建主窗体：root = Tk()，设置标题 root.title('E-Hailing') 和大小 root.geometry('280x260')",
        "3. 定义共享变量 var = StringVar(value='Young')（或 IntVar），绑定到三个 Radiobutton",
        "4. 编写按钮响应函数 calc()：用 var.get() 取车型，用 float(ent.get()) 取公里数，套公式计算，再用 lbl_bill.configure(text=...) 更新显示",
        "5. 依次创建并 pack() 布局：提示标签 → 3个单选按钮 → 距离标签 → 输入框 Entry → 按钮 Button(command=calc) → 结果标签 Bill",
        "6. 启动事件主循环：root.mainloop()"
      ],
      code: `from tkinter import *  # 【第1步】导入 tkinter 的所有界面控件和常量，固定开头

# 【第2步】先定义“点击 Calculate 按钮后要执行的函数”（注意：def 只是造机器，此时不会立刻运行）
def calc():
    car_type = var.get()       # 从单选绑定的变量 var 中，取出当前选中的车型字符串（如 "Young"）
    dist = float(ent.get())    # ent.get() 取出输入框里的文字（是字符串），必须用 float() 转成小数才能算钱！
    # 用字典存放每种车型的 (起步价, 每公里单价)，查表比写一堆 if-elif 更简洁
    prices = {
        "Young": (11, 2.0),          # Young：起步价 11 元，每公里 2.0 元
        "Comfortable": (14, 2.2),    # Comfortable：起步价 14 元，每公里 2.2 元
        "Luxurious": (20, 3.0)       # Luxurious：起步价 20 元，每公里 3.0 元
    }
    base, unit = prices[car_type]    # 根据选中的车型名，从字典里同时取出起步价 base 和单价 unit
    fee = base + dist * unit         # 套题目公式计算总费用：起步价 + 公里数 × 每公里单价
    # 用 configure() 动态修改底部标签 lbl_bill 的 text 文字；{:.2f} 表示费用保留 2 位小数
    lbl_bill.configure(
        text="Car: {}, Dist: {}km, Fee: {:.2f}元".format(car_type, dist, fee)
    )

# 【第3步】创建主窗体（买一块空白画板）
root = Tk()                    # 创建根窗口对象（Tk 的 T 大写，k 小写）
root.title("E-Hailing")        # 设置窗口左上角标题文字
root.geometry("300x260")       # 设置窗口初始宽高：宽 300 像素 × 高 260 像素

# 【第4步】依次创建控件并用 .pack() 粘到窗口上（不调用 .pack() 就看不见！）
Label(root, text="Please select the type of the car:").pack(pady=4)  # 提示标签，pady=4 表示上下留 4 像素空隙

var = StringVar(value="Young")  # 创建一个字符串控制变量，默认选中 "Young"（同组单选必须共用这 1 个 var！）
Radiobutton(root, text="Young", variable=var, value="Young").pack()              # 单选1：选中时 var 变成 "Young"
Radiobutton(root, text="Comfortable", variable=var, value="Comfortable").pack()  # 单选2：选中时 var 变成 "Comfortable"
Radiobutton(root, text="Luxurious", variable=var, value="Luxurious").pack()      # 单选3：选中时 var 变成 "Luxurious"

Label(root, text="Please input the distance:").pack(pady=4)  # 距离输入提示标签
ent = Entry(root)   # 创建单行输入框（注意！后面要调用 ent.get() 取值，所以必须单独起变量名 ent）
ent.pack()          # 换行再调用 .pack() 布局（不能写成 ent = Entry(root).pack()，否则 ent 会变成 None！）

# 创建计算按钮，command=calc 把按钮接到上面的 calc 函数（注意：不能写成 command=calc() 加括号）
Button(root, text="Calculate", command=calc).pack(pady=8)

lbl_bill = Label(root, text="Bill")  # 创建底部显示账单的标签（也要单独起变量名，方便后面 configure 改字）
lbl_bill.pack()                      # 把结果标签粘到窗口最下方

# 【第5步】启动窗口事件主循环（固定最后一行，让窗口持续停留并等待鼠标点击）
root.mainloop()`,
      clozeLines: [
        "from tkinter import *",
        "def calc():",
        "    car_type = var.get()",
        "    dist = float(ent.get())",
        "    prices = {'Young':(11, 2.0), 'Comfortable':(14, 2.2), 'Luxurious':(20, 3.0)}",
        "    base, unit = prices[car_type]",
        "    fee = base + dist * unit",
        "    lbl_bill.configure(text='Car:{}, Dist:{}km, Fee:{:.2f}'.format(car_type, dist, fee))",
        "root = Tk()",
        "var = StringVar(value='Young')",
        "Radiobutton(root, text='Young', variable=var, value='Young').pack()",
        "ent = Entry(root); ent.pack()",
        "Button(root, text='Calculate', command=calc).pack()",
        "lbl_bill = Label(root, text='Bill'); lbl_bill.pack()",
        "root.mainloop()"
      ]
    },
    {
      id: "code15",
      title: "【模拟卷2 第15题 · 15分】文件读取与条件统计 (exam2_2.py)",
      chapter: "第6章 · 数据存取与分析",
      isMock: true,
      hasSimulator: false,
      inputFileName: "record.txt",
      starterCode: `# 1. 打开虚拟文件 record.txt（加 r 防转义）
f1 = open(r"C:\\素材\\record.txt", "r", encoding="utf-8")

total = 0
count = 0

# 2. 逐行读取并清洗
for line in f1:
    line = line.strip()
    if line == "":
        continue
    parts = line.split()
    name = parts[0]
    age = parts[1]
    score = float(parts[2])
    # TODO: 累加 total 和 count
    # TODO: 判断 score < 60 且 name 以 "L" 开头，满足就 print

f1.close()
# TODO: 计算并打印平均分（保留2位小数）`,
      fileHint: "保存路径要求：C:\\KS\\exam2_2.py；读取路径：C:\\素材\\record.txt（注意反斜杠转义用 r\"C:\\素材\\record.txt\" 或 \"C:/素材/record.txt\"）",
      prompt: `读取 C:\\素材 下的 "record.txt" 文件，该文件中每行信息从左至右分别为姓名、年龄和成绩（空格分隔）。打印出如下结果：
(1) 得分低于 60 且名字以 L 开头者的信息（姓名，年龄和成绩）
(2) 所有人的平均成绩

【附：record.txt 原始数据】
Tom 22 88
Larry 21 98
Terry 18 72
Bob 23 95
Lily 19 55
Lucas 20 59
Kate 24 89
Linda 17 78
Jhon 19 92`,
      expectedOutput: `得分低于60且名字以L开头者：
Lily 19 55
Lucas 20 59
所有人的平均成绩为：80.67`,
      steps: [
        "1. 打开文件：使用 r\"C:\\素材\\record.txt\"（避免 \\ 转义报错），若中文/编码异常可尝试 encoding='utf-8' 或 'gb2312'",
        "2. 初始化累加器 total = 0 和计数 count = 0",
        "3. 逐行遍历：for line in f1: 先用 line.strip() 去换行符，跳过空行，再用 split() 切成 [name, age, score]",
        "4. 类型转换：score = float(parts[2])（或 eval(parts[2])），累加到 total 并 count += 1",
        "5. 条件判断：if score < 60 and name[0] == 'L':（或 name.startswith('L')），打印该行信息",
        "6. 循环结束后关闭文件 f1.close()，计算并格式化输出平均分 total / count"
      ],
      code: `# 【第1步】打开文件
path1 = r"C:\\素材\\record.txt"          # 字符串前加 r 表示“原始字符串”，防止反斜杠 \\ 被当成转义符
f1 = open(path1, "r", encoding="utf-8")  # 以只读模式("r")打开文件，encoding="utf-8" 防止中文/编码报错

# 【第2步】准备累加变量（在循环外初始化为 0）
total = 0   # 用来累加所有人的总成绩
count = 0   # 用来统计一共有多少名学生

print("得分低于60且名字以L开头者：")
# 【第3步】用 for 循环一行一行读取文件（每次循环 line 就是文件里的一行文字）
for line in f1:
    line = line.strip()      # 去掉这行两头的空格，以及末尾自带的隐形换行符 \\n
    if not line:             # 如果这一行是空行（strip 后变成 ""），就跳过不处理
        continue             # 跳过本次循环剩余代码，直接读下一行
    parts = line.split()     # 按空格把这行文字切分成列表，例如 "Lily 19 55" -> ["Lily", "19", "55"]
    name = parts[0]          # 第 0 项是姓名（字符串，如 "Lily"）
    age = parts[1]           # 第 1 项是年龄
    score = float(parts[2])  # 第 2 项原本是字符串 "55"，必须用 float() 转成数字才能比大小、算加法！

    total += score           # 把当前同学成绩累加到总分（等价于 total = total + score）
    count += 1               # 统计人数加 1

    # 判断两个条件是否同时满足：成绩小于 60，并且姓名以大写字母 "L" 开头（也可用 name[0] == "L"）
    if score < 60 and name.startswith("L"):
        print(name, age, int(score))  # 打印满足条件的姓名、年龄和整数成绩

# 【第4步】读取完毕后关闭文件（释放系统资源，好习惯必写）
f1.close()

# 【第5步】计算全员平均成绩并格式化输出
avg = total / count                                   # 平均分 = 总分 ÷ 人数
print("所有人的平均成绩为：{:.2f}".format(avg))       # {:.2f} 表示四舍五入保留 2 位小数输出`,
    },
    {
      id: "code_ext1",
      title: "【高频预测大题 1】Tkinter 复选框 (Checkbutton) 兴趣爱好/点餐结算",
      chapter: "第8章 · 图形化用户界面",
      isMock: false,
      hasSimulator: false,
      starterCode: `from tkinter import *

def checkout():
    total = 0
    items = []
    # TODO: 分别判断 v1.get()==1, v2.get()==1, v3.get()==1
    # 选中就 items.append(...) 并累加 total
    # TODO: 用 lbl.config(text=...) 显示结果

root = Tk()
root.title("简易点餐")

# 复选框：每个各自绑 1 个 IntVar()
v1, v2, v3 = IntVar(), IntVar(), IntVar()
Checkbutton(root, text="汉堡 (25元)", variable=v1).pack()
# TODO: 补全 薯条(12元) 和 可乐(8元)

Button(root, text="结算", command=checkout).pack()
lbl = Label(root, text="请选择商品")
lbl.pack()

root.mainloop()`,
      fileHint: "课件第八章 slide 46-50 重点：如果期末不考单选按钮，极可能考复选框 Checkbutton！",
      prompt: `使用 tkinter 设计一个简易点餐程序：提供三个复选框（汉堡 25元、薯条 12元、可乐 8元），点击「结算」按钮后，在标签中显示已选菜品和总金额；若未选任何项则提示“您未选择任何商品”。`,
      steps: [
        "1. 复选框与单选框最大区别：每个 Checkbutton 需要绑定独立的 IntVar()（如 v1, v2, v3）",
        "2. 每个复选框设置 onvalue=1, offvalue=0（默认就是 1 和 0）",
        "3. 点击按钮时分别用 v1.get() == 1、v2.get() == 1、v3.get() == 1 判断是否勾选，累加价格并拼接文本"
      ],
      code: `from tkinter import *  # 【第1步】导入 tkinter 全部控件与常量

# 【第2步】编写点击“结算”按钮后执行的回调函数
def checkout():
    total = 0      # 每次点击重新从 0 开始计算总价
    items = []     # 用空列表收集所有被勾选的商品名称
    if v1.get() == 1:          # 读取第1个复选框的状态变量：1 表示已勾选，0 表示未勾选
        items.append("汉堡")   # 把商品名加入已选列表
        total += 25            # 累加汉堡价格 25 元
    if v2.get() == 1:          # 判断第2个复选框（薯条）是否勾选
        items.append("薯条")
        total += 12
    if v3.get() == 1:          # 判断第3个复选框（可乐）是否勾选
        items.append("可乐")
        total += 8

    if not items:              # 如果 items 列表为空（说明一个都没勾）
        lbl.configure(text="您未选择任何商品")
    else:
        # "、".join(items) 把列表 ["汉堡", "薯条"] 用顿号拼成字符串 "汉堡、薯条"
        lbl.configure(text="已选：{}，总计：{}元".format("、".join(items), total))

# 【第3步】创建主窗体
root = Tk()
root.title("简易点餐")
root.geometry("280x220")

# 【第4步】创建 3 个独立的 IntVar() 变量（注意复选框和单选不同：每个复选框必须各自绑定 1 个变量）
v1, v2, v3 = IntVar(), IntVar(), IntVar()
# onvalue=1 表示勾选时变量值为 1，offvalue=0 表示未勾选时为 0；anchor="w" 让文字靠左(West)对齐
Checkbutton(root, text="汉堡 (25元)", variable=v1, onvalue=1, offvalue=0).pack(anchor="w", padx=40)
Checkbutton(root, text="薯条 (12元)", variable=v2, onvalue=1, offvalue=0).pack(anchor="w", padx=40)
Checkbutton(root, text="可乐 (8元)", variable=v3, onvalue=1, offvalue=0).pack(anchor="w", padx=40)

# 创建“结算”按钮并绑定 checkout 函数（注意函数名后不加括号！）
Button(root, text="结算", command=checkout).pack(pady=10)
lbl = Label(root, text="请选择商品")  # 底部用来显示点餐结果与总价的标签
lbl.pack()

# 【第5步】启动主循环，等待用户勾选与点击
root.mainloop()`
    },
    {
      id: "code_ext2",
      title: "【高频预测大题 2】文件读写综合：筛选成绩并写入新文件",
      chapter: "第6章 · 数据存取与分析",
      isMock: false,
      hasSimulator: false,
      inputFileName: "score.txt",
      starterCode: `f_in = open("score.txt", "r", encoding="utf-8")
f_out = open("result.txt", "w", encoding="utf-8")

for line in f_in:
    line = line.strip()
    if line == "":
        continue
    # TODO: 按逗号 split(",") 拆出学号和三门成绩
    # TODO: 算总分，判断 >=255 为 "优秀" 否则 "普通"
    # TODO: f_out.write(... + "\\n")

f_in.close()
f_out.close()`,
      fileHint: "课件第六章 slide 46-48 重点：除了读文件打印，常考「读 A 文件 → 判定等级 → 写入 B 文件」",
      prompt: `读取 score.txt（每行格式：学号,语文,数学,英语，英文逗号分隔），计算每位同学总分，若总分 >= 255 则判定为“优秀”，写入 result.txt（每行格式：学号 总分 等级）。`,
      steps: [
        "1. 同时打开源文件('r')和目标文件('w')，均指定 encoding='utf-8'",
        "2. 注意本题分隔符是英文逗号，故用 line.strip().split(',')",
        "3. f_out.write() 不会自动换行，末尾必须手动加 '\\n'！",
        "4. 最后两个文件都要 close()"
      ],
      code: `# 【第1步】同时打开“待读取的源文件”和“要写入的目标文件”
f_in = open("score.txt", "r", encoding="utf-8")    # "r" 只读模式打开成绩单
f_out = open("result.txt", "w", encoding="utf-8")  # "w" 覆盖写模式打开新文件（不存在会自动新建）

# 【第2步】逐行读取 score.txt 的每一条学生记录
for line in f_in:
    line = line.strip()                 # 去掉每行首尾空格和末尾的换行符 \\n
    if not line:                        # 遇到空行则跳过
        continue
    sid, s1, s2, s3 = line.split(",")   # 按英文逗号拆成 4 项，分别赋值给学号和三科成绩字符串
    total = float(s1) + float(s2) + float(s3)  # 字符串必须转成 float 小数后才能相加求和！
    level = "优秀" if total >= 255 else "普通"   # 条件表达式：总分 >= 255 判为 "优秀"，否则 "普通"
    # 将学号、总分（保留1位小数）、等级写入 result.txt（注意 write 不会自动换行，末尾必须加 \\n）
    f_out.write("{} {:.1f} {}\\n".format(sid, total, level))

# 【第3步】操作完务必关闭两个文件（不 close 可能导致写入的内容没真正存盘！）
f_in.close()
f_out.close()`
    },
    {
      id: "code3_13",
      title: "【模拟卷A 编程1 · 20分】Tkinter 图书借阅收费计算程序 (exam2_1.py)",
      chapter: "第8章 · 图形化用户界面",
      isMock: true,
      hasSimulator: false,
      starterCode: `from tkinter import *

# 1. 先写点击“计算”按钮要执行的函数
def calc():
    vip = var.get()            # 读取当前选中的会员类型
    num = int(ent.get())       # 获取借阅本数（转数字）
    # TODO: 根据 4 种会员计算 fee = 会员费 + 本数 * 单价
    # TODO: 用 lbl.config(text=...) 按图示例显示结果

# 2. 搭主窗体
root = Tk()
root.title("图书借阅收费计算程序")

# 3. 四个单选按钮共用 1 个 StringVar
var = StringVar(value="白银会员")
Radiobutton(root, text="非会员", variable=var, value="非会员").pack()
# TODO: 补全 白银会员、黄金会员、铂金会员

Label(root, text="请输入借阅书籍本数:").pack()
ent = Entry(root)
ent.pack()

Button(root, text="计算", command=calc).pack()
lbl = Label(root, text="")
lbl.pack()

root.mainloop()`,
      fileHint: "保存路径要求：C:\\KS\\exam2_1.py（和模拟卷2第14题属于同一题型模板！只是换成了4档图书会员）",
      prompt: `设计一个简易的图书借阅收费计算程序，根据不同会员类型和借阅书籍本数计算借阅费用：
• 非会员：无会员费（0元），每本 5 元
• 白银会员：会员费 20 元，每本 2 元
• 黄金会员：会员费 30 元，每本 1 元
• 铂金会员：会员费 50 元，每本 0.5 元
计算公式：借阅费用 = 会员费 + 借阅书籍本数 × 每本书单价
要求：
1. 使用单选按钮选择会员类型；
2. 在输入框中输入借阅书籍本数；
3. 单击“计算”按钮后，在标签中显示会员类型、借阅书籍本数及借阅费用（示例：会员类型: 白银会员, 借阅书籍本数: 50本, 借阅费用: 120.00元）。`,
      steps: [
        "1. 导库：from tkinter import *",
        "2. 写计算函数 calc()：用 var.get() 拿会员名，int(ent.get()) 拿本数，用字典查出 (会员费, 每本单价)，算 fee 并用 lbl.configure(text=...) 更新",
        "3. 创建主窗体 root = Tk()，设标题 root.title('图书借阅收费计算程序')",
        "4. 定义共享变量 var = StringVar(value='非会员')，创建 4 个 Radiobutton 绑定同一个 var",
        "5. 创建提示 Label、输入框 Entry、计算按钮 Button(command=calc)、结果 Label，全部 .pack()",
        "6. 结尾写 root.mainloop()"
      ],
      code: `from tkinter import *  # 【第1步】导入 tkinter 全部界面控件

# 【第2步】编写点击“计算”按钮时触发的函数
def calc():
    vip = var.get()           # 从共享变量 var 取出当前选中的会员类型（如 "白银会员"）
    num = int(ent.get())      # 从输入框取出借阅本数（字符串），用 int() 转成整数才能做乘法！
    # 用字典存放 4 种会员对应的 (会员费, 每本书单价)
    rules = {
        "非会员": (0, 5),       # 无会员费，每本 5 元
        "白银会员": (20, 2),    # 会员费 20 元，每本 2 元
        "黄金会员": (30, 1),    # 会员费 30 元，每本 1 元
        "铂金会员": (50, 0.5)   # 会员费 50 元，每本 0.5 元
    }
    base, price = rules[vip]  # 查表同时取出该会员的会员费 base 和单价 price
    fee = base + num * price  # 套公式：借阅费用 = 会员费 + 借阅本数 × 每本单价
    # 动态更新底部标签 lbl 的文字，{:.2f} 让费用固定保留 2 位小数（例如 120.00）
    lbl.configure(
        text="会员类型: {}, 借阅书籍本数: {}本, 借阅费用: {:.2f}元".format(vip, num, fee)
    )

# 【第3步】创建主窗体并设置标题、大小
root = Tk()
root.title("图书借阅收费计算程序")
root.geometry("360x280")

# 【第4步】创建 4 个单选按钮（同一组单选必须共用 1 个 StringVar 变量 var！）
var = StringVar(value="白银会员")  # 默认选中“白银会员”
Radiobutton(root, text="非会员", variable=var, value="非会员").pack()
Radiobutton(root, text="白银会员", variable=var, value="白银会员").pack()
Radiobutton(root, text="黄金会员", variable=var, value="黄金会员").pack()
Radiobutton(root, text="铂金会员", variable=var, value="铂金会员").pack()

Label(root, text="请输入借阅书籍本数:").pack(pady=4)  # 输入框上方提示文字
ent = Entry(root)   # 创建输入框（起名 ent，方便函数里用 ent.get() 取值）
ent.pack()          # 换行再布局（切忌写在同一行！）

# 创建“计算”按钮，command=calc 绑定函数（注意：函数名后不加括号）
Button(root, text="计算", command=calc).pack(pady=8)

lbl = Label(root, text="")  # 创建用来显示最终费用的空白标签
lbl.pack()

# 【第5步】启动事件主循环，等待点击
root.mainloop()`
    },
    {
      id: "code3_14",
      title: "【模拟卷3 第14题 · 15分】scores.txt 跳过表头算总评并写入 scored.txt",
      chapter: "第6章 · 数据存取与分析",
      isMock: true,
      hasSimulator: false,
      inputFileName: "scores.txt",
      starterCode: `# 1. 打开源文件 scores.txt('r') 和输出文件 scored.txt('w')
f1 = open("scores.txt", "r", encoding="utf-8")
f2 = open("scored.txt", "w", encoding="utf-8")

# 2. 关键：scores.txt 第一行是表头，必须先读走跳过
f1.readline()
f2.write("学号 总评成绩\\n")

max_score = 0
max_id = ""
total_sum = 0
count = 0

# 3. 遍历剩下的 20 行数据
for line in f1:
    line = line.strip()
    if line == "":
        continue
    # TODO: 拆出 学号、平时成绩、期末成绩
    # TODO: 算总评 = 平时*0.4 + 期末*0.6，写入 f2（保留2位小数）
    # TODO: 打擂台更新最高分 max_score / max_id，并累加 total_sum 和 count

f1.close()
f2.close()
# TODO: 屏幕打印最高分和平均分`,
      fileHint: "核心难点：scores.txt 第一行是表头「学号 平时成绩 期末成绩」。如果忘记 f1.readline() 跳过第一行，float('平时成绩') 会直接报错。",
      prompt: `scores.txt 文件中存放着某班 20 名学生的成绩，包含「学号、平时成绩、期末成绩」三列（第1行为表头，空格分隔）。
请根据「平时成绩占 40%，期末成绩占 60%」的比例计算总评成绩，并按「学号 总评成绩」两列写入另一个文件 scored.txt 中（保留 2 位小数，第1行也带表头）。
同时在屏幕上输出：
1. 总评成绩最高的学生学号和成绩
2. 班级人数以及总评成绩平均分（保留两位小数）`,
      expectedOutput: `总评成绩最高分为98.2, 学号为10153450114\n班级人数为20, 平均分为80.20`,
      steps: [
        "1. 同时打开 scores.txt('r') 和 scored.txt('w')",
        "2. 用 f1.readline() 读走第一行表头（最关键！），并向 f2 写入新表头 '学号 总评成绩\\n'",
        "3. 循环读取剩余行：line.strip().split() 拆出 sid, s1, s2",
        "4. 计算 total = float(s1) * 0.4 + float(s2) * 0.6，用 f2.write('{} {:.2f}\\n'.format(sid, total)) 写入文件",
        "5. 打擂台找最高分：if total > max_score: 更新 max_score 和 max_id；同时累加总和与人数",
        "6. 循环结束关闭两个文件 f1.close(), f2.close()，打印最高分、人数和平均分"
      ],
      code: `# 【第1步】分别打开“读取的源文件”和“写入的目标文件”
f1 = open("scores.txt", "r", encoding="utf-8")   # 只读模式打开 scores.txt
f2 = open("scored.txt", "w", encoding="utf-8")   # 覆盖写模式创建/打开 scored.txt

# 【第2步】关键一步：scores.txt 第一行是文字表头，先读走跳过
f1.readline()                     # 读走第一行 "学号 平时成绩 期末成绩\\n" 并丢弃
f2.write("学号 总评成绩\\n")       # 给新文件 scored.txt 写上新的两列表头（记得带 \\n 换行）

# 【第3步】初始化统计变量（找最高分用的“擂台变量” + 求平均分用的累加器）
max_score = -1   # 记录当前最高分（初始设为一个很小的数）
max_id = ""      # 记录当前最高分同学的学号
total_sum = 0    # 累加全班总评成绩之和
count = 0        # 统计班级人数

# 【第4步】for 循环继续读取剩下的每一行学生数据（跳过表头后会从第2行开始读）
for line in f1:
    line = line.strip()           # 去掉首尾空格和末尾的 \\n 换行符
    if not line:                  # 如果遇到空行就跳过
        continue
    parts = line.split()          # 按空格切分成列表：[学号, 平时成绩, 期末成绩]
    sid = parts[0]                # 学号（字符串）
    usual = float(parts[1])       # 平时成绩（转成 float 小数才能乘 0.4）
    final = float(parts[2])       # 期末成绩（转成 float 小数才能乘 0.6）

    score = usual * 0.4 + final * 0.6  # 按 40% + 60% 计算总评成绩

    # 把“学号”和“总评成绩(保留2位小数)”写入 scored.txt，末尾必须加 \\n！
    f2.write("{} {:.2f}\\n".format(sid, score))

    total_sum += score            # 累加总分（算平均分用）
    count += 1                    # 人数加 1

    # 打擂台：如果当前同学成绩比记录的最高分还要高，就更新最高分和学号
    if score > max_score:
        max_score = score
        max_id = sid

# 【第5步】务必关闭两个文件（不 close 写入内容可能不会存盘！）
f1.close()
f2.close()

# 【第6步】在屏幕上打印最终统计结果
avg = total_sum / count           # 全班平均分 = 总评之和 ÷ 人数
print("总评成绩最高分为{:.1f}, 学号为{}".format(max_score, max_id))
print("班级人数为{}, 平均分为{:.2f}".format(count, avg))`
    },
    {
      id: "code_ppt_movie",
      title: "【复习PPT Slide 70 押题 · 20分】Tkinter 电影选票（双组单选 + 会员8折）",
      chapter: "第8章 · 图形化用户界面",
      isMock: false,
      hasSimulator: false,
      starterCode: `from tkinter import *

def run():
    dic = {28: "流浪地球", 31: "让子弹飞", 46: "少年的你"}
    # TODO: 用 var1.get() 拿单价, eval(inp1.get()) 拿张数
    # TODO: 用 var2.get() 判断非会员(1)还是会员(2，打8折)
    # TODO: lb4.config(text=...) 显示购票结果

root = Tk()
root.title("电影选票")

Label(root, text="公主你好，请选择影片").pack()
var1 = IntVar(value=28)
Radiobutton(root, text="流浪地球", variable=var1, value=28).pack()
# TODO: 补全 让子弹飞(31) 和 少年的你(46)

Label(root, text="会员类型").pack()
var2 = IntVar(value=1)
Radiobutton(root, text="非会员", variable=var2, value=1).pack()
Radiobutton(root, text="会员", variable=var2, value=2).pack()

Label(root, text="请输入购票数(张)").pack()
inp1 = Entry(root)
inp1.pack()

Button(root, text="计算", command=run).pack()
lb4 = Label(root, text="")
lb4.pack()

root.mainloop()`,
      fileHint: "源自老师今天发的《复习PPT Slide 70》压轴例题！重点在于同时有【两组互斥单选按钮】（影片 var1 + 会员 var2）！",
      prompt: `参考复习 PPT 第 70 页“电影选票”界面设计程序：
• 第一组单选按钮选择电影（《流浪地球》28元、《让子弹飞》31元、《少年的你》46元）
• 第二组单选按钮选择会员类型（非会员不打折、会员打 8 折）
• 输入框输入购买张数，点击“计算”按钮后，在标签显示：购《电影名》票X张,票价XX.X元。`,
      steps: [
        "1. 两组互相独立的单选按钮，必须定义两个不同的控制变量：var1 = IntVar()（管电影）和 var2 = IntVar()（管会员）",
        "2. 电影的单选 value 直接存票价数字（28 / 31 / 46），再用字典 dic = {28:'流浪地球', ...} 反查电影名",
        "3. 会员单选 value 设为 1（非会员）和 2（会员），在计算函数里判断 if var2.get() == 1: 原价 else: 乘 0.8"
      ],
      code: `from tkinter import *  # 【第1步】导入 tkinter 全部控件

# 【第2步】编写“计算”按钮触发的响应函数
def run():
    # 建立“票价 -> 电影名”字典，方便待会用选中的票价反查电影名称
    dic = {28: "流浪地球", 31: "让子弹飞", 46: "少年的你"}
    a = eval(inp1.get())     # 从输入框 inp1 获取购票张数（并用 eval 转成数字）
    b = var1.get()           # 从第1组单选变量 var1 获取选中电影的票价（28 / 31 / 46）
    c = dic[b]               # 用票价 b 到字典里查出电影名称 c
    cost = a * b             # 先算原价 = 张数 × 单价
    if var2.get() == 1:      # 判断第2组单选变量 var2：1 代表非会员（不打折）
        sumcost = cost
    else:                    # 否则代表会员（打 8 折）
        sumcost = cost * 0.8
    # 拼接结果字符串，{:.1f} 表示票价保留 1 位小数，再用 config 刷新到底部标签 lb4 上
    s = "购《{}》票{}张,票价{:.1f}元".format(c, a, sumcost)
    lb4.config(text=s)

# 【第3步】创建主窗体
root = Tk()
root.title("电影选票")
root.geometry("300x360")

# 【第4步】第1组单选按钮：选择影片（三个按钮共用 var1）
Label(root, text="公主你好，请选择影片").pack()
var1 = IntVar(value=28)  # 默认选中 28 元的《流浪地球》
Radiobutton(root, text="流浪地球 (28元)", variable=var1, value=28).pack()
Radiobutton(root, text="让子弹飞 (31元)", variable=var1, value=31).pack()
Radiobutton(root, text="少年的你 (46元)", variable=var1, value=46).pack()

# 第2组单选按钮：选择会员类型（这两个按钮必须共用另一个新变量 var2，才不会和上面冲突！）
Label(root, text="会员类型").pack(pady=4)
var2 = IntVar(value=1)   # 默认选中 1（非会员）
Radiobutton(root, text="非会员", variable=var2, value=1).pack()
Radiobutton(root, text="会员 (8折)", variable=var2, value=2).pack()

# 购票张数输入框
Label(root, text="请输入购票数(张)").pack(pady=4)
inp1 = Entry(root)
inp1.pack()

# “计算”按钮（绑定无括号函数名 run）与底部结果标签 lb4
Button(root, text="计算", command=run).pack(pady=8)
lb4 = Label(root, text="")
lb4.pack()

# 【第5步】启动主循环
root.mainloop()`
    },
    {
      id: "code4_14",
      title: "【模拟卷B 编程1 · 20分】Tkinter 游乐园门票计费 (exam_final_1.py)",
      chapter: "第8章 · 图形化用户界面",
      isMock: true,
      hasSimulator: false,
      starterCode: `import tkinter as tk

# 1. 点击“计算费用”按钮要执行的函数
def calculate():
    ticket_type = v_type.get()       # 1=成人票, 2=学生票, 3=儿童票
    # TODO: 根据 ticket_type 设置基础票价 price（100 / 50 / 30）与名称 type_str
    # TODO: 初始化 extra = 0，若 v_vip.get() == 1 加 40，若 v_insure.get() == 1 加 5
    # TODO: count = int(entry_count.get())
    # TODO: total = (price + extra) * count，并用 lbl_result.config(text=...) 分三行显示

# 2. 创建主窗体
root = tk.Tk()
root.title("游乐园售票系统")
root.geometry("300x400")

# 3. 门票类型单选按钮组（共用 v_type）
v_type = tk.IntVar()
v_type.set(1)
tk.Label(root, text="请选择门票类型:").pack(pady=5)
tk.Radiobutton(root, text="成人票 (100 元)", variable=v_type, value=1).pack()
# TODO: 补全 学生票(50)、儿童票(30)

# 4. 附加服务复选框（各自独立 IntVar）
v_vip = tk.IntVar()
v_insure = tk.IntVar()
tk.Label(root, text="附加服务:").pack(pady=5)
tk.Checkbutton(root, text="快速通道 (+40 元)", variable=v_vip).pack()
# TODO: 补全 购买保险(+5 元)

tk.Label(root, text="购票数量:").pack(pady=5)
entry_count = tk.Entry(root)
entry_count.pack()

tk.Button(root, text="计算费用", command=calculate).pack(pady=15)
lbl_result = tk.Label(root, text="等待计算...")
lbl_result.pack()

root.mainloop()`,
      fileHint: "考场文件：C:\\KS\\exam_final_1.py。完整版 B 卷新增了“购买保险 (+5 元)”复选框——单选共用 1 个 IntVar，2 个复选框各建 1 个独立 IntVar。",
      prompt: `设计一个游乐园门票计费系统：
• 门票规则：成人票 100 元/张、学生票 50 元/张、儿童票 30 元/张（单选 Radiobutton）
• 附加服务（多选 Checkbutton）：快速通道 (VIP) 每张 +40 元、购买保险每张 +5 元
• 使用 Entry 输入购票数量，点击“计算费用”后在标签中显示：门票类型、总张数、最终总费用
计算公式：总费用 = (门票单价 + 选中的附加服务费) × 数量`,
      steps: [
        "1. 导入模块：import tkinter as tk（或 from tkinter import *）",
        "2. 3 个单选按钮共用 v_type = tk.IntVar()，用 v_type.set(1) 默认选中成人票",
        "3. 2 个复选框必须各自新建独立变量 v_vip = tk.IntVar()、v_insure = tk.IntVar()",
        "4. calculate() 中用 try/except ValueError 防非法输入，先算单价再累加选中的附加费，最后乘数量",
        "5. 用 lbl_result.config(text=f\"...\") 三行显示类型、数量、总费用",
        "6. 结尾调用 root.mainloop()"
      ],
      code: `import tkinter as tk  # 【第1步】导入 tkinter 并起别名 tk

# 【第2步】编写点击“计算费用”按钮时执行的回调函数
def calculate():
    try:
        # 1. 读取单选按钮当前选中的门票类型（1=成人, 2=学生, 3=儿童）
        ticket_type = v_type.get()
        if ticket_type == 1:
            price = 100
            type_str = "成人票"
        elif ticket_type == 2:
            price = 50
            type_str = "学生票"
        else:
            price = 30
            type_str = "儿童票"

        # 2. 累加附加服务费（两个复选框各自独立判断，互不影响）
        extra = 0
        if v_vip.get() == 1:      # 勾选了“快速通道”
            extra += 40
        if v_insure.get() == 1:   # 勾选了“购买保险”
            extra += 5

        # 3. 从输入框读取购票数量（get() 得到字符串，需转 int 整数）
        count = int(entry_count.get())

        # 4. 计算总费用：(基础票价 + 附加服务费) × 张数
        total = (price + extra) * count

        # 5. 使用 \\n 换行，动态更新结果标签文字
        result_text = f"类型: {type_str}\\n数量: {count}张\\n总费用: {total}元"
        lbl_result.config(text=result_text)
    except ValueError:
        # 当用户输入的不是整数时给出友好提示，避免程序崩溃
        lbl_result.config(text="请输入正确的数量")

# 【第3步】创建主窗体并设置标题、尺寸
root = tk.Tk()
root.title("游乐园售票系统")
root.geometry("300x400")

# 【第4步】创建变量：1 个单选共享变量 + 2 个复选独立变量
v_type = tk.IntVar()
v_type.set(1)            # 默认选中成人票（value=1）
v_vip = tk.IntVar()      # 默认 0（未勾选）
v_insure = tk.IntVar()   # 默认 0（未勾选）

# 布局：门票类型单选组（同组共用 variable=v_type）
tk.Label(root, text="请选择门票类型:").pack(pady=5)
tk.Radiobutton(root, text="成人票 (100 元)", variable=v_type, value=1).pack()
tk.Radiobutton(root, text="学生票 (50 元)", variable=v_type, value=2).pack()
tk.Radiobutton(root, text="儿童票 (30 元)", variable=v_type, value=3).pack()

# 布局：附加服务复选框（各自绑定独立变量）
tk.Label(root, text="附加服务:").pack(pady=5)
tk.Checkbutton(root, text="快速通道 (+40 元)", variable=v_vip).pack()
tk.Checkbutton(root, text="购买保险 (+5 元)", variable=v_insure).pack()

# 布局：购票数量输入框（必须先赋值再 pack，防止变量变成 None）
tk.Label(root, text="购票数量:").pack(pady=5)
entry_count = tk.Entry(root)
entry_count.pack()

# 布局：计算按钮（command=calculate 不加括号）与结果标签
tk.Button(root, text="计算费用", command=calculate).pack(pady=15)
lbl_result = tk.Label(root, text="等待计算...")
lbl_result.pack()

# 【第5步】启动事件循环，等待用户操作
root.mainloop()`
    },
    {
      id: "code4_15",
      title: "【模拟卷B 编程2 · 15分】读取 fruit_sales.txt 统计销售额 (exam_final_2.py)",
      chapter: "第6章 · 数据存取与分析",
      isMock: true,
      hasSimulator: false,
      inputFileName: "fruit_sales.txt",
      starterCode: `file_path = "fruit_sales.txt"
total_sales = 0

print("--- 销售额超过 300 元的水果 ---")
with open(file_path, "r", encoding="utf-8") as f:
    # 第一行是表头“水果名称,销售数量,单价”，先跳过
    f.readline()
    lines = f.readlines()

    for line in lines:
        line = line.strip()
        if not line:
            continue
        # TODO: 按逗号 split(",") 拆出 name, qty, price
        # TODO: 计算 amount = int(qty) * float(price)，累加到 total_sales
        # TODO: 若 amount > 300 就打印（保留 2 位小数）

    print("-" * 30)
    print(f"所有水果总销售额: {total_sales:.2f}元")`,
      fileHint: "考场文件：C:\\KS\\exam_final_2.py，素材路径 C:\\素材\\fruit_sales.txt（第 1 行是表头需 readline() 跳过，B 卷要求筛选销售额超过 300 元的水果）。",
      prompt: `读取 C:\\素材\\fruit_sales.txt（每行格式：水果名称,销售数量,单价，逗号分隔）：
1. 计算每种水果的销售额（数量 × 单价）；
2. 打印出销售额超过 300 元的水果名称和金额（保留 2 位小数）；
3. 统计并打印所有水果的总销售额。`,
      expectedOutput: `--- 销售额超过 300 元的水果 ---\n水果: 苹果, 销售额: 4250.00元\n水果: 芒果, 销售额: 3000.00元\n水果: 香蕉, 销售额: 4000.00元\n水果: 火龙果, 销售额: 1400.00元\n水果: 草莓, 销售额: 16000.00元\n------------------------------\n所有水果总销售额: 28650.00元`,
      steps: [
        "1. 用 with open('fruit_sales.txt', 'r', encoding='utf-8') as f 打开文件（自动关闭）",
        "2. 先调用 f.readline() 跳过首行中文表头",
        "3. f.readlines() 读入其余数据行，循环中 strip() 去换行并跳过空行",
        "4. split(',') 拆分出 name、qty(转 int)、price(转 float)",
        "5. 计算 amount = qty * price，累加进 total_sales，若 amount > 300 按两位小数打印",
        "6. 打印分隔线和总销售额 28650.00元"
      ],
      code: `file_path = "fruit_sales.txt"   # 【第1步】指定素材文件名（考场写 r"C:\\素材\\fruit_sales.txt"）
total_sales = 0                 # 初始化总销售额累加器

print("--- 销售额超过 300 元的水果 ---")

try:
    # 【第2步】使用 with open 安全打开文件，代码块结束后会自动 close()
    with open(file_path, "r", encoding="utf-8") as f:
        # 第一行是文字表头“水果名称,销售数量,单价”，必须先读走跳过
        f.readline()
        # 继续读取剩下的所有数据行，返回一个列表
        lines = f.readlines()

        # 【第3步】逐行清洗并解析数据
        for line in lines:
            line = line.strip()          # 去掉首尾空格和末尾换行符 \\n
            if not line:                 # 若为空行则跳过，避免 split 越界
                continue

            parts = line.split(",")      # 按英文逗号切分出 3 列
            name = parts[0]              # 第 0 列：水果名称（字符串）
            qty = int(parts[1])          # 第 1 列：销售数量（转 int 整数）
            price = float(parts[2])      # 第 2 列：单价（转 float 小数）

            # 【第4步】计算单项销售额并累加进总销售额
            amount = qty * price
            total_sales += amount

            # 【第5步】销售额超过 300 元则保留 2 位小数输出
            if amount > 300:
                print(f"水果: {name}, 销售额: {amount:.2f}元")

        # 【第6步】输出分隔线和总销售额
        print("-" * 30)
        print(f"所有水果总销售额: {total_sales:.2f}元")
except FileNotFoundError:
    print("错误：未找到文件，请检查路径。")
except Exception as e:
    print(f"发生错误: {e}")`
    },
    {
      id: "codec_1",
      title: "【模拟卷C 编程1 · 20分】Tkinter 酒店客房预订系统 (exam_c_1.py)",
      chapter: "第8章 · 图形化用户界面",
      isMock: true,
      hasSimulator: false,
      starterCode: `import tkinter as tk

# 1. 点击“计算报价”按钮时执行
def calculate_cost():
    rtype = var_room.get()        # 1=标准间(280), 2=豪华大床房(450), 3=行政套房(880)
    # TODO: 根据 rtype 确定 room_price 和 room_name
    # TODO: 计算 extra_per_night（含双早 +60，加床 +150）
    # TODO: days = int(entry_days.get())
    # TODO: total = (room_price + extra_per_night) * days，更新 lbl_result

# 2. 创建主窗体
root = tk.Tk()
root.title("酒店预订系统")
root.geometry("320x450")

tk.Label(root, text="-- 选择房型 --").pack()
var_room = tk.IntVar()
var_room.set(1)
tk.Radiobutton(root, text="标准间 (280/晚)", variable=var_room, value=1).pack()
# TODO: 补全 豪华大床房(450)、行政套房(880)

tk.Label(root, text="-- 加值服务 --").pack()
var_breakfast = tk.IntVar()
var_bed = tk.IntVar()
tk.Checkbutton(root, text="含双早 (+60/晚)", variable=var_breakfast).pack()
# TODO: 补全 加床(+150/晚)

tk.Label(root, text="入住天数:").pack(pady=5)
entry_days = tk.Entry(root)
entry_days.pack()

tk.Button(root, text="计算报价", command=calculate_cost).pack(pady=10)
lbl_result = tk.Label(root, text="欢迎使用")
lbl_result.pack()

root.mainloop()`,
      fileHint: "考场文件：C:\\KS\\exam_c_1.py。与 B 卷游乐园同属“单选 + 双复选 + 输入框”万能模板，把价格和文案换掉即可拿满 20 分。",
      prompt: `设计一个酒店客房预订费用计算系统：
• 客房类型（单选）：标准间 280 元/晚、豪华大床房 450 元/晚、行政套房 880 元/晚
• 加值服务（多选）：含双早每晚 +60 元、加床服务每晚 +150 元
• 输入框输入入住天数，点击“计算报价”后在标签中显示：房型、总天数、应付总金额
计算公式：总金额 = (房型单价 + 选中的服务费) × 入住天数`,
      steps: [
        "1. 导库 import tkinter as tk，创建主窗体 root = tk.Tk()",
        "2. 3 个房型 Radiobutton 共用 1 个 var_room = tk.IntVar()，默认值设为 1（标准间）",
        "3. 2 个加值服务 Checkbutton 各建 1 个独立变量：var_breakfast、var_bed",
        "4. calculate_cost() 中先查房型价格，再累加勾选项每晚费用，最后乘 int(entry_days.get())",
        "5. 用 lbl_result.config(text=...) 三行输出房型、天数、总金额",
        "6. 结尾写 root.mainloop()"
      ],
      code: `import tkinter as tk  # 【第1步】导入 tkinter 模块

# 【第2步】编写点击“计算报价”按钮后的处理函数
def calculate_cost():
    # 1. 根据单选变量确定房型名称和基础房价（每晚）
    rtype = var_room.get()
    if rtype == 1:
        room_price = 280
        room_name = "标准间"
    elif rtype == 2:
        room_price = 450
        room_name = "豪华大床房"
    else:
        room_price = 880
        room_name = "行政套房"

    # 2. 累加选中的加值服务费（每晚）
    extra_per_night = 0
    if var_breakfast.get() == 1:   # 勾选“含双早”
        extra_per_night += 60
    if var_bed.get() == 1:         # 勾选“加床”
        extra_per_night += 150

    # 3. 获取入住天数并转为整数
    days = int(entry_days.get())

    # 4. 计算总金额：(房费 + 每晚附加服务费) × 入住天数
    total = (room_price + extra_per_night) * days

    # 5. 更新底部标签文字（\\n 分三行显示）
    lbl_result.config(text=f"房型: {room_name}\\n天数: {days}晚\\n总金额: {total}元")

# 【第3步】创建主窗口
root = tk.Tk()
root.title("酒店预订系统")
root.geometry("320x450")

# 【第4步】创建房型单选按钮组（共用 var_room）
tk.Label(root, text="-- 选择房型 --").pack()
var_room = tk.IntVar()
var_room.set(1)  # 默认选中标准间
tk.Radiobutton(root, text="标准间 (280/晚)", variable=var_room, value=1).pack()
tk.Radiobutton(root, text="豪华大床房 (450/晚)", variable=var_room, value=2).pack()
tk.Radiobutton(root, text="行政套房 (880/晚)", variable=var_room, value=3).pack()

# 创建加值服务复选框组（各自独立 IntVar）
tk.Label(root, text="-- 加值服务 --").pack()
var_breakfast = tk.IntVar()
var_bed = tk.IntVar()
tk.Checkbutton(root, text="含双早 (+60/晚)", variable=var_breakfast).pack()
tk.Checkbutton(root, text="加床 (+150/晚)", variable=var_bed).pack()

# 入住天数输入框（先赋值再换行 pack）
tk.Label(root, text="入住天数:").pack(pady=5)
entry_days = tk.Entry(root)
entry_days.pack()

# 计算按钮（command=calculate_cost 不加括号）与结果标签
tk.Button(root, text="计算报价", command=calculate_cost).pack(pady=10)
lbl_result = tk.Label(root, text="欢迎使用")
lbl_result.pack()

# 【第5步】启动事件循环
root.mainloop()`
    },
    {
      id: "codec_2",
      title: "【模拟卷C 编程2 · 15分】scores_raw.txt 算总评并写入 final_report.txt (exam_c_2.py)",
      chapter: "第6章 · 数据存取与分析",
      isMock: true,
      hasSimulator: false,
      inputFileName: "scores_raw.txt",
      starterCode: `input_path = "scores_raw.txt"
output_path = "final_report.txt"
count = 0

# 同时打开两个文件：一个读('r')，一个写('w')
with open(input_path, "r", encoding="utf-8") as f_in, \\
     open(output_path, "w", encoding="utf-8") as f_out:
    f_in.readline()   # 跳过首行表头
    lines = f_in.readlines()

    for line in lines:
        line = line.strip()
        if not line:
            continue
        # TODO: split(",") 拆出 name, 平时成绩, 期末成绩
        # TODO: 计算 total_score = 平时 * 0.4 + 期末 * 0.6
        # TODO: f_out.write(f"{name}: {total_score:.1f}\\n") 并 count += 1

print(f"处理完成，共处理了 {count} 名学生数据。")
print(f"结果已保存至: {output_path}")`,
      fileHint: "考场文件：C:\\KS\\exam_c_2.py，输入 C:\\素材\\scores_raw.txt，输出 C:\\KS\\final_report.txt。记得用 readline() 跳过第一行表头。",
      prompt: `要求同时包含文件读取和写入操作：
1. 读取 C:\\素材\\scores_raw.txt（每行格式：姓名,平时成绩,期末成绩，首行为表头）；
2. 计算每位学生总评成绩：总评 = 平时成绩 × 0.4 + 期末成绩 × 0.6；
3. 将结果写入新文件 C:\\KS\\final_report.txt，格式：姓名: 总评成绩（保留 1 位小数）；
4. 最后在屏幕打印“处理完成，共处理了 X 名学生数据。”。`,
      expectedOutput: `处理完成，共处理了 9 名学生数据。\n结果已保存至: final_report.txt`,
      steps: [
        "1. 用 with open(...) as f_in, open(...) as f_out 同时打开输入与输出文件",
        "2. 调用 f_in.readline() 跳过第一行表头“姓名,平时成绩,期末成绩”",
        "3. 循环逐行 strip() 并按英文逗号 split(',') 拆出 name、score_daily、score_final",
        "4. 按平时×0.4 + 期末×0.6 计算 total_score",
        "5. f_out.write(f\"{name}: {total_score:.1f}\\n\") 写入并累加 count",
        "6. 打印处理人数和输出文件名"
      ],
      code: `input_path = "scores_raw.txt"     # 考场改为 r"C:\\素材\\scores_raw.txt"
output_path = "final_report.txt"  # 考场改为 r"C:\\KS\\final_report.txt"
count = 0                         # 统计已处理的学生人数

# 【第1步】同时打开两个文件：f_in 只读，f_out 覆盖写入（with 结束自动关闭）
with open(input_path, "r", encoding="utf-8") as f_in, \\
     open(output_path, "w", encoding="utf-8") as f_out:
    # 【第2步】先读走第一行文字表头“姓名,平时成绩,期末成绩”
    f_in.readline()
    # 读取剩余所有学生成绩行
    lines = f_in.readlines()

    # 【第3步】逐行处理学生成绩
    for line in lines:
        line = line.strip()              # 去除首尾空白与末尾换行符 \\n
        if not line:                     # 跳过空行
            continue
        parts = line.split(",")          # 按英文逗号分隔
        name = parts[0]                  # 第 0 列：姓名
        score_daily = float(parts[1])    # 第 1 列：平时成绩（转浮点）
        score_final = float(parts[2])    # 第 2 列：期末成绩（转浮点）

        # 【第4步】计算总评成绩
        total_score = score_daily * 0.4 + score_final * 0.6

        # 【第5步】保留 1 位小数写入结果文件（write 不自动换行，必须加 \\n）
        f_out.write(f"{name}: {total_score:.1f}\\n")
        count += 1                       # 成功处理 1 人，计数器加 1

# 【第6步】屏幕打印统计结果
print(f"处理完成，共处理了 {count} 名学生数据。")
print(f"结果已保存至: {output_path}")`
    },
    {
      id: "codea_15",
      title: "【模拟卷A 编程2 · 15分】record.txt 武侠人物武功统计 (exam2_2.py)",
      chapter: "第6章 · 数据存取与分析",
      isMock: true,
      hasSimulator: false,
      inputFileName: "record.txt",
      vfsOverride: {
        "record.txt": [
          "乔峰:降龙十八掌,打狗棒法,龙爪手,擒龙功",
          "段誉:凌波微步,北冥神功,一阳指,六脉神剑",
          "虚竹:小无相功,天山折梅手,天山六阳掌,生死符,降龙十八掌",
          "段正淳:段家剑法,一阳指,五罗轻烟掌",
          "鸠摩智:火焰刀,小无相功,易筋经",
          "游坦之:冰蚕毒掌"
        ].join("\n")
      },
      starterCode: `file_path = "record.txt"
with open(file_path, "r", encoding="utf-8") as file:
    records = file.readlines()

total_skills = set()      # 集合用于去重统计唯一武功总数
skilled_characters = []   # 记录会三种以上武功的 (姓名, 武功数)

for record in records:
    record = record.strip()
    if not record:
        continue
    # TODO: 先按英文冒号 split(":") 拆出 name, skills
    # TODO: 再按英文逗号 split(",") 拆出 skill_list
    # TODO: total_skills.update(skill_list)
    # TODO: 若 len(skill_list) > 3 就 append 进 skilled_characters

# TODO: 打印符合条件的人物及去重后的武功总数`,
      fileHint: "考场文件：C:\\KS\\exam2_2.py，素材路径 C:\\素材\\record.txt（本关卡已自动切换为 A 卷武侠数据版 record.txt，不与模拟卷 2 冲突）。",
      prompt: `读取 C:\\素材\\record.txt（每行格式：姓名:武功,武功,武功...，冒号分隔姓名与武功列表，英文逗号分隔各武功）。打印如下结果：
（1）会三种以上武功的武侠人物的信息（姓名，武功数量）；
（2）去重后的武功总数。`,
      expectedOutput: `会三种以上武功的武侠人物:\n姓名: 乔峰, 武功数量: 4\n姓名: 段誉, 武功数量: 4\n姓名: 虚竹, 武功数量: 5\n\n武功总数: 17`,
      steps: [
        "1. 用 with open('record.txt', 'r', encoding='utf-8') as file 读取全部行",
        "2. 准备空集合 total_skills = set() 用于去重统计武功总数",
        "3. 每行 strip() 后按 ':' 切分成 name 和 skills，再对 skills 按 ',' 切分成 skill_list",
        "4. 调用 total_skills.update(skill_list) 批量加入集合自动去重",
        "5. 若 len(skill_list) > 3 则记录 (name, skill_count)",
        "6. 循环打印符合条件的人物，最后打印 len(total_skills)（共 17 种）"
      ],
      code: `file_path = "record.txt"  # 考场改为 r"C:\\素材\\record.txt"

# 【第1步】打开文件并读取全部行（with 结束自动关闭）
with open(file_path, "r", encoding="utf-8") as file:
    records = file.readlines()

total_skills = set()      # 【第2步】使用集合 set() 自动去除重复武功
skilled_characters = []   # 存放武功数量 > 3 的人物信息

# 【第3步】逐行解析“姓名:武功1,武功2,...”
for record in records:
    record = record.strip()                # 去掉首尾空白与换行符 \\n
    if not record:                         # 跳过空行
        continue
    name, skills = record.split(":")       # 先按英文冒号拆出姓名与武功串
    skill_list = skills.split(",")         # 再按英文逗号拆出武功列表
    skill_count = len(skill_list)          # 当前人物掌握的武功种数

    # 【第4步】将本人的所有武功批量加入集合（自动去重）
    total_skills.update(skill_list)

    # 【第5步】筛选“三种以上”（即 > 3）武功的武侠人物
    if skill_count > 3:
        skilled_characters.append((name, skill_count))

# 【第6步】输出结果
print("会三种以上武功的武侠人物:")
for name, count in skilled_characters:
    print(f"姓名: {name}, 武功数量: {count}")

print(f"\\n武功总数: {len(total_skills)}")`
    }
  ],

  // 4. 第1-8章速记卡片（支持背诵遮罩模式）
  cheatsheet: [
    {
      chapter: "第1章：计算工具与计算思维",
      weight: "选择 1-2 题",
      points: [
        "计算机四代元件：第一代{{电子管(ENIAC)}} → 第二代{{晶体管}} → 第三代{{中小规模集成电路}} → 第四代{{大规模/超大规模集成电路}}。",
        "计算思维的本质是{{抽象}}和{{自动化}}。",
        "计算思维中的抽象：用{{符号表示}}问题并进行{{模型构建}}，最终能机械地自动执行。",
        "特征：概念化不是程序化；是{{人的}}不是计算机的思维方式；数学与工程思维的融合。"
      ]
    },
    {
      chapter: "第2章：Python 语言基础",
      weight: "选择 1-2 题",
      points: [
        "语言分类：低级语言（机器语言、汇编语言）、高级语言。Python 是{{解释型}}脚本语言，跨平台可移植性好。",
        "变量命名禁令：①不能以{{数字}}开头；②中间不能有{{空格}}；③不能与{{保留字(如 class, if, for)}}重名；区分大小写。",
        "算术运算符：<code class='inline-code'>//</code> {{整数商}}、<code class='inline-code'>%</code> {{取余}}、<code class='inline-code'>**</code> {{求幂}}。",
        "输入输出：<span class='kind-badge kind-fn'>函数</span><code class='inline-code'>input('提示')</code> 永远返回{{字符串(str)}}，转数字用 <span class='kind-badge kind-fn'>函数</span><code class='inline-code'>eval(s)</code> / <code class='inline-code'>int(s)</code> / <code class='inline-code'>float(s)</code>（<strong>前面都没点！</strong>）。"
      ]
    },
    {
      chapter: "第3章：信息表示及计算",
      weight: "选择 1-2 题 + 填空高频",
      points: [
        "四大内置数字类型：{{int、float、complex、bool}}；科学计数法如 <code class='inline-code'>5e-2</code> 合法，但 <code class='inline-code'>2e3.5</code> 非法（指数必须为整数）。",
        "进制转换：十进制转二进制整数部分用{{除2取余法}}，小数部分用{{乘2取整法}}；二进制转十进制{{按位权展开}}。",
        "编码：标准 ASCII 用 {{7}} 位二进制（共 128 个）；汉字有输入码、国标码、机内码、字形码（点阵/矢量）；Python 用 Unicode。",
        "字符与编码互转：<span class='kind-badge kind-fn'>函数</span><code class='inline-code'>ord('a')</code> → {{97}}，<span class='kind-badge kind-fn'>函数</span><code class='inline-code'>chr(97)</code> → {{'a'}}（<strong>无点函数</strong>）。",
        "字符串切片 <code class='inline-code'>s[start:end:step]</code>：{{左闭右开 [start, end)}}；方法 <span class='kind-badge kind-mt'>方法</span><code class='inline-code'>s.find('子串')</code> 查找位置（找不到返回 -1）；格式化 <code class='inline-code'>\"模板{}\".format(变量)</code>。",
        "随机数库函数：<span class='kind-badge kind-mod'>库函数</span><code class='inline-code'>random.randint(a, b)</code> 是{{闭区间 [a, b]}}，<code class='inline-code'>random.random()</code> 是 [0.0, 1.0)，<code class='inline-code'>random.choice(ls)</code> 随机抽1个（<strong>要先 import random！</strong>）。"
      ]
    },
    {
      chapter: "第4章：流程自动化",
      weight: "选择 1 题 + 填空必考",
      points: [
        "分支结构：单分支 <code class='inline-code'>if</code>、二分支 <code class='inline-code'>if-else</code>、多分支 <code class='inline-code'>if-elif-else</code>；逻辑运算 <code class='inline-code'>and / or / not</code>。",
        "循环分类：{{确定次数循环 (for)}} 与 {{非确定次数循环 (while)}}。",
        "<span class='kind-badge kind-fn'>函数</span><code class='inline-code'>range(start, end, step)</code>：生成左闭右开整数序列；<code class='inline-code'>range(8)</code> 循环 8 次（0~7）。",
        "中断控制：<code class='inline-code'>break</code> {{跳出当前整个循环}}；<code class='inline-code'>continue</code> {{跳过本次循环剩余语句}}。",
        "半路循环模板：<code class='inline-code'>while True:</code> + 满足退出条件时 <code class='inline-code'>break</code>。"
      ]
    },
    {
      chapter: "第5章：数据结构",
      weight: "选择 1-2 题 + 填空必考",
      points: [
        "序列（有序、可索引切片）：字符串、{{元组 tuple (不可变)}}、{{列表 list (可变)}}。",
        "列表增删：<span class='kind-badge kind-mt'>方法</span><code class='inline-code'>ls.append(x)</code> / <code class='inline-code'>ls.insert(i, x)</code> / <code class='inline-code'>ls.pop()</code> / <code class='inline-code'>ls.remove(x)</code>（<strong>全都带点，改原列表</strong>）；或 <code class='inline-code'>del ls[i]</code>。",
        "排序双胞胎（必分清！）：<span class='kind-badge kind-mt'>方法</span><code class='inline-code'>ls.sort()</code> {{原地修改原列表、无返回值}} vs <span class='kind-badge kind-fn'>函数</span><code class='inline-code'>sorted(ls)</code> {{不改原列表、返回排序后的新列表}}。",
        "集合 set：{{无序、元素不可重复}}；空集合用 <span class='kind-badge kind-fn'>函数</span>{{set()}}；添加用 <span class='kind-badge kind-mt'>方法</span><code class='inline-code'>s.add(x)</code>；运算 <code class='inline-code'>|</code>并 <code class='inline-code'>&</code>交 <code class='inline-code'>-</code>差 <code class='inline-code'>^</code>补。",
        "字典 dict：键值对 <code class='inline-code'>{k: v}</code>，{{无序(考纲表述)}}；增改 <code class='inline-code'>d[k] = v</code>；安全取值 <span class='kind-badge kind-mt'>方法</span><code class='inline-code'>d.get(k, 0)</code>；遍历 <code class='inline-code'>for k in d:</code> 或 <code class='inline-code'>for k, v in d.items():</code>。",
        "字符串与列表互转：拆 <span class='kind-badge kind-mt'>方法</span><code class='inline-code'>s.split(',')</code>（返回列表），合 <span class='kind-badge kind-mt'>方法</span><code class='inline-code'>','.join(ls)</code>（<strong>分隔符在点前面！</strong>）。"
      ]
    },
    {
      chapter: "第6章：数据存取与分析",
      weight: "选择 1 题 + 15分编程大题",
      points: [
        "文件三步曲：<span class='kind-badge kind-fn'>函数</span><code class='inline-code'>f = open(...)</code> → <span class='kind-badge kind-mt'>方法</span>读写操作 → <span class='kind-badge kind-mt'>方法</span><code class='inline-code'>f.close()</code>（<strong>只有 open 没点，读写关都带 f.！</strong>）。",
        "打开模式：<code class='inline-code'>'r'</code> {{只读}}、<code class='inline-code'>'w'</code> {{覆盖写}}、<code class='inline-code'>'a'</code> {{追加写}}、<code class='inline-code'>'r+'</code> {{读写}}；中文文件加 <code class='inline-code'>encoding='utf-8'</code>。",
        "读取对比（全是方法！）：<code class='inline-code'>f.read()</code> 返回{{整个字符串}}；<code class='inline-code'>f.readline()</code> 读{{一行(常用来跳过第1行表头!)}}；<code class='inline-code'>f.readlines()</code> 返回{{每行组成的列表}}。",
        "按行分析黄金套路：<code class='inline-code'>for line in f:</code> → <code class='inline-code'>line.strip()</code> 去换行 → <code class='inline-code'>line.split()</code> 拆字段 → <code class='inline-code'>float(...)</code> 转数字。",
        "写入与排序：<code class='inline-code'>f.write(s + '\\n')</code>（<strong>不会自动换行！</strong>）；字典按值排序 <span class='kind-badge kind-fn'>函数</span><code class='inline-code'>sorted(d.items(), key=lambda x: x[1])</code>。"
      ]
    },
    {
      chapter: "第7章：归纳与抽象",
      weight: "选择 1-2 题 + 填空必考",
      points: [
        "自定义函数 <code class='inline-code'>def func(参数):</code>；<code class='inline-code'>return a, b</code> 返回多值时自动打包为{{元组}}（无 return 默认返回 None）。",
        "作用域：函数内修改全局变量必须用 {{global}} 声明；匿名函数 <code class='inline-code'>lambda x, y: x + y</code>。",
        "可变参数：<code class='inline-code'>*args</code> 打包为{{元组}}，<code class='inline-code'>**kwargs</code> 打包为{{字典}}；递归须含{{基准情形 + 递归情形}}。",
        "面向对象三大特征：{{封装、继承、多态}}；初始化魔术方法 {{__init__(self, ...)}}。",
        "模块与库函数：一个 <code class='inline-code'>.py</code> 文件即模块；<span class='kind-badge kind-mod'>库函数</span><code class='inline-code'>math.sqrt(x)</code> 需先 <code class='inline-code'>import math</code>；安装包用命令行 <code class='inline-code'>pip install 库名</code>。"
      ]
    },
    {
      chapter: "第8章：图形化用户界面 (Tkinter)",
      weight: "20分编程大题压轴！",
      points: [
        "GUI 四步模板：{{from tkinter import *}} → <code class='inline-code'>root = Tk()</code> → 创建并布局控件 → <code class='inline-code'>root.mainloop()</code>。",
        "布局方法（都挂在控件后面带点！）：<span class='kind-badge kind-mt'>方法</span><code class='inline-code'>控件.pack()</code>(自上而下)、<code class='inline-code'>控件.grid(row=0, column=0)</code>(网格)；{{同一容器内 pack() 和 grid() 不能混用}}。",
        "按钮绑定：<code class='inline-code'>Button(root, text='...', command=func)</code>，{{函数名后绝对不能加括号}}！传参用 <code class='inline-code'>command=lambda: func(x)</code>。",
        "输入框与标签方法：<span class='kind-badge kind-mt'>方法</span><code class='inline-code'>ent.get()</code> 取值（返回字符串，计算要套函数 <code class='inline-code'>float(ent.get())</code>）；<code class='inline-code'>ent.delete(0, END)</code> 清空；<code class='inline-code'>lbl.config(text=...)</code> 改字；<code class='inline-code'>txt.insert(END, s)</code> 末尾追加。",
        "单选 <code class='inline-code'>Radiobutton</code>：同组共享一个 <code class='inline-code'>var = StringVar()</code> / <code class='inline-code'>IntVar()</code>（不同 <code class='inline-code'>value</code>）；复选 <code class='inline-code'>Checkbutton</code> 各自独立 <code class='inline-code'>IntVar()</code>；两者都用 <code class='inline-code'>var.get()</code> 读值。"
      ]
    }
  ],

  // 4.5 函数 vs 方法 vs 库函数 全量用法对照表（专治“分不清谁带点、谁不带点”）
  syntaxTable: [
    // 内置函数（无点）
    { kind: "fn", cat: "内置函数（无点）", syntax: "input('提示文字')", desc: "读取键盘输入，返回字符串", example: "x = input('请输入:')" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "print(a, b)", desc: "输出内容到控制台（自动换行）", example: "print('结果:', fee)" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "int(x) / float(x) / eval(x)", desc: "把字符串转成整数 / 小数 / 数值", example: "dist = float(ent.get())" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "str(x)", desc: "把数字等转成字符串", example: "'共' + str(5) + '人'" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "len(对象)", desc: "求长度（字符串/列表/集合/字典通吃）", example: "len(data)  # 列表元素个数" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "sum(列表) / max(列表) / min(列表)", desc: "对数字列表求和 / 求最大值 / 最小值", example: "avg = sum(data) / len(data)" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "sorted(对象, reverse=True)", desc: "【不改原对象】返回排序后的新列表", example: "new_ls = sorted(nums, reverse=True)" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "range(起点, 终点, 步长)", desc: "生成左闭右开整数序列 [起点, 终点)", example: "for i in range(1, n + 1):" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "round(小数, 位数)", desc: "四舍五入保留指定小数位", example: "round(12.345, 2)  # 12.35" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "ord('字符') / chr(编码)", desc: "字符 ↔ Unicode 整数编码互转", example: "ord('a') → 97；chr(97) → 'a'" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "set()", desc: "创建空集合（{}是空字典！）", example: "s = set()" },
    { kind: "fn", cat: "内置函数（无点）", syntax: "open('文件名', '模式')", desc: "打开文件，返回文件对象", example: "f = open('a.txt', 'r', encoding='utf-8')" },

    // 字符串方法（s.xxx）
    { kind: "mt", cat: "字符串方法（s.xxx）", syntax: "s.strip()", desc: "去掉首尾空格和换行符 \\n", example: "line = line.strip()" },
    { kind: "mt", cat: "字符串方法（s.xxx）", syntax: "s.split('分隔符')", desc: "把字符串切分成列表（默认按空格切）", example: "'a,b,c'.split(',') → ['a','b','c']" },
    { kind: "mt", cat: "字符串方法（s.xxx）", syntax: "'分隔符'.join(列表)", desc: "把列表里的字符串拼接成一个字符串", example: "'、'.join(['A','B']) → 'A、B'" },
    { kind: "mt", cat: "字符串方法（s.xxx）", syntax: "s.replace(旧, 新)", desc: "替换字符串里的内容（需重新赋值！）", example: "s = s.replace('，', ',')" },
    { kind: "mt", cat: "字符串方法（s.xxx）", syntax: "s.lower() / s.upper()", desc: "全部转小写 / 全部转大写", example: "words = s.lower().split()" },
    { kind: "mt", cat: "字符串方法（s.xxx）", syntax: "s.find('子串')", desc: "查找子串下标位置（找不到返回 -1）", example: "'python'.find('th') → 2" },
    { kind: "mt", cat: "字符串方法（s.xxx）", syntax: "s.startswith('前缀')", desc: "判断是否以某字符开头（返回 True/False）", example: "if name.startswith('L'):" },
    { kind: "mt", cat: "字符串方法（s.xxx）", syntax: "'模板{}'.format(值)", desc: "把变量按格式填入 {} 槽中", example: "'{:.2f}'.format(3.1415) → '3.14'" },

    // 列表/集合/字典方法
    { kind: "mt", cat: "列表/集合/字典方法", syntax: "ls.append(x)", desc: "在列表末尾追加 1 个元素（改原列表）", example: "nums.append(10)" },
    { kind: "mt", cat: "列表/集合/字典方法", syntax: "ls.insert(下标, x)", desc: "在列表指定位置插入元素", example: "score.insert(2, 59)" },
    { kind: "mt", cat: "列表/集合/字典方法", syntax: "ls.sort(reverse=False)", desc: "【原地永久排序】原列表改变，返回 None", example: "score.sort()  # 别写 s = score.sort()!" },
    { kind: "mt", cat: "列表/集合/字典方法", syntax: "s.add(x)", desc: "向集合 s 中添加 1 个元素（自动去重）", example: "contact_set.add(name)" },
    { kind: "mt", cat: "列表/集合/字典方法", syntax: "d.get(键, 默认值)", desc: "安全查字典（键不存在不报错，返回默认值）", example: "d[w] = d.get(w, 0) + 1" },
    { kind: "mt", cat: "列表/集合/字典方法", syntax: "d.items() / d.keys() / d.values()", desc: "获取字典所有 键值对 / 键 / 值", example: "for k, v in d.items():" },

    // 文件对象方法（f.xxx）
    { kind: "mt", cat: "文件方法（f.xxx）", syntax: "f.read()", desc: "一次性读入整个文件，返回大字符串", example: "text = f.read()" },
    { kind: "mt", cat: "文件方法（f.xxx）", syntax: "f.readline()", desc: "只读 1 行（常用来跳过第 1 行表头！）", example: "f1.readline()  # 跳过标题行" },
    { kind: "mt", cat: "文件方法（f.xxx）", syntax: "f.readlines()", desc: "读入剩余所有行，返回列表", example: "lines = f1.readlines()" },
    { kind: "mt", cat: "文件方法（f.xxx）", syntax: "f.write(字符串)", desc: "写入字符串（不会自动换行，需自加 \\n）", example: "f2.write(line + '\\n')" },
    { kind: "mt", cat: "文件方法（f.xxx）", syntax: "f.close()", desc: "关闭文件（写完不 close 会丢内容！）", example: "f2.close()" },

    // GUI 控件方法（控件.xxx）
    { kind: "mt", cat: "GUI 方法（控件.xxx）", syntax: "控件.pack() / 控件.grid(row, column)", desc: "把控件摆到窗口上（同一容器别混用）", example: "btn.pack(pady=8)" },
    { kind: "mt", cat: "GUI 方法（控件.xxx）", syntax: "ent.get() / var.get()", desc: "从输入框 / 单选复选变量中取出当前值", example: "num = int(ent.get())" },
    { kind: "mt", cat: "GUI 方法（控件.xxx）", syntax: "ent.delete(0, END)", desc: "清空单行输入框内容", example: "ent.delete(0, END)" },
    { kind: "mt", cat: "GUI 方法（控件.xxx）", syntax: "lbl.config(text=新文字)", desc: "动态修改 Label 标签显示的文字（同 configure）", example: "lbl.config(text='总计: 30元')" },
    { kind: "mt", cat: "GUI 方法（控件.xxx）", syntax: "txt.insert(END, 字符串)", desc: "向多行文本框 Text 末尾追加内容", example: "txt.insert(END, '完成\\n')" },
    { kind: "mt", cat: "GUI 方法（控件.xxx）", syntax: "root.mainloop()", desc: "启动 Tkinter 事件主循环（固定最后一行）", example: "root.mainloop()" },

    // 库函数（库名.函数）
    { kind: "mod", cat: "库函数（先 import 库）", syntax: "random.randint(a, b)", desc: "生成 [a, b] 闭区间内的随机整数", example: "random.randint(1, 100)" },
    { kind: "mod", cat: "库函数（先 import 库）", syntax: "random.choice(列表)", desc: "从列表中随机抽取 1 个元素", example: "random.choice(fruits)" },
    { kind: "mod", cat: "库函数（先 import 库）", syntax: "math.sqrt(x)", desc: "计算平方根（需先 import math）", example: "std_dev = math.sqrt(var)" }
  ],

  // 5. 高频方法/函数「看场景默写」训练库（专治记不住方法名）
  methodDrills: [
    // 字符串
    { id: "md1", cat: "字符串", scene: "去掉字符串两端的空格和换行符 \\n", context: "line = '  张三 88\\n'\nclean = line.______()", answers: ["strip", "strip()"], hint: "英文“剥离/脱掉”：st___", note: "读文件每行必用第一句：line = line.strip()" },
    { id: "md2", cat: "字符串", scene: "把字符串按逗号分隔切成列表", context: "s = '张三,物理1301,88'\ndata = s.______(',')", answers: ["split", "split(',')"], hint: "英文“切分/分裂”：sp___", note: "不传参数默认按任意空白符（空格/制表符）切分" },
    { id: "md3", cat: "字符串", scene: "把列表里的字符串用顿号拼接成一个字符串", context: "names = ['汉堡', '蛋挞', '可乐']\nres = '、'.______(names)", answers: ["join", "join(names)"], hint: "英文“连接/加入”：j___", note: "注意写法是 '分隔符'.join(列表)，跟 split 刚好相反！" },
    { id: "md4", cat: "字符串", scene: "把中文全角逗号替换成英文半角逗号", context: "line = line.______('，', ',')", answers: ["replace"], hint: "英文“替换”：rep____", note: "不会改变原字符串，记得用变量重新接住返回值！" },
    { id: "md5", cat: "字符串", scene: "判断名字是否以大写字母 'L' 开头（模拟卷15题）", context: "if name.______('L'):", answers: ["startswith", "startswith('L')"], hint: "英文“以...开始”：starts____", note: "也可以用切片 name[0] == 'L'，但 startswith 更安全（空串不报错）" },
    { id: "md6", cat: "字符串", scene: "把字符串中所有字母统一转成小写（词频统计用）", context: "text = text.______()", answers: ["lower", "lower()"], hint: "英文“更低的/小写”：lo___", note: "对应全部转大写是 upper()" },
    { id: "md25", cat: "字符串", scene: "查找子串在字符串中第一次出现的位置下标（模拟卷3第8题）", context: "pos = s.______('python')", answers: ["find"], hint: "英文“寻找”：fi__", note: "找到返回下标，找不到返回 -1" },

    // 列表与字典
    { id: "md7", cat: "列表字典", scene: "向列表末尾追加一个新元素", context: "picked = []\npicked.______(name)", answers: ["append"], hint: "英文“附加/追加”：ap____", note: "列表用 append()，集合 set 用 add()，别搞混！" },
    { id: "md8", cat: "列表字典", scene: "安全读取字典中的值，如果键不存在则返回默认值 0", context: "counts[w] = counts.______(w, 0) + 1", answers: ["get"], hint: "3 个字母，英文“获取”", note: "用 d[w] 在键不存在时会报错 KeyError，d.get(w, 0) 最稳！" },
    { id: "md9", cat: "列表字典", scene: "遍历字典里的每一对 (键, 值)", context: "for k, v in my_dict.______():", answers: ["items", "items()"], hint: "英文“条目(复数)”：it___", note: "只拿键用 .keys()，只拿值用 .values()，全拿用 .items()" },
    { id: "md10", cat: "列表字典", scene: "创建一个空集合（注意不是空字典！）", context: "s = ______", answers: ["set()"], hint: "集合的类型名加一对括号", note: "{} 是空字典，空集合必须写 set()" },
    { id: "md11", cat: "列表字典", scene: "对列表进行原地永久排序（从小到大）", context: "score = [55, 9, 86]\nscore.______()", answers: ["sort", "sort()"], hint: "4 个字母，英文“排序”", note: "原地改列表用 ls.sort()；不改原列表生成新列表用 sorted(ls)" },

    // 内置与随机
    { id: "md12", cat: "内置随机", scene: "生成 [0, 25] 闭区间内的随机整数（含 0 和 25）", context: "index = random.______(0, 25)", answers: ["randint"], hint: "rand + int 合起来", note: "randint(a, b) 两端都包含！26个字母下标填 (0, 25)" },
    { id: "md13", cat: "内置随机", scene: "从水果列表中随机抽取 1 个水果（作业 8_1 / 10_2）", context: "fruit = random.______(fruits)", answers: ["choice"], hint: "英文“选择(名词)”：ch____", note: "random.choice(列表) 直接返回列表里的某个元素" },
    { id: "md14", cat: "内置随机", scene: "把小数四舍五入保留 1 位小数（模拟卷13题）", context: "exchange = ______(money / rate[fx], 1)", answers: ["round"], hint: "英文“取整/四舍五入”：ro___", note: "如果只输出格式也可以用 '{:.1f}'.format(x)" },
    { id: "md15", cat: "内置随机", scene: "把字符 'a' 转成对应的 ASCII/Unicode 整数编码 97", context: "code = ______('a')", answers: ["ord"], hint: "3 个字母（order 的前三位）", note: "反过来把整数 97 变回字符 'a' 用 chr(97)" },
    { id: "md16", cat: "内置随机", scene: "把输入字符串 '12.5' 或表达式自动识别成数字", context: "num = ______(input('请输入：'))", answers: ["eval"], hint: "4 个字母（evaluate 的缩写）", note: "也可用 int() 转整数、float() 转小数" },
    { id: "md26", cat: "内置随机", scene: "计算数值的平方根（模拟卷3第11题求标准差）", context: "std_dev = math.______(var)", answers: ["sqrt"], hint: "square root 缩写：sq__", note: "需先 import math；也可写成 var ** 0.5" },

    // 文件操作
    { id: "md17", cat: "文件读写", scene: "一次性读取文件所有行，返回一个包含每行字符串的列表", context: "lines = f1.______()", answers: ["readlines", "readlines()"], hint: "read + lines（复数）", note: "read() 返回整篇大字符串；readline() 仅读一行；readlines() 返回行列表" },
    { id: "md18", cat: "文件读写", scene: "把字符串写入到文件对象 f2 中", context: "f2.______(line + '\\n')", answers: ["write"], hint: "英文“写”：wr___", note: "写完别忘了换行符 '\\n'，最后还要 f2.close()" },
    { id: "md19", cat: "文件读写", scene: "操作完文件后释放资源并保存写入内容", context: "f2.______()", answers: ["close", "close()"], hint: "英文“关闭”：cl___", note: "不 close() 可能导致写入内容还在缓冲区没真正存盘！" },

    // Tkinter GUI
    { id: "md20", cat: "Tkinter GUI", scene: "让标签 lb_result 动态修改显示的文字", context: "lb_result.______(text='登录成功')", answers: ["config", "configure"], hint: "英文“配置”：con___ 或 configure", note: "config() 和 configure() 在 tkinter 里完全等价，记短的 config 就行！" },
    { id: "md21", cat: "Tkinter GUI", scene: "从单行输入框 ent 或控制变量 var 中取出当前值", context: "user = ent.______()\nval = var.______()", answers: ["get", "get()"], hint: "3 个字母，跟字典安全取值同名", note: "Entry、IntVar、StringVar 统统都是 .get() 取值！" },
    { id: "md22", cat: "Tkinter GUI", scene: "向多行文本框 Text 末尾追加一行输出（作业 10_2）", context: "txt.______(END, '统计完成\\n')", answers: ["insert"], hint: "英文“插入”：in____", note: "第一个参数固定写 END（代表末尾），第二个参数是要插入的字符串" },
    { id: "md23", cat: "Tkinter GUI", scene: "清空单行输入框 ent 里用户输入的所有文字", context: "ent.______(0, END)", answers: ["delete"], hint: "英文“删除”：de____", note: "0 表示从第 0 个字符开始，END 表示到末尾，合起来就是全删" },
    { id: "md24", cat: "Tkinter GUI", scene: "启动 Tkinter 主窗口事件循环（写在 GUI 代码最后一行）", context: "root.______()", answers: ["mainloop", "mainloop()"], hint: "main + loop（主循环）", note: "漏掉这句的话，窗口一闪而过或根本不响应点击！" }
  ]
};
