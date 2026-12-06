import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Drawer } from '.';

export default {
  title: 'Design System/Drawer',
  component: Drawer,
} as ComponentMeta<typeof Drawer>;

const Template: ComponentStory<typeof Drawer> = args => <Drawer {...args} />;

export const DrawerStory = Template.bind({});
DrawerStory.args = {};
