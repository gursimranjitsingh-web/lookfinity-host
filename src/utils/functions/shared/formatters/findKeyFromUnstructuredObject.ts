function findKeyFromUnstructuredObject(obj: any, targetKey: string): any {
  if (Object.prototype.hasOwnProperty.call(obj, targetKey)) {
    return obj[targetKey];
  }

  for (const key in obj) {
    if (typeof obj[key] === "object" && obj[key] !== null) {
      const result = findKeyFromUnstructuredObject(obj[key], targetKey);
      if (result !== undefined) {
        return result;
      }
    }
  }

  return undefined;
}

export { findKeyFromUnstructuredObject };
