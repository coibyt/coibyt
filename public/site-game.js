/* VaraaAi prize wheel for a salon's own website (2026-12-18).
 * <script src="https://varaaai.com/site-game.js" data-salon="SLUG" async></script>
 * Optional: data-locale="fi|en|vi" (else the page's lang), data-bottom="92" (px above the bottom),
 * data-wait="#cookie:not([hidden])" (no button and no opening while that is on the page).
 * Asks varaaai.com whether the salon's wheel is on today; if not, it adds nothing. */
(function () {
  var me = document.currentScript;
  if (!me || window.__varaaaiGame) return;
  window.__varaaaiGame = true;
  var base = new URL(me.src).origin;
  var slug = me.getAttribute("data-salon");
  if (!slug) return;
  var lang = (me.getAttribute("data-locale") || document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  var locale = lang === "fi" || lang === "vi" ? lang : "en";
  var bottom = parseInt(me.getAttribute("data-bottom") || "20", 10);
  var wait = me.getAttribute("data-wait");
  var KEY = "varaaai_site_game_" + slug, DAY = 864e5;
  // A friend's invite link: ?qua=CODE on the salon's page.
  var ref = (new URLSearchParams(location.search).get("qua") || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 16);
  var T = { fi: ["Avaa lahjapyörä", "Sulje"], vi: ["Mở vòng quay quà", "Đóng"], en: ["Open the prize wheel", "Close"] }[locale];

  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function write(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function blocked() { try { return !!(wait && document.querySelector(wait)); } catch (e) { return false; } }

  fetch(base + "/api/site-game/public?slug=" + encodeURIComponent(slug) + "&locale=" + locale)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (g) { if (g && g.on) start(g); })
    .catch(function () {});

  function start(g) {
    var hub = g.hub || "#2b0e1e", rim = g.rim || "#b08d57";
    var css = document.createElement("style");
    css.textContent =
      ".vg-fab{position:fixed;left:16px;z-index:2147483000;width:58px;height:58px;border:0;border-radius:50%;cursor:pointer;display:grid;place-items:center;font-size:26px;color:#fff;box-shadow:0 16px 36px -12px rgba(0,0,0,.55);animation:vg-bob 2.4s ease-in-out infinite}" +
      ".vg-fab svg{width:27px;height:27px}.vg-fab[hidden]{display:none}@keyframes vg-bob{50%{transform:translateY(-4px) rotate(-6deg)}}" +
      "@media (prefers-reduced-motion:reduce){.vg-fab{animation:none}}" +
      ".vg-dlg{border:0;padding:0;border-radius:26px;width:min(440px,calc(100vw - 16px));height:min(860px,calc(100dvh - 16px));max-height:none;overflow:hidden;background:#fff}" +
      ".vg-dlg::backdrop{background:rgba(15,8,14,.72)}.vg-dlg iframe{display:block;width:100%;height:100%;border:0}" +
      ".vg-x{position:absolute;right:10px;top:10px;z-index:2;width:44px;height:44px;border-radius:50%;border:1px solid rgba(0,0,0,.15);background:#fff;color:#222;font-size:24px;line-height:1;cursor:pointer}";
    document.head.appendChild(css);

    var fab = document.createElement("button");
    fab.type = "button";
    fab.className = "vg-fab";
    fab.setAttribute("aria-label", T[0]);
    fab.title = T[0];
    fab.style.bottom = bottom + "px";
    fab.style.background = hub;
    fab.style.boxShadow = "0 16px 36px -12px rgba(0,0,0,.55),0 0 0 3px " + rim;
    if (g.icon) fab.textContent = g.icon;
    else fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>';

    var dlg = document.createElement("dialog");
    dlg.className = "vg-dlg";
    dlg.setAttribute("aria-label", T[0]);
    var x = document.createElement("button");
    x.type = "button";
    x.className = "vg-x";
    x.setAttribute("aria-label", T[1]);
    x.textContent = "×";
    x.onclick = function () { dlg.close(); };
    dlg.appendChild(x);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    document.body.appendChild(fab);
    document.body.appendChild(dlg);

    function open() {
      if (dlg.open) return;
      if (!dlg.querySelector("iframe")) {
        var f = document.createElement("iframe");
        f.src = base + "/embed/" + encodeURIComponent(slug) + "/game?locale=" + locale + (ref ? "&ref=" + ref : "");
        f.title = T[0];
        f.allow = "vibrate; clipboard-write; web-share";
        dlg.appendChild(f);
      }
      var m = read(); m.shownAt = Date.now(); write(m);
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    }
    fab.onclick = open;

    // Keeps out of the way of the site's own card (cookies), and opens by itself once a week at most.
    setInterval(function () { fab.hidden = blocked(); }, 800);
    fab.hidden = blocked();
    var m = read();
    var auto = function () { if (!blocked() && !dlg.open) open(); };
    // Came through a friend's link: open as soon as the cookie card is out of the way.
    if (ref) return setTimeout(function first() { blocked() ? setTimeout(first, 1000) : auto(); }, 600);
    if (m.shownAt && Date.now() - m.shownAt < 7 * DAY) return;
    if (g.showTimer) setTimeout(function again() { blocked() ? setTimeout(again, 3000) : auto(); }, (g.seconds || 30) * 1000);
    if (g.showExit) setTimeout(function () {
      document.addEventListener("mouseout", function leave(e) {
        if (!e.relatedTarget && e.clientY <= 0) { document.removeEventListener("mouseout", leave); auto(); }
      });
    }, 10000);
  }
})();
