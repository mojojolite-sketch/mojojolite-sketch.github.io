---
title: "Close the Loop：Verification是AI加速物理世界的关键"
type: blog_digest
sector: "具身智能"
source: "The Humanoid Hub · Ted Xiao"
published_at: "2026-11-11"
raw_sha256: "7a3afa8d2742aedf6b8d256fa7421d959863e2262c190d77a2592085777a063d"
material_version: "digest-material-7a3afa8d2742aedf6b8d256fa7421d959863e2262c190d77a2592085777a063d@1"
origin_url: "https://humanoidhubconference.com/"
trigger_source: "海外独角兽"
trigger_url: "https://mp.weixin.qq.com/s/q4kNPQ2n6Av88Q9zSzc-nQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
topic_confidence: 0.6749
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "物理闭环 Verifier 与 RLVR 范式", "entity": "Project Prometheus", "mechanism": "针对物理实验高耗时与代理判官 OOD 失效问题，主张在工业交付现场嵌入无损质检等高信度传感器作为防作弊在线 Verifier 闭环训练", "metric_or_tradeoff": "Amdahl 定律下不可加速环节若占 50% 则总体最多提速 2 倍；Dual-Arm Sim 800 次试验仅 11 次成功却误报 213 次完成", "source_url": "https://mp.weixin.qq.com/s/q4kNPQ2n6Av88Q9zSzc-nQ"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "Unitree G1 运控 Sim-to-Real", "entity": "Unitree", "mechanism": "依托 GPU 并行物理仿真配合小型 MLP 策略实现人形机器人在行走与后空翻等敏捷运动控制上的零样本真机迁移", "metric_or_tradeoff": "单张 GPU 仅需训练 15 分钟即可迁移至真机，无需真机采数；但灵巧操作仍受限于示范数据规模", "source_url": "https://mp.weixin.qq.com/s/q4kNPQ2n6Av88Q9zSzc-nQ"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Google RT-1 / RT-2 在机纠错闭环", "entity": "Google DeepMind", "mechanism": "通过遥操作、第一视角视频、数据手套与 UMI 扩充离线预训练数据，并由当前策略上机执行记录干预点与修正动作收集纠错数据", "metric_or_tradeoff": "RT-1 与 RT-2 真机 A/B 评测需动用数十台机器人与数十名外包人员耗时数百小时人工对比", "source_url": "https://mp.weixin.qq.com/s/q4kNPQ2n6Av88Q9zSzc-nQ"}]
---

<a id="digest-7a3afa8d2742aedf"></a>
# Close the Loop：Verification是AI加速物理世界的关键

2026-11-11 · The Humanoid Hub · Ted Xiao · 有来源缺口

[本地原件归档](../../../raw/7a3afa8d2742aedf6b8d256fa7421d959863e2262c190d77a2592085777a063d) · 固定材料版本 `digest-material-7a3afa8d2742aedf6b8d256fa7421d959863e2262c190d77a2592085777a063d@1` · [一手原站](https://humanoidhubconference.com/) · [触发线索（海外独角兽）](https://mp.weixin.qq.com/s/q4kNPQ2n6Av88Q9zSzc-nQ)

### 定义、背景归属与实证边界

- ==物理世界 AI 验证回路（Physical AI Verification Loop）是什么（核心定义）==：将数字端模型推理与物理工程链条中不可压缩的实验测试、产线校验及现场部署数据直接耦合的验证架构，用于突破 Amdahl 定律对实体研发与制造整体加速比的限制。
- 背景与归属：演讲主讲人为 Project Prometheus 创始技术成员 Ted Xiao（[个人主页](https://tedxiao.me/)、[X](https://x.com/xiao_ted)），内容出自 2026-10-16 于旧金山 AWS Builder Loft 举办的 [Humanoid Hub Conference](https://humanoidhubconference.com/) 主题演讲「What Does a Post-AGI Physical World Look Like?」（[The Humanoid Hub](https://www.thehumanoidhub.com/) 亦索引为「After AGI, the Scarce Resource Is Verified Knowledge of the Physical World」）。Ted Xiao 拥有 UC Berkeley 学士与硕士学位（导师为 Claire Tomlin 教授，并创立 Machine Learning at Berkeley），此前在 Google DeepMind 担任 Staff Research Scientist 及 Tech Lead 共 8 年，横跨 Robotics 与 Gemini Multimodal 团队，参与创建 SayCan、RT-1、RT-2 与 Open X-Embodiment。其现任职机构 [Project Prometheus](https://prometheus.co/) 由 Jeff Bezos 与 Vik Bajaj 于 2025 年 11 月联合创立并任联席 CEO，公开报道初始融资 \$6.2B，2026 年 6 月报道完成 \$12B B 轮融资（估值约 \$41B），定位面向航空航天、汽车、计算硬件与先进制造的「通用工程智能（artificial general engineer）」。
- 实证与边界：跨领域实测与行业基准显示，若不可加速的串行环节占工程总时长 50%，其余环节获得无限加速时整体提速上限仍被锁死在 2 倍；快充电池负载与循环测试需超过 1.5 年，新药 Phase III 临床试验周期超过 10 年，Amgen 对 53 项临床前癌症里程碑研究的复现仅成功 6 项（约 11%）；相比之下，Unitree G1 双足运动控制依托单张 GPU 约 15 分钟并行物理仿真训练即可实现行走与后空翻的零样本真机迁移，Periodic Labs 自动化湿实验每日运行约 100 次 X 射线衍射实验（新实验室目标 1,000 次/日）且其 LLM 裁判与 PhD 专家一致率达 77%，但物理实验通量仍较数百万次代码/仿真 rollout 低多个数量级。信息边界方面，公开检索未取得大会官方完整英文逐字稿、原始演讲幻灯片 PDF 与规范 11 位字符 YouTube 视频直链；同时 Project Prometheus 处于隐身运营阶段且无公开产品门户，其在 CAD/CFD 与金属切削等工业客户现场的模型准确率、产线吞吐提速及内部 Verifier 基准指标均未披露。

> 口径与利益披露：演讲代表 Project Prometheus 核心技术成员的工程研判，其核心主张（强调分散在制造现场的专有工况数据与产线验证器的稀缺性）与该公司嵌入物理经济制造流程的业务方向高度一致；该大会演讲本身未披露外部商业赞助，客户现场定量收益因隐身阶段保密而未公开。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_7a3afa8d_fig1.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig2.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig3.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig4.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig5.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig6.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig7.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig8.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig9.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig10.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig11.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig12.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig13.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig14.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig15.webp)
![触发稿配图](assets/auto_web_7a3afa8d_fig16.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

- ==Amdahl 定律与物理商业化双障碍==：即使数据中心内的数字端 AGI（Bits）与具备灵巧操作能力的通用具身机器人（Atoms）同时成功，物理世界的经济产出与技术商业化也无法按比例同步提速。按演讲将 Amdahl 定律应用于「设计—工程—原型试制—量产前测试与认证—产能爬坡—规模化」链条的测算，当未加速的串行环节占总时长 50% 时，整体加速上限仅为 2 倍；按演讲原述口径，实现 10 倍或 100 倍整体加速需要被加速占比 p 分别趋近 99% 与 99.9%。阻碍 p 趋近 100% 的两项根因在于：（1）物理测试周期不可压缩且实验可复现性偏低（1.5 年以上电池循环测试、10 年以上 Phase III 临床试验、Amgen 约 11% 临床前研究复现率）；（2）工业专有隐性知识碎片化沉淀在各家企业内部，缺乏类似软件行业 GitHub 的集中式代码与测试底座。

- ==Post-Training 的能力上限受制于验证器==：在数学证明与代码生成中，Lean 形式化验证与单元测试提供了低成本、确定性的反馈信号，使强化学习可验证奖励（RLVR）能够直接把算力转化为模型能力。物理工程中的验证延迟横跨毫秒级仿真至数十年级实体服役；当优化强度持续提高时，带有偏差的代理验证器会诱发规则投机与奖励劫持（specification gaming / reward hacking），制约物理领域后训练（Post-Training）的扩展上限。

- ==机器人学习路径分叉：仿真运动控制与人类示范操作==：在运动控制与全身控制（Locomotion）方向，GPU 加速的并行物理仿真已经跑通零样本 Sim-to-Real 迁移，例如在单张 GPU 上训练约 15 分钟小型 MLP 策略即可驱动 Unitree G1 完成行走与后空翻。与之对照，Physical Intelligence、Generalist、Dyna 与 Google DeepMind 的灵巧操作任务仍高度依赖高成本人类示范采集（遥操作、第一视角视频、数据手套、UMI）及每个模型检查点发布前数百小时的真机 A/B 评测（如 RT-1 与 RT-2 阶段投入数十名操作员与多台真机）。演讲指出，策略纠错数据应当从当前策略检查点出发进行在线（on-policy）采集，避免复用过时离线示范。

- ==工程研发、自动化实验室与分布外（OOD）衰减==：前沿大模型（Anthropic、OpenAI、Gemini）在数字化 CAD 与工程任务上的表现快速提升，但输出方案在真实产线工程校验中仍常失败，F1 车队也依然受制于风洞实验与 CFD 配额。自动化湿实验正在局部缓解瓶颈：Periodic Labs 每天执行约 100 次 X 射线衍射实验（新实验设施目标 1,000 次/日），并训练出与 PhD 专家一致率达 77% 的 LLM 裁判（LLM judge），但其实验通量仍远低于软件与仿真领域的百万级 rollout；Anthropic 的蛋白结合剂（protein binder）与 CRISPR 研究在实验轮次之间仍面临数周的串行湿实验等待。不同于规则完全确定且验证成本近零的 AlphaGo Zero 围棋环境，基于有限历史物理观测训练的 Learned Value Function 或代理验证器，在面对分布外（OOD）新型设计时准确率会明显下滑。

- ==三项优先研究方向与现场嵌入式部署==：Ted Xiao 将未来研究与工程落地归纳为三个方向：（1）构建锚定真实生产标准（超越学术基准）的领域验证器与 RL 环境；（2）在真实运行工况下审计验证器的可靠性边界；（3）通过实验设计高效分配稀缺物理测试，并在验证有效的区段内结合合成仿真。结合过去 1.5 年的实践观察，其团队主张把软件与 AI 工程师直接嵌入物理工作流（如金属切削车间现场），采集稀缺且分散的部署数据以迭代校准验证器，取代全离线训练后再交付的模式。

### 横向对比

| 技术领域 / 路径 | 代表机构或系统 | 验证延迟与通量特征 | 数据与知识载体 | 核心制约因素 |
| :--- | :--- | :--- | :--- | :--- |
| 数学与代码 RLVR | Lean、单元测试 | 毫秒级，可支撑百万级 rollout | 集中化公开及企业代码库（如 GitHub） | 验证器高度确定，算力可直接转化为能力 |
| 机器人运动控制（Locomotion） | Unitree G1 + GPU 并行仿真 | 单 GPU 约 15 分钟训练小型 MLP 并零样本迁移 | 并行物理仿真合成轨迹 | 刚体动力学仿真保真度相对充分，已跨过早期数据门槛 |
| 灵巧操作（Manipulation） | Physical Intelligence、Generalist、Dyna、Google DeepMind（RT-1 / RT-2） | 单检查点发布前需数百小时真机 A/B 评测 | 遥操作、egocentric 视频、数据手套、UMI、on-policy 纠错 | 接触物理仿真保真度不足，依赖高成本人工示范 |
| 自动化科学湿实验 | Periodic Labs、Anthropic（蛋白 / CRISPR） | 每日约 100 次衍射（目标 1,000 次/日），湿实验轮次跨数周 | LLM judge（与 PhD 一致率 77%）、历史实验记录 | 物理通量较数字仿真低多个数量级，OOD 新设计验证退化 |
| 工业工程与制造现场 | F1 风洞/CFD、Project Prometheus（金属切削等） | 测试配额受限，电池与医药类周期跨 1.5 年至 10 年以上 | 跨企业分散的专有隐性知识 | 缺乏公开产线校验基准，离线模型面对 OOD 工况易失效 |

### 观点

- ==观点==：本工作台推断，后 AGI 阶段物理世界 AI 的竞争壁垒集中在领域专属验证器（Verifier）与产线现场反馈回路的构建密度，单纯扩大模型参数或数字端推理能力难以绕开 Amdahl 定律设定的商业化上限；短期内，将工程团队嵌入高价值制造现场以沉淀私有工况数据与验收标准的路径（如 Project Prometheus 主张的车间嵌入式迭代），较依赖学术基准或纯离线合成训练的通用模型更具工程护城河，但其跨行业可复制性与单位经济效益仍待隐身期结束后的产线实测数据披露来检验。

---

## 原文摘录与一手信源存证

> 按 Amdahl 定律，如果一半时间花在无法加速的环节，其余工作再快，总耗时也最多减半。
> — 原文摘录，文字段落 1；证据 `digest-material-7a3afa8d2742aedf6b8d256fa7421d959863e2262c190d77a2592085777a063d-excerpt-1@2`

> Verification 决定模型 post-training 的上限。
> — 原文摘录，文字段落 2；证据 `digest-material-7a3afa8d2742aedf6b8d256fa7421d959863e2262c190d77a2592085777a063d-excerpt-2@2`

一手材料：

- What Does a Post-AGI Physical World Look Like? (Humanoid Hub Conference Keynote) · The Humanoid Hub · Ted Xiao · [原站](https://humanoidhubconference.com/) · [主体档案：Project Prometheus](../entities/companies/Project%20Prometheus.md) / [主体档案：The Humanoid Hub](../entities/labs/The%20Humanoid%20Hub.md) / [主体档案：Ted Xiao](../entities/people/Ted%20Xiao.md) · [本地原件](../../../raw/c3102da5ef493933671e3486a699fd6b6579eeaf38be8d4c3fcbdbfa424d5225)
  材料版本 `digest-material-c3102da5ef493933671e3486a699fd6b6579eeaf38be8d4c3fcbdbfa424d5225@1`；获取方式 `web_search_verified_primary`。
  > (a) Post-AGI Physical Bottleneck & Amdahl's Law: - Even if digital AGI ("Bits", data-center "country of geniuses") and general-purpose embodied robotics ("Atoms", dexterous manipulation) both achieve full success, physical-world prosperity and technology commercialization will not automatically accelerate proportionally. — 原文提取
  > (b) Verification as the Upper Bound of Post-Training: - In math and coding, deterministic verifiers (e.g., Lean formal proof verification, unit tests) let RLVR optimize models cheaply with compute. — 原文提取

归属与范围：已穿透至 Ted Xiao 在 Humanoid Hub Conference（San Francisco, 2026-10-16）的一手演讲档案（thehumanoidhub.com / humanoidhubconference.com / tedxiao.me）与 Project Prometheus 背景，中文编译公号「海外独角兽」（编译：Haozhen）降级为 trigger\_source。

来源缺口：

- `unavailable`：公开搜索返回的重定向链路未直接露出规范 11 位字符 YouTube 视频 ID（watch?v=），且未取得大会官方完整英文逐字稿与原始演讲幻灯片 PDF；已绑定大会官网 humanoidhubconference.com 与 thehumanoidhub.com 及演讲者主页 tedxiao.me。 [线索](https://humanoidhubconference.com/)
- `not_disclosed`：Project Prometheus 处于隐身运营阶段且未设公开产品门户，未披露其在 CAD/CFD、金属切削等工业客户现场的模型准确率、产线吞吐提速及内部 Verifier 基准指标。 [线索](https://prometheus.co/)

[返回赛道总览](../赛道总览.md#digest-7a3afa8d2742aedf) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
