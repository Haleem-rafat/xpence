import { useEffect, useState } from 'react';
import { Button, H3, Illustration, P } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { selectMoveMoneyForm, updateMoveMoneyForm } from 'modules/account/_store/accountSlice';
import { useWalletsAndOperations } from 'modules/account/_hooks/useWalletsAndOperations';

interface MoveMoneyResultStepProps {
  onResetStepper: () => void;
  onClose: () => void;
  onTryAgain: () => void;
  canChange: {
    target: boolean;
    source: boolean;
  };
}

const MoveMoneyResultStep: React.FC<MoveMoneyResultStepProps> = ({
  onResetStepper,
  onClose,
  onTryAgain,
  canChange,
}) => {
  const dispatch = useAppDispatch();
  const moveMoneyForm = useAppSelector(selectMoveMoneyForm);
  const [amount] = useState<number>(moveMoneyForm.amount);

  const { getWallet } = useWalletsAndOperations();

  useEffect(() => {
    if (!moveMoneyForm.loading && !moveMoneyForm.error && moveMoneyForm.success) {
      if (canChange.source)
        dispatch(updateMoveMoneyForm({ source: null, amount: 0, success: false }));
      if (canChange.target)
        dispatch(updateMoveMoneyForm({ target: null, amount: 0, success: false }));
      getWallet();
    }
  }, [moveMoneyForm.success]);

  return (
    <div className="pt-8">
      {moveMoneyForm.loading ? (
        <div className="flex flex-col items-center justify-center">
          <Illustration name="Restore Settings" />
          <H3>Adding money...</H3>
        </div>
      ) : moveMoneyForm.error ? (
        <div className="flex w-full flex-col items-center justify-center">
          <Illustration name="Failure" />

          <div className="flex w-full flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <H3>Top-up failed</H3>
              <P className="max-w-md text-center">
                The top-up has failed, please try again or choose another card for top-up.
              </P>
            </div>
            <div className="flex w-full flex-col items-center gap-4">
              <Button size="large" variant="primary" onClick={onTryAgain} fullWidth>
                Try again
              </Button>
              <Button size="large" variant="secondary" onClick={onResetStepper} fullWidth>
                Add money in another card
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex w-full flex-col items-center justify-center">
          <Illustration name="Success" />

          <div className="flex w-full flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <H3>Top-up completed</H3>
              <P className="max-w-md text-center">
                {`You have successfully transferred 
                ${amount} ${moveMoneyForm.source?.CurrencyCode} 
                ${moveMoneyForm.recipientName ? `to ${moveMoneyForm.recipientName}'s card.` : ''}`}
              </P>
            </div>
            <div className="flex w-full flex-col items-center gap-4">
              <Button size="large" variant="primary" onClick={onResetStepper} fullWidth>
                Add money in another card
              </Button>
              <Button size="large" variant="secondary" onClick={onClose} fullWidth>
                Go back
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoveMoneyResultStep;
