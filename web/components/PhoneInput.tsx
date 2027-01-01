'use client';

import React, { useEffect, useState } from 'react';

const COUNTRY_CODES = [
  { code: '+977', country: 'Nepal (नेपाल)', flag: '🇳🇵' },
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+1', country: 'USA / Canada', flag: '🇺🇸' },
  { code: '+44', country: 'United Kingdom', flag: '🇬🇧' },
  { code: '+61', country: 'Australia', flag: '🇦🇺' },
  { code: '+971', country: 'United Arab Emirates', flag: '🇦🇪' },
  { code: '+81', country: 'Japan', flag: '🇯🇵' },
  { code: '+82', country: 'South Korea', flag: '🇰🇷' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩' },
  { code: '+92', country: 'Pakistan', flag: '🇵🇰' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+64', country: 'New Zealand', flag: '🇳🇿' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
  { code: '+60', country: 'Malaysia', flag: '🇲🇾' },
  { code: '+63', country: 'Philippines', flag: '🇵🇭' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+39', country: 'Italy', flag: '🇮🇹' },
  { code: '+34', country: 'Spain', flag: '🇪🇸' },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+974', country: 'Qatar', flag: '🇶🇦' },
  { code: '+965', country: 'Kuwait', flag: '🇰🇼' },
  { code: '+968', country: 'Oman', flag: '🇴🇲' },
  { code: '+973', country: 'Bahrain', flag: '🇧🇭' },
  { code: '+962', country: 'Jordan', flag: '🇯🇴' },
  { code: '+90', country: 'Türkiye', flag: '🇹🇷' },
  { code: '+7', country: 'Russia / Kazakhstan', flag: '🇷🇺' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷' },
  { code: '+52', country: 'Mexico', flag: '🇲🇽' },
  { code: '+20', country: 'Egypt', flag: '🇪🇬' },
  { code: '+94', country: 'Sri Lanka', flag: '🇱🇰' },
  { code: '+95', country: 'Myanmar', flag: '🇲🇲' },
  { code: '+66', country: 'Thailand', flag: '🇹🇭' },
  { code: '+84', country: 'Vietnam', flag: '🇻🇳' },
  { code: '+62', country: 'Indonesia', flag: '🇮🇩' },
  { code: '+353', country: 'Ireland', flag: '🇮🇪' },
  { code: '+31', country: 'Netherlands', flag: '🇳🇱' },
  { code: '+46', country: 'Sweden', flag: '🇸🇪' },
  { code: '+47', country: 'Norway', flag: '🇳🇴' },
  { code: '+45', country: 'Denmark', flag: '🇩🇰' },
  { code: '+41', country: 'Switzerland', flag: '🇨🇭' },
];

interface PhoneInputProps {
  value: string;
  onChange: (fullNumber: string) => void;
  error?: string;
  required?: boolean;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  error,
  required = true,
}) => {
  const [countryCode, setCountryCode] = useState('+977');
  const [localNumber, setLocalNumber] = useState(() => {
    if (value && value.startsWith('+')) {
      const match = COUNTRY_CODES.find((c) => value.startsWith(c.code));
      if (match) {
        return value.slice(match.code.length).trim();
      }
    }
    return value || '';
  });

  // Keep the split country/local controls in sync when a profile loads asynchronously.
  useEffect(() => {
    const normalizedValue = value.trim();
    const matchedCode = normalizedValue.startsWith('+')
      ? [...COUNTRY_CODES]
          .sort((left, right) => right.code.length - left.code.length)
          .find((country) => normalizedValue.startsWith(country.code))
      : undefined;

    if (matchedCode) {
      setCountryCode(matchedCode.code);
      setLocalNumber(normalizedValue.slice(matchedCode.code.length).trim().replace(/\D/g, ''));
    } else if (!normalizedValue) {
      setCountryCode('+977');
      setLocalNumber('');
    }
  }, [value]);

  const handleCountryChange = (newCode: string) => {
    setCountryCode(newCode);
    if (localNumber.trim()) {
      onChange(`${newCode} ${localNumber.trim()}`);
    } else {
      onChange('');
    }
  };

  const handleNumberChange = (raw: string) => {
    // Keep only numbers and spaces/hyphens
    const cleaned = raw.replace(/[^\d\s-]/g, '');
    setLocalNumber(cleaned);
    const digitsOnly = cleaned.replace(/\D/g, '');
    if (digitsOnly.length > 0) {
      onChange(`${countryCode} ${digitsOnly}`);
    } else {
      onChange('');
    }
  };

  return (
    <div className="space-y-1.5">
      <label htmlFor="student-phone" className="block text-xs font-semibold text-[#1D1D1F]">
        Mobile Phone Number {required && <span className="text-rose-500">*</span>}
      </label>

      <div className="flex gap-2">
        {/* Country Code Selector */}
        <select
          value={countryCode}
          aria-label="Country calling code"
          onChange={(e) => handleCountryChange(e.target.value)}
          className="w-[42%] min-w-0 max-w-44 bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-2 py-2.5 text-xs sm:text-sm font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition-colors shrink-0"
        >
          {COUNTRY_CODES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.code} ({c.country})
            </option>
          ))}
        </select>

        {/* Local Number Input */}
        <input
          id="student-phone"
          type="tel"
          value={localNumber}
          onChange={(e) => handleNumberChange(e.target.value)}
          placeholder={countryCode === '+977' ? '98XXXXXXXX' : 'Mobile number'}
          required={required}
          className="min-w-0 flex-1 bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] transition-colors"
        />
      </div>

      <p className="text-[11px] text-[#86868B] leading-relaxed">
        Stored in your student profile for contact. No SMS message or OTP code is sent.
      </p>

      {error && (
        <p className="text-xs text-rose-500 font-medium">
          {error}
        </p>
      )}
    </div>
  );
};
