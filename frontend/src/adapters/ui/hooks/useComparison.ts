import { useEffect, useState } from "react";
import type { Comparison } from "../../../core/domain/Comparison";
import { RouteUseCase } from "../../../core/application/RouteUseCase";
import { RouteApi } from "../../infrastructure/RouteApi";

const useCase = new RouteUseCase(new RouteApi());

export function useComparison() {
  const [data, setData] = useState<Comparison[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    useCase.getComparison().then((d) => {
      setData(d);
      setLoading(false);
    });
  }, []);

  return { data, loading };
}