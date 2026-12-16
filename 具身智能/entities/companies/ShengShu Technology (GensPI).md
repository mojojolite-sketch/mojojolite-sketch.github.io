# ShengShu Technology (GensPI)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：托管 Motubrain 2.0 官方博客、技术报告 PDF 与训练直播回放。
- 关联账号与官方入口：
  - Official Site（ShengShu Technology (GensPI)）：[机构／作者主页](https://www.motubrain.com/) · 登记对象 `digest-publisher-7c1aabc1ce62af1c8cd20ad3` — 托管 Motubrain 2.0 官方博客、技术报告 PDF 与训练直播回放。

<!-- curated-profile:begin -->
## 公司概况
- 主体定位：生数科技（ShengShu Technology，英文通用世界模型品牌 GensPI Technology）孵化自清华大学人工智能研究院，主攻统一数字世界（Vidu 视频生成与实时交互系列）与物理世界（Motus / Motubrain 世界—动作模型系列）的通用世界模型路线。
- 核心技术栈：以 UniDiffuser 与多流 Mixture-of-Transformers 为骨干，发布 20B 四流世界—动作模型 Motubrain 2.0-WAM、8.33B 具身原生版 Nano、Canonical55 多源统一动作空间及可编辑代理框架 Motubrain-Harness，官方代码开源于 github.com/shengshu-ai。
- 核心管理与研究领衔：学术顾问为清华大学朱军教授与联合创始人鲍凡，具身世界模型团队由项目负责人谭恒楷与王泽远领衔。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [谭恒楷 (Hengkai Tan)](../people/%E8%B0%AD%E6%81%92%E6%A5%B7%20%28Hengkai%20Tan%29.md) · 任职 / 隶属 · World Model Team Lead / Motubrain 2.0 Project Lead（rule_verified/verified）
- ← [鲍凡 (Fan Bao)](../people/%E9%B2%8D%E5%87%A1%20%28Fan%20Bao%29.md) · 任职 / 隶属 · Co-founder & CTO / Advisor（rule_verified/verified）
- → [Tsinghua University](../labs/Tsinghua%20University.md) · 分拆 / 衍生自（rule_verified/verified）
- ← [朱军 (Jun Zhu)](../people/%E6%9C%B1%E5%86%9B%20%28Jun%20Zhu%29.md) · 任职 / 隶属 · Founder / Chief Scientist / Advisor（rule_verified/verified）
- ← [王泽远 (Zeyuan Wang)](../people/%E7%8E%8B%E6%B3%BD%E8%BF%9C%20%28Zeyuan%20Wang%29.md) · 任职 / 隶属 · World Model Execution Lead / Motubrain 2.0 Project Lead（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [生数科技 Motubrain 2.0 预训练复盘：20B 四流架构、160k 步过采样塌缩与 Harness RSI](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md)

2026-11-06 · 来源：ShengShu Technology (GensPI) · Motubrain 2.0 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md) · [微信原件](../../../../raw/7f06d5a4f5402e8d64f52fc646436f5d119524a86b5a94709b17d8e94b6a2f34) · 固定版本 `digest-material-7f06d5a4f5402e8d64f52fc646436f5d119524a86b5a94709b17d8e94b6a2f34@1`

> 数据的问题出在夹爪开合定义上：有的本体用 0 表示闭合、1 表示打开，有的恰好相反。团队本来要统一成前一种定义，但部分数据漏了转换，还混入过期数据和已经被管线过滤的脏数据。简单计算，这次事故浪费了约两百万元。

> 恒楷的回答是三句话：“数据是模型智能的来源，infra 决定模型智能迭代的速度，benchmark 决定模型智能迭代的方向。”

关联一手材料：

- Motubrain 2.0: An Agentic World Action Model with Aligned and Scaled Data（ShengShu Technology (GensPI)）· [原站](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) · [本地原件](../../../../raw/98b123051557b6d2af8dbec9f77a5b1cc041e5be7b66a6bdc0477e5b0d4f0de1) · 版本 `digest-material-98b123051557b6d2af8dbec9f77a5b1cc041e5be7b66a6bdc0477e5b0d4f0de1@1`
  > Code: https://github.com/shengshu-ai/Motubrain-2.0 Models: https://huggingface.co/models?author=Motubrain&search=Motubrain2.0 Blog: https://www.motubrain.cn/en/blog/motubrain-2/ Keywords: World Action Model, Embodied Intelligence, Cross-Source Data Alignment, Multi-View Spatial Perception, Agentic Robotics, Recursive Self-Improvement. — PDF p.1
- Motubrain 2.0: An Agentic World Action Model with Aligned and Scaled Data (Official Blog)（ShengShu Technology (GensPI)）· [原站](https://www.motubrain.cn/en/blog/motubrain-2/) · [本地原件](../../../../raw/ebf086fcd8e2d3fbdf848ef2ef8922666996b6d013aea8fd2ca475bda0c56d04) · 版本 `digest-material-ebf086fcd8e2d3fbdf848ef2ef8922666996b6d013aea8fd2ca475bda0c56d04@1`
  > Motubrain 2.0 is an embodied intelligence system that combines the 20B-parameter Motubrain 2.0-WAM (World Action Model) with Motubrain-Harness, an editable agent orchestration framework. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：官方技术报告与博客未披露 20B 预训练集群具体 GPU 型号与总卡时开销，亦未发布 10 月 23/25 日夹爪极性定义遗漏及脏数据混入导致约 200 万元重训损耗的官方账单明细；同时 1,000 小时 Astribot S1 开源数据集截至目前仍在准备交付阶段。（关联：[《生数科技 Motubrain 2.0 预训练复盘：20B 四流架构、160k 步过采样塌缩与 Harness RSI》](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md)）
- `pending_verification`：Motubrain 2.0 在六大仿真基准、Astribot S1 / AgileX PiPER 真机实测、4 步蒸馏时延（331.2 ms）及 Harness RSI（44%→63%）指标均来自生数科技自有测试环境与自报快照，尚待第三方独立实验室基于开源权重与 RealWorldInference 复现。（关联：[《生数科技 Motubrain 2.0 预训练复盘：20B 四流架构、160k 步过采样塌缩与 Harness RSI》](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md)）

- [《生数科技 Motubrain 2.0 预训练复盘：20B 四流架构、160k 步过采样塌缩与 Harness RSI》](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md)：已穿透定位并本地下载解析 Motubrain 2.0 官方 55 页技术报告 PDF（304,699 字符）、官方技术博客（motubrain.cn/en/blog/motubrain-2/）与开源部署仓库（github.com/shengshu-ai/Motubrain-2.0），并结合训练直播页面与项目负责人谭恒楷、王泽远公开访谈的排障量纲（10 月 23/25 日极性事故重训与 ACC256/rollout MSE 指标）交叉核验归档。
