# Hello工控

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：工业自动化与工业 AI Agent 原创专栏
- 关联账号与官方入口：
  - wechat（Hello工控）：[机构入口](https://mp.weixin.qq.com/) · 登记对象 `digest-publisher-1eec6c0f4bccee5faa3f2345` — 工业自动化与工业 AI Agent 原创专栏

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [从 AI 代码生成到工厂协同：MCP、分级安全与实机闭环如何重塑工业 AI Agent](../../blogs/%E4%BB%8E%20AI%20%E4%BB%A3%E7%A0%81%E7%94%9F%E6%88%90%E5%88%B0%E5%B7%A5%E5%8E%82%E5%8D%8F%E5%90%8C%EF%BC%9AMCP%E3%80%81%E5%88%86%E7%BA%A7%E5%AE%89%E5%85%A8%E4%B8%8E%E5%AE%9E%E6%9C%BA%E9%97%AD%E7%8E%AF%E5%A6%82%E4%BD%95%E9%87%8D%E5%A1%91%E5%B7%A5%E4%B8%9A%20AI%20Agent.md)

2026-12-18 · 来源：Hello工控（汇总 IoT Analytics / arXiv / SemaPLC / PLCBench） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%BB%8E%20AI%20%E4%BB%A3%E7%A0%81%E7%94%9F%E6%88%90%E5%88%B0%E5%B7%A5%E5%8E%82%E5%8D%8F%E5%90%8C%EF%BC%9AMCP%E3%80%81%E5%88%86%E7%BA%A7%E5%AE%89%E5%85%A8%E4%B8%8E%E5%AE%9E%E6%9C%BA%E9%97%AD%E7%8E%AF%E5%A6%82%E4%BD%95%E9%87%8D%E5%A1%91%E5%B7%A5%E4%B8%9A%20AI%20Agent.md) · [微信原件](../../../../raw/9c0b2e0cbbe46a19a26c37e5b5d299b9489e248010ed47eba73eabd856f2fe5f) · 固定版本 `digest-material-9c0b2e0cbbe46a19a26c37e5b5d299b9489e248010ed47eba73eabd856f2fe5f@1`

> 核心摘要：2026 年，工业 AI 的竞争焦点正从“能不能生成一段 ST 代码”转向“能不能安全、可验证地接入真实工厂工程”。

> 缺乏协议与编译反馈：闭源厂商 IDE（如 TIA Portal、Studio 5000、GX Works3）各自为政，模型写完代码无法获得真实编译诊断与运行时状态。

关联一手材料：

- 从AI代码生成到工厂协同：MCP、分级安全与实机闭环如何重塑工业 AI Agent ？（Hello工控）· [原站](https://mp.weixin.qq.com/s/qCv7NSjJBxT0xR2vwudzsw) · [本地原件](../../../../raw/9c0b2e0cbbe46a19a26c37e5b5d299b9489e248010ed47eba73eabd856f2fe5f) · 版本 `digest-material-9c0b2e0cbbe46a19a26c37e5b5d299b9489e248010ed47eba73eabd856f2fe5f@2`
  > 核心摘要：2026 年，工业 AI 的竞争焦点正从“能不能生成一段 ST 代码”转向“能不能安全、可验证地接入真实工厂工程”。 — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：文中引用的 IoT Analytics 调研比例（78% 模型无关、72% 商业化）、西门子 Eigen €2,100/用户/年定价与百事 90% 问题识别率均属二手转引，尚未逐篇复核原网页或财报。（关联：[《从 AI 代码生成到工厂协同：MCP、分级安全与实机闭环如何重塑工业 AI Agent》](../../blogs/%E4%BB%8E%20AI%20%E4%BB%A3%E7%A0%81%E7%94%9F%E6%88%90%E5%88%B0%E5%B7%A5%E5%8E%82%E5%8D%8F%E5%90%8C%EF%BC%9AMCP%E3%80%81%E5%88%86%E7%BA%A7%E5%AE%89%E5%85%A8%E4%B8%8E%E5%AE%9E%E6%9C%BA%E9%97%AD%E7%8E%AF%E5%A6%82%E4%BD%95%E9%87%8D%E5%A1%91%E5%B7%A5%E4%B8%9A%20AI%20Agent.md)）
- `pending_verification`：arXiv:2610.01364（六模块仿真）、arXiv:2610.28160v2（三菱 iQ-R 示范线）与 PLCBench（4 台商用 PLC 240 轮实验）均为专栏摘录口径，独立复现与真机长周期稳定性未验证。（关联：[《从 AI 代码生成到工厂协同：MCP、分级安全与实机闭环如何重塑工业 AI Agent》](../../blogs/%E4%BB%8E%20AI%20%E4%BB%A3%E7%A0%81%E7%94%9F%E6%88%90%E5%88%B0%E5%B7%A5%E5%8E%82%E5%8D%8F%E5%90%8C%EF%BC%9AMCP%E3%80%81%E5%88%86%E7%BA%A7%E5%AE%89%E5%85%A8%E4%B8%8E%E5%AE%9E%E6%9C%BA%E9%97%AD%E7%8E%AF%E5%A6%82%E4%BD%95%E9%87%8D%E5%A1%91%E5%B7%A5%E4%B8%9A%20AI%20Agent.md)）

- [《从 AI 代码生成到工厂协同：MCP、分级安全与实机闭环如何重塑工业 AI Agent》](../../blogs/%E4%BB%8E%20AI%20%E4%BB%A3%E7%A0%81%E7%94%9F%E6%88%90%E5%88%B0%E5%B7%A5%E5%8E%82%E5%8D%8F%E5%90%8C%EF%BC%9AMCP%E3%80%81%E5%88%86%E7%BA%A7%E5%AE%89%E5%85%A8%E4%B8%8E%E5%AE%9E%E6%9C%BA%E9%97%AD%E7%8E%AF%E5%A6%82%E4%BD%95%E9%87%8D%E5%A1%91%E5%B7%A5%E4%B8%9A%20AI%20Agent.md)：《Hello工控》第 001 期原创中文技术汇总专栏，完整保留其三主线框架与引用的 7 份上游文献（IoT Analytics 2026 年中报告、Siemens & TUM arXiv:2610.01364、Fraunhofer IOSB-INA arXiv:2610.28160v2、PLCBench arXiv:2608.26882、SemaPLC、plc-toolkit、Agents4PLC\_release v2.0）。正文已核清不同实验口径并保留未独立验证的第三方调研与论文指标缺口。
