// Accepts 0912345678, 912345678 or +251912345678
export const normalizePhone = (value) => {
  const digits = value.replace(/[\s-]/g, "").replace(/^\+?251/, "").replace(/^0/, "");
  return /^[79]\d{8}$/.test(digits) ? `+251${digits}` : null;
};