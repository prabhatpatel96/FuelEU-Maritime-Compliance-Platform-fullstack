import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Dashboard from "../adapters/ui/pages/Dashboard";

vi.mock("../adapters/infrastructure/RouteApi", () => {
  return {
    RouteApi: class {
      async getRoutes() {
        return [];
      }
    }
  };
});

describe("Dashboard", () => {
  it("renders dashboard tabs", () => {
    render(<Dashboard />);

    expect(screen.getByText("Compare")).toBeInTheDocument();
    expect(screen.getByText("Banking")).toBeInTheDocument();
    expect(screen.getByText("Pooling")).toBeInTheDocument();

    const routesElements = screen.getAllByText("Routes");
    expect(routesElements.length).toBeGreaterThan(0);
  });
});