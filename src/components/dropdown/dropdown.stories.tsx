import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Dropdown } from './dropdown';

export default {
  title: 'Design System/Dropdown',
  component: Dropdown,
} as ComponentMeta<typeof Dropdown>;

const Template: ComponentStory<typeof Dropdown> = args => <Dropdown {...args} />;
const DarkTemplate: ComponentStory<typeof Dropdown> = args => {
  return (
    <div className="bg-secondary-space-blue p-10">
      <Dropdown {...args} />
    </div>
  );
};

// Basic Dropdown view
export const BasicDropdownView = DarkTemplate.bind({});
BasicDropdownView.args = {
  items: ['Marketing', 'Software', 'Business'],
};

export const FilterDropdownView = Template.bind({});
FilterDropdownView.args = {
  filter: true,
  items: ['Date', 'Quarter', 'Year', 'Year to date'],
};
