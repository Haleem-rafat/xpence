import { ECurrencyCode } from 'constants/countries';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import { TCard } from 'modules/cards/_api/cards/cards.types';

import { EAddMoneyCardType } from './addMoneyCardInterface';

import { AddMoneyCard } from '.';

export default {
  title: 'Design system/AddMoneyCard',
  component: AddMoneyCard,
} as ComponentMeta<typeof AddMoneyCard>;

const Template: ComponentStory<typeof AddMoneyCard> = args => (
  <div className="bg-secondary-space-blue p-5">
    <AddMoneyCard {...args} />
  </div>
);

export const CardFromHasValueView = Template.bind({});
CardFromHasValueView.args = {
  type: EAddMoneyCardType.FROM,
  source: {
    CardNumber: 'XXXXXXXXXXXX0123',
    Balance: 1000,
    CurrencyCode: ECurrencyCode.UAE,
    CardType: 'Plastic',
  } as TCard,
  btnOnClick: () => console.log('button clicked'),
};

export const CardFromView = Template.bind({});
CardFromView.args = {
  type: EAddMoneyCardType.FROM,
  btnOnClick: () => console.log('button clicked'),
};

export const CardToHasValueView = Template.bind({});
CardToHasValueView.args = {
  type: EAddMoneyCardType.TO,
  source: {
    CardNumber: 'XXXXXXXXXXXX0123',
    Balance: 1000,
    CurrencyCode: ECurrencyCode.UAE,
    CardType: 'Virtual',
  } as TCard,
  btnOnClick: () => console.log('button clicked'),
};

export const CardToView = Template.bind({});
CardToView.args = {
  type: EAddMoneyCardType.TO,
  btnOnClick: () => console.log('button clicked'),
};

export const CardAmountHasValueView = Template.bind({});
CardAmountHasValueView.args = {
  type: EAddMoneyCardType.AMOUNT,
  amount: 1000,
  btnOnClick: () => console.log('button clicked'),
};

export const CardAmountView = Template.bind({});
CardAmountView.args = {
  type: EAddMoneyCardType.AMOUNT,
  btnOnClick: () => console.log('button clicked'),
};
