import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CardsLimit } from '.';

export default {
  title: 'Design System/Cards-limit',
  component: CardsLimit,
} as ComponentMeta<typeof CardsLimit>;

const Template: ComponentStory<typeof CardsLimit> = args => <CardsLimit {...args} />;

export const CardLimitView = Template.bind({});
CardLimitView.args = {
  progress: 60,
  amount: 906,
  totalNumber: 20100,
};
