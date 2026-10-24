import { NextRequest, NextResponse } from 'next/server';
import { generateDeterministicSolution } from '../../../lib/aiSolver';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { question, grade, subject, stream } = body;

    if (!question || typeof question !== 'string') {
      return NextResponse.json({ error: 'Question text is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const prompt = `You are a senior educator and curriculum expert for Nepal's National Examinations Board (NEB) and Curriculum Development Centre (CDC).
Solve this question for Grade: ${grade}, Subject: ${subject}, Stream: ${stream || 'General'}.
Question: "${question}"

Provide your answer strictly in valid JSON matching this schema:
{
  "subject": "${subject}",
  "grade": "${grade}",
  "identifiedTopic": "topic name",
  "conceptOrLaw": "core governing law or theory",
  "givenData": ["item 1", "item 2"],
  "toFindOrProve": "target",
  "relevantFormula": "formula in LaTeX if applicable",
  "stepByStepWorking": ["Step 1: ...", "Step 2: ..."],
  "finalAnswer": "concise final result with units",
  "unit": "units if applicable",
  "explanationNote": "why this matters for NEB exams",
  "isAiAssisted": true,
  "confidenceScore": 0.95,
  "disclaimer": "AI-assisted solution. Verified against CDC Nepal syllabus benchmarks."
}`;

        const apiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: 'application/json' },
            }),
          }
        );

        if (apiRes.ok) {
          const apiData = await apiRes.json();
          const text = apiData.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            const parsed = JSON.parse(text);
            return NextResponse.json(parsed);
          }
        }
      } catch (err) {
        console.error('Gemini API call failed, falling back:', err);
      }
    }

    // Default fallback to curriculum-aligned deterministic solver
    const fallback = generateDeterministicSolution(question, grade, subject, stream);
    return NextResponse.json(fallback);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal solver error', details: String(error) },
      { status: 500 }
    );
  }
}
