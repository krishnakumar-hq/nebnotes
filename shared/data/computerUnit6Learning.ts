// Grade 11 Computer Science Unit 6: Web Technology I Learning Content
// Master CDC Curriculum & Ocean Compute Book XI Alignment (Approved by CDC Nepal)

import {
  ComputerSection,
  ComputerWorkedExample,
  ComputerMcq,
  ComputerWrittenQuestion,
} from './computerUnit1Learning';

export const COMPUTER_UNIT6_METADATA = {
  unitNumber: 6,
  title: 'Web Technology I',
  nepaliTitle: 'वेब प्रविधि १',
  curriculumCode: 'CDC-CS11-U06',
  description:
    'Comprehensive study of web development principles: client-server architecture, browsers, search engines, web protocols (HTTP, HTTPS, FTP, DNS), URLs, CMS platforms, HTML structure, formatting, lists, links, images, tables (rowspan/colspan), forms, HTML5 semantic layout, media (<audio>, <video>), graphics (<canvas>, <svg>), and CSS styling (inline, internal, external).',
  workingHours: 20,
  theoryMarks: 6,
};

export const COMPUTER_UNIT6_NOTES: ComputerSection[] = [
  {
    id: 'u06-sec-6-1',
    sectionNumber: '6.1',
    title: 'Introduction to Web Development',
    learningOutcomes: [
      'Trace the origins of the World Wide Web and client-server web architecture.',
      'Differentiate between static and dynamic websites.',
      'Explain the phases of the web development lifecycle.',
      'Understand web hosting models (shared, VPS, dedicated, cloud) and domain name registration.',
    ],
    visualId: 'web-client-server-flow',
    summary:
      'The World Wide Web connects billions of global users through standard networking protocols. This section details web history, client-server transactions, static vs dynamic sites, and web hosting infrastructure.',
    content: `
### 6.1.1 History and Architecture of the World Wide Web

The **World Wide Web (WWW)** was invented in **1989–1990** by British computer scientist **Sir Tim Berners-Lee** at CERN (European Organization for Nuclear Research). He created the first web browser (WorldWideWeb), the HyperText Transfer Protocol (**HTTP**), the HyperText Markup Language (**HTML**), and the concept of Uniform Resource Locators (**URLs**).

#### Client-Server Web Architecture
Modern web applications operate on a **two-tier or three-tier Client-Server Model**:
1. **Client (Frontend):** The user's device running a web browser (Chrome, Firefox, Safari). The client requests web resources by sending HTTP/HTTPS requests to a web server and renders the returned HTML, CSS, and JavaScript.
2. **Server (Backend):** Remote high-availability server software (Apache, Nginx, Microsoft IIS) listening on network ports (Port 80 for HTTP, Port 443 for HTTPS). It processes client requests, executes server-side scripts (PHP, Python, Node.js), queries databases, and transmits HTTP response packages back to the client.

#### Static vs Dynamic Websites
* **Static Websites:** Web pages consisting of fixed, pre-written HTML, CSS, and image files stored directly on the server. Every visitor sees the identical content; updates require manual editing of the underlying code files. Fast to load, inexpensive to host, but lacking interactivity.
* **Dynamic Websites:** Web pages whose content is generated on-the-fly at runtime by server-side scripts and database queries. Content adapts dynamically to user login sessions, search queries, and real-time database transactions (e.g., e-commerce portals, social media platforms, news portals).

#### Web Hosting and Domain Name Concepts
* **Web Hosting:** A commercial service that provides storage space on specialized Internet-connected servers to publish website files online.
  * *Shared Hosting:* Multiple websites share the resources of a single physical server; low cost, ideal for small personal blogs.
  * *Virtual Private Server (VPS):* A physical server partitioned into isolated virtual machines with dedicated CPU and RAM allocations.
  * *Dedicated Server:* An entire physical machine leased to a single organization.
  * *Cloud Hosting:* Websites are distributed across a decentralized network of virtual servers, providing auto-scaling and high availability.
* **Domain Name System (DNS):** A hierarchical decentralized naming system that translates human-memorable alphanumeric domain names (e.g., \`www.nebnotes.pages.dev\`) into machine-routable numerical IP addresses (e.g., \`172.67.142.21\`).
  * *Top-Level Domains (TLD):* \`.com\` (commercial), \`.edu\` (educational), \`.gov\` (government), \`.org\` (organization).
  * *Country-Code TLDs (ccTLD):* \`.np\` (Nepal), \`.uk\` (United Kingdom), \`.in\` (India).
`,
  },
  {
    id: 'u06-sec-6-2',
    sectionNumber: '6.2',
    title: 'Web Browsers and Search Engines',
    learningOutcomes: [
      'Define a web browser and describe the page rendering pipeline.',
      'Explain the architecture and operational mechanism of search engines (crawling, indexing, ranking).',
    ],
    visualId: 'search-engine-spider-cycle',
    summary:
      'Web browsers render online content, while search engines index the expanding Web. This section surveys browser rendering engines and search engine crawling algorithms.',
    content: `
### 6.2.1 Web Browsers

**Web Browser:** A client software application that retrieves, parses, renders, and displays multimedia documents located on the World Wide Web or local networks.

#### Core Components of a Web Browser
* **User Interface:** Address bar, Back/Forward navigation buttons, Bookmarks menu, and Refresh/Stop controls.
* **Browser Engine & Rendering Engine:** Parses HTML and CSS to construct the **Document Object Model (DOM)** and **CSSOM** render trees to paint pixels on screen (e.g., Blink in Google Chrome, Gecko in Mozilla Firefox, WebKit in Apple Safari).
* **JavaScript Engine:** Interprets and executes client-side scripts to provide dynamic interactivity (e.g., V8 in Chrome).
* **Networking & Data Persistence:** Manages HTTP network requests, caching, cookies, and local session storage.

---

### 6.2.2 Search Engines

**Search Engine:** A specialized web service that searches a vast, continuously updated database of web pages to return relevant results corresponding to keywords submitted by users.

#### The Three Core Operational Stages of a Search Engine
1. **Crawling (Web Spiders / Bots):** Automated software bots (such as Googlebot) continuously traverse the Web by following hyperlinks from page to page, downloading web pages, images, and documents.
2. **Indexing:** The search engine analyzes the collected web content, extracts keywords, structural headings, metadata, and links, and stores them in a massive, optimized inverted index database for rapid lookups.
3. **Ranking and Retrieval:** When a user enters a query, search algorithms evaluate indexed records against hundreds of ranking signals (keyword relevance, domain authority, mobile responsiveness, backlink quality, user intent) to display results on the Search Engine Results Page (SERP).
`,
  },
  {
    id: 'u06-sec-6-3',
    sectionNumber: '6.3',
    title: 'Internet & Web Technologies',
    learningOutcomes: [
      'Compare client-side and server-side web development technologies.',
      'Deconstruct the structural anatomy of a Uniform Resource Locator (URL).',
      'Differentiate between HTTP and HTTPS protocols.',
    ],
    visualId: 'url-structure-diagram',
    summary:
      'Web communication relies on standardized addressing and transmission protocols. This section examines client/server technologies, URL syntax, and cryptographic HTTPS security.',
    content: `
### 6.3.1 Client-Side vs Server-Side Technologies

* **Client-Side Technologies:** Execute directly inside the user's web browser on their local machine. Responsible for user interface presentation, visual layout, animations, and form validation before data submission (HTML5, CSS3, JavaScript).
* **Server-Side Technologies:** Execute on remote web servers behind the scenes. Responsible for database querying, business logic, user authentication, session security, and dynamic page generation (PHP, Python, Node.js, Java, MySQL, PostgreSQL).

---

### 6.3.2 Uniform Resource Locator (URL) Syntax

A **URL** is the global address of a unique resource on the World Wide Web:

\\[
\\text{https}://\\text{www}.\\text{example}.\\text{com}:443/\\text{courses}/\\text{computer}.\\text{html}?\\text{unit}=6\\#\\text{topics}
\\]

1. **Protocol (Scheme):** \`https://\` (specifies transmission rules; HTTP, HTTPS, FTP).
2. **Subdomain:** \`www\` (identifies specific server host).
3. **Domain Name:** \`example.com\` (registered human-readable hostname).
4. **Port Number:** \`:443\` (optional network communication port; defaults to 80 for HTTP, 443 for HTTPS).
5. **Path:** \`/courses/computer.html\` (file path on the web server storage).
6. **Query String:** \`?unit=6\` (parameters passed to server scripts starting with \`?\`).
7. **Fragment Identifier:** \`#topics\` (anchor jump to a specific section on the page).

---

### 6.3.3 HTTP vs Secure HTTPS Protocol

* **HTTP (HyperText Transfer Protocol):** Transmits data in plaintext between client and server across standard Port 80. Susceptible to packet sniffing, eavesdropping, and man-in-the-middle tampering.
* **HTTPS (HTTP Secure):** Encrypts all communications between client and server using **TLS/SSL** (Transport Layer Security) over Port 443. Guarantees confidentiality, data integrity, and server authentication via digital certificates issued by Certificate Authorities (CA).
`,
  },
  {
    id: 'u06-sec-6-4',
    sectionNumber: '6.4',
    title: 'Content Management System (CMS)',
    learningOutcomes: [
      'Define a Content Management System and identify its core components.',
      'Evaluate the advantages of CMS over traditional manual coding.',
      'Survey popular open-source CMS platforms (WordPress, Joomla, Drupal).',
    ],
    visualId: 'cms-architecture-diagram',
    summary:
      'Content Management Systems allow non-technical authors to create, edit, and publish digital web content without writing raw code. This section covers CMS architecture and major platforms.',
    content: `
### 6.4.1 Concept and Architecture of a CMS

**Content Management System (CMS):** A software application platform that enables users to create, design, edit, organize, collaborate on, and publish digital web content on the Internet without requiring in-depth knowledge of HTML, CSS, or programming.

#### Core Subsystems of a CMS
1. **Content Management Application (CMA):** The user-friendly visual graphical interface (WYSIWYG editor) where non-technical content creators write articles, upload photographs, and structure pages.
2. **Content Delivery Application (CDA):** The backend engine that automatically compiles the user's content, pulls records from database tables, applies visual presentation templates, and delivers final HTML web pages to visitors.

#### Advantages of a CMS
* **No Advanced Coding Required:** Enables non-programmers to maintain websites.
* **Role-Based Access Control:** Configures granular administrative roles (Admin, Editor, Author, Subscriber).
* **Extensible Ecosystem:** Thousands of pre-built visual themes and modular plugins expand functionality (SEO, contact forms, e-commerce storefronts).

#### Leading CMS Platforms
* **WordPress:** Powers over 40% of the world's websites; open-source, highly user-friendly, vast theme and plugin ecosystem.
* **Joomla:** Intermediate CMS offering flexible content structures for community portals and business intranets.
* **Drupal:** Enterprise-grade open-source CMS engineered for high-security government portals and high-traffic institutional websites.
`,
  },
  {
    id: 'u06-sec-6-5',
    sectionNumber: '6.5',
    title: 'HTML: The Language of the Web',
    learningOutcomes: [
      'Understand HTML document structure complying with modern HTML5 standards.',
      'Utilize container and void tags, text formatting, headings, and character formatting.',
      'Construct ordered, unordered, and definition lists.',
      'Embed hyperlinks and images with proper attributes.',
      'Design complex data tables using `rowspan`, `colspan`, and styling.',
      'Build interactive web forms with text inputs, radio buttons, checkboxes, dropdowns, and buttons.',
      'Incorporate HTML5 semantic elements, `<audio>`, `<video>`, `<canvas>`, and `<svg>`.',
    ],
    visualId: 'html-dom-tree',
    summary:
      'HyperText Markup Language (HTML) provides the structural skeleton of every web page. This section details HTML5 document architecture, typography, tables, forms, media, and graphics.',
    content: `
### 6.5.1 Structure of an HTML Document

**HTML (HyperText Markup Language):** The standard markup language used to structure web documents for the World Wide Web.

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Grade 11 Computer Science</title>
  </head>
  <body>
    <h1>Welcome to Web Technology</h1>
    <p>This is a paragraph of text explaining HTML fundamentals.</p>
  </body>
</html>
\`\`\`

* **\`<!DOCTYPE html>\`**: Declares that the document adheres to modern HTML5 standards.
* **\`<html>\`**: The root element enclosing all HTML code.
* **\`<head>\`**: Houses document metadata, character encoding, title, and links to external stylesheets.
* **\`<title>\`**: Sets the title displayed in the browser tab bar.
* **\`<body>\`**: Contains all visible content rendered in the browser viewport.

---

### 6.5.2 Tags, Elements, and Attributes

* **Tag:** Markup keywords enclosed within angle brackets (\`<\` and \`>\`).
  * *Paired (Container) Tags:* Require opening and closing tags (e.g., \`<p>Text</p>\`, \`<h1>Heading</h1>\`).
  * *Empty (Void) Tags:* Standalone tags that do not enclose content and have no closing tag (e.g., \`<br>\`, \`<hr>\`, \`<img>\`, \`<input>\`).
* **Element:** An element comprises the opening tag, its attributes, enclosed content, and closing tag.
* **Attributes:** Key-value pairs placed inside an opening tag to configure behavior or appearance (\`name="value"\`).

---

### 6.5.3 Text Formatting, Headings, and Lists

#### Headings
HTML provides six levels of headings: \`<h1>\` (most important / largest) down to \`<h6>\` (least important / smallest).

#### Formatting Tags
* \`<b>\` / \`<strong>\`: Bold text (strong semantic emphasis).
* \`<i>\` / \`<em>\`: Italic text (emphasis).
* \`<u>\`: Underlined text.
* \`<sup>\`: Superscript (e.g., \`X<sup>2</sup>\` renders $X^2$).
* \`<sub>\`: Subscript (e.g., \`H<sub>2</sub>O\` renders $\\text{H}_2\\text{O}$).
* \`<mark>\`: Highlighted background.
* \`<br>\`: Line break (forces carriage return).
* \`<hr>\`: Horizontal thematic divider rule.
* \`<!-- Comment -->\`: Non-rendered developer documentation comments.

#### HTML Lists
1. **Ordered List (\`<ol>\`):** Numbered sequence using \`<li>\` (List Item).
   * Attributes: \`type="1|A|a|I|i"\`, \`start="5"\`.
2. **Unordered List (\`<ul>\`):** Bulleted sequence using \`<li>\`.
   * Attributes: \`type="disc|circle|square"\`.
3. **Description List (\`<dl>\`):** Glossary list using \`<dt>\` (Term) and \`<dd>\` (Description).

---

### 6.5.4 Hyperlinks and Images

#### Hyperlinks (\`<a>\` Anchor Tag)
\`\`\`html
<a href="https://nebnotes.pages.dev" target="_blank" title="Visit Notes">NEB Notes Portal</a>
\`\`\`
* \`href\`: Destination URL or local relative file path.
* \`target="_blank"\`: Opens destination link in a new browser tab.
* Bookmark / Anchor Links: \`<a href="#syllabus">Jump to Syllabus</a>\` links to \`<h2 id="syllabus">\`.

#### Images (\`<img>\` Tag)
\`\`\`html
<img src="images/cpu.png" alt="Microprocessor Diagram" width="400" height="300">
\`\`\`
* \`src\`: File path to image asset.
* \`alt\`: Alternative text displayed if image fails to load and read by screen readers for accessibility.

---

### 6.5.5 HTML Tables

Tables organize data into two-dimensional grids of rows and columns:

\`\`\`html
<table border="1" cellpadding="8" cellspacing="0">
  <caption>Examination Schedule</caption>
  <tr>
    <th>Subject</th>
    <th>Date</th>
    <th>Time</th>
  </tr>
  <tr>
    <td>Computer Science</td>
    <td>2024-05-10</td>
    <td>8:00 AM</td>
  </tr>
</table>
\`\`\`

* **\`<table>\`**: Root container.
* **\`<tr>\`**: Table Row.
* **\`<th>\`**: Table Header cell (bold and centered by default).
* **\`<td>\`**: Table Data cell (regular cell).
* **\`colspan="n"\`**: Merges a cell across $n$ columns horizontally.
* **\`rowspan="n"\`**: Merges a cell across $n$ rows vertically.

---

### 6.5.6 HTML Forms

Forms collect interactive user input and transmit it to server scripts for processing:

\`\`\`html
<form action="submit.php" method="POST">
  <label for="fname">First Name:</label>
  <input type="text" id="fname" name="firstname" required><br><br>

  <label for="pwd">Password:</label>
  <input type="password" id="pwd" name="password"><br><br>

  <label>Gender:</label>
  <input type="radio" name="gender" value="male"> Male
  <input type="radio" name="gender" value="female"> Female<br><br>

  <label>Subjects:</label>
  <input type="checkbox" name="subj" value="cs"> Computer Science
  <input type="checkbox" name="subj" value="math"> Mathematics<br><br>

  <label for="city">City:</label>
  <select id="city" name="city">
    <option value="ktm">Kathmandu</option>
    <option value="pkr">Pokhara</option>
  </select><br><br>

  <input type="submit" value="Register">
  <input type="reset" value="Clear">
</form>
\`\`\`

* **\`method="GET"\`**: Appends form data directly to the URL query string. Visible in address bar; unsuitable for passwords or large uploads.
* **\`method="POST"\`**: Encapsulates form data inside the HTTP request body. Private, secure, and supports large data uploads.

---

### 6.5.7 HTML5 Multimedia and Graphics

#### Audio and Video
\`\`\`html
<audio controls>
  <source src="lecture.mp3" type="audio/mpeg">
  Your browser does not support audio.
</audio>

<video width="480" height="270" controls poster="thumbnail.jpg">
  <source src="tutorial.mp4" type="video/mp4">
  Your browser does not support video.
</video>
\`\`\`

#### HTML5 Graphics: Canvas vs SVG
* **\`<canvas>\`**: Bitmapped pixel canvas manipulated programmatically using JavaScript. Ideal for dynamic fast-rendering games and real-time data charts.
* **\`<svg>\` (Scalable Vector Graphics)**: Vector graphics defined in XML syntax. Infinitely scalable without pixelation; ideal for responsive icons, circuit diagrams, and logos.
`,
  },
  {
    id: 'u06-sec-6-6',
    sectionNumber: '6.6',
    title: 'Cascading Style Sheets (CSS)',
    learningOutcomes: [
      'Define Cascading Style Sheets and explain their architectural benefits over HTML presentation.',
      'Master the three methods of integrating CSS: Inline, Internal (Embedded), and External stylesheets.',
      'Construct CSS rules using selectors, properties, and values.',
    ],
    visualId: 'css-integration-comparison',
    summary:
      'Cascading Style Sheets control the visual styling and responsive layout of HTML documents. This section covers CSS syntax, color models, typography, and implementation methods.',
    content: `
### 6.6.1 Introduction and Benefits of CSS

**Cascading Style Sheets (CSS):** A stylesheet language designed to describe the presentation, formatting, color, layout, and visual behavior of documents written in HTML.

#### Why Use CSS?
1. **Separation of Concerns:** Separates structural content (HTML) from visual presentation (CSS), keeping code clean and maintainable.
2. **Site-wide Consistency:** Altering a single external CSS stylesheet instantly updates the look and feel of thousands of pages across an entire website.
3. **Faster Page Loading:** External stylesheets are cached by browsers after the initial download, reducing bandwidth consumption.

#### Basic CSS Syntax
A CSS rule comprises a **Selector** and a **Declaration Block**:
\`\`\`css
selector {
    property: value;
    property: value;
}
\`\`\`
* *Selector:* Points to the target HTML element (e.g., \`h1\`, \`p\`, \`.header\`).
* *Property:* The style attribute to modify (e.g., \`color\`, \`font-size\`).
* *Value:* The specified style setting (e.g., \`#5B4BCE\`, \`24px\`).

---

### 6.6.2 The Three Ways to Apply CSS

#### 1. Inline CSS
Applied directly to an individual HTML element using the \`style\` attribute.
\`\`\`html
<h1 style="color: #5B4BCE; font-size: 28px; text-align: center;">Welcome</h1>
\`\`\`
* *Merit:* Quick for one-off overrides.
* *Demerit:* Clutters HTML markup; impossible to reuse across multiple elements.

#### 2. Internal (Embedded) CSS
Defined inside a \`<style>\` tag within the \`<head>\` section of an HTML document.
\`\`\`html
<head>
  <style>
    body {
      background-color: #F8F7FF;
      font-family: Arial, sans-serif;
    }
    p {
      color: #24213A;
      line-height: 1.6;
    }
  </style>
</head>
\`\`\`
* *Merit:* Styles all elements on a single page in one centralized block.
* *Demerit:* Must be duplicated on every HTML file across a multi-page site.

#### 3. External CSS
Styles are saved in an independent text file with a \`.css\` extension and linked into HTML documents using the \`<link>\` tag inside \`<head>\`.
\`\`\`html
<!-- In index.html -->
<head>
  <link rel="stylesheet" type="text/css" href="styles.css">
</head>
\`\`\`
\`\`\`css
/* In styles.css */
body {
    background-color: #F8F7FF;
    color: #24213A;
}
h1 {
    color: #5B4BCE;
}
\`\`\`
* *Merit:* The industry standard; a single stylesheet styles hundreds of pages, enabling instant redesigns.
`,
  },
];

export const COMPUTER_UNIT6_WORKED_EXAMPLES: ComputerWorkedExample[] = [
  {
    id: 'u06-ex-01',
    title: 'Complete HTML Code: Seminar Schedule Table with Rowspan and Colspan',
    problem:
      'Write complete, valid HTML code to recreate the textbook Seminar Schedule table featuring complex merged cells: "Monday 8:00 a.m. to 5:00 p.m. Introduction to XML", "Tuesday" split into three time slots (XPath, XSLT), and "Wednesday" with XSL Formatting Objects.',
    given: {
      'Columns': 'Day, Time (Begin, End), Topic',
      'Row merging': 'Tuesday spans 3 rows; Headers span columns',
    },
    required: 'Standard HTML table markup using rowspan and colspan',
    steps: [
      'Step 1: Set up table container with border and cell spacing.',
      'Step 2: Construct multi-level headers using `colspan` on the Schedule header.',
      'Step 3: In the Monday row, assign topic and schedule.',
      'Step 4: In the Tuesday row, apply `rowspan="3"` on the Day cell, adding three separate rows for the time slots.',
      'Step 5: In Wednesday row, output final seminar schedule.',
    ],
    result: `\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <title>Seminar Schedule</title>
</head>
<body>
  <h2>Technical Seminar Schedule</h2>
  <table border="1" cellpadding="8" cellspacing="0">
    <thead>
      <tr>
        <th rowspan="2">Day</th>
        <th colspan="2">Schedule</th>
        <th rowspan="2">Topic</th>
      </tr>
      <tr>
        <th>Begin</th>
        <th>End</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Monday</td>
        <td>8:00 a.m.</td>
        <td>5:00 p.m.</td>
        <td>Introduction to XML & DTD</td>
      </tr>
      <tr>
        <td rowspan="3">Tuesday</td>
        <td>8:00 a.m.</td>
        <td>11:00 a.m.</td>
        <td>XPath</td>
      </tr>
      <tr>
        <td>11:00 a.m.</td>
        <td>2:00 p.m.</td>
        <td>XML Schema</td>
      </tr>
      <tr>
        <td>2:00 p.m.</td>
        <td>5:00 p.m.</td>
        <td>XSL Transformations</td>
      </tr>
      <tr>
        <td>Wednesday</td>
        <td>8:00 a.m.</td>
        <td>12:00 p.m.</td>
        <td>XSL Formatting Objects</td>
      </tr>
    </tbody>
  </table>
</body>
</html>
\`\`\``,
    explanation:
      '`rowspan="3"` merges three vertical row cells under Tuesday, while `colspan="2"` merges the two time columns beneath the Schedule header.',
  },
  {
    id: 'u06-ex-02',
    title: 'Complete HTML Code: Student Registration Form with Form Controls',
    problem:
      'Write the complete HTML code to create the textbook Student Registration Form containing Student ID, First Name, Last Name, School/College Name, Roll No, Username, Password, and Submit/Reset buttons.',
    given: {
      'Form Fields': 'Student ID, First Name, Last Name, College, Roll No, Username, Password',
      'Action Buttons': 'Submit, Reset',
    },
    required: 'Clean HTML form markup with proper labels and input types',
    steps: [
      'Step 1: Create `<form action="register.php" method="POST">`.',
      'Step 2: Add text input fields for Name, College, and Roll No.',
      'Step 3: Add `type="password"` for secure password masking.',
      'Step 4: Insert `type="submit"` and `type="reset"` buttons.',
    ],
    result: `\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <title>Student Registration</title>
</head>
<body>
  <h2>Enter Student Details</h2>
  <form action="process.php" method="POST">
    <table>
      <tr>
        <td><label for="sid">Student ID:</label></td>
        <td><input type="text" id="sid" name="student_id" required></td>
      </tr>
      <tr>
        <td><label for="fn">First Name:</label></td>
        <td><input type="text" id="fn" name="first_name" required></td>
      </tr>
      <tr>
        <td><label for="ln">Last Name:</label></td>
        <td><input type="text" id="ln" name="last_name" required></td>
      </tr>
      <tr>
        <td><label for="sc">School / College:</label></td>
        <td><input type="text" id="sc" name="college_name"></td>
      </tr>
      <tr>
        <td><label for="rn">Roll No:</label></td>
        <td><input type="number" id="rn" name="roll_no"></td>
      </tr>
      <tr>
        <td><label for="un">Username:</label></td>
        <td><input type="text" id="un" name="username" required></td>
      </tr>
      <tr>
        <td><label for="pw">Password:</label></td>
        <td><input type="password" id="pw" name="password" required></td>
      </tr>
      <tr>
        <td colspan="2" align="center">
          <input type="submit" value="Submit Registration">
          <input type="reset" value="Clear Form">
        </td>
      </tr>
    </table>
  </form>
</body>
</html>
\`\`\``,
    explanation:
      'Organizing form inputs within table rows provides alignment for labels and entry controls; `type="password"` ensures credentials are masked during typing.',
  },
];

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

export const COMPUTER_UNIT6_EXERCISES_WRITTEN: ComputerWrittenQuestion[] = [
  // Short questions answer (p. 411 complete)
  {
    id: 'u06-sq-01',
    questionNumber: 1,
    category: 'short',
    title: 'Short Answer Questions on Web Technology & HTML (Questions m to w)',
    prompt: 'Provide complete, structured answers with markup examples:',
    subparts: [
      {
        label: 'm',
        prompt: 'What do you mean by web hosting? Explain different types of web hosting.',
        answer:
          '**Web Hosting:** An online service that allocates storage space on high-speed Internet servers to publish website files for public access.\n\n' +
          '**Types:** Shared Hosting (multiple sites share one server), Virtual Private Server (VPS, partitioned virtual environments), Dedicated Hosting (an entire physical server for one client), and Cloud Hosting (distributed server cluster).',
      },
      {
        label: 'n',
        prompt: 'What is a domain name? Explain its types.',
        answer:
          '**Domain Name:** A human-friendly alphanumeric identifier that maps to a numerical IP address (e.g., `nebnotes.pages.dev`).\n\n' +
          '**Types:** Generic Top-Level Domains (gTLD: `.com`, `.org`, `.edu`) and Country-Code Top-Level Domains (ccTLD: `.np`, `.uk`, `.in`).',
      },
      {
        label: 'o',
        prompt: 'What is CSS? Write its advantages.',
        answer:
          '**CSS (Cascading Style Sheets):** A stylesheet language used to format the layout, colors, and typography of HTML documents.\n\n' +
          '**Advantages:** Separates content from presentation, allows universal site-wide style updates from a single file, and speeds up page loading via browser caching.',
      },
      {
        label: 'p',
        prompt: 'Explain the different types of CSS.',
        answer:
          '**Types of CSS:**\n' +
          '1. **Inline CSS:** Applied inside an HTML tag using `style="..."`.\n' +
          '2. **Internal (Embedded) CSS:** Written inside `<style>` tags within the `<head>` section.\n' +
          '3. **External CSS:** Written in a separate `.css` file and linked via `<link rel="stylesheet">`.',
      },
      {
        label: 'q',
        prompt: 'What is a markup language? How are markup tags used in HTML?',
        answer:
          '**Markup Language:** A text-encoding system that uses syntactic tags to structure, format, and establish relationships within a document.\n\n' +
          '**HTML Tags:** Enclosed in angle brackets (`<tagname>`), tags delineate headings, paragraphs, images, tables, and hyperlinks, instructing browsers on how to render elements.',
      },
      {
        label: 'r',
        prompt: 'What is HTML? Write down the structure of an HTML document.',
        answer:
          '**HTML:** HyperText Markup Language, the standard authoring language of the Web.\n\n' +
          '**Structure:** Begins with `<!DOCTYPE html>`, followed by `<html>`, containing `<head>` (metadata, title) and `<body>` (visible renderable content).',
      },
      {
        label: 's',
        prompt: 'Discuss different types of lists available in HTML.',
        answer:
          '**HTML Lists:**\n' +
          '1. **Ordered List (`<ol>`):** Numbered sequence (`type="1|A|a|I|i"`).\n' +
          '2. **Unordered List (`<ul>`):** Bulleted sequence (`type="disc|circle|square"`).\n' +
          '3. **Description List (`<dl>`):** Contains term `<dt>` and description `<dd>` pairs.',
      },
    ],
  },
  {
    id: 'u06-sq-02',
    questionNumber: 2,
    category: 'short',
    title: 'Short Answer Questions on Web Elements & Forms (Questions x to aj)',
    prompt: 'Provide complete, structured answers with markup examples:',
    subparts: [
      {
        label: 'x',
        prompt: 'How can you insert images in a web page? Discuss different attributes of the <img> tag.',
        answer:
          '**Inserting Images:** Using the void tag `<img src="path/image.jpg" alt="Description">`.\n\n' +
          '**Attributes:** `src` (source path), `alt` (alternative text for accessibility), `width` and `height` (dimensions in pixels), and `title` (tooltip text).',
      },
      {
        label: 'y',
        prompt: 'What is a table? How are tables used in web pages?',
        answer:
          '**HTML Table:** A two-dimensional grid of rows (`<tr>`) and cells (`<td>` data, `<th>` header) created using `<table>`. Used to display structured tabular data such as schedules, financial reports, and marksheets.',
      },
      {
        label: 'z',
        prompt: 'What do you mean by a Hyperlink? Describe the different types of links with examples.',
        answer:
          '**Hyperlink:** A clickable reference created using the `<a>` tag that navigates to another document or resource.\n\n' +
          '**Types:** External Link (`href="https://google.com"`), Internal Link (`href="about.html"`), and Anchor/Bookmark Link (`href="#contact"` jumping to an on-page ID).',
      },
      {
        label: 'aa',
        prompt: 'Discuss the importance of forms in web pages. Compare GET and POST methods.',
        answer:
          '**Importance:** Forms enable two-way interactivity, allowing users to submit input data (registrations, logins, searches).\n\n' +
          '**GET vs POST:**\n' +
          '* **GET:** Appends data to the URL; visible, bookmarkable, limited in length; unsuitable for sensitive passwords.\n' +
          '* **POST:** Sends data inside the HTTP body; hidden from URL, supports large payloads and secure uploads.',
      },
      {
        label: 'ab',
        prompt: 'What is HTML5? List its features.',
        answer:
          '**HTML5:** The fifth major revision of HTML standardized by the W3C.\n\n' +
          '**Features:** Semantic tags (`<header>`, `<nav>`, `<article>`), native multimedia support (`<audio>`, `<video>`), vector graphics (`<svg>`), and scriptable `<canvas>`.',
      },
    ],
  },
  {
    id: 'u06-lq-01',
    questionNumber: 3,
    category: 'long',
    title: 'Long Answer Questions — Web Technology I',
    prompt: 'Provide comprehensive, illustrated, and academically thorough responses:',
    subparts: [
      {
        label: 'a',
        prompt: 'Explain internet and web technologies in detail.',
        answer:
          '**Internet & Web Technologies:**\n' +
          '1. **Client-Server Architecture:** Web browsers (clients) request assets using HTTP/HTTPS from remote web servers (Apache, Nginx) that deliver parsed documents.\n' +
          '2. **Addressing & Routing:** DNS resolves human-readable domain names into numerical IP addresses; URLs identify specific resources.\n' +
          '3. **Client-Side Technologies:** HTML structures content, CSS controls visual presentation, and JavaScript enables dynamic interactions.\n' +
          '4. **Server-Side Technologies:** Backend scripts (PHP, Python, Node.js) interact with databases (MySQL) to serve personalized content.',
      },
      {
        label: 'b',
        prompt: 'What is an HTML form? List any 10 form elements with their syntax.',
        answer:
          '**HTML Form:** An interactive container (`<form>`) collecting user inputs to transmit to a processing script.\n\n' +
          '**Ten Form Elements:**\n' +
          '1. Text: `<input type="text" name="user">`\n' +
          '2. Password: `<input type="password" name="pwd">`\n' +
          '3. Radio: `<input type="radio" name="gender" value="m">`\n' +
          '4. Checkbox: `<input type="checkbox" name="agree">`\n' +
          '5. Submit: `<input type="submit" value="Send">`\n' +
          '6. Reset: `<input type="reset" value="Clear">`\n' +
          '7. Email: `<input type="email" name="mail">`\n' +
          '8. Number: `<input type="number" min="1" max="100">`\n' +
          '9. Textarea: `<textarea name="comment" rows="4"></textarea>`\n' +
          '10. Dropdown: `<select name="city"><option>KTM</option></select>`.',
      },
    ],
  },
  {
    id: 'u06-lab-01',
    questionNumber: 4,
    category: 'activity',
    title: 'Textbook Lab Assignments (Questions 1 to 8)',
    prompt: 'Complete implementations of the practical lab exercises:',
    subparts: [
      {
        label: '1',
        prompt: 'Write HTML code to display ordered and unordered lists.',
        answer:
          '```html\n<h3>Computer Science Topics</h3>\n<ol type="I">\n  <li>Computer System</li>\n  <li>Number Systems</li>\n  <li>Programming in C</li>\n</ol>\n<ul>\n  <li>Hardware Components</li>\n  <li>Software Tools</li>\n</ul>\n```',
      },
      {
        label: '2',
        prompt: 'Write HTML code to link an image.',
        answer:
          '```html\n<a href="https://nebnotes.pages.dev" target="_blank">\n  <img src="logo.png" alt="NEB Notes Nepal Logo" width="200">\n</a>\n```',
      },
      {
        label: '3',
        prompt: 'HTML5 code demonstrating <canvas> and <svg> tags.',
        answer:
          '```html\n<!-- SVG Vector Circle -->\n<svg width="100" height="100">\n  <circle cx="50" cy="50" r="40" stroke="#5B4BCE" stroke-width="4" fill="#F0EDFF" />\n</svg>\n\n<!-- Canvas Drawing -->\n<canvas id="myCanvas" width="200" height="100" style="border:1px solid #E5E1EF;"></canvas>\n<script>\n  const c = document.getElementById("myCanvas");\n  const ctx = c.getContext("2d");\n  ctx.fillStyle = "#19A7B5";\n  ctx.fillRect(20, 20, 150, 60);\n</script>\n```',
      },
      {
        label: '4',
        prompt: 'HTML5 code for embedding <audio> and <video>.',
        answer:
          '```html\n<audio controls>\n  <source src="lecture.mp3" type="audio/mpeg">\n</audio>\n\n<video width="400" controls>\n  <source src="demo.mp4" type="video/mp4">\n</video>\n```',
      },
      {
        label: '5',
        prompt: 'Demonstrate Inline, Internal, and External CSS implementations.',
        answer:
          '```html\n<!-- Inline CSS -->\n<p style="color: #5B4BCE; font-weight: bold;">Inline styled text</p>\n\n<!-- Internal CSS -->\n<style>\n  .highlight { background-color: #F0EDFF; padding: 10px; }\n</style>\n<div class="highlight">Internal styled container</div>\n\n<!-- External CSS -->\n<link rel="stylesheet" href="styles.css">\n```',
      },
    ],
  },
];

export const COMPUTER_UNIT6_REVISION_CONCEPTS = [
  {
    title: 'HTTP vs Secure HTTPS Transmission',
    summary:
      'HTTP transfers plaintext across Port 80, susceptible to interception. HTTPS secures communications using TLS/SSL encryption over Port 443, ensuring confidentiality, integrity, and server authentication.',
    keyTakeaway: 'HTTPS encrypts data using SSL/TLS certificates over Port 443.',
  },
  {
    title: 'HTML Table Merging Mechanics',
    summary:
      'Use `colspan="n"` to merge cells horizontally across columns; use `rowspan="n"` to merge cells vertically down rows.',
    keyTakeaway: 'Always balance column counts across all rows when using colspan and rowspan.',
  },
  {
    title: 'CSS Cascading Hierarchy',
    summary:
      'Styles cascade with specific priority: Inline styles have highest precedence, followed by Internal `<style>` tags, and External `.css` stylesheets.',
    keyTakeaway: 'External CSS is the industry standard for site-wide maintainability and browser caching.',
  },
  {
    title: 'Form Submission Methods',
    summary:
      'GET appends form fields to the URL query string (visible, bookmarkable, limited length). POST sends data inside the HTTP request body (private, secure, supports large files).',
    keyTakeaway: 'Use POST for passwords, personal data, and large file submissions.',
  },
];
