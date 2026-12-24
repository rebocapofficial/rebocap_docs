/**
 * 本地化旧锚点 → 规范锚点（canonical id）。
 *
 * 兼容锚点写法（与 scripts/ANCHOR_COMPATIBILITY.md 的别名锚点一致）：
 *   <span id="旧本地化 slug" class="legacy-anchor-alias"
 *         data-canonical-id="英文规范 slug" aria-hidden="true"></span>
 *
 * 只有带 data-canonical-id 的锚点会触发；现有 223 个历史兼容锚点不受影响。
 * 旧地址仍能直接定位（别名锚点是 SSR 生成的）；本脚本只负责把地址栏里的
 * hash 换成规范 id，这样后续切换语言时 Docusaurus 会把规范 hash 带到目标语言页。
 */
(() => {
  if (window.__rbAnchorCanonicalInit) return;
  window.__rbAnchorCanonicalInit = true;

  const getDecodedHash = () => {
    const raw = window.location.hash;
    if (!raw || raw.length < 2) return "";
    try {
      return decodeURIComponent(raw.slice(1));
    } catch {
      return raw.slice(1);
    }
  };

  const normalize = () => {
    const id = getDecodedHash();
    if (!id) return;
    const el = document.getElementById(id);
    const canonical = el && el.getAttribute("data-canonical-id");
    if (!canonical || canonical === id) return;
    if (!document.getElementById(canonical)) return;

    const url =
      window.location.pathname + window.location.search + "#" + canonical;
    window.history.replaceState(window.history.state, "", url);
    // 通知 Docusaurus 的 history 订阅者（语言切换菜单读取 location.hash）。
    window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
  };

  const schedule = () => requestAnimationFrame(normalize);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schedule, { once: true });
  } else {
    schedule();
  }
  window.addEventListener("hashchange", schedule);
  window.addEventListener("popstate", schedule);

  // Docusaurus 是 SPA：路由切换后重新检查当前 hash。
  const startObserver = () => {
    if (!document.body) return false;
    new MutationObserver(schedule).observe(document.body, {
      childList: true,
      subtree: true,
    });
    return true;
  };
  if (!startObserver()) {
    document.addEventListener("DOMContentLoaded", startObserver, { once: true });
  }
})();
