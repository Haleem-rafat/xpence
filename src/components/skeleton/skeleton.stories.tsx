import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Skeleton } from '.';

export default {
  title: 'Design System/Skeleton',
  component: Skeleton,
} as ComponentMeta<any>;

const Template: ComponentStory<any> = args => <Skeleton {...args} />;

// Success Snack bar View
export const SkeletonView = Template.bind({});
SkeletonView.args = {
  width: 200,
  height: 100,
};
