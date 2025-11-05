const REFERRAL_COOKIE = "referral";
const REFERRAL_LS = "referral";

function setCookie(name: string, value: string, days: number) {
  if (typeof document === "undefined") return;
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = "; expires=" + date.toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value || "")}${expires}; path=/; samesite=lax`;
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
  }
  return null;
}

function eraseCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; Max-Age=0; path=/; samesite=lax`;
}

export function saveReferral(code: string) {
  if (!code) return;
  setCookie(REFERRAL_COOKIE, code, 30);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(REFERRAL_LS, code);
    } catch {}
  }
}

export function getReferral(): string | null {
  const fromCookie = getCookie(REFERRAL_COOKIE);
  if (fromCookie) return fromCookie;
  if (typeof window !== "undefined") {
    try {
      const v = window.localStorage.getItem(REFERRAL_LS);
      return v;
    } catch {}
  }
  return null;
}

export function clearReferral() {
  eraseCookie(REFERRAL_COOKIE);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(REFERRAL_LS);
    } catch {}
  }
}


