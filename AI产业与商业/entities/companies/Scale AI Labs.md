# Scale AI Labs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - web（Scale AI Labs）：[机构／作者主页](https://labs.scale.com/) · 登记对象 `digest-publisher-11ab626d68d50461e40c8045`

<!-- curated-profile:begin -->
## 0. 核心研究定位与基准实证画像（Curated Dossier）

- 机构概况与利益激励结构：Scale AI Labs（SEAL，Safety, Evaluations, and Alignment Lab）隶属于全球头部 AI 训练数据与人类专家强化学习（RLHF）服务商 Scale AI。其核心学术—商业闭环在于联合顶尖高校与专科专家构建高难度受控智能体评测基准，量化通用前沿模型在垂直高风险行业的失效模式，同时为其商业化专科专家过程监督数据（Clinician-in-the-loop Rubric Data）建立行业质量标准。
- 医疗纵向 EHR 代表作 CliniCARE-Bench（arXiv:2608.07796，2026-08）核心实证：
  - 联合团队与真实病历底座：联合斯坦福大学医学院、埃默里大学、范德堡大学医学中心与加州大学圣克鲁兹分校，基于真实重症与住院去标识化数据库 MIMIC-IV (v3.1) 构建 750 例患者纵向电子病历案例（覆盖 14 个美国医学专业委员会 ABMS 专科、25 类临床审核场景与 10 项核心推理能力）。
  - 受控工具沙箱与四元校准拒答机制：智能体必须在凭证隔离的受控工具服务器中主动检索多表纵向病历，并在 Yes / No / Indeterminate: Lack of Data（缺数待定）/ Indeterminate: Medically Ambiguous（医学模糊待定） 四元空间中作答。
  - 16 个智能体评测核心发现：四分类原始准确率仅 65.3%–76.1%（远低于静态 MedQA / USMLE 的 >90%）；按病例级加权过程量表扣除违规捷径后，无缺陷准确率（Defect-Free Accuracy）进一步暴跌 4.8–14.8 个百分点（最高约 ~20% 表面正确裁决系因错误理由蒙对）；且全部 16 个受测系统均存在系统性拒答不足（Under-Abstention），揭示了当前结果导向 RL 推理模型在证据残缺临床病历中强行臆断的系统安全隐患。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Elorian](../companies/Elorian.md) · 合作 / 联合研发 · HSS · research\_collaboration [2026-10-14..至今]（human_certified/verified）
- → [UC Santa Cruz](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/labs/UC%20Santa%20Cruz.md) · 合作 / 联合研发 · HSS · research\_collaboration [2026-10-14..至今]（human_certified/verified）
- ← [Jade Choghari](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/people/Jade%20Choghari.md) · 任职 / 隶属 · Researcher（rule_verified/verified）
- → [Universal Robots](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/companies/Universal%20Robots.md) · 联合发布 UR AI Trainer（依托 100,000+ 存量协作臂主从遥操数采） [2026-03-16..至今]（decision1_verified/verified）
- ← Sahil Bhaiwala · 任职 / 隶属（曾任） [已离任/曾任]（rule_verified/verified）
- ← Razvan-Gabriel Dumitru · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← Chaithanya Bandi · 任职 / 隶属（rule_verified/verified）
- → Vanderbilt University · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- ← [Xingang Guo](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/people/Xingang%20Guo.md) · 任职 / 隶属 · Researcher (SEAL Lab)（rule_verified/verified）
- ← Edgar Arakelyan · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← Isaac Ng · 任职 / 隶属 · Researcher（rule_verified/verified）
- ← [Elorian](../companies/Elorian.md) · 合作 / 联合研发 · Humanity's Sixth Sense (HSS)（rule_verified/verified）
- → Emory University · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → [Stanford University](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Stanford%20University.md) · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → [Daytona](../../../%E5%88%86%E5%B8%83%E5%BC%8F%E8%AE%A1%E7%AE%97/entities/companies/Daytona.md) · 合作 / 联合研发 · sandbox\_compute\_infrastructure [2026-12-01..至今]（rule_verified/verified）
- → Center for AI Safety (CAIS) · 合作 / 联合研发 · benchmark [2025-01-24..至今]（human_certified/verified）
- ← Yunzhong He · 任职 / 隶属 · Research [2026-10-14..至今]（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### scaleapi/scipredict — GitHub Repository Update

2026-11-25 · 来源：Scale AI Labs · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://github.com/scaleapi/scipredict) · [本地原件](../../../../raw/88f5e54d70878b994fd41b309ef84f0e7de3fcce1e1bdb260a9644fb680101de) · 固定版本 `digest-material-88f5e54d70878b994fd41b309ef84f0e7de3fcce1e1bdb260a9644fb680101de@1`

关联一手材料：

- scaleapi/scipredict — GitHub Repository Update（Scale AI Labs）· [原站](https://github.com/scaleapi/scipredict) · [本地原件](../../../../raw/88f5e54d70878b994fd41b309ef84f0e7de3fcce1e1bdb260a9644fb680101de) · 版本 `digest-material-88f5e54d70878b994fd41b309ef84f0e7de3fcce1e1bdb260a9644fb680101de@1`


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 📌 归属范围与核验边界

- 《scaleapi/scipredict — GitHub Repository Update》：GitHub 仓库更新： (Stars: 7, Language: Python)
