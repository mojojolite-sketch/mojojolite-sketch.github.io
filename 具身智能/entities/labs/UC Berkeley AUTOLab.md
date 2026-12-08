# UC Berkeley AUTOLab

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：—
- 关联账号与官方入口：
  - Web（UC Berkeley AUTOLab）：[机构／作者主页](https://autolab.berkeley.edu/) · 登记对象 `digest-publisher-b8616cae43f1295a53f18cf0`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Robo-DM: Data Management For Large Robot Datasets](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)

2025-05-21 · 来源：arXiv (UC Berkeley AUTOLab & Google DeepMind) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md) · [微信原件](../../../../raw/2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4) · 固定版本 `digest-material-2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4@1`

> We propose Robo-DM, an efficient open-source cloud-based data management toolkit for collecting, sharing, and learning with robot data. With Robo-DM, robot datasets are stored in a self-contained format with Extensible Binary Meta Language (EBML).

> Compared to the RLDS format used in OXE datasets, Robo-DM's compression saves space by up to 70x (lossy) and 3.5x (lossless). Robo-DM also accelerates data retrieval by load-balancing video decoding with memory-mapped decoding caches.

关联一手材料：

- Robo-DM: Data Management For Large Robot Datasets（Ted Xiao）· [原站](https://arxiv.org/abs/2505.15558v1) · [本地原件](../../../../raw/2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4) · 版本 `digest-material-2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4@1`
  > We propose Robo-DM, an efficient open-source cloud-based data management toolkit for collecting, sharing, and learning with robot data. With Robo-DM, robot datasets are stored in a self-contained format with Extensible Binary Meta Language (EBML). — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `conflict`：论文内部存在三处数值与规格冲突：Table I 标注 Bridge 为 1 RGB (480x640) 而第 V-A 节正文写为 4 RGB + 1 depth；第 V-B 节 RT-1 由 111.06 GB 压缩至 36.50 GB 实际倍数为 3.04x 而正文写为 4.39x；Table I 中 AutoLab UR5 HDF5 相对 Robo-DM 比值为 79.24x 而表内标注 88x。 [线索](https://arxiv.org/abs/2505.15558v1)（关联：[《Robo-DM: Data Management For Large Robot Datasets》](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)）
- `conflict`：开源仓库 BerkeleyAutomation/robodm 页面侧栏显示 Apache-2.0 许可证，但同页 README 底部正文声明 BSD 3-Clause 许可证。 [线索](https://github.com/BerkeleyAutomation/robodm)（关联：[《Robo-DM: Data Management For Large Robot Datasets》](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)）
- `not_disclosed`：ICRT 真机实验仅报告了有损压缩组（77 MB）的 15/15（100%）成功率，未披露同等实验条件下未经压缩原始 HDF5 对照组的真机成功率；且未披露跨不同 CRF 阈值及 NVDEC GPU 硬件解码加速下的系统性消融数据。 [线索](https://arxiv.org/abs/2505.15558v1)（关联：[《Robo-DM: Data Management For Large Robot Datasets》](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)）

- [《Robo-DM: Data Management For Large Robot Datasets》](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)：已获取 arXiv:2505.15558v1 全文及官方开源仓库 BerkeleyAutomation/robodm 一手资料，完成系统架构、Table I 压缩与吞吐基准、Octo/ICRT 策略验证及原文内部数据口径核查；文中未披露 ICRT 无损基线对照成功率与 NVDEC 硬件解码实测。
