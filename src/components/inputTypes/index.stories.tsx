import { ComponentMeta, ComponentStory } from '@storybook/react';

import { store } from 'store';
import { Provider } from 'react-redux';
import { Input } from '.';

export default {
  title: 'Design System/Input',
  component: Input,
} as ComponentMeta<typeof Input>;

const Template: ComponentStory<typeof Input> = args => (
  <Provider store={store}>
    <div className="bg-secondary-space-blue p-10">
      <Input {...args} />
    </div>
  </Provider>
);

export const Body = Template.bind({});
Body.args = {
  title: 'label',
};
