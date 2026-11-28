export function formatUSDT(value, decimals = 2) {
  const num = Number(value) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

export function formatToken(value, decimals = 0, symbol = 'AETHX') {
  const num = Number(value) || 0;
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
  return symbol ? `${formatted} ${symbol}` : formatted;
}

export function formatCompactCurrency(value) {
  const num = Number(value) || 0;
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2)}M`;
  if (num >= 1_000) return `$${(num / 1_000).toFixed(1)}K`;
  return formatUSDT(num);
}

export function formatPercent(value, decimals = 2) {
  const num = Number(value) || 0;
  return `${num.toFixed(decimals)}%`;
}

export function shortenAddress(address, start = 6, end = 4) {
  if (!address || typeof address !== 'string') return 'Not Connected';
  if (address.length <= start + end + 3) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}
