import { ComponentMeta, ComponentStory } from '@storybook/react';
import { ECardState } from 'enums/cardStateEnums';

import { Card } from '.';

export default {
  title: 'Design System/Card',
  component: Card,
} as ComponentMeta<typeof Card>;

const Template: ComponentStory<typeof Card> = args => <Card {...args} />;

export const CardView = Template.bind({});
CardView.args = {
  size: 'medium',
  cardName: 'Subscribe',
  holderName: 'Sara Abdullah',
  cardNumber: '1720',
  cardState: ECardState.BASIC,
};

// Plain Card View
export const BasicCard = Template.bind({});
BasicCard.args = {
  cardState: ECardState.BASIC,
  size: 'medium',
  cardName: 'Subscribe',
  cardNumber: '1234678399382223',
};

// Balance Card View
export const BalanceCardView = Template.bind({});
BalanceCardView.args = {
  size: 'medium',
  cardName: 'Subscribe',
  cardNumber: '1234678399382223',
  balance: 1000.523,
  currency: 'BHD',
  cardState: ECardState.BALANCE,
};

// Card with card number View
export const CardNumberView = Template.bind({});
CardNumberView.args = {
  cardState: ECardState.ACTIVE,
  cardName: 'Subscribe',
};

// Blocked Card View
export const BlockedCardView = Template.bind({});
BlockedCardView.args = {
  cardState: ECardState.BLOCKED,
  size: 'medium',
  balance: 1000,
  currency: 'SAR',
};

// Inactive Card View
export const InactiveCardView = Template.bind({});
InactiveCardView.args = {
  cardState: ECardState.BLOCKED,
  size: 'medium',
  cardNumber: '7251',
};

// Frozen Card View
export const FrozenCardView = Template.bind({});
FrozenCardView.args = {
  cardState: ECardState.FROZEN,
  size: 'medium',
  cardNumber: '7251',
};
