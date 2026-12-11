/* Liberty Designers – personalization request form
   Any element with [data-personalize] opens the form.
     data-code="CL4"  data-name="Custom Charcuterie Board"  data-designs="A,B,C" (optional)
   No code = general "custom piece" request.
   The form builds a ready message and opens Text message or WhatsApp;
   the customer attaches the logo / photo in the chat right after.            */
(function () {
  var WA = "17728679776", PHONE = "+17728679776";
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var waLink = function (m) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(m); };
  var smsLink = function (m) { return "sms:" + PHONE + (isIOS ? "&" : "?") + "body=" + encodeURIComponent(m); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var ev = function (n, p) { try { if (window.gtag) window.gtag("event", n, p || {}); } catch (_) {} };

  var css = '\
.pz-bg{position:fixed;inset:0;z-index:200;background:rgba(20,24,28,.55);opacity:0;pointer-events:none;transition:opacity .2s ease}\
.pz-bg.on{opacity:1;pointer-events:auto}\
.pz{position:fixed;left:0;right:0;bottom:0;z-index:201;background:#fff;color:#2C333B;border-radius:20px 20px 0 0;max-width:560px;margin:0 auto;\
  max-height:92vh;max-height:92dvh;display:flex;flex-direction:column;transform:translateY(105%);transition:transform .3s cubic-bezier(.2,.8,.2,1);\
  box-shadow:0 -10px 30px rgba(0,0,0,.18);font-family:Montserrat,system-ui,-apple-system,"Segoe UI",sans-serif}\
.pz.on{transform:none}\
@media(min-width:700px){.pz{bottom:auto;top:50%;border-radius:20px;transform:translateY(-40%) scale(.98);opacity:0;pointer-events:none;transition:transform .25s cubic-bezier(.2,.8,.2,1),opacity .2s}\
  .pz.on{transform:translateY(-50%);opacity:1;pointer-events:auto}}\
.pz-head{padding:10px 18px 12px;border-bottom:1px solid #E8E3D7;position:relative}\
.pz-grab{width:40px;height:5px;border-radius:3px;background:#D9DCDF;margin:0 auto 10px}\
@media(min-width:700px){.pz-grab{display:none}.pz-head{padding-top:18px}}\
.pz-head small{display:block;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#C29637}\
.pz-head h3{font-size:18px;font-weight:800;line-height:1.25;margin-top:2px;padding-right:40px}\
.pz-x{position:absolute;right:12px;top:14px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#F1EDE4;color:#2C333B;border:0;cursor:pointer}\
.pz-body{padding:14px 18px 4px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}\
.pz label{display:block;font-size:13px;font-weight:700;margin:12px 0 6px}\
.pz label:first-child{margin-top:0}\
.pz label span{font-weight:500;color:#6B737A}\
.pz input,.pz textarea{width:100%;font:inherit;font-size:16px;color:#2C333B;background:#FAF8F3;border:1px solid #E1DACB;border-radius:12px;padding:11px 12px;outline:none;transition:border-color .2s,box-shadow .2s}\
.pz textarea{min-height:92px;resize:vertical;line-height:1.4}\
.pz input:focus,.pz textarea:focus{border-color:#D9AD4F;box-shadow:0 0 0 3px rgba(217,173,79,.25);background:#fff}\
.pz .err{border-color:#D0533F;box-shadow:0 0 0 3px rgba(208,83,63,.15)}\
.pz-designs{display:flex;gap:8px}\
.pz-designs button{flex:1;padding:10px 0;border-radius:12px;border:1px solid #E1DACB;background:#FAF8F3;font:inherit;font-weight:800;font-size:15px;color:#2C333B;cursor:pointer}\
.pz-designs button.on{background:#4E5860;border-color:#4E5860;color:#fff}\
.pz .pz-att{display:flex;gap:12px;align-items:flex-start;margin-top:14px;padding:12px;border-radius:12px;background:#FBF6EA;border:1px solid #E9D6A6;cursor:pointer;font-size:13px;line-height:1.4;font-weight:500}\
.pz .pz-att input{width:20px;height:20px;flex:none;margin-top:1px;accent-color:#4E5860}\
.pz .pz-att span{color:#4A4F55;font-weight:500}\
.pz-att b{display:block;font-size:14px;color:#2C333B}\
.pz-foot{padding:12px 18px calc(14px + env(safe-area-inset-bottom));border-top:1px solid #E8E3D7}\
.pz-foot p{font-size:12px;color:#6B737A;text-align:center;margin-bottom:10px}\
.pz-send{display:flex;gap:10px}\
.pz-send a{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;color:#fff;font-weight:800;font-size:15px;padding:14px 8px;border-radius:14px;text-decoration:none;transition:transform .15s}\
.pz-send a:active{transform:scale(.97)}\
.pz-send .sms{background:#0A84FF}.pz-send .wa{background:#25D366}\
.pz-done{display:none;padding:26px 22px calc(24px + env(safe-area-inset-bottom));text-align:center}\
.pz.sent .pz-head,.pz.sent .pz-body,.pz.sent .pz-foot{display:none}.pz.sent .pz-done{display:block}\
.pz-done .ok{width:56px;height:56px;border-radius:50%;background:#D9AD4F;display:grid;place-items:center;margin:0 auto 12px;color:#2C333B}\
.pz-done h3{font-size:19px;font-weight:800}\
.pz-done p{font-size:14px;color:#4A4F55;margin-top:8px;line-height:1.5}\
.pz-done .clip{margin-top:14px;background:#FBF6EA;border:1px solid #E9D6A6;border-radius:12px;padding:12px;font-size:14px;font-weight:600}\
.pz-done button{margin-top:16px;width:100%;padding:13px;border-radius:12px;border:0;background:#4E5860;color:#fff;font:inherit;font-weight:800;font-size:15px;cursor:pointer}\
.pz-btn{display:flex;align-items:center;justify-content:center;gap:6px;background:#fff;color:#4E5860;border:1.5px solid #4E5860;font-size:12px;font-weight:700;padding:8px;border-radius:10px;cursor:pointer;font-family:inherit;width:100%;transition:transform .15s,background .2s}\
.pz-btn:active{transform:scale(.97)}\
@media(hover:hover){.pz-btn:hover{background:#F4F1EA}}\
@media (prefers-reduced-motion:reduce){.pz,.pz-bg{transition:none}}';

  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var icWA = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>';
  var icSMS = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.6 3.4 6.1L4.6 21l4.2-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/></svg>';

  var bg = document.createElement("div"); bg.className = "pz-bg";
  var box = document.createElement("div"); box.className = "pz";
  box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-labelledby", "pzTitle");
  box.innerHTML =
    '<div class="pz-head"><div class="pz-grab"></div><small id="pzKicker">Personalize</small><h3 id="pzTitle"></h3>' +
    '<button class="pz-x" type="button" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<form class="pz-body" novalidate>' +
      '<div id="pzPieceWrap"><label for="pzPiece">What piece would you like?</label><input id="pzPiece" placeholder="e.g. cutting board, business sign, tray"></div>' +
      '<div id="pzDesignWrap"><label>Design</label><div class="pz-designs" id="pzDesigns"></div></div>' +
      '<label for="pzText">Name or text on the piece <span>(optional)</span></label>' +
      '<input id="pzText" placeholder="e.g. The Johnson Family · Est. 2015" autocomplete="off">' +
      '<label for="pzIdea">Tell us your idea</label>' +
      '<textarea id="pzIdea" placeholder="Size, wood, colors, style, occasion — anything that helps us understand what you want."></textarea>' +
      '<label for="pzWhen">When do you need it? <span>(optional)</span></label>' +
      '<input id="pzWhen" placeholder="e.g. Dec 20 · no rush" autocomplete="off">' +
      '<label for="pzName">Your name</label>' +
      '<input id="pzName" autocomplete="name" placeholder="First and last name">' +
      '<label class="pz-att"><input type="checkbox" id="pzAtt"><span><b>I have a logo, photo or sketch</b>You\'ll attach it in the chat right after sending.</span></label>' +
    '</form>' +
    '<div class="pz-foot"><p>Free design proposal · we reply with a quote</p><div class="pz-send">' +
      '<a class="sms" id="pzSms" href="#">' + icSMS + ' Text message</a>' +
      '<a class="wa" id="pzWa" href="#" target="_blank" rel="noopener">' + icWA + ' WhatsApp</a>' +
    '</div></div>' +
    '<div class="pz-done"><div class="ok"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>' +
      '<h3>Almost done!</h3><p>Your request is ready in the chat — just tap <b>send</b>.</p>' +
      '<div class="clip" id="pzClip">📎 Now attach your logo or photo in the same chat.</div>' +
      '<p>We\'ll reply with a free design and a quote.</p><button type="button" id="pzClose2">Done</button></div>';
  document.body.appendChild(bg); document.body.appendChild(box);

  var $ = function (id) { return document.getElementById(id); };
  var cur = {}, design = "", lastFocus = null;

  function setDesigns(list) {
    var wrap = $("pzDesignWrap"), d = $("pzDesigns");
    design = "";
    if (!list || !list.length) { wrap.style.display = "none"; d.innerHTML = ""; return; }
    wrap.style.display = "";
    d.innerHTML = list.map(function (x) { return '<button type="button" data-d="' + esc(x) + '">' + esc(x) + '</button>'; }).join("") +
      '<button type="button" data-d="?">Not sure</button>';
  }
  $("pzDesigns").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    design = b.dataset.d;
    [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); });
  });

  function message() {
    var L = ["Hi! I'd like a personalized piece (sent from libertydesigners.com)."];
    if (cur.code) {
      L.push("", "Piece: " + cur.code + (cur.name ? " – " + cur.name : ""));
      if (design) L.push("Design: " + (design === "?" ? "not sure yet" : cur.code + "-" + design));
      L.push("https://libertydesigners.com/p/" + cur.code + "/");
    } else {
      L.push("", "Piece: " + ($("pzPiece").value.trim() || "custom piece"));
    }
    var t = $("pzText").value.trim(), i = $("pzIdea").value.trim(), w = $("pzWhen").value.trim(), n = $("pzName").value.trim();
    if (t) L.push("Name/text on the piece: " + t);
    if (i) L.push("My idea: " + i);
    if (w) L.push("Needed by: " + w);
    if (n) L.push("", "Name: " + n);
    if ($("pzAtt").checked) L.push("", "📎 I'll attach my logo/photo next.");
    return L.join("\n");
  }
  function refresh() { var m = message(); $("pzSms").href = smsLink(m); $("pzWa").href = waLink(m); }
  box.addEventListener("input", refresh); box.addEventListener("change", refresh); $("pzDesigns").addEventListener("click", refresh);

  function valid() {
    var ok = true, first = null;
    function need(el, cond) { el.classList.toggle("err", !cond); if (!cond) { ok = false; first = first || el; } }
    need($("pzIdea"), $("pzIdea").value.trim() || $("pzText").value.trim());
    need($("pzName"), $("pzName").value.trim());
    if (!cur.code) need($("pzPiece"), $("pzPiece").value.trim() || $("pzIdea").value.trim());
    if (first) { first.focus(); first.scrollIntoView({block: "center", behavior: "smooth"}); }
    return ok;
  }
  ["pzSms", "pzWa"].forEach(function (id) {
    $(id).addEventListener("click", function (e) {
      if (!valid()) { e.preventDefault(); return; }
      refresh();
      ev("generate_lead", { method: id === "pzSms" ? "text_message" : "whatsapp", item: cur.code || "custom", form: "personalize" });
      $("pzClip").style.display = $("pzAtt").checked ? "" : "none";
      setTimeout(function () { box.classList.add("sent"); }, 400);
    });
  });

  function open(opts) {
    cur = opts || {};
    lastFocus = document.activeElement;
    box.classList.remove("sent");
    box.querySelectorAll(".err").forEach(function (el) { el.classList.remove("err"); });
    $("pzKicker").textContent = cur.code ? "Personalize · " + cur.code : "Custom request";
    $("pzTitle").textContent = cur.code ? (cur.name || cur.code) : "Tell us about your custom piece";
    $("pzPieceWrap").style.display = cur.code ? "none" : "";
    setDesigns(cur.designs);
    refresh();
    bg.classList.add("on"); box.classList.add("on");
    document.documentElement.style.overflow = "hidden";
    ev("personalize_start", { item: cur.code || "custom" });
    setTimeout(function () { (cur.code ? $("pzText") : $("pzPiece")).focus({preventScroll: true}); }, 320);
  }
  function close() {
    bg.classList.remove("on"); box.classList.remove("on");
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll: true});
  }
  bg.onclick = close; box.querySelector(".pz-x").onclick = close; $("pzClose2").onclick = close;
  box.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("on")) close(); });

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-personalize]") : null;
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    open({ code: t.dataset.code || "", name: t.dataset.name || "", designs: t.dataset.designs ? t.dataset.designs.split(",") : null });
  }, true);

  window.LDPersonalize = { open: open, close: close };
})();
