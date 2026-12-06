import { Button } from 'components/button';
import { Drawer } from 'components/drawer';
import { Icon } from 'components/icon';
import { Illustration } from 'components/illustration';
import { H2, P } from 'components/typography';
import { useAppSelector, useAuth } from 'hooks';
import { selectDrawerState } from 'modules/auth/_store/authSlice';

interface LogoutConfirmDrawerProps {
  onCloseDrawer: () => void;
}

const LogoutConfirmDrawer: React.FC<LogoutConfirmDrawerProps> = ({ onCloseDrawer }) => {
  const { logout } = useAuth();
  const isDrawerOpen = useAppSelector(selectDrawerState);

  const onLogoutConfirm = () => {
    onCloseDrawer();
    logout();
  };

  return (
    <Drawer isOpen={isDrawerOpen} onDimmerClick={onCloseDrawer}>
      <div className="dark flex max-h-full flex-col items-center justify-center gap-4 py-11">
        <span className="ml-auto cursor-pointer p-0" onClick={onCloseDrawer}>
          <Icon name="cross" className="text-white" />
        </span>

        <Illustration name="LogoutConfirm" className="m-16" />
        <H2>Are you sure that you want to log out?</H2>
        <P>If you log out, you have to fill all data again</P>
        <Button
          fullWidth
          variant="primary"
          size="large"
          className="mt-6 max-w-full"
          onClick={onCloseDrawer}>
          No, I don&apos;t want to logout
        </Button>
        <Button
          fullWidth
          variant="secondary"
          size="large"
          className="max-w-full"
          onClick={onLogoutConfirm}>
          Yes, I want to logout
        </Button>
      </div>
    </Drawer>
  );
};

export default LogoutConfirmDrawer;
