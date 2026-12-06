import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SearchInput } from './searchInput';

export default {
  title: 'Design System/Input/search-Input',
  component: SearchInput,
} as ComponentMeta<typeof SearchInput>;

const Template: ComponentStory<typeof SearchInput> = args => (
  <div className="bg-white p-10">
    <SearchInput {...args} />
  </div>
);

export const Body = Template.bind({});
Body.args = {};
