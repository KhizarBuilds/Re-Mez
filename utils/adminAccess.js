const OWNER_EMAILS = [
  "khizeraly2004@gmail.com",
];

export const normalizeEmail = (value = "") =>
  String(value).trim().toLowerCase();

export const isOwnerEmail = (email) =>
  OWNER_EMAILS.includes(normalizeEmail(email));

export const OWNER_EMAILS_NOTE =
  "Update OWNER_EMAILS in utils/adminAccess.js with your real email.";
