import { ComponentMeta, ComponentStory } from '@storybook/react';
import { Fragment } from 'react';

import { Snackbar } from '.';

export default {
  title: 'Design System/Snack Bar',
  component: Snackbar,
} as ComponentMeta<any>;

const Template: ComponentStory<any> = args => (
  <Fragment>
    <button onClick={() => Snackbar(args.text, args.type)}>Success</button>
    <button onClick={() => Snackbar(args.text, args.type)}>Error</button>
  </Fragment>
);

// Success Snack bar View
export const SuccessSnackbarView = Template.bind({});
SuccessSnackbarView.args = {
  type: 'success',
  text: 'Hello',
};
