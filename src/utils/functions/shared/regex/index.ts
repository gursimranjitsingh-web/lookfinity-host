export const passwordRegex: RegExp =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\^$*.[\]{}()?"!@#%&/\\,><':;|_~`+=-])[A-Za-z\d^$*.[\]{}()?"!@#%&/\\,><':;|_~`+=-]{8,}$/;

export const emailRegex: RegExp =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/i;

export const confirmationCodeRegex: RegExp = /^(?:[0-9]\d*)$/;
