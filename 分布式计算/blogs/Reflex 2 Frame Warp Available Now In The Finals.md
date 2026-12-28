---
title: "Reflex 2 Frame Warp Available Now In The Finals"
type: blog_digest
sector: "分布式计算"
source: "NVIDIA"
published_at: "2026-12-09"
raw_sha256: "c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc"
material_version: "digest-material-c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc@1"
origin_url: "https://www.nvidia.com/en-us/geforce/news/reflex-2-frame-warp-available-now-in-the-finals/"
trigger_source: "NVIDIA"
trigger_url: "https://www.nvidia.com/en-us/geforce/news/reflex-2-frame-warp-available-now-in-the-finals/"
user_comments: ""
status: "processed"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.8003
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
---

<a id="digest-c4843088634b91f4"></a>
# Reflex 2 Frame Warp Available Now In The Finals

2026-12-09 · NVIDIA · 已整理

[本地原件归档](../../../raw/c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc) · 固定材料版本 `digest-material-c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc@1` · [一手原站](https://www.nvidia.com/en-us/geforce/news/reflex-2-frame-warp-available-now-in-the-finals/)

## 观点

- 观点：NVIDIA Reflex 2 的 Frame Warp 把输入响应优化推进到渲染完成之后，==通过重投影最新相机位姿与预测补洞，在 GPU 受限与 CPU 受限场景下均能压缩 PC 延迟（最高 74%）==，代价是不降低点击开火延迟且暂不兼容 DLSS 帧生成。
- 定义：结合 Reflex Low Latency Mode 与帧后几何扭曲/预测补洞的端到端游戏延迟压缩技术。
- 背景与归属：NVIDIA GeForce News 官方发布（Andrew Burnes，2026-12-09），首发适配 Embark Studios 的 THE FINALS。

## 命题界定、主旨定义与操作框架

- 管线滞后背景：传统输入路径为键鼠、CPU 计算与渲染队列、GPU 渲染、显示器输出，单帧常耗时数十毫秒。2020 年初代 NVIDIA Reflex 靠游戏引擎 SDK 消除渲染队列并推迟 CPU 采样，最高降延迟 50%（已接入超 200 款游戏、超 90% GeForce 玩家开启，涵盖 Call of Duty: Modern Warfare 4、Gears of War: E-Day、Phantom Blade Zero 与 Star Wars: Galactic Racer）。
- 电竞实验依据：NVIDIA 研究团队实验在渲染后基于最新鼠标输入更新画面，减少 80 ms 延迟 → ==玩家完成瞄准靶测试提速 30%==。
- Frame Warp 机制：GPU 渲染当前帧期间，CPU 依据最新鼠标或手柄输入计算下一帧相机位置；Frame Warp 在输出显示前的最后时刻采样该位姿并扭曲已渲染帧。像素移位露出的新场景空洞，由预测渲染算法调用历史帧的相机、颜色与深度数据完成补洞（in-painting）。
- 明确失效边界：Frame Warp ==只降低相机视角旋转延迟，不降低鼠标点击延迟==；当前不兼容 DLSS Frame Generation，兼容最新 DLSS Super Resolution。

## THE FINALS 实测数据与部署条件

| 测试场景与硬件 | 基础 PC 延迟 | 开启 Low Latency | 叠加 Frame Warp | 总降幅与备注 |
| --- | --- | --- | --- | --- |
| 4K 最高画质 + DLSS 超分质量（GeForce RTX 5070） | 50 ms | 26 ms | 13 ms | 总降幅 74%（GPU 受限场景，两阶段各约减半） |
| 1080p 同设置，均值 246 FPS（GeForce RTX 5090） | 17 ms | 17 ms（无改善） | <13 ms | 额外降幅 21%（CPU 受限场景，Low Latency 失效但 Frame Warp 仍有效） |

- 硬件与推荐配置：支持全系 GeForce RTX GPUs 与 RTX Spark 系统；官方建议在高于 70 FPS 且不锁帧率条件下开启，以兼顾画质与最大延迟收益。
- 验证与生态节奏：玩家需安装最新 GeForce Game Ready Driver 与 THE FINALS 更新，通过 FrameView（v2.0 及以上）实测延迟；NVIDIA 计划近期公开释放 Reflex 2 SDK，开放更多多人游戏接入。

---

## 原文摘录与一手信源存证

> In competitive multiplayer games, a few milliseconds of lag can mean the difference between victory and defeat.
> — 原文摘录，文字段落 1；证据 `digest-material-c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc-excerpt-1@1`

> In 2020, we released NVIDIA Reflex, reducing PC latency by up to 50%, making player actions occur in-game in half the time, giving gamers a competitive edge in multiplayer games, and making single-player titles more responsive and enjoyable.
> — 原文摘录，文字段落 2；证据 `digest-material-c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc-excerpt-2@1`

> Since then, over 200 games have added support for Reflex, including the most popular multiplayer titles, and over 90% of GeForce gamers now activate the game-changing technology, allowing them to experience better responsiveness, aim more accurately, and win more matches.
> — 原文摘录，文字段落 3；证据 `digest-material-c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc-excerpt-3@1`

一手材料：

- Reflex 2 Frame Warp Available Now In The Finals · NVIDIA · [原站](https://www.nvidia.com/en-us/geforce/news/reflex-2-frame-warp-available-now-in-the-finals/) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [本地原件](../../../raw/c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc)
  材料版本 `digest-material-c4843088634b91f4b9a882ee10e49dae112e3ec8ad5756b5b0cfbed61d5102dc@1`；获取方式 `tg_approved_full_text`。
  > In competitive multiplayer games, a few milliseconds of lag can mean the difference between victory and defeat. — 原文提取
  > In 2020, we released NVIDIA Reflex, reducing PC latency by up to 50%, making player actions occur in-game in half the time, giving gamers a competitive edge in multiplayer games, and making single-player titles more responsive and enjoyable. — 原文提取

归属与范围：基于 NVIDIA GeForce News 2026-12-09 官方发布全文完成入库，包含 Frame Warp 技术机制、空洞修复、THE FINALS 实测延迟及兼容性边界。

[返回赛道总览](../赛道总览.md#digest-c4843088634b91f4) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
