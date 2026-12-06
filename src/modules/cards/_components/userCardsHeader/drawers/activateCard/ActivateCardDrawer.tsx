import { ConfirmPasswordStep, Drawer, Icon, Stepper } from 'components';
import { FC, useState } from 'react';
import { useAppSelector } from 'hooks';
import { updateActivateCardForm } from 'modules/cards/_store/cardsSlice';
import { selectCardShown } from 'modules/cards/_store/userCardsSlice';

import FourDigitStep from './FourDigitsStep';
import EnterPinStep from './EnterPinStep';
import ActivateCardResultStep from './ActivateCardResultStep';

interface ChangeMaxBalanceLimitProps {
  onDimmerClick: React.MouseEventHandler<HTMLDivElement> | undefined;
  isOpen: boolean;
  onClose: () => void;
}

const ActivateCardDrawer: FC<ChangeMaxBalanceLimitProps> = ({ onDimmerClick, isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);

  const closeDrawer = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    setCurrentStep(0);
    onDimmerClick && onDimmerClick(event);
  };

  return (
    <Drawer isOpen={isOpen} onDimmerClick={closeDrawer}>
      <div className="py-10 text-white">
        <Icon
          name="cross"
          onClick={() => {
            setCurrentStep(0);
            onClose();
          }}
          className="ml-auto cursor-pointer"
        />

        <div className="pt-9">
          <Stepper
            activeIndex={currentStep}
            steps={[
              <FourDigitStep key={'activate-step-0'} onNextStep={() => setCurrentStep(1)} />,
              <EnterPinStep key={'activate-step-1'} onNextStep={() => setCurrentStep(2)} />,

              <ConfirmPasswordStep
                key={'activate-step-2'}
                title="Please confirm that it's you, to successfully activate your card"
                message="Final step to activate your card"
                actionCreator={updateActivateCardForm}
                onNextStep={() => {
                  setCurrentStep(3);
                }}
              />,

              <ActivateCardResultStep key={'activate-step-3'} onCloseDrawer={onClose} />,
            ]}
          />
        </div>
      </div>
    </Drawer>
  );
};

export default ActivateCardDrawer;
