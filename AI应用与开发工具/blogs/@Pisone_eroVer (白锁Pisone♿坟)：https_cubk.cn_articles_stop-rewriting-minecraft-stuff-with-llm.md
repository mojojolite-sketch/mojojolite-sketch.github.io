---
title: "@Pisone_eroVer (白锁Pisone♿坟)：https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm"
type: blog_digest
sector: "AI应用与开发工具"
source: "cubk.cn · CoreSwap & Horizon 开源代码库"
published_at: "2026-12-09"
raw_sha256: "831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f"
material_version: "digest-material-831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f@1"
origin_url: "https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm"
trigger_source: "X (@Pisone_eroVer)"
trigger_url: "https://x.com/Pisone_eroVer/status/2130544551471513781"
user_comments: "这个好好笑，多拉取一些相关讨论的前言后语"
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
topic_confidence: 0.7726
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "verification_gate", "pattern_id": "deterministic_ci_test_gate", "system": "Horizon", "entity": "Horizon (horizon-rust)", "mechanism": "使用 Claude 辅助生成代码并通过针对 Minecraft 26.3 原版的自动化差分测试集（differential test harnesses）校验世界生成、红石与实体行为一致性", "metric_or_tradeoff": "在 GitHub 获 11,938 stars 并宣称较 Java+Sodium 帧率高 38%、启动快 3.5 倍，但社区实测与生态边界显示其在 Java Mod（.jar）生态兼容性与特定实时场景下存在局限", "source_url": "https://github.com/horizon-rust/horizon"}, {"layer_id": "state_lineage", "pattern_id": "deterministic_ontology_boundary", "system": "CoreSwap", "entity": "unknowbug", "mechanism": "保留 Java Fabric Mod 上层生态，将地形噪声与地表规则通过 JNI 桥接下沉至 C++/Rust 原生动态库（worldgen.dll），并在 Rust 迁移后引入构建期密度函数转译作为一致性预言机", "metric_or_tradeoff": "v1.0.28 实测 16,129 区块生成耗时由 190 秒降至 151 秒（1.26 倍），远低于早期宣传的 10-20 倍，且伴随大块 int[][] 跨 JNI 拷贝、磁盘 JSON 序列化及 Mod 自定义维度兼容缺陷", "source_url": "https://github.com/unknowbug/CoreSwap"}]
---

<a id="digest-831d8f7a00587d5e"></a>
# @Pisone\_eroVer (白锁Pisone♿坟)：https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm

2026-12-09 · cubk.cn · CoreSwap & Horizon 开源代码库 · 有来源缺口

[本地原件归档](../../../raw/831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f) · 固定材料版本 `digest-material-831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f@1` · [一手原站](https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm) · [触发线索（X (@Pisone\_eroVer)）](https://x.com/Pisone_eroVer/status/2130544551471513781)

> [!IMPORTANT]
> 用户关注点（TG）：这个好好笑，多拉取一些相关讨论的前言后语

## 针对性追查与回应

### 核心定义、背景归属与实证边界

- ==核心定义==：一篇围绕 2026 年下半年 Minecraft 社区「用大模型将 Java 模块或完整客户端重写为 C++/Rust」风潮的毒舌技术长文，以 CoreSwap（区块生成原生重写 Mod）与 Horizon（Minecraft 26.3 纯 Rust 重写版）为靶子，剖析「唯语言论」性能迷信、跨边界序列化反模式与 JVM 即时编译（JIT）在碎片化游戏逻辑中的结构性优势。
- 背景与归属：原文由独立开发者与逆向工程师 cubk（GitHub @cubk1）于 2026-11-27 发布于个人站点 cubk.cn（阅读量 2,525 次），经开发者 tuxzz 指正 C/Fortran 示例后于文中增补勘误；2026-12-09 由 @Pisone_eroVer 在 X 平台截图转发后走红（单条推文 237,847 次浏览、1,321 次点赞、110 次转发、544 次收藏）。文章点名解剖的两个开源项目分别为 unknowbug 维护的 CoreSwap（GitHub 28 stars）与 Ludovic Marie 发起的 Horizon（horizon-rust/horizon，GitHub 11,938 stars）。
- 核心实证与边界：核查一手仓库可知，CoreSwap 早期在 B 站宣发声称「C++ 重写带来 10-20 倍性能提升」，而其 2026-08-30 改写为 Rust 后的 v1.0.28 README 实测显示，在 16,129 个区块全量预生成测试中耗时由原版 Java 的 190 秒降至 151 秒（约 1.26 倍），4,225 区块由 47-50 秒降至 36-38 秒（约 1.3 倍）；Horizon 官方宣称在 Ryzen 7 9800X3D 与 RTX 5080 环境下比 Java + Sodium + Lithium + FerriteCore 组合高出 38% 帧率、启动快 3.5 倍，但 cubk 在「天坑乱斗」挂机场景下的实测图显示 Horizon（Vulkan）帧率低于 Fabric 26.3 + Sodium JIT（Vulkan）。当前 X 原推下的 56 条回复与 24 条引用帖及 B 站早期视频受平台登录与媒体流限制未能抓取全文，已在缺口中标注 unavailable。

<!-- primary-visual-gallery:begin -->
![原站图表 · alt text](assets/auto_web_831d8f7a_fig1.webp)
![原站图表 · alt text](assets/auto_web_831d8f7a_fig2.webp)
![原站图表 · alt text](assets/auto_web_831d8f7a_fig3.webp)
![原站图表 · alt text](assets/auto_web_831d8f7a_fig4.webp)
![原站图表 · alt text](assets/auto_web_831d8f7a_fig5.webp)
![原站图表 · alt text](assets/auto_web_831d8f7a_fig6.webp)
<!-- primary-visual-gallery:end -->

### 一、事件前言后语：从 CoreSwap 炒作到 Horizon 走红的重写链条

这场争论跨越了 2026 年 8 月至 12 月的四个关键节点，把「AI 辅助编程降低重写门槛」与「遗留大生态的性能现实」推到了同一张台面上：

1. 2026-08-04，开发者 unknowbug 创建 GitHub 仓库 CoreSwap，最初在 B 站以视频形式宣传「把 Minecraft 区块生成用 C++ 重写，逐位一致 + 10-20 倍性能」，并列出对比表格点名 Paper「还是 Java、治标不治本」、Cuberite「Mod 生态全灭」、基岩版「吃版本漂移」，试图主打「保留 Java Mod 生态 + 底层 Native 替换」。
2. 2026-08-30，CoreSwap 宣布将核心由 C++ 全面重写为 Rust（合并为单一 worldgen.dll），至 2026-09-11 的 v1.0.28 版本，其官方 README 中的实测加速比已从最初宣传的 10-20 倍回落到约 1.26-1.3 倍。
3. 2026-10-03，Ludovic Marie（@ludovic111）创立 horizon-rust/horizon（官网 playhorizon.dev），使用大量 Claude 协同会话与自动化差分测试从零用 Rust 重写 Minecraft 26.3，迅速积累 11,938 个 GitHub Stars，并在 Reddit 与 Medium 引发「Claude 驱动原生引擎替代 Java 版」的热议。
4. 2026-11-27，cubk 在 cubk.cn 发表《别他妈使用 Rust 重写 Minecraft 的东西了》，将 CoreSwap 与 Horizon 并称为 2026 年社区的「别样大炼钢」；随后根据 tuxzz 反馈修正了 C 与 Fortran 基准示例的归因表述；2026-12-09 经 @Pisone_eroVer 转发至中文 X 圈层后二次破圈。

### 二、笑点拆解与一线仓库实证：Vibe Coding 的架构荒诞处

推文与原文之所以在中文开发者圈层引发集中笑声，核心在于作者把高情绪密度的吐槽直接锚定在了可核验的仓库目录、IPC 设计与公开 Issue 记录上：

- 机翻目录名与 Issue 对线名场面：原文贴出的目录树出现「抓哇-核心」「源/主要/抓哇/外挂」「操逼逼桥」「读我。妈的」等诡异译名，实为浏览器整页机翻 java-core、src/main/java/plugin、cpp-bridge 与 README.md 的结果（CoreSwap 仓库顶层至今保留 java-core 与 worldgen-core 目录）。这一细节甚至在 CoreSwap 自家 GitHub Issues 里留下了公开续集：用户 HelloMoon-1 曾开出 Issue #15 吐槽维护者 ID「unknowbug」存在拼写错误，随后又开出 Issue #19 调侃维护者用老电脑配 Edge 浏览器机翻并借助豆包 AI 回复后气急败坏将 Issue #15 关闭；另有 Issue #20 标题直接写作「你的脑子存在 bug」。
- 同进程内的「传话太监」式 JSON 磁盘通信：cubk 指出，加速区块生成的 Mod 与 Minecraft 本就运行在同一个 JVM 进程中，可以直接通过 JNI 调用传递内存对象或原生数组；但 CoreSwap 早期代码选择把地形数据、世界高度甚至全部方块映射（blocks.json）序列化为磁盘 JSON 文件再交给 Native 层解析，并在热路径上通过 JNI 频繁搬运 3-10 MB 量级的 int[][] 二维数组，形成「同进程内先写盘序列化再跨边界反序列化」的荒诞瓶颈。
- 真实世界的兼容裂口与静默失效：核查 CoreSwap 仓库近期公开的 Issues 可见大量真实生态裂缝，例如 Issue #25（生产环境 feedBeardifier 反射获取 pieceIterator 失败导致结构地形塑形静默缺失）、Issue #24（跳过自定义维度 surface_rule 导致其他 Mod 的自定义维度变成裸石）、Issue #18（每个区块生成无条件向 STDOUT 打印日志刷屏并拖慢热路径）、Issue #17（早期版本下界区块缺少层状结构）以及 Issue #16（1.0.18 版本 msvcp140.dll 空指针触发 JVM 原生崩溃）。这些现场缺陷印证了原文对「AI 为了冒烟测试堆砌补丁、忽视跨 Mod 边界」的批评。
- Horizon 的「空城基准」困境：相比 CoreSwap 的局部替换，Horizon 选择彻底抛弃 JVM 并自建 Rust Mod API，导致现有海量 Java .jar 生态（Forge / Fabric 整合包）无法直接运行。cubk 由此质疑其测试场景的有效性：在剔除整合包与 Mod 生态后，只剩原版挂机对比，而在其展示的「天坑乱斗」56 秒时序采样图中，Horizon（Vulkan）全程帧率曲线落后于 Fabric 26.3 + Sodium JIT（Vulkan）。

### 三、多方争论与勘误：JIT 与 AOT 之争、生态壁垒与 AI 编程边界

围绕这次事件，支持重写派、JVM 优化派与工程观察者形成了三组针锋相对的论点，同时包含一处作者公开接受的技术勘误：

- 正方（Horizon 团队与支持重写派，源自 GitHub README 与 Reddit 讨论）：Horizon 支持者认为重写具备独立工程价值，包括摆脱 JVM 内存开销与 GC 停顿、基于 Vulkan/wgpu 实现高达 1,024 区块的远景地形渲染、多端启动速度提升 3.5 倍，以及依靠数百套自动化差分测试与 Claude 大规模并发提交，快速逼近原版 26.3 的世界生成、红石与实体行为一致率。
- 反方（cubk 与传统 Mod 工程派）：主张编程语言只决定「能力上限」（如调用 LWJGL、OpenAL 等系统原生接口确实需要 Native），决定不了「运行下限」。在 Minecraft 这类充斥大量细碎动态路径的场景中，Java HotSpot 虚拟机凭借运行时 Profiling 与 JIT 编译，无需手写 PGO 就能将热点代码编译为高效机器码；反观缺乏整体架构约束的 LLM 生成 Rust/C++ 代码，不仅未必能击败 JIT 充分预热后的 Sodium + Lithium 栈，一旦脱离原有 Mod 生态就会沦为无场景的演示品。
- 公开勘误（tuxzz 对 Benj Dicken 基准图的指正）：cubk 初版文章曾引用 Benj Dicken（@BenjDicken）发布的 Levenshtein Distance 语言天梯图，误用「Fortran 跑赢 C」来类比编译器优化差异。经开发者 tuxzz 指正并补充 Roope Kangas 2025-02-16 博文溯源后，cubk 在正文顶部增补勘误，明确 Fortran 在该测试中获胜的原因是实现中存储了更少字符，随即把核心论点收敛至「Minecraft 碎片化热路径中 JIT 相对无 PGO AOT 的工程优势」。

### 四、横向对比

![机制横向对比：Java 原版 + Fabric / Sodium / Lithi… vs CoreSwap (unknowbug/CoreSwap) vs Horizon…](assets/auto_831d8f7a_matrix.svg)

| 维度 | Java 原版 + Fabric / Sodium / Lithium | CoreSwap (unknowbug/CoreSwap) | Horizon (horizon-rust/horizon) |
|---|---|---|---|
| 架构路线 | JVM + JIT 运行时优化 + 局部图形/算法替换 | Java 上层 + JNI 桥接 C++/Rust 原生世界生成 | 纯 Rust 从零重写客户端与服务端（Vulkan/wgpu） |
| AI 参与形态 | 传统社区长期人工迭代优化 | 高频 AI 辅助补丁，早期含大量序列化/JNI 胶水代码 | Ludovic Marie 主导，数千次提交由 Claude 协同生成 |
| 实测/宣称表现 | 基准高帧率生态底座（Fabric 26.3 + Sodium 实测高于 Horizon 天坑乱斗曲线） | 早期宣传 10-20 倍，v1.0.28 README 实测全区块生成约 1.26-1.3 倍 | 官方宣称帧率高出 Sodium 组合 38%、启动快 3.5 倍；cubk 实测不敌 Sodium JIT |
| Mod 生态兼容 | 完整兼容现有 Java .jar 模组与整合包 | 保留 Java 层但频发反射失效与自定义维度破损 | 不兼容 Java .jar Mod，需使用独立 Rust Mod API |
| 暴露的核心痛点 | 内存占用较高、原生平台能力依赖 LWJGL | 磁盘 JSON 传参、MB 级 int[][] 跨 JNI 拷贝、崩溃/兼容 Issue 多 | 脱离既有大型整合包生态，重投入复刻原版长尾行为 |

### 核心观点

- ==观点==：cubk 与本工作台核查认为，当大语言模型把「跨语言重写代码」的边际生成成本压至接近零时，工程瓶颈会从语法翻译转移到运行时内存模型、跨边界序列化税与存量生态兼容性上；在 Minecraft 这类由十年期 Java Mod 生态与 HotSpot JIT 共同定义的复杂系统中，脱离核心生态盲目用 LLM 批产 Rust/C++ 重写，往往只能把原本可由 JIT 内联优化的逻辑换成高维护成本的胶水代码，而难以带来真实用户体验的量级跃迁。

---

## 原文摘录与一手信源存证

> @Pisone\_eroVer (白锁Pisone♿坟)：https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm 白锁Pisone♿坟 (@Pisone\_eroVer) 2026-12-09T14:06:19+08:00 X (Twitter)  【作者简介 @Pisone\_eroVer (白锁Pisone♿坟)】：绘画账户：
> — 原文摘录，文字段落 1；证据 `digest-material-831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f-excerpt-1@1`

> (Twitter)  【作者简介 @Pisone\_eroVer (白锁Pisone♿坟)】：绘画账户： @PisoneDimension，长期接稿中 最好的宝宝： @innerleiyun  一只猫，乐天派，是无可救药的混乱善良。 /furry/beatsgame/CGdrawing/🏳️‍🌈-G Chinese/English
> — 原文摘录，文字段落 2；证据 `digest-material-831d8f7a00587d5e4572cb41835191e01ef7a1badf8e1ff236417a972f8a702f-excerpt-2@1`

一手材料：

- 别他妈使用 Rust 重写 Minecraft 的东西了 · cubk · [原站](https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm) · [主体档案：cubk](../entities/people/cubk.md) · [本地原件](../../../raw/c2b29abaef2c0551ce32cc9915a0e63a373aa8af9f67f8ba9a883a8dca5d331e)
  材料版本 `digest-material-c2b29abaef2c0551ce32cc9915a0e63a373aa8af9f67f8ba9a883a8dca5d331e@2`；获取方式 `http_full_text`。
  > 在公园 2026 年，由于狗屁通 6，无损音频 5.5之类的高端溜溜梅释放，当个创世神社区里突然爆发了一场烈度堪比大炼钢的别样的 Native 重写大战，首先登场的就是 CoreSwap 使用 native 重写了区块生成就发视频炒作自己做了最伟大的优化 Mod、然后就是 Horizon 使用 Rust 重写了 26.3 更是将这个别样的大炼钢行动推到了一个崭新的高度，进行了编程史上比较少有的，丑角表演。 — 原文提取
  > 说起为什么要重写，这些傻小子大概会说啊，C还有Rust这个速度暴打你这个老Java啊，然后马上亮出一张编程语言天梯图来给自己的言论站台。然后看着一众 Native 语言领先了 Java 一大截然后开始高潮。 — 原文提取
- CoreSwap: We took the 'Java' out of Minecraft Java Edition · unknowbug · [原站](https://github.com/unknowbug/CoreSwap) · [主体档案：unknowbug](../entities/people/unknowbug.md) · [本地原件](../../../raw/c2c3af880eec343bd015e5aedeef1c5ddf5ce79fa35f03324f9133deafa1c304)
  材料版本 `digest-material-c2c3af880eec343bd015e5aedeef1c5ddf5ce79fa35f03324f9133deafa1c304@2`；获取方式 `http_full_text`。
  > We took the 'Java' out of Minecraft Java Edition. Same mods. Same worlds. Different FPS. — 原文提取
  > Rewrite Minecraft Java Edition's performance-critical cores — world generation (and eventually entity AI / pathfinding) — in native code, while keeping the full Java mod ecosystem intact. — 原文提取
- Horizon: Minecraft 26.3 rewritten in Rust · Horizon Team · [原站](https://github.com/horizon-rust/horizon) · [主体档案：Horizon Team](../entities/companies/Horizon%20Team.md) · [本地原件](../../../raw/efe009e2ab89c2a8cbda998d3151576eea4c61dea0ccab5f96157b90aae1d220)
  材料版本 `digest-material-efe009e2ab89c2a8cbda998d3151576eea4c61dea0ccab5f96157b90aae1d220@2`；获取方式 `http_full_text`。
  > You need your own copy of Minecraft: Java Edition. — 原文提取
  > \*Against Java Edition with Sodium, Lithium, FerriteCore and ImmediatelyFast on a Ryzen 7 9800X3D with an RTX 5080. More computers on the benchmarks page. — 原文提取

归属与范围：已取回 @Pisone\_eroVer 原推与配图、cubk.cn 一手原文全文、unknowbug/CoreSwap 与 horizon-rust/horizon 一手仓库 README/目录树/Issues 及 tuxzz 勘误引用的 Benj Dicken / Roope Kangas 基准溯源。X 评论区回复与 B 站视频原片受平台限制登记 unavailable。

来源缺口：

- `unavailable`：X 推文（Pisone\_eroVer/status/2130544551471513781）评论区 56 条回复与 24 条引用帖受 X 登录墙限制无法直接抓取全文。 [线索](https://x.com/Pisone_eroVer/status/2130544551471513781)
- `unavailable`：CoreSwap 早期 B 站宣发视频原片与 cubk.cn 页面下挂 GitHub Discussions 评论区受动态登录与媒体流限制未能取回正文。 [线索](https://cubk.cn/articles/stop-rewriting-minecraft-stuff-with-llm)
- `unverified_claim`：实体关系入库跳过 (Ludovic Marie --founded--\> Horizon (horizon-rust))：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）

[返回赛道总览](../赛道总览.md#digest-831d8f7a00587d5e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
