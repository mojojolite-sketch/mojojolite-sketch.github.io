# Montaj

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：
  - Web（Montaj）：[机构／作者主页](https://montaj.ag/) · 登记对象 `digest-publisher-deed1919b4132bacede318bb`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)

2026-11-27 · 来源：Sam Padilla (GitHub · theSamPadilla/montaj) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md) · [微信原件](../../../../raw/e6d94c8f557f18e137e10b76a07b7d5126f5a27dd5c3a10c2dfb81fe360eb14e) · 固定版本 `digest-material-e6d94c8f557f18e137e10b76a07b7d5126f5a27dd5c3a10c2dfb81fe360eb14e@1`

> Sam Padilla（@theSamPadilla）于 2026-11-27 在开源 AI 视频编辑器 Montaj 仓库推送多次提交，重点完善 3D 分段滤镜继承逻辑与图像/视频关键帧推拉摇移平滑插值；其近期同步在 By Crux 推进应用 AI 与机器人数据业务。

关联一手材料：

- theSamPadilla/montaj: README & 2026-11-27 Render Engine Commits (v5.44.0)（Sam Padilla (@theSamPadilla)）· [原站](https://github.com/theSamPadilla/montaj) · [本地原件](../../../../raw/664275afcbd02f5c8c82b9c6523e19372895684884f5921d7f19250a9bcae494) · 版本 `digest-material-664275afcbd02f5c8c82b9c6523e19372895684884f5921d7f19250a9bcae494@1`
  > The scene3d host may export segmentFilter(job), an ffmpeg video filter or null. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：提交记录未公开 3D 分段时序滤镜（812da84）在不同分辨率与帧率下的端到端渲染耗时增幅，仅披露了 2D 关键帧亚像素链路（4b68948）在 1080p 4 s 照片素材上的约 2.4x 编码耗时基准。 [线索](https://github.com/theSamPadilla/montaj)（关联：[《theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）》](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)）
- `not_disclosed`：HDR 与 10-bit 画布因 ffmpeg perspective 滤镜仅支持 8-bit 而回退至整像素链路，仓库未披露支持 10-bit 亚像素运动插值的后续排期。 [线索](https://github.com/theSamPadilla/montaj)（关联：[《theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）》](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)）
- `pending_verification`：实体关系入库跳过 (Sam Padilla (@theSamPadilla) · X账号 --founded--\> By Crux)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖（关联：[《theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）》](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)）

- [《theSamPadilla/montaj v5.44.0: AI Video Editor Render Engine Updates（AI 视频编辑器渲染引擎更新）》](../../blogs/theSamPadilla_montaj_%20AI%20Video%20Editor%20%E6%B8%B2%E6%9F%93%E5%BC%95%E6%93%8E%E6%9B%B4%E6%96%B0%EF%BC%882026-11-27%20commits%EF%BC%89.md)：已核查 GitHub 仓库 theSamPadilla/montaj 的 README、v5.44.0 版本及 2026-11-27 四次渲染引擎提交记录（812da84、09c2e2b、4b68948、b73f1c6），并交叉核对 docs.montaj.ag、montaj.ag 与作者 GitHub 主页公开信息。
