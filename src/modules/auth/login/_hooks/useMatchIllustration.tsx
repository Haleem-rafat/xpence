import { useMatchRouteBase } from 'hooks';
import { loginRoutes } from '../_constants/loginRoutes';
import { RouteIllustraionMap } from '../_constants/maps';

export const useMatchIllustration = () => {
  const routeBase = useMatchRouteBase(loginRoutes);

  if (!routeBase) return null;
  return RouteIllustraionMap[routeBase];
};
