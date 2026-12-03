import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const CSC114_UNIT4_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc114-u4-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc114',
    unitId: 'csit-2079-csc114-u4',
    unitNumber: 4,
    resourceType: 'notes',
    title: 'Unit 4 — Input and Output Devices: Complete Notes & Visual Guide',
    summary:
      'Comprehensive lecture notes for CSC114 Unit 4 covering the Input-Output Unit, Human and Source Data Entry Devices (OCR, OMR, MICR, Barcode/QR, Scanner), Output Devices (Monitors, Printers, Plotters, Audio), Legacy and Modern I/O Ports, and the Working of the I/O System.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## 1. Lesson Overview

**Course:** CSC114 — Introduction to Information Technology (Semester 1)  
**Unit 4:** Input and Output Devices (4 Lecture Hours)  
**Prescribed Syllabus Areas:** Introduction, Input-Output Unit, Input Devices, Human Data Entry Devices, Source Data Entry Devices, Output Devices, I/O Port, and Working of I/O System.

### Learning Objectives
After studying this unit, you will be able to:
- Explain the role of input and output devices in bridging users, physical environments, and the CPU.
- Describe the structure and functions of the **Input-Output (I/O) Unit** and its hardware interfaces.
- Classify input devices into **human data entry** and **source data entry** categories with clear working principles.
- Distinguish accurately between **OMR**, **OCR**, and **MICR** technologies and identify their real-world applications.
- Classify output devices into **soft-copy** (monitors, projectors, speakers) and **hard-copy** (impact/non-impact printers, plotters) devices.
- Compare **legacy** and **modern** I/O ports (Serial, Parallel, PS/2, VGA, USB, HDMI, DisplayPort, Ethernet, Audio, Thunderbolt).
- Explain how the **I/O system** operates across device drivers, device controllers, system buses, isolated/memory-mapped I/O, polling, interrupts, and **DMA**.

### Why This Unit Matters
A computer's processor and memory can only manipulate binary electrical signals. Without input devices to capture human instructions or physical measurements, and output devices to present results in readable, visual, printed, or audible forms, a computer system cannot interact with the world.

---

## 2. Introduction to Input and Output Devices

A computer system operates through a continuous cycle: **Input → Processing → Output** (supported by Storage).

- **Input Devices:** Peripheral hardware components that accept raw data, signals, or instructions from a user or external environment and convert them into binary form (\`0\`s and \`1\`s) that the CPU can process. Examples: keyboard, mouse, scanner, microphone, barcode reader.
- **Output Devices:** Peripheral hardware components that receive processed binary data from the computer and translate it into human-understandable form (text, graphics, sound, or printed pages). Examples: monitor, printer, plotter, speakers, projector.

### Data Input vs Information Output
| Basis | Data Input | Information Output |
|---|---|---|
| **Nature** | Raw, unorganized facts, keystrokes, signals, or commands | Processed, organized, meaningful results |
| **Direction** | Outside world → Computer memory/CPU | Computer memory/CPU → Outside world |
| **Format** | Converted from human/physical form into binary | Converted from binary into visual, audio, or printed form |
| **Everyday Example** | Typing marks of 50 students on a keyboard | Viewing the calculated percentage report on a monitor or printing it |

### Basic I/O Process in Everyday Computing
When you scan a grocery item at a supermarket checkout:
1. **Input:** A barcode reader shines light onto the barcode and converts the reflected pattern into a product ID number.
2. **Processing:** The CPU looks up the product ID in memory/database, retrieves the item name and price, and adds it to the bill total.
3. **Output:** The item and total appear on the cashier's **monitor** (soft copy), and a **thermal printer** prints the paper receipt (hard copy).

---

## 3. Input-Output (I/O) Unit

The **Input-Output (I/O) Unit** is the subsystem of a computer that manages all communication and data exchange between the internal system (CPU and main memory) and external peripheral devices.

![Computer Input-Output (I/O) Unit Architecture](/images/csit/csc114/unit4-io-architecture.svg)

### Purpose and Key Functions of the I/O Unit
1. **Data Acquisition:** Accepts data and instructions from external input devices.
2. **Signal Translation & Buffering:** Converts external electrical/optical/mechanical signals into CPU-compatible binary data (and vice versa), using temporary buffers to handle speed differences between fast CPUs and slower peripherals.
3. **Device Addressing & Selection:** Identifies which specific peripheral is sending or receiving data.
4. **Coordination & Timing:** Synchronizes data transfer with the CPU using control and status signals.
5. **Result Presentation:** Delivers processed results to output devices.

### Role of Input and Output Interfaces
Peripheral devices vary widely in speed, voltage, and data format (for example, a keyboard sends a few bytes per second, whereas an external SSD transfers gigabytes per second). An **I/O interface** sits between the peripheral and the system bus to:
- Match electrical signal levels and data formats (e.g., serial-to-parallel conversion).
- Provide status flags (such as *Ready*, *Busy*, or *Error*) so the CPU knows when a device can accept or supply data.

---

## 4. Input Devices: Classification & Human Data Entry Devices

Input devices are broadly divided into two classes based on how data is captured:
1. **Human Data Entry Devices:** Require a person to manually type, point, touch, draw, or speak to enter data.
2. **Source Data Entry Devices:** Capture data directly from source documents, printed codes, or physical scenes with minimal manual typing.

![Classification of Input Devices](/images/csit/csc114/unit4-input-classification.svg)

### Human vs Source Data Entry Devices
| Feature | Human Data Entry Devices | Source Data Entry Devices |
|---|---|---|
| **Data Entry Method** | Manual entry by a human operator | Direct capture from original documents or objects |
| **Speed & Volume** | Slower for large batches of repetitive data | Very fast for high-volume, standardized data |
| **Error Rate** | Prone to human typing or clicking errors | High accuracy when source media is clean |
| **Examples** | Keyboard, mouse, trackball, joystick, touchpad, touchscreen, light pen, graphic tablet | OMR, OCR, MICR, barcode/QR reader, scanner, digital camera |

---

### 4.1 Keyboard
A **keyboard** is the primary text and command input device, arranged as a grid of keys representing letters, digits, punctuation, and control functions.

#### Common Key Groups
- **Alphanumeric Keys:** \`A–Z\`, \`0–9\`.
- **Function Keys:** \`F1–F12\` for application-specific shortcuts.
- **Control / Modifier Keys:** \`Ctrl\`, \`Alt\`, \`Shift\`, \`Esc\`, \`Windows/Super\`.
- **Navigation Keys:** Arrow keys, \`Home\`, \`End\`, \`Page Up\`, \`Page Down\`.
- **Special Keys:** \`Enter\`, \`Spacebar\`, \`Backspace\`, \`Delete\`, \`Caps Lock\`, \`Tab\`.

#### Major Types of Keyboards
1. **Membrane Keyboard:** Uses thin, flexible plastic membrane layers with conductive traces separated by a spacer. Pressing a key pushes the top trace onto the bottom trace to close a circuit. *Characteristics:* Inexpensive, lightweight, quiet, spill-resistant, softer key feel.
2. **Mechanical Keyboard:** Uses an individual spring-loaded mechanical switch beneath every key. *Characteristics:* Distinct tactile/audible feedback, high durability, fast actuation, popular with programmers and gamers; heavier and louder.
3. **Ergonomic Keyboard:** Features a split, curved, or angled key layout that aligns with natural wrist and forearm posture. *Characteristics:* Reduces repetitive wrist strain during long typing sessions.

#### Working Principle (Key Press to Screen Display)
1. Pressing a key closes a switch in the keyboard's **row-and-column key matrix**.
2. The built-in **keyboard controller** scans the matrix, identifies the row and column, and generates a unique **scan code**.
3. The scan code travels to the computer over an interface such as **USB** (or wireless Bluetooth/RF).
4. The operating system's **keyboard driver** translates the scan code (combining it with active modifiers like \`Shift\` or \`Ctrl\`) into a character code (e.g., ASCII/Unicode) or command.
5. The active application receives the character and renders it on the monitor.

---

### 4.2 Pointing Devices

Pointing devices control a graphical cursor/pointer on the screen to select icons, menus, and objects.

#### A. Mouse
A handheld pointing device typically equipped with left/right buttons and a scroll wheel.
- **Mechanical Mouse (Legacy):** Uses a rubber-coated metal ball underneath that rolls as the mouse moves. Two internal perpendicular rollers (X and Y axes) spin slotted encoder wheels, generating electrical pulses proportional to movement. *Limitation:* Collects dust and requires frequent cleaning.
- **Optical Mouse (Modern Standard):** Uses an LED (or infrared laser) to illuminate the desk surface and a tiny optical sensor to capture thousands of micro-images per second. A Digital Signal Processor (DSP) compares successive frames to compute X/Y movement accurately with no moving tracking ball.
- **Optomechanical Mouse:** Uses a rolling ball whose internal rollers interrupt light beams (optical encoders) rather than mechanical contacts.

| Feature | Mechanical Mouse | Optical Mouse |
|---|---|---|
| **Tracking Mechanism** | Rotating ball and mechanical rollers | LED/laser light and optical image sensor |
| **Moving Parts** | Yes (ball and rollers) | No tracking ball or rollers |
| **Maintenance** | Requires regular cleaning of dust/lint | Virtually maintenance-free |
| **Precision** | Lower; slips on smooth surfaces | High; smooth and accurate tracking |

#### B. Trackball
A stationary pointing device with an exposed ball on top or side. The user rotates the ball with fingers or thumb while the housing stays fixed. *Advantage:* Requires minimal desk space and works well on uneven surfaces or specialized workstations.

#### C. Touchpad
A flat, touch-sensitive capacitive surface built into laptops. Sliding a finger moves the cursor; tapping or multi-finger gestures perform clicking, scrolling, and zooming.

#### D. Joystick
A vertical lever mounted on a base that pivots in multiple directions, with sensors (potentiometers or optical/Hall-effect sensors) reporting angle and direction. *Applications:* Video games, flight simulators, wheelchair/crane controllers, and robotics.

#### E. Light Pen
A light-sensitive wand pointed directly at a display. When the electron beam of a CRT screen sweeps past the pen tip, a photodiode detects the light pulse and the timing identifies the exact screen coordinate. *Limitation:* Designed for older CRT displays and largely replaced by touchscreens and styluses.

---

### 4.3 Touchscreen
A **touchscreen** is a dual-function device: it **outputs** visual information via a display panel and **inputs** user selections when touched by a finger or stylus.

#### Major Touchscreen Technologies
1. **Resistive:** Two thin conductive sheets separated by a micro-gap press together under finger/stylus pressure, changing voltage at the contact point. *Pros:* Works with gloves or any stylus; low cost. *Cons:* Lower clarity and single-touch only.
2. **Capacitive:** A transparent conductive layer (typically indium tin oxide) holds a uniform electrostatic field. Touching it with a conductive finger draws a tiny charge, altering capacitance at that coordinate. *Pros:* High clarity, multi-touch support, responsive (used in smartphones and tablets). *Cons:* Does not work with ordinary non-conductive gloves.
3. **Infrared (IR):** Emitter/receiver pairs around the bezel form an invisible IR grid; a touch interrupts specific X and Y beams. *Pros:* Durable, scales to large kiosks and interactive whiteboards.
4. **Surface Acoustic Wave (SAW):** Ultrasonic waves travel across the glass surface; a finger absorbs part of the wave energy, revealing the touch location. *Pros:* High optical clarity.
5. **Optical Imaging:** Edge-mounted cameras/sensors triangulate the shadow or reflection of a touching object.

*Applications:* Smartphones, tablets, ATMs, ticketing kiosks, hospital monitors, restaurant POS terminals.

---

### 4.4 Graphic (Digitizing) Tablet & Microphone
- **Graphic / Digitizing Tablet:** A flat pressure-sensitive pad paired with an electronic **stylus**. Moving or tilting the stylus transmits precise X/Y coordinates and pressure levels to the computer. *Applications:* Digital illustration, CAD drafting, animation, and signature capture.
- **Microphone:** Converts acoustic sound waves into analog electrical signals (via a diaphragm and coil/capacitor), which a sound card's Analog-to-Digital Converter (ADC) digitizes into audio data. *Applications:* Voice calls, podcasting, audio recording, and speech recognition.

---

## 5. Source Data Entry Devices

Source data entry devices capture data directly from paper forms, printed symbols, or physical scenes, eliminating manual re-typing.

### 5.1 OMR, OCR, and MICR

Students frequently confuse **OMR**, **OCR**, and **MICR**. While all three read paper documents, they detect completely different physical properties.

![Comparing OMR, OCR, and MICR](/images/csit/csc114/unit4-ocr-omr-micr.svg)

#### A. Optical Mark Recognition (OMR)
- **Definition:** A technology that detects the presence or absence of dark pencil or pen marks in pre-defined positions (bubbles or boxes) on a specialized form.
- **Working Principle:** Light shines onto the form; dark filled bubbles reflect significantly less light than blank paper, allowing optical sensors to record which choices were marked.
- **Applications:** Multiple-choice examination answer sheets, census/survey forms, lottery slips, and ballots.
- **Advantages:** Extremely fast (thousands of sheets per hour) and highly accurate for fixed-choice forms.
- **Limitations:** Cannot read text or numbers; requires precisely aligned, undamaged forms.

#### B. Optical Character Recognition (OCR)
- **Definition:** A technology that captures images of printed, typed, or handwritten text and converts the character shapes into editable, machine-readable digital text (ASCII/Unicode).
- **Working Principle:** A scanner or camera captures a raster image of the page. OCR software segments lines and characters, analyzes geometric features or neural-network patterns, and maps each glyph to its corresponding character code.
- **Applications:** Digitizing books and archives, extracting data from invoices/receipts, reading license plates, and converting scanned PDFs into searchable text.
- **Advantages:** Turns static paper into searchable, editable text; reduces manual data entry.
- **Limitations:** Accuracy drops on messy handwriting, poor print quality, or complex layouts.

#### C. Magnetic Ink Character Recognition (MICR)
- **Definition:** A technology that reads characters printed with special iron-oxide **magnetic ink** using standardized fonts (such as E-13B or CMC-7).
- **Working Principle:** As a document passes through an MICR reader, a magnetizing unit energizes the iron-oxide particles in the ink, and a magnetic read head senses the unique magnetic waveform of each character.
- **Applications:** Bank cheques (reading cheque number, bank routing code, and account number).
- **Why Banks Prefer MICR:**
  1. **Tamper & Smudge Resistance:** Ordinary ink stamps, folds, or pen marks over the MICR line do not interfere with magnetic sensing.
  2. **High Speed & Accuracy:** Enables automated high-speed sorting and clearing of thousands of cheques.
  3. **Standardization:** Uniform magnetic fonts minimize misreads.

#### Comparison: OMR vs OCR vs MICR
| Basis | OMR | OCR | MICR |
|---|---|---|---|
| **Full Form** | Optical Mark Recognition | Optical Character Recognition | Magnetic Ink Character Recognition |
| **What It Reads** | Presence of dark marks/bubbles | Printed or handwritten text characters | Characters printed in magnetic ink |
| **Sensing Method** | Reflected light intensity | Optical image + pattern matching | Magnetic field detection |
| **Special Ink Needed?** | No (ordinary pencil/pen) | No (ordinary print/writing) | Yes (iron-oxide magnetic ink) |
| **Primary Use** | MCQ exam sheets, surveys | Document digitization, invoices | Bank cheque processing |

---

### 5.2 Barcode Reader, QR Code Reader & Scanner

![Working Principle of Optical Scanning](/images/csit/csc114/unit4-barcode-scanner.svg)

#### Barcode Reader (1D) & QR Code Reader (2D)
- **Barcode Reader:** Shines a laser or LED beam across parallel black bars and white spaces. White spaces reflect light strongly while black bars absorb it; a photodiode converts the reflected pattern into binary pulses decoded into a product ID. *Applications:* Supermarkets, libraries, courier tracking, inventory.
- **QR (Quick Response) Code Reader *(Contemporary Example)*:** Uses a 2D camera sensor to capture a square matrix of black and white modules. Because data is encoded both horizontally and vertically (with built-in error correction), QR codes store URLs, payment details, and Wi-Fi credentials.

#### Scanner
Converts physical documents, photographs, or certificates into digital raster images.
- **Working Principle:** A bright light illuminates the document; mirrors and lenses direct reflected light onto a **CCD** (Charge-Coupled Device) or **CIS** (Contact Image Sensor) array, which outputs analog voltages converted by an ADC into digital pixel values.
- **Types:** *Flatbed Scanner* (document rests on glass; high quality), *Handheld Scanner* (moved manually; portable), and *Sheet-Fed Scanner* (pages feed automatically for bulk office scanning).

---

### 5.3 Digital Camera & Speech Recognition
- **Digital Camera:** Focuses light through a lens onto an electronic image sensor (**CMOS** or **CCD**) instead of photographic film. Each photosite measures light intensity and color, producing digital image/video files stored in flash memory.
- **Speech Recognition Systems *(Supplementary/Contemporary)*:** Combine a microphone with acoustic and language-model software to transcribe spoken words into text or execute voice commands (e.g., dictation tools and voice assistants).

---

## 6. Output Devices

Output devices present processed information from the computer in **soft-copy** (temporary electronic display/audio) or **hard-copy** (permanent physical print) form.

![Classification of Output Devices and Printers](/images/csit/csc114/unit4-printer-classification.svg)

### Soft Copy vs Hard Copy Output
| Feature | Soft Copy | Hard Copy |
|---|---|---|
| **Form** | Electronic (visual on screen or audio) | Physical (printed on paper or media) |
| **Permanence** | Temporary; disappears when power is off | Permanent; can be stored and carried physically |
| **Modifiability** | Easy to edit, zoom, or delete | Cannot be directly edited once printed |
| **Examples** | Monitor, projector, speakers, headphones | Printer, plotter |

---

### 6.1 Visual Output Devices: Monitors & Projectors

A **monitor** (also called a **Visual Display Unit, VDU**) displays text, graphics, and video.

#### Display Technologies
1. **CRT (Cathode Ray Tube — Legacy):** Fires an electron beam from an electron gun onto a phosphor-coated glass screen, causing phosphor dots to glow. *Characteristics:* Bulky, heavy, high power consumption, emits heat and flicker; largely obsolete.
2. **LCD (Liquid Crystal Display):** Uses liquid crystal molecules sandwiched between polarizing filters to block or pass light from a backlight. Traditional LCDs used **CCFL** (Cold Cathode Fluorescent Lamp) backlights. *Characteristics:* Thin, lightweight, low power, minimal flicker.
3. **LED Monitor (LED-backlit LCD):** Technically an **LCD panel that uses Light Emitting Diodes (LEDs)** for backlighting instead of fluorescent tubes. *Characteristics:* Thinner profile, higher contrast, better energy efficiency, and longer lifespan than CCFL LCDs.
4. **OLED *(Modern Reference)*:** Organic LEDs emit their own light per pixel without a separate backlight, enabling true blacks and flexible screens.

| Basis | CRT | Traditional LCD (CCFL) | LED Monitor (LED-backlit LCD) |
|---|---|---|---|
| **Technology** | Electron beam + phosphor screen | Liquid crystals + fluorescent backlight | Liquid crystals + LED backlight |
| **Size & Weight** | Bulky and heavy | Thin and lightweight | Ultra-thin and lightweight |
| **Power & Heat** | High power, high heat | Low power, low heat | Lowest power among the three |

#### Key Monitor Characteristics
- **Pixel:** The smallest addressable picture element on a display screen.
- **Resolution:** Total number of pixels arranged horizontally × vertically (e.g., \`1920 × 1080\` Full HD). Higher resolution yields sharper detail.
- **Refresh Rate:** How many times per second the display redraws its image, measured in **Hertz (Hz)** (e.g., \`60 Hz\`, \`144 Hz\`). Higher refresh rates produce smoother motion.
- **Screen Size:** Diagonal distance from one corner of the visible screen to the opposite corner (e.g., \`24 inches\`).
- **Aspect Ratio:** Proportional relationship between width and height (e.g., \`16:9\` widescreen).
- **Dot Pitch:** Physical distance (in millimetres) between adjacent phosphor dots or subpixels of the same color. Smaller dot pitch produces a crisper image.

#### Multimedia Projector
Projects computer display output onto a large wall or screen using LCD or DLP (Digital Light Processing) optics—essential for classrooms, seminars, and presentations.

---

### 6.2 Audio Output Devices
- **Speakers:** Convert electrical audio signals into audible sound waves via an electromagnet and vibrating cone.
- **Headphones & Earphones:** Miniature speakers worn over or inside the ears for private listening.
- **Sound Card:** An integrated or expansion audio interface containing a **DAC (Digital-to-Analog Converter)** to drive speakers and an **ADC** for microphone input.

---

### 6.3 Printers

A **printer** produces hard-copy output on paper. Printers are classified into **Impact** and **Non-Impact** printers.

#### A. Impact Printers
Create characters by physically striking an inked ribbon against paper.
1. **Dot Matrix Printer:** Uses a print head with a vertical column of tiny metal pins (e.g., 9-pin or 24-pin) that strike an ink ribbon to form dot patterns. *Pros:* Very low running cost, durable, can print **multi-part carbon copies**. *Cons:* Noisy, slow, lower print quality.
2. **Daisy Wheel Printer:** Uses a rotating petal-like wheel with pre-formed characters on the tips; a hammer strikes the selected petal against the ribbon. *Pros:* Crisp letter-quality text. *Cons:* Very slow, noisy, cannot print graphics.
3. **Line Printer:** High-speed impact printer (drum or chain) that prints an entire line at once for bulk transaction logs.

#### B. Non-Impact Printers
Form images without any physical contact between a print head and an inked ribbon.
1. **Inkjet Printer:** Propels microscopic droplets of liquid ink from tiny nozzles onto paper (via thermal bubble or piezoelectric crystals). *Pros:* Excellent color and photo quality, affordable purchase price. *Cons:* Costly ink cartridges, slower than laser for bulk text, ink can smudge.
2. **Laser Printer:** Uses a laser beam, a photosensitive drum, dry **toner** powder, and heated fuser rollers (electrophotography). *Pros:* Very fast, razor-sharp text, low cost per page for high volumes. *Cons:* Higher upfront cost.
3. **Thermal Printer:** Uses an array of tiny heating elements to darken **heat-sensitive paper** (direct thermal) or transfer wax/resin from a ribbon (thermal transfer). *Pros:* Quiet, compact, fast, no liquid ink. *Cons:* Direct thermal receipts fade over time. *Applications:* ATM slips, supermarket bills, shipping labels.

![Laser Printer: Six-Step Electrophotographic Process](/images/csit/csc114/unit4-laser-printer.svg)

#### Six Steps of Laser Printing
1. **Charging:** A charging roller applies a uniform negative electrostatic charge to the photosensitive drum.
2. **Exposing:** A laser beam scans the drum, neutralizing the charge where text/images should appear.
3. **Developing:** Charged **toner** powder clings to the exposed image pattern on the drum.
4. **Transferring:** Paper passes under the drum and receives the toner via an opposite electrical charge.
5. **Fusing:** Heated pressure rollers (**fuser**) melt and bond the toner permanently into the paper fibers.
6. **Cleaning:** A wiper blade clears leftover toner so the drum is ready for the next page.

#### Impact vs Non-Impact Printers
| Basis | Impact Printer | Non-Impact Printer |
|---|---|---|
| **Mechanism** | Physically strikes an inked ribbon against paper | Sprays ink, fuses toner with heat, or uses thermal paper |
| **Noise Level** | Loud | Quiet |
| **Speed & Quality** | Generally slower, lower graphics quality | Faster, high resolution (measured in **DPI**) |
| **Carbon Copies** | Yes (supports multi-part carbon forms) | No |
| **Examples** | Dot Matrix, Daisy Wheel, Line Printer | Inkjet, Laser, Thermal |

*Note on Printer Quality:* Measured primarily in **DPI (Dots Per Inch)**—more dots per inch yield finer detail and smoother curves.

---

### 6.4 Plotters

A **plotter** is a specialized hard-copy output device engineered for large-format, high-precision vector graphics such as architectural blueprints, CAD drawings, and geographical maps.

![Plotter Mechanisms: Flatbed vs Drum Plotter](/images/csit/csc114/unit4-plotters.svg)

- **Flatbed Plotter:** Paper lies stationary on a flat table while a carriage moves the pen/head across both X and Y axes. Best for fixed-size, ultra-precise engineering sheets.
- **Drum Plotter:** Paper wraps around a rotating cylindrical drum (providing Y-axis motion) while the pen moves along a horizontal track (X-axis). Ideal for continuous, very long maps or banners.
- **Plotter vs Printer:** Ordinary printers are optimized for standard-size text and raster pages, whereas plotters excel at large-scale, high-precision technical line drawings (modern large-format plotters often use wide-format inkjet heads).

---

## 7. I/O Ports

An **I/O port** is a physical or logical interface socket that connects external peripheral devices to a computer's internal bus so data, power, and control signals can be exchanged.

- **Port vs Connector vs Interface:** The **port** is the socket on the computer chassis, the **connector** is the plug at the end of a cable, and the **communication interface/protocol** (e.g., USB 3.2, HDMI 2.1) defines the electrical and data rules.

![Common Computer I/O Ports: Legacy vs Modern Interfaces](/images/csit/csc114/unit4-io-ports.svg)

### Legacy Interfaces (Found Mainly on Older Systems or Specialized Hardware)
1. **Serial Port (COM / RS-232):** Transfers data **one bit at a time** over a 9-pin or 25-pin connector. Used for legacy modems, routers, and industrial instruments.
2. **Parallel Port (LPT):** Transfers **multiple bits simultaneously** (typically 8 bits at a time) over a 25-pin connector. Used for older printers and scanners; limited to short cables due to signal skew.
3. **PS/2 Port:** 6-pin round mini-DIN connector (purple for keyboard, green for mouse). Does not support hot-swapping.
4. **VGA (Video Graphics Array):** 15-pin analog video connector; largely superseded by digital video ports.
5. **FireWire (IEEE 1394) & SCSI:** Legacy high-speed interfaces formerly used for digital camcorders (FireWire) and enterprise hard disks/tape drives (SCSI).

### Modern Standard Interfaces
1. **USB (Universal Serial Bus):** The universal standard for connecting peripherals (keyboards, mice, flash drives, printers, webcams). Supports **Plug-and-Play**, **hot-swapping** (connecting/disconnecting without restarting the computer), and electrical power delivery. Available in Type-A, Type-B, and reversible **USB-C**.
2. **HDMI (High-Definition Multimedia Interface):** Carries uncompressed digital high-definition **video and multi-channel audio** over a single cable to monitors, TVs, and projectors.
3. **DisplayPort:** High-bandwidth digital display interface common on desktop graphics cards and professional monitors (supports high refresh rates and daisy-chaining).
4. **Ethernet Port (RJ-45):** Connects a computer to a wired Local Area Network (LAN) for reliable, low-latency internet and network communication.
5. **Audio Ports (3.5 mm Jacks):** Analog jacks for headphones/speakers (green), microphone (pink), and line-in (blue).
6. **Thunderbolt:** High-speed interface (using the USB-C connector in modern versions) that multiplexes PCIe data, DisplayPort video, and power over a single cable. *(Note: Every Thunderbolt 3/4 port uses USB-C, but not every USB-C port supports Thunderbolt.)*

> **Important Distinction:** A **PCI / PCIe (Peripheral Component Interconnect Express)** slot is an *internal* motherboard expansion slot (for graphics cards, sound cards, or network cards), **not** an external I/O port.

---

## 8. Working of the I/O System

The I/O system combines **hardware** (devices, ports, buses, controllers, DMA) and **software** (operating system and device drivers) to move data reliably between peripherals and memory.

![Working of the Computer I/O System](/images/csit/csc114/unit4-io-system-working.svg)

### Core Components
1. **Device Controller (Hardware):** An electronic circuit board or chip on the motherboard/card that directly operates the peripheral hardware. It contains **Data**, **Control**, and **Status** registers plus a small data buffer.
2. **Device Driver (Software):** A specialized OS software module that understands a specific controller's registers and translates generic OS requests (like "print page") into hardware commands.
3. **System Bus:** Shared electrical pathways (Data Bus, Address Bus, Control Bus) connecting CPU, RAM, and I/O controllers.

### Step-by-Step I/O Execution
1. An **application** requests an operation (e.g., saving a file or printing).
2. The **operating system** validates the request and passes it to the appropriate **device driver**.
3. The **device driver** writes commands to the **device controller's** control register via the system bus.
4. The **device controller** activates the physical **I/O device** and buffers incoming/outgoing data.
5. Upon completion (or error), the controller updates its status register / raises an interrupt, and the OS returns control to the application.

---

### I/O Addressing Methods *(CPU-to-Controller Communication)*
- **Special Instruction I/O (Isolated / Port-Mapped I/O):** Uses a separate address space for I/O ports. The CPU executes dedicated instructions such as \`IN\` and \`OUT\` to read/write device registers without consuming RAM address space.
- **Memory-Mapped I/O:** Assigns device controller registers addresses inside the **main memory address space**. The CPU uses standard memory load/store instructions to communicate with devices, simplifying instruction sets.

---

### I/O Data Transfer & Synchronization Modes
1. **Polling (Programmed I/O):** The CPU sends a command and repeatedly loops, checking the controller's status register until the device is ready. *Drawback:* Wastes CPU cycles waiting on slow devices.
2. **Interrupt-Driven I/O:** The CPU initiates the I/O request and immediately switches to other useful work. When the device is ready, its controller sends an **interrupt signal** to the CPU, which pauses briefly to run an **Interrupt Service Routine (ISR)** and then resumes its task. *Benefit:* Much higher CPU utilization.
3. **Direct Memory Access (DMA) *(High-Speed Block Transfer)*:** For large data blocks (e.g., disk or video transfers), moving every byte through the CPU is inefficient. The CPU configures a **DMA controller** with the memory address, transfer direction, and byte count. The DMA controller takes temporary control of the system bus, transfers data **directly between the I/O device and RAM**, and sends a single interrupt to the CPU once finished.

| Method | Who Moves Each Data Byte? | How CPU Knows Device Is Ready | Best Use Case |
|---|---|---|---|
| **Polling (Programmed I/O)** | CPU | CPU repeatedly checks status register | Very simple, fast embedded controllers |
| **Interrupt-Driven I/O** | CPU (inside ISR) | Device sends hardware interrupt | Keyboards, mice, asynchronous low-to-medium I/O |
| **Direct Memory Access (DMA)** | **DMA Controller** (bypasses CPU) | DMA sends one interrupt when block finishes | Disk drives, audio/video streaming, network cards |`,
  },
  {
    id: 'csit-2079-csc114-u4-solved',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc114',
    unitId: 'csit-2079-csc114-u4',
    unitNumber: 4,
    resourceType: 'solved_questions',
    title: 'Unit 4 — Solved Exercises & Examination Questions',
    summary:
      'Complete, exam-ready solutions for all Unit 4 theoretical, comparison, diagram-based, and application questions.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content:
      'All Unit 4 questions—covering the I/O unit, human and source data entry devices, output devices, printers, plotters, I/O ports, and I/O system operation—are solved below with clear headings, comparison tables, and diagrams.',
    questions: [
      {
        question:
          'What is an input-output unit? Classify input devices into human data entry and source data entry devices, with examples.',
        answer: `An **Input-Output (I/O) Unit** is the part of a computer system that manages communication between the computer (CPU and memory) and the outside world. It consists of input devices, output devices, and the interfaces/controllers needed to transfer data along the basic cycle: **Input → Processing → Output**.

![Classification of Input Devices](/images/csit/csc114/unit4-input-classification.svg)

### Classification of Input Devices

**1. Human Data Entry Devices**  
Devices through which a user manually enters data, commands, or selections:
- **Keyboard:** Enters text, numbers, and commands.
- **Mouse / Touchpad / Trackball:** Controls the screen pointer and selects objects.
- **Joystick:** Controls directional movement in games and simulators.
- **Touchscreen:** Accepts direct touch input on a display.
- **Light Pen / Graphic Tablet:** Enters screen selections or freehand drawings.
- **Microphone:** Enters voice and audio signals.

**2. Source Data Entry Devices**  
Devices that capture data directly from original documents, codes, or physical sources without manual typing:
- **OMR (Optical Mark Recognition):** Reads shaded bubbles on exam sheets and surveys.
- **OCR (Optical Character Recognition):** Converts printed/handwritten text images into editable text.
- **MICR (Magnetic Ink Character Recognition):** Reads magnetic ink characters on bank cheques.
- **Barcode / QR Code Reader:** Decodes product and digital codes optically.
- **Scanner & Digital Camera:** Captures documents and photographs into digital form.

| Human Data Entry | Source Data Entry |
|---|---|
| Data is entered manually by a person | Data is captured directly from its source |
| Requires higher manual effort | Requires minimal manual effort |
| Slower for large batches | Fast and accurate for high-volume capture |
| Examples: Keyboard, mouse | Examples: OMR, OCR, MICR, barcode reader |`,
      },
      {
        question:
          'Explain the keyboard, its types (membrane, mechanical, and ergonomic), and its working principle from pressing a key to displaying the character.',
        answer: `A **keyboard** is a primary human data entry device containing alphanumeric, punctuation, function (\`F1–F12\`), control (\`Ctrl\`, \`Alt\`), navigation, and special keys used to enter text and commands.

### Types of Keyboards
1. **Membrane Keyboard:** Uses thin, flexible membrane layers with conductive traces separated by a spacer. Pressing a key pushes the layers together to complete a circuit. It is quiet, lightweight, and inexpensive.
2. **Mechanical Keyboard:** Uses an individual mechanical switch beneath each key. It offers clear tactile feedback, high durability, and fast response, making it popular among programmers and gamers.
3. **Ergonomic Keyboard:** Uses a split, curved, or angled layout to keep hands and wrists in a natural posture, reducing strain during extended typing.

### Working Principle (Key Press to Display)
1. Pressing a key closes an electrical contact inside the keyboard's **row-and-column key matrix**.
2. The internal **keyboard controller** scans the matrix, identifies the pressed key, and generates a unique **scan code**.
3. The scan code is sent to the computer over an interface such as **USB** or wireless Bluetooth.
4. The operating system's **keyboard driver** interprets the scan code along with modifier keys (\`Shift\`, \`Ctrl\`, \`Caps Lock\`) to produce the corresponding character code.
5. The active application receives the character and displays it on the monitor.`,
      },
      {
        question:
          'Explain pointing devices: mouse, trackball, joystick, touchpad, and light pen. Describe the working of any three.',
        answer: `**Pointing devices** are human data entry devices used to move a cursor on a display screen and select or manipulate graphical objects.

- **Mouse:** Handheld device with buttons and a scroll wheel used for clicking, double-clicking, dragging, and scrolling.
- **Trackball:** Stationary device with an exposed ball rotated by fingers or thumb to move the cursor; saves desk space.
- **Joystick:** Pivoting lever used to control movement in games, flight simulators, and robotics.
- **Touchpad:** Flat touch-sensitive pad on laptops where finger movement steers the cursor and tapping clicks.
- **Light Pen:** Light-sensitive pen used to point directly at objects on compatible CRT displays.

### Working of Three Pointing Devices
1. **Mouse (Optical):** An LED illuminates the surface beneath the mouse, an optical sensor captures rapid successive images, and a processor compares those frames to calculate X/Y movement and move the cursor.
2. **Trackball:** Rotating the exposed ball spins internal sensors/rollers along horizontal and vertical axes, converting the rotation into electrical signals sent to the computer.
3. **Joystick:** Moving the lever tilts internal sensors (potentiometers or optical/magnetic sensors), which measure direction and angle and transmit corresponding movement signals to the system.`,
      },
      {
        question: 'Explain the working of a mechanical mouse and an optical mouse, and compare them.',
        answer: `### 1. Mechanical Mouse
A mechanical mouse tracks movement using a rubber-coated ball on its underside:
1. Moving the mouse across a desk rotates the internal ball.
2. The ball turns two perpendicular internal rollers (one for horizontal X-axis, one for vertical Y-axis).
3. Slotted encoder wheels convert roller rotation into electrical pulses.
4. These pulses are sent to the computer to move the pointer.

### 2. Optical Mouse
An optical mouse tracks movement optically with no rolling ball:
1. An LED or laser illuminates the surface beneath the mouse.
2. A tiny optical sensor captures thousands of surface images per second.
3. A Digital Signal Processor (DSP) compares consecutive images to compute direction and distance.
4. Movement coordinates are transmitted to the computer.

### Comparison
| Mechanical Mouse | Optical Mouse |
|---|---|
| Uses a rotating tracking ball and rollers | Uses light (LED/laser) and an optical sensor |
| Contains moving mechanical parts | No moving tracking ball |
| Collects dust and needs regular cleaning | Requires minimal maintenance |
| Lower tracking precision | Higher precision and smoother tracking |`,
      },
      {
        question:
          'What is a touch screen? Name the technologies used to detect touch and explain where touch screens are used.',
        answer: `A **touch screen** is a display-integrated device that serves as both an **output device** (showing graphics and text) and an **input device** (accepting selections when touched by a finger or stylus).

### Technologies Used to Detect Touch
1. **Resistive:** Two flexible conductive layers separated by a tiny gap press together under touch pressure, registering the contact coordinate. Works with gloves or any stylus.
2. **Capacitive:** A conductive layer holds an electrostatic field; touching with a bare finger alters capacitance at that point. Supports multi-touch and high clarity (standard in smartphones).
3. **Infrared (IR):** Infrared beams across the screen edges are interrupted by a finger, identifying X/Y coordinates.
4. **Surface Acoustic Wave (SAW):** Ultrasonic sound waves travel across the glass; a touch absorbs wave energy at the contact point.
5. **Optical:** Edge sensors/cameras detect the shadow or reflection of a finger touching the screen.

### Applications
- Smartphones and tablets
- Bank ATMs and self-service kiosks
- Ticket vending machines and airport check-in counters
- Hospital patient monitors and point-of-sale (POS) terminals`,
      },
      {
        question:
          'Discuss the source data entry devices with examples: (i) OMR, (ii) OCR, (iii) MICR, (iv) Barcode Reader. Why is MICR widely used in banks?',
        answer: `**Source data entry devices** capture data directly from original documents or physical codes and convert it into machine-readable form without manual typing.

![Comparing OMR, OCR, and MICR](/images/csit/csc114/unit4-ocr-omr-micr.svg)

1. **OMR (Optical Mark Recognition):** Scans pre-printed forms with light to detect dark pencil/pen marks in bubbles or boxes (dark marks reflect less light). *Uses:* MCQ exam sheets, surveys, voting ballots.
2. **OCR (Optical Character Recognition):** Captures an image of printed or handwritten text and uses character-recognition algorithms to convert shapes into editable digital text. *Uses:* Digitizing books, invoices, and scanned PDFs.
3. **MICR (Magnetic Ink Character Recognition):** Magnetizes and reads characters printed in special iron-oxide magnetic ink using standardized fonts. *Uses:* Bank cheques (routing, account, and cheque numbers).
4. **Barcode Reader:** Directs light onto black-and-white bars; white spaces reflect light while black bars absorb it, and a sensor decodes the pattern into product data. *Uses:* Supermarkets, libraries, inventory, and couriers.

### Why MICR Is Widely Used in Banks
- **High Speed:** Processes thousands of cheques rapidly for automated clearing.
- **Smudge Resistance:** Magnetic ink characters remain readable even if stamped, folded, or partially overwritten with ordinary ink.
- **High Accuracy & Security:** Standardized magnetic fonts reduce fraud and manual entry errors.`,
      },
      {
        question:
          'Explain how a scanner works. Briefly describe a graphic tablet, a digital camera, and a microphone.',
        answer: `### Working Principle of a Scanner
1. A document or photograph is placed on the scanner glass (flatbed) or fed through rollers (sheet-fed).
2. A bright light source illuminates the document line by line.
3. Reflected light passes through mirrors/lenses onto an image sensor (**CCD** or **CIS**).
4. The sensor converts light intensity into analog electrical signals, which an **ADC** converts into digital pixel data saved as an image file.

### Brief Descriptions
- **Graphic (Digitizing) Tablet:** An electronic pad paired with a **stylus** that records hand-drawn strokes, coordinates, and pressure for digital art, CAD, animation, and signatures.
- **Digital Camera:** Focuses light through a lens onto an electronic sensor (**CMOS** or **CCD**) instead of film, converting scenes into digital photos and videos stored in memory.
- **Microphone:** Converts sound waves into electrical signals and digital audio data via an ADC for voice calls, recording, and speech recognition.`,
      },
      {
        question:
          'Define hard copy and soft copy output devices. List any six human data entry devices.',
        answer: `### Hard Copy vs Soft Copy
- **Hard Copy Output:** Permanent, physical output produced on paper or other tangible media (e.g., **Printer**, **Plotter**).
- **Soft Copy Output:** Temporary, electronic output displayed on a screen or played as audio (e.g., **Monitor**, **Projector**, **Speakers**, **Headphones**).

| Hard Copy | Soft Copy |
|---|---|
| Physical and permanent | Electronic and temporary |
| Can be touched and carried physically | Viewed or heard via electronic devices |
| Examples: Printer, plotter | Examples: Monitor, projector, speakers |

### Six Human Data Entry Devices
1. Keyboard
2. Mouse
3. Trackball
4. Joystick
5. Touchscreen
6. Touchpad *(also: Light pen, Graphic tablet, Microphone)*`,
      },
      {
        question:
          'Compare CRT, LCD, and LED monitors. Define resolution, refresh rate, and dot pitch. What are sound output devices?',
        answer: `A **monitor** (Visual Display Unit / VDU) is a soft-copy output device that displays text, graphics, and video.

### Comparison of CRT, LCD, and LED Monitors
| Feature | CRT | LCD (CCFL-backlit) | LED (LED-backlit LCD) |
|---|---|---|---|
| **Technology** | Electron beam striking phosphor screen | Liquid crystals + fluorescent backlight | Liquid crystals + LED backlight |
| **Form Factor** | Bulky and heavy | Thin and lightweight | Ultra-thin and lightweight |
| **Power & Heat** | High power, high heat | Low power, low heat | Most energy-efficient |

*Important:* An **LED monitor** is technically a type of **LCD monitor** that uses LEDs instead of fluorescent lamps for backlighting.

### Monitor Characteristics
- **Resolution:** Total horizontal × vertical pixels on a screen (e.g., \`1920 × 1080\`). Higher resolution produces sharper visuals.
- **Refresh Rate:** Number of times per second the screen updates its image, measured in **Hertz (Hz)** (e.g., \`60 Hz\`, \`120 Hz\`).
- **Dot Pitch:** Distance (in mm) between adjacent dots of the same color; smaller dot pitch yields crisper images.

### Sound Output Devices
Hardware components that convert digital audio signals into audible sound waves: **speakers**, **headphones**, **earphones**, and external sound systems, driven by a **sound card** (with a Digital-to-Analog Converter).`,
      },
      {
        question:
          'Discuss different types of printers with examples (dot matrix, daisy wheel, inkjet, laser, thermal). Differentiate between impact and non-impact printers.',
        answer: `A **printer** is a hard-copy output device classified into **Impact** and **Non-Impact** printers.

![Classification of Output Devices and Printers](/images/csit/csc114/unit4-printer-classification.svg)

### Impact Printers (Strike an Ink Ribbon)
1. **Dot Matrix Printer:** Tiny pins strike an ink ribbon to form characters from dots. Low cost and supports **carbon copies**, but noisy with lower graphics quality.
2. **Daisy Wheel Printer:** A rotating wheel with molded characters is struck by a hammer against a ribbon. Produces crisp letter-quality text, but is slow, noisy, and cannot print graphics.

### Non-Impact Printers (No Ribbon Strike)
1. **Inkjet Printer:** Sprays microscopic liquid ink droplets onto paper. Great for color photos and affordable upfront, though ink cartridges are costly.
2. **Laser Printer:** Uses a laser beam, photosensitive drum, dry toner, and heated fuser rollers. Very fast with sharp text and low cost per page.
3. **Thermal Printer:** Uses heat on heat-sensitive paper (or thermal ribbon) to print quietly and quickly—widely used for ATM receipts, supermarket bills, and shipping labels.

### Impact vs Non-Impact Printers
| Impact Printer | Non-Impact Printer |
|---|---|
| Physically strikes an inked ribbon against paper | Prints without striking a ribbon |
| Noisy operation | Quiet operation |
| Slower, lower graphics quality | Faster, higher resolution (DPI) |
| Can print carbon copies | Cannot print carbon copies in one pass |
| Examples: Dot matrix, daisy wheel | Examples: Inkjet, laser, thermal |`,
      },
      {
        question: 'Explain the working of a laser printer.',
        answer: `A **laser printer** is a non-impact printer that uses **electrophotography** (electrostatic printing) with dry toner powder.

![Laser Printer: Six-Step Electrophotographic Process](/images/csit/csc114/unit4-laser-printer.svg)

### Six-Step Working Process
1. **Charging:** A charging roller applies a uniform negative charge across the photosensitive drum.
2. **Exposing:** A laser beam scans the drum, discharging areas corresponding to the page image to form an electrostatic latent image.
3. **Developing:** Charged **toner** powder is attracted to the exposed image areas on the drum.
4. **Transferring:** Paper passes the drum and an opposite charge pulls the toner onto the paper.
5. **Fusing:** Heated pressure rollers (**fuser**) melt and permanently bond the toner into the paper.
6. **Cleaning:** A cleaning blade removes residual toner from the drum for the next print cycle.

**Advantages:** High speed, sharp text, quiet operation, and economical per-page cost for high-volume printing.`,
      },
      {
        question:
          'Mention the uses of a plotter and describe its types. How is the quality of a printer determined?',
        answer: `A **plotter** is a hard-copy output device designed to produce large, precise vector graphics such as engineering blueprints, architectural plans, geographical maps, and technical charts.

![Plotter Mechanisms: Flatbed vs Drum Plotter](/images/csit/csc114/unit4-plotters.svg)

### Types of Plotters
1. **Flatbed Plotter:** Paper is fixed on a flat bed while a pen/head moves in both X and Y directions. Offers high precision for fixed-size sheets.
2. **Drum Plotter:** Paper wraps around a rotating cylindrical drum (Y-axis movement) while the pen moves across a horizontal rail (X-axis). Ideal for very long drawings and maps in a compact footprint.

### How Printer Quality Is Determined
Printer quality is primarily determined by **resolution**, measured in **DPI (Dots Per Inch)**—the number of individual ink or toner dots printed per linear inch. Higher DPI yields sharper text and smoother graphics. Other factors include color accuracy, ink/toner quality, paper grade, and printing technology.`,
      },
      {
        question:
          'What is an I/O port? State its functions and explain common ports (serial, parallel, USB, FireWire, SCSI, HDMI, Ethernet, audio, Thunderbolt). What is a PCI slot used for?',
        answer: `An **I/O port** is a physical or logical interface socket that connects external peripheral devices to a computer for data, control signal, and power exchange.

![Common Computer I/O Ports: Legacy vs Modern Interfaces](/images/csit/csc114/unit4-io-ports.svg)

### Functions of I/O Ports
- Connect external peripherals to the system.
- Transfer data and control/status signals between CPU/memory and devices.
- Supply electrical power to compatible devices (e.g., USB).

### Common Ports
- **Serial (COM / RS-232):** Transfers 1 bit at a time (9-pin/25-pin); legacy modems and industrial gear.
- **Parallel (LPT):** Transfers multiple bits simultaneously (25-pin); legacy printers.
- **USB (Universal Serial Bus):** Standard plug-and-play, hot-swappable port for data and power.
- **FireWire (IEEE 1394) & SCSI:** Legacy high-speed interfaces for digital video cameras (FireWire) and servers/storage (SCSI).
- **HDMI:** Carries high-definition digital video and audio over one cable.
- **Ethernet (RJ-45):** Connects to wired LAN networks.
- **Audio (3.5 mm jack):** Connects speakers, headphones, and microphones.
- **Thunderbolt:** Ultra-fast interface (via USB-C) combining data, display video, and power.

### PCI Slot
**PCI (Peripheral Component Interconnect)**—and its modern successor **PCIe (PCI Express)**—is an **internal motherboard expansion slot** (not an external I/O port) used to install graphics cards, sound cards, network cards, and NVMe/storage controllers.`,
      },
      {
        question:
          'Differentiate between a serial port and a parallel port. What does hot-swapping in USB mean?',
        answer: `### Serial Port vs Parallel Port
| Basis | Serial Port (COM) | Parallel Port (LPT) |
|---|---|---|
| **Data Transfer** | One bit at a time | Multiple bits simultaneously |
| **Connector** | Traditionally 9-pin or 25-pin | Traditionally 25-pin |
| **Distance** | Reliable over longer cables | Prone to signal skew over long cables |
| **Typical Use** | Legacy modems, serial instruments | Legacy printers and scanners |

*Note:* Modern serial buses like **USB** and **Thunderbolt** achieve far higher speeds than legacy parallel ports using differential signaling.

### Hot-Swapping in USB
**Hot-swapping** means connecting or disconnecting a USB peripheral while the computer is powered on and running, without needing to reboot. For storage drives, using *Safely Remove Hardware* prevents incomplete writes or file corruption.`,
      },
      {
        question:
          'Explain the working of the I/O system: special instruction I/O, memory-mapped I/O, and DMA. Differentiate between polling I/O and interrupt-driven I/O.',
        answer: `The **I/O system** coordinates hardware (devices, ports, system bus, device controllers, DMA) and software (OS and device drivers) to exchange data with peripherals.

![Working of the Computer I/O System](/images/csit/csc114/unit4-io-system-working.svg)

### I/O Addressing & Transfer Methods
1. **Special Instruction I/O (Isolated / Port-Mapped I/O):** Uses a separate I/O address space accessed by dedicated CPU instructions (\`IN\`, \`OUT\`).
2. **Memory-Mapped I/O:** Assigns device controller registers addresses in the main memory space, so the CPU uses normal memory read/write instructions.
3. **Direct Memory Access (DMA):** The CPU initializes a **DMA controller** with the memory address and byte count; the DMA controller transfers large data blocks directly between the I/O device and RAM without CPU intervention per byte, freeing the CPU for other work.

| Basis | Special Instruction I/O | Memory-Mapped I/O | DMA |
|---|---|---|---|
| **Address Space** | Separate I/O space | Shared with RAM space | Direct RAM access |
| **Instructions** | Special (\`IN\` / \`OUT\`) | Normal memory instructions | CPU only initializes transfer |
| **CPU Involvement** | Transfers every item | Transfers every item | Minimal (notified at completion) |

### Polling I/O vs Interrupt-Driven I/O
| Basis | Polling (Programmed I/O) | Interrupt-Driven I/O |
|---|---|---|
| **Readiness Check** | CPU repeatedly checks device status | Device sends an interrupt signal when ready |
| **CPU Efficiency** | Wastes CPU cycles on slow devices | High; CPU performs other tasks while waiting |
| **Complexity** | Simple | Requires interrupt controller & ISR |`,
      },
      {
        question: 'Differentiate between a mouse and a trackball.',
        answer: `| Mouse | Trackball |
|---|---|
| Entire device is moved across a flat surface | Device body remains stationary; only the ball rotates |
| Requires more desk space | Requires very little desk space |
| Difficult on uneven surfaces | Works on any surface or cramped workstation |
| Standard for general desktop use | Common in specialized control consoles |`,
      },
      {
        question: 'Differentiate between a scanner and OCR.',
        answer: `| Scanner | OCR (Optical Character Recognition) |
|---|---|
| Hardware input device | Pattern-recognition technology (software) |
| Converts paper documents into digital images | Converts text inside images into editable digital characters |
| Output is a raster image (JPEG, PNG, PDF) | Output is editable, searchable text (TXT, DOCX) |`,
      },
      {
        question: 'Differentiate between a printer and a plotter.',
        answer: `| Printer | Plotter |
|---|---|
| Optimized for text, documents, and general graphics | Optimized for large, high-precision technical line drawings |
| Standard paper sizes (A4, Letter) | Large-format sheets and continuous rolls |
| Uses ink, toner, or thermal print heads | Uses precision pen mechanisms or wide-format inkjet heads |
| Common in homes and offices | Common in engineering, architecture, and GIS mapping |`,
      },
      {
        question: 'Explain the difference between a device controller and a device driver.',
        answer: `| Device Controller | Device Driver |
|---|---|
| **Hardware** electronic circuit/chip | **Software** module inside the OS |
| Directly controls the physical I/O device | Translates OS requests into controller commands |
| Contains data, control, and status registers | Contains program code and instructions |
| Example: Disk controller, USB host controller | Example: Printer driver, GPU driver |`,
      },
      {
        question: 'Why is a touchscreen considered both an input and an output device?',
        answer: `A touchscreen combines two hardware layers:
1. **Output Function:** The underlying LCD/OLED display panel renders text, icons, and images to the user.
2. **Input Function:** The transparent touch-sensing layer (capacitive, resistive, IR, or SAW) detects finger or stylus contact coordinates and sends them to the computer as input commands.`,
      },
      {
        question: 'Define pixel, resolution, and DPI.',
        answer: `- **Pixel (Picture Element):** The smallest individual dot of a digital image or display screen.
- **Resolution:** The total number of pixels arranged horizontally and vertically on a screen (e.g., \`1920 × 1080\`).
- **DPI (Dots Per Inch):** A measure of print density indicating how many ink or toner dots a printer places within one linear inch.`,
      },
      {
        question: 'What are the advantages and disadvantages of non-impact printers?',
        answer: `**Advantages:**
- Quiet operation (no physical striking).
- High print quality and sharp resolution (high DPI).
- Fast printing speeds (especially laser printers).
- Excellent support for full-color printing (inkjet and color laser).

**Disadvantages:**
- Cannot print multi-part carbon-copy forms in one pass.
- Consumables (ink cartridges, toner, thermal paper) can be costly.`,
      },
      {
        question: 'What is the importance of DMA in a computer system?',
        answer: `**DMA (Direct Memory Access)** allows high-speed peripherals (such as SSDs, network cards, and audio/video interfaces) to transfer blocks of data directly to and from main memory without forcing the CPU to copy every byte. This reduces CPU workload, speeds up bulk data transfers, and improves overall system multitasking efficiency.`,
      },
    ],
  },
  {
    id: 'csit-2079-csc114-u4-important',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc114',
    unitId: 'csit-2079-csc114-u4',
    unitNumber: 4,
    resourceType: 'important_questions',
    title: 'Unit 4 — Additional Practice Questions (Long, Short & Very Short)',
    summary:
      'Structured exam-preparation bank with Long Answer, Short Answer, and Very Short Answer practice questions and key answer points.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Long Answer Practice Questions (8–10 Marks)
1. Explain the Input-Output Unit and its architecture. Classify input devices into human data entry and source data entry devices with examples.
2. Describe human data entry devices (keyboard, mouse, trackball, joystick, touchscreen, graphic tablet) with their working principles and applications.
3. Discuss source data entry devices (OMR, OCR, MICR, barcode reader, scanner, digital camera) and compare OMR, OCR, and MICR.
4. Classify output devices into soft-copy and hard-copy categories. Explain CRT, LCD, and LED monitors along with key display characteristics.
5. Explain impact and non-impact printers with working principles, advantages, disadvantages, and a detailed diagram of laser printing.
6. Explain the working of the I/O system across device drivers, device controllers, system buses, isolated/memory-mapped I/O, polling, interrupts, and DMA.

---

## Short Answer Practice Questions (4–5 Marks)
1. Differentiate between human data entry and source data entry devices.
2. Explain the working of an optical mouse vs a mechanical mouse.
3. Explain why MICR is preferred over OCR for bank cheque processing.
4. Differentiate between a flatbed plotter and a drum plotter.
5. What is hot-swapping in USB? State its advantages and safe-removal practice.
6. Differentiate between a device controller and a device driver.
7. Explain memory-mapped I/O vs special instruction (isolated) I/O.
8. Compare polling I/O and interrupt-driven I/O.

---

## Very Short Answer Questions with Key Answers (1–2 Marks)
1. **What does VDU stand for?** Visual Display Unit (a computer monitor).
2. **What is a stylus?** A pen-shaped input tool used with graphic tablets and compatible touchscreens.
3. **What do OMR, OCR, and MICR stand for?** Optical Mark Recognition, Optical Character Recognition, and Magnetic Ink Character Recognition.
4. **What do USB, HDMI, SCSI, DMA, and PCI stand for?** Universal Serial Bus, High-Definition Multimedia Interface, Small Computer System Interface, Direct Memory Access, and Peripheral Component Interconnect.
5. **What are COM and LPT ports?** COM refers to a legacy serial communication port; LPT refers to a legacy parallel printer port.
6. **Which printer uses toner powder and heat?** Laser printer.
7. **Which printer uses a rotating character wheel?** Daisy wheel printer.
8. **What unit measures monitor refresh rate?** Hertz (Hz).`,
  },
  {
    id: 'csit-2079-csc114-u4-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc114',
    unitId: 'csit-2079-csc114-u4',
    unitNumber: 4,
    resourceType: 'mcqs',
    title: 'Unit 4 — Multiple Choice Questions (MCQs)',
    summary:
      '20 interactive MCQs covering input/output classification, OMR/OCR/MICR, monitors, printers, plotters, I/O ports, and I/O system operation.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Select one option for each question and click Check Answer to verify your understanding of Unit 4.',
    questions: [
      {
        question: 'Which device is used to read marked answers on multiple-choice examination sheets?',
        options: ['OCR', 'OMR', 'MICR', 'Barcode Reader'],
        correctIndex: 1,
        answer: 'OMR (Optical Mark Recognition) detects dark pencil/pen marks in pre-defined bubble positions.',
      },
      {
        question: 'Which technology is commonly used in banks to read cheque numbers printed in special ink?',
        options: ['OCR', 'OMR', 'MICR', 'Scanner'],
        correctIndex: 2,
        answer: 'MICR (Magnetic Ink Character Recognition) reads iron-oxide magnetic ink characters reliably even over stamps or folds.',
      },
      {
        question: 'Which of the following is a pointing device?',
        options: ['Printer', 'Mouse', 'Monitor', 'Plotter'],
        correctIndex: 1,
        answer: 'A mouse is a pointing input device used to control the cursor on a display screen.',
      },
      {
        question: 'Which printer uses dry toner powder and a heated fuser?',
        options: ['Dot Matrix', 'Daisy Wheel', 'Laser', 'Inkjet'],
        correctIndex: 2,
        answer: 'Laser printers form an electrostatic image on a photosensitive drum, apply toner powder, and fuse it with heat.',
      },
      {
        question: 'Which of the following is an impact printer?',
        options: ['Laser', 'Inkjet', 'Thermal', 'Dot Matrix'],
        correctIndex: 3,
        answer: 'A dot matrix printer physically strikes an inked ribbon against paper using tiny pins.',
      },
      {
        question: 'What does VDU stand for?',
        options: ['Visual Display Unit', 'Virtual Data Unit', 'Video Digital Unit', 'Visual Data Utility'],
        correctIndex: 0,
        answer: 'VDU stands for Visual Display Unit, another name for a computer monitor.',
      },
      {
        question: 'Which output device is specifically designed to produce large, precise engineering drawings and maps?',
        options: ['Mouse', 'Scanner', 'Plotter', 'Keyboard'],
        correctIndex: 2,
        answer: 'A plotter produces high-precision, large-format vector graphics for CAD, architecture, and mapping.',
      },
      {
        question: 'Which port is standard for wired LAN network connections?',
        options: ['HDMI', 'Ethernet (RJ-45)', 'Audio', 'PS/2'],
        correctIndex: 1,
        answer: 'An Ethernet port with an RJ-45 connector connects a computer to a wired local area network.',
      },
      {
        question: 'Which hardware component transfers blocks of data directly between an I/O device and main memory without CPU involvement per byte?',
        options: ['Keyboard Controller', 'DMA Controller', 'Monitor', 'Joystick'],
        correctIndex: 1,
        answer: 'A DMA (Direct Memory Access) controller manages direct bulk data transfers between I/O devices and RAM.',
      },
      {
        question: 'In which I/O technique does the CPU repeatedly check the device status register until it is ready?',
        options: ['DMA', 'Interrupt-driven I/O', 'Polling I/O', 'Memory Mapping'],
        correctIndex: 2,
        answer: 'In polling (programmed I/O), the CPU continuously checks the device status flag in a loop.',
      },
      {
        question: 'Which monitor technology uses electron beams striking a phosphor-coated screen?',
        options: ['LCD', 'LED', 'CRT', 'OLED'],
        correctIndex: 2,
        answer: 'CRT (Cathode Ray Tube) monitors direct electron beams onto phosphor dots inside a vacuum tube.',
      },
      {
        question: 'Which unit is used to measure monitor refresh rate?',
        options: ['DPI', 'Hz', 'Byte', 'Pixel'],
        correctIndex: 1,
        answer: 'Refresh rate is measured in Hertz (Hz), representing screen updates per second.',
      },
      {
        question: 'Which keyboard type uses an individual mechanical switch beneath each key?',
        options: ['Membrane', 'Mechanical', 'Virtual', 'Roll-up'],
        correctIndex: 1,
        answer: 'Mechanical keyboards place an independent physical switch under every keycap.',
      },
      {
        question: 'Which of the following is an example of a soft-copy output device?',
        options: ['Printer', 'Plotter', 'Monitor', 'Printing press'],
        correctIndex: 2,
        answer: 'A monitor displays electronic, temporary soft-copy output.',
      },
      {
        question: 'Which interface carries both high-definition digital video and audio over a single cable?',
        options: ['HDMI', 'RS-232', 'PS/2', 'LPT'],
        correctIndex: 0,
        answer: 'HDMI (High-Definition Multimedia Interface) transmits uncompressed digital video and audio together.',
      },
      {
        question: 'Which statement accurately describes an LED monitor?',
        options: [
          'It is a CRT monitor with colored glass',
          'It is an LCD monitor that uses LEDs for backlighting',
          'It uses liquid ink droplets to form images',
          'It cannot display color graphics',
        ],
        correctIndex: 1,
        answer: 'Standard LED monitors are LCD panels illuminated by Light Emitting Diode (LED) backlighting.',
      },
      {
        question: 'Which printer is most commonly used at supermarket checkouts and ATMs for printing receipts?',
        options: ['Daisy Wheel Printer', 'Drum Plotter', 'Thermal Printer', 'Line Printer'],
        correctIndex: 2,
        answer: 'Thermal printers use heat on heat-sensitive paper for fast, quiet receipt printing without liquid ink.',
      },
      {
        question: 'What is the key role of a device driver in the I/O system?',
        options: [
          'It physically cools the CPU',
          'It is system software that lets the OS communicate with a specific device controller',
          'It stores permanent hard-copy output',
          'It replaces RAM during DMA transfers',
        ],
        correctIndex: 1,
        answer: 'A device driver is OS software that translates generic I/O requests into hardware-specific commands for a device controller.',
      },
      {
        question: 'Which touchscreen technology relies on a bare finger altering an electrostatic field and supports multi-touch?',
        options: ['Resistive', 'Capacitive', 'Mechanical ball', 'Dot matrix'],
        correctIndex: 1,
        answer: 'Capacitive touchscreens sense changes in electrical capacitance caused by a conductive finger.',
      },
      {
        question: 'What does hot-swapping in USB allow a user to do?',
        options: [
          'Increase monitor refresh rate automatically',
          'Connect or disconnect compatible devices while the computer is running',
          'Convert impact printers into laser printers',
          'Bypass device drivers completely',
        ],
        correctIndex: 1,
        answer: 'Hot-swapping lets users plug in or unplug compatible USB devices without shutting down or restarting the computer.',
      },
    ],
  },
  {
    id: 'csit-2079-csc114-u4-revision',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc114',
    unitId: 'csit-2079-csc114-u4',
    unitNumber: 4,
    resourceType: 'resources',
    title: 'Unit 4 — Quick Revision & Exam Checklist',
    summary:
      'High-yield definitions, key comparison table, common misconceptions to avoid, and complete Unit 4 exam revision checklist.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Quick Revision — High-Yield Definitions
- **I/O Unit:** Bridges the CPU/memory and the external world using input/output devices and interfaces.
- **Human Data Entry:** Manual input (keyboard, mouse, trackball, joystick, touchscreen, graphic tablet, microphone).
- **Source Data Entry:** Direct capture from documents/objects (OMR, OCR, MICR, barcode/QR reader, scanner, digital camera).
- **Soft Copy vs Hard Copy:** Electronic temporary output (monitor, projector, speakers) vs physical permanent output (printer, plotter).
- **Resolution / Refresh Rate / Dot Pitch / DPI:** Screen pixel grid (\`W × H\`) / updates per second (\`Hz\`) / pixel dot spacing (\`mm\`) / printer dot density (Dots Per Inch).
- **Device Controller vs Device Driver:** Hardware circuit with registers vs OS software module.
- **DMA:** Direct bulk transfer between an I/O device and RAM, freeing the CPU.

---

## Key Differences to Memorize
| Comparison | Core Distinction |
|---|---|
| **Human vs Source Data Entry** | Manual user typing/pointing vs direct automated capture from source |
| **OMR vs OCR vs MICR** | Dark marks/bubbles vs optical text characters vs iron-oxide magnetic ink |
| **Mechanical vs Optical Mouse** | Rotating ball + rollers vs LED/laser + optical image sensor |
| **CRT vs LCD vs LED Monitor** | Electron beam vs CCFL-backlit liquid crystals vs LED-backlit liquid crystals |
| **Impact vs Non-Impact Printer** | Strikes ink ribbon (noisy, carbon copies) vs no ribbon strike (quiet, high DPI) |
| **Flatbed vs Drum Plotter** | Fixed paper + 2-axis pen vs rotating drum + 1-axis pen |
| **Serial vs Parallel Port** | 1 bit at a time (COM) vs multiple bits simultaneously (LPT) |
| **Isolated vs Memory-Mapped I/O** | Separate I/O address space (\`IN\`/\`OUT\`) vs shared RAM address space |
| **Polling vs Interrupt vs DMA** | CPU loops checking status vs device signals CPU vs DMA controller moves blocks directly to RAM |

---

## Common Mistakes to Avoid
1. **Optical Mouse Myth:** An optical mouse does **not** have a tracking ball; it tracks surface micro-images using light and an optical sensor.
2. **LED vs LCD:** An LED monitor is still an **LCD panel**—the difference is LED backlighting instead of fluorescent CCFL tubes.
3. **Confusing OMR, OCR, and MICR:** OMR reads marks, OCR reads text shapes, and MICR reads magnetic ink.
4. **PCI Slot vs External Port:** A PCI/PCIe slot is an *internal* motherboard expansion slot, not an external I/O port.
5. **DMA vs Polling/Interrupt:** DMA is a *data-transfer mechanism*, whereas polling and interrupts describe how the CPU is notified of device readiness.`,
  },
];
