---
title: "刚刚，MiniMax开源MFlashKV：KV缓存全扔进SSD，速度居然打平全HBM"
type: blog_digest
sector: "分布式计算"
source: "MiniMax / 北京大学 / 中国科学院大学"
published_at: "2026-12-07"
raw_sha256: "e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba"
material_version: "digest-material-e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba@1"
origin_url: "https://github.com/MiniMax-AI/MFlashKV"
trigger_source: "AI寒武纪"
trigger_url: "https://mp.weixin.qq.com/s/iRcUqM8pmK4M2zQzw1HCJg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.9688
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "github"
stack_claims: [{"layer_id": "silicon_memory_arch", "pattern_id": "gpu_hbm_scaleup", "system": "MFlashKV HBM–SSD 两级存算分层与 4 KiB Shared-KV 布局", "entity": "MiniMax", "mechanism": "去除主机 DRAM KV 层，全量历史按 4 KiB 条带化存放在共享 NVMe SSD 池；128 查询头共享单套 256 维 FP8 向量（前 64 维 RoPE 作 K、后 192 维复用为 V），16 token 占 4 KiB，实现逻辑块、HBM 槽位与 SSD 物理页 1:1 对齐。", "metric_or_tradeoff": "介质单价由 HBM 约 220 美元/GB 降至 SSD 约 1.25 美元/GB；768 并发达全 HBM 99.3%，25 ms 中位 TPOT 下达 53.8K tok/s（1.39 倍）。", "source_url": "https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf"}, {"layer_id": "kernel_inference_serving", "pattern_id": "custom_low_precision_kernel", "system": "MFlashKV 两层前瞻索引、Softmax Pool 与全局 LRU", "entity": "MiniMax", "mechanism": "第 L 层截断梯度读取第 L-2 层 MoE 前残差直接输出最终 Top-128 块 ID；每 4 个索引键经可学习探针 Softmax Pool 汇聚并量化为 FP4（72 B/4 token），配合跨层全局 exact-LRU 与 prefill 末尾 512 token 预热。", "metric_or_tradeoff": "索引压缩 14.2 倍至 18 B/token/层，1,152 并发读停顿 0.8%，DeepSWE 达 43.48%（高于基线 40.22%）；需约 420B token 续训适配。", "source_url": "https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf"}, {"layer_id": "interconnect_networking", "pattern_id": "high_radix_ethernet_ib", "system": "MFlashKV GPU 直驱单边 RDMA / UDMA 异步 NVMe I/O 引擎", "entity": "MiniMax", "mechanism": "mflashkv_target.ko 接管离线 SSD 并导出 SQ/CQ、暂存槽与门铃；CUDA SM90+ 经 DOCA GPUNetIO 发单边 RDMA（Ascend 950 AIV 经 UDMA 访 URMA），将 submit_batches 与 finish_batches 嵌进执行图且零 CPU 转发。", "metric_or_tradeoff": "64 块批读 137.02 us，链式提交提速 3.4 倍，32 组 GPU/SSD 522 万次零错误；但接管裸盘且仅支持 DapuStor/Samsung/Huawei。", "source_url": "https://github.com/MiniMax-AI/MFlashKV"}]
---

<a id="digest-e593a16c8e68d6e6"></a>
# 刚刚，MiniMax开源MFlashKV：KV缓存全扔进SSD，速度居然打平全HBM

2026-12-07 · MiniMax / 北京大学 / 中国科学院大学 · 有来源缺口

[本地原件归档](../../../raw/e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba) · 固定材料版本 `digest-material-e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba@1` · [一手原站](https://github.com/MiniMax-AI/MFlashKV) · [触发线索（AI寒武纪）](https://mp.weixin.qq.com/s/iRcUqM8pmK4M2zQzw1HCJg)

## 深度拆解与复核

### MFlashKV 是什么（核心定义）

- ==MFlashKV（核心定义）==：由 MiniMax 联合北京大学与中国科学院大学提出的模型–存储协同稀疏注意力推理引擎，直接取消主机 DRAM KV 缓存层，将完整历史 KV 卸载至分布式 NVMe SSD 共享池，仅在 GPU HBM 保留 14.2 倍压缩的 FP4 索引、固定首尾块与全局 exact-LRU 热缓存池，并通过模型前瞻选块与 GPU/NPU 直驱异步 I/O 隐藏读盘延迟。

### 研究背景、发布主体与立场归属

- 发布主体与时间：2026 年 12 月 7 日，MiniMax 在 MIT 协议下开源 `MiniMax-AI/MFlashKV` 代码仓库，并同步发布由 MiniMax（Weiqi Xu、通讯作者 Weiwei Chen、Xunhao Lai 等）、北京大学（Jie Zhang）与中国科学院大学（Shengwen Liang）共同署名的 35 页技术报告《MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Performance Sparse Attention Serving》，依托 68 层 3 万亿参数级模型 MiniMax-M4 验证。
- 场景与利益披露：本发布属企业旗舰模型推理基础设施的工程披露，核心动因是破解多轮编码智能体在百万 token 上下文与高并发下 HBM（约 \$220/GB）及主机 DRAM（约 \$10–34/GB）的容量与成本瓶颈（转向约 \$1.25/GB 的 NVMe SSD），同时验证其对 NVIDIA Hopper（SM90+）与华为 Ascend 950 算力及 DapuStor、Samsung、Huawei 固态盘的适配能力。

### 核心实证与边界

- 核心实证：在 4 节点 32 块 NVMe SSD 集群回放 429 个 DeepSWE 会话（10 倍复制、51,225 次请求、平均 prompt 114.4K token）时，MFlashKV 在 768 并发达全 HBM 吞吐 99.3%（38.5K 对 38.8K tok/s，中位 TPOT 同为 14.2 ms），在 25 ms 中位 TPOT 边界下于 1,920 并发达到 53.8K tok/s（分别为全 HBM 与 HiCache 峰值的 1.39 倍、MFlashKV DRAM 基线的 1.25 倍、Janus 的 1.5 至 1.8 倍且中位 TPOT 降 48% 至 52%）；经约 420B token 两阶段续训后，SFT 后 DeepSWE 准确率达 43.48%（高于未改造基线 40.22%）。
- 实证与开源边界：第一，MIT 仓库仅开源底层 4 KiB 块 I/O 引擎与 `mflashkv_target.ko` 内核模块，模型侧两层前瞻索引器、Softmax Pool 权重、全局 exact-LRU 规划器与 MiniMax-M4 权重均未公开；第二，全部性能与精度数据均为 MiniMax 内部回放自测，截至 2026 年 12 月 8 日尚无第三方独立复现，第 9 节 NIC 直连 SSD 拓扑亦属未实测硬件提案；第三，MFlashKV 须配合约 420B token 续训改造模型结构，无法免训练挂载到既有黑盒模型权重。

### 一、问题建模：为什么分布式 SSD 池在黑盒假设下会失速

多轮智能体在思考、调用工具并追加预填充（append prefill）后，单次会话上下文迅速扩张，而稀疏注意力每步动态挑选不同的 Top-k 块，系统必须完整保留历史 KV。根据技术报告在 DeepSWE 真实生产轨迹上的测算，中位数会话历史 KV 占用 5.48 GB；依据利特尔法则（Little's Law），一组双节点推理单元在工具等待期间需同时驻留 1,700 至 4,000 个暂停会话，累计需要 9.4 TB 至 21.9 TB 容量，达到单机 4 TB 主机 DRAM 上限的 2.4 倍至 5.5 倍。转向多节点池化的分布式 NVMe SSD 是扩容必然路径，但将大模型视为黑盒的既有卸载系统在论文第 3 节实测中撞上三类瓶颈：

1. 跨节点小随机读延迟翻倍与 CPU 转发耗尽算核（Observation 1）：表 1 实测显示，单个 4 KiB 随机读的 P50/P99 延迟从本地 fio QD1 的 32.3 us / 37.1 us 升至跨节点 RoCEv2 的 65.6 us / 82.4 us；若逐块串行等待 16 块读取完成，P50/P99 延迟飙升至 802.1 us / 825.6 us，接近 MiniMax-M4 单层解码耗时（812 us）。若由主机 CPU 经 fio（开启中断合并）驱动 8 块本地 SSD，单盘 4 线程下达到 20.6 MIOPS 饱和并消耗 27.8 个等效 CPU 核心，加倍线程则核心消耗升至 42.4 核且吞吐不再增长；而 GPU 直接下发 4 KiB 随机读随 SSD 数量近线性扩展，在 8 盘下达到 28.2 MIOPS（图 3）。但 BaM 等同步 GPU 轮询模型会让 GPU 线程在远程读等待期间持续空转，浪费计算单元。
2. 索引器随历史长度呈 O(L^2) 膨胀并挤占 HBM（Observation 2）：稀疏注意力本身复杂度为 O(Lk)，但每层索引器必须扫描全部历史键。在 1M token 长度下，解码阶段每层索引扫描占单层计算（含索引、稀疏注意力与 MoE，不含 SSD I/O）的比例从 batch=2 时的 16% 攀升至 batch=64 的 56% 与 batch=128 的 63%（batch=64 下从 64K 的 14% 升至 1M 的 56%）；16K chunk append prefill 下，该占比从 64K 的 17% 升至 1M 的 66%（图 4a）。显存方面，即便将原生 FP16 索引键（256 B/token/层）量化为未池化 FP4（含尺度 72 B/token/层），在主 KV 卸载并仅保留 16K token HBM 热缓存（每请求 0.27 GiB）后，未池化 FP4 索引在 64K 至 1M 长度下仍占 0.30 GiB 至 4.78 GiB，吞噬单请求 HBM KV 总占用的 53% 至 95%（图 4b）。若直接采用 Qwen3.8-Next 式的 4 倍均匀平均池化（AvgPool），不重训下 RULER-32K 多键检索（MK）准确率会从 81.8% 崩溃至 28.2%（表 4）。
3. 免训练投机预取陷入「漏块补读」或「掉点」两难（Observation 3）：遵循 Janus 做法在未经训练适配的 MiniMax-M4 上直接挪用早期隐状态驱动目标层索引器，三类采样点——第 L-1 层注意力前（1-A）、第 L-2 层 MoE 前（2-M）、第 L-2 层注意力前（2-A）——的中位块漏选率分别达 12.4%、16.0% 与 18.0%，最差层漏选率高达 47% 至 54%（图 5a）。若像 Janus 那样在目标层重跑索引并补读漏块，读取停顿直接落回关键路径；若强行跳过补读，RULER-32K MK 准确率将从 81.8% 跌至 74.8%（1-A）、70.2%（2-M）与 70.0%（2-A）。但论文同时发现，早期隐状态经目标层 RMSNorm 归一化后与目标层输入的余弦相似度维持在 0.85 至 0.90 以上，证明通过续训让索引器适应早期状态具有可行性。

### 二、模型–存储协同机制与两阶段续训恢复

围绕「先提前确定精确读集，再压缩窗口内计算与访存量」的思路，MFlashKV 在算法、缓存规划与数据布局上形成四项紧耦合机制：

1. 两层 MoE 前瞻选择与 1.5 层并行时间窗口（Section 5.1–5.2）：第 L 层索引分支截断梯度后获取第 L-2 层注意力后、MoE 前的残差状态，使用第 L 层共享的注意力输入 RMSNorm 参数重新归一化并同时投影出第 L 层的索引查询与索引键，经 16 个索引查询头、1 个 128 维共享索引键头计算无指数最大点积得分，一次性输出 Top-128 块 ID。由此打开总计 1.5 层的隐藏窗口：选择与规划阶段在旁路流执行并重叠第 L-2 层 MoE 块（尤其是 MoE 专家并行的 all-to-all 通信空窗），SSD 异步拉取则重叠完整第 L-1 层计算，目标第 L 层主分支直接消费就绪块，彻底消除二次索引与补读。论文同时交代了首尾层的边界处理：第 0 层与第 1 层无前两层来源，直接使用自身输入且 KV 常驻 HBM；MiniMax-M4 的第 0–3 层为稠密层，无 all-to-all 通信隙，因此第 2–5 层的索引与第 2–4 层的读取仅在小 batch 下出现轻微读停顿，随 batch 增大而消失。
2. Softmax Pool + FP4 索引压缩（Section 5.3）：为每层引入可学习 128 维探针向量，对每 4 个连续索引键通过局部点积 Softmax 权重加权聚合为 1 个池化键（解码阶段新增 token 暂存于固定尾块，每满 4 个触发一次压缩追加），再量化为 FP4（含 8 B 尺度合计 72 B）。单块 16 个 token 的索引体积从 FP16 的 4,096 B 压缩至 288 B（即 18 B/token/层，整体压缩 14.2 倍，相对未池化 FP4 再缩 4 倍），使全量活跃会话索引常驻 HBM 且扫描耗时容纳进前序 MoE 窗口。
3. 4 KiB 页对齐 Shared-KV 布局与两阶段续训恢复（Section 5.4–5.5 & 8.4）：主分支采用共享 KV 的 MQA 结构，128 个查询头共享每 token 1 个 256 维 FP8 存储向量（Key 消费全部 256 维且前 64 维施加 RoPE，Value 直接复用无旋转的后 192 维），16 个 token 恰好构成 4,096 B（4 KiB），与 NVMe SSD 最小读页及 HBM 槽位 1:1 绑定；sink 块与局部尾块常驻 HBM。表 4 显示，未经续训直接叠加 2-M 前瞻与 4 倍 Softmax Pool 会使 RULER-32K MK 跌至 32.8%（CWE 由 63.3% 降至 48.5%）。为此团队对中期预训练检查点实施两阶段不重置优化器与学习率调度的续训（表 5）：第一阶段启用 2-M 前瞻并通过止梯度 KL 散度对齐主分支教师分布，切换前后同批 LM loss 仅差 0.002，RULER-128K MK 从 98.0% 短暂微降至 97.6% 后恢复至 99.8%；第二阶段使用离线查询均值初始化探针并开启 4 倍 Softmax Pool（在窗口级 KL 蒸馏中排除含未来位置的当前局部块以维持因果性），RULER-256K 均值由 79.5% 经 76.8% 恢复至 79.9%、RULER-512K 由 78.5% 经 70.2% 恢复至 78.2%、LongBio-512K 由 71.7% 经 64.6% 升至 72.1%，全恢复过程在约 420B token 内完成。SFT 之后（表 6），MFlashKV 在 AIME 达到 88.52%（Baseline 87.39%）、MMMU-Pro 达到 73.37%（Baseline 73.86%）、长程编码 DeepSWE（上下文 P50/P95 为 294K/440K）达到 43.48%，超越 Baseline 与仅开启 Lookahead 变体（均为 40.22%）3.26 个百分点。
4. 跨层跨请求全局 exact-LRU 规划器与 Prefill 尾段预热（Section 6）：在 1,533 条生产解码轨迹（64K–512K+）回放中，每步 8 个投机查询 token 共发出 1,024 次选块但去重后仅落在 294 至 311 个独立块，且下步重选率约三分之二；但各层未命中率高度不均（L5–L8 与 L64 形成两个命中率低谷，最忙层未命中可达均值 2 倍、冷层 6 倍）。若按请求与层切分固定分区（如 HiSparse），每层需容纳峰值 16.4K token 才能不溢出；改用每卡单一全局 exact-LRU 池后（以 256 槽位描述符按冷热序压缩维护精确 LRU、三块表环形缓冲配合图复放、历史版本代际号实现 O(1) 整条会话失效），L5–L8 最低层命中率由 85.5% 升至 89.3%，L64 由 85.2% 升至 92.9%，全局均值达 93.8%（图 10），最忙层平均步读取降至 3.1K 块（P99 为 4.3K 块，较隔离分区减少 30%）。针对首步冷启动读取量达稳态 12 倍的问题，Prefill 结束时利用末尾最多 512 个新计算 token（`min(L_ext, 512)`）选出的块通过 GPU 间 RDMA 预热 decode 池（上限 2,048 块/层，即 68 层共 544 MiB，512-token 实传上限 512 MiB），将第 1 步解码命中率推高至 84%、第 2 步达 90%，单轮均值命中率由 81.6% 提至 90.5% 并削减 25% 解码读盘量（图 11）。

### 三、开源内核实现、跨节点传输与跨文一致性核查

结合 `MiniMax-AI/MFlashKV` 仓库源码（`DESIGN.md`、`API_IOLINK.md`、`target/README.md` 与 `target/mflashkv_target.c`）与论文第 7 节、8.5 节与第 9 节，本工作台核查并整理出开源软件栈与跨节点传输的真实工程全貌：

1. 双后端 `IoLink` / `IoBatch` 两阶段无感图复放接口：仓库将逻辑解耦为跨平台共享的 `IoBatch` 描述符（含设备端请求数组 `d_items`、设备侧计数指针 `d_count` 与 64 字节对齐以隔离 Ascend AIV 缓存行的 `IoStatus` 数组 `d_results`）与分后端的 `IoLink` 连接。每次读取按顺序入队 `submit_batches` 与 `finish_batches`：前者由单个 CUDA warp（经 DOCA 3.4 GPUNetIO 发送 RoCEv2 单边 RDMA）或 Ascend 950 AIV（经 UDMA 与 CANN/ACLSHMEM 对接本地 CPU URMA 端点）向远端/目标 NVMe 提交队列（SQ）写入 64 字节 NVMe 命令、带序读回 SQ 并用带栅栏写触发 SQ-tail 门铃（depth 支持 256/512/1024/2048，Ascend 当前固定 256），随后立即退出以释放 GPU/NPU 算力；后者提供 `Fused`（默认，单条 RDMA 链合并拉取 CQ 与暂存槽数据）与 `Pipelined`（先读 CQ 再按窗口搬运成功页）两种策略，并在完成校验后写回 CQ-head 门铃。由于 `d_count` 与未命中列表均驻留设备显存，两阶段调用可直接录制进 CUDA Graph 或 ACL Graph，随未命中数量动态变化无须主机回调或打断图结构。新生成的 16-token 块写回则复用低优先级队列并携带 FUA（Force Unit Access）标志，避免抢占读取窗口。
2. `mflashkv_target.ko` 内核接管与硬件白名单约束：存储节点加载 `mflashkv_target.ko` 后，会解绑 Linux 原生 `nvme` 驱动并直接接管指定 BDF 与序列号控制器的 namespace 1（每个 QID 分配 1 MiB 暂存槽 + 20 KiB SQ/CQ，单盘支持 1–160 对队列），向发起端暴露 5 段 RDMA 内存区。源码第 238 行核实当前仅允许三类 NVMe PCI 厂商 ID：`0x1e3b`（DapuStor）、`0x144d`（Samsung）与 `0x19e5`（Huawei），且 CUDA 路径可配置 `hbm=1` 通过 DMA-BUF 将队列与暂存槽直接置于存储端 GPU HBM（需平台支持 PCIe Peer DMA）；Ascend URMA 路径中，门铃页授权粒度为整页 4 KiB，会连带覆盖相邻门铃，文档明确警示访问令牌只能授予可信队列拥有者。
3. 跨节点传输微基准与扩展性（Section 8.5）：在跨节点微基准中，单个远端 SSD 批读 64 块与 192 块耗时仅为单次读取（65.6 us）的 2.1 倍与 3.9 倍（64 块合计 137.02 us，均摊 2.14 us/块）；扇出至 8 块 SSD 各 64 块（共 512 块）耗时 176.13 us，批吞吐达单盘 6.1 倍（理想线性扩展的 76%）。在 8 盘 150 次读取测试中，采用链式提交使发布耗时从等待 SQ 读回的 55.26 us 降至 16.22 us（提速 3.4 倍），背靠背全批中位耗时从 151.39 us 降至 110.11 us（降幅 27%）；其中 `issue` 占 15%，`finish` 立即调用占 83%、延迟 500 us 后调用降至 39%（43.01 us）。将完成核推迟至使用前，使第 31 层前向耗时缩减 16.0 至 75.2 us（2.8% 至 5.6%），按 66 个卸载层估算每步节省 1.1 至 5.0 ms（占总步时的 2.7% 至 4.4%）。带宽扩展测试中 1 至 8 块 SSD 线性度达 99.0%（7.92 倍）；1 至 32 组 GPU/SSD 跨节点并发测试（每 1 ms 节拍读 512 个随机 4 KiB 块）累计 522 万次调用零错误且无单次超过 5 ms，P50/P99 仅增长 6.6%/4.4%（图 17）。此外，针对现有 8 卡服务器 8 块 ×4 SSD 仅提供 32 条 PCIe 通道（只有 GPU 侧 128 条通道的 1/4）且需绕道 CPU Root Complex 的限制，论文第 9 节提出将 4 块 ×4 SSD 直接挂入每张配对网卡的 PCIe 交换机下挂 16 条通道（8 组合计 32 盘），通过板载交换实现不经过 CPU 的点对点直通（图 18）。
4. 与同日跨系统导读的一致性核查：本工作台将本文与同日收录导读[《Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层》](Google%20%E5%92%8C%20MiniMax%20%E5%90%8C%E6%97%B6%E6%8A%8A%20SSD%20%E6%94%BE%E8%BF%9B%E6%8E%A8%E7%90%86%E9%93%BE%E8%B7%AF%EF%BC%9AAgent%20%E7%9A%84%20KV%20Cache%20%E5%BC%80%E5%A7%8B%E5%88%86%E5%B1%82.md)进行交叉核对，确认两篇在核心数值（768/1,152/1,920 并发下的 38.5K/47.6K/53.8K tok/s、14.2 ms/17.1 ms TPOT、14.2 倍索引压缩、420B token 续训与 DeepSWE 43.48%）上完全一致，同时补充并显式区分两点架构口径：第一，Table 3 中 SGLang HiCache（HBM + 主机 DRAM）受限于步长（step time）上限为 38.6K tok/s，而 42.9K tok/s 实为采用相同两层前瞻与全局 LRU 但把存储后端替换为单机 1.4 TB 锁页 DRAM 的强基线 MFlashKV（DRAM），该基线受限于单机 DRAM 容量且跨节点调度受前缀亲和性偏斜制约；第二，Shared-KV 中 Key 消费全部 256 维（前 64 维施加 RoPE、后 192 维无旋转），Value 直接复用后 192 维。

### 四、端到端性能、消融对比与硬件工程限制

在评估体系设计上（表 2 与第 8.1 节），实验使用 5 层草稿模型每次投机生成 7 个 token（模拟接受概率 0.8，平均每步接受 4.16 个 token），全系统统一使用 90% GPU HBM 存放权重与 KV。跨对比系统与消融实验得出三组清晰结论：

| 对比系统 | KV 存储层级 | <=20 ms TPOT 峰值吞吐 | <=25 ms TPOT 峰值吞吐 | 瓶颈约束 |
| :--- | :--- | :--- | :--- | :--- |
| All-HBM | 仅 HBM | 38.8K tok/s | 38.8K tok/s | HBM 容量（1,152 并发跌至 2.1K tok/s） |
| SGLang HiCache | HBM + 主机 DRAM | 38.5K tok/s | 38.6K tok/s | 步长与回写传输（600s 搬运 29.9 TB） |
| MFlashKV (DRAM) / HiSparse 基线 | HBM + 单机 1.4 TB 锁页 DRAM | 42.9K tok/s | 42.9K tok/s | 单机 DRAM 容量与节点亲和偏斜 |
| Janus | HBM + 共享 SSD（两阶段投机补读） | 未达标 | 未达标 | 关键路径补读停顿（占解码 20%–23.4%） |
| MFlashKV (SSD) | HBM 热池 + 32 盘共享 SSD 池 | 47.6K tok/s（1,152 并发） | 53.8K tok/s（1,920 并发） | 仅受限于测试最大施加负载 |

- 固定批大小解耦验证（图 14a–c）：在每 rank 10 至 128 个请求的固定批测试中，MFlashKV 在相同批大小下达到全 HBM 吞吐的 95.1% 至 97.5%，并在 batch=40 与 64 时反超 MFlashKV（DRAM）1.9% 与 4.1%；当 DRAM 无法容纳更大批时，MFlashKV 在 batch=128 跑出 59.1K tok/s（较 DRAM 最优值 51.2K 提升 15.5%）。此时每 rank 每步 SSD 读取量从 5.9 MB 增至 205.9 MB（去重后未命中率 0.9% 至 2.32%），但在第 32 层仍稳定提前注意力计算 0.12 至 0.28 ms 完成。
- 缓存配额与调度消融（图 14d 与图 15）：在每卡 64 请求、512 步解码消融中，全局 LRU 将每请求每层配额 Q 从 64K token 压低五倍以上至 12K token 时（读取量增 6 倍），单步耗时增幅不超过 1.7%；Q 降至 8K 仅增加 7% 至 8%，而按层固定分区的 HiSparse 在 8K 配额下有 85% 轨迹发生溢出；直到 Q=4K 低于单步所需的 294–311 个独立块时步时才恶化 3.8 至 5.6 倍。调度方式对比显示，在 Q=64K 下 MFlashKV 隐藏了 28 至 31 ms 的选块、规划与读盘开销，仅暴露 2.2 至 2.4 ms（其中 KV 读取仅 0.6 至 0.9 ms），单步中位耗时 77.5 ms；取消前瞻后增至 100.7 ms（1.30 倍，Q=8K 时达 1.59 倍），仅重叠索引而同步读盘为 95.1 ms（1.23 倍），而 Janus（d=1/2）因补读关键路径暴露 25.5 ms（Q=8K 时 33.5–35.9 ms）且并发读干扰计算核（使 MoE 慢 1.3 倍、Attention 慢 1.5 倍），单步耗时分别攀升至 105.9 ms / 105.8 ms（1.37 倍，Q=8K 时 1.64 倍）。
- 工程限制与落盘条件：第一，两层前瞻与 Softmax Pool 绑定模型内部结构与约 420B token 续训成本，无法像 HiCache 或 LMCache 那样作为黑盒推理引擎插件直接服务闭源或既有开源权重；第二，`mflashkv_target.ko` 接管离线 SSD 后 Linux 失去对应块设备文件系统访问且当前源码仅通过三家企业级 SSD 控制器白名单验证，同时第 9 节理想的 NIC 直连 SSD PCIe 拓扑依赖定制服务器背板；第三，虽然论文在 MiniMax-M4 内部生产集群落地，但截至本次开源释放，外部开发者仅能复现底层 4 KiB I/O 引擎微基准，尚缺完整稀疏注意力与缓存规划端到端脚本。

### 核心观点
- ==观点==：本工作台推断，MFlashKV 的核心突破在架构层面将稀疏注意力的「何时选块」与「选块粒度」从传统存储系统的被动约束转化为可联合训练的模型变量，以约 420B token 续训和 14.2 倍 Softmax Pool FP4 压缩换取了 1.5 层的确定性异步读盘窗口，从而在多轮长上下文 Agent 场景下首次令分布式 NVMe SSD 池脱离主机 DRAM 缓冲、在 1,920 并发下跑出全 HBM 峰值 1.39 倍的吞吐；但在生态复现层面，其当前 MIT 开源范围仅覆盖底层 CUDA/Ascend 4 KiB 裸盘 I/O 引擎与特定三家 SSD 控制器白名单，上层模型与规划栈尚未随仓释放，短期内仍属「大厂自有旗舰模型+定制硬件白名单」的垂直协同范式。

---

## 原文摘录与一手信源存证

> MiniMax刚刚开源了一项新技术，把大模型的长文本KV缓存直接扔进廉价SSD，跑出来的推理速度却和昂贵的全HBM显存几乎一模一样。重要程度堪比 DeepSeek 那次 kv cache 开源的东西，堪称业界良心。
> — 原文摘录，文字段落 1；证据 `digest-material-e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba-excerpt-1@1`

> 在768个会话并发的测试中，这套系统在中位数每个输出Token仅耗时14.2毫秒的情况下，吞吐量达到了全显存运行的99.3%。
> — 原文摘录，文字段落 2；证据 `digest-material-e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba-excerpt-2@1`

一手材料：

- MiniMax-AI/MFlashKV: Accelerator-driven 4 KiB NVMe KV Cache I/O Engine · MiniMax · [原站](https://github.com/MiniMax-AI/MFlashKV) · [主体档案：MiniMax-AI](../entities/companies/MiniMax-AI.md) · [本地原件](../../../raw/a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887)
  材料版本 `digest-material-a62b466f42c91e80f9cca0832a8fdbc849dae3f53f9dd783319afb849eab1887@1`；获取方式 `http_full_text`。
  > MFlashKV lets accelerator kernels read and write 4 KiB blocks on an NVMe SSD. Each IoLink owns one NVMe I/O queue pair. Applications group requests by link and enqueue two stages on a native stream. — 原文提取
  > A GPU warp drives a RoCEv2 RC queue pair through DOCA GPUNetIO. — 原文提取
- MFlashKV: LLM Model and Storage Infrastructure Co-Design for High-Performance Sparse Attention Serving · MiniMax / 北京大学 / 中国科学院大学 · [原站](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf) · [主体档案：MiniMax-AI](../entities/companies/MiniMax-AI.md) / [主体档案：Peking University](../entities/labs/Peking%20University.md) / [主体档案：University of Chinese Academy of Sciences](../entities/labs/University%20of%20Chinese%20Academy%20of%20Sciences.md) · [本地原件](../../../raw/294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359)
  材料版本 `digest-material-294c3d5abba986c48e8318b8e4dc74e76677ad5f91efaff486263e66b1cf7359@1`；获取方式 `http_pdf`。
  > Sparse attention makes long-context LLM inference tractable, yet multi-turn agent workflows still accumulate massive KV histories across tool calls and reasoning turns. — PDF p.1
  > We present MFlashKV, a model–storage co-design for serving sparse attention from an HBM–SSD hierarchy, saving the cost of additional host DRAM. Its key insight is to make KV selection timing a model design choice. — PDF p.1

归属与范围：已完成 MFlashKV-MiniMax.pdf（35 页完整技术报告）及 GitHub 仓库（README.md、DESIGN.md、API\_IOLINK.md、target/README.md 与 target/mflashkv\_target.c）一手穿透取证；已与同日收录导读《Google 和 MiniMax 同时把 SSD 放进推理链路：Agent 的 KV Cache 开始分层》逐项交叉核对口径一致性，并将全量开源代码接口、两阶段续训恢复、LRU 池化与调度消融、跨节点传输微基准及 NIC 直连 SSD 拓扑提案补充归档。

来源缺口：

- `unavailable`：MFlashKV GitHub 仓库当前仅在 MIT 协议下开源底层 4 KiB NVMe I/O 引擎（CUDA SM90+ 与 Ascend 950 AIV 初始化器、IoBatch/IoLink 运行时及 mflashkv\_target.ko 内核模块），模型侧两层前瞻索引器、Softmax Pool 探针权重、跨层全局 exact-LRU 缓存规划器及 MiniMax-M4 完整推理栈与权重尚未随仓公开；文内引用的 MSA2 技术报告（Lai et al., 2026a）亦未附带公开 URL。 [线索](https://github.com/MiniMax-AI/MFlashKV)
- `pending_verification`：429 个 DeepSWE 会话（10 倍复制回放、51,225 次请求）、1,533 条解码轨迹测试及 768 至 1,920 并发下的吞吐与 TPOT 数据均来自 MiniMax 内部集群回放测试，截至 2026 年 12 月 8 日尚无第三方独立复现；第 9 节提出的将 4 块 ×4 NVMe SSD 直连配对网卡 PCIe 交换机的 8-GPU 服务器硬件拓扑尚属设计提案，未提供实机测试数据。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)
- `not_disclosed`：35 页技术报告未披露测试环境的具体 GPU 型号与单卡 HBM 显存容量、3 个 prefill 实例与 16 路 DP decode 实例的具体节点数配比、32 块低延迟 NVMe SSD 的具体型号与单盘标称 IOPS，以及约 420B token 两阶段续训所消耗的算力成本与完整超参数调度。 [线索](https://github.com/MiniMax-AI/MFlashKV/blob/main/docs/MFlashKV-MiniMax.pdf)

[返回赛道总览](../赛道总览.md#digest-e593a16c8e68d6e6) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
