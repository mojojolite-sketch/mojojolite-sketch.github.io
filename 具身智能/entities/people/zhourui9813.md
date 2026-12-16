# zhourui9813

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：DexRoam 策略训练仓库维护者。 DexRoam 数据集发布入口。
- 关联账号与官方入口：
  - GitHub（zhourui9813）：[账号主页](https://github.com/zhourui9813) · 登记对象 `digest-publisher-3f43a7baf2868ef2b265d7c7` — DexRoam 策略训练仓库维护者。
  - Hugging Face（zhourui9813）：[账号主页](https://huggingface.co/zhourui9813) · 登记对象 `digest-publisher-8331fd1ef78ba07100fd1339` — DexRoam 数据集发布入口。

<!-- curated-profile:begin -->
## 背景与核心定位
- 账号归属与核心履历：本条目对应香港科技大学（[HKUST](../labs/Hong%20Kong%20University%20of%20Science%20and%20Technology%20%28HKUST%29.md)）计算机与人工智能方向 2026 级博士生周睿（[Rui Zhou](Rui%20Zhou.md)）的 GitHub 开发者账号（[github.com/zhourui9813](https://github.com/zhourui9813)），博士导师为 [Sirui Han](Sirui%20Han.md) 与郭毅可教授；本科毕业于武汉大学电子信息工程专业（2022–2026），曾任清华大学 EVAR Lab、北京大学 HMI Lab 及北京智源研究院（[BAAI](../labs/Beijing%20Academy%20of%20Artificial%20Intelligence%20%28BAAI%29.md)）科研实习生。
- 核心研究与开源主业：聚焦移动双臂灵巧操作与人类第一视角全身示范迁移，共同第一作者发表 CoRL 2026 论文 DexRoam（[arXiv:2609.35761](https://arxiv.org/abs/2609.35761)）并维护运动捕捉对齐与 VLA 训练代码库，实证无追踪器头显人类示范可将星尘智能 Astribot + XHand 真机数据需求减半（[DexRoam 项目主页](https://dexroam.github.io/)）。
<!-- curated-profile:end -->

## 1. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《DexRoam（CoRL 2026）拆解：无追踪器人类采集、三阶段显式对齐与…》（1 条）

关联文章：[《DexRoam（CoRL 2026）拆解：无追踪器人类采集、三阶段显式对齐与 56 维全身 VLA 放大器边界》](../../blogs/%E5%AF%B9%E8%AF%9D%20DexRoam%20%E4%BD%9C%E8%80%85%E5%91%A8%E7%9D%BF%EF%BC%8C%E8%B0%88%E4%BA%BA%E7%B1%BB%E7%A4%BA%E8%8C%83%E5%A6%82%E4%BD%95%E5%8F%98%E6%88%90%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8A%A8%E4%BD%9C%E6%95%B0%E6%8D%AE.md)

- 这个也有趣

> 导读要点：观点：HKUST 与 BAAI 提出的 DexRoam 借消费级 Quest 3 + ZED Mini 无追踪器采集与三阶段显式对齐，将人类示范直接映射为 56 维全身连续动作块，使 GR00T N1.7 与 π0.5 在 5 项真机任务上平均成功率翻倍（29%→56%、32%→57%）并省去约一半遥操作预算；但其零样本成功率为 0%，本质是需 10–25 条真机轨迹激活的分布放大器。


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [DexRoam（CoRL 2026）拆解：无追踪器人类采集、三阶段显式对齐与 56 维全身 VLA 放大器边界](../../blogs/%E5%AF%B9%E8%AF%9D%20DexRoam%20%E4%BD%9C%E8%80%85%E5%91%A8%E7%9D%BF%EF%BC%8C%E8%B0%88%E4%BA%BA%E7%B1%BB%E7%A4%BA%E8%8C%83%E5%A6%82%E4%BD%95%E5%8F%98%E6%88%90%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8A%A8%E4%BD%9C%E6%95%B0%E6%8D%AE.md)

2026-11-23 · 来源：arXiv:2609.35761 · HKUST & BAAI (CoRL 2026) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%AF%B9%E8%AF%9D%20DexRoam%20%E4%BD%9C%E8%80%85%E5%91%A8%E7%9D%BF%EF%BC%8C%E8%B0%88%E4%BA%BA%E7%B1%BB%E7%A4%BA%E8%8C%83%E5%A6%82%E4%BD%95%E5%8F%98%E6%88%90%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8A%A8%E4%BD%9C%E6%95%B0%E6%8D%AE.md) · [微信原件](../../../../raw/ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7) · 固定版本 `digest-material-ab649be1995fda03fe15f85d7f196ffd9a7c7be73d49069559ebd58d87267ee7@1`

> 在大会接收的论文中，香港科技大学、北京智源人工智能研究院、北京大学、北京航空航天大学和中国科学院自动化研究所联合公开了《DexRoam: Learning Mobile Bimanual Dexterous Manipulation from Egocentric Whole-Body Human Demonstrations》（《从第一视角人类全身示范中学习移动双臂灵巧操作》）。

> 在加入人类示范数据后，团队报告了两种视觉语言动作模型（Vision-Language-Action，VLA）的性能提升：GR00T N1.7 的平均任务成功率由 29% 提高至 56%，π0.5 则由 32% 提高至 57%。在另外一组专门比较真机数据用量的实验中，部分设置用一半的真机示范就达到了纯真机训练的水平。

关联一手材料：

- DexRoam: Learning Mobile Bimanual Dexterous Manipulation from Egocentric Whole-Body Human Demonstrations (arXiv:2609.35761)（HKUST, BAAI, Peking University, Beihang University & CASIA）· [原站](https://arxiv.org/abs/2609.35761) · [本地原件](../../../../raw/48a0c15ce7242b9ddb9d6265144a498261dfba1c57c53a90fff3961a09ba39e0) · 版本 `digest-material-48a0c15ce7242b9ddb9d6265144a498261dfba1c57c53a90fff3961a09ba39e0@1`
  > Mobile bimanual dexterous manipulation requires continuous coordination of locomotion, whole-body motion, and finger-level dexterity within a single trajectory, creating a severe robot demonstration bottleneck. — 原文提取
- DexRoam Official Project Page（DexRoam Team (HKUST & BAAI)）· [原站](https://dexroam.github.io/) · [本地原件](../../../../raw/658732fab1fe4410349eb4359992df4929bfb2f13ddbb03f28e9b37bc63580ba) · 版本 `digest-material-658732fab1fe4410349eb4359992df4929bfb2f13ddbb03f28e9b37bc63580ba@1`
  > DexRoam unlocks motion-level human data for mobile bimanual dexterous manipulation by transforming egocentric whole-body demonstrations into a continuous, coupled, robot-compatible action space. — 原文提取
- DexRoam: Human Motion Capture and Human-Robot Alignment Code（zhourui9813 (GitHub)）· [原站](https://github.com/zhourui9813/DexRoam) · [本地原件](../../../../raw/b8b4bbdb2e2480c1b270e6e88b843d1a6777ec5e0e15b0f09bd7ab397f6cc75a) · 版本 `digest-material-b8b4bbdb2e2480c1b270e6e88b843d1a6777ec5e0e15b0f09bd7ab397f6cc75a@2`
  > DexRoam unlocks motion-level human data for mobile bimanual dexterous manipulation by transforming egocentric whole-body demonstrations into a continuous, coupled, robot-compatible action space. — 原文提取
- DexRoam-Policy-Training: OpenPI π0.5 & GR00T N1.7 VLA Training Code（zhourui9813 (GitHub)）· [原站](https://github.com/zhourui9813/DexRoam-Policy-Training) · [本地原件](../../../../raw/722581810ccfeb4ee36757b39a13a761b9f85a42d4cdcc83c513a716d62f5012) · 版本 `digest-material-722581810ccfeb4ee36757b39a13a761b9f85a42d4cdcc83c513a716d62f5012@1`
  > This repository contains the VLA training code for DexRoam: Learning Mobile Bimanual Dexterous Manipulation from Egocentric Whole-Body Human Demonstrations, built on the OpenPI π0.5 codebase from Physical Intelligence and the Isaac GR00T N1.7 codebase from NVIDIA. — 原文提取
- DexRoam\_Realworld\_Data (Push Chair and Close Laptop 50-Episode Sample)（zhourui9813 (Hugging Face)）· [原站](https://huggingface.co/datasets/zhourui9813/DexRoam_Realworld_Data) · [本地原件](../../../../raw/0786b946076f1d440d236d9ec3617448fcc5e19128d9a58a26aebfffbe107580) · 版本 `digest-material-0786b946076f1d440d236d9ec3617448fcc5e19128d9a58a26aebfffbe107580@1`
  > This repository contains real-robot demonstrations of an Astribot robot pushing a chair and then closing a laptop. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Hugging Face 仓 zhourui9813/DexRoam\_Realworld\_Data 当前仅作为格式样例公开「推椅子合电脑」单任务 50 条真机 HDF5（约 20.7 分钟 / 227.3 GiB），其余 4 项真机任务及全部人类无追踪器示范原始库尚未开放下载。 [线索](https://huggingface.co/datasets/zhourui9813/DexRoam_Realworld_Data)（关联：[《DexRoam（CoRL 2026）拆解：无追踪器人类采集、三阶段显式对齐与 56 维全身 VLA 放大器边界》](../../blogs/%E5%AF%B9%E8%AF%9D%20DexRoam%20%E4%BD%9C%E8%80%85%E5%91%A8%E7%9D%BF%EF%BC%8C%E8%B0%88%E4%BA%BA%E7%B1%BB%E7%A4%BA%E8%8C%83%E5%A6%82%E4%BD%95%E5%8F%98%E6%88%90%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8A%A8%E4%BD%9C%E6%95%B0%E6%8D%AE.md)）
- `not_disclosed`：论文附录 C 定性指出「因缺少力觉/触觉反馈导致未抓紧掉落」为首要真机失败原因，但未定量统计各失败模式在全部测试失败样本中的占比，亦未验证跨任务人类示范正迁移或人形机器人本体迁移。 [线索](https://arxiv.org/abs/2609.35761)（关联：[《DexRoam（CoRL 2026）拆解：无追踪器人类采集、三阶段显式对齐与 56 维全身 VLA 放大器边界》](../../blogs/%E5%AF%B9%E8%AF%9D%20DexRoam%20%E4%BD%9C%E8%80%85%E5%91%A8%E7%9D%BF%EF%BC%8C%E8%B0%88%E4%BA%BA%E7%B1%BB%E7%A4%BA%E8%8C%83%E5%A6%82%E4%BD%95%E5%8F%98%E6%88%90%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8A%A8%E4%BD%9C%E6%95%B0%E6%8D%AE.md)）

- [《DexRoam（CoRL 2026）拆解：无追踪器人类采集、三阶段显式对齐与 56 维全身 VLA 放大器边界》](../../blogs/%E5%AF%B9%E8%AF%9D%20DexRoam%20%E4%BD%9C%E8%80%85%E5%91%A8%E7%9D%BF%EF%BC%8C%E8%B0%88%E4%BA%BA%E7%B1%BB%E7%A4%BA%E8%8C%83%E5%A6%82%E4%BD%95%E5%8F%98%E6%88%90%E6%9C%BA%E5%99%A8%E4%BA%BA%E5%8A%A8%E4%BD%9C%E6%95%B0%E6%8D%AE.md)：已穿透至 CoRL 2026 录用论文全文（arXiv:2609.35761v1 HTML 全文，2026-09-28 提交）、官方项目主页（dexroam.github.io）、双开源代码仓（zhourui9813/DexRoam 与 DexRoam-Policy-Training）、HuggingFace 数据集（DexRoam\_Realworld\_Data）及一作周睿（Rui Zhou）与通讯作者韩斯睿（Sirui Han）个人学术主页；同时结合库内 Ego4WAM、OmniTacTune/MimicTouch 与 Pixel-UMI 完成边界横比。42 号电波访谈文章退居触发线索，未公开的其余 4 项任务完整训练集与触觉故障比例留作规范缺口。
