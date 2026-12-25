import { useState } from "react";
import { createDecision } from "../api.js";

const newId = () => crypto.randomUUID();

const emptyForm = () => {
  const criterionId = newId();
  return {
    title: "",
    criteria: [{ id: criterionId, name: "", weight: 5 }],
    options: [
      { id: newId(), name: "", scores: { [criterionId]: 5 } },
      { id: newId(), name: "", scores: { [criterionId]: 5 } },
    ],
  };
};

const jobExample = () => ({
  title: "Which job offer should I take?",
  criteria: [
    { id: "salary", name: "Salary", weight: 5 },
    { id: "learning", name: "Learning", weight: 3 },
    { id: "location", name: "Location", weight: 2 },
  ],
  options: [
    { id: "a", name: "Job A", scores: { salary: 8, learning: 6, location: 4 } },
    { id: "b", name: "Job B", scores: { salary: 6, learning: 9, location: 7 } },
  ],
});

export default function DecisionForm({ onCreated, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const { title, criteria, options } = form;

  function updateCriterion(id, changes) {
    setForm({
      ...form,
      criteria: criteria.map((c) => (c.id === id ? { ...c, ...changes } : c)),
    });
  }

  function updateOption(id, changes) {
    setForm({
      ...form,
      options: options.map((o) => (o.id === id ? { ...o, ...changes } : o)),
    });
  }

  function addCriterion() {
    const id = newId();
    setForm({
      ...form,
      criteria: [...criteria, { id, name: "", weight: 5 }],
      // Every option needs a score for the new criterion
      options: options.map((o) => ({ ...o, scores: { ...o.scores, [id]: 5 } })),
    });
  }

  function addOption() {
    const scores = Object.fromEntries(criteria.map((c) => [c.id, 5]));
    setForm({ ...form, options: [...options, { id: newId(), name: "", scores }] });
  }

  function removeCriterion(id) {
    setForm({ ...form, criteria: criteria.filter((c) => c.id !== id) });
  }

  function removeOption(id) {
    setForm({ ...form, options: options.filter((o) => o.id !== id) });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      onCreated(await createDecision(form));
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <h2>New decision</h2>
        <button
          type="button"
          onClick={() => {
            setForm(jobExample());
            setError("");
          }}
        >
          Use job offer example
        </button>
      </div>

      <label>
        What are you deciding?
        <input
          value={title}
          maxLength={120}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
      </label>

      <h3>What matters to you? (weight 0 to 10)</h3>
      {criteria.map((c) => (
        <div key={c.id} className="row">
          <input
            aria-label="Criterion name"
            placeholder="e.g. Salary"
            value={c.name}
            onChange={(e) => updateCriterion(c.id, { name: e.target.value })}
          />
          <input
            aria-label={`Weight for ${c.name || "criterion"}`}
            className="number"
            type="number"
            min="0"
            max="10"
            required
            value={c.weight}
            onChange={(e) =>
              updateCriterion(c.id, {
                weight: e.target.value === "" ? "" : Number(e.target.value),
              })
            }
          />
          <button
            type="button"
            disabled={criteria.length === 1}
            onClick={() => removeCriterion(c.id)}
          >
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={addCriterion}>Add criterion</button>

      <h3>Your options (score 1 to 10)</h3>
      {options.map((o) => (
        <div key={o.id} className="card">
          <div className="row">
            <input
              aria-label="Option name"
              placeholder="e.g. Job A"
              value={o.name}
              onChange={(e) => updateOption(o.id, { name: e.target.value })}
            />
            <button
              type="button"
              disabled={options.length === 2}
              onClick={() => removeOption(o.id)}
            >
              Remove
            </button>
          </div>
          <div className="scores">
            {criteria.map((c) => (
              <label key={c.id}>
                {c.name || "Unnamed criterion"}
                <input
                  className="number"
                  type="number"
                  min="1"
                  max="10"
                  required
                  value={o.scores[c.id]}
                  onChange={(e) =>
                    updateOption(o.id, {
                      scores: {
                        ...o.scores,
                        [c.id]: e.target.value === "" ? "" : Number(e.target.value),
                      },
                    })
                  }
                />
              </label>
            ))}
          </div>
        </div>
      ))}
      <button type="button" onClick={addOption}>Add option</button>

      {error && <p className="error" role="alert">{error}</p>}

      <div className="row end">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button className="primary" disabled={saving}>
          {saving ? "Saving..." : "Save and compare"}
        </button>
      </div>
    </form>
  );
}
