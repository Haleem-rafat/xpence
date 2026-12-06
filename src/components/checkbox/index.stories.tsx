import { ComponentMeta, ComponentStory } from '@storybook/react';
import { Checkbox } from 'components/checkbox';

export default {
  title: 'Design System/Checkbox',
  component: Checkbox,
} as ComponentMeta<typeof Checkbox>;

const Template: ComponentStory<typeof Checkbox> = args => (
  <div className="bg-secondary-space-blue p-5">
    <Checkbox {...args} />
  </div>
);

export const CheckboxView = Template.bind({});
CheckboxView.args = {
  label: 'Agree to all terms & conditions',
};
