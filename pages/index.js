import { useState } from "react";
import NoteInput from "../components/NoteInput";
import ResultCard from "../components/ResultCard";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleNoteSubmit(note) {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-slate-800">
          SoloSense — Turning Confusion into Clarity ✨
        </h1>
        <NoteInput onSubmit={handleNoteSubmit} loading={loading} />

        {error && <p className="mt-4 text-red-600">{error}</p>}
        {loading && (
          <p className="mt-4 text-slate-600 bg-white p-4 rounded shadow">
            Thinking...
          </p>
        )}
        {result && <ResultCard result={result} />}
      </div>
    </div>
  );
}

