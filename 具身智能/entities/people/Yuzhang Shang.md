# Yuzhang Shang

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：VLA-Thinker 通讯作者
- 关联账号与官方入口：
  - arXiv（Yuzhang Shang）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Shang%2C+Yuzhang) · 登记对象 `digest-publisher-3f089d08e6f7b3d86128f7bd` — VLA-Thinker 通讯作者

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与所属机构：中佛罗里达大学（University of Central Florida, UCF）计算机视觉与具身智能方向研究员/教研人员，担任 VLA-Thinker（arXiv:2603.14523v1）通讯作者及 AdaTooler-V 等多模态自适应工具推理研究合作者。
- 核心研究主业：聚焦高效多模态大语言模型、视觉工具推理（Thinking-with-Image）与具身 Vision-Language-Action（VLA）策略后训练优化。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → University of Central Florida · 任职 / 隶属 · Corresponding Author (VLA-Thinker)（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning](../../blogs/VLA-Thinker_%20Boosting%20Vision-Language-Action%20Models%20through%20Thinking-with-Image%20Reasoning.md)

2026-03-15 · 来源：arXiv:2603.14523 · VLA-Thinker (UCF / NVIDIA Research) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/VLA-Thinker_%20Boosting%20Vision-Language-Action%20Models%20through%20Thinking-with-Image%20Reasoning.md) · [微信原件](../../../../raw/9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f) · 固定版本 `digest-material-9e4ce44575e91491faec7d6c9261a49bcfd3029ce60aa43650cd8dc89becec5f@1`

> Abstract:Vision-Language-Action (VLA) models have shown promising capabilities for embodied intelligence, but most existing approaches rely on text-based chain-of-thought reasoning where visual inputs are treated as static context.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning (Full Paper HTML)（University of Central Florida · NVIDIA Research）· [原站](https://arxiv.org/html/2603.14523v1) · [本地原件](../../../../raw/ca1987081b4419b047533a5c5b3ff333baa08d191928627e729b5859b02178d9) · 版本 `digest-material-ca1987081b4419b047533a5c5b3ff333baa08d191928627e729b5859b02178d9@1`
  > Enabling Vision–Language–Action (VLA) models to “think before acting” via Chain-of-Thought (CoT) reasoning has emerged as a promising direction for improving data efficiency and decision robustness in embodied intelligence. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：论文项目主页链接的 GitHub 代码仓库（https://github.com/CYWang735/VLAThinker）截至 2026-12-03 返回 HTTP 404 Not Found，训练与评测代码尚未公开可拉取；HuggingFace 已可访问 VLA-Thinker-SFT / VLA-Thinker-7B 模型与 CoT 数据集。 [线索](https://github.com/CYWang735/VLAThinker)（关联：[《VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning》](../../blogs/VLA-Thinker_%20Boosting%20Vision-Language-Action%20Models%20through%20Thinking-with-Image%20Reasoning.md)）
- `not_disclosed`：论文未披露真实物理机械臂实测数据（仅覆盖 LIBERO 与 RoboTwin 2.0 仿真基准），且未给出配备腕部双视角的完整 OpenVLA-OFT 在相同 SFT+GRPO 管线下的对照消融。 [线索](https://arxiv.org/html/2603.14523v1)（关联：[《VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning》](../../blogs/VLA-Thinker_%20Boosting%20Vision-Language-Action%20Models%20through%20Thinking-with-Image%20Reasoning.md)）

- [《VLA-Thinker: Boosting Vision-Language-Action Models through Thinking-with-Image Reasoning》](../../blogs/VLA-Thinker_%20Boosting%20Vision-Language-Action%20Models%20through%20Thinking-with-Image%20Reasoning.md)：已穿透 arXiv:2603.14523v1 全文、项目主页与 HuggingFace 模型/数据集仓库：VLA-Thinker 基于 OpenVLA-OFT (LLaMA2-7B) 构建动态 ZOOM-IN 交错视觉推理，经 Qwen3-VL-30B-A3B-Instruct 合成 48.9 万条关键帧 CoT 冷启动与 GRPO 在线 RL（8x H100），在 LIBERO 达 97.5%（Long 96.9%）、RoboTwin 2.0 达 62.3%/70.7%/64.6%；核查发现项目主页 GitHub 链接当前 404 且无真机测试。
