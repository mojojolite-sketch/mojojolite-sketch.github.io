# Hyperhands (中科慧思)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：中科慧思出海品牌官方视频发布入口 官方代码与模型描述仓库入口
- 关联账号与官方入口：
  - GitHub（Hyperhands (中科慧思)）：[账号主页](https://github.com/Hyperhands) · 登记对象 `digest-publisher-3b05e6e0d395df434cb9812e` — 官方代码与模型描述仓库入口
  - YouTube（Hyperhands (中科慧思)）：[账号主页](https://www.youtube.com/channel/UCNbFioKyGJeCi7PHju_Kyrg) · 登记对象 `digest-publisher-5c5d2065556d21c7e096f23b` — 中科慧思出海品牌官方视频发布入口

<!-- curated-profile:begin -->
## 公司概况与股权架构
- 主体背景：工商注册名为中科慧思具身智能（湖南）有限公司，2026 年 7 月在湖南长沙湘江新区成立，注册资本 4,500 万元人民币，海外出海品牌为 Hyperhands。
- 股东与管理层：由北京中科慧灵机器人技术有限公司（灵宝 CASBOT）、蓝思科技（持股 33.33%）与湖南华夏投资集团共同发起设立；张正涛任创始人兼董事长，杨平任法定代表人兼 CEO，前文远知行 EMEA 总经理詹亮飞任联合创始人兼首席商务官（CCO）。
- 产品与工程栈：2026 年 8 月发布 L1（11 DoF 轻量版，沿用并提速中科慧灵 2025 年 Handle-L1 底座）、D1（20 DoF 通用触觉手）与 M1（16 DoF 模块化指尖手）；2026 年 12 月于迪拜 GITEX Global 正式发布 37 自由度无销轴腱绳仿生手 F1（掌重低于 300 g），并在 GitHub 开源面向 Panthera-HT 双臂与 A2/L1 灵巧手的 500 Hz acados QP 空间控制与 GELLO 遥操 SDK（panthera-spatial-sdk）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [张正涛](../people/%E5%BC%A0%E6%AD%A3%E6%B6%9B.md) · 任职 / 隶属 · Chairman（rule_verified/verified）
- ← [詹亮飞](../people/%E8%A9%B9%E4%BA%AE%E9%A3%9E.md) · 任职 / 隶属 · Chief Commercial Officer（rule_verified/verified）
- ← [张正涛](../people/%E5%BC%A0%E6%AD%A3%E6%B6%9B.md) · 创立（rule_verified/verified）
- → [鹿明机器人 (Lumos Robotics)](../companies/%E9%B9%BF%E6%98%8E%E6%9C%BA%E5%99%A8%E4%BA%BA%20%28Lumos%20Robotics%29.md) · 合作 / 联合研发 · hand\_body\_data\_model\_integration（rule_verified/verified）
- ← [中科慧灵 (CASBOT)](../companies/%E4%B8%AD%E7%A7%91%E6%85%A7%E7%81%B5%20%28CASBOT%29.md) · 投资 / 领投（rule_verified/verified）
- ← [詹亮飞](../people/%E8%A9%B9%E4%BA%AE%E9%A3%9E.md) · 创立 · Co-founder（rule_verified/verified）
- → [中科慧灵 (CASBOT)](../companies/%E4%B8%AD%E7%A7%91%E6%85%A7%E7%81%B5%20%28CASBOT%29.md) · 分拆 / 衍生自（rule_verified/verified）
- ← [蓝思科技](../companies/%E8%93%9D%E6%80%9D%E7%A7%91%E6%8A%80.md) · 投资 / 领投（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)

2026-12-09 · 来源：Hyperhands (中科慧思) · GITEX 2026 / YouTube / GitHub & 中科慧灵 CASBOT · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md) · [微信原件](../../../../raw/cc986cd6cb491d23cbccb6a215474cd688f010be9750565139b4b388cea72eaf) · 固定版本 `digest-material-cc986cd6cb491d23cbccb6a215474cd688f010be9750565139b4b388cea72eaf@1`

> 整只F1拥有37个自由度，其中手部35个、小臂2个，包含19个主动自由度。

> 11个自由度，其中6个主动自由度、5个从动自由度，整机重约610克，提握负载达到25公斤，高速版全手开合仅需0.15秒，售价控制在数千元级别。

关联一手材料：

- Hyperhands F1 — Pin-Free, Tendon-Driven, 37 DOF | GITEX 2026（Hyperhands (中科慧思)）· [原站](https://www.youtube.com/watch?v=VYe1Wp2VUko) · [本地原件](../../../../raw/8f0d8009664481e5eda628d4eabcf19f3a3d1a7dc8fb73c865ad1970be090fe9) · 版本 `digest-material-8f0d8009664481e5eda628d4eabcf19f3a3d1a7dc8fb73c865ad1970be090fe9@1`
  > Tendon-driven and built on a 1:1 human-hand architecture, it reaches an extraordinary level of biomimicry and dexterity: a palm that weighs under 300 grams, yet carries 37 degrees of freedom across the entire hand. — 原文提取
- Hyperhands/panthera-spatial-sdk — Panthera-HT 双臂 + A2/L1 五指灵巧手空间控制 SDK（Hyperhands (中科慧思)）· [原站](https://raw.githubusercontent.com/Hyperhands/panthera-spatial-sdk/main/README.md) · [本地原件](../../../../raw/4d994372c49569edda381a5c5a0970e95a3ca825e589fbc0a07dda327e427a26) · 版本 `digest-material-4d994372c49569edda381a5c5a0970e95a3ca825e589fbc0a07dda327e427a26@1`
  > - 500 Hz 双臂空间控制：基于 acados QP（HPIPM），内置重力补偿、关节限位/限速与双臂自碰撞约束（臂间默认停在 20 mm 外）。 - C++20 核心 + Python 接口：核心库与 pybind11 绑定同仓维护，支持 Linux、Windows（MSYS2 UCRT64）与 macOS。 — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Hyperhands F1 的细分自由度拆解（手部 35 DoF + 小臂 2 DoF、19 主动）、0.05 N 力控精度、±0.2 mm 重复精度、20 kg 抓握负载、0.15 s 开合及 100 万次寿命，以及 S1 桌面机械臂（6 DoF、690 mm 臂展、6 kg）均未见公开官方规格 PDF 或独立测试白皮书归档（仅 YouTube 官方视频确认 37 DoF、掌重 \<300 g 与无销轴滚滑关节）。 [线索](https://www.youtube.com/watch?v=VYe1Wp2VUko)（关联：[《Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账》](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)）
- `not_disclosed`：GITEX Global 2026 期间宣称的多家中东头部客户合作、与鹿明机器人战略合作以及与泰国 Zense More 职业教育实训实验室项目，均未披露合同金额、出货台数、交付排期或独立第三方验收数据；其中 Zense More 在泰国公开记录主业为电视与数字媒体制作，其机器人职教合作尚缺泰方公开背书。 [线索](https://www.gitex.com/speakers-2026)（关联：[《Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账》](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)）
- `unavailable`：Hyperhands 独立英文官网域名（探测 hyperhands.ai / .com / .tech / .cn 均未返回有效公开网页）及 F1 零售定价尚未公开上线，核心软件模型目前仅公开 A2/L1 双臂空间控制仓库 panthera-spatial-sdk，尚无 F1 URDF/MJCF 或触觉数据接口开源。 [线索](https://github.com/Hyperhands/panthera-spatial-sdk)（关联：[《Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账》](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)）

- [《Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账》](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)：已穿透 Hyperhands 官方 YouTube 首发视频说明（VYe1Wp2VUko）、GITEX GLOBAL 2026 官方演讲者名录与主舞台议程（gitex.com/speakers-2026）、官方开源 GitHub 仓库 Hyperhands/panthera-spatial-sdk、母体公司中科慧灵官网 CASBOT Handle-L1 规格页（casbot.tech/product/l1）、中科院自动化所及国科大张正涛官方履历、以及 2026-07/08 工商股权与新华网专访一手引语；同时严格隔离未公开规格表与未披露订单的商业宣称。
