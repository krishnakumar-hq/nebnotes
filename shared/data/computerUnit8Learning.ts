import type { ComputerWorkedExample } from './computerUnit1Learning';

// Unit 8: Information Security and Cyber Law learning data
// Complete textbook alignment: Ocean Compute Book XI, Unit 8, approved by CDC Nepal.

export interface MCQQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuestionPart {
  partLabel: string;
  subQuestion: string;
  answer: string;
}

export interface WrittenQuestion {
  id: string;
  category: 'very-short' | 'short' | 'long' | 'short-notes';
  questionNumber: number;
  title: string;
  prompt: string;
  parts: QuestionPart[];
}

export interface WorkedExample {
  id: string;
  title: string;
  category: 'Cryptography & PKI' | 'Legal & Compliance' | 'Security Analysis';
  problemStatement: string;
  steps: {
    stepNumber: number;
    title: string;
    description: string;
    detail?: string;
  }[];
  finalTakeaway: string;
}

export interface Unit8LearningData {
  unitId: string;
  unitTitle: string;
  learningOutcomes: string[];
  notes: {
    id: string;
    topicNumber: string;
    title: string;
    summary: string;
    content: string;
  }[];
  workedExamples: WorkedExample[];
  mcqs: MCQQuestion[];
  writtenQuestions: WrittenQuestion[];
  revisionConcepts: {
    title: string;
    keyPoints: string[];
  }[];
}

export const COMPUTER_UNIT_8_LEARNING: Unit8LearningData = {
  unitId: 'g11-cs-c08',
  unitTitle: 'Information Security and Cyber Law',
  learningOutcomes: [
    'Understand the concepts of digital society and the principles of computer ethics (Ten Commandments of Computer Ethics).',
    'Explain the fundamental pillars of information security: Confidentiality, Integrity, and Availability (CIA Triad).',
    'Identify and categorize various forms of cybercrime, including hacking, cracking, cyberbullying, phishing, and Denial of Service (DoS).',
    'Distinguish between various malicious software types (viruses, worms, trojans, ransomware, spyware) and understand spamming and mitigation.',
    'Examine security defense mechanisms including antivirus, firewalls, biometric controls, multi-factor authentication, and cryptography.',
    'Understand Intellectual Property Rights (IPR), copyright, software piracy, patents, trademarks, and open-source licensing.',
    'Demonstrate the working mechanism of Public Key Infrastructure (PKI), cryptographic hashing, and Digital Signatures.',
    'Master the provisions of Nepalese cyber law: Electronic Transaction Act (ETA) 2063 BS (key offences, penalties, Cyber Tribunal).',
    'Analyze the National Information and Communication Technology (ICT) Policy 2072 of Nepal: vision, mission, objectives, and institutional structure.'
  ],
  notes: [
    {
      id: 'sec-8-1',
      topicNumber: '8.1',
      title: 'Digital Society and Computer Ethics',
      summary: 'The evolution of digital culture, netiquette, and ethical moral codes governing computer and internet users.',
      content: `### Digital Society
A **digital society** is a modern society that is shaped, driven, and integrated by digital information and communication technologies (ICT). In a digital society, day-to-day administrative, educational, commercial, financial, and interpersonal interactions rely heavily on electronic data exchange, broadband networks, mobile computing, and cloud systems.

**Key Characteristics of a Digital Society:**
- **Digital Infrastructure:** Widespread availability of fiber optics, mobile 4G/5G, satellite connectivity, and data centers.
- **E-Governance:** Public services such as National Identity Cards, citizenship verification, tax filing (Inland Revenue Department), passport applications, and vehicle registration delivered digitally through official portals.
- **E-Commerce and Digital Payments:** Cashless economies powered by mobile wallets (eSewa, Khalti), real-time bank transfers (connectIPS), and online retail marketplaces.
- **Digital Inclusion and Literacy:** Empowering rural and underrepresented populations with devices, internet connectivity, and operational knowledge.
- **Information Dependency:** High reliance on electronic records, digital identity, and uninterrupted computer systems for critical national infrastructure.

---

### Computer Ethics
**Computer ethics** is a set of moral principles, values, and behavioral guidelines that govern the use of computers, digital systems, software, and electronic communications by individuals and organizations.

As computer networks expand, issues such as privacy invasion, identity theft, software piracy, unauthorized data access, and digital defamation arise. Computer ethics establishes rules to prevent harm, safeguard personal dignity, and ensure equitable access to technological benefits.

**The Ten Commandments of Computer Ethics (Created by the Computer Ethics Institute):**
1. **Thou shalt not use a computer to harm other people.**
2. **Thou shalt not interfere with other people's computer work.**
3. **Thou shalt not snoop around in other people's computer files.**
4. **Thou shalt not use a computer to steal.**
5. **Thou shalt not use a computer to bear false witness (spread disinformation or fake news).**
6. **Thou shalt not copy or use proprietary software for which you have not paid (software piracy).**
7. **Thou shalt not use other people's computer resources without authorization or proper compensation.**
8. **Thou shalt not appropriate other people's intellectual output.**
9. **Thou shalt think about the social consequences of the program you are writing or the system you are designing.**
10. **Thou shalt always use a computer in ways that ensure consideration and respect for your fellow humans.**

---

### Netiquette (Internet Etiquette)
**Netiquette** refers to the informal code of respectful, courteous, and polite conduct expected of users while communicating over the internet, including emails, online discussion forums, social media, and virtual classrooms.

**Fundamental Netiquette Rules:**
- Avoid typing in ALL CAPITAL LETTERS, which represents shouting or hostility in digital messaging.
- Respect others' privacy; never share private conversations, email addresses, or photos without explicit consent.
- Verify information before sharing to avoid amplifying rumors, cyber-propaganda, or panic.
- Adhere to copyright laws by acknowledging sources and crediting authors when quoting online material.
- Avoid flaming (hostile insults) and troll behavior; maintain civil discourse even during intellectual disagreements.`
    },
    {
      id: 'sec-8-2',
      topicNumber: '8.2',
      title: 'Information Security and the CIA Triad',
      summary: 'Core goals of information security: Confidentiality, Integrity, and Availability, alongside common security threats.',
      content: `### Concept of Information Security
**Information security (InfoSec)** is the practice of protecting information and information systems from unauthorized access, use, disclosure, disruption, modification, inspection, recording, or destruction.

Information security applies to both digital data stored in electronic media (databases, hard drives, cloud storage) and physical data (printed records, paper archives).

---

### The CIA Triad
The **CIA Triad** is the universally recognized cornerstone model of information security, comprising three fundamental pillars:

1. **Confidentiality:**
   - **Definition:** Ensuring that sensitive information is accessible and disclosed only to authorized individuals, entities, or processes.
   - **Threats:** Eavesdropping, packet sniffing, unauthorized data exfiltration, shoulder surfing, and credential theft.
   - **Controls:** Strong cryptographic encryption (AES, RSA), access control lists (ACLs), role-based access control (RBAC), multi-factor authentication, and data classification.

2. **Integrity:**
   - **Definition:** Safeguarding the accuracy, completeness, authenticity, and consistency of data across its entire lifecycle, ensuring that information cannot be tampered with or modified by unauthorized parties.
   - **Threats:** Man-in-the-Middle (MitM) alterations, SQL injection, unauthorized database updates, and data corruption during transmission.
   - **Controls:** Cryptographic hash functions (SHA-256), digital signatures, checksums, write-once media, and audit logging.

3. **Availability:**
   - **Definition:** Ensuring that authorized users have timely, reliable, and uninterrupted access to information, computational services, and network resources whenever needed.
   - **Threats:** Denial of Service (DoS) and Distributed Denial of Service (DDoS) attacks, hardware failures, power outages, natural disasters, and ransomware locks.
   - **Controls:** Redundant power supplies (UPS, diesel generators), RAID disk arrays, load balancers, regular off-site data backups, disaster recovery sites, and DDoS mitigation scrubbing services.

---

### Supplementary Security Goals
In addition to the CIA Triad, comprehensive security models incorporate:
- **Authentication:** Verifying the genuine identity of a user, device, or system (using passwords, tokens, or biometrics).
- **Non-Repudiation:** Ensuring that a party to a communication or transaction cannot deny the authenticity of their signature on a document or the sending of a message (enforced via asymmetric digital signatures).
- **Authorization:** Granting specific privileges or access levels to authenticated users based on security policies.`
    },
    {
      id: 'sec-8-3',
      topicNumber: '8.3',
      title: 'Cybercrime and Threats',
      summary: 'Classification of digital crimes, attacking techniques, social engineering, and unauthorized system access.',
      content: `### Concept of Cybercrime
**Cybercrime** is any unlawful act or criminal activity where a computer, networked device, or the internet is used as an instrument, a target, or a platform for criminal operation.

Cybercrimes target individual users, private corporations, financial institutions, and government infrastructure.

---

### Types of Cybercrime
1. **Hacking and Cracking:**
   - **Hacking:** The process of exploring, identifying, and testing weaknesses in a computer system or network. *Ethical hackers (White-Hat)* use their skills to discover vulnerabilities and report them responsibly to improve defenses.
   - **Cracking:** The malicious, unauthorized penetration of computer systems with intent to steal data, cause operational disruption, or gain illegal financial profit (*Black-Hat hackers/crackers*).

2. **Cyberstalking and Cyberbullying:**
   - **Cyberstalking:** Repeated use of electronic communications (emails, direct messages, GPS trackers) to stalk, harass, monitor, or threaten an individual, creating fear for their personal safety.
   - **Cyberbullying:** Willful, hostile, and repeated harassment, defamation, embarrassment, or exclusion of minors or peers using digital platforms such as messaging apps and social media.

3. **Identity Theft and Impersonation:**
   - Stealing another person's personally identifiable information (PII)—such as name, national ID number, credit card credentials, or date of birth—to commit financial fraud or impersonate them online.

4. **Phishing and Social Engineering:**
   - **Phishing:** A fraudulent attempt to deceive users into disclosing sensitive credentials (passwords, PINs, OTPs) by masquerading as a trustworthy entity (e.g., a commercial bank or school portal) via deceptive emails, spoofed SMS (Smishing), or fake login pages.
   - **Social Engineering:** The psychological manipulation of people into performing actions or divulging confidential information, bypassing technical security controls.

5. **Denial of Service (DoS) and Distributed Denial of Service (DDoS):**
   - **DoS:** Flooding a targeted server or network with excessive, bogus traffic requests to exhaust its processing capacity or bandwidth, rendering it unavailable to legitimate users.
   - **DDoS:** Orchestrating a DoS attack using thousands of geographically distributed compromised computers (a **botnet**), making mitigation and IP filtering significantly more complex.

6. **Financial Fraud and ATM Skimming:**
   - Electronic funds theft through forged wire transfers, illicit credit card skimming devices planted on ATM card readers, and fraudulent online merchant schemes.`
    },
    {
      id: 'sec-8-4',
      topicNumber: '8.4',
      title: 'Malicious Software (Malware) and Spamming',
      summary: 'Detailed taxonomy of computer viruses, worms, trojans, ransomware, spyware, adware, and email spam.',
      content: `### Malicious Software (Malware)
**Malware** (short for malicious software) is an umbrella term encompassing any software program, script, or executable code deliberately designed to infiltrate, damage, compromise, or disrupt a computer system without the user's informed consent.

---

### Major Categories of Malware
1. **Computer Virus:**
   - **Mechanism:** A malicious program that attaches itself to legitimate host executable files (e.g., \`.exe\`, \`.com\`, \`.docx\`) and replicates itself across disks or networks when the infected host file is executed.
   - **Characteristics:** Requires human action (running the infected file) to initiate propagation.
   - **Examples:** Creeper (historical), CIH (Chernobyl virus), Melissa virus, ILOVEYOU.

2. **Computer Worm:**
   - **Mechanism:** A standalone, self-replicating malicious program that spreads across computer networks by exploiting operating system and protocol vulnerabilities without needing to attach to a host program or requiring human intervention.
   - **Characteristics:** Consumes network bandwidth and system memory voraciously, often crippling enterprise networks.
   - **Examples:** Morris Worm (1988), Code Red, SQL Slammer, Conficker.

3. **Trojan Horse:**
   - **Mechanism:** A program that appears to be useful, harmless, or legitimate (such as a free utility, game, or media player) but secretly executes malicious payloads once installed.
   - **Characteristics:** Does not self-replicate; relies on deception to gain entry, frequently installing backdoors or remote access tools (RATs).
   - **Examples:** Zeus Trojan, NetBus, Sub7.

4. **Ransomware:**
   - **Mechanism:** Malware that encrypts the victim's files, databases, or entire storage drive using strong cryptography and demands a ransom payment (often in cryptocurrency like Bitcoin) in exchange for the decryption key.
   - **Examples:** WannaCry (2017), NotPetya, CryptoLocker.

5. **Spyware and Keyloggers:**
   - **Spyware:** Secretly monitors user activities, web browsing patterns, installed applications, and keystrokes, transmitting the harvested information to remote threat actors.
   - **Keylogger:** A specialized spyware tool (hardware or software) that records every keystroke pressed by the user, capturing passwords, credit card numbers, and confidential messages.

6. **Adware:**
   - Software that automatically displays, downloads, or generates unwanted advertisements, banners, and pop-ups on a user's screen, often degrading system responsiveness and hijacking browser homepage settings.

---

### Symptoms of Malware Infection
- Noticeable, unexplained slowdown in overall computer performance.
- Frequent system crashes, Blue Screen of Death (BSOD), or spontaneous reboots.
- Strange error dialogues, pop-up windows, and unsolicited web page redirects.
- Files or folders unexpectedly disappearing, becoming encrypted, or altering size.
- Hard disk running continuously with unexplained high CPU or memory utilization.
- Antivirus software disabled automatically or blocked from updating its definition signatures.

---

### Spamming
**Spam** refers to unsolicited, bulk, commercially or maliciously motivated messages sent electronically (primarily via email, SMS, or social media messaging) to a vast number of recipients.

**Risks of Spam:**
- Clogs network bandwidth and exhausts email server mailbox quotas.
- Frequently carries malicious attachments (viruses, trojans) or phishing hyperlinks.
- Spreads financial scams (e.g., fake lottery winnings, inheritance scams).

**Prevention of Spam:**
- Deploy server-side and client-side Bayesian email filters and spam blacklists.
- Never publish personal or institutional email addresses in plain text on public web pages (use obfuscation or contact forms).
- Never click on "Unsubscribe" links inside suspicious emails from untrusted sources, as this confirms to the spammer that your email address is active.`
    },
    {
      id: 'sec-8-5',
      topicNumber: '8.5',
      title: 'Security Measures and Defensive Mechanisms',
      summary: 'Antivirus systems, firewalls, password hygiene, two-factor authentication, and data backup strategies.',
      content: `### Technical and Operational Safeguards
Protecting digital assets requires a defense-in-depth approach incorporating technical controls, operational protocols, and user awareness.

---

### 1. Antivirus and Anti-Malware Software
**Antivirus software** is a dedicated security utility designed to detect, prevent, quarantine, and eliminate malicious software from a computer system.

**Detection Techniques:**
- **Signature-Based Detection:** Compares the binary patterns of files against a database of known malware signatures. Requires constant internet updates to recognize newly emerged threats.
- **Heuristic Analysis:** Analyzes the behavior and structural characteristics of programs to identify unknown or zero-day threats that exhibit suspicious patterns (e.g., attempting to modify boot sectors or inject code into running processes).
- **Sandboxing:** Executes suspicious files in an isolated virtual environment to observe their runtime behavior safely before allowing them onto the host OS.

---

### 2. Firewalls
A **firewall** is a network security system that monitors and filters incoming and outgoing network traffic based on an organization's predetermined security rules.

- **Packet-Filtering Firewall:** Inspects packet headers (source IP, destination IP, port number, protocol) to permit or block packets.
- **Stateful Inspection Firewall:** Tracks the state of active network connections and verifies whether incoming packets belong to an established, legitimate communication session.
- **Hardware vs. Software Firewall:** Hardware firewalls (e.g., integrated within network routers) protect the entire local area network boundary, while software firewalls (e.g., Windows Defender Firewall) run locally on individual hosts to protect that specific computer.

---

### 3. Password Policies and Multi-Factor Authentication (MFA)
- **Strong Password Rules:** Passwords should be at least 12–16 characters long, combining uppercase letters, lowercase letters, numbers, and special symbols (\`!@#$%^&*\`). Avoid dictionary words, names, and birthdays.
- **Multi-Factor Authentication (MFA / 2FA):** Requires users to verify their identity through at least two independent authentication factors:
  - *Something you know:* Password, PIN, or passphrase.
  - *Something you have:* Smartphone receiving an SMS OTP, authenticator app (TOTP), or hardware security key (YubiKey).
  - *Something you are:* Biometric verification (fingerprint scan, facial recognition, iris scan).

---

### 4. Data Backup and Recovery
**Data backup** is the process of creating duplicate copies of critical files, databases, and operating system states to ensure recovery in the event of hardware failure, ransomware attack, or accidental deletion.

**The 3-2-1 Backup Strategy:**
- Keep at least **3** copies of your important data.
- Store the copies on **2** different types of storage media (e.g., local external SSD and cloud storage).
- Keep at least **1** copy completely **off-site** (cloud data center or remote physical location).`
    },
    {
      id: 'sec-8-6',
      topicNumber: '8.6',
      title: 'Intellectual Property Rights and Software Piracy',
      summary: 'Copyright, patents, trademarks, software licensing models, and legal repercussions of digital piracy.',
      content: `### Intellectual Property Rights (IPR)
**Intellectual Property Rights (IPR)** are legal rights granted to individuals, inventors, and creators over the creations of their minds, including artistic works, literary texts, inventions, software code, symbols, names, and commercial designs.

IPR gives the creator exclusive legal rights to use, reproduce, distribute, and monetize their creation for a designated period of time, preventing unauthorized commercial exploitation.

---

### Core Forms of Intellectual Property
1. **Copyright:**
   - **Protection:** Protects original literary, musical, dramatic, artistic, and software works (source code and binary executables).
   - **Duration:** Typically lasts for the lifetime of the author plus 50 to 70 years after their demise.
   - **Protection mechanism:** Automatic upon creation and fixation in a tangible medium, though formal registration provides stronger evidentiary standing in court.

2. **Patent:**
   - **Protection:** Protects novel, useful, and non-obvious inventions, technical processes, algorithms, or manufacturing methods.
   - **Duration:** Typically granted for 20 years from the filing date.
   - **Requirement:** The inventor must disclose detailed technical specifications to the public patent registry in exchange for exclusive commercial monopoly during the patent term.

3. **Trademark:**
   - **Protection:** Protects distinctive signs, logos, words, phrases, or symbols used by businesses to distinguish their goods or services from competitors (e.g., Apple logo, Microsoft Windows logo, Nike swoosh).
   - **Duration:** Renewable indefinitely as long as the mark remains actively in commercial use.

4. **Trade Secret:**
   - **Protection:** Protects confidential business formulas, methods, customer databases, or proprietary algorithms (e.g., Coca-Cola formula, Google search ranking algorithm) that provide a competitive advantage. Does not expire as long as secrecy is rigorously maintained.

---

### Software Piracy
**Software piracy** is the unauthorized copying, reproduction, distribution, sharing, or commercial utilization of copyrighted software programs without possessing a valid license from the copyright owner.

**Forms of Software Piracy:**
- **Softlifting:** Purchasing a single-user software license and installing it across multiple computers in violation of the End User License Agreement (EULA).
- **Counterfeiting:** Illegally duplicating and packaging software disks and product keys to sell as genuine commercial products.
- **Internet Piracy:** Uploading cracked executable files, key generators (keygens), or torrents to web platforms for unauthorized public downloading.
- **OEM Unbundling:** Selling standalone OEM software that was legally bundled and intended for pre-installation on specific hardware.

---

### Software Licensing Categories
- **Proprietary Software (Commercial):** Source code is closed; users receive only an executable binary and a restrictive license to use the software (e.g., Microsoft Windows, Adobe Photoshop).
- **Freeware:** Distributed free of charge for personal use, but the source code remains closed and modification is prohibited.
- **Shareware:** Provided free on a trial basis for an evaluation period; users must purchase a license to unlock full features or continue use after the trial expires.
- **Open-Source Software (OSS):** Source code is publicly available under permissive or copyleft licenses (e.g., GNU GPL, MIT, Apache), granting users full freedom to inspect, modify, enhance, and redistribute the software (e.g., Linux Kernel, Python, LibreOffice).`
    },
    {
      id: 'sec-8-7',
      topicNumber: '8.7',
      title: 'Cryptography and Digital Signatures',
      summary: 'Mathematical foundations of encryption, symmetric vs. asymmetric systems, hashing algorithms, and PKI digital signatures.',
      content: `### Concept of Cryptography
**Cryptography** is the science and art of securing information by transforming readable data (plaintext) into an unreadable, scrambled format (ciphertext) and vice versa, using mathematical algorithms and cryptographic keys.

- **Plaintext:** The original, unencrypted readable message or document.
- **Ciphertext:** The scrambled, unreadable output produced after encryption.
- **Encryption:** The mathematical process of converting plaintext into ciphertext using an encryption algorithm and a key.
- **Decryption:** The reverse process of restoring ciphertext back to its original plaintext using a decryption algorithm and the appropriate key.

---

### Symmetric vs. Asymmetric Cryptography
| Feature | Symmetric Cryptography (Secret Key) | Asymmetric Cryptography (Public Key) |
|---|---|---|
| **Key Usage** | Uses a **single shared secret key** for both encryption and decryption. | Uses a mathematically linked **key pair**: a **Public Key** and a **Private Key**. |
| **Speed** | Extremely fast and computationally efficient; optimal for bulk data encryption. | Computationally intensive and slower; used for key exchange and digital signatures. |
| **Key Distribution** | Difficult; the shared secret key must be securely transmitted between parties without interception. | Simple; the public key can be openly shared worldwide, while the private key remains strictly secret with the owner. |
| **Algorithms** | AES (Advanced Encryption Standard), DES, 3DES, Blowfish. | RSA (Rivest-Shamir-Adleman), ECC (Elliptic Curve Cryptography), Diffie-Hellman. |

---

### Cryptographic Hash Functions
A **hash function** is a one-way mathematical algorithm that takes an input message of arbitrary length and produces a fixed-size string of characters called a **message digest** or **hash value**.

**Properties of Secure Hash Functions:**
- **Deterministic:** The exact same input will always generate the exact same hash output.
- **Fixed Output Length:** Regardless of whether the input is one letter or a 500-page book, the hash length remains fixed (e.g., SHA-256 always produces a 256-bit hash).
- **One-Way (Pre-image resistance):** It is computationally infeasible to reverse-engineer the original plaintext message from its hash digest.
- **Avalanche Effect:** A tiny change in the input (e.g., altering a single comma) results in an unpredictable, completely different hash output.
- **Collision Resistance:** It is practically impossible to find two different input messages that produce the identical hash digest.
- **Common Hash Algorithms:** SHA-256, SHA-3, MD5 (now considered cryptographically broken for security applications).

---

### Digital Signatures and Public Key Infrastructure (PKI)
A **digital signature** is a mathematical cryptographic mechanism used to authenticate the identity of the sender, verify the message integrity, and enforce non-repudiation on electronic documents and transactions.

**How a Digital Signature Works:**
1. **Signing Process (Sender: Alice):**
   - Alice passes the digital document through a cryptographic hash function to compute a fixed-size **message digest (hash)**.
   - Alice encrypts this hash digest using her **Private Key**. The encrypted hash is the **Digital Signature**.
   - Alice attaches the digital signature to the original document and transmits both to Bob.
2. **Verification Process (Recipient: Bob):**
   - Bob receives the document and the attached digital signature.
   - Bob decrypts the digital signature using Alice's **Public Key** to recover the decrypted original hash digest.
   - Bob independently computes a fresh hash digest of the received document using the identical hash function.
   - Bob compares the two hash digests:
     - If both hashes match identically, the signature is **valid**! This proves:
       - **Authenticity & Non-repudiation:** The message was genuinely signed by Alice (only her private key could create a signature readable with her public key).
       - **Integrity:** The document has not been altered or tampered with in transit by even a single bit.`
    },
    {
      id: 'sec-8-8',
      topicNumber: '8.8',
      title: 'Cyber Law and Electronic Transaction Act (ETA) 2063 of Nepal',
      summary: 'Evolution of cyber legislation in Nepal, legal recognition of electronic records, cyber offences, and penalties under ETA 2063.',
      content: `### Concept and Need for Cyber Law
**Cyber law** is the branch of the legal system that deals with the internet, cyberspace, computing devices, electronic transactions, digital communications, software copyright, and computer-related crimes.

Traditional physical penal codes are insufficient to prosecute digital crimes because cyberspace lacks geographic borders, physical evidence is volatile, and electronic records require formal evidentiary recognition.

---

### Electronic Transaction Act (ETA) 2063 BS of Nepal
The Government of Nepal enacted the **Electronic Transactions Act, 2063 (2006 AD)**, authenticated and published on **Bhadra 22, 2063 BS (September 7, 2006 AD)**. It represents the foundational cyber legislation in Nepal.

**Primary Objectives of ETA 2063:**
1. To grant formal legal recognition, validity, and enforceability to transactions carried out through electronic data interchange (EDI) and digital communication means.
2. To provide legal authenticity, protection, and regularization for the generation, processing, transmission, and storage of electronic records and digital signatures.
3. To establish regulatory mechanisms for Certifying Authorities issuing digital signature certificates.
4. To prevent and control unauthorized access, data alteration, hacking, and computer-related crimes through strict statutory penal provisions.

---

### Major Cyber Offences and Statutory Penalties under Chapter 9 of ETA 2063
| Section | Offence | Prescribed Penalty / Punishment |
|---|---|---|
| **Section 44** | **Piracy, destruction, or alteration of computer source code** | Imprisonment up to **3 years**, or a fine up to **Rs. 200,000**, or **both**. |
| **Section 45** | **Unauthorized access to computer material / hacking** | Imprisonment up to **3 years**, or a fine up to **Rs. 200,000**, or **both**. |
| **Section 46** | **Damage to computer and computer systems (data deletion/viruses)** | Imprisonment up to **3 years**, or a fine up to **Rs. 200,000**, or **both**. |
| **Section 47** | **Publication of illegal, obscene, or defamatory material in electronic form** | Imprisonment up to **5 years**, or a fine up to **Rs. 100,000**, or **both**. |
| **Section 48** | **Violation of confidentiality and privacy** | Imprisonment up to **2 years**, or a fine up to **Rs. 100,000**, or **both**. |
| **Section 49** | **Submission of false statements or forged documents to obtain license/certificates** | Imprisonment up to **2 years**, or a fine up to **Rs. 100,000**, or **both**. |
| **Section 51** | **Computer-related fraud (financial embezzlement via electronic means)** | Imprisonment up to **2 years**, or a fine up to **Rs. 100,000**, or both, plus recovery of embezzled amount. |
| **Section 52** | **Abetment (aiding, assisting, or conspiring in cybercrimes)** | Punished with **half the penalty** prescribed for the principal offender. |

---

### Judicial and Regulatory Bodies under ETA 2063
- **Controller of Certifying Authorities (CCA):** Regulatory body responsible for licensing, supervising, and auditing Certifying Authorities that issue digital certificates.
- **Cyber Tribunal:** A specialized 3-member judicial tribunal constituted under Section 60 to hear and adjudicate all cyber offences under the Act:
  - *Chairperson:* A person qualified to be a Judge of a High Court.
  - *Members:* One legal expert and one technical/IT expert.
- **Cyber Appellate Tribunal:** An appellate court headed by a retired or serving High Court judge to hear appeals against verdicts issued by the Cyber Tribunal.`
    },
    {
      id: 'sec-8-9',
      topicNumber: '8.9',
      title: 'National Information and Communication Technology (ICT) Policy 2072 of Nepal',
      summary: 'Vision, mission, strategic objectives, targets, and institutional governance of ICT development in Nepal.',
      content: `### National ICT Policy 2072 (2015 AD)
The Government of Nepal introduced the comprehensive **National Information and Communication Technology (ICT) Policy 2072 BS** to succeed the earlier IT Policy 2057. It provides a strategic framework to leverage ICT as an engine for national economic transformation, good governance, and poverty reduction.

---

### Vision and Mission
- **Vision:** *"To transform Nepal into an information and knowledge-based society and economy."*
- **Mission:** *"To create conditions for the intensified development and growth of the ICT sector as a key driver for Nepal's sustainable development and poverty reduction."*

---

### Key Goals and Strategic Targets of ICT Policy 2072
1. **Universal Broadband Access:** Connect all 753 local administrative units, health centers, and community schools with high-speed broadband internet.
2. **E-Governance Acceleration:** Digitize public administration to achieve paperless, transparent, accountable, and responsive citizen service delivery.
3. **Digital Literacy & Education:** Integrate ICT into school and university curricula and train civil servants and youth in digital skills.
4. **ICT Industry Growth & Incubation:** Foster domestic software development, Business Process Outsourcing (BPO), IT innovation parks, and technology startups through tax incentives.
5. **Cybersecurity Framework:** Establish a National Computer Emergency Response Team (Nepal CERT) and critical information infrastructure protection standards.
6. **Data Centers and Disaster Recovery:** Build robust, green Government Data Centers (GDC) with redundant backup facilities to protect sovereign state records.

---

### Institutional Governance Structure
To oversee implementation, the policy established high-level steering mechanisms:
- **National ICT Policy Implementation Steering Committee:**
  - **Chairperson:** Hon. Minister, Ministry of Communication and Information Technology (MoCIT).
  - **Role:** High-level policy review, inter-ministerial coordination, allocation of national resources, and monitoring execution milestones across public institutions.`
    }
  ],
  workedExamples: [
    {
      id: 'we-8-1',
      title: 'Public Key Infrastructure (PKI) and Digital Signature Workflow Analysis',
      category: 'Cryptography & PKI',
      problemStatement: 'Analyze the step-by-step cryptographic protocol where an engineering director (Dr. Sharma) signs and transmits an electronic building blueprint to a municipal officer (Mr. Adhikari). Detail how authentication, integrity, and non-repudiation are mathematically guaranteed.',
      steps: [
        {
          stepNumber: 1,
          title: 'Hashing the Source Document',
          description: 'Dr. Sharma inputs the uncompressed CAD blueprint file into a SHA-256 cryptographic hashing algorithm.',
          detail: 'SHA-256 outputs a unique 256-bit fixed-length message digest (e.g., e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855). Altering even a single decimal coordinate in the drawing would produce an unrecognizable, wildly different digest due to the avalanche effect.'
        },
        {
          stepNumber: 2,
          title: 'Signature Generation with Private Key',
          description: 'Dr. Sharma encrypts the SHA-256 digest using her strictly confidential RSA Private Key (stored on a hardware cryptographic token).',
          detail: 'This encrypted hash is the Digital Signature. Dr. Sharma attaches this signature to the original blueprint file and transmits both to Mr. Adhikari.'
        },
        {
          stepNumber: 3,
          title: 'Decryption with Sender\'s Public Key',
          description: 'Upon receiving the payload, Mr. Adhikari accesses Dr. Sharma\'s verified Public Key (certified by a recognized CCA digital certificate).',
          detail: 'Mr. Adhikari decrypts the digital signature using Dr. Sharma\'s Public Key. This successfully recovers Hash A (the original digest generated at the sender\'s station).'
        },
        {
          stepNumber: 4,
          title: 'Independent Hash Computation and Integrity Check',
          description: 'Mr. Adhikari runs the received blueprint file through the identical SHA-256 algorithm to generate Hash B.',
          detail: 'Mr. Adhikari compares Hash A and Hash B: Since Hash A === Hash B, the signature is mathematically proven valid. This proves: (a) Only Dr. Sharma could have produced the signature (Authenticity/Non-repudiation), and (b) The blueprint has suffered zero tampering in transit (Integrity).'
        }
      ],
      finalTakeaway: 'Digital signatures rely on asymmetric cryptography in reverse: private key signs (encrypts hash) and public key verifies (decrypts hash), guaranteeing data integrity, authenticity, and legal non-repudiation.'
    },
    {
      id: 'we-8-2',
      title: 'Electronic Transaction Act (ETA) 2063 Case Study: Unauthorized Database Infiltration',
      category: 'Legal & Compliance',
      problemStatement: 'An individual illicitly bypasses the authentication firewall of an online educational board, downloads confidential Grade 11 examination score databases, and deletes the server\'s master backup files. Identify the specific sections of Nepal\'s Electronic Transaction Act 2063 violated and determine the applicable statutory penalties.',
      steps: [
        {
          stepNumber: 1,
          title: 'Identification of Offence 1: Unauthorized System Access (Hacking)',
          description: 'Bypassing security controls to access proprietary exam databases without authorization.',
          detail: 'Violates Section 45 (Unauthorized Access in Computer Material). Penalty: Imprisonment up to 3 years, or a fine up to Rs. 200,000, or both.'
        },
        {
          stepNumber: 2,
          title: 'Identification of Offence 2: Destruction of Computer Data',
          description: 'Deleting the master backup database files from the institution\'s server.',
          detail: 'Violates Section 46 (Damage to Computer and Computer Systems). Penalty: Imprisonment up to 3 years, or a fine up to Rs. 200,000, or both.'
        },
        {
          stepNumber: 3,
          title: 'Identification of Offence 3: Breach of Confidentiality and Privacy',
          description: 'Accessing and exfiltrating confidential student examination records without lawful authority.',
          detail: 'Violates Section 48 (Violation of Confidentiality). Penalty: Imprisonment up to 2 years, or a fine up to Rs. 100,000, or both.'
        },
        {
          stepNumber: 4,
          title: 'Judicial Jurisdiction and Adjudication Process',
          description: 'Filing the charge-sheet and legal prosecution in Nepal.',
          detail: 'The case must be investigated by the Nepal Police Cyber Bureau and adjudicated by the specialized 3-member Cyber Tribunal established under Section 60 of ETA 2063.'
        }
      ],
      finalTakeaway: 'Cybercrimes in Nepal are legally recognized with multi-charge statutory liabilities under ETA 2063, subject to prosecution before the specialized Cyber Tribunal.'
    }
  ],
  mcqs: [
    {
      id: 'u8-mcq-01',
      question: 'Which of the following principles forms the foundation of the CIA Triad in information security?',
      options: [
        'Confidentiality, Integrity, and Availability',
        'Cryptography, Identification, and Authentication',
        'Communication, Internet, and Accessibility',
        'Compatibility, Integration, and Automation'
      ],
      correctAnswer: 0,
      explanation: 'The CIA Triad stands for Confidentiality, Integrity, and Availability, the three cornerstone objectives of information security.'
    },
    {
      id: 'u8-mcq-02',
      question: 'What type of malicious program is standalone, self-replicating, and propagates across networks without needing a host file or human intervention?',
      options: [
        'Macro virus',
        'Computer worm',
        'Trojan horse',
        'Spyware'
      ],
      correctAnswer: 1,
      explanation: 'A computer worm is a standalone self-replicating program that spreads across computer networks automatically by exploiting vulnerabilities, unlike a virus which requires a host executable.'
    },
    {
      id: 'u8-mcq-03',
      question: 'In asymmetric cryptography, which key must be kept strictly confidential by the owner to generate digital signatures?',
      options: [
        'Public key',
        'Master session key',
        'Private key',
        'Shared broadcast key'
      ],
      correctAnswer: 2,
      explanation: 'In asymmetric cryptography, the Private Key is kept strictly confidential by its owner and is used to decrypt confidential incoming messages and sign outgoing documents.'
    },
    {
      id: 'u8-mcq-04',
      question: 'Under Section 45 of Nepal\'s Electronic Transaction Act 2063, what is the maximum punishment for unauthorized access (hacking) into computer systems?',
      options: [
        'Imprisonment up to 1 year or fine up to Rs. 50,000',
        'Imprisonment up to 3 years or fine up to Rs. 200,000, or both',
        'Imprisonment up to 5 years or fine up to Rs. 500,000',
        'Fine of Rs. 25,000 only'
      ],
      correctAnswer: 1,
      explanation: 'Section 45 of ETA 2063 prescribes imprisonment not exceeding 3 years, or a fine not exceeding Rs. 200,000, or both for unauthorized access into computer systems.'
    },
    {
      id: 'u8-mcq-05',
      question: 'What is the vision statement of the National ICT Policy 2072 of Nepal?',
      options: [
        'To establish high-speed 5G connectivity across all urban municipalities',
        'To transform Nepal into an information and knowledge-based society and economy',
        'To eliminate paper currency completely through mobile banking applications',
        'To provide every citizen with a free computer and internet connection'
      ],
      correctAnswer: 1,
      explanation: 'The exact vision of IT/ICT Policy 2072 of Nepal is: "To transform Nepal into an information and knowledge-based society and economy".'
    },
    {
      id: 'u8-mcq-06',
      question: 'Which of the following is a key legal right that protects literary, musical, artistic, and software source code creations?',
      options: [
        'Patent',
        'Trademark',
        'Copyright',
        'Trade Secret'
      ],
      correctAnswer: 2,
      explanation: 'Copyright is the intellectual property right that protects original literary and artistic works, expressly including computer software source code and applications.'
    },
    {
      id: 'u8-mcq-07',
      question: 'What is the term for a deceptive attempt to acquire sensitive personal information such as passwords and credit card PINs by disguising as a trustworthy entity?',
      options: [
        'Phishing',
        'Spooling',
        'Paging',
        'Fragmentation'
      ],
      correctAnswer: 0,
      explanation: 'Phishing is a form of social engineering where attackers impersonate reputable organizations via fraudulent emails or websites to steal sensitive credentials.'
    },
    {
      id: 'u8-mcq-08',
      question: 'Who serves as the Chairperson of the National ICT Policy Implementation Steering Committee in Nepal?',
      options: [
        'Hon. Prime Minister of Nepal',
        'Chief Secretary of the Government of Nepal',
        'Hon. Minister, Ministry of Communication and Information Technology',
        'Governor of Nepal Rastra Bank'
      ],
      correctAnswer: 2,
      explanation: 'The Hon. Minister of Ministry of Communication and Information Technology chairs the National Information and Communication Technology Policy Implementation Steering Committee.'
    },
    {
      id: 'u8-mcq-09',
      question: 'Which of the following hash functions is mathematically designed to produce a fixed 256-bit output digest?',
      options: [
        'MD5',
        'SHA-256',
        'DES',
        'AES'
      ],
      correctAnswer: 1,
      explanation: 'SHA-256 (Secure Hash Algorithm 256-bit) computes a deterministic, fixed 256-bit message digest for any arbitrary input.'
    },
    {
      id: 'u8-mcq-10',
      question: 'What is the specialized judicial body constituted under Section 60 of ETA 2063 to adjudicate cybercrimes in Nepal?',
      options: [
        'Cyber Bureau Court',
        'Cyber Tribunal',
        'Supreme Court Commercial Bench',
        'District Administrative Court'
      ],
      correctAnswer: 1,
      explanation: 'Section 60 of the Electronic Transaction Act 2063 provides for the establishment of a 3-member Cyber Tribunal to hear and decide computer crime cases.'
    }
  ],
  writtenQuestions: [
    {
      id: 'u8-wq-01',
      category: 'very-short',
      questionNumber: 1,
      title: 'Very Short Answer Questions',
      prompt: 'Answer the following fundamental questions on computer ethics, information security, malware, and cyber law in concise, precise terms.',
      parts: [
        {
          partLabel: 'a',
          subQuestion: 'What is computer ethics?',
          answer: '**Computer ethics:** A set of moral principles and professional standards that govern the responsible, legal, and respectful behavior of individuals and organizations when designing, operating, and utilizing computers, networks, and digital information.'
        },
        {
          partLabel: 'b',
          subQuestion: 'Define hacking and cracking.',
          answer: '**Hacking and cracking:** **Hacking** is the practice of exploring, identifying, and testing system vulnerabilities (often conducted ethically by security analysts with authorization). **Cracking** is the unauthorized, malicious penetration of computer systems with intent to steal confidential data, commit fraud, or cause system disruption.'
        },
        {
          partLabel: 'c',
          subQuestion: 'What do you mean by Cryptography?',
          answer: '**Cryptography:** The scientific art and technique of securing data by converting readable plaintext into scrambled, unintelligible ciphertext using mathematical algorithms and keys, and decrypting it back to verify authenticity and maintain confidentiality.'
        },
        {
          partLabel: 'd',
          subQuestion: 'What is cyber bullying?',
          answer: '**Cyberbullying:** The intentional, repeated, and hostile harassment, humiliation, threat, or defamation of an individual using digital communication platforms such as social media, messaging apps, and online forums.'
        },
        {
          partLabel: 'e',
          subQuestion: 'How can you know whether the website which you used is secured or not?',
          answer: '**Identifying secured websites:** Check if the URL protocol begins with `https://` (Hypertext Transfer Protocol Secure) rather than plain `http://`, and verify that a locked padlock icon appears in the browser\'s address bar, indicating an active SSL/TLS cryptographic certificate.'
        },
        {
          partLabel: 'f',
          subQuestion: 'List any four computer virus.',
          answer: '**Four computer viruses:** 1. CIH (Chernobyl virus), 2. Melissa virus, 3. ILOVEYOU virus, 4. Michelangelo virus.'
        },
        {
          partLabel: 'g',
          subQuestion: 'What is Worm?',
          answer: '**Computer worm:** A standalone, self-replicating malicious software program that automatically propagates across computer networks by exploiting operating system vulnerabilities without requiring a host program or human execution.'
        },
        {
          partLabel: 'h',
          subQuestion: 'What do you mean by Intellectual Property Right?',
          answer: '**Intellectual Property Right (IPR):** The legal rights granted to creators and inventors over creations of the mind (inventions, literary/artistic works, symbols, software source code, and designs), granting exclusive authority to use, reproduce, and commercialize their work.'
        },
        {
          partLabel: 'i',
          subQuestion: 'Write the vision and mission of IT Policy of Nepal.',
          answer: '**Vision:** "To transform Nepal into an information and knowledge-based society and economy."\n**Mission:** "To create conditions for the intensified development and growth of ICT sector as a key driver for Nepal\'s sustainable development and poverty reduction."'
        },
        {
          partLabel: 'j',
          subQuestion: 'List the objectives of Electronic Transaction Act.',
          answer: '**Objectives of ETA 2063:** 1. To give legal recognition and validity to transactions conducted through electronic media, 2. To regulate and authenticate digital signatures and electronic records, 3. To control and punish unauthorized access, hacking, and cybercrimes.'
        },
        {
          partLabel: 'k',
          subQuestion: 'Who is the chairperson of National Information and Communication Technology Policy of Nepal?',
          answer: '**Chairperson:** The Hon. Minister, Ministry of Information and Communication Technology (MoCIT) serves as the Chairperson of the National ICT Policy Implementation Steering Committee.'
        }
      ]
    },
    {
      id: 'u8-wq-02',
      category: 'short',
      questionNumber: 2,
      title: 'Short Answer Questions',
      prompt: 'Provide comprehensive, structured answers to the following short questions on cybersecurity, malware prevention, spam, and cyber law.',
      parts: [
        {
          partLabel: 'a',
          subQuestion: 'What is digital society? Give some examples.',
          answer: '**Digital society:** A progressive modern society whose administrative, economic, educational, and interpersonal activities are fundamentally shaped and driven by digital communication technologies and computer networks.\n**Examples:** 1. E-governance services like online passport processing and digital citizen registration (NID), 2. Cashless digital payment platforms such as eSewa and connectIPS, 3. Online virtual classrooms and remote telemedicine facilities.'
        },
        {
          partLabel: 'b',
          subQuestion: 'What do you mean by computer ethics? List the commandments of computer ethics.',
          answer: '**Computer ethics:** A set of moral principles that guide users on the rightful, lawful, and harmless utilization of computer technology.\n**Selected Commandments (Computer Ethics Institute):** 1. Thou shalt not use a computer to harm other people, 2. Thou shalt not interfere with other people\'s computer work, 3. Thou shalt not snoop around in other people\'s files, 4. Thou shalt not use a computer to steal, 5. Thou shalt not use proprietary software for which you have not paid.'
        },
        {
          partLabel: 'c',
          subQuestion: 'Write the importance of computer ethics.',
          answer: '**Importance of computer ethics:** 1. **Data Privacy:** Protects personal and sensitive individual data from unlawful surveillance, 2. **Intellectual Property Protection:** Discourages software piracy and plagiarism, 3. **Harm Prevention:** Prevents cyberbullying, identity theft, and malicious system destruction, 4. **Professionalism:** Fosters safe, honest, and reliable digital working environments.'
        },
        {
          partLabel: 'd',
          subQuestion: 'What do you mean by information security? Explain its objectives.',
          answer: '**Information security:** The methodology and practice of safeguarding information assets and computing systems from unauthorized access, disruption, alteration, or disclosure.\n**Objectives (CIA Triad):** 1. **Confidentiality:** Ensuring data is accessible only by authorized persons, 2. **Integrity:** Maintaining the absolute accuracy, completeness, and uncorrupted state of data, 3. **Availability:** Ensuring authorized users enjoy timely and uninterrupted access to systems and information.'
        },
        {
          partLabel: 'e',
          subQuestion: 'What is cyber crime? List the common types of cyber crime.',
          answer: '**Cybercrime:** Any criminal offense committed where a computer, network, or electronic device is used as a tool, target, or medium of criminal activity.\n**Common types:** 1. Hacking and cracking, 2. Phishing and online financial scams, 3. Denial of Service (DoS/DDoS) attacks, 4. Cyberstalking and harassment, 5. Software piracy and intellectual property theft.'
        },
        {
          partLabel: 'f',
          subQuestion: 'Define hacking and cracking (with respect to intent and legality).',
          answer: '**Hacking vs. Cracking:** **Hacking** refers to analyzing, configuring, and exploring system security; ethical hackers (*White-Hat*) operate with legal authorization to uncover vulnerabilities and harden defenses. **Cracking** (*Black-Hat hacking*) involves deliberately breaking into computer systems without authorization to sabotage operations, extort money, or steal confidential information.'
        },
        {
          partLabel: 'g',
          subQuestion: 'What is malicious software? List its types.',
          answer: '**Malicious software (Malware):** Any program, code snippet, or application designed with destructive intent to compromise system integrity, spy on users, or damage computer hardware and data.\n**Types:** 1. Computer viruses, 2. Worms, 3. Trojan horses, 4. Ransomware, 5. Spyware, 6. Keyloggers, 7. Adware.'
        },
        {
          partLabel: 'h',
          subQuestion: 'What is a computer virus? Explain its types.',
          answer: '**Computer virus:** A parasitic program that attaches to legitimate executable files and executes malicious payloads while replicating when the infected host runs.\n**Types:** 1. **Boot Sector Virus:** Infects the Master Boot Record (MBR) or boot sector of storage drives, 2. **File Infector Virus:** Attaches to `.exe` and `.com` files, 3. **Macro Virus:** Embeds within office documents and spreadsheets using macro programming languages, 4. **Polymorphic Virus:** Modifies its binary code signature every time it replicates to evade detection.'
        },
        {
          partLabel: 'i',
          subQuestion: 'List the symptoms of malware.',
          answer: '**Symptoms of malware infection:** 1. Significant, unexpected drop in system processing speed, 2. Frequent application freezes, crashes, and Blue Screen of Death errors, 3. Files or folders mysteriously disappearing or becoming encrypted, 4. Unwanted advertisement pop-ups and browser redirects, 5. Storage drive working at maximum capacity without open user applications.'
        },
        {
          partLabel: 'j',
          subQuestion: 'How to prevent your computer system from malware?',
          answer: '**Malware prevention strategies:** 1. Install reputable antivirus software and enable automatic daily signature updates, 2. Keep the operating system and applications patched with the latest security updates, 3. Enable a stateful firewall, 4. Never download pirated software, cracked utilities, or keygens from untrusted sites, 5. Avoid clicking on suspicious email links or opening unexpected attachments.'
        },
        {
          partLabel: 'k',
          subQuestion: 'What is Spam? Explain its types.',
          answer: '**Spam:** Unsolicited, bulk electronic messages transmitted without the recipient\'s prior consent, commonly over email, SMS, or messaging platforms.\n**Types:** 1. **Email Spam:** Unsolicited commercial advertisements or scam promotions sent to bulk mailing lists, 2. **Spam Over Instant Messaging (SPIM):** Junk messages sent across chat applications, 3. **Search Engine Spam (Spamdexing):** Manipulating search engine ranking algorithms through keyword stuffing and deceptive link farms.'
        },
        {
          partLabel: 'l',
          subQuestion: 'Write the symptoms of spam.',
          answer: '**Symptoms of spam:** 1. Inbox flooded with commercial promotional messages from unknown senders, 2. Emails containing aggressive sales pitches, fake lottery prizes, or urgent calls to action, 3. Messages with concealed, spoofed sender email addresses and suspicious links.'
        },
        {
          partLabel: 'm',
          subQuestion: 'How can you avoid spam?',
          answer: '**Avoiding spam:** 1. Enable automated Bayesian spam filters on email servers and clients, 2. Never disclose personal or official email addresses on public web forums or guestbooks, 3. Do not open or reply to spam messages or click "Unsubscribe" inside unverified junk mail, 4. Use temporary disposable email addresses when registering for non-critical trial services.'
        },
        {
          partLabel: 'n',
          subQuestion: 'What is digital signature? Write its purpose.',
          answer: '**Digital signature:** An asymmetric cryptographic value attached to an electronic record that proves the authenticity of the sender and confirms that the message content has not been tampered with.\n**Purposes:** 1. **Sender Authentication:** Proves the identity of the document signer, 2. **Message Integrity:** Verifies data has not been modified since signing, 3. **Non-repudiation:** Prevents the sender from subsequently denying having signed or sent the document.'
        },
        {
          partLabel: 'o',
          subQuestion: 'Explain the different keys used in digital signature.',
          answer: '**Keys used in digital signature (Asymmetric Key Pair):**\n1. **Private Key:** Kept strictly confidential by the owner; used mathematically to encrypt the document\'s hash value to generate the digital signature.\n2. **Public Key:** Made openly available to the public or recipients; used by anyone to decrypt the digital signature and verify that the resulting hash matches the received document\'s hash digest.'
        },
        {
          partLabel: 'p',
          subQuestion: 'What is cyber law of Nepal? Write its objectives.',
          answer: '**Cyber law of Nepal:** The legal framework governing electronic transactions and digital crimes, formally promulgated as the **Electronic Transactions Act, 2063 (ETA 2063 BS)**.\n**Objectives:** 1. Grant legal recognition and enforceability to electronic records and digital transactions, 2. Facilitate secure e-commerce and electronic governance, 3. Prevent and penalize hacking, computer fraud, data destruction, and unauthorized access.'
        },
        {
          partLabel: 'q',
          subQuestion: 'Write the institutional arrangement of IT Policy of Nepal.',
          answer: '**Institutional arrangement of IT Policy 2072:** 1. **National ICT Policy Implementation Steering Committee:** Chaired by the Hon. Minister of Communication and Information Technology to guide policy implementation, 2. **National ICT Advisory Committee:** Provides technical and strategic expertise, 3. **Department of Information Technology (DoIT):** Serves as the executive implementing agency under MoCIT.'
        }
      ]
    },
    {
      id: 'u8-wq-03',
      category: 'long',
      questionNumber: 3,
      title: 'Long Answer Questions',
      prompt: 'Provide in-depth, structured academic essays addressing fundamental theoretical and legal concepts in information security.',
      parts: [
        {
          partLabel: 'a',
          subQuestion: 'Explain the different types of information security in detail.',
          answer: '**Facets and Types of Information Security:**\n1. **Network Security:** Protects computer network infrastructure against unauthorized access, eavesdropping, and packet interception using firewalls, Intrusion Detection Systems (IDS), Virtual Private Networks (VPN), and network segmentation.\n2. **Application Security:** Involves embedding security measures within software code during development (DevSecOps) to prevent vulnerabilities such as SQL injection, Cross-Site Scripting (XSS), and buffer overflows.\n3. **Cloud Security:** Policies, technologies, and controls deployed to protect virtualized applications, cloud storage (AWS, Azure), and multi-tenant databases from external breaches.\n4. **Endpoint Security:** Securing end-user computing devices (laptops, mobile phones, desktops) using centralized antivirus management, full-disk encryption (BitLocker), and port blocking.\n5. **Operational and Physical Security:** Controlling physical access to server rooms and data centers (biometric access doors, CCTV, backup power) and enforcing operational policies like background checks and secure data destruction.'
        },
        {
          partLabel: 'b',
          subQuestion: 'Describe the different types of cyber crime in detail.',
          answer: '**Comprehensive Classification of Cybercrimes:**\n1. **Unauthorized Access & Hacking:** Illicitly infiltrating computer networks or databases to access or exfiltrate private records without legal permission.\n2. **Financial Cybercrime & Fraud:** Online banking theft, fraudulent electronic wire transfers, credit card skimming, and extortion schemes.\n3. **Malware Dissemination:** Creating and distributing destructive worms, viruses, or ransomware that lock hospital or government data until ransom is paid.\n4. **Identity Theft & Phishing:** Forging bank websites or emails to trick users into divulging login credentials, followed by unauthorized impersonation.\n5. **Denial of Service (DoS/DDoS):** Flooding web servers with coordinated traffic from botnets, knocking vital banking or government public portals offline.\n6. **Cyberstalking & Online Harassment:** Using electronic messages, social media, or surveillance spyware to terrorize, intimidate, or slander victims.'
        },
        {
          partLabel: 'c',
          subQuestion: 'Explain the different methods to protect from cyber crime.',
          answer: '**Protective Defense Strategies Against Cybercrime:**\n1. **Technical Measures:** Deploy reliable, continually updated anti-malware software; configure hardware and software firewalls; and keep operating system security patches up to date.\n2. **Strong Authentication:** Enforce complex passwords containing diverse character sets and mandate Multi-Factor Authentication (MFA) across all email and financial accounts.\n3. **Data Backup:** Implement the 3-2-1 backup strategy to guarantee swift data recovery in the event of ransomware attacks without paying ransoms.\n4. **Safe Browsing Habits:** Avoid downloading pirated software, never click on unverified email links, and verify SSL certificates (`https://`) before submitting credentials.\n5. **Employee/User Awareness:** Educate individuals on identifying phishing lures and social engineering manipulation techniques.'
        },
        {
          partLabel: 'd',
          subQuestion: 'What do you mean by Intellectual Property Right (IPR)? Explain its types.',
          answer: '**Intellectual Property Right (IPR):** Legal entitlements granted to creators over intangible creations of the human intellect, conferring exclusive rights to reproduce, distribute, and monetize their works.\n**Types of IPR:**\n1. **Copyright:** Protects original literary, musical, artistic, and software works (source and object code) from unauthorized copying.\n2. **Patents:** Grants an exclusive 20-year commercial monopoly to inventors of novel, useful, and non-obvious industrial processes, hardware designs, or algorithms.\n3. **Trademarks:** Distinctive brand names, logos, symbols, or slogans (e.g., Apple, Windows logo) that distinguish a commercial enterprise\'s products in commerce.\n4. **Trade Secrets:** Confidential proprietary knowledge, recipes, or algorithms that confer a competitive business advantage (e.g., Google search algorithm).'
        },
        {
          partLabel: 'e',
          subQuestion: 'How digital signature works? Explain in detail.',
          answer: '**Operational Mechanism of Digital Signatures:**\n1. **Key Generation:** The signer (Alice) possesses an asymmetric key pair: a confidential Private Key and a published Public Key.\n2. **Hash Digest Creation:** Alice passes the original digital document through a cryptographic hash function (e.g., SHA-256) to produce a fixed-length hash digest.\n3. **Signature Creation:** Alice encrypts this hash digest using her private key. The resulting ciphertext is the Digital Signature, which is attached to the document.\n4. **Transmission:** Alice transmits the original document along with the attached digital signature to the recipient (Bob).\n5. **Verification:** Bob receives both items and performs two steps:\n   - Decrypts the attached digital signature using Alice\'s public key, recovering Hash A.\n   - Computes an independent hash of the received document using the same SHA-256 algorithm, yielding Hash B.\n6. **Validation:** If Hash A equals Hash B, the signature is authentic and proves the document was created by Alice and has suffered zero modification in transit.'
        },
        {
          partLabel: 'f',
          subQuestion: 'What is IT policy? Describe its objectives.',
          answer: '**IT Policy:** A formal national strategic blueprint and set of regulatory principles established by the government to steer, promote, and regulate information technology infrastructure and services across the country.\n**Objectives of Nepal\'s National ICT Policy 2072:**\n1. Facilitate inclusive socio-economic growth through widespread digital infrastructure and high-speed broadband connectivity.\n2. Establish effective e-governance to render public services transparent, accountable, and accessible.\n3. Promote digital literacy and develop high-caliber human resources in computer science and engineering.\n4. Foster a competitive environment for domestic ICT software industries, business incubators, and technology exports.\n5. Create a robust legal and technical cybersecurity framework to defend national cyber infrastructure.'
        },
        {
          partLabel: 'g',
          subQuestion: 'Describe the computer related crime and punishment in Nepal.',
          answer: '**Cybercrimes and Statutory Punishments under ETA 2063:**\n1. **Source Code Piracy/Destruction (Sec 44):** Tampering with or altering computer source code carries imprisonment up to 3 years, a fine up to Rs. 200,000, or both.\n2. **Unauthorized Access / Hacking (Sec 45):** Gaining unauthorized access to computer systems carries imprisonment up to 3 years, a fine up to Rs. 200,000, or both.\n3. **Damage to Computer Systems (Sec 46):** Intentionally deleting data or injecting viruses carries imprisonment up to 3 years, a fine up to Rs. 200,000, or both.\n4. **Publishing Obscene or Illegal Material (Sec 47):** Publishing defamatory or obscene material electronically carries imprisonment up to 5 years, a fine up to Rs. 100,000, or both.\n5. **Breach of Confidentiality (Sec 48):** Leaking confidential electronic records carries imprisonment up to 2 years, a fine up to Rs. 100,000, or both.\n6. **Adjudication:** Cases are investigated by the Nepal Police Cyber Bureau and tried before the 3-member Cyber Tribunal established under Section 60.'
        }
      ]
    },
    {
      id: 'u8-wq-04',
      category: 'short-notes',
      questionNumber: 4,
      title: 'Comprehensive Short Notes',
      prompt: 'Write detailed academic short notes on the following core cybersecurity and networking topics.',
      parts: [
        {
          partLabel: 'a',
          subQuestion: 'Cryptography',
          answer: '**Cryptography:** The mathematical discipline of encrypting information to ensure secrecy and authenticity. It includes symmetric cryptography (using a shared secret key, such as AES) for rapid bulk encryption, and asymmetric cryptography (using paired public and private keys, such as RSA) for secure key distribution and digital signatures. Cryptography ensures confidentiality, integrity, authentication, and non-repudiation.'
        },
        {
          partLabel: 'b',
          subQuestion: 'Social Engineering',
          answer: '**Social Engineering:** The psychological manipulation and deception of individuals to trick them into disclosing confidential credentials, executing malicious programs, or granting physical access to restricted server facilities. Common social engineering techniques include phishing (fraudulent emails), pretexting (inventing fake scenarios), baiting (leaving infected USB drives), and tailgating (following authorized personnel into secure facilities).'
        },
        {
          partLabel: 'c',
          subQuestion: 'Trojan Horses',
          answer: '**Trojan Horses:** A class of malware disguised as useful, attractive, or legitimate software (such as free games, media codecs, or utility tools). When installed, it secretly executes hidden malicious payloads, frequently creating backdoors, installing keyloggers, or connecting the host computer to a remote criminal botnet. Unlike viruses and worms, trojan horses do not self-replicate.'
        },
        {
          partLabel: 'd',
          subQuestion: 'Worm',
          answer: '**Worm:** A standalone malicious program designed to replicate itself autonomously across computer networks without human intervention or the need to attach to host executable files. Worms aggressively exploit protocol vulnerabilities and unpatched system ports, saturating network bandwidth and depleting computational resources (e.g., Morris Worm, Code Red, Conficker).'
        },
        {
          partLabel: 'e',
          subQuestion: 'Digital Signature',
          answer: '**Digital Signature:** An asymmetric cryptographic value produced by encrypting a document\'s hash value with the sender\'s private key. Anyone possessing the sender\'s verified public key can decrypt the signature and compare the recovered hash with the document\'s actual hash digest. If they match, the recipient obtains incontrovertible proof of sender authenticity, document integrity, and non-repudiation under legal statutes like ETA 2063.'
        }
      ]
    }
  ],
  revisionConcepts: [
    {
      title: 'CIA Triad & Information Security Pillars',
      keyPoints: [
        'Confidentiality ensures assets are accessible exclusively to authorized entities via encryption (AES-256) and RBAC.',
        'Integrity guarantees messages and records are unaltered during storage or transit, mathematically proven using cryptographic hashing (SHA-256).',
        'Availability guarantees authorized entities have uninterrupted access to critical systems, supported by redundant hardware and cloud failovers.'
      ]
    },
    {
      title: 'Malware Taxonomy & Attack Vectors',
      keyPoints: [
        'Virus: Parasitic executable needing human action to run and a host file to propagate.',
        'Worm: Standalone self-propagating program spreading automatically across computer networks via open port vulnerabilities.',
        'Trojan Horse: Disguised as legitimate utility software while secretly executing illicit backdoors.',
        'Ransomware: Strong symmetric/asymmetric cryptovirology extortion holding user master files hostage.'
      ]
    },
    {
      title: 'Nepal Cyber Law Highlights (Electronic Transaction Act 2063)',
      keyPoints: [
        'Section 44 (Source code alteration/theft): Imprisonment up to 3 years or fine up to Rs. 200,000, or both.',
        'Section 45 (Unauthorized access / Hacking): Imprisonment up to 3 years or fine up to Rs. 200,000, or both.',
        'Section 46 (Damage to computer and communication systems): Imprisonment up to 3 years or fine up to Rs. 200,000, or both.',
        'Section 47 (Publication of illegal / obscene electronic matter): Imprisonment up to 5 years or fine up to Rs. 100,000, or both.',
        'Section 60: Establishment of the specialized 3-member Cyber Tribunal with exclusive trial jurisdiction.'
      ]
    },
    {
      title: 'Public Key Infrastructure (PKI) & Digital Signatures',
      keyPoints: [
        'Asymmetric Key Pair: Mathematically coupled Public Key (freely distributed) and Private Key (strictly guarded by owner).',
        'Signing Process: Sender generates SHA-256 hash of document and encrypts hash using their own Private Key.',
        'Verification Process: Receiver decrypts digital signature using sender Public Key and independently checks hash equality.',
        'Legal Enforceability: Valid digital signatures provide full non-repudiation and evidential weight equivalent to physical handwritten signatures.'
      ]
    },
    {
      title: 'Intellectual Property Rights & Digital Ethics',
      keyPoints: [
        'Copyright: Protects original authorial expression (software source code, documentation, web designs) against unauthorized duplication.',
        'Patents: Protect novel, non-obvious technological inventions and computational industrial processes.',
        'Trademarks: Protect corporate brand identities, logos, and product nomenclature.',
        'Ten Commandments of Computer Ethics (CEI): Fundamental ethical directives forbidding harmful malware authoring, intellectual piracy, and unauthorized digital surveillance.'
      ]
    }
  ]
};


export const COMPUTER_UNIT8_METADATA = {
  unitNumber: 8,
  title: 'Information Security and Cyber Law',
  nepaliTitle: 'सूचना सुरक्षा तथा साइबर कानून',
  curriculumCode: 'CDC-CS11-U08',
  description: 'Comprehensive study of digital society, computer ethics (Ten Commandments), information security and the CIA triad, cybercrime taxonomy, malware & spam prevention, security defense mechanisms, Intellectual Property Rights, cryptography and PKI digital signatures, Nepal Electronic Transaction Act 2063, and National ICT Policy 2072.',
  workingHours: 8,
  theoryMarks: 8,
};

export const COMPUTER_UNIT8_NOTES = COMPUTER_UNIT_8_LEARNING.notes.map((n) => ({
  id: n.id,
  sectionNumber: n.topicNumber,
  title: n.title,
  summary: n.summary,
  learningOutcomes: [
    'Master fundamental definitions, principles, and applications of ' + n.title,
  ],
  content: n.content,
}));

export const COMPUTER_UNIT8_WORKED_EXAMPLES: ComputerWorkedExample[] = COMPUTER_UNIT_8_LEARNING.workedExamples.map((we) => ({
  id: we.id,
  title: we.title,
  problem: we.problemStatement,
  steps: we.steps.map((s) => s.title + ': ' + s.description + (s.detail ? ' ' + s.detail : '')),
  result: we.finalTakeaway,
  explanation: we.finalTakeaway,
}));

export const COMPUTER_UNIT8_MCQS = COMPUTER_UNIT_8_LEARNING.mcqs.map((m, idx) => ({
  id: m.id,
  questionNumber: idx + 1,
  question: m.question,
  choices: m.options,
  correctIndex: m.correctAnswer,
  explanation: m.explanation,
}));

export const COMPUTER_UNIT8_EXERCISES_WRITTEN = COMPUTER_UNIT_8_LEARNING.writtenQuestions.map((wq) => ({
  id: wq.id,
  questionNumber: wq.questionNumber,
  category: wq.category,
  title: wq.title,
  prompt: wq.prompt,
  subparts: wq.parts.map((p) => ({
    label: p.partLabel,
    prompt: p.subQuestion,
    answer: p.answer,
  })),
}));

export const COMPUTER_UNIT8_REVISION_CONCEPTS = COMPUTER_UNIT_8_LEARNING.revisionConcepts.map((rc) => ({
  title: rc.title,
  summary: rc.keyPoints.join(' '),
  keyTakeaway: rc.keyPoints[0] || '',
}));
