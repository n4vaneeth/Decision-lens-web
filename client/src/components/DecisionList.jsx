import { useState } from "react";
import { deleteDecision } from "../api.js";

export default function DecisionList({ decisions, loading, error, onOpen, onNew, onDeleted }) {
  const [deletingId, setDeletingId] = useState(null);

  async function handleDelete(decision) {
    if (!window.confirm(`Delete "${decision.title}"?`)) {
      return;
    }
    setDeletingId(decision._id);
    try {
      await deleteDecision(decision._id);
      onDeleted(decision._id);
    } catch (err) {
      // The list stays unchanged; report the error through the parent
      console.error(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section>
      <div className="row">
        <h2>Your decisions</h2>
        <button className="primary" onClick={onNew}>New decision</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && decisions.length === 0 && (
        <p>No decisions yet. Create your first one.</p>
      )}

      <ul className="cards">
        {decisions.map((decision) => (
          <li key={decision._id} className="card row">
            <div>
              <strong>{decision.title}</strong>
              <p>
                Top option: {decision.results[0].name} ({decision.results[0].total} / 10)
              </p>
            </div>
            <button onClick={() => onOpen(decision)}>Open</button>
            <button onClick={() => handleDelete(decision)} disabled={deletingId === decision._id}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
