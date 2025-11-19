// const formatCurrencyValue = (amount: number, currencyCode?: string) => {
//   try {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: currencyCode || "INR",
//     }).format(amount);
//   } catch (error) {
//     return "0";
//   }
// };

const formatCurrencyValue = (amount: number, currencyCode?: string) => {
  const isAmalfaPage = window?.location?.href?.includes("amalfa");
  try {
    const currency = currencyCode || (isAmalfaPage ? "INR" : "USD");
    const locale = isAmalfaPage ? "en-IN" : "en-US";

    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
    }).format(amount);
  } catch (error) {
    return currencyCode === "INR" || isAmalfaPage ? "₹0.00" : "$0.00";
  }
};

const formatNumber = (value: number | string) => {
  try {
    return new Intl.NumberFormat().format(Math.round(parseFloat(`${value}`)));
  } catch (error) {
    return "0";
  }
};

const formatNumberWithCommas = (value: number | string) =>
  value?.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");

export { formatNumberWithCommas, formatNumber, formatCurrencyValue };
