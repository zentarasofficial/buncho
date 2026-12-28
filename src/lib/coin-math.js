export const COIN_VALUE_MINOR = { INR: 100, USD: 5 }; // 1 coin = ₹1 or $0.05
export const MAX_COINS_PER_PURCHASE = 50;
const MIN_CHARGE_MINOR = { INR: 100, USD: 100 }; // some money is always paid

export function coinSplit(priceMinor, balance, currency = 'INR') {
  const value = COIN_VALUE_MINOR[currency];
  const room = Math.floor((priceMinor - MIN_CHARGE_MINOR[currency]) / value);
  const coins = Math.max(0, Math.min(Math.floor(balance || 0), MAX_COINS_PER_PURCHASE, room));
  return { coins, payMinor: priceMinor - coins * value };
}