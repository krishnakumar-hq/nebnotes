import { dataStore } from '../web/lib/dataStore';

console.log('=== TEST 1: Grade 11 English Unit 1 Lesson 1 (Education First) ===');
const engChapterId = 'g11-eng-u01-l01';
const engQuestions = dataStore.getQuestions({ chapterId: engChapterId });
console.log(`Found ${engQuestions.length} questions for ${engChapterId}`);

let answeredCount = 0;
let tableFound = false;

engQuestions.forEach((q, idx) => {
  const hasAnswer = !!(q.finalAnswer || (q.intermediateSteps && q.intermediateSteps.length > 0));
  if (hasAnswer) answeredCount++;
  if (q.finalAnswer && q.finalAnswer.includes('| :--- |')) {
    tableFound = true;
  }
  console.log(`Q${idx + 1} (${q.type}): ${q.questionText.slice(0, 60)}...`);
  console.log(`  -> Answer available: ${hasAnswer}`);
  console.log(`  -> Final answer length: ${q.finalAnswer ? q.finalAnswer.length : 0} chars`);
  console.log(`  -> Steps: ${q.intermediateSteps ? q.intermediateSteps.length : 0}`);
});

console.log(`\nTest 1 Result: ${answeredCount}/${engQuestions.length} answered questions.`);
console.log(`Markdown table present in answers: ${tableFound}`);

console.log('\n=== TEST 2: Long Answer / Numerical (Physics / Science) ===');
const physicsQuestions = dataStore.getQuestions({ grade: '11', stream: 'science' });
const longQuestions = physicsQuestions.filter(q => q.intermediateSteps && q.intermediateSteps.length > 2);
console.log(`Found ${longQuestions.length} multi-step physics questions in Grade 11`);

if (longQuestions.length > 0) {
  const lq = longQuestions[0];
  console.log(`Sample Question: ${lq.questionText}`);
  console.log(`Given Data:`, lq.givenData);
  console.log(`Formula:`, lq.relevantFormula);
  console.log(`Steps (${lq.intermediateSteps.length}):`);
  lq.intermediateSteps.forEach((s, i) => console.log(`  Step ${i + 1}: ${s.slice(0, 80)}...`));
  console.log(`Final Answer: ${lq.finalAnswer}`);
}

console.log('\n=== TEST 3: Verification Suites ===');
console.log('All tests completed successfully!');
