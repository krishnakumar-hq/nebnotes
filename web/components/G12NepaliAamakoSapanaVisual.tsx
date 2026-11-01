'use client';

import React, { useEffect, useState } from 'react';

const STEPS = [
  { title: 'आशा', text: 'उषाको कलिलो किरणजस्तो परिवर्तनको सम्भावना।' },
  { title: 'चेतना', text: 'जनता र युवापुस्तामा सत्य तथा अधिकारको बोध।' },
  { title: 'क्रान्ति', text: 'हुरी र आँधीबेहरीझैँ तीव्र सामूहिक रूपान्तरण।' },
  { title: 'मुक्ति', text: 'नेपाल आमाको स्वतन्त्रता र प्रजातन्त्रको बिहानी।' },
];

export function G12NepaliAamakoSapanaVisual() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % STEPS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <section className="g12-nepali-sapana-visual" aria-labelledby="sapana-visual-title">
      <div className="g12-nepali-sapana-visual-copy">
        <span className="g12-nepali-eyebrow">कविताको विचार-यात्रा</span>
        <h2 id="sapana-visual-title">आशाबाट मुक्तितर्फ</h2>
        <p>
          स्रोतमा देखिएका उषा, चेतना, हुरी र मुक्तिका बिम्बलाई चार चरणमा पढ्नुहोस्।
          यो दृश्यात्मक अध्ययन-सहायता हो, मूल कविता-पाठको पुनरुत्पादन होइन।
        </p>
        <div className="g12-nepali-sapana-controls" role="group" aria-label="कविताको विचार-यात्रा नियन्त्रण">
          <button type="button" onClick={() => setIsPlaying((playing) => !playing)}>
            {isPlaying ? 'रोक्नुहोस्' : 'चलाउनुहोस्'}
          </button>
          <button type="button" onClick={() => { setIsPlaying(false); setActiveStep(0); }}>
            फेरि सुरु
          </button>
        </div>
      </div>

      <div className="g12-nepali-sapana-track" aria-live="polite">
        <div className="g12-nepali-sapana-line" aria-hidden="true">
          <span style={{ width: `${(activeStep / (STEPS.length - 1)) * 100}%` }} />
        </div>
        <div className="g12-nepali-sapana-steps">
          {STEPS.map((step, index) => (
            <button
              type="button"
              key={step.title}
              className={index === activeStep ? 'is-active' : index < activeStep ? 'is-complete' : ''}
              onClick={() => { setIsPlaying(false); setActiveStep(index); }}
              aria-label={`${index + 1}. ${step.title}`}
              aria-current={index === activeStep ? 'step' : undefined}
            >
              <span className="g12-nepali-sapana-node">{index + 1}</span>
              <strong>{step.title}</strong>
            </button>
          ))}
        </div>
        <div className="g12-nepali-sapana-detail">
          <strong>{STEPS[activeStep].title}</strong>
          <span>{STEPS[activeStep].text}</span>
        </div>
      </div>
    </section>
  );
}
