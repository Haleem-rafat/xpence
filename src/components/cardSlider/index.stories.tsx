import { ComponentMeta, ComponentStory } from '@storybook/react';
import { Card } from 'components/cards';
import { ECardState, ECardType } from 'enums/cardStateEnums';

import { useCardSlider } from './useSlider';

import { CardSlider } from '.';

export default {
  title: 'Design System/Card slider',
  component: CardSlider,
} as ComponentMeta<typeof CardSlider>;

const cardsToSlide = [
  {
    key: 'first-card',
    value: 'card-id',
    component: () => (
      <Card
        cardState={ECardState.BALANCE}
        cardType={ECardType.PALSTIC}
        size="large"
        cardName="Card nickname"
        holderName="Primary card"
        cardNumber={'1234'}
        balance={1000.523}
        currency="BHD"
      />
    ),
  },
  {
    key: 'second-card',
    value: 'card-id',
    component: () => (
      <Card
        cardState={ECardState.BASIC}
        cardType={ECardType.PALSTIC}
        size="large"
        cardName="Card nickname"
        holderName="Virtual card"
        cardNumber={'1234'}
      />
    ),
  },
];

const Template: ComponentStory<typeof CardSlider> = args => {
  const { active, ...cardSliderProps } = useCardSlider({
    total: cardsToSlide.length,
  });

  return <CardSlider {...args} {...cardSliderProps} items={cardsToSlide} />;
};

export const SliderStory = Template.bind({});
SliderStory.args = {};
