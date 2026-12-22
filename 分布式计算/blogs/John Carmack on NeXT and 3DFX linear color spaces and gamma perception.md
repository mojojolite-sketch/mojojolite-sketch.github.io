---
title: "John Carmack 复盘 NeXT 与 3DFX 线性色彩陷阱：4–6 bit 低位深量化失配与 AI 推理低比特启示"
type: blog_digest
sector: "分布式计算"
source: "John Carmack (@ID_AA_Carmack)"
published_at: "2026-11-16"
raw_sha256: "0b565ddf78acaccdacffec3687aed1f268afaa5b2f0ca877d8791acd07d6905f"
material_version: "digest-material-0b565ddf78acaccdacffec3687aed1f268afaa5b2f0ca877d8791acd07d6905f@1"
origin_url: "https://x.com/ID_AA_Carmack/status/2122478083319992513"
trigger_source: "John Carmack"
trigger_url: "https://x.com/ID_AA_Carmack/status/2122478083319992513"
trigger_title: "John Carmack on NeXT and 3DFX linear color spaces and gamma perception"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.8273
doc_kind: "research"
research_lens: "company_deal"
origin_domain: "x"
---

<a id="digest-0b565ddf78acaccd"></a>
# John Carmack 复盘 NeXT 与 3DFX 线性色彩陷阱：4–6 bit 低位深量化失配与 AI 推理低比特启示

2026-11-16 · John Carmack (@ID\_AA\_Carmack) · 有来源缺口

[本地原件归档](../../../raw/0b565ddf78acaccdacffec3687aed1f268afaa5b2f0ca877d8791acd07d6905f) · 固定材料版本 `digest-material-0b565ddf78acaccdacffec3687aed1f268afaa5b2f0ca877d8791acd07d6905f@1` · [一手原站](https://x.com/ID_AA_Carmack/status/2122478083319992513)

## 观点

- 观点：==3DFX 与 NeXT 发灰及暗部断层，源于 4–6 bit 低位深强套线性光强假定==；低比特编码须对齐敏感分布。
- 定义：John Carmack 复盘线性显示与人眼非线性感知（gamma/sRGB）错配。
- 背景与归属：John Carmack（@ID_AA_Carmack）2026-11-16 复盘；无利益冲突。

## 命题界定、主旨定义与操作框架

2026-11-16 图形程序员 John Carmack（X 账号 ID_AA_Carmack，原帖 ID_AA_Carmack/status/2122478083319992513，获 6,627 赞、497 Retweets 转发与 154 Replies 回复）复盘：为何具 Pixar 血统的 NeXT 与具图形工作站先驱 SGI（硅谷图形公司）血统的 3DFX 把色彩「做线性」，画面反而更发灰。

- 线性光学的位深前提：像素值 1.0 光子通量为 0.5 的 2 倍，Alpha 混合与纹理插值确应在线性空间计算，但需单通道 10+ bit（1,024 级+）才成立。
- 低位深与人眼感知错配：图形主机 NeXTStation（彩色版 NeXTStation Colors 仅每通道 4-bit 即 16 级）与 3DFX（每通道 5/6-bit 即 32–64 级）位深极低；人眼按相对比例感知亮度（对 0.01 到 0.02 倍增敏感，0.99 到 1.00 几乎无感），均匀切分在暗部留下刺眼断层（intensity bands）。
- 纹理未做逆 gamma 矫正：1997 年画师在 gamma 2.2 显示器作画，未经逆矫正直接送入近似线性 3DFX 渲染导致发灰（washed out color）；Carmack 自陈当年开发 glQuake 沉迷绝对帧率而忽视保真，即便 24-bit 时代未对齐 sRGB 仍见边缘闪烁。

- 每通道 4–6 bit 位深且人眼对暗部倍增敏感 → 强行线性均匀切分叠加未逆 gamma 矫正纹理 → ==5-bit 首阶跃升 1/31≈0.032（远超 0.01 阈值），引发暗部断层与发灰==（边界：24-bit 可掩盖大部失真，高对比边缘仍闪烁）。
- 低比特硬件量化与唯吞吐导向 → 编码曲线对齐信息敏感分布优先于名义线性 → ==与当代 AI 推理 INT4/FP4/FP8 及 KV-Cache 校准量化属同构规律==（边界：本工作台推断该类比属延伸，原帖 154 条 Replies 未抓）。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 John Carmack 在 X 复盘 NeXT（每通道 4-bit）与 3DFX（每通道 5–6-bit）早期显示硬件采用线性色彩空间的工程教训：由于低位深条件下线性编码与人眼对光强的对数感知不匹配，导致暗部亮度出现明显断层，且在常规非线性显示器上制作的纹理显现发灰效果。
> — 原文摘录，文字段落 1；证据 `digest-material-0b565ddf78acaccdacffec3687aed1f268afaa5b2f0ca877d8791acd07d6905f-excerpt-1@1`

一手材料：

- John Carmack on NeXT and 3DFX linear color spaces and gamma perception · John Carmack (@ID\_AA\_Carmack) · [原站](https://x.com/ID_AA_Carmack/status/2122478083319992513) · [主体档案：John Carmack](../entities/people/John%20Carmack.md) · [本地原件](../../../raw/3c4c354f2547e5a0e23dad99d8ad398481eb880bc49c63fc7fdcaccb02db858c)
  材料版本 `digest-material-3c4c354f2547e5a0e23dad99d8ad398481eb880bc49c63fc7fdcaccb02db858c@1`；获取方式 `tg_approved_full_text`。
  > Both NeXT and 3DFX tried to “do the right thing” with color spaces, and it wound up generally making them look worse than competing options. I didn’t really understand it properly until years later. — 原文提取
  > It is natural to think that a pixel with a value of 1.0 is emitting twice the photons as a pixel with a value of 0.5, so you can do the obvious linear math to calculate partial pixel coverage, blending a foreground over a background, or interpolating between colors in a texture. — 原文提取

归属与范围：已拉取 John Carmack 2026-11-16 X 原帖全文（回应 Fabien Sanglard @fabynou 关于 1997 年 3DFX 1 色彩发灰的提问）：NeXT 承袭 Pixar 图形基因、3DFX 承袭 SGI 传统，均有意采用接近线性的色彩响应以保证 1.0/0.5 光子倍增及混合过滤数学正确；但 10+ bit/通道专业管线才适配线性空间，在 NeXTStation Colors（4-bit/通道）与 3DFX（5–6 bit/通道）低位深下，线性量化与人眼对暗部相对变化（0.01→0.02 极敏感、0.99→1.00 几乎无感）的对数/gamma 感知曲线冲突，引发暗部色阶断层（intensity bands），再叠加画师在常规非线性显示器上制图未经数学 gamma 校正直接进入 glQuake 渲染，造成典型发灰（washed out color）。154 条 thread 回复因 X 抓站限制未取回，已记录 unavailable 缺口。

来源缺口：

- `unavailable`：受 X 平台抓站限制，已取回 John Carmack 主帖全文与被引推文（@fabynou），但原帖下 154 条评论区回复及可能的作者追答未能抓取。 [线索](https://x.com/ID_AA_Carmack/status/2122478083319992513)

[返回赛道总览](../赛道总览.md#digest-0b565ddf78acaccd) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
