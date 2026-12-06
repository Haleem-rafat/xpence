import { ComponentMeta, ComponentStory } from '@storybook/react';

import { AddThumbnail } from './thumbnail';

export default {
  title: 'Design System/Thumbnail',
  component: AddThumbnail,
} as ComponentMeta<typeof AddThumbnail>;

const Template: ComponentStory<typeof AddThumbnail> = args => (
  <div className="bg-secondary-space-blue p-5">
    <AddThumbnail {...args} />
  </div>
);

export const AddThumbnailView = Template.bind({});
AddThumbnailView.args = {
  size: 'small',
};
