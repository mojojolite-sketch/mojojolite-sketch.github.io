---
title: "对标200亿美元独角兽Mercor，高阶数据被中国玩家做成了“10倍增长”生意"
type: blog_digest
sector: "AI训练与数据"
source: "Muchen AI (沐晨科技官网 & Muchen Data)"
published_at: "2026-12-03"
raw_sha256: "8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77"
material_version: "digest-material-8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77@1"
origin_url: "https://muchenai.com/"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/l4sLnNRbubd6Amj3lto9_w"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "synthetic_expert_data", "pattern_id": "domain_expert_feedback", "system": "Muchen Journey / Muchen Work + 金字塔专家协作体系", "entity": "Muchen AI（沐晨科技）", "mechanism": "以领域核心专家定义前沿问题与裁决边界、任务工程师拆解 Rubric 与 Golden Solution、专业执行团队规模化交付；通过 Muchen Journey 实操试炼与游戏/证据双账本（真人签字放行）管控准入，并在 Muchen Work 沐晨市场将专家解法沉淀为可复用 Skill 与 CLI 插件。", "metric_or_tradeoff": "试图突破顶尖博士零散手搓的产能瓶颈，同时辅以 cooperation.muchenai.com 采购企业存量数据；截至 2026 年 8 月团队超 1000 人，内部平台复用率未公开量化。", "source_url": "https://muchenai.com/"}, {"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "Muchen Expert Studio (MES) / Muchen Workbench", "entity": "Muchen AI（沐晨科技）", "mechanism": "为 MATLAB 等专业软件与跨文件长链路办公/研发任务提供受控实验舱与五要素封装（异构材料、受控协议、Golden Solution、Rubric 与评分器、证据与诊断报告），全程记录调用与排障轨迹，按项目配置参考答案比对、确定性脚本、LLM as Judge 与混合评分四类 Verifier 及非出题专家 Peer Review。", "metric_or_tradeoff": "实现过程轨迹验证与逐环节失分归因，但 MES 与 Workbench 属闭源内部平台，外部仅能通过 Muchen Data 公开样题验证部分机制。", "source_url": "https://data.muchenai.com/"}, {"layer_id": "evaluation_contamination", "pattern_id": "occupational_real_bench", "system": "Muchen Data (thermal-ecm-transfer)", "entity": "Muchen AI（沐晨科技）", "mechanism": "采用 Harbor 格式（task.toml、instruction.md、environment/、solution/、tests/）与 Docker（Python 3.11、NumPy、SciPy）构建可验证科学计算与工程任务包，立项起实施训练与评测数据双轨隔离；将物理约束与鲁棒加权 RMS 误差阈值（0.0036V）硬编码进隔离评分器。", "metric_or_tradeoff": "6 组 10°C–46°C 循环共 2065 采样点隐去约 80%（415 点可见），领域专家解完约需 10 小时；参考解 10/10 通过，GPT-6 Sol 为 3/3 通过、DeepSeek-v4-pro 为 0/3 通过（工作/隐藏电压含模型生成成分）。", "source_url": "https://data.muchenai.com/"}]
---

<a id="digest-8e3c64658c1ecbff"></a>
# 对标200亿美元独角兽Mercor，高阶数据被中国玩家做成了“10倍增长”生意

2026-12-03 · Muchen AI (沐晨科技官网 & Muchen Data) · 有来源缺口

[本地原件归档](../../../raw/8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77) · 固定材料版本 `digest-material-8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77@1` · [一手原站](https://muchenai.com/) · [触发线索（量子位）](https://mp.weixin.qq.com/s/l4sLnNRbubd6Amj3lto9_w)

### 定义、背景归属与实证边界

- ==定义==：沐晨科技（Muchen AI，工商主体为重庆沐晨人工智能科技有限公司）是一家面向大模型厂商与企业客户的高阶 AI 训练数据工程及模型评测运营服务商（官网定位为 Long-Horizon AI Data Operations），核心通过任务规格定义（Muchen Data）、受控沙盒执行与过程核验（Muchen Expert Studio / Muchen Workbench）以及金字塔式专家准入认证与经验工具化复用（Muchen Journey / Muchen Work），将高复杂度科研计算、跨模块代码修复与企业财务/办公长链路任务封装为可规模化交付、可客观评分的数据集与强化学习环境。
- 背景与归属：本文核心事实经由三处官方一手入口与一条媒体触发线索交叉构建——① 沐晨科技官网（muchenai.com，重庆沐晨人工智能科技有限公司，2024 年 2 月 27 日成立，法定代表人刘宇，注册资本 300 万元人民币，2025 年 4 月由 100 万元增资至 300 万元，高新技术企业与科技型中小企业，截至 2026 年 8 月员工超 1000 人）；② 公开数据集门户 Muchen Data（data.muchenai.com）后端真实数据集列表与样题说明；③ 企业数据资产合作门户（cooperation.muchenai.com）公开采买方向与参考价目；④ 外部公开报道为量子位（QbitAI）2026 年 12 月 3 日获授权刊载的系统架构介绍（内部平台细节与增长口径尚待第三方审计）。
- 实证与边界：在公开可验证层面，Muchen Data 实测上线 94 组数据集卡片（每页 20 条、共 5 页，末页 14 条），代表性科学计算样题 `thermal-ecm-transfer`（参照 Terminal-Bench-Science 结构编制、采用 Harbor 框架）包含 6 组 10°C 至 46°C 电池温度循环、2065 个采样点中隐去约 80%（仅 415 个电压点可见），鲁棒加权 RMS 误差阈值硬编码为 0.0036V，领域专家单题耗时约 10 小时；参考解重复运行 10 次均通过，模型试跑显示 GPT-6 Sol 为 3/3 通过、DeepSeek-v4-pro 为 0/3 通过（5 实例全过计 1 分，否则 0 分）。实证边界方面，该样题调整后工作电压与隐藏实例参考电压含模型生成成分，不宣称与官方 Terminal-Bench-Science 题目具有相同难度或通过率；报道所称“按开票额计 11 月单月业务规模是 1 月约 10 倍”缺绝对金额、客户名单与第三方财务审计，且 Muchen Expert Studio (MES)、Muchen Workbench、Muchen Journey 与 Muchen Work 属内部平台，未提供公开文档或开源仓库供外部独立复现。

> 口径与利益披露：本导读以沐晨科技官网、Muchen Data 公开 API 与企业合作门户等一手产品/工商记录为优先事实底座；媒体报道中关于内部系统机制及“10 倍增长”开票额口径标注为量子位（QbitAI）授权报道来源，尚未经独立财务审计或开源代码核验。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_8e3c6465_fig1.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig2.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig3.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig4.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig5.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig6.webp)
<!-- primary-visual-gallery:end -->

### 机制与关键数据

1. 题目定义层（Muchen Data 与 Harbor 规格双轨隔离）
- 门户规模与覆盖：Muchen Data（data.muchenai.com）实测收录 94 组数据集，覆盖文本、表格、代码、音视频、图像与 PDF 等多模态形态，划分为多模态数据交付、高质量数据构建交付、通用模型评测交付、方言语音交付、Benchmark、多语种数据交付与代码推理交付七个专题，并与通用企业数据源形成互补。
- Harbor 规格与防污染：`thermal-ecm-transfer` 题包严格采用 Harbor 的 `task.toml`、`instruction.md`、`environment/`、`solution/` 与 `tests/` 目录结构，运行环境基于 Docker（Python 3.11、NumPy、SciPy）。原始数值来自领域专家提交的 `battery_cycles.mat`，agent 需编写通用 Python 参数辨识程序读取 `traces.csv` 与 `metadata.json` 进行跨循环联合估计。训练数据与评测数据从立项起双轨隔离，切断评测集进入训练集导致的数据污染链路。

2. 过程验证层（Muchen Expert Studio / Muchen Workbench 与四类 Verifier）
- 受控实验舱（MES）：据量子位报道，Muchen Expert Studio（MES）用于挂载 MATLAB 等专业软件受控工作区，实时记录 Agent 的源文件读取、工具调用、数值求解与脚本排障全过程轨迹，避免模型跳过报错直接编造结论。
- 分级核验器（Verifier）与交叉复核：MES 按任务类型配置四类评分方式——简单确定性结论直接比对参考答案、纯数理推演执行确定性 `test/grader` 脚本、纯开放图文调用模型评判、复杂任务采用“确定性评分 + LLM as Judge”混合评分（量化与数理指标交由脚本确保可复现，分析解读与图表质量交由结构化 Rubric 打分）；高门槛领域题目额外引入至少 1 名非出题领域专家进行 Peer Review，将工作流、参考答案与轨迹封装为可倒查证据包。
- 真实工作场景评测（Muchen Workbench）：区别于单轮简答题，Muchen Workbench 向模型提供混杂原始账单、口径说明、系统日志与关联表的多源异构输入，以及需同时通过行为测试、项目测试、类型检查与 Lint 四项硬性检查的多模块代码仓库。每道任务封装为五要素：任务与异构材料、受控执行协议、Golden Solution（金标）、Rubric 与评分器、证据与诊断报告，支持逐环节失分归因。

3. 供给与企业数据资产采集（Muchen Journey / Muchen Work 与 cooperation 门户）
- 金字塔人才协作与双账本准入：高阶科研、金融审计、法律实务、影视分镜与工业控制数据由“塔尖领域核心专家定义前沿问题与裁决边界 → 中间层任务工程师拆解任务包、Rubric 细则与 Golden 样本 → 基座层专业执行团队规模化制作与复核”三层协作完成。内部认证平台 Muchen Journey 设置探索营、新手村、AI 学院与交付线公会地图，强制前置规范阅读锁定提交按钮，并实行完全不可通兑的“双账本”机制——游戏账本（经验值、勋章、商城激励与分钟级 AI 陪练初评）解决意愿问题，证据账本（固定版本实操产物、分维度评语、可申诉记录与真人导师签字）作为上岗唯一凭证，避免传统培训“完课率 100%、结业考试 92 分”却无法胜任真实交付的失真。
- 经验工具化复用（Muchen Work）：内部 AI 工作空间聚合大模型、项目规范与业务工具，内置“沐晨市场”允许骨干将成熟解法封装为 Skill（步骤规范与质检清单）或自动化插件，经合规脱敏与实用性审核后供团队一键安装复用（如「Pin了CLI」读写内部实战经验帖，「沐晨知行CLI」3 秒生成 3 天图像标注入项培训方案草稿并经人工核准发布）。
- 官网业务架构与存量数据采买补给：据 `muchenai.com/company-profile` 披露，公司采用“Long-Horizon AI Data Operations”与 FDE（Forward Deployed Engineer）实施协同模式，业务分为工程化数据交付、模型能力定义与评测、企业数据智能实施三大板块。同时，`cooperation.muchenai.com` 公开向企业与个人合法采购 11 个方向的真实工作沉淀资产并标明参考价——数据方向 6 类（研发与项目记录 ¥500–100,000/完整项目，财务与内部审计 ¥2,000–500,000/有效 GB，经营分析、生产质检 ¥1,000–500,000/有效 GB，法务合规 ¥2,000–500,000/有效 GB，办公知识管理 ¥500–200,000/有效 GB）与行业方向 5 类（仓储物流 ¥3,000–500,000/有效 GB，营销增长 ¥1,000–500,000/有效 GB，专业设计工程、能源节能、工业制造 ¥2,000–500,000/有效 GB）。

### 事实纠偏、来源核查与跨文冲突

- ✅ Muchen Data 数据集规模与电池题包工程结构核查：实测 `data.muchenai.com/api/datasets` 分页返回共 94 组数据集，与报道中“约 94 组数据集卡片”一致；第 96 号产品 `Terminal Bench Science`（`thermal-ecm-transfer`）确采用 Harbor 格式（`task.toml` / `instruction.md` / `tests/`），目标要求与 0.0036V 等约束均有源码级任务包对应。本工作台核查补充：该样题仅工作实例沿用原始 `battery_cycles.mat` 电流曲线与 SOC 锚点，调整后的工作电压与隐藏实例参考电压含模型生成成分，且目前模型试跑仅 GPT-6 Sol（3/3）与 DeepSeek-v4-pro（0/3）有完整评分记录（Claude 尚无可评分试跑）。
- ⚠️ “10 倍增长”与体量/供给来源边界核查：报道强调“按开票额计 11 月单月业务规模是 1 月约 10 倍”，但官网与合作页面均未披露绝对营收金额、利润率或客户合同分布（已登记 `not_disclosed`）。此外，报道聚焦内部专家金字塔（Muchen Journey / Muchen Work）自主生产，而一手核查 `cooperation.muchenai.com` 显示沐晨科技同时公开以高单价采购企业存量项目源码、财务底稿与工业工艺资料作为真实素材底座（其后台配置说明更出现“价格按 2026-11-24 刘总要求与参照站点保持一致”及公司法律名/备案号占位留空等上线过渡痕迹）。
- ⚠️ 内部平台可验证性与对标核查：Muchen Expert Studio (MES)、Muchen Workbench、Muchen Journey 与 Muchen Work 的完整产品界面与流程目前仅见于量子位授权报道，在 `muchenai.com` 与 `data.muchenai.com` 公开前端代码及 API 中未直接开放对应独立控制台或公开基准技术报告（已登记 `unavailable`）。对比工作区已收录的 Mercor（2026 年 11 月以 \$20B 估值完成 \$750M D 轮融资，由 General Catalyst、Benchmark、Felicis 与 NVIDIA 等参投，开源 Archipelago 多软件 Docker+MCP 执行底座及 APEX-Agents / ACE / OWE-Bench 三篇 arXiv 论文，并收购 Deeptune 与 Sepal AI）与 Handshake AI（依托约 800 名内部全职专家达约 \$1B 年化总收入流水，开源 VIALS / CAREBench / ATLAS-Finance），沐晨科技已与海外头部同步采用 Harbor 任务契约与执行环境+过程 Verifier 范式，但在公开基准影响力、资本规模及外部可审计透明度上仍处于早期阶段。

### 横向对比：沐晨科技 vs Mercor vs Handshake AI

| 对比维度 | 沐晨科技（Muchen AI） | Mercor | Handshake AI |
| :--- | :--- | :--- | :--- |
| 工商主体与团队体量 | 重庆沐晨人工智能科技有限公司（2024 年 2 月成立），截至 2026 年 8 月员工超 1000 人 | 旧金山总部（2023 年 4 月创立），超 700 名正式员工 + 500 万专业专家池（活跃平均时薪超 \$95） | Handshake 旗下 AI 部门（旧金山，约 800 名内部全职专家 + 学科网络） |
| 融资与商业规模 | 未披露公开 VC 融资；媒体称 2026 年 11 月单月开票额较 1 月约 10 倍（缺绝对额，已标缺口） | 2026 年 11 月完成 \$750M D 轮融资，投后估值 \$20B（并收购 Deeptune、Sepal AI） | 公开访谈披露约一年达 \$1B 年化总收入流水（Gross Annualized Revenue，净收入未披露） |
| 任务定义与执行环境 | Muchen Data 公开 94 组数据集；样题采用 Harbor 格式与 Docker；内部以 MES / Workbench 录制轨迹 | 开源 Archipelago（Docker + MCP 多软件环境与快照验证器）及 Harbor 格式（OWE-Bench） | Docker 仿真复现 Excel、PPT、彭博终端与虚拟数据室，配自动上下文评分器 Gandalf |
| 供给与质量闭环 | 金字塔三层协作 + Muchen Journey 双账本认证 + Muchen Work 封装 Skill/插件 + 企业存量数据采买 | 500 万专家池二元全过制 Rubric + 高阶科研/工程基准研发团队（Jason Wei 等领衔） | 全职内部专家主导长程复杂环境构建 + 自动化评分器迭代 |
| 公开基准与透明度 | Muchen Data 上线 94 组卡片及少数样题说明（如 `thermal-ecm-transfer`），缺系统级论文与开源仓库 | 公开 APEX-Agents（arXiv:2601.14242）、ACE（arXiv:2512.04921）、OWE-Bench（arXiv:2611.30017） | 公开 VIALS（arXiv:2608.21357）、CAREBench（arXiv:2606.29685）与 ATLAS-Finance 榜单 |

### 观点

- ==观点==：国内高阶 AI 数据服务商正沿着与 Mercor、Handshake AI 相同的技术路径——从静态众包标注转向基于 Harbor / Docker 的受控执行环境、过程 Verifier 与金字塔专家工程化交付——推进，沐晨科技已跑通公开样题规格、千人交付团队与企业存量资产采买补给，但其真实商业体量、内部平台有效性与前沿基准影响力仍需等待绝对营收口径、开源基准或独立技术论文的进一步披露验证（本工作台推断，基于 Muchen Data 一手样题与官网信息及量子位公开报道交叉核查）。

---

## 原文摘录与一手信源存证

> 在大洋彼岸，靠连接各学科博士、程序员与执业专家，为头部模型厂商生产高阶训练与评测数据的Mercor，今年11月以200亿美元估值完成新一轮融资，一年多时间翻了一倍；而在前沿科学推理（如Terminal-Bench-Science等方向）市场，海外单条高质量任务价值已达数千美元。
> — 原文摘录，文字段落 1；证据 `digest-material-8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77-excerpt-1@1`

> 反观国内，走研究路线的高阶数据与评测公司，同样如雨后春笋般涌现。但剥开概念看交付，整个国内市场，真正能靠自有体系把这类高阶数据稳定量产出来的公司，依然屈指可数。
> — 原文摘录，文字段落 2；证据 `digest-material-8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77-excerpt-2@1`

一手材料：

- 沐晨科技官网与公司简介（重庆沐晨人工智能科技有限公司） · Muchen AI（沐晨科技） · [原站](https://muchenai.com/) · [主体档案：Muchen AI（沐晨科技）](../entities/companies/Muchen%20AI%EF%BC%88%E6%B2%90%E6%99%A8%E7%A7%91%E6%8A%80%EF%BC%89.md) · [本地原件](../../../raw/8e54c37bb4772e3c2a175c2123c4a3ed55713aea618e69c28fdaa6b8e80fe848)
  材料版本 `digest-material-8e54c37bb4772e3c2a175c2123c4a3ed55713aea618e69c28fdaa6b8e80fe848@1`；获取方式 `official_spa_js_extract`。
  > ss a project","description":"Share the problem, current baseline, expected outcome and timeline.","href":"/contact"\},\{"tag":"中文","title":"返回中文首页","description":"查看完整中文站点。 — 原文提取
- Muchen Data 公开数据集平台（94 组数据集列表与 Terminal Bench Science 锂电池样题） · Muchen AI（沐晨科技） · [原站](https://data.muchenai.com/) · [主体档案：Muchen AI（沐晨科技）](../entities/companies/Muchen%20AI%EF%BC%88%E6%B2%90%E6%99%A8%E7%A7%91%E6%8A%80%EF%BC%89.md) · [本地原件](../../../raw/6ac17a9fb903450c6f0ffe8e9717d1a82e6db6568ab701ab331539cc8c307b6f)
  材料版本 `digest-material-6ac17a9fb903450c6f0ffe8e9717d1a82e6db6568ab701ab331539cc8c307b6f@1`；获取方式 `http_full_text`。
  > \[\{"id":96,"title":"Terminal Bench Science","description":"# TB Science 风格原创样题产品说明\\n\\n## 题目定位\\n\\n\*\*题目名称：\*\* \`thermal-ecm-transfer\`（多循环温度依赖电池等效电路辨识）  \\n\*\*形式：\*\* 可在 Harbor 中运行的原创科学计算终端任务。 — 原文提取
- 沐晨数据合作门户（企业/机构数据资产采买方向与参考定价） · Muchen AI（沐晨科技） · [原站](https://cooperation.muchenai.com/) · [主体档案：Muchen AI（沐晨科技）](../entities/companies/Muchen%20AI%EF%BC%88%E6%B2%90%E6%99%A8%E7%A7%91%E6%8A%80%EF%BC%89.md) · [本地原件](../../../raw/81c331c42646dc82cb6d442087450a626dc909705d038a685a2d4b1fa2b22466)
  材料版本 `digest-material-81c331c42646dc82cb6d442087450a626dc909705d038a685a2d4b1fa2b22466@1`；获取方式 `http_full_text`。
  > \{"\_说明":"本文件控制前台页面文案。修改后刷新页面即生效，无需重启。price 留空时卡片不显示参考价格（当前价格按 2026-11-24 刘总要求与参照站点保持一致）；company 下的主体名称、备案号、联系邮箱上线前必须由业务和法务确认。 — 原文提取

归属与范围：归属与范围：本文由微信公众号「量子位（QbitAI）」于 2026 年 12 月 3 日发布，属针对沐晨科技（Muchen AI）高阶数据工程与评测体系的媒体专题报道；本工作台已穿透核验官网（muchenai.com）、公开数据集接口（data.muchenai.com，实测共 94 组数据集）与企业数据合作接口（cooperation.muchenai.com）等一手材料，未披露营收绝对值与内部闭源平台技术细节已显式登记缺口。

来源缺口：

- `not_disclosed`：沐晨科技 2026 年 11 月单月开票额较 1 月增长约 10 倍的绝对营收金额、利润率、客户合同分布与融资轮次未经官方财务披露或第三方审计。 [线索](https://muchenai.com/)
- `unavailable`：Muchen Expert Studio (MES)、Muchen Workbench、Muchen Journey 与 Muchen Work 属内部封闭交付与认证平台，未公开独立技术文档或开源代码仓库供外部验证，机制描述主要源自授权媒体报道（量子位）。 [线索](https://mp.weixin.qq.com/s/l4sLnNRbubd6Amj3lto9_w)

[返回赛道总览](../赛道总览.md#digest-8e3c64658c1ecbff) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
