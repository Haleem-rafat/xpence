import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Icon } from '.';

export default {
  title: 'Design System/Icons',
  component: Icon,
} as ComponentMeta<typeof Icon>;

const Template: ComponentStory<typeof Icon> = args => <Icon {...args} />;

export const IconView = Template.bind({});
IconView.args = {
  name: 'added',
};

const DarkTemplate: ComponentStory<typeof Icon> = args => (
  <div className="bg-gray-900 px-10 py-5">
    <Icon {...args} />
  </div>
);

export const IconOnDarkSurface = DarkTemplate.bind({});
IconOnDarkSurface.args = {
  name: 'added',
  className: 'text-blue-200',
};
