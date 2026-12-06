import { ComponentMeta, ComponentStory } from '@storybook/react';
import { Toggle } from 'components/controls/toggle';

export default {
  title: 'Design System/Toggle',
  component: Toggle,
} as ComponentMeta<typeof Toggle>;

const Template: ComponentStory<typeof Toggle> = args => <Toggle {...args} />;

export const ToggleView = Template.bind({});
ToggleView.args = {
  checked: true,
};
