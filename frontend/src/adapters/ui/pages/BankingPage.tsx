import { useState } from "react";
import { useBanking } from "../hooks/useBanking";

export default function BankingPage() {
  const { data, bank, apply, error } = useBanking();
  const [bankAmount, setBankAmount] = useState(100);
  const [applyAmount, setApplyAmount] = useState(200);

  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Banking</h2>

      {/* KPI Cards */}
      <div className="flex gap-4 mb-4">
        <div className="p-4 bg-gray-100">
          CB Before: {data.cb_before}
        </div>
        <div className="p-4 bg-gray-100">
          Applied: {data.applied}
        </div>
        <div className="p-4 bg-gray-100">
          CB After: {data.cb_after}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 mb-4">
        <div>
          <input
            type="number"
            className="border px-2 py-1 w-24"
            value={bankAmount}
            onChange={(e) => setBankAmount(Number(e.target.value))}
          />
          <button
            className="bg-green-500 text-white px-4 py-2 ml-2"
            onClick={() => bank(bankAmount)}
            disabled={data.cb_before <= 0}
          >
            Bank
          </button>
        </div>

        <div>
          <input
            type="number"
            className="border px-2 py-1 w-24"
            value={applyAmount}
            onChange={(e) => setApplyAmount(Number(e.target.value))}
          />
          <button
            className="bg-blue-500 text-white px-4 py-2 ml-2"
            onClick={() => apply(applyAmount)}
          >
            Apply
          </button>
        </div>
      </div>

      {/* Error */}
      {error && <div className="text-red-500">{error}</div>}
    </div>
  );
}