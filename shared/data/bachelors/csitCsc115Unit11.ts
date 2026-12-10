import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-10T00:00:00.000Z';

export const CSC115_UNIT11_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-csc115-u11-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u11',
    unitNumber: 11,
    resourceType: 'notes',
    title: 'Unit 11 — Introduction to Graphics: Complete Notes',
    summary: 'Comprehensive syllabus-aligned CSC115 Unit 11 notes and examples.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: "## Unit 11: Introduction to Graphics\n\n**Official syllabus (3 hours):** Concepts of Graphics; Graphics Initialization and Modes; Graphics Function.\n\n### 1. Concepts of graphics\n\nComputer graphics creates, represents or manipulates visual output. It supports diagrams, charts, interfaces, engineering drawings, educational illustrations, games and visualization. Text output places characters in a text stream; graphics output places visual primitives into a drawing surface.\n\nA pixel is an addressable picture element. Resolution describes the pixel dimensions of an image or display, such as width × height; it does not by itself specify physical size or color quality. A coordinate names a location in a drawing area. Coordinate origin and axis directions are library-specific.\n\nTraditional BGI uses an upper-left origin: x increases to the right, y increases downward. If a mode has W columns and H rows indexed from zero, its maximum coordinates are W-1 and H-1. Do not assume one resolution or color palette applies to all drivers.\n\n![Illustrative BGI coordinates, origin at upper left](/images/csit/csc115/unit11-graphics-coordinates.svg)\n\n### 2. Graphics initialization and modes\n\nThe traditional Borland Graphics Interface uses `<graphics.h>`, which is not part of ISO C. The classic BGI signature is:\n\n```c\nvoid initgraph(int *graphdriver, int *graphmode, char *pathtodriver);\n```\n\n`DETECT` requests driver/mode detection in the classic interface. Initialization loads or selects a supported driver and mode, sets the graphics context and makes subsequent drawing operations possible. The driver path is installation-specific; an invalid path or unsupported driver causes initialization failure.\n\n```c\nint gd = DETECT;\nint gm = 0;\ninitgraph(&gd, &gm, driver_path);\nint error = graphresult();\nif (error != grOk) {\n    fprintf(stderr, \"Graphics error: %s\\n\", grapherrormsg(error));\n    return 1;\n}\n/* drawing functions are valid only after successful initialization */\nclosegraph();\n```\n\nClassic BGI APIs commonly declare `graphresult()` returning an error code and `grapherrormsg(code)` returning a message. Compatible libraries may vary in signatures, driver handling and supported modes; follow the chosen library's documentation. Check initialization before drawing and close an initialized graphics context on the normal exit path.\n\nGraphics mode describes the driver-supported display configuration: coordinate bounds, palette/color capability and related behavior. A driver, video adapter and mode are distinct: driver is software/library support, adapter is hardware or an emulated display component, and mode describes the current configuration. Do not publish a universal list of legacy mode resolutions.\n\nClassic Turbo C examples sometimes use `conio.h` and `getch()` to pause; these are non-standard. A compatible environment may use a different event loop. They are not required by the three-unit syllabus topics.\n\n### 3. Graphics functions: classic BGI interface\n\nThe following signatures are representative of traditional BGI. Constants and availability can vary between BGI-compatible implementations.\n\n| Function | Purpose / common form |\n|---|---|\n| `initgraph(&gd, &gm, path)` | Initialize driver and graphics mode |\n| `graphresult()` / `grapherrormsg(code)` | Inspect initialization/graphics error |\n| `closegraph()` | Close graphics and restore prior display state where supported |\n| `cleardevice()` | Clear the graphics screen |\n| `getmaxx()` / `getmaxy()` | Maximum valid x/y coordinates for current mode |\n| `putpixel(x, y, color)` | Set a pixel color |\n| `getpixel(x, y)` | Read a pixel color value |\n| `line(x1, y1, x2, y2)` | Draw between two endpoints |\n| `rectangle(left, top, right, bottom)` | Draw a rectangle outline |\n| `circle(x, y, radius)` | Draw a circle |\n| `arc(x, y, start, end, radius)` | Draw a circular arc |\n| `ellipse(x, y, start, end, xradius, yradius)` | Draw an elliptical arc; 0–360 commonly draws a full ellipse |\n| `setcolor(color)` | Set current outline/line/text drawing color |\n| `setbkcolor(color)` | Set background color |\n| `setfillstyle(pattern, color)` | Set fill pattern and color for filled primitives |\n| `floodfill(x, y, bordercolor)` | Fill a bounded region from a seed point |\n| `bar(left, top, right, bottom)` | Draw a filled rectangular bar |\n| `outtextxy(x, y, text)` | Draw text at coordinates |\n\nCoordinates and dimensions are integer screen coordinates in the classic interface; circles use a radius, ellipses separate x/y radii, and rectangle coordinates mark opposite corners. `setcolor` does not set the fill pattern; use `setfillstyle` before a filled shape. For floodfill, the seed must be inside a closed boundary. Pixel operations must remain inside current coordinate bounds.\n\nExample sequence in a configured legacy environment: initialize and check, choose colors, draw a line/shape, display labels with `outtextxy`, optionally inspect a pixel with `getpixel`, then close graphics.\n\n### 4. Graphics examples and portability\n\nA BGI example such as `circle(200, 150, 40)` means center (200,150) and radius 40 in the current mode; it is not a terminal output. `ellipse(200,150,0,360,60,30)` uses horizontal radius 60 and vertical radius 30. A line from (20,30) to (120,90) is drawn by `line(20,30,120,90)`.\n\nTraditional `graphics.h` / BGI is a compiler-specific legacy interface, not standard C and not available in a normal GCC installation by default. These examples must be built with a compatible BGI implementation and its documented configuration; do not mix Turbo C and other libraries' function signatures. The expected result should describe the drawing or show a separate responsive SVG; an SVG illustration is not proof that the BGI program ran.\n\n### 5. Examination review and common mistakes\n\n- Initialize graphics before drawing; check the initialization result.\n- Supply driver and mode addresses using `&gd` and `&gm` in classic BGI.\n- Confirm path, driver, supported mode, palette and current drawing bounds.\n- Use the function's full parameter list and correct coordinate order.\n- Distinguish outline color, background color and fill style.\n- Avoid out-of-range pixels or dimensions.\n- Call closegraph when the library requires cleanup.\n- State clearly that BGI and conio are non-standard and compiler-specific.\n- Do not infer a color's numeric value or screen dimensions across implementations.\n- Unit 11 introduces concepts, initialization/modes and drawing functions; advanced OpenGL or the separate Computer Graphics course are outside its scope.",
  },
  {
    id: 'csit-2079-csc115-u11-supplied',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u11',
    unitNumber: 11,
    resourceType: 'solved_questions',
    title: 'Unit 11 — Solved Questions',
    summary: 'Relevant readable questions with complete solutions.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Questions and full worked solutions, presented in the same order as the notes.',
    questions: [
      {
        question: "What is computer graphics? Differentiate between text mode and graphics mode.",
        answer: "Computer graphics is the field of computer science concerned with generating, displaying and manipulating images and visual information using computers.\n\nIt is used to create pictures, diagrams, charts, shapes, animations and other graphical objects.\n\n### **Types of display modes**\n\nA computer display can work in different modes. Two commonly discussed modes in introductory graphics are text mode and graphics mode.\n\n### **A. Text mode**\n\nText mode is a display mode in which information is represented using characters such as letters, numbers and symbols arranged in rows and columns.\n\nExample:\n\n```\nWELCOME TO C PROGRAMMING\n\nName: Student\nAge: 20\n```\n\n### **B. Graphics mode**\n\nGraphics mode is a display mode in which images and visual objects are created using pixels, lines, shapes and colours.\n\nExample:\n\nA program can draw:\n\n- Circle.\n- Rectangle.\n- Triangle.\n- Ellipse.\n- Lines.\n- Graphs and diagrams.\n\n### **Differences between text mode and graphics mode**\n\n| Text mode                                     | Graphics mode                                 |\n| --------------------------------------------- | --------------------------------------------- |\n| Displays characters and symbols.              | Displays images and graphical objects.        |\n| Uses character positions.                     | Uses pixel coordinates.                       |\n| Mainly designed for text display.             | Designed for drawing and displaying graphics. |\n| Generally requires less graphical processing. | Often requires more graphical processing.     |\n| Uses character-based screen output.           | Uses drawing functions and pixel operations.  |\n| Example: Displaying a paragraph.              | Example: Drawing a circle.                    |",
      },
      {
        question: "What is the use of initgraph() function in graphics mode? Write its syntax.",
        answer: "The `initgraph()` function is used to initialize the graphics system and switch the computer display into graphics mode.\n\nIt loads or selects the appropriate graphics driver and graphics mode.\n\nIt is provided by the old Borland Graphics Interface library through the header file:\n\n```\n#include <graphics.h>\n```\n\n**Syntax:**\n\n```\ninitgraph(&graphdriver, &graphmode, \"driver_path\");\n```\n\n**General function form:**\n\n```\nvoid initgraph(\n    int *graphdriver,\n    int *graphmode,\n    const char *pathtodriver\n);\n```\n\nWhere:\n\n- `graphdriver` specifies the graphics driver.\n- `graphmode` specifies the graphics mode.\n- `pathtodriver` specifies the directory containing the BGI driver files.\n\n**Example:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    circle(200, 200, 50);\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Explanation:**\n\n- `gd = DETECT` requests automatic graphics driver detection.\n- `gm` stores the selected graphics mode.\n- `initgraph()` initializes the graphics system.\n- `circle()` draws a circle.\n- `getch()` waits for a key press in the traditional environment.\n- `closegraph()` terminates graphics mode and restores the previous display state.\n\n**Important:** The BGI directory in the example is installation-dependent. It must match the actual location of the graphics driver files.",
      },
      {
        question: "How can you initialize the computer in graphics mode? Explain the different graphics functions available in C with suitable example.",
        answer: "In traditional BGI-based C programming, graphics mode is initialized using the `initgraph()` function.\n\n### **Steps to initialize graphics mode**\n\n**Step 1: Include required header files**\n\n```\n#include <graphics.h>\n#include <conio.h>\n```\n\n`graphics.h` provides graphics functions, while `conio.h` provides legacy console functions such as `getch()`.\n\n**Step 2: Declare graphics driver and mode variables**\n\n```\nint gd = DETECT;\nint gm;\n```\n\n**Step 3: Initialize graphics mode**\n\n```\ninitgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n```\n\n**Step 4: Perform graphics operations**\n\nExamples:\n\n```\ncircle(200, 200, 50);\n\nrectangle(100, 100, 300, 200);\n\nline(50, 50, 250, 250);\n```\n\n**Step 5: Wait for a key press**\n\n```\ngetch();\n```\n\n**Step 6: Close graphics mode**\n\n```\nclosegraph();\n```\n\n### **Important graphics functions in BGI**\n\nGraphics functions can be classified into different groups.\n\n### **A. Initialization and termination functions**\n\n| Function         | Purpose                                              |\n| ---------------- | ---------------------------------------------------- |\n| `initgraph()`    | Initializes graphics mode.                           |\n| `closegraph()`   | Closes graphics mode.                                |\n| `getgraphmode()` | Returns the current graphics mode.                   |\n| `setgraphmode()` | Changes the graphics mode.                           |\n| `graphresult()`  | Returns the result of the latest graphics operation. |\n\n### **B. Drawing functions**\n\n| Function      | Purpose                             |\n| ------------- | ----------------------------------- |\n| `line()`      | Draws a straight line.              |\n| `circle()`    | Draws a circle.                     |\n| `rectangle()` | Draws a rectangle.                  |\n| `ellipse()`   | Draws an ellipse or elliptical arc. |\n| `arc()`       | Draws an arc.                       |\n| `bar()`       | Draws a filled rectangle.           |\n| `bar3d()`     | Draws a three-dimensional bar.      |\n| `pieslice()`  | Draws a filled pie-shaped sector.   |\n| `sector()`    | Draws a filled elliptical sector.   |\n| `drawpoly()`  | Draws a polygon outline.            |\n| `fillpoly()`  | Draws and fills a polygon.          |\n\n### **C. Colour-related functions**\n\n| Function         | Purpose                             |\n| ---------------- | ----------------------------------- |\n| `setcolor()`     | Sets the drawing colour.            |\n| `getcolor()`     | Returns the current drawing colour. |\n| `setbkcolor()`   | Sets the background colour.         |\n| `setfillstyle()` | Sets a filling pattern and colour.  |\n| `getbkcolor()`   | Returns the background colour.      |\n\n### **D. Pixel-related functions**\n\n| Function     | Purpose                                  |\n| ------------ | ---------------------------------------- |\n| `putpixel()` | Sets the colour of a specified pixel.    |\n| `getpixel()` | Returns the colour of a specified pixel. |\n\n### **E. Text-related functions**\n\n| Function           | Purpose                                         |\n| ------------------ | ----------------------------------------------- |\n| `outtext()`        | Displays text at the current graphics position. |\n| `outtextxy()`      | Displays text at specified coordinates.         |\n| `settextstyle()`   | Sets text style, direction and size.            |\n| `settextjustify()` | Sets horizontal and vertical text alignment.    |\n\n### **F. Screen and coordinate functions**\n\n| Function          | Purpose                                    |\n| ----------------- | ------------------------------------------ |\n| `getmaxx()`       | Returns the maximum horizontal coordinate. |\n| `getmaxy()`       | Returns the maximum vertical coordinate.   |\n| `getx()`          | Returns the current horizontal position.   |\n| `gety()`          | Returns the current vertical position.     |\n| `cleardevice()`   | Clears the graphics screen.                |\n| `clearviewport()` | Clears the current viewport.               |\n\n### **Example program**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    /* Draw line */\n\n    line(50, 50, 250, 50);\n\n    /* Draw circle */\n\n    circle(150, 150, 50);\n\n    /* Draw rectangle */\n\n    rectangle(300, 100, 450, 200);\n\n    /* Draw ellipse */\n\n    ellipse(200, 300, 0, 360, 80, 40);\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Explanation:**\n\nThis program initializes graphics mode and demonstrates four drawing functions:\n\n- `line()` draws a straight line.\n- `circle()` draws a circle.\n- `rectangle()` draws a rectangle.\n- `ellipse()` draws an ellipse.",
      },
      {
        question: "Write a C program to draw a circle, rectangle and ellipse using your own data.",
        answer: "**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    /* Background colour */\n\n    setbkcolor(BLACK);\n\n    cleardevice();\n\n    /* Draw circle */\n\n    setcolor(RED);\n\n    circle(150, 150, 60);\n\n    outtextxy(110, 225, \"CIRCLE\");\n\n    /* Draw rectangle */\n\n    setcolor(GREEN);\n\n    rectangle(280, 100, 450, 200);\n\n    outtextxy(320, 225, \"RECTANGLE\");\n\n    /* Draw ellipse */\n\n    setcolor(YELLOW);\n\n    ellipse(180, 350, 0, 360, 80, 40);\n\n    outtextxy(155, 410, \"ELLIPSE\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nThe screen displays:\n\n1. A red circle.\n2. A green rectangle.\n3. A yellow ellipse.\n\n**Explanation:**\n\nThe program initializes graphics mode and sets the background colour to black.\n\nThe `setcolor()` function selects the drawing colour.\n\nThe `circle()` function draws a circle with a specified centre and radius.\n\nThe `rectangle()` function draws a rectangle using its upper-left and lower-right coordinates.\n\nThe `ellipse()` function draws an ellipse using its centre, starting and ending angles, horizontal radius and vertical radius.",
      },
      {
        question: "Write a program in C to draw the national flag of Nepal.",
        answer: "The national flag of Nepal is unique because it consists of two joined triangular pennants rather than a rectangular shape.\n\nIt has:\n\n- A crimson-red field.\n- A blue border.\n- A white crescent moon in the upper section.\n- A white sun in the lower section.\n\nThe flag can be drawn using the BGI graphics functions `fillpoly()`, `circle()`, `fillellipse()`, `line()` and `setfillstyle()`.\n\n**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n#include <math.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    int outerFlag[] = {\n        100, 80,\n        360, 145,\n        100, 145,\n        360, 290,\n        100, 290,\n        100, 80\n    };\n\n    int innerFlag[] = {\n        112, 94,\n        330, 145,\n        112, 132,\n        330, 275,\n        112, 276,\n        112, 94\n    };\n\n    int i;\n\n    int cx = 175;\n    int cy = 215;\n\n    float angle;\n    float pi = 3.14159265f;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    /* Set background */\n\n    setbkcolor(WHITE);\n\n    cleardevice();\n\n    /* Draw blue outer flag */\n\n    setcolor(BLUE);\n\n    setfillstyle(SOLID_FILL, BLUE);\n\n    fillpoly(6, outerFlag);\n\n    /* Draw red inner flag */\n\n    setcolor(RED);\n\n    setfillstyle(SOLID_FILL, RED);\n\n    fillpoly(6, innerFlag);\n\n    /* Draw upper white crescent */\n\n    setcolor(WHITE);\n\n    setfillstyle(SOLID_FILL, WHITE);\n\n    fillellipse(175, 115, 18, 18);\n\n    /* Cover part of the circle with red */\n\n    setcolor(RED);\n\n    setfillstyle(SOLID_FILL, RED);\n\n    fillellipse(183, 106, 17, 17);\n\n    /* Draw lower sun */\n\n    setcolor(WHITE);\n\n    setfillstyle(SOLID_FILL, WHITE);\n\n    /* Sun rays */\n\n    for (i = 0; i < 12; i++)\n    {\n        angle = (2 * pi * i) / 12;\n\n        line(\n            cx + (int)(18 * cos(angle)),\n            cy + (int)(18 * sin(angle)),\n\n            cx + (int)(30 * cos(angle)),\n            cy + (int)(30 * sin(angle))\n        );\n    }\n\n    /* Draw sun circle */\n\n    fillellipse(cx, cy, 14, 14);\n\n    /* Draw white boundary pole */\n\n    setcolor(WHITE);\n\n    line(90, 70, 90, 310);\n\n    /* Display title */\n\n    setcolor(BLACK);\n\n    outtextxy(105, 325, \"NATIONAL FLAG OF NEPAL\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nA Nepal-inspired double-pennant flag with a blue outline, crimson interior, white crescent and a white sun with rays.\n\n**Explanation:**\n\nThe program uses several graphics functions.\n\n**1.&#x20;**`fillpoly()`\n\nIt draws and fills the outer blue and inner red polygon shapes.\n\n**2.&#x20;**`fillellipse()`\n\nIt creates the moon and sun using filled elliptical shapes.\n\n**3.&#x20;**`line()`\n\nIt draws the rays of the sun and the supporting pole.\n\n**4.&#x20;**`setfillstyle()`\n\nIt selects the filling pattern and colour.\n\n**5.&#x20;**`setcolor()`\n\nIt selects the drawing colour.\n\n**6.&#x20;**`outtextxy()`\n\nIt displays the title at the specified screen coordinates.\n\n**Important academic note:** This is a simplified BGI drawing suitable for learning polygon and drawing functions. It represents the distinctive double-pennant design, but it is not a geometrically exact reproduction of the official flag proportions or emblem artwork.",
      },
      {
        question: "Write short notes on:",
        answer: "### **A. Resolution**\n\n**Answer:**\n\nResolution refers to the number of pixels used to display an image or graphical information on a screen.\n\nIt is generally expressed as the number of horizontal pixels multiplied by the number of vertical pixels.\n\nFor example:\n\n\\\\[ 640\\times480 \\\\]\n\nThis means:\n\n- 640 horizontal pixels.\n- 480 vertical pixels.\n\nA higher resolution generally provides more detail and allows more graphical information to be displayed.\n\n**Important points:**\n\n1. Resolution determines the number of display pixels.\n2. Higher resolution can provide sharper visual details.\n3. It affects how much information can fit on the screen.\n4. It depends on the display device and selected graphics mode.\n\n### **B. Graphics driver**\n\n**Answer:**\n\nA graphics driver is software that enables the operating system or graphics software to communicate with graphics hardware or a graphics implementation.\n\nIn traditional BGI programming, a graphics driver is a file or driver component that provides support for a particular graphics adapter or mode.\n\n**Important points:**\n\n1. It helps initialize the graphics system.\n2. It provides support for graphics operations.\n3. It helps manage the interaction between graphics software and hardware.\n4. In BGI, driver files are loaded from the specified driver directory.\n\n### **C. Video adapter**\n\n**Answer:**\n\nA video adapter is hardware responsible for producing and sending visual output to a display device.\n\nIt is also called a graphics adapter or display adapter.\n\n**Important points:**\n\n1. It processes graphical information.\n2. It generates the video signal or display output.\n3. It provides support for various display resolutions and colours.\n4. Modern video adapters can accelerate advanced graphics operations.\n\n### **Comparison of graphics driver and video adapter**\n\n| Graphics driver                                     | Video adapter                                   |\n| --------------------------------------------------- | ----------------------------------------------- |\n| Software component.                                 | Hardware component.                             |\n| Helps software communicate with graphics hardware.  | Produces graphical display output.              |\n| Supports graphics operations through its interface. | Handles graphics processing and display output. |\n| Example: BGI driver.                                | Example: Integrated or dedicated GPU.           |",
      },
      {
        question: "Write a program to implement setbkcolor(), setcolor(), outtextxy(), getpixel(), putpixel(), getmaxx() and getmaxy() in a single program.",
        answer: "The program demonstrates the specified graphics functions in one application.\n\n### **Purpose of each function**\n\n| Function       | Purpose                                    |\n| -------------- | ------------------------------------------ |\n| `setbkcolor()` | Sets the graphics background colour.       |\n| `setcolor()`   | Sets the drawing colour.                   |\n| `outtextxy()`  | Displays text at specified coordinates.    |\n| `getpixel()`   | Returns the colour of a specified pixel.   |\n| `putpixel()`   | Changes the colour of a specified pixel.   |\n| `getmaxx()`    | Returns the maximum horizontal coordinate. |\n| `getmaxy()`    | Returns the maximum vertical coordinate.   |\n\n**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n#include <stdio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    int maxX, maxY;\n    int x, y;\n    int pixelColor;\n\n    char message[100];\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    /* Set background colour */\n\n    setbkcolor(BLACK);\n\n    cleardevice();\n\n    /* Set drawing colour */\n\n    setcolor(YELLOW);\n\n    /* Display text */\n\n    outtextxy(100, 50, \"C GRAPHICS FUNCTIONS\");\n\n    /* Get maximum screen coordinates */\n\n    maxX = getmaxx();\n    maxY = getmaxy();\n\n    sprintf(message, \"Maximum X = %d\", maxX);\n\n    outtextxy(100, 100, message);\n\n    sprintf(message, \"Maximum Y = %d\", maxY);\n\n    outtextxy(100, 130, message);\n\n    /* Calculate screen centre */\n\n    x = maxX / 2;\n    y = maxY / 2;\n\n    /* Draw pixel */\n\n    putpixel(x, y, RED);\n\n    /* Get pixel colour */\n\n    pixelColor = getpixel(x, y);\n\n    sprintf(message, \"Pixel Colour = %d\", pixelColor);\n\n    outtextxy(100, 170, message);\n\n    /* Draw another line using setcolor */\n\n    setcolor(GREEN);\n\n    line(100, 220, 400, 220);\n\n    outtextxy(100, 250, \"GRAPHICS PROGRAM\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nThe screen displays:\n\n- A black background.\n- Yellow text.\n- Maximum X and Y coordinates.\n- A red pixel at the centre of the screen.\n- The numerical colour value returned by `getpixel()`.\n- A green horizontal line.\n- Additional text.\n\n**Explanation:**\n\n1. `initgraph()` initializes graphics mode.\n2. `setbkcolor()` changes the background colour to black.\n3. `setcolor()` selects yellow for text and green for the line.\n4. `outtextxy()` displays messages on the graphics screen.\n5. `getmaxx()` and `getmaxy()` return the display coordinate limits.\n6. `putpixel()` colours the pixel at the calculated centre.\n7. `getpixel()` reads the colour of that pixel.\n8. `closegraph()` terminates graphics mode.",
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u11-additional',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u11',
    unitNumber: 11,
    resourceType: 'important_questions',
    title: 'Unit 11 — Additional Important Questions',
    summary: 'Additional solved theory, programming, tracing and debugging practice.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Additional syllabus-oriented questions are followed by MCQs as the final learning section.',
    questions: [
      {
        question: "What are the advantages of computer graphics?",
        answer: "The advantages of computer graphics are:\n\n1. Makes information easier to understand through visual representation.\n2. Helps create attractive images and diagrams.\n3. Useful for designing buildings, machines and products.\n4. Supports animation and multimedia applications.\n5. Useful in education and scientific visualization.\n6. Supports interactive graphical user interfaces.",
      },
      {
        question: "What is the difference between a pixel and resolution?",
        answer: "A pixel is an individual picture element, whereas resolution represents the total number of pixels used to display an image or screen.\n\nFor example, a resolution of 800 × 600 contains:\n\n\\\\[ 800\\times600=480000 \\\\]\n\naddressable pixel positions.",
      },
      {
        question: "What is the importance of coordinates in computer graphics?",
        answer: "Coordinates are used to determine the exact position of graphical objects on the screen.\n\nThey allow programmers to specify where lines, circles, rectangles and other objects should be drawn.\n\nIn traditional BGI, the origin is located at the upper-left corner of the screen.",
      },
      {
        question: "What is the difference between circle() and ellipse()?",
        answer: "The `circle()` function draws a circle with a specified centre and radius.\n\nThe `ellipse()` function draws an ellipse using separate horizontal and vertical radii.\n\n| circle()                | ellipse()                           |\n| ----------------------- | ----------------------------------- |\n| Draws a circle.         | Draws an ellipse or elliptical arc. |\n| Uses one radius.        | Uses horizontal and vertical radii. |\n| Syntax: `circle(x,y,r)` | Syntax: `ellipse(x,y,sa,ea,xr,yr)`  |",
      },
      {
        question: "What is the difference between drawpoly() and fillpoly()?",
        answer: "`drawpoly()` draws the outline of a polygon, whereas `fillpoly()` draws a polygon and fills its interior using the selected fill style and colour.",
      },
      {
        question: "What is the importance of closegraph()?",
        answer: "The `closegraph()` function is used to terminate graphics mode and release the resources associated with the graphics system.\n\nIt also restores the previous display state in compatible BGI implementations.\n\nExample:\n\n```\nclosegraph();\n```",
      },
      {
        question: "What is BGI?",
        answer: "BGI stands for Borland Graphics Interface.\n\nIt is a graphics library associated with Borland's older C and C++ development environments.\n\nIt provides functions for:\n\n- Drawing lines.\n- Drawing circles and rectangles.\n- Displaying text.\n- Setting colours.\n- Manipulating pixels.\n- Creating graphical shapes.\n\nThe BGI interface is not part of standard C.\n\n# **Part 6. Extra Programming Questions – Unit 11**",
      },
      {
        question: "Write a program to draw a triangle using the line() function.",
        answer: "**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    setcolor(RED);\n\n    line(100, 100, 300, 100);\n\n    line(300, 100, 200, 250);\n\n    line(200, 250, 100, 100);\n\n    outtextxy(150, 270, \"TRIANGLE\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nA red triangular outline with the text `TRIANGLE` displayed below it.\n\n**Explanation:**\n\nThe program draws three straight lines joining three points.\n\nThe first line joins the first and second points, the second joins the second and third points, and the third completes the triangle.",
      },
      {
        question: "Write a program to draw concentric circles.",
        answer: "Concentric circles are circles that share the same centre but have different radii.\n\n**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    setcolor(WHITE);\n\n    circle(250, 200, 40);\n\n    circle(250, 200, 80);\n\n    circle(250, 200, 120);\n\n    outtextxy(200, 340, \"CONCENTRIC CIRCLES\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nThree circles with a common centre and different radii.\n\n**Explanation:**\n\nAll circles use the same centre coordinates:\n\n\\\\[ (x,y)=(250,200) \\\\]\n\nTheir radii are 40, 80 and 120 respectively.",
      },
      {
        question: "Write a program to draw a house using graphics functions.",
        answer: "**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    setbkcolor(BLACK);\n\n    cleardevice();\n\n    /* House body */\n\n    setcolor(WHITE);\n\n    rectangle(150, 180, 350, 350);\n\n    /* Roof */\n\n    line(150, 180, 250, 80);\n\n    line(250, 80, 350, 180);\n\n    /* Door */\n\n    rectangle(225, 260, 275, 350);\n\n    /* Left window */\n\n    rectangle(170, 210, 215, 250);\n\n    /* Right window */\n\n    rectangle(285, 210, 330, 250);\n\n    /* House title */\n\n    outtextxy(210, 370, \"MY HOUSE\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nA simple house containing a rectangular body, triangular roof, one door and two windows.\n\n**Explanation:**\n\nThe program combines `rectangle()`, `line()` and `outtextxy()` to create a simple drawing.",
      },
      {
        question: "Write a program to draw a filled rectangle using setfillstyle() and bar().",
        answer: "**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    setbkcolor(BLACK);\n\n    cleardevice();\n\n    setcolor(YELLOW);\n\n    setfillstyle(SOLID_FILL, RED);\n\n    bar(100, 100, 350, 250);\n\n    outtextxy(165, 270, \"FILLED RECTANGLE\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nA red-filled rectangular area with a yellow outline and a text label below it.\n\n**Explanation:**\n\nThe `setfillstyle()` function selects the solid red filling pattern.\n\nThe `bar()` function draws the filled rectangular area.\n\n# **Part 7. Challenging Questions – Unit 11**",
      },
      {
        question: "Write a program to draw a bar chart using graphics functions.",
        answer: "A bar chart is a graphical representation of numerical data using rectangular bars.\n\n**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    int values[5] = {50, 80, 120, 90, 150};\n\n    int i;\n    int x = 80;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    setbkcolor(BLACK);\n\n    cleardevice();\n\n    setcolor(WHITE);\n\n    line(50, 350, 550, 350);\n\n    line(50, 350, 50, 50);\n\n    for (i = 0; i < 5; i++)\n    {\n        setfillstyle(SOLID_FILL, i + 1);\n\n        bar(x, 350 - values[i], x + 50, 350);\n\n        x = x + 90;\n    }\n\n    outtextxy(200, 380, \"SAMPLE BAR CHART\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nFive vertical bars with different heights representing the values:\n\n```\n50, 80, 120, 90, 150\n```\n\n**Explanation:**\n\nThe program stores five numerical values in an array.\n\nA loop draws a rectangular bar for each value.\n\nThe height of each bar depends on the corresponding array element.",
      },
      {
        question: "Write a program to draw a simple pie chart using the pieslice() function.",
        answer: "**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    setbkcolor(BLACK);\n\n    cleardevice();\n\n    setcolor(WHITE);\n\n    /* First pie section */\n\n    setfillstyle(SOLID_FILL, RED);\n\n    pieslice(250, 200, 0, 120, 100);\n\n    /* Second pie section */\n\n    setfillstyle(SOLID_FILL, GREEN);\n\n    pieslice(250, 200, 120, 240, 100);\n\n    /* Third pie section */\n\n    setfillstyle(SOLID_FILL, BLUE);\n\n    pieslice(250, 200, 240, 360, 100);\n\n    outtextxy(190, 320, \"SAMPLE PIE CHART\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nA circular pie chart containing three differently coloured sectors.\n\n**Explanation:**\n\nThe `pieslice()` function draws filled sectors of a circle.\n\nThe program divides the full 360-degree circle into three equal sections.",
      },
      {
        question: "Write a program to draw a filled circle and display its colour using graphics functions.",
        answer: "**Program:**\n\n```\n#include <graphics.h>\n#include <conio.h>\n\nint main()\n{\n    int gd = DETECT;\n    int gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    setbkcolor(BLACK);\n\n    cleardevice();\n\n    setcolor(WHITE);\n\n    setfillstyle(SOLID_FILL, GREEN);\n\n    fillellipse(250, 200, 70, 70);\n\n    outtextxy(190, 290, \"GREEN CIRCLE\");\n\n    getch();\n\n    closegraph();\n\n    return 0;\n}\n```\n\n**Expected Graphics Output:**\n\nA green filled circular shape with the label `GREEN CIRCLE`.\n\n**Explanation:**\n\nThe `fillellipse()` function draws a filled ellipse.\n\nBy giving equal horizontal and vertical radii, it creates a filled circle.\n\n# **Part 8. Predict the Output and Debugging Practice – Unit 11**\n\nBecause graphics programs generate screen output rather than ordinary console text, predict-the-output questions in this unit mainly test which graphics operations occur and where.\n\n## **A. Predict the output**",
      },
      {
        question: "Trace the following program and state its exact result:\n\n```\n#include <graphics.h>\n\nint main()\n{\n    int gd = DETECT, gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    circle(200, 200, 50);\n\n    closegraph();\n\n    return 0;\n}\n```",
        answer: "The program initializes graphics mode and draws a circle with:\n\n- Centre: `(200, 200)`\n- Radius: `50`\n\nThe graphics window is then closed.",
      },
      {
        question: "Trace the following program and state its exact result:\n\n```\n#include <graphics.h>\n\nint main()\n{\n    int gd = DETECT, gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    setcolor(RED);\n\n    rectangle(100, 100, 300, 200);\n\n    closegraph();\n\n    return 0;\n}\n```",
        answer: "A rectangle is drawn using red as the drawing colour.\n\nIts corners are:\n\n- Upper-left: `(100,100)`\n- Lower-right: `(300,200)`",
      },
      {
        question: "Trace the following program and state its exact result:\n\n```\n#include <graphics.h>\n\nint main()\n{\n    int gd = DETECT, gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    setbkcolor(BLACK);\n\n    setcolor(YELLOW);\n\n    outtextxy(100, 100, \"HELLO\");\n\n    closegraph();\n\n    return 0;\n}\n```",
        answer: "The program sets a black background and displays the word `HELLO` in yellow at coordinate `(100,100)`.",
      },
      {
        question: "Trace the following program and state its exact result:\n\n```\n#include <graphics.h>\n#include <stdio.h>\n\nint main()\n{\n    int gd = DETECT, gm;\n\n    initgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n\n    putpixel(100, 100, RED);\n\n    printf(\"%d\", getpixel(100, 100));\n\n    closegraph();\n\n    return 0;\n}\n```",
        answer: "The program sets the pixel at `(100,100)` to red and prints the corresponding colour value.\n\nIn the traditional BGI palette, the constant `RED` normally has the value:\n\n```\n4\n```\n\nSo the usual output is:\n\n```\n4\n```\n\nThe exact colour numbering depends on the graphics implementation and palette.\n\n## **B. Find and correct the errors**",
      },
      {
        question: "Find the defect, explain it, and correct this code:\n\n```\nint gd = DETECT;\n\ninitgraph(gd, gm, \"C:\\\\TC\\\\BGI\");\n```",
        answer: "**Error:** The address operator is missing for the driver and mode variables, and `gm` must be declared.\n\n**Correct code:**\n\n```\nint gd = DETECT;\nint gm;\n\ninitgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n```",
      },
      {
        question: "Find the defect, explain it, and correct this code:\n\n```\ncircle(200, 200);\n```",
        answer: "**Error:** The radius argument is missing.\n\n**Correct code:**\n\n```\ncircle(200, 200, 50);\n```",
      },
      {
        question: "Find the defect, explain it, and correct this code:\n\n```\nrectangle(100, 100, 300);\n```",
        answer: "**Error:** The fourth coordinate is missing.\n\n**Correct code:**\n\n```\nrectangle(100, 100, 300, 200);\n```",
      },
      {
        question: "Find the defect, explain it, and correct this code:\n\n```\n#include <stdio.h>\n\ninitgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n```",
        answer: "**Error:** The graphics header file and driver/mode declarations are missing.\n\n**Correct code:**\n\n```\n#include <graphics.h>\n\nint gd = DETECT;\nint gm;\n\ninitgraph(&gd, &gm, \"C:\\\\TC\\\\BGI\");\n```",
      },
      {
        question: "Find the defect, explain it, and correct this code:\n\n```\nsetcolor(RED);\n\nsetbkcolor(WHITE);\n```",
        answer: "**Problem:** This code does not necessarily produce an error, but the two functions have different purposes. `setcolor()` changes the drawing colour; `setbkcolor()` changes the background colour.\n\n**Correct usage for a red circle on a white background:**\n\n```\nsetbkcolor(WHITE);\ncleardevice();\n\nsetcolor(RED);\ncircle(200, 200, 50);\n```",
      },
      {
        question: "Differentiate a pixel from resolution.",
        answer: "A pixel is one addressable picture element. Resolution describes the number of pixels along each dimension, such as 640 by 480. The actual maximum coordinate depends on the selected graphics mode and whether indexing starts at zero.",
      },
      {
        question: "Explain graphics driver, graphics mode and video adapter.",
        answer: "A graphics driver is software/library support for graphics operations; a graphics mode is a supported display configuration including coordinate and color capabilities; a video adapter is the hardware (or emulated display device) that produces visual output. They are related but not interchangeable.",
      },
      {
        question: "What is BGI and is it part of standard C?",
        answer: "BGI means Borland Graphics Interface, a legacy graphics API associated with Borland C environments. Its `graphics.h` functions are not part of ISO C. Programs require a compatible library, compiler integration and driver/configuration; an ordinary GCC environment does not provide it by default.",
      },
      {
        question: "Write a classic BGI program to draw a line, rectangle and circle, with initialization-error handling.",
        answer: "```c\n#include <graphics.h>\n#include <stdio.h>\nint main(void)\n{\n    int driver = DETECT, mode = 0;\n    initgraph(&driver, &mode, \"C:\\\\\\\\TC\\\\\\\\BGI\");\n    int error = graphresult();\n    if (error != grOk) {\n        fprintf(stderr, \"Graphics error: %s\\\\n\", grapherrormsg(error));\n        return 1;\n    }\n    line(20, 30, 180, 30);\n    rectangle(30, 60, 170, 140);\n    circle(250, 100, 40);\n    closegraph();\n    return 0;\n}\n```\nThis legacy example requires a BGI-compatible implementation and a valid driver path; it is not portable ISO C. In graphics mode it draws a horizontal segment, outlined rectangle and circle.",
      },
      {
        question: "Explain setcolor, setbkcolor and setfillstyle.",
        answer: "`setcolor(color)` sets the current outline/line/text color; `setbkcolor(color)` changes the background; `setfillstyle(pattern, color)` selects the fill used by filled primitives. The exact palette constants and available patterns depend on the BGI implementation and current mode.",
      },
      {
        question: "How do getpixel and putpixel work?",
        answer: "`putpixel(x,y,color)` assigns a color to a pixel in the current drawing area. `getpixel(x,y)` returns the color value at that location. Coordinates must be inside the current mode bounds; numeric color values depend on the palette/implementation.",
      },
      {
        question: "Explain why an initgraph driver path is environment-specific.",
        answer: "`initgraph` loads or selects a driver based on the chosen legacy BGI implementation. The path names a directory available on that machine and is not universal. The driver may be linked in or found elsewhere for compatible systems; follow the implementation’s documentation and inspect `graphresult()` after initialization.",
      },
    ],
  },
  {
    id: 'csit-2079-csc115-u11-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-csc115',
    unitId: 'csit-2079-csc115-u11',
    unitNumber: 11,
    resourceType: 'mcqs',
    title: 'Unit 11 — Multiple Choice Questions (MCQs)',
    summary: 'Interactive MCQs with verified answers and explanations.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Attempt each question before checking its answer.',
    questions: [
      {
        question: "Which statement about graphics.h is correct?",
        options: ["It is part of ISO C","It is a legacy/non-standard graphics interface","It is required by every GCC","It is a file I/O header"],
        correctIndex: 1,
        answer: "BGI graphics.h is a compiler/library-specific interface, not ISO C.",
      },
      {
        question: "What does a pixel represent?",
        options: ["A file position","An addressable picture element","A graphics driver","A text character only"],
        correctIndex: 1,
        answer: "A pixel is a picture element in a digital image or display.",
      },
      {
        question: "In classic BGI, where is the coordinate origin commonly placed?",
        options: ["Lower right","Upper left","Center in every mode","At (1,1) always"],
        correctIndex: 1,
        answer: "Traditional BGI coordinates generally start at the upper-left, with y increasing downward.",
      },
      {
        question: "What does DETECT request in classic initgraph usage?",
        options: ["Close graphics mode","Automatic driver detection","Set background color","Draw a circle"],
        correctIndex: 1,
        answer: "DETECT is used to request detection of a supported graphics driver/mode in classic BGI.",
      },
      {
        question: "What is the purpose of graphresult?",
        options: ["Read a pixel","Inspect a graphics initialization/operation error code","Set drawing color","Move the file pointer"],
        correctIndex: 1,
        answer: "graphresult provides a BGI graphics error code that should be checked.",
      },
      {
        question: "Which function draws a circle with center x,y and radius r?",
        options: ["circle(x,y,r)","ellipse(x,y,r)","arc(x,y,r)","line(x,y,r)"],
        correctIndex: 0,
        answer: "The traditional BGI circle form takes center coordinates and one radius.",
      },
      {
        question: "Which function sets the current drawing color?",
        options: ["setbkcolor","setcolor","setfillstyle","getpixel"],
        correctIndex: 1,
        answer: "setcolor chooses the current drawing/outline color.",
      },
      {
        question: "What does setfillstyle control?",
        options: ["Stream buffer","Fill pattern and color for filled primitives","Screen size","Text input"],
        correctIndex: 1,
        answer: "It sets a fill pattern and color for filled shapes such as bars.",
      },
      {
        question: "What does outtextxy(x,y,text) do?",
        options: ["Reads a string from file","Draws text at graphical coordinates","Moves cursor in terminal","Fills a polygon"],
        correctIndex: 1,
        answer: "It displays a text string at the specified graphics position in BGI.",
      },
      {
        question: "What does getpixel return?",
        options: ["A pointer","The color value at a pixel","Maximum x","A file status"],
        correctIndex: 1,
        answer: "getpixel reads the color value of the specified pixel.",
      },
      {
        question: "What does closegraph do?",
        options: ["Close a text file","Terminate the graphics mode/context","Clear the pixel only","Change graphics driver"],
        correctIndex: 1,
        answer: "It closes the graphics system in compatible BGI implementations.",
      },
      {
        question: "Why should a BGI example not be claimed as standard GCC code?",
        options: ["Because C has no functions","graphics.h is not supplied by ISO C or ordinary GCC by default","GCC cannot compile C99","BGI uses Java"],
        correctIndex: 1,
        answer: "The legacy graphics API requires a compatible external implementation and environment.",
      },
    ],
  },
];
