export interface Csc115AdditionalPractical {
  number: number;
  title: string;
  question: string;
  aim: string;
  concept: string;
  algorithm: string[];
  code: string;
  sampleInput?: string;
  sampleOutput: string;
  explanation: string;
  notes: string;
}

export const CSC115_ADDITIONAL_PRACTICALS: Csc115AdditionalPractical[] = [
  {
    number: 101,
    title: 'Find the GCD and LCM of Two Integers',
    question: 'Write a C program to find the greatest common divisor (GCD) and least common multiple (LCM) of two positive integers.',
    aim: 'To calculate the GCD and LCM of two positive integers.',
    concept: 'Use Euclid’s algorithm for the GCD. Calculate LCM as (a / GCD) * b to reduce the chance of intermediate overflow.',
    algorithm: [
      'Read two positive integers and preserve their original values.',
      'Repeatedly replace the pair (a, b) with (b, a % b) until b is zero.',
      'The remaining a is the GCD; check the LCM multiplication for overflow.',
      'Display the GCD and LCM.',
    ],
    code: String.raw`#include <limits.h>
#include <stdio.h>

int main(void)
{
    int a, b, first, second, remainder, gcd;

    if (scanf("%d %d", &a, &b) != 2 || a <= 0 || b <= 0) {
        printf("Enter two positive integers.\n");
        return 1;
    }

    first = a;
    second = b;
    while (second != 0) {
        remainder = first % second;
        first = second;
        second = remainder;
    }
    gcd = first;

    if (a / gcd > INT_MAX / b) {
        printf("GCD = %d\n", gcd);
        printf("LCM is too large for int.\n");
        return 0;
    }

    printf("GCD = %d\n", gcd);
    printf("LCM = %d\n", (a / gcd) * b);
    return 0;
}`,
    sampleInput: '12 18',
    sampleOutput: 'GCD = 6\nLCM = 36',
    explanation: 'The remainder operation steadily reduces the second value until it reaches zero. The LCM check uses division before multiplication so the program can detect an int overflow.',
    notes: 'Both inputs must be positive. If the LCM exceeds INT_MAX, the program reports that rather than overflowing.',
  },
  {
    number: 102,
    title: 'Check Whether a Number Is an Armstrong Number',
    question: 'Write a C program to test whether a non-negative integer equals the sum of its digits, each raised to the number of digits.',
    aim: 'To determine whether an integer satisfies the generalized Armstrong-number rule.',
    concept: 'For a number with k digits, add each digit raised to power k and compare the sum with the original number.',
    algorithm: [
      'Read a non-negative integer and count its digits.',
      'Extract each digit with remainder and division by 10.',
      'Raise each digit to the digit count and add the powers.',
      'Compare the sum with the original value and report the result.',
    ],
    code: String.raw`#include <stdio.h>

static long long integerPower(int base, int exponent)
{
    long long result = 1;
    int i;

    for (i = 0; i < exponent; i++)
        result *= base;
    return result;
}

int main(void)
{
    int number, digits = 0, digit;
    int copy;
    long long sum = 0;

    if (scanf("%d", &number) != 1 || number < 0) {
        printf("Enter a non-negative integer.\n");
        return 1;
    }

    copy = number;
    do {
        digits++;
        copy /= 10;
    } while (copy != 0);

    copy = number;
    do {
        digit = copy % 10;
        sum += integerPower(digit, digits);
        copy /= 10;
    } while (copy != 0);

    if (sum == number)
        printf("%d is an Armstrong number.\n", number);
    else
        printf("%d is not an Armstrong number.\n", number);
    return 0;
}`,
    sampleInput: '153',
    sampleOutput: '153 is an Armstrong number.',
    explanation: 'The do-while loops process zero as a one-digit number. The first loop determines the exponent; the second accumulates each digit’s power.',
    notes: 'This implementation accepts non-negative int values. The one-digit values 0 through 9 satisfy the rule.',
  },
  {
    number: 103,
    title: 'Check Whether a Number Is Perfect',
    question: 'Write a C program to determine whether a positive integer equals the sum of its proper positive divisors.',
    aim: 'To find whether a positive integer is a perfect number.',
    concept: 'A proper divisor divides the number evenly but is smaller than the number itself. A perfect number equals the sum of its proper divisors.',
    algorithm: [
      'Read a positive integer.',
      'Test divisor pairs up to the square root of the number.',
      'Add each proper divisor and its distinct paired divisor.',
      'Compare the divisor sum with the original number.',
    ],
    code: String.raw`#include <stdio.h>

int main(void)
{
    int number, divisor;
    long long sum = 1;

    if (scanf("%d", &number) != 1 || number < 1) {
        printf("Enter a positive integer.\n");
        return 1;
    }

    if (number == 1) {
        sum = 0;
    } else {
        for (divisor = 2; divisor <= number / divisor; divisor++) {
            if (number % divisor == 0) {
                sum += divisor;
                if (divisor != number / divisor)
                    sum += number / divisor;
            }
        }
    }

    if (sum == number)
        printf("%d is a perfect number.\n", number);
    else
        printf("%d is not a perfect number.\n", number);
    return 0;
}`,
    sampleInput: '28',
    sampleOutput: '28 is a perfect number.',
    explanation: 'Divisors occur in pairs. Checking only up to number / divisor avoids an unnecessary floating-point square root and avoids overflow in divisor * divisor.',
    notes: 'The number itself is excluded from the divisor sum. The loop is substantially faster than checking every value below the input.',
  },
  {
    number: 104,
    title: 'Count Occurrences of a Specified Digit',
    question: 'Write a C program to count how many times a selected decimal digit appears in a non-negative integer.',
    aim: 'To count a chosen digit in the decimal representation of an integer.',
    concept: 'A decimal number can be inspected one character at a time; each character is compared with the requested digit.',
    algorithm: [
      'Read the number as a line of decimal digits and read one digit to search for.',
      'Validate both lines and remove their newline characters.',
      'Count positions that match the selected digit.',
      'Display the occurrence count.',
    ],
    code: String.raw`#include <ctype.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    char number[128], digitLine[16];
    size_t i;
    int count = 0;
    char digit;

    if (fgets(number, sizeof number, stdin) == NULL ||
        fgets(digitLine, sizeof digitLine, stdin) == NULL) {
        printf("Input error.\n");
        return 1;
    }
    number[strcspn(number, "\n")] = '\0';
    digitLine[strcspn(digitLine, "\n")] = '\0';

    if (number[0] == '\0' || digitLine[0] == '\0' ||
        digitLine[1] != '\0' || !isdigit((unsigned char)digitLine[0])) {
        printf("Enter a non-negative integer and one digit.\n");
        return 1;
    }
    for (i = 0; number[i] != '\0'; i++) {
        if (!isdigit((unsigned char)number[i])) {
            printf("The number must contain decimal digits only.\n");
            return 1;
        }
        if (number[i] == digitLine[0])
            count++;
    }
    digit = digitLine[0];
    printf("Digit %c occurs %d time(s).\n", digit, count);
    return 0;
}`,
    sampleInput: '122333\n3',
    sampleOutput: 'Digit 3 occurs 3 time(s).',
    explanation: 'Reading the number as text avoids numeric overflow and preserves every digit. The unsigned-char cast makes the ctype call well-defined.',
    notes: 'Enter the number and the digit on separate lines. Leading zeros are counted because the input is treated as its written decimal representation.',
  },
  {
    number: 105,
    title: 'Convert a Decimal Integer to Binary',
    question: 'Write a C program to convert a non-negative decimal integer to its binary representation.',
    aim: 'To display the base-2 representation of a non-negative integer.',
    concept: 'Repeated division by 2 produces binary digits from least significant to most significant; the remainders must therefore be displayed in reverse order.',
    algorithm: [
      'Read a non-negative integer.',
      'Handle zero as a special case.',
      'Repeatedly store the remainder after division by 2.',
      'Print the stored remainders in reverse order.',
    ],
    code: String.raw`#include <stdio.h>

int main(void)
{
    int input;
    unsigned int value, digits[sizeof(unsigned int) * 8];
    size_t count = 0, i;

    if (scanf("%d", &input) != 1 || input < 0) {
        printf("Enter a non-negative integer.\n");
        return 1;
    }
    value = (unsigned int)input;

    if (value == 0) {
        printf("Binary = 0\n");
        return 0;
    }

    while (value > 0) {
        digits[count++] = value % 2;
        value /= 2;
    }

    printf("Binary = ");
    for (i = count; i > 0; i--)
        printf("%u", digits[i - 1]);
    putchar('\n');
    return 0;
}`,
    sampleInput: '13',
    sampleOutput: 'Binary = 1101',
    explanation: 'Each remainder is one binary digit. Printing the array from its last stored element to its first restores the correct digit order.',
    notes: 'The program uses unsigned int, so supply a value in that type’s range. Zero is handled explicitly because its binary form is a single zero.',
  },
  {
    number: 106,
    title: 'Convert a Binary Number to Decimal',
    question: 'Write a C program to convert a valid binary digit string into its decimal equivalent.',
    aim: 'To validate a binary number and calculate its base-10 value.',
    concept: 'Scanning from left to right, each new binary digit updates the value as value = value * 2 + digit.',
    algorithm: [
      'Read a line of binary digits.',
      'Reject an empty line or any character other than 0 and 1.',
      'Before each update, check whether doubling and adding the next bit would overflow.',
      'Display the decimal value.',
    ],
    code: String.raw`#include <limits.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    char binary[65];
    unsigned long long value = 0;
    size_t i;

    if (fgets(binary, sizeof binary, stdin) == NULL) {
        printf("Input error.\n");
        return 1;
    }
    binary[strcspn(binary, "\n")] = '\0';
    if (binary[0] == '\0') {
        printf("Enter at least one binary digit.\n");
        return 1;
    }

    for (i = 0; binary[i] != '\0'; i++) {
        unsigned int bit;
        if (binary[i] != '0' && binary[i] != '1') {
            printf("Binary input may contain only 0 and 1.\n");
            return 1;
        }
        bit = (unsigned int)(binary[i] - '0');
        if (value > (ULLONG_MAX - bit) / 2) {
            printf("The decimal value is too large.\n");
            return 1;
        }
        value = value * 2 + bit;
    }

    printf("Decimal = %llu\n", value);
    return 0;
}`,
    sampleInput: '1101',
    sampleOutput: 'Decimal = 13',
    explanation: 'For each digit, the accumulated value is shifted one binary place and the new bit is added. The overflow guard runs before the multiplication.',
    notes: 'Leading zeros are valid. The result is limited to the range of unsigned long long.',
  },
  {
    number: 107,
    title: 'Find the Second-Largest Distinct Array Element',
    question: 'Write a C program to find the second-largest distinct value in an integer array.',
    aim: 'To identify the largest value below the array maximum while ignoring duplicates.',
    concept: 'Track the largest and second-largest distinct values during one pass through the array.',
    algorithm: [
      'Read between 1 and 1,000 integers.',
      'Update the largest and second-largest distinct values for each element.',
      'Ignore duplicate copies of the largest value.',
      'Report the second-largest value or state that none exists.',
    ],
    code: String.raw`#include <limits.h>
#include <stdio.h>

#define MAX_SIZE 1000

int main(void)
{
    int values[MAX_SIZE], n, i;
    int largest = INT_MIN, second = INT_MIN;
    int hasLargest = 0, hasSecond = 0;

    if (scanf("%d", &n) != 1 || n < 1 || n > MAX_SIZE) {
        printf("Invalid array size.\n");
        return 1;
    }
    for (i = 0; i < n; i++) {
        if (scanf("%d", &values[i]) != 1) {
            printf("Invalid array element.\n");
            return 1;
        }
        if (!hasLargest || values[i] > largest) {
            if (hasLargest) {
                second = largest;
                hasSecond = 1;
            }
            largest = values[i];
            hasLargest = 1;
        } else if (values[i] < largest && (!hasSecond || values[i] > second)) {
            second = values[i];
            hasSecond = 1;
        }
    }

    if (hasSecond)
        printf("Second-largest distinct value = %d\n", second);
    else
        printf("No second-largest distinct value exists.\n");
    return 0;
}`,
    sampleInput: '6\n8 8 3 10 5 10',
    sampleOutput: 'Second-largest distinct value = 8',
    explanation: 'The second value is changed only when a distinct value lies below the current maximum. This correctly handles repeated maximum values and negative array values.',
    notes: 'At least two distinct values are required for a second-largest result.',
  },
  {
    number: 108,
    title: 'Insert an Element at a Specified Array Position',
    question: 'Write a C program to insert an integer at a specified one-based position in an array.',
    aim: 'To insert one value while preserving the order of the existing array elements.',
    concept: 'Move elements one position to the right, starting from the end, before writing the new value.',
    algorithm: [
      'Read an array with fewer than 1,000 elements.',
      'Read the value and a one-based insertion position from 1 through n + 1.',
      'Shift elements from the end down to the insertion position.',
      'Store the value and display the updated array.',
    ],
    code: String.raw`#include <stdio.h>

#define MAX_SIZE 1000

int main(void)
{
    int values[MAX_SIZE], n, position, value, i;

    if (scanf("%d", &n) != 1 || n < 1 || n >= MAX_SIZE) {
        printf("Array size must be from 1 to %d.\n", MAX_SIZE - 1);
        return 1;
    }
    for (i = 0; i < n; i++) {
        if (scanf("%d", &values[i]) != 1) {
            printf("Invalid array element.\n");
            return 1;
        }
    }
    if (scanf("%d %d", &value, &position) != 2 ||
        position < 1 || position > n + 1) {
        printf("Invalid value or position.\n");
        return 1;
    }

    for (i = n; i >= position; i--)
        values[i] = values[i - 1];
    values[position - 1] = value;
    n++;

    printf("Updated array:");
    for (i = 0; i < n; i++)
        printf(" %d", values[i]);
    putchar('\n');
    return 0;
}`,
    sampleInput: '4\n1 2 4 5\n3 3',
    sampleOutput: 'Updated array: 1 2 3 4 5',
    explanation: 'The loop starts at the last occupied index and moves backward so no element is overwritten before it is copied.',
    notes: 'Positions are one-based for the user; the program converts the position to a zero-based array index.',
  },
  {
    number: 109,
    title: 'Delete an Element at a Specified Array Position',
    question: 'Write a C program to delete the element at a specified one-based array position.',
    aim: 'To remove one array element and close the gap left behind.',
    concept: 'After validating the position, copy every later element one place to the left.',
    algorithm: [
      'Read between 1 and 1,000 array elements.',
      'Read a one-based position from 1 through n.',
      'Shift each following element one position to the left.',
      'Reduce the logical array size and display the remaining elements.',
    ],
    code: String.raw`#include <stdio.h>

#define MAX_SIZE 1000

int main(void)
{
    int values[MAX_SIZE], n, position, i;

    if (scanf("%d", &n) != 1 || n < 1 || n > MAX_SIZE) {
        printf("Invalid array size.\n");
        return 1;
    }
    for (i = 0; i < n; i++) {
        if (scanf("%d", &values[i]) != 1) {
            printf("Invalid array element.\n");
            return 1;
        }
    }
    if (scanf("%d", &position) != 1 || position < 1 || position > n) {
        printf("Invalid position.\n");
        return 1;
    }

    for (i = position - 1; i < n - 1; i++)
        values[i] = values[i + 1];
    n--;

    printf("Updated array:");
    for (i = 0; i < n; i++)
        printf(" %d", values[i]);
    putchar('\n');
    return 0;
}`,
    sampleInput: '4\n4 8 12 16\n2',
    sampleOutput: 'Updated array: 4 12 16',
    explanation: 'The loop begins at the removed element’s zero-based index and shifts each later value over it. The logical size is then reduced.',
    notes: 'A one-element array becomes empty after deletion; this program prints an empty list in that case.',
  },
  {
    number: 110,
    title: 'Merge Two Arrays into a Third Array',
    question: 'Write a C program to copy the elements of two arrays, in order, into a third array.',
    aim: 'To combine two arrays without changing the order of either input array.',
    concept: 'Copy the first array to the destination, then continue copying the second array after it.',
    algorithm: [
      'Read the two array lengths and verify their combined size fits the destination.',
      'Read both arrays.',
      'Copy the first array followed by the second array into a third array.',
      'Display the merged array.',
    ],
    code: String.raw`#include <stdio.h>

#define MAX_SIZE 1000

int main(void)
{
    int first[MAX_SIZE], second[MAX_SIZE], merged[MAX_SIZE];
    int n1, n2, i;

    if (scanf("%d %d", &n1, &n2) != 2 ||
        n1 < 1 || n2 < 1 || n1 > MAX_SIZE || n2 > MAX_SIZE ||
        n1 > MAX_SIZE - n2) {
        printf("Invalid array sizes.\n");
        return 1;
    }
    for (i = 0; i < n1; i++) {
        if (scanf("%d", &first[i]) != 1) {
            printf("Invalid first-array element.\n");
            return 1;
        }
    }
    for (i = 0; i < n2; i++) {
        if (scanf("%d", &second[i]) != 1) {
            printf("Invalid second-array element.\n");
            return 1;
        }
    }

    for (i = 0; i < n1; i++)
        merged[i] = first[i];
    for (i = 0; i < n2; i++)
        merged[n1 + i] = second[i];

    printf("Merged array:");
    for (i = 0; i < n1 + n2; i++)
        printf(" %d", merged[i]);
    putchar('\n');
    return 0;
}`,
    sampleInput: '3 2\n1 2 3\n4 5',
    sampleOutput: 'Merged array: 1 2 3 4 5',
    explanation: 'The destination index for the second array begins at n1, immediately after the copied first array.',
    notes: 'This program concatenates arrays; it does not sort them or remove duplicates.',
  },
  {
    number: 111,
    title: 'Find the Frequency of Each Distinct Array Value',
    question: 'Write a C program to display each distinct integer in an array and the number of times it occurs.',
    aim: 'To count and report the frequency of every value in an integer array.',
    concept: 'For each value not counted earlier, scan the array and count matching elements.',
    algorithm: [
      'Read between 1 and 1,000 integers.',
      'Keep a flag for each index to mark values already reported.',
      'For each unreported value, count equal elements and mark their indices.',
      'Display each distinct value and its frequency once.',
    ],
    code: String.raw`#include <stdio.h>

#define MAX_SIZE 1000

int main(void)
{
    int values[MAX_SIZE], counted[MAX_SIZE] = {0};
    int n, i, j, frequency;

    if (scanf("%d", &n) != 1 || n < 1 || n > MAX_SIZE) {
        printf("Invalid array size.\n");
        return 1;
    }
    for (i = 0; i < n; i++) {
        if (scanf("%d", &values[i]) != 1) {
            printf("Invalid array element.\n");
            return 1;
        }
    }

    for (i = 0; i < n; i++) {
        if (counted[i])
            continue;
        frequency = 0;
        for (j = i; j < n; j++) {
            if (values[j] == values[i]) {
                frequency++;
                counted[j] = 1;
            }
        }
        printf("%d occurs %d time(s).\n", values[i], frequency);
    }
    return 0;
}`,
    sampleInput: '6\n4 2 4 3 2 4',
    sampleOutput: '4 occurs 3 time(s).\n2 occurs 2 time(s).\n3 occurs 1 time(s).',
    explanation: 'The counted array prevents duplicate output while preserving the first-occurrence order of the distinct values.',
    notes: 'The straightforward nested loops use O(n²) comparisons and are suitable for small introductory arrays.',
  },
  {
    number: 112,
    title: 'Compare Two Strings Without strcmp()',
    question: 'Write a C program to compare two lines of text character by character without using strcmp().',
    aim: 'To determine the case-sensitive lexicographic order of two strings using a loop.',
    concept: 'Compare corresponding characters until they differ or both strings end.',
    algorithm: [
      'Read two complete lines safely.',
      'Advance through matching characters.',
      'Use the first differing character to determine which string is smaller.',
      'If both strings end together, report that they are equal.',
    ],
    code: String.raw`#include <stdio.h>
#include <string.h>

static int readLine(char *text, size_t size)
{
    size_t length;
    int ch;

    if (fgets(text, (int)size, stdin) == NULL)
        return 0;
    length = strlen(text);
    if (length > 0 && text[length - 1] == '\n') {
        text[length - 1] = '\0';
    } else if (!feof(stdin)) {
        while ((ch = getchar()) != '\n' && ch != EOF) {
        }
        return 0;
    }
    return 1;
}

static int compareStrings(const char *first, const char *second)
{
    while (*first != '\0' && *first == *second) {
        first++;
        second++;
    }
    if ((unsigned char)*first < (unsigned char)*second)
        return -1;
    if ((unsigned char)*first > (unsigned char)*second)
        return 1;
    return 0;
}

int main(void)
{
    char first[256], second[256];
    int result;

    if (!readLine(first, sizeof first) || !readLine(second, sizeof second)) {
        printf("Input line is missing or too long.\n");
        return 1;
    }
    result = compareStrings(first, second);
    if (result < 0)
        printf("The first string is less than the second.\n");
    else if (result > 0)
        printf("The first string is greater than the second.\n");
    else
        printf("The strings are equal.\n");
    return 0;
}`,
    sampleInput: 'hello\nhelp',
    sampleOutput: 'The first string is less than the second.',
    explanation: 'The comparison stops at the first differing character or the terminating null character. Casting to unsigned char gives consistent ordering for character values.',
    notes: 'The comparison is case-sensitive and includes spaces and punctuation. The program does not call strcmp().',
  },
  {
    number: 113,
    title: 'Concatenate Two Strings Without strcat()',
    question: 'Write a C program to join two lines of text without using strcat().',
    aim: 'To append the second string after the first using explicit array indexing.',
    concept: 'Copy each character in sequence and write a terminating null character after the combined text.',
    algorithm: [
      'Read two complete lines into bounded arrays.',
      'Calculate their lengths and verify the combined string fits.',
      'Copy the first and second strings into a destination array.',
      'Terminate and display the result.',
    ],
    code: String.raw`#include <stdio.h>
#include <string.h>

static int readLine(char *text, size_t size)
{
    size_t length;
    int ch;

    if (fgets(text, (int)size, stdin) == NULL)
        return 0;
    length = strlen(text);
    if (length > 0 && text[length - 1] == '\n') {
        text[length - 1] = '\0';
    } else if (!feof(stdin)) {
        while ((ch = getchar()) != '\n' && ch != EOF) {
        }
        return 0;
    }
    return 1;
}

int main(void)
{
    char first[256], second[256], combined[512];
    size_t i = 0, j = 0;

    if (!readLine(first, sizeof first) || !readLine(second, sizeof second)) {
        printf("Input line is missing or too long.\n");
        return 1;
    }
    while (first[i] != '\0')
        combined[j++] = first[i++];
    i = 0;
    while (second[i] != '\0')
        combined[j++] = second[i++];
    combined[j] = '\0';

    printf("Combined string: %s\n", combined);
    return 0;
}`,
    sampleInput: 'C programming\n is portable.',
    sampleOutput: 'Combined string: C programming is portable.',
    explanation: 'The program copies characters into a separate destination array and appends the null terminator. It does not call strcat().',
    notes: 'The destination has room for both maximum-size input lines. Leading spaces in the second line are preserved.',
  },
  {
    number: 114,
    title: 'Count Words in a Line of Text',
    question: 'Write a C program to count words in a line, treating one or more whitespace characters as separators.',
    aim: 'To count word starts in a line of text.',
    concept: 'A word begins when the current character is not whitespace and the previous state was outside a word.',
    algorithm: [
      'Read a complete line into a bounded buffer.',
      'Scan its characters and classify whitespace safely.',
      'Increment the count when entering a non-whitespace run.',
      'Display the word count.',
    ],
    code: String.raw`#include <ctype.h>
#include <stdio.h>

int main(void)
{
    char line[512];
    int inWord = 0, words = 0;
    size_t i;

    if (fgets(line, sizeof line, stdin) == NULL) {
        printf("Input error.\n");
        return 1;
    }
    for (i = 0; line[i] != '\0'; i++) {
        if (isspace((unsigned char)line[i])) {
            inWord = 0;
        } else if (!inWord) {
            words++;
            inWord = 1;
        }
    }
    printf("Word count = %d\n", words);
    return 0;
}`,
    sampleInput: 'C programming is fun.',
    sampleOutput: 'Word count = 4',
    explanation: 'The inWord flag changes only at whitespace boundaries, so multiple spaces do not create empty words.',
    notes: 'The line is limited to 511 input characters. An empty or whitespace-only line has zero words.',
  },
  {
    number: 115,
    title: 'Copy One Text File into Another',
    question: 'Write a C program to copy every character from source.txt into copy.txt.',
    aim: 'To copy a text file while checking file access and I/O errors.',
    concept: 'Read one character at a time until EOF and write each successfully read character to the destination.',
    algorithm: [
      'Open source.txt for reading and copy.txt for writing.',
      'Read characters until the source reaches end-of-file.',
      'Write each character to the destination and check for errors.',
      'Check stream errors, close both files, and report success.',
    ],
    code: String.raw`#include <stdio.h>

int main(void)
{
    FILE *source = fopen("source.txt", "r");
    FILE *destination;
    int ch;

    if (source == NULL) {
        printf("Could not open source.txt.\n");
        return 1;
    }
    destination = fopen("copy.txt", "w");
    if (destination == NULL) {
        printf("Could not create copy.txt.\n");
        fclose(source);
        return 1;
    }

    while ((ch = fgetc(source)) != EOF) {
        if (fputc(ch, destination) == EOF) {
            printf("Write error.\n");
            fclose(source);
            fclose(destination);
            return 1;
        }
    }
    if (ferror(source)) {
        printf("Read error.\n");
        fclose(source);
        fclose(destination);
        return 1;
    }
    if (fclose(source) == EOF || fclose(destination) == EOF) {
        printf("Error closing a file.\n");
        return 1;
    }

    printf("File copied to copy.txt.\n");
    return 0;
}`,
    sampleInput: 'Create source.txt containing:\nC11 file I/O\nSecond line.',
    sampleOutput: 'File copied to copy.txt.',
    explanation: 'fgetc() returns an int so it can represent every unsigned-char value and EOF. Each stream is checked and closed.',
    notes: 'Running the program overwrites copy.txt. Use a separate test directory and do not choose source.txt and copy.txt as the same path.',
  },
  {
    number: 116,
    title: 'Count Characters, Words and Lines in a Text File',
    question: 'Write a C program to count characters, words and lines in textdata.txt.',
    aim: 'To scan a text file and calculate its byte, word and line counts.',
    concept: 'A word begins at a transition from whitespace to non-whitespace. Newline characters count as line breaks, with a final unterminated line counted once.',
    algorithm: [
      'Open textdata.txt for reading.',
      'Read every character, counting bytes and word-start transitions.',
      'Count newline characters and remember whether the final byte was a newline.',
      'Add one line for a non-empty final line without a trailing newline; display all counts.',
    ],
    code: String.raw`#include <ctype.h>
#include <stdio.h>

int main(void)
{
    FILE *file = fopen("textdata.txt", "r");
    int ch, inWord = 0, previous = '\n';
    unsigned long characters = 0, words = 0, lines = 0;

    if (file == NULL) {
        printf("Could not open textdata.txt.\n");
        return 1;
    }
    while ((ch = fgetc(file)) != EOF) {
        characters++;
        if (ch == '\n')
            lines++;
        if (isspace((unsigned char)ch)) {
            inWord = 0;
        } else if (!inWord) {
            words++;
            inWord = 1;
        }
        previous = ch;
    }
    if (ferror(file)) {
        printf("Read error.\n");
        fclose(file);
        return 1;
    }
    if (characters > 0 && previous != '\n')
        lines++;
    if (fclose(file) == EOF) {
        printf("Error closing textdata.txt.\n");
        return 1;
    }

    printf("Characters = %lu\nWords = %lu\nLines = %lu\n",
           characters, words, lines);
    return 0;
}`,
    sampleInput: 'Create textdata.txt with these two lines:\nC programming\nis practical.',
    sampleOutput: 'Characters = 27\nWords = 4\nLines = 2',
    explanation: 'The byte count includes newline characters. The last-line check counts a final non-empty line even if it has no newline terminator.',
    notes: '“Characters” means bytes read from the text stream; multibyte UTF-8 characters may occupy more than one byte.',
  },
  {
    number: 117,
    title: 'Append a Line to an Existing Text File',
    question: 'Write a C program to append one line of user-entered text to the existing notes.txt file.',
    aim: 'To add a line without replacing the existing file contents.',
    concept: 'Open the existing file in update mode, seek to its end, add a separating newline if needed, and write the new line.',
    algorithm: [
      'Read a bounded line of text.',
      'Open notes.txt in update mode and report an error if it does not exist.',
      'Check the last existing character and add a newline when required.',
      'Append the new line, check the write and close operations, and report success.',
    ],
    code: String.raw`#include <stdio.h>
#include <string.h>

int main(void)
{
    char line[256];
    FILE *file;
    long endPosition;
    int last;
    size_t length;

    if (fgets(line, sizeof line, stdin) == NULL) {
        printf("Input error.\n");
        return 1;
    }
    length = strlen(line);
    if (length > 0 && line[length - 1] != '\n' && !feof(stdin)) {
        printf("Input line is too long.\n");
        return 1;
    }
    if (length > 0 && line[length - 1] == '\n')
        line[length - 1] = '\0';

    file = fopen("notes.txt", "r+");
    if (file == NULL) {
        printf("Create notes.txt before appending.\n");
        return 1;
    }
    if (fseek(file, 0, SEEK_END) != 0 || (endPosition = ftell(file)) < 0) {
        printf("Could not seek to the end of notes.txt.\n");
        fclose(file);
        return 1;
    }
    if (endPosition > 0) {
        if (fseek(file, -1L, SEEK_END) != 0 || (last = fgetc(file)) == EOF) {
            printf("Could not inspect notes.txt.\n");
            fclose(file);
            return 1;
        }
        if (last != '\n' && fputc('\n', file) == EOF) {
            printf("Could not append a line break.\n");
            fclose(file);
            return 1;
        }
    }
    if (fseek(file, 0, SEEK_END) != 0 ||
        fputs(line, file) == EOF || fputc('\n', file) == EOF) {
        printf("Could not append the new line.\n");
        fclose(file);
        return 1;
    }
    if (fclose(file) == EOF) {
        printf("Error closing notes.txt.\n");
        return 1;
    }

    printf("One line appended to notes.txt.\n");
    return 0;
}`,
    sampleInput: 'New record.',
    sampleOutput: 'One line appended to notes.txt.',
    explanation: 'The r+ mode requires an existing file and preserves its contents. The program checks whether the existing final line needs a line break before appending.',
    notes: 'Start with notes.txt containing “Existing record.”. The new text is written as a separate line.',
  },
  {
    number: 118,
    title: 'Search for a Student Record by Roll Number',
    question: 'Write a C program using a structure to store student roll numbers and names, then display the record matching a requested roll number.',
    aim: 'To use an array of structures and a linear search to find a student record.',
    concept: 'A structure groups related fields; a linear search compares the key with each record’s roll number.',
    algorithm: [
      'Read between 1 and 100 records containing a roll number and full name.',
      'Read the roll number to search for.',
      'Compare it with each stored roll number.',
      'Display the matching record or a not-found message.',
    ],
    code: String.raw`#include <stdio.h>
#include <string.h>

#define MAX_STUDENTS 100
#define NAME_SIZE 80

struct Student {
    int rollNumber;
    char name[NAME_SIZE];
};

static int readLine(char *text, size_t size)
{
    size_t length;
    int ch;

    if (fgets(text, (int)size, stdin) == NULL)
        return 0;
    length = strlen(text);
    if (length > 0 && text[length - 1] == '\n') {
        text[length - 1] = '\0';
    } else if (!feof(stdin)) {
        while ((ch = getchar()) != '\n' && ch != EOF) {
        }
        return 0;
    }
    return 1;
}

int main(void)
{
    struct Student students[MAX_STUDENTS];
    int n, key, i, found = 0, ch;

    if (scanf("%d", &n) != 1 || n < 1 || n > MAX_STUDENTS) {
        printf("Invalid number of students.\n");
        return 1;
    }
    while ((ch = getchar()) != '\n' && ch != EOF) {
    }

    for (i = 0; i < n; i++) {
        if (scanf("%d", &students[i].rollNumber) != 1) {
            printf("Invalid roll number.\n");
            return 1;
        }
        while ((ch = getchar()) != '\n' && ch != EOF) {
        }
        if (!readLine(students[i].name, sizeof students[i].name)) {
            printf("Invalid or overlong name.\n");
            return 1;
        }
    }
    if (scanf("%d", &key) != 1) {
        printf("Invalid search roll number.\n");
        return 1;
    }

    for (i = 0; i < n; i++) {
        if (students[i].rollNumber == key) {
            printf("Roll number: %d\nName: %s\n",
                   students[i].rollNumber, students[i].name);
            found = 1;
            break;
        }
    }
    if (!found)
        printf("Student not found.\n");
    return 0;
}`,
    sampleInput: '3\n103\nStudent Three\n101\nStudent One\n102\nStudent Two\n102',
    sampleOutput: 'Roll number: 102\nName: Student Two',
    explanation: 'Each Student structure keeps a roll number beside its name. The search stops when the first matching key is found.',
    notes: 'Roll numbers are assumed unique. Names are read as full lines, so embedded spaces are supported.',
  },
  {
    number: 119,
    title: 'Sort Student Structure Records Alphabetically by Name',
    question: 'Write a C program to read student records and sort the complete records in ascending alphabetical order by name.',
    aim: 'To sort structures by a string field while keeping each student’s roll number attached to the correct name.',
    concept: 'Compare names with strcmp() and swap whole structure values when adjacent records are out of order.',
    algorithm: [
      'Read between 1 and 100 student records containing a roll number and full name.',
      'Compare adjacent names during bubble-sort passes.',
      'Swap complete records whenever their names are out of order.',
      'Display all records in case-sensitive alphabetical order.',
    ],
    code: String.raw`#include <stdio.h>
#include <string.h>

#define MAX_STUDENTS 100
#define NAME_SIZE 80

struct Student {
    int rollNumber;
    char name[NAME_SIZE];
};

static int readLine(char *text, size_t size)
{
    size_t length;
    int ch;

    if (fgets(text, (int)size, stdin) == NULL)
        return 0;
    length = strlen(text);
    if (length > 0 && text[length - 1] == '\n') {
        text[length - 1] = '\0';
    } else if (!feof(stdin)) {
        while ((ch = getchar()) != '\n' && ch != EOF) {
        }
        return 0;
    }
    return 1;
}

int main(void)
{
    struct Student students[MAX_STUDENTS], temporary;
    int n, i, j, ch;

    if (scanf("%d", &n) != 1 || n < 1 || n > MAX_STUDENTS) {
        printf("Invalid number of students.\n");
        return 1;
    }
    while ((ch = getchar()) != '\n' && ch != EOF) {
    }

    for (i = 0; i < n; i++) {
        if (scanf("%d", &students[i].rollNumber) != 1) {
            printf("Invalid roll number.\n");
            return 1;
        }
        while ((ch = getchar()) != '\n' && ch != EOF) {
        }
        if (!readLine(students[i].name, sizeof students[i].name)) {
            printf("Invalid or overlong name.\n");
            return 1;
        }
    }

    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - 1 - i; j++) {
            if (strcmp(students[j].name, students[j + 1].name) > 0) {
                temporary = students[j];
                students[j] = students[j + 1];
                students[j + 1] = temporary;
            }
        }
    }

    printf("Students in alphabetical order:\n");
    for (i = 0; i < n; i++)
        printf("Roll: %d | Name: %s\n",
               students[i].rollNumber, students[i].name);
    return 0;
}`,
    sampleInput: '3\n103\nStudent Three\n101\nStudent One\n102\nStudent Two',
    sampleOutput: 'Students in alphabetical order:\nRoll: 101 | Name: Student One\nRoll: 103 | Name: Student Three\nRoll: 102 | Name: Student Two',
    explanation: 'strcmp() orders the names. The temporary structure swap moves all fields together, preserving each name and roll-number pairing.',
    notes: 'This newly authored exercise uses roll number and full name as the record fields. Sorting is case-sensitive and uses bubble sort for clarity.',
  },
  {
    number: 120,
    title: 'Find the GCD of Two Integers Using Recursion',
    question: 'Write a recursive C function to find the greatest common divisor of two positive integers.',
    aim: 'To implement Euclid’s algorithm recursively and return the GCD.',
    concept: 'The recursive relation is gcd(a, b) = gcd(b, a % b), with base case gcd(a, 0) = a.',
    algorithm: [
      'Read two positive integers.',
      'If the second value is zero, return the first value.',
      'Otherwise call the function with the second value and the remainder.',
      'Display the value returned by the recursive call.',
    ],
    code: String.raw`#include <stdio.h>

static int gcdRecursive(int a, int b)
{
    if (b == 0)
        return a;
    return gcdRecursive(b, a % b);
}

int main(void)
{
    int first, second;

    if (scanf("%d %d", &first, &second) != 2 ||
        first <= 0 || second <= 0) {
        printf("Enter two positive integers.\n");
        return 1;
    }
    printf("GCD = %d\n", gcdRecursive(first, second));
    return 0;
}`,
    sampleInput: '48 18',
    sampleOutput: 'GCD = 6',
    explanation: 'When b becomes zero, the current a is the GCD and the recursion returns. Each recursive call uses the remainder, so the sequence terminates.',
    notes: 'The Euclidean recursion has O(log(min(a, b))) call depth. Positive int inputs keep the remainder operation defined.',
  },
];
