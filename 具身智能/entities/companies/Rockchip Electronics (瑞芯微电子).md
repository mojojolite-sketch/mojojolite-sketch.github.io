# Rockchip Electronics (瑞芯微电子)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：同主体官网统一归口
- 关联账号与官方入口：
  - 官网（Rockchip Electronics (瑞芯微电子)）：[机构／作者主页](https://www.rock-chips.com/) · 登记对象 `digest-publisher-1d86133101116cfee2908896` — 同主体官网统一归口

<!-- curated-profile:begin -->
## 公司概况与核心档案
- 公司背景与资本市场地位：瑞芯微电子股份有限公司（Rockchip Electronics Co., Ltd.）由励民于 2001 年 11 月 24 日在福建福州创立（前身为福州瑞科电子），2020 年在上交所主板上市（股票代码 603893.SH），采用无晶圆厂（Fabless）模式主攻端侧与边缘侧 AIoT SoC、协处理器及数模混合芯片。
- 核心芯片矩阵与 2026 业绩：围绕 8nm 先进制程形成 RK3588（旗舰）、RK3576（中高端 6 TOPS）与 RK3572（中阶 4 TOPS 稀疏算力，2026 年 5 月发布、Q4 大规模出货）完整梯队，并辅以 RK182X 端侧大模型协处理器协同主控 SoC 落地工业机器人、机器视觉、汽车电子与智能终端。据上交所 2026 年 10 月投资者关系活动记录表，公司 2026 年前三季度实现营业收入 44.49 亿元（同比增长 41.64%）、归母净利润 13.32 亿元（同比增长 70.9%），存货账面价值 18.84 亿元用于战略备货保供。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)

2026-12-01 · 来源：瑞芯微电子（Rockchip）官网 · 上交所投资者关系 · Firefly · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md) · [微信原件](../../../../raw/e570d2916ed189a0e56daf1f845903185f267163df33b83cf95deeac00150118) · 固定版本 `digest-material-e570d2916ed189a0e56daf1f845903185f267163df33b83cf95deeac00150118@1`

> 先跟大家交代一下，这篇有点长，3700多字、30来张图，都是零碎时间一点点攒出来的。主角是RK3572这颗芯片，以及基于它的一块开发板。这板子身上有不少优点，希望能给咱们做产品的同行提供一些参考。

> 不过更让我感慨的是它背后那些板级测试、温升测试、环境测试和电磁兼容测试，看完你大概也会有同感：做好一款产品，真不是件容易的事。文末附RK3572全套硬件设计资料获取方式。

关联一手材料：

- Rockchip RK3572 Official Product Page (English)（Rockchip Electronics (瑞芯微电子)）· [原站](https://www.rock-chips.com/a/en/products/RK35_Series/2026/1116/2188.html) · [本地原件](../../../../raw/93b4ed9a917f151bae91247989c2b631a9af1cb140340b45c153df788e9c65d8) · 版本 `digest-material-93b4ed9a917f151bae91247989c2b631a9af1cb140340b45c153df788e9c65d8@1`
  > URL: https://www.rock-chips.com/a/en/products/RK35\_Series/2026/1116/2188.html Rockchip-瑞芯微电子股份有限公司 Toggle navigation Stock Code: 603893 中文 / EN Products Solutions News Careers Contact About Wiki Security Support — 原文提取
- 瑞芯微推出RK3572：新一代八核AIoT平台，性能翻倍，功耗减半（Rockchip Electronics (瑞芯微电子)）· [原站](https://www.rock-chips.com/a/cn/news/rockchip/2026/0508/2168.html) · [本地原件](../../../../raw/a7a204efea35836551336fdad791285fd41b4199a5dec81b35d89590d98d4d4b) · 版本 `digest-material-a7a204efea35836551336fdad791285fd41b4199a5dec81b35d89590d98d4d4b@1`
  > 瑞芯微正式推出面向中阶AIoT市场的RK3572八核处理器，在高性能、低功耗与全栈AI能力之间实现突破性平衡，为广泛应用场景如消费类电子及智能硬件提供极具市场竞争力的算力底座。 — 原文提取
- 瑞芯微电子股份有限公司投资者关系活动记录表（2026年10月）（Rockchip Electronics (瑞芯微电子)）· [原站](https://sns.sseinfo.com/resources/images/upload/202611/202611031449022685677797.pdf) · [本地原件](../../../../raw/eea15fa58400c7442f3a1e2b5be2d22be9c6285141f6c46ea8569c557d93e1cf) · 版本 `digest-material-eea15fa58400c7442f3a1e2b5be2d22be9c6285141f6c46ea8569c557d93e1cf@1`
  > 1、公司前三季度营收 44.49 亿元，同比增长 41.64%，净利润 13.32 亿 元，同比增长 70.9%，业绩增长的主要原因是什么？ 回答：报告期内，公司 AIoT（端侧 AI）芯片平台在深度、广度产生飞 跃发展，以机器人、汽车电子、机器视觉、工业应用、新质生产力为代表的 AIoT（端侧 AI）产品线保持高速增长，类似 Microduck 的新质生产力产品 不断涌现。 — 原文提取
- Rockchip RK3576 Official Product Page（Rockchip Electronics (瑞芯微电子)）· [原站](https://www.rock-chips.com/a/en/products/RK35_Series/2024/1212/2033.html) · [本地原件](../../../../raw/00e2bc8f258640de8f413be2e5666371304123c8ae80247bf6a1e3491be97128) · 版本 `digest-material-00e2bc8f258640de8f413be2e5666371304123c8ae80247bf6a1e3491be97128@1`
  > Octa-core 64-bit high-performance ARM processor, with rich high-speed interfaces such as PCIe/USB3.0/SATA/GMAC and low-speed interfaces such as CAN FD/DSMC/UART/SPI/I2C/I3C. — 原文提取
- Rockchip RK3568 Official Product Page（Rockchip Electronics (瑞芯微电子)）· [原站](https://www.rock-chips.com/a/en/products/RK35_Series/2021/0113/1276.html) · [本地原件](../../../../raw/c8fa6163d0e0676a331e93fe13f67c4ac3e76ed06066783be15b395208ea0d8a) · 版本 `digest-material-c8fa6163d0e0676a331e93fe13f67c4ac3e76ed06066783be15b395208ea0d8a@1`
  > URL: https://www.rock-chips.com/a/en/products/RK35\_Series/2021/0113/1276.html Rockchip-瑞芯微电子股份有限公司 Toggle navigation Stock Code: 603893 中文 / EN Products Solutions News Careers Contact About Wiki PSIRT Support — 原文提取
- Rockchip RK3588 Official Product Page（Rockchip Electronics (瑞芯微电子)）· [原站](https://www.rock-chips.com/a/en/products/RK35_Series/2022/0926/1660.html) · [本地原件](../../../../raw/4a104f60200fe0a12d569e3c2102b87284d5333af3a4f722ab665227406267fe) · 版本 `digest-material-4a104f60200fe0a12d569e3c2102b87284d5333af3a4f722ab665227406267fe@1`
  > URL: https://www.rock-chips.com/a/en/products/RK35\_Series/2022/0926/1660.html Rockchip-瑞芯微电子股份有限公司 Toggle navigation Stock Code: 603893 中文 / EN Products Solutions News Careers Contact About Wiki PSIRT Support — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：瑞芯微官网英文产品页与 2026-05-08 中文发布新闻稿均未直接披露 RK3572 的 CPU 最高主频数值（2.2GHz 口径来自生态伙伴 Firefly 页面，原厂网页未标出）、芯片封装型号与封装尺寸、以及公开可下载的 RK3572 Brief Datasheet PDF；同时 4 TOPS NPU 在官网英文页明确脚注为稀疏算力（Sparse computing power），稠密 INT8 算力值未公布。 [线索](https://www.rock-chips.com/a/en/products/RK35_Series/2026/1116/2188.html)（关联：[《瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查》](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)）
- `conflict`：瑞芯微官网中文新闻稿（2026-05-08）与英文产品页（2026-11-16）存在编解码及显示上限口径冲突：中文新闻稿与英文 Key Features 写最高支持 8K 视频解码与 8K30/4K@60fps+2K@60fps 双屏异显，而英文页 Detailed Specifications 表格下 Multimedia 与 Display 栏均写为 up to 4K60FPS；此外微信原文披露的 EAI3572-Core-L 42mm×42mm 220 引脚、4GB LPDDR5+64GB eMMC、三种工况热成像与 -20℃~85℃/IEC 61000 实测数据均缺少公开直链版板卡厂测试报告佐证。 [线索](https://www.rock-chips.com/a/en/products/RK35_Series/2026/1116/2188.html)（关联：[《瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查》](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)）
- `unavailable`：灵眸科技官网文档中心（easy-eai.com/document）为动态 JS 单页壳且微信文章末尾将硬件设计资料设于公众号关键词回复领取，当前未能获取 EAI3572-Core-L 与 EASY-EAI-RK3572 的静态直链规格书 PDF 或完整原理图引脚清单。 [线索](https://www.easy-eai.com/document)（关联：[《瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查》](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)）

- [《瑞芯微 RK3572 8nm 中阶 AIoT 处理器拆解：4 TOPS 稀疏算力、LPDDR5 兼容与原厂规格口径核查》](../../blogs/%E7%91%9E%E8%8A%AF%E5%BE%AE%E6%B2%A1%E6%80%8E%E4%B9%88%E6%8E%A8%EF%BC%8C%E4%BD%86%E6%88%91%E8%B5%8CRK3572%E4%BC%9A%E7%88%86.md)：已穿透核查瑞芯微电子（603893.SH）官网 RK3572 英文产品页（2026-11-16）、中文发布新闻稿（2026-05-08）、上交所投资者关系活动记录表（2026-10-30 沟通、2026-11-03 披露）、RK3568/RK3576/RK3588 官方产品页及第三方生态伙伴 Firefly ICORE-3572Q38 规格页；确认微信原文《硬件笔记本》系基于灵眸科技 EAI3572-Core-L 核心板的第三方测评与引流稿，原厂 4 TOPS 系稀疏算力且官网页未披露主频与封装尺寸，已完整记入实证边界与 gaps。
