import { useRoutes } from "../hooks/useRoutes";

export default function RoutesPage() {
  const { routes, setBaseline } = useRoutes();

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Routes</h2>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th>Route ID</th>
            <th>Vessel</th>
            <th>Fuel</th>
            <th>Year</th>
            <th>GHG</th>
            <th>Fuel (t)</th>
            <th>Distance</th>
            <th>Emissions</th>
            <th>Baseline</th>
          </tr>
        </thead>

        <tbody>
          {routes.map((route) => (
            <tr key={route.routeId} className="text-center border-t">
              <td>{route.routeId}</td>
              <td>{route.vesselType}</td>
              <td>{route.fuelType}</td>
              <td>{route.year}</td>
              <td>{route.ghgIntensity}</td>
              <td>{route.fuelConsumption}</td>
              <td>{route.distance}</td>
              <td>{route.totalEmissions}</td>
              <td>
                <button
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                  onClick={() => setBaseline(route.routeId)}
                >
                  Set Baseline
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}