import { useEffect, useState } from "react";
import type { ComplianceBalance } from "../../../core/domain/Compliance";
import { RouteUseCase } from "../../../core/application/RouteUseCase";
import { RouteApi } from "../../infrastructure/RouteApi";

const useCase = new RouteUseCase(new RouteApi());

export function useBanking() {
  const [data, setData] = useState<ComplianceBalance | null>(null);
  const [error, setError] = useState("");

  const fetch = async () => {
    const res = await useCase.getCompliance(2025);
    setData(res);
  };

  const bank = async (amount: number) => {
    try {
      await useCase.bank(amount);
      fetch();
    } catch (e: any) {
      setError(e.message);
    }
  };

  const apply = async (amount: number) => {
    try {
      const res = await useCase.apply(amount);
      setData(res);
    } catch (e: any) {
      setError(e.message);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  return { data, bank, apply, error };
}