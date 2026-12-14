'use client';

import React, { useState } from 'react';

const COUNTRY_CODES = [
  { code: '+977', country: 'Nepal (नेपाल)', flag: '🇳🇵', length: 10 },
  { code: '+91', country: 'India', flag: '🇮🇳', length: 10 },
  { code: '+1', country: 'USA / Canada', flag: '🇺🇸', length: 10 },
  { code: '+44', country: 'United Kingdom', flag: '🇬🇧', length: 10 },
  { code: '+61', country: 'Australia', flag: '🇦🇺', length: 9 },
  { code: '+971', country: 'UAE', flag: '🇦🇪', length: 9 },
  { code: '+81', country: 'Japan', flag: '🇯🇵', length: 10 },
  { code: '+82', country: 'South Korea', flag: '🇰🇷', length: 10 },
  { code: '+49', country: 'Germany', flag: '🇩🇪', length: 11 },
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
