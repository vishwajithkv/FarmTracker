export const trades = [
  { name: "Planting", unit: "plants" },
  { name: "Grafting", unit: "grafts" },
  { name: "Harvesting", unit: "kg" },
  { name: "General work", unit: "hours" },
];

export function getUnit(trade) {
  const selectedTrade = trades.find((item) => item.name === trade);
  if (selectedTrade) {
    return selectedTrade.unit;
  }
  return "units";
}

export function formatMoney(amount) {
  return "₹" + amount.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

export function formatDate(value) {
  if (!value) {
    return "—";
  }
  return value.slice(0, 10);
}
