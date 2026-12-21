# Yufeng Chi

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：UC Berkeley Specialist 共同一作
- 关联账号与官方入口：
  - Website（Yufeng Chi）：[机构／作者主页](https://chiyufeng.me/) · 登记对象 `digest-publisher-ecb84d45224e80e404970f8c` — UC Berkeley Specialist 共同一作

<!-- curated-profile:begin -->
## 背景与研究定位
- 学术归属与研究身份：加州大学伯克利分校（UC Berkeley）研究员（个人主页 chiyufeng.me），与 Qiayuan Liao 作为共同第一作者联合 Borivoje Nikolic、Yakun Sophia Shao、Pieter Abbeel 与 Koushil Sreenath 发布开源手持数采与真机部署系统 Specialist。
- 技术路线与代表工作：聚焦低成本消费级硬件同构设计、Insta360 双鱼眼相机视觉惯性紧耦合重建与低延迟端侧部署读流栈（insta360_driver），实现从纯手持示范数据向 I2RT YAM 与 Franka Panda 机械臂策略的零重定向迁移。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Qiayuan Liao](../people/Qiayuan%20Liao.md) · 合作 / 联合研发 · Specialist · joint\_research [2026-11-06..至今]（rule_verified/verified）
- → [UC Berkeley](../companies/UC%20Berkeley.md) · 任职 / 隶属 · Co-first author (Specialist)（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Specialist: Yet Another Universal Manipulator Interface（UC Berkeley 开源 Insta360 手持数采与部署全栈）](../../blogs/Specialist_%20Yet%20Another%20Universal%20Manipulator%20Interface%EF%BC%88UC%20Berkeley%20%E5%BC%80%E6%BA%90%20Insta360%20%E6%89%8B%E6%8C%81%E6%95%B0%E9%87%87%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%85%A8%E6%A0%88%EF%BC%89.md)

2026-11-06 · 来源：UC Berkeley Specialist (Qiayuan Liao & Yufeng Chi) · KIWI (Lingfeng Sun) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Specialist_%20Yet%20Another%20Universal%20Manipulator%20Interface%EF%BC%88UC%20Berkeley%20%E5%BC%80%E6%BA%90%20Insta360%20%E6%89%8B%E6%8C%81%E6%95%B0%E9%87%87%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%85%A8%E6%A0%88%EF%BC%89.md) · [微信原件](../../../../raw/903b0c7e3c7a633ad8be5713c94515fdfe4edfb5cbb1e393668c839a72e2a4df) · 固定版本 `digest-material-903b0c7e3c7a633ad8be5713c94515fdfe4edfb5cbb1e393668c839a72e2a4df@1`

> 手持版用的是 Insta360 X3，包含相机重 315 克，单个成本约 320 美元。六个打印件，打印约五小时、装配约六分钟。电动版用 Feetech STS3215 舵机驱动开合，重 480 克，单个约 380 美元。

> 团队用动作捕捉做了对照，在 11 次采集、19,716 帧上测得中位跟踪误差 3.0 毫米，90 分位误差 6.6 毫米，97.3% 的帧在 10 毫米以内。

关联一手材料：

- specialist-ai/specialist: 6DoF tracking of gripper-mounted Insta360 dual-fisheye + IMU cameras in an AprilTag wall-anchor frame（UC Berkeley Specialist (Qiayuan Liao & Yufeng Chi)）· [原站](https://github.com/specialist-ai/specialist) · [本地原件](../../../../raw/8e2eaf400d9e4324bfb0412d3f1d1922be633e8878aeb94313dea11b2bd6c365) · 版本 `digest-material-8e2eaf400d9e4324bfb0412d3f1d1922be633e8878aeb94313dea11b2bd6c365@1`
  > AprilTag wall-anchor frame, for human fingertip data collection. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Specialist 项目官网目前仍标注论文即将发布（Coming soon），尚未公开学术论文全文以供核查策略网络训练超参、失败案例归因（Table IV 15 段采集仅解算 13 段）及与 UMI 的严格对照消融协议。 [线索](https://specialist-ai.github.io/)（关联：[《Specialist: Yet Another Universal Manipulator Interface（UC Berkeley 开源 Insta360 手持数采与部署全栈）》](../../blogs/Specialist_%20Yet%20Another%20Universal%20Manipulator%20Interface%EF%BC%88UC%20Berkeley%20%E5%BC%80%E6%BA%90%20Insta360%20%E6%89%8B%E6%8C%81%E6%95%B0%E9%87%87%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%85%A8%E6%A0%88%EF%BC%89.md)）
- `not_disclosed`：Generalist AI 从未公开其内部注塑 UMI 夹爪硬件图纸、指尖材料型号、绿色定位点用途及相机/同步软件细节，将其工程实现对应至 Specialist 或 KIWI 尚无官方硬件白皮书证实。 [线索](https://generalistai.com/)（关联：[《Specialist: Yet Another Universal Manipulator Interface（UC Berkeley 开源 Insta360 手持数采与部署全栈）》](../../blogs/Specialist_%20Yet%20Another%20Universal%20Manipulator%20Interface%EF%BC%88UC%20Berkeley%20%E5%BC%80%E6%BA%90%20Insta360%20%E6%89%8B%E6%8C%81%E6%95%B0%E9%87%87%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%85%A8%E6%A0%88%EF%BC%89.md)）

- [《Specialist: Yet Another Universal Manipulator Interface（UC Berkeley 开源 Insta360 手持数采与部署全栈）》](../../blogs/Specialist_%20Yet%20Another%20Universal%20Manipulator%20Interface%EF%BC%88UC%20Berkeley%20%E5%BC%80%E6%BA%90%20Insta360%20%E6%89%8B%E6%8C%81%E6%95%B0%E9%87%87%E4%B8%8E%E9%83%A8%E7%BD%B2%E5%85%A8%E6%A0%88%EF%BC%89.md)：已穿透抓取 UC Berkeley Specialist 主代码库（github.com/specialist-ai/specialist）、文档站（specialist-ai.github.io/specialist-docs/ 与 handheld/）、项目页源码（app.js）、低延迟驱动（insta360\_driver）及 KIWI 论文全文（arXiv:2609.22809v1），并保留具身纪元 UMI Arena 现场实物对比观察快照；全部量化指标已对照一手数据核验并标注官网隐藏 solved 列及 Generalist AI 未公开硬件图纸等边界。
