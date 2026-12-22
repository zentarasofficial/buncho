// Shared by the server and the browser, so both always show the same price.
export const COIN_VALUE_MINOR = { INR: 100, USD: 5 }; // 1 coin = ₹1 or $0.05
const MIN_CHARGE_MINOR = { INR: 100, USD: 100 }; // smallest amount we send to Razorpay

export function coinSplit(priceMinor, balance, currency = 'INR') {
  const value = COIN_VALUE_MINOR[currency];
  const have = Math.max(0, Math.floor(balance || 0));
  const needed = Math.ceil(priceMinor / value);
  if (have > 0 && have >= needed) return { coins: needed, payMinor: 0 };

  let coins = have;
  if (priceMinor - coins * value < MIN_CHARGE_MINOR[currency]) {
    coins = Math.max(0, Math.floor((priceMinor - MIN_CHARGE_MINOR[currency]) / value));
  }
  return { coins, payMinor: priceMinor - coins * value };
}