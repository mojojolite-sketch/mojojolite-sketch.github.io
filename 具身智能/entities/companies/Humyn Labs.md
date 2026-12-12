# Humyn Labs

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：官网主页 官方 X 账号 官方 Hugging Face 主页
- 关联账号与官方入口：
  - huggingface（Humyn Labs）：[账号主页](https://huggingface.co/humyn-labs) · 登记对象 `digest-publisher-791f51975635f4d951253a35` — 官方 Hugging Face 主页
  - official\_website（Humyn Labs）：[机构／作者主页](https://humynlabs.ai/) · 登记对象 `digest-publisher-502a282c94903692253aa455` — 官网主页
  - x（Humyn Labs）：[账号主页](https://x.com/humynlabs) · 登记对象 `digest-publisher-7ee5327e966343e546750696` — 官方 X 账号

<!-- curated-profile:begin -->
Humyn Labs 成立于 2026 年 2 月，由连续创业者 Manish Agarwal（前印度上市游戏公司 Nazara Technologies CEO）与 Ishank Gupta（前百威英博高管）共同创立，两人此前曾创办新兴市场真人贡献者网络 KGeN（原 Kratos Studios）。公司定位为物理 AI 与具身智能训练数据及验证基础设施提供商，依托覆盖印度、巴西、韩国等 20 余国的分布式工人网络，采集工厂、仓库、农田与家庭真实作业的第一视角多模态数据。

在技术与产品栈上，Humyn Labs 自研轻量化头戴式双目采集硬件 egoS1（配备 1080p 30fps 全局快门双目相机、超过 130 度视场角及 1 微秒级相机与 IMU 同步），并构建自研软件管线输出逐帧 21 点 3D 手部追踪模型 Humyn-HART 21、绝对深度、头部姿态与工时停顿切分工具 Humyn-WISE，同时发布面向全球南方语言的开源语音评测基准 BRIDGE。

商业化方面，Humyn Labs 约九成收入来自美国前沿 AI 实验室、人形机器人及世界模型团队，已积累 12 家付费大客户并交付超 20 万小时第一视角视频语料库。2026 年 4 月至 10 月实现 1000 万美元实际收入，年化经常性收入（ARR）突破 5000 万美元；2026 年 11 月 18 日宣布完成 4700 万美元 A 轮融资，由 Accel 领投 2600 万美元股权融资（Prosus Ventures、Jump Trading、Bajaj Finance、Dallas Venture Capital 等参投），Lighthouse Canton 领投 2100 万美元风险债用于匹配一线日结或周结薪酬与客户账期。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← Abir Sinha · 任职 / 隶属（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Why Hand Tracking Models Break on Real Egocentric Video（真实 Ego 手部追踪失效与 HART 21）](../../blogs/Why%20Hand%20Tracking%20Models%20Break%20on%20Real%20Egocentric%20Video%EF%BC%88%E7%9C%9F%E5%AE%9E%20Ego%20%E6%89%8B%E9%83%A8%E8%BF%BD%E8%B8%AA%E5%A4%B1%E6%95%88%E4%B8%8E%20HART%2021%EF%BC%89.md)

2026-11-11 · 来源：Humyn Labs · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Why%20Hand%20Tracking%20Models%20Break%20on%20Real%20Egocentric%20Video%EF%BC%88%E7%9C%9F%E5%AE%9E%20Ego%20%E6%89%8B%E9%83%A8%E8%BF%BD%E8%B8%AA%E5%A4%B1%E6%95%88%E4%B8%8E%20HART%2021%EF%BC%89.md) · [微信原件](../../../../raw/6d666eac7528dd2ed6dae7890b5bc278765594caf94cd3a57186ab436b08b2b9) · 固定版本 `digest-material-6d666eac7528dd2ed6dae7890b5bc278765594caf94cd3a57186ab436b08b2b9@1`

> 在最暗的帧中，以检测到双手的帧为统计对象，HaWoR 在 84% 的帧中混淆了左右手，WiLoR 的比例为 78%。WiLoR 还在其中近四成的帧中完全没有检测到手。

> 在 6 分钟内，一个基线追踪器有 13 次将追踪身份切换到同事的手上。Humyn-HART 21 的次数为零。

关联一手材料：

- Why Hand Tracking Models Break on Real Egocentric Video（Humyn Labs）· [原站](https://humynlabs.ai/blog/why-hand-tracking-models-break-on-real-egocentric-video) · [本地原件](../../../../raw/0f4bdf48624299a7bbc49902994cdf529afa16b84c6963a2c5c8cb178419a2d7) · 版本 `digest-material-0f4bdf48624299a7bbc49902994cdf529afa16b84c6963a2c5c8cb178419a2d7@1`
  > We ran four open 3D hand-tracking models (WiLoR, HaWoR, EgoForce and Dyn-HaMR) on public benchmarks and on our own head-mounted footage of people at work. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：Humyn-HART 21 目前仅披露双人共享分拣工位 6 分钟的身份切换次数对比（0 次 vs 基线 13 次），尚未公开其在弱光、运动模糊、边缘遮挡与杂乱场景下的定量错误率及 3D 关键点位置误差（MPJPE）。 [线索](https://humynlabs.ai/blog/why-hand-tracking-models-break-on-real-egocentric-video)（关联：[《Why Hand Tracking Models Break on Real Egocentric Video（真实 Ego 手部追踪失效与 HART 21）》](../../blogs/Why%20Hand%20Tracking%20Models%20Break%20on%20Real%20Egocentric%20Video%EF%BC%88%E7%9C%9F%E5%AE%9E%20Ego%20%E6%89%8B%E9%83%A8%E8%BF%BD%E8%B8%AA%E5%A4%B1%E6%95%88%E4%B8%8E%20HART%2021%EF%BC%89.md)）

- [《Why Hand Tracking Models Break on Real Egocentric Video（真实 Ego 手部追踪失效与 HART 21）》](../../blogs/Why%20Hand%20Tracking%20Models%20Break%20on%20Real%20Egocentric%20Video%EF%BC%88%E7%9C%9F%E5%AE%9E%20Ego%20%E6%89%8B%E9%83%A8%E8%BF%BD%E8%B8%AA%E5%A4%B1%E6%95%88%E4%B8%8E%20HART%2021%EF%BC%89.md)：已成功抓取 Humyn Labs 真实官方技术报告（https://humynlabs.ai/blog/why-hand-tracking-models-break-on-real-egocentric-video，2026-11-11 发布，作者 Abir Sinha），并从官方页面及原始配图恢复此前缺失的三组垂直视场角数值（54° / 85° / 98°）与 Table 1、Table 2 完整量化单元格，同时穿透登记 WiLoR、HaWoR、EgoForce、Dyn-HaMR、HOT3D 与 EgoStandard 全部 6 项一手学术/数据集原件。
