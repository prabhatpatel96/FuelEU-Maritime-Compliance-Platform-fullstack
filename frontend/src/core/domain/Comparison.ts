export interface Comparison {
  routeId: string;
  ghgIntensity: number;
  baselineGhg: number;
  percentDiff: number;
  compliant: boolean;
}