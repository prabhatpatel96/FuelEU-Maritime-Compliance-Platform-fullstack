import { useEffect, useState } from "react";
import type { PoolMember, Pool } from "../../../core/domain/Pool";
import { RouteUseCase } from "../../../core/application/RouteUseCase";
import { RouteApi } from "../../infrastructure/RouteApi";

const useCase = new RouteUseCase(new RouteApi());

export function usePooling() {
  const [members, setMembers] = useState<PoolMember[]>([]);
  const [result, setResult] = useState<Pool | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    useCase.getAdjustedCB().then((data) => {
      setMembers(data);
      setLoading(false);
    });
  }, []);

  const createPool = async () => {
    try {
      const res = await useCase.createPool(members);
      setResult(res);
      setError("");
    } catch (e: any) {
      setError(e.message);
    }
  };

  const total = members.reduce((sum, m) => sum + m.cb_after, 0);

  return { members, result, createPool, total, error, loading };
}