const getEnumValueByKey = <T>(
  obj: Record<string, T>,
  key: string,
): T | undefined => {
  if (Object.prototype.hasOwnProperty.call(obj, key)) {
    return obj[key];
  }
  return undefined;
};

export { getEnumValueByKey };
