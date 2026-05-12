export function formatNumber(value: number, digits = 2) {
  if (!Number.isFinite(value)) return "";
  return value
    .toLocaleString("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    })
    .replace(/,/g, " ");
}

export function formatInt(value: number) {
  if (!Number.isFinite(value)) return "";
  return Math.round(value).toLocaleString("en-US").replace(/,/g, "");
}

export function formatUtcTime(ts: number) {
  const date = new Date(ts * 1000);
  return `${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
}

