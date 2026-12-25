import { useEffect, useState } from "react";
import { listDecisions } from "./api.js";
import DecisionForm from "./components/DecisionForm.jsx";
import DecisionList from "./components/DecisionList.jsx";
import DecisionResult from "./components/DecisionResult.jsx";

export default function App() {
  const [decisions, setDecisions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("list"); // "list", "form" or "result"
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    listDecisions()
      .then(setDecisions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function openDecision(decision) {
    setSelected(decision);
    setView("result");
  }

  function handleCreated(decision) {
    setDecisions([decision, ...decisions]);
    openDecision(decision);
  }

  function handleDeleted(id) {
    setDecisions(decisions.filter((d) => d._id !== id));
  }

  return (
    <main>
      <header>
        <h1>Decision Lens</h1>
        <p>Compare your options and see which priority is driving the result.</p>
      </header>

      {view === "list" && (
        <DecisionList
          decisions={decisions}
          loading={loading}
          error={error}
          onOpen={openDecision}
          onNew={() => setView("form")}
          onDeleted={handleDeleted}
        />
      )}
      {view === "form" && (
        <DecisionForm onCreated={handleCreated} onCancel={() => setView("list")} />
      )}
      {view === "result" && (
        <DecisionResult decision={selected} onBack={() => setView("list")} />
      )}
    </main>
  );
}