import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Illustration } from '.';

export default {
  title: 'Design System/Illustration',
  component: Illustration,
} as ComponentMeta<typeof Illustration>;

const Template: ComponentStory<typeof Illustration> = args => <Illustration {...args} />;

export const IconView = Template.bind({});
IconView.args = {
  name: 'Pin',
};

const DarkTemplate: ComponentStory<typeof Illustration> = args => (
  <div className="bg-gray-900 px-10 py-5">
    <Illustration {...args} />
  </div>
);

export const IconOnDarkSurface = DarkTemplate.bind({});
IconOnDarkSurface.args = {
  name: 'Pin',
};
