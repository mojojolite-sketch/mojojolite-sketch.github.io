# 范廷翔 (Tingxiang Fan)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：arXiv 论文作者检索
- 关联账号与官方入口：
  - arXiv（范廷翔 (Tingxiang Fan)）：[作者索引](https://arxiv.org/search/?query=Tingxiang+Fan&searchtype=author) · 登记对象 `digest-publisher-b816d26226f1e828e62f75da` — arXiv 论文作者检索

<!-- curated-profile:begin -->
亮源新创（Light Origins）联合创始人兼 CTO，香港大学（HKU）博士，师从潘佳（Jia Pan）教授。学术代表作为发表于 IJRR 的多机器人深度强化学习分布式防碰撞导航及 DeepMNavigate 等工作，长期深耕密集人群动态避障与移动机器人导航；在亮源新创统筹机器人整体系统工程、Real2Sim2Real 仿真基建与跨本体部署落地，并出任 LightNav-0（arXiv:2608.30935）共同指导作者。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Light Origins (亮源新创)](../companies/Light%20Origins%20%28%E4%BA%AE%E6%BA%90%E6%96%B0%E5%88%9B%29.md) · 创立 · Co-founder & CTO（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [亮源新创 LightNav-0.5 与程序化世界引擎：代码驱动仿真突破通用导航边界](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)

2026-12-04 · 来源：Light Origins 官方技术报告 · GitHub · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md) · [微信原件](../../../../raw/72481020dd9d51e912280f0dac666f94c56e4094e1e353b4566121afeeb64187) · 固定版本 `digest-material-72481020dd9d51e912280f0dac666f94c56e4094e1e353b4566121afeeb64187@1`

> 12月3日，亮源新创发布新一代通用导航大脑 LightNav-0.5。距离上一代 LightNav-0 开源，仅仅过去了三个月。

> 因此，团队选择了基于 Three.js 的轻量化渲染方案，而不是直接使用功能更完整的 Isaac Sim 等仿真器。对于导航任务而言，并不需要模拟所有复杂的物理效果，保留必要的渲染能力，反而更适合大规模并行训练。

关联一手材料：

- LightNav-0: Eliciting VLM Spatial Intelligence for Generalist Embodied Navigation（Light Origins Team (arXiv)）· [原站](https://arxiv.org/abs/2608.30935) · [本地原件](../../../../raw/88f9b1039e10cd72b47562acec549e72498fbbae3fe1bf31f09ce763a5eccd2c) · 版本 `digest-material-88f9b1039e10cd72b47562acec549e72498fbbae3fe1bf31f09ce763a5eccd2c@1`
  > Abstract:Embodied navigation requires agents to translate heterogeneous goals and visual observations into actions across tasks, environments, and robot embodiments. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：INSIGHT-Bench v2 与 LightWorld-Bench 运行于亮源内部独立评测平台，GitHub 开源仓库仅含 VLN-CE、ObjectNav、HM3D-OVON 与 EVT-Bench 评测脚本，外部尚无法端到端复现自建基准得分。 [线索](https://github.com/lightorigins/LightNav-0.5)（关联：[《亮源新创 LightNav-0.5 与程序化世界引擎：代码驱动仿真突破通用导航边界》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)）
- `not_disclosed`：LightNav-0.5 端侧蒸馏版 LightNav-0.5 Flash（最小 0.8B 参数）截至 2026-12-03 尚未公开发布权重，且真机户外长程及水上/空中测试未披露分场景定量成功率、端侧推理延迟与百卡仿真算力成本明细。 [线索](https://www.lightorigins.com/blog/lightnav-0.5)（关联：[《亮源新创 LightNav-0.5 与程序化世界引擎：代码驱动仿真突破通用导航边界》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)）

- [《亮源新创 LightNav-0.5 与程序化世界引擎：代码驱动仿真突破通用导航边界》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)：主线依据 Light Origins 官方中文技术报告（lightorigins.com/blog/lightnav-0.5）、GitHub 仓库（lightorigins/LightNav-0.5）、Hugging Face 权重配置（LightOriginsHQ/LightNav-0.5）、LightNav-0 论文（arXiv:2608.30935）及官网团队页写作与核验；Three.js/WebGL 轻量化渲染取舍、百卡异步 RL 调度及 0.8B Flash OPD 蒸馏等工程细节补充采信 CTO 范廷翔与导航模型负责人王绍安在《具身纪元》专访披露；原公众号链接保留为触发线索（trigger\_source）。
