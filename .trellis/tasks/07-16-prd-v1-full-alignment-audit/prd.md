# PRD V1.0 字段与功能全量对齐核验

## Goal

对照 `/Users/a./Downloads/内部媒介管理平台 V1.0.md`（已复制到 `research/v1.0-prd-source.md`）与 `prototype/` UI Demo，逐模块、逐字段、逐筛选、逐按钮、逐状态流转核验是否 **100% 对齐**。

## Scope

- Admin：登录、权限、客户签约、财务、开户管理、账户管理、需求管理、操作日志
- Portal：邀请注册、登录/忘记密码、账户管理、开户申请、水单充值+历史
- 横切：A/B 平台、9 角色权限边界、日志覆盖、状态联动

## Out of scope（PRD 明确不做）

- 3.1.2 工作台（已删除）
- 3.2.2 投放数据（本期不做）
- 真实后端 / OAuth / 持久化服务（纯 UI Demo 可接受）

## Acceptance criteria

1. 输出逐模块 checklist：字段 / 筛选 / 按钮 / 弹窗 / 状态流转
2. 每条标记：`对齐` | `部分` | `缺失` | `N/A（PRD不做）`
3. 给出是否 100% 对齐的明确结论；若否，列出全部 gap
4. 将结论写入 `research/alignment-report.md`

## Method

只读审查 + 源码 grep +（可选）浏览器实测。本任务以核验为主，不改代码，除非发现明显硬 bug 且用户另行要求修复。
