# 智猩猩AI

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：演讲中文整理发布渠道
- 关联账号与官方入口：
  - wechat（智猩猩AI）：[机构入口](https://mp.weixin.qq.com/) · 登记对象 `digest-publisher-b1ccd48ea4829cbdbad7fbf2` — 演讲中文整理发布渠道

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Google DeepMind 研究员：删掉 90% 的 Harness，Coding Agent 表现更省更强](../../blogs/Google%20DeepMind%20%E7%A0%94%E7%A9%B6%E5%91%98%EF%BC%9A%E5%88%A0%E6%8E%89%2090%25%20%E7%9A%84%20Harness%EF%BC%8CCoding%20Agent%20%E8%A1%A8%E7%8E%B0%E6%9B%B4%E7%9C%81%E6%9B%B4%E5%BC%BA.md)

2026-12-20 · 来源：智猩猩AI（整理 Philipp Schmid @ AI Engineer CODE 2026） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Google%20DeepMind%20%E7%A0%94%E7%A9%B6%E5%91%98%EF%BC%9A%E5%88%A0%E6%8E%89%2090%25%20%E7%9A%84%20Harness%EF%BC%8CCoding%20Agent%20%E8%A1%A8%E7%8E%B0%E6%9B%B4%E7%9C%81%E6%9B%B4%E5%BC%BA.md) · [微信原件](../../../../raw/1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655) · 固定版本 `digest-material-1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655@1`

> 在AI Engineer CODE 2026上，Google DeepMind技术研究员Philipp Schmid带来了题为《I Deleted 90% of My Harness (And It Got Better)》的演讲，聚焦Coding Agent的Harness设计与简化。

> Philipp从模型后训练谈起：模型学习的不只是如何完成任务，还包括如何使用和组合工具。随着模型能力不断提升，过去需要多个专用工具才能完成的文件读写、代码修改、任务执行和进度管理，如今可能只靠一个Bash工具就能实现。

关联一手材料：

- Google DeepMind研究员：我删掉了90%的Harness，Coding Agent反而表现更好 | 演讲全文（智猩猩AI）· [原站](https://mp.weixin.qq.com/s/nDLZWDONG3n6NU9iO4jHIA) · [本地原件](../../../../raw/1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655) · 版本 `digest-material-1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655@2`
  > 在AI Engineer CODE 2026上，Google DeepMind技术研究员Philipp Schmid带来了题为《I Deleted 90% of My Harness (And It Got Better)》的演讲，聚焦Coding Agent的Harness设计与简化。 — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：约 350 个自建任务的四套 Harness 评测每题仅运行 1 次，演讲者明确承认分数细微差异可能受随机噪声影响，尚未补充多次运行置信区间与公开题目清单。（关联：[《Google DeepMind 研究员：删掉 90% 的 Harness，Coding Agent 表现更省更强》](../../blogs/Google%20DeepMind%20%E7%A0%94%E7%A9%B6%E5%91%98%EF%BC%9A%E5%88%A0%E6%8E%89%2090%25%20%E7%9A%84%20Harness%EF%BC%8CCoding%20Agent%20%E8%A1%A8%E7%8E%B0%E6%9B%B4%E7%9C%81%E6%9B%B4%E5%BC%BA.md)）
- `not_disclosed`：原文未披露四套 Harness 的完整美元单价、具体缓存命中率百分比以及 Code Mode 在真实生产权限隔离下的安全误拦率。（关联：[《Google DeepMind 研究员：删掉 90% 的 Harness，Coding Agent 表现更省更强》](../../blogs/Google%20DeepMind%20%E7%A0%94%E7%A9%B6%E5%91%98%EF%BC%9A%E5%88%A0%E6%8E%89%2090%25%20%E7%9A%84%20Harness%EF%BC%8CCoding%20Agent%20%E8%A1%A8%E7%8E%B0%E6%9B%B4%E7%9C%81%E6%9B%B4%E5%BC%BA.md)）

- [《Google DeepMind 研究员：删掉 90% 的 Harness，Coding Agent 表现更省更强》](../../blogs/Google%20DeepMind%20%E7%A0%94%E7%A9%B6%E5%91%98%EF%BC%9A%E5%88%A0%E6%8E%89%2090%25%20%E7%9A%84%20Harness%EF%BC%8CCoding%20Agent%20%E8%A1%A8%E7%8E%B0%E6%9B%B4%E7%9C%81%E6%9B%B4%E5%BC%BA.md)：本地已归档智猩猩AI整理的 AI Engineer CODE 2026 演讲全文（16,140 bytes），完整覆盖 Philipp Schmid（Google DeepMind）关于单一 Bash 工具、Gemini 3.5 Flash 与 Gemini 4 Carbon 对照、350 任务四套 Harness 评测及 Code Mode 的论述。文中评测为单次运行结果，原演讲未披露完整任务集明细与失败方差。
