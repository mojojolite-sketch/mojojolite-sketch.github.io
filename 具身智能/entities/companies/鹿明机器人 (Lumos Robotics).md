# 鹿明机器人 (Lumos Robotics)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 公司概况与技术平台
- 主体背景：鹿明机器人（Lumos Robotics）创立于 2024 年底，总部位于深圳南山，创始团队源于前追觅人形机器人业务核心班底，聚焦工业与商业场景人形机器人本体与技能基础设施。
- 产品与技能引擎：研发全尺寸人形机器人 LUS、重载轮臂机器人 MOS2 等本体（后者已落地工厂料箱搬运、柔性质检与螺丝锁附等作业验证），并推出无本体多模态数采工具链 NexUMI 与具身智能技能学习系统 Lumos NexCore，试图实现操作技能的跨机型训练与复用。
- 生态合作：2026 年 12 月在迪拜 GITEX Global 期间与 Hyperhands（中科慧思）宣布战略合作，计划结合 Hyperhands F1 遥操作灵巧手与鹿明本体及 NexCore 训练链路，探索手体协同数据采集与作业模型部署。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← [Hyperhands (中科慧思)](../companies/Hyperhands%20%28%E4%B8%AD%E7%A7%91%E6%85%A7%E6%80%9D%29.md) · 合作 / 联合研发 · hand\_body\_data\_model\_integration（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)

2026-12-09 · 来源：Hyperhands (中科慧思) · GITEX 2026 / YouTube / GitHub & 中科慧灵 CASBOT · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md) · [微信原件](../../../../raw/cc986cd6cb491d23cbccb6a215474cd688f010be9750565139b4b388cea72eaf) · 固定版本 `digest-material-cc986cd6cb491d23cbccb6a215474cd688f010be9750565139b4b388cea72eaf@1`

> 整只F1拥有37个自由度，其中手部35个、小臂2个，包含19个主动自由度。

> 11个自由度，其中6个主动自由度、5个从动自由度，整机重约610克，提握负载达到25公斤，高速版全手开合仅需0.15秒，售价控制在数千元级别。


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Hyperhands F1 的细分自由度拆解（手部 35 DoF + 小臂 2 DoF、19 主动）、0.05 N 力控精度、±0.2 mm 重复精度、20 kg 抓握负载、0.15 s 开合及 100 万次寿命，以及 S1 桌面机械臂（6 DoF、690 mm 臂展、6 kg）均未见公开官方规格 PDF 或独立测试白皮书归档（仅 YouTube 官方视频确认 37 DoF、掌重 \<300 g 与无销轴滚滑关节）。 [线索](https://www.youtube.com/watch?v=VYe1Wp2VUko)（关联：[《Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账》](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)）
- `not_disclosed`：GITEX Global 2026 期间宣称的多家中东头部客户合作、与鹿明机器人战略合作以及与泰国 Zense More 职业教育实训实验室项目，均未披露合同金额、出货台数、交付排期或独立第三方验收数据；其中 Zense More 在泰国公开记录主业为电视与数字媒体制作，其机器人职教合作尚缺泰方公开背书。 [线索](https://www.gitex.com/speakers-2026)（关联：[《Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账》](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)）
- `unavailable`：Hyperhands 独立英文官网域名（探测 hyperhands.ai / .com / .tech / .cn 均未返回有效公开网页）及 F1 零售定价尚未公开上线，核心软件模型目前仅公开 A2/L1 双臂空间控制仓库 panthera-spatial-sdk，尚无 F1 URDF/MJCF 或触觉数据接口开源。 [线索](https://github.com/Hyperhands/panthera-spatial-sdk)（关联：[《Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账》](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)）

- [《Hyperhands（中科慧思）F1 无销轴仿生灵巧手与开源双臂遥操栈：参数拆解与竞品对账》](../../blogs/%E5%9B%BD%E4%BA%A7%E7%81%B5%E5%B7%A7%E6%89%8B%E8%B5%9B%E9%81%93%E8%B7%91%E5%87%BA%E9%BB%91%E9%A9%AC%EF%BC%81%E6%88%90%E7%AB%8B%E5%8D%8A%E5%B9%B4%EF%BC%8C%E5%9C%A8%E8%BF%AA%E6%8B%9C%E7%88%86%E7%81%AB%EF%BC%81.md)：已穿透 Hyperhands 官方 YouTube 首发视频说明（VYe1Wp2VUko）、GITEX GLOBAL 2026 官方演讲者名录与主舞台议程（gitex.com/speakers-2026）、官方开源 GitHub 仓库 Hyperhands/panthera-spatial-sdk、母体公司中科慧灵官网 CASBOT Handle-L1 规格页（casbot.tech/product/l1）、中科院自动化所及国科大张正涛官方履历、以及 2026-07/08 工商股权与新华网专访一手引语；同时严格隔离未公开规格表与未披露订单的商业宣称。
