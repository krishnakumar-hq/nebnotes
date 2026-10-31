// Grade 11 Computer Science Unit 2: Number System and Conversion, Boolean Logic Learning Content
// Master CDC Curriculum & Ocean Compute Book XI Alignment (Approved by CDC Nepal)

import {
  ComputerSection,
  ComputerWorkedExample,
  ComputerMcq,
  ComputerWrittenQuestion,
} from './computerUnit1Learning';

export const COMPUTER_UNIT2_METADATA = {
  unitNumber: 2,
  title: 'Number System and Conversion, Boolean Logic',
  nepaliTitle: 'सङ्ख्या प्रणाली र रूपान्तरण, बुलियन तर्क',
  curriculumCode: 'CDC-CS11-U02',
  description:
    'Complete curriculum coverage: Positional and non-positional systems, decimal, binary, octal, hexadecimal representations, integral and fractional mutual conversions, binary arithmetic (addition, subtraction, multiplication), 1s and 2s complement subtraction, Boolean algebra theorems, 7 logic gates (AND, OR, NOT, NAND, NOR, XOR, XNOR) with truth tables, and De Morgan algebraic and truth-table proofs.',
  workingHours: 18,
  theoryMarks: 8,
};

export const COMPUTER_UNIT2_NOTES: ComputerSection[] = [
  {
    id: 'u02-sec-2-1',
    sectionNumber: '2.1',
    title: 'Number System and Conversion',
    learningOutcomes: [
      'Differentiate between positional and non-positional number systems.',
      'Define radix (base) and identify valid digits for decimal, binary, octal, and hexadecimal systems.',
      'Perform mutual base conversions across all four systems including fractional parts.',
      'Master binary addition, subtraction, and multiplication arithmetic.',
      'Perform binary subtraction using 1s complement and 2s complement methods with overflow handling.',
    ],
    visualId: 'number-base-comparison',
    summary:
      'Digital computers operate exclusively using binary electronic states. This section explores base radix principles, positional numeral expansions, systematic inter-base conversions, binary arithmetic, and complement subtraction.',
    content: `
### 2.1.1 Types of Number Systems

**Number System:** A structured mathematical technique for representing, naming, and manipulating quantities using symbols or digits.

#### 1. Non-Positional Number Systems
* In non-positional systems, symbols have fixed values regardless of the physical position they occupy within a number string.
* Calculation is performed by simple tally counting or cumulative addition/subtraction.
* *Examples:* Roman numeral system (I, V, X, L, C, D, M), ancient Egyptian hieroglyphic tallies.
* *Limitation:* Highly cumbersome for arithmetic operations (multiplication, division) and cannot represent fractional values easily.

#### 2. Positional Number Systems
* The value of each digit is determined by three factors:
  1. The absolute face value of the digit symbol itself.
  2. The radix (base) of the number system.
  3. The positional place value (weight) occupied by the digit, defined as an integral power of the base ($r^i$).

#### Radix Polynomial Expansion
Any number $N$ in a base $r$ with integer and fractional digits is evaluated mathematically as:
\\[
N_r = d_{n-1} r^{n-1} + d_{n-2} r^{n-2} + \\dots + d_1 r^1 + d_0 r^0 + d_{-1} r^{-1} + d_{-2} r^{-2} + \\dots + d_{-m} r^{-m}
\\]

#### The Four Positional Systems in Computer Science

| Number System | Radix (Base) | Allowed Digits / Symbols | Example Value | Binary Bit Equivalent per Digit |
|---|:---:|---|:---:|:---:|
| **Decimal** | $10$ | $0, 1, 2, 3, 4, 5, 6, 7, 8, 9$ | $(429)_{10}$ | - |
| **Binary** | $2$ | $0, 1$ | $(110101)_2$ | $1\\text{ bit}$ |
| **Octal** | $8$ | $0, 1, 2, 3, 4, 5, 6, 7$ | $(653)_8$ | $3\\text{ bits } (2^3 = 8)$ |
| **Hexadecimal** | $16$ | $0-9$ and $\\text{A}=10, \\text{B}=11, \\text{C}=12, \\text{D}=13, \\text{E}=14, \\text{F}=15$ | $(7\\text{B}2)_{16}$ | $4\\text{ bits } (2^4 = 16)$ |

---

### 2.1.2 Systematic Inter-Base Conversions

#### 1. Decimal to Other Bases (Binary, Octal, Hexadecimal)
* **Integer Part:** Repeatedly divide the decimal number by the target base $r$ until the quotient is $0$. Collect the remainders in reverse order (from bottom to top: **MSD to LSD**).
* **Fractional Part:** Repeatedly multiply the fractional part by the target base $r$. The integer carry becomes the next fractional digit. Collect carries from top to bottom.

#### 2. Other Bases to Decimal
* Multiply each digit of the number by its positional weight ($r^i$, where $i = 0, 1, 2, \\dots$ moving left from the radix point, and $i = -1, -2, \\dots$ moving right). Sum the evaluated products.

#### 3. Binary $\\leftrightarrow$ Octal Conversions
* **Binary to Octal:** Partition binary bits into groups of **3 bits** starting from the binary point (pad with leading/trailing zeros if needed). Replace each 3-bit group with its single octal digit equivalent ($000_2 = 0_8$ to $111_2 = 7_8$).
* **Octal to Binary:** Replace every single octal digit with its equivalent **3-bit binary group**.

#### 4. Binary $\\leftrightarrow$ Hexadecimal Conversions
* **Binary to Hexadecimal:** Partition binary bits into groups of **4 bits** starting from the binary point. Replace each 4-bit nibble with its corresponding hexadecimal symbol ($0000_2 = 0_{16}$ to $1111_2 = \\text{F}_{16}$).
* **Hexadecimal to Binary:** Replace every hexadecimal character with its equivalent **4-bit binary group**.

#### 5. Octal $\\leftrightarrow$ Hexadecimal Conversions
* The fastest, error-free path is to use **Binary as an intermediate bridge**:
  $$\\text{Octal} \\xrightarrow{\\text{3 bits}} \\text{Binary} \\xrightarrow{\\text{Group in 4 bits}} \\text{Hexadecimal}$$
  $$\\text{Hexadecimal} \\xrightarrow{\\text{4 bits}} \\text{Binary} \\xrightarrow{\\text{Group in 3 bits}} \\text{Octal}$$

---

### 2.1.3 Binary Arithmetic

#### Binary Addition Rules
* $0 + 0 = 0$
* $0 + 1 = 1$
* $1 + 0 = 1$
* $1 + 1 = 0$ with Carry of $1$ ($10_2 = 2_{10}$)
* $1 + 1 + 1 = 1$ with Carry of $1$ ($11_2 = 3_{10}$)

#### Binary Subtraction Rules
* $0 - 0 = 0$
* $1 - 0 = 1$
* $1 - 1 = 0$
* $0 - 1 = 1$ with a Borrow of $1$ from the next higher column (evaluating $10_2 - 1 = 1$)

#### Binary Multiplication Rules
* $0 \\times 0 = 0$
* $0 \\times 1 = 0$
* $1 \\times 0 = 0$
* $1 \\times 1 = 1$

---

### 2.1.4 Binary Subtraction using 1's and 2's Complement Methods

Modern arithmetic logic units (ALUs) carry out subtraction exclusively using **adder circuits** by converting the subtrahend into its complement.

#### Definitions
* **1's Complement:** Invert every bit of the binary string (replace all $1$s with $0$s and all $0$s with $1$s).
* **2's Complement:** Add $1$ to the 1's complement of the number:
  $$\\text{2's Complement}(N) = \\text{1's Complement}(N) + 1$$

#### 1. Binary Subtraction using 1's Complement
To compute $M - S$ (Minuend $-$ Subtrahend):
1. Equalize bit-widths of $M$ and $S$ by prepending leading zeros to $S$ if necessary.
2. Obtain the 1's complement of the subtrahend $S$.
3. Add the 1's complement of $S$ to $M$ using standard binary addition.
4. **Inspect the Result:**
   * **If an End-Around Carry (overflow bit) occurs:** The result is **positive**. Add the carry bit ($+1$) to the least significant bit (LSB) of the sum to yield the true difference.
   * **If NO End-Around Carry occurs:** The result is **negative**. Take the 1's complement of the sum and place a negative sign ($-$) in front of the answer.

#### 2. Binary Subtraction using 2's Complement
To compute $M - S$:
1. Equalize bit-widths of $M$ and $S$ by padding leading zeros to $S$.
2. Obtain the 2's complement of the subtrahend $S$ (Invert bits and add $1$).
3. Add the 2's complement of $S$ to $M$.
4. **Inspect the Result:**
   * **If an End-Carry occurs:** The result is **positive**. Simply **discard / drop** the end carry bit; the remaining bits form the final positive answer.
   * **If NO End-Carry occurs:** The result is **negative**. Take the 2's complement of the resulting sum and attach a negative sign ($-$) in front.
`,
  },
  {
    id: 'u02-sec-2-2',
    sectionNumber: '2.2',
    title: 'Logic Function and Boolean Algebra',
    learningOutcomes: [
      'Explain the mathematical origins and principles of Boolean algebra.',
      'Construct complete truth tables for single and multi-variable logic functions.',
      'State and apply the Duality Principle in Boolean algebra.',
      'Prove all fundamental Boolean algebraic laws (identity, idempotent, complement, involution, distributive, absorption).',
      'State, algebraically prove, and verify by truth table De Morgan\'s First and Second Theorems.',
      'Draw standard logic circuit symbols and construct truth tables for all 7 logic gates.',
      'Demonstrate the functional universality of NAND and NOR gates.',
    ],
    visualId: 'logic-gates-diagram',
    summary:
      'Boolean algebra is the algebraic backbone of digital hardware logic. This section covers Boolean variables, truth tables, logic gates, algebraic simplification, and De Morgan duality proofs.',
    content: `
### 2.2.1 Introduction to Boolean Algebra

**Boolean Algebra:** A specialized branch of mathematics formulated by English mathematician **George Boole** in his 1854 treatise *An Investigation of the Laws of Thought*. Unlike conventional numerical algebra where variables take infinite real values, Boolean variables are two-valued (bivalent) and can assume only one of two logical states:
* $\\text{TRUE} = 1 = \\text{HIGH Voltage} = \\text{Closed Switch}$
* $\\text{FALSE} = 0 = \\text{LOW Voltage} = \\text{Open Switch}$

#### Fundamental Definitions
* **Truth Table:** A structured tabular matrix displaying all possible combinations of binary input values ($2^n$ rows for $n$ variables) alongside the resulting truth value for a specific Boolean expression.
* **Boolean Variable:** A symbol (such as $A, B, X, Y$) representing an arbitrary binary value ($0$ or $1$).
* **Boolean Function / Expression:** An algebraic expression formed from binary variables, logical operators ($\\cdot, +, \\bar{}$), and parentheses that evaluates to a binary state.
* **Literal:** A single variable appearance in complemented ($\\bar{A}$) or uncomplemented ($A$) form.

#### Principle of Duality
The **Duality Principle** states that any valid Boolean identity remains valid if:
1. Every logical AND operator ($\\cdot$) is swapped with logical OR ($+$), and vice versa.
2. Every identity constant $0$ is swapped with $1$, and vice versa.
3. Variable literals remain unchanged.
*Example:* The dual of $A + 0 = A$ is $A \\cdot 1 = A$.

---

### 2.2.2 Fundamental Laws of Boolean Algebra

| Law Name | OR Form ($+$) | AND Form ($\\cdot$) | Dual Relationship |
|---|---|---|---|
| **Identity Law** | $A + 0 = A$ | $A \\cdot 1 = A$ | Dual pair |
| **Null / Annulment Law** | $A + 1 = 1$ | $A \\cdot 0 = 0$ | Dual pair |
| **Idempotent Law** | $A + A = A$ | $A \\cdot A = A$ | Dual pair |
| **Inverse / Complement Law**| $A + \\bar{A} = 1$ | $A \\cdot \\bar{A} = 0$ | Dual pair |
| **Double Negation (Involution)** | $\\overline{\\bar{A}} = A$ | - | Self-dual |
| **Commutative Law** | $A + B = B + A$ | $A \\cdot B = B \\cdot A$ | Dual pair |
| **Associative Law** | $A + (B + C) = (A + B) + C$ | $A \\cdot (B \\cdot C) = (A \\cdot B) \\cdot C$ | Dual pair |
| **Distributive Law** | $A \\cdot (B + C) = A \\cdot B + A \\cdot C$ | $A + (B \\cdot C) = (A + B) \\cdot (A + C)$ | Dual pair |
| **Absorption Law** | $A + A \\cdot B = A$ | $A \\cdot (A + B) = A$ | Dual pair |

---

### 2.2.3 De Morgan's Theorems

Augustus De Morgan formulated two fundamental theorems establishing the mathematical equivalence between complemented products and sums.

#### De Morgan's First Theorem
> "The complement of a logical sum (OR) of two or more Boolean variables is equal to the logical product (AND) of their individual complements."
\\[
\\overline{A + B} = \\bar{A} \\cdot \\bar{B}
\\]

##### Truth Table Proof:
| $A$ | $B$ | $\\bar{A}$ | $\\bar{B}$ | $A + B$ | $\\overline{A + B}$ | $\\bar{A} \\cdot \\bar{B}$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | 0 | 1 | 1 | 0 | **1** | **1** |
| 0 | 1 | 1 | 0 | 1 | **0** | **0** |
| 1 | 0 | 0 | 1 | 1 | **0** | **0** |
| 1 | 1 | 0 | 0 | 1 | **0** | **0** |

*Conclusion:* The column for $\\overline{A + B}$ is identical to $\\bar{A} \\cdot \\bar{B}$ across all four input combinations ($1, 0, 0, 0$). Hence, $\\overline{A + B} = \\bar{A} \\cdot \\bar{B}$ is proven.

#### De Morgan's Second Theorem
> "The complement of a logical product (AND) of two or more Boolean variables is equal to the logical sum (OR) of their individual complements."
\\[
\\overline{A \\cdot B} = \\bar{A} + \\bar{B}
\\]

##### Truth Table Proof:
| $A$ | $B$ | $\\bar{A}$ | $\\bar{B}$ | $A \\cdot B$ | $\\overline{A \\cdot B}$ | $\\bar{A} + \\bar{B}$ |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | 0 | 1 | 1 | 0 | **1** | **1** |
| 0 | 1 | 1 | 0 | 0 | **1** | **1** |
| 1 | 0 | 0 | 1 | 0 | **1** | **1** |
| 1 | 1 | 0 | 0 | 1 | **0** | **0** |

*Conclusion:* The column for $\\overline{A \\cdot B}$ is identical to $\\bar{A} + \\bar{B}$ for all four input combinations ($1, 1, 1, 0$). Hence, $\\overline{A \\cdot B} = \\bar{A} + \\bar{B}$ is proven.

---

### 2.2.4 The Seven Logic Gates

**Logic Gate:** An electronic semiconductor circuit that has one or more binary inputs and produces a single binary output based on a specific logical operation.

#### 1. Basic Gates
* **AND Gate:** Output is $1$ if and only if **all** inputs are $1$. Boolean: $Y = A \\cdot B$.
* **OR Gate:** Output is $1$ if **at least one** input is $1$. Boolean: $Y = A + B$.
* **NOT Gate (Inverter):** Output is the complement of the single input. Boolean: $Y = \\bar{A}$.

#### 2. Universal Gates
A gate is termed **universal** if any arbitrary Boolean logic function (AND, OR, NOT) can be synthesized using exclusively that single gate type.
* **NAND Gate (NOT-AND):** Output is $0$ only when all inputs are $1$. Boolean: $Y = \\overline{A \\cdot B}$.
* **NOR Gate (NOT-OR):** Output is $1$ only when all inputs are $0$. Boolean: $Y = \\overline{A + B}$.

#### 3. Exclusive (Special) Gates
* **XOR Gate (Exclusive-OR):** Output is $1$ if the inputs are **different** (odd parity detector). Boolean: $Y = A \\oplus B = \\bar{A}B + A\\bar{B}$.
* **XNOR Gate (Exclusive-NOR / Equivalence Gate):** Output is $1$ if the inputs are **identical** (even parity detector). Boolean: $Y = \\overline{A \\oplus B} = AB + \\bar{A}\\bar{B}$.

#### Comprehensive Truth Table for All 7 Logic Gates

| $A$ | $B$ | NOT ($A$) | AND ($A \\cdot B$) | OR ($A + B$) | NAND ($\\overline{AB}$) | NOR ($\\overline{A+B}$) | XOR ($A \\oplus B$) | XNOR ($\\overline{A \\oplus B}$) |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 1 |

---

### 2.2.5 Universality of NAND and NOR Gates

#### Synthesizing Basic Gates Using Only NAND Gates
1. **NOT Gate from NAND:** Tie both inputs together: $Y = \\overline{A \\cdot A} = \\bar{A}$.
2. **AND Gate from NAND:** Invert a NAND output using a second NAND gate: $Y = \\overline{\\overline{A \\cdot B}} = A \\cdot B$.
3. **OR Gate from NAND:** Invert both inputs with individual NAND gates, then feed into a third NAND gate:
   \\[
   Y = \\overline{\\bar{A} \\cdot \\bar{B}} = \\overline{\\bar{A}} + \\overline{\\bar{B}} = A + B \\quad (\\text{De Morgan})
   \\]

#### Synthesizing Basic Gates Using Only NOR Gates
1. **NOT Gate from NOR:** Tie both inputs together: $Y = \\overline{A + A} = \\bar{A}$.
2. **OR Gate from NOR:** Invert a NOR output with a second NOR gate: $Y = \\overline{\\overline{A + B}} = A + B$.
3. **AND Gate from NOR:** Invert both inputs with individual NOR gates, then feed into a third NOR gate:
   \\[
   Y = \\overline{\\bar{A} + \\bar{B}} = \\overline{\\bar{A}} \\cdot \\overline{\\bar{B}} = A \\cdot B \\quad (\\text{De Morgan})
   \\]
`,
  },
];

export const COMPUTER_UNIT2_WORKED_EXAMPLES: ComputerWorkedExample[] = [
  {
    id: 'u02-ex-01',
    title: 'Decimal to Binary Conversion (Integer and Fractional)',
    problem: 'Convert the decimal number $(53.625)_{10}$ into its exact binary equivalent.',
    given: {
      'Decimal Integer Part': '53',
      'Decimal Fractional Part': '0.625',
    },
    required: 'Equivalent binary representation $(N)_2$',
    formula: '\\text{Successive division by 2 for integer; successive multiplication by 2 for fraction}',
    steps: [
      'Step 1: Integer Conversion (53 / 2):',
      '  53 / 2 = 26 remainder 1 (LSD)',
      '  26 / 2 = 13 remainder 0',
      '  13 / 2 = 6 remainder 1',
      '  6 / 2 = 3 remainder 0',
      '  3 / 2 = 1 remainder 1',
      '  1 / 2 = 0 remainder 1 (MSD)',
      '  Read remainders from bottom to top: $(53)_{10} = (110101)_2$',
      'Step 2: Fractional Conversion (0.625 x 2):',
      '  0.625 x 2 = 1.250 -> Carry 1 (MSD of fraction)',
      '  0.250 x 2 = 0.500 -> Carry 0',
      '  0.500 x 2 = 1.000 -> Carry 1 (LSD of fraction)',
      '  Fraction terminates at 0. Read carries top to bottom: $(0.625)_{10} = (0.101)_2$',
      'Step 3: Combine: $(53.625)_{10} = (110101.101)_2$',
    ],
    result: '(110101.101)₂',
    explanation:
      'The integer portion $53$ yields $110101_2$ via successive division. The fractional component $0.625 = 1/2 + 0/4 + 1/8$ converts exactly to $0.101_2$.',
  },
  {
    id: 'u02-ex-02',
    title: 'Hexadecimal to Octal via Binary Bridge',
    problem: 'Convert the hexadecimal number $(\\text{AB}5)_{16}$ into the octal number system.',
    given: {
      'Hexadecimal Number': 'AB5',
      'Hex Digit Values': 'A = 1010₂, B = 1011₂, 5 = 0101₂',
    },
    required: 'Octal equivalent $(N)_8$',
    formula: '\\text{Hex} \\xrightarrow{4\\text{-bit groups}} \\text{Binary} \\xrightarrow{3\\text{-bit groups}} \\text{Octal}',
    steps: [
      'Step 1: Convert each hex digit to 4-bit binary nibbles:',
      '  A = 1010',
      '  B = 1011',
      '  5 = 0101',
      '  Full binary string: $(101010110101)_2$',
      'Step 2: Regroup binary bits into groups of 3 starting from right:',
      '  (101) (010) (110) (101)',
      'Step 3: Convert each 3-bit group to its octal value:',
      '  101₂ = 5₈',
      '  010₂ = 2₈',
      '  110₂ = 6₈',
      '  101₂ = 5₈',
      'Step 4: Concatenate: $(\\text{AB}5)_{16} = (5265)_8$',
    ],
    result: '(5265)₈',
    explanation:
      'Converting through the binary representation guarantees error-free translation between powers-of-two number bases without needing intermediate decimal multiplication.',
  },
  {
    id: 'u02-ex-03',
    title: 'Binary Subtraction using 1\'s Complement Method',
    problem: 'Subtract $(11)_{10} = (1011)_2$ from $(14)_{10} = (1110)_2$ using the 1\'s complement method.',
    given: {
      'Minuend (M)': '1110₂ (14₁₀)',
      'Subtrahend (S)': '1011₂ (11₁₀)',
    },
    required: 'Difference M - S using 1s complement method',
    formula: 'M + \\text{1\'s Comp}(S) + \\text{End-Around Carry}',
    steps: [
      'Step 1: Equalize bit lengths: Both numbers have 4 bits ($M = 1110, S = 1011$).',
      'Step 2: Find 1\'s complement of subtrahend (1011): Invert bits -> $0100_2$.',
      'Step 3: Add 1\'s complement to minuend:',
      '    1 1 1 0   (14)',
      '  + 0 1 0 0   (1\'s complement of 11)',
      '  ---------',
      '  1 0 0 1 0   (Sum has 5 bits; leftmost 1 is End-Around Carry)',
      'Step 4: An end-around carry occurred, indicating a positive result. Add carry bit to LSB:',
      '    0 0 1 0',
      '        + 1',
      '    -------',
      '    0 0 1 1',
    ],
    result: '(0011)₂ = 3₁₀ (Positive)',
    explanation:
      'Because $14 > 11$, an end-around carry is generated. Adding this end-around carry to the least significant bit completes the 1\'s complement subtraction, yielding $0011_2 = 3_{10}$.',
  },
  {
    id: 'u02-ex-04',
    title: 'Binary Subtraction using 2\'s Complement Method (Negative Result)',
    problem: 'Subtract $(25)_{10} = (11001)_2$ from $(17)_{10} = (10001)_2$ using the 2\'s complement method.',
    given: {
      'Minuend (M)': '10001₂ (17₁₀)',
      'Subtrahend (S)': '11001₂ (25₁₀)',
    },
    required: 'Difference M - S using 2s complement method',
    formula: 'M + \\text{2\'s Comp}(S)',
    steps: [
      'Step 1: Check bit length: Both operands have 5 bits ($M = 10001, S = 11001$).',
      'Step 2: Find 2\'s complement of subtrahend (11001):',
      '  1\'s complement: 00110',
      '  Add 1: 00110 + 1 = 00111',
      'Step 3: Add 2\'s complement of S to M:',
      '    1 0 0 0 1   (17)',
      '  + 0 0 1 1 1   (2\'s complement of 25)',
      '  -----------',
      '    1 1 0 0 0   (Sum is 5 bits)',
      'Step 4: Check for end carry: NO end-carry occurred. This signifies the result is NEGATIVE.',
      'Step 5: The magnitude is the 2\'s complement of the sum:',
      '  1\'s complement of 11000: 00111',
      '  Add 1: 00111 + 1 = 01000₂ (= 8₁₀)',
      'Step 6: Attach negative sign: Result = -(01000)₂ = -8₁₀.',
    ],
    result: '-(01000)₂ = -8₁₀',
    explanation:
      'When the minuend is smaller than the subtrahend ($17 - 25 = -8$), no carry-out is produced. Taking the 2\'s complement of the resulting sum yields the magnitude $8$, confirming the negative result $-8$.',
  },
  {
    id: 'u02-ex-05',
    title: 'Boolean Expression Complement using De Morgan\'s Theorem',
    problem: 'Find the complement of the Boolean function $F = A\\bar{B}C + AB\\bar{C}$ and simplify the expression.',
    given: {
      'Boolean Function': 'F = A B\' C + A B C\'',
    },
    required: 'Complemented function F\' in simplified form',
    formula: '\\overline{X + Y} = \\bar{X} \\cdot \\bar{Y}, \\quad \\overline{X \\cdot Y} = \\bar{X} + \\bar{Y}',
    steps: [
      'Step 1: Apply global complement: $F\' = \\overline{(A\\bar{B}C) + (AB\\bar{C})}$.',
      'Step 2: Apply De Morgan\'s First Theorem ($(\\overline{X+Y} = \\bar{X} \\cdot \\bar{Y}$):',
      '  $F\' = \\overline{(A\\bar{B}C)} \\cdot \\overline{(AB\\bar{C})}$.',
      'Step 3: Apply De Morgan\'s Second Theorem to each product term ($(\\overline{X \\cdot Y \\cdot Z} = \\bar{X} + \\bar{Y} + \\bar{Z}$):',
      '  $\\overline{A\\bar{B}C} = \\bar{A} + \\bar{\\bar{B}} + \\bar{C} = \\bar{A} + B + \\bar{C}$',
      '  $\\overline{AB\\bar{C}} = \\bar{A} + \\bar{B} + \\bar{\\bar{C}} = \\bar{A} + \\bar{B} + C$',
      'Step 4: Multiply the sum terms: $F\' = (\\bar{A} + B + \\bar{C})(\\bar{A} + \\bar{B} + C)$.',
      'Step 5: Distribute and simplify using Boolean laws:',
      '  $F\' = \\bar{A} + (B + \\bar{C})(\\bar{B} + C)$',
      '  $= \\bar{A} + B\\bar{B} + BC + \\bar{C}\\bar{B} + \\bar{C}C$',
      '  Since $B\\bar{B} = 0$ and $\\bar{C}C = 0$:',
      '  $F\' = \\bar{A} + BC + \\bar{B}\\bar{C}$.',
    ],
    result: 'F\' = A\' + B C + B\' C\'',
    explanation:
      'Applying De Morgan theorems transforms the original sum of products into a product of sums, which simplifies algebraically to $\\bar{A} + BC + \\bar{B}\\bar{C}$.',
  },
];

export const COMPUTER_UNIT2_MCQS: ComputerMcq[] = [
  {
    id: 'u02-mcq-01',
    questionNumber: 1,
    question: 'What is the radix (base) of the hexadecimal number system?',
    choices: ['2', '8', '10', '16'],
    correctIndex: 3,
    explanation:
      'The hexadecimal number system has a base of 16, utilizing 16 unique symbols: the decimal digits 0 through 9 and letters A through F (representing values 10 to 15).',
  },
  {
    id: 'u02-mcq-02',
    questionNumber: 2,
    question: 'How many binary bits are required to represent a single octal digit?',
    choices: ['2 bits', '3 bits', '4 bits', '8 bits'],
    correctIndex: 1,
    explanation:
      'Since 2³ = 8, each octal digit (0 to 7) maps exactly to a unique 3-bit binary group (000₂ to 111₂).',
  },
  {
    id: 'u02-mcq-03',
    questionNumber: 3,
    question: 'Which of the following Boolean expressions represents De Morgan\'s First Law?',
    choices: [
      '(A · B)\' = A\' · B\'',
      '(A + B)\' = A\' · B\'',
      '(A + B)\' = A\' + B\'',
      'A + A\' = 1',
    ],
    correctIndex: 1,
    explanation:
      'De Morgan\'s First Law states that the complement of a logical sum equals the logical product of the complements: (A + B)\' = A\' · B\'.',
  },
  {
    id: 'u02-mcq-04',
    questionNumber: 4,
    question: 'Which of the following logic gates produces an output of 1 ONLY when all its inputs are 0?',
    choices: ['AND gate', 'NAND gate', 'NOR gate', 'XOR gate'],
    correctIndex: 2,
    explanation:
      'A NOR gate (NOT-OR) outputs 1 only when all inputs are 0; if any input is 1, the OR operation produces 1, which the inverter turns into 0.',
  },
  {
    id: 'u02-mcq-05',
    questionNumber: 5,
    question: 'What is the 2\'s complement of the binary number 101100₂?',
    choices: ['010011₂', '010100₂', '010101₂', '101101₂'],
    correctIndex: 1,
    explanation:
      '1\'s complement of 101100₂ is 010011₂. Adding 1: 010011₂ + 1 = 010100₂.',
  },
  {
    id: 'u02-mcq-06',
    questionNumber: 6,
    question: 'Which logic gates are referred to as "universal gates"?',
    choices: ['AND and OR', 'NOT and XOR', 'NAND and NOR', 'XOR and XNOR'],
    correctIndex: 2,
    explanation:
      'NAND and NOR gates are universal gates because any combinational logic function (AND, OR, NOT) can be synthesized using exclusively NAND or exclusively NOR gates.',
  },
  {
    id: 'u02-mcq-07',
    questionNumber: 7,
    question: 'The output of an XOR (Exclusive-OR) gate is 1 when:',
    choices: [
      'Both inputs are 1',
      'Both inputs are 0',
      'The inputs are different (one is 1 and the other is 0)',
      'Neither input is 1',
    ],
    correctIndex: 2,
    explanation:
      'An XOR gate acts as an odd parity detector and inequality detector: its output is 1 when the inputs differ ($0 \\oplus 1 = 1$ and $1 \\oplus 0 = 1$), and 0 when they match ($0 \\oplus 0 = 0$ and $1 \\oplus 1 = 0$).',
  },
  {
    id: 'u02-mcq-08',
    questionNumber: 8,
    question: 'In 1\'s complement binary subtraction, what step must be taken if an end-around carry occurs?',
    choices: [
      'Discard the carry and attach a negative sign',
      'Add 1 to the least significant bit (LSB) of the sum',
      'Invert all the bits of the result',
      'Multiply the result by 2',
    ],
    correctIndex: 1,
    explanation:
      'In 1\'s complement subtraction, an end-around carry signifies a positive difference; adding that carry bit to the LSB (end-around carry addition) yields the correct final answer.',
  },
  {
    id: 'u02-mcq-09',
    questionNumber: 9,
    question: 'What is the decimal equivalent of the binary number (10101)₂?',
    choices: ['17', '19', '21', '23'],
    correctIndex: 2,
    explanation:
      'Position expansion: 1 x 2⁴ + 0 x 2³ + 1 x 2² + 0 x 2¹ + 1 x 2⁰ = 16 + 0 + 4 + 0 + 1 = 21.',
  },
  {
    id: 'u02-mcq-10',
    questionNumber: 10,
    question: 'According to the Boolean Absorption Law, what does A + A · B simplify to?',
    choices: ['A · B', 'A + B', 'A', 'B'],
    correctIndex: 2,
    explanation:
      'By factoring: A + A · B = A · (1 + B). Since 1 + B = 1, A · 1 = A. Thus, A + A · B = A.',
  },
];

export const COMPUTER_UNIT2_EXERCISES_WRITTEN: ComputerWrittenQuestion[] = [
  // 1. Very short questions answer (Section 2.2 p. 95)
  {
    id: 'u02-vsq-01',
    questionNumber: 1,
    category: 'very-short',
    title: 'Very Short Answer Questions (Complete Set)',
    prompt: 'Answer the following questions in concise, accurate technical terms:',
    subparts: [
      {
        label: 'a',
        prompt: 'Who invented Boolean Algebra and when?',
        answer:
          '**Inventor & Date:** Boolean Algebra was invented by English mathematician **George Boole** in **1854 AD**, published in his landmark treatise *An Investigation of the Laws of Thought*.',
      },
      {
        label: 'b',
        prompt: 'What is a truth table?',
        answer:
          '**Truth Table:** A structured mathematical table that lists all possible binary combinations of input variables ($2^n$ combinations for $n$ variables) and specifies the resulting output state for a Boolean function.',
      },
      {
        label: 'c',
        prompt: 'Define operator, operand, and operation.',
        answer:
          '**Definitions:**\n' +
          '* **Operator:** A mathematical symbol representing a logical action (such as $\\cdot$ for AND, $+$ for OR, $\\bar{}$ for NOT).\n' +
          '* **Operand:** The data variables or constant inputs upon which the operator acts (such as $A$ and $B$).\n' +
          '* **Operation:** The actual process or logical evaluation executed on the operands by the operator.',
      },
      {
        label: 'd',
        prompt: 'Write the symbols used for AND, OR, and NOT gate.',
        answer:
          '**Logic Gate Symbols:**\n' +
          '* **AND Gate:** Represented by a D-shaped symbol with flat input side and rounded output ($Y = A \\cdot B$).\n' +
          '* **OR Gate:** Represented by a curved shield-shaped symbol with concave input side and pointed output ($Y = A + B$).\n' +
          '* **NOT Gate:** Represented by a triangle with a small inversion bubble on its output apex ($Y = \\bar{A}$).',
      },
      {
        label: 'e',
        prompt: 'Which gates are known as universal gates?',
        answer:
          '**Universal Gates:** The **NAND gate** and the **NOR gate** are known as universal gates because any standard logic circuit or Boolean expression can be implemented using only NAND or only NOR gates.',
      },
    ],
  },

  // 2. Short questions answer (Section 2.1 p. 77)
  {
    id: 'u02-sq-01',
    questionNumber: 2,
    category: 'short',
    title: 'Short Answer Questions on Number Systems (Section 2.1 Complete)',
    prompt: 'Provide complete, structured answers with calculations:',
    subparts: [
      {
        label: 'a',
        prompt: 'What do you mean by number system? List the different types of number system with their base value.',
        answer:
          '**Number System:** A formalized mathematical system for expressing numbers and quantities using a defined set of digits or symbols.\n\n' +
          '**The Four Types:**\n' +
          '1. **Binary Number System:** Base $2$ (Digits: $0, 1$)\n' +
          '2. **Octal Number System:** Base $8$ (Digits: $0, 1, 2, 3, 4, 5, 6, 7$)\n' +
          '3. **Decimal Number System:** Base $10$ (Digits: $0, 1, 2, 3, 4, 5, 6, 7, 8, 9$)\n' +
          '4. **Hexadecimal Number System:** Base $16$ (Symbols: $0-9$ and $\\text{A}=10, \\text{B}=11, \\text{C}=12, \\text{D}=13, \\text{E}=14, \\text{F}=15$)',
      },
      {
        label: 'b',
        prompt: 'What is the Octal number system? Convert (AB5)₁₆ into the octal number system.',
        answer:
          '**Octal System:** A positional number system with a radix of 8, utilizing digits 0 through 7. Each octal digit represents a 3-bit binary group.\n\n' +
          '**Conversion of $(\\text{AB}5)_{16}$ to Octal:**\n' +
          '1. Convert each hex digit to 4-bit binary: $\\text{A} = 1010_2$, $\\text{B} = 1011_2$, $5 = 0101_2$.\n' +
          '2. Binary string: $101010110101_2$.\n' +
          '3. Regroup into 3-bit clusters from right: $(101)(010)(110)(101)_2$.\n' +
          '4. Translate to octal: $101_2 = 5$, $010_2 = 2$, $110_2 = 6$, $101_2 = 5$.\n' +
          '5. **Result:** $(\\text{AB}5)_{16} = (5265)_8$.',
      },
      {
        label: 'c',
        prompt: 'Define base or radix of a number system.',
        answer:
          '**Radix (Base):** The total number of unique digit symbols or characters available in a specific positional number system. For example, decimal has radix $10$, binary has radix $2$, octal has radix $8$, and hexadecimal has radix $16$.',
      },
      {
        label: 'd',
        prompt: 'Differentiate between positional and non-positional number systems.',
        answer:
          '**Positional vs Non-Positional:**\n' +
          '* **Positional Number System:** The value of a digit depends on its face value, system base, and positional place weight ($r^i$). Arithmetic operations are straightforward (e.g., Decimal, Binary).\n' +
          '* **Non-Positional Number System:** Symbols hold fixed absolute values regardless of position. Values are calculated by simple addition/tallying, making arithmetic operations complex (e.g., Roman numerals).',
      },
      {
        label: 'e',
        prompt: 'What is the octal number system? Convert (356)₁₀ into base 8.',
        answer:
          '**Octal System:** Base 8 positional numeral system using digits $0-7$.\n\n' +
          '**Conversion of $(356)_{10}$ to Base 8 (Repeated Division):**\n' +
          '* $356 / 8 = 44$ remainder $4$ (LSD)\n' +
          '* $44 / 8 = 5$ remainder $4$\n' +
          '* $5 / 8 = 0$ remainder $5$ (MSD)\n' +
          '* Read from bottom to top: **$(356)_{10} = (544)_8**$.',
      },
      {
        label: 'f',
        prompt: 'What is the Hexadecimal number system? Convert (ABC)₁₆ into Binary number.',
        answer:
          '**Hexadecimal System:** Base 16 positional system using symbols $0-9$ and $\\text{A}-\\text{F}$.\n\n' +
          '**Conversion of $(\\text{ABC})_{16}$ to Binary:**\n' +
          '* $\\text{A}_{16} = 1010_2$\n' +
          '* $\\text{B}_{16} = 1011_2$\n' +
          '* $\\text{C}_{16} = 1100_2$\n' +
          '* Combine nibbles: **$(\\text{ABC})_{16} = (101010111100)_2**$.',
      },
      {
        label: 'g',
        prompt: 'What is the binary number system? Convert (520)₁₀ into base 16.',
        answer:
          '**Binary System:** Base 2 positional system using only bits $0$ and $1$.\n\n' +
          '**Conversion of $(520)_{10}$ to Base 16 (Repeated Division):**\n' +
          '* $520 / 16 = 32$ remainder $8$ (LSD)\n' +
          '* $32 / 16 = 2$ remainder $0$\n' +
          '* $2 / 16 = 0$ remainder $2$ (MSD)\n' +
          '* Read bottom to top: **$(520)_{10} = (208)_{16}**$.',
      },
      {
        label: 'h',
        prompt: 'What is the decimal number system? Convert (10101011)₂ into base 10.',
        answer:
          '**Decimal System:** Base 10 positional system utilizing digits $0$ through $9$.\n\n' +
          '**Conversion of $(10101011)_2$ to Base 10:**\n' +
          '* $1 \\times 2^7 + 0 \\times 2^6 + 1 \\times 2^5 + 0 \\times 2^4 + 1 \\times 2^3 + 0 \\times 2^2 + 1 \\times 2^1 + 1 \\times 2^0$\n' +
          '* $= 128 + 0 + 32 + 0 + 8 + 0 + 2 + 1 = 171$.\n' +
          '* **Result:** **$(10101011)_2 = (171)_{10}**$.',
      },
      {
        label: 'i',
        prompt: 'What do you mean by 2\'s and 1\'s complement of a binary number?',
        answer:
          '**1\'s and 2\'s Complement:**\n' +
          '* **1\'s Complement:** Formed by bitwise inversion: every $1$ is swapped for $0$, and every $0$ is swapped for $1$.\n' +
          '* **2\'s Complement:** Formed by adding $1$ to the 1\'s complement: $\\text{2\'s Comp} = \\text{1\'s Comp} + 1$. Used universally in computer ALUs for signed integer arithmetic and subtraction.',
      },
    ],
  },

  // 3. Short questions answer (Section 2.2 p. 95)
  {
    id: 'u02-sq-02',
    questionNumber: 3,
    category: 'short',
    title: 'Short Answer Questions on Boolean Algebra and Logic Gates (Section 2.2 Complete a to o)',
    prompt: 'Provide complete, structured answers with truth tables and derivations:',
    subparts: [
      {
        label: 'a',
        prompt: 'Define truth table, operators, and operands with suitable examples.',
        answer:
          '**Definitions:**\n' +
          '* **Truth Table:** A matrix displaying all permutations of binary input values and the evaluated output for a logic function (e.g. 4 rows for 2 inputs).\n' +
          '* **Operator:** A symbol indicating a logical operation, such as $+$ (OR), $\\cdot$ (AND), and $\\bar{}$ (NOT).\n' +
          '* **Operand:** The variables or constants acted upon by an operator (e.g., in $A + B$, $A$ and $B$ are operands).',
      },
      {
        label: 'b',
        prompt: 'Differentiate between operator, operand, and operation with suitable example.',
        answer:
          '**Example: $Y = A \\cdot B$**\n' +
          '* **Operands:** $A$ and $B$ (the input data variables).\n' +
          '* **Operator:** $\\cdot$ (the symbol indicating logical conjunction).\n' +
          '* **Operation:** The logical AND evaluation that produces $Y=1$ only when both $A=1$ and $B=1$.',
      },
      {
        label: 'c',
        prompt: 'Define Boolean algebra. Describe unique features of Boolean algebra.',
        answer:
          '**Boolean Algebra:** A mathematical formalism that operates on bivalent variables possessing truth values $1$ (True) or $0$ (False).\n\n' +
          '**Unique Features:**\n' +
          '1. Variables take only two values ($0$ or $1$).\n' +
          '2. No fractions, decimals, negative numbers, square roots, or logarithms exist.\n' +
          '3. Addition represents logical OR ($1 + 1 = 1$); multiplication represents logical AND ($1 \\cdot 1 = 1$).\n' +
          '4. Adheres strictly to the Duality Principle and De Morgan\'s theorems.',
      },
      {
        label: 'd',
        prompt: 'What is the duality principle? Discuss some of the Boolean laws.',
        answer:
          '**Duality Principle:** Any algebraic Boolean identity remains valid if all $+$ operators are replaced with $\\cdot$, all $\\cdot$ operators are replaced with $+$, and identity constants $0$ and $1$ are interchanged.\n\n' +
          '**Examples of Boolean Laws:**\n' +
          '* *Identity Law:* $A + 0 = A \\iff A \\cdot 1 = A$\n' +
          '* *Complement Law:* $A + \\bar{A} = 1 \\iff A \\cdot \\bar{A} = 0$\n' +
          '* *Idempotent Law:* $A + A = A \\iff A \\cdot A = A$\n' +
          '* *Distributive Law:* $A \\cdot (B + C) = AB + AC \\iff A + (BC) = (A + B)(A + C)$.',
      },
      {
        label: 'e',
        prompt: 'What is a logic gate? Describe different kinds of logic gates with their respective symbols and truth table.',
        answer:
          '**Logic Gate:** An electronic switching circuit having one or more input lines and a single output line that operates on Boolean principles.\n\n' +
          '**Categories:**\n' +
          '1. **Basic Gates:** AND ($Y = A \\cdot B$), OR ($Y = A + B$), NOT ($Y = \\bar{A}$).\n' +
          '2. **Universal Gates:** NAND ($Y = \\overline{AB}$), NOR ($Y = \\overline{A+B}$).\n' +
          '3. **Exclusive Gates:** XOR ($Y = A \\oplus B$), XNOR ($Y = \\overline{A \\oplus B}$).',
      },
      {
        label: 'f',
        prompt: 'Define AND gate. Why is the NAND gate known as a universal gate?',
        answer:
          '**AND Gate:** A logic gate whose output is $1$ if and only if all of its inputs are $1$; if any input is $0$, the output is $0$ ($Y = A \\cdot B$).\n\n' +
          '**Why NAND is Universal:** Any arbitrary Boolean function can be implemented using exclusively NAND gates. By connecting inputs together, NAND forms a NOT gate; by inverting a NAND output, it forms an AND gate; and by inverting inputs before a NAND gate, it forms an OR gate via De Morgan\'s law.',
      },
      {
        label: 'g',
        prompt: 'Define Venn diagram. Why is it used in Boolean algebra?',
        answer:
          '**Venn Diagram:** A visual geometric diagram consisting of a bounding universal rectangle and overlapping circles representing sets or Boolean variables.\n\n' +
          '**Use in Boolean Algebra:** Provides an intuitive visual representation of logical operations ($A \\cdot B$ is the intersection region, $A + B$ is the union region, and $\\bar{A}$ is the area outside circle $A$), verifying theorems geometrically.',
      },
      {
        label: 'h',
        prompt: 'Construct the truth table for the NAND gate.',
        answer:
          '**NAND Gate Truth Table ($Y = \\overline{A \\cdot B}$):**\n\n' +
          '| $A$ | $B$ | $A \\cdot B$ | $Y = \\overline{A \\cdot B}$ |\n' +
          '|:---:|:---:|:---:|:---:|\n' +
          '| 0 | 0 | 0 | **1** |\n' +
          '| 0 | 1 | 0 | **1** |\n' +
          '| 1 | 0 | 0 | **1** |\n' +
          '| 1 | 1 | 1 | **0** |',
      },
      {
        label: 'i',
        prompt: 'What are logic gates? Differentiate between "NAND" and "NOR" gate with truth table.',
        answer:
          '**Comparison Matrix:**\n\n' +
          '| $A$ | $B$ | NAND ($Y = \\overline{A \\cdot B}$) | NOR ($Y = \\overline{A + B}$) |\n' +
          '|:---:|:---:|:---:|:---:|\n' +
          '| 0 | 0 | 1 | 1 |\n' +
          '| 0 | 1 | 1 | 0 |\n' +
          '| 1 | 0 | 1 | 0 |\n' +
          '| 1 | 1 | 0 | 0 |\n\n' +
          '* **NAND Gate:** Inverted AND gate. Output is $0$ only when all inputs are $1$.\n' +
          '* **NOR Gate:** Inverted OR gate. Output is $1$ only when all inputs are $0$.',
      },
      {
        label: 'j',
        prompt: 'What is Boolean algebra? Describe AND gate, OR gate, NOT gate, and NAND gate with gate symbol and truth table.',
        answer:
          '**Boolean Algebra:** A mathematical system governing binary logical variables ($0$ and $1$).\n\n' +
          '* **AND Gate ($Y = AB$):** Outputs $1$ when $A=1$ and $B=1$.\n' +
          '* **OR Gate ($Y = A+B$):** Outputs $1$ when $A=1$ or $B=1$ or both.\n' +
          '* **NOT Gate ($Y = \\bar{A}$):** Inverts the input: $0 \\rightarrow 1, 1 \\rightarrow 0$.\n' +
          '* **NAND Gate ($Y = \\overline{AB}$):** Outputs $0$ only when both $A=1$ and $B=1$.',
      },
      {
        label: 'k',
        prompt: 'What is a truth table? Differentiate between OR and AND gate.',
        answer:
          '**Truth Table:** A table enumerating all input combinations and corresponding output values.\n\n' +
          '**OR vs AND Gate:**\n' +
          '* **OR Gate ($A+B$):** Output is $1$ if ANY input is $1$. Truth values for (0,0), (0,1), (1,0), (1,1) are **$0, 1, 1, 1$**.\n' +
          '* **AND Gate ($A \\cdot B$):** Output is $1$ only if ALL inputs are $1$. Truth values for the same combinations are **$0, 0, 0, 1$**.',
      },
      {
        label: 'l',
        prompt: 'What are logic gates? Explain the NAND gate with truth table.',
        answer:
          '**NAND Gate:** Represents NOT-AND logic ($Y = \\overline{A \\cdot B}$). The output is $0$ if and only if both inputs are $1$; for all other input combinations ($0,0$, $0,1$, $1,0$), the output is $1$.',
      },
      {
        label: 'm',
        prompt: 'What is a NOR gate and construct its truth table?',
        answer:
          '**NOR Gate:** An inverted OR gate ($Y = \\overline{A + B}$). Output is $1$ if and only if all inputs are $0$.\n\n' +
          '**NOR Truth Table:**\n' +
          '* $A=0, B=0 \\rightarrow Y = 1$\n' +
          '* $A=0, B=1 \\rightarrow Y = 0$\n' +
          '* $A=1, B=0 \\rightarrow Y = 0$\n' +
          '* $A=1, B=1 \\rightarrow Y = 0$',
      },
      {
        label: 'n',
        prompt: 'Define NOR gate and draw its logic symbol.',
        answer:
          '**NOR Gate Definition:** A universal logic gate that produces a HIGH output ($1$) only when all of its inputs are LOW ($0$). Its logic symbol is an OR gate symbol with an inversion circle (bubble) on the output lead ($Y = \\overline{A + B}$).',
      },
      {
        label: 'o',
        prompt: 'Construct truth table for NAND operations.',
        answer:
          '**NAND Truth Table ($Y = \\overline{AB}$):**\n' +
          '* Row 1: $A=0, B=0 \\rightarrow Y = 1$\n' +
          '* Row 2: $A=0, B=1 \\rightarrow Y = 1$\n' +
          '* Row 3: $A=1, B=0 \\rightarrow Y = 1$\n' +
          '* Row 4: $A=1, B=1 \\rightarrow Y = 0$',
      },
    ],
  },

  // 4. Long questions answer (Section 2.2 p. 95)
  {
    id: 'u02-lq-01',
    questionNumber: 4,
    category: 'long',
    title: 'Long Answer Questions (Complete Set a and b)',
    prompt: 'Provide comprehensive, illustrated, and academically thorough responses:',
    subparts: [
      {
        label: 'a',
        prompt: 'What is a logic gate? Describe logic gates with truth tables and symbols.',
        answer:
          '**Logic Gate:** An electronic semiconductor circuit that acts as a fundamental building block of all digital systems by evaluating binary inputs according to Boolean logic.\n\n' +
          '**Detailed Gate Survey:**\n' +
          '1. **NOT Gate (Inverter):** $Y = \\bar{A}$. Inverts input state.\n' +
          '2. **AND Gate:** $Y = A \\cdot B$. Outputs $1$ only when all inputs are $1$.\n' +
          '3. **OR Gate:** $Y = A + B$. Outputs $1$ when any input is $1$.\n' +
          '4. **NAND Gate:** $Y = \\overline{A \\cdot B}$. Universal gate; outputs $0$ only when all inputs are $1$.\n' +
          '5. **NOR Gate:** $Y = \\overline{A + B}$. Universal gate; outputs $1$ only when all inputs are $0$.\n' +
          '6. **XOR Gate:** $Y = A \\oplus B = \\bar{A}B + A\\bar{B}$. Outputs $1$ when inputs are different.\n' +
          '7. **XNOR Gate:** $Y = \\overline{A \\oplus B} = AB + \\bar{A}\\bar{B}$. Outputs $1$ when inputs are identical.',
      },
      {
        label: 'b',
        prompt: 'State and prove De-Morgan\'s theorems.',
        answer:
          '**De Morgan\'s First Theorem:**\n' +
          '> "The complement of a logical sum is equal to the logical product of the complements."\n' +
          '\\[ \\overline{A + B} = \\bar{A} \\cdot \\bar{B} \\]\n\n' +
          '**Proof by Truth Table:**\n' +
          '| $A$ | $B$ | $\\bar{A}$ | $\\bar{B}$ | $A + B$ | $\\overline{A + B}$ | $\\bar{A} \\cdot \\bar{B}$ |\n' +
          '|:---:|:---:|:---:|:---:|:---:|:---:|:---:|' +
          '| 0 | 0 | 1 | 1 | 0 | **1** | **1** |\n' +
          '| 0 | 1 | 1 | 0 | 1 | **0** | **0** |\n' +
          '| 1 | 0 | 0 | 1 | 1 | **0** | **0** |\n' +
          '| 1 | 1 | 0 | 0 | 1 | **0** | **0** |\n' +
          'The columns for $\\overline{A + B}$ and $\\bar{A} \\cdot \\bar{B}$ are identical ($1, 0, 0, 0$). Hence proven.\n\n' +
          '**De Morgan\'s Second Theorem:**\n' +
          '> "The complement of a logical product is equal to the logical sum of the complements."\n' +
          '\\[ \\overline{A \\cdot B} = \\bar{A} + \\bar{B} \\]\n\n' +
          '**Proof by Truth Table:**\n' +
          '| $A$ | $B$ | $\\bar{A}$ | $\\bar{B}$ | $A \\cdot B$ | $\\overline{A \\cdot B}$ | $\\bar{A} + \\bar{B}$ |\n' +
          '|:---:|:---:|:---:|:---:|:---:|:---:|:---:|' +
          '| 0 | 0 | 1 | 1 | 0 | **1** | **1** |\n' +
          '| 0 | 1 | 1 | 0 | 0 | **1** | **1** |\n' +
          '| 1 | 0 | 0 | 1 | 0 | **1** | **1** |\n' +
          '| 1 | 1 | 0 | 0 | 1 | **0** | **0** |\n' +
          'The columns for $\\overline{A \\cdot B}$ and $\\bar{A} + \\bar{B}$ are identical ($1, 1, 1, 0$). Hence proven.',
      },
    ],
  },
];

export const COMPUTER_UNIT2_REVISION_CONCEPTS = [
  {
    title: 'Positional Radix Weights',
    summary:
      'Any number in base $r$ expands as $\\sum d_i r^i$. Decimal uses base 10, binary base 2, octal base 8 (3 binary bits), and hexadecimal base 16 (4 binary bits).',
    keyTakeaway: 'Group binary bits in 3s for Octal and 4s for Hexadecimal; use binary as an intermediate bridge.',
  },
  {
    title: 'Complement Arithmetic in ALUs',
    summary:
      'ALUs perform subtraction through addition using 2\'s complement. $M - S = M + \\text{2\'s Comp}(S)$. If a carry out occurs, discard it (result is positive); if no carry occurs, take 2\'s complement of the sum and attach a minus sign.',
    keyTakeaway: '2\'s complement = 1\'s complement + 1. End carry dropped = positive; no carry = negative.',
  },
  {
    title: 'De Morgan Duality Dualities',
    summary:
      'Complementing expressions: $(\\overline{A + B}) = \\bar{A} \\cdot \\bar{B}$ (NOR is bubbled AND) and $(\\overline{A \\cdot B}) = \\bar{A} + \\bar{B}$ (NAND is bubbled OR).',
    keyTakeaway: 'Break the bar, change the sign.',
  },
  {
    title: 'Universal Logic Synthesis',
    summary:
      'NAND and NOR gates are universal building blocks. Tying inputs forms a NOT gate; inverting their output restores AND/OR; inverting inputs first converts NAND to OR and NOR to AND.',
    keyTakeaway: 'Any digital circuit can be fabricated using exclusively NAND or NOR gates.',
  },
];
