/*
 * CXD101 页面内容数据
 * 日常修改文案、服务、理论或导航时，只编辑此文件中的 CXD_CONTENT。
 * 保留引号、逗号和数组结构；内容统一作为纯文本输出。
 */
window.CXD_CONTENT = {
  meta: {
    title: "Chris YANG — 社区体验设计师 | CXD101",
    description: "Chris YANG，社区体验设计师。以 CXD 方法帮助技术团队设计更有归属、更可持续的社区体验，探索 Agentic AI 时代的人与 Agent 协作。",
    copyright: "© 2026 CXD101"
  },
  brand: {
    name: "CXD101",
    subtitle: "Community Experience Design",
    logo: "assets/logo.svg",
    favicon: "assets/favicon.svg"
  },
  navigation: [
    { label: "方法论", href: "#method" },
    { label: "咨询服务", href: "#services" },
    { label: "理论依据", href: "#theory" },
    { label: "聊聊你的社区 ↗", href: "mailto:nodexy+cxd101@gmail.com", style: "pill" }
  ],
  hero: {
    eyebrow: "Community Experience Designer",
    title: "让社区，",
    emphasis: "成为值得留下的地方。",
    intro: "我是 Chris YANG，一名社区体验设计师。我以设计思维和社区实践，帮助技术团队理解开发者、连接关系、改善体验，并探索 Agent 参与之后的新型社区协作。",
    primaryAction: { label: "了解咨询服务", href: "#services", suffix: "↗" },
    secondaryAction: { label: "探索 CXD 方法", href: "#method" },
    note: "面向开发者社区 · 内部技术社区 · 开源与 Agent 社区",
    artworkNote: "观察关系，设计连接。\n让人和智能体共同参与。"
  },
  ticker: "CXD · Community Experience Design",
  definition: {
    eyebrow: "01 / What is CXD",
    title: "社区不只是渠道，\n它是一段共同经历。",
    summary: "社区体验设计（CXD）是一种设计实践：从成员的真实需要出发，系统地设计身份、参与旅程、内容、活动与治理，让社区的价值持续发生。",
    quote: ["不是让成员", "“更活跃”，", "而是让参与变得", "有意义、有回报。"],
    paragraphs: [
      "我把社区看作由人、关系、规则、内容和技术共同构成的服务系统。设计的对象不是一场活动或一个界面，而是从初次相遇到长期共建的完整体验。",
      "在 Agentic AI 时代，社区多了新的参与者。CXD 需要继续追问：智能体可以做什么、什么必须由人负责，以及成员如何理解并信任这种协作。"
    ],
    principles: [
      { title: "体验先于活动", text: "从成员需要出发，而非从日历出发。" },
      { title: "关系重于流量", text: "让有价值的连接能够持续发生。" },
      { title: "人机协作可解释", text: "Agent 有身份、有边界、可转人工。" }
    ]
  },
  method: {
    eyebrow: "02 / CXD Framework",
    title: "六个相连的设计问题，\n构成一套可行动的方法。",
    summary: "CXD101 六环模型是实践中的工作框架，不是孤立的检查表。它帮助团队发现体验断点、明确设计动作，并用证据持续修订。",
    rings: [
      { number: "01", title: "身份 Identity", question: "谁在这里？成员与 Agent 的角色、权利和归属如何被看见？" },
      { number: "02", title: "旅程 Journey", question: "从发现、加入、参与到贡献，哪些时刻决定成员去留？" },
      { number: "03", title: "内容 Content", question: "什么值得生产、策展和传播？怎样在内容增长中守住质量？" },
      { number: "04", title: "活动 Events", question: "活动如何促成关系、学习与后续行动，而不止制造热闹？" },
      { number: "05", title: "治理 Governance", question: "规则、激励、冲突与决策如何透明、公平且可持续？" },
      { number: "06", title: "度量 Metrics", question: "怎样分辨真实的健康与虚高的活跃数字？" }
    ],
    agenticLabel: "Agentic 叠加层",
    agenticQuestion: "Agent 扮演什么角色？人在哪里不可替代？透明度如何保证？",
    sequence: "观察 → 诊断 → 设计 → 验证 ↗"
  },
  services: {
    eyebrow: "03 / Advisory",
    title: "先清楚现状和问题，\n再决定做什么。",
    summary: "咨询从共同理解现状开始，不预设“多办活动”或“上自动化”就是答案。每项服务都以具体业务情境和团队能力为边界。",
    items: [
      { number: "01", title: "社区体验诊断", format: "CXD Audit Sprint · 1–3 周", description: "访谈关键成员，梳理数据与体验旅程，识别高优先级问题，形成六环评估和 90 天改进路线图。", tag: "诊断与路线图" },
      { number: "02", title: "社区体验重设计", format: "Experience Redesign · 6–12 周", description: "围绕新人融入、贡献机制、内容质量、活动或治理，设计可测试的改进方案并陪伴落地。", tag: "设计与陪跑" },
      { number: "03", title: "人与 Agent 共居设计", format: "Human–Agent Community Lab", description: "共同定义 Agent 身份、权限、透明度与转人工机制，设计一个具体的社区协作场景并验证风险。", tag: "工作坊与实验" },
      { number: "04", title: "团队工作坊", format: "CXD Workshop · 半天至两天", description: "带团队绘制成员旅程、做社区拆解、共创体验原则与行动清单，让方法在团队内部可继续使用。", tag: "团队共创" }
    ],
    note: "项目范围与费用依据目标、参与人数和交付物共同确认；页面不设自动下单。先交流问题，再判断是否适合合作。"
  },
  theory: {
    eyebrow: "04 / Foundations",
    title: "方法有来处，\n判断有边界。",
    summary: "CXD101 不把成熟理论包装成自己的原创。以下思想提供观察与设计的依据；六环模型是面向实践的整合框架，仍需通过案例持续检验。",
    sources: [
      { category: "身份 · 实践社群", title: "情境学习与合法的边缘参与", summary: "新人可以从低风险、真实而有意义的边缘参与开始，逐渐形成能力与社群身份。", citation: "Jean Lave & Etienne Wenger · 1991" },
      { category: "治理 · 公共资源", title: "共同资源的自治治理", summary: "清晰边界、情境匹配的规则、参与式决策与可达成的冲突解决机制，为社区自治提供思考框架。", citation: "Elinor Ostrom · Governing the Commons · 1990" },
      { category: "设计 · 在线社区", title: "以证据为基础的社会设计", summary: "把新人引导、贡献激励、行为规范与承诺维持视为可以设计和检验的社区机制。", citation: "Robert Kraut & Paul Resnick · 2012" },
      { category: "度量 · 开源社区", title: "社区健康，不等于活动数量", summary: "CHAOSS 建立社区活动、贡献与健康的指标模型，提示团队用适合情境的多维证据判断可持续性。", citation: "CHAOSS · Linux Foundation 项目" }
    ],
    note: "以上为理论简介，不构成对原著的完整解读。发布和引用时应查验原始出版信息；指标应结合社区情境解释，不宜脱离语境横向排名。"
  },
  approach: {
    eyebrow: "05 / How I Work",
    title: "让洞察走到\n团队真正能做的下一步。",
    paragraphs: [
      "我的工作从倾听和观察开始：了解社区使命、组织目标、参与者差异和既有机制。随后把抽象的“活跃度问题”拆解为具体的体验断点和可验证假设。",
      "交付不是一份放进抽屉的报告，而是一组可以被团队理解、选择和实践的方案。适合先小范围试点，再根据反馈调整。"
    ],
    steps: [
      { number: "01", title: "理解情境", description: "目标、约束、成员声音与已有证据。" },
      { number: "02", title: "绘制体验", description: "识别关键角色、旅程触点与关系断点。" },
      { number: "03", title: "共同设计", description: "提出少而清晰的改进假设与优先级。" },
      { number: "04", title: "试点验证", description: "用成员反馈与合适指标复盘，再决定扩展。" }
    ]
  },
  about: {
    eyebrow: "06 / About",
    title: "把社区运营经验，\n转译成体验设计能力。",
    role: "社区体验设计师\nCommunity Experience Designer",
    paragraphs: [
      "我长期关注企业内部开发者平台、技术社区与开发者体验。工作涉及内容质量观察、用户参与、线上线下活动和社区机制设计，也持续关注 AI Coding Agent 与云原生等技术趋势。",
      "CXD101 是我公开沉淀方法、案例与工具的实践项目。我也把它当作一个持续迭代的社区体验设计现场：公开假设，收集反馈，再用实践修订方法。"
    ],
    topics: ["开发者体验 DevEx", "技术社区", "内容质量", "社区活动", "Agentic AI"]
  },
  contact: {
    eyebrow: "Start with a conversation",
    title: "你的社区，正卡在哪个体验问题？",
    description: "如果你正在搭建或重塑开发者社区、内部技术社区或 Agent 社区，欢迎先带着具体问题来交流。我们可以先判断问题是否适合用 CXD 方法解决，再讨论后续合作。",
    action: { label: "了解合作形式", href: "#services", suffix: "↗" },
    note: "页面不收集个人信息，也不在线下单。你可以通过分享本页的原渠道与我联系；首次交流聚焦问题本身，不预设采购。"
  },
  footer: "社区体验设计 · 为人与 Agent 共居的社区设计值得留下来的体验"
};
