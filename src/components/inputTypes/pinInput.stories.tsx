import { ComponentMeta, ComponentStory } from '@storybook/react';

import PINInput from './pinInput';

export default {
  title: 'Design System/Input/PIN-Input',
  component: PINInput,
} as ComponentMeta<typeof PINInput>;

const Template: ComponentStory<typeof PINInput> = () => (
  <div className="p-10">
    <PINInput groupName="storybook-group" onInputChange={() => undefined} />
  </div>
);

export const Body = Template.bind({});
Body.args = {};
