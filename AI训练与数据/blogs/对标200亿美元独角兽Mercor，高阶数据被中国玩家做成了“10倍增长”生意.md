---
title: "沐晨科技 Muchen AI 拆解：Harbor 执行沙盒、金字塔交付与 Mercor 对标"
type: blog_digest
sector: "AI训练与数据"
source: "Muchen AI (沐晨科技官网 & Muchen Data)"
published_at: "2026-12-03"
raw_sha256: "8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77"
material_version: "digest-material-8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77@1"
origin_url: "https://muchenai.com/"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/l4sLnNRbubd6Amj3lto9_w"
trigger_title: "对标200亿美元独角兽Mercor，高阶数据被中国玩家做成了“10倍增长”生意"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "synthetic_expert_data", "pattern_id": "domain_expert_feedback", "system": "Muchen Journey / Muchen Work + 金字塔专家协作体系", "entity": "Muchen AI（沐晨科技）", "mechanism": "以领域核心专家定义前沿问题与裁决边界、任务工程师拆解 Rubric 与 Golden Solution、专业执行团队规模化交付；通过 Muchen Journey 实操试炼与游戏/证据双账本（真人签字放行）管控准入，并在 Muchen Work 沐晨市场将专家解法沉淀为可复用 Skill 与 CLI 插件。", "metric_or_tradeoff": "试图突破顶尖博士零散手搓的产能瓶颈，同时辅以 cooperation.muchenai.com 采购企业存量数据；截至 2026 年 8 月团队超 1000 人，内部平台复用率未公开量化。", "source_url": "https://muchenai.com/"}, {"layer_id": "rl_environment_loop", "pattern_id": "interactive_sim_gym", "system": "Muchen Expert Studio (MES) / Muchen Workbench", "entity": "Muchen AI（沐晨科技）", "mechanism": "为 MATLAB 等专业软件与跨文件长链路办公/研发任务提供受控实验舱与五要素封装（异构材料、受控协议、Golden Solution、Rubric 与评分器、证据与诊断报告），全程记录调用与排障轨迹，按项目配置参考答案比对、确定性脚本、LLM as Judge 与混合评分四类 Verifier 及非出题专家 Peer Review。", "metric_or_tradeoff": "实现过程轨迹验证与逐环节失分归因，但 MES 与 Workbench 属闭源内部平台，外部仅能通过 Muchen Data 公开样题验证部分机制。", "source_url": "https://data.muchenai.com/"}, {"layer_id": "evaluation_contamination", "pattern_id": "occupational_real_bench", "system": "Muchen Data (thermal-ecm-transfer)", "entity": "Muchen AI（沐晨科技）", "mechanism": "采用 Harbor 格式（task.toml、instruction.md、environment/、solution/、tests/）与 Docker（Python 3.11、NumPy、SciPy）构建可验证科学计算与工程任务包，立项起实施训练与评测数据双轨隔离；将物理约束与鲁棒加权 RMS 误差阈值（0.0036V）硬编码进隔离评分器。", "metric_or_tradeoff": "6 组 10°C–46°C 循环共 2065 采样点隐去约 80%（415 点可见），领域专家解完约需 10 小时；参考解 10/10 通过，GPT-6 Sol 为 3/3 通过、DeepSeek-v4-pro 为 0/3 通过（工作/隐藏电压含模型生成成分）。", "source_url": "https://data.muchenai.com/"}]
---

<a id="digest-8e3c64658c1ecbff"></a>
# 沐晨科技 Muchen AI 拆解：Harbor 执行沙盒、金字塔交付与 Mercor 对标

2026-12-03 · Muchen AI (沐晨科技官网 & Muchen Data) · 有来源缺口

[本地原件归档](../../../raw/8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77) · 固定材料版本 `digest-material-8e3c64658c1ecbff590c33a3d9715bd7a2b8a6858a8bcc96f3d4139d01ba4f77@1` · [一手原站](https://muchenai.com/) · [触发线索（量子位）](https://mp.weixin.qq.com/s/l4sLnNRbubd6Amj3lto9_w)

## 观点
- 观点：重庆沐晨科技（Muchen AI）代表国内高阶 AI 数据服务商从静态众包转向「Harbor/Docker 受控执行环境 + 过程 Verifier + 金字塔专家交付」的工程跃迁，已跑通 94 组公开数据集与千人团队；但媒体所称「11 月开票额较 1 月 10 倍增长」缺绝对金额与审计，内部平台亦未开放复现。
- 定义：沐晨科技（Long-Horizon AI Data Operations）依托 Muchen Data、MES/Workbench 沙盒与 Journey/Work 认证体系，将科研计算、跨模块代码与企业长链路封装为可评分数据集与 RL 环境。
- 背景与归属：综合沐晨官网（2024-02-27 成立，注册资本 300 万元，2026-08 员工超 1,000 人）、公开与采买门户及量子位 2026-12-03 报道。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_8e3c6465_fig1.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig2.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig3.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig4.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig5.webp)
![触发稿配图](assets/auto_web_8e3c6465_fig6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
传统数据标注停留在「静态问答对 + 人工主观打分」，面对跨软件、多步骤的长程智能体（Long-Horizon Agent）暴露三道硬伤：缺真实软件沙盒无法验证中间步骤、训测混用易引发污染、单人兼任出题与审核导致科研与财务口径漂移。沐晨科技借助 Docker 容器与 Harbor 框架将交付升级为环境可复现、过程可录屏、结果可脚本化核验的闭环，直接对标 Mercor 与 Handshake AI。

## 三层数据工程架构与实测样题
- 任务定义与防污染层（Muchen Data，data.muchenai.com）：上线 94 组数据集（7 大专题），训练与评测从立项即双轨隔离。
- 沙盒执行与过程核验层（MES 与 Workbench）：MES 挂载 MATLAB 等软件录制 Agent 全程轨迹，配置四类 Verifier（比对、确定性脚本、模型评判、「脚本 + LLM as Judge」混合 Rubric）并加非出题专家 Peer Review；Workbench 提供多源异构账单日志及需过行为、项目、类型、Lint 四项检查的代码仓库，封装为含 Golden Solution（标准参考解）的五要素证据包。
- 金字塔交付、双账本与存量采买：采取「塔尖专家定题 → 任务工程师拆 Rubric → 基座团队制作」三层协作与 FDE 实施；Muchen Journey 实行不可通兑的游戏账本与真人签字证据账本，Muchen Work 沉淀 Skill/插件复用；cooperation.muchenai.com 公开向企业采买 11 类工作资产（如财务审计 ¥2,000–500,000/有效 GB、研发项目 ¥500–100,000/项目）。
- 五组公开实测样题明细：
  1. `thermal-ecm-transfer`（Terminal-Bench-Science 风格，Harbor + Docker Python 3.11 / NumPy / SciPy）：含 6 组 10°C–46°C 电池循环 `battery_cycles.mat`，隐去约 80% 电压点（硬编码加权 RMS 阈值 0.0036V）。隔离评分器跑 1 个公开 + 4 个隐藏实例，全过奖励为 1 否则为 0；专家单题约 10 小时，参考解重复 10 次通过、Harbor oracle 复核通过；试跑 GPT-6 Sol 3/3 通过、DeepSeek-v4-pro 0/3 通过，Claude 尚无可评分完整试跑。
  2. `CritPt` 物理科研推理：基于氧化铁/铝超快光谱公开实验数据，含 11 组任务与 17 项产物要求，来自实际 K3 调用并保留工具交互与独立 MATLAB 核验（原始轨迹含一处 5 汉字 MATLAB 诊断待英文审核）。
  3. `JobBench` 长程工作环境：面向云成本管理与财务核算，含 18 份输入（AWS/Azure/GCP 当月 793 条明细、13 份 CSV 与 5 份政策文档）、5 份参考交付物（2 Excel、1 Word、1 SQL、1 待确认清单）及 24 项加权评分标准与 Harbor/Docker 环境。
  4. `SciCode` 科学计算多步代码：原子电子结构 4 步依赖任务、24 个 HDF5 数值测试案例（单案例独立进程 90 秒时限），含 Claude 3 次与 DeepSeek 4 次实测记录。
  5. `ALE` Computer Use Agent 环境：在 LibreOffice Calc 处理 60 订单、333 条发货修订、337 条贷项修订与 182 份结算优惠，采用 30% 资格估值 + 30% 资金控制 + 10% 可行方案 + 30% 全局最优分层评分并由原生 Calc 重算核验。

## 国内外同行横向对比
| 维度 | 沐晨科技（Muchen AI） | Mercor | Handshake AI |
| --- | --- | --- | --- |
| 团队与规模 | 重庆，员工超 1,000 人；未披露 VC 融资，报道称 11 月开票较 1 月约 10x | 旧金山，>700 员工 + 500 万专家池；2026-11 D 轮 \$750M / \$20B 估值（收购 Deeptune/Sepal AI） | 旧金山，约 800 全职专家；约一年达 \$1B 年化总流水 |
| 执行环境 | Muchen Data 94 组 + Harbor/Docker；内部 MES/Workbench | 开源 Archipelago（Docker + MCP）及 Harbor（OWE-Bench） | Docker 仿真 Excel/PPT/彭博终端 + 自动评分器 Gandalf |
| 公开透明度 | 公开 94 组卡片与少数样题，缺系统论文与开源仓库 | 公开 APEX-Agents、ACE、OWE-Bench 三篇 arXiv 论文 | 公开 VIALS、CAREBench 与 ATLAS-Finance 榜单 |

## 工程边界与可复现条件
- 商业与平台黑盒边界：10 倍开票增长缺绝对金额、客户分布与独立审计；MES、Workbench、Journey 与 Work 均未开源或发布公开技术文档，外部无法独立复现其质检通过率与防作弊机制。
- 样题合成与采买合规边界：`thermal-ecm-transfer` 工作与隐藏电压含模型生成成分，Claude 尚缺可评分试跑；企业资产采买涉及财务审计与研发敏感资料，脱敏与授权合规构成扩张硬约束。

## 交叉核查与口径边界
- 本工作台核查：内部平台机制与 10 倍增长口径系媒体授权报道，未经独立审计或开源核验；`thermal-ecm-transfer` 含模型生成成分且 Claude 缺可评分试跑，`CritPt` 轨迹残留 5 汉字 MATLAB 诊断待英文审核；MES/Workbench/Journey/Work 未见公开文档，cooperation 页面留有价格参照与备案占位痕迹。
- 本工作台推断：沐晨已同步海外 Harbor 与过程 Verifier 范式，但在开源基准影响力与可审计透明度上仍处早期阶段。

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
