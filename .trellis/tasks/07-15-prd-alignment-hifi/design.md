# Design · V1.0 对齐 + 高保真终态整改

设计输入：ui-ux-pro-max（Data-Dense Dashboard 方向 + UX 规则）+ frontend-design（克制、术语清零、文案即设计）+ 用户锁定「飞书管理后台系」锚点。

## 1. Admin 视觉系统（重写，飞书管理后台系）

### Tokens（写入 admin.css `:root`，并同步 design-system/MASTER.md Admin 段）

| Token | 值 | 说明 |
|---|---|---|
| --a-page | #F7F8FA | 页面底（飞书灰） |
| --a-card | #FFFFFF | 卡片/表格容器 |
| --a-primary | #3370FF | 飞书蓝（hover #2A5CD9，soft #EAF1FF） |
| --a-text / --a-text-2 / --a-text-3 | #1F2329 / #646A73 / #8F959E | 与 Portal 同族灰阶，品牌同源 |
| --a-border / --a-border-light | #DEE0E3 / #EFF0F1 | 飞书 hairline |
| --a-radius | 6px（控件）/ 8px（卡片）/ 10px（弹窗） | 克制圆角 |
| 状态色 | 成功 #34A853/bg #E8F6ED · 警告 #DE7802/bg #FDF3E5 · 危险 #F54A45/bg #FEECEB · 中性 #8F959E/bg #F2F3F5 | badge 用「浅底深字」胶囊 |
| 字体 | PingFang SC 中文；Inter 数字/英文，金额列 `font-variant-numeric: tabular-nums` | 13px 正文 / 12px 辅助 / 20px 页标题 |
| 阴影 | 卡片 0 1px 2px rgba(31,35,41,.04)；弹窗 0 8px 32px rgba(31,35,41,.14) | 无发光渐变 |

### 布局与密度
- 侧栏 220px 白底：品牌区 56px；分组标签 11px 灰大写；item 高 36px、圆角 6px、active = --a-primary-soft 底 + 蓝字 + 左侧 3px 蓝条；每项配 16px 线性 SVG 图标（stroke 1.6，与 Portal 图标同语言，禁 emoji）。
- 顶栏 56px：页面标题 + 平台徽标（见 §4 角色绑定）｜右侧：身份切换（下拉）、「客户门户」次按钮、退出。删除现在「出海A 标签 + A/B 切换器」的重复信息。
- 表格：行高 44px、单元格 padding 10px 12px、表头 #F7F8FA 12px 500 灰、行 hover #F7F8FA；**操作列 `position: sticky; right: 0` 白底 + 左缘 hairline 阴影**（解决 A1 溢出）；金额右对齐 tabular。
- 指标卡：一行 3-4 张，白卡 8px 圆角，label 12px 灰 + 数值 24px/600 + 状态色仅用于数字，不做渐变底。
- 分页条：表格底部左「共 N 条」右「‹ 1 2 3 ›」+ 每页 10 条；筛选后实时更新；空态 = 居中图标 + 「无匹配记录」+「清除筛选」按钮。

### 组件体系（admin.css 单一来源，弹窗只此一套）
- 按钮：primary（蓝填充）/ secondary（白底 hairline）/ danger（红填充，清零、驳回确认用）/ link（行内操作蓝字）；高 32px（表格内 28px）；hover 150ms。
- 表单：label 12px 上置 + 红星必填；控件高 36px、radius 6px、focus 2px #3370FF/25% ring；错误态红边 + 12px 红字贴field下方；提交时校验并聚焦第一个错误项（blur 时单字段校验）。
- 弹窗：`modal-sm 420 / modal-md 560 / modal-lg 720`；头部 = 标题 + 右上 × 图标按钮（32px 命中区）；底部右对齐 取消/主操作；backdrop rgba(31,35,41,.5)，enter 180ms fade+scale(.98→1)，Esc/点击遮罩可关；confirm 变体（图标 + 一句话 + 危险色主按钮）。
- 可搜索下拉（searchable-select）：输入过滤 + 下拉列表 + 键盘上下/回车；用于所有「签约主体」「销售」选择处。
- 多选下拉（BC）：checkbox 列表 + 已选 chips（可 × 删除）；替换一切原生 `<select multiple>`。
- 邮箱 chips：输入 + 「+」添加 → chip（× 可删）；添加时校验邮箱格式。
- 时区下拉：真实 TikTok 常用时区（UTC-11 至 UTC+14，标注城市，如 "UTC+8 Asia/Shanghai"），可搜索。
- 备注单元格：显示最新一条 + 「共 n 条」；hover 弹出历史列表 popover，每条带编辑铅笔图标 → 行内编辑保存（对齐 PRD hover 编辑历史）。
- 营业执照单元格：「预览」链接 → 弹窗内嵌模拟 PDF 页（文件名 + 版式占位），对齐「点击预览」。

### 登录页（3.1.1）
深色品牌底保留但收敛为纯色 #1F2329 + 细噪点；中央白卡：品牌 logo 字「醍醐媒介管理平台」、tab「扫码登录 | 飞书一键登录」、SVG 伪二维码（真实定位角 + 随机模块格，非灰盒）、下方说明「使用飞书扫一扫，或一键授权登录」；底部灰字「登录需已在权限中台开通媒介平台访问权限」。无「(Demo)」字样。

### 签名元素（frontend-design：把钱花在一处）
**流转可见性**：任何「确认」动作完成后，受影响的上游行短暂高亮（--a-primary-soft 背景 1.2s 淡出）并同步更新 badge；toast 文案写明联动结果（如「已确认 · 账户 XH_TT_UA_02 余额 +$5,000.00」）。这是这个中台 demo 最值得被记住的体验点，其余一切保持克制。

## 2. Portal 修补（BeyondClick token 不动）

- 移除全部 Tailwind 工具类：login/register/forgot/充值页改用 portal.css 既有 `.field/.btn/.form-grid.two/.req` 体系；充值页交易ID+金额恢复两列；星号红色 (--p-danger)。
- 表格容器：`.p-table` 操作列最小宽度 + 卡片内滚动余量，1440 不截断。
- 开户页：邮箱 chips（+ 添加/× 删除/格式校验，视觉用 Portal token）；BC 换 checkbox 多选下拉（同 Admin 组件逻辑、Portal 皮）；时区真实列表。
- 开户页下方新增「申请记录」卡：字段 = 平台/开户主体/开户数量/绑定BC/状态/提交时间，状态联动需求管理（待开户/开户完成）。
- 充值历史筛选加日期范围（两个 date 输入，与交易ID/状态并排）。
- 文案清理：「完整字段对齐 V1.0 · S2」→「按平台要求填写开户资料，提交后由媒介确认」。

## 3. 数据层（data.js 重构，保持 window.TIHU 接口）

- roles：9 角色 `{ key, label, nav[], platform: 'A'|'B'|'ALL' }`；财务 nav=[contracts,finance]；运营/AE nav 去 demands；其余全模块。
- 平台绑定：绑定角色顶栏显示静态平台徽标（出海 A 蓝 / 本土 B 青），不可切换；ALL 角色显示三态切换「全部 / 出海 A / 本土 B」，filterPlat 支持 ALL。
- 种子数据规模：contracts 10（A6/B4）· accounts 14（活跃/封禁/冻结混合，含 Kwai 媒体样本）· openApps 8 · demands 10（含已确认/已取消历史）· slips 10 · logs 20+ · portalHistory 6。派生一致性：合同「下属账户数」= accounts 实际计数；需求详情金额与账户 pending 对应。
- `log(action, user)` 统一入口；所有提交/流转（双端）调用。
- 深联动实现：确认资金需求 → 按类型 balance ±/清零、pending 清除；确认开户需求 → openApp 状态「开户完成」+按 qty 生成账户行（名称 = 申请账户名 + 序号，余额 0，状态 活跃）；驳回需求 → 状态「已取消」，资金类清 pending（余额不动），开户类保持「待开户」。
- localStorage 版本号升级 `tihu_demo_v2`（旧缓存自动废弃，避免新旧数据结构冲突）。

## 4. 横切规则

- 全站图标：单一线性 SVG 体系（stroke 1.6），Admin/Portal 共用绘制语言；禁 emoji。
- 文案（frontend-design）：按钮动词化（「确认到账」「生成邀请链接」）；toast 与按钮同词；错误信息 = 原因 + 怎么改（「邮箱格式不正确，示例 name@company.com」）；空态给动作出口。
- 可达性底线：焦点环可见；弹窗 Esc 可关、开启时焦点入弹窗；对比度 ≥4.5:1（badge 浅底深字已满足）；`prefers-reduced-motion` 下关闭高亮动画。
- index.html 入口页：更新双卡描述为产品化文案（去 S0/S1 字样），其余不动。

## 5. 明确不做

- 不引入构建工具/框架；保持纯静态双击可开。
- 不做浏览器兼容性向下（Chrome/Safari 现代版即可）。
- 不改 Portal 视觉 token；不动 .trellis 基建。
