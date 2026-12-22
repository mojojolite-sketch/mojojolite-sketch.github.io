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

- 观点：==预签名URL把SigV4的时钟防重放窗口反转为无状态能力令牌，省去网关分布式Nonce同步==；代价是无法单条吊销且不限调用次数。
- 定义：基于AWS SigV4与系统时钟的S3临时授权链接，有效期1秒至7天。
- 背景与归属：Tigris工程博客（Xe Iaso），推广其分布式对象存储。

<!-- primary-visual-gallery:begin -->
![原站图表 · A cat-eared, tiger-striped character sits at a desk overlooking the Golden Gate Bridge o…](assets/auto_web_5689cc68_fig1.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

在Amazon SigV4与Tigris等S3兼容存储API鉴权中，客户端将HTTP方法、路径、查询串、SignedHeaders（纳入签名计算的HTTP请求头，通常仅锁host）与载荷SHA256摘要归一化，再用私钥派生密钥执行HMAC（基于哈希的消息认证码）运算（具体为HMAC-SHA256，结合SHA-256的密钥认证算法），私钥永不跨网。

静态签名无法防御重放（如批量重放“创建EC2，即亚马逊弹性云服务器实例”请求）。传统解法是加入一次性Nonce（原文调侃该词在British英式俚语中的歧义），但分布式防重放代价极高：按10,000 Bq（次/秒）维持15分钟窗口，所有前端节点须实时同步9,000,000个翻滚Nonce，直接拖垮鉴权延迟。

## 时钟无状态签名与能力令牌边界

SigV4转而对系统时钟签名：操作系统本就经NTP（网络时间协议，自动校准跨机时钟）池或原子钟PCI卡对时，且TLS（传输层安全协议，HTTPS加密握手）连接本就依赖准确时钟。把UTC时间编入签名后，常规请求约15分钟自动失效，实现零协调无状态校验。

高并发全局Nonce同步拖垮鉴权 → SigV4把NTP时钟编入签名并将标准HTTP/1（HTTP/1.1请求头）压平进查询串 → ==将防重放窗口转化为任意客户端可用的无状态预签名URLs（临时签名直连网址）==（失效边界：有效期内无调用次数上限，服务端无单条状态表无法单条废止）。

以GET读取`moby-dick.txt`为例，预签名链接即“持有即授权直至时钟归零”的能力令牌：

| 参数 / 机制 | 协议构造与作用域锁定 | 运行代价与安全边界 |
| --- | --- | --- |
| `X-Amz-Credential` 与 `Signature` | 绑定密钥ID、UTC日期、区域、`s3/aws4_request`与64位HMAC-SHA256 | 锁死单桶、单对象与单方法（如仅允许GETting读取），篡改失效，无法跨桶删数据 |
| `X-Amz-Date` 与 `Expires` | 签发UTC时间与存活秒数，范围1秒至1周（7×24小时） | 有效期内可无限次触发GetObject（按次计费的对象读取接口），泄露后须等自毁 |
| 吊销粒度 | 服务端无单条URL状态表 | 紧急废止须销毁签发Access Key，连带同密钥全部合法链接失效 |

## 交叉核查与口径边界

- 本工作台核查（安全底线与主体）：链路防窃听底线仍是TLS（HTTPS），若TLS失守则窗口内签名可被重放；结合库内档案，Dropbox已以\$350M全现金收购Tigris并入DBX Agent Cloud。
- 本工作台推断（多Agent沙盒实践）：Agent间借预签名链接传大文件可避开集中网关瓶颈，但须配分钟级短TTL与按任务轮换子密钥收紧泄露与计费敞口。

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
