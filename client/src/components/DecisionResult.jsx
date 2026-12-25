import { useEffect, useState } from "react";
import { previewDecision } from "../api.js";

const COLORS = ["#2563eb", "#d97706", "#059669", "#9333ea", "#dc2626", "#0891b2"];

const winnerNames = (results) =>
  results.filter((r) => r.rank === 1).map((r) => r.name).join(" and ");

export default function DecisionResult({ decision, onBack }) {
  const [criteria, setCriteria] = useState(decision.criteria);
  const [results, setResults] = useState(decision.results);
  const [error, setError] = useState("");

  // Ask the server for new results shortly after the user stops moving a slider
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const data = await previewDecision({
          title: decision.title,
          criteria,
          options: decision.options,
        });
        if (!cancelled) {
          setResults(data.results);
          setError("");
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      }
    }, 150);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [criteria, decision]);

  const savedWinner = winnerNames(decision.results);
  const currentWinner = winnerNames(results);
  const colorOf = (id) =>
    COLORS[criteria.findIndex((c) => c.id === id) % COLORS.length];

  return (
    <section>
      <div className="row">
        <h2>{decision.title}</h2>
        <button onClick={onBack}>Back</button>
      </div>

      <p className={currentWinner === savedWinner ? "banner" : "banner changed"} role="status">
        {currentWinner === savedWinner
          ? `Top option: ${currentWinner}`
          : `Result changed: ${savedWinner} → ${currentWinner}`}
      </p>

      {results.map((r) => (
        <div key={r.id} className="card">
          <div className="row">
            <strong>#{r.rank} {r.name}</strong>
            <span>{r.total} / 10</span>
          </div>
          <div className="bar">
            {r.contributions.map((c) => (
              <span
                key={c.criterionId}
                title={`${c.name}: ${c.value}`}
                style={{ width: `${c.value * 10}%`, background: colorOf(c.criterionId) }}
              />
            ))}
          </div>
          <p>{r.contributions.map((c) => `${c.name} ${c.value}`).join(" + ")}</p>
        </div>
      ))}

      <h3>What if your priorities changed?</h3>
      {criteria.map((c) => (
        <label key={c.id} className="slider">
          <span>
            <i style={{ background: colorOf(c.id) }} />
            {c.name}: {c.weight}
          </span>
          <input
            type="range"
            min="0"
            max="10"
            value={c.weight}
            onChange={(e) =>
              setCriteria(
                criteria.map((x) =>
                  x.id === c.id ? { ...x, weight: Number(e.target.value) } : x
                )
              )
            }
          />
        </label>
      ))}
      {error && <p className="error" role="alert">{error}</p>}
      <button onClick={() => setCriteria(decision.criteria)}>Reset weights</button>
    </section>
  );
}
