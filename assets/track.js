/* Liberty Designers – Google Analytics events (GA4 G-GC5BE2B4PH)
   order_start   : tapped an "Order" button (item = product code when known)
   view_item     : opened a catalog photo
   save_photo    : tapped "Save photo"
   generate_lead : chose Text message / WhatsApp / Call (method + item)   */
(function () {
  var lastItem = "";
  function send(name, params) {
    try { if (window.gtag) window.gtag("event", name, params || {}); } catch (_) {}
  }
  function codeFrom(el) {
    if (el.id === "lbOrder") { var c = document.getElementById("lbCode"); if (c && c.textContent) return c.textContent.trim(); }
    var t = (el.textContent || "");
    try { t += " " + decodeURIComponent(el.getAttribute("href") || ""); } catch (_) {}
    var m = t.match(/\border\s+([A-Z]{1,2}\d+(?:-[ABC])?)\b/i);
    return m ? m[1].toUpperCase() : "";
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("a,button") : null;
    if (!el) return;

    // choice inside the Text/WhatsApp sheet = a real lead
    if (el.id === "optSms" || el.id === "optWa") {
      send("generate_lead", { method: el.id === "optSms" ? "text_message" : "whatsapp", item: lastItem || "general" });
      return;
    }
    // catalog photo opened
    if (el.classList.contains("ph") && el.dataset.code) {
      send("view_item", { item: el.dataset.code });
      return;
    }
    if (/save photo/i.test(el.textContent || "")) {
      var c = document.getElementById("lbCode");
      send("save_photo", { item: (c && c.textContent) || "" });
      return;
    }
    var href = el.getAttribute("href") || "";
    var inSheet = el.closest("#sheet");
    // "Order" buttons (home page data-order, catalog wa.me order buttons, lightbox "Order here")
    if (!inSheet && (el.hasAttribute("data-order") || /^Order/i.test((el.textContent || "").trim()) ||
        (href.indexOf("https://wa.me/") === 0 && !el.closest("footer") && document.getElementById("sheet")))) {
      lastItem = codeFrom(el);
      send("order_start", { item: lastItem || "general" });
      return;
    }
    // direct contact links (footer, links page, call)
    if (href.indexOf("https://wa.me/") === 0) send("generate_lead", { method: "whatsapp", item: "general" });
    else if (href.indexOf("tel:") === 0) send("generate_lead", { method: "phone_call", item: "general" });
    else if (href.indexOf("sms:") === 0) send("generate_lead", { method: "text_message", item: "general" });
    else if (href.indexOf("m.me/") > -1) send("generate_lead", { method: "messenger", item: "general" });
  }, true);
})();
