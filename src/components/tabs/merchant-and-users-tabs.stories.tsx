import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MerchantAndUsersTabs } from './merchants-and-users-tabs';

export default {
  title: 'Design System/Tabs',
  component: MerchantAndUsersTabs,
} as ComponentMeta<typeof MerchantAndUsersTabs>;

const Template: ComponentStory<typeof MerchantAndUsersTabs> = args => (
  <div className="bg-secondary-space-blue py-5 px-20">
    <MerchantAndUsersTabs {...args} />
  </div>
);

export const MerchantAndUsersView = Template.bind({});
MerchantAndUsersView.args = {
  name: 'Starbucks1',
  image:
    'https://s3-alpha-sig.figma.com/img/ecea/bab8/421adf21d53b5803c890a91feae9c3e6?Expires=1668384000&Signature=At~aH2YU5AdNFjplhj6weTboT9YVuJM4HGH2gxApl2CYzyzsN3ENou2gs8soU3KAO7TztDo-DnNCzW7LAGKB1hVwfSOyMDB8uIcpslLqF0LY0jZxPzmLEfnyaKFp7PaoZwlPKqALKcSRtfApDOoDvfzPUvsAY5-WQ-cDW~pOvSFonERDsJg8pgNGayqW7i8wV99qiYGCwKCZ1bN1cMZwBqX9ZJHFFw6m6fu5W5EJT4OGTL4Z5D-D6yqr2HxeRxHwJcjNUAlgrqXZd8YefloO7QFky~CfxTp6-biFS34~V3FhUyVJu9~8Q0~bvuP~p9MXODDt-HXDdfTi5oT8v50Dqg__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA',
  amount: -209.0,
  percentage: 27,
  className: 'mb-2',
  onClick: () => console.log('pane 1'),
};
