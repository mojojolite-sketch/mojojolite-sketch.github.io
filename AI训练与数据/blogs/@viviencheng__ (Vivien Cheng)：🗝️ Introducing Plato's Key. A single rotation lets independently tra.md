---
title: "Plato's Key（Stanford Hazy Research）：免训练正交旋转跨模型对齐事实查找键与暗记忆唤醒"
type: blog_digest
sector: "AI训练与数据"
source: "Hazy Research"
published_at: "2026-11-26"
raw_sha256: "39cac0d928bcb42fbc05a7d90e597e1a0d7326424609bb3756c141fdb7d790e6"
material_version: "digest-material-39cac0d928bcb42fbc05a7d90e597e1a0d7326424609bb3756c141fdb7d790e6@1"
origin_url: "https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key"
trigger_source: "X (@viviencheng__)"
trigger_url: "https://x.com/viviencheng__/status/2125631050319831474"
trigger_title: "@viviencheng__ (Vivien Cheng)：🗝️ Introducing Plato's Key. A single rotation lets independently tra"
user_comments: "这是啥"
status: "processed_with_gaps"
primary_topic: "架构、表征与缩放定律"
topic_confidence: 0.8914
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
---

<a id="digest-39cac0d928bcb42f"></a>
# Plato's Key（Stanford Hazy Research）：免训练正交旋转跨模型对齐事实查找键与暗记忆唤醒

2026-11-26 · Hazy Research · 有来源缺口

[本地原件归档](../../../raw/39cac0d928bcb42fbc05a7d90e597e1a0d7326424609bb3756c141fdb7d790e6) · 固定材料版本 `digest-material-39cac0d928bcb42fbc05a7d90e597e1a0d7326424609bb3756c141fdb7d790e6@1` · [一手原站](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) · [触发线索（X (@viviencheng\_\_)）](https://x.com/viviencheng__/status/2125631050319831474)

> [!IMPORTANT]
> 用户关注点（TG）：这是啥

## 观点

- 观点：Plato's Key 证明不同家族基础模型在事实回忆功能层（22%–38% 深度）共享约 256 维统一几何结构，仅靠闭式正交旋转与单一全局缩放即可跨模型互换事实查找键并唤醒 18% 暗记忆，但独立复现证实其属「高精度指针」而非通用未见信息传输。
- 定义：Stanford Hazy Research（Vivien Cheng、Catherine Deng、Cloris Cheng、Divya Nori、Francois Chaubard、Hermann Kumbong、Iddah Mlauzi、Jerry Liu、Jon Saad-Falcon、Junmiao Hu、Chris Ré 等，2026-11-25）发布的免训练跨模型表征对齐实证，以正交普罗克鲁斯验证 PRH。
- 背景与归属：学术基础研究，无商业赞助绑定；名称源于柏拉图表征假说（PRH），与 RL 初创公司 Plato 无关；未同步公开 arXiv 全文与代码。

## 闭式正交旋转机制与几何/功能错位

在 8 家族 12 个基础模型（1.5B–27B，覆盖 Llama/Mistral/Falcon/Granite/DeepSeek/GLM/Qwen/Gemma）组成的 20 个模型对与 8,800 条事实（如 Germany 首都类实体—属性查询）中，仅用 <5,000 条共享事实经薄 SVD 最小化 Frobenius 范数误差求正交矩阵 R 与全局范数缩放因子 s（$z^B = \mu_B + sR(z_A - \mu_A)$），替换受体模型主题词最后 token 隐藏状态即可驱动输出翻转：

- 功能保留与尺度关键性：中位迁移 Accuracy 达 41%（IQR 范围 34%–46%，随机控制组 <=2.2%），保留单模型自交换（55%）的 73% 效能（跨家族 75% vs 同家族 69%）；无配对 Wasserstein Procrustes 亦达配对准确率的 87%。更复杂的岭回归、白化旋转、Hebbian 风格关联调整或训练 MLP 仅在 7% 比较中显著胜出，表明保持受体原有尺度分布比非线性拟合更关键。
- mKNN 选层失效、链式无损与暗记忆：mKNN 几何相似度峰值在模型前 5% 深度，若据此选层迁移准确率骤降至 4.5%（功能层实位于 22%–38%）。三模型链式旋转（A → B → C）保留直接旋转的 99% 中位准确率；压缩至 256 个主成分仍保留 74%（512 维达 87%）；旋转供体键还可免微调唤醒受体 18%（267/1,463）的暗记忆（控制组 <=1.1%）。

## 交叉核查与口径边界

本工作台核查了两项发布后独立实验：其一，2026-12 AIXplore 在 1.5B–4B 模型对测试通过旋转重建 KV cache 传递私有虚构信息仅得 0%–29% 准确率（读文本 >90%），印证 Plato's Key 本质是指向受体自身权重的指针，不等同于通用 Neuralese 通信；其二，同期 arXiv 复现显示只读安全探针跨模型迁移可保 95%–99% AUROC，但前向写回高度依赖层深与任务。另原实验限于 1.5B–27B 基础模型与单跳事实，尚未覆盖后训练推理模型。

---

## 原文摘录与一手信源存证

> A single rotation lets independently trained LLMs use each other’s representations as their own.
> — 原文摘录，文字段落 1；证据 `digest-material-39cac0d928bcb42fbc05a7d90e597e1a0d7326424609bb3756c141fdb7d790e6-excerpt-1@2`

一手材料：

- Plato's Key · Hazy Research · [原站](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key) · [主体档案：Hazy Research](../entities/labs/Hazy%20Research.md) / [主体档案：Vivien Cheng (@viviencheng\_\_)](../entities/people/Vivien%20Cheng%20%28%40viviencheng__%29.md) · [本地原件](../../../raw/ae0c1a36f43c03d6d1d541c9c38034d5b5ba7bc173ec70e032f202cbe41bcb3c)
  材料版本 `digest-material-ae0c1a36f43c03d6d1d541c9c38034d5b5ba7bc173ec70e032f202cbe41bcb3c@1`；获取方式 `http_full_text`。
  > toward a shared representation of reality. Prior work shows that separately trained models learn geometrically similar representations, but similar does not mean interchangeable. — 原文提取
  > Yes, and the map is surprisingly simple. A rotation and one global scale, fit in closed form, let one LLM use another’s representations. — 原文提取

归属与范围：已穿透定位到上游一手原文（Stanford Hazy Research 实验室于 2026-11-25 发布的博客《Plato's Key》，作者 Vivien Cheng、Jerry Liu、Morris Yau、Chris Ré），完整提取公式、模型清单、20 个模型对的消融数据、链式旋转、PCA 压缩及暗记忆唤醒结果；并通过外部检索补充核查了同期第三方复现边界（如探针迁移与私有信息传递局限）及未开源代码/论文的披露缺口。

来源缺口：

- `not_disclosed`：截至 2026 年 11 月底研究发布时，Hazy Research 仅以官方技术博客形式公开成果，未同步发布配套的 arXiv 完整技术报告、开源复现代码仓库以及 20 个模型对逐对的原始评测数据明细。 [线索](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key)
- `not_disclosed`：当前实验仅涵盖 1.5B–27B 参数规模的基础预训练模型（base LLMs）与单跳事实回忆任务；经过指令微调或强化学习后训练（post-trained）的模型、更大规模前沿模型、多跳推理任务及多模态表征迁移效果尚未在该文中披露实测数据。 [线索](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key)

[返回赛道总览](../赛道总览.md#digest-39cac0d928bcb42f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
