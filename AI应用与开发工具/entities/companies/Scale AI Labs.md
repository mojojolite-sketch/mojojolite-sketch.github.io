# Scale AI Labs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - Official Site（Scale AI Labs）：[机构／作者主页](https://labs.scale.com/) · 登记对象 `digest-publisher-11ab626d68d50461e40c8045`
  - github（Scale AI Labs）：[账号主页](https://github.com/scaleapi) · 登记对象 `digest-publisher-56928904d8bd5b7425e416bf`
  - huggingface（ScaleAI (Hugging Face)）：[账号主页](https://huggingface.co/ScaleAI) · 登记对象 `digest-publisher-ab5ec3c3c0cebbf67d459ce1`
  - web（Scale AI）：[机构／作者主页](https://scale.com/) · 登记对象 `digest-publisher-07988b08822af96329575969`

<!-- curated-profile:begin -->
## 0. 核心研究定位与基准实证画像（Curated Dossier）

- 机构概况与利益激励结构：Scale AI Labs（SEAL，Safety, Evaluations, and Alignment Lab）隶属于全球头部 AI 训练数据与人类专家强化学习（RLHF）服务商 Scale AI。其核心学术—商业闭环在于联合顶尖高校与专科专家构建高难度受控智能体评测基准，量化通用前沿模型在垂直高风险行业的失效模式，同时为其商业化专科专家过程监督数据（Clinician-in-the-loop Rubric Data）建立行业质量标准。
- 医疗纵向 EHR 代表作 CliniCARE-Bench（arXiv:2608.07796，2026-08）核心实证：
  - 联合团队与真实病历底座：联合斯坦福大学医学院、埃默里大学、范德堡大学医学中心与加州大学圣克鲁兹分校，基于真实重症与住院去标识化数据库 MIMIC-IV (v3.1) 构建 750 例患者纵向电子病历案例（覆盖 14 个美国医学专业委员会 ABMS 专科、25 类临床审核场景与 10 项核心推理能力）。
  - 受控工具沙箱与四元校准拒答机制：智能体必须在凭证隔离的受控工具服务器中主动检索多表纵向病历，并在 Yes / No / Indeterminate: Lack of Data（缺数待定）/ Indeterminate: Medically Ambiguous（医学模糊待定） 四元空间中作答。
  - 16 个智能体评测核心发现：四分类原始准确率仅 65.3%–76.1%（远低于静态 MedQA / USMLE 的 >90%）；按病例级加权过程量表扣除违规捷径后，无缺陷准确率（Defect-Free Accuracy）进一步暴跌 4.8–14.8 个百分点（最高约 ~20% 表面正确裁决系因错误理由蒙对）；且全部 16 个受测系统均存在系统性拒答不足（Under-Abstention），揭示了当前结果导向 RL 推理模型在证据残缺临床病历中强行臆断的系统安全隐患。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Elorian](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Elorian.md) · 合作 / 联合研发 · HSS · research\_collaboration [2026-10-14..至今]（human_certified/verified）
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
- ← [Elorian](../../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Elorian.md) · 合作 / 联合研发 · Humanity's Sixth Sense (HSS)（rule_verified/verified）
- → Emory University · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → [Stanford University](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Stanford%20University.md) · 合作 / 联合研发 · CliniCARE-Bench（rule_verified/verified）
- → [Daytona](../companies/Daytona.md) · 合作 / 联合研发 · sandbox\_compute\_infrastructure [2026-12-01..至今]（rule_verified/verified）
- → Center for AI Safety (CAIS) · 合作 / 联合研发 · benchmark [2025-01-24..至今]（human_certified/verified）
- ← Yunzhong He · 任职 / 隶属 · Research [2026-10-14..至今]（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### Agents Dec 17, 2026 An Enterprise Guide to Agentic Customer Lifecycle Management Banks, retailers and streaming services spend heavily on retention and upsell o

2026-12-23 · 来源：Scale AI Labs · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://labs.scale.com/blog/enterprise-guide-to-agentic-clm) · [本地原件](../../../../raw/c2ca6c4a05b4a596d6bbeb4142936670b6a06b00cb7afb860c8df1ee906edb66) · 固定版本 `digest-material-c2ca6c4a05b4a596d6bbeb4142936670b6a06b00cb7afb860c8df1ee906edb66@1`

> Agents Dec 17, 2026 An Enterprise Guide to Agentic Customer Lifecycle Management Banks, retailers and streaming services spend heavily on retention and upsell o 一手发布主体：Scale AI

> retention and upsell o 一手发布主体：Scale AI Labs 原始链接：https://labs.scale.com/blog/enterprise-guide-to-agentic-clm 发布日期：2026-12-23 归属赛道：AI应用与开发工具 【信源巡检核心摘要】 站点增量发现链接（来源入口：https://labs.scale.com/） 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Scale

关联一手材料：

- Agents Dec 17, 2026 An Enterprise Guide to Agentic Customer Lifecycle Management Banks, retailers and streaming services spend heavily on retention and upsell o（Scale AI Labs）· [原站](https://labs.scale.com/blog/enterprise-guide-to-agentic-clm) · [本地原件](../../../../raw/c2ca6c4a05b4a596d6bbeb4142936670b6a06b00cb7afb860c8df1ee906edb66) · 版本 `digest-material-c2ca6c4a05b4a596d6bbeb4142936670b6a06b00cb7afb860c8df1ee906edb66@1`
  > Agents Dec 17, 2026 An Enterprise Guide to Agentic Customer Lifecycle Management Banks, retailers and streaming services spend heavily on retention and upsell o 一手发布主体：Scale AI — 原文提取

### Science Dec 16, 2026 FEAL: The First Exam for Agentic Laboratories Scientific discovery is limited by ideas, and also by hours. This work is careful, skilled, a

2026-12-17 · 来源：Scale AI Labs · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://labs.scale.com/blog/feal-the-first-exam-for-agentic-laboratories) · [本地原件](../../../../raw/45810e562eeb5a8419c37fe38282e325ca67b68ae72bfdf01dad56950388dcc0) · 固定版本 `digest-material-45810e562eeb5a8419c37fe38282e325ca67b68ae72bfdf01dad56950388dcc0@1`

> Science Dec 16, 2026 FEAL: The First Exam for Agentic Laboratories Scientific discovery is limited by ideas, and also by hours. This work is careful, skilled, a 一手发布主体：Scale AI

> skilled, a 一手发布主体：Scale AI Labs 原始链接：https://labs.scale.com/blog/feal-the-first-exam-for-agentic-laboratories 发布日期：2026-12-17 归属赛道：AI应用与开发工具 【信源巡检核心摘要】 站点增量发现链接（来源入口：https://labs.scale.com/） 【分诊与中枢定位】 【AI应用与开发工具】一手信源：涉及 Scale

关联一手材料：

- Science Dec 16, 2026 FEAL: The First Exam for Agentic Laboratories Scientific discovery is limited by ideas, and also by hours. This work is careful, skilled, a（Scale AI Labs）· [原站](https://labs.scale.com/blog/feal-the-first-exam-for-agentic-laboratories) · [本地原件](../../../../raw/45810e562eeb5a8419c37fe38282e325ca67b68ae72bfdf01dad56950388dcc0) · 版本 `digest-material-45810e562eeb5a8419c37fe38282e325ca67b68ae72bfdf01dad56950388dcc0@1`
  > Science Dec 16, 2026 FEAL: The First Exam for Agentic Laboratories Scientific discovery is limited by ideas, and also by hours. This work is careful, skilled, a 一手发布主体：Scale AI — 原文提取

### [scaleapi/mcp-atlas — MCP Atlas（真实 MCP 服务器大规模工具调用评测基准与容器化 Harness）](../../blogs/scaleapi_mcp-atlas%20%E2%80%94%20MCP%20Atlas%EF%BC%88%E7%9C%9F%E5%AE%9E%20MCP%20%E6%9C%8D%E5%8A%A1%E5%99%A8%E5%A4%A7%E8%A7%84%E6%A8%A1%E5%B7%A5%E5%85%B7%E8%B0%83%E7%94%A8%E8%AF%84%E6%B5%8B%E5%9F%BA%E5%87%86%E4%B8%8E%E5%AE%B9%E5%99%A8%E5%8C%96%20Harness%EF%BC%89.md)

2026-12-09 · 来源：Scale AI Labs · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/scaleapi_mcp-atlas%20%E2%80%94%20MCP%20Atlas%EF%BC%88%E7%9C%9F%E5%AE%9E%20MCP%20%E6%9C%8D%E5%8A%A1%E5%99%A8%E5%A4%A7%E8%A7%84%E6%A8%A1%E5%B7%A5%E5%85%B7%E8%B0%83%E7%94%A8%E8%AF%84%E6%B5%8B%E5%9F%BA%E5%87%86%E4%B8%8E%E5%AE%B9%E5%99%A8%E5%8C%96%20Harness%EF%BC%89.md) · [微信原件](../../../../raw/e7c76588a295d11a2c52a35020db7e918e1b4b7aae3d41e7c1d7dd56221926f9) · 固定版本 `digest-material-e7c76588a295d11a2c52a35020db7e918e1b4b7aae3d41e7c1d7dd56221926f9@1`

> GitHub 仓库更新：MCP Atlas (Stars: 167, Language: Python)

关联一手材料：

- scaleapi/mcp-atlas — MCP Atlas（Scale AI Labs）· [原站](https://github.com/scaleapi/mcp-atlas) · [本地原件](../../../../raw/3797fe93eff7b264a69480400c66a18c2899e1163c4d8bfc64af0d0aea0992cd) · 版本 `digest-material-3797fe93eff7b264a69480400c66a18c2899e1163c4d8bfc64af0d0aea0992cd@1`
  > MCP-Atlas evaluates how well AI agents use tools to complete real-world tasks, across 36 Model Context Protocol (MCP) servers in a reproducible Docker sandbox, scored with an LLM-as-judge. — 原文提取
- MCP-Atlas: A Large-Scale Benchmark for Tool-Use Competency with Real MCP Servers（Scale AI Labs (Chaithanya Bandi, Razvan-Gabriel Dumitru et al.)）· [原站](https://arxiv.org/abs/2602.00933) · [本地原件](../../../../raw/f828a95384089456c3e609ca3dcb4a47b11c6b8cf7cff0ad6c6a0cf347481147) · 版本 `digest-material-f828a95384089456c3e609ca3dcb4a47b11c6b8cf7cff0ad6c6a0cf347481147@1`
  > Abstract:The Model Context Protocol (MCP) is emerging as a standard interface through which large language model (LLM) agents discover and invoke external tools. — 原文提取
- MCP Atlas - Scale Labs Leaderboard（Scale AI Labs）· [原站](https://labs.scale.com/leaderboard/mcp_atlas) · [本地原件](../../../../raw/69ec0e9453586226ee3fc556353cf2671662f1f36f2d1265e9f155bfcbc39389) · 版本 `digest-material-69ec0e9453586226ee3fc556353cf2671662f1f36f2d1265e9f155bfcbc39389@1`
  > In April 2026, Scale updated the MCP-Atlas evaluation, upgrading the scoring judge and adding retry handling for transient tool errors. — 原文提取
- ScaleAI/MCP-Atlas Dataset（Scale AI）· [原站](https://huggingface.co/datasets/ScaleAI/MCP-Atlas) · [本地原件](../../../../raw/0234f4ed9d4659f44acee5bebd86bdb97da383b70b386754c210e8022870cf4f) · 版本 `digest-material-0234f4ed9d4659f44acee5bebd86bdb97da383b70b386754c210e8022870cf4f@1`
  > \["fetch\_fetch","whois\_whois\_domain","github\_search\_repositories","github\_search\_code","github\_search\_users","github\_get\_issue","github\_list\_issues","github\_search\_issues","github\_get\_issue\_comments","github\_get\_repository","github\_get\_commit","github\_list\_commits","github\_get\_file\_contents","github\_list\_branches","mcp-... — 原文提取

### scaleapi/vero — VeRO is an evaluation harness for using coding agents to optimize LLM-based agents and workflows. It treats agent code as a versioned artifact — making changes, evaluating results, and hill-climbing toward better performance using git version control.

2026-11-25 · 来源：Scale AI Labs · 状态：已整理

原文留档（待 V4/V3 导读） · [一手原站](https://github.com/scaleapi/vero) · [本地原件](../../../../raw/fa8bb7f64c2e60f5d96ba1a6c621e2fd2f008d873d6de7529b647c38b44908a3) · 固定版本 `digest-material-fa8bb7f64c2e60f5d96ba1a6c621e2fd2f008d873d6de7529b647c38b44908a3@1`

> scaleapi/vero — VeRO is an evaluation harness for using coding agents to optimize LLM-based agents and workflows.

> 【信源巡检核心摘要】 GitHub 仓库更新：VeRO is an evaluation harness for using coding agents to optimize LLM-based agents and workflows.

关联一手材料：

- scaleapi/vero — VeRO is an evaluation harness for using coding agents to optimize LLM-based agents and workflows. It treats agent code as a versioned artifact — making changes, evaluating results, and hill-climbing toward better performance using git version control.（Scale AI Labs）· [原站](https://github.com/scaleapi/vero) · [本地原件](../../../../raw/fa8bb7f64c2e60f5d96ba1a6c621e2fd2f008d873d6de7529b647c38b44908a3) · 版本 `digest-material-fa8bb7f64c2e60f5d96ba1a6c621e2fd2f008d873d6de7529b647c38b44908a3@1`
  > scaleapi/vero — VeRO is an evaluation harness for using coding agents to optimize LLM-based agents and workflows. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：基准全集 1,000 项任务中保留 500 项私有集用于防泄露与榜单完整性校验，未对外公开任务内容。 [线索](https://arxiv.org/abs/2602.00933)（关联：[《scaleapi/mcp-atlas — MCP Atlas（真实 MCP 服务器大规模工具调用评测基准与容器化 Harness）》](../../blogs/scaleapi_mcp-atlas%20%E2%80%94%20MCP%20Atlas%EF%BC%88%E7%9C%9F%E5%AE%9E%20MCP%20%E6%9C%8D%E5%8A%A1%E5%99%A8%E5%A4%A7%E8%A7%84%E6%A8%A1%E5%B7%A5%E5%85%B7%E8%B0%83%E7%94%A8%E8%AF%84%E6%B5%8B%E5%9F%BA%E5%87%86%E4%B8%8E%E5%AE%B9%E5%99%A8%E5%8C%96%20Harness%EF%BC%89.md)）
- `unavailable`：36 个 MCP 服务器中有 11 个需自备第三方 API 密钥、5 个需额外业务数据导入，无密钥环境仅默认启用 20 个服务器。 [线索](https://github.com/scaleapi/mcp-atlas)（关联：[《scaleapi/mcp-atlas — MCP Atlas（真实 MCP 服务器大规模工具调用评测基准与容器化 Harness）》](../../blogs/scaleapi_mcp-atlas%20%E2%80%94%20MCP%20Atlas%EF%BC%88%E7%9C%9F%E5%AE%9E%20MCP%20%E6%9C%8D%E5%8A%A1%E5%99%A8%E5%A4%A7%E8%A7%84%E6%A8%A1%E5%B7%A5%E5%85%B7%E8%B0%83%E7%94%A8%E8%AF%84%E6%B5%8B%E5%9F%BA%E5%87%86%E4%B8%8E%E5%AE%B9%E5%99%A8%E5%8C%96%20Harness%EF%BC%89.md)）

- 《Agents Dec 17, 2026 An Enterprise Guide to Agentic Customer Lifecycle Management Banks, retailers and streaming services spend heavily on retention and upsell o》：站点增量发现链接（来源入口：https://labs.scale.com/）
- 《Science Dec 16, 2026 FEAL: The First Exam for Agentic Laboratories Scientific discovery is limited by ideas, and also by hours. This work is careful, skilled, a》：站点增量发现链接（来源入口：https://labs.scale.com/）
- [《scaleapi/mcp-atlas — MCP Atlas（真实 MCP 服务器大规模工具调用评测基准与容器化 Harness）》](../../blogs/scaleapi_mcp-atlas%20%E2%80%94%20MCP%20Atlas%EF%BC%88%E7%9C%9F%E5%AE%9E%20MCP%20%E6%9C%8D%E5%8A%A1%E5%99%A8%E5%A4%A7%E8%A7%84%E6%A8%A1%E5%B7%A5%E5%85%B7%E8%B0%83%E7%94%A8%E8%AF%84%E6%B5%8B%E5%9F%BA%E5%87%86%E4%B8%8E%E5%AE%B9%E5%99%A8%E5%8C%96%20Harness%EF%BC%89.md)：已穿透核验 scaleapi/mcp-atlas GitHub 仓库（MIT 协议、v2.0.0 TypeScript Harness、Docker 镜像 1.2.8）、arXiv 论文 2602.00933v3（2026-05-19 修订，Chaithanya Bandi 与 Razvan-Gabriel Dumitru 等 23 位作者）、Scale Labs 官方榜单（2026 年底更新至 April 2026 重评协议）及 Hugging Face 公开数据集（ScaleAI/MCP-Atlas，CC-BY-4.0）。
- 《scaleapi/vero — VeRO is an evaluation harness for using coding agents to optimize LLM-based agents and workflows. It treats agent code as a versioned artifact — making changes, evaluating results, and hill-climbing toward better performance using git version control.》：GitHub 仓库更新：VeRO is an evaluation harness for using coding agents to optimize LLM-based agents and workflows. It treats agent code as a versioned artifact — making changes, evaluating results, and hill-climbing toward better performance using git version contr…
