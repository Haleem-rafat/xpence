import { PINCODE_LENGTH } from 'constants/passcodes';
import { AnimatedNumPad, Button, H2, P } from 'components';
import { useCoupledNumPad } from 'components/hooks';
import { useEncrypt, useAppDispatch } from 'hooks';
import { updateActivateCardForm } from 'modules/cards/_store/cardsSlice';
import { isValidLastFourDigits } from 'utils/cardUtils';

const EnterPinStep: React.FC<{ onNextStep: () => void }> = ({ onNextStep }) => {
  const { AnimatedNumPadProps, PinInputGroup, pinCode } = useCoupledNumPad({
    inputCount: PINCODE_LENGTH,
  });

  // Store options
  const dispatch = useAppDispatch();
  const encrypt = useEncrypt();

  return (
    <div className="pt-8">
      <H2>Set the PIN for card</H2>

      <P className="pt-2">Your PIN is a 4-digits code used for purchases and ATM withdrawals</P>

      <div className="mx-auto mt-8 flex w-full justify-center space-x-5">
        <PinInputGroup />
      </div>
      <div className="dark my-8">
        <AnimatedNumPad {...AnimatedNumPadProps} />
      </div>
      <div className="mt-8">
        <Button
          variant="primary"
          size="large"
          disabled={!isValidLastFourDigits(pinCode.join(''))}
          onClick={() => {
            const encryptedPIN = encrypt(pinCode.join(''));
            dispatch(updateActivateCardForm({ pin: encryptedPIN }));
            onNextStep();
          }}>
          Apply
        </Button>
      </div>
    </div>
  );
};

export default EnterPinStep;
