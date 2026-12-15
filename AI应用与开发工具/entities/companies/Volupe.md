# Volupe

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：提供 Simcenter 软件许可与欧洲托管开源 LLM Token 包
- 关联账号与官方入口：
  - Official Website（Volupe）：[机构／作者主页](https://volupe.com/) · 登记对象 `digest-publisher-e95d2cd872f1f49dbfb3f30f` — 提供 Simcenter 软件许可与欧洲托管开源 LLM Token 包

<!-- curated-profile:begin -->
## 背景与核心定位
- 基本信息：Volupe 为总部位于瑞典阿斯基姆（Askim）的欧洲 CFD/FEA 仿真咨询与软件授权服务商，核心代理并支持 Siemens Simcenter 全系产品（含 STAR-CCM+、Simcenter X、Flotherm、Amesim 及原 Altair 组合）。
- AI Agent 生态角色：针对 Simcenter STAR-CCM+ 2612 原生 MCP 接口与 Simcenter AI Agents（Simcenter X SaaS）推出独立 LLM 接入与按 Token 预付服务（€300 起 + VAT），通过欧洲网关与瑞典托管开源模型为工业客户解决不将仿真参数传给美国大型公有云 AI 服务商的合规诉求。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Siemens Simcenter STAR-CCM+ 2612：原生内置 MCP Server、AI 零件分类与 6.4 倍并行表面网格](../../blogs/%E8%A5%BF%E9%97%A8%E5%AD%90%E6%9C%80%E6%96%B0%E5%8F%91%E5%B8%83%EF%BC%9A%E5%B7%A5%E4%B8%9A%E8%BD%AF%E4%BB%B6%E8%B7%91%E6%AD%A5%E8%BF%9B%E5%85%A5Agent%E6%97%B6%E4%BB%A3.md)

2026-12-09 · 来源：Siemens Digital Industries Software (Simcenter) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%A5%BF%E9%97%A8%E5%AD%90%E6%9C%80%E6%96%B0%E5%8F%91%E5%B8%83%EF%BC%9A%E5%B7%A5%E4%B8%9A%E8%BD%AF%E4%BB%B6%E8%B7%91%E6%AD%A5%E8%BF%9B%E5%85%A5Agent%E6%97%B6%E4%BB%A3.md) · [微信原件](../../../../raw/50bcef29fb4b7d25b31f0c96b5205ec3b6a576d48ede56ae9b9405960cdf5c2c) · 固定版本 `digest-material-50bcef29fb4b7d25b31f0c96b5205ec3b6a576d48ede56ae9b9405960cdf5c2c@1`

> 这几项更新看似分属不同技术领域，却指向同一个方向：AI 正在从辅助工程师完成单项工作，逐步走向参与整个工程仿真工作流。

> 以汽车为例，一辆整车的 CAD 装配体包含成千上万个零部件，工程师需要先人工识别这些零件，将相似零件归类，再根据仿真需求进行几何处理。这项工作需要耗费大量的人工。

关联一手材料：

- AI agents for Simcenter STAR-CCM+ via MCP（Volupe）· [原站](https://volupe.com/simcenter-ai-agents/) · [本地原件](../../../../raw/584a42af66e17f42f917a9243e8d0d64e287cc3c3113175ec030976e3fa7c56b) · 版本 `digest-material-584a42af66e17f42f917a9243e8d0d64e287cc3c3113175ec030976e3fa7c56b@1`
  > In the same demonstration it asks for approval before it creates and runs two pressure coefficient reports. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：西门子未公开 Simcenter STAR-CCM+ 2612 在大型整车或航空企业真实产线中启用 AI 零件分类与 MCP Agent 后的端到端工时缩减统计，亦未公布 6.4 倍表面网格加速的测试几何样本量与核数基线。 [线索](https://blogs.sw.siemens.com/simcenter/whats-new-simcenter-star-ccm-2612/)（关联：[《Siemens Simcenter STAR-CCM+ 2612：原生内置 MCP Server、AI 零件分类与 6.4 倍并行表面网格》](../../blogs/%E8%A5%BF%E9%97%A8%E5%AD%90%E6%9C%80%E6%96%B0%E5%8F%91%E5%B8%83%EF%BC%9A%E5%B7%A5%E4%B8%9A%E8%BD%AF%E4%BB%B6%E8%B7%91%E6%AD%A5%E8%BF%9B%E5%85%A5Agent%E6%97%B6%E4%BB%A3.md)）
- `not_disclosed`：Volupe 未公开其欧洲网关默认调用的具体开源权重模型名称及各主流商业模型 Token 折算单价表，同时明确当前服务架构暂不支持用户全内网隔离托管 LLM。 [线索](https://volupe.com/simcenter-ai-agents/)（关联：[《Siemens Simcenter STAR-CCM+ 2612：原生内置 MCP Server、AI 零件分类与 6.4 倍并行表面网格》](../../blogs/%E8%A5%BF%E9%97%A8%E5%AD%90%E6%9C%80%E6%96%B0%E5%8F%91%E5%B8%83%EF%BC%9A%E5%B7%A5%E4%B8%9A%E8%BD%AF%E4%BB%B6%E8%B7%91%E6%AD%A5%E8%BF%9B%E5%85%A5Agent%E6%97%B6%E4%BB%A3.md)）

- [《Siemens Simcenter STAR-CCM+ 2612：原生内置 MCP Server、AI 零件分类与 6.4 倍并行表面网格》](../../blogs/%E8%A5%BF%E9%97%A8%E5%AD%90%E6%9C%80%E6%96%B0%E5%8F%91%E5%B8%83%EF%BC%9A%E5%B7%A5%E4%B8%9A%E8%BD%AF%E4%BB%B6%E8%B7%91%E6%AD%A5%E8%BF%9B%E5%85%A5Agent%E6%97%B6%E4%BB%A3.md)：已穿透 Siemens Simcenter STAR-CCM+ 2612 官方发布博客（2026-12-02）、AI-based Part Classification 专题（2026-11-19）及授权伙伴 Volupe 的 MCP Agent 部署与定价实测页，核实三段式工具解耦架构、数据出境合规边界与 6.4x 并行网格细节，并交叉引用同批 CANTO/PhysicsX 导读；微信触发稿退居 trigger\_source。
