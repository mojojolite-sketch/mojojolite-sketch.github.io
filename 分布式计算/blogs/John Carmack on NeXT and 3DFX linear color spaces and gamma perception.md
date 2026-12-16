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

- 观点：1997 年 3DFX 与 NeXTStation Color 呈现的标志性发灰与暗部色阶断层，根因在于硬件团队在每通道仅 4–6 bit 的低位深下强行套用 10+ bit 才成立的线性光强输出假定，且未在软件管线补齐纹理逆 gamma 矫正；在低比特计算硬件上，编码曲线对齐信息敏感分布优先于名义线性或绝对吞吐。
- 定义：John Carmack 针对 NeXT（Pixar 血统）与 3DFX（SGI 血统）早期图形管线线性显示输出与人眼非线性亮度感知（gamma / sRGB）错配的工程复盘。
- 背景与归属：John Carmack（@ID_AA_Carmack）于 2026-11-16 在 X 回复图形学者 Fabien Sanglard（@fabynou）的公开技术复盘；以当年 glQuake 主程身份自陈早期只追帧率而忽略色域校正，无商业利益冲突。

## 低位深量化陷阱与内容管线错配

物理辐射度学上，部分像素覆盖、Alpha 混合与纹理插值确实应在线性空间完成（像素值 1.0 光子通量为 0.5 的 2 倍），但该前提需要单通道 10+ bit（1,024 级以上）才成立。NeXTStation Colors 每通道仅 4-bit（16 级），3DFX 16-bit 帧缓冲每通道仅 5 或 6 bit（32 或 64 级）；而人眼近似按相对比例感知亮度（对 0.01→0.02 的倍增高度敏感，对 0.99→1.00 几乎无感）。在 16–64 级内均匀线性切分，把编码精度浪费在高亮区而在暗部留下刺眼的亮度断层（intensity bands）。

现实生产侧进一步放大了失真：1997 年画师均在近似 gamma 2.2 的非线性显示器上绘制纹理，未经数学逆 gamma 矫正便直接送入接近线性的 3DFX 管线渲染，系统性抬升中暗部灰阶形成标志性发灰（washed out color）。Carmack 坦言当年开发者被 3DFX 绝对帧率红利吸引而牺牲色彩保真；即便进入每通道 8-bit（24-bit）时代，仍有游戏因未对齐纹理采样与渲染目标的 sRGB/线性空间而在高频边缘出现闪烁（shimmering）。

## 交叉核查与口径边界

本工作台核查确认算术自洽：5-bit 线性编码第 1 个非零台阶达 1/31 ≈ 0.032，远超人眼 0.01 敏感阈值，暗部首阶跨度较非线性 sRGB（低值端斜率 12.92）宽近 1 个数量级；缺口为原帖 154 条评论区回复未抓取。本工作台推断，该规律直通 AI 推理 INT4/FP4/FP8 与 KV-Cache 低比特量化——无校准的均匀切分与唯名义 TOPS 论属同构工程盲区。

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
