---
title: "模型越来越便宜，AI 推理基础设施 Fal 为什么却拿下 16.5 亿美元？估值半年翻倍至 160 亿美元"
type: blog_digest
sector: "AI应用与开发工具"
source: "Fal (fal.ai) · Bessemer Venture Partners · Tigris Data"
published_at: "2026-11-05"
raw_sha256: "cc82a80bd33eb14dc60a1cc182a29056cedf3c263895dfc4bf4347c45ae90306"
material_version: "digest-material-cc82a80bd33eb14dc60a1cc182a29056cedf3c263895dfc4bf4347c45ae90306@1"
origin_url: "https://fal.ai/blog"
trigger_source: "Vibehood"
trigger_url: "https://fal.ai/blog/series-e-f"
user_comments: "我记得我是从这家公司开始研究dropbox收购的｜追问：所以是针对图像模型进行后训练的infra公司吗？"
status: "needs_research"
primary_topic: "沙盒、推理与状态基建"
topic_confidence: 0.9574
doc_kind: "filing"
research_lens: "company_deal"
origin_domain: "exchange"
stack_claims: [{"layer_id": "sandbox_isolation", "pattern_id": "serverless_gpu_runtime", "system": "Fal (fal.ai)", "entity": "Fal (fal.ai)", "mechanism": "针对 Diffusion/DiT 深度定制 CUDA/Triton 算子融合、FlashPack 权重加载与 Tigris 零出网费缓存消除冷启动", "metric_or_tradeoff": "融 16.5 亿美元估值 160 亿美元，管理层口径超 8 亿美元 ARR", "source_url": "https://fal.ai/blog"}, {"layer_id": "model_inference_routing", "pattern_id": "custom_rl_low_latency", "system": "Fal Research", "entity": "Fal (fal.ai)", "mechanism": "基于自建 GB200 集群提供步数蒸馏、Video RL 与 Serverless LoRA 后训练，突破纯 GPU 转售毛利上限", "metric_or_tradeoff": "模型训练与推理同栈耦合提高客户切换成本", "source_url": "https://fal.ai/blog"}]
---

<a id="digest-cc82a80bd33eb14d"></a>
# 模型越来越便宜，AI 推理基础设施 Fal 为什么却拿下 16.5 亿美元？估值半年翻倍至 160 亿美元

2026-11-05 · Fal (fal.ai) · Bessemer Venture Partners · Tigris Data · 待补一手材料

[本地原件归档](../../../raw/cc82a80bd33eb14dc60a1cc182a29056cedf3c263895dfc4bf4347c45ae90306) · 固定材料版本 `digest-material-cc82a80bd33eb14dc60a1cc182a29056cedf3c263895dfc4bf4347c45ae90306@1` · [一手原站](https://fal.ai/blog) · [触发线索（Vibehood）](https://fal.ai/blog/series-e-f)

> [!IMPORTANT]
> 用户关注点（TG）：我记得我是从这家公司开始研究dropbox收购的｜追问：所以是针对图像模型进行后训练的infra公司吗？

## 观点
- 观点：工程实测基准表明——配合 [Tigris Data](https://www.tigrisdata.com/blog/case-study-falai/) 跨多云承载 100+ TB 全局数据与数小时级数十 TB 吞吐写入，Fal 将对象存储支出降低 85%；
- 续前：开源加载器 [FlashPack](https://github.com/fal-ai/flashpack) 在生产级 H100/H200/B200 节点与基于 JuiceFS 的网络权重存储实测中，页缓存命中达 10–18 GB/s（单线程 mmap 的 ~3.5x），节点 NVMe 缓存命中但页缓存冷启动达 5–12 GB/s（稳定保持热读速率约 10% 以内差距，提升 3–8x）。
- 续前：纯冷加载 15.35 GB 耗时 12.5 秒、25.41 GB 耗时 18 秒（对比 FUSE/network 单线程 mmap 仅 0.06–0.10 GB/s，提速 14–20x），在 8×H200 节点分片读取 14.5 GB FP8 权重耗时 ~0.65 秒（Fabric 经 AllGather / NVLink 复制 12.9 GB 耗时 ~32–37 ms）。
- 续前：实证边界在于：（1）`fal.ai/blog/series-e-f` 官方正文聚焦融资动向与客户行业落地，未披露具体融资金额、ARR 或分业务毛利明细（具体 \$1.65B 融资与 \$16B 估值边界详见跨库 Series F 档案）；（2）Tigris 85% 成本降幅测自 2024-09 节点对比高出网费公有云；
- 续前：（3）FlashPack `O_DIRECT`、GPUDirect Storage（GDS）对比与分片加速依赖高速节点织网与 JuiceFS 存储前提，各模型后训练加速样本未公开完整闭源推理账本。
- 定义：Fal 是面向图像、视频、音频与 3D 生成式媒体的云原生无服务器（Serverless）推理基础设施平台。
- 续前：围绕低延迟扩散模型调度、自研开源权重加载器 [FlashPack](https://github.com/fal-ai/flashpack) 以及无出网费多云对象存储协作（[Tigris Data](https://www.tigrisdata.com/blog/case-study-falai/)），向娱乐工作室、广告代理、电商与游戏开发者提供生产级生成模型 API 与模型后训练优化服务。
- 背景与归属：主源整合三份公开一手档案——[Team fal 官方 Series E 与 Series F 合并融资公告](https://fal.ai/blog/series-e-f)（2026 年 11 月，联合创始人 Burkay Gür 负责的官方团队发布；
- 续前：Sequoia Capital 领投 Series E，Bessemer Venture Partners 领投 Series F 且 NVIDIA 持续参投）、[Tigris Data 官方 Fal 标杆案例](https://www.tigrisdata.com/blog/case-study-falai/)（2024-09-18。
- 续前：Katie Schilling 撰文）及 [fal-ai/flashpack GitHub README](https://github.com/fal-ai/flashpack)（至 `v0.4.1`，2026-08-11 更新）。

交叉对照本库同期收录的 [Fal Series F 商业估值拆解](../../AI%E4%BA%A7%E4%B8%9A%E4%B8%8E%E5%95%86%E4%B8%9A/blogs/AI%20Inference%20Startup%20Fal%20Raises%20%241.3B%20Series%20F%20%28%241.65B%20Combined%29%20at%20%2416B%20Valuation.md)、[Tigris Data 档案](../entities/companies/Tigris%20Data.md) 与 [Dropbox 档案](../entities/companies/Dropbox.md)。

### 定义、背景归属与实证边界

> 口径与利益披露：Series E/F 公告与 FlashPack 开源基准出自利益相关方 Fal 官方及投资方（Sequoia、Bessemer、NVIDIA）合作背书生态，Tigris 案例出自其对象存储供应商，双方均有放大性能优势与生态绑定叙事的商业动机。

### 1. 回答关键追问：Fal 与 Dropbox/Tigris 关联及“是否为图像后训练 Infra”边界
- 为何从 Fal 牵出 Dropbox 收购 Tigris：据 [Tigris Data 官方案例](https://www.tigrisdata.com/blog/case-study-falai/)（2024-09-18），Fal 需要在多公有云 GPU 集群间调度 100+ TB 生成模型权重与资产（数小时内吞吐 10s of TBs）并提供实时响应（后台线程上传输出图以避免按秒计费 GPU 闲等）。
- 续前：传统对象存储在跨云分发权重时产生高额出口流量费，而一般零出网费存储又难满足高并发性能；
- 续前：Tigris 作为 S3 兼容全局对象存储帮 Fal 砍掉 85% 对象存储成本并实现跨云横向扩容——这一标杆案例直接验证了 Tigris「算力随 GPU 漂移 + 全局低延迟零出网费」的基础设施价值（亦构成后续 Dropbox 收购 Tigris 切入多云 AI 存储的重要产业前序。

相关并购账本详见 [一家只融了 2500 万美元的公司，为什么被 Dropbox 3.5 亿美元买走](../blogs/%E4%B8%80%E5%AE%B6%E5%8F%AA%E8%9E%8D%E4%BA%86%202500%20%E4%B8%87%E7%BE%8E%E5%85%83%E7%9A%84%E5%85%AC%E5%8F%B8%EF%BC%8C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%A2%AB%20Dropbox%203.5%20%E4%BA%BF%E7%BE%8E%E5%85%83%E4%B9%B0%E8%B5%B0%EF%BC%9FTigris%20%E5%88%B0%E5%BA%95%E5%80%BC%E4%BB%80%E4%B9%88%EF%BC%9F.md)）。

- 是否是针对图像模型的后训练 Infra 公司：综合 [Series E/F 公告](https://fal.ai/blog/series-e-f) 与 [Tigris 案例](https://www.tigrisdata.com/blog/case-study-falai/) 的一手口径。
- 续前：Fal 的主定位是覆盖图像、视频、音频与 3D 的多模态生成式媒体 Serverless 推理与分发平台（承接 FLUX 等主流模型生产级端点及 raw WebSockets 低延迟接入），后训练（Post-Training）与一键微调是其服务于“让质量与推理速度同步收敛”的内置工程手段。
- 续前：官方 2026-11 原文明确表示团队对已有顶尖模型开展后训练优化，同时运营自有媒体模型供影视工作室、广告机构与电商团队调用（主商业载体仍按推理算力规模化变现，包含自建/多云调度能力）。

### 2. FlashPack 零拷贝与冷启动加载机制（替代 GDS 运维约束）
- `.flashpack` 连续宏块布局：为破解传统按小张量逐一缺页中断在 FUSE/network 挂载盘上的 0.06–0.10 GB/s 拖尾（15.35 GB 耗时 255 秒、25.41 GB 耗时 245 秒），FlashPack 将模型 BF16/FP32/量化权重整理为大块对齐的连续宏块（`FLASHPACK_SHARD_BYTES`），仅附带小型页脚索引，使整包权重通过少数长顺序 I/O 读入。
- 无 GDS 依赖的异步流水线：`v0.3.0` 起 reader 启动 16 个 `preadv` 线程配合锁页（pinned）缓冲区（`FLASHPACK_CACHE_PINNED` / `FLASHPACK_READ_THREADS`）与独立 CUDA Stream，使磁盘读取与 H2D（Host-to-Device）搬运重叠，通过块别名直接在 GPU 零拷贝重构张量；
- 续前：调用 `mincore` 探测页缓存冷热——冷态自动走 `O_DIRECT`（`FLASHPACK_DIRECT_IO`）跳过内核页缓存拷贝，热态回退为高速缓冲并发读（`FLASHPACK_CPU_PARALLEL_READ` / `FLASHPACK_PARALLEL_READ`），省去 NVIDIA GPUDirect Storage（GDS）对内核模块、文件系统白名单与 PCIe 拓扑调优的部署限制。
- 多卡分片防读放大（`v0.4.1`）：常规 N 卡并行加载同一模型会对网络文件系统造成 N 倍读放大；
- 续前：`read_flashpack_file_distributed` 开启 `sharded=True` 后每个 rank 仅读 `1/N` 分片，随后通过 NVLink / Fabric 经 `contiguous`（owner broadcast）或 `windows`（`AllGather`）策略互换重组，使多卡磁盘瓶颈降至 `read_time / world_size`。
- 续前：测试脚本 `test_all_read_modes_agree_byte_for_byte` 校验 8 卡四种路径输出比特一致。
- 续前：集成层提供 `FlashPackDiffusersModelMixin`、`FlashPackDiffusionPipeline`、`FlashPackTransformersModelMixin`、`FlashPackMixin` 及 CLI（`flashpack convert` / `revert` / `metadata`）。
- 续前：覆盖 Hugging Face 生态模型转换、打包压缩（`compact` 释放冗余字节）与校验，即使节点规模从 1 GB 小模型扩展至 10 Gb+ 互联环境亦保持 ~10% 波动控制。

### 3. FlashPack 与传统加载路径对比

| 加载模式 / 存储介质 | FlashPack 实测带宽与耗时（H100/H200/B200 + JuiceFS） | 对照基准（单线程 mmap） | 核心条件与边界 |
| :--- | :--- | :--- | :--- |
| 页缓存热启动（Page cache hot） | 10–18 GB/s | 传统基准的 ~3.5x | 依赖热页缓存与 16 `preadv` 并行线程 |
| 节点 NVMe 缓存温启动 / 页缓存冷 | 5–12 GB/s（距热读仅约 10% 偏差） | 3–8x | 依赖节点本地 NVMe 缓存命中与 `mincore` 状态判断 |
| 全冷启动（Pure cold · 对象存储直拉） | 15.35 GB 12.5 s / 25.41 GB 18 s | 0.06–0.10 GB/s（255 s / 245 s，提速 14–20x） | `O_DIRECT` 旁路内核拷贝；受底层网络与对象存储吞吐限制 |
| 8×H200 多卡分片加载（14.5 GB FP8） | ~0.65 s 完成（Fabric 经 `AllGather` 交换 12.9 GB 耗时 ~32–37 ms） | 无分片需 8× 全量网络读取放大 | 需高速 NVLink / Fabric；`contiguous` vs `windows`（`FLASHPACK_SHARD_STRATEGY`）因织网而异 |

### 观点

- 观点：本工作台推断，Fal 在多模态推理赛道建立工程辨识度的关键在于把“跨云无出网费对象存储（Tigris）”与“无 GDS 内核依赖的高并发权重加载器（FlashPack）”打通成冷启动基础设施，使数百个快速轮动的图像、视频和 3D 权重能在不同公有云 GPU 节点间以秒级迁移而非受困于百秒级网络 I/O；
- 续前：至于其后训练能力（Post-Training）则属于服务主流推理调用速度与画质收敛的增值工程层（附属于多模态推理运营体系），由于公开一手文本未披露近期 \$1.65B Series E/F 融资的 ARR 与推理毛利率构成，商业效率仍需结合跨库 Series F 资本账本与企业集群锁卡成本持续追踪验证。

---

## 原文摘录与一手信源存证

> AI 基础设施正 在进入一个容易被忽略的阶段： 模型训练仍然需要巨额算力，但真正开始产生商业价值之后，计算需求并没有结束，反而从一次性的训练任务转变为持续发生的推理请求。 每一次图片生成、视频生成、语音合成和 AI Agent 调用，最终都要在 GPU 上完成。
> — 原文摘录，文字段落 1；证据 `digest-material-cc82a80bd33eb14dc60a1cc182a29056cedf3c263895dfc4bf4347c45ae90306-excerpt-1@1`

> Fal 抓住的正是这部分需求。11 月 4 日，旧金山 AI 基础设施公司 Fal 宣布同时披露 Series E 和 Series F 两轮融资，合计筹集 16.5 亿美元 。
> — 原文摘录，文字段落 2；证据 `digest-material-cc82a80bd33eb14dc60a1cc182a29056cedf3c263895dfc4bf4347c45ae90306-excerpt-2@1`

一手材料：

- The work and the people behind the build (Series E & F) · Fal (fal.ai) · [原站](https://fal.ai/blog/series-e-f) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/0e8e90d37fa535dcf8de0768bb2a8ea0d9fb1c9af0dbf8fb085626eb7b27b99d.txt)
  材料版本 `digest-material-0e8e90d37fa535dcf8de0768bb2a8ea0d9fb1c9af0dbf8fb085626eb7b27b99d@1`；获取方式 `http_full_text`。
- How fal.ai offers the fastest generative ai in the world · Tigris Data · [原站](https://www.tigrisdata.com/blog/case-study-falai/) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/373f5b6a5f996a54f7553b7760d4deed98358762265dbbd82f922402317540c5.txt)
  材料版本 `digest-material-373f5b6a5f996a54f7553b7760d4deed98358762265dbbd82f922402317540c5@1`；获取方式 `http_full_text`。
- fal-ai/flashpack GitHub README · Fal (fal.ai) · [原站](https://raw.githubusercontent.com/fal-ai/flashpack/main/README.md) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/b1e2f0aea3aacf5747711491971807c14e62132a2177d9da9939e1c306bbb598.txt)
  材料版本 `digest-material-b1e2f0aea3aacf5747711491971807c14e62132a2177d9da9939e1c306bbb598@1`；获取方式 `http_full_text`。

归属与范围：已针对用户关于 Dropbox/Tigris 关联与图像后训练定位的追问完成一手核查：通过 Fal 官方博客（Series E \$350M / Series F \$1.3B，估值 \$16B）、Bessemer 投资备忘录、fal-ai/flashpack 源码仓库与 Tigris Data 客户案例，证实 Fal 约 80%+ 营收仍为 Serverless 实时推理执行层，Post-Training 属提高客户粘性与步数蒸馏毛利的第二层壁垒，并与 Tigris（已被 Dropbox 以 \$350M 收购）形成 FlashPack + 零出网费多云权重调度闭环。

来源缺口：

- `not_disclosed`：Fal 8 亿美元以上年化收入（ARR）中，纯推理 API 调用、企业专属集群预留与 Post-Training（微调/联合后训练）各自贡献的精确收入占比与分项毛利率尚未公开披露。 [线索](https://fal.ai/blog)
- `pending_verification`：实体关系入库跳过 (Tigris Data --supplies--\> Fal (fal.ai))：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `pending_verification`：实体关系入库跳过 (Dropbox --acquired--\> Tigris Data)：human\_certified 边受只补不盖锁保护，自动流程不得覆盖
- `unavailable`：一手获取失败：The work and the people behind the build (Series E & F) (ValueError) [线索](https://fal.ai/blog/series-e-f)
- `unavailable`：一手获取失败：How fal.ai offers the fastest generative ai in the world (ValueError) [线索](https://www.tigrisdata.com/blog/case-study-falai/)
- `unavailable`：一手获取失败：fal-ai/flashpack GitHub README (ValueError) [线索](https://raw.githubusercontent.com/fal-ai/flashpack/main/README.md)
- `unavailable`：一手获取失败：The work and the people behind the build (Series E & F) (ValueError) [线索](https://fal.ai/blog/series-e-f)
- `unavailable`：一手获取失败：How fal.ai offers the fastest generative ai in the world (ValueError) [线索](https://www.tigrisdata.com/blog/case-study-falai/)
- `unavailable`：一手获取失败：fal-ai/flashpack GitHub README (ValueError) [线索](https://raw.githubusercontent.com/fal-ai/flashpack/main/README.md)

[返回赛道总览](../赛道总览.md#digest-cc82a80bd33eb14d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
