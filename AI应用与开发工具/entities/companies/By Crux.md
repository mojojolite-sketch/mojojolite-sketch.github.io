# By Crux

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - Web（By Crux）：[机构／作者主页](https://bycrux.com/) · 登记对象 `digest-publisher-40e48a14a436f190ceee32b9`

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 创立背景与核心团队：由前 Google Cloud Web3 创始团队成员、前 Eidon AI 联合创始人兼产品负责人 Sam Padilla（@theSamPadilla）与 Varun Nair 联合创立；在 Sam Padilla 于 2026 年 9 月关停去中心化具身数采公司 Eidon AI 并开源 1,270 余小时数据后转型组建。
- 核心产品与工具矩阵：聚焦应用级 AI 工具与物理世界数据基础设施，旗下包括开源 AI 视频编辑器 Montaj（montaj.ag，MIT 协议，提供 Mac 桌面端与 CLI 及亚像素关键帧渲染引擎）、面向第一视角采集视频脱敏的 Anon By Crux，以及行业知识图谱 The Robotics Map（roboticsmap.org / data.bycrux.com）。
- 行业定位与研究视角：基于其跨 47 家数据供应商与 180 场访谈的一线产业调研（如《The State of Robotics Data In 2027》），重点揭示具身单目数据商品化过剩、双目现货稀缺与触觉传感器的供需错配，并切入数据撮合与实用 AI 工作流软件。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Sam Padilla (@theSamPadilla) · X账号](../people/Sam%20Padilla%20%28%40theSamPadilla%29.md) · 联合创立 (具身数据图谱与 AI 工具链)（human_certified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)

2026-11-27 · 来源：Sam Padilla (GitHub · theSamPadilla/montaj) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md) · [微信原件](../../../../raw/e6d94c8f557f18e137e10b76a07b7d5126f5a27dd5c3a10c2dfb81fe360eb14e) · 固定版本 `digest-material-e6d94c8f557f18e137e10b76a07b7d5126f5a27dd5c3a10c2dfb81fe360eb14e@1`

> Sam Padilla（@theSamPadilla）于 2026-11-27 在开源 AI 视频编辑器 Montaj 仓库推送多次提交，重点完善 3D 分段滤镜继承逻辑与图像/视频关键帧推拉摇移平滑插值；其近期同步在 By Crux 推进应用 AI 与机器人数据业务。

关联一手材料：

- theSamPadilla/montaj: README & 2026-11-27 Render Engine Commits (v5.44.0)（Sam Padilla (@theSamPadilla)）· [原站](https://github.com/theSamPadilla/montaj) · [本地原件](../../../../raw/664275afcbd02f5c8c82b9c6523e19372895684884f5921d7f19250a9bcae494) · 版本 `digest-material-664275afcbd02f5c8c82b9c6523e19372895684884f5921d7f19250a9bcae494@1`
  > The scene3d host may export segmentFilter(job), an ffmpeg video filter or null. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：提交记录未公开 3D 分段时序滤镜（812da84）在不同分辨率与帧率下的端到端渲染耗时增幅，仅披露了 2D 关键帧亚像素链路（4b68948）在 1080p 4 s 照片素材上的约 2.4x 编码耗时基准。 [线索](https://github.com/theSamPadilla/montaj)（关联：[《theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）》](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)）
- `not_disclosed`：HDR 与 10-bit 画布因 ffmpeg perspective 滤镜仅支持 8-bit 而回退至整像素链路，仓库未披露支持 10-bit 亚像素运动插值的后续排期。 [线索](https://github.com/theSamPadilla/montaj)（关联：[《theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）》](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)）
- `pending_verification`：实体关系入库跳过 (Sam Padilla (@theSamPadilla) · X账号 --founded--\> By Crux)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）》](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)）

- [《theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）》](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)：已核查 GitHub 仓库 theSamPadilla/montaj 的 README、v5.44.0 版本及 2026-11-27 四次渲染引擎提交记录（812da84、09c2e2b、4b68948、b73f1c6），并交叉核对 docs.montaj.ag、montaj.ag 与作者 GitHub 主页公开信息。
