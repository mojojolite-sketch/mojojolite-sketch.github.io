---
title: "OpenAI 与 Anthropic 具身智能路线拆解：全栈硬件重资产 vs 通用接口闭环"
type: blog_digest
sector: "具身智能"
source: "Anthropic · Fortune · Humanoids Daily（附海外独角兽领英一手盘点）"
published_at: "2026-12-03"
raw_sha256: "68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c"
material_version: "digest-material-68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c@1"
origin_url: "https://www.anthropic.com/research/claude-plays-robotics"
trigger_source: "海外独角兽"
trigger_url: "https://mp.weixin.qq.com/s/K7bBLTtdsvVmSkBCYAHfjw"
trigger_title: "Anthropic 和 OpenAI 是怎么做 Robotics 的？"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.7453
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "OpenAI 旧金山与 Richmond 遥操作数采产线及自研硬件栈", "entity": "OpenAI", "mechanism": "经外包公司 Apex Systems 雇佣三班倒操作员用 3D 打印 GELLO 控制器遥操作 Franka 机械臂并按有效时长考核，同时在内部组建覆盖灵巧手、电机、执行器与电路板验收的硬件团队与基模主研协同", "metric_or_tradeoff": "旧金山实验室约 100 名采集员且跨部门协调 200 多名操作员，另于加州 Richmond 租入约 20 万平方英尺仓库；操作员时薪 24-27 美元（折合年薪约 5 万美元，约为工程师基本薪酬的 10%-25%），但伴随多位团队负责人离职与供应链法务摩擦", "source_url": "https://www.businessinsider.com/open-ai-robotics-lab-humanoid-robots-2026-1"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "Anthropic MHS 接口规范 + RoboDojo Sim 闭环评测栈", "entity": "Anthropic", "mechanism": "将具身研究人才直接编入 Claude 预训练与 Computer Use 团队，不自研人形本体与真机数采产线，而是通过 Model Hardware Standard（MHS）统一接入显微镜、机械臂和移液工作站等存量设备，并用 RoboDojo Sim 检验跨代模型的闭环控制泛化", "metric_or_tradeoff": "Claude Fable 5.2 在 RoboDojo Sim 双臂任务平均得分达 64.9%（对比 Fable 5.1 的 27.6%）；轻资产策略避免了本体制造与真机数采重投入，但屏幕操作泛化至真机物理接触的有效性仍待实证", "source_url": "https://www.anthropic.com/research/claude-plays-robotics"}]
---

<a id="digest-68f59e6084c3a6b5"></a>
# OpenAI 与 Anthropic 具身智能路线拆解：全栈硬件重资产 vs 通用接口闭环

2026-12-03 · Anthropic · Fortune · Humanoids Daily（附海外独角兽领英一手盘点） · 有来源缺口

[本地原件归档](../../../raw/68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c) · 固定材料版本 `digest-material-68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c@1` · [一手原站](https://www.anthropic.com/research/claude-plays-robotics) · [触发线索（海外独角兽）](https://mp.weixin.qq.com/s/K7bBLTtdsvVmSkBCYAHfjw)

## 观点
- 观点：==OpenAI 与 Anthropic 虽均押注通用大模型驱动物理世界，但战略已彻底分道扬镳：OpenAI 走类 Tesla Optimu==s 的全栈软硬一体重资产路线（自研灵巧手与执行器、百人三班倒数采并并入主研究线）；Anthropic 走轻资产通用底座路线（具身人才编入 Claude 预训练、借 MHS 标准接管存量设备，以仿真闭环驱动演进）。
- 定义：基于人事履历、岗位结构、数采工厂与 Embody 仿真评测，拆解两大实验室的组织形态、控制接口与创业生态位。
- 背景与归属：综合海外独角兽截至 2026-11-27 招聘与 LinkedIn 盘点、Anthropic 博客与 Embody 基准、Humanoids Daily、Fortune 与 Business Insider 调查。

<!-- primary-visual-gallery:begin -->
![原站图表 · Six bar graphs showing different AI models' classic control performance on various tasks…](assets/auto_web_68f59e60_fig1.webp)
![原站图表 · Three bar graphs showing models' classic control performance when training an RL policy…](assets/auto_web_68f59e60_fig2.webp)
![原站图表 · Three bar graphs with performance intervals showing various AI models' performance at di…](assets/auto_web_68f59e60_fig3.webp)
![原站图表 · Four bar graphs showing various AI models' performance at controlling a robotic quadrupe…](assets/auto_web_68f59e60_fig4.webp)
![原站图表 · Two bar graphs showing various AI models' performance on controlling a humanoid robot. M…](assets/auto_web_68f59e60_fig5.webp)
![原站图表 · Two bar graphs (the second with performance intervals) showing various AI models' succes…](assets/auto_web_68f59e60_fig6.webp)
![原站图表 · Three bar charts showing various AI models' performance on various LIBERO subgoals. Here…](assets/auto_web_68f59e60_fig7.webp)
![原站图表 · Four bar charts showing how perceptual aids change various models' performance on high-l…](assets/auto_web_68f59e60_fig8.webp)
![原站图表 · Two bar charts showing various models' performance on LIBERO tasks with VLA supervision.](assets/auto_web_68f59e60_fig9.webp)
![原站图表 · Two bar charts showing various models' follow rate on familiar (LIBERO-40) and novel tas…](assets/auto_web_68f59e60_fig10.webp)
![原站图表 · Two bar charts showing various models' VLA-supervised performance on novel tasks.](assets/auto_web_68f59e60_fig11.webp)
![原站图表 · Two bar charts showing various LLMs' success on familiar and novel touch, grasp, and pla…](assets/auto_web_68f59e60_fig12.webp)
![原站图表 · Four bar charts showing various models' success rates when given vision tools: RGB basel…](assets/auto_web_68f59e60_fig13.webp)
![原站图表 · Bar chart showing the effect of reasoning on classic code control for various AI models…](assets/auto_web_68f59e60_fig14.webp)
![原站图表 · Two bar charts showing the effect of reasoning on locomotion using code control for vari…](assets/auto_web_68f59e60_fig15.webp)
![原站图表 · Three bar charts showing the effect of reasoning on VLA-familiar tasks for various model…](assets/auto_web_68f59e60_fig16.webp)
![原站图表 · Three bar charts showing the effect of reasoning on VLA-familiar tasks with VLA and LLM…](assets/auto_web_68f59e60_fig17.webp)
![原站图表 · Four bar charts showing how different reasoning levels and a perceptual aid affect vario…](assets/auto_web_68f59e60_fig18.webp)
![原站图表 · Three charts showing performance ranges, from average first attempt to average best atte…](assets/auto_web_68f59e60_fig19.webp)
![原站图表 · Three bar charts showing various models' performance on LIBERO-40 under three context tr…](assets/auto_web_68f59e60_fig20.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
具身智能长期困于两套割裂旧范式：通用大模型只管高层对话、底层控制交由孤立规则导致长尾异常脆弱；或者先重金造人形本体再海量雇人遥操作，供应链磨合与人力数采成本高昂，且采集的家务动作与工业商业化场景存在错位。两大实验室围绕「是否自造本体」与「大模型在哪一层抽象接口介入物理控制」分化出两条基线，核心涉及三个基础概念：
- VLA（视觉-语言-动作模型）：将摄像头画面与语言指令直接映射为机器人关节动作的端到端控制网络。
- Sim-to-Real（仿真到真机迁移）：先在 MuJoCo 等虚拟物理引擎低成本训练策略，再参数对齐部署到实体机器人的工程链路。
- MHS（Model Hardware Standard，模型硬件标准）：Anthropic 推进的统一硬件驱动接口，让大模型无需自造机械臂即可直接接管实验室与工业存量设备。

## 组织演进、控制接口与仿真闭环
- OpenAI 三次转向与重资产中后台：继 2020 年放弃魔方项目、2024-02 联手 Figure 后于 2025-02 分手、经 Aditya Ramesh 世界仿真线演化为内部硬件组后，2026-11 因 GPT-6 Astra 已可直接完成部分操作任务，团队并入首席研究官 Mark Chen 主研究线。Sam Altman（9 月）与 Mark Chen（7 月 ICML）先后提出先用机器人建数据中心、终局人人一台个人机器人，目标 2027 年公开演示自研人形本体，并从 Meta、Apple 引入财务与法务中后台。
- OpenAI 人员扩张与高层震荡：公开在职相关成员 38 名（今年新增/转正 26 人，在招 17 岗含 5 个电机/执行器岗），从 Tesla Optimus、Meta、Foundation 挖来骨干并在 11-27 遭 Apple 反诉纠纷；但今年已有至少 8 人离职，含 3 位负责人——1 月 Rami Al-Rfou 回 Google、3 月硬件负责人 Caitlin Kalinowski 辞职、8 月供应链负责人 Morgan Teachworth 离开，另有王若宸回国创业。
- Anthropic 预训练融入与桌面外溢：11 月招股书将机器人、先进制造与物流列为潜市；7 月 Jan Leike 转牵头机器人，年内引入 9 名具身研究者（总计至少 25 人，公开去向 4 人直入 Claude 预训练，含 Carlos Florensa、Sedrick Keh、Alexander Sax，以及 Andrej Karpathy 加速预训练）。2 月收购桌面操作团队 Vercept 与 Runhouse，Dario Amodei 押注从 Computer Use 向物理操作泛化；春季曾与 Physical Intelligence 初步洽购未推进。
- Anthropic Embody 基准与四类控制接口实证：Anthropic 团队（Shmuel Berman、Michael Ilie、Jia Deng、Daniel Freeman）构建 Embody 基准，测试语言模型跨经典控制（倒立摆、hopper、新增弹球游戏 TwinFlipper 规避预训练记忆）、足式运动导航（含仿真四足/人形及真机 Unitree Go2 Project Fetch）与机械臂操作三大领域的控制能力，并在 MuJoCo 中评估四种抽象层级的控制接口（直接控制每步暂停仿真以消除推理延迟）：
  1. 直接控制（direct control）：直接输出关节力矩或作用力，多数失败，低层操作完整任务成功率仅 0%–5.5%。
  2. 程序化控制（programmatic control）：编写 Python 控制器驱动物理系统。
  3. 策略控制（policy control）：向预训练 VLA 策略发送高层指令并监督，新模型更善于识别动作失败，在 VLA 独立完不成的任务上实现净增益。
  4. 强化学习监督（RL supervision）：训练小策略后部署，如 MuJoCo 宇树 Go2 场景中 Opus 4.6 写奖励函数训小模型起身。
- 仿真闭环结论：Embody 证实模型得分与控制接口强相关，人形等高难本体当前仅在高层抽象接口具备牵引力，通用模型尚无法脱离预训练策略直控人形，但已在良好单次运行中自主写工具引导四足走迷宫或抓取餐盘放到炉灶上。外部基准 RoboDojo Sim 上，Fable 5.2 达 64.9%（对比 Fable 5.1 的 27.6%），胜出 Gemini Robotics-ER。

## 硬件、仿真与数采产线横向对比
| 维度 | OpenAI Robotics | Anthropic |
| --- | --- | --- |
| 组织与人才 | 并入 Mark Chen 主研究线；38 人在职、17 岗在招，年内至少 8 人离职（含 3 位负责人） | Jan Leike 牵头，至少 25 人，4 人进 Claude 预训练；收购 Vercept 与 Runhouse |
| 仿真定位 | 服务 Sim-to-Real 迁移、Codex 有限元分析与 RL 真机调试 | 通用模型闭环评测场：Embody 四接口基准、MuJoCo 宇树 Go2、RoboDojo Sim Fable 5.2 达 64.9% |
| 本体与器件 | 自研五指灵巧手、电机与执行器，目标 2027 年演示自研人形 | 不造本体；5 个硬件在招岗中 4 个面向算力数据中心，1 个为采购合同 |
| 训练数据与接口 | 旧金山 ~100 名（跨部门 >200 名）Apex Systems 三班倒操作员（早中 \$24/h、夜班 \$27/h，约工程师薪资 10%–25%）用 GELLO 遥操作 Franka 叠衣放面包，3 月租下 Richmond 20 万平方英尺仓库 | 无专职真机数采岗；依托 Arco Bast 与 Alek Kemeny 推进 MHS 标准，直连实验室显微镜、移液站与半导体/航空既有设备 |

## 工程边界与可复现条件
- 仿真向真机迁移边界：Embody 直接控制人为暂停仿真消除了推理延迟，公开仿真高分不等同于真实产线零样本可靠性，物理摩擦与高频接触力反馈仍待真机闭环验证。
- 创业公司三类剩余生态位：若通用大模型 API 趋同，独立创业公司应聚焦通用灵巧手与高精硬件（如 Wuji）、硬件强耦合高频小脑 System 1（如 Sunday）以及精细接触操作数据与 RL 环境；规避通用大脑正面烧钱，同时防范过度依赖前线部署工程师（FDE，驻场深度定制）沦为升级包袱。

## 交叉核查与口径边界
- 本工作台核查：拆解基于公开滞后招聘与履历信号，内部保密进度可能超前，且仿真高分不等同真机产线零样本可靠性。OpenAI 实验室主采叠衣、放面包等家务动作，与其高管宣称「优先建数据中心」存在表观错位，既积累通用操作元技能，也反映其在家庭与工业落地间的摇摆；Anthropic 借 MHS 切入高价值存量仪器则规避了本体制造与重度人力管理。
- 本工作台推断：两条路线将于 2027 年迎来首次交叉验证，核心检验 OpenAI 自研人形真机演示与 Anthropic 实验室/产线 MHS 规模部署谁先跑通正向单位经济性。

---

## 原文摘录与一手信源存证

> LLM is eating everything。新一代通用模型已经在 robotics、bio 等过去高度依赖专用模型的领域展现出很强的任务输出能力，Anthropic、OpenAI 等基模厂商也都明确围绕 physical intelligence 持续投入。最先受冲击的就是机器人领域，机器人社区也已经开始有“LLM 降临派”的情绪弥散。
> — 原文摘录，文字段落 1；证据 `digest-material-68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c-excerpt-1@1`

> 头部 frontier AI labs 在做什么，始终是理解下一阶段模型能力演进的重要参考系，对于创业公司而言，当算力、技术和人才积累最强的团队进入自己的领域时，理解 Top Labs 的真实思路，也更有机会找到适合的切入点和生存空间。
> — 原文摘录，文字段落 2；证据 `digest-material-68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c-excerpt-2@1`

一手材料：

- Claude Plays Robotics: How Claude performs on robotics tasks · Anthropic · [原站](https://www.anthropic.com/research/claude-plays-robotics) · [主体档案：Anthropic](../entities/companies/Anthropic.md) · [本地原件](../../../raw/f8c2c91845ecbab87d59d250179488ac697e0400337a8d4520ebb587e39a0cd4)
  材料版本 `digest-material-f8c2c91845ecbab87d59d250179488ac697e0400337a8d4520ebb587e39a0cd4@2`；获取方式 `http_full_text`。
  > Do language models’ strengths transfer to robotics, a domain which requires the synthesis of logical skills and precise 3D understanding? — 原文提取
  > Models are getting better at robotics quickly, but we found that how capable they are depends heavily on how they are connected to the robot—which of the control methods they used. — 原文提取
- Anthropic Says Claude Fable 5.2 More Than Doubles GPT-6 Astra on a Robot-Control Benchmark · Humanoids Daily · [原站](https://www.humanoidsdaily.com/news/anthropic-claude-fable-5-2-robotics-robodojo) · [主体档案：Humanoids Daily](../entities/labs/Humanoids%20Daily.md) · [本地原件](../../../raw/3784eaf9135ec06b0007869a67bac50890c62e8ec6236bc42a4c591f32bd700c)
  材料版本 `digest-material-3784eaf9135ec06b0007869a67bac50890c62e8ec6236bc42a4c591f32bd700c@2`；获取方式 `http_full_text`。
  > Leading robotics companies are still private.BOT gives you exposure to them. — 原文提取
  > Investing involves risk, including possible loss of principal. Read the prospectus before investing. — 原文提取
- OpenAI disbands robotics team as its general models start running robots · Fortune · [原站](https://fortune.com/2026/11/13/openai-disbands-robotics-team-as-its-general-models-start-running-robots/) · [主体档案：Fortune](../entities/labs/Fortune.md) · [本地原件](../../../raw/ececde0039b3b4186543d9e5dd8a7ea4cb97699c7a95d56858b1ed4f8913a0f4)
  材料版本 `digest-material-ececde0039b3b4186543d9e5dd8a7ea4cb97699c7a95d56858b1ed4f8913a0f4@2`；获取方式 `http_full_text`。
  > OpenAI has disbanded its stand-alone robotics team and reassigned the researchers working there to other parts of the company. The company said the move was an effort to accelerate progress on robotics, not abandon it. — 原文提取
  > OpenAI has disbanded its stand-alone robotics team, moving its researchers onto other teams.The company confirmed the reorganization when asked about it by Fortune. — 原文提取

归属与范围：已对齐 OpenAI（Mark Chen / 团队重组 / 旧金山及 Richmond 数采实验室）与 Anthropic（Claude Plays Robotics / Fable 5.2 RoboDojo Sim / MHS）的公开一手信源，并补充 Mark Chen 实体档案及关键组织关系边；LinkedIn 统计快照与非公开访谈原件已登记缺口。

来源缺口：

- `unavailable`：Model Hardware Standard (MHS) 与 Claude Fable 5.2 原始 System Card：原文详述了 Arco Bast 与 Alek Kemeny 开发的 MHS 硬件调用规范及 Fable 5.2 RoboDojo Sim 评测结果，但未附官方博客或 System Card 直链，需后续按需补抓归档。
- `unavailable`：2026-11-27 OpenAI/Anthropic 官网岗位与 LinkedIn 人员全量快照：原文统计的 OpenAI 38 名在职成员、17 个在招岗位、8 名离职人员、21 份外包操作员履历与 Anthropic 25 名具身背景员工均源于动态 LinkedIn 检索（登录墙阻断）及官网实时招聘页，未归档原始快照。
- `not_disclosed`：管理层访谈及司法文书原件（Dwarkesh Patel 访谈、Caitlin Kalinowski 访谈、OpenAI vs Apple 反诉书）：原文引用 Dario Amodei 2 月访谈、Caitlin Kalinowski 2025 年 6 月访谈及 11 月 27 日 OpenAI 反诉苹果文书，但未提供原始音视频逐字稿或法院文件编号链接。
- `unavailable`：Business Insider 报道全文受付费/反爬门禁阻断（正文字节仅 62 字符）：https://www.businessinsider.com/open-ai-robotics-lab-humanoid-robots-2026-1
- `pending_verification`：实体关系入库跳过 (Jan Leike --affiliated\_with--\> Anthropic)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Caitlin Kalinowski --affiliated\_with--\> OpenAI)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Rami Al-Rfou --affiliated\_with--\> OpenAI)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Anthropic --produces--\> Model Hardware Standard (MHS))：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-68f59e6084c3a6b5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
