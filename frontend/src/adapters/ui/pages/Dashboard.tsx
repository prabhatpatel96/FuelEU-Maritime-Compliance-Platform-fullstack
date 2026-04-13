import { useState } from "react";
import RoutesPage from "./RoutesPage";
import ComparePage from "./ComparePage";
import BankingPage from "./BankingPage";
import PoolingPage from "./PoolingPage";

const tabs = ["Routes", "Compare", "Banking", "Pooling"];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("Routes");

  const renderTab = () => {
    switch (activeTab) {
      case "Routes":
        return <RoutesPage />;
      case "Compare":
        return <ComparePage />;
      case "Banking":
        return <BankingPage />;
      case "Pooling":
        return <PoolingPage />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Fuel EU Compliance Dashboard
      </h1>

      <div className="flex gap-4 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded ${
              activeTab === tab
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {renderTab()}
    </div>
  );
}