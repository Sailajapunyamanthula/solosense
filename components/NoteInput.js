import { useState } from "react";

export default function NoteInput({ onSubmit, loading }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow-md border"
    >
      <label className="block font-medium mb-2 text-slate-700">
        Drop your messy notes here ✍️
      </label>
      <textarea
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g., Need to tell my Flutter Sir that I can’t attend Monday’s lab internal exam due to travel..."
        className="w-full border rounded p-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
      ></textarea>
      <div className="flex gap-3 mt-3">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-slate-800 text-white rounded hover:bg-slate-700"
        >
          {loading ? "Processing…" : "Process Note"}
        </button>
        <button
          type="button"
          onClick={() => setText("")}
          className="px-4 py-2 border rounded hover:bg-slate-100"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
