export const generateCode = (prefix: string): string => {
  const date = new Date();
  const ymd = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}${ymd}${random}`;
};

export const generateOtp = (): string => Math.floor(100000 + Math.random() * 900000).toString();
