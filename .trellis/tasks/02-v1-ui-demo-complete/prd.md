# PRD · V1.0 UI Demo 完整覆盖 (S0-S3)

## Goal
交付覆盖 `内部媒介管理平台 V1.0.md` **全部内容** 的高保真可点击 UI Demo（纯原型，无真实后端）。

S0 + S1 + S2 + S3 最终 100% 对齐 V1.0.md 全部 UI/UX/流程，严格分为对内 Admin 与对外 Portal。

## 背景
- 项目定位：纯 UI Demo（高保真可点击原型）
- 用户角色：理解 V1.0.md 全部需求后，产出 UX/UI 设计 Demo
- 约束：仅模拟交互，重点是字段完整、流程可演示、视觉一致、交互保真
- 参考文档：docs/V1.0-UI-Demo-Plan.md（完整路线图）

## 阶段目标（S0-S3 总和 = V1.0 全部）

- S0: 规划、蓝图、tokens、基础结构（已完成）
- S1: 主闭环原型 + 核心可演示（已基本完成）
- S2: 所有 V1.0 字段、筛选、弹窗、操作在 UI 上完整呈现
- S3: 高级 Demo 体验（角色完整模拟、多场景、极致视觉）

详细拆解见 docs/V1.0-UI-Demo-Plan.md

## Acceptance Criteria（最终）

- Admin 端所有模块（登录、权限、签约、财务、开户、账户、需求、日志）UI 100% 对齐 V1.0
- Portal 端所有模块（注册登录、账户、开户、充值水单）UI 100% 对齐 V1.0
- 主闭环 + 所有状态流转可完整演示
- 视觉符合 design-system/MASTER.md + ui-ux-pro-max + frontend-design
- 无超出 V1.0 范围的内容

## Out of Scope
- 真实后端 / 数据库 / 飞书集成
- 工作台（3.1.2）
- 投放数据（3.2.2）
- 手机端

## 参考
- 完整计划：docs/V1.0-UI-Demo-Plan.md
- V1.0 PRD：/Users/a./Downloads/内部媒介管理平台 V1.0.md
- 当前 coverage-matrix 已包含 S0+S1 补齐记录

## 下一步
创建 S2 实施任务，基于本 PRD 和 V1.0-UI-Demo-Plan.md 逐模块实现。