# Jinglei Zhang

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：HaWoR 第一作者索引
- 关联账号与官方入口：
  - arxiv（Jinglei Zhang）：[作者索引](https://arxiv.org/search/?query=Zhang%2C+Jinglei&searchtype=author) · 登记对象 `digest-publisher-1462fa4a449a946f5af88bc8` — HaWoR 第一作者索引

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Why Hand Tracking Models Break on Real Egocentric Video（真实 Ego 手部追踪失效与 HART 21）](../../blogs/Why%20Hand%20Tracking%20Models%20Break%20on%20Real%20Egocentric%20Video%EF%BC%88%E7%9C%9F%E5%AE%9E%20Ego%20%E6%89%8B%E9%83%A8%E8%BF%BD%E8%B8%AA%E5%A4%B1%E6%95%88%E4%B8%8E%20HART%2021%EF%BC%89.md)

2026-11-11 · 来源：Humyn Labs · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Why%20Hand%20Tracking%20Models%20Break%20on%20Real%20Egocentric%20Video%EF%BC%88%E7%9C%9F%E5%AE%9E%20Ego%20%E6%89%8B%E9%83%A8%E8%BF%BD%E8%B8%AA%E5%A4%B1%E6%95%88%E4%B8%8E%20HART%2021%EF%BC%89.md) · [微信原件](../../../../raw/6d666eac7528dd2ed6dae7890b5bc278765594caf94cd3a57186ab436b08b2b9) · 固定版本 `digest-material-6d666eac7528dd2ed6dae7890b5bc278765594caf94cd3a57186ab436b08b2b9@1`

> 在最暗的帧中，以检测到双手的帧为统计对象，HaWoR 在 84% 的帧中混淆了左右手，WiLoR 的比例为 78%。WiLoR 还在其中近四成的帧中完全没有检测到手。

> 在 6 分钟内，一个基线追踪器有 13 次将追踪身份切换到同事的手上。Humyn-HART 21 的次数为零。

关联一手材料：

- HaWoR: World-Space Hand Motion Reconstruction from Egocentric Videos（Shanghai Jiao Tong University / Imperial College London (Jinglei Zhang et al.)）· [原站](https://arxiv.org/abs/2501.02973) · [本地原件](../../../../raw/779bca373253f5dbe48dd45dd64c9086c99f42e4c69e61fa5c8a0a1b4f9322d1) · 版本 `digest-material-779bca373253f5dbe48dd45dd64c9086c99f42e4c69e61fa5c8a0a1b4f9322d1@1`
  > Abstract:Despite the advent in 3D hand pose estimation, current methods predominantly focus on single-image 3D hand reconstruction in the camera frame, overlooking the world-space motion of the hands. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：Humyn-HART 21 目前仅披露双人共享分拣工位 6 分钟的身份切换次数对比（0 次 vs 基线 13 次），尚未公开其在弱光、运动模糊、边缘遮挡与杂乱场景下的定量错误率及 3D 关键点位置误差（MPJPE）。 [线索](https://humynlabs.ai/blog/why-hand-tracking-models-break-on-real-egocentric-video)（关联：[《Why Hand Tracking Models Break on Real Egocentric Video（真实 Ego 手部追踪失效与 HART 21）》](../../blogs/Why%20Hand%20Tracking%20Models%20Break%20on%20Real%20Egocentric%20Video%EF%BC%88%E7%9C%9F%E5%AE%9E%20Ego%20%E6%89%8B%E9%83%A8%E8%BF%BD%E8%B8%AA%E5%A4%B1%E6%95%88%E4%B8%8E%20HART%2021%EF%BC%89.md)）

- [《Why Hand Tracking Models Break on Real Egocentric Video（真实 Ego 手部追踪失效与 HART 21）》](../../blogs/Why%20Hand%20Tracking%20Models%20Break%20on%20Real%20Egocentric%20Video%EF%BC%88%E7%9C%9F%E5%AE%9E%20Ego%20%E6%89%8B%E9%83%A8%E8%BF%BD%E8%B8%AA%E5%A4%B1%E6%95%88%E4%B8%8E%20HART%2021%EF%BC%89.md)：已成功抓取 Humyn Labs 真实官方技术报告（https://humynlabs.ai/blog/why-hand-tracking-models-break-on-real-egocentric-video，2026-11-11 发布，作者 Abir Sinha），并从官方页面及原始配图恢复此前缺失的三组垂直视场角数值（54° / 85° / 98°）与 Table 1、Table 2 完整量化单元格，同时穿透登记 WiLoR、HaWoR、EgoForce、Dyn-HaMR、HOT3D 与 EgoStandard 全部 6 项一手学术/数据集原件。
