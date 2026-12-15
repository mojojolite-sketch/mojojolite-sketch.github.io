# Firefly (T-Chip Technology)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：RK3572 下游核心板竞品参照主体
- 关联账号与官方入口：
  - 官网（Firefly (T-Chip Technology)）：[机构／作者主页](https://www.t-firefly.com/) · 登记对象 `digest-publisher-83a9114dc31de7d64a98c9bb` — RK3572 下游核心板竞品参照主体

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 公司背景：Firefly 为中山市天启智能科技有限公司（T-Chip Group）旗下开源硬件与工业边缘计算品牌，官网为 t-firefly.com，长期面向工业控制、边缘 AI 视觉与嵌入式开发提供系统级模块（SoM）、主板与 AIBOX 边缘主机。
- 瑞芯微生态与 RK3572 布局：Firefly 深度适配瑞芯微全系芯片平台（RK3588、RK3576、RK182X 等），已量产推出基于 RK3572 的 38×38mm BTB 封装核心板 ICORE-3572Q38 与一体板 AIO-3572Q38，支持 4 TOPS（Sparse INT8）推理、RT-Linux/ROS 2 与 4 路 CAN/12 路 UART 工业总线，是观察 RK3572 板卡生态竞合的关键横向参照。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)

2026-12-01 · 来源：瑞芯微电子（Rockchip）官网 · 上交所投资者关系 · Firefly · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md) · [微信原件](../../../../raw/e570d2916ed189a0e56daf1f845903185f267163df33b83cf95deeac00150118) · 固定版本 `digest-material-e570d2916ed189a0e56daf1f845903185f267163df33b83cf95deeac00150118@1`

> 先跟大家交代一下，这篇有点长，3700多字、30来张图，都是零碎时间一点点攒出来的。主角是RK3572这颗芯片，以及基于它的一块开发板。这板子身上有不少优点，希望能给咱们做产品的同行提供一些参考。

> 不过更让我感慨的是它背后那些板级测试、温升测试、环境测试和电磁兼容测试，看完你大概也会有同感：做好一款产品，真不是件容易的事。文末附RK3572全套硬件设计资料获取方式。

关联一手材料：

- ICORE-3572Q38 RK3572 AI System on Module | Firefly（Firefly (T-Chip Technology)）· [原站](https://www.t-firefly.com/products/icore-3572q38) · [本地原件](../../../../raw/3a2efa4538caa3415eb2940c53fb1f83396d4ab920959a8f4899d7c0a6b7cf87) · 版本 `digest-material-3a2efa4538caa3415eb2940c53fb1f83396d4ab920959a8f4899d7c0a6b7cf87@1`
  > ARM/RISC-V SoMs in varied AI performance, configs, packages and sizes, with open docs, SDK source and 10-year supply. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：瑞芯微官网英文产品页与 2026-05-08 中文发布新闻稿均未直接披露 RK3572 的 CPU 最高主频数值（2.2GHz 口径来自生态伙伴 Firefly 页面，原厂网页未标出）、芯片封装型号与封装尺寸、以及公开可下载的 RK3572 Brief Datasheet PDF；同时 4 TOPS NPU 在官网英文页明确脚注为稀疏算力（Sparse computing power），稠密 INT8 算力值未公布。 [线索](https://www.rock-chips.com/a/en/products/RK35_Series/2026/1116/2188.html)（关联：[《瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查》](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)）
- `conflict`：瑞芯微官网中文新闻稿（2026-05-08）与英文产品页（2026-11-16）存在编解码及显示上限口径冲突：中文新闻稿与英文 Key Features 写最高支持 8K 视频解码与 8K30/4K@60fps+2K@60fps 双屏异显，而英文页 Detailed Specifications 表格下 Multimedia 与 Display 栏均写为 up to 4K60FPS；此外微信原文披露的 EAI3572-Core-L 42mm×42mm 220 引脚、4GB LPDDR5+64GB eMMC、三种工况热成像与 -20℃~85℃/IEC 61000 实测数据均缺少公开直链版板卡厂测试报告佐证。 [线索](https://www.rock-chips.com/a/en/products/RK35_Series/2026/1116/2188.html)（关联：[《瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查》](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)）
- `unavailable`：灵眸科技官网文档中心（easy-eai.com/document）为动态 JS 单页壳且微信文章末尾将硬件设计资料设于公众号关键词回复领取，当前未能获取 EAI3572-Core-L 与 EASY-EAI-RK3572 的静态直链规格书 PDF 或完整原理图引脚清单。 [线索](https://www.easy-eai.com/document)（关联：[《瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查》](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)）

- [《瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查》](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)：已穿透核查瑞芯微电子（603893.SH）官网 RK3572 英文产品页（2026-11-16）、中文发布新闻稿（2026-05-08）、上交所投资者关系活动记录表（2026-10-30 沟通、2026-11-03 披露）、RK3568/RK3576/RK3588 官方产品页及第三方生态伙伴 Firefly ICORE-3572Q38 规格页；确认微信原文《硬件笔记本》系基于灵眸科技 EAI3572-Core-L 核心板的第三方测评与引流稿，原厂 4 TOPS 系稀疏算力且官网页未披露主频与封装尺寸，已完整记入实证边界与 gaps。
