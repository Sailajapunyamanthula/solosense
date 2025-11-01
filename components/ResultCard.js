export default function ResultCard({ result }) {
  if (!result) return null;
  const { intent, actions, snippet } = result;

  return (
    <div className="bg-white p-4 rounded shadow-md border mt-6">
      <h2 className="text-lg font-semibold mb-2">
        Detected intent: <span className="text-slate-600">{intent}</span>
      </h2>

      <div className="mb-4">
        <h3 className="text-sm text-slate-500 mb-1">Top 3 Actions</h3>
        <ol className="list-decimal list-inside space-y-2">
          {actions.map((a, i) => (
            <li key={i} className="p-2 bg-slate-50 rounded">
              <div className="font-medium">{a.text}</div>
              <div className="text-sm text-slate-500">
                {a.why} (priority {a.priority})
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3 className="text-sm text-slate-500 mb-1">
          Ready Snippet ({snippet?.type})
        </h3>
        <pre className="bg-black text-white p-3 rounded text-sm overflow-auto">
          {snippet?.content}
        </pre>
      </div>
    </div>
  );
}
