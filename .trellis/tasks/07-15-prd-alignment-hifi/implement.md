# Implement · 执行清单

按序执行；每步末尾有验证动作。验证统一用本地静态服务 + Playwright 截图（1440×900）。
（本会话已有服务：`http://localhost:8931`，若失效则 `cd prototype && python3 -m http.server 8931`）

## Step 0 数据层（其他步骤的地基）
- [ ] 重写 `prototype/js/data.js`：9 角色（key/label/nav/platform）、种子数据扩容（contracts 10 / accounts 14 / openApps 8 / demands 10 / slips 10 / logs 20 / portalHistory 6）、派生字段一致（下属账户数=实际计数）、`log()` 统一入口、localStorage key 升级 `tihu_demo_v2`。
- [ ] `prototype/js/utils.js`：badge 增加 封禁/冻结/绑定BC待确认 等新状态映射；新增 `paginate()`、`fmtDateTime()`、简单 `icon()` 辅助（如放 utils 更合适）。
- 验证：node 里 `require` 不适用（浏览器全局），直接浏览器 console 无报错 + 各页数据出现。

## Step 1 Admin 壳与样式系统重写
- [ ] 重写 `prototype/css/admin.css`：design.md §1 全部 token + 组件（按钮/表单/searchable-select/多选下拉/chips/弹窗三尺寸/表格 sticky 操作列/分页/空态/badge/popover）。
- [ ] `prototype/admin.html`：移除 Tailwind CDN 与 initTailwind；重写 shell（侧栏图标+分组、顶栏身份/平台徽标三态切换）、登录页（飞书扫码卡，SVG 伪二维码）。
- [ ] 术语清零（admin 范围）。
- 验证：截图 login + contracts 壳，对照 design.md token；确认无 Tailwind 请求（Network 无 cdn.tailwindcss.com）。

## Step 2 Admin 各页对齐（每页：字段→筛选→弹窗→校验→联动→日志）
- [ ] 签约 contracts：销售多选筛选；新建/编辑弹窗同款（全字段、必填+邮箱校验、账期天数联动、销售按平台）；邀请弹窗主体可搜索；分页。
- [ ] 开户 open-account：列表加营业执照预览列+状态筛选；主体可搜索筛选；弹窗（真实时区、BC 多选组件、邮箱 chips、全字段校验）；分页。
- [ ] 账户 accounts：开户时间筛选；备注 hover popover 编辑；绑定 BC 走需求流转（pending 态 + 需求记录）；操作列 sticky；多状态数据展示；分页。
- [ ] 需求 demands：独立勾选列+表头全选+批量确认；主体可搜索筛选；确认→深联动（余额变动/生成账户行/上游行高亮 1.2s）；操作列 sticky（A1 verified fix）。
- [ ] 财务 finance：主体可搜索筛选；确认到账二次确认弹窗；财务角色见全业务类型（ALL 过滤）；分页。
- [ ] 权限 permissions：真模块形态（左角色列表/右成员表+权限范围+飞书同步说明；成员数据 mock）。
- [ ] 日志 logs：验证所有动作入日志（双端）；筛选保持。
- 验证：每页截图 + 按 research/audit-findings.md §C 对应条目销项。

## Step 3 Portal 修补
- [ ] 死类清理：login/register/forgot/recharge 改 portal.css 体系；充值两列；红星；底部链接样式。
- [ ] 账户表操作列不截断。
- [ ] 开户页：邮箱 chips、BC 多选组件（Portal 皮）、真实时区、申请记录列表卡（状态联动）。
- [ ] 充值历史：提交时间日期范围筛选。
- [ ] 注册邮箱格式校验；术语清零（portal 范围）。
- 验证：截图 login/accounts/open/recharge 四页对照。

## Step 4 横切与收尾
- [ ] index.html 入口文案产品化。
- [ ] 全站主闭环走查（AC3 场景）：邀请→注册→门户开户→媒介确认（账户生成+高亮）→水单→财务确认→门户「充值成功」；日志完整。
- [ ] 9 角色走查（AC4）：nav/数据/平台绑定/需求管理排除。
- [ ] reduced-motion 检查（高亮动画禁用）；焦点环、Esc 关弹窗抽查。
- [ ] 更新 `design-system/MASTER.md` Admin 段 = design.md §1 终版 token。
- [ ] 更新 `docs/coverage-matrix.md`：如实反映本次修复（去掉虚假的 100% 声明，标注对齐版本）。

## 验证命令
- 服务：`cd prototype && python3 -m http.server 8931`
- 无 lint/type-check（纯静态原型）；质量闸 = 浏览器 console 0 error + 截图对照 + audit-findings §A/§B/§C 逐条销项。

## 回滚点
- Step 0/1 各自独立提交粒度（数据层 / 壳）；页级修改每页可独立回退。git 本地提交，不推远端。
