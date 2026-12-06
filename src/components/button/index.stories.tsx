import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Button } from './index';

export default {
  title: 'Design System/Buttons',
  component: Button,
} as ComponentMeta<typeof Button>;

const Template: ComponentStory<typeof Button> = args => <Button {...args} />;
const DarkTemplate: ComponentStory<typeof Button> = args => (
  <div className="bg-secondary-space-blue p-10">
    <Button {...args} />
  </div>
);

export const PrimaryButton = Template.bind({});
PrimaryButton.args = {
  variant: 'primary',
  children: 'Button',
  size: 'large',
};

export const PrimaryMediumButton = Template.bind({});
PrimaryMediumButton.args = {
  variant: 'primary',
  children: 'Button',
  size: 'medium',
};

export const PrimarySmallButton = Template.bind({});
PrimarySmallButton.args = {
  variant: 'primary',
  children: 'Button',
  size: 'small',
  startIcon: 'arrow-left',
};

export const SecondaryButton = Template.bind({});
SecondaryButton.args = {
  variant: 'secondary',
  children: 'Button',
  size: 'medium',
};

export const SecondarySmallButton = Template.bind({});
SecondarySmallButton.args = {
  variant: 'secondary',
  children: 'Button',
  size: 'small',
  startIcon: 'arrow-left',
};

export const PhysicalCardButton = DarkTemplate.bind({});
PhysicalCardButton.args = {
  variant: 'physicalCard',
  children: 'Button',
};

export const VisaCardButton = DarkTemplate.bind({});
VisaCardButton.args = {
  variant: 'visaCard',
  children: 'Visa button',
};

export const LeftIconButton = Template.bind({});
LeftIconButton.args = {
  variant: 'primary',
  children: 'Left icon',
  startIcon: 'add-money',
};

export const RightIconButton = Template.bind({});
RightIconButton.args = {
  variant: 'primary',
  children: 'Right icon',
  endIcon: 'add-money',
};
