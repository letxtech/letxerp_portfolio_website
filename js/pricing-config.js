/*
 * LetX pricing config — edit prices HERE only.
 * Visitors whose device timezone is Sri Lanka or India see LKR, everyone else sees USD.
 * Test override: add ?currency=LKR or ?currency=USD to any page URL.
 */
(function (window) {
  "use strict";

  var PRICES = {
    USD: {
      symbol: "$",
      desktop: 119,
      essentialMonthly: 11,
      essentialAnnual: 91,
      coreMonthly: 19,
      coreAnnual: 169,
      coreSetup: 359
    },
    // TODO: confirm final LKR prices (these are placeholders at roughly 1 USD = 300 LKR)
    LKR: {
      symbol: "Rs. ",
      desktop: 29900,
      essentialMonthly: 2500,
      essentialAnnual: 25000,
      coreMonthly: 4500,
      coreAnnual: 49900,
      coreSetup: 120000
    }
  };

  var LKR_TIMEZONES = ["Asia/Colombo", "Asia/Kolkata", "Asia/Calcutta"];

  function detectCurrency() {
    try {
      var override = new URLSearchParams(window.location.search).get("currency");
      if (override && PRICES[override.toUpperCase()]) return override.toUpperCase();
    } catch (e) {}

    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (LKR_TIMEZONES.indexOf(tz) !== -1) return "LKR";
    } catch (e) {}

    return "USD";
  }

  var currency = detectCurrency();

  function format(key) {
    var set = PRICES[currency];
    var value = set[key];
    if (value === undefined) return "";
    return set.symbol + value.toLocaleString("en-US");
  }

  // Replaces the text of every [data-price="key"] element with the formatted price.
  function applyStatic(root) {
    var nodes = (root || document).querySelectorAll("[data-price]");
    for (var i = 0; i < nodes.length; i++) {
      var text = format(nodes[i].getAttribute("data-price"));
      if (text) nodes[i].textContent = text;
    }
  }

  window.LetxPricing = {
    currency: currency,
    format: format,
    applyStatic: applyStatic
  };
})(window);
