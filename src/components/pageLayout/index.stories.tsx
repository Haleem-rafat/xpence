import type { ComponentMeta, ComponentStory } from '@storybook/react';

import PageContainer from './PageContainer';
import PageBody from './PageBody';

export default {
  title: 'Shared/Page Layout',
  component: PageContainer,
  subcomponents: { PageBody },
} as ComponentMeta<typeof PageContainer>;

const Template: ComponentStory<typeof PageContainer> = args => <PageContainer {...args} />;

export const Page = Template.bind({});
Page.args = {
  title: 'Page title',
  children: <PageBody>Body</PageBody>,
};
