import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from 'hooks';
import useLocalStorage, { localStorageKeys } from 'hooks/useLocalstorage';
import NoPermissionPage from 'layouts/NoPermissionPage';
import NotFoundPage from 'layouts/NotFoundPage';
import { hasFeature, setBusinessFeatures, setFeatures } from 'modules/app/_store/appSlice';
import { useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import router, { CustomRoute } from 'routes';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // default: true
    },
  },
});

function App() {
  const dispatch = useAppDispatch();
  const userHasFeature = useAppSelector(hasFeature);
  const [userFeatures] = useLocalStorage(localStorageKeys.features);
  const [localBusinessFeatures] = useLocalStorage(localStorageKeys.businessFeatures);

  useLayoutEffect(() => {
    dispatch(setFeatures(userFeatures));
  }, [userFeatures]);

  useEffect(() => {
    dispatch(setBusinessFeatures(localBusinessFeatures));
  }, [localBusinessFeatures]);

  const renderRoutes = (appRoutes: CustomRoute[]) => {
    return appRoutes.map(route => {
      if (route.permissionFeature && !userHasFeature(route.permissionFeature)) {
        // No permision to view page
        return <Route key={route.path} path={route.path} element={<NoPermissionPage />} />;
      }

      return (
        <Route key={route.path} path={route.path} element={route.element}>
          {route.children && renderRoutes(route.children)}
        </Route>
      );
    });
  };

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {renderRoutes(router.routes)}
          <Route path="*" element={<NotFoundPage />} />;
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
