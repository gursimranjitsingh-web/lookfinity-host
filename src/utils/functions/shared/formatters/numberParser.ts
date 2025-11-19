export const parseCommaSeparatedNumber = (
  value: string | number,
  asInteger: boolean = false,
): number => {
  if (typeof value === "number") {
    return asInteger ? Math.floor(value) : value;
  }
  if (!value) return 0;

  // Remove commas and convert to number
  const cleanValue = String(value).replace(/,/g, "");
  const parsed = asInteger ? parseInt(cleanValue, 10) : parseFloat(cleanValue);
  return isNaN(parsed) ? 0 : parsed;
};
