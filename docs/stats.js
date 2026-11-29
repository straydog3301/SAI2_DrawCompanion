// DrawCompanion 官網流量統計（送到授權後台的 Supabase；不用 cookie、不存 IP）
// 記錄：進站（view）、按下載（download）、按免費試用（trial）、開始結帳（buy）
// 網址加上 ?ref=threads 這類標記可以分辨來源；網址加 ?nostats 之後，這個瀏覽器就不再被記錄（開發者自己用）
(function () {
  "use strict";
  var API = "https://lmegfdmegznkiqerhght.supabase.co/functions/v1/stats/hit";
  var q = location.search;
  try {
    if (/[?&]nostats(=|&|$)/.test(q)) localStorage.setItem("dc_nostats", "1");
    if (localStorage.getItem("dc_nostats")) return;
  } catch (e) { /* 無痕模式等情況讀不到就照常記錄 */ }
  if (location.hostname !== "straydog3301.github.io") return;

  var path = location.pathname;
  var lang = /\/en\//.test(path) ? "en" : /\/ja\//.test(path) ? "ja" : "zh";
  var page = (path.split("/").pop() || "index").replace(/\.html$/, "") || "index";

  var ref = null;
  var m = q.match(/[?&]ref=([A-Za-z0-9_.-]{1,40})/);
  try {
    if (m) sessionStorage.setItem("dc_ref", m[1].toLowerCase());
    ref = sessionStorage.getItem("dc_ref");
  } catch (e) { ref = m ? m[1].toLowerCase() : null; }

  var from = null;
  try {
    var r = document.referrer ? new URL(document.referrer).hostname : "";
    if (r && r !== location.hostname) from = r.toLowerCase();
  } catch (e) { /* */ }

  function send(event) {
    var body = JSON.stringify({ e: event, l: lang, p: page, r: ref, f: from });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: "text/plain" }))) return;
    } catch (e) { /* */ }
    try {
      fetch(API, { method: "POST", body: body, keepalive: true, mode: "no-cors", headers: { "content-type": "text/plain" } });
    } catch (e) { /* */ }
  }

  function kind(href) {
    if (/DrawCompanion2\.zip/.test(href)) return "download";
    if (/gumroad\.com\/l\/drawcompanion-14day/.test(href)) return "trial";
    if (/gumroad\.com\/l\/drawcompanion(\b|$)/.test(href)) return "buy";
    return null;
  }

  send("view");
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    var k = a && kind(a.href);
    if (k) send(k);
  }, true);
  // 中文購買頁的綠界結帳表單
  document.addEventListener("submit", function (ev) {
    var f = ev.target, ok = document.getElementById("agree");
    if (f && f.id === "buy-form" && (!ok || ok.checked)) send("buy");
  }, true);
})();
