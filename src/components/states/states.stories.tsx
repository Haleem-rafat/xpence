import { ComponentMeta, ComponentStory } from '@storybook/react';

import { EStates, States } from './states';

export default {
  title: 'Design System/States',
  component: States,
} as ComponentMeta<typeof States>;

const Template: ComponentStory<typeof States> = args => <States {...args} />;

export const StatesView = Template.bind({});
StatesView.args = {
  state: EStates.NEW,
};
