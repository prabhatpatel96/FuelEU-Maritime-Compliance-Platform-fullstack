import { GetComparison } from "../core/application/GetComparison";
import { RouteRepository } from "../core/ports/RouteRepository";

class MockRepo implements RouteRepository {
  async getAllRoutes() {
    return [
      { routeId: "R1", ghgIntensity: 90 } as any,
      { routeId: "R2", ghgIntensity: 100 } as any,
    ];
  }

  async getBaseline() {
    return { routeId: "R1", ghgIntensity: 90 } as any;
  }

  async setBaseline() {}
  async computeCB() { return 0; }
  async getAdjustedCB() { return []; }
}

test("should compute comparison correctly", async () => {
  const useCase = new GetComparison(new MockRepo());
  const result = await useCase.execute();

  expect(result.length).toBe(2);
  expect(result[0].percentDiff).toBe(0);
});