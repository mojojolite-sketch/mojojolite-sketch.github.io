---
title: "Robo-DM: Data Management For Large Robot Datasets"
type: blog_digest
sector: "具身智能"
source: "arXiv (UC Berkeley AUTOLab & Google DeepMind)"
published_at: "2025-05-21"
raw_sha256: "2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4"
material_version: "digest-material-2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4@1"
origin_url: "https://arxiv.org/abs/2505.15558v1"
trigger_source: "Ted Xiao"
trigger_url: "https://arxiv.org/abs/2505.15558v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "数据采集与数据基建"
topic_confidence: 0.976
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "Robo-DM EBML Container", "entity": "UC Berkeley AUTOLab", "mechanism": "扩展 EBML 与 MKV 封装规范，将多路 RGB/深度视频与序列化动作、语言字节包按相对时间戳复用进单一自包含文件，数采先原始落盘再异步转码重封装", "metric_or_tradeoff": "相比 RLDS 有损压缩省空间 18x 至 73x（无损 6x 至 29x）；小轨迹（平均 1.51 MB）因索引元数据开销压缩率降至 3.04x", "source_url": "https://arxiv.org/abs/2505.15558v1"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "Robo-DM mmap Decoding Cache", "entity": "UC Berkeley AUTOLab", "mechanism": "采用 Linux mmap 内存映射按需调页缓存已解码帧，并依据物理内存占用与缓存命中率在内存缓存、磁盘映射与直接视频解码间动态负载均衡", "metric_or_tradeoff": "顺序解码比 LeRobot 快 5x 至 33x（最高 50x），Octo 小批量加载快 3.0x；大轨迹单帧细粒度采样时高 RAM 占用会拉低吞吐", "source_url": "https://arxiv.org/abs/2505.15558v1"}]
---

<a id="digest-2aed2f448862ad32"></a>
# Robo-DM: Data Management For Large Robot Datasets

2025-05-21 · arXiv (UC Berkeley AUTOLab & Google DeepMind) · 有来源缺口

[本地原件归档](../../../raw/2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4) · 固定材料版本 `digest-material-2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4@1` · [一手原站](https://arxiv.org/abs/2505.15558v1)

## 观点
- 观点：在存储压缩方面，相比 OXE 原生 RLDS 格式，Robo-DM 有损压缩（AV1 CRF 30）在 Bridge 等数据集上最高节省空间 73x（摘要称最高 70x），无损压缩（FFV1）节省 6x 至 29x（摘要称 3.5x，ICRT 数据集实测 3.41x）；
- 续前：在解码吞吐方面，顺序加载速度比同为有损视频压缩的 LeRobot 快 5x 至 33x（摘要及正文中最高达 50x），小批量微调 Octo 时加载提速 3.0x。
- 续前：在策略精度方面，以 RT-1 数据集微调 25.6M 参数的 Octo-small 时，验证集图像条件 MSE 由无损的 1.86 升至 1.91（增加 2.6%）；在 Franka Emika 真机 ICRT 抓取任务中，以 75.3x 有损压缩数据训练取得了 15/15（100%）的测试成功率。
- 续前：实验边界在于：基准测试仅在单机工作站（Intel i9-13900K CPU、96 GB RAM、NVIDIA 4070 Ti Super GPU、6 TB NVMe SSD）上以纯 CPU PyAV 解码完成，尚未覆盖 NVDEC GPU 硬解与大规模分布式对象存储直读场景；且该架构大量占用物理内存作解码缓存，当单条轨迹体积较大且仅做单帧细粒度采样时，吞吐会随 batch 增大而下滑。
- 定义：由 UC Berkeley AUTOLab 与 Google DeepMind 联合提出的开源云端机器人数据管理工具包与统一自包含容器格式，基于可扩展二进制元语言（Extensible Binary Meta Language，EBML）与 MKV 封装扩展，将多视角 RGB/深度视频流、语言指令与高频运动学状态/动作序列按相对时间戳复用至单个自包含文件（`.vla`）。
- 续前：并通过内存映射（mmap）解码缓存与资源动态负载均衡加速训练期随机读取。
- 背景与归属：第一作者兼通讯作者为 UC Berkeley 博士/博士后研究员 Kaiyuan Chen（此前主导云机器人框架 FogROS2）。
- 续前：共同作者包括 Letian Fu、David Huang、Yanxiang Zhang、Lawrence Yunliang Chen、Huang Huang、Kush Hari、系统领域教授 John Kubiatowicz、AUTOLab 主任 Ken Goldberg。
- 续前：以及 Google DeepMind 研究员 Ashwin Balakrishna、Ted Xiao 与 Pannag R Sanketi。
- 续前：该工作发表于 2025 年 5 月 21 日（DOI：10.48550/arXiv.2505.15558），入选 IEEE ICRA 2025 最佳论文决赛圈并获 AUTOLab 标注为 Best Robot Learning Paper Award（当届共 4153 篇投稿）。
- 续前：场景与利益披露：论文致谢部分明确指出该研究获 Google 部分资金捐赠支持，且三位共同作者来自主导 Open X-Embodiment（OXE）与 RT-1 生态的 Google DeepMind；其工程定位围绕现有 VLA 生态（如 Octo、RLDS）与 HuggingFace LeRobot 的存储和解码痛点构建开源基础设施。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1: Robo-DM can streamline robot data collection, management, and learning. (B) R…](assets/auto_pdf_2aed2f44_fig1.webp)
![原论文 p.2 · Fig. 2: A File Structure Comparison of RLDS, LeRobot and Robo-DM All formats include…](assets/auto_pdf_2aed2f44_fig2.webp)
![原论文 p.4 · Fig. 3: How Robo-DM stores an episode of robot data with vision, language and action…](assets/auto_pdf_2aed2f44_fig3.webp)
![原论文 p.5 · Fig. 4: Episode Per Second Throughput of Robo-DM on Three OXE datasets with Different…](assets/auto_pdf_2aed2f44_fig4.webp)
![原论文 p.5 · Fig. 5: Concurrent Loading Latency with respect to Episode Size of Robo-DM We compare…](assets/auto_pdf_2aed2f44_fig5.webp)
![原论文 p.6 · Fig. 6: ICRT Physical Experiment Setup with Robo-DM We setup ICRT to pick up a stuffe…](assets/auto_pdf_2aed2f44_fig6.webp)
<!-- primary-visual-gallery:end -->

### 一、行业痛点：TB 级具身数据的存储、出站成本与加载瓶颈
随着视觉-语言-动作（VLA）模型（如 RT-1、RT-2、Octo、OpenVLA）向跨场景、跨本体泛化演进，遥操作示范轨迹的规模已进入 TB 乃至 PB 级。单条机器人轨迹（Episode）通常包含多路不同采样率的相机视频流、深度图、本体关节状态、动作矩阵与自然语言指令，体积在 1 MB 至 400 MB 之间，结构复杂程度远超 LLM 文本 Token 或 VLM 静态图像。论文指出当前三大主流存储范式各自面临结构性瓶颈：
- 云端出站传输成本高企：在 Google Cloud Platform（GCP）托管的 Open-X-Embodiment v1.1 数据集总量为 8,964 GB（约 8.9 TB），每月存储费用仅约 172 美元，但每完成一次全量下载的出站网络流量费（Egress Cost）高达 172 美元至 1,540 美元（按 GCP 最低 0.02 美元/GB 至跨区最高费率计，且未计入丢包重传开销）。
- 续前：当本地磁盘无法容纳全量数据集时，云端反复拉取会使传输费用迅速超过存储费用。
- 矩阵格式压缩率低：DROID 采用 HDF5、OXE 采用基于 TFDS 的 RLDS，二者直接以压缩矩阵或单帧图像存储视觉流，保留无损精度但未能利用时序帧间冗余，导致数据集体积膨胀数十至数百倍。
- 混合分散格式耦合度高且解码慢：HuggingFace 推出的 LeRobot 采用 MP4 视频流、Apache Arrow（HuggingFace Datasets）存文本/动作与路径、SafeTensors 存轨迹元信息的混合三文件架构。读取单条轨迹需跨三种格式索引对齐，文件组织碎片化，且按需随机读取时的视频解码延迟较高。

### 二、系统架构：EBML 自包含容器与 mmap 动态负载均衡
为兼顾高压缩比、多模态时间同步与高并发训练读取，Robo-DM 在文件格式层、解码缓存层与框架适配层做了三项核心工程设计：
- EBML 与 MKV 扩展的自包含容器：Robo-DM 基于 RFC 8794 定义的 EBML（与 Matroska/MKV 视频容器底层相同的二进制标记语言）构建单一自包含格式（开源库中后缀为 `.vla`）。
- 续前：系统将 RGB 图像流编码为视频帧，将语言指令、关节位置、末端位姿、力矩或夹爪动作等数值/文本数据序列化为字节包，每个数据包均封装相对于轨迹起点的相对时间戳（Relative Timestamp）与流元信息，从而无需强依赖全局同步时钟假设即可对齐异构采样频率。
- 先原始落盘、后异步重封装的采集机制：针对在线数采期间实时视频编码会抢占机器人控制算力的问题，Robo-DM 在采集阶段先以原始序列化形态快速写入，待单条轨迹采集完成后再离线遍历转码，并按时间切片对相关联的多流数据包进行重封装（Remux）与关键帧索引编排，兼顾数采实时性与后续范围查询效率。
- 编解码灵活性与官方代码演进：原生支持字节流与视频编码器解耦，RGB 视觉流支持 H.264（libx264）、H.265（libx265）与 AV1（libaom-av1）有损压缩，需要保留物理精度的双目深度图或点云矩阵则支持 FFV1 无损编码与 rawvideo。
- 续前：`本工作台核查`发现，论文中标注的代码仓库链接为 `https://github.com/BerkeleyAutomation/fog_x`，目前官方已将工程重构并独立托管至 `https://github.com/BerkeleyAutomation/robodm`（Python 3.10+，提供 `robodm.Trajectory` API。
- 续前：支持 `[hf]`、`[rtx]`、`[aws]`、`[torch]` 等可选依赖及 `auto` 自动编码器选择）。
- mmap 解码缓存与动态负载均衡：训练阶段对同一轨迹片段常存在高频随机访问与重复读取。Robo-DM 利用 Linux `mmap` 将解码后的缓存文件映射至进程虚拟地址空间，按需调页加载，减少物理内存与磁盘 I/O 浪费。
- 续前：同时，负载均衡器会实时估算访问延迟与系统资源占用：当物理内存充裕且存在已解码矩阵缓存时，直接命中内存缓存；当内存趋于饱和、缓存未命中率上升且样本访问频次较低时，主动绕过缓存直接触发视频解码，防止单一硬件资源形成瓶颈。
- 主流生态与 ROS 2 兼容：提供类似 HDF5 字典风格的极简 Python 读写接口，可直接对接 PyTorch 与 TensorFlow 数据管线，并支持一键导出至 HDF5、RLDS 与 `rosbag`，从而利用 `rviz` 或 `Foxglove` 在 ROS 2 中对轨迹视频与 3D 运动学状态进行回放可视化。

### 三、基准实测与下游策略验证（含 Table I 横向对比）
论文在配备 Intel i9-13900K、96 GB RAM、NVIDIA 4070 Ti Super、6 TB NVMe M.2 SSD（读 5000 MB/s、写 2500 MB/s）及 1 Gbps 以太网（下载 OXE GCP 存储桶实测带宽 10 Mbps）的工作站上进行了三组评估（均以 AV1 CRF 30 对齐 LeRobot 视频基准参数，每项吞吐基准测试取 200 个 batch 均值，并发 batch size 设为 8 条轨迹）：

| 数据集 | 论文 Table I 模态与分辨率 | 平均帧数/轨迹 | RLDS 原生 (GB) | HDF5 (GB) | Robo-DM 无损 (GB) | LeRobot (GB) | Robo-DM 有损 (GB) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Bridge | 1 RGB (480×640) | 34 | 387.49 (73x) | 779.24 (147x) | 114.63 (22x) | 16.34 (3x) | 5.31 (1x) |
| Cable Routing | 3 RGB (128×128) | 25 | 4.67 (18x) | 7.38 (28x) | 1.67 (6x) | 0.36 (1.4x) | 0.26 (1x) |
| Door Opening | 1 RGB (720×960) | 42 | 7.12 (71x) | 35.35 (354x) | 2.89 (29x) | 0.38 (4x) | 0.10 (1x) |
| AutoLab UR5 | 2 RGB, 1 Depth (480×640) | 97 | 76.39 (23x) | 258.33 (88x) | 23.45 (7x) | 未支持转换 | 3.26 (1x) |

- OXE 多数据集读取吞吐：在顺序/并发整条轨迹加载测试中，Robo-DM（及无损版本）吞吐在三项对比数据集上分别达到 LeRobot 的 33x、20x 与 5x，同时显著降低从 GCP 0.02 美元/GB 起算的云端出站拉取费用。由于 HDF5 未压缩直接以 SSD 5000 MB/s 极速顺序直读，其本地读取速度仍高于需要解码计算的 Robo-DM，但代价是高达 28x 至 354x 的磁盘与传输体积膨胀。
- 续前：此外，LeRobot 在转换 AutoLab UR5 时因格式限制会直接丢弃深度流与部分动作流，而 Robo-DM 完整保留全部多模态数据。
- 微调 Octo（73,499 条 RT-1 轨迹）：RT-1 数据集含 73,499 条 Google Robot 抓放轨迹（1 路 320×480 RGB，RLDS 原生共 111.06 GB，平均每条仅 1.51 MB）。转存 Robo-DM 后体积降至 36.50 GB（小轨迹场景下关键帧与寻址元数据占比较高，因此压缩倍数低于大轨迹数据集）。
- 续前：在微调 25.6M 参数量 Octo-small（50,000 次迭代、batch size 64）时，Robo-DM 与原生 TensorFlow DataLoader 的单步加载耗时同为 0.02 秒、总单步耗时同为 0.10 秒（无计算瓶颈拖累），而在小 batch（数据加载密集型）场景下提速 3.0x。
- 续前：在统一采用无损验证集评估时，有损训练的图像条件 MSE 为 1.91，仅比无损训练的 1.86 上升 2.6%。
- 真机验证 In-Context Robot Transformer（ICRT）：研究团队在 Franka Emika 机械臂上采集 335 条双视角（手部与左侧相机，320×180 分辨率）抓放毛绒老虎的人类遥操作轨迹，原始 gzip 压缩 HDF5 体积为 5.8 GB。转为 Robo-DM 无损格式后降至 1.7 GB（缩减 3.41x），AV1 有损压缩后仅 77 MB（缩减 75.3x）。
- 续前：使用 77 MB 有损数据集训练 ICRT（200 epochs，加入亮度对比度增强与 N(0, 0.01) 本体状态噪声）后，在桌面随机位置连续执行 15 次物理抓放测试，取得 15/15（100%）成功率。

### 四、独立核查与数据口径纠偏（本工作台核查）
`本工作台核查`对照论文正文、Table I 与开源仓库原文，发现四处需要留意的口径冲突与数值笔误：
- Bridge 模态数量前后描述矛盾：第 V-A 节 Datasets 正文将 Bridge（25,460 条轨迹）描述为包含 `4 路 RGB 与 1 路深度流`，但 Table I 仅标注 `1 RGB (480, 640)`，表明表格压缩基准测试实际仅计入了单路 RGB 视角或存在表格标注疏漏。
- RT-1 与 AutoLab UR5 倍数计算笔误：第 V-B 节给出 RT-1 原体积 111.06 GB 与 Robo-DM 体积 36.50 GB，正文称其缩减了 `4.39 倍`，按原文数值直接相除实为 `3.04 倍`（111.06 / 36.50）；
- 续前：Table I 中 AutoLab UR5 的 HDF5 为 258.33 GB、Robo-DM 为 3.26 GB，表内括号标注 `88x`，实际比值为 `79.24x`。
- 50x 加速表述差异：摘要与引言均宣称相比 LeRobot 顺序解码最高快 `50x`，而第 V-A 节 Loading Latency 正文具体列出的实测加速倍数为 `33x`、`20x` 与 `5x`。
- 开源许可证元数据冲突：GitHub 仓库 `BerkeleyAutomation/robodm` 右侧栏及顶部标签显示 `Apache-2.0 license`，而同页 README 底部 License 章节正文则写明 `BSD 3-Clause License`，商业化二次分发前需以仓库 `LICENSE` 文件为准核验。

### 观点
- 观点：UC Berkeley AUTOLab 与 Google DeepMind 提出的 Robo-DM 以 EBML 自包含容器与 mmap 动态缓存打通了具身数据「云端低成本分发—本地高吞吐训练」的底层工程链路，证明在高压缩率视频编码（最高超 70x 空间缩减）下下游策略（Octo、ICRT）精度损失可控（验证损失增 2.6%，简单抓放真机 15/15 成功）。
- 续前：但在百万级大规模预训练集群中的内存带宽墙、纯 CPU 解码瓶颈（待接入 NVDEC）以及长程精细操控对有损压缩伪影的敏感度仍需进一步工程验证。

---

## 原文摘录与一手信源存证

> We propose Robo-DM, an efficient open-source cloud-based data management toolkit for collecting, sharing, and learning with robot data. With Robo-DM, robot datasets are stored in a self-contained format with Extensible Binary Meta Language (EBML).
> — 原文摘录，文字段落 1；证据 `digest-material-2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4-excerpt-1@2`

> Compared to the RLDS format used in OXE datasets, Robo-DM's compression saves space by up to 70x (lossy) and 3.5x (lossless). Robo-DM also accelerates data retrieval by load-balancing video decoding with memory-mapped decoding caches.
> — 原文摘录，文字段落 2；证据 `digest-material-2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4-excerpt-2@2`

一手材料：

- Robo-DM: Data Management For Large Robot Datasets · Ted Xiao · [原站](https://arxiv.org/abs/2505.15558v1) · [主体档案：UC Berkeley AUTOLab](../entities/labs/UC%20Berkeley%20AUTOLab.md) · [本地原件](../../../raw/2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4)
  材料版本 `digest-material-2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4@1`；获取方式 `tg_approved_full_text`。
  > We propose Robo-DM, an efficient open-source cloud-based data management toolkit for collecting, sharing, and learning with robot data. With Robo-DM, robot datasets are stored in a self-contained format with Extensible Binary Meta Language (EBML). — 原文提取
  > Compared to the RLDS format used in OXE datasets, Robo-DM's compression saves space by up to 70x (lossy) and 3.5x (lossless). Robo-DM also accelerates data retrieval by load-balancing video decoding with memory-mapped decoding caches. — 原文提取
- GitHub - BerkeleyAutomation/robodm · UC Berkeley AUTOLab (BerkeleyAutomation) · [原站](https://github.com/BerkeleyAutomation/robodm) · [主体档案：BerkeleyAutomation](../entities/labs/BerkeleyAutomation.md) · [本地原件](../../../raw/881c6f8e528ba1a9f813453e22f3535f0ccecce8cfa5f94de30dbd2fa4edf6c4)
  材料版本 `digest-material-881c6f8e528ba1a9f813453e22f3535f0ccecce8cfa5f94de30dbd2fa4edf6c4@1`；获取方式 `http_full_text`。
  > robodm is a high-performance robotics data management framework that enables efficient collection, storage, and retrieval of multimodal robotics trajectories. — 原文提取
  > We are actively and heavily refactoring the code to make it more robust and maintainable. See commit 5bbb8b for the prior ICRA submission. — 原文提取

归属与范围：已获取 arXiv:2505.15558v1 全文及官方开源仓库 BerkeleyAutomation/robodm 一手资料，完成系统架构、Table I 压缩与吞吐基准、Octo/ICRT 策略验证及原文内部数据口径核查；文中未披露 ICRT 无损基线对照成功率与 NVDEC 硬件解码实测。

来源缺口：

- `conflict`：论文内部存在三处数值与规格冲突：Table I 标注 Bridge 为 1 RGB (480x640) 而第 V-A 节正文写为 4 RGB + 1 depth；第 V-B 节 RT-1 由 111.06 GB 压缩至 36.50 GB 实际倍数为 3.04x 而正文写为 4.39x；Table I 中 AutoLab UR5 HDF5 相对 Robo-DM 比值为 79.24x 而表内标注 88x。 [线索](https://arxiv.org/abs/2505.15558v1)
- `conflict`：开源仓库 BerkeleyAutomation/robodm 页面侧栏显示 Apache-2.0 许可证，但同页 README 底部正文声明 BSD 3-Clause 许可证。 [线索](https://github.com/BerkeleyAutomation/robodm)
- `not_disclosed`：ICRT 真机实验仅报告了有损压缩组（77 MB）的 15/15（100%）成功率，未披露同等实验条件下未经压缩原始 HDF5 对照组的真机成功率；且未披露跨不同 CRF 阈值及 NVDEC GPU 硬件解码加速下的系统性消融数据。 [线索](https://arxiv.org/abs/2505.15558v1)

[返回赛道总览](../赛道总览.md#digest-2aed2f448862ad32) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
