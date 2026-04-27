export const formatPrice = (value) => {
  if (value === undefined || value === null) return "$0.00";
  
  if (value < 0.01) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumSignificantDigits: 2,
      maximumSignificantDigits: 4,
    }).format(value);
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatMarketCap = (value) => {
  if (!value) return "$0";
  
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    notation: "compact",
    compactDisplay: "short"
  });

  return formatter.format(value);
};

export const formatPercent = (value) => {
  if (value === undefined || value === null) return "0.00%";
  const formatted = Math.abs(value).toFixed(2) + "%";
  return value >= 0 ? `+${formatted}` : `−${formatted}`;
};

export const formatSupply = (value) => {
  if (!value) return "0";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
    notation: "compact",
    compactDisplay: "short"
  }).format(value);
};

export const formatCompact = (value) => {
  if (!value) return "0";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
    notation: "compact",
    compactDisplay: "short"
  }).format(value);
};
