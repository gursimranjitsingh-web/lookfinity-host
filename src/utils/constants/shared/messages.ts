export const requiredMsg = "Field is required";

export const maxLengthMsg = "Too long!";

export const minLengthCbMsg = (min: number) =>
  `Atleast enter ${min} characters`;

export const maxLengthCbMsg = (max: number) =>
  `Maximum ${max} characters allowed`;

export const moreThanCbMsg = (more: number) =>
  `Value should be more than ${more}`;

export const alphaNumericMsg = "Only alphanumeric accepted";
export const startWithAlphaMsg = "Name must starts with alphabets";
export const domainTldMsg =
  "Domain contains invalid characters. Please select one of the suggested domains below or try entering a correct domain name";

export const urlMsg = "Invalid url address";

export const numberTypeError = "Field accepts number only";
export const negativeNumberError = "Field cannot be negative";
export const decimalExceedError =
  "Field must have 2 digits after decimal or less";
export const integerErrorMessage = "Field shhould not be in decimal";
export const urlMsgWithExample =
  "Please enter a valid URL (e.g., www.example.com or https://example.com)";
