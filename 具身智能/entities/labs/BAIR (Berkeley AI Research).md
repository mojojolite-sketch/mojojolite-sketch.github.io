# BAIR (Berkeley AI Research)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：UC Berkeley BAIR 官方研究机构入口
- 关联账号与官方入口：
  - Official Website（BAIR (Berkeley AI Research)）：[机构／作者主页](https://bair.berkeley.edu/) · 登记对象 `digest-publisher-9d9768d843fcee3c11b4f1fd` — UC Berkeley BAIR 官方研究机构入口

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构概况：伯克利人工智能研究院（BAIR）汇集 UC Berkeley EECS 学院的机器学习、计算机视觉与机器人教员与博士团队（含 Pieter Abbeel、Sergey Levine、Trevor Darrell、Jitendra Malik 等）。
- 具身路线产出：近年持续主导 OpenVLA、Octo、VideoMimic 及 HeadLight（WAM 功能注意力头稀疏微调）等具身基础模型与机制解释性工作。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Roei Herzig](../people/Roei%20Herzig.md) · 任职 / 隶属 · Postdoctoral Scholar（rule_verified/verified）
- ← [Yuze Zhu](../people/Yuze%20Zhu.md) · 任职 / 隶属 · First Author / Researcher（rule_verified/verified）
- ← [Hongsuk Choi](../people/Hongsuk%20Choi.md) · 任职 / 隶属 · PhD Student（rule_verified/verified）
- ← [Yuvan Sharma](../people/Yuvan%20Sharma.md) · 任职 / 隶属 · Research Engineer（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [机器人需要多少训练数据？如何真正提升策略成功率？](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)

2026-12-03 · 来源：Voxel51 (Mohamad Louai Shehab) · Original Technical Survey & 9 Verified Primary Papers · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md) · [微信原件](../../../../raw/61d8ee7eac25634bd5dfd4dc3cb74fb00078fda814c4e40f6b7c9ee3209386a8) · 固定版本 `digest-material-61d8ee7eac25634bd5dfd4dc3cb74fb00078fda814c4e40f6b7c9ee3209386a8@1`

> 增加机器人训练数据的时长，并不能可靠地提高策略成功率。跨场景、物体和任务的多样性更加重要。Lin 等人的研究发现，当每个环境中的示范数据超过约 50 条后，性能提升就变得非常有限。

> 机器人领域已经出现了Scaling Laws，但这些定律预测的是验证损失（Validation Loss）。在 EgoScale 的实验环境中，验证损失与成功率存在相关性，但在 ABC 研究的 16 个检查点中，验证损失与真实世界成功率并无相关性（r = −0.04）。

关联一手材料：

- Scalable Behavior Cloning with Open Data, Training, and Evaluation (ABC)（BAIR (Berkeley AI Research) · Arthur Allshire et al.）· [原站](https://arxiv.org/abs/2606.27375) · [本地原件](../../../../raw/8e3fd509b436d6b8398df9512364d13d3d401f0a6096d9baf3f9721652c6a9cd) · 版本 `digest-material-8e3fd509b436d6b8398df9512364d13d3d401f0a6096d9baf3f9721652c6a9cd@1`
  > Abstract:We introduce ABC, a fully open-source stack for manipulation with behavior cloning. — 原文提取

### [Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)

2026-12-01 · 来源：Origami Robotics (Dexterity Night in SF) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md) · [微信原件](../../../../raw/8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812) · 固定版本 `digest-material-8630ed8d34d50e5dbc9bf1a070378b43969090d08af9cbae229640edd5ea1812@1`

> 在 Origami Robotics 的 Dexterity Night 圆桌《Robotics Experts Discuss Real2Sim2Real and the Future of Robot Learning》中，来自 Amazon FAR、World Labs、Physical Intelligence（PI）与伯克利 BAIR 的四位研究者指出：GPT-6 Astra 这类通用大模型已经能像操作电脑一样搭仿真、控机器人，大幅压缩研发周期，但在真实世界里依然动作迟缓，缺少带力的动态交互与底层物理直觉。

> 为什么重要：过去一年，遥操作手套、百万小时第一视角视频与 GPT-6 Astra 接连拉高了机器人学习的上限，也把一条核心分歧推到台前：要打通“真实→仿真→真实”（Real2Sim2Real）闭环并走向真实部署，究竟该靠更精确的物理建模和一致的硬件，还是靠更大的预训练模型与测试时适应抹平误差？四位一线研究者沿着数据、仿真、大模型、部署与硬件五条行业主线给出了各自的工程答案。

关联一手材料：

- Do as I Do: Dexterous Manipulation Data from Everyday Human Videos（UC Berkeley BAIR (Mahi Shafiullah et al.)）· [原站](https://arxiv.org/html/2606.19333v1) · [本地原件](../../../../raw/da17473e793ac80f1c81c907ff1a2110729cd80aea05df44c036ae9299359c45) · 版本 `digest-material-da17473e793ac80f1c81c907ff1a2110729cd80aea05df44c036ae9299359c45@1`
  > Do as I Do: Dexterous Manipulation Datafrom Everyday Human Videos Skip to main content Report GitHub Issue × Title: Content selection saved. Describe the issue below: Description: Submit without GitHub Submit in GitHub Why HTML? — 原文提取

### [Targeted Adaptation of World-Action Models via Interaction and Motion Heads](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)

2026-11-25 · 来源：UC Berkeley BAIR · U of T · USC · MIT (arXiv:2611.33963v1) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md) · [微信原件](../../../../raw/ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42) · 固定版本 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42@1`

> Abstract:World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Targeted Adaptation of World-Action Models via Interaction and Motion Heads (arXiv PDF Full Text)（UC Berkeley BAIR · U of T · USC · MIT）· [原站](https://arxiv.org/pdf/2611.33963v1) · [本地原件](../../../../raw/73c4efcc1b2fa25bb4bbe9363d4f0a6f4d5425bc16aa18d8e19400882171e208) · 版本 `digest-material-73c4efcc1b2fa25bb4bbe9363d4f0a6f4d5425bc16aa18d8e19400882171e208@1`
  > World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions. — 原文提取

### [Robot Policies：从 Imitation Learning 到 Token VLA](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md)

2026-11-24 · 来源：human five（Physical AI 课程实录整理 · 穿透 ACT / DAgger / RT-2 / FAST / OpenVLA-OFT / MolmoAct 八篇原论文） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md) · [微信原件](../../../../raw/67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70) · 固定版本 `digest-material-67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70@1`

> 今天我想介绍一下 Physical AI，主要讨论如何将你们已经学过的 Vision-Language Model（VLM）、Reinforcement Learning（RL）等技术与机器人结合起来，以及这些技术究竟是如何控制机器人的。

> Policy 输出目标 Action 的频率，通常远低于底层 Controller 实际运行的频率。

关联一手材料：

- AMP: Adversarial Motion Priors for Stylized Physics-Based Character Control（BAIR）· [原站](https://arxiv.org/abs/2104.02180) · [本地原件](../../../../raw/d0cbed5110a8e3439af506e75899e408ab84d85917cce544add880dc93015d57) · 版本 `digest-material-d0cbed5110a8e3439af506e75899e408ab84d85917cce544add880dc93015d57@1`
  > Abstract:Synthesizing graceful and life-like behaviors for physically simulated characters has been a fundamental challenge in computer animation. — 原文提取

### [BAIR at CoRL 2026：33 篇主会论文、10 项 Oral/Spotlight 与最佳论文奖全览](../../blogs/BAIR%20at%20CoRL%202026%EF%BC%9A33%20%E7%AF%87%E4%B8%BB%E4%BC%9A%E8%AE%BA%E6%96%87%E3%80%8110%20%E9%A1%B9%20Oral_Spotlight%20%E4%B8%8E%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%E5%A5%96%E5%85%A8%E8%A7%88.md)

2026-11-09 · 来源：BAIR (UC Berkeley) · CoRL 2026 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/BAIR%20at%20CoRL%202026%EF%BC%9A33%20%E7%AF%87%E4%B8%BB%E4%BC%9A%E8%AE%BA%E6%96%87%E3%80%8110%20%E9%A1%B9%20Oral_Spotlight%20%E4%B8%8E%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%E5%A5%96%E5%85%A8%E8%A7%88.md) · [微信原件](../../../../raw/deabeaa6585d5c7b7c628e093dbdb1940ead91d5a8456c0bed39906f87b92c4f) · 固定版本 `digest-material-deabeaa6585d5c7b7c628e093dbdb1940ead91d5a8456c0bed39906f87b92c4f@1`

> 【信源巡检核心摘要】 伯克利人工智能研究院（BAIR）于 2026 年 11 月 9 日发布 CoRL 2026（奥斯汀）研究总览：共入选 33 篇主会论文、10 项高光报告（3 篇 Oral 与 7 篇 Spotlight）及 4 篇 Late-Breaking Results 海报；包含 Negar Mehr 教授的 Early Career Keynote，以及斩获大会最佳论文奖（Best Conference Paper Award）的人形全身控制研究 SuperMimic。

关联一手材料：

- BAIR at CoRL 2026（BAIR (UC Berkeley)）· [原站](https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/) · [本地原件](../../../../raw/80bdccc6a9e25ff613f8376d0fde5f9f83c7731e7afb5b945459032d28e45281) · 版本 `digest-material-80bdccc6a9e25ff613f8376d0fde5f9f83c7731e7afb5b945459032d28e45281@1`
  > The Conference on Robot Learning (CoRL) takes place November 9–12, 2026, in Austin, Texas. — 原文提取

### [Sergey Levine：想采更好的机器人数据？竟然也可以用强化学习](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)

2026-11-04 · 来源：UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine) · arXiv:2610.39054 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md) · [微信原件](../../../../raw/53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347) · 固定版本 `digest-material-53b44df4e6bfdf657ed46de68c64c7020624a2eaaf0e6b1b9e3d50646f43d347@1`

> 人在遥操作给机器人采数据的时候，旁边有一个用强化学习训练出来的小模型，偷偷往人的操作里加一点点偏差，逼着人去把它纠正回来。

> 他说，模型想要真正有效，最重要的就是弄清楚需要什么样的数据，数据从哪里来，后续新增的数据又从哪里来。

关联一手材料：

- Robotic Data Inoculation (arXiv:2610.39054v1)（UC Berkeley BAIR (Qiyang Li, Zhiyuan Zhou, Charles Xu, Sergey Levine)）· [原站](https://arxiv.org/pdf/2610.39054) · [本地原件](../../../../raw/cdeee3543a2483da2b5573700128c0007ab7bc248eea09ba0930a04d6a2f998f) · 版本 `digest-material-cdeee3543a2483da2b5573700128c0007ab7bc248eea09ba0930a04d6a2f998f@1`
  > Abstract — Modern robot learning systems feed on high-quality demonstration data, and their performance hinges on coverage. — PDF p.1

### [SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md)

2026-10-20 · 来源：BAIR (UC Berkeley) · SuperMimic (arXiv:2610.28480) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md) · [微信原件](../../../../raw/86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207) · 固定版本 `digest-material-86303046c579baa2c856313033eb30cbc922926d21f7b38de72fcc37b8d75207@1`

> SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍 一手发布主体：BAIR 原始链接：https://arxiv.org/abs/2610.28480 发布日期：2026-10-20 归属赛道：具身智能 【信源巡检核心摘要】 BAIR（Qiayuan Liao、Pieter Abbeel、Koushil Sreenath 等）提出基于单个可微世界模型的人形机器人全身动作跟踪框架

> Liao、Pieter Abbeel、Koushil Sreenath 等）提出基于单个可微世界模型的人形机器人全身动作跟踪框架 SuperMimic：通过对短时域想象轨迹进行时间反向传播（BPTT）获取解析梯度，仅在 1 张 GPU 上训练 3 小时即可超越需 128 张 GPU 训练 7 天的 SOTA 无模型 PPO 基线（GPU 小时算力消耗减少超 1,000 倍）；在 129,514 段动捕动作基准上经 2 张 GPU 训练 9.8 小时实现

关联一手材料：

- SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model（Qiayuan Liao, Pieter Abbeel, Koushil Sreenath et al. (UC Berkeley BAIR)）· [原站](https://arxiv.org/abs/2610.28480) · [本地原件](../../../../raw/beba569fed61f92d6d54d6581c4fc0701862da6416310218f3ab26c831fd4e92) · 版本 `digest-material-beba569fed61f92d6d54d6581c4fc0701862da6416310218f3ab26c831fd4e92@1`
  > \[Page 2\] policies to track reference motion clips \[2\] drawn from large motion-capture (mocap) datasets \[1\]. — 原文提取
- SuperMimic Official Project Page & Compute Accounting FAQ（UC Berkeley BAIR · SuperMimic）· [原站](https://supermimic.github.io/) · [本地原件](../../../../raw/d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0) · 版本 `digest-material-d95d63b22d9af08a30b5df05b9fc034d1399a561036bcd73298b7c142c1b4fd0@1`
  > Humanoid whole-body control, trained with one differentiable world model. — 原文提取

### [Human Data EP04—Video：VideoMimic](../../blogs/Human%20Data%20EP04%E2%80%94Video%EF%BC%9AVideoMimic.md)

2025-11-04 · 来源：UC Berkeley BAIR · VideoMimic (arXiv:2505.03729) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Human%20Data%20EP04%E2%80%94Video%EF%BC%9AVideoMimic.md) · [微信原件](../../../../raw/d79294879f3062ac0397fb10c26a1be860663775947b03995411b5dce85aa472) · 固定版本 `digest-material-d79294879f3062ac0397fb10c26a1be860663775947b03995411b5dce85aa472@1`

> Human Data系列前三期我们都聚焦于利用人体动捕数据做人形机器人控制数据源的工作，分别是Human Data EP01-MoCap：TWIST，Human Data EP02—MoCap：GMT和Human Data EP03—MoCap：Exbody2。

> VideoMimic是一个可以让人形机器人通过用手机随手拍摄的人体视频学习动作的方法。这篇工作的一作之一是章俊一，他目前是UC Berkeley在读博士，导师是 Trevor Darrell教授，本科毕业于上海交通大学。这篇访谈有关于基于2D视频重建三维人体动态点云方法的介绍，有关于人体视频数据和高精度动捕数据金字塔的思考，也有关于人形机器人全身运动控制在RL还是IL方法选择上的探讨，非常有启发，推荐阅读。

关联一手材料：

- Visual Imitation Enables Contextual Humanoid Control（Arthur Allshire, Hongsuk Choi, Junyi Zhang et al. / arXiv）· [原站](https://arxiv.org/abs/2505.03729) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1ojQZE3P4uXIb-JsyuSyz_zqB1oLtJCdW/view?usp=drivesdk) · 版本 `digest-material-58d5d1eee387976024b9dcf19ee455ad1ba7150e47ed3284067df00ff4181230@1`
  > Figure 1: VIDEOMIMIC is a real-to-sim-to-real pipeline that converts monocular videos into transferable humanoid skills, letting robots learn context-aware behaviors (terrain-traversing, stairs-climbing, sitting) in a single policy. — PDF p.1


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Deepak Pathak（Skild AI）2026 年 AI Engineer 演讲视频页面返回脚本壳，未能自动提取完整逐字稿，仅核验视频标题与引用归属。 [线索](https://www.youtube.com/watch?v=jFHteJjRl8A)（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `pending_verification`：原文参考资料中仅列书目未附直链的文献（Ken Goldberg Science Robotics 2025 与 ICRA 2026 主旨演讲、Jim Fan MACHINA 2026 主旨演讲、Physical Intelligence π\*0.6、SCIZOR、DemInf、Geometric Entropy、Is Diversity All You Need）本次仅核验摘要或 Voxel51 转述口径，未逐页审计 PDF 全文实验表。 [线索](https://voxel51.com/blog/robot-policy-training-data)（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `not_disclosed`：Dream Machines 与 Voxel51 均未披露工业现场连续无监督运行千小时级平均无故障时间（MTBF）及跨多厂区产线泛化数据。 [线索](https://dream-machines.eu/blog/pi05-fine-tuning)（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Mohamad Louai Shehab --affiliated\_with--\> Voxel51)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Seohong Park --affiliated\_with--\> BAIR (Berkeley AI Research))：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Ken Goldberg --founded--\> Ambi Robotics)：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）（关联：[《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)）
- `unavailable`：YouTube 一手圆桌录像（MGs3DC7nwNM）未能直接提取英文字幕逐字稿，本篇中文对谈细节依托 SourceMind 编译整理稿，并与 Origami Robotics 官方博客及嘉宾论文交叉核验；此外主持人 2 在录像片段外未通过公开文字页面独立确认全名。 [线索](https://www.youtube.com/watch?v=MGs3DC7nwNM)（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `not_disclosed`：Origami Robotics 官方页面与圆桌未公开披露 Flow 五指机械手的整手重量、单指反射惯量实测克数、最大持续握持负载及量产单台售价，亦未披露 S1 手套在工厂试点的有效数据良率与客户采购金额。 [线索](https://www.origami-robotics.com/flow)（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `pending_verification`：圆桌口述提及的 100 Days of Hands 仅约 4% 可用比例、市面高端机械手 90—870 克等效惯量区间及 Physical Intelligence API 候补与合作伙伴数据交换条款，具体实验边界与商业条款仍待对照完整英文原声与官方 API 文档进一步核验。 [线索](https://arxiv.org/html/2606.19333v1)（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `unverified_claim`：实体关系入库跳过 (Quanting Xie (Daniel Xie) --founded--\> Origami Robotics)：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `unverified_claim`：实体关系入库跳过 (Origami Robotics --produces--\> Origami S1)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `unverified_claim`：实体关系入库跳过 (Origami Robotics --produces--\> Origami Flow)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `unverified_claim`：实体关系入库跳过 (Haozhi Qi --affiliated\_with--\> Amazon FAR)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `unverified_claim`：实体关系入库跳过 (Yunzhu Li --affiliated\_with--\> World Labs)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `unverified_claim`：实体关系入库跳过 (Stone Tao --affiliated\_with--\> Physical Intelligence)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `unverified_claim`：实体关系入库跳过 (Mahi Shafiullah --affiliated\_with--\> BAIR (Berkeley AI Research))：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `unverified_claim`：实体关系入库跳过 (Mahi Shafiullah --affiliated\_with--\> Amazon FAR)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)）
- `not_disclosed`：初始筛选 Next-Interaction Heads 需依赖标注了下一交互目标的数据集，而 Motion Heads 的光流相似度评分依赖当前帧指向前一帧的显式跨帧注意力矩阵，在无显式跨帧像素预测的新型 WAM 架构上的适用性尚未验证；此外真机测试仅限单臂 Franka 桌面短程重组，尚未覆盖移动操作与多手接触。 [线索](https://arxiv.org/pdf/2611.33963v1)（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `unverified_claim`：实体关系入库跳过 (Ken Jiankun Zheng --affiliated\_with--\> BAIR (Berkeley AI Research))：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `unverified_claim`：实体关系入库跳过 (Jacky Li --affiliated\_with--\> University of Toronto)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `unverified_claim`：实体关系入库跳过 (Yusen Luo --affiliated\_with--\> University of Southern California)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `unverified_claim`：实体关系入库跳过 (Chancharik Mitra --affiliated\_with--\> MIT CSAIL)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `unavailable`：原课程授课讲师、所属高校课程编号及英文原版 PPT / 课堂录音 URL 未在微信转载稿（human five）中披露，公网检索亦未定位到可直采的原始课程页面；文中提到的 GPT-5 / GPT-5.4 多机器人协作演示与 PPT 中 Gemini Robotics 2 作为 Planner 的案例缺完整课程视频与实验配置日志。（关联：[《Robot Policies：从 Imitation Learning 到 Token VLA》](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md)）
- `not_disclosed`：微信正文多处以定性示例替代原始论文量化基准（如未披露 ACT 实际动作块长 K=100、OpenVLA-OFT 在 LIBERO 76.5% 至 97.1% 与 26 倍吞吐提升、FAST 5 倍训练加速与 10k 小时扩展曲线），且原稿因 HTML 转写丢失全部行内 LaTeX 公式。（关联：[《Robot Policies：从 Imitation Learning 到 Token VLA》](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md)）
- `unavailable`：原巡检短链 https://bair.berkeley.edu/blog/2026/11/09/corl/ 返回 HTTP 404，已定位替换为实际官方博客 https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/；CoRL 官网 \`/program/awards\` 页静态提取未加载奖项列表，Best Conference Paper Award 由会议获奖公告与 SuperMimic 相关报道互证。 [线索](https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/)（关联：[《BAIR at CoRL 2026：33 篇主会论文、10 项 Oral/Spotlight 与最佳论文奖全览》](../../blogs/BAIR%20at%20CoRL%202026%EF%BC%9A33%20%E7%AF%87%E4%B8%BB%E4%BC%9A%E8%AE%BA%E6%96%87%E3%80%8110%20%E9%A1%B9%20Oral_Spotlight%20%E4%B8%8E%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%E5%A5%96%E5%85%A8%E8%A7%88.md)）
- `not_disclosed`：BAIR 日程总览截至 2026-11-08 统计范围不含主会 Demo 赛道，且未列出各篇论文的原始定量基准表，具体算法消融与真机成功率需下钻对应单篇论文导读。 [线索](https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/)（关联：[《BAIR at CoRL 2026：33 篇主会论文、10 项 Oral/Spotlight 与最佳论文奖全览》](../../blogs/BAIR%20at%20CoRL%202026%EF%BC%9A33%20%E7%AF%87%E4%B8%BB%E4%BC%9A%E8%AE%BA%E6%96%87%E3%80%8110%20%E9%A1%B9%20Oral_Spotlight%20%E4%B8%8E%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%E5%A5%96%E5%85%A8%E8%A7%88.md)）
- `not_disclosed`：论文（arXiv:2610.39054v1）仅在 7-DoF Franka Panda 桌面单臂（5D 增量动作空间、3,000–10,000 步过渡数据）上实证，未披露多任务大参数 VLA（如 π0.5）或双臂移动平台上的扩展实验，且开源代码仓库链接尚未在项目主页公开。 [线索](https://arxiv.org/pdf/2610.39054)（关联：[《Sergey Levine：想采更好的机器人数据？竟然也可以用强化学习》](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)）
- `pending_verification`：129,514 段动作（BONES-SEED 264.56 小时）上对比 SONIC 的 0 失败（vs 179 失败）测试均为两者的训练集动作且锁定了确定性仿真环境（摩擦 1.0、无观测噪声与域随机化），仅证明动作库记忆覆盖能力而非未见动作泛化能力；另官方尚未开放可复现的完整训练代码仓与多随机种子真机连续稳定性日志。 [线索](https://arxiv.org/abs/2610.28480)（关联：[《SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍》](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md)）
- `unverified_claim`：实体关系入库跳过 (Qiayuan Liao --affiliated\_with--\> BAIR)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍》](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md)）
- `unverified_claim`：实体关系入库跳过 (BAIR --produces--\> SuperMimic)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍》](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md)）
- `unavailable`：VideoMimic项目主页（videomimic.net）展示的多地形高分辨率真机测试原片及分场景完整试错日志未作结构化开放归档，保留原始视频素材缺口。（关联：[《Human Data EP04—Video：VideoMimic》](../../blogs/Human%20Data%20EP04%E2%80%94Video%EF%BC%9AVideoMimic.md)）
- `pending_verification`：论文（arXiv:2505.03729v5）未报告Unitree G1真机在非结构化楼梯、座椅与障碍物上的百次级量化成功率统计，且步态存在高频微幅碎步，真机长期零样本迁移稳定性尚未获第三方实验室独立复测。（关联：[《Human Data EP04—Video：VideoMimic》](../../blogs/Human%20Data%20EP04%E2%80%94Video%EF%BC%9AVideoMimic.md)）

- [《机器人需要多少训练数据？如何真正提升策略成功率？》](../../blogs/%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%9C%80%E8%A6%81%E5%A4%9A%E5%B0%91%E8%AE%AD%E7%BB%83%E6%95%B0%E6%8D%AE%EF%BC%9F%E5%A6%82%E4%BD%95%E7%9C%9F%E6%AD%A3%E6%8F%90%E5%8D%87%E7%AD%96%E7%95%A5%E6%88%90%E5%8A%9F%E7%8E%87%EF%BC%9F.md)：已穿透公众号「human five」转载线索至原发英文博客 Voxel51（Mohamad Louai Shehab，2026-11-04），并逐一拉取核验 EgoScale (arXiv:2602.16710)、ABC (arXiv:2606.27375)、Dream Machines π0.5 微调实证、Seohong Park《Behavioral cloning mystery》、Lin et al. (arXiv:2410.18647)、CUPID (arXiv:2506.19121)、DataMIL (arXiv:2505.09603)、Mulligan (arXiv:2610.05882)、Voxel51 Sim-to-Real Gap 及 Google DeepMind IMO 博客原文；发现 Dream Machines 干预实验与服务推理设置的关键边界条件。
- [《Real2Sim2Real圆桌：大模型能接管仿真与规划，但灵巧操作仍卡在数据、物理直觉与硬件惯量》](../../blogs/Real2Sim2Real%E5%9C%86%E6%A1%8C%EF%BC%9A%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%83%BD%E6%8E%A5%E7%AE%A1%E4%BB%BF%E7%9C%9F%E4%B8%8E%E8%A7%84%E5%88%92%EF%BC%8C%E4%BD%86%E7%81%B5%E5%B7%A7%E6%93%8D%E4%BD%9C%E4%BB%8D%E5%8D%A1%E5%9C%A8%E6%95%B0%E6%8D%AE%E3%80%81%E7%89%A9%E7%90%86%E7%9B%B4%E8%A7%89%E4%B8%8E%E7%A1%AC%E4%BB%B6%E6%83%AF%E9%87%8F.md)：已穿透 SourceMind 二手微信整理稿，定位一手出处为 Origami Robotics 官方 YouTube 频道发布的圆桌录像《Robotics Experts Discuss Real2Sim2Real and the Future of Robot Learning》（https://www.youtube.com/watch?v=MGs3DC7nwNM，同期活动合办方 RLWRLD 亦发布现场环节视频 H0HM7K8sxJs）。同步核验了四位嘉宾及主持人机构一手档案：Haozhi Qi（Amazon FAR / 芝加哥大学候任助理教授）、Yunzhu Li（World Labs 机器人负责人 / 哥伦比亚大学助理教授）、Stone Tao（Physical Intelligence 研究员 / ManiSkill3 第一作者）、Mahi Shafiullah（UC Berkeley BAIR 博士后 / Amazon FAR 成员 / Do as I Do 通讯作者），以及主办方 Origami Robotics 的 S1 数据手套、Flow 机械手与 YC Launch 公开信息。
- [《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)：已抓全 arXiv:2611.33963v1 HTML 全文（83,207 字符），核对 Next-Interaction Heads（K\_N=24）与 Motion Heads（K\_M=48）因果发现协议、推理消融（57.89% 暴跌至 0.94%/40.61%）、Zero-WAM/LingBot-VA RoboTwin（Table 1/2）及 7-DoF Franka 真机（Table 7/8，ZED 2i+ZED Mini）全部数据，并补齐全部 7 位作者及机构实体背景。
- [《Robot Policies：从 Imitation Learning 到 Token VLA》](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md)：触发线索为微信公众号 human five 于 2026-11-24 发布的《Robot Policies：从 Imitation Learning 到 Token VLA》（未披露原英文课程编号、讲师及原始 PPT/录音链接，且因微信 HTML 转写丢失行内 LaTeX 数学符号）。本工作台穿透核查并归档讲授脉络中 8 篇一手核心论文（ACT arXiv:2304.13705、DAgger arXiv:1011.0686、HG-DAgger arXiv:1810.02890、AMP arXiv:2104.02180、RT-2 arXiv:2307.15818、FAST arXiv:2501.09747、OpenVLA-OFT arXiv:2502.19645、MolmoAct arXiv:2508.07917），为各发布机构与代码仓补齐主页级 publisher\_accounts，补全缺失数学公式并联动站内 VLA 简史、RT-H、π0.5、MDP 五步闭环与 VLA 内部物理表征等已有导读；未公开的原始课堂录音/PPT 及定性省略的超参实验表保留规范缺口。
- [《BAIR at CoRL 2026：33 篇主会论文、10 项 Oral/Spotlight 与最佳论文奖全览》](../../blogs/BAIR%20at%20CoRL%202026%EF%BC%9A33%20%E7%AF%87%E4%B8%BB%E4%BC%9A%E8%AE%BA%E6%96%87%E3%80%8110%20%E9%A1%B9%20Oral_Spotlight%20%E4%B8%8E%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%E5%A5%96%E5%85%A8%E8%A7%88.md)：已纠正原巡检 404 链接并抓取 BAIR 官方博客全文（bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/）与 CoRL 2026 官方 Early Career Keynote 页面（corl.org/program/early-career-keynotes）；逐篇核对 33 篇主会论文（周一 10 篇、周二 11 篇、周三 12 篇）、3 篇 Oral（FPO++、EgoScale、SuperMimic）、7 篇 Spotlight（MEM、Diagnosing Compositional Generalization、Playful Agentic Robot Learning、GaP、LadderMan、ResSafe、TANGO）与 4 篇 LBR 海报及周四 Workshop 布局，揭示 BAIR 论文与 NVIDIA GEAR、Physical Intelligence、Amazon FAR 的高比例联合署名结构。
- [《Sergey Levine：想采更好的机器人数据？竟然也可以用强化学习》](../../blogs/Sergey%20Levine%EF%BC%9A%E6%83%B3%E9%87%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%95%B0%E6%8D%AE%EF%BC%9F%E7%AB%9F%E7%84%B6%E4%B9%9F%E5%8F%AF%E4%BB%A5%E7%94%A8%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0.md)：已抓取并全文核验一手论文 Robotic Data Inoculation (arXiv:2610.39054v1, 2026-10-28, 16 页 PDF, 47,449 字符) 与官方项目主页 data-inoculation.github.io；完整校验 Algorithm 1 公式、3 项 Franka 真机任务与 Table 1-7 全量逐种子实验及超参数数据，并挂接 UC Berkeley、BAIR、Sergey Levine 及三位共同作者实体与关系边。
- [《SuperMimic（BAIR / CoRL 2026 最佳论文）：单个可微世界模型将人形全身控制算力降低超 1,000 倍》](../../blogs/SuperMimic%EF%BC%88BAIR%20_%20CoRL%202026%20%E6%9C%80%E4%BD%B3%E8%AE%BA%E6%96%87%EF%BC%89%EF%BC%9A%E5%8D%95%E4%B8%AA%E5%8F%AF%E5%BE%AE%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%B0%86%E4%BA%BA%E5%BD%A2%E5%85%A8%E8%BA%AB%E6%8E%A7%E5%88%B6%E7%AE%97%E5%8A%9B%E9%99%8D%E4%BD%8E%E8%B6%85%201%2C000%20%E5%80%8D.md)：已抓取并归档 SuperMimic 19 页 arXiv:2610.28480v3 论文 PDF 全文及官方项目页 supermimic.github.io；穿透核查 SONIC（128 张 L40 GPU 训练 168 小时、约 21,000 GPU-h、611 小时数据）与 SuperMimic（1 张 H100 训练 3 小时超越 0.90 归一化回报，2 张 H100 训练 9.8 小时在 129,514 段 BONES-SEED 264.56 小时动作实现 0 失败）的硬件与数据口径折算，拆解 0.007–0.011 动力学误差稳定性、\>10 倍至 62 倍想象吞吐加速与 ~64 倍步数降幅，并标注仅平地无地形物体交互、129,514 片段仅测训练集覆盖率与省略外力冲击扰动等边界。
- [《Human Data EP04—Video：VideoMimic》](../../blogs/Human%20Data%20EP04%E2%80%94Video%EF%BC%9AVideoMimic.md)：完成来源核查与一手PDF精读核对：VideoMimic（arXiv:2505.03729v5，CoRL 2025 Best Student Paper，项目页 videomimic.net 验证）证实了基于MonST3R/MegaSaM+NKSR的real-to-sim-to-real框架可行性（SLOPER4D WA-MPJPE 112.13），但论文Table 6与Fig 6实证揭示其全集仅123段自拍+10段LaFAN（90%/10%配比），且剥离Stage 1 MoCap预训练后成功率剧降至约0.1，访谈所述视频替代动捕存在明确工程前提；缺口留存真机量化统计与第三方复现。
