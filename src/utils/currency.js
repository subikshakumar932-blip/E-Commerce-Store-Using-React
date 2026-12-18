
const USD_TO_INR = 92.15;

export function formatINR(usdAmount) {
  const inrAmount = Number(usdAmount || 0) * USD_TO_INR;

  return `₹${inrAmount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function convertToINR(usdAmount) {
  return Number(usdAmount || 0) * USD_TO_INR;
}
