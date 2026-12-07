# 姜旭 (Roger Jiang)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
亮源新创（Light Origins）创始人兼 CEO，马里兰大学（University of Maryland）物理学博士。2019 年起任职于 OpenAI，完整参与 InstructGPT、ChatGPT 与 GPT-4 研发周期，工作覆盖大规模预训练、RLHF 对齐、优化、FP8 训推及底层训练基础设施（在 GPT-4 技术报告中被署名致谢 8 次）；2024 年底创立亮源新创，主导公司“Intelligence-first”物理 AGI 三阶段扩展路线。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Light Origins (亮源新创)](../companies/Light%20Origins%20%28%E4%BA%AE%E6%BA%90%E6%96%B0%E5%88%9B%29.md) · 创立 · Founder & CEO（rule_verified/verified）
- → [OpenAI](../../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/entities/companies/OpenAI.md) · 任职 / 隶属 · Researcher (InstructGPT / ChatGPT / GPT-4 Contributor)（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [解读｜对话亮源，当代码驱动仿真成为通用导航的新变量](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)

2026-12-04 · 来源：Light Origins 官方技术报告 · GitHub · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md) · [微信原件](../../../../raw/72481020dd9d51e912280f0dac666f94c56e4094e1e353b4566121afeeb64187) · 固定版本 `digest-material-72481020dd9d51e912280f0dac666f94c56e4094e1e353b4566121afeeb64187@1`

> 12月3日，亮源新创发布新一代通用导航大脑 LightNav-0.5。距离上一代 LightNav-0 开源，仅仅过去了三个月。

> 因此，团队选择了基于 Three.js 的轻量化渲染方案，而不是直接使用功能更完整的 Isaac Sim 等仿真器。对于导航任务而言，并不需要模拟所有复杂的物理效果，保留必要的渲染能力，反而更适合大规模并行训练。


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：INSIGHT-Bench v2 与 LightWorld-Bench 运行于亮源内部独立评测平台，GitHub 开源仓库仅含 VLN-CE、ObjectNav、HM3D-OVON 与 EVT-Bench 评测脚本，外部尚无法端到端复现自建基准得分。 [线索](https://github.com/lightorigins/LightNav-0.5)（关联：[《解读｜对话亮源，当代码驱动仿真成为通用导航的新变量》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)）
- `not_disclosed`：LightNav-0.5 端侧蒸馏版 LightNav-0.5 Flash（最小 0.8B 参数）截至 2026-12-03 尚未公开发布权重，且真机户外长程及水上/空中测试未披露分场景定量成功率、端侧推理延迟与百卡仿真算力成本明细。 [线索](https://www.lightorigins.com/blog/lightnav-0.5)（关联：[《解读｜对话亮源，当代码驱动仿真成为通用导航的新变量》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)）

- [《解读｜对话亮源，当代码驱动仿真成为通用导航的新变量》](../../blogs/%E8%A7%A3%E8%AF%BB%EF%BD%9C%E5%AF%B9%E8%AF%9D%E4%BA%AE%E6%BA%90%EF%BC%8C%E5%BD%93%E4%BB%A3%E7%A0%81%E9%A9%B1%E5%8A%A8%E4%BB%BF%E7%9C%9F%E6%88%90%E4%B8%BA%E9%80%9A%E7%94%A8%E5%AF%BC%E8%88%AA%E7%9A%84%E6%96%B0%E5%8F%98%E9%87%8F.md)：主线依据 Light Origins 官方中文技术报告（lightorigins.com/blog/lightnav-0.5）、GitHub 仓库（lightorigins/LightNav-0.5）、Hugging Face 权重配置（LightOriginsHQ/LightNav-0.5）、LightNav-0 论文（arXiv:2608.30935）及官网团队页写作与核验；Three.js/WebGL 轻量化渲染取舍、百卡异步 RL 调度及 0.8B Flash OPD 蒸馏等工程细节补充采信 CTO 范廷翔与导航模型负责人王绍安在《具身纪元》专访披露；原公众号链接保留为触发线索（trigger\_source）。
