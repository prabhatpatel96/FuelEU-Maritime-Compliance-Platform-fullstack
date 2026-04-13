import type { Comparison } from "../domain/Comparison";
import type { RouteRepository } from "../ports/RouteRepository";

const TARGET = 89.3368;

export class GetComparison {
  constructor(private repo: RouteRepository) {}

  async execute(): Promise<Comparison[]> {
    const routes = await this.repo.getAllRoutes();
    const baseline = await this.repo.getBaseline();

    return routes.map((r) => {
      const percentDiff =
        ((r.ghgIntensity / baseline.ghgIntensity) - 1) * 100;

      return {
        routeId: r.routeId,
        ghgIntensity: r.ghgIntensity,
        baselineGhg: baseline.ghgIntensity,
        percentDiff: Number(percentDiff.toFixed(2)),
        compliant: r.ghgIntensity <= TARGET,
      };
    });
  }
}