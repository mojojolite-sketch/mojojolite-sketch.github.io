# Jian Yao

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
Jian (Jay) Yao 现任小鹏汽车人形机器人研发主体 XPENG Robotics 的 Director & Principal Engineer，工作重心涵盖人形机器人工程设计、双足运动控制（Locomotion）与全身操作控制，并曾代表小鹏出席 Humanoids Summit Silicon Valley 等行业会议。在 DASH 论文（arXiv:2611.11854）中，其作为 XPENG Robotics 团队末位作者参与异步 VLA 架构与真机灵巧操作验证。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [XPENG Robotics](../companies/XPENG%20Robotics.md) · 任职 / 隶属 · Director & Principal Engineer, Humanoid Robotics（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md)

2026-12-01 · 来源：XPENG Robotics · University of Washington (arXiv:2611.11854) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md) · [微信原件](../../../../raw/3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2) · 固定版本 `digest-material-3887ceb2d7df791cd3fc575310ef50a09bdb31ae4d1f11733cbcbd75d94646e2@1`

> 人形机器人大模型化的产业进程中，「延迟诅咒」始终是端到端视觉语言动作（VLA）路线绕不开的底层矛盾。基座模型的参数规模越大，语义理解、任务规划的上限就越高，但推理延迟会随参数规模扩大显著增长，直接拉低整条控制链路的响应频率，最终让 “更强的模型” 反而难以适配真实场景的实时性要求。

> 11 月 9 日，小鹏机器人与华盛顿大学团队联合提交的 DASH 论文（arXiv:2611.11854），为这一矛盾给出了新的工程解法：通过将慢速语义模块与快速动作头解耦并发，在 0.8B 到 8B 的全参数规模下，系统动作路径均可维持约 50 毫秒延迟与 20Hz 的动作输出频率，相较传统同步架构提升 2.1 至 4.9 倍。


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：arXiv:2611.11854 论文未披露真机实验所用具体人形机器人型号、灵巧手自由度与机载端侧算力配置（Table II 仅列 RTX 4090 测算延迟），亦未公开代码仓库或项目主页链接。 [线索](https://arxiv.org/html/2611.11854v1)（关联：[《DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）》](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md)）
- `pending_verification`：真机 24 次桌面抓放对比中，DASH（23/24）与同步基线（16/24）同时改变了异步架构与自适应时间聚合器两个变量，且全篇测试集中于准静态桌面操作，双足动态行走与长程接触扰动场景尚无实证数据。 [线索](https://arxiv.org/abs/2611.11854)（关联：[《DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）》](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md)）

- [《DASH：快慢异步解耦突破人形机器人 VLA 延迟瓶颈（XPENG Robotics · UW 论文拆解）》](../../blogs/DASH%EF%BC%9A%E5%BF%AB%E6%85%A2%E8%A7%A3%E8%80%A6%E5%87%BB%E7%A9%BF%20VLA%20%E5%BB%B6%E8%BF%9F%E7%93%B6%E9%A2%88%EF%BC%8C%E4%BA%BA%E5%BD%A2%E6%9C%BA%E5%99%A8%E4%BA%BA%20%E2%80%9C%E5%88%86%E5%B1%82%E6%89%A9%E5%AE%B9%E2%80%9D%20%E7%9A%84%E8%B7%AF%E5%BE%84%E8%B7%91%E9%80%9A%E4%BA%86%EF%BC%9F.md)：已穿透微信二手解读稿（机器人产业应用 INNOLINK，2026-12-01）并完整取回 arXiv:2611.11854 摘要页与 v1 HTML 论文全文（v1 2026-11-09 提交，v2 2026-11-12 修订）。核验确认：论文原题 Decoupled Asynchronous System for Humanoids (DASH)，由 XPENG Robotics（Santa Clara）与 University of Washington 团队联合发表；逐项校准了 RTX 4090 上 0.8B–8B 模型的 VLM/动作头分拆延迟、250 回合异步 RoboTwin 消融数据（揭示 8B 组较 4B 峰值回落 3.6 个百分点），以及真机 24 次抓放对比中的聚合器变量混杂与硬件未披露缺口。
