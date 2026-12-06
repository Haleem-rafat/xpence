/// <reference types="moment-timezone" />
import { Sidebar } from 'components/sidebar';
import { SidebarProvider } from 'helpers/SidebarProvider';
import { useAppDispatch, useAuth, useDiscovery, useUserInfo } from 'hooks';
import useLocalStorage, { localStorageKeys } from 'hooks/useLocalstorage';
import LogoutConfirmDrawer from 'modules/auth/logout/_components/LogoutConfirmDrawer';
import { toggleLogoutDrawer } from 'modules/auth/_store/authSlice';
import moment from 'moment';
// only Bahrain and Dubai time are needed, so skip the full timezone database
import 'moment-timezone/builds/moment-timezone-with-data-1970-2030';
import { Navigate, Outlet } from 'react-router-dom';

const setTimeZoneByCountry = (country: string) => {
  switch (country) {
    case 'BH':
      moment.tz.setDefault('Asia/Bahrain');
      break;
    case 'AE':
    default:
      moment.tz.setDefault('Asia/Dubai');
      break;
  }
};

const ProtectedLayout = () => {
  const [country] = useLocalStorage(localStorageKeys.country);

  setTimeZoneByCountry(country);

  // Get discovery config and set api base URL
  useDiscovery({ country });

  const dispatch = useAppDispatch();
  const { person, company } = useUserInfo();
  const { authToken, authRefreshToken } = useAuth();

  if (!authToken && !authRefreshToken) {
    // user is not authenticated
    return <Navigate to="/login" />;
  }

  return (
    <div className="flex h-screen dark:bg-secondary-space-blue dark:text-white">
      <SidebarProvider>
        <Sidebar person={person.data} company={company.data} />
        <div className="w-full px-2 lg:ml-[240px] desktop:w-[calc(100%-240px)] desktop:px-4">
          <Outlet />
        </div>
      </SidebarProvider>
      <LogoutConfirmDrawer onCloseDrawer={() => dispatch(toggleLogoutDrawer())} />
    </div>
  );
};

export default ProtectedLayout;
