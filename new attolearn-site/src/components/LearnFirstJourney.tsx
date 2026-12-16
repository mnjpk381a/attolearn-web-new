"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import "./learn-first.css";

type Result = { correct: boolean; supported: boolean } | null;

export default function LearnFirstJourney() {
  const [choice, setChoice] = useState("");
  const [hint, setHint] = useState(false);
  const [result, setResult] = useState<Result>(null);
  const [next, setNext] = useState(false);
  const [error, setError] = useState("");
  const feedbackRef = useRef<HTMLHeadingElement>(null);
  const nextRef = useRef<HTMLHeadingElement>(null);
  const practiceRef = useRef<HTMLHeadingElement>(null);
  function reset() {
    setChoice(""); setHint(false); setResult(null); setNext(false); setError("");
    requestAnimationFrame(() => practiceRef.current?.focus());
  }
  function check() {
    if (!choice) { setError("Choose an answer first."); return; }
    setError(""); setResult({ correct: choice === "2/4", supported: hint }); setNext(false);
    requestAnimationFrame(() => feedbackRef.current?.focus());
  }
  return <section id="learn-first" className="learn-first" aria-labelledby="lesson-title">
    <div className="learn-first-wrap">
      <p className="learn-first-kicker">Year 4 Maths · Australian Curriculum example</p>
      <h2 id="lesson-title">Learn first: Equivalent fractions</h2>
      <p><strong>What you’ll learn:</strong> Show how two fractions with different numbers can represent the same part of a whole.</p>
      <div className="learn-first-grid">
        <div className="learn-first-card"><h3>Why the fractions are equal</h3><p>Split every equal part into smaller equal parts. There are more pieces, but the shaded amount stays the same.</p></div>
        <figure className="learn-first-card learn-first-diagram"><svg viewBox="0 0 332 113" role="img" aria-labelledby="strip-title strip-desc"><title id="strip-title">One third and two sixths cover the same amount</title><desc id="strip-desc">Two equal bars: one of three parts is shaded on the top bar, and two of six are shaded on the bottom bar. The shading ends at the same point.</desc><g fill="#f2f8f8" stroke="#16646a" strokeWidth="1.5"><rect x="34" y="19" width="270" height="28" rx="4"/><rect x="34" y="68" width="270" height="28" rx="4"/></g><path fill="#9de1cd" d="M35 20h89v26H35zM35 69h89v26H35z"/><path d="M124 20v26m90-26v26M79 69v26m45-26v26m45-26v26m45-26v26m45-26v26m45-26v26" stroke="#16646a" strokeWidth="1.5"/><path d="M124 47v21" stroke="#16646a" strokeDasharray="3 3"/><g fill="#153b3e" fontSize="12" fontFamily="system-ui"><text x="5" y="38">1/3</text><text x="5" y="87">2/6</text></g></svg><figcaption>Both strips show the same shaded amount.</figcaption></figure>
        <div className="learn-first-card"><h3>Worked example: 1/3 = 2/6</h3><ol><li>Start with one of three equal parts.</li><li>Split every third in two. Now there are six equal parts.</li><li>The original shaded third covers two of them, so 1/3 = 2/6.</li></ol></div>
      </div>
      <a className="learn-first-button" href="#demo-stage-1">Try the practice question ↓</a>
      <div className="learn-first-demo"><p className="learn-first-kicker">One topic, from lesson to next step</p><h2>Try the learning journey</h2><p>This anonymous example uses a different fraction from the worked example. It does not save an answer or assess a learner.</p>
        <ol className="learn-first-steps" aria-label="Example steps"><li aria-current={!result ? "step" : undefined}>1. Practise</li><li aria-current={result && !next ? "step" : undefined}>2. Feedback</li><li aria-current={next ? "step" : undefined}>3. Next step</li></ol>
        <div className="learn-first-card" id="demo-stage-1"><h3 ref={practiceRef} tabIndex={-1}>1. Practise</h3><p>Year 4 Maths · Australian Curriculum example</p><fieldset disabled={!!result}><legend>Which fraction is equal to one half?</legend><div className="learn-first-answers">{["1/4", "2/4", "3/4"].map(answer => <label key={answer}><input type="radio" name="fraction-example" value={answer} checked={choice === answer} onChange={() => { setChoice(answer); setError(""); }} /> {answer}</label>)}</div></fieldset><div className="learn-first-actions"><button type="button" onClick={check} disabled={!!result}>Check answer</button><button type="button" className="secondary" onClick={() => setHint(!hint)} aria-expanded={hint}> {hint ? "Hide hint" : "Show hint"}</button></div>{hint && <p className="learn-first-hint">If you cut each half into two equal pieces, you’ll have four pieces in all. How many pieces are in one of the original halves?</p>}{error && <p role="status">{error}</p>}</div>
        {result && <div className="learn-first-card" id="demo-stage-2"><h3 ref={feedbackRef} tabIndex={-1}>2. Feedback</h3><p role="status" className={result.correct ? "learn-first-correct" : "learn-first-wrong"}>{result.correct ? "✓ Correct. Your choice shows one half." : "✕ Not quite. Your choice does not show one half. Try the hint and have another go."}</p><p>You chose {choice}.</p><div className="learn-first-actions"><button type="button" onClick={() => { setNext(true); requestAnimationFrame(() => nextRef.current?.focus()); }}>See the next step</button><button type="button" className="secondary" onClick={reset}>Try the question again</button></div></div>}
        {next && result && <div className="learn-first-card" id="demo-stage-3"><h3 ref={nextRef} tabIndex={-1}>3. Next step</h3><p>Illustrative parent view</p><h4>What this attempt showed</h4><p>{result.correct ? result.supported ? "The answer was correct after a hint." : "The answer was correct without a hint." : "This attempt suggests the learner may benefit from another explanation and practice."}</p><h4>What we don’t know yet</h4><p>One question does not establish mastery or show whether the skill will stick. Evidence confidence develops across attempts and time.</p><h4>Today’s Best Step</h4><p>{result.correct ? result.supported ? "Try another equivalent-fractions question with a visual model, then practise without a hint." : "Try an unfamiliar equivalent-fractions problem to see whether the idea transfers." : "Review the shaded fraction strips, then try a new one-half question."}</p><p>The real product can draw on goals and multiple sessions. This illustration makes no live adaptive decision.</p><div className="learn-first-actions"><button type="button" className="secondary" onClick={reset}>Start again</button><Link href="#adaptive-role-paths">Choose how to start</Link></div></div>}
      </div>
      <div id="adaptive-role-paths" className="learn-first-roles"><h2>Choose your path</h2><div>{[["Families", "/families"], ["Home Schooling", "/home-education"], ["Independent Tutors", "/tutors"], ["Tuition Centres", "/tuition-centres"]].map(([label, href]) => <Link key={href} href={href}>{label} →</Link>)}</div></div>
    </div>
  </section>;
}
