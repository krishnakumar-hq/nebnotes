// Grade 11 Computer Science Unit 7: Multimedia Learning Content
// Master CDC Curriculum & Ocean Compute Book XI Alignment (Approved by CDC Nepal)

import {
  ComputerSection,
  ComputerWorkedExample,
  ComputerMcq,
  ComputerWrittenQuestion,
} from './computerUnit1Learning';

export const COMPUTER_UNIT7_METADATA = {
  unitNumber: 7,
  title: 'Multimedia',
  nepaliTitle: 'मल्टिमिडिया',
  curriculumCode: 'CDC-CS11-U07',
  description:
    'Comprehensive study of multimedia systems: definition, linear vs non-linear multimedia, hardware and software components of a multimedia computer, the five media building blocks (text, graphics, audio, video, animation), raster vs vector images, audio sampling, video frame rates, animation techniques, and real-world applications in education, entertainment, medicine, and virtual reality.',
  workingHours: 8,
  theoryMarks: 4,
};

export const COMPUTER_UNIT7_NOTES: ComputerSection[] = [
  {
    id: 'u07-sec-7-1',
    sectionNumber: '7.1',
    title: 'Introduction to Multimedia',
    learningOutcomes: [
      'Define multimedia and trace its linguistic origins.',
      'Differentiate between linear (non-interactive) and non-linear (interactive) multimedia.',
      'Specify the hardware and software configuration requirements of a Multimedia Personal Computer (MPC).',
    ],
    visualId: 'multimedia-components-wheel',
    summary:
      'Multimedia integrates multiple media modalities under computer control. This section covers definitions, interaction models, and hardware/software specifications.',
    content: `
### 7.1.1 Definition and Concepts of Multimedia

**Multimedia:** Derived from the Latin words **multus** (meaning "many" or "multiple") and **medium** (meaning "middle", "vehicle", or "means of communication"). In computer science, multimedia refers to the electronic convergence of **text, graphics, audio, video, and animation** delivered by computer-controlled systems, equipped with navigation links and interactive tools that allow the user to explore, create, and communicate.

#### Interactive vs Non-Interactive Multimedia
* **Linear (Non-Interactive) Multimedia:** The viewer sits passively as content plays in a predetermined chronological sequence without any ability to control or navigate the progression. *Examples:* Cinema movies, television broadcasts, self-running promotional kiosk loops.
* **Non-Linear (Interactive) Multimedia:** The user is provided with navigational controls, buttons, hyperlinks, and search features to direct their own pathway through content dynamically. *Examples:* Video games, educational e-learning software, interactive websites.
* **Hypermedia:** A non-linear multimedia structure where media elements (audio clips, video clips, animations) are interconnected via clickable navigational hyperlinks.

---

### 7.1.2 Multimedia Computer System (MPC) Requirements

A **Multimedia Personal Computer (MPC)** requires specialized hardware and software components capable of processing high-bandwidth audio/video streams in real time:

#### Hardware Requirements
* **High-Performance Multi-Core Processor:** Fast CPU capable of handling real-time audio/video decoding and compression.
* **RAM & Fast Storage:** 8 GB+ of system RAM, complemented by high-speed Solid State Drives (NVMe SSD) to stream high-bitrate media smoothly.
* **Dedicated GPU (Graphics Card):** Graphic processor with dedicated VRAM for rendering high-resolution 3D models and video playback.
* **Audio Subsystem:** High-definition sound card with digital audio conversion (DAC), stereo speakers, studio headphones, and a noise-canceling microphone.
* **Display Peripheral:** High-resolution color monitor (Full HD / 4K) with wide color gamut (sRGB/DCI-P3).
* **Input Peripherals:** Digital webcam, graphics drawing tablet, multi-touch display.

#### Software Requirements
* **Media Players:** Software for playing audio/video files (VLC Media Player, Windows Media Player).
* **Graphic Design & Image Editors:** Raster and vector editing suites (Adobe Photoshop, GIMP, CorelDraw, Inkscape).
* **Audio Editing Software:** Digital audio workstations (Audacity, Adobe Audition) for recording, multi-track mixing, noise removal, and format conversion.
* **Video Editing Software:** Adobe Premiere Pro, DaVinci Resolve, Final Cut Pro.
* **2D & 3D Animation Tools:** Blender, Autodesk Maya, Adobe Animate.
`,
  },
  {
    id: 'u07-sec-7-2',
    sectionNumber: '7.2',
    title: 'Components of Multimedia',
    learningOutcomes: [
      'Analyze the five foundational media components: text, graphics, audio, video, and animation.',
      'Compare raster (bitmap) and vector graphics in terms of scalability, resolution, and file formats.',
      'Explain digital audio sampling, frequency, bit depth, and formats (WAV, MP3, MIDI).',
      'Describe video frame rates and compression codecs.',
      'Explain animation principles, persistence of vision, and computer animation methods.',
    ],
    visualId: 'raster-vs-vector-zoom',
    summary:
      'Every multimedia title is composed of five fundamental elements: text, graphics, audio, video, and animation. This section explores each modality in technical depth.',
    content: `
### 7.2.1 The Five Media Components

#### 1. Text
* The most fundamental and explicit medium for communicating factual instructions, labels, headings, and descriptions.
* **Typography & Fonts:** Typefaces are categorized as:
  * *Serif:* Fonts with decorative small tails or strokes at character edges (e.g., Times New Roman). Favored for print reading.
  * *Sans-Serif:* Clean, geometric fonts without decorative tails (e.g., Arial, Helvetica, Calibri). Preferred for digital screens.
* Text files are encoded via standard ASCII or universal multilingual **Unicode (UTF-8)**.

#### 2. Graphics (Digital Images)
A digital visual representation created or captured by a computer:
* **Pixel (Picture Element):** The smallest individual matrix point of color represented on a digital display screen.
* **Color Depth (Bit Depth):** The number of binary bits allocated to represent the color of each pixel:
  * $1\\text{-bit} = 2^1 = 2\\text{ colors}$ (Monochrome black and white).
  * $8\\text{-bit} = 2^8 = 256\\text{ colors}$.
  * $24\\text{-bit True Color} = 2^{24} = 16,777,216\\text{ colors}$ (8 bits each for Red, Green, and Blue channels).

##### Raster (Bitmap) vs Vector Graphics

| Parameter | Raster (Bitmap) Graphics | Vector Graphics |
|---|---|---|
| **Representation** | Grid matrix of colored individual pixels | Defined by mathematical formulas (lines, curves, points, shapes) |
| **Scalability** | Resolution-dependent; enlargements cause visible pixelation and blurring | Resolution-independent; scales infinitely with perfect sharpness |
| **File Size** | Large (proportional to pixel resolution and color depth) | Compact (stores only mathematical shape formulas) |
| **Best Used For** | Continuous-tone photographs and realistic natural imagery | Logos, icons, typography, technical diagrams, architectural blueprints |
| **File Formats** | JPEG, PNG, GIF, BMP, TIFF, WebP | SVG, AI, EPS, CDR |

#### 3. Audio (Sound)
Sound waves are analog vibrations converted into digital data through **sampling and quantization**:
* **Sampling Rate:** The number of audio snapshots captured per second, measured in Hertz (Hz). Standard CD audio uses **$44.1\\text{ kHz}$** ($44,100\\text{ samples/sec}$); studio video uses **$48\\text{ kHz}$**.
* **Audio File Formats:**
  * *Uncompressed (WAV):* Highest fidelity; large file size.
  * *Compressed Lossy (MP3, AAC):* Discards frequencies imperceptible to human ears; shrinks file size by $\\sim 90\\%$.
  * *MIDI (Musical Instrument Digital Interface):* Does not record actual audio waveforms; records musical performance instructions (note pitch, timing, velocity, instrument voice). Compact file size.

#### 4. Video
A photographic sequence of still image frames displayed in rapid succession to create the visual perception of continuous motion:
* **Frame Rate:** Measured in **Frames Per Second (FPS)**. Standard cinematic motion picture uses $24\\text{ FPS}$; television uses $25-30\\text{ FPS}$; modern high-definition gaming and video utilizes $60\\text{ FPS}$ or higher.
* **Video Formats:** MP4 (H.264 / H.265 codec), AVI, WebM, MKV.

#### 5. Animation
**Animation:** The technological art of creating the visual illusion of movement by rapidly displaying a sequence of static drawings, models, or frames:
* **Persistence of Vision:** The biological phenomenon where the human retina retains an optical image for approximately $1/16^{\\text{th}}$ of a second after light stimulus ceases. If consecutive images with slight incremental displacements appear faster than this threshold, the human brain merges them into smooth continuous motion.
* **2D Animation:** Flat two-dimensional characters and environments (traditional cel animation, Flash animation).
* **3D Animation:** Three-dimensional digital models manipulated within a virtual xyz coordinate space using digital skeletal rigging, surface texturing, lighting, and camera rendering (e.g., Pixar films, video games).
`,
  },
  {
    id: 'u07-sec-7-3',
    sectionNumber: '7.3',
    title: 'Applications of Multimedia',
    learningOutcomes: [
      'Survey multidisciplinary applications of multimedia in education, entertainment, business, and healthcare.',
      'Explain the concept of Virtual Reality (VR) and simulated training environments.',
    ],
    visualId: 'multimedia-applications-grid',
    summary:
      'Multimedia technology enriches communication across industries. This section surveys education, medical simulations, virtual reality, entertainment, and digital publishing.',
    content: `
### 7.3.1 Application Domains of Multimedia

1. **Education and E-Learning:**
   * **Computer-Based Training (CBT) & Web-Based Training (WBT):** Interactive self-paced instructional software incorporating voiceover explanations, diagrams, and quizzes.
   * **Virtual Laboratories:** Simulates physics, chemistry, and biology experiments that might be too costly or hazardous to conduct in physical classrooms.
   * **Digital Reference Encyclopedias:** Interactive platforms combining text definitions with video clips, pronunciation audio, and animated diagrams.
2. **Entertainment and Media:**
   * **Video Games:** Immersive 3D interactive environments with surround sound.
   * **Digital Cinema & Animation:** Hollywood blockbusters utilizing computer-generated imagery (CGI), motion capture, and digital audio mixing.
   * **Streaming Media Services:** On-demand digital streaming of high-definition video and music (YouTube, Spotify).
3. **Business Presentations and Marketing:**
   * Interactive corporate pitch decks, animated promotional product advertisements, digital signage, and global video conferencing.
4. **Medicine and Healthcare:**
   * **Surgical Simulation:** Medical students practice complex surgical procedures on virtual anatomical 3D patient models without risk to living patients.
   * **Medical Imaging:** 3D reconstructions from CT scans, MRI, and ultrasound imaging.
5. **Engineering, Architecture and Manufacturing:**
   * **CAD/CAM Walkthroughs:** Architectural 3D fly-through simulations allowing clients to visualize interior design before construction begins.
6. **Virtual Reality (VR) and Simulated Environments:**
   * **Virtual Reality (VR):** A computer-generated simulated three-dimensional environment that immerses users using specialized VR head-mounted displays (HMD) and motion trackers.
   * Widely deployed for **Flight Simulator Training** for commercial and military pilots, spacecraft docking training for astronauts, and hazard simulation for firefighters.
`,
  },
];

export const COMPUTER_UNIT7_WORKED_EXAMPLES: ComputerWorkedExample[] = [
  {
    id: 'u07-ex-01',
    title: 'Uncompressed Raster Image File Size Calculation',
    problem:
      'Calculate the raw, uncompressed file size in Megabytes (MB) of a digital photograph captured at a resolution of 1920 x 1080 pixels (Full HD) with 24-bit True Color depth.',
    given: {
      'Width': '1920 pixels',
      'Height': '1080 pixels',
      'Color Depth': '24 bits per pixel (3 Bytes: R, G, B)',
    },
    required: 'Raw image file size in Megabytes (MB)',
    formula: '\\text{Size (Bytes)} = \\text{Width} \\times \\text{Height} \\times \\left(\\frac{\\text{Bit Depth}}{8}\\right)',
    steps: [
      'Step 1: Calculate total pixels on the display screen:',
      '  Total Pixels = 1920 x 1080 = 2,073,600 pixels (2.07 Megapixels).',
      'Step 2: Convert bit depth to bytes per pixel:',
      '  Bytes per pixel = 24 / 8 = 3 Bytes.',
      'Step 3: Multiply total pixels by bytes per pixel:',
      '  Total File Size = 2,073,600 x 3 = 6,220,800 Bytes.',
      'Step 4: Convert bytes to binary Megabytes (1 MB = 1,048,576 Bytes):',
      '  Size in MB = 6,220,800 / 1,048,576 ≈ 5.932 MB.',
    ],
    result: '5.93 MB (or 6.22 MB decimal)',
    explanation:
      'A single uncompressed 1080p 24-bit frame requires approximately 5.93 MB of memory storage.',
  },
  {
    id: 'u07-ex-02',
    title: 'Digital Audio File Size Calculation',
    problem:
      'Calculate the uncompressed file size in Megabytes of a 3-minute stereo (2-channel) CD-quality audio recording with a sampling rate of 44.1 kHz and 16-bit audio resolution.',
    given: {
      'Duration': '3 minutes = 180 seconds',
      'Channels': '2 (Stereo)',
      'Sampling Rate': '44,100 Hz (samples/sec)',
      'Bit Depth': '16 bits = 2 Bytes per sample',
    },
    required: 'Total uncompressed audio file size in Megabytes (MB)',
    formula: '\\text{Size (Bytes)} = \\text{Sampling Rate} \\times \\text{Duration (s)} \\times \\text{Channels} \\times \\left(\\frac{\\text{Bit Depth}}{8}\\right)',
    steps: [
      'Step 1: Calculate bytes recorded per second:',
      '  Rate = 44,100 samples/sec x 180 seconds x 2 channels x 2 Bytes/sample.',
      'Step 2: Multiply: 44,100 x 180 = 7,938,000 samples per channel.',
      'Step 3: Account for stereo channels and byte depth: 7,938,000 x 2 x 2 = 31,752,000 Bytes.',
      'Step 4: Convert to binary Megabytes (divide by 1,048,576):',
      '  Size = 31,752,000 / 1,048,576 ≈ 30.28 MB.',
    ],
    result: '30.28 MB',
    explanation:
      'Uncompressed stereo CD-quality audio produces approximately 10 MB per minute of audio recording, illustrating why MP3 compression (which reduces this to ~3 MB) is widely utilized.',
  },
];

export const COMPUTER_UNIT7_MCQS: ComputerMcq[] = [
  {
    id: 'u07-mcq-01',
    questionNumber: 1,
    question: 'How many fundamental media components make up a complete multimedia title?',
    choices: ['3', '4', '5 (Text, Graphics, Audio, Video, Animation)', '7'],
    correctIndex: 2,
    explanation:
      'Multimedia comprises five fundamental building blocks: Text, Graphics, Audio, Video, and Animation.',
  },
  {
    id: 'u07-mcq-02',
    questionNumber: 2,
    question: 'Which graphic category is defined by mathematical vectors and can scale infinitely without pixelation?',
    choices: ['Bitmap graphics', 'Vector graphics', 'Raster images', 'JPEG images'],
    correctIndex: 1,
    explanation:
      'Vector graphics are defined by mathematical formulas (lines, curves, points), allowing infinite scaling without losing sharpness.',
  },
  {
    id: 'u07-mcq-03',
    questionNumber: 3,
    question: 'What biological optical phenomenon allows human eyes to perceive smooth motion from consecutive still drawings displayed at high speed?',
    choices: ['Refraction', 'Persistence of Vision', 'Visual Accommodation', 'Diffraction'],
    correctIndex: 1,
    explanation:
      'Persistence of Vision retains images on the retina for ~1/16th of a second, causing the brain to fuse rapid successive images into continuous motion.',
  },
  {
    id: 'u07-mcq-04',
    questionNumber: 4,
    question: 'Which of the following audio file formats does NOT store sound waveforms, but instead records musical performance instructions?',
    choices: ['WAV', 'MP3', 'MIDI', 'AAC'],
    correctIndex: 2,
    explanation:
      'MIDI (Musical Instrument Digital Interface) records musical note values, pitch, and timing instructions for synthesizers rather than digitized audio waveforms.',
  },
  {
    id: 'u07-mcq-05',
    questionNumber: 5,
    question: 'What is the standard sampling rate used for audio recorded on commercial Compact Discs (CDs)?',
    choices: ['22.05 kHz', '44.1 kHz', '96 kHz', '192 kHz'],
    correctIndex: 1,
    explanation:
      'Standard CD digital audio utilizes a sampling frequency of 44.1 kHz (44,100 samples per second per channel).',
  },
];

export const COMPUTER_UNIT7_EXERCISES_WRITTEN: ComputerWrittenQuestion[] = [
  // Very short questions answer (p. 422)
  {
    id: 'u07-vsq-01',
    questionNumber: 1,
    category: 'very-short',
    title: 'Very Short Answer Questions (Complete Set)',
    prompt: 'Provide concise, technically precise answers to the textbook questions:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is graphics?',
        answer:
          '**Graphics:** Digital visual representations such as drawings, photographs, charts, and diagrams displayed on a computer screen.',
      },
      {
        label: 'b',
        prompt: 'Define animation.',
        answer:
          '**Animation:** The visual technique of creating the illusion of movement by rapidly displaying a sequence of static 2D drawings or 3D models.',
      },
      {
        label: 'c',
        prompt: 'List any four multimedia hardware and software components.',
        answer:
          '**Hardware:** Sound card, stereo speakers, microphone, digital webcam. **Software:** Adobe Photoshop, Audacity, VLC Media Player, Blender.',
      },
      {
        label: 'd',
        prompt: 'Write any two importances of multimedia in education.',
        answer:
          '**Importance in Education:** (1) Makes abstract scientific concepts easy to understand through animations, and (2) Facilitates self-paced interactive learning through simulations.',
      },
      {
        label: 'e',
        prompt: 'What is virtual reality?',
        answer:
          '**Virtual Reality (VR):** An artificial, computer-generated 3D interactive simulation where users are immersed via head-mounted displays and motion sensors.',
      },
    ],
  },
  // Short questions answer (p. 422)
  {
    id: 'u07-sq-01',
    questionNumber: 2,
    category: 'short',
    title: 'Short Answer Questions on Multimedia Concepts',
    prompt: 'Provide complete, structured answers with explanations:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is multimedia? List its types.',
        answer:
          '**Multimedia:** The convergence of text, graphics, audio, video, and animation presented interactively through a computer system.\n\n' +
          '**Types:** (1) **Linear Multimedia** (non-interactive, passive viewing like cinema movies), and (2) **Non-Linear Multimedia** (interactive with navigation links, like video games and e-learning portals).',
      },
      {
        label: 'b',
        prompt: 'Explain the different components of multimedia.',
        answer:
          '**The Five Components:**\n' +
          '1. **Text:** Alphanumeric characters conveying explicit instructions and descriptions.\n' +
          '2. **Graphics:** Still images, photos, and vector drawings.\n' +
          '3. **Audio:** Speech, musical soundtracks, and sound effects.\n' +
          '4. **Video:** Photographic image frames played in rapid sequence (24-60 FPS).\n' +
          '5. **Animation:** Synthetic motion created by rendering sequential drawings or 3D computer models.',
      },
      {
        label: 'c',
        prompt: 'Write the advantages and disadvantages of multimedia.',
        answer:
          '**Advantages:** Enhances information retention, improves audience engagement, accommodates diverse learning styles, and simplifies complex concepts.\n\n' +
          '**Disadvantages:** Requires expensive specialized hardware and software, demands large storage and network bandwidth, and requires technical expertise to produce.',
      },
      {
        label: 'd',
        prompt: 'What do you mean by a multimedia system? Give examples of multimedia hardware and software.',
        answer:
          '**Multimedia System:** A computer capable of capturing, processing, storing, and outputting multiple media streams simultaneously in real time.\n\n' +
          '**Hardware:** Multi-core CPU, dedicated GPU, high-speed SSD, high-definition sound card, microphone, stereo speakers, color display.\n\n' +
          '**Software:** Media players, Photoshop, Premiere Pro, Audacity, Blender.',
      },
      {
        label: 'e',
        prompt: 'How is multimedia used in education and communication?',
        answer:
          '**In Education:** Drives e-learning portals, interactive science simulations, and educational video games.\n\n' +
          '**In Communication:** Enables global videoconferencing, interactive business pitches, social media video sharing, and digital marketing.',
      },
    ],
  },
  // Long questions answer (p. 422)
  {
    id: 'u07-lq-01',
    questionNumber: 3,
    category: 'long',
    title: 'Long Answer Questions — Multimedia',
    prompt: 'Provide comprehensive, illustrated, and academically thorough responses:',
    subparts: [
      {
        label: 'a',
        prompt: 'Define multimedia. Describe the components of multimedia in detail.',
        answer:
          '**Multimedia Definition:** The integration and interactive delivery of multiple media forms (text, graphics, sound, video, animation) controlled by computer hardware.\n\n' +
          '**Detailed Components:**\n' +
          '1. **Text:** Fundamental medium for titles, labels, and narratives, styled with serif or sans-serif typography.\n' +
          '2. **Graphics:** Digital images split into pixelated Raster bitmaps (JPEG, PNG) and scalable mathematical Vectors (SVG).\n' +
          '3. **Audio:** Digitized acoustic signals sampled at frequencies like 44.1 kHz, compressed as MP3 or stored as MIDI instructions.\n' +
          '4. **Video:** Full-motion video streams captured by cameras and compressed via codecs (H.264, MP4).\n' +
          '5. **Animation:** Sequential computer-generated motion relying on persistence of vision to simulate movement.',
      },
      {
        label: 'b',
        prompt: 'Explain the different application areas of multimedia in detail.',
        answer:
          '**Major Application Areas:**\n' +
          '1. **Education:** Interactive CBT software, virtual dissection in biology, animated mathematical geometry.\n' +
          '2. **Entertainment:** 3D animated feature films, immersive video games, streaming music and video services.\n' +
          '3. **Healthcare:** 3D surgical simulations, anatomical modeling, patient diagnostic imaging (CT, MRI).\n' +
          '4. **Engineering & Architecture:** CAD 3D walkthroughs of buildings and virtual stress testing of mechanical parts.\n' +
          '5. **Virtual Reality & Simulation:** Flight simulator cockpits training airline pilots under simulated emergency weather conditions without risking human lives.',
      },
    ],
  },
  // Short notes (p. 422)
  {
    id: 'u07-sn-01',
    questionNumber: 4,
    category: 'short-notes',
    title: 'Short Notes on Multimedia Technologies',
    prompt: 'Write precise technical summary notes on the following terms:',
    subparts: [
      {
        label: 'a',
        prompt: 'Virtual Reality (VR)',
        answer:
          '**Virtual Reality:** An immersive, computer-generated 3D simulated environment experienced through head-mounted displays and sensory trackers, used for pilot training and gaming.',
      },
      {
        label: 'b',
        prompt: 'Animation',
        answer:
          '**Animation:** The optical illusion of movement created by displaying sequential 2D drawings or 3D models faster than the eye\'s persistence of vision threshold (>16 FPS).',
      },
      {
        label: 'c',
        prompt: 'Graphics',
        answer:
          '**Graphics:** Digital visual representations encompassing pixel-based raster bitmaps (photographs) and mathematical vector shapes (logos, diagrams).',
      },
      {
        label: 'd',
        prompt: 'Multimedia Technology',
        answer:
          '**Multimedia Technology:** The combined hardware and software architecture (sound cards, video codecs, authoring tools) that facilitates real-time multi-sensory computing.',
      },
    ],
  },
];

export const COMPUTER_UNIT7_REVISION_CONCEPTS = [
  {
    title: 'Raster vs Vector Graphics Foundations',
    summary:
      'Raster images (JPEG, PNG, GIF, BMP) are fixed grids of individual pixels (bitmaps) that suffer pixelation when scaled up. Vector graphics (SVG, AI, EPS) define geometric shapes through mathematical paths (lines, curves, coordinate nodes) and scale infinitely without quality degradation.',
    keyTakeaway: 'Use vector formats for typography, icons, and diagrams; use raster formats for photographic imagery.',
  },
  {
    title: 'Audio Digitization: Sampling Rate & Bit Depth',
    summary:
      'Continuous sound waves are converted to digital audio via analog-to-digital conversion (ADC). Nyquist-Shannon Theorem dictates sampling frequency must be at least twice highest frequency (CD audio = 44.1 kHz, 16-bit stereo). Bit depth defines dynamic amplitude resolution.',
    keyTakeaway: 'Sampling Rate determines frequency range; Bit Depth determines dynamic range and signal-to-noise ratio.',
  },
  {
    title: 'Persistence of Vision & Video Standards',
    summary:
      'Visual animation exploits retinal persistence where human vision retains an optical impression for ~1/16th of a second. Standard film runs at 24 fps, PAL television at 25 fps, and NTSC at 29.97/30 fps. Digital displays utilize progressive scan (1080p, 4K) to avoid interlaced flickering.',
    keyTakeaway: 'Frame rates >= 24 fps provide smooth perceived continuous motion without strobing or flickering.',
  },
  {
    title: 'Linear vs Interactive Multimedia Taxonomy',
    summary:
      'Linear multimedia progresses sequentially without user intervention (e.g., recorded cinema, broadcast TV, automated slideshows). Non-linear (interactive) multimedia empowers users to navigate, select pathways, and interact with content (e.g., hypermedia, educational simulations, games).',
    keyTakeaway: 'Hypermedia combines hypertext links with multimedia components to enable user-driven exploratory learning.',
  },
];
