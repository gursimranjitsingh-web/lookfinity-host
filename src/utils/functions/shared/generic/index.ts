import { UseFormSetError } from "react-hook-form";

const setFormErrors = (
  setError: UseFormSetError<any>,
  errorObj: Record<string, string>,
  options?: { shouldFocus: boolean },
) => {
  Object.keys(errorObj)?.forEach((key) =>
    setError(key, { message: errorObj[key] }, options),
  );
};

const generateDropdownItemsFromEnum = <T extends Record<string, any>>(
  Enum: T,
) =>
  Object.entries(Enum).map(([key, value]) => ({
    label: key,
    value,
  }));

const RoleNameCapitalizedCase = (value: string) => {
  return (
    value
      .split("_")
      .map((item: string) => item[0].toUpperCase().concat(item.slice(1)))
      .join(" ") ?? "-"
  );
};

function getUpperCaseCharacters(str: any) {
  const matches = str.match(/[A-Z]/g);
  return matches ? matches.join("") : "";
}

export {
  setFormErrors,
  generateDropdownItemsFromEnum,
  RoleNameCapitalizedCase,
  getUpperCaseCharacters,
};
