# 设计风格体系（design-styles）

> 按需加载：仅当任务涉及页面视觉、配色、字体、布局、设计系统、海报/单页、UI 打磨时读取。
> 规则形式：封闭清单 + 具体数值，禁止用模糊形容词替代 token。风格关键词决定气质，数值一律从本文件封闭清单取。

## 1. 共性 Token 底座（先锁这套，再套风格皮肤）

跨开源 UI 库（shadcn/Radix/AntD/Arco/Element/Mantine/Chakra/MD3）与头部后台产品（Linear/Vercel Geist/Notion/Stripe/Tremor）交叉验证的最大公约数：

1. **配色**：10–12 级中性灰承担背景/边框/次文本；品牌色仅做 primary；红绿橙只做状态语义色。色彩即信息，克制到"可删"。
2. **分层**：白卡 + `#f2f3f5~#f7f8fa` 页面底，1px 细边框代替重阴影；阴影透明度 ≤0.15，重影只给浮层。
3. **圆角**：组件 2–8px，卡片可到 12px；大圆角仅限营销/Hero 场景。
4. **排版**：系统字体栈；正文 12–14px（后台）/16px（C端），行高 1.4–1.6；KPI 大数字 20–30px 配等宽数字（tabular numerals）；标题可用负字距。
5. **间距**：4px/8pt 栅格，控件高 32px，密度中等到紧凑。
6. **微交互**：150–500ms ease-out；hover 变底色/微位移；按压 scale(0.97)；骨架屏代替 spinner。

### 红线 R1–R5（冲突时 R1 优先，向上裁决）

> 编号说明：这里的 **R1–R5 是视觉红线等级**，与 `SKILL.md` 的 **P0–P3 风险等级**（能不能做、要不要先问）**是两套独立体系**，不要混用。

| 级别 | 主题 | 硬指标 |
|---|---|---|
| **R1** | 无障碍 | 正文对比 ≥4.5:1（大字 3:1）；focus 态可见不遮挡；触控目标 ≥44×44pt（网页 24×24px） |
| **R2** | 反馈 | 禁仅 hover 反馈、禁 0ms 状态切换、点击反馈 ≤100ms |
| **R3** | 性能 | CLS<0.1、输入延迟 <100ms、50+ 行列表虚拟化 |
| **R4** | 排版与配色 | 行长 65–75 字符；字阶 12/14/16/18/24/32；字重 700 标题 / 500 标签 / 400 正文；只许语义色 token，禁组件内裸 hex；暗色用去饱和色调而非简单反色 |
| **R5** | 布局 | 移动优先，断点 375/768/1024/1440；z-index 刻度 0/10/20/40/100/1000；禁横向滚动；SVG 图标禁 emoji 替代 |

### 渐变白名单（全站唯一允许的渐变出处）

默认**禁止背景渐变**；渐变只允许出现在下表三处。表外任何渐变（含卡片底、按钮、图标、色块）一律视为违规。

| 出处 | 允许范围 | 定义在 |
|---|---|---|
| Hero 主标题文字 | 左右渐变：暗色 `#FFFFFF→#9B9B9B`，亮色 `#000000→#666666`；**全站仅此一处文字渐变** | §5 |
| 玻璃拟态面 | 玻璃卡底的 `soft gradient`（透明度渐变，非色相渐变）；必须有彩色/图像背景衬托，每屏 1–2 处 | §2 Glassmorphism |
| 状态/进度填充 | 单一色相的明度渐变，仅用于表达数值区间 | §4 |

**裁决顺序**：本表 > §2 风格卡 > §5 / §6 构图节。新增渐变须先补进本表，再使用。

## 2. 四风格蒸馏卡

### Minimalism 极简主义
关键词：`minimalism / whitespace / clean layout / monochrome palette / elegant typography / subtle details`
规则：留白是主动元素，不是"空"；近单色（黑白灰 + 至多 1 强调色）；层级全靠字号/字重/间距；每屏一个核心目标；装饰减到"再删就伤内容"。适用：SaaS 官网、品牌页、后台骨架。

### Swiss Style 瑞士风格
关键词：`Swiss Style / grid system / sans-serif / strict alignment / high contrast / bold typography / modular layout`
规则：12 列严格网格，不对称但有序；超大 Bold vs 小正文的高字重对比；色板 ≤3 色；用网格与字重替代一切装饰；图形仅几何点缀。适用：科技/教育/作品集、秩序感信息页。

### Editorial 杂志编辑风
关键词：`editorial design / serif typography / magazine layout / oversized headlines / whitespace / art direction`
规则：衬线 × 无衬线混排，超大标题建立叙事感；多栏网格 + 细分割线；引文块/首字下沉/图注为标配；动效只用于 hover 与滚动揭示。适用：长文页、内容产品。

### Glassmorphism 玻璃拟态（仅点缀，永不做全局默认）
关键词：`glassmorphism / frosted glass / backdrop blur / translucent cards / soft gradient / subtle glow`
参数：卡片底 `rgba(255,255,255,0.08–0.25)`（暗色 0.25）；blur 8–20px（可加 saturate 160%）；1px 白描边 α0.1–0.3 + 顶部 inset 高光；圆角 12–24px；阴影 `0 8px 32px rgba(0,0,0,0.1–0.3)`。
硬约束：每屏仅 1–2 处玻璃面；必须有彩色/图像背景否则不可见；文字对比 ≥4.5:1；提供降级；移动端避免大量叠加。适用：Hero 区、悬浮层。

### 选用速查
- 管理后台 / Dashboard → Minimalism 骨架 + Swiss 网格，Bento 卡片布局
- SaaS 官网 Hero → Minimalism + 一处 Glassmorphism 点缀
- 长文/内容页 → Editorial；品牌/作品集 → Swiss Style

## 3. 反 AI 味清单（出现即规避）

五类"生成感"默认值：
1. 米白底 `#F4F1EA` + 衬线大标题 + 陶土橙 `#D97757`（AI 审美三件套）
2. 近黑底 + 单一荧光绿/朱红强调
3. 报纸风细线 + 全局零圆角
4. SaaS 卡片套件：统一圆角 + `rgba(0,0,0,.1)` 阴影 + 渐变背景 + 紫渐变/暗底青字
5. 装饰性排版惯性：ALL-CAPS eyebrow、中点串 `A · B · C`、箭头 `→` 后缀、等宽体小字标签、渐变文字、径向光晕、嵌套卡片、卡片左侧彩条、标题上圆角图标块/小徽章、斜体衬线大标题、字距压扁、弹跳/弹性缓动、脉冲状态点、自动跑马灯

补充硬规则：行宽 <80 字符（衬线可放宽）｜全站 ≤2 字族｜禁标题单词变色/斜体强调｜
编号 01/02/03 只用于真序列｜动效只做一次编排式入场，禁逐卡 fade-up｜
**"把大胆花在一处"**：每页只允许一个视觉放肆点（超大字/强色/异常布局三选一）。

文案禁用填充词：revolutionize / supercharge / cutting edge / effortless / transform your workflow / take it to the next level / harness the power / world class。写具体数字代替模糊动词（❌"省时提效" ✅"周报从 4 小时降到 15 分钟"）。

## 4. 设计系统生成流程

1. **提输入**：产品类型 / 受众场景 / 风格关键词 / 技术栈（从配置文件检测，禁止臆测）。
2. **出 token**：语义色 Primary / Secondary / CTA / Background / Text / Surface，先 token 后组件。
3. **密度旋钮**：宽松 24–96px ｜ 中 16–64px ｜ 紧凑 8–32px（仪表盘）。
4. **落真源**：设计系统写入单一主文档（如 `design-system/MASTER.md`）；页面文件只存偏差覆盖，禁止重复定义。
5. **主题确认制**：先展示候选主题 → 用户明确选定 → 才套用；无合适主题时即时生成，先确认后应用，全程校验对比度。

### 封闭数值清单（取值只从这里）

- 间距 13 档：0 / 2 / 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 96 px；主按钮 padding 纵 8 × 横 12。
- 圆角：只用 Tailwind 档位；嵌套公式 `inner = outer − gap`（gap < 32px 时套用，结果 >2 才生效）。
- 背景：永远平面纯色，禁背景渐变（例外见 §1 渐变白名单）；卡片边框四边要么全有要么全无，禁单侧边框。
- 暗色底仅限：`#000000 / #181818 / #1F1F1F / #272727 / #313131 / #131209`。
- 动效：基础曲线 `cubic-bezier(0.22,1,0.36,1)`，位移 duration-500；hover 色彩 300ms，禁 <200ms；只动 transform/opacity；respect prefers-reduced-motion。
- 图标白名单：Phosphor / Solar / Iconamoon；黑名单：Material Icons。

## 5. 落地页结构（转化骨架）

- 首屏 5 件：标题(结果+人群) / 副标题(怎么做+具体化) / 主 CTA(动词+所得) / 1 个信任信号 / Hero 视觉。首屏永不放竞争性双 CTA。
- 中段论证：问题→方案 / 3–5 条收益 / 三步 How it works / 社会证明。
- 底部消疑：FAQ 6–12 条 / 风险逆转(试用/随时取消/退款) / 尾部 CTA 与首屏一致。
- Hero：标题+副标题 max-width 680px，断行断在语义处；标题文字左右渐变（暗色 `#FFFFFF→#9B9B9B`，亮色 `#000000→#666666`）——`§1 渐变白名单`第 1 条，全站唯一允许的文字渐变。

## 6. 海报/单页构图决策树

四级筛选：① 结构硬信号（≥3 议程项→时间线｜多 SKU→货架对比｜≥3 平行模块→modular-grid｜纯口号→big-type-only）→ ② 目标匹配（高端主视觉→centered-hero）→ ③ 信息密度裁决（密集内容禁塞稀疏 hero）→ ④ 比例决胜（16:9→split-vertical 优先，9:16→top-headline-stack 优先）；无解兜底 centered-hero。

铁律：一个主导信息 + 一个焦点 + 一个沟通目标；阅读顺序 headline→焦点图→辅助文案→细节；
重要文字高对比且在安全边距内；禁假文字/随机 logo/装饰噪音；CTA 渲染成静态排版（禁按钮/胶囊外观）；
画布当静态印刷品；90% 视觉 / 10% 文字，留白不可妥协；最后一遍"博物馆级打磨"只精炼现有构图，不加新元素。

## 7. UI 打磨命令词汇表（对已有界面迭代）

- 方向类：bolder 放大胆量 / quieter 降噪 / distill 删冗余 / colorize 策略性引色 / typeset 修字阶 / layout 修间距节奏 / animate 补过渡 / delight 加个性
- 评审类：critique 启发式打分排序 / audit 问题分级 P0(阻塞)→P3(打磨)
- 收尾类：polish 上线最后一遍（保布局保品牌，只修四层：状态完整性→交互反馈→视觉细节→拉回品牌约定，禁全量重写）/ harden 边界与错误态 / adapt 多端适配 / optimize 性能
- 规划类：shape 先规划 UX 再写码 / extract 沉淀组件进设计系统
- 原则：打磨是"减法+对齐"，阻塞问题优先，一次只动一层。

## 8. 风格条目字段骨架（新增风格按此九段写）

① Mission 哲学 ② Brand 视觉身份 ③ Foundations（关键词/字体/色值 hex/间距密度）
④ Component families 组件族 ⑤ Accessibility（WCAG 2.2 AA，可测试）
⑥ Writing Tone 文案语气 ⑦ Do/Don't（每条 Do 配一条 Don't 实例）
⑧ Quality Gates 可验收标准 ⑨ 产出顺序约定
要求：全用 token/阈值/示例，禁模糊形容词；措辞分级 must/should；结尾附 QA checklist。

## 9. 反模式速查

多强调色混用｜大面积品牌色铺底｜玻璃叠玻璃｜无可模糊背景硬上玻璃｜
重阴影 + 大圆角 + 强渐变三件套｜层级靠"加边框加阴影"而非字号与留白｜
正文脱离 12–16px / 行高脱离 1.4–1.75｜首屏双 CTA｜组件内裸 hex｜仅 hover 反馈。

---

## 10. 33 种设计风格全景（选型 · 判断标准 · Agent 需求）

> **按需加载**：本节只做索引与通用判断。确定命中风格后，**只打开对应的一个 `styles/` 族文件**（下表末列），禁止通读 6 个族文件。
> **来源**：SPICYTATER「设计风格」公开目录完整蒸馏，2026-11-12，33/33 词条、132 章节、489 条正文，逐句保留。

**与 §1–§9 的分工**：§1 共性 token 底座、§2 四风格数值卡、§4 封闭数值清单负责**怎么落地**；本节负责**选哪种风格、风格是否成立、需求怎么写**。冲突时：仓库事实 > 本节；§1 R1 无障碍红线 > 任何风格表现；具体色值/间距/圆角一律取 §4 封闭清单，渐变一律取 §1 渐变白名单，不从风格描述里自行发挥。

### 10.1 九条铁律（跨 33 风格，落地前逐条过）

| # | 铁律 | 判断标准 |
|---:|---|---|
| 1 | **去装饰测试** | 去装饰测试：关掉渐变/纹理/阴影/发光/插画后，信息层级与主要动作仍成立；否则只是皮肤。 |
| 2 | **一屏一个主要动作** | 一屏只有一个最高对比度的主要动作；多个按钮争夺注意力等于没有层级。 |
| 3 | **真实内容优先于视觉样张** | 标题、日期、价格、状态、数值、错误、CTA 必须是真实可读文字，不做空壳海报。 |
| 4 | **窄屏是硬性验收** | 1440 / 720 / 390 / 320px 验收：中文不裁切、不拥挤、无横向滚动；缩小装饰而非文字。 |
| 5 | **颜色与材质承担语义** | 颜色与材质承担语义；状态不能只靠颜色区分，需配文字/图标/结构提示。 |
| 6 | **层级来自结构而非容器数量** | 层级来自结构而非容器数量；不把所有内容包成同尺寸圆角卡片。 |
| 7 | **可读性、焦点、无障碍属于结构** | 键盘焦点、可访问名称、放大文字、减少动效属于结构，不是视觉完成后的补丁。 |
| 8 | **同一风格在不同业务必须重构版式** | 同一风格用于不同业务必须重构版式，不套同一张卡片换文案。 |
| 9 | **动效解释状态变化** | 动效解释状态变化；减少动效仍保留完整结果，禁无意义弹跳与闪烁。 |

### 10.2 六族矩阵与族文件

| 族 | 成员 | 什么时候选它 | 典型风险 | 族文件 |
|---|---|---|---|---|
| **A 材质与深度**（6） | 黏土拟态、Frutiger、Y2K、玻璃拟态、新拟态、拟物化 | 需要靠表面、光感、体积、透明层次建立可触摸 / 可进入的亲近感 | 材质盖过文字对比；所有模块做成同一种软卡片 | [styles/01-materials.md](styles/01-materials.md) |
| **B 艺术运动与时代记忆**（7） | 装饰艺术、包豪斯、未来主义、极繁主义、孟菲斯、像素风、日式侘寂 | 品牌需要强烈时代识别、文化气质或世界观 | 变成复古滤镜 / 随机装饰墙；几何与图案不解释信息 | [styles/02-movements.md](styles/02-movements.md) |
| **C 排版与色彩秩序**（8） | 现代简约、瑞士排版、深色界面、杂志编辑风、扁平化、高对比界面、单色设计、新粗野主义 | 信息密度高，需要可扫描、可预测、低噪声的阅读秩序 | 把克制做成删减；彩色方块或黑白海报取代层级 | [styles/03-typography.md](styles/03-typography.md) |
| **D 手作与叙事表现**（3） | 趣味插画、手绘风、有机设计 | 需要人的温度、材料故事、让画面参与解释 | 插画 / 纹理漂浮在业务之外；手写字体伤害中文长文 | [styles/04-handcrafted.md](styles/04-handcrafted.md) |
| **E 平台设计系统**（4） | 材质设计、Fluent、Notion 风、苹果风 | 做跨页面、跨设备的产品界面，需要可预测控件与一致语义 | 只抄圆角 / 阴影 / 透明，丢掉导航、层级、反馈、无障碍 | [styles/05-systems.md](styles/05-systems.md) |
| **F 页面 / 业务范式**（5） | 便当格、SaaS 产品官网、B2B 企业官网、DTC 品牌电商、终端极客风 | 需求本质是一类页面的信息架构与决策路径，不只是视觉 | 做成品牌海报；缺少证据链、转化路径或工作状态 | [styles/06-page-patterns.md](styles/06-page-patterns.md) |

### 10.3 易混淆组速查

| 组 | 关键区分点 |
|---|---|
| **拟态四兄弟 + 材质设计** | 新拟态 = 同色系凸起 / 凹陷；黏土拟态 = 彩色软体积 + 内外阴影；玻璃拟态 = 半透明 + 背景穿透 + 细边缘；拟物化 = 借用具体现实物件及其操作模型。材质设计不是拟态，它讲「有厚度的纸面层级 + 动作因果」。 |
| **克制的四种** | 现代简约 = 减少视觉重量、只留一个主动作；单色设计 = 限制色阶，内容可以很复杂；瑞士排版 = 网格 + 无衬线 + 非对称；扁平化 = 二维纯色，明确拒绝假深度。 |
| **深色三种** | 深色界面 = 低光下长时间阅读的工作环境；未来主义 = 空间 / 信号 / 时间关系；终端极客风 = 命令 → 输出 → 状态 → 下一步的可追踪过程。 |
| **强对比两种** | 高对比界面 = 语义角色可辨认 + 无障碍，不要求深色；新粗野主义 = 纸面、硬边界、错位构成的识别性。 |
| **平台四系统** | Material = elevation + FAB + 动效因果；Fluent = 跨设备熟悉感 + 导航 + 命令栏；Apple HIG = 控件可预测 + 无障碍语义；Notion = 页面 / 块 / 视图，结构本身即导航。 |
| **页面范式** | Bento Grid = 首页模块尺寸与优先级；SaaS 官网 = 价值 → 产品证据 → 转化；B2B = 多角色、长决策、证据链；DTC = 故事 → 购买 → 售后复购关系；终端 = 工作状态可操作。 |

### 10.4 给 Agent 的通用 Prompt 公式

```
请制作一个【风格名】风格的完整中文页面：
1. 先确定一个真实的页面任务/语境（例如 A、B 或 C），不要只做视觉样张；
2. 用【该风格的核心视觉手段】组织标题、内容关系与主要入口；
3. 配色与材质：【该风格的关键色 / 材质规则】；
4. 不要【该风格最常见的 2–3 个误区】；
5. 必须保留真实标题、正文、状态、数值和主要动作，
   让用户第一眼认出场景、第二眼找到下一步；
6. 检查 1440 / 720 / 390 / 320px：中文标题与关键详情不裁切、
   不拥挤、不产生横向滚动，缩小装饰边界而不是压缩文字；
7. 验收：去掉装饰后信息层级仍成立（必要时补充
   关闭颜色 / 放大文字 / 键盘焦点 / 减少动效的检查）。
```

第 4 条（显式写出「不要什么」）与第 6 条（具体断点）最易漏。需要某风格的确切措辞时，打开对应族文件的 `④ 交给 Agent` 段落直接取用。

### 10.5 33 风格索引

| # | 风格 | slug | 族 | 一句话定义 | 族文件 |
|---:|---|---|---|---|---|
| 1 | 装饰艺术 Art Deco | `art-deco` | B | 用对称几何、阶梯线条、金属质感和高对比色，把空间、奢华与秩序组织成可辨认的视觉仪式。 | [styles/02-movements.md](styles/02-movements.md) |
| 2 | 便当格 Bento Grid | `bento-grid` | F | 用统一轨道、跨列主卡和不同密度的信息块，把复杂首页组织成一眼可扫读的模块网格。 | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 3 | 黏土拟态 Claymorphism | `claymorphism` | A | 用柔软的体积、低对比表面和内外阴影，让真实信息像可触摸的黏土模块一样有层次，但仍然保持清楚的阅读和操作路径。 | [styles/01-materials.md](styles/01-materials.md) |
| 4 | Frutiger Aero | `frutiger-aero` | A | 把蓝天、水、草地、透明玻璃和高光球体组合成乐观的数字自然，让清晰信息像漂浮在真实环境里的物件一样可亲近。 | [styles/01-materials.md](styles/01-materials.md) |
| 5 | 材质设计 Material Design | `material-design` | E | 用实体表面、层级阴影、网格间距和明确的动作反馈，把数字界面组织成一组可以被理解和操作的材料空间。 | [styles/05-systems.md](styles/05-systems.md) |
| 6 | 现代简约 Minimalism | `minimalism` | C | 用留白、清晰层级和少量强调色，让内容和操作成为页面主角。 | [styles/03-typography.md](styles/03-typography.md) |
| 7 | 趣味插画 Playful Illustration | `playful-illustration` | D | 让插画承担解释、引导和情绪节奏，把复杂任务变成可以被看懂、记住并继续完成的视觉故事。 | [styles/04-handcrafted.md](styles/04-handcrafted.md) |
| 8 | SaaS 产品官网 SaaS Marketing Site | `saas-marketing-site` | F | 用清楚的产品叙事、可信的产品证据和明确的转化入口，把 SaaS 的价值从一句口号推进到可理解、可试用的页面体验。 | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 9 | 瑞士排版 Swiss Style | `swiss-style` | C | 用网格、无衬线字体、非对称构图和克制的色彩，把复杂信息压缩成清楚、可扫描的页面秩序。 | [styles/03-typography.md](styles/03-typography.md) |
| 10 | Y2K | `y2k` | A | 把千禧年早期的消费电子、网络界面和未来想象揉进一套可读的页面语言：银色材质、透明塑料、CD 光泽和高亮色彩共同服务入口与状态。 | [styles/01-materials.md](styles/01-materials.md) |
| 11 | B2B 企业官网 B2B Corporate Site | `b2b-corporate-site` | F | 让复杂产品、行业方案、客户证据和联系动作围绕企业决策路径组织，而不是只做一张品牌海报。 | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 12 | 包豪斯 Bauhaus | `bauhaus` | B | 用基础几何、有限色彩、清楚网格和功能优先的结构让形式直接服务内容。 | [styles/02-movements.md](styles/02-movements.md) |
| 13 | 深色界面 Dark UI | `dark-ui` | C | 用深色基础层、可分辨的层级、克制的彩色状态和足够对比让内容在低光环境中舒适工作，而不是把白色界面简单反相。 | [styles/03-typography.md](styles/03-typography.md) |
| 14 | DTC 品牌电商 DTC E-commerce | `dtc-e-commerce` | F | 品牌通过自己的线上渠道直接面对顾客，把产品故事、购买体验、售后关系和第一方反馈放在同一条链路里。 | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 15 | 杂志编辑风 Editorial | `editorial` | C | 用编辑网格、强标题层级、图文节奏和留白把页面组织成一篇值得阅读的内容。 | [styles/03-typography.md](styles/03-typography.md) |
| 16 | 扁平化 Flat Design | `flat-design` | C | 用纯色、清晰排版、直接的图形和去装饰的界面层级，让内容和动作成为页面最先被看见的部分。 | [styles/03-typography.md](styles/03-typography.md) |
| 17 | Fluent Design | `fluent-design` | E | 用自然的导航、平静的层次、轻量材质和自适应布局，让界面在不同设备上保持熟悉、专注和可继续操作。 | [styles/05-systems.md](styles/05-systems.md) |
| 18 | 未来主义 Futurism | `futurism` | B | 用深色空间、实时信号、轨道线和高亮色把复杂系统变成一条可读的未来路径，而不是堆叠科幻装饰。 | [styles/02-movements.md](styles/02-movements.md) |
| 19 | 玻璃拟态 Glassmorphism | `glassmorphism` | A | 用半透明、背景模糊、细边缘和环境色层次制造轻盈的玻璃感，但始终让文字、状态和主要动作清楚可见。 | [styles/01-materials.md](styles/01-materials.md) |
| 20 | 手绘风 Hand-drawn UI | `hand-drawn-ui` | D | 把像纸上画出来的线条、标注和有限配色变成一套仍然清楚可用的页面语言，而不是给普通界面贴几只涂鸦。 | [styles/04-handcrafted.md](styles/04-handcrafted.md) |
| 21 | 高对比界面 High Contrast UI | `high-contrast-ui` | C | 用清楚的语义色、边界、层级和文字关系，让重要信息在不同环境下都能被看见、理解和操作。 | [styles/03-typography.md](styles/03-typography.md) |
| 22 | 极繁主义 Maximalism | `maximalism` | B | 用高密度色彩、图案、材质、字体和图像建立有规则的丰富感，让页面先形成强烈记忆点，再把信息与行动组织清楚。 | [styles/02-movements.md](styles/02-movements.md) |
| 23 | 孟菲斯 Memphis | `memphis` | B | 用大胆色块、几何形状、装饰图案和有意不规整的组合，让页面从功能容器变成有故事的视觉对象。 | [styles/02-movements.md](styles/02-movements.md) |
| 24 | 单色设计 Monochrome | `monochrome` | C | 用单一色阶的明暗、留白和秩序建立清晰的视觉焦点。 | [styles/03-typography.md](styles/03-typography.md) |
| 25 | 新粗野主义 Neo-Brutalism | `neo-brutalism` | C | 用原始结构、硬边界和直接的信息层级让页面不再躲在装饰后面。 | [styles/03-typography.md](styles/03-typography.md) |
| 26 | 新拟态 Neumorphism | `neumorphism` | A | 用同色系表面、柔和明暗和轻微凹凸感制造触感，但必须让文字、状态和操作边界保持可辨认。 | [styles/01-materials.md](styles/01-materials.md) |
| 27 | Notion 风 Notion Style | `notion-style` | E | 用页面、块、层级和可切换的数据视图组织复杂内容，让工作区像一张可以继续编辑的思考画布。 | [styles/05-systems.md](styles/05-systems.md) |
| 28 | 有机设计 Organic Design | `organic-design` | D | 让自然材料、柔和曲线、真实来源和舒缓节奏共同组织页面，而不是只给界面加绿色和装饰形状。 | [styles/04-handcrafted.md](styles/04-handcrafted.md) |
| 29 | 像素风 Pixel Art | `pixel-art` | B | 用有限色板、清晰像素、块状边界和逐帧状态把页面做成可读的低分辨率世界，而不是给普通界面加马赛克滤镜。 | [styles/02-movements.md](styles/02-movements.md) |
| 30 | 拟物化 Skeuomorphism | `skeuomorphism` | A | 借用真实物件的材质、形状和操作暗示，让陌生的数字功能先获得熟悉的入口。 | [styles/01-materials.md](styles/01-materials.md) |
| 31 | 终端极客风 Terminal Aesthetic | `terminal-aesthetic` | F | 用等宽文字、命令提示符、日志状态和克制的高对比色，把页面组织成像终端一样直接、可读、可操作的工作表面。 | [styles/06-page-patterns.md](styles/06-page-patterns.md) |
| 32 | 日式侘寂 Wabi-sabi | `wabi-sabi` | B | 用自然材质、克制色彩、留白和不完美的痕迹表达安静而真实的页面气质，而不是把空白误当成内容。 | [styles/02-movements.md](styles/02-movements.md) |
| 33 | 苹果风 Apple HIG | `apple-hig` | E | 用清晰层级、克制留白、系统导航、可预测控件和无障碍语义，让界面在用户操作前就显得熟悉、可靠而易懂。 | [styles/05-systems.md](styles/05-systems.md) |

### 10.6 使用流程

1. 用户点名风格 → 直接由上表定位 slug 与族文件。
2. 用户只描述气质（高端 / 有温度 / 科技感但亲近）→ 先按 §10.2 选族，再在族文件里比对「适用语境」。
3. 输出风格方案必须含四项：为什么选它、视觉规则、明确禁止项、验收条件。
4. 评审既有实现 → 用 §10.1 九条铁律 + 该风格「② 设计原则」逐条对照。
5. 同一任务最多打开 `design-styles.md` + **1 个**族文件；跨族对比时才允许第 2 个，且须在【任务分析】说明。
