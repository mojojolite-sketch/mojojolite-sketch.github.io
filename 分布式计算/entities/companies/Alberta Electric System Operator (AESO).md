# Alberta Electric System Operator (AESO)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：负责阿省电网实时调度、警报发布与大负荷并网队列管理
- 关联账号与官方入口：
  - Official Website（Alberta Electric System Operator (AESO)）：[机构／作者主页](https://www.aeso.ca/) · 登记对象 `digest-publisher-4f877a117ae94123f0231217` — 负责阿省电网实时调度、警报发布与大负荷并网队列管理

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构性质与历史：依据阿尔伯塔省《电力公用事业法》（Electric Utilities Act）于 2003 年 6 月 1 日设立的非营利法定机构（Independent System Operator），总部位于加拿大卡尔加里，法定禁止持有任何发电、输电或配电资产股权。
- 核心职能与行业角色：统筹阿尔伯塔省互联电力系统（AIES）实时安全调度、无歧视电网准入、大负荷并网队列管理及批发电力市场运营，负责在极寒或供应吃紧时发布电网警报（如 EEA 3 级轮流停电预警）。
- 算力基建关联与信源：在北美 AI 数据中心扩张中负责审批阿省大型算力负荷接入配额（如 Greenlight 1,864 MW 电厂及邻近 Meta Sturgeon County 园区 P2936 负荷），是评估当地并网排队与 BTM 表后供电经济性的制度基准（[AESO 官网](https://www.aeso.ca/) · [2024 电网警报公告](https://www.aeso.ca/aeso/newsroom/albertans-asked-to-conserve-power-to-minimize-potential-for-rotating-outages/)）。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [AIDC 表后燃气供电（BTM）与造价通胀实证：Turner & Townsend 2026-27、WNT 25 GW 窗口与阿尔伯塔电网复盘](../../blogs/%E6%BA%90%E8%8D%B7%E5%8D%8F%E5%90%8C%EF%BC%9A%E9%87%8D%E6%9E%84%20AIDC%20%E5%86%97%E4%BD%99%E4%BD%93%E7%B3%BB%EF%BC%8C%E9%99%8D%E4%BD%8E%E5%BB%BA%E8%AE%BE%E6%88%90%E6%9C%AC.md)

2026-11-28 · 来源：WNT Energy Inc. (Tony Hwong) · 加村Energy这些事 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%BA%90%E8%8D%B7%E5%8D%8F%E5%90%8C%EF%BC%9A%E9%87%8D%E6%9E%84%20AIDC%20%E5%86%97%E4%BD%99%E4%BD%93%E7%B3%BB%EF%BC%8C%E9%99%8D%E4%BD%8E%E5%BB%BA%E8%AE%BE%E6%88%90%E6%9C%AC.md) · [微信原件](../../../../raw/bb4328eb3d9f4a23e20f53b033784dc6bf2f66df66a1f41ff022a2422b52243b) · 固定版本 `digest-material-bb4328eb3d9f4a23e20f53b033784dc6bf2f66df66a1f41ff022a2422b52243b@1`

> 评估任何数据中心降本方案之前，首先需要在全球造价坐标系中确立客观锚点。根据 Turner & Townsend 发布的《2026–27 全球数据中心建设成本指数》（覆盖全球 62 个市场、500 余个真实交付项目与 401 位行业受访者，以 60 MW 风冷超大规模项目纯建安口径为基准）\[1\]，全球 62 个市场的平均建造单价已达11.70 US\$/W（中位数11.57 US\$/W），但区域分化极为显著：最低的上海为5.79 US\$/W，最高的东京达18.28 US\$/W，极差高达3.16 倍——这意味着同一座 60 MW设施仅建造端投资便相差约 7.50 亿美元（上海约 3.47 亿美元，东京约 10.97 亿美元）。

> 上述四大病灶清晰表明：要在北美实现大幅度降本，须依次精简跨层重复冗余设备（改架构）、打破西方单一硬件溢价（改供应链）、把高工时精细配线焊接移出北美寒区现场（改制造边界），并压缩总包层级与工期（改组织模式）。

关联一手材料：

- AESO Newsroom: Albertans Asked to Conserve Power to Minimize Potential for Rotating Outages (January 13, 2024)（Alberta Electric System Operator (AESO)）· [原站](https://www.aeso.ca/aeso/newsroom/albertans-asked-to-conserve-power-to-minimize-potential-for-rotating-outages/) · [本地原件](../../../../raw/b4475583239db97a88809c40674970ea1f1ebb0baf5f9d9a2c89dac1e930e955) · 版本 `digest-material-b4475583239db97a88809c40674970ea1f1ebb0baf5f9d9a2c89dac1e930e955@1`
  > CALGARY, ALBERTA, January 13, 2024—The AESO declared a Grid Alert today at 3:30 p.m. in response to ongoing extreme cold temperatures across western Canada, restricted imports and very high demand. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：AUC Proceeding 30261（Greenlight Electricity Centre 1,864 MW 联合循环电厂及邻近 Meta Sturgeon County 园区）与 2026-08-17 AUC 驳回 Synapse Olds 园区（1.4 GW 燃气 + 600 台/1,800 MW 应急柴油机）裁决原卷，以及阿尔伯塔省 2026 年 11 月拟议 Bill 42（近零冷却水消耗、余热回收与 600 m 住宅退距）与 Bill 12 立法文本，因目标监管站点返回 403 或 SSL 超时未直拉全本，已通过 CBC、Blakes、WaterTechOnline 与 RMA Alberta 公开检索交叉核验核心裁决结论与条款。 [线索](https://www.auc.ab.ca/)（关联：[《AIDC 表后燃气供电（BTM）与造价通胀实证：Turner & Townsend 2026-27、WNT 25 GW 窗口与阿尔伯塔电网复盘》](../../blogs/%E6%BA%90%E8%8D%B7%E5%8D%8F%E5%90%8C%EF%BC%9A%E9%87%8D%E6%9E%84%20AIDC%20%E5%86%97%E4%BD%99%E4%BD%93%E7%B3%BB%EF%BC%8C%E9%99%8D%E4%BD%8E%E5%BB%BA%E8%AE%BE%E6%88%90%E6%9C%AC.md)）
- `not_disclosed`：文中阿尔伯塔 50 MW Critical IT 算例的 WBS-00 至 WBS-09 预算属于 Pre-FEED Class 4+（精度带 -20% / +30%）工程经济模型，未披露具体供应商非公开报价底价与已签约商业项目主体；中国预制设备关税归类须在锁定订单前取得 CBSA 约束性预裁定（Advance Ruling），50 Hz 燃机在线切油时间窗与干式 DLE 免注水能力须由 OEM 技术协议实测锁定，且阿省 Bill 42 截至 2026-11-28 仍为拟议立法状态。（关联：[《AIDC 表后燃气供电（BTM）与造价通胀实证：Turner & Townsend 2026-27、WNT 25 GW 窗口与阿尔伯塔电网复盘》](../../blogs/%E6%BA%90%E8%8D%B7%E5%8D%8F%E5%90%8C%EF%BC%9A%E9%87%8D%E6%9E%84%20AIDC%20%E5%86%97%E4%BD%99%E4%BD%93%E7%B3%BB%EF%BC%8C%E9%99%8D%E4%BD%8E%E5%BB%BA%E8%AE%BE%E6%88%90%E6%9C%AC.md)）

- [《AIDC 表后燃气供电（BTM）与造价通胀实证：Turner & Townsend 2026-27、WNT 25 GW 窗口与阿尔伯塔电网复盘》](../../blogs/%E6%BA%90%E8%8D%B7%E5%8D%8F%E5%90%8C%EF%BC%9A%E9%87%8D%E6%9E%84%20AIDC%20%E5%86%97%E4%BD%99%E4%BD%93%E7%B3%BB%EF%BC%8C%E9%99%8D%E4%BD%8E%E5%BB%BA%E8%AE%BE%E6%88%90%E6%9C%AC.md)：确认为 WNT Energy Inc. CTO Tony Hwong（Tony老师傅）于微信公众号「加村Energy这些事」发布的原创工程经济研究深化版（基于 WNT Energy 2026-11《北美 AIDC 造价解构与系统级降本路径深度分析》）。已抓站核验并归档 4 份上游一手/参照来源（WNT Energy 官网含 2026-09-15 东方汽轮机 G50 加拿大合作披露、Turner & Townsend 2026–27 全球数据中心建设成本指数、AESO 2024-01-13 Grid Alert 公告、Alberta MSA 2024 年 1 月与 4 月电力事件审查报告 PDF），并锚定 Tony Hwong、WNT Energy Inc. 与 Dongfang Turbine Co., Ltd. 实体关系；AUC Proceeding 30261 / Synapse Olds 裁决与阿省拟议 Bill 42/Bill 12 原卷因目标站点 403/SSL 超时以第三方权威检索交叉核验并显式登记 unavailable 缺口。
