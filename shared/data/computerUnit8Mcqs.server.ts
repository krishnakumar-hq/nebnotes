const questions = [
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
  ];
export const COMPUTER_UNIT8_MCQS = questions.map((m, idx) => ({ id: m.id, questionNumber: idx + 1, question: m.question, choices: m.options, correctIndex: m.correctAnswer, explanation: m.explanation }));
