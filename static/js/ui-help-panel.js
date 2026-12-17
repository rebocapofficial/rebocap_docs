/**
 * UI 帮助页：功能卡 ↔ 详情切换。
 * 渐进增强：无 JS 时所有小节照常显示；有 JS 时点击卡片只显示对应小节。
 * 不依赖 React，只用 DOM API；支持 Docusaurus 的 SPA 路由切换。
 */
(() => {
  if (window.__rbUiPanelInit) return;
  window.__rbUiPanelInit = true;

  document.documentElement.classList.add("rb-js");

  let scheduled = false;
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      initAll();
    });
  };

  const initAll = () => {
    // 仅本页：给右侧目录加上标记类，用于高亮面板级标题
    const toc = document.querySelector(".table-of-contents");
    if (toc) toc.classList.toggle("rb-toc", !!document.querySelector(".rb-hero"));

    document.querySelectorAll("article h2").forEach((h2) => {
      if (h2.dataset.rbInit === "1") return;

      // 本面板的范围：h2 之后、下一个 h2 之前的所有兄弟节点
      const nodes = [];
      let n = h2.nextElementSibling;
      while (n && n.tagName !== "H2") {
        nodes.push(n);
        n = n.nextElementSibling;
      }

      const hero = nodes.find((x) => x.classList && x.classList.contains("rb-hero"));
      const grid = hero
        ? hero.querySelector(".rb-feature-grid")
        : nodes.find((x) => x.classList && x.classList.contains("rb-feature-grid"));
      if (!grid) return;

      const cards = [...grid.querySelectorAll("a.rb-feature")];
      const sections = [];

      cards.forEach((card) => {
        const href = card.getAttribute("href") || "";
        if (!href.startsWith("#")) return;
        const id = decodeURIComponent(href.slice(1));
        const h3 = document.getElementById(id);
        if (!h3 || h3.tagName !== "H3" || !nodes.includes(h3)) return;

        // 小节内容：该 h3 起，到下一个 h3 / 全部展开按钮 / clear 为止
        const start = nodes.indexOf(h3);
        const content = [h3];
        for (let i = start + 1; i < nodes.length; i++) {
          const el = nodes[i];
          if (el.tagName === "H3") break;
          if (el.classList && (el.classList.contains("rb-all-wrap") || el.classList.contains("rb-clear"))) break;
          content.push(el);
        }
        sections.push({ card, h3, content });
      });

      if (!sections.length) return;

      const allWrap = nodes.find((x) => x.classList && x.classList.contains("rb-all-wrap"));
      const allBtn = allWrap ? allWrap.querySelector(".rb-all-toggle") : null;
      if (allWrap) allWrap.classList.add("rb-ready");
      let allOpen = false;
      let active = null;

      // 给当前选中的小节画一个常驻外框（绝对定位覆盖层，不改动正文 DOM）
      const host = h2.closest("article") || document.querySelector("article") || document.body;
      if (getComputedStyle(host).position === "static") host.style.position = "relative";
      const frame = document.createElement("div");
      frame.className = "rb-detail-frame";
      frame.setAttribute("aria-hidden", "true");
      host.appendChild(frame);

      const syncFrame = () => {
        if (!active || allOpen) {
          frame.style.display = "none";
          return;
        }
        const content = active.content;
        const first = content[0];
        const last = content[content.length - 1];
        const r1 = first.getBoundingClientRect();
        const r2 = last.getBoundingClientRect();
        const base = host.getBoundingClientRect();
        const pad = 12;
        const left = Math.min(r1.left, r2.left) - base.left - pad;
        const right = Math.max(r1.right, r2.right) - base.left + pad;
        const top = r1.top - base.top - pad;
        const bottom = r2.bottom - base.top + pad;
        frame.style.display = "block";
        frame.style.left = left + "px";
        frame.style.top = top + "px";
        frame.style.width = right - left + "px";
        frame.style.height = bottom - top + "px";
      };

      const showOnly = (activeH3) => {
        sections.forEach((s) => {
          const show = s.h3 === activeH3;
          s.content.forEach((el) => {
            el.hidden = !show;
          });
          s.card.classList.toggle("is-active", show);
          if (show) s.card.setAttribute("aria-current", "true");
          else s.card.removeAttribute("aria-current");
        });
      };

      const label = (btn, key, fallback) => btn.dataset[key] || fallback;

      const scrollToDetail = (h3) => {
        const nav = document.querySelector(".navbar");
        const navH = nav ? nav.getBoundingClientRect().height : 0;
        const vh = window.innerHeight || document.documentElement.clientHeight;
        // 标题停在视口上方约 70% 处，保留上文；只有标题还在更下方时才滚动
        const offset = Math.round(vh * 0.7);
        const absTop = h3.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, absTop - offset), behavior: "smooth" });
      };

      const flashHeading = (h3) => {
        document.querySelectorAll(".rb-detail-flash").forEach((el) => el.classList.remove("rb-detail-flash"));
        h3.classList.add("rb-detail-flash");
        setTimeout(() => h3.classList.remove("rb-detail-flash"), 1600);
      };

      const activate = (section, scroll) => {
        allOpen = false;
        active = section;
        showOnly(section.h3);
        if (allBtn) allBtn.textContent = label(allBtn, "allLabel", "全部展开");
        if (scroll) {
          scrollToDetail(section.h3);
          flashHeading(section.h3);
        }
        requestAnimationFrame(syncFrame);
      };

      const hashId = decodeURIComponent(location.hash.replace("#", ""));
      const initial = sections.find((s) => s.h3.id === hashId) || sections[0];
      active = initial;
      showOnly(initial.h3);
      requestAnimationFrame(syncFrame);

      grid.addEventListener("click", (event) => {
        const card = event.target.closest("a.rb-feature");
        if (!card || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const section = sections.find((s) => s.card === card);
        if (!section) return;
        event.preventDefault();
        activate(section, true);
      });

      if (allBtn) {
        allBtn.addEventListener("click", () => {
          allOpen = !allOpen;
          if (allOpen) {
            sections.forEach((s) =>
              s.content.forEach((el) => {
                el.hidden = false;
              })
            );
            allBtn.textContent = label(allBtn, "collapseLabel", "收起，按项查看");
            allBtn.setAttribute("aria-expanded", "true");
            frame.style.display = "none";
          } else {
            allBtn.setAttribute("aria-expanded", "false");
            activate(sections[0], false);
          }
        });
      }

      if (window.ResizeObserver) {
        const ro = new ResizeObserver(() => {
          if (frame.isConnected) requestAnimationFrame(syncFrame);
        });
        ro.observe(host);
      }
      window.addEventListener("resize", () => {
        if (frame.isConnected) requestAnimationFrame(syncFrame);
      });

      h2.dataset.rbInit = "1";
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schedule);
  } else {
    schedule();
  }

  // Docusaurus 是单页应用：路由切换后重新初始化
  const startObserver = () => {
    if (!document.body) return false;
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    return true;
  };
  if (!startObserver()) {
    document.addEventListener("DOMContentLoaded", startObserver);
  }
})();
