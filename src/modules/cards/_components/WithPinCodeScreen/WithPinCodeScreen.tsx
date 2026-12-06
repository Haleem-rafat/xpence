import { PASSCODE_LENGTH } from 'constants/passcodes';
import { AnimatedNumPad, Button, H2, P } from 'components';
import { useState } from 'react';
import { useCoupledNumPad } from 'components/hooks';

const WithPinCodeScreen = ({ children }: { children: React.ReactNode }) => {
  const { AnimatedNumPadProps, PinInputGroup, pinCode } = useCoupledNumPad({
    inputCount: PASSCODE_LENGTH,
  });
  const [isConfirmed, setIsConfirmed] = useState(false);

  const onConfirmHandler = () => {
    //todo: checks before confirmation
    setIsConfirmed(true);
  };

  if (isConfirmed) return <>{children}</>;

  return (
    <div className="dark">
      <div className="mb-4 flex flex-col items-center justify-center pt-7">
        <H2>Please confirm that it’s you</H2>
        <P className="pt-2">Enter your password</P>
      </div>
      <div className="mt-4 mb-8 flex flex-row items-center justify-between">
        <PinInputGroup />
      </div>
      <AnimatedNumPad {...AnimatedNumPadProps} />
      <Button
        variant="primary"
        size="large"
        disabled={pinCode.length < PASSCODE_LENGTH}
        fullWidth
        onClick={onConfirmHandler}
        className="select-none">
        Confirm
      </Button>
    </div>
  );
};

export default WithPinCodeScreen;
