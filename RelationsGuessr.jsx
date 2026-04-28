import { useState, useRef } from "react";

const TERMS = [
  {
    answer: "Reflexive",
    clues: [
      "Every element has a relationship with itself.",
      "On a diagram, every node has an arrow pointing back to itself.",
      'Example: "is equal to" — 1 = 1, 2 = 2, always.',
    ],
    fact: "Think of it as self-love — every element a is related to itself. Formally: (a,a) ∈ R for all a ∈ A.",
    options: ["Reflexive", "Symmetric", "Transitive", "Antisymmetric", "Equivalence relation", "Partial order"],
  },
  {
    answer: "Symmetric",
    clues: [
      "If one person is related to another, it goes both ways.",
      "Flip the pair and it still belongs in the relation.",
      'Example: "is friends with" — if A is friends with B, B is friends with A.',
    ],
    fact: "Symmetric means (a,b) ∈ R always implies (b,a) ∈ R. The relation works in both directions.",
    options: ["Reflexive", "Symmetric", "Transitive", "Antisymmetric", "Equivalence relation", "Partial order"],
  },
  {
    answer: "Transitive",
    clues: [
      "Follow the chain — if A connects to B and B connects to C...",
      "...then A must connect directly to C.",
      "Example: if 1 < 2 and 2 < 3, then 1 < 3.",
    ],
    fact: "Transitive closes the chain: (a,b) and (b,c) in R forces (a,c) into R.",
    options: ["Reflexive", "Symmetric", "Transitive", "Antisymmetric", "Equivalence relation", "Partial order"],
  },
  {
    answer: "Equivalence relation",
    clues: [
      "I am a relation that checks three boxes at once.",
      "I must be reflexive AND symmetric AND transitive.",
      "I group elements into classes — like sorting students by their major.",
    ],
    fact: "Equivalence relations partition a set into neat disjoint classes where every element belongs to exactly one group.",
    options: ["Reflexive", "Symmetric", "Transitive", "Antisymmetric", "Equivalence relation", "Partial order"],
  },
  {
    answer: "Antisymmetric",
    clues: [
      "Two different elements cannot relate to each other in both directions.",
      "If A relates to B and B relates to A, they must actually be the same element.",
      'Example: "less than or equal to" — if a ≤ b and b ≤ a, then a = b.',
    ],
    fact: 'Antisymmetric ≠ "not symmetric." A relation can actually be both. The key: (a,b) and (b,a) together force a = b.',
    options: ["Reflexive", "Symmetric", "Transitive", "Antisymmetric", "Equivalence relation", "Partial order"],
  },
];

const PTS_BY_CLUE = [300, 200, 100];

const s = {
  label: { fontSize: 11, fontWeight: 600, color: "#aaa", letterSpacing: "0.08em", marginBottom: 6, textTransform: "uppercase" },
  card: { padding: "14px 18px", borderRadius: 12, border: "1.5px solid #e0e0e0", fontSize: 15, color: "#555", background: "#f7f7f7", lineHeight: 1.6, marginBottom: 8 },
  primary: { width: "100%", padding: 16, border: "none", borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: "pointer", background: "#1a1a1a", color: "#fff" },
  statBox: { border: "0.5px solid #e8e8e8", borderRadius: 12, padding: "14px 8px", textAlign: "center" },
};

function Home({ onStart }) {
  return (
    <div style={{ padding: "2rem 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
        <div>
          <div style={s.label}>Morehouse · CSC285 · Arc 4</div>
          <div style={{ fontSize: 36, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.1 }}>RelationsGuessr</div>
        </div>
        <span style={{ fontSize: 30 }}>🎓</span>
      </div>
      <div style={{ fontSize: 15, color: "#555", marginBottom: "2rem", lineHeight: 1.7 }}>
        Clues drop one by one. Guess the relation property — the earlier you get it, the more points your squad earns. 5 terms, 5 rounds.
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: "2rem" }}>
        {[["5","rounds"],["3","clues max"],["500","pts possible"]].map(([n,l]) => (
          <div key={l} style={s.statBox}>
            <div style={{ fontSize: 22, fontWeight: 600, color: "#1a1a1a" }}>{n}</div>
            <div style={{ fontSize: 11, color: "#aaa", marginTop: 3 }}>{l}</div>
          </div>
        ))}
      </div>
      <button style={s.primary} onClick={onStart}>Start — Round 1</button>
    </div>
  );
}

function Game({ round, score, clues, clueIdx, pts, options, eliminated, guessed, feedback, onReveal, onGuess }) {
  const term = TERMS[round];
  return (
    <div style={{ padding: "1.25rem 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
        <div>
          <div style={s.label}>Round {round + 1} of {TERMS.length}</div>
          <div style={{ fontSize: 24, fontWeight: 600, color: "#1a1a1a", marginTop: 2 }}>What am I?</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, color: "#aaa", marginBottom: 2 }}>score</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#1a1a1a" }}>{score}</div>
        </div>
      </div>

      <div style={{ marginBottom: "1.25rem" }}>
        <span style={{
          display: "inline-block", padding: "5px 14px", borderRadius: 20,
          fontSize: 13, fontWeight: 500,
          background: pts === 300 ? "#EAF3DE" : "#f0f0f0",
          color: pts === 300 ? "#27500A" : "#888",
        }}>
          +{pts} pts if you guess now
        </span>
      </div>

      <div style={{ marginBottom: "1.5rem" }}>
        {clues.map((c, i) => (
          <div key={i} style={s.card}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#aaa", marginBottom: 4, letterSpacing: "0.08em" }}>CLUE {i + 1}</div>
            {c}
          </div>
        ))}
      </div>

      <button
        onClick={onReveal}
        disabled={clueIdx >= term.clues.length}
        style={{
          width: "100%", padding: 13, border: "1.5px solid #ddd", borderRadius: 10,
          fontSize: 14, fontWeight: 500, cursor: clueIdx >= term.clues.length ? "default" : "pointer",
          background: "#fff", color: "#555", marginBottom: "1.25rem",
          opacity: clueIdx >= term.clues.length ? 0.3 : 1,
        }}
      >
        Reveal next clue ↓
      </button>

      <div style={s.label}>Make your guess</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {term.options.map(opt => {
          const isElim = eliminated.has(opt);
          const isCorrect = guessed && opt === term.answer;
          return (
            <button
              key={opt}
              onClick={() => onGuess(opt)}
              disabled={isElim || guessed}
              style={{
                padding: "14px 10px", borderRadius: 10, fontSize: 13, fontWeight: 500,
                cursor: isElim || guessed ? "default" : "pointer", textAlign: "center", width: "100%",
                border: isCorrect ? "1.5px solid #3B6D11" : isElim ? "1.5px solid #A32D2D" : "1.5px solid #ddd",
                background: isCorrect ? "#EAF3DE" : isElim ? "#FCEBEB" : "#fff",
                color: isCorrect ? "#27500A" : isElim ? "#791F1F" : "#555",
                opacity: isElim ? 0.5 : 1,
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {feedback && (
        <div style={{ marginTop: "1rem", fontSize: 14, fontWeight: 500, textAlign: "center", color: feedback.correct ? "#27500A" : "#A32D2D" }}>
          {feedback.text}
        </div>
      )}
    </div>
  );
}

function Between({ term, pts, totalScore, correct, onNext, isLast }) {
  return (
    <div style={{ padding: "2rem 0", textAlign: "center" }}>
      <div style={{ ...s.label, marginBottom: 10 }}>{correct ? "CORRECT ✓" : "THE ANSWER WAS"}</div>
      <div style={{ fontSize: 32, fontWeight: 700, color: "#1a1a1a", marginBottom: 6 }}>{term.answer}</div>
      <div style={{ fontSize: 15, color: "#555", marginBottom: 14 }}>
        {correct ? `+${pts} points · Total: ${totalScore}` : `0 points this round · Total: ${totalScore}`}
      </div>
      <div style={{ fontSize: 14, color: "#555", marginBottom: "2rem", padding: "14px 18px", borderRadius: 12, background: "#f7f7f7", lineHeight: 1.6, textAlign: "left" }}>
        {term.fact}
      </div>
      <button style={s.primary} onClick={onNext}>{isLast ? "See final score →" : `Round ${isLast ? "" : "→"} Next round →`}</button>
    </div>
  );
}

function Final({ score, log, onReplay }) {
  const pct = Math.round(score / 500 * 100);
  const msg = pct === 100 ? "Unreal. Perfect score — Morehouse represent! 🏆"
    : pct >= 80 ? "Excellent work — y'all know your relations!"
    : pct >= 60 ? "Solid showing. Review a couple and run it back."
    : "Keep studying — the exam is coming!";
  return (
    <div style={{ padding: "2rem 0", textAlign: "center" }}>
      <div style={{ ...s.label, marginBottom: 14 }}>Morehouse · CSC285</div>
      <div style={{ fontSize: 60, fontWeight: 700, color: "#1a1a1a", lineHeight: 1 }}>{score}</div>
      <div style={{ fontSize: 14, color: "#aaa", marginTop: 6, marginBottom: 8 }}>out of 500 points</div>
      <div style={{ fontSize: 18, fontWeight: 600, color: "#1a1a1a", marginBottom: "2rem" }}>{msg}</div>
      <div style={{ border: "0.5px solid #eee", borderRadius: 12, padding: "1.25rem", marginBottom: "2rem", textAlign: "left" }}>
        <div style={{ ...s.label, marginBottom: 10 }}>Round Recap</div>
        {log.map((r, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "0.5px solid #eee", fontSize: 14 }}>
            <span style={{ color: "#1a1a1a", fontWeight: 500 }}>{r.term}</span>
            <span style={{ fontWeight: 600, color: r.got ? "#27500A" : "#A32D2D" }}>{r.got ? `+${r.pts} pts` : "missed"}</span>
          </div>
        ))}
      </div>
      <button style={s.primary} onClick={onReplay}>Play again</button>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [clues, setClues] = useState([]);
  const [clueIdx, setClueIdx] = useState(0);
  const [pts, setPts] = useState(300);
  const [eliminated, setEliminated] = useState(new Set());
  const [guessed, setGuessed] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [log, setLog] = useState([]);
  const [lastPts, setLastPts] = useState(0);
  const [lastCorrect, setLastCorrect] = useState(false);
  const scoreRef = useRef(0);

  function startGame() {
    scoreRef.current = 0;
    setScore(0); setLog([]); setRound(0);
    loadRound(0, 0, []);
    setScreen("game");
  }

  function loadRound(r, sc, lg) {
    setClues([TERMS[r].clues[0]]);
    setClueIdx(1);
    setPts(300);
    setEliminated(new Set());
    setGuessed(false);
    setFeedback(null);
  }

  function revealClue() {
    const term = TERMS[round];
    if (clueIdx >= term.clues.length) return;
    setClues(prev => [...prev, term.clues[clueIdx]]);
    const next = clueIdx + 1;
    setClueIdx(next);
    if (next === 1) setPts(300);
    else if (next === 2) setPts(200);
    else setPts(100);
  }

  function handleGuess(opt) {
    if (guessed) return;
    const term = TERMS[round];
    if (opt === term.answer) {
      setGuessed(true);
      const earned = pts;
      const newScore = score + earned;
      setScore(newScore);
      scoreRef.current = newScore;
      setFeedback({ correct: true, text: `Correct! +${earned} points` });
      setLastPts(earned);
      setLastCorrect(true);
      setLog(prev => [...prev, { term: term.answer, pts: earned, got: true }]);
      setTimeout(() => setScreen("between"), 900);
    } else {
      const newElim = new Set(eliminated);
      newElim.add(opt);
      setEliminated(newElim);
      setFeedback({ correct: false, text: "Not quite — try another or grab a clue" });
      if (newElim.size === term.options.length - 1) {
        setGuessed(true);
        setLog(prev => [...prev, { term: term.answer, pts: 0, got: false }]);
        setLastPts(0);
        setLastCorrect(false);
        setTimeout(() => setScreen("between"), 900);
      }
    }
  }

  function nextRound() {
    const next = round + 1;
    if (next >= TERMS.length) { setScreen("final"); return; }
    setRound(next);
    loadRound(next, score, log);
    setScreen("game");
  }

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", maxWidth: 560, margin: "0 auto", padding: "0 1rem" }}>
      {screen === "home" && <Home onStart={startGame} />}
      {screen === "game" && (
        <Game
          round={round} score={score} clues={clues} clueIdx={clueIdx}
          pts={pts} eliminated={eliminated} guessed={guessed} feedback={feedback}
          onReveal={revealClue} onGuess={handleGuess}
        />
      )}
      {screen === "between" && (
        <Between
          term={TERMS[round]} pts={lastPts} totalScore={score}
          correct={lastCorrect} onNext={nextRound} isLast={round + 1 >= TERMS.length}
        />
      )}
      {screen === "final" && <Final score={score} log={log} onReplay={startGame} />}
    </div>
  );
}
