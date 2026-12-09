# Cheng Chi

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：CTO 一手工程与全栈观点发布账号
- 关联账号与官方入口：
  - X（Cheng Chi）：[账号主页](https://x.com/chichengcc) · 登记对象 `digest-publisher-7fa99c99a558957469190bd8` — CTO 一手工程与全栈观点发布账号

<!-- curated-profile:begin -->
迟宬（Cheng Chi）为家用机器人公司 Sunday Robotics 联合创始人兼 CTO，负责机器人软硬件全栈架构、控制基础设施与基础模型工程体系。学术背景方面，迟宬本科毕业于密歇根大学计算机科学系，博士就读于哥伦比亚大学计算机科学系并在斯坦福大学担任访问研究者，师从 Shuran Song。在具身智能领域，他作为第一作者提出 Diffusion Policy（RSS 2023，将视觉运动策略学习建模为条件去噪扩散过程以处理多峰动作分布），并共同提出便携式低成本手持数据采集框架 UMI（Universal Manipulation Interface，RSS 2024 Best Systems Paper Finalist），该技术脉络直接演进为 Sunday Robotics 的 Skill Capture Glove 与全栈工程体系。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [聚焦｜走进20户家庭后，Sunday的难题从数据换成了评测、硬件与控制](../../blogs/%E8%81%9A%E7%84%A6%EF%BD%9C%E8%B5%B0%E8%BF%9B20%E6%88%B7%E5%AE%B6%E5%BA%AD%E5%90%8E%EF%BC%8CSunday%E7%9A%84%E9%9A%BE%E9%A2%98%E4%BB%8E%E6%95%B0%E6%8D%AE%E6%8D%A2%E6%88%90%E4%BA%86%E8%AF%84%E6%B5%8B%E3%80%81%E7%A1%AC%E4%BB%B6%E4%B8%8E%E6%8E%A7%E5%88%B6.md)

2026-12-09 · 来源：Sunday Robotics · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E8%81%9A%E7%84%A6%EF%BD%9C%E8%B5%B0%E8%BF%9B20%E6%88%B7%E5%AE%B6%E5%BA%AD%E5%90%8E%EF%BC%8CSunday%E7%9A%84%E9%9A%BE%E9%A2%98%E4%BB%8E%E6%95%B0%E6%8D%AE%E6%8D%A2%E6%88%90%E4%BA%86%E8%AF%84%E6%B5%8B%E3%80%81%E7%A1%AC%E4%BB%B6%E4%B8%8E%E6%8E%A7%E5%88%B6.md) · [微信原件](../../../../raw/acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce) · 固定版本 `digest-material-acaa19db555aea00f1e60ef0f4505f57ac25838a53b288b26439709d0dc5f8ce@1`

> 整整一年后的 2026 年 12 月 3 日，Sunday 交出了它的“2026 答卷”：Memo 没有全面开售，而是走进 20 户真实家庭做封闭 Beta 测试。数周内在 121 次任务中处理了 1,860 件衣物，到家零逐户微调、零硬件故障，99.8% 的运行时间无需人工遥操作介入，但全程只做叠衣服这一件事，也不再让用户教一条数据。

> 在 Beta 启动之前，Sunday 运行了 4,400 多小时真机评测、覆盖 2,000 多件不同衣物，将包含后训练、人工标注评测与统计显著性分析在内的一轮策略迭代压缩至最快 5 小时\[1\]。

关联一手材料：

- Cheng Chi (@chichengcc): Full-stack roboticist & Beta out-of-the-box deployment（Cheng Chi）· [原站](https://x.com/chichengcc/status/2128564074443321830) · [本地原件](../../../../raw/1ff002ffdc8f30913e3f3e9dac71d7978c51a1f69c2b4ddb997ea408e46fd4e0) · 版本 `digest-material-1ff002ffdc8f30913e3f3e9dac71d7978c51a1f69c2b4ddb997ea408e46fd4e0@1`
  > \{"code":200,"message":"OK","tweet":\{"url":"https://x.com/chichengcc/status/2128564074443321830","id":"2128564074443321830","text":"When grad students asked me for career advice, I aways say the same: the value of become a full-stack roboticist keep going up. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：2026 年 12 月 20 户家庭 Beta 官方报告（sunday.ai/blog/beta）按运行时间口径披露 99.8% 无遥操作时间占比，未公开逐件叠衣失败次数、5 星折叠质量评分与单件耗时分布；叠衣后的挂衣或入抽屉收纳链路亦尚未打通。 [线索](https://www.sunday.ai/blog/beta)（关联：[《聚焦｜走进20户家庭后，Sunday的难题从数据换成了评测、硬件与控制》](../../blogs/%E8%81%9A%E7%84%A6%EF%BD%9C%E8%B5%B0%E8%BF%9B20%E6%88%B7%E5%AE%B6%E5%BA%AD%E5%90%8E%EF%BC%8CSunday%E7%9A%84%E9%9A%BE%E9%A2%98%E4%BB%8E%E6%95%B0%E6%8D%AE%E6%8D%A2%E6%88%90%E4%BA%86%E8%AF%84%E6%B5%8B%E3%80%81%E7%A1%AC%E4%BB%B6%E4%B8%8E%E6%8E%A7%E5%88%B6.md)）
- `not_disclosed`：ACT-2 模型参数量、推理控制频率、端侧计算平台芯片规格与整机 BOM 成本、加州自建产线产能规模，以及 Beta 期间 0.2% 远程脱困介入所涉家庭画面隐私边界与合规方案均未公开。 [线索](https://www.sunday.ai/blog/beta)（关联：[《聚焦｜走进20户家庭后，Sunday的难题从数据换成了评测、硬件与控制》](../../blogs/%E8%81%9A%E7%84%A6%EF%BD%9C%E8%B5%B0%E8%BF%9B20%E6%88%B7%E5%AE%B6%E5%BA%AD%E5%90%8E%EF%BC%8CSunday%E7%9A%84%E9%9A%BE%E9%A2%98%E4%BB%8E%E6%95%B0%E6%8D%AE%E6%8D%A2%E6%88%90%E4%BA%86%E8%AF%84%E6%B5%8B%E3%80%81%E7%A1%AC%E4%BB%B6%E4%B8%8E%E6%8E%A7%E5%88%B6.md)）
- `unavailable`：2026-07-13 悉尼 RSS 2026 Workshop 赵子豪与 Toru Lin 对谈原始会议记录及 2026-09-18 Automated 播客专访逐字稿未在本次一手中获取全文，仅作时间线背景参考。 [线索](https://www.youtube.com/watch?v=YIlwT2Xx6io)（关联：[《聚焦｜走进20户家庭后，Sunday的难题从数据换成了评测、硬件与控制》](../../blogs/%E8%81%9A%E7%84%A6%EF%BD%9C%E8%B5%B0%E8%BF%9B20%E6%88%B7%E5%AE%B6%E5%BA%AD%E5%90%8E%EF%BC%8CSunday%E7%9A%84%E9%9A%BE%E9%A2%98%E4%BB%8E%E6%95%B0%E6%8D%AE%E6%8D%A2%E6%88%90%E4%BA%86%E8%AF%84%E6%B5%8B%E3%80%81%E7%A1%AC%E4%BB%B6%E4%B8%8E%E6%8E%A7%E5%88%B6.md)）

- [《聚焦｜走进20户家庭后，Sunday的难题从数据换成了评测、硬件与控制》](../../blogs/%E8%81%9A%E7%84%A6%EF%BD%9C%E8%B5%B0%E8%BF%9B20%E6%88%B7%E5%AE%B6%E5%BA%AD%E5%90%8E%EF%BC%8CSunday%E7%9A%84%E9%9A%BE%E9%A2%98%E4%BB%8E%E6%95%B0%E6%8D%AE%E6%8D%A2%E6%88%90%E4%BA%86%E8%AF%84%E6%B5%8B%E3%80%81%E7%A1%AC%E4%BB%B6%E4%B8%8E%E6%8E%A7%E5%88%B6.md)：主线依据 Sunday Robotics 官方 Beta 报告（sunday.ai/blog/beta，2026-12-03）、ACT-2 预览技术报告（sunday.ai/blog/act-2-preview，2026-07-17）、B 轮公告（sunday.ai/blog/series-b，2026-03-12）、ACT-1 发布博文（sunday.ai/blog/no-robot-data，2025-11-19）及创始人 Tony Z. Zhao、Cheng Chi 与工程师 Sheng Zhong 在 X 平台发布的一手工程复盘；原触发线索来自微信公众号 SourceMind（2026-12-09）。已将 7 月 ACT-2 按件成功率（99.1%）与 12 月 Beta 按运行时间无遥操作占比（99.8%）口径分离核验。
