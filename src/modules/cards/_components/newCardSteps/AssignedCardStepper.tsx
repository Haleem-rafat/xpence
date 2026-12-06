import { useState } from 'react';
import { Icon, Stepper } from 'components';
import { useCurrentName, useLocalStorage, useAppDispatch } from 'hooks';
import { EUICardType } from 'enums/cardStateEnums';
import { updateCreateCardForm } from 'modules/cards/_store/cardsSlice';

import FirstSelfCardStep from './FirstSelfCardStep';
import { userCardTypeSteps } from './userCardTypeSteps';

interface AssignedCardStepperProps {
  onNextStep: () => void;
  onPreviousStep: () => void;
  onCreateCard: (password: string) => void;
}

const AssignedCardStepper: React.FC<AssignedCardStepperProps> = ({
  onPreviousStep,
  onNextStep,
  onCreateCard,
}) => {
  const dispatch = useAppDispatch();
  const [, setCard] = useLocalStorage('selected-card', '');
  const [storedUserId] = useLocalStorage('userId');
  const [selectedCardSteps, setSelectedCardSteps] = useState<EUICardType | ''>('');
  const [activeStep, setActiveStep] = useState(0);
  const userName = useCurrentName();

  const setStepsBasedOnCard = (selectedStep: EUICardType) => {
    setSelectedCardSteps(selectedStep);
  };

  const onNextStepForStepper = () => {
    if (selectedCardSteps === EUICardType.PHYSICAL) {
      if (activeStep === 3) {
        return onNextStep();
      }

      dispatch(updateCreateCardForm({ cardType: EUICardType.PHYSICAL }));
      setCard(EUICardType.PHYSICAL);
    }

    if (selectedCardSteps === EUICardType.VIRTUAL) {
      if (activeStep === 2) {
        return onNextStep();
      }

      dispatch(updateCreateCardForm({ cardType: EUICardType.VIRTUAL }));
      setCard(EUICardType.VIRTUAL);
    }

    setActiveStep(activeStep => activeStep + 1);
  };

  const onPreviousStepForStepper = () => {
    if (activeStep === 0) {
      onPreviousStep();
    }
    setActiveStep(activeStep => activeStep - 1);
  };

  return (
    <div className="text-white">
      <Icon
        name="arrow-left"
        onClick={() => onPreviousStepForStepper()}
        className="my-8 cursor-pointer"
      />

      <Stepper
        activeIndex={activeStep}
        steps={[
          <FirstSelfCardStep
            key={'steps-self-card-step'}
            setStepsBasedOnCard={setStepsBasedOnCard}
            onNextStep={onNextStepForStepper}
            onPreviousStep={onPreviousStepForStepper}
          />,
          ...userCardTypeSteps(
            selectedCardSteps as EUICardType,
            userName,
            onNextStepForStepper,
            onCreateCard,
          ),
        ]}
      />
    </div>
  );
};

export default AssignedCardStepper;
