import { ROUTES } from 'enums/routes';
import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, RouteObject } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';

/* layouts */
import AuthLayout from 'layouts/AuthLayout';
import MainLayout from 'layouts/MainLayout';
import NotFoundPage from 'layouts/NotFoundPage';
import ProtectedLayout from 'layouts/ProtectedLayout';

/* pages: loaded when first opened, so the login screen comes up quickly */
import UnauthorizedLoginPage from 'modules/auth/login/UnauthorizedLoginPage';

const page = (load: () => Promise<{ default: React.ComponentType }>) => {
  const Page = lazy(load);
  const LazyPage = () => (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center text-primary-purple">
          <ClipLoader color="currentColor" />
        </div>
      }>
      <Page />
    </Suspense>
  );
  return LazyPage;
};

const AccountPage = page(() => import('modules/account/accountPage'));
const CardsPage = page(() => import('modules/cards/cardsPage').then(m => ({ default: m.CardsPage })));
const UserCardsPage = page(() => import('modules/cards/userCardsPage'));
const ExpensesMissingInfo = page(() => import('modules/expences/expensesMissingInfoPage'));
const ExpensesPage = page(() => import('modules/expences/expensesPage'));
const ContactPage = page(() => import('modules/features/contact/contactPage'));
const ItemsPage = page(() => import('modules/features/items/itemsPage'));
const InvoicesPage = page(() => import('modules/invoices/invoicesPage'));
const HelpPage = page(() => import('modules/more/help/helpPage'));
const MoreInfoPage = page(() => import('modules/moreInfo/moreInfoPage'));
const TeamsPage = page(() => import('modules/teams/teamsPage'));

/* views */
import CountryListSelectorView from 'modules/auth/login/_views/CountryListSelectorView';
import EnterMailView from 'modules/auth/login/_views/EnterMailView';
import MobileConfirmView from 'modules/auth/login/_views/MobileConfirmView';
import PassConfirmView from 'modules/auth/login/_views/PassConfirmView';
import SelectRegionView from 'modules/auth/login/_views/SelectRegionView';
import VerificationCodeView from 'modules/auth/login/_views/VerificationCodeView';
import { EFeature } from 'shared/types';

export type CustomRoute = Omit<RouteObject, 'children'> & {
  children?: (CustomRoute & { permissionFeature?: EFeature })[];
  permissionFeature?: EFeature;
};

const routerConfig: CustomRoute[] = [
  {
    element: <AuthLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        path: ROUTES.LOGIN_UNAUTHORIZED,
        element: <UnauthorizedLoginPage />,
      },
      {
        path: ROUTES.LOGIN,
        element: <MainLayout />,
        children: [
          {
            path: ROUTES.LOGIN_MAIN,
            element: <SelectRegionView />,
          },
          {
            path: ROUTES.LOGIN_COUNTRIES,
            element: <CountryListSelectorView />,
          },
          {
            path: ROUTES.LOGIN_MAIL,
            element: <EnterMailView />,
          },
          {
            path: ROUTES.LOGIN_CONFIRM,
            element: <PassConfirmView />,
          },
          {
            path: ROUTES.LOGIN_MOBILE,
            element: <MobileConfirmView />,
          },
          {
            path: ROUTES.LOGIN_CODE,
            element: <VerificationCodeView />,
          },
        ],
      },
      {
        path: ROUTES.BASE,
        element: <ProtectedLayout />,
        children: [
          {
            path: ROUTES.ACCOUNT,
            element: <AccountPage />,
            permissionFeature: EFeature.WALLETS,
          },
          {
            path: ROUTES.CARDS,
            element: <CardsPage />,
            permissionFeature: EFeature.CARDS,
          },
          {
            path: ROUTES.TEAMS,
            element: <TeamsPage />,
            permissionFeature: EFeature.TEAM_MANAGEMENT,
          },
          {
            path: ROUTES.INVOICES,
            element: <InvoicesPage />,
            permissionFeature: EFeature.INVOICES,
          },
          {
            path: ROUTES.CARD_DETAILS,
            element: <UserCardsPage />,
            permissionFeature: EFeature.CARDS,
          },
          {
            path: ROUTES.EXPENCES,
            element: <ExpensesPage />,
            permissionFeature: EFeature.CARDS,
          },
          {
            path: ROUTES.EXPENCESMISSINGINFO,
            element: <ExpensesMissingInfo />,
            permissionFeature: EFeature.CARDS,
          },
          { path: ROUTES.MOREINFO, element: <MoreInfoPage /> },
          { path: ROUTES.HELP, element: <HelpPage /> },
          { path: ROUTES.CONTACTS, element: <ContactPage /> },
          { path: ROUTES.ITEMS, element: <ItemsPage /> },
          { path: '', element: <Navigate to={ROUTES.ACCOUNT} /> },
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routerConfig as RouteObject[]);

export default router;
