import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Popup } from './popup';

export default {
  title: 'Design System/Popups',
  component: Popup,
} as ComponentMeta<typeof Popup>;

const Template: ComponentStory<typeof Popup> = args => (
  <div className="bg-secondary-space-blue p-5">
    <Popup {...args} />
  </div>
);

export const NotePopupView = Template.bind({});
NotePopupView.args = {
  targetComponent: <button className="text-purple rounded-2xl bg-white p-5">Click</button>,
  type: 'note',
  noteBody:
    "I've attached the best 10 receipts from your Cancun trip to this email. I will be sending you more as soon as I get them from John.",
  buttonOnClick: () => console.log('object'),
};

export const ReceiptPopupView = Template.bind({});
ReceiptPopupView.args = {
  targetComponent: <button className="text-purple rounded-2xl bg-white p-5">Click</button>,
  type: 'receipt',
  buttonOnClick: () => console.log('object'),
  receiptImage:
    'https://s3-alpha-sig.figma.com/img/a8df/76f2/5a440c6e00382206775618c87b1c2a49?Expires=1667779200&Signature=e1uTuMDcn90Cf4HPAYGJTAR53QCKAHaur2TK94N1~rKfjVmNcUgjGv6n-8TpNl0p36416PdUWwFVir0pWNbZbIuo~QGApLhOX47y8GuliJfbI8VPsGddutJWmjtK~lY7OPOIMMfsqPw-4bWVfcJ5xXZxZPqOwO6ltTm3qaIXkaqk5-0CejNZkgJbT68OPtNDNxbVWVA4f~2KBxGtpQiRXRHPYbuyMWR9L5tiLOWUVyS16Z0iWZDHqfTxVIKI3UP~YbD1lnZQLgSApkGArhmrGca6z3l9eQ7n7TNMzxvQ9yriOYNAqR-JEptsbAFhbUzN2PmEjJg9cOxLk-qncSorew__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA',
  totalNumberOfReceipts: 8,
};

export const SummaryPopupView = Template.bind({});
SummaryPopupView.args = {
  targetComponent: <button className="text-purple rounded-2xl bg-white p-5">Click</button>,
  type: 'summary',
  summaryDate: 'May 2022',
  totalSpend: '40,567.50 AED',
  totalCategory: 'Marketing',
  totalSpender: 'Cameron Williamson',
  totalMerchants: 'Starbucks',
  merchantLogo:
    'https://s3-alpha-sig.figma.com/img/ecea/bab8/421adf21d53b5803c890a91feae9c3e6?Expires=1667779200&Signature=eaMEFRu2H7aOFpjUnOkiE4QyebSZUvCssXHp9zQ35-Me1hXLYvBEGrdqq3vX25DLYWaGfXRcs-Xq3VhDHuI0KE56~sJmZFnjcgzVaBxssk8nqzW57pEsLAOIr~jy-9pTqjvRYXroKmyH9Dnx9QTHLPwl19syF~3XCJ4Hsslelo88jjfFuZvwPAU-uo3xph3qJr2RfrXGiwLrX2XQt6J2AeDy8HkXUl4CmIWoao3bkgfvBCbFNwqA3x0iL4A03sTuwejVl1~6kwkFC5VkYcTg34yz85~VQtzdqi-UDiVPrKS~XFnUiH17qCLPb7lnhqNoFLOTO3tZgViqSL9QoQI~gA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA',
};
