/* 数据层 · 醍醐媒介管理平台（纯前端演示数据，浏览器全局 window.TIHU） */
(function () {
  const pad = (n) => String(n).padStart(2, "0");
  const nowStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
      d.getHours()
    )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  const todayStr = () => nowStr().slice(0, 10);
  const fm = (n) =>
    Number(n).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const ALL_NAV = [
    "contracts",
    "open-account",
    "accounts",
    "demands",
    "finance",
    "permissions",
    "logs",
  ];
  const NAV_NO_DEMANDS = ALL_NAV.filter((n) => n !== "demands");

  window.TIHU = {
    /* 当前视图状态：platform 为 'ALL' | 'A' | 'B'；绑定平台的角色会被锁定 */
    platform: "ALL",
    role: "admin",

    /* 9 角色：nav = 可访问模块；platform = 业务类型绑定（ALL 可看全业务类型） */
    roles: {
      admin: { label: "系统管理员", nav: [...ALL_NAV], platform: "ALL" },
      media_a: { label: "出海媒介", nav: [...ALL_NAV], platform: "A" },
      sales_a: { label: "出海销售", nav: [...ALL_NAV], platform: "A" },
      media_b: { label: "本土媒介", nav: [...ALL_NAV], platform: "B" },
      sales_b: { label: "本土销售", nav: [...ALL_NAV], platform: "B" },
      ops_a: { label: "出海运营", nav: [...NAV_NO_DEMANDS], platform: "A" },
      ops_b: { label: "本土运营", nav: [...NAV_NO_DEMANDS], platform: "B" },
      finance: { label: "财务", nav: ["contracts", "finance"], platform: "ALL" },
      ae: { label: "AE", nav: [...NAV_NO_DEMANDS], platform: "ALL" },
    },

    /* 销售按平台区分 */
    sales: { A: ["张远", "李薇", "陈昊"], B: ["王凯", "赵敏", "刘洋"] },

    /* BC 资源按平台区分；Kwai BC 资源待补充（占位） */
    bcs: {
      A: [
        "BC-A-001 · TT出海一部",
        "BC-A-002 · TT出海二部",
        "BC-A-003 · TT游戏专项",
        "BC-A-004 · Kwai拉美",
      ],
      B: ["BC-B-001 · TT本土直客", "BC-B-002 · TT本土代理", "BC-B-003 · Kwai本土"],
      KWAI: ["Kwai BC 资源位（待补充）"],
    },

    /* TikTok 常用账户时区 */
    timezones: [
      "UTC-11 Pacific/Pago_Pago",
      "UTC-10 Pacific/Honolulu",
      "UTC-8 America/Los_Angeles",
      "UTC-7 America/Phoenix",
      "UTC-6 America/Chicago",
      "UTC-5 America/New_York",
      "UTC-4 America/Santiago",
      "UTC-3 America/Sao_Paulo",
      "UTC-1 Atlantic/Azores",
      "UTC+0 Europe/London",
      "UTC+1 Europe/Berlin",
      "UTC+2 Europe/Athens",
      "UTC+3 Europe/Moscow",
      "UTC+4 Asia/Dubai",
      "UTC+5 Asia/Karachi",
      "UTC+5:30 Asia/Kolkata",
      "UTC+6 Asia/Dhaka",
      "UTC+7 Asia/Bangkok",
      "UTC+8 Asia/Shanghai",
      "UTC+9 Asia/Tokyo",
      "UTC+10 Australia/Sydney",
      "UTC+12 Pacific/Auckland",
      "UTC+13 Pacific/Apia",
      "UTC+14 Pacific/Kiritimati",
    ],

    /* —— 签约主体（A6 / B4；accounts 字段由 recountContracts 派生） —— */
    contracts: [
      { id: "c1", name: "星河互娱科技有限公司", sales: "张远", email: "ops@xinghe.com", type: "代投", term: "预付", termDays: 0, accounts: 0, created: "2026-03-12", note: "重点客户", platform: "A" },
      { id: "c2", name: "南屿出海营销有限公司", sales: "李薇", email: "finance@nanyu.com", type: "自投", term: "后付", termDays: 30, accounts: 0, created: "2026-05-01", note: "", platform: "A" },
      { id: "c3", name: "卷石网络科技（香港）", sales: "陈昊", email: "bd@juanshi.hk", type: "代投", term: "预付", termDays: 0, accounts: 0, created: "2026-04-22", note: "游戏发行", platform: "A" },
      { id: "c4", name: "迈晨互动有限公司", sales: "张远", email: "ads@maichen.io", type: "自投", term: "预付", termDays: 0, accounts: 0, created: "2026-02-08", note: "", platform: "A" },
      { id: "c5", name: "蓝鲸游戏发行", sales: "李薇", email: "publish@bluewhale.gg", type: "代投", term: "后付", termDays: 45, accounts: 0, created: "2026-06-10", note: "季度结算", platform: "A" },
      { id: "c6", name: "极光电商控股", sales: "陈昊", email: "media@aurora-ec.com", type: "自投", term: "预付", termDays: 0, accounts: 0, created: "2026-06-28", note: "拉美市场", platform: "A" },
      { id: "c7", name: "本土地平线传媒", sales: "王凯", email: "contact@horizon.cn", type: "代投", term: "预付", termDays: 0, accounts: 0, created: "2026-04-18", note: "本土重点", platform: "B" },
      { id: "c8", name: "山海广告集团", sales: "赵敏", email: "ad@shanhai.cn", type: "代投", term: "后付", termDays: 30, accounts: 0, created: "2026-03-30", note: "", platform: "B" },
      { id: "c9", name: "青柠文化传播", sales: "刘洋", email: "hello@qingning.cn", type: "自投", term: "预付", termDays: 0, accounts: 0, created: "2026-05-20", note: "", platform: "B" },
      { id: "c10", name: "星桥数字营销", sales: "王凯", email: "mkt@xingqiao.cn", type: "自投", term: "预付", termDays: 0, accounts: 0, created: "2026-07-02", note: "新签", platform: "B" },
    ],

    /* —— 广告账户（14：活跃/封禁/冻结混合，含 Kwai） —— */
    accounts: [
      { id: "a1", name: "XH_TT_Brand_01", aid: "7123456789012345678", contract: "星河互娱科技有限公司", entity: "星河互娱-HK", balance: 12850.5, status: "活跃", opened: "2026-03-20", platform: "A", media: "TikTok", bc: ["BC-A-001 · TT出海一部"], pending: null, notes: ["Q2 品牌预算"] },
      { id: "a2", name: "XH_TT_UA_02", aid: "7123456789012345679", contract: "星河互娱科技有限公司", entity: "星河互娱-HK", balance: 320.0, status: "活跃", opened: "2026-04-01", platform: "A", media: "TikTok", bc: ["BC-A-001 · TT出海一部"], pending: "充值待确认", notes: [] },
      { id: "a3", name: "XH_KW_Test_01", aid: "7123456789012345690", contract: "星河互娱科技有限公司", entity: "星河互娱-HK", balance: 1500.0, status: "冻结", opened: "2026-05-11", platform: "A", media: "Kwai", bc: ["BC-A-004 · Kwai拉美"], pending: null, notes: ["素材审核中，账户暂冻结"] },
      { id: "a4", name: "NY_TT_Ecom_01", aid: "7234567890123456701", contract: "南屿出海营销有限公司", entity: "南屿-SG", balance: 8040.25, status: "活跃", opened: "2026-05-06", platform: "A", media: "TikTok", bc: ["BC-A-002 · TT出海二部"], pending: null, notes: [] },
      { id: "a5", name: "NY_TT_Ecom_02", aid: "7234567890123456702", contract: "南屿出海营销有限公司", entity: "南屿-SG", balance: 0, status: "封禁", opened: "2026-05-06", platform: "A", media: "TikTok", bc: ["BC-A-002 · TT出海二部"], pending: null, notes: ["违规封禁，申诉处理中"] },
      { id: "a6", name: "JS_TT_Game_01", aid: "7345678901234567801", contract: "卷石网络科技（香港）", entity: "卷石-HK", balance: 22310.0, status: "活跃", opened: "2026-04-30", platform: "A", media: "TikTok", bc: ["BC-A-003 · TT游戏专项"], pending: null, notes: [] },
      { id: "a7", name: "MC_TT_App_01", aid: "7456789012345678901", contract: "迈晨互动有限公司", entity: "迈晨-US", balance: 5120.75, status: "活跃", opened: "2026-02-15", platform: "A", media: "TikTok", bc: ["BC-A-001 · TT出海一部"], pending: null, notes: [] },
      { id: "a8", name: "BW_TT_Pub_01", aid: "7567890123456789001", contract: "蓝鲸游戏发行", entity: "蓝鲸-KY", balance: 15600.0, status: "活跃", opened: "2026-06-18", platform: "A", media: "TikTok", bc: ["BC-A-003 · TT游戏专项"], pending: "减款待确认", notes: [] },
      { id: "a9", name: "AR_KW_BR_01", aid: "7678901234567890101", contract: "极光电商控股", entity: "极光-BR", balance: 3988.4, status: "活跃", opened: "2026-07-01", platform: "A", media: "Kwai", bc: ["BC-A-004 · Kwai拉美"], pending: null, notes: [] },
      { id: "a10", name: "HZ_TT_Local_01", aid: "7987654321098765432", contract: "本土地平线传媒", entity: "地平线主体", balance: 8600.0, status: "活跃", opened: "2026-06-02", platform: "B", media: "TikTok", bc: ["BC-B-001 · TT本土直客"], pending: null, notes: [] },
      { id: "a11", name: "HZ_TT_Local_02", aid: "7987654321098765433", contract: "本土地平线传媒", entity: "地平线主体", balance: 980.0, status: "冻结", opened: "2026-06-02", platform: "B", media: "TikTok", bc: ["BC-B-001 · TT本土直客"], pending: null, notes: [] },
      { id: "a12", name: "SH_TT_Brand_01", aid: "7876543210987654321", contract: "山海广告集团", entity: "山海-北京", balance: 18220.0, status: "活跃", opened: "2026-04-08", platform: "B", media: "TikTok", bc: ["BC-B-002 · TT本土代理"], pending: "清零待确认", notes: [] },
      { id: "a13", name: "QN_TT_Cult_01", aid: "7765432109876543210", contract: "青柠文化传播", entity: "青柠-上海", balance: 2450.0, status: "活跃", opened: "2026-05-28", platform: "B", media: "TikTok", bc: ["BC-B-001 · TT本土直客"], pending: null, notes: [] },
      { id: "a14", name: "XQ_KW_New_01", aid: "7654321098765432109", contract: "星桥数字营销", entity: "星桥-广州", balance: 0, status: "活跃", opened: "2026-07-08", platform: "B", media: "Kwai", bc: ["BC-B-003 · Kwai本土"], pending: null, notes: [] },
    ],

    /* —— 开户申请（8） —— */
    openApps: [
      { id: "o1", contract: "星河互娱科技有限公司", entity: "星河互娱-HK", qty: 2, an: "XH_TT_New", bc: "BC-A-001 · TT出海一部", emails: "ops@xinghe.com", license: "xinghe_license.pdf", status: "待开户", time: "—", platform: "A", media: "TikTok", tz: "UTC+8 Asia/Shanghai", cur: "USD", from: "李薇" },
      { id: "o7", contract: "山海广告集团", entity: "山海-北京", qty: 2, an: "SH_TT_Ecom", bc: "BC-B-002 · TT本土代理", emails: "ad@shanhai.cn", license: "shanhai_license.pdf", status: "待开户", time: "—", platform: "B", media: "TikTok", tz: "UTC+8 Asia/Shanghai", cur: "USD", from: "山海广告集团" },
      { id: "o8", contract: "星桥数字营销", entity: "星桥-广州", qty: 1, an: "XQ_KW_New", bc: "BC-B-003 · Kwai本土", emails: "mkt@xingqiao.cn", license: "xingqiao_license.pdf", status: "开户完成", time: "2026-07-08", platform: "B", media: "Kwai", tz: "UTC+8 Asia/Shanghai", cur: "USD", from: "王凯" },
      { id: "o6", contract: "极光电商控股", entity: "极光-BR", qty: 1, an: "AR_KW_BR", bc: "BC-A-004 · Kwai拉美", emails: "media@aurora-ec.com", license: "aurora_license.pdf", status: "开户完成", time: "2026-07-01", platform: "A", media: "Kwai", tz: "UTC-3 America/Sao_Paulo", cur: "BRL", from: "陈昊" },
      { id: "o5", contract: "蓝鲸游戏发行", entity: "蓝鲸-KY", qty: 1, an: "BW_TT_Pub", bc: "BC-A-003 · TT游戏专项", emails: "publish@bluewhale.gg", license: "bluewhale_license.pdf", status: "开户完成", time: "2026-06-18", platform: "A", media: "TikTok", tz: "UTC+0 Europe/London", cur: "USD", from: "李薇" },
      { id: "o2", contract: "本土地平线传媒", entity: "地平线主体", qty: 1, an: "HZ_TT_Local", bc: "BC-B-001 · TT本土直客", emails: "contact@horizon.cn", license: "horizon_license.pdf", status: "开户完成", time: "2026-06-02", platform: "B", media: "TikTok", tz: "UTC+8 Asia/Shanghai", cur: "USD", from: "王凯" },
      { id: "o3", contract: "南屿出海营销有限公司", entity: "南屿-SG", qty: 2, an: "NY_TT_Ecom", bc: "BC-A-002 · TT出海二部", emails: "finance@nanyu.com", license: "nanyu_license.pdf", status: "开户完成", time: "2026-05-06", platform: "A", media: "TikTok", tz: "UTC+8 Asia/Shanghai", cur: "USD", from: "南屿出海营销有限公司" },
      { id: "o4", contract: "卷石网络科技（香港）", entity: "卷石-HK", qty: 1, an: "JS_TT_Game", bc: "BC-A-003 · TT游戏专项", emails: "bd@juanshi.hk", license: "juanshi_license.pdf", status: "开户完成", time: "2026-04-30", platform: "A", media: "TikTok", tz: "UTC+8 Asia/Shanghai", cur: "USD", from: "陈昊" },
    ],

    /* —— 需求（10：待确认 5 / 已确认 4 / 已取消 1；含账户/开户申请关联） —— */
    demands: [
      { id: "d5", from: "赵敏", type: "资金需求", contract: "山海广告集团", account: "SH_TT_Brand_01 / 7876…321", accountId: "a12", kind: "清零", amount: 0, detail: "清零：SH_TT_Brand_01", time: "2026-07-13 15:40:09", status: "待确认", platform: "B" },
      { id: "d4", from: "陈昊", type: "资金需求", contract: "蓝鲸游戏发行", account: "BW_TT_Pub_01 / 7567…001", accountId: "a8", kind: "减款", amount: 2000, detail: "减款：BW_TT_Pub_01 $2,000.00", time: "2026-07-13 10:05:12", status: "待确认", platform: "A" },
      { id: "d2", from: "李薇", type: "资金需求", contract: "星河互娱科技有限公司", account: "XH_TT_UA_02 / 7123…679", accountId: "a2", kind: "充值", amount: 5000, detail: "充值：XH_TT_UA_02 $5,000.00", time: "2026-07-12 09:10:33", status: "待确认", platform: "A" },
      { id: "d6", from: "山海广告集团", type: "开户需求", contract: "山海广告集团", account: "—", openAppId: "o7", detail: "开户申请：TikTok，2个账户", time: "2026-07-11 16:02:44", status: "待确认", platform: "B" },
      { id: "d1", from: "李薇", type: "开户需求", contract: "星河互娱科技有限公司", account: "—", openAppId: "o1", detail: "开户申请：TikTok，2个账户", time: "2026-07-10 14:22:01", status: "待确认", platform: "A" },
      { id: "d10", from: "王凯", type: "资金需求", contract: "本土地平线传媒", account: "HZ_TT_Local_01 / 7987…432", accountId: "a10", kind: "充值", amount: 3000, detail: "充值：HZ_TT_Local_01 $3,000.00", time: "2026-07-13 09:58:30", status: "已确认", platform: "B" },
      { id: "d8", from: "李薇", type: "资金需求", contract: "南屿出海营销有限公司", account: "NY_TT_Ecom_01 / 7234…701", accountId: "a4", kind: "减款", amount: 1200, detail: "减款：NY_TT_Ecom_01 $1,200.00", time: "2026-06-20 13:45:02", status: "已取消", platform: "A" },
      { id: "d7", from: "张远", type: "资金需求", contract: "星河互娱科技有限公司", account: "XH_TT_Brand_01 / 7123…678", accountId: "a1", kind: "充值", amount: 8000, detail: "充值：XH_TT_Brand_01 $8,000.00", time: "2026-06-16 10:00:21", status: "已确认", platform: "A" },
      { id: "d3", from: "王凯", type: "开户需求", contract: "本土地平线传媒", account: "—", openAppId: "o2", detail: "开户申请：TikTok，1个账户", time: "2026-06-01 11:00:00", status: "已确认", platform: "B" },
      { id: "d9", from: "南屿出海营销有限公司", type: "开户需求", contract: "南屿出海营销有限公司", account: "—", openAppId: "o3", detail: "开户申请：TikTok，2个账户", time: "2026-05-05 09:14:55", status: "已确认", platform: "A" },
    ],

    /* —— 水单（10） —— */
    slips: [
      { id: "SL-20260714-002", contract: "山海广告集团", amount: 6500, time: "2026-07-14 15:47:10", status: "待确认", platform: "B" },
      { id: "SL-20260713-006", contract: "青柠文化传播", amount: 2200, time: "2026-07-13 11:26:03", status: "待确认", platform: "B" },
      { id: "SL-20260712-001", contract: "星河互娱科技有限公司", amount: 5000, time: "2026-07-12 09:08:15", status: "待确认", platform: "A" },
      { id: "SL-20260711-009", contract: "迈晨互动有限公司", amount: 4300, time: "2026-07-11 10:15:47", status: "待确认", platform: "A" },
      { id: "SL-20260702-005", contract: "星河互娱科技有限公司", amount: 8000, time: "2026-07-02 10:11:09", status: "已确认", platform: "A" },
      { id: "SL-20260701-014", contract: "南屿出海营销有限公司", amount: 12000, time: "2026-07-01 16:40:02", status: "已确认", platform: "A" },
      { id: "SL-20260620-008", contract: "本土地平线传媒", amount: 3000, time: "2026-06-20 10:12:44", status: "已驳回", platform: "B" },
      { id: "SL-20260615-003", contract: "星河互娱科技有限公司", amount: 8000, time: "2026-06-15 11:20:00", status: "已确认", platform: "A" },
      { id: "SL-20260528-002", contract: "星河互娱科技有限公司", amount: 3200, time: "2026-05-28 09:30:12", status: "已确认", platform: "A" },
      { id: "SL-20260510-004", contract: "星河互娱科技有限公司", amount: 1500, time: "2026-05-10 14:02:55", status: "已驳回", platform: "A" },
    ],

    /* —— 操作日志（20+，覆盖双端动作） —— */
    logs: [
      { time: "2026-07-14 18:20:41", action: "新增备注：XH_TT_Brand_01（Q2 品牌预算）", user: "张远" },
      { time: "2026-07-14 16:05:22", action: "确认需求：充值：HZ_TT_Local_01 $3,000.00", user: "王凯" },
      { time: "2026-07-14 15:47:10", action: "门户提交水单 SL-20260714-002", user: "山海广告集团" },
      { time: "2026-07-13 15:40:09", action: "提交资金需求：清零 SH_TT_Brand_01", user: "赵敏" },
      { time: "2026-07-13 11:26:03", action: "门户提交水单 SL-20260713-006", user: "青柠文化传播" },
      { time: "2026-07-13 10:05:12", action: "提交资金需求：减款 BW_TT_Pub_01 $2,000.00", user: "陈昊" },
      { time: "2026-07-13 09:58:30", action: "提交资金需求：充值 HZ_TT_Local_01 $3,000.00", user: "王凯" },
      { time: "2026-07-12 09:10:33", action: "提交资金需求：充值 XH_TT_UA_02 $5,000.00", user: "李薇" },
      { time: "2026-07-12 09:08:15", action: "门户提交水单 SL-20260712-001", user: "星河互娱科技有限公司" },
      { time: "2026-07-11 16:02:44", action: "门户提交开户申请：TikTok，2个账户", user: "山海广告集团" },
      { time: "2026-07-11 10:15:47", action: "门户提交水单 SL-20260711-009", user: "迈晨互动有限公司" },
      { time: "2026-07-10 14:22:01", action: "发起开户申请：TikTok，2个账户（星河互娱-HK）", user: "李薇" },
      { time: "2026-07-08 11:31:00", action: "确认需求：开户申请 Kwai，1个账户（星桥-广州）", user: "王凯" },
      { time: "2026-07-08 09:12:30", action: "发起开户申请：Kwai，1个账户（星桥-广州）", user: "王凯" },
      { time: "2026-07-02 10:24:18", action: "新建签约主体：星桥数字营销", user: "王凯" },
      { time: "2026-07-02 10:11:09", action: "门户提交水单 SL-20260702-005", user: "星河互娱科技有限公司" },
      { time: "2026-07-01 14:40:00", action: "确认水单 SL-20260701-014", user: "何蕾" },
      { time: "2026-07-01 09:20:15", action: "确认需求：开户申请 Kwai，1个账户（极光-BR）", user: "李薇" },
      { time: "2026-06-28 17:22:05", action: "新建签约主体：极光电商控股", user: "陈昊" },
      { time: "2026-06-21 10:02:44", action: "生成邀请注册链接：青柠文化传播", user: "刘洋" },
      { time: "2026-06-20 14:10:31", action: "驳回水单 SL-20260620-008（凭证不清晰）", user: "何蕾" },
      { time: "2026-06-20 13:45:02", action: "驳回需求：减款：NY_TT_Ecom_01 $1,200.00（金额有误）", user: "李薇" },
      { time: "2026-06-16 10:12:00", action: "确认需求：充值：XH_TT_Brand_01 $8,000.00", user: "李薇" },
      { time: "2026-06-15 11:20:00", action: "门户提交水单 SL-20260615-003", user: "星河互娱科技有限公司" },
      { time: "2026-06-02 09:05:40", action: "确认需求：开户申请 TikTok，1个账户（地平线主体）", user: "王凯" },
      { time: "2026-05-20 16:30:22", action: "新建签约主体：青柠文化传播", user: "刘洋" },
      { time: "2026-05-06 10:00:00", action: "确认需求：开户申请 TikTok，2个账户（南屿-SG）", user: "李薇" },
      { time: "2026-05-05 09:14:55", action: "门户提交开户申请：TikTok，2个账户", user: "南屿出海营销有限公司" },
    ],

    /* —— 门户端充值历史（6，属星河互娱） —— */
    portalHistory: [
      { id: "SL-20260712-001", contract: "星河互娱科技有限公司", time: "2026-07-12 09:08:15", status: "待充值", amount: 5000 },
      { id: "SL-20260702-005", contract: "星河互娱科技有限公司", time: "2026-07-02 10:11:09", status: "充值成功", amount: 8000 },
      { id: "SL-20260615-003", contract: "星河互娱科技有限公司", time: "2026-06-15 11:20:00", status: "充值成功", amount: 8000 },
      { id: "SL-20260528-002", contract: "星河互娱科技有限公司", time: "2026-05-28 09:30:12", status: "充值成功", amount: 3200 },
      { id: "SL-20260510-004", contract: "星河互娱科技有限公司", time: "2026-05-10 14:02:55", status: "驳回", amount: 1500 },
      { id: "SL-20260421-007", contract: "星河互娱科技有限公司", time: "2026-04-21 15:18:36", status: "充值成功", amount: 2600 },
      { id: "SL-20260701-014", contract: "南屿出海营销有限公司", time: "2026-07-01 16:40:02", status: "充值成功", amount: 12000 },
      { id: "SL-20260605-021", contract: "南屿出海营销有限公司", time: "2026-06-05 14:20:41", status: "充值成功", amount: 4500 },
    ],
  };

  const T = window.TIHU;

  /* 需要跨页闪烁提示的行（确认联动后由对应页面消费一次） */
  T.flashQueue = { accounts: [], openApps: [], demands: [] };

  /* 统一日志入口：所有提交 / 状态流转动作都走这里 */
  T.log = function (action, user) {
    T.logs.unshift({
      time: nowStr(),
      action,
      user: user || (T.roles[T.role] ? T.roles[T.role].label : "系统"),
    });
    T.save && T.save();
  };

  /* 派生字段一致：合同「下属账户数」= 账户实际计数 */
  T.recountContracts = function () {
    T.contracts.forEach((c) => {
      c.accounts = T.accounts.filter((a) => a.contract === c.name).length;
    });
  };

  /* 确认需求 → 深联动（资金：余额变动；开户：生成账户行） */
  T.confirmDemand = function (id, operator) {
    const d = T.demands.find((x) => x.id === id);
    if (!d || d.status !== "待确认") return null;
    d.status = "已确认";
    let msg = "已确认";
    if (d.type === "开户需求") {
      const o =
        T.openApps.find((x) => x.id === d.openAppId) ||
        T.openApps.find(
          (x) => x.contract === d.contract && x.status === "待开户" && x.platform === d.platform
        );
      if (o) {
        o.status = "开户完成";
        o.time = todayStr();
        const qty = Number(o.qty) || 1;
        for (let i = 0; i < qty; i++) {
          const acc = {
            id: "a-" + Math.random().toString(36).slice(2, 8),
            name: `${o.an || o.entity}_${pad(i + 1)}`,
            aid: "7" + String(Math.floor(1e17 + Math.random() * 8.9e17)),
            contract: o.contract,
            entity: o.entity,
            balance: 0,
            status: "活跃",
            opened: todayStr(),
            platform: o.platform,
            media: o.media || "TikTok",
            bc: o.bc ? String(o.bc).split(/[,，]\s*/) : [],
            pending: null,
            notes: [],
          };
          T.accounts.unshift(acc);
          T.flashQueue.accounts.push(acc.id);
        }
        T.flashQueue.openApps.push(o.id);
        T.recountContracts();
        msg = `已确认 · ${o.contract} 开户完成，已生成 ${qty} 个账户`;
      }
    } else {
      const a =
        T.accounts.find((x) => x.id === d.accountId) ||
        T.accounts.find((x) => d.account && d.account.includes(x.name));
      if (a) {
        const amt = Number(d.amount) || 0;
        if (d.kind === "充值") {
          a.balance += amt;
          msg = `已确认 · ${a.name} 余额 +$${fm(amt)}`;
        } else if (d.kind === "减款") {
          a.balance = Math.max(0, a.balance - amt);
          msg = `已确认 · ${a.name} 余额 -$${fm(amt)}`;
        } else if (d.kind === "清零") {
          a.balance = 0;
          msg = `已确认 · ${a.name} 余额已清零`;
        } else if (d.kind === "绑定BC") {
          a.bc = (d.bcList && d.bcList.length ? d.bcList : a.bc || []).slice();
          msg = `已确认 · ${a.name} 已绑定 ${(d.bcList || a.bc || []).join("、")}`;
        } else {
          msg = `已确认 · ${a.name}`;
        }
        a.pending = null;
        T.flashQueue.accounts.push(a.id);
      }
    }
    T.log(`确认需求：${d.detail}`, operator);
    T.save && T.save();
    return { demand: d, msg };
  };

  /* 驳回需求 → 已取消；资金类清 pending（余额不动），开户类保持待开户 */
  T.rejectDemand = function (id, reason, operator) {
    const d = T.demands.find((x) => x.id === id);
    if (!d || d.status !== "待确认") return null;
    d.status = "已取消";
    if (d.type === "资金需求") {
      const a =
        T.accounts.find((x) => x.id === d.accountId) ||
        T.accounts.find((x) => d.account && d.account.includes(x.name));
      if (a) {
        a.pending = null;
        T.flashQueue.accounts.push(a.id);
      }
    }
    T.log(`驳回需求：${d.detail}${reason ? `（${reason}）` : ""}`, operator);
    T.save && T.save();
    return { demand: d, msg: "已驳回 · 需求已取消" };
  };

  /* —— 本地持久化（v3：portalHistory 增加 contract 字段，旧缓存自动废弃） —— */
  (function persist() {
    const KEY = "tihu_demo_v3";
    try {
      localStorage.removeItem("tihu_demo_v1");
      localStorage.removeItem("tihu_demo_v2");
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        ["contracts", "openApps", "accounts", "demands", "slips", "logs", "portalHistory"].forEach(
          (k) => {
            if (saved[k]) T[k] = saved[k];
          }
        );
      }
    } catch (e) {}

    T.save = function () {
      if (T._noSave) return;
      try {
        localStorage.setItem(
          KEY,
          JSON.stringify({
            contracts: T.contracts,
            openApps: T.openApps,
            accounts: T.accounts,
            demands: T.demands,
            slips: T.slips,
            logs: T.logs,
            portalHistory: T.portalHistory || [],
          })
        );
      } catch (e) {}
    };

    T.reset = function () {
      T._noSave = true;
      try {
        localStorage.removeItem(KEY);
      } catch (e) {}
      location.reload();
    };

    setInterval(() => T.save && T.save(), 1500);
    window.addEventListener("beforeunload", () => T.save && T.save());
  })();

  T.recountContracts();
})();
