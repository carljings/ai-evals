# AI Eval Atlas 静态站

中文 AI 评测数据门户。站点以仓库内的受信任 Markdown 为构建输入，不在浏览器端请求或抓取排行榜。

## 本地运行

```bash
npm install
npm run dev
```

`npm run sync` 会从上级目录的下列资料生成 `src/data/atlas.json`：

- `work/top20/appendix.md`
- `outputs/AI评测排行榜与方法论全景指南_20260828.md`
- `work/model-selection.md`

```bash
npm run typecheck
npm run build
```

构建产物在 `dist/`。`prebuild` 会自动同步内容，因而 CI 只需执行 `npm run build`。

## 内容与边界

- 官方榜单的行、指标、赛道、快照和链接由本地附录解析。
- 无法审计统一顺序的项目显示缺失原因，不以二手材料补位。
- 客户端 JavaScript 只用于颜色主题、fragment 搜索与来源检索；核心内容均在静态 HTML 中。
- 所有页面均为静态 HTML，带语义表格、键盘焦点、深浅主题和 reduced motion 支持。
- 构建会生成首页、方法/选型/来源/政策页、27 个榜单详情页、6 个静态分类页和 404，共 41 个 HTML 页面。

## 外链检查

`npm run check:links` 会检查主报告、Top 20 附录与模型选型文档中的全部去重外链。2xx/3xx 记为可达；401/403/405/429 记为“浏览器可访问但拒绝自动检查”；确定的 4xx/5xx 或连接失败会使命令失败。

## Cloudflare Pages 部署说明

尚未部署。创建 Pages 项目时，将项目根目录设为 `site`，构建命令设为：

```bash
npm ci && npm run build
```

输出目录设为 `dist`。生产域名建议使用 `evals.carljings.top`，不要覆盖当前承载其他应用的 `carljings.top`。在 Cloudflare DNS 中为该子域添加 Pages 提供的自定义域名记录后，再将 `astro.config.mjs` 的 `site` 与最终域名保持一致。

## 现有 nginx 服务器部署

`deploy/nginx-ai-evals-location.conf` 是 `/ai-evals/` 隔离路径模板，使用 `/var/www/ai-eval-atlas/current` 作为发布软链接。完整的发布、回滚和 `nginx -t` 顺序见 `deploy/README.md`。

1. 运行 `npm run build:subpath` 生成 `dist-ai-evals/`；
2. 解锁本机 `~/.ssh/ymq_server` 私钥；
3. 上传到新的 timestamp release 目录，验证后再切换 `current`；
4. 只向现有 HTTPS server block 新增 `/ai-evals/` location，保持 BAD球友根目录不变。
