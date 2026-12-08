# Zhou Jingyu

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - GitHub（Zhou Jingyu）：[账号主页](https://github.com/zhojyu) · 登记对象 `digest-publisher-8bea6cc312702f5468fcd2ad`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)

2026-12-07 · 来源：大连理工大学 & NVIDIA (NeDO 项目组) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md) · [微信原件](../../../../raw/e32d9f9c823a3b4c3b028fc0fecde627da2de21b992bc4a38928312032b6e6a6) · 固定版本 `digest-material-e32d9f9c823a3b4c3b028fc0fecde627da2de21b992bc4a38928312032b6e6a6@1`

> NeDO 的核心思路非常克制：它把神经网络从“一步猜结果的预测器”，挪进了传统求解器的循环里，只回答一个更简单的问题——在当前这一步迭代里，每个顶点该往哪挪、挪多大步。

> 双层衣物仿真中，碰撞检测与防穿透截断合计占每步耗时的 64.9%，神经网络计算占 15.8%。

关联一手材料：

- Neural Deformable Optimizer（大连理工大学 & NVIDIA (Jingyu Zhou, Chenyang Zhou, Junjie Cao, Miles Macklin, Anka He Chen)）· [原站](https://zhoujingyu.com/nedo.pdf) · [本地原件](../../../../raw/ac68a4c78234b7fddb785e9c5bb70cf691a1d64315a611c0b7d3fd187b9badbc) · 版本 `digest-material-ac68a4c78234b7fddb785e9c5bb70cf691a1d64315a611c0b7d3fd187b9badbc@1`
  > Figure 1. Our method learns single-layer garment dynamics driven by human motion without supervision (left) and generalizes to diverse unseen scenes (right) while guaranteeing efﬁcient, robust, and penetration-free simulation. — PDF p.1
- zhojyu/nedo: Neural Deformable Optimizer Inference Code（Zhou Jingyu (大连理工大学)）· [原站](https://github.com/zhojyu/nedo) · [本地原件](../../../../raw/ca9f3480826c5854434f7b8169d8137888cba6d4675007c9f642e89442310133) · 版本 `digest-material-ca9f3480826c5854434f7b8169d8137888cba6d4675007c9f642e89442310133@1`
  > This repository provides a simplified implementation of Neural Deformable Optimizer. It covers most features, excluding training, configurable history, etc. The full implementation will be released in a future update. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：NeDO 开源仓库当前仅释出简化推理代码（infer.py）与预训练权重，完整的无监督训练脚本、数据集预处理管线及可配置历史窗口长度（k\_his）支持尚未公开。 [线索](https://github.com/zhojyu/nedo)（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）
- `pending_verification`：当前全部性能与穿模基准对比（VBD、GIPC、ContourCraft、SENC、ClothTransformer）均由作者团队在自设场景下测得，尚未有第三方在机器人真机策略训练（如 Newton 或 Isaac Lab 闭环）中独立复现其 Sim2Real 迁移收益。 [线索](https://zhoujingyu.com/nedo.pdf)（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Anka He Chen --affiliated\_with--\> NVIDIA)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Anka He Chen --produces--\> NeDO)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Miles Macklin --affiliated\_with--\> NVIDIA)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (大连理工大学 --partners\_with--\> NVIDIA)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (NeDO --uses\_artifact--\> Warp)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）
- `unverified_claim`：实体关系入库跳过 (Newton --uses\_artifact--\> Warp)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)）

- [《英伟达研究员说“仿真已解决”：柔体仿真跑进手机浏览器，具身训练卡点松动了？》](../../blogs/%E8%8B%B1%E4%BC%9F%E8%BE%BE%E7%A0%94%E7%A9%B6%E5%91%98%E8%AF%B4%E2%80%9C%E4%BB%BF%E7%9C%9F%E5%B7%B2%E8%A7%A3%E5%86%B3%E2%80%9D%EF%BC%9A%E6%9F%94%E4%BD%93%E4%BB%BF%E7%9C%9F%E8%B7%91%E8%BF%9B%E6%89%8B%E6%9C%BA%E6%B5%8F%E8%A7%88%E5%99%A8%EF%BC%8C%E5%85%B7%E8%BA%AB%E8%AE%AD%E7%BB%83%E5%8D%A1%E7%82%B9%E6%9D%BE%E5%8A%A8%E4%BA%86%EF%BC%9F.md)：已穿透定位至上游一手项目主页（zhoujingyu.com/nedo/）、一手技术论文全文（zhoujingyu.com/nedo.pdf）、GitHub 开源推理仓库（github.com/zhojyu/nedo）及通讯作者 Anka He Chen 在 X 平台的公开宣发帖，核对完成核心数值、耗时拆解与宣传口径边界；完整训练脚本尚未开源及第三方真机闭环复现缺口已计入 gaps。
