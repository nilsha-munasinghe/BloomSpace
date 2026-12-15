// Keep form validation independent so it can be tested with Node.js.
export const isValidPhoneNumber = (value) => {
  const digits = String(value ?? '').replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
};

export const isValidEventDate = (value) => {
  const dateText = String(value ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) return false;

  const date = new Date(`${dateText}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === dateText;
};

export const isValidEmail = (value) => {
  const email = String(value ?? '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isValidPassword = (value) => String(value ?? '').length >= 8;

export const isValidDisplayName = (value) => String(value ?? '').trim().length >= 2;

export const isValidGuestCount = (value) => {
  const count = Number(value || 1);
  return Number.isInteger(count) && count >= 1 && count <= 10000;
};
