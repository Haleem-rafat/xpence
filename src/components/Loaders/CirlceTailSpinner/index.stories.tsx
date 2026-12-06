import { ComponentMeta, ComponentStory } from '@storybook/react';
import CirlceTailSpinner from './CirlceTailSpinner';

export default {
  title: 'Loaders/Cirlce Tail Spinner',
  component: CirlceTailSpinner,
} as ComponentMeta<typeof CirlceTailSpinner>;

const Template: ComponentStory<typeof CirlceTailSpinner> = args => <CirlceTailSpinner {...args} />;

export const SpinnerView = Template.bind({});
