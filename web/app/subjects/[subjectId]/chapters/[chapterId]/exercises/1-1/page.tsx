'use client';

export const runtime = 'edge';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../../../../../components/Breadcrumb';
import { MathRenderer } from '../../../../../../../components/MathRenderer';
import { Grade11MathExerciseNavigation } from '../../../../../../../components/Grade11MathExerciseNavigation';
import {
  getGrade11MathExerciseHref,
  getGrade11MathTextbookChapterIdForExerciseId,
  isGrade11MathLegacyExerciseRoute,
} from '../../../../../../../../shared/data/grade11MathTextbookStructure';

interface TruthTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

interface ExercisePart {
  label: string;
  prompt: string;
  answer: string;
  tables?: TruthTable[];
  note?: string;
}

interface ExerciseQuestion {
  number: number;
  prompt?: string;
  parts: ExercisePart[];
}

const truthRows = [
  ['T', 'T'],
  ['T', 'F'],
  ['F', 'T'],
  ['F', 'F'],
];

const exerciseQuestions: ExerciseQuestion[] = [
  {
    number: 1,
    prompt: 'Which of the following sentences are statements? Find the truth values of those sentences which are statements.',
    parts: [
      { label: 'a', prompt: 'Kathmandu is the capital of Nepal.', answer: 'Statement; true (T).' },
      { label: 'b', prompt: 'Nepal exports oil.', answer: 'Statement; false (F).' },
      { label: 'c', prompt: '$3+5=8$.', answer: 'Statement; true (T).' },
      { label: 'd', prompt: 'Where do you live?', answer: 'Not a statement; it is an interrogative sentence.' },
      { label: 'e', prompt: 'Understand logic.', answer: 'Not a statement; it is an imperative sentence.' },
      { label: 'f', prompt: 'Oh! How beautiful the scene is!', answer: 'Not a statement; it is an exclamatory sentence.' },
    ],
  },
  {
    number: 2,
    prompt: 'Let $p$: “demand is increasing” and $q$: “supply is decreasing”. Express each of the following statements in words.',
    parts: [
      { label: 'a', prompt: '$\\neg p$', answer: 'Demand is not increasing.' },
      { label: 'b', prompt: '$\\neg q$', answer: 'Supply is not decreasing.' },
      { label: 'c', prompt: '$p\\land q$', answer: 'Demand is increasing and supply is decreasing.' },
      { label: 'd', prompt: '$p\\lor q$', answer: 'Demand is increasing or supply is decreasing.' },
      { label: 'e', prompt: '$\\neg p\\land q$', answer: 'Demand is not increasing and supply is decreasing.' },
      { label: 'f', prompt: '$p\\lor\\neg q$', answer: 'Demand is increasing or supply is not decreasing.' },
      { label: 'g', prompt: '$\\neg p\\land\\neg q$', answer: 'Neither demand is increasing nor supply is decreasing.' },
      { label: 'h', prompt: '$\\neg(p\\land q)$', answer: 'It is false that demand is increasing and supply is decreasing.' },
    ],
  },
  {
    number: 3,
    prompt: 'Express each statement in symbolic form.',
    parts: [
      {
        label: 'a',
        prompt: 'Let $p$: temperature is increasing; $q$: length is expanding. “Temperature is increasing and length is expanding.”',
        answer: '$p\\land q$.',
      },
      {
        label: 'b',
        prompt: 'Let $p$: pressure is decreasing; $q$: volume is increasing. “Pressure is decreasing or volume is increasing.”',
        answer: '$p\\lor q$.',
      },
      {
        label: 'c',
        prompt: 'Let $p$: demand is increasing; $q$: price is increasing. “Neither demand is increasing nor price is decreasing [i.e. not increasing].”',
        answer: 'The source gives $\\neg p\\land q$. This matches “demand is not increasing and price is increasing”; its English wording is ambiguous.',
        note: 'The source’s “neither … nor price is decreasing” wording does not clearly match its parenthetical “not increasing”. The printed symbolic answer is retained rather than silently changing the question.',
      },
      {
        label: 'd',
        prompt: 'Let $p$: Pradeep is bold; $q$: Sandeep is handsome. “It is false that Pradeep is bold or Sandeep is handsome.”',
        answer: '$\\neg(p\\lor q)$.',
      },
    ],
  },
  {
    number: 4,
    prompt: 'Construct truth tables for the following compound statements.',
    parts: [
      {
        label: 'a',
        prompt: '$(\\neg p)\\land q$',
        answer: 'The final column gives the value of the compound statement.',
        tables: [{
          caption: 'Truth table for (¬p) ∧ q',
          headers: ['p', 'q', '¬p', '(¬p) ∧ q'],
          rows: truthRows.map(([p, q]) => [p, q, p === 'T' ? 'F' : 'T', p === 'F' && q === 'T' ? 'T' : 'F']),
        }],
      },
      {
        label: 'b',
        prompt: '$(\\neg p)\\lor(\\neg q)$',
        answer: 'The final column gives the value of the compound statement.',
        tables: [{
          caption: 'Truth table for (¬p) ∨ (¬q)',
          headers: ['p', 'q', '¬p', '¬q', '(¬p) ∨ (¬q)'],
          rows: truthRows.map(([p, q]) => [p, q, p === 'T' ? 'F' : 'T', q === 'T' ? 'F' : 'T', p === 'F' || q === 'F' ? 'T' : 'F']),
        }],
      },
      {
        label: 'c',
        prompt: '$\\neg(p\\land q)$',
        answer: 'The final column gives the value of the compound statement.',
        tables: [{
          caption: 'Truth table for ¬(p ∧ q)',
          headers: ['p', 'q', 'p ∧ q', '¬(p ∧ q)'],
          rows: truthRows.map(([p, q]) => [p, q, p === 'T' && q === 'T' ? 'T' : 'F', p === 'T' && q === 'T' ? 'F' : 'T']),
        }],
      },
      {
        label: 'd',
        prompt: '$\\neg[p\\lor(\\neg q)]$',
        answer: 'The final column gives the value of the compound statement.',
        tables: [{
          caption: 'Truth table for ¬[p ∨ (¬q)]',
          headers: ['p', 'q', '¬q', 'p ∨ (¬q)', '¬[p ∨ (¬q)]'],
          rows: truthRows.map(([p, q]) => {
            const notQ = q === 'T' ? 'F' : 'T';
            const inner = p === 'T' || notQ === 'T' ? 'T' : 'F';
            return [p, q, notQ, inner, inner === 'T' ? 'F' : 'T'];
          }),
        }],
      },
      {
        label: 'e',
        prompt: '$(p\\to q)\\land(q\\to p)$',
        answer: 'The final column is equivalent to $p\\leftrightarrow q$.',
        tables: [{
          caption: 'Truth table for (p → q) ∧ (q → p)',
          headers: ['p', 'q', 'p → q', 'q → p', '(p → q) ∧ (q → p)'],
          rows: truthRows.map(([p, q]) => {
            const pq = p === 'F' || q === 'T' ? 'T' : 'F';
            const qp = q === 'F' || p === 'T' ? 'T' : 'F';
            return [p, q, pq, qp, pq === 'T' && qp === 'T' ? 'T' : 'F'];
          }),
        }],
      },
      {
        label: 'f',
        prompt: '$(\\neg p\\lor q)\\to(p\\lor q)$',
        answer: 'The last row is false. The source’s printed table instead labels the antecedent as $(\\neg p)\\land q$ and marks the final row true; that table does not match the question. The table here evaluates the expression as printed in the question.',
        note: 'The source’s solution table has a mismatched antecedent heading and an incorrect final row. Corrected by direct evaluation of the stated expression.',
        tables: [{
          caption: 'Truth table for (¬p ∨ q) → (p ∨ q)',
          headers: ['p', 'q', '¬p', '¬p ∨ q', 'p ∨ q', '(¬p ∨ q) → (p ∨ q)'],
          rows: truthRows.map(([p, q]) => {
            const notP = p === 'T' ? 'F' : 'T';
            const antecedent = notP === 'T' || q === 'T' ? 'T' : 'F';
            const consequent = p === 'T' || q === 'T' ? 'T' : 'F';
            return [p, q, notP, antecedent, consequent, antecedent === 'F' || consequent === 'T' ? 'T' : 'F'];
          }),
        }],
      },
      {
        label: 'g',
        prompt: '$[p\\land(p\\to q)]\\to q$',
        answer: 'This is true for every truth-value assignment, so it is a tautology. The source’s introductory sentence mistakenly names a different expression; the table below follows the question.',
        tables: [{
          caption: 'Truth table for [p ∧ (p → q)] → q',
          headers: ['p', 'q', 'p → q', 'p ∧ (p → q)', '[p ∧ (p → q)] → q'],
          rows: truthRows.map(([p, q]) => {
            const implication = p === 'F' || q === 'T' ? 'T' : 'F';
            const conjunction = p === 'T' && implication === 'T' ? 'T' : 'F';
            return [p, q, implication, conjunction, conjunction === 'F' || q === 'T' ? 'T' : 'F'];
          }),
        }],
      },
      {
        label: 'h',
        prompt: '$(p\\to q)\\leftrightarrow(\\neg p\\lor q)$',
        answer: 'The two sides have identical truth values in every row. The source’s introductory sentence mistakenly names a different expression.',
        tables: [{
          caption: 'Truth table for (p → q) ↔ (¬p ∨ q)',
          headers: ['p', 'q', 'p → q', '¬p', '¬p ∨ q', '(p → q) ↔ (¬p ∨ q)'],
          rows: truthRows.map(([p, q]) => {
            const implication = p === 'F' || q === 'T' ? 'T' : 'F';
            const notP = p === 'T' ? 'F' : 'T';
            const disjunction = notP === 'T' || q === 'T' ? 'T' : 'F';
            return [p, q, implication, notP, disjunction, implication === disjunction ? 'T' : 'F'];
          }),
        }],
      },
      {
        label: 'i',
        prompt: '$(p\\leftrightarrow q)\\lor(q\\leftrightarrow r)$',
        answer: 'The table uses all eight combinations of three statements.',
        tables: [{
          caption: 'Truth table for (p ↔ q) ∨ (q ↔ r)',
          headers: ['p', 'q', 'r', 'p ↔ q', 'q ↔ r', '(p ↔ q) ∨ (q ↔ r)'],
          rows: [
            ['T', 'T', 'T'], ['T', 'T', 'F'], ['T', 'F', 'T'], ['T', 'F', 'F'],
            ['F', 'T', 'T'], ['F', 'T', 'F'], ['F', 'F', 'T'], ['F', 'F', 'F'],
          ].map(([p, q, r]) => {
            const pq = p === q ? 'T' : 'F';
            const qr = q === r ? 'T' : 'F';
            return [p, q, r, pq, qr, pq === 'T' || qr === 'T' ? 'T' : 'F'];
          }),
        }],
      },
    ],
  },
  {
    number: 5,
    prompt: 'If $p$ is true, $q$ is false, $r$ is true and $s$ is false, find the truth values of the following compound statements.',
    parts: [
      {
        label: 'a',
        prompt: '$p\\land q$',
        answer: '$T\\land F=F$.',
        tables: [{ caption: 'Given values for p ∧ q', headers: ['p', 'q', 'p ∧ q'], rows: [['T', 'F', 'F']] }],
      },
      {
        label: 'b',
        prompt: '$p\\lor(\\neg q)$',
        answer: '$T\\lor(\\neg F)=T\\lor T=T$. The source’s alternative line uses $\\land$ by mistake; its stated result is correct.',
        tables: [{ caption: 'Given values for p ∨ (¬q)', headers: ['p', 'q', '¬q', 'p ∨ (¬q)'], rows: [['T', 'F', 'T', 'T']] }],
      },
      {
        label: 'c',
        prompt: '$(\\neg p)\\land(\\neg q)$',
        answer: '$(\\neg T)\\land(\\neg F)=F\\land T=F$.',
        tables: [{ caption: 'Given values for (¬p) ∧ (¬q)', headers: ['p', 'q', '¬p', '¬q', '(¬p) ∧ (¬q)'], rows: [['T', 'F', 'F', 'T', 'F']] }],
      },
      {
        label: 'd',
        prompt: '$q\\lor(p\\land s)$',
        answer: '$F\\lor(T\\land F)=F\\lor F=F$.',
        tables: [{ caption: 'Given values for q ∨ (p ∧ s)', headers: ['p', 'q', 's', 'p ∧ s', 'q ∨ (p ∧ s)'], rows: [['T', 'F', 'F', 'F', 'F']] }],
      },
      {
        label: 'e',
        prompt: '$\\neg(\\neg p)$',
        answer: '$\\neg(\\neg T)=\\neg F=T$.',
        tables: [{ caption: 'Given value for ¬(¬p)', headers: ['p', '¬p', '¬(¬p)'], rows: [['T', 'F', 'T']] }],
      },
      {
        label: 'f',
        prompt: '$(p\\lor q)\\land(r\\lor s)$',
        answer: '$(T\\lor F)\\land(T\\lor F)=T\\land T=T$. The source’s alternative line uses $\\lor$ between the two groups by mistake.',
        tables: [{ caption: 'Given values for (p ∨ q) ∧ (r ∨ s)', headers: ['p', 'q', 'r', 's', 'p ∨ q', 'r ∨ s', '(p ∨ q) ∧ (r ∨ s)'], rows: [['T', 'F', 'T', 'F', 'T', 'T', 'T']] }],
      },
    ],
  },
  {
    number: 6,
    prompt: 'If $p$ and $q$ are any two statements, prove that:',
    parts: [
      {
        label: 'a',
        prompt: '$p\\land(\\neg p)\\equiv c$, where $c$ is a contradiction.',
        answer: 'The final column is always false, so $p\\land\\neg p$ is a contradiction.',
        tables: [{
          caption: 'Truth table for p ∧ ¬p',
          headers: ['p', '¬p', 'p ∧ ¬p', 'c (false)'],
          rows: [['T', 'F', 'F', 'F'], ['F', 'T', 'F', 'F']],
        }],
      },
      {
        label: 'b',
        prompt: '$(p\\lor q)\\equiv(q\\lor p)$',
        answer: 'The columns for $p\\lor q$ and $q\\lor p$ match. The source’s second truth-table heading repeats $p\\lor q$; it should be $q\\lor p$.',
        tables: [{
          caption: 'Truth table for the commutative law of disjunction',
          headers: ['p', 'q', 'p ∨ q', 'q ∨ p'],
          rows: truthRows.map(([p, q]) => {
            const result = p === 'T' || q === 'T' ? 'T' : 'F';
            return [p, q, result, result];
          }),
        }],
      },
      {
        label: 'c',
        prompt: '$\\neg[p\\lor(\\neg q)]\\equiv(\\neg p)\\land q$',
        answer: 'Both columns match. The source has unmatched parentheses in the printed identity; the displayed form follows its solution and is the De Morgan equivalent.',
        note: 'The equation is formatted with balanced parentheses. The source’s printed line is missing a closing parenthesis.',
        tables: [{
          caption: 'Truth table for ¬[p ∨ (¬q)] ≡ (¬p) ∧ q',
          headers: ['p', 'q', '¬q', 'p ∨ ¬q', '¬(p ∨ ¬q)', '¬p', '(¬p) ∧ q'],
          rows: truthRows.map(([p, q]) => {
            const notQ = q === 'T' ? 'F' : 'T';
            const inner = p === 'T' || notQ === 'T' ? 'T' : 'F';
            const left = inner === 'T' ? 'F' : 'T';
            const notP = p === 'T' ? 'F' : 'T';
            const right = notP === 'T' && q === 'T' ? 'T' : 'F';
            return [p, q, notQ, inner, left, notP, right];
          }),
        }],
      },
      {
        label: 'd',
        prompt: '$\\neg[(\\neg p)\\land q]\\equiv p\\lor(\\neg q)$',
        answer: 'The two columns match. The source’s solution introduction names a different expression; this table evaluates the stated identity.',
        tables: [{
          caption: 'Truth table for ¬[(¬p) ∧ q] ≡ p ∨ ¬q',
          headers: ['p', 'q', '¬p', '(¬p) ∧ q', '¬[(¬p) ∧ q]', '¬q', 'p ∨ ¬q'],
          rows: truthRows.map(([p, q]) => {
            const notP = p === 'T' ? 'F' : 'T';
            const conjunction = notP === 'T' && q === 'T' ? 'T' : 'F';
            const left = conjunction === 'T' ? 'F' : 'T';
            const notQ = q === 'T' ? 'F' : 'T';
            const right = p === 'T' || notQ === 'T' ? 'T' : 'F';
            return [p, q, notP, conjunction, left, notQ, right];
          }),
        }],
      },
    ],
  },
  {
    number: 7,
    prompt: 'Find the negation of each of the following statements.',
    parts: [
      { label: 'a', prompt: 'Light travels in a straight line.', answer: 'Light does not travel in a straight line.' },
      { label: 'b', prompt: 'Rivers can be used to produce electricity.', answer: 'Rivers cannot be used to produce electricity.' },
      { label: 'c', prompt: '$x>0$', answer: '$x\\le 0$.' },
      { label: 'd', prompt: 'Some students are weak in mathematics.', answer: 'No students are weak in mathematics.' },
      { label: 'e', prompt: 'All teachers are laborious.', answer: 'Some teachers are not laborious.' },
    ],
  },
  {
    number: 8,
    prompt: 'Find the truth value and the negation of each of the following statements.',
    parts: [
      {
        label: 'a',
        prompt: '$3+2=5$ or $6$ is a multiple of $5$.',
        answer: 'Let $p$ be “$3+2=5$” (T) and $q$ be “6 is a multiple of 5” (F). Thus $p\\lor q$ is true. Its negation is $\\neg p\\land\\neg q$: “$3+2\\ne5$ and 6 is not a multiple of 5.”',
        tables: [{ caption: 'Truth values for p ∨ q', headers: ['p', 'q', 'p ∨ q'], rows: [['T', 'F', 'T']] }],
      },
      {
        label: 'b',
        prompt: '8 is a prime number and 4 is even.',
        answer: 'Let $p$ be “8 is prime” (F) and $q$ be “4 is even” (T). Then $p\\land q$ is false. Its negation is $\\neg p\\lor\\neg q$: “8 is not prime or 4 is not even.”',
        tables: [{ caption: 'Truth values for p ∧ q', headers: ['p', 'q', 'p ∧ q'], rows: [['F', 'T', 'F']] }],
      },
      {
        label: 'c',
        prompt: 'If $3>0$, then $4+6=10$.',
        answer: 'Both component statements are true, so $p\\to q$ is true. Its negation is $p\\land\\neg q$: “$3>0$ and $4+6\\ne10$.”',
        tables: [{ caption: 'Truth values for p → q', headers: ['p', 'q', 'p → q'], rows: [['T', 'T', 'T']] }],
      },
      {
        label: 'd',
        prompt: 'If 2 is odd or 3 is a natural number, then $2+3=8$.',
        answer: 'Let $p$ be “2 is odd” (F), $q$ be “3 is a natural number” (T), and $r$ be “$2+3=8$” (F). Then $(p\\lor q)\\to r$ is false. Its negation is $(p\\lor q)\\land\\neg r$: “(2 is odd or 3 is a natural number) and ($2+3\\ne8$).”',
        tables: [{ caption: 'Truth values for (p ∨ q) → r', headers: ['p', 'q', 'r', 'p ∨ q', '(p ∨ q) → r'], rows: [['F', 'T', 'F', 'T', 'F']] }],
      },
      {
        label: 'e',
        prompt: 'If ($2\\times3=5$ implies $3>1$), then 6 is even.',
        answer: 'Let $p$ be “$2\\times3=5$” (F), $q$ be “$3>1$” (T), and $r$ be “6 is even” (T). Then $(p\\to q)\\to r$ is true. Its negation is $(p\\to q)\\land\\neg r$: “If $2\\times3=5$, then $3>1$, and 6 is not even.” The source’s proposed paraphrase changes the grouping and is not equivalent.',
        note: 'The source says “If 2×3=5, then 3>1 and 6 is odd.” That is not the negation of (p → q) → r; the negation shown here follows the stated compound expression.',
        tables: [{ caption: 'Truth values for (p → q) → r', headers: ['p', 'q', 'r', 'p → q', '(p → q) → r'], rows: [['F', 'T', 'T', 'T', 'T']] }],
      },
      {
        label: 'f',
        prompt: 'A triangle $ABC$ is right-angled at $B$ if and only if $AB^2+BC^2=AC^2$.',
        answer: 'Both statements are true by the converse pair of the Pythagorean theorem, so the biconditional is true. Its negation is $(p\\land\\neg q)\\lor(\\neg p\\land q)$.',
        tables: [{
          caption: 'Truth table for p ↔ q',
          headers: ['p', 'q', 'p → q', 'q → p', '(p → q) ∧ (q → p) = p ↔ q'],
          rows: [['T', 'T', 'T', 'T', 'T']],
        }],
      },
    ],
  },
  {
    number: 9,
    prompt: 'For each statement, find (i) the antecedent and consequent, (ii) its converse, inverse and contrapositive, and (iii) its negation.',
    parts: [
      {
        label: 'a',
        prompt: 'If 3 is a natural number, then $\\frac{1}{3}$ is a rational number.',
        answer: '(i) Antecedent: 3 is a natural number. Consequent: $\\frac{1}{3}$ is rational.\n\n(ii) Converse: If $\\frac{1}{3}$ is rational, then 3 is a natural number. Inverse: If 3 is not a natural number, then $\\frac{1}{3}$ is not rational. Contrapositive: If $\\frac{1}{3}$ is not rational, then 3 is not a natural number.\n\n(iii) Negation: 3 is a natural number and $\\frac{1}{3}$ is not rational.',
      },
      {
        label: 'b',
        prompt: '$x^2=4$ whenever $x=2$.',
        answer: '(i) Antecedent: $x=2$. Consequent: $x^2=4$.\n\n(ii) Converse: If $x^2=4$, then $x=2$. Inverse: If $x\\ne2$, then $x^2\\ne4$. Contrapositive: If $x^2\\ne4$, then $x\\ne2$.\n\n(iii) Negation: $x=2$ and $x^2\\ne4$.',
        note: 'These are the formal converse, inverse, contrapositive, and negation requested by the source. They are not claims that the converse or inverse is true for every real x.',
      },
      {
        label: 'c',
        prompt: 'If the battery is low, then the mobile does not work well.',
        answer: '(i) Antecedent: The battery is low. Consequent: The mobile does not work well.\n\n(ii) Converse: If the mobile does not work well, then the battery is low. Inverse: If the battery is not low, then the mobile works well. Contrapositive: If the mobile works well, then the battery is not low.\n\n(iii) Negation: The battery is low and the mobile works well.',
      },
    ],
  },
  {
    number: 10,
    prompt: 'If $p$ and $q$ are statements, prove the following classifications.',
    parts: [
      {
        label: 'a',
        prompt: '$p\\lor(\\neg p\\land q)$ is a tautology.',
        answer: 'Every value in the final column is T; therefore it is a tautology.',
        tables: [{
          caption: 'Truth table for p ∨ (¬p ∧ q)',
          headers: ['p', 'q', '¬p', '¬p ∧ q', 'p ∨ (¬p ∧ q)'],
          rows: truthRows.map(([p, q]) => {
            const notP = p === 'T' ? 'F' : 'T';
            const conjunction = notP === 'T' && q === 'T' ? 'T' : 'F';
            return [p, q, notP, conjunction, p === 'T' || conjunction === 'T' ? 'T' : 'F'];
          }),
        }],
      },
      {
        label: 'b',
        prompt: '$(p\\land q)\\to(p\\lor q)$ is a tautology.',
        answer: 'Every value in the final column is T; therefore it is a tautology.',
        tables: [{
          caption: 'Truth table for (p ∧ q) → (p ∨ q)',
          headers: ['p', 'q', 'p ∧ q', 'p ∨ q', '(p ∧ q) → (p ∨ q)'],
          rows: truthRows.map(([p, q]) => {
            const conjunction = p === 'T' && q === 'T' ? 'T' : 'F';
            const disjunction = p === 'T' || q === 'T' ? 'T' : 'F';
            return [p, q, conjunction, disjunction, conjunction === 'F' || disjunction === 'T' ? 'T' : 'F'];
          }),
        }],
      },
      {
        label: 'c',
        prompt: '$\\neg(p\\lor q)\\land q$ is a contradiction.',
        answer: 'The final column is always F; therefore it is a contradiction. The source’s intermediate heading says $\\neg(p\\land q)$, but the values and question require $\\neg(p\\lor q)$.',
        note: 'Corrected the mismatched source column heading to match the expression being proved.',
        tables: [{
          caption: 'Truth table for ¬(p ∨ q) ∧ q',
          headers: ['p', 'q', 'p ∨ q', '¬(p ∨ q)', '¬(p ∨ q) ∧ q'],
          rows: truthRows.map(([p, q]) => {
            const disjunction = p === 'T' || q === 'T' ? 'T' : 'F';
            const negated = disjunction === 'T' ? 'F' : 'T';
            return [p, q, disjunction, negated, negated === 'T' && q === 'T' ? 'T' : 'F'];
          }),
        }],
      },
      {
        label: 'd',
        prompt: '$(p\\land q)\\land\\neg(p\\lor q)$ is a contradiction.',
        answer: 'The final column is always F; therefore it is a contradiction.',
        tables: [{
          caption: 'Truth table for (p ∧ q) ∧ ¬(p ∨ q)',
          headers: ['p', 'q', 'p ∧ q', 'p ∨ q', '¬(p ∨ q)', '(p ∧ q) ∧ ¬(p ∨ q)'],
          rows: truthRows.map(([p, q]) => {
            const conjunction = p === 'T' && q === 'T' ? 'T' : 'F';
            const disjunction = p === 'T' || q === 'T' ? 'T' : 'F';
            const notDisjunction = disjunction === 'T' ? 'F' : 'T';
            return [p, q, conjunction, disjunction, notDisjunction, conjunction === 'T' && notDisjunction === 'T' ? 'T' : 'F'];
          }),
        }],
      },
      {
        label: 'e',
        prompt: '$[\\neg q\\land(p\\to q)]\\to\\neg p$ is a tautology.',
        answer: 'Every value in the final column is T; therefore it is a tautology.',
        tables: [{
          caption: 'Truth table for [¬q ∧ (p → q)] → ¬p',
          headers: ['p', 'q', '¬q', 'p → q', '¬q ∧ (p → q)', '¬p', '[¬q ∧ (p → q)] → ¬p'],
          rows: truthRows.map(([p, q]) => {
            const notQ = q === 'T' ? 'F' : 'T';
            const implication = p === 'F' || q === 'T' ? 'T' : 'F';
            const conjunction = notQ === 'T' && implication === 'T' ? 'T' : 'F';
            const notP = p === 'T' ? 'F' : 'T';
            return [p, q, notQ, implication, conjunction, notP, conjunction === 'F' || notP === 'T' ? 'T' : 'F'];
          }),
        }],
      },
      {
        label: 'f',
        prompt: '$[(p\\land q)\\to p]\\to(q\\land\\neg q)$ is a contradiction.',
        answer: 'The final column is always F; therefore it is a contradiction.',
        tables: [{
          caption: 'Truth table for [(p ∧ q) → p] → (q ∧ ¬q)',
          headers: ['p', 'q', 'p ∧ q', '(p ∧ q) → p', '¬q', 'q ∧ ¬q', '[(p ∧ q) → p] → (q ∧ ¬q)'],
          rows: truthRows.map(([p, q]) => {
            const conjunction = p === 'T' && q === 'T' ? 'T' : 'F';
            const antecedent = conjunction === 'F' || p === 'T' ? 'T' : 'F';
            const notQ = q === 'T' ? 'F' : 'T';
            const consequent = q === 'T' && notQ === 'T' ? 'T' : 'F';
            return [p, q, conjunction, antecedent, notQ, consequent, antecedent === 'F' || consequent === 'T' ? 'T' : 'F'];
          }),
        }],
      },
    ],
  },
];

const sourceMcqHints = [
  'A sentence is a statement if it is true or false, but not both simultaneously.',
  '$x+2=4$ is an open sentence; an open sentence is not a statement.',
  'It is a compound statement.',
  'It is a true statement.',
  'F obvious.',
  'The negation of “some” is “no”.',
  'The negation of “If A, then B” is “A and not B”.',
  '$(1+2i)^2=1+4i-4=-3+4i$. The real part is $-3$; the source defines $p$ as “$(1+2i)^2$ is a complex number” (T), $q$ as “4 is the real part” (F), then says $p\\to q$ is F.',
  'Two simple statements have four possible truth values: the source prints $\\{TT,TF,FT,TT\\}$, repeating TT.',
  'Rewrite “pressure is not increasing and volume is not decreasing” as $\\neg p\\land\\neg q$; then use $\\neg(p\\land\\neg q)\\equiv\\neg p\\lor q$ (De Morgan’s law).',
  '$p\\lor(q\\land r)=(p\\lor q)\\land(p\\lor r)$ (distributive law).',
  '$p\\lor\\neg p$ is a tautology.',
  'The source prints $p\\to q\\equiv(\\neg q)\\to(\\neg q)$: “Law of contrapositive – a </ 0 → a >/ 0 [Contrapositive of p → q is (¬q) → (¬p)].” The displayed formula and explanation do not agree.',
  'The source prints $A\\cap B\\ne\\varnothing\\to A\\cup B=\\varnothing$ and labels the inverse as $(\\neg p)\\to(\\neg q)$.',
  'If $ax^2+bx+c=0$ is a quadratic equation, then $a\\ne0$. The source labels this the converse.',
  'The contrapositive of $p\\to q$ is $\\neg q\\to\\neg p$.',
  'The source’s final hint begins “8 is not a prime number or 4 is not even” and continues “8 is not a prime number or 4 is odd,” followed by the identity $\\neg(p\\land q)\\equiv\\neg p\\lor\\neg q$.',
];

function TruthTableView({ table }: { table: TruthTable }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-[#E5E5EA]">
      <table className="w-full min-w-max border border-[#D1D1D6] border-collapse text-left text-sm">
        <caption className="border-b border-[#D1D1D6] bg-[#F5F5F7] px-3 py-2 text-left text-xs font-semibold text-[#6E6E73]">
          {table.caption}
        </caption>
        <thead className="bg-[#F5F5F7]">
          <tr>
            {table.headers.map((header, index) => (
              <th key={`${header}-${index}`} scope="col" className="border border-[#D1D1D6] px-3 py-2 font-bold text-[#1D1D1F]">
                <MathRenderer content={`$${header}$`} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={rowIndex % 2 ? 'bg-[#FAFAFA]' : 'bg-white'}>
              {row.map((cell, cellIndex) => (
                <td key={`${rowIndex}-${cellIndex}`} className="border border-[#D1D1D6] px-3 py-2 text-center text-[#1D1D1F]">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ExercisePartView({ questionNumber, part }: { questionNumber: number; part: ExercisePart }) {
  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:p-5">
      <h3 className="text-sm font-bold text-[#0071E3]">({part.label})</h3>
      <div className="mt-2 text-[16px] leading-7 text-[#1D1D1F]">
        <MathRenderer content={part.prompt} />
      </div>
      {part.tables?.map((table, index) => <TruthTableView key={`${questionNumber}-${part.label}-${index}`} table={table} />)}
      <div className="mt-4 rounded-xl border-l-4 border-[#34C759] bg-[#F6FBF7] p-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#287D3C]">Answer and working</p>
        <div className="text-sm leading-6 text-[#1D1D1F]">
          <MathRenderer content={part.answer} />
        </div>
      </div>
      {part.note && (
        <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-900">
          <strong>Source note:</strong> <MathRenderer content={part.note} />
        </div>
      )}
    </div>
  );
}

export default function Grade11MathExercise11Page() {
  const [showHints, setShowHints] = useState(false);
  const params = useParams<{ subjectId: string; chapterId: string }>();
  const router = useRouter();
  const canonicalChapterId = getGrade11MathTextbookChapterIdForExerciseId('1-1');
  const chapterUrl = canonicalChapterId ? `/subjects/g11-sci-math/chapters/${canonicalChapterId}` : '/subjects/g11-sci-math';
  const chapterOverviewUrl = canonicalChapterId ? `${chapterUrl}?overview=1` : chapterUrl;
  const canonicalExerciseUrl = getGrade11MathExerciseHref('1-1');
  const isLegacyRoute = isGrade11MathLegacyExerciseRoute('1-1', params.chapterId);

  useEffect(() => {
    if (isLegacyRoute && canonicalExerciseUrl) router.replace(canonicalExerciseUrl);
  }, [canonicalExerciseUrl, isLegacyRoute, router]);

  if (params.subjectId !== 'g11-sci-math' || !canonicalChapterId || (params.chapterId !== canonicalChapterId && !isLegacyRoute)) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] px-4 py-20">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E5E5EA] bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-[#1D1D1F]">Exercise not found</h1>
          <p className="mt-3 text-sm text-[#6E6E73]">This exercise page is for Grade 11 Science Mathematics, Chapter 1 only.</p>
          <Link href={chapterUrl} className="mt-5 inline-block font-semibold text-[#0071E3]">Go to Grade 11 Mathematics Chapter 1</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-7 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <Breadcrumb items={[
          { label: 'Grade 11 Subjects', href: '/grades/11' },
          { label: 'Mathematics', href: '/subjects/g11-sci-math' },
          { label: 'Logic, Sets and Real Number System', href: chapterOverviewUrl },
          { label: 'Exercise 1.1' },
        ]} />

        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-apple-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">Grade 11 • Science Mathematics • Unit 1: Algebra</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">Chapter 1: Logic, Sets and Real Number System</h1>
          <h2 className="mt-2 text-xl font-semibold text-[#424245]">Exercise 1.1</h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-[#6E6E73]">
            Questions and answers below follow the supplied chapter text. Mathematical expressions use the site’s KaTeX renderer and all truth tables are real, horizontally scrollable HTML tables.
          </p>
          <Link href={chapterOverviewUrl} className="mt-5 inline-flex items-center rounded-full bg-[#0071E3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0062C4]">
            Back to Chapter 1 overview
          </Link>
        </header>

        <Grade11MathExerciseNavigation chapterNumber={1} currentExerciseId="1-1" />

        <section className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
          <h2 className="font-bold">Source verification notes</h2>
          <p className="mt-1">
            The supplied file contains Exercise 1.1 only. Its ending shows 19 numbered MCQ slots, but no MCQ question statements or options; only 17 answer/hint fragments are discernible, and their numbering cannot be verified. They are not treated as a verified answer key.
          </p>
          <p className="mt-2">
            Several solution typos and truth-table mismatches are identified beside the affected answers. Where the intended expression is clear, tables are recalculated from the printed question. Ambiguous source wording is left flagged instead of guessed.
          </p>
        </section>

        <nav aria-label="Exercise questions" className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
          <h2 className="font-bold text-[#1D1D1F]">In this exercise</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {exerciseQuestions.map((question) => (
              <a key={question.number} href={`#question-${question.number}`} className="rounded-full border border-[#E5E5EA] px-3 py-1.5 text-sm font-medium text-[#0071E3] hover:bg-[#F5F5F7]">
                Question {question.number}
              </a>
            ))}
          </div>
        </nav>

        <div className="space-y-5">
          {exerciseQuestions.map((question) => (
            <section id={`question-${question.number}`} key={question.number} className="scroll-mt-24 space-y-4 rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7] p-4 sm:p-6">
              <header>
                <h2 className="text-xl font-bold text-[#1D1D1F]">Question {question.number}</h2>
                {question.prompt && (
                  <div className="mt-2 text-[16px] leading-7 text-[#424245]">
                    <MathRenderer content={question.prompt} />
                  </div>
                )}
              </header>
              <div className="space-y-3">
                {question.parts.map((part) => (
                  <ExercisePartView key={`${question.number}-${part.label}`} questionNumber={question.number} part={part} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#1D1D1F]">MCQ material at the end of the source</h2>
              <p className="mt-1 text-sm leading-6 text-[#6E6E73]">
                The source shows nineteen numbered MCQ slots but no question statements or options. It contains fewer discernible answer/hint fragments, and their mapping to the numbered slots is unclear. The fragments are preserved here as incomplete source material only.
              </p>
            </div>
            <button type="button" onClick={() => setShowHints((shown) => !shown)} className="shrink-0 rounded-full border border-[#E5E5EA] px-4 py-2 text-sm font-semibold text-[#0071E3] hover:bg-[#F5F5F7]">
              {showHints ? 'Hide source fragments' : `Show ${sourceMcqHints.length} source fragments`}
            </button>
          </div>
          {showHints && (
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-[#424245]">
              {sourceMcqHints.map((hint, index) => (
                <li key={index}><MathRenderer content={hint} /></li>
              ))}
            </ol>
          )}
        </section>

        <footer className="rounded-2xl border border-[#E5E5EA] bg-white p-5 text-sm leading-6 text-[#6E6E73]">
          <p><strong className="text-[#1D1D1F]">Next exercises:</strong> <Link href={`${chapterUrl}/exercises/1-2`} className="font-semibold text-[#0071E3] hover:underline">Exercise 1.2 — Sets</Link> · <Link href={`${chapterUrl}/exercises/1-3`} className="font-semibold text-[#0071E3] hover:underline">Exercise 1.3 — Real Number System</Link>.</p>
          <Link href={chapterUrl} className="mt-3 inline-block font-semibold text-[#0071E3] hover:underline">Return to Chapter 1 overview</Link>
        </footer>
      </div>
    </div>
  );
}
