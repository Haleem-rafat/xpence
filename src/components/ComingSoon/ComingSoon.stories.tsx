import type { ComponentMeta, ComponentStory } from '@storybook/react';
import { Illustration } from 'components/illustration';

import ComingSoon, { EComingSoonPages } from './ComingSoon';

export default {
  title: 'Shared/Coming Soon',
  component: ComingSoon,
  subcomponents: { Illustration },
} as ComponentMeta<typeof ComingSoon>;

const Template: ComponentStory<typeof ComingSoon> = args => <ComingSoon {...args} />;

export const TeamComingSoon = Template.bind({});
TeamComingSoon.args = {
  page: EComingSoonPages.TEAMS,
};
