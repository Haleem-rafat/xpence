import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SubTabs } from './sub-tabs';

export default {
  title: 'Design System/Sub-Tabs',
  component: SubTabs,
} as ComponentMeta<typeof SubTabs>;

const Template: ComponentStory<typeof SubTabs> = args => <SubTabs {...args} />;

export const TabsView = Template.bind({});
TabsView.args = {
  panes: [
    {
      component: <h1>pane 1</h1>,
      title: 'Subtab name 1',
      startIcon: 'teams',
      endIcon: 'danger-circle',
    },
    {
      component: <h1>pane 2</h1>,
      title: 'Subtab name 2',
      disabled: true,
      startIcon: 'teams',
      endIcon: 'danger-circle',
    },
    {
      component: <h1>pane 3</h1>,
      title: 'Subtab name 3',
      startIcon: 'teams',
      endIcon: 'danger-circle',
    },
  ],
};
