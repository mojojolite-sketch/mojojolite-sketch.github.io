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

- 观点：大晓机器人「晓新」方案以「稀疏照片加 MuJoCo 刚体冷启动（Mundo）+ 冻结云端 GPT-6 Astra 技能编排及真机 RSI」跑通酒店住客洗衣篮取送与滚筒取放，但烘干机取衣耗时 170–210 秒且缠绕物均值残留 32%，未覆盖布草展平折叠与一镜到底验证，与 Dyna-2.1 商用整班作业处不同成熟度层级。
- 定义：大晓机器人（ACE Robotics）面向中高端酒店住客自助洗衣房的双脑分层跑腿系统，及联合 NTU S-Lab 发布的 1–12 张稀疏照片冷启动定制世界模型 Mundo。
- 背景与归属：大晓于 2025-07 从商汤分拆（董事长王晓刚、首席科学家陶大程），获蚂蚁集团领投天使轮及吉利/沐曦等 Angel+ 轮；2026-11-10 方案出自媒体通稿与专访（董事长直言含秀肌肉考量），蚂蚁同期领投光轮智能。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · f56a27f6-0302-4b41-a30b-b0e52e983175.png](assets/auto_web_efe724a4_fig1.webp)
![触发稿配图](assets/auto_web_efe724a4_fig2.webp)
<!-- primary-visual-gallery:end -->

## Mundo 冷启动、BotAgent 编排与物理 RSI 实证

1. Mundo 与具身基座栈：2026-10 发布的 Mundo 接收 1–12 张稀疏实景照片，先以前馈三维重建生成粗点云与网格，再由 VLM Agent 编写可执行场景程序（Scene Program），显式设定物体包围、铰链/滑轨关节并启发式推断质量与摩擦系数，在 MuJoCo 求解刚体与铰接体碰撞后由视频扩散渲染生成对齐观测。该管线不使用可微布料或 FEM/XPBD 柔性体求解器。大晓另发布世界动作栈 Kairos（arXiv:2606.16533）与基于 Qwen3.5-9B 在 150 万条空间样本微调的 ACE-Brain-0.6。
2. 酒店「晓新」跑腿链路与物理 RSI：任务限定为走廊导航、客房门口取刚性塑料洗衣篮、乘梯入自助洗衣房、开洗烘机门推拉取放衣物并按键、将未折叠干衣整篮送回，全程不含毛巾展平、找角、折叠、分拣码放或工业湿重床单拆解。BotAgent 分层技能图谱拆出 53 个原子原语、14 个语义阶段与 200+ 组合序列。调用冻结云端 GPT-6 Astra 首次在线探索单一新原子操作耗时 30 分 15.64 秒（1,815.64 秒），固化为本地子技能后降至 18.648 秒（约 97 倍加速、延迟降超 98%）。在烘干机取衣难点上，团队执行 57 小时、165 轮真机自复位 RSI（平均每轮 20.7 分钟），迭代 37 条假设与约 80 个参数版本后，单次取衣耗时稳定在 170–210 秒，牛仔裤与洗衣网袋缠绕重物的滚筒平均残留率由 48% 降至 32%（单次最优 19%，均值仍有约三分之一滞留）。

## World Labs、光轮智能及 Dyna-2.1 四维对照

| 维度 | 大晓「晓新」+ Mundo | World Labs Marble / Atlas | 光轮智能 Lightwheel | Dyna-2.1 / Taku |
| :--- | :--- | :--- | :--- | :--- |
| 任务与定位 | 酒店自助洗衣篮取送与滚筒开关取放（无展平折叠） | 持久化 3D 空间几何与长轨迹视图生成底座 | 真实材料标定、GPU 多物理场柔性体仿真与 SimReady 资产 | 商用酒店布草间 1 小时端到端全流程（装卸、中断调度、展平折叠码放） |
| 物理仿真机制 | 1–12 张照片 + VLM 猜测参数 + MuJoCo 刚体/铰接体 | 3DGS + OpenUSD 碰撞网格；接触物理交外部引擎 | Measure 实测模量/摩擦 + Newton/XPBD/FEM/IPC 自碰撞求解 | Isaac Lab 100 Hz 过阻尼并行 RL 全身控制 + 域随机化 |
| 模型与数据 | 冻结 GPT-6 Astra + BotAgent（53 原语）+ 真机 RSI | 1440p 自回归修正流扩散，显式 3D 相机控制 | OpenUSD SimReady 合成轨迹，Sim-to-Real 差距 <5% | URR 统一表征 + 100 万小时人类视频预训练 Dyna-2 + 长程记忆编排器 |
| 实证交付 | 媒体通稿与 4 段局部 GIF；取衣 170–210s、残留均值 32% | 开放空间模型与 GLB/OpenUSD 导出 | 与 NVIDIA 共建 Isaac Lab-Arena 与 RoboFinals | 1 小时一镜到底无剪辑实录（79 步/13 决策点）；新站最快 3 天上线 |

补充产业与资本背景：大晓机器人于 2025 年 7 月自商汤科技（00020.HK）「1+X」重组分拆，由商汤联创兼 CUHK MMLab 教授王晓刚任董事长、澳大利亚科学院院士暨 NTU S-Lab 教授陶大程任首席科学家；2026 年 2 月完成蚂蚁集团领投天使轮（启明、联想、弘毅等跟投），6 月完成吉利资本、达晨、深创投、沐曦股份等参投 Angel+ 轮，累计融资数亿美元。Mundo 开源世界模型（2026 年 10 月）由南洋理工大学 MMLab@NTU 联合发布，可凭 1–12 张稀疏照片构建刚体/铰接体 MuJoCo 代理场景，但在柔性布草形变、材质摩擦标定及连续多小时无人值守 MTBF 上尚未给出实证。

## 交叉核查与口径边界

- 本工作台核查：大晓未公开 arXiv 论文、数据集代码或一镜到底长视频（仅 4 段 400x225 至 506x285 局部 GIF），亦未披露端到端总周转耗时、UPH、MTBF 及任何折衣良率；97 倍加速仅针对单原子子技能对比云端首次探索。
- 本工作台推断：Dyna-2.1 指出 79 步串行工作流单步 95% 成功率仍难无人闭环；大晓若要跨越商用无人洗衣门槛，必须补齐柔性体物理标定与单步高九可靠性。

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
