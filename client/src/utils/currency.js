export const USD_RATE = 155;

export const formatPrice = (price, currency) =>
  currency === "USD"
    ? `$${Math.round(Number(price) / USD_RATE).toLocaleString("en-US")}`
    : `${Number(price).toLocaleString("en-US")} ETB`;