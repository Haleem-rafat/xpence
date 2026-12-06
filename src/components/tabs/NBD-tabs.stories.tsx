import { ComponentMeta, ComponentStory } from '@storybook/react';

import { NBDTabs } from './NBD-tabs';

export default {
  title: 'Design System/Tabs',
  component: NBDTabs,
} as ComponentMeta<typeof NBDTabs>;

const Template: ComponentStory<typeof NBDTabs> = args => (
  <div className="bg-secondary-space-blue py-5 px-20">
    <NBDTabs {...args} />
  </div>
);

export const NBDTabView = Template.bind({});
NBDTabView.args = {
  amount: 'AE880260001014330596401',
  className: 'mb-2',
  onClick: () => console.log('pane 1'),
};
