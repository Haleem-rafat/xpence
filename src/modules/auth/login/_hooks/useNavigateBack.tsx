import { useMatchRouteBase } from 'hooks';
import { loginRoutes } from '../_constants/loginRoutes';
import { PreviousRouteMap } from '../_constants/maps';

export const useNavigateBack = () => {
  const routeBase = useMatchRouteBase(loginRoutes);

  if (!routeBase) return '/';
  return PreviousRouteMap[routeBase];
};
