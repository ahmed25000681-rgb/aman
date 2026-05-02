
/**
 * Security Service for real technical checks
 */

export async function getNetworkInfo() {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    return {
      ip: data.ip,
      provider: data.org,
      city: data.city,
      country: data.country_name,
      secure: window.location.protocol === 'https:',
      vpn: data.proxy || false
    };
  } catch (error) {
    console.error("Error fetching network info:", error);
    return null;
  }
}

export function analyzeBrowserSecurity() {
  const ua = navigator.userAgent;
  const isIncognito = false; // Hard to detect reliably in modern browsers
  
  return {
    userAgent: ua,
    cookiesEnabled: navigator.cookieEnabled,
    platform: navigator.platform,
    language: navigator.language,
    isModern: !/MSIE|Trident/.test(ua)
  };
}

/**
 * Checks a password against HaveIBeenPwned API using K-Anonymity
 * This is 100% secure as the full password is never sent.
 */
import sha1 from 'js-sha1';

export async function checkPasswordBreach(password: string): Promise<number> {
  const hash = (sha1 as any)(password).toUpperCase();
  const prefix = hash.substring(0, 5);
  const suffix = hash.substring(5);
  
  try {
    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
    const text = await response.text();
    const lines = text.split('\n');
    
    for (const line of lines) {
      const [lineSuffix, count] = line.split(':');
      if (lineSuffix.trim() === suffix) {
        return parseInt(count);
      }
    }
    return 0;
  } catch (error) {
    console.error("Breach check failed:", error);
    return -1;
  }
}
