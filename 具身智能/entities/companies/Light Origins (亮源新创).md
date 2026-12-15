# Light Origins (亮源新创)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：官网关于我们与团队页 开源代码仓库与评测脚本主入口 开源模型权重发布入口
- 关联账号与官方入口：
  - GitHub（Light Origins (亮源新创)）：[账号主页](https://github.com/lightorigins) · 登记对象 `digest-publisher-edf828deb8547a589c8f5af4` — 开源代码仓库与评测脚本主入口
  - Hugging Face（Light Origins (亮源新创)）：[账号主页](https://huggingface.co/LightOriginsHQ) · 登记对象 `digest-publisher-7f6edc2a8e2a6c0f4305acc0` — 开源模型权重发布入口
  - Official Website（Light Origins (亮源新创)）：[机构／作者主页](https://www.lightorigins.com/) · 登记对象 `digest-publisher-d2126e06f3b5a10548e87632` — 官网关于我们与团队页

<!-- curated-profile:begin -->
由前 OpenAI 核心算法专家姜旭（Roger Jiang）于 2024 年底创立的通用具身智能基础模型公司（法人主体含深圳亮源新创科技有限公司，在北京、深圳与新加坡设研发节点）。2026 年 8 月宣布完成数亿元人民币 Pre-A 轮融资，由国科投资领投，招商局创投、襄禾资本等参投（早期曾获联想之星投资）。公司主张将大模型规模化预训练、规模化对齐与规模化部署三阶段范式迁移至物理世界，先后发布人类动作预训练全身模型 Light-O1、单目通用导航模型 LightNav-0（2026-09，Apache 2.0，arXiv:2608.30935）、导航基准 Light-INSIGHT-Bench 以及结合 Light World Engine（Code as World 程序化仿真引擎）的 LightNav-0.5（2026-12-03，Qwen3.5 4B，Light License）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [王绍安 (Shaoan Wang)](../people/%E7%8E%8B%E7%BB%8D%E5%AE%89%20%28Shaoan%20Wang%29.md) · 任职 / 隶属 · Universal Navigation Model Lead（rule_verified/verified）
- ← [范廷翔 (Tingxiang Fan)](../people/%E8%8C%83%E5%BB%B7%E7%BF%94%20%28Tingxiang%20Fan%29.md) · 创立 · Co-founder & CTO（rule_verified/verified）
- ← [姜旭 (Roger Jiang)](../people/%E5%A7%9C%E6%97%AD%20%28Roger%20Jiang%29.md) · 创立 · Founder & CEO（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [亮源新创 LightNav-0.5 与程序化世界引擎：代码驱动仿真突破通用导航边界](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)

2026-12-04 · 来源：Light Origins 官方技术报告 · GitHub · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md) · [微信原件](../../../../raw/72481020dd9d51e912280f0dac666f94c56e4094e1e353b4566121afeeb64187) · 固定版本 `digest-material-72481020dd9d51e912280f0dac666f94c56e4094e1e353b4566121afeeb64187@1`

> 12月3日，亮源新创发布新一代通用导航大脑 LightNav-0.5。距离上一代 LightNav-0 开源，仅仅过去了三个月。

> 因此，团队选择了基于 Three.js 的轻量化渲染方案，而不是直接使用功能更完整的 Isaac Sim 等仿真器。对于导航任务而言，并不需要模拟所有复杂的物理效果，保留必要的渲染能力，反而更适合大规模并行训练。

关联一手材料：

- LightNav-0.5：以“世界即程序”规模化 Real2Sim2Real，迈向开放世界通用导航（Light Origins (亮源新创)）· [原站](https://www.lightorigins.com/blog/lightnav-0.5) · [本地原件](../../../../raw/af3d0a7702cc55b5fb7d619c4ef985232668c78bec0d6c7a79cc52efad58e005) · 版本 `digest-material-af3d0a7702cc55b5fb7d619c4ef985232668c78bec0d6c7a79cc52efad58e005@1`
  > LightNav-0.5 可零样本迁移到真实世界的斑马线、公园、商场、超市等场景，无需任何真实世界训练数据。 — 原文提取
- lightorigins/LightNav-0.5 — Scaling Real2Sim2Real with Code as World（Light Origins (亮源新创)）· [原站](https://github.com/lightorigins/LightNav-0.5) · [本地原件](../../../../raw/a6e32d7faf4fcb04ae689963e21cb2e265c6f8309925d07c7279c777dc966240) · 版本 `digest-material-a6e32d7faf4fcb04ae689963e21cb2e265c6f8309925d07c7279c777dc966240@1`
  > maps. The same model works across camera configurations, travel speeds, and robot embodiments. — 原文提取
- LightOriginsHQ/LightNav-0.5 — Model Card & Config（Light Origins (亮源新创)）· [原站](https://huggingface.co/LightOriginsHQ/LightNav-0.5) · [本地原件](../../../../raw/7a10064692d5f6a20c7e2a8d7acf7539af2d8306ca27235e0b431b6bf0052f73) · 版本 `digest-material-7a10064692d5f6a20c7e2a8d7acf7539af2d8306ca27235e0b431b6bf0052f73@1`
  > Inference, serving and evaluation code: LightNav-0.5 repository. — 原文提取
- About — Light Origins (Team & Mission)（Light Origins (亮源新创)）· [原站](https://www.lightorigins.com/en/about) · [本地原件](../../../../raw/300a39d35df692f967e4c32766eb0c8df1847a9fb62308477c6fa4e6753fd52e) · 版本 `digest-material-300a39d35df692f967e4c32766eb0c8df1847a9fb62308477c6fa4e6753fd52e@1`
  > Light Origins builds foundation models for Physical AI, extending foundation model intelligence from the digital world into the physical world. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：INSIGHT-Bench v2 与 LightWorld-Bench 运行于亮源内部独立评测平台，GitHub 开源仓库仅含 VLN-CE、ObjectNav、HM3D-OVON 与 EVT-Bench 评测脚本，外部尚无法端到端复现自建基准得分。 [线索](https://github.com/lightorigins/LightNav-0.5)（关联：[《亮源新创 LightNav-0.5 与程序化世界引擎：代码驱动仿真突破通用导航边界》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)）
- `not_disclosed`：LightNav-0.5 端侧蒸馏版 LightNav-0.5 Flash（最小 0.8B 参数）截至 2026-12-03 尚未公开发布权重，且真机户外长程及水上/空中测试未披露分场景定量成功率、端侧推理延迟与百卡仿真算力成本明细。 [线索](https://www.lightorigins.com/blog/lightnav-0.5)（关联：[《亮源新创 LightNav-0.5 与程序化世界引擎：代码驱动仿真突破通用导航边界》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)）

- [《亮源新创 LightNav-0.5 与程序化世界引擎：代码驱动仿真突破通用导航边界》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)：主线依据 Light Origins 官方中文技术报告（lightorigins.com/blog/lightnav-0.5）、GitHub 仓库（lightorigins/LightNav-0.5）、Hugging Face 权重配置（LightOriginsHQ/LightNav-0.5）、LightNav-0 论文（arXiv:2608.30935）及官网团队页写作与核验；Three.js/WebGL 轻量化渲染取舍、百卡异步 RL 调度及 0.8B Flash OPD 蒸馏等工程细节补充采信 CTO 范廷翔与导航模型负责人王绍安在《具身纪元》专访披露；原公众号链接保留为触发线索（trigger\_source）。
