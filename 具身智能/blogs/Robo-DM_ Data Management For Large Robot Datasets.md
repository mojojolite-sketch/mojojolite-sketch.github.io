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
- 观点：==Robo-DM以EBML容器与mmap缓存较RLDS省73x、较LeRobot快5x–33x，Octo验证MSE仅增2.6%==；纯CPU软解构成边界。
- 定义：Robo-DM（Data Management For Large Robot）是单文件（.vla）机器人多模态数据容器。
- 背景与归属：UC Berkeley（Kaiyuan Chen等）与Google DeepMind发ICRA 2025。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Fig. 1: Robo-DM can streamline robot data collection, management, and learning. (B) R…](assets/auto_pdf_2aed2f44_fig1.webp)
![原论文 p.2 · Fig. 2: A File Structure Comparison of RLDS, LeRobot and Robo-DM All formats include…](assets/auto_pdf_2aed2f44_fig2.webp)
![原论文 p.4 · Fig. 3: How Robo-DM stores an episode of robot data with vision, language and action…](assets/auto_pdf_2aed2f44_fig3.webp)
![原论文 p.5 · Fig. 4: Episode Per Second Throughput of Robo-DM on Three OXE datasets with Different…](assets/auto_pdf_2aed2f44_fig4.webp)
![原论文 p.5 · Fig. 5: Concurrent Loading Latency with respect to Episode Size of Robo-DM We compare…](assets/auto_pdf_2aed2f44_fig5.webp)
![原论文 p.6 · Fig. 6: ICRT Physical Experiment Setup with Robo-DM We setup ICRT to pick up a stuffe…](assets/auto_pdf_2aed2f44_fig6.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
随着视觉-语言-动作（VLA）模型迈向跨本体泛化，大规模机器人Datasets（数据集）进入TB乃至PB级，单条轨迹体积达1 MB至400 MB，含多路异频RGB视频、三维测距图、关节状态与指令。现有三大基线各有硬伤：其一，云端出站费高昂，GCP上8.9 TB的OXE v1.1月存仅约\$172，单次全量下载出站费却达\$172至\$1,540（按\$0.02/GB起算）；其二，DROID用HDF5、OXE用RLDS，未利用帧间时序冗余，导致体积膨胀数十至数百倍；其三，HuggingFace（亦作Huggingface）推出的LeRobot采用MP4+Arrow+SafeTensors三文件分散架构，随机Loading（数据加载与视频解码读取）延迟高，且转换AutoLab UR5时会丢弃三维测距流。

- 方案与代价转换：Kaiyuan Chen团队用RFC 8794 EBML/MKV单文件按相对时间戳对齐异频流，实现Efficient（高压缩高吞吐）分发，以可控有损压缩与mmap缓存换带宽，代价是纯CPU PyAV开销与单帧采样内存压力。

## EBML 自包含容器与实测验证
系统在Data Collection（机器人遥操作数采）阶段先以原始序列化极速落盘，避免编码抢占控制算力，待轨迹结束后离线转码重封装（Remux）与编排关键帧。视觉流支持H.264/H.265与AV1（开源免版税高压缩视频编码）有损压缩，三维测距图或点云支持FFV1无损编码，并内置PyTorch/TensorFlow对接、ROS 2导出及`robodm.Trajectory`接口（支持AWS、HuggingFace Spaces等可选Installation安装依赖与多项生态Features）。

- 体积膨胀与三文件解码卡顿 → EBML单文件AV1/FFV1封装加mmap负载均衡 → ==Bridge省73x、较LeRobot快5x–33x，ICRT 75.3x压缩仍15/15成功==（失效边界：单机i9+96GB纯CPU PyAV测得，未接NVDEC）。

| 数据集（Table I，AV1 CRF 30） | 模态与帧数 | RLDS / HDF5 (GB) | Robo-DM 无损 / 有损 (GB) | LeRobot (GB) |
| --- | --- | --- | --- | --- |
| Bridge | 1 RGB，34帧 | 387.49 / 779.24 | 114.63 / 5.31 (省73x) | 16.34 |
| Cable Routing | 3 RGB，25帧 | 4.67 / 7.38 | 1.67 / 0.26 (省18x) | 0.36 |
| Door Opening | 1 RGB，42帧 | 7.12 / 35.35 | 2.89 / 0.10 (省71x) | 0.38 |
| AutoLab UR5 | 2 RGB+1 测距，97帧 | 76.39 / 258.33 | 23.45 / 3.26 (省23x) | 不支持 |

- 下游验证：73,499条RT-1微调Octo-small（25.6M）小批量提速3.0x，MSE仅1.86→1.91（+2.6%）；Franka ICRT（335条）由5.8 GB压至77 MB（75.3x），随机抓放15/15成功。

## 交叉核查与口径边界
- 本工作台核查确认口径笔误：正文称Bridge含4路RGB+1路测距而Table I仅1路RGB；RT-1 111.06→36.50 GB实为3.04x（误写4.39x），UR5 HDF5比值实为79.24x（误注88x）；摘要称快50x而正文实测33x/20x/5x。
- 仓库与生态注记：`robodm`（原`fog_x`）标签Apache-2.0与README的BSD 3-Clause冲突；核查PDF、TeX、BibTeX、HISTORY、CONTRIBUTING及Papers索引（Connected Papers、CORE、DagsHub、Toggle）均缺分布式对象存储直读基准，本工作台推断须补NVDEC硬解。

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
