window.$ = (sel, root = document) => root.querySelector(sel);
window.$$ = (sel, root = document) => [...root.querySelectorAll(sel)];

window.toast = (msg, type = "ok") => {
  let wrap = $(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3200);
};

window.openModal = (html) => {
  closeModal();
  const bd = document.createElement("div");
  bd.className = "modal-backdrop";
  bd.id = "modal-root";
  bd.innerHTML = html;
  bd.addEventListener("click", (e) => {
    if (e.target === bd) closeModal();
  });
  document.body.appendChild(bd);
  /* Esc 关闭 + 焦点入弹窗 */
  const onKey = (e) => {
    if (e.key === "Escape") closeModal();
  };
  document.addEventListener("keydown", onKey);
  bd._onKey = onKey;
  const first = bd.querySelector(
    "input:not([readonly]):not([type=hidden]):not([type=checkbox]), select, textarea, button"
  );
  if (first) setTimeout(() => first.focus(), 30);
  return bd;
};

window.closeModal = () => {
  const bd = $("#modal-root");
  if (bd && bd._onKey) document.removeEventListener("keydown", bd._onKey);
  bd && bd.remove();
};

window.fmtMoney = (n) =>
  Number(n).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

window.fmtDateTime = (d = new Date()) => {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(
    d.getMinutes()
  )}:${p(d.getSeconds())}`;
};

window.isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || "").trim());

window.badge = (status) => {
  const map = {
    待确认: "badge-wait",
    待开户: "badge-wait",
    待充值: "badge-wait",
    充值待确认: "badge-wait",
    减款待确认: "badge-wait",
    清零待确认: "badge-wait",
    绑定BC待确认: "badge-wait",
    已确认: "badge-ok",
    开户完成: "badge-ok",
    充值成功: "badge-ok",
    已处理: "badge-ok",
    活跃: "badge-ok",
    已驳回: "badge-bad",
    驳回: "badge-bad",
    封禁: "badge-bad",
    已取消: "badge-muted",
    冻结: "badge-muted",
  };
  const cls = map[status] || "badge-info";
  return `<span class="badge ${cls}">${status}</span>`;
};

/* 前端假分页：每页 per 条 */
window.paginate = (list, page = 1, per = 10) => {
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / per));
  const p = Math.min(Math.max(1, page), pages);
  return { rows: list.slice((p - 1) * per, p * per), total, page: p, pages, per };
};

window.route = () => location.hash.replace(/^#\/?/, "").split("?")[0] || "home";

window.go = (hash) => {
  location.hash = `#/${hash}`;
};

window.uid = (p) => `${p}-${Date.now().toString(36).slice(-6)}${Math.random().toString(36).slice(2, 5)}`;
