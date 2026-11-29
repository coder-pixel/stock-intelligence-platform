export function formatCurrency(value: number, maximumFractionDigits = 2) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(value)
}

export function formatIndexValue(value: number) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(value)
}

export function formatSigned(value: number, maximumFractionDigits = 2) {
  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: maximumFractionDigits,
    maximumFractionDigits,
  }).format(Math.abs(value))
  return `${value >= 0 ? "+" : "−"}${formatted}`
}

export function formatPercent(value: number) {
  return `${value >= 0 ? "+" : "−"}${Math.abs(value).toFixed(2)}%`
}

export function formatDateLabel(value: string, options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }) {
  return new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...options }).format(new Date(value))
}
