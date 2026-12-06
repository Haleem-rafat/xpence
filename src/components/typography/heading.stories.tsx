import { ComponentMeta } from '@storybook/react';

import { H1, H2, H3, H4 } from '.';

export default {
  title: 'Design System/Typography/Heading',
  component: H1,
} as ComponentMeta<typeof H1>;

export const Heading1 = () => <H1>Heading 1</H1>;
export const Heading2 = () => (
  <>
    <H2>Heading 2</H2>
    <H2 bold>Heading 2</H2>
  </>
);
export const Heading3 = () => <H3>Heading 3</H3>;
export const Heading4 = () => <H4>Heading 4</H4>;
