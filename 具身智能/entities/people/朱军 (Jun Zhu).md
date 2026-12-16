# 朱军 (Jun Zhu)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 人物档案
- 核心履历：清华大学计算机系及人工智能研究院教授，生数科技（ShengShu Technology / GensPI）创始人及首席科学家，长期深耕概率机器学习、扩散生成模型与通用世界模型（UniDiffuser、Vidu、Motus、Motubrain 系列）。
- 代表产出：提出五级通用世界模型演进框架（L1 视频生成至 L5 多智能体编排），并担任 Motubrain 1.0（arXiv:2604.27792）与 Motubrain 2.0 技术报告学术顾问，指导数字世界视频先验向物理世界动作模型的迁移研究。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Tsinghua University](../labs/Tsinghua%20University.md) · 任职 / 隶属 · Professor, Dept. of Computer Science / Institute for AI（rule_verified/verified）
- → [ShengShu Technology (GensPI)](../companies/ShengShu%20Technology%20%28GensPI%29.md) · 任职 / 隶属 · Founder / Chief Scientist / Advisor（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [生数科技 Motubrain 2.0 预训练复盘：20B 四流架构、160k 步过采样塌缩与 Harness RSI](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md)

2026-11-06 · 来源：ShengShu Technology (GensPI) · Motubrain 2.0 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md) · [微信原件](../../../../raw/7f06d5a4f5402e8d64f52fc646436f5d119524a86b5a94709b17d8e94b6a2f34) · 固定版本 `digest-material-7f06d5a4f5402e8d64f52fc646436f5d119524a86b5a94709b17d8e94b6a2f34@1`

> 数据的问题出在夹爪开合定义上：有的本体用 0 表示闭合、1 表示打开，有的恰好相反。团队本来要统一成前一种定义，但部分数据漏了转换，还混入过期数据和已经被管线过滤的脏数据。简单计算，这次事故浪费了约两百万元。

> 恒楷的回答是三句话：“数据是模型智能的来源，infra 决定模型智能迭代的速度，benchmark 决定模型智能迭代的方向。”


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：官方技术报告与博客未披露 20B 预训练集群具体 GPU 型号与总卡时开销，亦未发布 10 月 23/25 日夹爪极性定义遗漏及脏数据混入导致约 200 万元重训损耗的官方账单明细；同时 1,000 小时 Astribot S1 开源数据集截至目前仍在准备交付阶段。（关联：[《生数科技 Motubrain 2.0 预训练复盘：20B 四流架构、160k 步过采样塌缩与 Harness RSI》](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md)）
- `pending_verification`：Motubrain 2.0 在六大仿真基准、Astribot S1 / AgileX PiPER 真机实测、4 步蒸馏时延（331.2 ms）及 Harness RSI（44%→63%）指标均来自生数科技自有测试环境与自报快照，尚待第三方独立实验室基于开源权重与 RealWorldInference 复现。（关联：[《生数科技 Motubrain 2.0 预训练复盘：20B 四流架构、160k 步过采样塌缩与 Harness RSI》](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md)）

- [《生数科技 Motubrain 2.0 预训练复盘：20B 四流架构、160k 步过采样塌缩与 Harness RSI》](../../blogs/%E8%A7%A3%E8%AF%BB%20_%20%E4%B8%8D%E4%BA%B2%E7%9C%BC%E7%9C%8B%E7%9C%8B%E5%85%B7%E8%BA%AB%E9%A2%84%E8%AE%AD%E7%BB%83%E8%BF%87%E7%A8%8B%EF%BC%8C%E4%B8%8D%E7%9F%A5%E9%81%93%E4%BC%9A%E6%9C%89%E8%BF%99%E4%B9%88%E5%A4%9A%E5%9D%91%E8%A6%81%E8%B8%A9.md)：已穿透定位并本地下载解析 Motubrain 2.0 官方 55 页技术报告 PDF（304,699 字符）、官方技术博客（motubrain.cn/en/blog/motubrain-2/）与开源部署仓库（github.com/shengshu-ai/Motubrain-2.0），并结合训练直播页面与项目负责人谭恒楷、王泽远公开访谈的排障量纲（10 月 23/25 日极性事故重训与 ACC256/rollout MSE 指标）交叉核验归档。
