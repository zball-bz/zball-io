(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const scriptURL = document.currentScript?.src || document.baseURI;
  const icons = {
    book: "M12 5.5C9.5 3.6 6.5 3.1 2 4.2v15c4.2-1.2 7.4-.6 10 1.2 2.6-1.8 5.8-2.4 10-1.2v-15C17.5 3.1 14.5 3.6 12 5.5Zm0 0v14.2",
    moon: "M20.8 14A9.2 9.2 0 0 1 10 3.2 9.1 9.1 0 1 0 20.8 14Z",
    sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
    github:
      "M9 22v-3.3C6 20 5.1 17.3 5.1 17.3c-.7-1.5-1.6-1.8-1.6-1.8M15 22v-4.2c0-1.1-.5-1.7-.9-2.1 3.1-.4 6.1-1.5 6.1-6.3 0-1.4-.5-2.5-1.3-3.4.1-.3.6-1.6-.1-3.5 0 0-1.1-.3-3.7 1.4a13 13 0 0 0-6.3 0C6.2 2.2 5.1 2.5 5.1 2.5 4.4 4.4 4.9 5.7 5 6a5.1 5.1 0 0 0-1.3 3.4c0 4.8 3 5.9 6.1 6.3-.4.3-.8 1.1-.8 2.1v1",
    globe:
      "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM2.5 12h19M12 2.5c5.2 5.3 5.2 13.7 0 19-5.2-5.3-5.2-13.7 0-19Z",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    swap: "M3 8h17l-4-4m5 12H4l4 4",
    paste:
      "M9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1Zm-1 9h6m-6 4h6",
    copy: "M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3m2-7h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z",
    trash: "M3.5 6h17M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7",
    chart:
      "M5 15a7 7 0 0 1 14 0M5 15c0-4.6 7-4.6 7 0m-5 2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
    table:
      "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm-2 5h18M3 14.5h18M10 9v11",
    info: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 16v-5m0-3h.01",
    pointer: "M4 3l6 17 2.3-7.1L20 10Zm8.3 9.9 7.5 7.1",
    lock: "M7.5 10V7a4.5 4.5 0 0 1 9 0v3M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm6 4v3",
    alert: "M2.5 12a9.5 9.5 0 1 0 19 0 9.5 9.5 0 1 0-19 0ZM12 7v6m0 3h.01",
    check: "M2.5 12a9.5 9.5 0 1 0 19 0 9.5 9.5 0 1 0-19 0ZM8 12l2.7 2.7 5.5-5.5",
    close: "M6 6l12 12M6 18 18 6",
    external: "M6 18 18 6M7 6h11v11",
    loader: "M21 12a9 9 0 1 1-9-9",
    stop: "M6 6h12v12H6z",
    mount: "M2 19L9 5l5 10 3-6 5 10zM6.4 10l2.6 2 2.6-2",
    plus: "M5 12h14M12 5v14",
    minus: "M5 12h14",
    download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
    expand: "M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
    shrink: "M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5",
  };
  function el(name, text, cls) {
    const node = document.createElement(name);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function svg(name, attrs, text) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function icon(node, name) {
    const image = svg("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.75,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": true,
    });
    image.append(svg("path", { d: icons[name] }));
    node.dataset.icon = name;
    node.replaceChildren(image);
    return node;
  }
  document.querySelectorAll("[data-icon]").forEach((node) => icon(node, node.dataset.icon));

  // An original, static drawing of a twisted ruled surface. This title ornament
  // is separate from the data-driven record diagram in the converter.
  function drawRibbon() {
    const canvas = $("ribbon");
    const group = svg("g", {
      fill: "none",
      stroke: "currentColor",
      color: "var(--accent)",
      "stroke-linecap": "round",
    });
    const pi = Math.PI;
    function point(t, z) {
      const a = 2 * pi * t;
      const phase = a * 1.49 + 0.28;
      const w = 0.16 + 0.84 * Math.pow(Math.sin(pi * t), 0.68);
      const x = 10 + 459 * t + 56 * w * Math.cos(phase) * z;
      const y =
        80 + 22 * Math.sin(a * 1.56 - 0.42) + 44 * w * Math.sin(phase) * z - 7 * Math.sin(a + 0.2) * z * z;
      return x.toFixed(2) + " " + y.toFixed(2);
    }
    for (let i = 0; i <= 43; ++i) {
      const z = (i / 43) * 2 - 1;
      let d = "";
      for (let k = 0; k <= 112; ++k) d += (k ? " L " : "M ") + point(k / 112, z);
      group.append(svg("path", { d, "stroke-width": 0.82, opacity: 0.5 + (0.31 * (z + 1)) / 2 }));
    }
    for (let k = 0; k <= 42; ++k) {
      let d = "";
      for (let i = 0; i <= 12; ++i) d += (i ? " L " : "M ") + point(k / 42, (i / 12) * 2 - 1);
      group.append(svg("path", { d, "stroke-width": 0.62, opacity: 0.24 }));
    }
    canvas.replaceChildren(group);
  }
  drawRibbon();

  const text = {
    help: ["使用说明", "Guide"],
    close: ["关闭", "Close"],
    theme: ["切换明暗主题", "Toggle theme"],
    subtitle: ["序数记号双向转换器", "Bidirectional ordinal notation converter"],
    examples: ["示例", "Examples"],
    local: ["仅在本机计算", "On-device only"],
    input: ["输入", "Input"],
    output: ["输出", "Output"],
    paste: ["粘贴", "Paste"],
    clear: ["清空输入", "Clear input"],
    swap: ["交换输入与输出", "Swap input and output"],
    convert: ["转换", "Convert"],
    stop: ["停止", "Stop"],
    typeset: ["排版", "Math"],
    plain: ["文本", "Text"],
    copy: ["复制结果", "Copy"],
    copied: ["已复制", "Copied"],
    compact: ["压缩重复列", "Compact BT"],
    live: ["实时转换", "Auto-convert"],
    starting: ["正在加载计算模块", "Loading WebAssembly"],
    running: ["正在转换并校验", "Converting and checking"],
    success: ["往返校验通过", "Round trip verified"],
    waiting: ["等待转换", "Ready to convert"],
    empty: ["等待输入", "Waiting for input"],
    error: ["转换未完成", "Conversion incomplete"],
    ready: ["转换结果将显示在这里", "The result will appear here"],
    stopped: ["已停止计算", "Calculation stopped"],
    copyFail: ["浏览器无法复制，请切换到文本并手动复制。", "Select the text and copy it manually."],
    pasteFail: [
      "浏览器未授权读取剪贴板，请在输入框直接粘贴。",
      "Paste directly in the input field. Clipboard access is unavailable.",
    ],
    placeholderY: ["用逗号或空格分隔正整数，例如 1, 2, 4", "Enter positive integers, e.g. 1, 2, 4"],
    placeholderB: ["输入一基父号，例如 (0)(1^(2,2))", "Use one-based indices, e.g. (0)(1^(2,2))"],
    structure: ["ω-Y 祖先记录", "ω-Y ancestor records"],
    mountain: ["ω-Y 山脉", "ω-Y mountain"],
    mountLabel: ["山脉", "Mountain"],
    arcLabel: ["弧线", "Arcs"],
    tableLabel: ["表格", "Table"],
    bottomRow: ["底行", "Base"],
    rowBase: ["切换有限行标从 0 或 1 开始", "Number finite rows from 0 or 1"],
    zoomIn: ["放大", "Zoom in"],
    zoomOut: ["缩小", "Zoom out"],
    zoomReset: ["恢复默认比例", "Reset zoom"],
    download: ["导出山脉 SVG", "Export mountain SVG"],
    enlarge: ["放大查看", "Expand view"],
    shrink: ["收起", "Collapse"],
    selectCell: ["选择山脉中的数，查看左右腿和差分", "Select a value to inspect its legs and difference"],
    scrollMountain: [
      "滑动查看山脉，选择数值查看差分",
      "Scroll to explore. Select a value to inspect its difference.",
    ],
    firstCols: ["显示前 {n} 列，共 {all} 列", "Showing the first {n} of {all} columns"],
    firstRows: ["只显示底部 {n} 行，上部省略", "Only the lowest {n} rows are shown"],
    inputOnly: ["仅绘制原词，未得到 BT 对应项", "Showing the input word only. No BT result."],
    rowCount: ["行", "rows"],
    colAt: ["第 # 列", "Column #"],
    rowAt: ["第 # 行", "Row #"],
    columnIndex: ["列", "Col."],
    baseDigit: ["原词数值", "Input value"],
    leftLeg: ["左腿", "Left leg"],
    rightLeg: ["右腿", "Right leg"],
    peakTwo: ["ω²+1 行", "Row ω²+1"],
    peakThree: ["ω³ 行", "Row ω³"],
    first: ["底父", "First parent"],
    additional: ["其余记录", "Other records"],
    diagram: ["弧线图", "Arc diagram"],
    table: ["记录表", "Record table"],
    explain: ["如何读图", "How to read this diagram"],
    tip: ["选择数字查看父位置和地址", "Select a number to inspect its parent positions and addresses"],
    scroll: ["左右滑动查看更多", "Scroll horizontally for more"],
    note: ["下标从 0 开始", "Zero-based indices"],
    value: ["数值", "Value"],
    at: ["位置", "Index"],
    parent: ["父位置", "Parent"],
    address: ["地址", "Address"],
    additionalShort: ["其他", "Other"],
    none: ["无记录", "No parent records"],
    record: ["记录", "records"],
    column: ["列", "columns"],
    digits: ["个数", "entries"],
    atoms: ["原子", "atoms"],
    status: ["证明状态", "Proof status"],
    paper: ["论文 PDF", "Paper (PDF)"],
    onlyCompact: ["表较长，已压缩重复列", "Long table shown in compact form"],
    showPlain: ["表达式较长，已切换为文本", "Long expression shown as text"],
    chain: [
      "长词按基本列公式反读，省略祖先图",
      "Long chain verified by the branch formula. Diagram omitted.",
    ],
    large: ["本项过长，省略记录图", "Record diagram omitted for this size"],
    read: ["查看算法、证明及待复核位置", "View the algorithm and review notes"],
    co: ["多父列", "Multi-parent"],
    million: ["百万次重复", "1M repeats"],
  };
  const errors = {
    Y_FIRST: ["非空 ω-Y 词必须以 1 开始。", "A nonempty ω-Y word must start with 1."],
    Y_NUMBER: [
      "第 # 个字符处需要正整数，数与数之间用逗号或空格分隔。",
      "Expected a positive integer at character #. Separate entries with commas or spaces.",
    ],
    Y_POSITIVE: ["第 # 个数必须是正整数。", "Entry # must be positive."],
    Y_INVALID: ["无法还原有序的 ω-Y 祖先列。", "Cannot reconstruct an ordered ω-Y column."],
    Y_BOUND: [
      "第 # 个数超过原生返回上界，请检查这一位及之前的前缀。",
      "Entry # exceeds the native return bound. Check this entry and its prefix.",
    ],
    BT_NUMBER: ["第 # 个字符处需要一基父号。", "Expected a one-based parent at character #."],
    BT_PARENT: [
      "第 # 个字符处的父号不可见。请检查它是否指向早列或已收起的双宿主。",
      "Parent at character # is unavailable. Use an earlier visible column outside collapsed runs.",
    ],
    BT_HEIGHT: ["第 # 个字符处缺少附高，例如 (1^(2))。", "Missing height at character #. Example: (1^(2))."],
    BT_SYNTAX: [
      "请检查第 # 个字符附近的括号、逗号或次数。",
      "Check brackets, commas, or repeat counts near character #.",
    ],
    BT_STANDARD: [
      "该表不是严格低于 M 的标准 BTBMS 表。",
      "The table must be a standard BTBMS term strictly below M.",
    ],
    BT_PATH: [
      "基本列请写成 M[2][1][1] 这样的形式，每个支号取非负整数。",
      "Use a path such as M[2][1][1] with nonnegative branch indices.",
    ],
    BT_LIMIT: [
      "M 是本转换器的严格上界，请输入比 M 小的标准表。",
      "M is excluded. Enter a standard table strictly below it.",
    ],
    CHECK_FAILED: [
      "无法通过内部一致性检查，未给出转换结果。",
      "No result was returned because an internal check failed.",
    ],
    RESOURCE_LIMIT: [
      "展开量超出当前浏览器的计算预算。可缩短输入，或使用紧凑次数写法。",
      "This expansion exceeds the browser's budget. Try a shorter input or compact notation.",
    ],
    LOAD: [
      "计算模块未载入。请重试，或下载单文件离线版。",
      "Cannot load WebAssembly. Retry or use the self-contained offline page.",
    ],
    TIMEOUT: ["本次转换已超时。可缩短输入后重试。", "The conversion timed out. Try a smaller input."],
    UNKNOWN: ["无法读取输入。请检查记号和括号。", "Cannot read this input. Check its notation and brackets."],
  };
  const helpText = [
    [
      [
        "换算与方向",
        "右侧是计算结果。点击中间的双箭头可交换两侧，关闭实时转换后可按 Ctrl / ⌘ + Enter 手动运行。所有换算均在当前浏览器完成，不会上传输入。",
      ],
      ["ω-Y 输入", "使用无提取弱岩浆规则。非空词从 1 开始，正整数可用逗号或空格分隔。两侧的空项均可写成 ∅。"],
      [
        "BTBMS 输入",
        "普通表必须严格小于 M = (0)(1^(2,2)(3))。父号从 1 开始。^ 后是一整份附高。连续的双宿主列可写为 (2,2){n}，实际父号包含这些占位。也可以输入 M[2][1][1] 这样的基本列路径，支号从 0 开始。",
      ],
      [
        "ω-Y 山脉",
        "每列从底行的原数向上取差，直到 1。左腿指向早列中的父项，右腿竖直向下。选择上端可核对右下值减左下值。横线标出序数跳跃，单线对应 ω，双线对应 ω²，超过五重时用 × 标出重数。列从 0 开始，底行可切换为 0 或 1。只有有限行随这个设置变化。超大图保留前若干列的完整低行。原词能绘图不表示它一定是标准词。",
      ],
      [
        "祖先记录图",
        "上方的数是 ω-Y 词的数值，下方的下标从 0 开始。每个位置从右向左扫描祖先列，保留地址严格创新高的记录。蓝色实线连接第一条记录的父位置，紫色虚线显示其余记录。选择一个数或切换到表格可查看完整地址。",
      ],
      [
        "校验能说明什么",
        "程序检查原生标准性，再从输出反向读回。往返一致只验证当前计算。全域等秩的纸面证明稿仍待独立审定。较大项受运行时间、内存与递归栈限制。",
      ],
    ],
    [
      [
        "Direction and controls",
        "Use the double arrow to reverse direction. With auto-convert off, press Ctrl / ⌘ + Enter to run. Conversion runs in this browser without uploading your input.",
      ],
      [
        "ω-Y words",
        "Use the weak magma rule without extraction. A nonempty word starts with 1. Separate positive integers with commas or spaces. Use ∅ for the empty term.",
      ],
      [
        "BTBMS tables",
        "The input must be strictly below M = (0)(1^(2,2)(3)). Parent indices start at 1. Use ^ for a height and (2,2){n} for repeated double-host columns. These columns count toward the displayed indices. You can also enter paths such as M[2][1][1]. Branch indices start at 0.",
      ],
      [
        "ω-Y mountain",
        "Each column starts with the original value and ascends by subtraction until it reaches 1. The left leg reaches an earlier parent, the right leg goes straight down. Select an upper cell to check right minus left. A single line marks a jump by ω, a double line by ω². More than five lines are marked with × and the count. Columns start at 0. Changing the base from 0 to 1 shifts only finite rows. Large diagrams show a complete lower portion of the leading columns. A drawable word need not be standard.",
      ],
      [
        "Ancestor records",
        "Values are shown above their zero-based indices. Reading an ancestor column from right to left, keep each strictly greater address. Solid blue arcs connect the first recorded parent, dashed violet arcs the others. Select a node or switch to the table to see the full addresses.",
      ],
      [
        "What is verified",
        "Both endpoints are checked and the output is converted back. This checks the particular round trip. The general rank-preservation proof is a draft pending independent review. Runtime, memory, and recursion budgets apply.",
      ],
    ],
  ];
  function stored(key) {
    try {
      return localStorage.getItem("bt." + key);
    } catch {
      return null;
    }
  }
  function store(key, value) {
    try {
      localStorage.setItem("bt." + key, value);
    } catch {}
  }
  let lang = stored("lang") === "en" ? 1 : 0;
  const t = (key) => text[key]?.[lang] ?? key;
  const samples = [
    ["co", false, $("entry").value],
    ["ε₀", false, "1, 2, 4"],
    ["M[0]", true, "(0)(1^(2,2))"],
    ["M[1]", true, "(0)(1^(2,2)(2,2))"],
    ["M[2][1][1]", true, "(0)(1^(2,2){2}(2,1^(5,5)(5,1^(7,7))))"],
    ["peakTwo", false, "1, 4, 18, 48, 32"],
    ["peakThree", false, "1, 5, 26, 134, 115, 284"],
    ["million", true, "(0)(1^(2,2){1000000}(2,1),1^(2))(2^(3,2))"],
  ];
  let fromBT = false,
    asText = false,
    viewMode = "mount",
    mountainData = null,
    answer = null,
    notice = "starting",
    issue = "";
  const mountainUI = createMountainView({ $, el, svg, icon, t });
  let scrollToDiagram = false;
  let selected = null,
    toastTimer = 0;
  const entry = $("entry"),
    output = $("output");
  function notify(message) {
    clearTimeout(toastTimer);
    $("toast").textContent = message;
    $("toast").hidden = false;
    toastTimer = setTimeout(() => {
      $("toast").hidden = true;
    }, 2600);
  }

  function exampleHighlight() {
    const s = entry.value.replace(/\s/g, "");
    Array.from($("examples").children).forEach((node, j) => {
      const [, bt, word] = samples[j];
      node.setAttribute("aria-pressed", fromBT === bt && s === word.replace(/\s/g, ""));
    });
  }

  // Only the engine's canonical output reaches this parser. Parentheses are
  // grouped into columns and superscripts, never injected as HTML.
  function formatBT(raw) {
    let k = 0;
    const formula = el("span", undefined, "formula");
    function column(depth) {
      if (depth > 48) throw Error("nesting");
      const c = el("span", "(", "column");
      k++;
      while (k < raw.length && raw[k] !== ")") {
        if (raw[k] === "^") {
          k++;
          const sup = el("sup");
          while (raw[k] === "(") sup.append(column(depth + 1));
          c.append(sup);
        } else if (raw[k] === ",") {
          c.append(el("span", ",", "comma"));
          k++;
        } else {
          let n = k++;
          while (k < raw.length && raw[k] >= "0" && raw[k] <= "9") k++;
          c.append(raw.slice(n, k));
        }
      }
      c.append(")");
      k++;
      if (raw[k] === "{") {
        const j = raw.indexOf("}", k);
        if (j < 0) throw Error("repeat");
        c.append(el("span", "×" + raw.slice(k + 1, j), "repeat"));
        k = j + 1;
      }
      return c;
    }
    while (k < raw.length) {
      if (raw[k] !== "(") throw Error("column");
      formula.append(column(0));
    }
    return formula;
  }
  function chosenOutput() {
    if (!answer) return "";
    if (fromBT) return answer.y;
    return $("compact").checked || answer.compressed ? answer.compact_bt : answer.bt;
  }
  function formatY(raw) {
    const fragment = document.createDocumentFragment();
    raw.split(",").forEach((x, i) => {
      if (i) fragment.append(el("span", ", ", "separator"));
      fragment.append(el("span", x, "num"));
    });
    return fragment;
  }
  function setMode() {
    const raw = chosenOutput();
    const long = raw.length > 6000;
    const code = asText || long;
    $("typeset").setAttribute("aria-pressed", !code);
    $("typeset").disabled = long;
    $("plain").setAttribute("aria-pressed", code);
    output.className = code ? "" : "math" + (fromBT ? " y" : "");
    if (!answer) return;
    if (code || raw === "∅") output.textContent = raw;
    else {
      try {
        output.replaceChildren(fromBT ? formatY(raw) : formatBT(raw));
      } catch {
        output.textContent = raw;
        output.className = "";
      }
    }
    output.setAttribute("aria-label", raw);
    output.scrollTop = output.scrollLeft = 0;
  }
  function render() {
    const running = notice === "running" || notice === "starting";
    $("sourceTitle").textContent = fromBT ? "BTBMS" : "ω-Y";
    $("targetTitle").textContent = fromBT ? "ω-Y" : "BTBMS";
    entry.placeholder = t(fromBT ? "placeholderB" : "placeholderY");
    $("swap").classList.toggle("reverse", fromBT);
    $("entry").setAttribute("aria-invalid", Boolean(issue));
    $("run").disabled = !entry.value.trim();
    $("run").querySelector("span").textContent = t(running ? "stop" : "convert");
    icon($("run").querySelector("i"), running ? "stop" : "arrow");
    $("copy").disabled = !answer;
    $("compactLabel").hidden = !answer || fromBT || answer.compact_bt === answer.bt;
    $("clear").disabled = !entry.value;
    const status = $("notice");
    status.dataset.state = running ? "busy" : notice;
    const symbol = running ? "loader" : issue ? "alert" : answer ? "check" : "info";
    icon(status.querySelector("i"), symbol);
    const detail =
      answer && !fromBT && answer.compressed
        ? t("onlyCompact")
        : answer && chosenOutput().length > 6000
          ? t("showPlain")
          : "";
    status.querySelector("span").textContent = t(notice) + (detail ? " · " + detail : "");
    $("error").hidden = !issue;
    output.hidden = Boolean(issue);
    if (issue) {
      const [code, pos] = issue.split("@");
      const msg = (errors[code.split(":")[0]] || errors.UNKNOWN)[lang];
      $("error").querySelector("span").textContent = msg.replace("#", pos || "?");
    }
    setMode();
    if (answer) {
      const y = answer.length + " " + t("digits");
      const atoms =
        answer.atoms.length < 22 ? answer.atoms.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " " + t("atoms") : "";
      const b = answer.columns + " " + t("column") + (atoms ? " · " + atoms : "");
      $("sourceMeta").textContent = fromBT ? b : y;
      $("targetMeta").textContent = fromBT ? y : b;
    } else {
      output.className = "empty";
      output.removeAttribute("aria-label");
      output.textContent = t(running ? notice : "ready");
      $("sourceMeta").textContent = "";
      $("targetMeta").textContent = "";
    }
    resizeEntry();
    exampleHighlight();
    renderDiagram();
  }

  // Graph edges are the original Y records returned by C++. A word has
  // one displayed node per digit, including repeated digits at different indices.
  function showDetails(id) {
    const box = $("selection");
    box.replaceChildren();
    if (!answer) return;
    const bits = answer.y.split(",");
    if (id === null) {
      box.append(
        icon(el("i"), "pointer"),
        el(
          "span",
          t("tip") + " · " + t($("plotArea").scrollWidth > $("plotArea").clientWidth + 1 ? "scroll" : "note"),
        ),
      );
      return;
    }
    box.append(el("strong", t("at") + " " + id + "  ·  " + t("value") + " " + bits[id]));
    const links = answer.records.filter(([, j]) => id === j);
    if (!links.length) box.append(el("span", t("none")));
    for (const [p, , addr] of links) box.append(el("span", "← " + p), el("code", addr));
  }
  function highlight(id) {
    if (!answer) return;
    const related = new Set();
    $("graph")
      .querySelectorAll(".edge")
      .forEach((edge) => {
        const hit = id === Number(edge.dataset.to);
        if (hit) related.add(Number(edge.dataset.from));
        edge.classList.toggle("dim", id !== null && !hit);
        edge.classList.toggle("focus", hit);
      });
    $("graph")
      .querySelectorAll(".node")
      .forEach((node, j) => {
        node.classList.toggle("chosen", j === id);
        node.classList.toggle("connected", related.has(j));
        node.setAttribute("aria-pressed", j === selected);
      });
    showDetails(id);
  }
  function renderGraph() {
    if (!answer || $("graphView").hidden || $("diagram").hidden || $("views").hidden) return;
    const words = answer.y.split(",");
    const view = $("plotArea").clientWidth || 340;
    // Keep the whole ordinary example visible on a phone. Very long
    // words retain readable labels and scroll inside the plot only.
    const short = words.length <= 18 && words.every((w) => w.length <= 2);
    const fit = short && view < words.length * 58 + 30;
    const box = fit ? Math.min(34, Math.max(18, Math.floor((view - 18) / words.length) - 3)) : 36;
    const small = box < 29;
    const pad = fit ? 16 : 52;
    const widths = words.map((s) => (fit ? box : Math.max(36, 18 + Math.min(9, s.length) * 8.5)));
    const gap = fit ? 2 : words.length > 12 && view < 700 ? 17 : 22;
    const total = widths.reduce((a, b) => a + b, 0);
    const width = Math.max(view, total + (widths.length - 1) * gap + pad);
    const step = Math.min(133, (width - pad - total) / Math.max(1, words.length - 1));
    let left = (width - total - step * (words.length - 1)) / 2;
    const x = widths.map((w) => {
      const pos = left + w / 2;
      left += w + step;
      return pos;
    });
    const rise = (p, j) => Math.min(122, 12 + Math.pow(x[j] - x[p], 0.7) * 1.46);
    const base = Math.max(small ? 49 : 66, ...answer.records.map(([p, j]) => rise(p, j))) + 10;
    const nodeHeight = small ? 24 : 34;
    const g = svg("svg", {
      viewBox: "0 0 " + width + " " + (base + nodeHeight + 35),
      "aria-label": t("structure"),
      role: "group",
    });
    for (const [p, j, addr, primary] of answer.records) {
      const h = rise(p, j) * 1.31;
      const off = Math.floor(box * (primary ? 0.15 : 0.31));
      const from = x[p] + off,
        to = x[j] - off;
      const edge = svg("path", {
        d:
          "M " +
          from +
          " " +
          base +
          " C " +
          from +
          " " +
          (base - h) +
          " " +
          to +
          " " +
          (base - h) +
          " " +
          to +
          " " +
          base,
        class: "edge" + (primary ? "" : " other"),
        "data-from": p,
        "data-to": j,
      });
      edge.append(svg("title", {}, j + " → " + p + "   " + addr));
      g.append(edge);
    }
    for (let j = 0; j < words.length; j++) {
      const value = words[j];
      const group = svg("g", {
        transform: "translate(" + x[j] + " " + (base + nodeHeight / 2 - 2) + ")",
        class: "node",
        tabindex: 0,
        role: "button",
        "aria-label": t("at") + " " + j + ", " + t("value") + " " + value,
      });
      group.append(
        svg("title", {}, value),
        svg("rect", {
          x: -widths[j] / 2,
          y: -nodeHeight / 2,
          width: widths[j],
          height: nodeHeight,
          rx: nodeHeight / 2,
        }),
        svg(
          "text",
          { y: small ? 4 : 5, style: "font-size:" + (small ? 11 : 14) + "px" },
          value.length > 9 ? value.slice(0, 4) + "…" + value.slice(-3) : value,
        ),
        svg("text", { y: nodeHeight + 5, class: "sub" }, j),
      );
      const press = () => {
        selected = selected === j ? null : j;
        highlight(selected);
      };
      group.addEventListener("click", press);
      group.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") highlight(j);
      });
      group.addEventListener("pointerleave", () => highlight(selected));
      group.addEventListener("focus", () => highlight(j));
      group.addEventListener("blur", () => highlight(selected));
      group.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          press();
        }
        if (e.key === "Escape") {
          selected = null;
          highlight(null);
        }
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          (e.key === "ArrowRight" ? group.nextElementSibling : group.previousElementSibling)
            ?.closest(".node")
            ?.focus();
        }
      });
      g.append(group);
    }
    $("graph").style.minWidth = width + "px";
    $("graph").replaceChildren(g);
    highlight(selected);
  }
  function renderTable() {
    const words = answer.y.split(",");
    const table = el("table");
    const row = table.createTHead().insertRow();
    for (const label of ["at", "value", "parent", "address"]) row.append(el("th", t(label)));
    const body = table.createTBody();
    const refs = words.map(() => []);
    for (const [p, j, a] of answer.records) refs[j].push([p, a]);
    words.forEach((value, j) => {
      const links = refs[j].length ? refs[j] : [["—", "—"]];
      for (const [q, h] of links) {
        const tr = body.insertRow();
        for (const v of [j, value, q, h]) tr.insertCell().textContent = v;
      }
    });
    $("tableView").replaceChildren(table);
  }
  function renderDiagram() {
    const card = $("diagram");
    card.hidden = !mountainData && !answer?.length;
    if (card.hidden) {
      mountainUI.show(null);
      return;
    }
    const canUseRecords =
      answer &&
      answer.method !== "chain" &&
      answer.length <= 256 &&
      answer.record_count === answer.records.length;
    const mode = !mountainData ? "plot" : !canUseRecords ? "mount" : viewMode;
    const active = mode === "mount";
    $("diagramTitle").textContent = t(active ? "mountain" : "structure");
    $("mountainView").hidden = !active;
    $("graphView").hidden = mode !== "plot";
    $("tableView").hidden = mode !== "list";
    $("views").hidden = !canUseRecords;
    $("mount").hidden = !mountainData;
    document.querySelector(".legend").hidden = mode !== "plot" || !canUseRecords;
    for (const key of ["mount", "plot", "list"]) $(key).setAttribute("aria-pressed", mode === key);
    if (active) mountainUI.show(mountainData, !answer);
    else if (!canUseRecords) {
      $("graph").replaceChildren();
      $("selection").textContent = answer.method === "chain" ? t("chain") : t("large");
    } else if (mode === "list") renderTable();
    else renderGraph();
  }
  function resizeEntry() {
    const area = entry.parentElement;
    const small = matchMedia("(max-width:760px)").matches;
    const maxLines = small ? 6 : 7;
    entry.style.minHeight = "0px";
    entry.style.height = "0px";
    const line = parseFloat(getComputedStyle(entry).lineHeight);
    const h = Math.min(entry.scrollHeight + 2, Math.ceil(line * maxLines + 6));
    if (small) {
      area.style.minHeight = "";
      entry.style.height = Math.max(85, h) + "px";
    } else {
      entry.style.height = "";
      area.style.minHeight = h + 31 + "px";
    }
  }
  window.addEventListener("resize", resizeEntry);
  document.fonts.ready.then(resizeEntry);
  const updateSwapPosition = () => {
    $("pair").style.setProperty("--swap-y", document.querySelector(".source").offsetHeight + "px");
  };
  let plotWidth = 0;
  new ResizeObserver(updateSwapPosition).observe(document.querySelector(".source"));
  new ResizeObserver(() => {
    if ($("plotArea").clientWidth !== plotWidth) {
      plotWidth = $("plotArea").clientWidth;
      if (plotWidth) renderGraph();
    }
  }).observe($("plotArea"));

  let worker,
    blobURL,
    ready = false,
    job = 0,
    pending = null,
    timer = 0,
    delay = 0;
  function releaseBlob() {
    if (blobURL) URL.revokeObjectURL(blobURL);
    blobURL = null;
  }
  function terminate() {
    clearTimeout(timer);
    if (worker) worker.terminate();
    releaseBlob();
    worker = null;
    ready = false;
    pending = null;
  }
  function fail(code) {
    terminate();
    answer = null;
    mountainData = null;
    issue = code;
    notice = "error";
    render();
  }
  function dispatch() {
    if (!ready || !pending) return;
    notice = "running";
    render();
    worker.postMessage(pending);
  }
  function ensureWorker() {
    if (worker) return;
    try {
      const embedded = $("embedded-worker");
      const url = embedded
        ? URL.createObjectURL(new Blob([embedded.textContent], { type: "text/javascript" }))
        : new URL("./worker.mjs", scriptURL);
      if (embedded) blobURL = url;
      const w = new Worker(url, { type: embedded ? "classic" : "module", name: "btbms-omega-y" });
      worker = w;
      w.onmessage = ({ data }) => {
        if (w !== worker) return;
        if (data.fatal) {
          fail(data.fatal);
          return;
        }
        if (data.ready) {
          releaseBlob();
          ready = true;
          dispatch();
          return;
        }
        if (!pending || data.id !== pending.id) return;
        clearTimeout(timer);
        pending = null;
        answer = data.result.ok ? data.result : null;
        mountainData = data.mountain;
        issue = data.result.error || "";
        notice = answer ? "success" : "error";
        render();
        if (scrollToDiagram && mountainData) {
          scrollToDiagram = false;
          $("diagram").scrollIntoView({ block: "start" });
        }
      };
      w.onerror = (e) => {
        e.preventDefault();
        if (w === worker) fail(ready ? "RESOURCE_LIMIT" : "LOAD");
      };
      w.onmessageerror = () => {
        if (w === worker) fail("CHECK_FAILED");
      };
    } catch {
      fail("LOAD");
    }
  }
  function reset() {
    clearTimeout(delay);
    if (pending) terminate();
    answer = null;
    mountainData = null;
    issue = "";
    selected = null;
    notice = entry.value.trim() ? "waiting" : "empty";
    $("graph").replaceChildren();
    $("tableView").replaceChildren();
    $("plotArea").scrollLeft = 0;
    render();
  }
  function run() {
    reset();
    const input = entry.value.trim();
    if (!input) return;
    if (input.includes("\0")) {
      fail("UNKNOWN");
      return;
    }
    if (input.length > 1048576 || new TextEncoder().encode(input).length > 1048576) {
      fail("RESOURCE_LIMIT");
      return;
    }
    pending = { id: ++job, bt: fromBT, input };
    notice = ready ? "running" : "starting";
    render();
    timer = setTimeout(() => fail(ready ? "TIMEOUT" : "LOAD"), 30000);
    if (ready) dispatch();
    else ensureWorker();
  }
  function schedule() {
    reset();
    if ($("live").checked && entry.value.trim()) delay = setTimeout(run, 330);
  }
  function load(bt, value) {
    fromBT = bt;
    entry.value = value;
    entry.scrollTop = 0;
    entry.scrollLeft = 0;
    run();
  }
  $("run").addEventListener("click", () => {
    if (pending) {
      reset();
      notice = "stopped";
      render();
    } else run();
  });
  $("live").addEventListener("change", () => {
    clearTimeout(delay);
    if (!answer && $("live").checked) run();
  });
  function detectPaste(value) {
    const s = value.trim();
    if (/^(?:\(\s*0\s*\)|（\s*0\s*）|[Mm]\s*\[)/.test(s)) fromBT = true;
    else if (/^(?:1(?:$|[,，\s])|\[\s*1)/.test(s)) fromBT = false;
  }
  entry.addEventListener("paste", (e) => {
    if (entry.selectionStart === 0 && entry.selectionEnd === entry.value.length)
      detectPaste(e.clipboardData?.getData("text/plain") || "");
  });
  entry.addEventListener("input", (e) => {
    if (e.isComposing) {
      reset();
      return;
    }
    const text = entry.value.trimStart();
    if (/^[Mm]\s*\[/.test(text) || /^[（(]\s*0\s*[)）]/.test(text)) fromBT = true;
    else if (/^(?:1[,，\s]|\[\s*1)/.test(text)) fromBT = false;
    schedule();
  });
  entry.addEventListener("compositionend", schedule);
  entry.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing) {
      e.preventDefault();
      run();
    }
  });
  $("clear").addEventListener("click", () => {
    entry.value = "";
    reset();
    entry.focus();
  });
  $("paste").addEventListener("click", async () => {
    try {
      const old = entry.value;
      const value = await navigator.clipboard.readText();
      if (entry.value !== old) return;
      if (!value) throw Error();
      detectPaste(value);
      entry.value = value;
      entry.focus();
      schedule();
    } catch {
      entry.focus();
      notify(t("pasteFail"));
    }
  });
  $("swap").addEventListener("click", () => {
    const value = answer
      ? fromBT && chosenOutput().length < 4096
        ? chosenOutput().replaceAll(",", ", ")
        : chosenOutput()
      : entry.value;
    fromBT = !fromBT;
    entry.value = value;
    entry.scrollTop = 0;
    entry.scrollLeft = 0;
    if (answer || $("live").checked) run();
    else reset();
    if (!value) entry.focus();
  });
  $("copy").addEventListener("click", async () => {
    const s = chosenOutput();
    if (!s) return;
    try {
      try {
        await navigator.clipboard.writeText(s);
      } catch {
        const temp = el("textarea");
        temp.value = s;
        temp.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
        document.body.append(temp);
        try {
          temp.select();
          if (!document.execCommand("copy")) throw Error();
        } finally {
          temp.remove();
          $("copy").focus();
        }
      }
      notify(t("copied"));
    } catch {
      asText = true;
      setMode();
      notify(t("copyFail"));
    }
  });
  $("plain").onclick = () => {
    asText = true;
    setMode();
  };
  $("typeset").onclick = () => {
    asText = false;
    setMode();
  };
  $("compact").onchange = () => render();
  for (const key of ["mount", "plot", "list"]) {
    $(key).onclick = () => {
      viewMode = key;
      renderDiagram();
    };
  }
  function info(graph) {
    const body = $("guideText");
    body.replaceChildren();
    for (const [title, p] of helpText[lang]) {
      body.append(el("h3", title), el("p", p));
    }
    const a = el("a", t("read"));
    a.href = "https://github.com/zball-bz/BTBMS-OmegaY-Converter/blob/main/STATUS.md";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.append(icon(el("i"), "external"));
    body.append(a);
    $("guide").showModal();
    const section = $("mountainView").hidden ? 4 : 3;
    $("guide").scrollTop = graph ? Math.max(0, body.querySelectorAll("h3")[section].offsetTop - 80) : 0;
  }
  $("guide").addEventListener("click", (e) => {
    if (e.target === $("guide")) $("guide").close();
  });
  $("close").onclick = () => $("guide").close();
  $("help").onclick = () => info(false);
  $("explain").onclick = () => info(true);
  function localize() {
    root.lang = lang ? "en" : "zh-CN";
    document.title = "BTBMS ↔ ω-Y · " + t("subtitle");
    document.querySelectorAll("[data-text]").forEach((n) => {
      n.textContent = t(n.dataset.text);
    });
    document.querySelectorAll("[data-title]").forEach((n) => {
      n.title = t(n.dataset.title);
      n.setAttribute("aria-label", n.title);
    });
    const button = $("language");
    button.lang = lang ? "zh-CN" : "en";
    button.querySelector("span").textContent = lang ? "中" : "EN";
    button.setAttribute("aria-label", lang ? "简体中文" : "English");
    $("examples").replaceChildren();
    for (const [name, bt, s] of samples) {
      const b = el("button", t(name));
      b.title = s;
      b.onclick = () => {
        if (name === "peakTwo" || name === "peakThree") viewMode = "mount";
        load(bt, s);
      };
      $("examples").append(b);
    }
    render();
  }
  $("language").onclick = () => {
    lang = 1 - lang;
    store("lang", lang ? "en" : "zh");
    localize();
  };
  function theme() {
    icon($("theme").querySelector("i"), root.dataset.theme === "dark" ? "sun" : "moon");
  }
  $("theme").onclick = () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    store("theme", root.dataset.theme);
    theme();
  };
  // Explicit example links use the fragment only. Editing the converter
  // never writes a word into the browser history or a network request.
  function openExample() {
    const args = new URLSearchParams(location.hash.slice(1));
    if (!args.has("y") && !args.has("bt")) return false;
    const bt = !args.has("y");
    const input = args.get(bt ? "bt" : "y");
    if (!input || input.length > 8192) return false;
    viewMode = "mount";
    scrollToDiagram = true;
    load(bt, input);
    return true;
  }
  window.addEventListener("hashchange", openExample);
  theme();
  localize();
  if (!openExample()) run();
})();
