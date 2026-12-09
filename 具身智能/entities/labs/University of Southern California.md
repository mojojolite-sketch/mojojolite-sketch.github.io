# University of Southern California

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：南加州大学官网
- 关联账号与官方入口：
  - Official University Site（University of Southern California）：[机构／作者主页](https://www.usc.edu/) · 登记对象 `digest-publisher-53cf0e0d6efd71ed2e35ff1f` — 南加州大学官网

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构概况：南加州大学（University of Southern California, USC）Viterbi 工程学院在机器人学习、具身导航与多模态交互方向拥有活跃研究集群。
- 近期关联：通过研究成员 Yusen Luo 参与 HeadLight（arXiv:2611.33963）世界动作模型稀疏微调及跨架构评测研究。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Yipeng Gao](../people/Yipeng%20Gao.md) · 任职 / 隶属 · Co-First Author (RoboCodeVerse)（rule_verified/verified）
- ← [Zeqing Wang](../people/Zeqing%20Wang.md) · 任职 / 隶属 · Co-Author (RoboCodeVerse)（rule_verified/verified）
- ← [Xinlei Yu](../people/Xinlei%20Yu.md) · 任职 / 隶属 · Co-First Author (RoboCodeVerse)（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Targeted Adaptation of World-Action Models via Interaction and Motion Heads](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)

2026-11-25 · 来源：UC Berkeley BAIR · U of T · USC · MIT (arXiv:2611.33963v1) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md) · [微信原件](../../../../raw/ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42) · 固定版本 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42@1`

> Abstract:World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Targeted Adaptation of World-Action Models via Interaction and Motion Heads (arXiv PDF Full Text)（UC Berkeley BAIR · U of T · USC · MIT）· [原站](https://arxiv.org/pdf/2611.33963v1) · [本地原件](../../../../raw/73c4efcc1b2fa25bb4bbe9363d4f0a6f4d5425bc16aa18d8e19400882171e208) · 版本 `digest-material-73c4efcc1b2fa25bb4bbe9363d4f0a6f4d5425bc16aa18d8e19400882171e208@1`
  > World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：初始筛选 Next-Interaction Heads 需依赖标注了下一交互目标的数据集，而 Motion Heads 的光流相似度评分依赖当前帧指向前一帧的显式跨帧注意力矩阵，在无显式跨帧像素预测的新型 WAM 架构上的适用性尚未验证；此外真机测试仅限单臂 Franka 桌面短程重组，尚未覆盖移动操作与多手接触。 [线索](https://arxiv.org/pdf/2611.33963v1)（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `unverified_claim`：实体关系入库跳过 (Ken Jiankun Zheng --affiliated\_with--\> BAIR (Berkeley AI Research))：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `unverified_claim`：实体关系入库跳过 (Jacky Li --affiliated\_with--\> University of Toronto)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `unverified_claim`：实体关系入库跳过 (Yusen Luo --affiliated\_with--\> University of Southern California)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `unverified_claim`：实体关系入库跳过 (Chancharik Mitra --affiliated\_with--\> MIT CSAIL)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）

- [《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)：已抓全 arXiv:2611.33963v1 HTML 全文（83,207 字符），核对 Next-Interaction Heads（K\_N=24）与 Motion Heads（K\_M=48）因果发现协议、推理消融（57.89% 暴跌至 0.94%/40.61%）、Zero-WAM/LingBot-VA RoboTwin（Table 1/2）及 7-DoF Franka 真机（Table 7/8，ZED 2i+ZED Mini）全部数据，并补齐全部 7 位作者及机构实体背景。
