---
title: "大晓机器人「晓新」酒店洗衣与 Mundo 世界模型：对比 Dyna-2.1 与光轮智能的工程边界"
type: blog_digest
sector: "具身智能"
source: "大晓机器人 (ACE Robotics) · Mundo与官方通稿"
published_at: "2026-11-11"
raw_sha256: "efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595"
material_version: "digest-material-efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595@1"
origin_url: "https://huggingface.co/blog/Luo-Yihang/mundo-world-model"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/fD4uYivyvjH3BJKCKUj_KQ"
trigger_title: "机器人接管酒店洗衣！双脑协同+RSI，顶级Astra驾驶员来了"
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
# 大晓机器人「晓新」酒店洗衣与 Mundo 世界模型：对比 Dyna-2.1 与光轮智能的工程边界

2026-11-11 · 大晓机器人 (ACE Robotics) · Mundo与官方通稿 · 有来源缺口

[本地原件归档](../../../raw/efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595) · 固定材料版本 `digest-material-efe724a47e704a8d4292b62741c99b96e38fb8baeea8c63954563c70816bc595@1` · [一手原站](https://huggingface.co/blog/Luo-Yihang/mundo-world-model) · [触发线索（量子位）](https://mp.weixin.qq.com/s/fD4uYivyvjH3BJKCKUj_KQ)

> [!IMPORTANT]
> 用户关注点（TG）：我怎么不相信呢？ 一个国内新出来的机器人团队，就把world lab + 光轮 + Dyna的活都干了然后还跑通了？

## 观点

- 观点：大晓机器人「晓新」方案结合稀疏照片刚体世界模型 Mundo、冻结云端 GPT-6 Astra 编排与真机自复位迭代（RSI），跑通酒店洗衣篮取送与滚筒取放，==但烘干机取衣仍需 170–210 秒且缠绕衣物均值残留 32%，未覆盖展平折叠与一镜到底验证，与 Dyna-2.1 商用整班作业处不同成熟度层级==。
- 定义：商汤「1+X」拆分具身子公司大晓机器人（ACE Robotics）发布的酒店双脑跑腿系统，及联合 NTU S-Lab 开源的 1–12 张照片冷启动世界模型 Mundo。
- 背景与归属：大晓于 2025-07 成立（董事长王晓刚、首席科学家陶大程），获蚂蚁集团领投天使轮及吉利/沐曦等 Angel+ 轮；2026-11-10 披露源自媒体通稿与专访，蚂蚁同期亦领投光轮智能。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · f56a27f6-0302-4b41-a30b-b0e52e983175.png](assets/auto_web_efe724a4_fig1.webp)
![触发稿配图](assets/auto_web_efe724a4_fig2.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

酒店与商用洗衣房被视为具身智能最难啃的柔性体标杆场景，但行业对外演示常把两类难度迥异的任务混为一谈：一类是「住客自助洗衣篮取送与滚筒开关取放」，主轴在走廊导航、搬运刚性塑料篮与粗抓衣物；另一类是「商用布草间展平、找角、折叠、分拣码放与湿重床单拆解」，直面布料自碰撞与连续高九可靠性硬墙。大晓「晓新」明确限定于前者，采用「Mundo 刚体冷启动 + BotAgent 云端慢思考固化 + 真机 RSI」三段拼接：
- Mundo 稀疏照片冷启动（2026-10，联合 NTU MMLab/S-Lab）：输入 1–12 张实景照片，先由前馈 3D 重建生成粗点云与网格，再由 VLM Agent 编写可执行场景程序（Scene Program，显式定义包围盒与铰链/滑轨关节并启发式猜测质量与摩擦系数），在 MuJoCo 中求解刚体与铰接体碰撞，最后经视频扩散渲染对齐视觉观测。该管线不接入可微布料或 FEM/XPBD 柔性体求解器。同期大晓还发布世界动作栈 Kairos（arXiv:2606.16533）与基于 Qwen3.5-9B（150 万空间样本微调）的 ACE-Brain-0.6。
- BotAgent 技能固化与 97 倍单原子提速：将酒店跑腿拆为 53 个原子原语、14 个语义阶段与 200+ 组合序列 → 冻结云端 GPT-6 Astra 首次在线探索单一新原子耗时 30 分 15.64 秒（1,815.64 秒），固化为本地子技能后压至 18.648 秒（提速约 97 倍、延迟降超 98%）。
- 烘干机取衣真机 RSI（Recursive Self-Improvement，真机自复位迭代）：在滚筒缠绕衣物难点上跑了 57 小时、165 轮自复位迭代（均轮 20.7 分钟，试错 37 条假设与约 80 版参数） → 单次取衣稳定在 170–210 秒，牛仔裤与洗衣网袋重物滚筒均值残留率从 48% 降至 32%（最优单次 19%，均值仍有近三分之一衣物滞留筒内）。

## World Labs、光轮智能及 Dyna-2.1 四维工程对照

| 维度 | 大晓「晓新」+ Mundo | World Labs Marble / Atlas | 光轮智能 Lightwheel | Dyna-2.1 / Taku |
| --- | --- | --- | --- | --- |
| 任务定位 | 酒店住客洗衣篮取送与滚筒取放（不含展平折叠） | 持久化 3D 空间几何与长轨迹视图生成底座 | 真实物理标定、GPU 多物理场柔性体仿真与 SimReady 资产 | 商用酒店布草间 1 小时端到端（装卸、中断调度、展平折叠码放） |
| 物理仿真机制 | 1–12 张照片 + VLM 猜测参数 + MuJoCo 刚体/铰接体 | 3DGS + OpenUSD 碰撞网格；接触物理交外部引擎 | Measure 实测模量/摩擦 + Newton/XPBD/FEM/IPC 自碰撞求解 | Isaac Lab 100 Hz 过阻尼并行 RL 全身控制 + 域随机化 |
| 模型与数据 | 冻结 GPT-6 Astra + BotAgent（53 原语）+ 真机 RSI | 1440p 自回归修正流扩散，显式 3D 相机控制 | OpenUSD SimReady 合成轨迹，Sim-to-Real 差距 <5% | URR 统一表征（腕/肘/胸/足印位姿）+ 100 万小时人类视频预训练 Dyna-2 + 长程编排 |
| 实证交付 | 媒体通稿与 4 段局部 GIF；取衣 170–210s、残留均值 32% | 开放空间模型与 GLB/OpenUSD 导出 | 唯一入选 Linux 基金会 Newton TSC 的中国企业，共建 Isaac Lab-Arena | 1 小时一镜到底无剪辑实录（79 步/13 决策点）；新站最快 3 天上线 |

- 物理标定分水岭：光轮智能（谢晨创立，2026-05 获蚂蚁领投后估值超 \$2B）走「Measure→Solve→Generate」重资产路径，用拉力机与摩擦仪实测真实布料杨氏模量与阻尼，再进 Newton/FEM/IPC 求解缠绕与褶皱；Mundo 则靠 VLM 看图猜测物理参数，冷启动极快，却难以支撑柔性布草的高精度仿真。

## 工程边界与可复现条件

- 证据颗粒度与宣传边界：本工作台核查确认，「晓新」酒店方案未发布 arXiv 论文、代码仓库或一镜到底长视频（公开素材仅 4 段 400×225 至 506×285 局部 GIF），亦未披露端到端总周转耗时、UPH、连续无人值守 MTBF 或任何折衣良率；董事长在专访中亦坦言此番发布含阶段性「秀肌肉」考量，且 97 倍提速仅指单原子技能对比云端首次探索。
- 商用无人闭环门槛：本工作台推断，Dyna-2.1 已证明 79 步串行工作流即便单步 95% 成功率仍难无人闭环；大晓在累计融资数亿美元（蚂蚁、启明、联想、弘毅、吉利、深创投、沐曦等）后，若要跨过商用洗衣门槛，必须补齐柔性体实测物理建模与将 32% 滚筒残留压至个位数。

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
