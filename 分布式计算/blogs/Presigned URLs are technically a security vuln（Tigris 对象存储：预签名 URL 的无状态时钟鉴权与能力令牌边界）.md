---
title: "Presigned URLs are technically a security vuln（Tigris 对象存储：预签名 URL 的无状态时钟鉴权与能力令牌边界）"
type: blog_digest
sector: "分布式计算"
source: "Tigris Data Engineering Blog (Xe Iaso)"
published_at: "2026-07-14"
raw_sha256: "5689cc683ae7e8c1402bf00e1ab9a5ca6627d252cb62f898455e87adff4dc9cd"
material_version: "digest-material-5689cc683ae7e8c1402bf00e1ab9a5ca6627d252cb62f898455e87adff4dc9cd@1"
origin_url: "https://www.tigrisdata.com/blog/presigned-urls-security-vuln/"
trigger_source: "Dropbox"
trigger_url: "https://www.tigrisdata.com/blog/presigned-urls-security-vuln/"
trigger_title: "Presigned URLs are technically a security vuln"
user_comments: ""
status: "processed"
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
---

<a id="digest-5689cc683ae7e8c1"></a>
# Presigned URLs are technically a security vuln（Tigris 对象存储：预签名 URL 的无状态时钟鉴权与能力令牌边界）

2026-07-14 · Tigris Data Engineering Blog (Xe Iaso) · 已整理

[本地原件归档](../../../raw/5689cc683ae7e8c1402bf00e1ab9a5ca6627d252cb62f898455e87adff4dc9cd) · 固定材料版本 `digest-material-5689cc683ae7e8c1402bf00e1ab9a5ca6627d252cb62f898455e87adff4dc9cd@1` · [一手原站](https://www.tigrisdata.com/blog/presigned-urls-security-vuln/)

## 观点
- 观点：预签名 URL（Presigned URLs）借系统时钟代替分布式 Nonce，将 AWS SigV4 鉴权转化为无状态临时能力令牌，省去前端网关跨节点同步开销；代价是有效期内无法单条吊销且不限调用次数，泄露链接只能等超时自毁或轮换签发密钥。
- 定义：兼容 S3 的对象存储临时授权链接，基于 HMAC-SHA256 签名与 NTP 时钟将鉴权头压平进 URL 查询串，支持 1 秒至 7 天自毁。
- 背景与归属：Tigris Data 工程博客（Xe Iaso）；具宣传其分布式 S3 兼容存储的立场。

<!-- primary-visual-gallery:begin -->
![原站图表 · A cat-eared, tiger-striped character sits at a desk overlooking the Golden Gate Bridge o…](assets/auto_web_5689cc68_fig1.webp)
<!-- primary-visual-gallery:end -->

## 无状态时钟防重放机制

在 Amazon SigV4 中，客户端对 HTTP 方法、路径、查询串、SignedHeaders（通常锁 `host`）及载荷 SHA256 摘要做 `AWS4-HMAC-SHA256` 签名，私钥永不过网。传统防重放需维护单次随机数 Nonce：按 10,000 req/s 保留 15 分钟窗口，前端集群须同步 9,000,000 个存活 Nonce。SigV4 改为信任经 NTP 池（或原子钟卡）校准、TLS 握手本就必需的系统时钟作为单调锚点，令常规签名约 15 分钟自动过期，零跨节点状态协调。

## 查询串构造与安全边界

| 参数要素 | 协议约束 | 运行代价与风险边界 |
| --- | --- | --- |
| `X-Amz-Credential` / `Signature` | 绑定密钥 ID、UTC 日期、区域、`s3/aws4_request` 与 64 位 HMAC 摘要 | 锁死单桶、单对象（如 `moby-dick.txt`）与单方法（`GET`），篡改即失效 |
| `X-Amz-Date` / `Expires` | 记录签发 UTC 时间与秒级 TTL（1 秒至 7×24 小时） | 窗口内无调用次数上限（重复 `GetObject` 易刷账单），外泄后只能等到期 |
| 吊销粒度缺失 | 服务端不存单条 URL 状态表 | 无法单条作废，紧急阻断须销毁签发 Access Key，连带作废全部同源链接 |

## 工程部署与并购上下文

- 本工作台核查：库内记录显示 Dropbox 已以 \$350M 全现金收购 Tigris Data 构建 DBX Agent Cloud。
- 本工作台推断：多 Agent 沙盒文件交换可借预签名 URL 规避集中鉴权瓶颈，但工程上必须配合极短 TTL（分钟级）、限定对象前缀及独立轮换子密钥，收紧账单放大与链接外泄敞口。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 A presigned URL is a replay attack you did on purpose.
> — 原文摘录，文字段落 1；证据 `digest-material-5689cc683ae7e8c1402bf00e1ab9a5ca6627d252cb62f898455e87adff4dc9cd-excerpt-1@1`

一手材料：

- Presigned URLs are technically a security vuln · Tigris Data · [原站](https://www.tigrisdata.com/blog/presigned-urls-security-vuln/) · [主体档案：Tigris Data](../entities/companies/Tigris%20Data.md) / [主体档案：Xe Iaso](../entities/people/Xe%20Iaso.md) · [本地原件](../../../raw/6bab2bd15b8f65b6f28cf25c8e222810ec94b1daa2ad135683c6b2b0df35683f)
  材料版本 `digest-material-6bab2bd15b8f65b6f28cf25c8e222810ec94b1daa2ad135683c6b2b0df35683f@1`；获取方式 `http_full_text`。
  > A presigned URL is a replay attack you did on purpose. — 原文提取
  > because presigned URLs turn a weakness into a feature. — 原文提取

归属与范围：已完整抓取 Tigris Data 官方工程博客原文（9,204 字符，作者 Xe Iaso，2026-07-14），按 Catalyst V3 极限压缩契约（600–1,400 字）提炼分布式 Nonce 同步开销、SigV4 参数构造与单链不可吊销边界，并锚定库内 Dropbox 并购图谱。

[返回赛道总览](../赛道总览.md#digest-5689cc683ae7e8c1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
