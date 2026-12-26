import type { ComputerMcq } from './computerUnit1Learning';

export const COMPUTER_UNIT6_MCQS: ComputerMcq[] = [
  {
    id: 'u06-mcq-01',
    questionNumber: 1,
    question: 'Who invented the World Wide Web and the first web browser at CERN in 1989–1990?',
    choices: ['Bill Gates', 'Tim Berners-Lee', 'Dennis Ritchie', 'Marc Andreessen'],
    correctIndex: 1,
    explanation:
      'Sir Tim Berners-Lee invented the World Wide Web, HTML, HTTP, and URLs while working at CERN in Switzerland.',
  },
  {
    id: 'u06-mcq-02',
    questionNumber: 2,
    question: 'Which HTML tag is used to create a numbered (ordered) list?',
    choices: ['<ul>', '<ol>', '<dl>', '<list>'],
    correctIndex: 1,
    explanation:
      'The `<ol>` tag denotes an Ordered List, rendering numbered items (`1, 2, 3...` or `A, B, C...`).',
  },
  {
    id: 'u06-mcq-03',
    questionNumber: 3,
    question: 'Which attribute merges a table cell across multiple columns horizontally?',
    choices: ['rowspan', 'colspan', 'merge', 'cellspacing'],
    correctIndex: 1,
    explanation:
      'The `colspan` attribute specifies how many columns a single table cell should span horizontally.',
  },
  {
    id: 'u06-mcq-04',
    questionNumber: 4,
    question: 'Which HTTP method transmits form data invisibly inside the request body rather than in the URL?',
    choices: ['GET', 'POST', 'PUT', 'DELETE'],
    correctIndex: 1,
    explanation:
      'The `POST` method packages data within the HTTP request body, keeping parameters hidden from the URL bar.',
  },
  {
    id: 'u06-mcq-05',
    questionNumber: 5,
    question: 'What is the default port number used for secure encrypted HTTPS web traffic?',
    choices: ['21', '80', '443', '8080'],
    correctIndex: 2,
    explanation:
      'Standard HTTP uses Port 80, whereas secure SSL/TLS-encrypted HTTPS uses Port 443.',
  },
  {
    id: 'u06-mcq-06',
    questionNumber: 6,
    question: 'Which tag links an external CSS stylesheet into an HTML document?',
    choices: ['<style>', '<link>', '<script>', '<css>'],
    correctIndex: 1,
    explanation:
      'The `<link rel="stylesheet" href="style.css">` tag links an external stylesheet inside the `<head>` section.',
  },
  {
    id: 'u06-mcq-07',
    questionNumber: 7,
    question: 'Which of the following is an empty (void) tag in HTML that does not require a closing tag?',
    choices: ['<p>', '<br>', '<h1>', '<div>'],
    correctIndex: 1,
    explanation:
      '`<br>` is a void tag that inserts a single line break and has no closing tag.',
  },
  {
    id: 'u06-mcq-08',
    questionNumber: 8,
    question: 'What does the DNS (Domain Name System) translate human-readable domain names into?',
    choices: ['MAC Addresses', 'IP Addresses', 'HTML Files', 'SSL Certificates'],
    correctIndex: 1,
    explanation:
      'DNS acts as the phonebook of the Internet, resolving alphanumeric domain names into machine-routable IP addresses.',
  },
  {
    id: 'u06-mcq-09',
    questionNumber: 9,
    question: 'Which HTML5 graphics technology is based on XML vector format and scales without pixelation?',
    choices: ['<canvas>', '<svg>', '<img>', '<video>'],
    correctIndex: 1,
    explanation:
      'SVG (Scalable Vector Graphics) is an XML-based vector image format that scales to any display resolution without losing sharpness.',
  },
  {
    id: 'u06-mcq-10',
    questionNumber: 10,
    question: 'Which of the following is an open-source Content Management System (CMS)?',
    choices: ['Adobe Photoshop', 'WordPress', 'Microsoft Word', 'Google Chrome'],
    correctIndex: 1,
    explanation:
      'WordPress is a widely used open-source Content Management System powering over 40% of the world\'s websites.',
  },
];
