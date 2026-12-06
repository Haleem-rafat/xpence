import { PASSCODE_LENGTH } from 'constants/passcodes';
import { ActionCreatorWithPayload } from '@reduxjs/toolkit';
import { AnimatedNumPad, Button, H2, P } from 'components';
import { useCoupledNumPad } from 'components/hooks';
import { useAppDispatch, useEncrypt } from 'hooks';

interface ConfirmPasswordStepProps {
  title: string;
  message: string;
  actionCreator: ActionCreatorWithPayload<Partial<unknown>>;
  tip?: string;
  onNextStep?: (password: string) => void;
}

export const ConfirmPasswordStep: React.FC<ConfirmPasswordStepProps> = ({
  title = '',
  message = '',
  tip = '',
  actionCreator,
  onNextStep,
}) => {
  const { AnimatedNumPadProps, PinInputGroup, pinCode } = useCoupledNumPad({
    inputCount: PASSCODE_LENGTH,
  });
  const encrypt = useEncrypt();
  const dispatch = useAppDispatch();

  return (
    <div className="dark mb-8">
      <div className="mt-8 text-white">
        <H2>{title}</H2>
      </div>
      <P className="mt-2 text-white">{message}</P>
      <div className="mt-3 flex items-center justify-center">
        <PinInputGroup />
      </div>
      <div className="dark my-8">
        <AnimatedNumPad {...AnimatedNumPadProps} />
      </div>
      <div className="mt-4 mb-8 flex items-start  justify-between">
        <div className="w-[350px] font-medium">{tip}</div>
        {/* <P className="float-right cursor-default text-white underline">Forgot password?</P> */}
      </div>

      <Button
        size="large"
        variant="primary"
        fullWidth
        disabled={pinCode.length < PASSCODE_LENGTH}
        onClick={() => {
          const encryptedText = encrypt(pinCode.join(''));
          dispatch(actionCreator({ password: encryptedText }));
          onNextStep && onNextStep(encryptedText);
        }}>
        Confirm
      </Button>
    </div>
  );
};
