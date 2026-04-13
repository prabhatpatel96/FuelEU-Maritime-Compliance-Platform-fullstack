import { useEffect, useState } from "react";
import type { Route } from "../../../core/domain/Route";
import { RouteUseCase } from "../../../core/application/RouteUseCase";
import { RouteApi } from "../../infrastructure/RouteApi";

const useCase = new RouteUseCase(new RouteApi());

export function useRoutes() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRoutes = async () => {
    setLoading(true);
    const data = await useCase.getRoutes();
    setRoutes(data);
    setLoading(false);
  };

  const setBaseline = async (routeId: string) => {
    await useCase.setBaseline(routeId);
    fetchRoutes();
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  return { routes, loading, setBaseline };
}