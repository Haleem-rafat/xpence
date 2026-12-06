import { ComponentMeta, ComponentStory } from '@storybook/react';

import { DatePickerInput } from '.';

export default {
  title: 'Design System/Date Picker',
  component: DatePickerInput,
} as ComponentMeta<typeof DatePickerInput>;

const Template: ComponentStory<typeof DatePickerInput> = args => (
  <div className={args.darkMode ? 'h-[100vh] bg-secondary-space-blue p-10' : ''}>
    <DatePickerInput {...args} />
  </div>
);

export const DatePickerView = Template.bind({});
DatePickerView.args = {
  darkMode: true,
  title: 'Enter Date',
  //   minDate: new Date(),
  selected: new Date(),
};
