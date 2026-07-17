# 醍醐媒介管理平台 · UX/UI Demo

广告代理商内外双端高保真可点击原型，对照 `内部媒介管理平台 V1.0.md` 逐条对齐。纯静态（HTML/CSS/JS，无构建、无后端），双击即可打开。

## 在线预览

- **生产环境（Vercel）**：https://tihu-media-platform.vercel.app
- 入口 / Admin / Portal：`/` · `/admin` · `/portal`

## 本地预览

```bash
cd prototype
python3 -m http.server 5173
# 浏览器打开 http://127.0.0.1:5173/
```

- **入口** `prototype/index.html`
- **Admin（内部管理端）** `prototype/admin.html` — 飞书管理后台系（浅色高密度中台）
- **Portal（客户门户端）** `prototype/portal.html` — BeyondClick 浅色通透

## 文档

- `docs/coverage-matrix.md` — PRD 逐行覆盖对照（含 2026-07-16 对齐整改记录）
- `design-system/MASTER.md` — 双端设计 Token（Admin 飞书系 / Portal BeyondClick）
- `docs/S0-blueprint.md` — Sitemap / 主流程
- `docs/V1.0-UI-Demo-Plan.md` — 早期规划（历史存档）

## 说明

- 纯 UI Demo：所有交互为前端模拟，localStorage 仅缓存演示态（key `tihu_demo_v2`），无真实后端 / 飞书 OAuth / 持久化服务。
- 建议浏览宽度 ≥1024，主稿 1440；暂无手机端（<768）。
- 项目经 Trellis 管理，任务见 `.trellis/tasks/`；最近一次整改 `07-15-prd-alignment-hifi`（审查全文与验收截图在其 `research/`）。
