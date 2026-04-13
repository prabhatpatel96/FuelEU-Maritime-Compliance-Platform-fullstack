import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import RoutesPage from "../adapters/ui/pages/RoutesPage";

// 🔥 MOCK API
vi.mock("../adapters/infrastructure/RouteApi", () => {
  return {
    RouteApi: class {
      async getRoutes() {
        return [
          {
            routeId: "R001",
            vesselType: "Container",
            fuelType: "HFO",
            year: 2024,
            ghgIntensity: 91,
            fuelConsumption: 5000,
            distance: 12000,
            totalEmissions: 4500,
          },
        ];
      }
    }
  };
});

describe("RoutesPage", () => {
  it("renders Routes page", async () => {
    render(<RoutesPage />);

    const text = await screen.findByText("Routes");
    expect(text).toBeInTheDocument();
  });
});