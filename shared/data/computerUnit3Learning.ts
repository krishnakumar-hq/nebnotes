// Grade 11 Computer Science Unit 3: Computer Software and Operating System Learning Content
// Master CDC Curriculum & Ocean Compute Book XI Alignment (Approved by CDC Nepal)

import {
  ComputerSection,
  ComputerWorkedExample,
  ComputerMcq,
  ComputerWrittenQuestion,
} from './computerUnit1Learning';

export const COMPUTER_UNIT3_METADATA = {
  unitNumber: 3,
  title: 'Computer Software and Operating System',
  nepaliTitle: 'कम्प्युटर सफ्टवेयर र अपरेटिङ सिस्टम',
  curriculumCode: 'CDC-CS11-U03',
  description:
    'Comprehensive study of computer software categories (system, utility, application, packaged, tailored, open-source), operating system definitions, roles and functions, processing modes (batch, multitasking, time-sharing, real-time), Windows 10 GUI environment and administrative tools, Linux and UNIX kernel/shell architecture, distributions, and mobile operating systems.',
  workingHours: 20,
  theoryMarks: 6,
};

export const COMPUTER_UNIT3_NOTES: ComputerSection[] = [
  {
    id: 'u03-sec-3-1',
    sectionNumber: '3.1',
    title: 'Concept of Software',
    learningOutcomes: [
      'Define software and explain the symbiotic relationship between hardware and software.',
      'Differentiate between system software, utility software, and application software.',
      'Explain firmware, device drivers, and language translators.',
      'Classify application software into packaged, tailored, web-based, and mobile applications.',
      'Compare software licensing paradigms: proprietary, freeware, shareware, and open-source software.',
    ],
    visualId: 'software-classification-tree',
    summary:
      'Computer software provides the operational instructions that bring electronic hardware to life. This section details system software, utility tools, end-user applications, and modern software licensing paradigms.',
    content: `
### 3.1.1 Definition of Software and Hardware-Software Relationship

**Software:** An organized collection of electronic computer programs, procedures, rules, routines, and associated documentation that instructs physical computer hardware on what specific tasks to perform, how to process data, and how to interact with users.

#### Relationship Between Hardware and Software
* **Hardware:** The physical, electronic, magnetic, and mechanical components of a computer (CPU, memory, circuit boards, peripherals). Hardware is tangible and static; without software, it is an inert collection of silicon and metal.
* **Software:** The logical, intangible set of coded instructions executed by hardware. Software gives hardware operational utility and versatility.
* **Symbiosis:** Hardware and software are mutually dependent. Hardware cannot function without software to direct it, and software cannot execute without hardware to host it.

#### Firmware
**Firmware:** A specialized category of low-level software that is permanently etched (flashed) into non-volatile semiconductor memory chips (such as ROM, PROM, or EEPROM) by hardware manufacturers. Firmware provides fundamental hardware-level operational code. *Example:* Computer BIOS / UEFI, printer internal control firmware, microwave control microcode.

---

### 3.1.2 Software Categories

\`\`\`
                                  COMPUTER SOFTWARE
         ________________________________|________________________________
        |                                                                 |
  1. System Software                                            2. Application Software
     a) Operating System (OS)                                      a) Packaged (Off-the-shelf) Software
     b) Device Drivers                                             b) Tailored (Customized) Software
     c) Language Translators                                       c) Web-Based Applications
     d) Utility Software                                           d) Mobile Applications
\`\`\`

#### 1. System Software
Software designed to manage, control, and operate computer hardware directly, providing a secure, stable platform upon which user application software can execute.
* **Operating System (OS):** The master control program acting as an intermediary between human users, application software, and physical hardware.
* **Device Drivers:** Specialized system programs that translate high-level operating system I/O commands into device-specific electronic signals required by hardware peripherals (printers, graphics cards, network adapters).
* **Language Translators:** Programs that convert human-readable source code into machine-executable binary code:
  * *Assembler:* Converts assembly mnemonics into machine code.
  * *Compiler:* Translates an entire high-level program into an executable binary file in one complete pass before runtime (e.g., GCC for C).
  * *Interpreter:* Reads, translates, and executes high-level source code line-by-line sequentially at runtime (e.g., Python, JavaScript).
* **Utility Software:** System maintenance programs that analyze, configure, optimize, and maintain computer performance and data security:
  * *Antivirus Software:* Scans, detects, isolates, and eliminates malicious malware.
  * *Disk Defragmenter / Trim Utilities:* Reorganizes fragmented file clusters on disk platters or manages SSD block allocations to accelerate access times.
  * *Compression Tools (e.g., WinZip, 7-Zip):* Shrinks data file sizes using encoding algorithms.
  * *Backup & Recovery Software:* Creates redundant archive images of critical system files.

#### 2. Application Software
Software designed to assist end-users in executing specific productive, educational, business, or recreational tasks:
* **Packaged Software (Off-the-shelf Software):** Pre-written, commercially packaged software suites developed for a broad general audience with universal requirements. *Examples:* Microsoft Office (Word, Excel, PowerPoint), Adobe Creative Cloud, VLC Media Player.
* **Tailored Software (Customized / Bespoke Software):** Specially engineered programs designed to meet the exact, unique operational requirements of a specific organization or enterprise. *Examples:* Tribhuvan University Examination Result Processing System, Nepal Airlines Flight Booking Engine, customized hospital billing software.
* **Web-Based Applications:** Programs hosted on remote cloud servers and accessed over the Internet via standard web browsers using HTTP/HTTPS protocols (e.g., Google Docs, Canva, banking portals).
* **Mobile Applications (Apps):** Compact software specifically engineered for mobile device operating systems (Android, iOS) utilizing touch controls and GPS sensors.

#### Software Licensing Classifications
* **Commercial / Proprietary Software:** Copyrighted software sold for commercial profit. Source code is kept closed and strictly secret; users purchase only an end-user license agreement (EULA). *Examples:* Microsoft Windows, Adobe Photoshop.
* **Freeware:** Copyrighted software distributed free of financial charge for personal use. Source code is proprietary and remains closed. *Examples:* Adobe Acrobat Reader, Skype.
* **Shareware:** Software distributed freely on a trial basis (evaluation period, e.g., 30 days) or with feature limitations. Once the trial expires, the user must pay a licensing fee to continue usage. *Examples:* WinRAR.
* **Open-Source Software (OSS):** Software released under licenses (e.g., GNU GPL, MIT, Apache) that provide the underlying source code freely to the public, permitting anyone to inspect, modify, enhance, and redistribute it. *Examples:* Linux OS, LibreOffice, Mozilla Firefox, VLC.
`,
  },
  {
    id: 'u03-sec-3-2',
    sectionNumber: '3.2',
    title: 'Concept of Operating System',
    learningOutcomes: [
      'Define an operating system and summarize its architectural role as a resource manager and user interface.',
      'Analyze the primary functions of an operating system: process, memory, file, device, and security management.',
      'Differentiate operating systems on the basis of user mode: single-user vs multi-user.',
      'Compare operating systems on the basis of processing method: batch, multiprogramming, timesharing, real-time, distributed, and multiprocessing.',
    ],
    visualId: 'os-layer-architecture',
    summary:
      'The operating system is the foundational system software that coordinates all hardware resources and arbitrates access among concurrent programs. This section covers OS roles, supervisory functions, and processing taxonomy.',
    content: `
### 3.2.1 Introduction and Role of an Operating System

**Operating System (OS):** An integrated set of core system programs that manages computer hardware resources, provides an abstract execution environment for software programs, and serves as an interface between the user and the computer hardware.

#### The Dual Roles of an Operating System
1. **As a Resource Manager (Resource Allocator):** The OS acts as the master coordinator over hardware components (CPU time, RAM address space, disk sectors, I/O ports), allocating resources fairly, resolving conflicting requests from concurrent processes, and optimizing overall system throughput.
2. **As an Extended Machine (Virtual Machine / Abstraction Layer):** Hides the complex, messy electronic details of physical hardware behind high-level, uniform system calls and user-friendly interfaces (Graphical User Interface or Command Line Interface).

---

### 3.2.2 Core Functions of an Operating System

1. **Processor (Process) Management:**
   * Allocates CPU time among active competing programs using process scheduling algorithms (First-Come First-Served, Round Robin, Priority Scheduling).
   * Manages process creation, execution states (Ready, Running, Blocked/Waiting), process synchronization, and context switching.
2. **Memory Management:**
   * Tracks every byte of primary memory (RAM), recording which locations are allocated to processes and which remain free.
   * Dynamically allocates and deallocates memory during program execution.
   * Implements **Virtual Memory** (paging and segmentation), allowing the system to run large programs that exceed physical RAM capacity by utilizing disk swap space.
3. **File Management:**
   * Organizes storage media into structured hierarchical directory trees (folders and files).
   * Manages file access permissions (read, write, execute), file creation, deletion, renaming, mapping onto physical disk sectors, and metadata tracking (NTFS, FAT32, ext4).
4. **Device (I/O) Management:**
   * Coordinates communication with diverse peripheral devices via device drivers and interrupt request handling.
   * Implements I/O buffering, caching, and **spooling** (*Simultaneous Peripheral Operations On-Line*, e.g., print spooling).
5. **Security and Protection:**
   * Prevents unauthorized access to system resources and user data through authentication credentials (passwords, biometrics) and access control lists (ACL).
   * Isolates executing processes from one another so that a crashed application cannot corrupt other running programs or the OS kernel.
6. **User Interface (UI) Provision:**
   * **CLI (Command Line Interface):** Users interact by typing precise textual syntax commands (e.g., MS-DOS, Linux Bash terminal).
   * **GUI (Graphical User Interface):** Users interact intuitively using visual WIMP elements (Windows, Icons, Menus, Pointers).

---

### 3.2.3 Types of Operating Systems

#### 1. On the Basis of User Mode (User Concurrency)
* **Single-User Operating System:** Designed to be used by one person at any given time.
  * *Single-Tasking:* Can execute only one program at a time (e.g., legacy MS-DOS).
  * *Multi-Tasking:* A single user can run multiple applications simultaneously (e.g., Windows 10/11, macOS).
* **Multi-User Operating System:** Allows two or more users to access and run programs on the same central computer system concurrently via network terminals or remote SSH sessions (e.g., UNIX, Linux, Windows Server).

#### 2. On the Basis of Processing Method
* **Batch Processing Operating System:** Jobs with similar requirements are collected, batched together by an operator, and processed sequentially by the computer without interactive user intervention (e.g., early mainframe payroll processing).
* **Multi-Programming Operating System:** Keeps multiple program jobs loaded in main memory simultaneously. When the currently running job pauses to wait for an I/O operation, the OS switches the CPU to another job, preventing the processor from sitting idle.
* **Time-Sharing (Multitasking) Operating System:** The CPU time is divided into microscopic slices (**quanta**, typically 10–50 ms) and cycled rapidly among all active users and tasks. The rapid switching creates the illusion that all programs execute simultaneously.
* **Real-Time Operating System (RTOS):** Guarantees that computational responses occur within strict, deterministic time constraints (deadlines).
  * *Hard Real-Time:* Missing a timing deadline results in catastrophic system failure (e.g., aircraft fly-by-wire controls, pacemaker implants, nuclear reactor monitoring).
  * *Soft Real-Time:* Deadlines are important but an occasional minor delay degrades quality without total failure (e.g., live video streaming, audio playback).
* **Distributed Operating System:** Manages a collection of independent networked computers, presenting them to the user as a single unified system. Computations are dynamically distributed across physical nodes.
* **Multiprocessing Operating System:** Directs two or more physical CPUs (or multi-core processors) sharing common RAM and system buses to execute multiple instruction streams concurrently in true parallel hardware.
`,
  },
  {
    id: 'u03-sec-3-3',
    sectionNumber: '3.3',
    title: 'Windows Operating System',
    learningOutcomes: [
      'Explain the characteristics of GUI-based operating systems and the WIMP model.',
      'Navigate and customize the Windows 10 desktop, taskbar, start menu, and file explorer.',
      'Manage files, folders, and storage drives using File Explorer.',
      'Configure hardware devices, user accounts, passwords, and privacy levels.',
      'Utilize Control Panel, Administrative Tools (Task Manager, Disk Management, Event Viewer), and Windows accessories.',
    ],
    visualId: 'windows-gui-architecture',
    summary:
      'Windows 10 is Microsoft\'s major personal computing operating system. This section covers GUI environments, desktop navigation, file manipulation, administrative tools, and user security management.',
    content: `
### 3.3.1 GUI-Based Operating Systems and Windows Features

**Graphical User Interface (GUI):** A user-centric visual interface paradigm that allows users to interact with electronic devices through graphic indicators, visual icons, menus, and windows rather than typing text commands.

#### The WIMP Metaphor
* **W - Windows:** Rectangular self-contained screen areas displaying running programs and documents.
* **I - Icons:** Small pictorial glyphs representing programs, files, folders, or hardware drives.
* **M - Menus:** Structured drop-down or context lists providing executable user commands.
* **P - Pointer:** A mouse-controlled screen arrow enabling point, click, drag, and select interactions.

#### Key Features of Windows 10
* **Hybrid Start Menu:** Combines the traditional Windows 7 cascading program list with Windows 8 customizable live tiles.
* **Cortana & Windows Search:** Integrated digital assistant and desktop search capability.
* **Task View & Virtual Desktops:** Allows users to create multiple isolated virtual workspace screens.
* **Action Center:** Unified notifications pane aggregating system alerts and quick toggle settings (Wi-Fi, Bluetooth, Night Light).
* **Universal Windows Platform (UWP):** Supports software apps that execute across PCs, tablets, and gaming consoles.

---

### 3.3.2 Working in the Windows 10 Desktop Environment

* **Desktop:** The primary visual on-screen workspace that appears after logging into Windows.
* **Taskbar:** Horizontal bar located at the bottom of the screen housing the Start button, search box, pinned app shortcuts, active window tabs, and the Notification Area (System Tray with clock, volume, battery, network).
* **Dialog Box:** A secondary pop-up window requiring user response, parameter selection, or confirmation before proceeding (e.g., Save As dialog, Print dialog).
* **Shortcuts:** Pointer icons (identified by a small curved arrow) linking directly to executable programs or files located elsewhere on disk storage.

---

### 3.3.3 File and Folder Management with File Explorer

**File Explorer:** The central file management application in Windows used to browse, organize, copy, move, and locate files, folders, and storage drives.

* **File:** A collection of related digital data or program instructions saved under a unique filename and file extension (e.g., \`annual_report.docx\`, \`program.c\`).
* **Folder (Directory):** A virtual container used to organize and group related files and subfolders hierarchically.
* **Path:** The complete chronological address of a file in the file system tree (e.g., \`C:\\Users\\Student\\Documents\\Computer\\unit1.txt\`).
* **File Operations:**
  * *Copy (Ctrl + C) & Paste (Ctrl + V):* Replicates a file at a new destination while preserving the original.
  * *Cut (Ctrl + X) & Paste (Ctrl + V):* Moves a file to a new destination, deleting it from the original path.
  * *Delete:* Moves files to the **Recycle Bin** for recovery, or permanently deletes them via **Shift + Delete**.

---

### 3.3.4 Windows 10 Administration, Security and Utilities

#### Administrative Tools
* **Task Manager (Ctrl + Shift + Esc):** Displays real-time CPU, Memory, Disk, and Network utilization; enables terminating unresponsive programs and managing startup apps.
* **Disk Management:** Partitioning utility used to format drives, assign drive letters, shrink or extend partitions.
* **Event Viewer:** Administrative log tracking critical hardware errors, application crashes, and security audit events.
* **Services Console (\`services.msc\`):** Manages background operating system daemon services.
* **Control Panel / Windows Settings:** Centralized software configuration hub for setting display resolution, network sharing, user accounts, and device drivers.

#### User Passwords and Privacy
* **Standard Account vs Administrator Account:** Administrator accounts hold unrestricted privileges to install software and modify system settings; standard accounts are restricted to prevent accidental system changes.
* **Authentication Options:** Alphanumeric Passwords, 4-digit PINs, Picture passwords, and **Windows Hello** biometric facial/fingerprint recognition.
* **Privacy Controls:** Settings toggles controlling application access to camera, microphone, and location.

#### Built-in Accessories
* **Snipping Tool / Snip & Sketch:** Utility for capturing custom rectangular, freeform, or full-screen screenshots.
* **Calculator:** Performs standard arithmetic, scientific calculations, programmer radix conversions, and unit translations.
* **Character Map:** Displays non-standard typographical symbols and Unicode glyphs.
`,
  },
  {
    id: 'u03-sec-3-4',
    sectionNumber: '3.4',
    title: 'Open Source and Mobile Operating System',
    learningOutcomes: [
      'Explain the open-source software philosophy and licensing principles (GNU GPL).',
      'Trace the history of UNIX and Linux, detailing kernel and shell architecture.',
      'Identify popular Linux distributions and their distinct operational focus.',
      'Explain the architecture, design constraints, and major platforms of mobile operating systems.',
    ],
    visualId: 'unix-architecture-layers',
    summary:
      'Open-source systems like Linux and mobile operating systems like Android power the world\'s supercomputers, servers, and smartphones. This section covers UNIX/Linux architecture, distros, and mobile OS ecosystems.',
    content: `
### 3.4.1 Concept of Open Source Operating Systems

**Open Source Operating System:** An operating system released under open licensing frameworks (such as the GNU General Public License - GPL) that make the complete source code available to the public. Anyone is granted the legal freedom to inspect, audit, debug, modify, and redistribute the code without paying licensing fees.

* **Free Software Philosophy:** Championed by Richard Stallman (Free Software Foundation - FSF), emphasizing user freedom:
  1. Freedom to run the program for any purpose.
  2. Freedom to study how the program works and adapt it.
  3. Freedom to redistribute copies to assist others.
  4. Freedom to improve the program and release improvements to the public.

---

### 3.4.2 Introduction to UNIX and Linux Architecture

#### History of UNIX
Developed in **1969** at AT&T Bell Laboratories by **Ken Thompson**, **Dennis Ritchie**, and colleagues. Written largely in the **C programming language** in 1972, making it the first portable multi-user, multitasking operating system that could be recompiled across differing hardware architectures.

#### History of Linux
In **1991**, Finnish computer science student **Linus Torvalds** created a free, portable operating system kernel named **Linux**. Torvalds combined his monolithic kernel with the free software utilities developed by Richard Stallman's **GNU Project**, creating the **GNU/Linux** operating system.

#### The Layered UNIX/Linux Architecture

\`\`\`
+--------------------------------------------------------------+
|                         USERS                                |
+--------------------------------------------------------------+
                               |
                               v
+--------------------------------------------------------------+
|                 APPLICATIONS & UTILITIES                     |
|         (Compilers, Web Browsers, Shell Scripts, Editors)    |
+--------------------------------------------------------------+
                               |
                               v
+--------------------------------------------------------------+
|                         SHELL                                |
|        (Command Line Interpreter: bash, sh, csh, zsh)        |
+--------------------------------------------------------------+
                               | System Calls
                               v
+--------------------------------------------------------------+
|                        KERNEL                                |
|    (Process Manager, Memory Allocator, Device Drivers)       |
+--------------------------------------------------------------+
                               |
                               v
+--------------------------------------------------------------+
|                       HARDWARE                               |
|               (CPU, Memory, Disks, I/O)                      |
+--------------------------------------------------------------+
\`\`\`

1. **Hardware:** The underlying physical electronic silicon, memory chips, and disk drives.
2. **Kernel:** The core, heart, and lowest layer of the OS. It interacts directly with physical hardware, managing memory, CPU process scheduling, file systems, and hardware interrupts. The Linux kernel runs with highest system privileges (*ring 0*).
3. **Shell:** The command-line interpreter and interface bridging users and the internal kernel. The shell reads user text commands, interprets them, and makes appropriate **system calls** to the kernel. Common shells: **Bash** (*Bourne Again Shell*), sh, csh, zsh.
4. **Applications & Utilities:** Compilers, text editors (Vim, Nano), web servers (Apache), and system utilities executing above the shell layer.

---

### 3.4.3 Major Linux Distributions (Distros)

A **Linux Distribution (Distro)** is a complete, installable operating system package combining the Linux kernel with GNU system utilities, a package manager, desktop environments (GNOME, KDE), and pre-installed application software:

* **Ubuntu:** Created by Canonical; the world's most widely used desktop and cloud server Linux distribution. Highly beginner-friendly with graphical installers and strong hardware driver support.
* **Debian:** Renowned for extreme stability, strict adherence to open-source software principles, and the powerful \`apt\` package manager. Serves as the foundation upon which Ubuntu and Linux Mint are built.
* **Red Hat Enterprise Linux (RHEL) / CentOS:** The premier commercial enterprise Linux distribution engineered for mission-critical corporate servers, banks, and cloud datacenters.
* **Fedora:** Backed by Red Hat; acts as an innovative testing ground for the newest cutting-edge Linux technologies and open-source packages.
* **Linux Mint:** An elegant, lightweight desktop distribution optimized for ex-Windows users, featuring familiar desktop layouts (Cinnamon desktop).

---

### 3.4.4 Concept of Mobile Operating Systems

**Mobile Operating System (Mobile OS):** An operating system engineered exclusively for mobile handheld devices (smartphones, tablets, smartwatches) that balances responsiveness with constrained power, battery life, limited physical memory, touch input, and wireless network connectivity.

#### Unique Characteristics of Mobile OS
* **Power & Thermal Management:** Aggressively suspends background apps to preserve battery charge.
* **Touch-Centric UI:** Designed for capacitive multi-touch gestures (tap, swipe, pinch-to-zoom).
* **Integrated Sensor Support:** Native APIs for GPS, gyroscopes, magnetometers, accelerometers, proximity sensors, and cameras.
* **Wireless Roaming:** Smooth, seamless switching between Wi-Fi and cellular 4G/5G networks.

#### Leading Mobile Operating Systems
* **Android:** Developed by Google and the Open Handset Alliance. An open-source operating system built upon a modified **Linux kernel**. Powers the majority of global smartphones; applications are written in Java/Kotlin and compiled to run on the Android Runtime (ART).
* **Apple iOS:** Proprietary mobile operating system designed by Apple Inc. exclusively for iPhones and iPads. Derived from Apple's Darwin (UNIX/BSD) operating system core. Renowned for strict sandboxed security, smooth graphic performance, and deep ecosystem integration.
* **KaiOS:** A lightweight, web-based mobile OS designed for smart feature phones with keypad controls. Based on the open-source Firefox OS (B2G), utilizing HTML5 and web technologies to deliver WhatsApp and YouTube on low-cost devices.
`,
  },
];

export const COMPUTER_UNIT3_WORKED_EXAMPLES: ComputerWorkedExample[] = [
  {
    id: 'u03-ex-01',
    title: 'Process Scheduling Analysis: First-Come, First-Served (FCFS)',
    problem:
      'Three processes (P1, P2, P3) arrive at the CPU ready queue at time t = 0 with burst execution times: P1 = 12 ms, P2 = 4 ms, and P3 = 6 ms. Calculate the waiting time for each process and the average waiting time (AWT) under FCFS scheduling.',
    given: {
      'Arrival Times': 'P1 = 0 ms, P2 = 0 ms, P3 = 0 ms',
      'Burst Times': 'P1 = 12 ms, P2 = 4 ms, P3 = 6 ms',
      'Scheduling Algorithm': 'First-Come First-Served (FCFS)',
    },
    required: 'Individual waiting times and Average Waiting Time (AWT)',
    formula: '\\text{AWT} = \\frac{\\sum \\text{Waiting Time}}{N}',
    steps: [
      'Step 1: Construct the execution Gantt Chart:',
      '  [ P1: 0 to 12 ms ] -> [ P2: 12 to 16 ms ] -> [ P3: 16 to 22 ms ]',
      'Step 2: Calculate waiting time for each process (Start Time - Arrival Time):',
      '  Waiting Time for P1 = 0 - 0 = 0 ms',
      '  Waiting Time for P2 = 12 - 0 = 12 ms',
      '  Waiting Time for P3 = 16 - 0 = 16 ms',
      'Step 3: Calculate Average Waiting Time:',
      '  AWT = (0 + 12 + 16) / 3 = 28 / 3 ≈ 9.33 ms',
    ],
    result: 'P1 = 0 ms, P2 = 12 ms, P3 = 16 ms; AWT = 9.33 ms',
    explanation:
      'Under FCFS scheduling, processes execute in order of arrival. P2 must wait until P1 finishes (12 ms), and P3 must wait until both P1 and P2 finish (16 ms), yielding an average wait of 9.33 ms.',
  },
  {
    id: 'u03-ex-02',
    title: 'Virtual Memory Paging: Physical Address Translation',
    problem:
      'A computer system utilizes a paging scheme with a page size of 4 KB (4,096 Bytes = 2¹² Bytes). The CPU generates a logical memory address consisting of Page Number 3 and Offset 450. If Page 3 is currently loaded into Frame 7 in physical RAM, calculate the corresponding physical memory address.',
    given: {
      'Page Size': '4 KB = 4096 Bytes = 2^12 Bytes',
      'Logical Page Number': '3',
      'Logical Offset (d)': '450',
      'Physical Frame Number (f)': '7',
    },
    required: 'Calculated physical memory address in decimal',
    formula: '\\text{Physical Address} = (\\text{Frame Number} \\times \\text{Page Size}) + \\text{Offset}',
    steps: [
      'Step 1: Determine the base address of Frame 7 in physical memory:',
      '  Base Address = 7 x 4,096 = 28,672 Bytes.',
      'Step 2: Add the page displacement offset ($d = 450$):',
      '  Physical Address = 28,672 + 450 = 29,122.',
    ],
    result: 'Physical Memory Address = 29,122',
    explanation:
      'In hardware paging, the offset remains identical between logical pages and physical frames; only the page number is translated into the physical frame number using the page table.',
  },
];

export const COMPUTER_UNIT3_MCQS: ComputerMcq[] = [
  {
    id: 'u03-mcq-01',
    questionNumber: 1,
    question: 'Which of the following is an example of system software?',
    choices: ['Web Browser', 'Spreadsheet Package', 'Operating System', 'Word Processor'],
    correctIndex: 2,
    explanation:
      'An Operating System is system software because it manages hardware resources and provides the platform upon which applications execute.',
  },
  {
    id: 'u03-mcq-02',
    questionNumber: 2,
    question: 'Software that is permanently recorded into ROM chips by manufacturers is termed:',
    choices: ['Freeware', 'Firmware', 'Shareware', 'Malware'],
    correctIndex: 1,
    explanation:
      'Firmware is low-level software permanently embedded into non-volatile memory (ROM/EEPROM) to provide direct hardware control.',
  },
  {
    id: 'u03-mcq-03',
    questionNumber: 3,
    question: 'The core component of the UNIX/Linux operating system that interacts directly with hardware is the:',
    choices: ['Shell', 'Kernel', 'Terminal', 'Desktop Environment'],
    correctIndex: 1,
    explanation:
      'The Kernel is the central, lowest layer of the OS that directly manages physical hardware (CPU, memory, storage, devices).',
  },
  {
    id: 'u03-mcq-04',
    questionNumber: 4,
    question: 'An operating system that guarantees responses within strict, deterministic timing constraints is called a:',
    choices: [
      'Batch Operating System',
      'Time-Sharing Operating System',
      'Real-Time Operating System (RTOS)',
      'Distributed Operating System',
    ],
    correctIndex: 2,
    explanation:
      'A Real-Time Operating System (RTOS) executes tasks within strictly defined timing deadlines, essential for safety-critical and embedded control systems.',
  },
  {
    id: 'u03-mcq-05',
    questionNumber: 5,
    question: 'What is the primary role of a device driver in a computer system?',
    choices: [
      'To scan and eliminate computer viruses',
      'To translate OS commands into device-specific hardware signals',
      'To compress large disk files',
      'To provide web browsing access',
    ],
    correctIndex: 1,
    explanation:
      'Device drivers bridge the operating system and hardware peripherals by translating standard OS I/O instructions into specific electronic device signals.',
  },
  {
    id: 'u03-mcq-06',
    questionNumber: 6,
    question: 'Which Windows 10 administrative tool is used to monitor real-time CPU, RAM, and Disk utilization and terminate unresponsive apps?',
    choices: ['Device Manager', 'Task Manager', 'Disk Management', 'Event Viewer'],
    correctIndex: 1,
    explanation:
      'Task Manager (Ctrl+Shift+Esc) displays real-time resource usage graphs and allows terminating frozen processes.',
  },
  {
    id: 'u03-mcq-07',
    questionNumber: 7,
    question: 'The Linux kernel was originally created in 1991 by:',
    choices: ['Dennis Ritchie', 'Richard Stallman', 'Linus Torvalds', 'Ken Thompson'],
    correctIndex: 2,
    explanation:
      'Linus Torvalds released the original Linux kernel in 1991, combining it with GNU tools to create the GNU/Linux OS.',
  },
  {
    id: 'u03-mcq-08',
    questionNumber: 8,
    question: 'Commercial software distributed freely on a limited trial basis is classified as:',
    choices: ['Freeware', 'Open Source Software', 'Shareware', 'Firmware'],
    correctIndex: 2,
    explanation:
      'Shareware is software distributed freely for evaluation on a trial basis; users must purchase a license for continued use.',
  },
  {
    id: 'u03-mcq-09',
    questionNumber: 9,
    question: 'In the WIMP user interface model, what does the letter "M" represent?',
    choices: ['Memory', 'Menu', 'Mouse', 'Monitor'],
    correctIndex: 1,
    explanation:
      'WIMP stands for Windows, Icons, Menus, and Pointer.',
  },
  {
    id: 'u03-mcq-10',
    questionNumber: 10,
    question: 'Which mobile operating system is open-source and built on top of a modified Linux kernel?',
    choices: ['Apple iOS', 'Android', 'Windows Mobile', 'BlackBerry OS'],
    correctIndex: 1,
    explanation:
      'Android is an open-source mobile OS developed by Google and built upon a customized Linux kernel.',
  },
];

export const COMPUTER_UNIT3_EXERCISES_WRITTEN: ComputerWrittenQuestion[] = [
  // Section 3.1 Review Questions (p. 104)
  {
    id: 'u03-sec31-vsq',
    questionNumber: 1,
    category: 'very-short',
    title: 'Very Short Answer Questions — Concept of Software (Section 3.1)',
    prompt: 'Answer the following questions concisely:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is a device driver?',
        answer:
          '**Device Driver:** A specialized system program that acts as a translator between the operating system and a specific hardware peripheral, enabling the OS to operate the device.',
      },
      {
        label: 'b',
        prompt: 'What do you mean by firmware?',
        answer:
          '**Firmware:** Low-level control software permanently programmed into non-volatile semiconductor memory (such as ROM or EEPROM) by hardware manufacturers.',
      },
      {
        label: 'c',
        prompt: 'Write the different tools of utility software.',
        answer:
          '**Utility Software Tools:** Antivirus programs, disk defragmenters, file compression tools (WinZip/7-Zip), backup utilities, and disk cleanup tools.',
      },
      {
        label: 'd',
        prompt: 'Write any two purposes of application software.',
        answer:
          '**Purposes of Application Software:** (1) Assisting end-users in executing productive tasks (such as document editing and spreadsheet accounting), and (2) Providing specialized domain functions (such as hospital records or school billing).',
      },
      {
        label: 'e',
        prompt: 'What is a web-based application?',
        answer:
          '**Web-Based Application:** A software program hosted on remote web servers and accessed by clients across a network using a web browser and HTTP/HTTPS protocols.',
      },
      {
        label: 'f',
        prompt: 'Write the purpose of mobile apps.',
        answer:
          '**Purpose of Mobile Apps:** To deliver optimized services, communication, navigation, and entertainment on portable handheld devices like smartphones and tablets.',
      },
    ],
  },
  {
    id: 'u03-sec31-sq',
    questionNumber: 2,
    category: 'short',
    title: 'Short Answer Questions — Concept of Software (Section 3.1)',
    prompt: 'Provide complete, structured answers with comparisons:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is software? Write the relationship between hardware and software.',
        answer:
          '**Software:** A structured collection of computer programs, procedures, and documentation that directs physical computer hardware on how to execute tasks.\n\n' +
          '**Relationship with Hardware:** Hardware and software are symbiotic. Hardware constitutes the physical electronic circuitry, while software provides the operational intelligence. Hardware cannot perform useful work without software, and software cannot execute without hardware.',
      },
      {
        label: 'b',
        prompt: 'What is system software? Explain the types of system software.',
        answer:
          '**System Software:** Programs designed to manage, control, and maintain the underlying hardware components and provide a stable platform for application programs.\n\n' +
          '**Types:**\n' +
          '1. **Operating System:** Coordinates all hardware resources and user interaction.\n' +
          '2. **Device Drivers:** Enable communication between the OS and hardware peripherals.\n' +
          '3. **Language Translators:** Compilers, interpreters, and assemblers translating source code to binary.\n' +
          '4. **Utility Programs:** Optimize, protect, and maintain system health (antivirus, backup).',
      },
      {
        label: 'c',
        prompt: 'Define application software. Explain its types.',
        answer:
          '**Application Software:** Programs engineered to perform specific productive, educational, or recreational tasks for end-users.\n\n' +
          '**Types:**\n' +
          '1. **Packaged Software:** Commercial off-the-shelf software designed for broad general needs (e.g., MS Office).\n' +
          '2. **Tailored Software:** Custom-built software developed for the unique requirements of a specific business.\n' +
          '3. **Web Applications:** Programs running on cloud servers accessed through web browsers.\n' +
          '4. **Mobile Applications:** Software designed specifically for mobile operating systems (Android/iOS).',
      },
      {
        label: 'd',
        prompt: 'Define Software, Hardware, and Firmware.',
        answer:
          '**Definitions:**\n' +
          '* **Hardware:** Physical electronic, magnetic, and mechanical parts of a computer system.\n' +
          '* **Software:** Programs and data instructions that direct hardware operations.\n' +
          '* **Firmware:** Permanent, low-level operational software flashed into non-volatile ROM chips.',
      },
    ],
  },

  // Section 3.2 Review Questions (p. 115)
  {
    id: 'u03-sec32-vsq',
    questionNumber: 3,
    category: 'very-short',
    title: 'Very Short Answer Questions — Concept of Operating System (Section 3.2)',
    prompt: 'Answer the following questions concisely:',
    subparts: [
      {
        label: 'a',
        prompt: 'Write any two examples of Operating Systems.',
        answer:
          '**Examples of Operating Systems:** (1) **Microsoft Windows 10**, and (2) **Linux (Ubuntu)**.',
      },
      {
        label: 'b',
        prompt: 'List any two examples of single-user and multi-user operating systems.',
        answer:
          '**Examples:** Single-user: **MS-DOS**, **Windows 10**. Multi-user: **UNIX**, **Linux (Red Hat)**.',
      },
      {
        label: 'c',
        prompt: 'What are the main roles of an Operating System?',
        answer:
          '**Main Roles:** Acting as a **Resource Manager** (allocating CPU, memory, and devices) and as an **Extended Machine** (providing an intuitive user interface and system abstraction).',
      },
      {
        label: 'd',
        prompt: 'List any two network operating systems.',
        answer:
          '**Network Operating Systems:** (1) **Windows Server 2022**, and (2) **Red Hat Enterprise Linux Server**.',
      },
    ],
  },
  {
    id: 'u03-sec32-sq',
    questionNumber: 4,
    category: 'short',
    title: 'Short Answer Questions — Concept of Operating System (Section 3.2)',
    prompt: 'Provide complete, structured answers with explanations:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is an operating system? Explain its role.',
        answer:
          '**Operating System:** Master system software that coordinates computer hardware, allocates resources, and provides common services for application programs.\n\n' +
          '**Roles:** Manages CPU scheduling, controls RAM allocations, oversees disk file storage, operates peripheral drivers, and provides a stable CLI or GUI user interface.',
      },
      {
        label: 'b',
        prompt: 'Explain operating systems on the basis of processing method.',
        answer:
          '**Processing Method Classification:**\n' +
          '1. **Batch OS:** Collects similar jobs into batches and executes them sequentially without interaction.\n' +
          '2. **Multi-Programming OS:** Keeps multiple jobs in memory, switching CPU when a job waits for I/O.\n' +
          '3. **Time-Sharing OS:** Slices CPU time into rapid quanta among multiple active users.\n' +
          '4. **Real-Time OS (RTOS):** Guarantees task execution within strict deterministic deadlines.',
      },
      {
        label: 'c',
        prompt: 'Explain operating systems on the basis of mode of user.',
        answer:
          '**User Mode Classification:**\n' +
          '* **Single-User OS:** Allows only one person to operate the computer at a time (e.g., MS-DOS for single-tasking; Windows 10 for multitasking).\n' +
          '* **Multi-User OS:** Allows multiple simultaneous users to access system resources concurrently over network terminals (e.g., UNIX, Linux).',
      },
    ],
  },

  // Section 3.3 Review Questions (p. 144)
  {
    id: 'u03-sec33-sq',
    questionNumber: 5,
    category: 'short',
    title: 'Questions on Windows Operating System (Section 3.3)',
    prompt: 'Answer the following questions on Windows 10 environment and tools:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is the use of the Snipping Tool in Windows 10?',
        answer:
          '**Snipping Tool:** A screen capture utility in Windows used to take customizable screenshots (rectangular, freeform, window, or full-screen) and annotate them with pens and highlighters.',
      },
      {
        label: 'b',
        prompt: 'Write any two administrative tools used in Windows 10.',
        answer:
          '**Administrative Tools:** (1) **Task Manager** (monitors CPU/RAM usage and manages processes), and (2) **Disk Management** (manages drive partitions and formatting).',
      },
      {
        label: 'c',
        prompt: 'What is the use of the Control Panel in Windows?',
        answer:
          '**Control Panel:** A centralized management module used to configure hardware devices, adjust network settings, administer user accounts, and install/uninstall software.',
      },
      {
        label: 'd',
        prompt: 'What is Cortana in Windows 10? Write its use.',
        answer:
          '**Cortana:** Microsoft\'s voice-activated virtual digital assistant in Windows 10 used to set reminders, perform web searches, open applications, and answer spoken queries.',
      },
      {
        label: 'e',
        prompt: 'Explain the different parts of the Windows 10 screen.',
        answer:
          '**Parts of Windows 10 Screen:**\n' +
          '1. **Desktop:** The background visual workspace holding icons and shortcuts.\n' +
          '2. **Taskbar:** Bottom bar holding the Start button, search bar, active program tabs, and notification area.\n' +
          '3. **Start Menu:** The launcher listing installed applications and customizable live tiles.\n' +
          '4. **Notification Area (System Tray):** Displays the clock, network status, volume, and background apps.',
      },
    ],
  },

  // Section 3.4 Review Questions (p. 153)
  {
    id: 'u03-sec34-sq',
    questionNumber: 6,
    category: 'short',
    title: 'Questions on Open Source and Mobile Operating Systems (Section 3.4)',
    prompt: 'Provide complete answers on Linux, UNIX, and mobile platforms:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is an open source operating system? Write its importance.',
        answer:
          '**Open Source Operating System:** An operating system whose complete source code is released under public licenses (such as GNU GPL) for free inspection, enhancement, and redistribution.\n\n' +
          '**Importance:** Fosters collaborative innovation, lowers software costs, improves security through global code auditing, and prevents vendor lock-in.',
      },
      {
        label: 'b',
        prompt: 'What is the UNIX operating system? Write its features and components.',
        answer:
          '**UNIX:** A multi-user, multitasking operating system developed at Bell Labs in 1969 by Ken Thompson and Dennis Ritchie.\n\n' +
          '**Features:** High portability (written in C), robust security permissions, hierarchical file system, and modular utilities.\n\n' +
          '**Components:**\n' +
          '1. **Kernel:** Core module managing hardware, memory, and processes.\n' +
          '2. **Shell:** Command-line interpreter reading user instructions (bash, sh).\n' +
          '3. **Utilities & Applications:** Compilers, text editors, and programs.',
      },
      {
        label: 'c',
        prompt: 'Explain the different Linux distributions in detail.',
        answer:
          '**Linux Distributions:**\n' +
          '* **Ubuntu:** User-friendly, widely adopted desktop and cloud server distribution backed by Canonical.\n' +
          '* **Debian:** Rock-solid stability and strict open-source licensing; foundation for Ubuntu.\n' +
          '* **Red Hat Enterprise Linux (RHEL):** Commercial enterprise standard for corporate servers and datacenters.\n' +
          '* **Fedora:** Cutting-edge community distro showcasing the newest Linux technologies.\n' +
          '* **Linux Mint:** Elegant, Windows-like desktop distribution designed for ease of transition.',
      },
      {
        label: 'd',
        prompt: 'What is a mobile operating system? Explain popular mobile operating systems.',
        answer:
          '**Mobile Operating System:** An OS engineered specifically for battery-powered touchscreen handhelds (smartphones and tablets).\n\n' +
          '**Popular Mobile OS:**\n' +
          '* **Android:** Google-developed open-source OS based on a modified Linux kernel; powers the majority of global smartphones.\n' +
          '* **Apple iOS:** Proprietary OS developed by Apple exclusively for iPhone hardware; built on the Darwin UNIX core.\n' +
          '* **KaiOS:** Lightweight web-based mobile OS designed for low-cost smart feature phones running web apps.',
      },
    ],
  },
];

export const COMPUTER_UNIT3_REVISION_CONCEPTS = [
  {
    title: 'Software Hierarchy and Classification',
    summary:
      'System software manages hardware (OS, drivers, translators); Application software serves end-users (packaged, tailored, web, mobile); Utility software maintains system performance (antivirus, backup).',
    keyTakeaway: 'Hardware requires system software to function; application software executes on top of system software.',
  },
  {
    title: 'Operating System Dual Identity',
    summary:
      'The OS acts as both a Resource Manager (allocating CPU, RAM, disk, I/O fairly among competing processes) and an Extended Virtual Machine (hiding complex hardware behind clean system calls and GUI/CLI interfaces).',
    keyTakeaway: 'Resource allocator + hardware abstraction layer.',
  },
  {
    title: 'UNIX/Linux Layered Architecture',
    summary:
      'Layering from inside out: Hardware -> Kernel (hardware control, scheduling, memory) -> Shell (command interpreter: bash, sh) -> Applications/Utilities -> User.',
    keyTakeaway: 'Kernel talks to hardware; shell interprets user commands into kernel system calls.',
  },
  {
    title: 'Open-Source vs Proprietary Licensing',
    summary:
      'Proprietary software sells closed-source binary licenses (Windows, macOS); Open-source software publishes source code freely under GNU GPL/MIT licenses for inspection, modification, and redistribution (Linux, Android).',
    keyTakeaway: 'Open source guarantees freedom to inspect, modify, and redistribute code.',
  },
];
