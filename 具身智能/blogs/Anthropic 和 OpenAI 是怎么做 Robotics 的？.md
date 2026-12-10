---
title: "Anthropic 和 OpenAI 是怎么做 Robotics 的？"
type: blog_digest
sector: "具身智能"
source: "Anthropic · Fortune · Humanoids Daily（附海外独角兽领英一手盘点）"
published_at: "2026-12-03"
raw_sha256: "68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c"
material_version: "digest-material-68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c@1"
origin_url: "https://www.anthropic.com/research/claude-plays-robotics"
trigger_source: "海外独角兽"
trigger_url: "https://mp.weixin.qq.com/s/K7bBLTtdsvVmSkBCYAHfjw"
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
# Anthropic 和 OpenAI 是怎么做 Robotics 的？

2026-12-03 · Anthropic · Fortune · Humanoids Daily（附海外独角兽领英一手盘点） · 有来源缺口

[本地原件归档](../../../raw/68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c) · 固定材料版本 `digest-material-68f59e6084c3a6b5442a09a80dd60a9a7a716b6939a0af0cc19f4f394a7e932c@1` · [一手原站](https://www.anthropic.com/research/claude-plays-robotics) · [触发线索（海外独角兽）](https://mp.weixin.qq.com/s/K7bBLTtdsvVmSkBCYAHfjw)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==OpenAI 与 Anthropic 具身智能路线分化（全栈软硬一体 vs 通用接口与环境闭环）是什么（核心定义）==：两大前沿实验室均押注以通用大语言模型（LLM）直接驱动物理世界操作，但呈现截然不同的工程与商业边界——OpenAI 走类 Tesla Optimus 路线，自建电机、执行器与灵巧手硬件并规模化重资产采集真机遥操作数据，于 2026 年 11 月中旬将独立机器人团队并入核心基模主研究团队以图软硬协同；Anthropic 走轻资产通用底座与生态连接路线，将具身人才编入 Claude 预训练与 Computer Use 团队，借 Model Hardware Standard（MHS）调用客户存量实验及工业设备，并以仿真闭环评测驱动模型演进。
- 背景与归属：核心实证综合自海外独角兽（Haozhen、Siqi）截至 2026 年 11 月 27 日对两家公司官网招聘、LinkedIn 履历与 X 公开帖的统计盘点，以及 Anthropic《Claude Plays Robotics》研究博客、Humanoids Daily 对 Fable 5.2 在 RoboDojo Sim 评测的报道、Fortune 对 OpenAI 11 月组织重组的报道和 Business Insider 对 OpenAI 旧金山数采实验室的调查。该盘点依托公开滞后的人事与招聘信号推演战略，实际内部研发进度与保密项目可能超前于公开履历。
- 核心实证与边界：OpenAI 方面，公开可查在职机器人相关成员 38 名（今年新增或转全职 26 人中硬件 5 人、研究 3 人；官网在招 17 个岗位含 5 个电机或执行器岗），但同期已有至少 8 名相关成员（含 3 名团队负责人）离职；旧金山实验室约 100 名采集员（跨部门合计逾 200 名操作员），由 Apex Systems 招聘三班倒作业，早中班时薪 \$24、夜班 \$27（每周 40 小时折算年薪约 \$5 万，相当于官网工程师及工程经理年基本薪酬的 10% 至 25%）。Anthropic 方面，至少拥有 25 名具身背景员工且今年直接加入 9 名研究者（公开去向 4 人进入 Claude 预训练），在 RoboDojo Sim 上 Fable 5.2 平均任务得分达到 64.9%（显著高于 Fable 5.1 的 27.6%），但官网目前仅 5 个硬件相关岗位且其中 4 个服务于算力与数据中心，无专职真机数采或本体制造岗。

> 口径与利益披露：人员数量、离职名单与岗位分布统计截至 2026 年 11 月 27 日，受限于 LinkedIn 更新滞后与未公开隐秘团队；64.9% 对比 27.6% 仅代表 RoboDojo Sim 双臂仿真基准得分，不直接等同真机产线零样本可靠性。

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

### 核心机制与关键数据

#### 1. 终局目标与商业切入点分歧

- OpenAI（数据中心先行 + 个人机器人终局）：Sam Altman 于 9 月提出让机器人率先建设数据中心（“build data centers or even build more robots”），长期愿景为人人拥有一台个人机器人（personal robot）；首席研究官 Mark Chen 在 7 月 ICML 亦把加速数据中心与 AI 基建列为核心用例，目标 2027 年完成自研人形机器人首次公开演示。组织上已参照工业机器人标准配置合规与财务法务中后台（2025 年 12 月从 Meta 引入消费硬件与机器人财务负责人 Andrew Girgis，2026 年 10 月从 Apple 引入 Robotics Legal 负责人 Natasha C.，并由 Taylor Knaack 与 Daniel Longoria 负责硬件与电气计算板招聘）。
- Anthropic（招股书明示潜市 + 存量设备通用控制）：11 月递交的招股书将机器人、先进制造与物流列为 Claude 潜在市场，目前在伦敦及面向物理 AI 初创企业招募应用与客户工程师，聚焦两条路径：一是把机器人作为检验 Claude 控制能力的基准（Claude Plays Robotics 与 Fable 5.2）；二是依托由 HHMI 博士后 Arco Bast 与 Anthropic 的 Alek Kemeny 共同推进的 Model Hardware Standard（MHS）统一驱动接口，让 Claude 直接操作实验室现有显微镜、机械臂、移液工作站及半导体、航空航天制造设备。

#### 2. 组织演进、人才流动与领导层结构

- OpenAI 的三次转向与高层震荡：2020 年团队曾在机械手单手还原魔方后因训练数据匮乏撤掉项目（负责人 Wojciech Zaremba 于 2021 年 6 月坦言其他富数据领域更具优势）；2024 年 2 月与 Brett Adcock 的 Figure 合作重启，8 月引入 Waymo 背景的 Rami Al-Rfou 组建 8 人机器人 ML 小组；2025 年 2 月合作终止后，由 Aditya Ramesh 带领的 world simulation 项目逐步演变为内部机器人团队，5 月 Sam Altman 明确模型与硬件协同设计；2026 年 11 月中旬因发现 GPT-6 Astra（GPT-Astra）已能直接完成部分机器人任务（据 Scott Cory 与 Michelle Fradin 披露），团队并入 Mark Chen 统筹的主研究团队。然而今年已有 8 人离职：1 月 Rami Al-Rfou 回 Google 任 Principal Scientist、3 月硬件负责人 Caitlin Kalinowski 辞职（8 月曾传加入 Anthropic，现 LinkedIn 标明为创业公司顾问）、8 月运营与供应链负责人 Morgan Teachworth 离职，另有硬件与产品成员 Ethan Stark（6 月）、Ashley Kemper（9 月）、Kevin Kemper（10 月）、Dylan Moore（9 月岗位取消）离开，以及参与 Omni 模型训练的王若宸离职回国加入任少卿创业公司。
- Anthropic 的预训练融入与并购策略：7 月由 Jan Leike 从 Alignment 转向牵头机器人项目，但公司更早就将具身研究者嵌入 Claude 主干，例如今年引入的 Carlos Florensa（前 Covariant 与 OpenAI，负责视觉预训练）、Sedrick Keh（前丰田研究院，加入 Claude 预训练）、Alexander Sax（前 Meta SAM 3D Objects，加入预训练）以及 Andrej Karpathy（以 Claude 加速预训练研究）。同时于 2 月收购桌面操作助手 Vy 团队 Vercept（Kiana Ehsani、Luca Weihs、Ross Girshick）与 Runhouse；Dario Amodei 在 2 月 Dwarkesh Patel 访谈中提出经由 Computer Use（控制电脑屏幕）与多环境训练向机器人操作泛化的假说。此外，7 月媒体披露 Anthropic 春季曾与 Physical Intelligence 进行初步收购谈判但未推进。

#### 3. 仿真定位、自研硬件栈与遥操作工厂对比

| 维度 | OpenAI Robotics | Anthropic |
| --- | --- | --- |
| 仿真核心用途 | 服务 Sim-to-Real 动作迁移与硬件选型（例如前硬件负责人 Caitlin Kalinowski 6 月与 Maryanna Saenko 访谈强调减少真机试错；11 月工程师 Grace Lam 展示用 Codex 搭建仿真做有限元分析；控制系统岗要求强化学习策略在模拟器与真机间调试） | 作为通用模型物理能力的闭环评测场（类似 Bio 路线），重点评估跨代模型控制增益（如前 Google Brax 开发者 Daniel Freeman 与 Shmuel Berman 在 MuJoCo 模拟宇树 Go2：Opus 4.6 直接发关节指令可站立平衡但无法起身，转而写奖励规则训练小模型起身；Fei Xia 称 Fable 5.2 在 RoboDojo Sim 胜过 Gemini Robotics-ER 等专用模型代表通用模型优势） |
| 本体与核心器件 | 自研五指灵巧手、电机与关节执行器并筹备电机小批量试制及实验室与代工厂同标准电路板验收（引入 Tesla Optimus 灵巧手负责人 Michael Leddy 与结构工程师 Niharika Shukla，Meta 执行器工程师 David Kurniawan、工程管理者 Jeff Lai，Foundation 执行器工程师 Sina Allen 与 Matt Balisky；且与 Apple 于 11 月 27 日因挖角与供应链限制产生反诉纠纷） | 暂不制造机器人本体或核心零部件；5 个含 hardware/silicon/mechanical 字样在招岗中 4 个面向算力数据中心，1 个负责硬件采购合同 |
| 训练数据获取 | 重资产自建加外包并重：旧金山实验室约 100 名操作员用 3D 打印 GELLO 控制器（论文作者 Xingyu Lin 于 2024 年 8 月加入）遥操作 Franka 机械臂，三班倒按 good hours 考核叠衣物、烤面包机放面包等任务，由 JV Hong 与数据采集 PM 盯吞吐与良率，并于 3 月在加州 Richmond 租下 20 万平方英尺工业仓库 | 暂无专职真机遥操作数采岗位，核心押注多环境预训练、Computer Use 迁移与 MHS 接驳真实仪器获取交互反馈 |

- 创业公司生态位与竞争边界（原文框架推演）：若一年后通用 API 趋同，独立机器人创业公司仍有三类切口与两重重做成本考验。三类可售产品包括：一、通用灵巧手与高精度硬件（如 Wuji）；二、与硬件深度耦合的高频底层控制小脑 System 1（如 Sunday）；三、大模型难以低成本自建的物理接触精细操作数据与闭环评测环境（如芯片与机器人 RL 环境商，但面临客户集中度与巨头自建天花板）。而跨客户部署时，无论是类 LLM 时代的现场集成 FDE（将随 MHS 与软件复用增强而减弱），还是深耕高节拍工厂工位抑或容错率极低的家庭场景，创业公司均需权衡避免在通用能力上与基模实验室正面烧钱的同时防止过度定制化沦为未来升级包袱。
- 本工作台核查认为，OpenAI 在旧金山实验室采集叠衣服等家务动作与其高管宣称的“优先建造数据中心”存在表观错位，除为积累跨形态基础操作元技能外，亦反映其内部仍在通用家庭交互与工业刚性落地之间探索最小可行闭环；而 Anthropic 通过 MHS 切入高价值实验室仪器与半导体产线，短期避开了人形本体制造与重度遥操作人力管理，将竞争拉回自己最擅长的模型评测与工具生态战。

### 核心观点

- ==观点==：（海外独角兽及本工作台核查）OpenAI 与 Anthropic 的战略分水岭在于“全栈重资产控制物理闭环”与“轻资产接口抽象控制存量设备”——OpenAI 赌的是基模团队吸收机器人组后通过自研灵巧手、执行器与十万小时级遥操作产线解决长尾物理耦合；Anthropic 赌的是将具身研究化作预训练与 Computer Use 的多环境延伸，用 MHS 标准与仿真评测让前沿模型像调用软件一样接管既有硬件，两者将在 2027 年真机演示与实验室规模部署中迎来首轮交叉验证。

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
- `unverified_claim`：实体关系入库跳过 (Jan Leike --affiliated\_with--\> Anthropic)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Caitlin Kalinowski --affiliated\_with--\> OpenAI)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Rami Al-Rfou --affiliated\_with--\> OpenAI)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Anthropic --produces--\> Model Hardware Standard (MHS))：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）

[返回赛道总览](../赛道总览.md#digest-68f59e6084c3a6b5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
