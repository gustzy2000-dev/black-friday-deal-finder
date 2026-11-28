// DealHunt main — state, filtering, search and sorting.
//
// The controls all work on the same deal list: a search box (product or
// store text), category chips, a store dropdown, minimum-discount chips
// and a sort control. The page also reads its starting state from the
// URL (?q=, ?cat=, ?store=, ?min=, ?sort=) so a filtered view can be
// opened directly — that is how the screenshots show filters working.

import { CATEGORIES, DEALS, STORES } from "./data.js";
import { dealCard, discountPct, summaryBar } from "./views.js";

const state = {
  q: "",
  cat: "All",
  store: "All",
  min: 0,
  sort: "discount",
};

const grid = document.getElementById("deal-grid");
const summary = document.getElementById("summary");
const count = document.getElementById("result-count");
const searchInput = document.getElementById("search");
const categoryRow = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-select");
const discountRow = document.getElementById("discount-chips");
const sortSelect = document.getElementById("sort-select");

function readParams() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  const cat = params.get("cat");
  const store = params.get("store");
  const min = params.get("min");
  const sort = params.get("sort");
  if (q) state.q = q;
  if (cat && (cat === "All" || CATEGORIES.indexOf(cat) !== -1)) state.cat = cat;
  if (store && (store === "All" || STORES.indexOf(store) !== -1)) state.store = store;
  if (min && !Number.isNaN(Number(min))) state.min = Number(min);
  if (sort && ["discount", "price", "store"].indexOf(sort) !== -1) state.sort = sort;
}

function applyFilters(deals) {
  const needle = state.q.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.cat !== "All" && deal.category !== state.cat) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.min) return false;
    if (needle) {
      const hay = (deal.name + " " + deal.store + " " + deal.category).toLowerCase();
      if (hay.indexOf(needle) === -1) return false;
    }
    return true;
  });
}

function applySort(deals) {
  const sorted = deals.slice();
  if (state.sort === "discount") {
    sorted.sort((a, b) => discountPct(b) - discountPct(a));
  } else if (state.sort === "price") {
    sorted.sort((a, b) => a.sale - b.sale);
  } else if (state.sort === "store") {
    sorted.sort((a, b) => a.store.localeCompare(b.store) || discountPct(b) - discountPct(a));
  }
  return sorted;
}

function render() {
  const visible = applySort(applyFilters(DEALS));
  summary.innerHTML = summaryBar(visible);
  grid.innerHTML = visible.map(dealCard).join("");
  count.textContent =
    visible.length === DEALS.length
      ? "Showing all " + DEALS.length + " deals"
      : "Showing " + visible.length + " of " + DEALS.length + " deals";
}

function chipButton(label, value, active, onPick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "chip" + (active ? " chip-active" : "");
  button.textContent = label;
  button.addEventListener("click", () => {
    onPick(value);
    render();
    syncControls();
  });
  return button;
}

function syncControls() {
  searchInput.value = state.q;
  storeSelect.value = state.store;
  sortSelect.value = state.sort;
  categoryRow.querySelectorAll(".chip").forEach((button, index) => {
    const value = index === 0 ? "All" : CATEGORIES[index - 1];
    button.classList.toggle("chip-active", value === state.cat);
  });
  discountRow.querySelectorAll(".chip").forEach((button) => {
    button.classList.toggle("chip-active", Number(button.dataset.min) === state.min);
  });
}

function buildControls() {
  categoryRow.appendChild(
    chipButton("All categories", "All", state.cat === "All", (value) => {
      state.cat = value;
    })
  );
  CATEGORIES.forEach((category) => {
    categoryRow.appendChild(
      chipButton(category, category, state.cat === category, (value) => {
        state.cat = value;
      })
    );
  });

  STORES.forEach((store) => {
    const option = document.createElement("option");
    option.value = store;
    option.textContent = store;
    storeSelect.appendChild(option);
  });

  [
    { label: "All discounts", min: 0 },
    { label: "20%+", min: 20 },
    { label: "30%+", min: 30 },
    { label: "50%+", min: 50 },
  ].forEach((choice) => {
    const button = chipButton(choice.label, choice.min, state.min === choice.min, () => {
      state.min = choice.min;
    });
    button.dataset.min = String(choice.min);
    discountRow.appendChild(button);
  });

  searchInput.addEventListener("input", () => {
    state.q = searchInput.value;
    render();
  });
  storeSelect.addEventListener("change", () => {
    state.store = storeSelect.value;
    render();
  });
  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    render();
  });
}

readParams();
buildControls();
syncControls();
render();
