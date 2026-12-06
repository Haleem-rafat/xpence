import { ComponentMeta, ComponentStory } from '@storybook/react';

import TextArea from './textArea';

export default {
  title: 'Design System/Input/TextArea',
  component: TextArea,
} as ComponentMeta<typeof TextArea>;

const Template: ComponentStory<typeof TextArea> = args => (
  <div className="bg-secondary-space-blue p-10">
    <TextArea {...args} />
  </div>
);

export const Body = Template.bind({});
Body.args = {
  title: 'Label',
  disabled: false,
};
