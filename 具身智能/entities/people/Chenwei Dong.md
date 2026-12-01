# Chenwei Dong

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Chenwei Dong）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Dong%2C+Chenwei) · 登记对象 `digest-publisher-c618054342103b02b6d59886`

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术背景与所属机构：Chenwei Dong 为中国农业大学（China Agricultural University）研究成员，其具体学位阶段、导师及独立个人学术主页公开资料未披露。
- 核心研究与成果：研究聚焦具身人工智能中的多模态视听感知与移动操作规划；作为署名作者参与中国农业大学、MBZUAI 与 UC Berkeley 联合完成的论文 [Audio-Visual Rearrangement (arXiv:2611.30171v1)](https://arxiv.org/abs/2611.30171v1)，构建基于 Habitat 3.0 与 SoundSpaces 2.0 的视听物体重排基准（2,000 条开发轨迹与 400 条评测轨迹），并将 32 层运动感知空间音频编码器与位姿适配器接入 Qwen2.5-Omni-7B。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → China Agricultural University · 任职 / 隶属 · Researcher（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Audio-Visual Rearrangement](../../blogs/Audio-Visual%20Rearrangement.md)

2026-11-23 · 来源：中国农业大学 / MBZUAI / UC Berkeley · arXiv:2611.30171v1 (Ruohao Guo, Dantong Niu 等) · 状态：已整理

[单篇导读（blogs/）](../../blogs/Audio-Visual%20Rearrangement.md) · [微信原件](../../../../raw/c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a) · 固定版本 `digest-material-c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a@1`

> We introduce Audio-Visual Rearrangement (AVR), a novel task in which an agent hears a spoken request, retrieves a suitable object, and delivers it to the requesting user or an instruction-specified destination.

关联一手材料：

- Audio-Visual Rearrangement（Dantong Niu）· [原站](https://arxiv.org/abs/2611.30171v1) · [本地原件](../../../../raw/c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a) · 版本 `digest-material-c8e48e375759284e4c8e4af372f9c2a00dd7445a1501c8a030f9b87f3e16a72a@1`
  > We introduce Audio-Visual Rearrangement (AVR), a novel task in which an agent hears a spoken request, retrieves a suitable object, and delivers it to the requesting user or an instruction-specified destination. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- [《Audio-Visual Rearrangement》](../../blogs/Audio-Visual%20Rearrangement.md)：基于 arXiv:2611.30171v1 HTML 全文核验 Audio-Visual Rearrangement (AVR)：在 Habitat 3.0 + HSSD + SoundSpaces 2.0 仿真环境中结合 Qwen3-TTS 生成 2,000 条训练验证轨迹与 400 条评测轨迹（200 seen / 200 unseen，三类八子类 4:3:3 分布）。框架基于 Qwen2.5-Omni-7B 接入 32 层 MAS Audio Encoder 与 bottleneck=128 的 Motion Adapter，经三阶段课程训练与 6 张 A100 LoRA 微调后，seen OSR 达 20.5%、unseen OSR 达 17.0%（较带真值场景图的 LLM Planner 高 8.0 / 5.5 个百分点）；但并发干扰声源下 unseen OSR 降至 6.5%，说话人相对放置子类仅 3.3%，且底层仍依赖仿真器深度图、精确位姿与 navmesh，代码尚未开源。
