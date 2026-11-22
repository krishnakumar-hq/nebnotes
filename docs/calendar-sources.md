# NEB Notes Nepal — Calendar Sources & Research Documentation

This document records the official and secondary sources, verification statuses, calendar methodologies, and architectural guidelines used by the NEB Notes Nepal Bilingual Nepali–English Calendar.

---

## 1. Official Authoritative Sources

### A. Nepal Panchanga Nirnayak Bikas Samiti (नेपाल पञ्चाङ्ग निर्णायक विकास समिति)
* **Website:** [https://npns.gov.np/](https://npns.gov.np/)
* **Jurisdiction:** Ministry of Culture, Tourism and Civil Aviation, Government of Nepal.
* **Role & Authority:** Official statutory body responsible for approving all published Nepali Panchangas (almanacs), calculating and certifying auspicious festival dates, tithis, Dashain and Tihar rituals, and public religious observances.
* **Data Utilized:**
  - Approved annual Panchang calendar definitions and month lengths for Bikram Sambat years 2077 to 2084.
  - Official Tithi mappings (Udaya Tithi prevailing at Kathmandu sunrise, UTC+05:45).
  - Accurate festival schedules for Bada Dashain, Tihar, Chhath, Buddha Jayanti, Maha Shivaratri, Janai Purnima, Gai Jatra, Indra Jatra, and other major cultural observances.
* **Verification Status:** `official` for years 2077–2084 B.S.

### B. Ministry of Home Affairs, Government of Nepal (गृह मन्त्रालय)
* **Website:** [https://moha.gov.np/](https://moha.gov.np/)
* **Public Holiday Notices:**
  - [Government and Public Holidays in 2081 B.S. Notice](https://moha.gov.np/notice/government-and-public-holidays-in-2081)
  - [Government and Public Holidays in 2082 B.S. Notice](https://moha.gov.np/notice/2082-ko-sarkari-tatha-sarwajanik-vida)
  - [Government and Public Holidays in 2083 B.S. Notice](https://moha.gov.np/notice/government-and-public-holidays-in-2083)
* **Role & Authority:** Official executive ministry publishing the annual Nepal Gazette (नेपाल राजपत्र) notification of nationwide public holidays, government office closures, regional holidays, and community-specific holidays.
* **Data Utilized:**
  - Complete classification of holidays:
    1. Nationwide Public Holidays (applicable across all public and private institutions)
    2. Government Office Holidays
    3. Regional Public Holidays (e.g., Kathmandu Valley specific for Gai Jatra, Indra Jatra, Ghode Jatra, Bhoto Jatra)
    4. Community-Specific Holidays (e.g., Tamu Lhosar, Sonam Lhosar, Gyalpo Lhosar, Eid-ul-Fitr, Bakr Eid, Christmas, Siruwa Pawani)
    5. Women-Specific Observances (e.g., Haritalika Teej, Rishi Panchami, Jitiya)
    6. Educational Board and Examination Windows (NEB Grade 11/12, SEE Grade 10)
* **Verification Status:** `official` for years 2081, 2082, 2083 B.S.

### C. National Examinations Board (NEB) & SEE Controller of Examinations
* **Websites:** [https://neb.gov.np/](https://neb.gov.np/) and [https://www.see.gov.np/](https://www.see.gov.np/)
* **Data Utilized:** Official academic registration deadlines, model question paper publication schedules, practical exam mark ledger deadlines, and board examination windows for Grades 10, 11, and 12.
* **Verification Status:** `official` / `cross_checked`.

---

## 2. Secondary & Cross-Checking Technical Sources

### A. NepDate Specification & Data Hub (`sanamhub/nepdate`)
* **Repository & Portal:** [https://github.com/sanamhub/nepdate](https://github.com/sanamhub/nepdate), [https://nepdate.com/](https://nepdate.com/)
* **Packages:** `nepdate-core` (v1.0.0-rc.1, MIT License, zero runtime dependencies) and `nepdate-patro` (v1.0.0-rc.1, MIT License).
* **Role & Data:**
  - Verified Bikram Sambat to Gregorian conversion lookup tables spanning B.S. 1901 to 2199.
  - Frozen, pre-compiled Patro dataset for B.S. 2077-01-01 through 2084-08-20 (2,793 consecutive days) with bilingual tithi names, gazetted public holiday flags, and cultural events.
  - Tested against golden test vectors across multiple programming languages (C#, Rust, Python, Go, TypeScript).

### B. Kathmandu Metropolitan City Calendar Portal
* **Website:** [https://new.kathmandu.gov.np/en/calendar](https://new.kathmandu.gov.np/en/calendar)
* **Role:** Secondary cross-checking for Kathmandu Valley municipal holidays, local jatras, and civic observances.

### C. TriSambat API
* **Website:** [https://trisambat.com/](https://trisambat.com/), [https://trisambat.com/developers?lang=en](https://trisambat.com/developers?lang=en)
* **Role:** Read-only reference for Nepal Sambat calendar alignments, weekday mappings, and astronomical tithi comparison.
* **Accuracy Note:** As noted by TriSambat's documentation, on edge-case days where a tithi transition falls within 2 hours of sunrise, purely astronomical computations can differ by 1 day from the traditionally approved print Panchangas. Therefore, published Panchanga data is always prioritized.

---

## 3. Supported Years & Verification Inventory

| B.S. Year Range | Gregorian Equivalent | Date Conversion Status | Tithi & Festival Data Status | Verification Badge |
|---|---|---|---|---|
| **2077 – 2084 B.S.** | 2020 – 2028 A.D. | Verified & Validated (0 conversion drift) | Official Nepal Panchanga & MOHA Gazetted data | `Official Panchanga` / `Official Gazetted` |
| **2000 – 2076 B.S.** | 1943 – 2020 A.D. | Verified & Validated against standard historical tables | Core historical events; astronomical tithi calculation | `Historical Cross-Checked` |
| **2085 – 2099 B.S.** | 2028 – 2043 A.D. | Algorithmic projection based on solar sidereal tables | Projected; awaiting official Panchanga release | `Provisional / Projected` |

---

## 4. Tithi and Astronomical Methodology

1. **Udaya Tithi (सूर्योदयकालीन तिथि):**  
   In traditional Vedic and Nepali Panchang, the tithi active at local sunrise in Kathmandu (`Asia/Kathmandu`, 27.7172° N, 85.3240° E, UTC+05:45) is assigned to that civil day.
2. **Kshaya and Vriddhi Tithis:**  
   When a lunar day is shorter than a solar day and finishes between two consecutive sunrises, it is a *Kshaya Tithi* (क्षय तिथि, marked with `*` or documented in daily details). When a tithi spans across two sunrises, it is a *Vriddhi Tithi* (वृद्धि तिथि).
3. **Solar Times:**  
   Kathmandu sunrise and sunset times are calculated using the standard NOAA Solar Calculation algorithms for 27.7172° N, 85.3240° E at local standard time UTC+05:45.
4. **Nepal Sambat (नेपाल संवत्):**  
   Nepal Sambat starts on Kartik Shukla Pratipada (Mha Puja / Govardhan Puja day), shifting to the next year (e.g., N.S. 1146 started on Kartik 5, 2082 B.S.; N.S. 1147 started on Kartik 24, 2083 B.S.).

---

## 5. Holiday Classification Standard

To avoid confusion among students, educators, and citizens, events are classified into explicit scopes:

1. **Nationwide Public Holiday (सार्वजनिक बिदा):** All government offices, educational institutions, and banks are closed across all 77 districts.
2. **Government Office Holiday (सरकारी कार्यालय बिदा):** Applicable to civil service administrative offices.
3. **Kathmandu Valley Only (काठमाडौं उपत्यका मात्र):** Local holiday within Kathmandu, Lalitpur, and Bhaktapur districts for specific traditional jatras (Gai Jatra, Indra Jatra, Ghode Jatra, Bhoto Jatra).
4. **Community Specific (सम्बन्धित समुदाय मात्र):** Holidays granted to specific ethnic, religious, or linguistic communities celebrating regional traditions (e.g., Lhosar, Maghi, Siruwa Pawani, Eid, Chhath).
5. **Women Only (महिला कर्मचारीका लागि मात्र):** Specific observances granting leave to female employees/students (e.g., Haritalika Teej, Jitiya).
6. **Academic & Board Examination Windows:** NEB and SEE examination forms, routine dates, and results milestones.
7. **National & International Observances:** Cultural or awareness days observed without official government office closures.

---

*Last verified date:* 22 November 2026 (२०८३ मंसिर ०६).
