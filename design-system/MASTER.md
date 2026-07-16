# Design System · 醍醐媒介

## Portal（对齐 BeyondClick 参考）

| Token | Value | 说明 |
|---|---|---|
| --p-page | #F5F7FB（顶部 #E7EEFB 天蓝氛围渐隐） | 页面底 |
| --p-sidebar | #FFFFFF | 侧栏白 |
| --p-primary | #5F6FFF（deep #4E5EF0） | 主色蓝紫 |
| --p-primary-soft | #EEF1FF | 导航高亮底 |
| --p-navy | #1D2643 | 主体公司胶囊（深蓝 navy） |
| --p-text | #1F2329 / #646A73 / #8F959E | 主文 / 次文 / 弱文 |
| --p-card | #FFFFFF + 1px #EEF0F5 hairline | 卡片 |
| radius | 卡片 12px / 右栏卡 14px / 控件 8px | |
| shadow | 双层低透明度：0 1px 2px rgba(25,33,61,.02) + 0 4px 16px rgba(25,33,61,.04) | "空气感" |
| 渐变 | 只做点缀：白卡内嵌渐变块（红橙 #FF7A59→#F8467F）、蓝横幅（#3F7BFF→#8FB4FF）、按钮竖向微渐变 | 不整卡大渐变 |
| Font | 中文优先 PingFang SC；数字/英文 Inter + tabular-nums | 字号 11/12/13/14/22；中文标题 letter-spacing: 0 |

**签名元素：** 顶部天蓝氛围 + 账户摘要指标卡 + 账户列表（PRD 3.2.3）+ navy 主体胶囊 + 右栏运营/快捷区。  
**不做：** 投放数据 / 消耗折线 / 环形分析卡（PRD 3.2.2 本期不支持）。

## Admin（飞书管理后台系，浅色高密度中台）

**整体调性**：与「登录同飞书」的产品设定一脉相承——浅色高密度、飞书蓝主色、克制圆角、hairline 分隔、表格为视觉核心；灰阶与 Portal 同族（品牌同源），但密度更高。禁发光渐变。

| Token | Value | 说明 |
|---|---|---|
| --a-page | #F7F8FA | 页面底（飞书灰） |
| --a-card | #FFFFFF | 卡片/表格容器 |
| --a-primary | #3370FF | 飞书蓝主色 |
| --a-primary-hover | #2A5CD9 | 主色 hover |
| --a-primary-soft | #EAF1FF | 侧栏激活底 / 流转高亮底 |
| --a-text / --a-text-2 / --a-text-3 | #1F2329 / #646A73 / #8F959E | 主文 / 次文 / 弱文（与 Portal 同族） |
| --a-border / --a-border-light | #DEE0E3 / #EFF0F1 | hairline 边框 / 分隔线 |
| --a-radius | 控件 6px / 卡片 8px / 弹窗 10px | 克制圆角 |
| 状态色 | 成功 #34A853/bg #E8F6ED · 警告 #DE7802/bg #FDF3E5 · 危险 #F54A45/bg #FEECEB · 中性 #8F959E/bg #F2F3F5 | badge=浅底深字胶囊 |
| 字体 | PingFang SC 中文；Inter 数字/英文，金额列 tabular-nums | 13px 正文 / 12px 辅助 / 20px 页标题 |
| 阴影 | 卡片 0 1px 2px rgba(31,35,41,.04)；弹窗 0 8px 32px rgba(31,35,41,.14) | 无发光 |
| 密度 | 侧栏 220px、导航项 36px、表格行 44px、单元格 padding 10/12px | 高密度中台 |

**签名元素**：**流转可见性**——任何「确认」动作完成后受影响的上游行短暂高亮（--a-primary-soft 底 1.2s 淡出，`prefers-reduced-motion` 下禁用），toast 写明联动结果（如「已确认 · XH_TT_UA_02 余额 +$5,000.00」）。侧栏分组图标 + 蓝色激活左条 + 表格操作列 sticky right。

**组件统一（Admin 只此一套，禁两套弹窗语言）**：
- 弹窗：`modal-sm 420 / modal-md 560 / modal-lg 720`；头部标题 + 右上 × 图标关闭；底部右对齐 取消/主操作；enter 180ms fade+scale(.98→1)，Esc/点遮罩可关；confirm 变体（图标 + 一句话 + 危险色主按钮）。
- 表单：label 12px 上置 + 红星必填；控件高 36px、radius 6px、focus 2px #3370FF/25% ring；错误红边 + 12px 红字贴 field 下，提交聚焦第一个错误项。
- 按钮：primary（蓝填充）/ secondary（白底 hairline）/ danger（红填充）/ link（行内蓝字）；高 32px、表格内 28px。
- 复合控件：可搜索下拉（主体/销售/时区）、BC 多选下拉（chips 可删）、邮箱 chips（+ 添加/× 删/格式校验）、备注 hover popover 行内编辑、营业执照「预览」弹窗——一律替换原生 select multiple 与假按钮。
- 表格：表头 #F7F8FA、行 hover #F7F8FA、金额右对齐 tabular、**操作列 sticky right（左缘 hairline 阴影）**；底部分页条（共 N 条 + ‹ 1 2 ›，每页 10）；筛选空态=图标 + 无匹配 + 清除筛选。

**Portal (BeyondClick 风格 - 保持不变)**：
- 使用现有 token：--p-primary #5f6fff、--r-lg 12px、软阴影、空气感。
- 组件统一：表单、按钮、卡片、工具栏使用一致的 radius、padding、focus。
- 模态和 toast 按 Portal token 统一。

**颜色 & 风格一致性**：
- Admin 主蓝 #3B82F6 + 浅背景。
- Portal 主紫蓝 #5F6FFF + 轻蓝氛围。
- 状态色统一（成功绿、警告橙）。

**不做**：风格混杂、不一致圆角/间距、原生丑陋下拉或简陋弹窗。

## 断点

- 1440 主稿
- 1280 / 1024 侧栏可收、表格横滑
- &lt;768 不做
