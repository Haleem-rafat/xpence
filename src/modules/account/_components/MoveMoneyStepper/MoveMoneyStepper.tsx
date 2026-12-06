import React, { useState } from 'react';
import { ConfirmPasswordStep, Icon, Stepper } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';

import {
  resetMoveMoneyForm,
  selectAccountWallet,
  updateMoveMoneyForm,
} from 'modules/account/_store/accountSlice';
import { ChooseMethodStep, PreviewStep, MoveMoneyResultStep } from './Steps';

export enum EMoveMoneyStep {
  CHOOSE_METHOD = 'chooseMethod',
  CHOOSE_SOURCE_CARD = 'chooseSourceCard',
  CHOOSE_TARGET_CARD = 'chooseTargetCard',
  ENTER_AMOUNT = 'enterAmount',
  PREVIEW = 'preview',
  CONFIRM_PASSWORD = 'confirmPassword',
  RESULTS = 'results',
}

interface IMoveMoneyStepper {
  steps: EMoveMoneyStep[];
  activeStep?: number;
  canChange: { target: boolean; source: boolean };
  onMoveMoney: () => void;
  onCloseStepper: () => void;
  onBackClick?: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  date?: any;
}

const MoveMoneyStepper: React.FC<IMoveMoneyStepper> = ({
  steps,
  date,
  canChange,
  activeStep = 0,
  onMoveMoney,
  onCloseStepper,
  onBackClick,
}) => {
  const dispatch = useAppDispatch();

  const [currentStep, setCurrentStep] = useState<number>(activeStep);
  const confirmStepIndex = steps.findIndex(step => step === EMoveMoneyStep.CONFIRM_PASSWORD);

  const wallet = useAppSelector(selectAccountWallet);

  const setStep = (step: number) => {
    setCurrentStep(step);
  };

  const nextStep = () => {
    const step = Math.min(currentStep + 1, steps.length - 1);
    setStep(step);
  };

  const prevStep = () => {
    if (currentStep === 0 && onBackClick) {
      if (canChange.source)
        dispatch(updateMoveMoneyForm({ source: null, amount: 0, success: false }));
      if (canChange.target)
        dispatch(updateMoveMoneyForm({ target: null, source: wallet, amount: 0, success: false }));
      onBackClick();
    } else {
      const step = Math.max(currentStep - 1, 0);
      setStep(step);
    }
  };

  const resetStepper = () => {
    setCurrentStep(0);
    if (canChange.source)
      dispatch(updateMoveMoneyForm({ source: null, amount: 0, success: false }));
    if (canChange.target)
      dispatch(updateMoveMoneyForm({ target: null, source: wallet, amount: 0, success: false }));
  };

  const closeStepper = () => {
    dispatch(resetMoveMoneyForm());
    resetStepper();
    onCloseStepper();
  };

  const getStepComponent = (step: EMoveMoneyStep) => {
    switch (step) {
      case EMoveMoneyStep.CHOOSE_METHOD:
        return <ChooseMethodStep date={date} onNextStep={nextStep} />;

      case EMoveMoneyStep.PREVIEW:
        return <PreviewStep canChange={canChange} onConfirm={() => setStep(confirmStepIndex)} />;

      case EMoveMoneyStep.CONFIRM_PASSWORD:
        return (
          <ConfirmPasswordStep
            title="Please confirm that it's you to move money"
            message="Enter your passcode to move money"
            actionCreator={updateMoveMoneyForm}
            onNextStep={() => {
              nextStep();
              setTimeout(() => onMoveMoney(), 0);
            }}
          />
        );

      case EMoveMoneyStep.RESULTS:
        return (
          <MoveMoneyResultStep
            onClose={closeStepper}
            onResetStepper={resetStepper}
            onTryAgain={onMoveMoney}
            canChange={canChange}
          />
        );
    }
  };

  const getSteps = () => {
    return steps.map((step: EMoveMoneyStep) => getStepComponent(step));
  };

  return (
    <div>
      {currentStep !== 2 && (
        <Icon name="arrow-left" className="absolute top-[3rem] cursor-pointer" onClick={prevStep} />
      )}
      <Stepper activeIndex={currentStep} steps={getSteps()} />
    </div>
  );
};

export default MoveMoneyStepper;
