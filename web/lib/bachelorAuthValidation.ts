export const MAX_PROFILE_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_PROFILE_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

export const NEPAL_BACHELOR_COLLEGES = [
  'Amrit Science Campus (ASCOL), Lainchaur',
  'Patan Multiple Campus, Patan Dhoka',
  'Bhaktapur Multiple Campus, Dudhpati',
  'St. Xavier\'s College, Maitighar',
  'Kathford International College of Engineering & Management',
  'Deerwalk Institute of Technology, Sifal',
  'Prime College, Khusibu',
  'New Summit College, Shantinagar',
  'Nagarjuna College of Information Technology, Lalitpur',
  'Sagarmatha College of Science & Technology, Sanepa',
  'Texas International College, Mitrapark',
  'Academia International College, Gwarko',
  'Himalaya College of Engineering, Chyasal',
  'Kathmandu BernHardt College, Bafal',
  'Orchid International College, Gaushala',
  'Trinity International College, Dillibazar',
  'Vedas College, Jawalakhel',
  'Prithvi Narayan Campus, Pokhara',
  'Soch College of Information Technology, Pokhara',
  'Mahendra Morang Adarsha Multiple Campus, Biratnagar',
  'Birendra Multiple Campus, Bharatpur',
  'Butwal Multiple Campus, Butwal',
  'Siddhanath Science Campus, Mahendranagar',
  'Mahendra Multiple Campus, Nepalgunj',
  'Ramswaroop Ramsagar Multiple Campus, Janakpur',
];

export const PREVIOUS_EDUCATION_SUGGESTIONS = [
  '+2 Science (NEB)',
  'A-Levels (Cambridge)',
  'Diploma in Computer Engineering (CTEVT)',
  '+2 Management (Computer Science)',
  'Equivalent Higher Secondary',
];

export interface ValidationResult<T = string> {
  valid: boolean;
  value?: T;
  error?: string;
}

export function validateFullName(raw: string): ValidationResult<string> {
  const trimmed = typeof raw === 'string' ? raw.trim().replace(/\s+/g, ' ') : '';
  if (!trimmed) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'Full name must be at least 2 characters.' };
  }
  if (trimmed.length > 100) {
    return { valid: false, error: 'Full name must be 100 characters or fewer.' };
  }
  return { valid: true, value: trimmed };
}

export function validateEmailAddress(raw: string): ValidationResult<string> {
  const trimmed = typeof raw === 'string' ? raw.trim() : '';
  if (!trimmed) {
    return { valid: false, error: 'Email address is required.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed) || trimmed.length > 200) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true, value: trimmed };
}

export function validateAndNormalizePhoneNumber(raw: string): ValidationResult<string> {
  const input = typeof raw === 'string' ? raw.trim() : '';
  if (!input) {
    return { valid: false, error: 'Mobile number is required.' };
  }

  // Extract country code if present; default to +977
  let countryCode = '+977';
  let rest = input;
  const codeMatch = input.match(/^(\+\d{1,4})\s*(.*)$/);
  if (codeMatch) {
    countryCode = codeMatch[1];
    rest = codeMatch[2];
  } else if (input.startsWith('00')) {
    const intlMatch = input.match(/^00(\d{1,4})\s*(.*)$/);
    if (intlMatch) {
      countryCode = `+${intlMatch[1]}`;
      rest = intlMatch[2];
    }
  }

  const digits = rest.replace(/\D/g, '');
  if (!digits) {
    return { valid: false, error: 'Please enter your mobile number.' };
  }

  if (countryCode === '+977') {
    // Nepal mobile numbers are 10 digits (e.g. 98XXXXXXXX, 97XXXXXXXX, 96XXXXXXXX)
    if (digits.length !== 10 || !/^9[6-8]\d{8}$/.test(digits)) {
      return {
        valid: false,
        error: 'Please enter a valid 10-digit Nepal mobile number (e.g. 98XXXXXXXX).',
      };
    }
  } else if (digits.length < 7 || digits.length > 15) {
    return {
      valid: false,
      error: 'Please enter a valid international mobile number (7–15 digits).',
    };
  }

  const normalized = `${countryCode} ${digits}`;
  if (normalized.length > 30) {
    return { valid: false, error: 'Mobile number is too long.' };
  }

  return { valid: true, value: normalized };
}

export function validateCurrentCollege(raw: string): ValidationResult<string> {
  const trimmed = typeof raw === 'string' ? raw.trim().replace(/\s+/g, ' ') : '';
  if (!trimmed) {
    return { valid: false, error: 'Please enter your currently studying college.' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'College name must be at least 2 characters.' };
  }
  if (trimmed.length > 160) {
    return { valid: false, error: 'College name must be 160 characters or fewer.' };
  }
  return { valid: true, value: trimmed };
}

export function validateSelectedSemester(
  semester: number,
  availableSemesters: number[] = [1, 2, 3, 4, 5, 6, 7, 8]
): ValidationResult<number> {
  if (!Number.isInteger(semester) || !availableSemesters.includes(semester)) {
    return {
      valid: false,
      error: 'Please select a valid semester from the curriculum.',
    };
  }
  return { valid: true, value: semester };
}

export function deriveAcademicYearFromSemester(semesterNumber: number): 1 | 2 | 3 | 4 {
  const clamped = Math.max(1, Math.min(8, Math.floor(semesterNumber || 1)));
  return Math.ceil(clamped / 2) as 1 | 2 | 3 | 4;
}

export function validateProfileImageFile(file: {
  type: string;
  size: number;
  name?: string;
}): ValidationResult<{ contentType: string; extension: string }> {
  let type = (file.type || '').toLowerCase().trim();
  if (!type && file.name) {
    const lowerName = file.name.toLowerCase();
    if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) type = 'image/jpeg';
    else if (lowerName.endsWith('.png')) type = 'image/png';
    else if (lowerName.endsWith('.webp')) type = 'image/webp';
  }
  if (!ALLOWED_PROFILE_IMAGE_TYPES.has(type)) {
    return {
      valid: false,
      error: 'Please choose a JPG, JPEG, PNG, or WebP image file.',
    };
  }
  if (!file.size || file.size <= 0) {
    return { valid: false, error: 'Selected image file is empty.' };
  }
  if (file.size > MAX_PROFILE_IMAGE_BYTES) {
    return {
      valid: false,
      error: 'Profile picture must be 5 MB or smaller.',
    };
  }

  const ext =
    type === 'image/png'
      ? 'png'
      : type === 'image/webp'
      ? 'webp'
      : 'jpg';
  return { valid: true, value: { contentType: type, extension: ext } };
}
