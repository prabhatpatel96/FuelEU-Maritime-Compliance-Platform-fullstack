import { useComparison } from "../hooks/useComparison";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function ComparePage() {
  const { data, loading } = useComparison();

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Compare</h2>

      {/* Table */}
      <table className="w-full border mb-6">
        <thead className="bg-gray-200">
          <tr>
            <th>Route</th>
            <th>GHG</th>
            <th>% Diff</th>
            <th>Compliant</th>
          </tr>
        </thead>

        <tbody>
          {data.map((d) => (
            <tr key={d.routeId} className="text-center border-t">
              <td>{d.routeId}</td>
              <td>{d.ghgIntensity}</td>
              <td>{d.percentDiff.toFixed(2)}%</td>
              <td>{d.compliant ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Chart */}
      <BarChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="routeId" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="ghgIntensity" />
      </BarChart>
    </div>
  );
}