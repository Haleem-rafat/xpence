import type { ComponentMeta, ComponentStory } from '@storybook/react';
import NumPad from './NumPad';

export default {
  title: 'Data Input/Number Keypad',
  component: NumPad,
} as ComponentMeta<typeof NumPad>;

const Template: ComponentStory<typeof NumPad> = args => <NumPad {...args} />;

export const KeyPad = Template.bind({});
