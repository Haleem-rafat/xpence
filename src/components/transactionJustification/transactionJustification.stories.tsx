import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TransactionJustification } from './transactionJustification';

export default {
  title: 'Design System/Transaction Justification',
  component: TransactionJustification,
} as ComponentMeta<typeof TransactionJustification>;

const Template: ComponentStory<typeof TransactionJustification> = args => (
  <TransactionJustification {...args} />
);

export const TransactionJustificationView = Template.bind({});
TransactionJustificationView.args = {
  hasAttachments: true,
  hasNotes: true,
  note: 'This is a temp notes',
};
