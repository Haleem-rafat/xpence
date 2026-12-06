import { Navigate } from 'react-router-dom';
import { useAuth } from 'hooks';
import LoginPage from 'modules/auth/login/loginPage';

const MainLayout = () => {
  const { authToken, authRefreshToken } = useAuth();

  if (authToken || authRefreshToken) {
    // user is already authenticated
    return <Navigate to="/account" />;
  }

  return <LoginPage />;
};

export default MainLayout;
