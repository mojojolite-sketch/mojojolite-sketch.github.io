---
title: "MiniMax MFlashKV：模型与分布式 SSD 协同稀疏注意力推理架构"
type: blog_digest
sector: "分布式计算"
source: "MiniMax / 北京大学 / 中国科学院大学"
published_at: "2026-12-07"
raw_sha256: "e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba"
material_version: "digest-material-e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba@1"
origin_url: "https://github.com/MiniMax-AI/MFlashKV"
trigger_source: "AI寒武纪"
trigger_url: "https://mp.weixin.qq.com/s/iRcUqM8pmK4M2zQzw1HCJg"
trigger_title: "刚刚，MiniMax开源MFlashKV：KV缓存全扔进SSD，速度居然打平全HBM"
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
# MiniMax MFlashKV：模型与分布式 SSD 协同稀疏注意力推理架构

2026-12-07 · MiniMax / 北京大学 / 中国科学院大学 · 有来源缺口

[本地原件归档](../../../raw/e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba) · 固定材料版本 `digest-material-e593a16c8e68d6e666e3e93eae1fb7e07929d2bbbae021268b8e368b082fbdba@1` · [一手原站](https://github.com/MiniMax-AI/MFlashKV) · [触发线索（AI寒武纪）](https://mp.weixin.qq.com/s/iRcUqM8pmK4M2zQzw1HCJg)

## 观点
- 观点：==MFlashKV 将稀疏注意力的「何时选块」与「选块粒度」转为联合训练变量，以 420B token 续训与 14.2 倍 FP4 压缩==换取 1.5 层确定性异步读盘窗口，在 1,920 并发跑出全 HBM 峰值 1.39 倍吞吐；但开源仅含底层 I/O 引擎与三家 SSD 白名单。
- 定义：MFlashKV 是 MiniMax 联合北大与国科大提出的模型-存储协同稀疏注意力引擎，取消主机 DRAM KV 层，将历史 KV 卸载至分布式 NVMe SSD，HBM 仅留 FP4 索引、首尾块与 exact-LRU 热池。
- 背景与归属：2026-12-07 开源 `MiniMax-AI/MFlashKV`（MIT）与 35 页报告，依托 3 万亿参数 MiniMax-M4 验证，绕开 HBM（\$220/GB）转向 SSD（\$1.25/GB）。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1 | Comparison of different sparse attention serving designs in terms of per-t…](assets/auto_pdf_e593a16c_fig1.webp)
![原论文 p.5 · Figure 2 | SSD offloading for sparse attention with a fixed model, as in Janus (He et…](assets/auto_pdf_e593a16c_fig2.webp)
![原论文 p.7 · Figure 3 | Local reads at queue depth 128 per job. (a) 1–8 SSDs at four jobs per SSD.…](assets/auto_pdf_e593a16c_fig3.webp)
![原论文 p.8 · Figure 4 | Indexer compute and memory bottlenecks on MiniMax-M4. (a) Indexer share of…](assets/auto_pdf_e593a16c_fig4.webp)
![原论文 p.9 · Figure 5 | Training-free lookahead. (a) CDF of selection omission rates across layers…](assets/auto_pdf_e593a16c_fig5.webp)
![原论文 p.10 · Figure 6 | MFlashKV architecture and per-layer KV read path.](assets/auto_pdf_e593a16c_fig6.webp)
![原论文 p.12 · Figure 7 | 2-layer lookahead. Layer ℓ’s indexer re-normalizes layer ℓ−2’s detached p…](assets/auto_pdf_e593a16c_fig7.webp)
![原论文 p.13 · Figure 8 | Offloaded-layer schedule. Layer ℓ’s indexer overlaps layer ℓ−2’s MoE bloc…](assets/auto_pdf_e593a16c_fig8.webp)
![原论文 p.15 · Figure 9 | One 16-token block on the read path. The pooled index selects blocks from…](assets/auto_pdf_e593a16c_fig9.webp)
![原论文 p.16 · Figure 10 | Per-layer hit rate under four exact-LRU pooling scopes and an infinite c…](assets/auto_pdf_e593a16c_fig10.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
在长上下文智能体（Agent）推理场景中，系统需在工具调用等待期间长时间挂起大量会话的历史 KV（Key-Value，注意力机制中缓存历史 token 特征的键值张量）。以 DeepSWE 真实轨迹为例，单会话历史 KV 中位数达 5.48 GB，双节点推理单元在工具等待期需同时驻留 1,700–4,000 个暂停会话，总容量高达 9.4–21.9 TB，达到单机 4 TB 主机 DRAM 上限的 2.4–5.5 倍。面对高昂的存储阶梯成本（HBM 约 \$220/GB、DRAM 约 \$10–34/GB、NVMe SSD 约 \$1.25/GB），现有「黑盒卸载」方案在绕过 DRAM 直接访问 SSD 时撞上三重硬瓶颈：
- 随机读延迟与 CPU 算力耗尽：跨节点 4 KiB 随机读 P50 延迟升至 65.6 us，串行读取 16 块达 802.1 us，已逼近单层解码 812 us 的时间预算；同时由 CPU 驱动 8 块 NVMe SSD 会耗尽 27.8–42.4 个 CPU 核心。
- 索引计算与显存双重反噬：在 1M 上下文长度下，稀疏注意力索引扫描吞噬 56%–66% 的单层计算量，未池化的 FP4 索引本身就会占据单请求 HBM 显存的 53%–95%。
- 免训练投机预取失准：不修改模型结构的免训练投机预取方案漏选率高达 12.4%–18.0%（最差层达 47%–54%），导致解码关键路径频繁触发二次补读（如基线 Janus 补读占解码耗时 20%–23.4%）。

## 模型-存储协同机制与实测对比
MFlashKV 放弃把模型当黑盒的思路，将存储页对齐与异步 I/O 窗口前移至模型架构与续训阶段，形成四项协同设计：
- 两层前瞻与 1.5 层隐藏窗口：第 L 层索引模块截断反向梯度，直接读取第 L-2 层 MoE（混合专家）之前的残差状态并共享 RMSNorm（均方根层归一化），一次性输出 Top-128 块 ID。由此，选块计算重叠第 L-2 层的 MoE 通信空窗，SSD 异步拉取重叠完整的第 L-1 层计算，彻底消除关键路径二次补读（第 0–1 层 KV 常驻 HBM）。
- Softmax Pool + FP4 索引与 4 KiB Shared-KV：每 4 个连续索引键经可学习探针加权聚合并量化为 FP4，单 token 单层仅占 18 B，整体实现 14.2 倍压缩。主注意力分支采用 MQA（多查询注意力）128 头共享 256 维 FP8 向量（Key 使用全部 256 维且前 64 维施加 RoPE 旋转位置编码，Value 复用后 192 维），每 16 个 token 恰好占 4,096 B，与 NVMe SSD 4 KiB 最小物理页 1:1 严格对齐。
- 两阶段续训与全局 exact-LRU 缓存：经约 420B token 两阶段续训后，模型长文能力在 RULER-256K 与 512K 上分别恢复至 79.9% 与 78.2%，SFT 后 DeepSWE 达 43.48%（高于基线 40.22%）、AIME 达 88.52%、MMMU-Pro 达 73.37%。显存管理上，每卡维护单一全局 exact-LRU（精确最近最少使用淘汰策略）热池，将全局命中率推至 93.8%（最忙层读盘量下降 30%）；Prefill 尾段 512 token 经 RDMA（远程直接内存访问）预热 decode 池，单轮命中率由 81.6% 升至 90.5% 并削减 25% 读盘量。
- 开源双后端 I/O 内核：开源仓库提供 `IoLink` 与 `IoBatch` 两阶段接口（`submit_batches` + `finish_batches`），分别经 NVIDIA DOCA 3.4 GPUNetIO（RoCEv2）与华为 Ascend 950 UDMA/URMA 直驱远端 NVMe，可无感录制进 CUDA Graph 或 ACL Graph。

在 4 节点 32 盘回放 429 个 DeepSWE 会话（51,225 请求，平均长度 114.4K）的端到端实测中，各系统吞吐与瓶颈对比如下：

| 对比系统 | KV 存储层级 | <=20 ms TPOT 峰值 | <=25 ms TPOT 峰值 | 核心瓶颈 |
| :--- | :--- | :--- | :--- | :--- |
| All-HBM | 仅 HBM | 38.8K tok/s | 38.8K tok/s | HBM 容量（1,152 并发跌至 2.1K） |
| SGLang HiCache | HBM + 主机 DRAM | 38.5K tok/s | 38.6K tok/s | 步长与回写搬运（600s 搬 29.9 TB） |
| MFlashKV (DRAM) | HBM + 单机 1.4 TB DRAM | 42.9K tok/s | 42.9K tok/s | 单机 DRAM 容量与亲和偏斜 |
| Janus | HBM + 共享 SSD | 未达标 | 未达标 | 关键路径补读占解码 20%–23.4% |
| MFlashKV (SSD) | HBM 热池 + 32 盘共享 SSD | 47.6K（1,152 并发） | 53.8K（1,920 并发） | 仅受限于测试最大负载 |

细项消融显示，768 并发下 MFlashKV 达全 HBM 吞吐的 99.3%（38.5K 对 38.8K tok/s，中位 TPOT 同为 14.2 ms）；每卡 64 请求配额压至 12K token 时步时增幅 <=1.7%；1–8 盘带宽线性度 99.0%，32 组跨节点 522 万次随机读零错误。

## 工程边界与可复现条件
- 重度垂直协同门槛：MFlashKV 依赖两层前瞻索引器与 4 KiB Shared-KV 改造，必须经过约 420B token 续训才能恢复长文与推理精度，无法免训练直接挂载到既有黑盒开源模型上。
- 硬件与驱动强绑定：底层 I/O 依赖 NVIDIA SM90+（配 DOCA 3.4 GPUNetIO）或华为 Ascend 950（配 UDMA/URMA）直驱远端 NVMe，且内核模块对 SSD 控制器存在严格白名单限制。
- 开源拼图不完整：MIT 仓库提供了可复用的底层 4 KiB I/O 引擎与内核模块，但决定端到端收益的上层前瞻索引器、全局 LRU 规划器与 MiniMax-M4 权重均未开源，短期仍属大厂垂直协同范式。

## 交叉核查与口径边界
- 本工作台核查：MIT 仓库仅开源底层 4 KiB I/O 引擎与 `mflashkv_target.ko`，源码第 238 行仅放行 DapuStor（0x1e3b）、Samsung（0x144d）与 Huawei（0x19e5）三家 SSD 控制器；两层前瞻索引器、全局 LRU 规划器与 MiniMax-M4 权重均未开源。
- 本工作台核查：全部基准为 MiniMax 内部回放自测，尚无第三方独立复现；第 9 节 NIC 直连 SSD PCIe 拓扑属未实测提案，且改造须 420B token 续训，无法免训练挂载既有模型。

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
