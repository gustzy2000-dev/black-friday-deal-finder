// DealHunt views — everything that turns the deal data into HTML.
//
// Discounts are computed from sale and usual prices, never stored, so the
// numbers on a card always add up. The verdict is a rule on the discount:
// 30% or more is a REAL DEAL, 15–29% a GOOD DEAL, under 15% a WEAK DEAL.

import { CHECKED_AT } from "./data.js";

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function verdictFor(pct) {
  if (pct >= 30) {
    return {
      key: "real",
      label: "REAL DEAL",
      reason: pct + "% below its usual price at the same store",
    };
  }
  if (pct >= 15) {
    return {
      key: "good",
      label: "GOOD DEAL",
      reason: pct + "% off the usual price — a solid saving",
    };
  }
  return {
    key: "weak",
    label: "WEAK DEAL",
    reason: "Only " + pct + "% off — a routine sale, not a true low",
  };
}

export function money(amount) {
  return "$" + amount.toFixed(2).replace(/\.00$/, "");
}

export function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const verdict = verdictFor(pct);
  return (
    '<article class="deal-card" data-id="' + esc(deal.id) + '">' +
    '<div class="deal-top"><span class="deal-category">' + esc(deal.category) + "</span>" +
    '<span class="deal-discount">-' + pct + "%</span></div>" +
    '<h3 class="deal-name">' + esc(deal.name) + "</h3>" +
    '<p class="deal-store">' + esc(deal.store) + "</p>" +
    '<p class="deal-price"><span class="sale">' + money(deal.sale) + '</span> ' +
    '<span class="usual">' + money(deal.usual) + "</span></p>" +
    '<p class="deal-verdict verdict-' + verdict.key + '">' + verdict.label +
    '<span class="verdict-reason">' + esc(verdict.reason) + "</span></p>" +
    '<p class="deal-checked">Checked ' + esc(CHECKED_AT) + " · via " + esc(deal.source) + "</p>" +
    '<a class="deal-link" href="' + esc(deal.url) + '" target="_blank" rel="noopener">View deal at ' + esc(deal.store) + " &rarr;</a>" +
    "</article>"
  );
}

export function summaryBar(deals) {
  if (deals.length === 0) {
    return (
      '<div class="summary"><span class="summary-item">No deals match — try clearing a filter.</span></div>'
    );
  }
  const pcts = deals.map(discountPct);
  const total = deals.length;
  const avg = Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length);
  const best = Math.max.apply(null, pcts);
  const real = pcts.filter((p) => p >= 30).length;
  return (
    '<div class="summary">' +
    '<span class="summary-item"><strong>' + total + '</strong> deals shown</span>' +
    '<span class="summary-item">Avg discount <strong>' + avg + '%</strong></span>' +
    '<span class="summary-item">Best discount <strong>-' + best + '%</strong></span>' +
    '<span class="summary-item"><strong>' + real + '</strong> real deals (30%+ off)</span>' +
    "</div>"
  );
}
