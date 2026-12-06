import { ComponentMeta, ComponentStory } from '@storybook/react';

import { RadioButton } from '.';

export default {
  title: 'Design System/Radiobutton',
  component: RadioButton,
} as ComponentMeta<typeof RadioButton>;

const Template: ComponentStory<typeof RadioButton> = args => (
  <div className="bg-secondary-space-blue p-5">
    <RadioButton {...args} />
  </div>
);

export const RadioButtonView = Template.bind({});
RadioButtonView.args = {
  defaultValue: '1',
  options: [
    {
      id: '1',
      title: 'One',
      component: <p className="text-white">this is a custome comp</p>,
    },
    { id: '2', title: 'Two' },
    { id: '3', title: 'Three' },
  ],
  disabled: true,
};
