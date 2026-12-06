import { ComponentMeta, ComponentStory } from '@storybook/react';

import { P } from '.';

export default {
  title: 'Design System/Typography/Body',
  component: P,
} as ComponentMeta<typeof P>;

const Template: ComponentStory<typeof P> = args => <P {...args} />;

export const Body = Template.bind({});
Body.args = {
  children: 'Body text',
};
