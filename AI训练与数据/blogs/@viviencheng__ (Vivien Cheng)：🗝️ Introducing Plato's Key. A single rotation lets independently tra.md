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
- 观点：==Plato's Key 表明不同家族基础模型在事实回忆功能层（22%–38% 深度）共享约 256 维统一几何，仅靠闭式正交旋转加全局缩==放即可跨模型互换查找键并唤醒 18% 暗记忆，外部复现界定其为指向受体自身权重的「高精度指针」。
- 定义：Stanford Hazy Research（2026-11-25）发布的免训练跨模型表征对齐实证，以正交普罗克鲁斯验证 PRH。
- 背景与归属：学术基础研究，无商业赞助；名称源于柏拉图表征假说（PRH），与 RL 初创公司 Plato 无关；未公开 arXiv 全文与代码。

## 闭式正交旋转机制（Extract → Map → Swap）
Stanford Hazy Research 团队（Vivien Cheng、Catherine Deng、Cloris Cheng、Divya Nori、Francois Chaubard、Hermann Kumbong、Iddah Mlauzi、Jerry Liu、Jon Saad-Falcon、Junmiao Hu、Chris Ré 等）覆盖 8 家族 12 个基础模型（1.5B–27B，含 Llama/Mistral/Falcon/Granite/DeepSeek/GLM/Qwen/Gemma），在 20 个模型对与 8,800 条实体—属性事实（16 种关系，如 capitals、authors 等）上验证免训练迁移，流程为 Extract → Map → Swap：

1. Extract：从供体（donor）与受体（recipient）提取主题词最后 token 隐藏状态，验证集选最优交换层 $l_A$ 与 $l_B$。
2. Map：仅用 <5,000 条共享事实经薄 SVD 最小化 Frobenius 范数误差，求闭式正交旋转 $R = U V^T$ 与全局缩放 $s = \|\tilde{Z}_B\|_F / \|\tilde{Z}_A\|_F$，按 $z^B = \mu_B + sR(z_A - \mu_A)$ 映射。
3. Swap：将 donor 在「France」处的隐藏状态旋转缩放后替换 recipient 在「Germany」处的隐藏状态，驱动输出从「Berlin」翻转为「Paris」。

## 几何与功能错位、低维压缩与暗记忆唤醒
| 实验条件与对照 | 核心指标 | 机制结论 |
| --- | --- | --- |
| 闭式正交旋转（22%–38% 层） | 中位 Accuracy 41%（IQR 34%–46%，随机 <=2.2%） | 保留单模型自交换（55%）的 73% 效能（跨家族 75% vs 同家族 69%） |
| 无配对 Wasserstein Procrustes | 达配对正交旋转准确率的 87% | 无逐条配对仍可恢复主体跨模型共享几何 |
| mKNN 几何峰值选层（前 5% 深度） | 迁移准确率骤降至 4.5% | 浅层几何最相似，因果检索功能实位于 22%–38% 中层 |
| 岭回归/白化/Hebbian/训练 MLP | 仅在 7% 比较中显著胜出 | 保持受体原有尺度分布比非线性拟合更关键 |
| PCA 压缩与三模型链式旋转 | 256 维留 74%、512 维达 87%；A → B → C 留 99% | 事实键集中于约 256 维子空间且链式复合近乎无损 |
| 旋转供体键唤醒暗记忆 | 免微调唤醒 18%（267/1,463，控制组 <=1.1%） | 无权重更新即可触发受体沉睡知识 |

## 指针边界与外部复现分化
两项发布后独立实验划清了机制边界：2026-12 AIXplore 在 1.5B–4B 模型对测试旋转重建 KV cache 传递私有虚构信息仅得 0%–29% 准确率（读文本 >90%），印证 Plato's Key 属于指向受体自身权重的索引指针，与通用 Neuralese 通信有别；同期 arXiv 复现显示只读安全探针跨模型迁移可保 95%–99% AUROC，但前向写回高度依赖层深与任务。

## 交叉核查与口径边界
本工作台核查确认三项边界：其一，尚未公开 arXiv 原文与代码，20 个模型对分对明细及选层敏感度暂缺审计依据；其二，原实验限于 1.5B–27B 基础模型与单跳事实，未覆盖后训练推理模型与多跳推理；其三，AIXplore 与 arXiv 复现均提示前向写回高度依赖层深与任务。本工作台推断，该机制现阶段适用于跨模型可解释性探针与暗记忆诊断，距无损隐态通信仍有机制鸿沟。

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
