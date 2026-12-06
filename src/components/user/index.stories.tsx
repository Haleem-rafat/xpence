import { ComponentMeta, ComponentStory } from '@storybook/react';

import { User } from '.';

export default {
  title: 'Design System/User',
  component: User,
} as ComponentMeta<typeof User>;

const Template: ComponentStory<typeof User> = args => <User {...args} />;

export const UserView = Template.bind({});
UserView.args = {
  name: 'Cameron Williamson',
  team: 'Marketing',
};
