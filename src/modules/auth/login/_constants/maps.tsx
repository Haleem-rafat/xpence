import { Illustration } from 'components';
import { ROUTES } from 'enums/routes';

// also add the route to loginRoutes to get matched with them

export const PreviousRouteMap = {
  [ROUTES.LOGIN]: '',
  [ROUTES.LOGIN + '/']: '',
  [ROUTES.LOGIN_MAIL]: ROUTES.LOGIN,
  [ROUTES.LOGIN_COUNTRIES]: ROUTES.LOGIN,
  [ROUTES.LOGIN_CODE]: ROUTES.LOGIN_CONFIRM,
  [ROUTES.LOGIN_CONFIRM]: ROUTES.LOGIN_MAIL,
  [ROUTES.LOGIN_MOBILE]: ROUTES.LOGIN_CONFIRM,
};

export const RouteIllustraionMap = {
  [ROUTES.LOGIN]: <Illustration name="LogIn" width="100%" height="100%" />,
  [ROUTES.LOGIN + '/']: <Illustration name="LogIn" width="100%" height="100%" />,
  [ROUTES.LOGIN_COUNTRIES]: <Illustration name="LogIn" width="100%" height="100%" />,
  [ROUTES.LOGIN_MAIL]: <Illustration name="LogIn" width="100%" height="100%" />,
  [ROUTES.LOGIN_UNAUTHORIZED]: <Illustration name="LogIn" width="100%" height="100%" />,
  [ROUTES.LOGIN_CODE]: <Illustration name="Security" width="100%" height="100%" />,
  [ROUTES.LOGIN_CONFIRM]: <Illustration name="ConfirmPassCode" width="100%" height="100%" />,
  [ROUTES.LOGIN_MOBILE]: <Illustration name="PassCodeNotification" width="100%" height="100%" />,
};
