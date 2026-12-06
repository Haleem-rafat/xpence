import { EAPI } from 'api';
import { SideMenu } from 'components/sideMenu';
import { IconProps } from 'components/icon';
import { ROUTES } from 'enums/routes';
import {
  ICompanyInformationAPI,
  IPersonalInformationAPI,
} from 'modules/moreInfo/_api/moreInfo.types';
import { useLocation } from 'react-router';
import { useAppSelector } from 'hooks';
import { hasFeature } from 'modules/app/_store/appSlice';
import { EFeature } from 'shared/types';

interface SidebarProps {
  person: IPersonalInformationAPI;
  company: ICompanyInformationAPI;
}

export const Sidebar: React.FC<SidebarProps> = ({ person, company }) => {
  const location = useLocation();
  const userHasFeature = useAppSelector(hasFeature);

  const isActive = (routes: string[]) => {
    return routes.some(route => location.pathname.includes(route));
  };

  const menu = [
    {
      isHighlightable: true,
      icon: 'payment-method' as IconProps['name'],
      isActive: isActive([ROUTES.ACCOUNT]),
      label: 'Account',
      route: ROUTES.ACCOUNT,
      hasPermission: userHasFeature(EFeature.WALLETS),
    },
    {
      isHighlightable: true,
      icon: 'expenses' as IconProps['name'],
      isActive: isActive([ROUTES.EXPENCES, ROUTES.EXPENCESMISSINGINFO]),
      label: 'Expenses',
      route: ROUTES.EXPENCES,
      hasPermission: userHasFeature(EFeature.CARDS),
    },
    {
      isHighlightable: true,
      icon: 'cards' as IconProps['name'],
      isActive: isActive([ROUTES.CARDS]),
      label: 'Cards',
      route: ROUTES.CARDS,
      hasPermission: userHasFeature(EFeature.CARDS),
    },
    {
      isHighlightable: true,
      icon: 'teams' as IconProps['name'],
      isActive: isActive([ROUTES.TEAMS]),
      label: 'Teams',
      route: ROUTES.TEAMS,
      hasPermission: userHasFeature(EFeature.TEAM_MANAGEMENT),
    },
    {
      isHighlightable: true,
      icon: 'receipt' as IconProps['name'],
      isActive: isActive([ROUTES.INVOICES]),
      label: 'Invoices',
      route: ROUTES.INVOICES,
      hasPermission: userHasFeature(EFeature.INVOICES),
    },
    {
      isHighlightable: false,
      icon: 'more' as IconProps['name'],
      isActive: isActive([ROUTES.MOREINFO, ROUTES.CONTACTS, ROUTES.ITEMS, ROUTES.HELP]),
      label: 'More',
      route: ROUTES.CARDS,
      hasPermission: true,
      children: [
        {
          isHighlightable: true,
          isActive: isActive([ROUTES.MOREINFO]),
          label: 'Info',
          route: ROUTES.MOREINFO,
        },
        {
          isHighlightable: false,
          isActive: isActive([ROUTES.CONTACTS, ROUTES.ITEMS]),
          label: 'Features',
          route: ROUTES.CARDS,
          children: [
            {
              isHighlightable: true,
              isActive: isActive([ROUTES.CONTACTS]),
              label: 'Contacts',
              route: ROUTES.CONTACTS,
            },
            {
              isHighlightable: true,
              isActive: isActive([ROUTES.ITEMS]),
              label: 'Items',
              route: ROUTES.ITEMS,
            },
          ],
        },
        {
          isHighlightable: true,
          isActive: isActive([ROUTES.FAQ]),
          label: 'FAQs',
          route: process.env.REACT_APP_FAQ_URL ?? '',
          isExternal: true,
        },
      ],
    },
  ];

  return (
    <SideMenu
      logo={EAPI.AUTHV1 + 'Businesses/GetMyCompanyLogo'}
      name={company?.businessName || ''}
      team={person?.personPosition || ''}
      avatarId={person?.userAccountGuid}
      username={`${person?.firstName} ${person?.lastName}`}
      avatar={EAPI.AUTHV1 + 'Person/GetMyPersonPhotoThumbnail'}
      menu={menu.filter(item => item.hasPermission)}
    />
  );
};
