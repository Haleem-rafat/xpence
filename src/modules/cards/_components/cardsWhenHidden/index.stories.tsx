import { ComponentMeta, ComponentStory } from '@storybook/react';
import { ECardState, ECardType } from 'enums/cardStateEnums';

import CardsWhenHidden from '.';

export default {
  title: 'Design System/Cards-limit',
  component: CardsWhenHidden,
} as ComponentMeta<typeof CardsWhenHidden>;

const Template: ComponentStory<typeof CardsWhenHidden> = args => <CardsWhenHidden {...args} />;

export const CardWhenHiddenView = Template.bind({});
CardWhenHiddenView.args = {
  totalNumber: 20100,
  cardType: ECardType.PALSTIC,
  cardNumber: '3456',
  cardState: ECardState.ACTIVE,
};
