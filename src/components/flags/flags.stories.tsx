import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Flags } from './flags';

export default {
  title: 'Design System/Flags',
  component: Flags,
} as ComponentMeta<typeof Flags>;

const Template: ComponentStory<typeof Flags> = args => <Flags {...args} />;

const DarkTemplate: ComponentStory<typeof Flags> = args => (
  <div className="bg-secondary-space-blue p-10">
    <Flags {...args} />
  </div>
);

// Basic Flags View
export const BasicFlagsView = DarkTemplate.bind({});
BasicFlagsView.args = {
  type: 'basic',
  symbol: '*',
};

// Country Flags View
export const CountryFlagsView = Template.bind({});
CountryFlagsView.args = {
  type: 'country',
  country: 'egypt',
};
