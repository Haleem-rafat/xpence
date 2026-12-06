import { ComponentStory, ComponentMeta } from '@storybook/react';

import { MiniDashboard } from '.';

export default {
  title: 'Design System/dashboard',
  component: MiniDashboard,
} as ComponentMeta<typeof MiniDashboard>;

const Template: ComponentStory<typeof MiniDashboard> = args => <MiniDashboard {...args} />;

export const DashboardView = Template.bind({});
DashboardView.args = {
  horizontal: true,
  title: 'My Cards',
  balanceTitle: "All card's balance",
  amount: 15604521,
  currencyCode: 'AED',
  icon: 'all-cards',
  numberOfCards: 345,
};
