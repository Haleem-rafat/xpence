import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MemberList } from './member-list';

export default {
  title: 'Design System/Member Lists',
  component: MemberList,
} as ComponentMeta<typeof MemberList>;

const Template: ComponentStory<typeof MemberList> = args => (
  <div className="bg-secondary-space-blue p-10">
    <MemberList {...args} />
  </div>
);

const BasicMemberListView = Template.bind({});
BasicMemberListView.args = {
  search: false,
  alphanumeric: false,
};
