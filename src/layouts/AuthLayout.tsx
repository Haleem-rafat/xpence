import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import { AuthProvider } from 'hooks/useAuth';
import { ApiInterceptor } from 'api/Interceptor';

const AuthLayout = () => {
  return (
    <Suspense
      fallback={
        <div className="flex h-[100vh] w-full items-center justify-center">
          <ClipLoader />
        </div>
      }>
      <AuthProvider>
        <ApiInterceptor>
          <Outlet />
        </ApiInterceptor>
      </AuthProvider>
    </Suspense>
  );
};

export default AuthLayout;
