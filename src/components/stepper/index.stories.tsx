import { ComponentStory, ComponentMeta } from '@storybook/react';

import { P } from '../typography';

import { StepProps, Stepper } from '.';

/** */
function Step(stepProps: StepProps) {
  const { activeStep, onNextStep, onPreviousStep } = stepProps;

  return (
    <div className="mt-2 flex items-center gap-4">
      <button
        className="mt-2 rounded-3xl bg-primary-purple px-4 py-1 text-white"
        onClick={onPreviousStep}>
        previous
      </button>
      <P>Step #{activeStep}</P>
      <button
        className="mt-2 rounded-3xl bg-primary-purple px-4 py-1 text-white"
        onClick={onNextStep}>
        Next
      </button>
    </div>
  );
}
/** */

export default {
  title: 'Design System/Stepper',
  component: Stepper,
} as ComponentMeta<typeof Stepper>;

const Template: ComponentStory<typeof Stepper> = args => <Stepper {...args} />;

export const StepperView = Template.bind({});

StepperView.args = {
  activeIndex: 1,
  steps: [Step, Step, Step],
};
