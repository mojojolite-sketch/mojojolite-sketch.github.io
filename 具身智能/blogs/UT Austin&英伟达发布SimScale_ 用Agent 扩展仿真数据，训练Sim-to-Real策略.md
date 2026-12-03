---
title: "UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略"
type: blog_digest
sector: "具身智能"
source: "UT Austin · NVIDIA · SimScale (arXiv:2611.41502)"
published_at: "2026-12-03"
raw_sha256: "59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7"
material_version: "digest-material-59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7@1"
origin_url: "https://arxiv.org/abs/2611.41502v1"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/8qyt2kgTsegUDaI6EjZbYw"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
secondary_topics: ["数据采集与数据基建"]
topic_confidence: 0.6087
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "SimScale AssetEngine + DemoEngine", "entity": "NVIDIA", "mechanism": "三子智能体闭环编写类别级程序化几何生成器，再由 DemoEngine 提取单示范分镜并经 CuRobo 与 DexMimicGen 跨几何和初始位姿扩展轨迹", "metric_or_tradeoff": "单任务 1 条示范扩至 160 资产 / 16,000 轨迹，实机三任务超 96%；单类生成需 20–60 分钟且 Agent 编排源码未开源", "source_url": "https://arxiv.org/abs/2611.41502v1"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "SimScale YAM Sim-to-Real 迁移管线", "entity": "NVIDIA", "mechanism": "每 30 控制步重采样 43 类材质与 210 张 HDRI，实测连杆质量重建重力补偿并经 0.3–2 Hz 扫频与 LM 拟合 PD 增益", "metric_or_tradeoff": "5,000+ 次实机试验零样本综合领先 Real-Demos 30.0 pp；限定固定底座 YAM 夹爪，不含触觉或柔性体", "source_url": "https://github.com/ARISE-Initiative/simscale"}]
---

<a id="digest-59bb63caffa8ed4e"></a>
# UT Austin&英伟达发布SimScale: 用Agent 扩展仿真数据，训练Sim-to-Real策略

2026-12-03 · UT Austin · NVIDIA · SimScale (arXiv:2611.41502) · 有来源缺口

[本地原件归档](../../../raw/59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7) · 固定材料版本 `digest-material-59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7@1` · [一手原站](https://arxiv.org/abs/2611.41502v1) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/8qyt2kgTsegUDaI6EjZbYw)

## 深度拆解与复核

- ==核心定义==：SimScale 是由程序化资产引擎 AssetEngine 与示范扩展引擎 DemoEngine 构成的智能体仿真数据生成框架，前者通过多智能体闭环搜索真实参考并编写带有网格质量与任务约束探针的类别级参数化生成器，后者将单条仿真遥操作示范拆解为带时间约束的关键帧分镜并跨几何适配为运动规划脚本后交由 DexMimicGen 扩展初始位姿，再结合外观域随机化与实机动力学对齐直接训练零样本迁移至真实双臂机器人的 RGB 视觉运动策略。

- 背景与归属（口径与利益）：一手原作为 UT Austin 与 NVIDIA 研究团队于 2026-11-30 联合提交的学术论文 [arXiv:2611.41502v1](https://arxiv.org/abs/2611.41502v1)、官方项目页 [simscale-agentic.github.io](https://simscale-agentic.github.io/) 与仿真基建仓库 [ARISE-Initiative/simscale](https://github.com/ARISE-Initiative/simscale)，共同第一作者为 [Tianyuan Dai](../entities/people/Tianyuan%20Dai.md) 与 Kevin Lin，共同导师为 [Linxi "Jim" Fan](../entities/people/Jim%20Fan.md)、[Ajay Mandlekar](../entities/people/Ajay%20Mandlekar.md) 与 [Yuke Zhu](../entities/people/Yuke%20Zhu.md)（横跨 UT Austin 与 [NVIDIA](../entities/companies/NVIDIA.md) / [NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md)）。微信公众号 SourceMind 仅作为中文编译触发线索（trigger_source）。立场与生态关联方面，该研究依托 NVIDIA Isaac Lab、Isaac Sim、CuRobo、DexMimicGen 与 GR00T N1.6 工具链构建，虽为学术开源发布（MIT 协议仿真代码与 Hugging Face 数据集），但客观上直接强化了“合成仿真优先于大规模真机人海数采”的路线叙事及 NVIDIA 物理仿真栈的生态粘性。

- 核心实证与边界：跨越三项双臂操作任务（PutPot、HangMug、PutCharger）与两类策略底座（DINOv3 + FMT 与 GR00T N1.6）、累计超过 5,000 次实机试验中，SimScale 仅用每任务 1 条人类仿真示范，标准规模（40 组资产、4,000 条轨迹）下跨两种策略综合得分分别超过 60 条真机示范基线 Real-Demos 30.0 个百分点、超过最强仿真基线 SimFoundry Cousins + DexMimicGen 31.7 个百分点；将数据扩展至每任务 160 组资产与 16,000 条轨迹（自动生成超 300 小时数据）时，DINOv3 + FMT 实机得分升至 97.0%、96.5% 与 97.0%。工程与开放边界方面，评测限定在固定底座双臂 YAM 并行夹爪桌面刚性/铰接任务，依赖 20–60 分钟高推理算力编撰单类生成器；开源仓库仅释放了 Isaac Lab 3.0 仿真基建与 Isaac Lab 2 生成的 56,908 条轨迹（401.07 小时、1,200 个物体），AssetEngine 与 DemoEngine 的智能体编排源码尚未公开。

### 一、系统架构拆解：AssetEngine 与 DemoEngine 的闭环分工

![原论文 p.1 · Fig. 1. SimScale Overview. SimScale scales up simulation data from one human demonstr…](assets/auto_pdf_59bb63ca_fig1.png)

SimScale 将“仿真物体从哪里来”与“动作怎样随物体几何自适应”拆分为两个串联的智能体引擎，并在策略训练端接入视觉与动力学对齐。

1. AssetEngine（类别级程序化资产生成器）：接收物体类别名称（如杯子 Mug）与可选任务约束，由三个子智能体协作迭代代码化的结构参数空间（不逐个单独生成静态网格），涵盖杯子、杯架、双耳锅、炉面、充电器、双抽屉柜等 6 类任务物体及床、椅子、水壶、冰箱、沙发、行李箱等共计 20 类家居物体。
   - Generator Author：搜索互联网真实图片与尺寸分布，梳理部件共享结构与几何变化，调用几何基元（box、sphere、cone）与网格操作库（union、diff、intersect）编写程序化生成器，显式区分绝对尺寸（如杯身高度）、相对比例（如杯底与杯口直径比、确保部件随主尺寸更新仍保持连接）以及离散选项（如直壁或圆腹轮廓、椭圆或方形杯柄）。
   - Coverage Critic：独立检索网络真实普通实例，与生成器规划、参数范围及渲染样本对照，识别遗漏的常见形状（如缺少圆腹杯身）或过度偏离常见分布的极端造型，退回 Author 补充覆盖。
   - Geometry Validator：基于类别与任务描述生成网格质量（杯口是否有开口、杯柄是否附着）与任务适配性（夹爪能否抓取杯柄、杯架挂枝能否穿过闭合杯柄）两张清单，使用网格探针（raycast、contains、pair）对采样资产自动测试。
   - 算力代价与扩展性：在相同 GPT-5.6（高推理强度）配置下，AssetEngine 为单一类别编写生成器需 20–60 分钟（后续可直接参数化低成本采样），对照组 Articraft 单次仅生成一个独立资产即需 8–16 分钟；在 160 组资产扩展实验中，团队将若干主参数范围放宽至多 10%，依托相对尺寸约束维持部件连通而未引入断裂伪影。

2. DemoEngine（单示范跨几何适配与位姿扩展）：从每任务 1 条仿真人类遥操作（JoyLo 或 YAM Leader）演示出发，经四步流水线放大为数千条训练轨迹。
   - 关键帧分镜（Storyboard）：将原示范拆解为带时间戳的阶段动作与非接触观察动作（例如 HangMug 的左手抓柄、双手交接、左臂靠近杯架调整腕部相机观察位姿、右手悬挂与撤回），保证策略在关键遮挡节点拥有清晰视觉输入。
   - 3 资产模板引导（Bootstrapping）：智能体调用运动规划（直线插值或遇障启用 CuRobo）、夹爪控制与碰撞检测工具编写执行脚本，并在随机抽取的 3 组资产上迭代直至任务稳定完成。
   - 并行跨资产适配与节拍约束：将验证通过的脚本并行分发至其余资产，借助程序化资产自带的语义关键点映射提取接触位姿，为每组资产生成 3 条不同初始位姿的源示范（单资产特例可独立修订脚本而不影响全局）。轨迹入库同时校验物理完成度与时间节奏：里程碑到达时间须在人类演示前后 2 秒以内、总时长偏差控制在 15% 以内、经过中间关键帧保持连续运动并按人类平滑速度曲线按弧长重定时（retiming）。
   - 位姿扩展（DexMimicGen）：将每组资产的 3 条源示范按手臂分阶段注解（per-arm stage annotations）输入 DexMimicGen，对动作片段做几何变换与拼接以覆盖随机初始摆放位姿，每组资产扩展至 100 条成功轨迹。

3. Sim-to-Real 域随机化与 YAM 动力学系统辨识（附录 A.3 & A.4）：
   - 视觉外观随机化：在轨迹生成阶段每 30 个控制步重采样一次材质与光照，训练集划分 43 种材质（5 类，每类 2 种纹理变换）与 210 张 Poly Haven 室内 HDRI，评测/保留集划分 17 种材质（7 类）与 10 张 HDRI；工作台与机械臂仅施加微弱色调扰动。
   - 硬件与控制器对齐：真机采用双臂 6 轴旋转关节加平行夹爪的 YAM 机械臂，输入三路 320×240 RGB 图像及 14 维关节与夹爪状态，预测 50 步相对关节与绝对夹爪目标动作块。因厂商默认模型连杆质量不准，团队实测连杆质量重建重力补偿模型，将重力补偿缩放系数由出厂默认 [1.0, 1.1, 1.1, 1.2, 1.0, 1.0] 调校为 [1.0, 1.15, 1.2, 1.325, 1.0, 1.0]（在 k_p=k_d=0 下十个位姿静态悬停校验）；随后以 [0.3, 2] Hz、振幅 0.15 rad 扫频正弦信号激励 12 秒（100 Hz 采样），在实机 k_p=[80, 120, 120, 60, 10, 10]、k_d=[5, 5, 5, 1.5, 1.5, 1.5] 下通过傅里叶频域误差与 Levenberg-Marquardt 算法拟合仿真 PD 参数。

4. 可控数字近亲（Controllable Digital Cousins，附录 A.5 & B.5）：针对从单张实拍图片或视频用 Real-to-Sim 重建出的真实物体数字孪生，通过最近邻搜索将其投影到 AssetEngine 生成器参数空间找到最接近实例，再对锅径、锅高、柄长、柄倾角或杯柄高度施加 10%、50%、100% 等可控扰动，兼顾局部几何保真与结构连贯性，延续了 Tianyuan Dai 团队此前的 Digital Cousins 研究脉络。

### 二、核心实证对比、口径核查与行业对照

![原论文 p.2 · Fig. 2. SimScale Method. SimScale scales one human demonstration into demonstrations…](assets/auto_pdf_59bb63ca_fig2.png)

每项真实任务在 5 组未见真实物体（仅 Real-Demos 见过其中 3 组，SimFoundry 从其中 1 组重建视频，SimScale 对所有测试物体完全零样本）上各测 20 次，计分标准：PutPot 直立放置并松手计 1 分；HangMug 完成交接得 0.5 分、挂稳松手得 1 分；PutCharger 拿起充电器得 0.3 分、拉开抽屉得 0.7 分、放入关门得 1 分。

| 实验维度与方法（标准 40 资产×100 轨迹） | 人类示范量/任务 | PutPot | HangMug | PutCharger | 三任务均值 | 核心结论与归因 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Real-Demos（DINOv3 + FMT） | 60 条真机 | 50.0% | 51.0% | 51.1% | 50.7% | 对未见测试物体骤降至 36.1% |
| SimFoundry Cousins + DexMimicGen（DINOv3 + FMT） | 120 条仿真 | 68.0% | 56.5% | 43.3% | 55.9% | 重建近亲存在畸变波浪边缘，未见物体仅 47.9% |
| SimScale（DINOv3 + FMT） | 1 条仿真 | 90.0% | 84.5% | 84.5% | 86.3% | 40 资产训练 5 万步，未见物体达 82.1% / 83.4% |
| Real-Demos / SimFoundry / SimScale（GR00T N1.6） | 60 / 120 / 1 条 | 53.0 / 62.0 / 80.0% | 51.0 / 50.0 / 79.5% | 67.6 / 33.7 / 85.0% | 57.2 / 48.6 / 81.5% | SimScale 综合领先 Real-Demos 24.3%、仿真基线 32.9% |
| SimScale 规模缩扩（10 资产 / 1,000 轨迹，DINOv3+FMT） | 1 条仿真 | 75.0% | 50.0% | 47.8% | 57.6% | 仅 10 组资产均值已超所有 40 资产仿真基线 |
| SimScale 规模缩扩（160 资产 / 16,000 轨迹，DINOv3+FMT） | 1 条仿真 | 97.0% | 96.5% | 97.0% | 96.8% | 训练 8 万步，自动生成超 300 小时数据 |
| 演示来源消融（40 AssetEngine 资产，DINOv3+FMT） | 0 / 120 / 1 条 | 0.0 / 82.0 / 90.0% | 0.0 / 87.5 / 84.5% | 7.2 / 85.2 / 84.5% | 2.4 / 84.9 / 86.3% | GPT-6-Astra 程序仿真成功率 >95%，实机因视角断链归零 |

- 本工作台核查：
  - ✅ 口径一致性穿透核查（解开触发稿注释 [6] 疑点）：中文编译稿注释 [6] 指出论文总述“分别提升 30.0% 与 31.7%”与图 5 DINOv3 + FMT 数值直接求平均（86.3% − 50.7% = +35.6 pp、86.3% − 55.9% = +30.4 pp）存在表面不一致。本工作台调取官网 `figures.js` 底层图表数据并与附录 B.2 对账确认：GR00T N1.6 三任务均值为 SimScale 81.5% vs Real-Demos 57.2%（+24.3 pp）与 SimFoundry Cousins 48.6%（+32.9 pp）；将 DINOv3 + FMT 与 GR00T N1.6 两组策略架构合并取 6 项任务-模型均值，SimScale 83.9% 对比 Real-Demos 54.0% 恰为 +30.0 个百分点，对比 SimFoundry Cousins 52.3% 恰为 +31.7 个百分点，数据在跨架构合并口径下完全自洽。
  - ✅ 多样性-合理性权衡与 Vendi 分数陷阱核查：附录 B.7 用户研究（20 名受试者对 20 类物体做盲测排序）显示，AssetEngine 几何合理性偏好达 71.9%（Articraft 仅 28.1%），多样性偏好为 47.2% vs 52.8%；尽管附录 B.8 中基于 DINOv3 特征计算的 Vendi 多样性分数显示 GPT-6-Astra 与 Articraft 数值更高，但实机策略表现分别落后 AssetEngine 41.5% 与 48.3%，证实脱离真实物理流形的“畸变多样性”（如波浪杯口、分离把手）在 Sim-to-Real 中实为噪声。
  - ✅ 演示质量“仿真过关 ≠ 视觉策略可学”核查：GPT-6-Astra 为每组资产编写的启发式任务程序在仿真内能达到 95% 以上成功率，但训出的实机策略在 PutPot 和 HangMug 上得分为 0%、PutCharger 仅 7.2%（GR00T N1.6 同样为 0% / 0% / 5.1%）。原因在于程序轨迹包含无意义停顿、变速突变且未考虑腕部相机主动观察目标位姿，破坏了状态-动作因果一致性。
  - ⚠️ 开源边界与版本落差核查（基于 GitHub 与 Hugging Face 一手检查）：公开数据集实测共包含 1,200 个物体、56,908 条 LeRobot v2.0 轨迹、401.07 小时（PutPot 80 人类+320 SimScale 资产共 18,100 条/80.23 小时；HangMug 400 资产共 19,508 条/166.94 小时；PutCharger 400 资产共 19,300 条/153.91 小时），单卡 RTX 5090 在 256 并行环境下 OVRTX 高质量三摄渲染吞吐达 1,679 env steps/s；但必须注意两个关键工程落差——其一，公开轨迹由 Isaac Lab 2 生成而开源代码基于 Isaac Lab 3.0.0 与 Isaac Sim 6.2，官方注明轨迹重放可能存在差异；其二，仓库仅包含仿真、动力学标定与 MimicGen 基础设施，并未开源 AssetEngine（三子智能体编排）与 DemoEngine（分镜与并行脚本改写）的代码。
  - ❌ 物理形态与任务范围局限：当前全部实机评测均在固定底座、6-DoF 并行夹爪的 YAM 平台完成，未涉及灵巧手多指接触力控、移动全身操作（Whole-Body Control）、软体/布料等非刚体形变建模，且依赖每类物体事前耗费 20–60 分钟编写静态程序化生成器，遇到高度非结构化杂物堆（clutter）或强摩擦接触插拔装配时，仅靠几何参数空间与 PD 位置对齐仍存在物理间隙。

- 跨主体与同业对照：
  - 在 [NVIDIA](../entities/companies/NVIDIA.md) / [NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) 内部技术栈中，[Yuke Zhu](../entities/people/Yuke%20Zhu.md) 与 [Jim Fan](../entities/people/Jim%20Fan.md) 团队同时推进三条互补数据飞轮：一是以 GR00T 2（402,730 小时人类视频 + 10 万小时开源子集）与 DreamDojo 为代表的“大规模人类视频世界动作模型预训练”；二是以 RoboCasa / DexMimicGen 为核心的“启发式轨迹乘数放大”；三是本次 SimScale 代表的“Agentic 程序化资产空间 + 单示范跨几何适配”。SimScale 实质上补齐了 RoboCasa 依赖固定精选资产库、SimFoundry 受限于实拍视频局部重建、以及 MimicGen 无法跨越拓扑/尺寸剧变物体的短板。
  - 对比同业纯仿真训练路线（如剑桥/帝国理工分拆公司 [Machenta](../entities/companies/Machenta.md) 押注 0 真实像素预训练 VDA 基础模型实现单次示范 98%–100% 成功率，以及 [Eka Robotics](../entities/companies/Eka%20Robotics.md) 侧重指尖触觉与真机手感），SimScale 证明了在常见桌面刚性/铰接操作上，只要把“资产几何流形合理性”与“示范观察-节奏一致性”同时卡住，无需复杂触觉或真实像素也能靠纯仿真规模缩放逼近 97% 实机成功率；但在工业微米级插接与柔性纺织物场景，其技术边界仍受限于刚体几何生成与无力矩闭环。

### 观点与可反驳条件

- ==观点==：本工作台认为，SimScale 验证了由 Agent 编写结构化参数空间（不直接生成孤立单件 3D 网格）是突破 Sim-to-Real 几何长尾瓶颈的正确抽象层级，但它当前只跑通了双臂刚性夹爪桌面操作，真正决定该范式能否成为具身数据主流基建的瓶颈在于多接触力控、柔性体与 Agent 编排开源后的复现成本。
- ==推翻条件==：若在 2027-06-30 前出现以下任一可观测证伪信号，则须重估该判断：① 在未引入真实遥操作微调的条件下，独立第三方团队基于 SimScale 公开工具链将该方法迁移至五指灵巧手精密装配或柔性织物折叠任务，实机零样本平均任务得分连续 3 项任务均高于 85.0%；或 ② AssetEngine 完整智能体代码开源后，在更复杂工业零件与非结构化杂物场景中，单类生成器的 LLM 编排与验证成功率低于 50% 或无法在 2 小时内收敛出可通过物理仿真碰撞检测的可用资产。

---

## 原文摘录与一手信源存证

> UT Austin 与 NVIDIA 团队提出的 SimScale\[1\]，把每个任务的一条人类仿真演示扩展成跨物体形状、跨初始位姿的训练数据，让视觉动作策略直接迁移到此前未见的真实物体。
> — 原文摘录，文字段落 1；证据 `digest-material-59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7-excerpt-1@1`

> 为什么重要：扩大仿真数据时，物体要覆盖真实世界的变化，动作也要随几何改变。SimScale 将两端连接起来：智能体编写能够反复采样的物体生成器，再把人类示范中的操作顺序、观察动作和节奏适配到新物体上。它展示了如何让训练规模增长，同时减少逐个建模、逐个采集示范的人工投入。
> — 原文摘录，文字段落 2；证据 `digest-material-59bb63caffa8ed4eeb8db765decb964187a3cdb8de0c380bc7e40f785d2591e7-excerpt-2@1`

一手材料：

- SimScale: Agentic Simulation Data Scaling for Sim-to-Real Policy Learning (arXiv:2611.41502v1) · UT Austin · NVIDIA · [原站](https://arxiv.org/abs/2611.41502v1) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) / [主体档案：NVIDIA GEAR Lab](../entities/labs/NVIDIA%20GEAR%20Lab.md) / [主体档案：Yuke Zhu](../entities/people/Yuke%20Zhu.md) · [本地原件](../../../raw/921c8844031a96c6239c098e27dd48f1daa309b7ed517dbf535cb82f0431ced5)
  材料版本 `digest-material-921c8844031a96c6239c098e27dd48f1daa309b7ed517dbf535cb82f0431ced5@2`；获取方式 `http_full_text`。
  > for Sim-to-Real Policy LearningThanks: \*Equal contribution. †Equal advising. — 原文提取
  > Simulation offers a scalable source of robot training data, but constructing diverse, physically plausible assets and generating demonstrations across their different geometries remain two major bottlenecks. — 原文提取
- SimScale: Agentic Simulation Data Scaling for Sim-to-Real Policy Learning (Project Page) · UT Austin · NVIDIA (SimScale Team) · [原站](https://simscale-agentic.github.io/) · [主体档案：UT Austin](../entities/labs/UT%20Austin.md) · [本地原件](../../../raw/66fd62c9f51c628f3f29e1b1d7e9339380a54d1bc8083d84ee6c9df487f1e6cb)
  材料版本 `digest-material-66fd62c9f51c628f3f29e1b1d7e9339380a54d1bc8083d84ee6c9df487f1e6cb@2`；获取方式 `http_full_text`。
  > SimScale scales up simulation data across diverse and physically plausible assets from only one human demonstration per task. — 原文提取
  > Trained only on simulation data from one human demonstration per task, SimScale policies generalize to diverse real-world objects for three bimanual manipulation tasks. — 原文提取
- ARISE-Initiative/simscale — Simulation Infrastructure & Dataset Documentation · ARISE Initiative (UT Austin) · [原站](https://github.com/ARISE-Initiative/simscale) · [主体档案：ARISE Initiative](../entities/companies/ARISE%20Initiative.md) · [本地原件](../../../raw/7a71b53bfcc87f560095f1347b06b64911008ce7babdf0eddcf5f4f08b20ccd1)
  材料版本 `digest-material-7a71b53bfcc87f560095f1347b06b64911008ce7babdf0eddcf5f4f08b20ccd1@1`；获取方式 `http_full_text`。
  > This repository is a simulation infrastructure for data collection, data generation, large-scale parallel evaluation, and sim-to-real transfer. — 原文提取
  > \*\*Data Released: 400 hours of synthetically generated data and 1,200 objects\*\* across three bimanual manipulation tasks. See \[Data & Downloads\](#2-data--downloads). — 原文提取
- simscale-agentic/simscale-datasets (Hugging Face) · SimScale Team (Hugging Face) · [原站](https://huggingface.co/datasets/simscale-agentic/simscale-datasets) · [主体档案：SimScale](../entities/companies/SimScale.md) · [本地原件](../../../raw/3f9e1ed306e3b9d8eed9be4d59c7a586db8a2b82e216a0ad4f987751ce633b69)
  材料版本 `digest-material-3f9e1ed306e3b9d8eed9be4d59c7a586db8a2b82e216a0ad4f987751ce633b69@2`；获取方式 `http_full_text`。
  > Dataset Viewer  Auto-converted  to Parquet  API  Embed  Duplicate  Data Studio  Subset (1)  default  ·  179 rows  default (179 rows)  Split (2)  train  ·  126 rows  train (126 rows)  test (53 rows)  Search is not available for — 原文提取
  > of preview.  Expand  in  Data Studio  README.md exists but content is empty.  Copy to bucket  Use this dataset  More actions  Downloads last month  5,753  Number of rows:  179  Total file size:  115 — 原文提取

归属与范围：已穿透核查 arXiv:2611.41502v1 全文 HTML、官方项目页（simscale-agentic.github.io 及 figures.js 图表原始数据）、GitHub 仿真基建仓库（ARISE-Initiative/simscale README 与目录树）及 Hugging Face 开源数据集（simscale-agentic/simscale-datasets）。将微信公众号 SourceMind 降级为中文编译触发线索（trigger\_source），主信源归属 UT Austin 与 NVIDIA 研究团队；补充核对出 30.0%/31.7% 跨策略均差计算口径、Isaac Lab 2 生成数据与 Isaac Lab 3 开源代码版本差异，以及 AssetEngine/DemoEngine 智能体编写管线尚未随仓库开源的边界缺口。

来源缺口：

- `not_disclosed`：GitHub 仓库 ARISE-Initiative/simscale 仅开源 Isaac Lab 3.0.0 仿真环境、DexMimicGen 扩展脚本、YAM 动力学标定及并行评测基建，未包含 AssetEngine（三子智能体搜索与程序化生成器编写闭环）与 DemoEngine（分镜提取及并行脚本适配智能体）的 LLM Agent 编排源码；项目页交互生成器仅暴露已生成的类别参数面板。 [线索](https://github.com/ARISE-Initiative/simscale)
- `not_disclosed`：Hugging Face 公开的 56,908 条轨迹（401.07 小时）由 Isaac Lab 2 生成，而当前开源代码库基于 Isaac Lab 3.0.0 与 Isaac Sim 6.2，仓库明确提示重放轨迹可能存在动作差异；同时论文未在公开仓库披露 AssetEngine 编写 20 类生成器所消耗的 GPT-5.6 API 美元成本与失败重试统计明细。 [线索](https://github.com/ARISE-Initiative/simscale)
- `unavailable`：触发线索注释 \[5\]\[7\]\[9\] 引用的 X（Twitter）原帖（x.com/i/web/status/2128197078417625222 及 @RogerDai1217 帖文）受 X 平台前端登录墙限制未抓取独立全文，核心事实已通过 arXiv:2611.41502v1、官方项目页及 GitHub/Hugging Face 一手档案穿透核实。 [线索](https://x.com/RogerDai1217/status/2128165123982344701)
- `unverified_claim`：实体关系入库跳过 (Tianyuan Dai --affiliated\_with--\> UT Austin)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Tianyuan Dai --mentored\_by--\> Yuke Zhu)：谓词 'mentored\_by' 不允许 from 实体类型 'company'（仅允许 \['person'\]）
- `unverified_claim`：实体关系入库跳过 (Ajay Mandlekar --affiliated\_with--\> NVIDIA)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）

[返回赛道总览](../赛道总览.md#digest-59bb63caffa8ed4e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
