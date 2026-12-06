import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Avatar } from '.';

export default {
  title: 'Design system/Avatar',
  component: Avatar,
} as ComponentMeta<typeof Avatar>;

const Template: ComponentStory<typeof Avatar> = args => <Avatar {...args} />;

export const AvatarView = Template.bind({});
AvatarView.args = {
  name: 'ahmed eldesoky',
};
