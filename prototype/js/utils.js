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

/* ============================================================
   共享表单组件：自定义下拉 uiSelect / 自定义日历 uiDate
   —— 两端（admin/portal）共用，视觉由各自 CSS token 主题化
   —— 浮层挂到 body + position:fixed，逃出 overflow 容器不被裁切
   ============================================================ */
window.escAttr = (s) =>
  String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

(function uiControls() {
  let floatEl = null;
  let floatAnchor = null;

  function closeFloat() {
    if (floatEl) floatEl.remove();
    if (floatAnchor) floatAnchor.classList.remove("ui-open");
    floatEl = null;
    floatAnchor = null;
  }
  function placeFloat(anchor, panel, { matchWidth = true, gap = 4 } = {}) {
    const r = anchor.getBoundingClientRect();
    panel.style.position = "fixed";
    panel.style.left = r.left + "px";
    if (matchWidth) panel.style.minWidth = r.width + "px";
    document.body.appendChild(panel);
    const ph = panel.offsetHeight;
    const below = window.innerHeight - r.bottom;
    if (below < ph + gap && r.top > below) {
      panel.style.top = Math.max(8, r.top - ph - gap) + "px";
    } else {
      panel.style.top = r.bottom + gap + "px";
    }
    // 右缘不溢出
    const pw = panel.offsetWidth;
    if (r.left + pw > window.innerWidth - 8) {
      panel.style.left = Math.max(8, window.innerWidth - 8 - pw) + "px";
    }
  }
  function openFloat(anchor, panel, opts) {
    closeFloat();
    floatEl = panel;
    floatAnchor = anchor;
    anchor.classList.add("ui-open");
    placeFloat(anchor, panel, opts);
  }
  // 关闭：外点 / 滚动 / 缩放 / Esc
  document.addEventListener("mousedown", (e) => {
    if (!floatEl) return;
    if (floatEl.contains(e.target) || (floatAnchor && floatAnchor.contains(e.target))) return;
    closeFloat();
  });
  window.addEventListener("scroll", () => floatEl && closeFloat(), true);
  window.addEventListener("resize", () => floatEl && closeFloat());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && floatEl) closeFloat();
  });
  window.uiCloseFloat = closeFloat;

  /* ---------- 把既有内联下拉列表钉到 body（逃出 overflow 裁切）---------- */
  const pinned = new Set();
  window.uiPinPanel = (anchor, panel, onClose, { matchWidth = true } = {}) => {
    if (!panel._pinned) {
      panel._origParent = panel.parentNode;
      panel._origNext = panel.nextSibling;
      panel._pinned = true;
    }
    panel._owner = anchor;
    panel._onClose = onClose;
    document.body.appendChild(panel);
    const r = anchor.getBoundingClientRect();
    panel.style.position = "fixed";
    panel.style.zIndex = "3000";
    panel.style.right = "auto";
    if (matchWidth) panel.style.width = r.width + "px";
    panel.style.left = r.left + "px";
    const ph = panel.offsetHeight;
    const below = window.innerHeight - r.bottom;
    panel.style.top =
      (below < ph + 6 && r.top > below ? Math.max(8, r.top - ph - 6) : r.bottom + 6) + "px";
    // 右缘不溢出
    const pw = panel.offsetWidth;
    if (r.left + pw > window.innerWidth - 8) {
      panel.style.left = Math.max(8, window.innerWidth - 8 - pw) + "px";
    }
    pinned.add(panel);
  };
  window.uiUnpinPanel = (panel) => {
    if (!panel || !panel._pinned) return;
    ["position", "zIndex", "right", "width", "left", "top"].forEach((k) => (panel.style[k] = ""));
    if (panel._origParent) panel._origParent.insertBefore(panel, panel._origNext);
    panel._pinned = false;
    pinned.delete(panel);
  };
  document.addEventListener("mousedown", (e) => {
    pinned.forEach((panel) => {
      if (panel.contains(e.target) || (panel._owner && panel._owner.contains(e.target))) return;
      panel._onClose && panel._onClose();
    });
  }, true);
  window.addEventListener("scroll", () => pinned.forEach((p) => p._onClose && p._onClose()), true);

  /* ---------- 自定义下拉 ---------- */
  window.uiSelectHtml = (id, options, { value = "", placeholder = "请选择", cls = "" } = {}) => {
    const opts = options.map((o) => (typeof o === "string" ? { v: o, label: o } : o));
    const sel = opts.find((o) => String(o.v) === String(value));
    const data = escAttr(JSON.stringify(opts));
    return `<div class="ui-sel ${cls}" id="${id}" data-value="${escAttr(value)}" data-opts="${data}" data-ph="${escAttr(
      placeholder
    )}" tabindex="0" role="combobox" aria-haspopup="listbox">
      <span class="ui-sel-label${sel ? "" : " ph"}">${sel ? sel.label : placeholder}</span>
      <svg class="ui-sel-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
    </div>`;
  };
  window.uiSelVal = (id) => {
    const el = typeof id === "string" ? document.getElementById(id) : id;
    return el ? el.dataset.value || "" : "";
  };
  window.uiSelSet = (id, v) => {
    const el = document.getElementById(id);
    if (!el) return;
    const opts = JSON.parse(el.dataset.opts || "[]");
    const o = opts.find((x) => String(x.v) === String(v));
    el.dataset.value = v == null ? "" : v;
    const label = el.querySelector(".ui-sel-label");
    label.textContent = o ? o.label : el.dataset.ph;
    label.classList.toggle("ph", !o);
  };
  function openSelect(root) {
    const opts = JSON.parse(root.dataset.opts || "[]");
    const cur = root.dataset.value;
    const panel = document.createElement("div");
    panel.className = "ui-pop ui-sel-pop";
    panel.innerHTML = opts
      .map(
        (o) =>
          `<div class="ui-opt${String(o.v) === String(cur) ? " sel" : ""}" data-v="${escAttr(o.v)}">${o.label}</div>`
      )
      .join("");
    panel.addEventListener("mousedown", (e) => {
      const it = e.target.closest(".ui-opt");
      if (!it) return;
      e.preventDefault();
      uiSelSet(root.id, it.dataset.v);
      uiCloseFloat();
      root.dispatchEvent(new Event("change", { bubbles: true }));
    });
    openFloat(root, panel, { matchWidth: true });
  }
  document.addEventListener("click", (e) => {
    const root = e.target.closest(".ui-sel");
    if (root) {
      if (floatAnchor === root) uiCloseFloat();
      else openSelect(root);
    }
  });
  document.addEventListener("keydown", (e) => {
    const root = document.activeElement && document.activeElement.classList?.contains("ui-sel")
      ? document.activeElement
      : null;
    if (!root) return;
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      if (floatAnchor !== root) openSelect(root);
    }
  });

  /* ---------- 自定义日历 ---------- */
  const P2 = (n) => String(n).padStart(2, "0");
  window.uiDateHtml = (id, { value = "", placeholder = "年 / 月 / 日" } = {}) =>
    `<div class="ui-date" id="${id}" data-value="${escAttr(value)}" tabindex="0" role="button">
      <span class="ui-date-label${value ? "" : " ph"}">${value || placeholder}</span>
      <svg class="ui-date-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/></svg>
    </div>`;
  window.uiDateVal = (id) => {
    const el = typeof id === "string" ? document.getElementById(id) : id;
    return el ? el.dataset.value || "" : "";
  };
  function setDate(root, val) {
    root.dataset.value = val || "";
    const label = root.querySelector(".ui-date-label");
    label.textContent = val || root.dataset.ph || "年 / 月 / 日";
    label.classList.toggle("ph", !val);
    root.dispatchEvent(new Event("change", { bubbles: true }));
  }
  window.uiDateSet = (id, val) => {
    const el = document.getElementById(id);
    if (el) setDate(el, val || "");
  };
  function drawCal(panel, root, viewY, viewM) {
    const today = new Date();
    const cur = root.dataset.value ? new Date(root.dataset.value + "T00:00:00") : null;
    const first = new Date(viewY, viewM, 1);
    const startDow = first.getDay();
    const daysIn = new Date(viewY, viewM + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= daysIn; d++) cells.push(d);
    const isSame = (d, D) => D && D.getFullYear() === viewY && D.getMonth() === viewM && D.getDate() === d;
    panel.innerHTML = `
      <div class="ui-cal-hd">
        <span class="ui-cal-title">${viewY} 年 ${P2(viewM + 1)} 月</span>
        <span class="ui-cal-nav">
          <button type="button" class="ui-cal-btn" data-nav="-1" aria-label="上一月"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></button>
          <button type="button" class="ui-cal-btn" data-nav="1" aria-label="下一月"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button>
        </span>
      </div>
      <div class="ui-cal-grid ui-cal-dow">${["日", "一", "二", "三", "四", "五", "六"]
        .map((w) => `<span class="ui-cal-w">${w}</span>`)
        .join("")}</div>
      <div class="ui-cal-grid">${cells
        .map((d) =>
          d == null
            ? `<span class="ui-cal-cell empty"></span>`
            : `<button type="button" class="ui-cal-cell${isSame(d, cur) ? " sel" : ""}${
                isSame(d, today) ? " today" : ""
              }" data-d="${d}">${d}</button>`
        )
        .join("")}</div>
      <div class="ui-cal-ft">
        <button type="button" class="ui-cal-link" data-act="clear">清除</button>
        <button type="button" class="ui-cal-link" data-act="today">今天</button>
      </div>`;
  }
  function openDate(root) {
    const panel = document.createElement("div");
    panel.className = "ui-pop ui-cal";
    const base = root.dataset.value ? new Date(root.dataset.value + "T00:00:00") : new Date();
    let vy = base.getFullYear();
    let vm = base.getMonth();
    const rerender = () => drawCal(panel, root, vy, vm);
    rerender();
    panel.addEventListener("mousedown", (e) => {
      const nav = e.target.closest("[data-nav]");
      const day = e.target.closest("[data-d]");
      const act = e.target.closest("[data-act]");
      if (nav) {
        e.preventDefault();
        vm += Number(nav.dataset.nav);
        if (vm < 0) { vm = 11; vy--; } else if (vm > 11) { vm = 0; vy++; }
        rerender();
      } else if (day) {
        e.preventDefault();
        setDate(root, `${vy}-${P2(vm + 1)}-${P2(Number(day.dataset.d))}`);
        uiCloseFloat();
      } else if (act) {
        e.preventDefault();
        if (act.dataset.act === "clear") {
          setDate(root, "");
          uiCloseFloat();
        } else {
          const t = new Date();
          setDate(root, `${t.getFullYear()}-${P2(t.getMonth() + 1)}-${P2(t.getDate())}`);
          uiCloseFloat();
        }
      }
    });
    openFloat(root, panel, { matchWidth: false });
  }
  document.addEventListener("click", (e) => {
    const root = e.target.closest(".ui-date");
    if (root) {
      if (floatAnchor === root) uiCloseFloat();
      else openDate(root);
    }
  });
  document.addEventListener("keydown", (e) => {
    const root = document.activeElement && document.activeElement.classList?.contains("ui-date")
      ? document.activeElement
      : null;
    if (!root) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (floatAnchor !== root) openDate(root);
    }
  });
})();
