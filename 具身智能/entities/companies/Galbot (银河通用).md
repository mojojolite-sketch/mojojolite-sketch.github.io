# Galbot (银河通用)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：Galaxy General Robotics 官方网站。 GalaxyGeneralRobotics GitHub 组织。
- 关联账号与官方入口：
  - GitHub（Galbot (银河通用)）：[账号主页](https://github.com/GalaxyGeneralRobotics) · 登记对象 `digest-publisher-6c83be5b12a2843b65a6caf5` — GalaxyGeneralRobotics GitHub 组织。
  - Official Website（Galbot (银河通用)）：[机构／作者主页](https://www.galbot.com/) · 登记对象 `digest-publisher-c8cb62d3d106a7f1c3292fe4` — Galaxy General Robotics 官方网站。

<!-- curated-profile:begin -->
## 公司概况与技术路线
- 主体定位：北京银河通用机器人有限公司（Galbot，官网 [galbot.com](https://www.galbot.com/)，GitHub 组织 `GalaxyGeneralRobotics`），由北京大学助理教授王鹤担任创始人兼 CTO，聚焦具身大模型、仿真合成数据管线与轮式/双足人形全身智能。
- 研究与开源布局：联合清华大学、北京大学持续输出全身运动控制与具身策略研究，2026 年相继提出零样本全身跟踪器 Humanoid-GPT（CVPR 2026）与逆序全身智能框架 ALV（arXiv:2611.37854），并在商业端推进零售、医药与工业场景通用机器人部署。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Tsinghua University](../labs/Tsinghua%20University.md) · 合作 / 联合研发 · joint\_research（rule_verified/verified）
- → [Peking University](../labs/Peking%20University.md) · 合作 / 联合研发 · joint\_research（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能](../../blogs/%E6%B8%85%E5%8D%8E%E3%80%81%E5%8C%97%E5%A4%A7%E4%B8%8E%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%E6%8F%90%E5%87%BAALV%EF%BC%9A%E6%8A%8AVLA%E5%80%92%E8%BF%87%E6%9D%A5%EF%BC%8C%E4%BB%8E%E5%8A%A8%E4%BD%9C%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E5%85%A8%E8%BA%AB%E6%99%BA%E8%83%BD.md)

2026-12-01 · 来源：Tsinghua University · Peking University · Galbot (arXiv:2611.37854) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%B8%85%E5%8D%8E%E3%80%81%E5%8C%97%E5%A4%A7%E4%B8%8E%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%E6%8F%90%E5%87%BAALV%EF%BC%9A%E6%8A%8AVLA%E5%80%92%E8%BF%87%E6%9D%A5%EF%BC%8C%E4%BB%8E%E5%8A%A8%E4%BD%9C%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E5%85%A8%E8%BA%AB%E6%99%BA%E8%83%BD.md) · [微信原件](../../../../raw/e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8) · 固定版本 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8@1`

> 清华大学、北京大学与银河通用提出的 ALV，把人形机器人的学习顺序倒了过来：先学会稳定地运动，再根据文字指令做动作，最后结合相机完成眼前的任务。动作、语言、视觉，正好对应 ALV 的三个阶段。

> 为什么重要：要采集一段人形机器人能用的示范，既要让双臂、双腿和躯干配合起来，也要保证平衡和接触稳定。这样的数据很难大量获得。ALV 先利用更丰富的人体动作学会运动，再用稀缺的视觉示范教机器人做具体任务，让已有的全身运动能力成为后续 VLA 学习的基础。

关联一手材料：

- ALV: Advancing Whole-Body Intelligence in Reverse, from Action to Language to Vision (arXiv:2611.37854)（Tsinghua University · Peking University · Galbot）· [原站](https://arxiv.org/html/2611.37854v1) · [本地原件](../../../../raw/26824771b76648e4fd9d976d7b6f3602e004be7929f1ba2ed0fb37f9c89b7462) · 版本 `digest-material-26824771b76648e4fd9d976d7b6f3602e004be7929f1ba2ed0fb37f9c89b7462@2`
  > Vision-language-action and world-action models have advanced robotic manipulation by learning from large-scale demonstrations. — 原文提取
- ALV Project Page: Advancing Whole-Body Intelligence in Reverse（Tsinghua University · Peking University · Galbot）· [原站](https://galaxygeneralrobotics.github.io/alv/) · [本地原件](../../../../raw/b1724b666f328b314ea48fc38a25927bac2d4c3ca3fe3a7f713dc06d39a8c460) · 版本 `digest-material-b1724b666f328b314ea48fc38a25927bac2d4c3ca3fe3a7f713dc06d39a8c460@2`
  > A flow-matching diffusion transformer learns to generate motion in this space from 1,175 h of captioned motion, acquiring a broad repertoire of whole-body behaviors without visual demonstrations. — 原文提取
- GalaxyGeneralRobotics/ALV Official GitHub Repository（Tsinghua University · Peking University · Galbot）· [原站](https://github.com/GalaxyGeneralRobotics/ALV) · [本地原件](../../../../raw/9f0f5f60d9199281d49ebc5bcf0f734f2b88a8185b1a714af77a7274b15f340b) · 版本 `digest-material-9f0f5f60d9199281d49ebc5bcf0f734f2b88a8185b1a714af77a7274b15f340b@3`
  > realized trajectories: an action space grounded in what the robot can actually perform. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：GitHub 官方仓库 GalaxyGeneralRobotics/ALV 明确声明仅开源 Action 分词器与 Language 阶段（ALV-L / ALV-L-S）代码，Vision 阶段后训练代码（HumanoidArena / SIMPLE / 真机家务 VLA 管线）未包含在本次开源发布中，且自采 2,530 小时人体动捕数据与 11.1 小时物理 G1 遥操作数据未公开下载。 [线索](https://github.com/GalaxyGeneralRobotics/ALV)（关联：[《清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能》](../../blogs/%E6%B8%85%E5%8D%8E%E3%80%81%E5%8C%97%E5%A4%A7%E4%B8%8E%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%E6%8F%90%E5%87%BAALV%EF%BC%9A%E6%8A%8AVLA%E5%80%92%E8%BF%87%E6%9D%A5%EF%BC%8C%E4%BB%8E%E5%8A%A8%E4%BD%9C%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E5%85%A8%E8%BA%AB%E6%99%BA%E8%83%BD.md)）
- `not_disclosed`：SwitchBench 在线指令切换耗时（周期 1.22 秒、中断 0.80 秒）仅在仿真 Humanoid-GPT 时钟下测得，论文 Appendix C.5 明确披露物理 Unitree G1 真机的指令切换起始响应延迟（onset latency）未在该基准中实测；同时真机四项家务（Table S11）仅做单任务微调各 5 次测试，未报告跨任务统一策略、未见物体泛化或多随机种子方差。 [线索](https://arxiv.org/html/2611.37854v1)（关联：[《清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能》](../../blogs/%E6%B8%85%E5%8D%8E%E3%80%81%E5%8C%97%E5%A4%A7%E4%B8%8E%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%E6%8F%90%E5%87%BAALV%EF%BC%9A%E6%8A%8AVLA%E5%80%92%E8%BF%87%E6%9D%A5%EF%BC%8C%E4%BB%8E%E5%8A%A8%E4%BD%9C%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E5%85%A8%E8%BA%AB%E6%99%BA%E8%83%BD.md)）
- `unverified_claim`：实体关系入库跳过 (王鹤 (He Wang) --founded--\> Galbot (银河通用))：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）（关联：[《清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能》](../../blogs/%E6%B8%85%E5%8D%8E%E3%80%81%E5%8C%97%E5%A4%A7%E4%B8%8E%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%E6%8F%90%E5%87%BAALV%EF%BC%9A%E6%8A%8AVLA%E5%80%92%E8%BF%87%E6%9D%A5%EF%BC%8C%E4%BB%8E%E5%8A%A8%E4%BD%9C%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E5%85%A8%E8%BA%AB%E6%99%BA%E8%83%BD.md)）
- `unverified_claim`：实体关系入库跳过 (王鹤 (He Wang) --affiliated\_with--\> Peking University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能》](../../blogs/%E6%B8%85%E5%8D%8E%E3%80%81%E5%8C%97%E5%A4%A7%E4%B8%8E%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%E6%8F%90%E5%87%BAALV%EF%BC%9A%E6%8A%8AVLA%E5%80%92%E8%BF%87%E6%9D%A5%EF%BC%8C%E4%BB%8E%E5%8A%A8%E4%BD%9C%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E5%85%A8%E8%BA%AB%E6%99%BA%E8%83%BD.md)）
- `unverified_claim`：实体关系入库跳过 (弋力 (Li Yi) --affiliated\_with--\> Tsinghua University)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能》](../../blogs/%E6%B8%85%E5%8D%8E%E3%80%81%E5%8C%97%E5%A4%A7%E4%B8%8E%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%E6%8F%90%E5%87%BAALV%EF%BC%9A%E6%8A%8AVLA%E5%80%92%E8%BF%87%E6%9D%A5%EF%BC%8C%E4%BB%8E%E5%8A%A8%E4%BD%9C%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E5%85%A8%E8%BA%AB%E6%99%BA%E8%83%BD.md)）

- [《清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能》](../../blogs/%E6%B8%85%E5%8D%8E%E3%80%81%E5%8C%97%E5%A4%A7%E4%B8%8E%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%E6%8F%90%E5%87%BAALV%EF%BC%9A%E6%8A%8AVLA%E5%80%92%E8%BF%87%E6%9D%A5%EF%BC%8C%E4%BB%8E%E5%8A%A8%E4%BD%9C%E5%BC%80%E5%A7%8B%E6%9E%84%E5%BB%BA%E5%85%A8%E8%BA%AB%E6%99%BA%E8%83%BD.md)：已穿透核验 arXiv:2611.37854v1（含正文及 Appendix A–C / Table S1–S11 全文）、官方项目页及 GitHub 仓库 GalaxyGeneralRobotics/ALV。核实全部实验数值（12.08 mm / 12.78 mm MPJPE、Noitom R@3 90.4、SwitchBench 40.0%/48.8%、HumanoidArena 79.0%、SIMPLE 239/360、物理 G1 四任务 4/5、4/5、5/5、2/5），同时确认 GitHub 暂未释放 Vision 阶段代码与私有数据集，物理 G1 切换延迟未量化，SIMPLE 核心五任务 L0–L2 仍落后 Holo-M / λ0 / Ψ0 等同业方法。
