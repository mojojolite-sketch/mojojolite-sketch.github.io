# U.S. Energy Information Administration (EIA)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：美国联邦能源统计权威机构
- 关联账号与官方入口：
  - Official Website（U.S. Energy Information Administration (EIA)）：[机构／作者主页](https://www.eia.gov/) · 登记对象 `digest-publisher-db8ca8aea54fd2c4774c8108` — 美国联邦能源统计权威机构

<!-- curated-profile:begin -->
## 机构概况与数据基准
- 机构定位：美国能源部（DOE）下属核心独立统计与分析机构，负责全美能源生产、消费、管输、电力装机与零售电价的月度及年度法定口径编纂（[官网](https://www.eia.gov/)）。
- 核心引用数据集：包括各州天然气商品产量（如俄亥俄 `N9050OH2a/m`）、电力部门用气交付（`N3045OH2a`）及 EIA-861 工业平均电价序列，是北美 AI 数据中心燃料可及性与跨州度电成本对标的基础真源。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [俄亥俄州 AIDC 与表后燃气电站研究：装机台账、物理约束与 2030 交付情景](../../blogs/%E4%BF%84%E4%BA%A5%E4%BF%84%E5%B7%9E%20AIDC%20%E5%BB%BA%E8%AE%BE%E4%B8%8E%E8%A1%A8%E5%90%8E%E7%87%83%E6%B0%94%E7%94%B5%E7%AB%99%E6%B7%B1%E5%BA%A6%E7%A0%94%E7%A9%B6.md)

2026-12-04 · 来源：WNT Energy Research (Tony Hwong) · 加村Energy这些事 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%BF%84%E4%BA%A5%E4%BF%84%E5%B7%9E%20AIDC%20%E5%BB%BA%E8%AE%BE%E4%B8%8E%E8%A1%A8%E5%90%8E%E7%87%83%E6%B0%94%E7%94%B5%E7%AB%99%E6%B7%B1%E5%BA%A6%E7%A0%94%E7%A9%B6.md) · [微信原件](../../../../raw/80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af) · 固定版本 `digest-material-80a5c795f630f5a979ca233ed48a124ebf0240852f96c5af0cb6fa96c6f7e1af@1`

> 【事实】2026年 11 月 19 日，俄亥俄电力选址委员会（OPSB）以 7:0 全票同日核准Ashville（800 MW）与 Fairfield（1,350 MW + 1,040 MW BESS）两座纯表后燃气电站，推动全州已获批数据中心BTM 燃气净出力从约 1.34 GW 跃升至 3.49 GW（OPSB全口径已发证 BTM 达 4,520.7 MW，含非数据中心工业项目961.8 MW）。

> 【分析】按CleanView 2026 年 8 月全量口径，俄亥俄数据中心总盘（24.20 GW）尚居德克萨斯（90.09 GW）与弗吉尼亚（53.36 GW）之后；但截至 11 月初，俄亥俄开发中园区在建转化率达 41%（20/49），仅次于北弗吉尼亚（47%）。随着北弗吉尼亚在土地、主网冗余与地方许可（SPEX/DCOZOD）上趋近饱和，俄亥俄凭借阿巴拉契亚本土气源富余（5.88 Bcf/d）、温带气候（Free Cooling PUE 与燃机夏季出力保持）、AEP 专项电价倒逼效应及HB 15 法定 150 天州级优先核准权，有望在 2027–2030 年承接美东—中西部算力外溢，形成“德州第一极、俄亥俄第二极”的 BTM 格局。

关联一手材料：

- U.S. EIA: Ohio Natural Gas Marketed Production Monthly & Annual Series (N9050OH2)（U.S. Energy Information Administration (EIA)）· [原站](https://www.eia.gov/dnav/ng/hist/n9050oh2m.htm) · [本地原件](../../../../raw/99d93893b4c8529f2a977bfecc78bbe9d2946478edd43991fd42d0fe4805c71c) · 版本 `digest-material-99d93893b4c8529f2a977bfecc78bbe9d2946478edd43991fd42d0fe4805c71c@1`
  > = Withheld to avoid disclosure of individual company data. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：PJM 2028/2029 Base Residual Auction Report PDF 及 Inside Lines 报道因运行环境代理 SSL 握手超时未能自动拉取直存，已通过检索交叉核验 6,831 MW 短缺、149,182 MW 总容量及 \$325.00/MW-日上限参数。 [线索](https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2028-2029/2028-2029-bra-results-report.pdf)（关联：[《俄亥俄州 AIDC 与表后燃气电站研究：装机台账、物理约束与 2030 交付情景》](../../blogs/%E4%BF%84%E4%BA%A5%E4%BF%84%E5%B7%9E%20AIDC%20%E5%BB%BA%E8%AE%BE%E4%B8%8E%E8%A1%A8%E5%90%8E%E7%87%83%E6%B0%94%E7%94%B5%E7%AB%99%E6%B7%B1%E5%BA%A6%E7%A0%94%E7%A9%B6.md)）
- `unavailable`：OPSB 案卷（26-0196-EL-BGN、26-0160-EL-BGN、26-0746-EL-BGN、26-1070-EL-BGN、26-0426-EL-BTX、26-0361-EL-BGN、26-0627-EL-BGN）、Ohio EPA PTI 草案（P0140492/A0081870）及 FERC ER27-126-000 案卷全文因政府门户 404/访问受限未直拉 PDF 原件，核心裁决与参数已通过公开搜索与原文引据交叉核对。 [线索](https://opsb.ohio.gov/)（关联：[《俄亥俄州 AIDC 与表后燃气电站研究：装机台账、物理约束与 2030 交付情景》](../../blogs/%E4%BF%84%E4%BA%A5%E4%BF%84%E5%B7%9E%20AIDC%20%E5%BB%BA%E8%AE%BE%E4%B8%8E%E8%A1%A8%E5%90%8E%E7%87%83%E6%B0%94%E7%94%B5%E7%AB%99%E6%B7%B1%E5%BA%A6%E7%A0%94%E7%A9%B6.md)）
- `not_disclosed`：CleanView 2026-08/10/11 付费数据库快照及 WNT 内部工作底稿（03\_供气能力.docx、04\_技术工人劳动力.docx、05\_综合评估.docx、俄亥俄评估数据表.xlsx）属商业订阅或内部工程底稿，未随文公开原始逐项底表；另 Ashville/Fairfield 2026-11-19 OPSB 裁决仍处于截至约 2026-12-19 的 30 天法定复议窗口内。（关联：[《俄亥俄州 AIDC 与表后燃气电站研究：装机台账、物理约束与 2030 交付情景》](../../blogs/%E4%BF%84%E4%BA%A5%E4%BF%84%E5%B7%9E%20AIDC%20%E5%BB%BA%E8%AE%BE%E4%B8%8E%E8%A1%A8%E5%90%8E%E7%87%83%E6%B0%94%E7%94%B5%E7%AB%99%E6%B7%B1%E5%BA%A6%E7%A0%94%E7%A9%B6.md)）

- [《俄亥俄州 AIDC 与表后燃气电站研究：装机台账、物理约束与 2030 交付情景》](../../blogs/%E4%BF%84%E4%BA%A5%E4%BF%84%E5%B7%9E%20AIDC%20%E5%BB%BA%E8%AE%BE%E4%B8%8E%E8%A1%A8%E5%90%8E%E7%87%83%E6%B0%94%E7%94%B5%E7%AB%99%E6%B7%B1%E5%BA%A6%E7%A0%94%E7%A9%B6.md)：确认为 WNT Energy Research（母体 WNT Energy Inc.）CTO Tony Hwong（Tony老师傅）发布的中文原创俄亥俄州 AIDC 与表后燃气电站深度研究报告（数据截止 2026-11-27）。已核验并归档 7 份上游官方/机构一手信源（WNT Energy 官网、WNT 美国数据中心全景 2026-08 报告、AEP Ohio 2026-02-13 向 PUCO 更新数据中心负荷官方新闻稿、Ohio Chamber Foundation 2026-06 水资源评估 50 页 PDF、U.S. EIA N9050OH2 俄州天然气产量表、SB Energy Form S-1/A SEC 招股书节选与 SoftBank Group 2026-09-02 官方新闻稿）；OPSB/Ohio EPA/FERC 案卷、PJM 2028/29 BRA PDF、SoftBank FY26 Q2 IR 及 CleanView 商业底表受门户访问限制或未公开披露已显式登记 gaps，并完成与本库既有 PJM、软银燃机及源荷协同导读的交叉校准。
