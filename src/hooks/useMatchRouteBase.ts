import type { ROUTES } from 'enums/routes';
import { matchRoutes, useLocation } from 'react-router';

/**
 * - A hook to return the `pathname-base` of the current route for a set of routes
 * - Useful for comparing and mapping depending on the current route
 * - Based on `ROUTES` enum
 */

export const useMatchRouteBase = (routesArr: { path: ROUTES }[]) => {
  const location = useLocation();
  const matchedRoutes = matchRoutes(routesArr, location);

  if (!matchedRoutes) return null;

  const { pathnameBase } = matchedRoutes[0];
  return pathnameBase as ROUTES;
};
