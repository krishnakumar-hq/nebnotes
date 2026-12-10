export const MIN_NEW_ACCOUNT_PASSWORD_LENGTH = 15;
export const DISPOSABLE_EMAIL_ERROR =
  'Temporary or disposable email addresses are not supported. Please register using a permanent email address.';

// Curated from the CC0 list at https://github.com/disposable-email-domains/disposable-email-domains.
const disposableEmailDomains = new Set([
  '10minutemail.co.uk',
  '10minutemail.com',
  '10minutemail.de',
  '10minutemail.net',
  '10minutemail.us',
  'dispostable.com',
  'dropmail.me',
  'emailfake.com',
  'emailondeck.com',
  'fakeinbox.com',
  'getnada.com',
  'grr.la',
  'guerrillamail.com',
  'guerrillamail.net',
  'guerrillamail.org',
  'inboxkitten.com',
  'mailcatch.com',
  'maildrop.cc',
  'mailinator.com',
  'mailinator.net',
  'mailinator.org',
  'mailnesia.com',
  'mintemail.com',
  'minuteinbox.com',
  'mohmal.com',
  'mytemp.email',
  'sharklasers.com',
  'spam4.me',
  'temp-mail.org',
  'tempail.com',
  'tempr.email',
  'throwawaymail.com',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
]);

function getEmailDomain(email: string): string | null {
  const trimmedEmail = email.trim();
  const separator = trimmedEmail.lastIndexOf('@');
  if (separator <= 0 || separator === trimmedEmail.length - 1 || trimmedEmail.indexOf('@') !== separator) {
    return null;
  }

  const rawDomain = trimmedEmail.slice(separator + 1);
  if (/\s/.test(rawDomain)) return null;

  try {
    const url = new URL(`https://${rawDomain}`);
    if (url.pathname !== '/' || url.search || url.hash || url.port || url.username || url.password) {
      return null;
    }

    const domain = url.hostname.toLowerCase().replace(/\.$/, '');
    return domain.includes('.') ? domain : null;
  } catch {
    return null;
  }
}

export function isDisposableEmailAddress(email: string): boolean {
  const domain = getEmailDomain(email);
  if (!domain) return false;

  const labels = domain.split('.');
  for (let index = 0; index < labels.length - 1; index += 1) {
    if (disposableEmailDomains.has(labels.slice(index).join('.'))) return true;
  }
  return false;
}

export function getRegistrationEmailError(email: string): string | null {
  return isDisposableEmailAddress(email) ? DISPOSABLE_EMAIL_ERROR : null;
}

export function getRegistrationPasswordError(password: string): string | null {
  return Array.from(password).length < MIN_NEW_ACCOUNT_PASSWORD_LENGTH
    ? `Password must be at least ${MIN_NEW_ACCOUNT_PASSWORD_LENGTH} characters long.`
    : null;
}
