/* eslint-disable prefer-const */
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Tabs } from '.';

export default {
  title: 'Design System/Tabs',
  component: Tabs,
} as ComponentMeta<typeof Tabs>;

const Template: ComponentStory<typeof Tabs> = args => <Tabs {...args} />;

const panes = [
  {
    title: 'pane 1',
    key: 'pane1',
    component: <h1>pane 1</h1>,
  },
  {
    title: 'pane 2',
    key: 'pane2',
    component: <h1>pane 2</h1>,
    disabled: true,
  },
  {
    title: 'pane 3',
    key: 'pane3',
    component: <h1>pane 3</h1>,
  },
];

export const BasicTabView = Template.bind({});
BasicTabView.args = {
  type: 'basic',
  panes: panes,
};

export const FilledTabView = Template.bind({});
FilledTabView.args = {
  type: 'filled',
  panes: panes,
  startIcon: 'in-person',
  endIcon: 'info',
};
