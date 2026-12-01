# Max Simchowitz

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：卡内基梅隆大学助理教授，控制理论与决策学习共同导师。
- 关联账号与官方入口：
  - arXiv（Max Simchowitz）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Simchowitz%2C+Max) · 登记对象 `digest-publisher-40a97c4f933a9a84637fff96` — 卡内基梅隆大学助理教授，控制理论与决策学习共同导师。

<!-- curated-profile:begin -->
## 背景与核心定位
- 学术职务与研究方向：美国卡内基梅隆大学（Carnegie Mellon University, CMU）助理教授（机器学习与机器人学方向），长期担任控制理论与决策学习领域共同导师，研究涵盖统计学习理论、系统辨识、鲁棒控制及生成式机器人策略的理论与实证评估。
- 近期合作研究成果：与斯坦福大学 REALab（Zhanyi Sun、Shuran Song 团队）合作发表论文《arXiv:2611.01565》（项目页 zhanyisun.github.io/robot-policy-learning-dynamics/），系统揭示扩散策略（Diffusion Policies）与 VLA 模型在监督预训练阶段验证损失下降但微调泛化表现滞后的机理。
- 核心方法贡献：提出基于动作误差分布与闭环 pass@k（coverage–reliability tradeoff）的预训练评估新指标，并结合 JointAug 联合生成增强与 OGPO/DICE-RL 后训练在真机 Push-T 任务上显著提升微调成功率。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Carnegie Mellon University (CMU)](../labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · 任职 / 隶属 · Assistant Professor（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [斯坦福宋舒然团队提出机器人预训练评估新指标：用动作误差分布选模型｜只看验证损失，可能错过更好的微调起点](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%E5%AE%8B%E8%88%92%E7%84%B6%E5%9B%A2%E9%98%9F%E6%8F%90%E5%87%BA%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%A2%84%E8%AE%AD%E7%BB%83%E8%AF%84%E4%BC%B0%E6%96%B0%E6%8C%87%E6%A0%87%EF%BC%9A%E7%94%A8%E5%8A%A8%E4%BD%9C%E8%AF%AF%E5%B7%AE%E5%88%86%E5%B8%83%E9%80%89%E6%A8%A1%E5%9E%8B%EF%BD%9C%E5%8F%AA%E7%9C%8B%E9%AA%8C%E8%AF%81%E6%8D%9F%E5%A4%B1%EF%BC%8C%E5%8F%AF%E8%83%BD%E9%94%99%E8%BF%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E5%BE%AE%E8%B0%83%E8%B5%B7%E7%82%B9.md)

2026-11-04 · 来源：Stanford REAL Lab · CMU (arXiv:2611.01565) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%E5%AE%8B%E8%88%92%E7%84%B6%E5%9B%A2%E9%98%9F%E6%8F%90%E5%87%BA%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%A2%84%E8%AE%AD%E7%BB%83%E8%AF%84%E4%BC%B0%E6%96%B0%E6%8C%87%E6%A0%87%EF%BC%9A%E7%94%A8%E5%8A%A8%E4%BD%9C%E8%AF%AF%E5%B7%AE%E5%88%86%E5%B8%83%E9%80%89%E6%A8%A1%E5%9E%8B%EF%BD%9C%E5%8F%AA%E7%9C%8B%E9%AA%8C%E8%AF%81%E6%8D%9F%E5%A4%B1%EF%BC%8C%E5%8F%AF%E8%83%BD%E9%94%99%E8%BF%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E5%BE%AE%E8%B0%83%E8%B5%B7%E7%82%B9.md) · [微信原件](../../../../raw/e3e9faee5c86f07939d2715d0e8f13c5cd54c0620274e4fc2c8784292f40c66c) · 固定版本 `digest-material-e3e9faee5c86f07939d2715d0e8f13c5cd54c0620274e4fc2c8784292f40c66c@1`

> 斯坦福大学宋舒然（Shuran Song）团队与卡内基梅隆大学的研究者发现，只看验证损失，可能选错机器人预训练模型。在同一批示范数据上继续训练，机器人可能在原本擅长的场景里做得更稳，平均成功率随之提高，却在一些原本偶尔能做成的困难场景里越来越难成功。团队据此提出一种离线评估指标，用验证集上的动作误差分布，选出既能稳定完成任务、又能应对更多起始条件的模型，作为后续微调的起点。

> 下，多次独立尝试仍有成功机会”。实验中，平均成功率相近的模型，覆盖率更高者往往能取得更好的后训练结果。选择预训练模型时，需要同时考虑它当下的表现，以及它为下一阶段学习保留了多少成功的可能性。

关联一手材料：

- Beyond Validation Loss: Coverage and Reliability Dynamics in Robot Policy Pretraining（Zhanyi Sun, Max Simchowitz, Shuran Song / arXiv）· [原站](https://arxiv.org/abs/2611.01565) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1CnRGrR-B-n-gvQRVcD3_TrwRCrJapoAi/view?usp=drivesdk) · 版本 `digest-material-0ba5bd855fb0f3443a271b4d8cffc02d071f3c210c5541a767386b75cfb1904a@1`
  > In modern robot learning, generative robot policies are first pretrained through su- pervised learning from demonstrations, then refined through reinforcement learn- ing, supervised finetuning, or other forms of posttraining. — PDF p.1


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：closed-loop pass@k、coverage–reliability tradeoff、JointAug 联合生成增强、OGPO/DICE-RL 后训练对比及真机 Push-T（62%/95% vs 52%/75%）均为论文作者实验室报告结果，尚待外部团队独立复现并在多任务长程灵巧操作（含力触觉模态）上验证。（关联：[《斯坦福宋舒然团队提出机器人预训练评估新指标：用动作误差分布选模型｜只看验证损失，可能错过更好的微调起点》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%E5%AE%8B%E8%88%92%E7%84%B6%E5%9B%A2%E9%98%9F%E6%8F%90%E5%87%BA%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%A2%84%E8%AE%AD%E7%BB%83%E8%AF%84%E4%BC%B0%E6%96%B0%E6%8C%87%E6%A0%87%EF%BC%9A%E7%94%A8%E5%8A%A8%E4%BD%9C%E8%AF%AF%E5%B7%AE%E5%88%86%E5%B8%83%E9%80%89%E6%A8%A1%E5%9E%8B%EF%BD%9C%E5%8F%AA%E7%9C%8B%E9%AA%8C%E8%AF%81%E6%8D%9F%E5%A4%B1%EF%BC%8C%E5%8F%AF%E8%83%BD%E9%94%99%E8%BF%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E5%BE%AE%E8%B0%83%E8%B5%B7%E7%82%B9.md)）

- [《斯坦福宋舒然团队提出机器人预训练评估新指标：用动作误差分布选模型｜只看验证损失，可能错过更好的微调起点》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%E5%AE%8B%E8%88%92%E7%84%B6%E5%9B%A2%E9%98%9F%E6%8F%90%E5%87%BA%E6%9C%BA%E5%99%A8%E4%BA%BA%E9%A2%84%E8%AE%AD%E7%BB%83%E8%AF%84%E4%BC%B0%E6%96%B0%E6%8C%87%E6%A0%87%EF%BC%9A%E7%94%A8%E5%8A%A8%E4%BD%9C%E8%AF%AF%E5%B7%AE%E5%88%86%E5%B8%83%E9%80%89%E6%A8%A1%E5%9E%8B%EF%BD%9C%E5%8F%AA%E7%9C%8B%E9%AA%8C%E8%AF%81%E6%8D%9F%E5%A4%B1%EF%BC%8C%E5%8F%AF%E8%83%BD%E9%94%99%E8%BF%87%E6%9B%B4%E5%A5%BD%E7%9A%84%E5%BE%AE%E8%B0%83%E8%B5%B7%E7%82%B9.md)：确认 PDF 第 18 页所列 arXiv:2512.16911 为参考文献 PostBC（Wagenmaker 等）而非本篇，已归档并通读正确一手论文 arXiv:2611.01565（148,596 字符全文本）及项目页 zhanyisun.github.io/robot-policy-learning-dynamics/、代码仓 real-stanford/policy-learning-dynamics；核对作者单位为 Stanford University（Zhanyi Sun, Shuran Song）与 Carnegie Mellon University（Max Simchowitz）；论文各项仿真实测与真机 Push-T 指标保持作者实验室口径待独立复核。
