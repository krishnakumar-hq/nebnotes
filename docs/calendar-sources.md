# NEB Notes Nepal — Calendar Sources & Research Documentation

This document records the official and secondary sources, verification statuses, calendar methodologies, and architectural guidelines used by the NEB Notes Nepal Bilingual Nepali–English Calendar.

---

## 1. Official Authoritative Sources

### A. Nepal Panchanga Nirnayak Bikas Samiti (नेपाल पञ्चाङ्ग निर्णायक विकास समिति)
* **Website:** [https://npns.gov.np/](https://npns.gov.np/)
* **Jurisdiction:** Ministry of Culture, Tourism and Civil Aviation, Government of Nepal.
* **Role & Authority:** Official statutory body responsible for approving all published Nepali Panchangas (almanacs), calculating and certifying auspicious festival dates, tithis, Dashain and Tihar rituals, and public religious observances.
* **Data Utilized:**
  - Approved annual Panchang calendar definitions and month lengths for the verified years through 2083. The 2084 calendar is projected until the approved annual Panchanga and government holiday notice are published.
  - Official Tithi mappings (Udaya Tithi prevailing at Kathmandu sunrise, UTC+05:45).
  - Accurate festival schedules for Bada Dashain, Tihar, Chhath, Buddha Jayanti, Maha Shivaratri, Janai Purnima, Gai Jatra, Indra Jatra, and other major cultural observances.
* **Verification Status:** `official` for the verified 2077–2083 B.S. Panchanga records. Any 2084 B.S. dates are explicitly `provisional` until the approved annual Panchanga is published.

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
  - Frozen, pre-compiled Patro dataset for B.S. 2077-01-01 through 2084-08-20 (2,793 consecutive days) with bilingual tithi names, holiday flags, and cultural events. The 2084 segment is a projection, not a Ministry of Home Affairs gazette; projected flags must never be exposed as confirmed public holidays.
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
| **2077 – 2083 B.S.** | 2020 – 2027 A.D. | Verified & Validated | Approved Panchanga and year-specific gazetted holiday notices where published | `Official Panchanga` / `Official Gazetted` |
| **2084 B.S.** | 2027 – 2028 A.D. | Date conversion and festival projection only; subject to revision | No 2084 MOHA holiday notice was listed in the official archive as of 31 December 2026 | `Provisional / Projected` |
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
6. **Academic & Board Examination Windows:** NEB and SEE examination forms, exact subject routines when published, scheduled examination windows, and results milestones.
7. **Women-Specific Leave:** An event marked `Women Only` is not a nationwide closure; the applicable public notice determines who receives leave.
7. **National & International Observances:** Cultural or awareness days observed without official government office closures.

---

## 6. Audit & Repair Record (2083 Accuracy & Reliability Overhaul)

In November 2026 (B.S. 2083), an independent data-accuracy audit was performed on the calendar engine and dataset. The following discrepancies were identified and resolved against official primary sources:

### A. 2083 Ministry of Home Affairs Public Holiday Gazette Rectification
* **Buddha Jayanti & Ubhauli Parva:**
  - *Previous state:* Erroneously set to Jestha 18, 2083 (May 31, 2026).
  - *Correction:* Set to **Baisakh 18, 2083 (May 01, 2026, Friday)**, matching the official Nepal Gazette notice and coinciding with International Workers' Day (Majdur Diwas).
* **Bada Dashain Holiday Period & Ghatasthapana:**
  - *Previous state:* Listed as Kartik 3–9, 2083 (October 20–26, 2026).
  - *Correction:* The official government gazetted holiday window is **Asoj 31 through Kartik 6, 2083 (October 17–23, 2026)**, from Fulpati to Dwadashi.
  - *Ghatasthapana:* Recorded separately on **Asoj 25, 2083 (October 11, 2026, Sunday)**.
* **Deepawali / Tihar Multi-day Holiday Period:**
  - *Previous state:* Shown as Kartik 24–28, 2083 (November 09–13, 2026).
  - *Correction:* The official MOHA holiday window is **Kartik 22 through Kartik 26, 2083 (November 08–12, 2026)**.
* **Official 2083 Tihar Festival Dates (Nepal Panchanga Nirnayak Bikas Samiti Notice aa_m1iiwru.pdf):**
  - Kartik 20 (Nov 06, 2026): Dhanteras / Dhan Trayodashi / Yama Panchak begins
  - Kartik 21 (Nov 07, 2026): Kaag Tihar
  - Kartik 22 (Nov 08, 2026): Kukur Tihar, Narak Chaturdashi, Laxmi Puja (MOHA holiday starts)
  - Kartik 23 (Nov 09, 2026): Gai Puja
  - Kartik 24 (Nov 10, 2026): Govardhan Puja, Mha Puja, Nepal Sambat 1147 begins
  - Kartik 25 (Nov 11, 2026): Bhai Tika / Kija Puja
  - Kartik 26 (Nov 12, 2026): Tihar government holiday concludes (Dwitiya)
* **Maha Shivaratri & Holi 2083 Verification:**
  - Maha Shivaratri: **Falgun 22, 2083 (March 06, 2027)**
  - Fagu Purnima (Hilly Districts): **Chaitra 7, 2083 (March 21, 2027)**
  - Fagu Purnima (Terai Districts): **Chaitra 8, 2083 (March 22, 2027)**

### B. Nepal Sambat Dynamic Year-Specific Transition Algorithm
* *Defect:* A naive fixed Kartik 20 threshold (`dayBS >= 20`) misidentified earlier transitions (such as Kartik 5, 2082 as N.S. 1145 instead of N.S. 1146).
* *Solution:* Implemented verified year-by-year transition mapping table:
  - 2077 BS: Kartik 30 (2020-11-15) -> NS 1141
  - 2078 BS: Kartik 19 (2021-11-05) -> NS 1142
  - 2079 BS: Kartik 09 (2022-10-26) -> NS 1143
  - 2080 BS: Kartik 28 (2023-11-14) -> NS 1144
  - 2081 BS: Kartik 17 (2024-11-02) -> NS 1145
  - 2082 BS: Kartik 05 (2025-10-22) -> NS 1146
  - 2083 BS: Kartik 24 (2026-11-10) -> NS 1147
  - 2084 BS: Kartik 14 (2027-10-31) -> NS 1148 (Provisional)
* Years outside the verified gazette range return an explicit `provisional` verification status without guessing.

### C. Astronomical Julian Date & Udaya-Tithi Calculation Fix
* *Defect:* Julian Day calculation added a local sunrise fraction directly to noon JDN without subtracting `0.5`, effectively shifting the astronomical evaluation to noon (~12:15 UTC) instead of Kathmandu local sunrise (~00:15 UTC).
* *Solution:* Corrected conversion formula: `JD_instant = (JDN - 0.5) + (sunriseUtcHours / 24.0)`.

### D. Separation of Weekly Holidays (साप्ताहिक बिदा) from Gazetted Public Holidays
* Standard Saturdays (`weekday === 6`) are tracked as `isWeeklyHoliday: true`.
* `isPublicHoliday: true` is strictly reserved for gazetted public holidays or gazetted multi-day vacation windows.
* Regular Saturdays without coincidental gazetted festivals are labeled as `Weekly Holiday (शनिवार)` rather than misleadingly claiming a nationwide public holiday.

---

*Last verified and audited date:* 31 December 2026 (२०८३ पुस १६).


## 7. 31 December 2026 — 2083 SEE/NEB Exam Update and 2084 Projection Rules

### A. SEE Grade 10 — 2083 subject-wise timetable

* **Official notice:** [Office of the Controller of Examinations (Grade 10), SEE timetable 2083](https://www.see.gov.np/content/93/time-table-see-exam-2083/), published 16 Poush 2083.
* **Exam window:** Falgun 27 to Chaitra 6, 2083 (11–20 March 2027), 8:00 AM–11:00 AM. The calendar has an overall period record plus nine individual subject-day records; Falgun 29 (13 March) is a rest day.
* **Subject list cross-check:** [EduSanjal, NEB Published SEE Exam Routine 2083](https://edusanjal.com/news/see-exam-schedule-neb/), published 30 December and updated 31 December 2026.
* Nine individual day records are stored in `ACADEMIC_CALENDAR_EVENTS`: Compulsory English (1011); Compulsory Nepali (1021); Compulsory Mathematics (1031); Compulsory Science and Technology (1041); Compulsory Social Studies (1051); optional first-paper and second-paper days; and the final technical-stream subject days. The descriptions include the stream-specific Sanskrit/Vedavidyashram, Madrasa, and technical subjects/codes and the common examination time.
* The rest day on Falgun 29 is not an exam date and is not listed as a subject examination.

### B. Grade 11 and Grade 12 — official NEB 2083/084 annual schedule

* **Annual schedule PDF:** [NEB academic session 2083/084 examination schedule](https://neb.gov.np/download-notice-file/Notices-202608171547469789.pdf).
* **Grade 12 application notice:** [NEB Grade 12 regular and partial examination application notice](https://neb.gov.np/neb-notice-file/Notices-202612161515593539.pdf), issued 1 Poush 2083.
* Grade 12 application fee/form deadline without late fee: Poush 30, 2083; with late fee: Magh 15; school/campus submission: Magh 22.
* NEB's subject-wise Grade 12 routine is due by Falgun 15, 2083. The board annual schedule places the Grade 12 annual examination in the first week of Baisakh 2084. No individual Grade 12 subject dates are entered until NEB publishes that timetable.
* The calendar separately records Grade 12 centre recommendations/publication, admit-card distribution, external practicals for Physics (1022/9132), Biology (2022/9102), Chemistry (3022/9112), Computer Science (4282/9152), Hotel Management (4402), general practical/internal assessments and marks submission.
* Grade 11 annual examinations are school-level: they begin after Grade 12 annual examinations and must finish by the end of Baisakh 2084. The calendar does not invent a single nationwide subject timetable for Grade 11.
* The NEB schedule also supplies result and supplementary milestones through Sawan 2084; these are marked as scheduled windows, not fixed publication dates. Their Gregorian labels use the current provisional 2084 BS month table (Asar 1 = June 15; Sawan 1 = July 17; Sawan 31 = August 16, 2027) and must be revisited when the approved 2084 calendar is issued.

### C. 2083 government holiday scope and verification

* **Primary authority:** [Ministry of Home Affairs — Government and Public Holidays in 2083](https://moha.gov.np/en/page/government-and-public-holidays-in-2083).
* **Cross-check:** [Nepal Rastra Bank, 2083 Holiday List (English PDF)](https://www.nrb.org.np/contents/uploads/2026/03/Holiday-List-2083-English.pdf), which gives the dates and remarks for Kathmandu Valley, women-specific, and community-specific leave.
* Holi is region-specific: Chaitra 7 (21 March 2027) for the hilly and mountain districts, and Chaitra 8 (22 March 2027) for the specified Terai districts. These are not labelled as a single nationwide holiday.
* Teej, Jitiya, International Women's Day, community Lhosar days, Gai Jatra and Kathmandu Valley jatras retain their scope notes. A community-specific or women-specific observance must not be described as a universal school closure.
* Dhanteras, Kaag Tihar and Kojagrat Purnima remain important festival observances but are not individually labelled as MOHA nationwide public holidays; the gazetted Tihar closure is the separate Kartik 22–26 window.
* Martyrs' Day is 2083 Magh 16 / 30 January 2027. Its Gregorian date is corrected in the calendar record.

### D. 2084 calendar and public-holiday status

* The MOHA archive currently lists the 2083 holiday notice and no 2084 holiday notice. Therefore, 2084 government holidays are not marked as official in the calendar as of 31 December 2026.
* Baisakh 1, 2084 (14 April 2027) is included as a provisional New Year observance based on the Bikram Sambat date conversion. The event is not marked as an official public holiday.
* The bundled Patro data includes a 2084 projection only through 2084-08-20. These festival/tithi dates are retained as provisional observances. Its 2084 `isPublicHoliday` flags are ignored for the confirmed-holiday badge and public-holiday filter. Current third-party 2084 month tables agree on Baisakh 1 = April 14, Asar 1 = June 15, Shrawan 1 = July 17, and Shrawan 31 = August 16, 2027; these conversions remain provisional until the official calendar is released.
* Events after the bundled projection range are not filled with guessed lunar festival dates. They should be added only after the approved 2084 Panchanga or official notice is available.
* When MOHA/NPNS publish the 2084 notices, replace provisional statuses and verify each B.S.–A.D. mapping before marking any date confirmed.



### E. Provisional 2084 Gregorian conversion cross-check

The NEB annual schedule specifies its 2084 milestones in Bikram Sambat weeks. Gregorian display dates for those future weeks depend on the yet-to-be-finalized 2084 month table. The current projection used here has Baisakh 1 = 14 April 2027, Asar 1 = 15 June 2027, Shrawan 1 = 17 July 2027 and Shrawan 31 = 16 August 2027. These dates are cross-checked against independent public 2084 calendar tables ([EnglishNepaliDate](https://englishnepalidate.com/calendar/2084/), [EnglishToNepali](https://www.englishtonepali.com/calendar-bs/2084), [TimeCal](https://timecal.net/nepali-calendar/2084)); they are not a substitute for the approved 2084 calendar. The corresponding NEB result, evaluation and supplementary result ranges therefore retain a provisional Gregorian conversion label.
