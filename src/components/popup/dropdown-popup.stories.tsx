import { ComponentMeta, ComponentStory } from '@storybook/react';

import DropdownPopup from './dropdown-popup';

export default {
  title: 'Design System/Popups',
  component: DropdownPopup,
} as ComponentMeta<typeof DropdownPopup>;

const Template: ComponentStory<typeof DropdownPopup> = args => (
  <div className="bg flex justify-end p-5">
    <DropdownPopup {...args} />
  </div>
);

export const DropdownPopupView = Template.bind({});
DropdownPopupView.args = {
  targetComponent: <button className="rounded-2xl bg-gray-light  p-5">Click</button>,
  items: [
    {
      label: 'Open profile',
      onSelect: () => console.log('Open profile'),
    },
    {
      label: 'Remove Team member',
      disabled: true,
      onSelect: () => console.log('Remove Team member'),
    },
    {
      label: 'Revoke Invintation',
      onSelect: () => console.log('Revoke Invintation'),
    },
  ],
};
