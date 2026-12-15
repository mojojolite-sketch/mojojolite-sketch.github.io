---
title: "机器人接管酒店洗衣！双脑协同+RSI，顶级Astra驾驶员来了"
type: blog_digest
sector: "具身智能"
source: "大晓机器人 (ACE Robotics) · Mundo与官方通稿"
published_at: "2026-11-11"
raw_sha256: "efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595"
material_version: "digest-material-efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595@1"
origin_url: "https://huggingface.co/blog/Luo-Yihang/mundo-world-model"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/fD4uYivyvjH3BJKCKUj_KQ"
user_comments: "我怎么不相信呢？ 一个国内新出来的机器人团队，就把world lab + 光轮 + Dyna的活都干了然后还跑通了？"
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
secondary_topics: ["工业落地与商业模式"]
topic_confidence: 0.4533
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "GPT-6 Astra + ACE-Brain-0.6 + BotAgent", "entity": "大晓机器人（ACE Robotics）", "mechanism": "云端GPT-6 Astra慢脑做长程推理与失败复盘，蒸馏固化为本地ACE-Brain-0.6(Qwen3.5-9B微调)与BotAgent(53原子动作)快脑执行。", "metric_or_tradeoff": "单步原子动作探索从30分15秒编译降至18.648秒，但烘干机取衣170至210秒且牛仔裤平均残留率达32%。", "source_url": "https://mp.weixin.qq.com/s/fD4uYivyvjH3BJKCKUj_KQ"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Mundo Scene Program", "entity": "大晓机器人（ACE Robotics）", "mechanism": "输入1至12张实拍图重建粗点云并由VLM生成结构化场景代码，调用MuJoCo刚体引擎解算碰撞并用条件扩散渲染视觉。", "metric_or_tradeoff": "低成本冷启动走廊导航与开关门，但VLM启发式猜摩擦系数无法建模湿重缠绕织物的柔性接触力学。", "source_url": "https://mp.weixin.qq.com/s/fD4uYivyvjH3BJKCKUj_KQ"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "物理真机RSI闭环", "entity": "大晓机器人（ACE Robotics）", "mechanism": "真机连续运行通过把掏出衣物抖落塞回滚筒实现自复位，由云端GPT-Astra复盘录像日志迭代80个技能版本。", "metric_or_tradeoff": "57小时跑165轮（约20.7分钟/轮），牛仔裤平均残留率从48%降至32%，远未达商用无人值守要求。", "source_url": "https://mp.weixin.qq.com/s/fD4uYivyvjH3BJKCKUj_KQ"}]
---

<a id="digest-efe724a47e704a8d"></a>
# 机器人接管酒店洗衣！双脑协同+RSI，顶级Astra驾驶员来了

2026-11-11 · 大晓机器人 (ACE Robotics) · Mundo与官方通稿 · 有来源缺口

[本地原件归档](../../../raw/efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595) · 固定材料版本 `digest-material-efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595@1` · [一手原站](https://huggingface.co/blog/Luo-Yihang/mundo-world-model) · [触发线索（量子位）](https://mp.weixin.qq.com/s/fD4uYivyvjH3BJKCKUj_KQ)

> [!IMPORTANT]
> 用户关注点（TG）：我怎么不相信呢？ 一个国内新出来的机器人团队，就把world lab + 光轮 + Dyna的活都干了然后还跑通了？

## 针对性追查与回应

### 定义、背景归属与实证边界

- ==大晓机器人“晓新”酒店洗衣方案与 Mundo 是什么（定义）==：大晓机器人（ACE Robotics）披露的酒店洗衣“晓新”方案，是面向连锁酒店住客自助洗衣房跑腿流程的双脑分层系统，由云端冻结大模型 GPT-6 Astra 配合 BotAgent 分层技能图谱及 ACE-Brain-0.6 负责任务编排与物理递归自改进（RSI），结合仅输入 1 至 12 张稀疏照片构建刚体/铰接体 MuJoCo 代理场景的 Mundo 定制世界模型做冷启动，目前跑通洗衣篮取送与滚筒开关取放，尚未覆盖布草展平折叠、材料物理标定与一镜到底长程无人值守验证。
- 背景与归属：大晓机器人（ACE Robotics，SenseTime Embodied AI Spin-off，官网 https://www.acerobotics.com/ ）于 2025年7月从商汤科技（SenseTime，00020.HK）“1+X”战略重组中独立分拆，主打“环境先行（ACE, Environment-First）”具身智能路线；董事长王晓刚（Xiaogang Wang）为商汤科技 Co-founder、Executive Director、首席科学家及香港中文大学 CUHK MMLab 教授，首席科学家陶大程（Dacheng Tao）为 Australian Academy of Science（澳大利亚科学院）Fellow、新加坡南洋理工大学 NTU S-Lab Distinguished University Professor 及前京东探索研究院（JD Explore Academy）首任院长；2026年2月完成蚂蚁集团（Ant Group）领投的天使轮（Angel Round，Qiming Venture Partners 启明创投、Legend Capital 联想创投、Hony Capital 弘毅投资、上海交大菡源资产、SenseTime Guoxiang Capital 商汤国香资本跟投），2026年6月完成 Angel+ Round（Geely Capital 吉利资本、上海科创基金、临港科创种子基金、Fortune Capital 达晨财智、SCGC 深创投、MetaX 沐曦股份、Fosun RZ Capital 复星锐正参投），累计融资达数亿美元级。核心开源技术底座 Mundo: Customized World Model（2026年10月）由南洋理工大学 MMLab@NTU（S-Lab）研究团队（Yihang Luo、Zunnan Xu、Shangchen Zhou、Yushi Lan、Kang Liao、Chen Change Loy）联合 ACE Robotics 发布（[技术博客](https://huggingface.co/blog/Luo-Yihang/mundo-world-model) / [项目页](https://mundo-world-model.github.io/) / [GitHub](https://github.com/Luo-Yihang/Mundo)）。参照体系一手基准来自 [Dyna-2.1: A Physical Agent for End-to-End Workflows](https://www.dyna.co/dyna-2.1)（Dyna Robotics，2026-09-29）、[World Labs Atlas 官方技术博客](https://www.worldlabs.ai/blog/atlas-generate-and-interact-with-worlds)（Fei-Fei Li、Justin Johnson、Christoph Lassner、Ben Mildenhall 联合创立，2026-09-01）以及 [光轮智能 Lightwheel 一手架构档案](https://lightwheel.ai/)（谢晨 Chen Xie 创立，2026年5月蚂蚁集团领投后估值超 20 亿美元）。
- 实证与边界：已披露量化实证包括三项：1）云端 GPT-6 Astra 首次在线探索单一新原子操作耗时 30 分 15.64 秒（1,815.64 秒），固化为本地可复用技能后该单原子子技能执行降至 18.648 秒（约 97 倍加速，延迟下降超 98%）；2）BotAgent 分层技能图谱覆盖 53 个原子操作原语、14 个语义阶段与 200 余条组合序列；3）烘干机取衣物理 RSI 经 57 小时、165 轮真机自复位试验（含复位与云端诊断平均每轮约 20.7 分钟），迭代 37 条改进假设与约 80 个参数版本后，单次取衣耗时稳定在 170–210 秒，牛仔裤与洗衣网袋等缠绕重物的滚筒平均残留率从 48% 降至 32%（单次最优样本为 19%，按均值口径仍有近三分之一衣物滞留筒内）。商业与验证边界同样明确：2026-11-10 方案仅通过科技日报（Science and Technology Daily）、财经网（Caijing）、品玩（PingWest）、雷锋网（Leiphone）等媒体通稿与专访披露，未公开 arXiv 技术报告、数据集代码或一镜到底无剪辑连续长视频（官方素材仅含 4 段 400x225 至 506x285 分辨率局部剪辑 GIF 动图），且未披露住客洗衣单笔端到端总周转耗时、每小时吞吐量（UPH）、连续多小时无人干预平均无故障时间（MTBF）、工业湿重床单被套拆解及任何衣物展平折叠良率。

> 口径与利益披露：大晓机器人 2026-11-10 酒店洗衣披露属于企业媒体通稿与专访宣传口径，董事长王晓刚在专访中明确表示选择酒店洗衣“也有一部分秀肌肉的考量”，并同步面向 B2B 即时零售前置仓客户推介轮式双臂 W1“晓满”方案；蚂蚁集团同时领投大晓机器人 2026年2月天使轮与光轮智能 2026年5月融资；World Labs、光轮智能与 Dyna-2.1 的一手资料均源于各公司官方产品与研究发布。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · f56a27f6-0302-4b41-a30b-b0e52e983175.png](assets/auto_web_efe724a4_fig1.webp)
![触发稿配图](assets/auto_web_efe724a4_fig2.webp)
<!-- primary-visual-gallery:end -->

### 一、机制与关键数据

#### 1. Mundo 定制世界模型与大晓具身基座栈

- Mundo 稀疏照片冷启动流水线（2026年10月）：接收目标室内场景（酒店走廊、电梯厅、自助洗衣房）的 1 至 12 张稀疏实景照片，先通过前馈（Feed-forward）三维几何重建生成粗粒度点云与网格结构代理；随后由视觉-语言模型代理（VLM Agent）编写并迭代编辑可执行的“场景程序（Scene Program）”，显式设定物体包围几何、门与家电盖板的铰链/滑轨运动学关节，以及启发式推断的质量、静摩擦与动摩擦系数；接着在开源物理引擎 MuJoCo 中执行刚体与铰接体碰撞动力学仿真，再由条件视频扩散渲染器生成与 MuJoCo 状态轨迹对齐的视觉观测，用于机器人入场前的导航、穿门及刚性/铰接体操作 Real-to-Sim 冷启动。该管线在 MuJoCo 中仅处理刚体与铰接体碰撞，不使用可微布料或柔性体 FEM/XPBD 求解器。
- Kairos 与 ACE-Brain-0.6：大晓机器人于 2026年6月发布悔改感知原生世界-动作模型栈 Kairos（arXiv:2606.16533）及 Kairos 3.0 服务架构（arXiv:2605.11381，作者含 Fei Wang、陶大程、王晓刚）；视觉-空间定位基座模型 ACE-Brain-0.6 基于 Qwen3.5-9B，在约 150 万（1.5M）条空间感知与可供性定位样本上进行监督微调（SFT）。

#### 2. 酒店洗衣“晓新”工作流与 GPT-6 Astra 物理 RSI

- 实际任务边界与商用布草处理的区分：“晓新”方案以连锁中高端酒店（如亚朵 Atour）住客自助洗衣房为样板场景，机器人从走廊导航出发，在客房门口拾取刚性塑料洗衣篮，乘电梯进入自助洗衣房，打开前置式准商用洗烘一体机或烘干机门，在洗衣篮与滚筒间推拉取放衣物并按动面板按键，最后将未折叠的干衣整篮送回客房门口。全流程未执行且未披露衣物或毛巾展平、找角、抖平、折叠、按尺寸分拣、货架码放及工业隧道式洗衣机湿重床单被套拆解。
- BotAgent Hierarchical Skill Graph（分层技能图谱）：将上述住客洗衣跑腿管线拆解为 53 个原子操作原语、14 个语义阶段与 200 余条组合执行序列，内置基于规则与 VLM 的异常分支（如通道避让行人、物品掉落重抓）。
- 冻结云端模型 + 技能固化 + 物理 RSI：方案调用 OpenAI 于 2026年9月发布的云端通用多模态旗舰模型 GPT-6 Astra（该学术范式与清华及腾讯混元的 RoboDawn arXiv:2609.22966、中科院自动化所 CASIA 与清华的 PhysEvo “Astra Can Act, Let It” arXiv:2610.08995 同源，后者在 42 个 RoboDojo 任务及 AgileX PiPER 机械臂上验证了冻结云端 GPT-6 Astra + Harness + 技能库 + 物理 RSI）。在“晓新”实测中，首次通过云端 GPT-6 Astra 在线推理探索一项新原子操作耗时 30 分 15.64 秒（1,815.64 秒），将其编译固化为本地可复用具身技能后，同一单原子子技能耗时降至 18.648 秒（约 97 倍加速，延迟降幅超 98%）；该对比口径针对单一原子子技能，对应完整端到端流程尚无公开总耗时数据。在核心难点“烘干机取衣（Dryer Unloading）”上，团队开展 57 小时真机自复位试验（取出衣物后抖回滚筒复位），共跑完 165 轮（平均每轮墙钟耗时约 20.7 分钟）；云端 GPT-6 Astra 审看视频与日志后提出 37 条修改假设（例如抬高末端执行器抽拉轨迹高度、调节指尖倾角），迭代约 80 个参数版本后，单次烘干机取衣耗时稳定在 170–210 秒（约 2.8–3.5 分钟），缠绕牛仔裤及洗衣网袋的滚筒平均残留率由 48% 降至 32%（单次最优样本达到 19%）。

#### 3. 参照体系一手尺度：World Labs、光轮智能与 Dyna-2.1

- [World Labs（Marble 与 Atlas）](https://www.worldlabs.ai/blog/atlas-generate-and-interact-with-worlds)：2025年末发布 Marble，支持从单图、多图或文本生成持久化可漫游三维世界，导出 3DGS 视觉表征及可转 OpenUSD 的低面数 GLB 三角碰撞网格接入 NVIDIA Isaac Sim 或 MuJoCo；2026-09-01 发布旗舰空间智能基座模型 Atlas，采用原生全模态自回归修正流扩散 Transformer，在 1440p 分辨率下联合建模时空，实现显式 3D 相机位姿控制与长轨迹几何一致性。World Labs 专攻三维空间几何与视图合成，刻意将接触密集的刚体与柔性体动力学求解（摩擦锥、布料自碰撞、执行器阻抗）留给专用物理引擎，不以 VLM 参数猜测代替物理标定。
- [光轮智能（Lightwheel）](https://lightwheel.ai/)：作为 Linux 基金会开源 GPU 物理引擎 Newton（NVIDIA、Google DeepMind、Disney Research 联合发起）技术指导委员会（TSC）唯一中国企业，并与 NVIDIA 共建 Isaac Lab-Arena 与 RoboFinals 真实-仿真-真实评测基准，其护城河落在“Measure → Solve → Generate”闭环：通过自动化材料测量台实测真实物体的杨氏模量、弯曲刚度、静/动摩擦系数与阻尼；在支持 Newton / XPBD / FEM / IPC 级自碰撞的 GPU 并行多物理场求解器中模拟衣物缠绕、布料折痕与柔性线缆；最终输出 OpenUSD SimReady 资产与合成轨迹，在刚体、铰接体与柔性体任务上实现低于 5% 的 Sim-to-Real 迁移差距。
- [Dyna-2.1 与 Taku（Dyna Robotics）](https://www.dyna.co/dyna-2.1)：2026-09-29 发布 Full Stack Physical Agent（全栈物理代理）Dyna-2.1 及半人形轮式双臂机器人 Taku（四轮全向转向底盘、可折叠下肢覆盖高低工位、7 自由度低减速比行星执行器双臂），公开了 1 小时一镜到底无剪辑酒店布草间自主作业完整实录，包含约 79 步串行子任务与 13 个非线性决策点（在折叠毛巾过程中动态监控多台洗烘设备完工并中断切换去卸载烘干机、展平折叠并跨高低层货架码放）。架构分为三层：1）在 NVIDIA Isaac Lab 中并行训练数千台虚拟 Taku 的 100 Hz 仿真强化学习全身控制器（Whole-Body Controller），强制采用 Overdamped（过阻尼）无振荡增益以防止微小的策略误差在行为克隆中放大；2）基于 100 万小时人类视频混合机队数据预训练的改进版 Dyna-2 世界动作模型（人类视频零样本预训练使固定工位客户验收测试通过率从 Dyna-1 的 46% 跃升至 87%，新客户站点最快 3 天达到产线部署标准）；3）维护文本长程记忆（Long-term Memory）的 VLM Orchestrator（工作流编排器）。三层通过 Unified Robot Representation（URR，统一机器人表征，描述手腕、肘部、胸部与底盘足迹的任务空间位姿）贯彻“Cheapest Data That Teaches”原则，打通人类第一视角视频（含 Egocentric-100K）、遥操作、UMI 手持夹爪与历史多代硬件数据。Dyna Robotics 指出，79 步长程工作流若单步成功率仅 95.0% 则几乎不可能无人干预完成，必须通过逐步恢复技能与向 99.99% 单步可靠性逼近才能交付“整班员工”级角色。

### 横向对比

| 维度 | 大晓机器人“晓新”+ Mundo（2026-10 / 11） | World Labs Marble / Atlas（2025 / 2026-09） | 光轮智能 Lightwheel（2025–2026） | Dyna-2.1 / Taku（2026-09） |
| :--- | :--- | :--- | :--- | :--- |
| 核心定位与任务范围 | 酒店住客自助洗衣篮取送、电梯通行、洗烘开关门与按键（未含展平折叠） | 持久化 3D 空间几何与长轨迹一致视图生成（专注空间智能底座） | 真实材料标定、GPU 多物理场柔性体仿真与 SimReady 数据资产 | 商用酒店布草间 1 小时全栈端到端自主作业（含装卸、中断调度、展平折叠与码放） |
| 物理与仿真机制 | 1–12 张稀疏照片 + VLM 场景程序猜测参数 + MuJoCo 刚体/铰接体 + 视频扩散渲染 | 3DGS + 可转 OpenUSD 的低面数 GLB 碰撞网格 + 1440p 时空扩散 Transformer | Measure 实测物理参数 + Newton / XPBD / FEM / IPC 柔性体与自碰撞求解 | NVIDIA Isaac Lab 并行 RL 全身控制（100 Hz 过阻尼无振荡）+ 域随机化 |
| 模型与数据路径 | 冻结云端 GPT-6 Astra + BotAgent（53 原语/14 阶段/200+ 序列）+ 真机 RSI | 单图/多图/文本输入，显式 3D 相机控制，物理动力学交由外部引擎 | OpenUSD SimReady 资产与合成轨迹（Sim-to-Real 迁移差距低于 5%） | URR 统一表征 + 100 万小时人类视频预训练 Dyna-2 + 带长程文本记忆 VLM 编排器 |
| 实证交付状态 | 媒体通稿与 4 段局部 GIF 动图；单原子技能 30m15.64s 降至 18.648s；取衣 170–210s 且均值残留 32%（最优 19%） | 开放空间模型与 GLB/OpenUSD 导出，明确划界不直接求解接触物理 | 与 NVIDIA 共建 Isaac Lab-Arena 与 RoboFinals，面向高保真柔性体与接触操作 | 公开 1 小时一镜到底无剪辑全流程视频；涵盖 79 步与 13 个决策点；固定折叠站最快 3 天上线 |

### 观点

- ==观点==：本工作台推断，大晓机器人“晓新”方案并未在同一技术栈内复刻并打通 World Labs 的高保真三维空间基座、光轮智能的标定级柔性体物理仿真与 Dyna-2.1 的小时级商业布草闭环，而是以“稀疏照片重建加 MuJoCo 刚体冷启动（Mundo）”与“云端 GPT-6 Astra 驱动技能编排及单阶段物理 RSI”组合出了酒店住客自助洗衣篮取送跑腿原型。该组合在刚性篮具搬运、开关门与按键环节具备可演示性，但距离商业化无人洗衣交付仍隔着三项硬约束：其一，Mundo 用 VLM 启发式猜测与刚体 MuJoCo 替代真实材料测量及 FEM/XPBD 布料自碰撞求解，仿真层无法支撑复杂布草展平与防缠绕训练；其二，真机 RSI 迭代后烘干机单次取衣仍耗时 170–210 秒且牛仔裤等缠绕物均值残留率达 32%，尚无法满足长程串行工作流对单步高九可靠性的复利要求；其三，在公开一镜到底连续长视频以及端到端 UPH、MTBF 和展平折叠良率之前，“晓新”跑腿原型与 Dyna-2.1 所验证的 79 步商用布草间整班作业处于不同的工程成熟度层级。

---

## 原文摘录与一手信源存证

> 但你相信我，处理柔性物体、在真实、动态、非标准化的环境里完成一整套长链条任务，这事儿的技术难度，在机器人圈里绝对是地狱级的。
> — 原文摘录，文字段落 1；证据 `digest-material-efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595-excerpt-1@1`

> 洗衣服务涉及取衣、搬运、设备操作、洗涤烘干、送回客房等多个环节，对机器人的空间理解、精细操作和长流程任务规划都有很高要求。
> — 原文摘录，文字段落 2；证据 `digest-material-efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595-excerpt-2@1`

一手材料：

- ACE Robotics (大晓机器人) 酒店洗衣双脑协同披露 (2026-11-10) & Mundo: Customized World Model 技术档案 · 大晓机器人 (ACE Robotics) · Mundo与官方通稿 · [原站](https://huggingface.co/blog/Luo-Yihang/mundo-world-model) · [主体档案：大晓机器人（ACE Robotics）](../entities/companies/%E5%A4%A7%E6%99%93%E6%9C%BA%E5%99%A8%E4%BA%BA%EF%BC%88ACE%20Robotics%EF%BC%89.md) / [主体档案：MMLab@NTU（S-Lab）](../entities/labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) · [本地原件](../../../raw/ff19d43cf79bf6f64d7578e0d9a0486404c356e845a1519bfec1464c987316e8)
  材料版本 `digest-material-ff19d43cf79bf6f64d7578e0d9a0486404c356e845a1519bfec1464c987316e8@1`；获取方式 `primary_dossier_verified_snapshot`。
  > - \[Primary Asset B\] Kairos & ACE-Brain-0.6   \* Kairos (arXiv:2606.16533, June 2026): "Kairos: A Regret-Aware Native World-Action Model Stack for Physical AI" & Kairos 3.0 serving architecture (arXiv:2605.11381), authored by Fei Wang, ..., Dacheng Tao, Xiaogang Wang. — 原文提取
  > - \[External Upstream Academic Lineage on "GPT-6 Astra + Harness + RSI"\]   \* GPT-6 Astra (released Sept 2026 by OpenAI): Cloud general multimodal flagship model — NOT an ACE Robotics model or robot name. — 原文提取
- Dyna-2.1: A Physical Agent for End-to-End Workflows · Dyna Robotics · [原站](https://www.dyna.co/dyna-2.1) · [主体档案：Dyna Robotics](../entities/companies/Dyna%20Robotics.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1yrr4uJbzQbGajwvrLqGgXBpTeQKkHG2-/view?usp=drivesdk)
  材料版本 `digest-material-8402d993a095afe73cc79f2fd0bf2a3938dc04b4f8ae8adac7e8129b36bbebf5@3`；获取方式 `http_full_text_snapshot`。
  > To be useful, a general-purpose robot needs to take over entire workflows without frequent human intervention. — 原文提取
  > Dyna-2.1: The first physical agent to automate an end-to-end workflow—one hour, uncut. — 原文提取
- World Labs: Atlas & Marble 3D Spatial Intelligence Models · World Labs · [原站](https://www.worldlabs.ai/blog/atlas-generate-and-interact-with-worlds) · [主体档案：World Labs](../entities/companies/World%20Labs.md) · [本地原件](../../../raw/920e4e0c1b2308feba34936504e8d763deeab490fd901181c0495e2390320e7f)
  材料版本 `digest-material-920e4e0c1b2308feba34936504e8d763deeab490fd901181c0495e2390320e7f@2`；获取方式 `primary_dossier_verified_snapshot`。
  > - Organization: World Labs (https://www.worldlabs.ai/), co-founded by Fei-Fei Li, Justin Johnson, Christoph Lassner, and Ben Mildenhall. — 原文提取
  > 1) Marble (Late 2025): Multimodal 3D world model generating persistent, navigable 3D environments from single images, multi-view photos, or text prompts. — 原文提取
- Lightwheel (光轮智能): Calibrated Deformable Simulation, SimReady & Newton Physics Engine · 光轮智能（Lightwheel） · [原站](https://lightwheel.ai/) · [主体档案：光轮智能（Lightwheel）](../entities/companies/%E5%85%89%E8%BD%AE%E6%99%BA%E8%83%BD%EF%BC%88Lightwheel%EF%BC%89.md) · [本地原件](../../../raw/55ca1eb2f08f7d05f2dab3a8368371fbd85089f8237eb702841944b30cae634f)
  材料版本 `digest-material-55ca1eb2f08f7d05f2dab3a8368371fbd85089f8237eb702841944b30cae634f@2`；获取方式 `primary_dossier_verified_snapshot`。
  > - Organization: 光轮智能 (Lightwheel AI, https://lightwheel.ai/), founded in 2023 by Dr. Chen Xie (谢晨, former NVIDIA Simulation Lead / Cruise Simulation Director). Reached \>\$2B valuation in May 2026 financing led by Ant Group. — 原文提取
  > \* Sole Chinese company on the Technical Steering Committee (TSC) of the Linux Foundation \`Newton\` open-source GPU-accelerated physics engine (co-initiated by NVIDIA, Google DeepMind, and Disney Research for contact-rich robotics and deformable/multi-physics simulation). — 原文提取

归属与范围：已穿透量子位二道公号报道，核实真实发布主体为商汤科技“1+X”拆分具身子公司大晓机器人（ACE Robotics，王晓刚任董事长、陶大程任首席科学家），绑定其与南洋理工大学 MMLab@NTU（S-Lab）联合开源的 Mundo 世界模型一手技术档案，并拉通 Dyna Robotics（Dyna-2.1 商用洗衣房 1 小时一镜到底）、World Labs（Marble / Atlas）及光轮智能（Lightwheel / Newton GPU 物理引擎）完成逐维工程对账。

来源缺口：

- `unavailable`：大晓机器人 2026-11-10 发布的酒店洗衣“晓新”方案仅为同步媒体公关通稿与专访，未公开任何 arXiv 技术报告、评测基准代码或一镜到底无剪辑连续长视频（微信原件仅含 4 段 400x225 至 506x285 分辨率的局部剪辑 GIF 动图）。 [线索](https://www.acerobotics.com/)
- `not_disclosed`：官方未披露住客洗衣单笔端到端总周转耗时、每小时吞吐量（UPH）、连续多小时无人干预平均无故障时间（MTBF）、工业湿重床单被套拆解能力及任何衣物展平折叠良率。 [线索](https://www.acerobotics.com/)

[返回赛道总览](../赛道总览.md#digest-efe724a47e704a8d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
