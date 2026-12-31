/** Checks shared by the contact form and the server, so the clinic can always call a lead back. */

/** At least two letters, in any script. */
export const isValidName = (value: string) => /\p{L}.*\p{L}/u.test(value.trim());

/** Digits with optional +, spaces, dashes or brackets; 10 to 13 digits in all (mobile, STD landline or international). */
export function isValidPhone(value: string) {
  const v = value.trim();
  const digits = v.replace(/\D/g, "");
  return /^\+?[\d\s()-]+$/.test(v) && digits.length >= 10 && digits.length <= 13 && !/^(\d)\1+$/.test(digits);
}

export const NAME_HELP = "Please enter your name.";
export const PHONE_HELP = "Please enter a valid phone number with at least 10 digits, so we can call you.";
