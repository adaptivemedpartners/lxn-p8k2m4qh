// Airport -> Canada Transfers instructional video pop-up (vow site).
// data-auto="1" on the script tag: open the overlay every time the page loads.
(function () {
  var me = document.currentScript;
  var AUTO = !!(me && me.getAttribute("data-auto") === "1");
  var SRC = "assets/airport-to-canada-transfers.mp4";
  var POSTER = "assets/airport-to-canada-transfers.jpg";

  var css =
    ".vv-bar{position:sticky;top:0;z-index:8500;display:flex;justify-content:center;padding:calc(8px + env(safe-area-inset-top)) 10px 8px;" +
    "background:linear-gradient(180deg,#fffaf7 0%,#f8eef1 100%);border-bottom:1px solid rgba(184,160,122,.45);box-shadow:0 2px 10px rgba(61,51,54,.08)}" +
    ".vv-open{font-family:Nunito,system-ui,sans-serif;font-weight:700;font-size:1rem;letter-spacing:.01em;color:#fff;background:#b88996;border:2px solid #b8a07a;border-radius:999px;" +
    "padding:10px 20px;cursor:pointer;box-shadow:0 4px 14px rgba(61,51,54,.22);-webkit-tap-highlight-color:transparent;max-width:100%}" +
    ".vv-open:active{background:#a5768a}" +
    ".vv-ov{position:fixed;inset:0;z-index:20000;display:flex;flex-direction:column;align-items:center;background:rgba(40,30,33,.97);color:#fffdfb;" +
    "font-family:Nunito,system-ui,sans-serif;padding:calc(8px + env(safe-area-inset-top)) 10px calc(10px + env(safe-area-inset-bottom));overflow:hidden}" +
    ".vv-ov[hidden]{display:none!important}" +
    ".vv-head{width:100%;max-width:560px;display:flex;align-items:flex-start;gap:8px;flex:none}" +
    ".vv-titles{flex:1;text-align:center;padding-left:44px}" +
    ".vv-kicker{margin:0;font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:#c9b896;font-weight:700}" +
    ".vv-title{margin:2px 0 0;font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:clamp(1.45rem,6.2vw,2.1rem);line-height:1.15;color:#fffdfb}" +
    ".vv-sub{margin:3px 0 0;font-size:.86rem;line-height:1.3;color:#f0dde3}" +
    ".vv-x{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff;font-size:1.7rem;line-height:1;cursor:pointer;padding:0}" +
    ".vv-stage{position:relative;flex:1 1 auto;min-height:0;width:100%;max-width:560px;display:flex;align-items:center;justify-content:center;margin:8px 0}" +
    ".vv-vid{max-width:100%;max-height:100%;width:auto;height:100%;border-radius:14px;background:#000;box-shadow:0 10px 30px rgba(0,0,0,.5)}" +
    ".vv-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:92px;height:92px;border-radius:50%;border:3px solid #fff;background:rgba(184,137,150,.92);" +
    "color:#fff;font-size:2.4rem;line-height:1;padding:0 0 0 6px;cursor:pointer;box-shadow:0 8px 26px rgba(0,0,0,.45)}" +
    ".vv-play[hidden]{display:none}" +
    ".vv-foot{flex:none;display:flex;justify-content:center;width:100%}" +
    ".vv-close{font-family:Nunito,system-ui,sans-serif;font-weight:700;font-size:1rem;color:#3d3336;background:#fbf7f2;border:2px solid #b8a07a;border-radius:999px;padding:10px 34px;cursor:pointer}" +
    "body.vv-lock{overflow:hidden!important}";

  function init() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    var bar = document.createElement("div");
    bar.className = "vv-bar"; bar.id = "vv-bar";
    bar.innerHTML = '<button type="button" class="vv-open" id="vv-reopen" aria-haspopup="dialog">\u25B6 Airport \u2192 Transfers video</button>';
    document.body.insertBefore(bar, document.body.firstChild);

    var ov = document.createElement("div");
    ov.className = "vv-ov"; ov.id = "vv-overlay"; ov.hidden = true;
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "vv-title");
    ov.innerHTML =
      '<div class="vv-head"><div class="vv-titles">' +
      '<p class="vv-kicker">Please watch before you arrive</p>' +
      '<h2 class="vv-title" id="vv-title">Watch first: Airport \u2192 Canada Transfers</h2>' +
      '<p class="vv-sub">How to get from your plane to the Canada Transfers shuttle (3 min)</p>' +
      '</div><button type="button" class="vv-x" id="vv-x" aria-label="Close video">\u00D7</button></div>' +
      '<div class="vv-stage"><video class="vv-vid" id="vv-video" controls playsinline webkit-playsinline preload="metadata" poster="' + POSTER + '">' +
      '<source src="' + SRC + '" type="video/mp4"></video>' +
      '<button type="button" class="vv-play" id="vv-play" aria-label="Play video">\u25B6</button></div>' +
      '<div class="vv-foot"><button type="button" class="vv-close" id="vv-close">Close</button></div>';
    document.body.appendChild(ov);

    var vid = ov.querySelector("#vv-video"), play = ov.querySelector("#vv-play");
    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      ov.hidden = false;
      document.body.classList.add("vv-lock");
      try { ov.querySelector("#vv-x").focus({ preventScroll: true }); } catch (e) {}
    }
    function close() {
      try { vid.pause(); } catch (e) {}
      ov.hidden = true;
      document.body.classList.remove("vv-lock");
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
    }
    bar.querySelector("button").addEventListener("click", open);
    ov.querySelector("#vv-x").addEventListener("click", close);
    ov.querySelector("#vv-close").addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if ((e.key === "Escape" || e.key === "Esc") && !ov.hidden) close(); });
    play.addEventListener("click", function () { var p = vid.play(); if (p && p.catch) p.catch(function () {}); });
    vid.addEventListener("play", function () { play.hidden = true; });
    vid.addEventListener("pause", function () { if (!vid.ended) play.hidden = false; });
    vid.addEventListener("ended", function () { play.hidden = false; });

    // pageshow fires on normal loads and on back/forward cache restores, so it opens every time.
    if (AUTO) { open(); window.addEventListener("pageshow", function () { if (ov.hidden) open(); }); }
  }
  if (document.body) init(); else document.addEventListener("DOMContentLoaded", init);
})();
