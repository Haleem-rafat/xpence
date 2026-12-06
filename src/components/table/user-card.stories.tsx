import { ComponentMeta, ComponentStory } from '@storybook/react';
import { EBusinessPersonStatus } from 'shared/types';

import { UserCard } from './user-card';

export default {
  title: 'Design System/Table/UserCard',
  component: UserCard,
} as ComponentMeta<typeof UserCard>;

const Template: ComponentStory<typeof UserCard> = args => <UserCard {...args} />;

export const UserCardView = Template.bind({});
UserCardView.args = {
  name: 'Cameron Williamson',
  title: 'Team member',
  status: EBusinessPersonStatus.ACTIVE,
};
