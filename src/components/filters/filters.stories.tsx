import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Filters } from './filter';

export default {
  title: 'Design system/Filters',
  component: Filters,
} as ComponentMeta<typeof Filters>;

const Template: ComponentStory<typeof Filters> = args => <Filters {...args} />;

export const FilterWithTransactions = Template.bind({});
FilterWithTransactions.args = {
  disabled: false,
  filled: false,
  numOfFills: 0,
};

// export const FilterWithResults = Template.bind({})
// FilterWithResults.storyName = 'Filter Results'

// // FilterWithResults. =
// //   'Filter that displate the date range of the selected date range with clear action'
// FilterWithResults.args = {
//   dateRange: '',
//   disabled: false,
// }
