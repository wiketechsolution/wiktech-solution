export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value: string) {
  return /^[0-9+()\-\s]{7,20}$/.test(value.trim());
}

export function isRequired(value: string | undefined) {
  return (value ?? "").trim().length > 0;
}

export function isValidUrl(value: string) {
  if (!value.trim()) return true;
  try {
    new URL(value.startsWith("http") ? value : `https://${value}`);
    return true;
  } catch {
    return false;
  }
}
