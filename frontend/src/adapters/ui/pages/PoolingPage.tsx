import { usePooling } from "../hooks/usePooling";

export default function PoolingPage() {
  const { members, result, createPool, total, error, loading } = usePooling();

  const data = result?.members || members;

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Pooling</h2>

      {/* Members Table */}
      <table className="w-full border mb-4">
        <thead className="bg-gray-200">
          <tr>
            <th>Ship</th>
            <th>CB Before</th>
            <th>CB After</th>
          </tr>
        </thead>

        <tbody>
          {data.map((m) => (
            <tr key={m.shipId} className="text-center border-t">
              <td>{m.shipId}</td>
              <td>{m.cb_before.toFixed(2)}</td>
              <td>{m.cb_after.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pool Sum Indicator */}
      <div
        className={`p-3 mb-4 font-semibold ${
          total >= 0 ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"
        }`}
      >
        Pool Sum: {total.toFixed(2)}{" "}
        {total >= 0 ? "✅ Valid Pool" : "❌ Invalid Pool"}
      </div>

      {/* Create Pool */}
      <button
        className={`px-4 py-2 text-white ${
          total >= 0 ? "bg-blue-500" : "bg-gray-400 cursor-not-allowed"
        }`}
        onClick={createPool}
        disabled={total < 0}
      >
        Create Pool
      </button>

      {/* Error */}
      {error && <div className="text-red-500 mt-2">{error}</div>}
    </div>
  );
}