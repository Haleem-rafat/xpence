import { ComponentMeta, ComponentStory } from '@storybook/react';
import { CardsLimitProgressBar } from 'components/cardsLimitProgressBar';
import { EProgressBar } from 'enums/progressBar';

export default {
  title: 'Design System/Cards-limit-progress-bar',
  component: CardsLimitProgressBar,
} as ComponentMeta<typeof CardsLimitProgressBar>;

const Template: ComponentStory<typeof CardsLimitProgressBar> = args => (
  <CardsLimitProgressBar {...args} />
);

export const CardLimitProgressBarView = Template.bind({});
CardLimitProgressBarView.args = {
  state: EProgressBar.SUFFICIENTLY,
  progress: 60,
};
