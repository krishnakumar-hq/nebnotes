// Grade 11 Computer Science Unit 1: Computer System Learning Content
// Master CDC Curriculum & Ocean Compute Book XI Alignment (Approved by CDC Nepal)

export type ComputerUnitModule = 'notes' | 'numericals' | 'exercises' | 'important';

export interface ComputerSection {
  id: string;
  title: string;
  sectionNumber: string;
  learningOutcomes: string[];
  visualId?: string;
  summary: string;
  content: string;
}

export interface ComputerWorkedExample {
  id: string;
  title: string;
  problem: string;
  given?: Record<string, string>;
  required?: string;
  formula?: string;
  steps: string[];
  result: string;
  explanation: string;
  note?: string;
}

export interface ComputerMcq {
  id: string;
  questionNumber: number;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
  ruleCitation?: string;
}

export interface ComputerQuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
  steps?: string[];
  result?: string;
  note?: string;
}

export interface ComputerWrittenQuestion {
  id: string;
  questionNumber: number;
  category: 'very-short' | 'short' | 'long' | 'short-notes' | 'activity';
  title: string;
  prompt: string;
  diagramId?: string;
  answer?: string;
  explanation?: string;
  subparts?: ComputerQuestionSubpart[];
}

export const COMPUTER_UNIT1_METADATA = {
  unitNumber: 1,
  title: 'Computer System',
  nepaliTitle: 'कम्प्युटर प्रणाली',
  curriculumCode: 'CDC-CS11-U01',
  description:
    'Comprehensive study of computer systems: definition, characteristics, evolution from ancient calculation to the fifth generation, speed and storage units, types, mobile computing, von Neumann architecture, microprocessor components, system bus, memory hierarchy, motherboard, hardware interfaces, and peripherals.',
  workingHours: 20,
  theoryMarks: 6,
};

export const COMPUTER_UNIT1_NOTES: ComputerSection[] = [
  {
    id: 'u01-sec-1-1',
    sectionNumber: '1.1',
    title: 'Introduction of Computer',
    learningOutcomes: [
      'Define a computer and explain its fundamental working cycle (IPO Cycle).',
      'Analyze the primary characteristics of computers: speed, accuracy, diligence, versatility, reliability, and storage.',
      'Explore key application domains of computer systems in modern society.',
      'Trace historical evolution across electro-mechanical milestones and the five generations of computers.',
      'Differentiate units of processing speed (Hz, MIPS, FLOPS) and storage capacity (Bit to Yottabyte).',
      'Classify computers on the basis of operation principle, physical size/performance, and brand/model.',
      'Understand mobile computing principles, architecture, and contemporary mobile smart devices.',
    ],
    visualId: 'computer-ipo-cycle',
    summary:
      'A computer is an electronic data processing machine that accepts raw data, processes it according to stored instructions, and produces meaningful information. This section covers fundamentals, historical milestones, classification schemes, and mobile computing.',
    content: `
### 1.1.1 Definition, Characteristics and Applications of Computer

**Computer:** An electronic, programmable data processing machine designed to automatically accept raw input data, process it under a sequence of stored instructions (programs), store results if required, and output meaningful, structured information. The word "computer" originates from the Latin term *computare*, meaning "to calculate" or "to reckon".

#### The Fundamental Working Principle (IPO Cycle)
The operational foundation of every computer system is the **Input-Process-Output (IPO)** cycle:
1. **Input:** Capturing raw, unorganized facts, figures, and symbols from external devices (keyboard, mouse, sensors).
2. **Process:** Manipulating, calculating, sorting, comparing, and transforming raw data into structured form using the Central Processing Unit (CPU).
3. **Output:** Delivering refined results and actionable information to human users or external actuators (monitor, printer, speaker).
4. **Storage:** Retaining programs and data in primary memory (RAM) and secondary non-volatile storage (SSD, HDD) for immediate and future reference.

#### Core Characteristics of Modern Computers
* **Speed:** Computers execute millions to trillions of instructions per second. Internal operations are governed by quartz crystal clocks measured in Megahertz (MHz) and Gigahertz (GHz).
* **Accuracy:** Calculations are performed with absolute mathematical precision. Errors are virtually always due to incorrect human input or flawed software logic, summarized by the computing principle **GIGO** (*Garbage In, Garbage Out*).
* **Diligence:** Unlike human operators, computers operate continuously without physical fatigue, boredom, loss of concentration, or emotional interference.
* **Versatility:** Capable of performing vastly diverse tasks—from scientific astrophysical simulations and weather modeling to word processing, digital illustration, and multimedia streaming.
* **Storage Capacity:** Equipped with high-density secondary storage capable of holding billions of records, documents, images, and programs with near-instantaneous retrieval.
* **Automation:** Once an instruction sequence is initiated, execution proceeds automatically from start to completion without requiring continuous human intervention.
* **No Feeling & No IQ:** A computer possesses no independent intelligence, emotions, or intuition; it executes strictly what programmers program it to do.

#### Major Applications of Computer Systems
* **Education & Research:** Computer-aided learning (CAL), e-learning portals, interactive simulators, research data analysis, digital libraries, and virtual laboratory experiments.
* **Business & Commerce:** Financial accounting, enterprise resource planning (ERP), inventory management, electronic fund transfers (EFT), digital marketing, and e-commerce platforms.
* **Healthcare & Medicine:** Patient monitoring systems, medical imaging (CT scans, MRI, ultrasound), computerized robotic surgery, and telemedicine diagnostics.
* **Science & Engineering:** Computer-Aided Design (CAD), Computer-Aided Manufacturing (CAM), structural simulation, satellite telemetry, and meteorological forecasting.
* **Governance & Public Administration:** National identity registries, digital revenue and taxation, biometric passports, smart voting systems, and geographical information systems (GIS).
* **Communication & Entertainment:** Worldwide Internet routing, video streaming, interactive 3D gaming, social media platforms, and digital teleconferencing.

---

### 1.1.2 Evolution of Computer Technology

The development of computing technology spans centuries of mathematical, mechanical, and electronic breakthroughs.

#### Mechanical & Electro-Mechanical Pioneers
* **Abacus (circa 2500–500 BC):** The earliest recorded mechanical counting tool, originating in ancient Mesopotamia and perfected in China (Suanpan). Utilizes beads sliding on parallel rods divided by a central beam into "Heaven" and "Earth" decks.
* **Napier’s Bones (1617 AD):** Invented by Scottish mathematician John Napier. Rods carved from bone inscribed with multiplication tables using the lattice method to convert complex multiplication into simple additions.
* **Slide Rule (1620–1622 AD):** Developed by William Oughtred based on Napier's logarithmic concepts; served as an analog calculating device for multiplication, division, roots, and trigonometry until electronic calculators emerged.
* **Pascaline / Pascal’s Calculator (1642 AD):** Invented by French mathematician Blaise Pascal at age 19. The first mechanical adding and subtracting machine, operating via a series of interlinked toothed gear wheels with automatic carry-over mechanism (tens-carry).
* **Stepped Reckoner (1671–1673 AD):** Designed by Gottfried Wilhelm Leibniz. Introduced the "Leibniz wheel" (stepped drum gear), expanding mechanical operations to multiplication, division, and square roots.
* **Jacquard Loom (1801 AD):** Invented by Joseph Marie Jacquard. Used punched wooden cards to control the automatic weaving of intricate textile patterns—establishing the concept of coded binary instructions controlling mechanical hardware.
* **Babbage's Difference Engine (1822 AD) & Analytical Engine (1837 AD):** Conceived by English mathematician **Charles Babbage** ("Father of the Computer"). The Analytical Engine was the first general-purpose mechanical digital computer design incorporating an arithmetic unit ("Mill"), internal memory ("Store"), sequential control, and punched card I/O.
* **Lady Ada Augusta Lovelace (1842 AD):** The world's first computer programmer. Collaborated with Babbage, created an algorithm for the Analytical Engine to calculate Bernoulli numbers, and recognized that computers could manipulate symbols beyond numbers.
* **Hollerith’s Tabulating Machine (1890 AD):** Developed by Herman Hollerith for the 1890 US Census. Emphasized electric sensing of punched cards. Hollerith's Tabulating Machine Company later merged to form **IBM** (*International Business Machines*) in 1924.
* **Mark I / Harvard Mark I (1944 AD):** Built by Howard Aiken with IBM engineers. An electro-mechanical calculation giant measuring 51 feet long, utilizing relays and paper tape.

#### The Five Generations of Computers

| Generation | Primary Electronic Technology | Memory / Storage Medium | Operating Speed | Programming Languages | Representative Systems | Key Characteristics & Milestones |
|---|---|---|---|---|---|---|
| **1st Gen (1940–1956)** | Vacuum Tubes (Thermionic Valves) | Magnetic Drums, Magnetic Core memory, Punched Cards | Milliseconds ($10^{-3}$ s) | Machine Language (Binary 0/1) & rudimentary Assembly | ENIAC, EDVAC, EDSAC, UNIVAC I, IBM 701 | Massive physical size, enormous power consumption, excessive heat generation, frequent hardware breakdowns, batch operating mode. |
| **2nd Gen (1956–1963)** | Transistors (invented 1947 by Shockley, Bardeen, Brattain) | Magnetic Core primary memory; Magnetic Tapes and Disks | Microseconds ($10^{-6}$ s) | Assembly Language; early High-Level Languages (FORTRAN, COBOL) | IBM 1401, IBM 1620, CDC 1604, UNIVAC 1108 | Smaller footprint, substantially faster and more reliable than vacuum tubes, lower heat generation, introduction of commercial data processing. |
| **3rd Gen (1964–1971)** | Integrated Circuits (ICs) - SSI & MSI (Kilby & Noyce) | Semiconductor RAM/ROM; High-capacity Magnetic Disks | Nanoseconds ($10^{-9}$ s) | High-Level Languages (BASIC, Pascal, COBOL-68, FORTRAN IV) | IBM System/360, PDP-8, PDP-11, CDC 6600 | Multiple electronic components fabricated onto single silicon chip; multi-programming OS, timesharing, monitors and keyboards replacing punched cards. |
| **4th Gen (1971–Present)** | Very Large Scale Integration (VLSI) & ULSI Microprocessors | Semiconductor RAM/ROM, Hard Disk Drives (HDD), SSDs, Optical Discs | Picoseconds ($10^{-12}$ s) | Modern HLLs (C, C++, Java, Python, C#), 4GL, Visual tools | Apple Macintosh, IBM PC, Intel Core i-Series, AMD Ryzen PCs | Microprocessor contains entire CPU on a single silicon die (Intel 4004 in 1971); personal computers (PCs), GUI, distributed computing, Internet expansion. |
| **5th Gen (Present & Beyond)** | Ultra Large Scale Integration (ULSI), Quantum Computing, Bio-chips | High-speed Cloud Storage, NVMe SSDs, Quantum Registers | Femtoseconds to Quantum states | Natural Languages, Python, R, declarative logic languages | IBM Summit, Fugaku, Quantum Annealers, AI Workstations | Parallel processing architecture, Artificial Intelligence (AI), Machine Learning (ML), Natural Language Processing (NLP), neural networks, robotics, voice recognition. |

---

### 1.1.3 Measurement Units of Processing Speed and Storage

#### Processing Speed Measurement Units
* **Clock Frequency (Hertz):** The internal pace of CPU instructions is governed by a crystal oscillator.
  * $1\\text{ Hz} = 1\\text{ cycle per second}$
  * $1\\text{ kHz (Kilohertz)} = 10^3\\text{ Hz} = 1,000\\text{ Hz}$
  * $1\\text{ MHz (Megahertz)} = 10^6\\text{ Hz} = 1,000,000\\text{ Hz}$
  * $1\\text{ GHz (Gigahertz)} = 10^9\\text{ Hz} = 1,000,000,000\\text{ Hz}$
* **MIPS (Million Instructions Per Second):** A measure of general processor instruction throughput.
* **BIPS (Billion Instructions Per Second):** Used for modern high-performance microprocessors.
* **FLOPS (Floating-Point Operations Per Second):** Standard benchmark for scientific supercomputers:
  * MegaFLOPS (MFLOPS) $= 10^6\\text{ FLOPS}$
  * GigaFLOPS (GFLOPS) $= 10^9\\text{ FLOPS}$
  * TeraFLOPS (TFLOPS) $= 10^{12}\\text{ FLOPS}$
  * PetaFLOPS (PFLOPS) $= 10^{15}\\text{ FLOPS}$
  * ExaFLOPS (EFLOPS) $= 10^{18}\\text{ FLOPS}$ (achieved by modern exascale supercomputers like Frontier).

#### Computer Storage Measurement Units
The fundamental binary unit is the **Bit** (*Binary Digit*), representing either $0$ or $1$.

| Unit Name | Abbreviation | Binary Equivalent | Number of Bytes |
|---|:---:|---|:---:|
| **Bit** | b | Single binary digit ($0$ or $1$) | $1/8$ Byte |
| **Nibble** | - | $4\\text{ bits}$ | $0.5$ Byte |
| **Byte** | B | $8\\text{ bits}$ (1 alphanumeric character) | $1$ Byte |
| **Kilobyte** | KB | $2^{10}\\text{ Bytes} = 1,024\\text{ Bytes}$ | $1,024$ B |
| **Megabyte** | MB | $2^{20}\\text{ Bytes} = 1,024\\text{ KB}$ | $1,048,576$ B |
| **Gigabyte** | GB | $2^{30}\\text{ Bytes} = 1,024\\text{ MB}$ | $1,073,741,824$ B |
| **Terabyte** | TB | $2^{40}\\text{ Bytes} = 1,024\\text{ GB}$ | $1.0995 \\times 10^{12}$ B |
| **Petabyte** | PB | $2^{50}\\text{ Bytes} = 1,024\\text{ TB}$ | $1.1259 \\times 10^{15}$ B |
| **Exabyte** | EB | $2^{60}\\text{ Bytes} = 1,024\\text{ PB}$ | $1.1529 \\times 10^{18}$ B |
| **Zettabyte** | ZB | $2^{70}\\text{ Bytes} = 1,024\\text{ EB}$ | $1.1806 \\times 10^{21}$ B |
| **Yottabyte** | YB | $2^{80}\\text{ Bytes} = 1,024\\text{ ZB}$ | $1.2089 \\times 10^{24}$ B |

---

### 1.1.4 Classification of Computers

Computers are classified according to three primary taxonomy criteria:

\`\`\`
                          CLASSIFICATION OF COMPUTERS
         ______________________________|______________________________
        |                              |                              |
  1. On the Basis of             2. On the Basis of             3. On the Basis of
  Working Principle               Size & Capability               Brand / Architecture
    a) Analog Computers            a) Supercomputer               a) IBM PC
    b) Digital Computers           b) Mainframe Computer          b) IBM Compatible
    c) Hybrid Computers            c) Minicomputer                c) Apple / Macintosh
                                   d) Microcomputer / PC
\`\`\`

#### 1. On the Basis of Working Principle (Data Representation)
* **Analog Computers:** Measure and process continuous physical magnitudes (voltage, current, pressure, temperature, mechanical motion). They do not convert values to binary digits; instead, they simulate phenomena directly through proportional physical signals. *Examples:* Automotive speedometer, mercury barometer, flight simulation dials, analog seismograph.
* **Digital Computers:** Process discrete numerical digits ($0$ and $1$). They perform mathematical and logical evaluations with exact numerical precision. *Examples:* PCs, laptops, digital smartphones, digital wristwatches, cloud servers.
* **Hybrid Computers:** Combine the high-speed continuous measurement capability of analog units with the exact calculation, memory, and logical control of digital computers. *Examples:* Intensive Care Unit (ICU) patient monitoring systems (analog sensors measure heartbeat and arterial pressure; digital CPU analyzes abnormalities and triggers alerts), computerized petrol dispensers.

#### 2. On the Basis of Size, Speed, and Processing Capacity
* **Supercomputers:** The fastest, most expensive, and most powerful computational machines on Earth. Built with tens of thousands of parallel processors working collaboratively. Used for complex scientific calculations: nuclear physics simulations, aerodynamic modeling, global climate forecasting, seismic data processing, and quantum mechanics. *Examples:* Frontier, Fugaku, Summit, Cray series.
* **Mainframe Computers:** Large, centralized systems optimized for high throughput, massive I/O capacity, and simultaneous support of thousands of concurrent online transaction users. Characterized by fault tolerance and uninterrupted operational reliability ($99.999\\%$ uptime). *Examples:* IBM z16, IBM System z10, Unisys ClearPath. Widely deployed in national banking backbones, airline reservations, and national insurance data hubs.
* **Minicomputers (Midrange Computers):** Multiprocessing systems capable of supporting from 4 to several hundred simultaneous users via terminal connections. Smaller and less expensive than mainframes, historically popular among university departments, manufacturing plants, and regional hospitals. *Examples:* PDP-11, VAX-11, IBM AS/400.
* **Microcomputers (Personal Computers):** Designed around a single VLSI microprocessor chip for individual personal, educational, or office use.
  * *Desktop PCs:* Stationary workstations configured with system chassis, external monitor, and peripherals.
  * *Laptops / Notebooks:* Portable, battery-powered systems integrating display, keyboard, touchpad, and processing hardware into a clamshell case.
  * *Workstations:* High-end personal computers equipped with specialized GPU accelerators, ECC memory, and multi-core CPUs for professional engineering (CAD), 3D animation, and scientific visualization.
  * *Handhelds & Tablets:* Ultra-portable touch-screen computers powered by low-power ARM architecture processors.

#### 3. On the Basis of Brand and Architecture
* **IBM PC:** Original personal computer architecture developed by IBM Corporation (introduced 1981 with open architecture).
* **IBM Compatible:** Computers manufactured by third-party vendors (Dell, HP, Lenovo, Acer, Asus) using the same x86 architecture standards, bus architecture, and BIOS protocols, capable of running identical software as genuine IBM PCs.
* **Apple / Macintosh (Mac):** Proprietary personal computers designed and built by Apple Inc., utilizing their proprietary operating system (macOS) and custom silicon hardware architecture (Apple Silicon M-series / PowerPC / 68k).

---

### 1.1.5 Mobile Computing and its Applications

**Mobile Computing:** A technological paradigm that enables the transmission of data, voice, and video via a computer or any other wireless-enabled device without having to be connected to a fixed physical link.

#### Three Core Pillars of Mobile Computing
1. **Mobile Hardware:** Compact, lightweight, portable computing equipment equipped with battery power units, multi-touch screens, sensors (accelerometers, gyroscopes, GPS), and wireless transceivers (Smartphones, Tablets, Smartwatches, Smart Cards).
2. **Mobile Software:** Mobile operating systems (Android, iOS) and mobile applications designed to operate under constrained power, variable memory, and dynamic network connectivity.
3. **Mobile Communication:** Wireless transmission protocols, cellular infrastructure (4G LTE, 5G NR), Wi-Fi (IEEE 802.11), Bluetooth, and satellite links ensuring seamless mobile network roaming.

#### Modern Applications of Mobile Computing
* **Mobile Banking & Digital Wallets:** Instant fund transfers, QR-code merchant payments, biometric mobile ATM authorizations (e.g., eSewa, Khalti, ConnectIPS).
* **Location-Based Services (LBS):** Real-time GPS navigation, ride-hailing services (e.g., Pathao, InDrive), delivery tracking, and geotagged search.
* **Mobile Healthcare (mHealth):** Continuous biometric monitoring (pulse rate, blood oxygen, ECG via smartwatches), telemedicine consultations, and digital health records.
* **Emergency Response & Disaster Management:** Instant emergency SMS broadcast alerts, geolocation of distress beacons during earthquakes and floods.
`,
  },
  {
    id: 'u01-sec-1-2',
    sectionNumber: '1.2',
    title: 'Computer System and I/O Devices',
    learningOutcomes: [
      'Differentiate clearly between computer architecture and computer organization.',
      'Identify the five core components of a computer system: hardware, software, data, peopleware, and procedures.',
      'Explain the von Neumann architectural model and construct the complete functional block diagram.',
      'Analyze the internal structure of the Central Processing Unit: ALU, Control Unit, and Internal Registers.',
      'Examine microprocessor parameters: clock frequency, word size, cache levels, and instruction pipelines.',
      'Explain the system bus architecture: Data Bus, Address Bus, and Control Bus.',
      'Master the computer memory hierarchy: registers, cache (L1/L2/L3), RAM, ROM, secondary storage, and flash memory.',
      'Classify computer peripherals: input devices, output devices (CRT, LCD, LED monitors; impact vs non-impact printers).',
      'Describe the motherboard anatomy, chipset architecture (Northbridge / Southbridge), hardware interface ports, and expansion slots.',
    ],
    visualId: 'computer-block-diagram',
    summary:
      'This section examines the structural engineering of computers: von Neumann architecture, internal CPU organization, microprocessor registers, system bus operation, multi-level memory hierarchy, and peripheral interfaces.',
    content: `
### 1.2.1 Concept of Computer Architecture and Organization

* **Computer Architecture:** Refers to the architectural attributes and functional behavior of a computer system as seen by the programmer. It focuses on the conceptual design and fundamental operational structure, encompassing the **Instruction Set Architecture (ISA)**, address space bit-width, data types, register set visible to software, and addressing modes. *Example:* An x86-64 or ARM64 instruction set.
* **Computer Organization:** Refers to the operational hardware units and their physical interconnections that realize the architectural specifications. It encompasses concrete hardware details such as control signals, memory circuit technology, bus interfaces, clock frequencies, and pipeline depths. *Example:* How an instruction fetch unit connects to cache memory.

| Comparison Feature | Computer Architecture | Computer Organization |
|---|---|---|
| **Primary Focus** | What the computer does (logical structure) | How the computer does it (physical realization) |
| **Visibility** | Directly visible to machine/assembly programmers | Transparent / invisible to software programmers |
| **Key Elements** | Instruction sets, data types, addressing modes | Circuit design, control signals, clock speed, buses |
| **Stability** | Remains unchanged over generations of a chip family | Frequently upgraded to boost manufacturing efficiency |

---

### 1.2.2 Components of a Complete Computer System

A functioning computer system comprises five interconnected components:
1. **Hardware:** The physical, electronic, magnetic, and mechanical parts of the computer (CPU, motherboard, memory chips, monitor, keyboard, cabling).
2. **Software:** The collection of programs, routines, and algorithms that instruct the hardware what operations to perform (Operating Systems, compilers, user applications).
3. **Data / Information:** Raw facts, figures, and symbols (data) entered into the system, which are processed into meaningful, organized results (information).
4. **Peopleware (Humanware):** The human personnel who design, program, administer, operate, and maintain computer systems (software engineers, database administrators, system analysts, end users).
5. **Procedure:** The documented rules, instructions, operating manuals, and security guidelines governing system usage and data backups.

#### Functional Block Diagram (von Neumann Model)
The fundamental architecture of modern general-purpose computers was formulated by mathematician **John von Neumann** in 1945 (*Stored-Program Concept*):

\`\`\`
+-----------------------------------------------------------------------------------+
|                            CENTRAL PROCESSING UNIT (CPU)                          |
|                                                                                   |
|    +-----------------------+              +----------------------------------+    |
|    |     CONTROL UNIT      | <----------> |     INTERNAL CPU REGISTERS       |    |
|    |         (CU)          |              |  (PC, IR, MAR, MBR, AC, Flags)   |    |
|    +-----------------------+              +----------------------------------+    |
|                ^                                           ^                      |
|                |                                           |                      |
|                v                                           v                      |
|    +-------------------------------------------------------------------------+    |
|    |                      ARITHMETIC LOGIC UNIT (ALU)                        |    |
|    +-------------------------------------------------------------------------+    |
+----------------------------------------^------------------------------------------+
                                         |  Internal System Bus
                                         v
+------------------+          +--------------------+          +---------------------+
|   INPUT UNIT     | -------> |   PRIMARY MEMORY   | -------> |    OUTPUT UNIT      |
| (Keyboard, Mouse)|          |   (RAM and ROM)    |          |  (Monitor, Printer) |
+------------------+          +---------^----------+          +---------------------+
                                        |
                                        v
                              +--------------------+
                              |  SECONDARY STORAGE |
                              | (SSD, HDD, Flash)  |
                              +--------------------+
\`\`\`

1. **Input Unit:** Transforms external human-readable data and commands into binary electrical signals understandable by the computer.
2. **Central Processing Unit (CPU):** Often termed the "Brain of the Computer". Coordinates, executes, and controls all arithmetic, logical, and supervisory tasks.
3. **Primary Storage (Main Memory):** Holds program instructions and data currently being executed by the CPU.
4. **Secondary Storage:** High-capacity non-volatile media storing programs, operating system files, and user data permanently.
5. **Output Unit:** Translates binary machine-readable results into human-comprehensible visual, printed, or auditory forms.

---

### 1.2.3 Microprocessor

**Microprocessor:** A complete Central Processing Unit constructed on a single integrated circuit (silicon semiconductor microchip). First introduced commercially by Intel in 1971 with the 4-bit **Intel 4004**.

#### Key Operational Components of the Microprocessor
1. **Arithmetic Logic Unit (ALU):** The computational engine that carries out all arithmetic operations (addition, subtraction, multiplication, division) and logical decisions (AND, OR, NOT, comparisons: $<, >, =, \neq$).
2. **Control Unit (CU):** The "Nervous System" of the computer. It fetches instructions sequentially from main memory, decodes what action is required, directs the flow of data across internal buses, and generates precisely timed micro-control signals to the ALU, registers, and memory.
3. **Internal Registers:** Ultra-fast, microscopic temporary storage locations located directly inside the CPU die:
   * **Program Counter (PC):** Holds the memory address of the next instruction waiting to be fetched and executed.
   * **Instruction Register (IR):** Temporarily stores the binary opcode of the instruction currently being decoded and executed.
   * **Memory Address Register (MAR):** Holds the physical address in RAM that the processor needs to read from or write to.
   * **Memory Buffer Register (MBR) / Memory Data Register (MDR):** Holds the actual data contents read from or about to be written to memory.
   * **Accumulator (AC):** Primary working register that stores intermediate arithmetic and logical results generated by the ALU.
   * **Flag / Status Register:** Contains single-bit condition flags (Zero flag, Carry flag, Sign flag, Overflow flag, Parity flag) reflecting the outcome of the latest arithmetic or logic operation.

#### Performance Metrics of a Microprocessor
* **Clock Speed (Frequency):** The speed of the internal pacing crystal oscillator, measured in Gigahertz (e.g., 3.8 GHz = $3.8 \times 10^9$ clock pulses per second).
* **Word Size:** The number of bits the processor can manipulate in an internal register and compute simultaneously in a single clock cycle (e.g., 8-bit, 16-bit, 32-bit, or modern 64-bit architectures).
* **Instruction Pipeline:** Overlapping instruction execution stages (Fetch, Decode, Execute, Writeback) so multiple instructions are processed concurrently in different stages.
* **Multi-Core Architecture:** Integrating two or more independent execution processor dies ("cores") onto a single physical chip package (Dual-core, Quad-core, Octa-core).

---

### 1.2.4 System Bus Architecture

**Bus:** A shared collection of parallel electrical conducting pathways (traces on the motherboard PCB) used to transfer binary signals (data, memory addresses, control signals) between CPU, memory, and peripheral controllers.

#### The Three Functional Components of the System Bus
1. **Data Bus:**
   * **Function:** Carries actual data bytes and instruction code between the CPU, memory, and input/output interfaces.
   * **Directionality:** **Bidirectional** (data flows both into and out of the CPU).
   * **Bus Width:** Dictates data transmission capacity per clock cycle (common widths: 32 bits, 64 bits, 128 bits).
2. **Address Bus:**
   * **Function:** Transmits the physical memory address or I/O port address that the CPU wishes to access.
   * **Directionality:** **Unidirectional** (addresses originate from the CPU and travel outward to memory and I/O controllers).
   * **Addressing Capacity:** An address bus of width $n$ bits can directly address $2^n$ unique memory locations. *Example:* A 32-bit address bus addresses $2^{32}\\text{ bytes} = 4\\text{ Gigabytes (GB)}$ of RAM; a 64-bit address bus can theoretically address $2^{64}\\text{ bytes} = 16\\text{ Exabytes (EB)}$.
3. **Control Bus:**
   * **Function:** Transmits operational commands, clock pulses, timing signals, and status signals that coordinate activity across the entire system.
   * **Directionality:** **Bidirectional / Multidirectional** (individual control lines travel in specific directions).
   * **Key Signals:** Memory Read (MEMR), Memory Write (MEMW), I/O Read (IOR), I/O Write (IOW), Bus Request, Bus Grant, Interrupt Request (INTR), Reset, and Clock.

---

### 1.2.5 Computer Memory Hierarchy

Computer memory is organized in a hierarchical pyramid balancing access speed, physical cost per bit, and storage capacity:

\`\`\`
                            MEMORY HIERARCHY
                                 /\\
                                /  \\     Fastest Speed, Lowest Capacity,
                               /Regs\\    Highest Cost per Bit
                              /------\\
                             / Cache  \\  (L1, L2, L3 SRAM)
                            /----------\\
                           / Main Memory\\ (DRAM: DDR4, DDR5)
                          /--------------\\
                         /Secondary Storage\\ (NVMe SSD, SATA SSD, HDD)
                        /------------------\\
                       /   Offline Backup   \\ (Magnetic Tape, Optical Disk)
                      /----------------------\\ Lowest Speed, Highest Capacity,
                                              Lowest Cost per Bit
\`\`\`

#### Detailed Memory Categories

##### 1. Primary Memory (Main Memory)
Semiconductor memory directly addressed and accessible by the CPU over the system bus.
* **Random Access Memory (RAM):**
  * **Volatility:** **Volatile** (retains contents only while power is continuously supplied; all data is lost instantly on power-off).
  * **Function:** Holds the active operating system kernel routines, active software programs, and open files currently being processed.
  * **Static RAM (SRAM):** Built using flip-flops (4 to 6 transistors per memory cell). Does not require periodic capacitive refreshing. Extremely fast (access time 1–5 ns) but expensive and less dense. Used primarily for CPU **Cache Memory (L1, L2, L3)**.
  * **Dynamic RAM (DRAM):** Stores each bit of data as an electrical charge inside a microscopic capacitor paired with a single transistor. Because the capacitor charge continuously leaks away, DRAM requires periodic electronic **refresh cycles** hundreds of times per second. Highly dense, low cost per bit; used for standard system RAM (DDR4, DDR5).
* **Read-Only Memory (ROM):**
  * **Volatility:** **Non-Volatile** (retains data permanently even when electrical power is switched off).
  * **Function:** Stores critical bootstrap firmware routines (**BIOS** / **UEFI**) and power-on self-test (**POST**) programs required to initialize computer hardware during startup.
  * **PROM (Programmable ROM):** Blank ROM chip that can be programmed once by the user using a special electrical PROM burner; cannot be rewritten.
  * **EPROM (Erasable Programmable ROM):** Can be erased by exposing the quartz window on top of the chip to intense Ultraviolet (UV) light for 20–30 minutes, then reprogrammed.
  * **EEPROM (Electrically Erasable Programmable ROM):** Erased and rewritten electronically in-circuit without removing the chip. Used for modern BIOS/UEFI chips (*flashing the BIOS*).
* **Cache Memory:** A small, ultra-fast buffer of high-speed SRAM placed between the CPU and the slower DRAM main memory to alleviate the "memory wall" bottleneck:
  * **L1 Cache:** Located directly on the CPU core die, split into Instruction Cache (L1i) and Data Cache (L1d). Operates at full CPU core clock frequency.
  * **L2 Cache:** Larger than L1, dedicated to each processor core.
  * **L3 Cache:** Shared across all processor cores on the multi-core chip die.

##### 2. Secondary Storage (Auxiliary Memory)
Non-volatile, magnetic, optical, or solid-state media providing permanent mass storage:
* **Hard Disk Drives (HDD):** Employs rotating magnetic platters coated with ferromagnetic material and flying magnetic read/write heads. Access times average 5–12 ms.
* **Solid State Drives (SSD):** Non-mechanical storage built from non-volatile NAND flash memory chips. Delivers massive speed advantages over HDDs (500 MB/s for SATA SSDs; 3,500–7,000+ MB/s for PCIe NVMe SSDs), silent operation, zero mechanical vibration, and low power consumption.
* **Optical Discs:** CD (700 MB), DVD (4.7 GB single layer / 8.5 GB dual layer), Blu-Ray Disc (25 GB single layer / 50 GB dual layer). Data is encoded along spiral tracks as microscopic microscopic pits and lands read by laser diodes.
* **Flash Drives & Memory Cards:** Portable EEPROM-based storage devices utilizing USB or SD interfaces.

##### 3. Sequential Access vs Random (Direct) Access Storage
* **Sequential Access:** Records must be read or written in a linear chronological order from beginning to end. To access record 500, the drive must physically spool past records 1 through 499. *Example:* Magnetic tape drives used for long-term archival backups.
* **Random (Direct) Access:** The storage controller can jump directly to any arbitrary memory address or disk sector in approximately the same duration, regardless of physical position. *Examples:* RAM, SSDs, Flash drives, HDDs.

---

### 1.2.6 Computer Peripheral Devices

**Computer Peripheral:** Any auxiliary input, output, or storage hardware component that connects to a computer system to expand its capabilities.

#### 1. Input Devices
* **Keyboard:** Standard alphanumeric text input device featuring 101 to 108 keys (QWERTY layout), function keys ($F1-F12$), numeric keypad, and navigation keys.
* **Mouse:** Pointing device that translates two-dimensional displacement on a surface into cursor movement on the display screen. Types: Optical mouse (LED sensor) and Laser mouse.
* **Scanner:** Optically reads printed documents, photographs, or drawings and converts them into digital bitmap images. Types: Flatbed scanner, handheld scanner.
* **OCR (Optical Character Recognition):** Software and hardware technique that scans printed or handwritten text and translates glyphs into editable machine-encoded text characters.
* **OMR (Optical Mark Recognition):** Detects pencil/pen marks in predetermined grid positions on standardized examination answer sheets and survey forms.
* **MICR (Magnetic Ink Character Recognition):** Reads special characters printed with magnetic iron-oxide ink along the bottom band of bank cheques (cheque number, routing number, account number). Highly resistant to document tampering.
* **BCR (Barcode Reader):** Optical scanner that reads printed parallel black lines and white spaces of variable widths, translating universal product codes (UPC) into inventory data.
* **Touchscreen:** Video display screen that senses physical contact from human fingers or styluses. Technologies: Capacitive (smartphones) and Resistive.
* **Other Input Peripherals:** Joystick, Digitizing Graphics Tablet, Light Pen, Digital Web Camera, Biometric Fingerprint/Iris Scanner.

#### 2. Output Devices
* **Softcopy Output:** Ephemeral, electronic output displayed on screens or broadcast via audio speakers. Cannot be physically touched; disappears when power is cut. *Examples:* Monitor screen display, audio headphones.
* **Hardcopy Output:** Permanent, physical document printed on paper, film, or synthetic media. Tangible and readable without an active electrical device. *Examples:* Laser printouts, architectural plotter drawings.

##### Computer Monitors (Displays)
* **CRT (Cathode Ray Tube):** Legacy vacuum tube display utilizing an electron gun firing directed electron beams against a phosphorescent screen. Bulky, heavy, power-hungry, emits high heat.
* **LCD (Liquid Crystal Display):** Thin display panel utilizing liquid crystal molecules sandwiched between polarizing filters. Liquid crystals do not emit light directly; they modulate white light produced by a Cold Cathode Fluorescent Lamp (CCFL) backlight.
* **LED (Light Emitting Diode):** An advanced LCD panel that replaces CCFL tubes with microscopic light-emitting diodes as backlighting, yielding higher contrast, deeper blacks, thinner chassis, and lower power consumption.
* **OLED (Organic Light Emitting Diode):** Individual organic pixels illuminate autonomously without requiring any rear backlight unit. Produces absolute true blacks and infinite contrast ratio.

##### Computer Printers
* **Impact Printers:** Characters or graphics are created by physical mechanical impact—striking an inked ribbon against paper. Noisy, slow, but capable of producing duplicate multipart carbon copies.
  * *Dot-Matrix Printer (DMP):* Printhead contains a vertical column of pins (9 or 24 pins) that strike the ribbon to produce matrices of dots forming characters.
* **Non-Impact Printers:** Form characters and high-resolution images without physical impact, using electrostatic toner, thermal transfer, or microscopic ink droplets. Quiet, high speed, superior graphic quality.
  * *Inkjet Printer:* Sprays microscopic droplets of liquid ink through precise piezoelectric or thermal nozzles onto paper.
  * *Laser Printer:* Uses a revolving semiconductor photo-sensitive drum charged electrostatically, a laser beam to draw the latent image, dry powdered toner attracted to the discharge areas, and heat/pressure fusing rollers ($180^\\circ\\text{C}-200^\\circ\\text{C}$) to bond the toner permanently to paper fibers. High speed (20–60+ ppm), crisp text, low cost-per-page.
* **Plotter:** Specialized vector graphics printing peripheral that produces high-precision mechanical architectural blueprints, civil engineering maps, and large banners using automated pen arms.

---

### 1.2.7 Motherboard Architecture

**Motherboard (System Board):** The primary printed circuit board (PCB) inside a computer chassis that physically houses and electrically interconnects all essential hardware subsystems:

* **CPU Socket:** Physical connector (LGA or PGA) with pins locking the microprocessor into electrical contact with motherboard traces.
* **Chipset (Core Logic):**
  * **Northbridge:** High-speed memory controller hub managing traffic between CPU, RAM, and high-speed PCIe graphics bus. (In modern architectures, Northbridge circuitry is integrated directly into the CPU silicon die).
  * **Southbridge (Platform Controller Hub - PCH):** Manages slower peripheral I/O subsystems, SATA storage, USB ports, BIOS/UEFI, audio, and network controllers.
* **RAM Slots (DIMM Sockets):** Dual In-line Memory Module slots accommodating DDR4/DDR5 system memory modules.
* **CMOS Battery:** Lithium button cell (CR2032) providing continuous trickle power to the CMOS memory to retain real-time hardware clock and BIOS settings when main AC power is disconnected.
* **Power Connectors:** Main 24-pin ATX power socket and 4/8-pin CPU auxiliary power connector supplying regulated DC voltages (+12V, +5V, +3.3V).

---

### 1.2.8 Hardware Interfaces, Ports and Expansion Slots

#### Hardware Interface Ports
* **Serial Port (COM / RS-232):** Transmits binary data bit-by-bit sequentially along a single wire line. Legacy standard (9-pin DB-9) used for external modems and serial consoles.
* **Parallel Port (LPT / IEEE 1284):** Transmits 8 data bits (1 full byte) simultaneously across 8 parallel copper lines. Legacy 25-pin D-sub connector used for older dot-matrix and laser printers.
* **USB (Universal Serial Bus):** High-speed serial industry standard providing plug-and-play capability and bus power delivery:
  * USB 1.1 (12 Mbps), USB 2.0 (480 Mbps), USB 3.0 / 3.2 Gen 1 (5 Gbps), USB 3.2 Gen 2 (10 Gbps), USB4 (up to 40 Gbps).
  * USB Type-C: Reversible 24-pin connector supporting power delivery (up to 240W), data, DisplayPort video, and Thunderbolt protocols.
* **HDMI (High-Definition Multimedia Interface):** Digital audio/video interface transmitting uncompressed digital video and multi-channel digital audio over a single cable to monitors, projectors, and televisions.
* **DisplayPort (DP):** High-bandwidth digital display interface designed for computer monitors, supporting high refresh rates (144Hz+) and multi-monitor daisy-chaining.
* **VGA (Video Graphics Array):** Legacy analog 15-pin D-sub video connector.
* **RJ-45 (Ethernet Port):** 8-pin modular networking port connecting twisted-pair (Cat5e/Cat6) cables to local area networks (LAN) at speeds of 100 Mbps, 1 Gbps, or 10 Gbps.

#### Motherboard Expansion Slots
* **PCI (Peripheral Component Interconnect):** Older parallel expansion bus standard running at 33 MHz (133 MB/s bandwidth).
* **PCIe (PCI Express):** Modern high-speed serial point-to-point expansion interconnect standard operating across dedicated lanes ($x1, x4, x8, x16$):
  * PCIe 3.0: $\\sim 1\\text{ GB/s}$ per lane ($\\times 16 = 15.75\\text{ GB/s}$).
  * PCIe 4.0: $\\sim 2\\text{ GB/s}$ per lane ($\\times 16 = 31.5\\text{ GB/s}$).
  * PCIe 5.0: $\\sim 4\\text{ GB/s}$ per lane ($\\times 16 = 63\\text{ GB/s}$).
  Used for discrete GPU graphics cards, high-speed sound cards, and network interface cards.
* **M.2 Slot:** High-density miniature expansion connector directly interfacing with PCIe NVMe lanes, designed for ultra-fast solid state drives and Wi-Fi modules.
`,
  },
];

export const COMPUTER_UNIT1_WORKED_EXAMPLES: ComputerWorkedExample[] = [
  {
    id: 'u01-ex-01',
    title: 'Storage Unit Conversion: Gigabytes to Bytes and Bits',
    problem: 'Calculate the exact number of bytes and individual bits contained in a 4 GB RAM module.',
    given: {
      'Storage Capacity': '4 GB',
      'Conversion Factor (GB to MB)': '1 GB = 1024 MB',
      'Conversion Factor (MB to KB)': '1 MB = 1024 KB',
      'Conversion Factor (KB to Bytes)': '1 KB = 1024 Bytes',
      'Byte to Bit Factor': '1 Byte = 8 bits',
    },
    required: 'Total number of bytes and total bits in 4 GB',
    formula: '\\text{Bytes} = \\text{Capacity (GB)} \\times 1024^3, \\quad \\text{Bits} = \\text{Bytes} \\times 8',
    steps: [
      'Step 1: Convert Gigabytes to Megabytes: $4 \\times 1024 = 4,096\\text{ MB}$',
      'Step 2: Convert Megabytes to Kilobytes: $4,096 \\times 1024 = 4,194,304\\text{ KB}$',
      'Step 3: Convert Kilobytes to Bytes: $4,194,304 \\times 1024 = 4,294,967,296\\text{ Bytes}$ ($2^{32}\\text{ Bytes}$)',
      'Step 4: Convert Bytes to individual Bits: $4,294,967,296 \\times 8 = 34,359,738,368\\text{ bits}$',
    ],
    result: '4,294,967,296 Bytes and 34,359,738,368 Bits',
    explanation:
      'Because computer memory relies on binary addressing ($2^n$), standard binary prefixes utilize powers of 2 ($2^{10} = 1024$). Therefore, 4 GB equals $4 \\times 2^{30}\\text{ Bytes} = 4,294,967,296\\text{ Bytes}$.',
  },
  {
    id: 'u01-ex-02',
    title: 'Address Bus Width and Maximum Addressable Memory',
    problem: 'A microprocessor is designed with a 36-bit wide address bus. Determine the maximum physical memory (RAM) capacity the processor can directly address, assuming byte-addressable memory.',
    given: {
      'Address Bus Width ($n$)': '36 bits',
      'Addressable Unit': '1 Byte per unique memory address',
    },
    required: 'Maximum addressable memory capacity in Gigabytes (GB)',
    formula: '\\text{Addressable Locations} = 2^n \\text{ Bytes}',
    steps: [
      'Step 1: Determine total addressable memory addresses: $N = 2^{36}$ locations.',
      'Step 2: Decompose the exponent into binary power groups: $2^{36} = 2^6 \\times 2^{30}$.',
      'Step 3: Evaluate $2^6 = 64$.',
      'Step 4: Recall that $2^{30}\\text{ Bytes} = 1\\text{ GB}$.',
      'Step 5: Multiply: $64 \\times 1\\text{ GB} = 64\\text{ GB}$.',
    ],
    result: '64 GB of physical RAM',
    explanation:
      'The address bus width sets the absolute limit on the size of memory that the CPU can address directly. With 36 address pins ($A_0-A_{35}$), the system can select any one of $2^{36}$ memory bytes, yielding 64 GB.',
  },
  {
    id: 'u01-ex-03',
    title: 'Clock Frequency and Clock Cycle Time Calculation',
    problem: 'A modern multi-core processor runs at a base clock frequency of 3.2 GHz. Calculate the duration of a single clock cycle in nanoseconds.',
    given: {
      'Clock Frequency ($f$)': '3.2 GHz = 3.2 x 10^9 Hz',
    },
    required: 'Clock cycle period (T) in nanoseconds',
    formula: 'T = \\frac{1}{f}',
    steps: [
      'Step 1: Write the reciprocal relationship: $T = \\frac{1}{3.2 \\times 10^9\\text{ s}^{-1}}$.',
      'Step 2: Compute fractional value: $T = 0.3125 \\times 10^{-9}\\text{ seconds}$.',
      'Step 3: Convert seconds to nanoseconds ($1\\text{ ns} = 10^{-9}\\text{ s}$): $T = 0.3125\\text{ ns}$.',
    ],
    result: '0.3125 nanoseconds (312.5 picoseconds)',
    explanation:
      'Higher clock frequencies compress the duration of each individual machine clock cycle, allowing the CPU to execute more micro-operations within the same time window.',
  },
  {
    id: 'u01-ex-04',
    title: 'System Bus Bandwidth Calculation',
    problem: 'A 64-bit wide system bus operates at a clock frequency of 800 MHz. Calculate its maximum theoretical data transfer rate (bandwidth) in Megabytes per second (MB/s) and Gigabytes per second (GB/s).',
    given: {
      'Bus Width': '64 bits = 8 Bytes',
      'Bus Clock Frequency': '800 MHz = 800 x 10^6 cycles/sec',
      'Transfers per cycle': '1 (Single Data Rate)',
    },
    required: 'Maximum theoretical bus bandwidth',
    formula: '\\text{Bandwidth} = \\text{Bus Width (Bytes)} \\times \\text{Clock Frequency (Hz)}',
    steps: [
      'Step 1: Convert bus width in bits to bytes: $64 / 8 = 8\\text{ Bytes per transfer}$.',
      'Step 2: Multiply by frequency: $8\\text{ Bytes} \\times (800 \\times 10^6\\text{ cycles/s}) = 6,400 \\times 10^6\\text{ Bytes/s}$.',
      'Step 3: Express in Gigabytes per second: $6,400\\text{ MB/s} = 6.4\\text{ GB/s}$ (decimal) or $5.96\\text{ GiB/s}$ (binary).',
    ],
    result: '6,400 MB/s (6.4 GB/s)',
    explanation:
      'Bus bandwidth is directly proportional to both bus width and clock speed. Widening the bus from 32 to 64 bits doubles throughput at any given frequency.',
  },
  {
    id: 'u01-ex-05',
    title: 'Uncompressed Image File Size Calculation',
    problem: 'A high-resolution scanner captures a color photograph at 2400 x 1600 pixels using 24-bit True Color depth. Calculate the raw uncompressed file size of the digital image in Megabytes.',
    given: {
      'Image Width': '2400 pixels',
      'Image Height': '1600 pixels',
      'Color Depth': '24 bits per pixel (3 Bytes: RGB)',
    },
    required: 'Raw image file size in Megabytes (MB)',
    formula: '\\text{Size (Bytes)} = \\text{Width} \\times \\text{Height} \\times \\left(\\frac{\\text{Bit Depth}}{8}\\right)',
    steps: [
      'Step 1: Calculate total pixels: $2400 \\times 1600 = 3,840,000\\text{ pixels}$ (3.84 Megapixels).',
      'Step 2: Calculate bytes per pixel: $24 / 8 = 3\\text{ Bytes/pixel}$.',
      'Step 3: Calculate total bytes: $3,840,000 \\times 3 = 11,520,000\\text{ Bytes}$.',
      'Step 4: Convert bytes to binary Megabytes ($1\\text{ MB} = 1,048,576\\text{ B}$): $11,520,000 / 1,048,576 \\approx 10.986\\text{ MB}$.',
    ],
    result: '10.99 MB (or 11.52 MB decimal)',
    explanation:
      'Each pixel in 24-bit True Color requires 3 full bytes (8 bits for Red, 8 bits for Green, 8 bits for Blue), producing roughly 11 MB of uncompressed raster data.',
  },
];

export const COMPUTER_UNIT1_MCQS: ComputerMcq[] = [
  {
    id: 'u01-mcq-01',
    questionNumber: 1,
    question: 'The fundamental electronic switching component utilized in first-generation computers was:',
    choices: ['Transistor', 'Vacuum Tube (Thermionic Valve)', 'Integrated Circuit (IC)', 'Very Large Scale Integration (VLSI)'],
    correctIndex: 1,
    explanation:
      'First-generation computers (1940–1956), such as ENIAC and UNIVAC I, used vacuum tubes (thermionic valves) as their primary switching elements, which generated substantial heat and required frequent maintenance.',
  },
  {
    id: 'u01-mcq-02',
    questionNumber: 2,
    question: 'Who is recognized as the "Father of the Computer" for conceiving the general-purpose Analytical Engine?',
    choices: ['Blaise Pascal', 'Charles Babbage', 'John von Neumann', 'Alan Turing'],
    correctIndex: 1,
    explanation:
      'Charles Babbage designed the Analytical Engine in 1837, which incorporated an arithmetic mill, memory store, and punched card input/output, establishing the foundational architecture of digital computers.',
  },
  {
    id: 'u01-mcq-03',
    questionNumber: 3,
    question: 'Which of the following system buses is strictly unidirectional in signal transmission?',
    choices: ['Data Bus', 'Address Bus', 'Control Bus', 'Internal System Bus'],
    correctIndex: 1,
    explanation:
      'The Address Bus is unidirectional because memory and I/O addresses originate exclusively from the processor and travel outward to select target hardware locations.',
  },
  {
    id: 'u01-mcq-04',
    questionNumber: 4,
    question: 'How many bytes are equivalent to 1 Terabyte (TB) in binary computer memory notation?',
    choices: ['10^12 Bytes', '2^30 Bytes', '2^40 Bytes (1,099,511,627,776 Bytes)', '1024 x 1024 Bytes'],
    correctIndex: 2,
    explanation:
      'In binary memory hierarchy, 1 KB = 2^10 Bytes, 1 MB = 2^20 Bytes, 1 GB = 2^30 Bytes, and 1 TB = 2^40 Bytes (1,024 GB = 1,099,511,627,776 Bytes).',
  },
  {
    id: 'u01-mcq-05',
    questionNumber: 5,
    question: 'Which CPU register stores the memory address of the next sequential instruction waiting to be executed?',
    choices: ['Memory Buffer Register (MBR)', 'Instruction Register (IR)', 'Program Counter (PC)', 'Accumulator (AC)'],
    correctIndex: 2,
    explanation:
      'The Program Counter (PC) automatically holds and increments the memory address of the next machine instruction scheduled for fetching and execution.',
  },
  {
    id: 'u01-mcq-06',
    questionNumber: 6,
    question: 'Why does Dynamic RAM (DRAM) require periodic electronic refresh cycles?',
    choices: [
      'Because its flip-flops lose power every millisecond',
      'Because its storage capacitors gradually leak charge over time',
      'To prevent the magnetic core from reversing polarity',
      'To synchronize with the system clock bus speed',
    ],
    correctIndex: 1,
    explanation:
      'DRAM cells store data bits as microscopic charges on capacitors. Because capacitors naturally lose their charge through leakage currents, they must be refreshed hundreds of times per second.',
  },
  {
    id: 'u01-mcq-07',
    questionNumber: 7,
    question: 'Which peripheral is an example of an impact printer?',
    choices: ['Laser Printer', 'Inkjet Printer', 'Thermal Printer', 'Dot-Matrix Printer'],
    correctIndex: 3,
    explanation:
      'A Dot-Matrix Printer is an impact printer because it forms text and graphics through mechanical pins physically striking an inked ribbon against paper.',
  },
  {
    id: 'u01-mcq-08',
    questionNumber: 8,
    question: 'Which computer classification operates directly on continuous physical variables like voltage, pressure, and temperature?',
    choices: ['Digital Computer', 'Analog Computer', 'Hybrid Computer', 'Mainframe Computer'],
    correctIndex: 1,
    explanation:
      'Analog computers process continuous physical quantities directly without converting them to binary digits, simulating real-world physical dynamics directly.',
  },
  {
    id: 'u01-mcq-09',
    questionNumber: 9,
    question: 'The high-speed memory placed between the CPU and main DRAM memory to reduce latency is known as:',
    choices: ['Virtual Memory', 'Cache Memory', 'Flash Memory', 'Read-Only Memory (ROM)'],
    correctIndex: 1,
    explanation:
      'Cache memory is built from ultra-fast Static RAM (SRAM) and stores frequently referenced instructions and data directly on or adjacent to the CPU die.',
  },
  {
    id: 'u01-mcq-10',
    questionNumber: 10,
    question: 'Which motherboard component provides continuous battery backup to retain system time and BIOS settings when powered down?',
    choices: ['Northbridge chip', 'CMOS Battery (CR2032)', 'SMPS Power Supply', 'Expansion Bus'],
    correctIndex: 1,
    explanation:
      'The CMOS battery (typically a 3V lithium coin cell CR2032) provides trickle current to the Complementary Metal-Oxide Semiconductor chip to preserve the real-time clock and hardware setup parameters.',
  },
];

export const COMPUTER_UNIT1_EXERCISES_WRITTEN: ComputerWrittenQuestion[] = [
  // 1. Very short questions answer (15 questions a-o)
  {
    id: 'u01-vsq-01',
    questionNumber: 1,
    category: 'very-short',
    title: 'Very Short Answer Questions (Complete Set)',
    prompt: 'Answer all 15 source questions in concise, accurate technical terms:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is the basic principle of a computer system?',
        answer:
          '**Basic Principle:** The fundamental operational principle of a computer system is the **Input-Process-Output (IPO) cycle**, wherein the computer accepts raw data through input units, processes it under stored program instructions in the CPU, and produces structured output information.',
      },
      {
        label: 'b',
        prompt: 'List the different components of the CPU.',
        answer:
          '**CPU Components:** The Central Processing Unit consists of three primary subsystems: (1) **Arithmetic Logic Unit (ALU)**, (2) **Control Unit (CU)**, and (3) **Internal Registers** (such as PC, IR, MAR, MBR, and Accumulator).',
      },
      {
        label: 'c',
        prompt: 'In which measurement unit is the clock speed of a computer system measured?',
        answer:
          '**Clock Speed Unit:** The clock frequency of modern computer systems is measured in **Hertz (Hz)**, predominantly in **Megahertz (MHz)** and **Gigahertz (GHz)** ($1\\text{ GHz} = 10^9\\text{ cycles/second}$).',
      },
      {
        label: 'd',
        prompt: 'List any two functions of the memory unit.',
        answer:
          '**Memory Unit Functions:** (1) Retaining active program instructions and intermediate processing data for immediate CPU retrieval, and (2) Holding processed output results temporarily before sending them to output peripherals.',
      },
      {
        label: 'e',
        prompt: 'What is a Register in a computer system?',
        answer:
          '**Register:** A Register is an ultra-fast, high-speed, temporary internal storage location integrated directly inside the CPU silicon die to hold instructions, addresses, or data currently being executed in clock-cycle time.',
      },
      {
        label: 'f',
        prompt: 'What do you mean by a BUS in a computer system?',
        answer:
          '**BUS:** A system bus is a set of parallel physical electrical communication tracks (copper traces on the motherboard) that carry binary data, memory addresses, and control timing signals among CPU, memory, and I/O devices.',
      },
      {
        label: 'g',
        prompt: 'List any two examples of primary memory.',
        answer:
          '**Primary Memory Examples:** (1) **Random Access Memory (RAM)** (such as DDR4/DDR5 DRAM), and (2) **Read-Only Memory (ROM)** (such as EEPROM/BIOS chip).',
      },
      {
        label: 'h',
        prompt: 'What is cache memory?',
        answer:
          '**Cache Memory:** Cache memory is a small, ultra-fast semiconductor buffer built from Static RAM (SRAM) placed directly on or adjacent to the CPU core to bridge the speed disparity between the fast processor and slower main DRAM memory.',
      },
      {
        label: 'i',
        prompt: 'What do you mean by a buffer in computer memory?',
        answer:
          '**Buffer:** A temporary memory holding area used to store data while it is being transferred between two devices, or between a device and an application, that operate at differing data transfer speeds.',
      },
      {
        label: 'j',
        prompt: 'Give any two examples of flash memory.',
        answer:
          '**Flash Memory Examples:** (1) **USB Flash Pen Drives**, and (2) **Solid State Drives (SSDs)** / **SD Memory Cards**.',
      },
      {
        label: 'k',
        prompt: 'What is the use of expansion slots?',
        answer:
          '**Use of Expansion Slots:** Expansion slots (such as PCIe x16, M.2) allow users to insert daughterboards (expansion cards) such as discrete graphics cards, network cards, and sound cards to expand computer functionality.',
      },
      {
        label: 'l',
        prompt: 'Why does the control unit act as a nervous system?',
        answer:
          '**Control Unit as Nervous System:** The Control Unit acts as the nervous system because it does not process data directly, but fetches instructions, decodes them, and coordinates every hardware unit by transmitting timed micro-control signals.',
      },
      {
        label: 'm',
        prompt: 'What is a microprocessor?',
        answer:
          '**Microprocessor:** A microprocessor is a complete Central Processing Unit fabricated on a single silicon semiconductor microchip using VLSI/ULSI technology, capable of arithmetic, logic, and supervisory processing.',
      },
      {
        label: 'n',
        prompt: 'Why is RAM called volatile memory?',
        answer:
          '**RAM Volatility:** RAM is termed volatile memory because it relies on active electrical power to maintain its stored capacitor and transistor charges; all stored contents are lost immediately when power is disconnected.',
      },
      {
        label: 'o',
        prompt: 'What do you mean by a motherboard?',
        answer:
          '**Motherboard:** The main printed circuit board (PCB) inside a computer chassis that provides physical sockets, electrical buses, and chipset logic to connect the CPU, memory, storage, and peripheral cards.',
      },
    ],
  },

  // 2. Short questions answer (16 questions a-p)
  {
    id: 'u01-sq-01',
    questionNumber: 2,
    category: 'short',
    title: 'Short Answer Questions — Part 1 (Questions a to h)',
    prompt: 'Provide complete, structured answers with distinctions and examples:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is a computer system? Write the different components of a computer system.',
        answer:
          '**Computer System:** An integrated set of electronic hardware devices, software instructions, data structures, human operators, and operating procedures working cooperatively to transform raw data into valuable information.\n\n' +
          '**Core Components:**\n' +
          '1. **Hardware:** Physical electronic, magnetic, and mechanical units (CPU, RAM, storage, I/O devices).\n' +
          '2. **Software:** Programs, compilers, and operating systems instructing the hardware.\n' +
          '3. **Data / Information:** Raw symbols and values processed into meaningful output.\n' +
          '4. **Peopleware:** Human users, programmers, systems analysts, and administrators.\n' +
          '5. **Procedures:** Operational manuals, documentation, and backup policies.',
      },
      {
        label: 'b',
        prompt: 'What is a BUS in terms of computer architecture? Explain.',
        answer:
          '**BUS in Computer Architecture:** A bus is a high-speed communication pathway consisting of multiple parallel electrical conductors across the motherboard that connects CPU, memory, and peripheral controllers.\n\n' +
          '**The Three System Bus Lines:**\n' +
          '1. **Data Bus (Bidirectional):** Transmits actual data and instructions between CPU and memory/devices.\n' +
          '2. **Address Bus (Unidirectional):** Carries the physical memory address from CPU to memory chips.\n' +
          '3. **Control Bus (Multidirectional):** Conveys timing, read/write strobes, and hardware interrupt signals.',
      },
      {
        label: 'c',
        prompt: 'What is the CPU? Write down the functions of the CPU.',
        answer:
          '**Central Processing Unit (CPU):** Often termed the brain of the computer system, the CPU is the primary hardware component responsible for executing instructions and supervising operations.\n\n' +
          '**Major Functions:**\n' +
          '1. **Instruction Fetching & Decoding:** Retrieves instruction opcodes from RAM and decodes operational codes.\n' +
          '2. **Mathematical Execution:** Performs binary addition, subtraction, multiplication, and logical decisions in the ALU.\n' +
          '3. **Peripheral Coordination:** Manages data transfers between primary storage and input/output units.\n' +
          '4. **Timing & Control:** Emits clock synchronization pulses to ensure deterministic task sequencing.',
      },
      {
        label: 'd',
        prompt: 'Explain the work done by the Control Unit and ALU of a computer.',
        answer:
          '**Control Unit (CU) Work:** Acts as the supervisory conductor. It fetches the next instruction indicated by the Program Counter, decodes the opcode, issues read/write control lines, and orchestrates data movement between registers and ALU without altering the data contents.\n\n' +
          '**Arithmetic Logic Unit (ALU) Work:** Performs all direct computation and logic comparisons. It receives input operands from internal registers, carries out the requested operation (addition, subtraction, bitwise AND/OR, comparisons), and stores the result back in the Accumulator.',
      },
      {
        label: 'e',
        prompt: 'Explain briefly the functions of input unit and control unit of a computer.',
        answer:
          '**Input Unit Function:** Bridges the external human environment with digital computer electronics. It captures data from users, converts human-readable alphanumeric characters or continuous physical signals into binary codes ($0$ and $1$), and delivers them to primary memory.\n\n' +
          '**Control Unit Function:** Oversees and directs the entire computer system. It decodes each fetched program instruction, coordinates data flow across buses, and generates precise timing signals to ensure proper hardware operation.',
      },
      {
        label: 'f',
        prompt: 'Write the importance of primary and secondary storage in a computer system.',
        answer:
          '**Importance of Primary Storage:** Directly accessible by the CPU over high-speed buses. It provides immediate nanosecond access to active program instructions, operating system kernel files, and working variables.\n\n' +
          '**Importance of Secondary Storage:** Provides permanent, high-capacity, non-volatile, and cost-effective data retention. It safeguards massive files, application suites, and databases indefinitely even when electrical power is disconnected.',
      },
      {
        label: 'g',
        prompt: 'What do you mean by "volatility"? Explain RAM and ROM with the concept and term.',
        answer:
          '**Volatility Concept:** Volatility describes the dependency of a memory device on continuous electrical power to preserve stored data.\n\n' +
          '**RAM (Volatile):** Random Access Memory stores data in capacitive or flip-flop states that require electricity. The instant power is removed, all stored bits dissipate completely.\n\n' +
          '**ROM (Non-Volatile):** Read-Only Memory stores information permanently using fixed semiconductor diode connections or non-volatile charge traps. It preserves its contents indefinitely without electrical power.',
      },
      {
        label: 'h',
        prompt: 'Differentiate between RAM and ROM.',
        answer:
          '**Comparison Matrix:**\n\n' +
          '| Feature | Random Access Memory (RAM) | Read-Only Memory (ROM) |\n' +
          '|---|---|---|\n' +
          '| **Volatility** | Volatile (data lost upon power loss) | Non-volatile (data retained permanently) |\n' +
          '| **Read / Write** | Both read and write operations permitted | Primarily read operations during normal runtime |\n' +
          '| **Speed** | Extremely fast (access time 2–10 ns) | Slower access time (20–60 ns) |\n' +
          '| **Purpose** | Holds active OS, application data, user files | Stores BIOS/UEFI firmware, bootloader, POST |\n' +
          '| **Technology** | SRAM (flip-flops) and DRAM (capacitors) | PROM, EPROM, EEPROM semiconductor chips |',
      },
    ],
  },
  {
    id: 'u01-sq-02',
    questionNumber: 3,
    category: 'short',
    title: 'Short Answer Questions — Part 2 (Questions i to p)',
    prompt: 'Provide complete, structured answers with distinctions and examples:',
    subparts: [
      {
        label: 'i',
        prompt: 'What do you mean by data sequencing? Differentiate between random access and sequential access storage.',
        answer:
          '**Data Sequencing:** The order and method by which data records are stored and traversed in physical storage media.\n\n' +
          '**Sequential Access:** Data must be accessed in a fixed linear sequence from start to finish. Access time depends on current position (e.g., Magnetic Tape).\n\n' +
          '**Random (Direct) Access:** The storage controller can jump directly to any arbitrary memory address or disk sector in roughly uniform access time, regardless of location (e.g., RAM, SSD, HDD).',
      },
      {
        label: 'j',
        prompt: 'What is a printer? Differentiate between softcopy and hardcopy output.',
        answer:
          '**Printer:** An electromechanical output peripheral that receives digital text and graphic information from a computer and imprints it onto physical paper or film.\n\n' +
          '**Softcopy vs Hardcopy:**\n' +
          '* **Softcopy Output:** Ephemeral electronic representation (monitor screen, speaker audio). Cannot be physically touched; ceases to exist when power is removed.\n' +
          '* **Hardcopy Output:** Tangible, permanent physical document printed on paper. Readable independently of electrical power and can be filed physically.',
      },
      {
        label: 'k',
        prompt: 'Differentiate between impact and non-impact printers with examples.',
        answer:
          '**Comparison Matrix:**\n\n' +
          '| Feature | Impact Printers | Non-Impact Printers |\n' +
          '|---|---|---|\n' +
          '| **Mechanism** | Mechanical hammers strike an inked ribbon onto paper | Electrostatic toner, ink spray, or thermal heat |\n' +
          '| **Noise Level** | Loud mechanical clatter during printing | Quiet and smooth operation |\n' +
          '| **Print Quality** | Low to medium resolution | High to ultra-high resolution (600–2400 DPI) |\n' +
          '| **Speed** | Slow (measured in CPS - characters/sec) | Fast (measured in PPM - pages per minute) |\n' +
          '| **Carbon Copies**| Capable of producing multipart carbon copies | Cannot produce multipart carbon copies |\n' +
          '| **Examples** | Dot-Matrix, Daisy Wheel, Line Printer | Laser Printer, Inkjet Printer, Thermal Printer |',
      },
      {
        label: 'l',
        prompt: 'What is an output? Distinguish between CRT monitor and LCD monitor.',
        answer:
          '**Output:** The processed, structured result produced by a computer system, converted from internal binary representation into human-understandable visual, printed, or auditory forms.\n\n' +
          '**CRT vs LCD Monitors:**\n' +
          '* **CRT Monitor:** Uses an evacuated glass cathode ray tube with electron guns firing at a phosphor-coated screen. Bulky, heavy, high electrical consumption, emits heat.\n' +
          '* **LCD Monitor:** Uses liquid crystal molecules sandwiched between polarized glass filters backlit by LEDs or CCFLs. Lightweight, compact flat-panel form factor, low power consumption, and no radiation flicker.',
      },
      {
        label: 'm',
        prompt: 'What is a hardware interface? List different types of ports and explain about HDMI port.',
        answer:
          '**Hardware Interface:** The physical and electrical boundary specification (cables, connectors, and signaling protocols) that enables two distinct hardware subsystems to exchange data and control commands reliably.\n\n' +
          '**Types of Ports:** Serial (RS-232), Parallel (LPT), USB (Types A/B/C), HDMI, DisplayPort, VGA, Ethernet (RJ-45), and Audio jacks.\n\n' +
          '**HDMI (High-Definition Multimedia Interface):** An all-digital audio/video interface standard that transmits uncompressed high-definition video (up to 4K/8K) and multi-channel digital audio concurrently across a single shielded cable, eliminating analog conversion losses.',
      },
      {
        label: 'n',
        prompt: 'What do you mean by expansion slots? Write their importance.',
        answer:
          '**Expansion Slots:** Long, multi-pin electrical connectors engineered onto the motherboard PCB that accept modular expansion daughterboards (add-on cards).\n\n' +
          '**Importance:**\n' +
          '1. **Customizability:** Allows users to tailor system capabilities for gaming, audio engineering, or networking.\n' +
          '2. **Upgradability:** Enables obsolete hardware (e.g., integrated graphics) to be upgraded with modern PCIe GPU cards without replacing the entire PC.\n' +
          '3. **Performance:** Modern PCIe x16 and M.2 slots interface directly with CPU high-speed lanes, delivering massive data bandwidth (up to 64 GB/s).',
      },
      {
        label: 'o',
        prompt: 'Describe the difference between serial and parallel interfaces.',
        answer:
          '**Serial vs Parallel Interfaces:**\n' +
          '* **Serial Interface:** Data bits are transmitted sequentially one bit after another along a single physical line. Minimizes cable bulk, eliminates clock skew, and supports high frequencies over long distances (e.g., USB, SATA, PCIe).\n' +
          '* **Parallel Interface:** Transmits an entire byte (8 bits) or word simultaneously across multiple parallel wires. Over long distances, timing differences between wires (clock skew) cause data corruption, limiting parallel cables to short runs (e.g., legacy LPT printer cable).',
      },
      {
        label: 'p',
        prompt: 'What is flash memory? List its types and explain any one of them.',
        answer:
          '**Flash Memory:** A high-density, non-volatile electronic storage medium based on EEPROM technology that can be erased and reprogrammed in blocks or sectors.\n\n' +
          '**Types of Flash Memory:** (1) NAND Flash (used in SSDs, USB drives, memory cards for mass storage), and (2) NOR Flash (used for BIOS chips and cellular firmware execution).\n\n' +
          '**NAND Flash:** Highly dense, cost-effective storage architecture where memory cells are connected in series. It provides fast write and erase cycles, making it the universal standard for Solid State Drives (SSDs) and smartphone internal storage.',
      },
    ],
  },

  // 3. Long questions answer (6 questions a-f)
  {
    id: 'u01-lq-01',
    questionNumber: 4,
    category: 'long',
    title: 'Long Answer Questions (Complete Set a to f)',
    prompt: 'Provide comprehensive, illustrated, and academically thorough responses:',
    subparts: [
      {
        label: 'a',
        prompt: 'Discuss the term computer architecture. Draw a block diagram and explain the main components of a computer system.',
        answer:
          '**Computer Architecture:** The conceptual structure and functional behavior of a computer system as observed by a software programmer. It defines the instruction set architecture (ISA), register structures, data formats, and addressing modes.\n\n' +
          '**Main Components & Functional Block Diagram:**\n' +
          '1. **Input Unit:** Captures data and instructions from the user, translates them from human language into binary codes ($0$ and $1$), and forwards them to internal memory.\n' +
          '2. **Central Processing Unit (CPU):**\n' +
          '   * **Control Unit (CU):** Emits synchronization pulses and micro-control signals to direct hardware units in executing instructions.\n' +
          '   * **Arithmetic Logic Unit (ALU):** Performs arithmetic computations and logical evaluations.\n' +
          '   * **Registers:** High-speed temporary storage holding opcodes, memory addresses, and intermediate values.\n' +
          '3. **Primary Memory (RAM & ROM):** Stores instructions and active data currently being executed.\n' +
          '4. **Secondary Storage:** High-capacity non-volatile media (SSD, HDD) providing permanent data preservation.\n' +
          '5. **Output Unit:** Translates processed binary data into human-comprehensible visual displays, printouts, or sound.',
      },
      {
        label: 'b',
        prompt: 'What is Memory in a computer system? Explain different types of computer memory in detail.',
        answer:
          '**Memory in a Computer System:** The electronic and magnetic storage subsystem designed to hold software instructions, input data, intermediate results, and output information.\n\n' +
          '**Classification of Memory:**\n' +
          '1. **CPU Registers:** The fastest memory on the chip die (1–2 CPU clock cycles) holding immediate operands.\n' +
          '2. **Cache Memory (L1, L2, L3):** High-speed Static RAM (SRAM) buffering instructions and data to bridge the CPU-DRAM speed gap.\n' +
          '3. **Primary Memory:**\n' +
          '   * **RAM (Volatile):** Dynamic RAM (DRAM) holding active programs; contents vanish on power loss.\n' +
          '   * **ROM (Non-Volatile):** Stores immutable startup boot instructions (BIOS/UEFI).\n' +
          '4. **Secondary Storage:** Non-volatile, high-capacity media (SSDs, HDDs, Optical discs) for permanent file storage.\n' +
          '5. **Tertiary / Offline Backup Storage:** Removable media (Magnetic tape, external drives) for archival purposes.',
      },
      {
        label: 'c',
        prompt: 'What is a BUS in computer architecture? Explain the various types of BUS used in a computer system.',
        answer:
          '**BUS:** A shared set of electrical conductors that facilitates high-speed digital communications between CPU, memory chips, and peripheral controllers.\n\n' +
          '**Major Bus Types:**\n' +
          '1. **Data Bus (Bidirectional):** Carries actual data words between CPU and memory/devices. Its width (e.g., 64-bit) determines data throughput per cycle.\n' +
          '2. **Address Bus (Unidirectional):** Carries physical memory addresses from the CPU to target chips. An $n$-bit wide address bus addresses $2^n$ distinct bytes.\n' +
          '3. **Control Bus (Multidirectional):** Carries synchronization pulses, read/write strobes (MEMR, MEMW, IOR, IOW), and interrupt requests.\n' +
          '4. **Expansion / Peripheral Buses:** Connect add-on peripherals to the core chipset (e.g., PCIe, USB, SATA).',
      },
      {
        label: 'd',
        prompt: 'Define the term computer peripheral. Discuss different types of printers with their merits and demerits.',
        answer:
          '**Computer Peripheral:** Any auxiliary input, output, or storage hardware unit that connects to a computer system to expand its capabilities.\n\n' +
          '**Printers Classification, Merits, and Demerits:**\n' +
          '1. **Impact Printers (e.g., Dot-Matrix Printer):**\n' +
          '   * *Merits:* Low running cost, highly durable ribbons, capable of printing multipart carbon duplicate forms.\n' +
          '   * *Demerits:* Noisy operation, low resolution (draft quality), slow printing speeds, limited color capability.\n' +
          '2. **Non-Impact Printers (e.g., Inkjet and Laser Printers):**\n' +
          '   * *Inkjet Merits:* High-quality photographic color reproduction, low initial purchase price, silent operation.\n' +
          '   * *Inkjet Demerits:* High cost per page, liquid ink cartridges can dry out if unused, smudge-sensitive on plain paper.\n' +
          '   * *Laser Merits:* Very fast page output (20–60+ PPM), sharp text clarity, low long-term cost per page, dry toner does not evaporate.\n' +
          '   * *Laser Demerits:* Higher upfront purchase cost, bulkier footprint, higher power consumption.',
      },
      {
        label: 'e',
        prompt: 'What is a hardware interface? Explain different types of ports in a computer system.',
        answer:
          '**Hardware Interface:** The physical connector, electronic wiring, and transmission protocol standard that facilitates data exchange between a computer and external devices.\n\n' +
          '**Major Computer Ports:**\n' +
          '1. **USB (Universal Serial Bus):** The universal industry standard supporting hot-swappable plug-and-play connections for mice, keyboards, drives, and phones.\n' +
          '2. **HDMI (High-Definition Multimedia Interface):** High-speed digital port transmitting uncompressed HD video and multi-channel audio over a single cable.\n' +
          '3. **DisplayPort (DP):** High-bandwidth digital video interface standard favored for high-refresh-rate PC gaming displays.\n' +
          '4. **RJ-45 Ethernet:** Connects twisted-pair copper network cables to Local Area Networks at 1 Gbps or 10 Gbps speeds.\n' +
          '5. **Legacy Serial (RS-232) & Parallel (LPT) Ports:** Historical ports for low-speed modems and older dot-matrix printers.',
      },
      {
        label: 'f',
        prompt: 'What is a computer device? Explain any five computer input and output devices.',
        answer:
          '**Computer Device:** Any hardware unit capable of interacting with a computer system to supply input data or present output results.\n\n' +
          '**Five Essential Devices:**\n' +
          '1. **Keyboard (Input):** Primary alphanumeric entry device converting keystrokes into ASCII/Unicode digital scan codes.\n' +
          '2. **Optical Mouse (Input):** Pointing device utilizing an optical sensor to track movement across a surface for GUI navigation.\n' +
          '3. **Flatbed Scanner (Input):** Converts physical photographs and documents into digital raster bitmap images using optical sensors.\n' +
          '4. **LED / LCD Monitor (Output):** Primary visual output display presenting dynamic graphical interfaces, text, and videos with high contrast.\n' +
          '5. **Laser Printer (Output):** High-speed non-impact printer utilizing electrostatic toner and laser beams to produce crisp paper documents.',
      },
    ],
  },

  // 4. Short notes (16 items a-p)
  {
    id: 'u01-sn-01',
    questionNumber: 5,
    category: 'short-notes',
    title: 'Short Notes on Core Computer Hardware Terms (All 16 Items a to p)',
    prompt: 'Write precise technical summary notes for each of the following 16 items:',
    subparts: [
      {
        label: 'a',
        prompt: 'Memory Stick',
        answer:
          '**Memory Stick:** A proprietary removable flash memory card format introduced by Sony in 1998, widely used in early digital cameras, camcorders, and handheld game consoles.',
      },
      {
        label: 'b',
        prompt: 'Trackball',
        answer:
          '**Trackball:** An upside-down mouse pointing device featuring a spherical ball held in a socket with optical sensors; the user rotates the exposed ball with fingers while the base remains stationary.',
      },
      {
        label: 'c',
        prompt: 'Microprocessor',
        answer:
          '**Microprocessor:** A complete Central Processing Unit integrated on a single silicon microchip die utilizing VLSI/ULSI fabrication, housing the ALU, Control Unit, and registers.',
      },
      {
        label: 'd',
        prompt: 'Cache Memory',
        answer:
          '**Cache Memory:** An ultra-fast semiconductor buffer built from Static RAM (SRAM) placed on or adjacent to the CPU core to store frequently used instructions and reduce RAM latency.',
      },
      {
        label: 'e',
        prompt: 'Light Pen',
        answer:
          '**Light Pen:** A light-sensitive wand used with a CRT monitor to draw graphics or select menu items directly by detecting the electron beam scan pass on the phosphor screen.',
      },
      {
        label: 'f',
        prompt: 'Scanner',
        answer:
          '**Scanner:** An optical input peripheral that captures photographic prints, posters, and paper documents and digitizes them into high-resolution computer raster images.',
      },
      {
        label: 'g',
        prompt: 'Joystick',
        answer:
          '**Joystick:** A specialized gaming and simulation input device consisting of a pivoting stick that reports its angle and direction to steer avatars, aircraft, or industrial cranes.',
      },
      {
        label: 'h',
        prompt: 'Laser Printer',
        answer:
          '**Laser Printer:** A high-speed, non-impact page printer that utilizes a laser beam to project electrostatic images onto a revolving drum, attracts dry toner, and fuses it onto paper with heat.',
      },
      {
        label: 'i',
        prompt: 'Touch Screen',
        answer:
          '**Touch Screen:** A dual input/output display panel capable of detecting the physical touch and gesture of fingers or styluses over its surface using capacitive or resistive sensing.',
      },
      {
        label: 'j',
        prompt: 'Digitizer (Graphics Tablet)',
        answer:
          '**Digitizer:** A high-precision input device featuring a flat electronic drawing tablet and pressure-sensitive stylus, allowing artists to sketch vector illustrations directly into computer software.',
      },
      {
        label: 'k',
        prompt: 'USB Port',
        answer:
          '**USB Port:** Universal Serial Bus interface providing hot-swappable, plug-and-play data transfers and electrical power distribution to peripherals across compact standardized cables.',
      },
      {
        label: 'l',
        prompt: 'Plotter',
        answer:
          '**Plotter:** A specialized vector output peripheral that uses automated drawing pens to produce large-format architectural blueprints, civil engineering diagrams, and circuit schematics.',
      },
      {
        label: 'm',
        prompt: 'Touchpad',
        answer:
          '**Touchpad:** A tactile sensor pad built into laptop palm rests that detects finger position and motion across its surface to translate finger gliding into cursor movement.',
      },
      {
        label: 'n',
        prompt: 'Pen Drive',
        answer:
          '**Pen Drive:** A compact, portable flash storage device containing solid-state NAND flash memory and an integrated USB connector, replacing legacy floppy and optical media.',
      },
      {
        label: 'o',
        prompt: 'Blu-Ray Disk (BD)',
        answer:
          '**Blu-Ray Disk:** A high-density optical disc format that uses a shorter-wavelength blue-violet laser (405 nm) to store 25 GB (single layer) or 50 GB (dual layer) of high-definition digital media.',
      },
      {
        label: 'p',
        prompt: 'Dot-Matrix Printer',
        answer:
          '**Dot-Matrix Printer:** A durable impact printer that drives a column of mechanical pins through an inked fabric ribbon to strike paper and form characters out of matrices of dots.',
      },
    ],
  },
];

export const COMPUTER_UNIT1_REVISION_CONCEPTS = [
  {
    title: 'Von Neumann Architecture Foundations',
    summary:
      'Modern general-purpose computers operate on the stored-program concept formulated by John von Neumann in 1945. Both programs (instructions) and data reside in a unified memory address space and are fetched sequentially over the system bus.',
    keyTakeaway: 'Sequential instruction fetching, single memory address space, distinct ALU, CU, and registers.',
  },
  {
    title: 'Memory Volatility and the Memory Hierarchy',
    summary:
      'Computer memory balances speed, capacity, and cost per bit. Registers and Cache (SRAM) are the fastest but volatile; RAM (DRAM) is volatile main memory; SSDs and HDDs provide non-volatile mass storage.',
    keyTakeaway: 'Speed order: Registers > L1 Cache > L2 Cache > L3 Cache > RAM > NVMe SSD > SATA SSD > HDD.',
  },
  {
    title: 'The System Bus Triad',
    summary:
      'System communication relies on three buses: Data Bus (bidirectional, carries data), Address Bus (unidirectional, determines total memory capacity $2^n$), and Control Bus (multidirectional, carries read/write and timing pulses).',
    keyTakeaway: 'Address bus width dictates memory limit ($2^n$ bytes); Data bus width dictates byte transfer throughput.',
  },
  {
    title: 'Impact vs Non-Impact Printers',
    summary:
      'Impact printers physically strike an inked ribbon onto paper (e.g. Dot-Matrix; slow, noisy, but support multipart carbon copies). Non-impact printers use toner, thermal, or inkjet mechanisms (silent, high-speed, high resolution).',
    keyTakeaway: 'Laser and inkjet printers offer superior quality and speed; dot-matrix printers remain essential for multipart receipts.',
  },
];
