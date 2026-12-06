import { FC, MouseEventHandler, useEffect, useState } from 'react';
import { CardCreatedStep } from 'modules/cards/_components/newCardSteps/cardCreatedStep';
import { useAppDispatch, useAppSelector } from 'hooks';
import {
  resetCreateCardForm,
  selectCreateCardForm,
  updateCreateCardForm,
} from 'modules/cards/_store/cardsSlice';
import SelectMemberStep from 'modules/cards/_components/newCardSteps/SelectMemberStep';
import ForWhichUser from 'modules/cards/_components/newCardSteps/ForWhichUser';
import AssignedCardStepper from 'modules/cards/_components/newCardSteps/AssignedCardStepper';
import { Cards } from 'modules/cards/_api/cards';

export interface NewCardProps {
  onClose: MouseEventHandler<SVGElement>;
}
export enum EUserType {
  EMPLOYEE = 'employee',
  SELF = 'self',
}

export const NewCard: FC<NewCardProps> = ({ onClose }) => {
  const dispatch = useAppDispatch();

  const [step, setStep] = useState(0);
  const [user, setUser] = useState<EUserType>(EUserType.SELF);

  const cardForm = useAppSelector(selectCreateCardForm);

  const {
    mutate: createCard,
    isLoading: isCreatingCard,
    isSuccess: isCardCreated,
    isError: isCardCreationError,
    error: cardCreationError,
    data: cardCreationData,
    status: creationStatus,
  } = Cards.useCreateNewCard();

  const handleCreateCard = (password: string) => {
    createCard({ ...cardForm, password });
  };

  const resetGlogalSteper = () => {
    setStep(0);
  };

  const onNextStep = () => {
    setStep(step => step + 1);
  };

  const onPreviousStep = () => {
    setStep(step => step - 1);
  };

  useEffect(() => {
    dispatch(
      updateCreateCardForm({
        id: cardCreationData?.Id,
        loading: isCreatingCard,
        error: isCardCreationError,
        errorResponse: cardCreationError,
        success: isCardCreated,
      }),
    );
  }, [creationStatus, cardCreationError, cardCreationData]);

  useEffect(() => {
    return () => {
      dispatch(resetCreateCardForm());
    };
  }, []);

  if (step === 0) {
    return <ForWhichUser onDrawerClose={onClose} onNextStep={onNextStep} setUser={setUser} />;
  }

  // SELF ISSUE FLOW
  if (user === 'self') {
    if (step === 1) {
      return (
        <AssignedCardStepper
          onNextStep={onNextStep}
          onPreviousStep={onPreviousStep}
          onCreateCard={handleCreateCard}
        />
      );
    } else if (step === 2) {
      return <CardCreatedStep resetGlobalStepper={resetGlogalSteper} onClose={onClose} />;
    }

    // EMPLOYEE ISSUE FLOW
  } else if (user === 'employee') {
    if (step === 1) {
      return <SelectMemberStep onNextStep={onNextStep} onPreviousStep={onPreviousStep} />;
    } else if (step === 2) {
      return (
        <AssignedCardStepper
          onNextStep={onNextStep}
          onPreviousStep={onPreviousStep}
          onCreateCard={handleCreateCard}
        />
      );
    } else if (step === 3) {
      return <CardCreatedStep resetGlobalStepper={resetGlogalSteper} onClose={onClose} />;
    }
  }

  return null;
};
