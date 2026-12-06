import { ComponentMeta, ComponentStory } from '@storybook/react';
import { BrowserRouter } from 'react-router-dom';

import { MenuList, SideMenu } from '.';

export default {
  title: 'Design System/Side menu',
  component: SideMenu,
} as ComponentMeta<typeof SideMenu>;

const Template: ComponentStory<typeof SideMenu> = args => (
  <BrowserRouter>
    <SideMenu {...args} />
  </BrowserRouter>
);

export const SideMenuStory = Template.bind({});

const menu: MenuList[] = [
  {
    label: 'Dashboard',
    icon: 'dashboard',
    route: '/dashboard',
    isActive: false,
    isHighlightable: true,
  },
  {
    label: 'Account',
    icon: 'payment-method',
    route: '/account',
    isActive: false,
    isHighlightable: true,
  },
  {
    label: 'Expenses',
    icon: 'expenses',
    route: '/expenses',
    isActive: false,
    isHighlightable: true,
  },
  {
    label: 'Cards',
    icon: 'cards',
    route: '/cards',
    isActive: true,
    isHighlightable: true,
  },
  {
    label: 'More',
    icon: 'more',
    route: '/more',
    isActive: false,
    isHighlightable: true,
    children: [
      {
        label: 'Sub menu',
        route: '/sub-menu',
        isActive: false,
        isHighlightable: false,
      },
    ],
  },
];

SideMenuStory.args = {
  menu,
  logo: require('./teams-logo.png'),
  name: 'Microsoft Teams',
  username: 'Cameron Williamson',
  team: 'Marketing',
};
