import { PASSCODE_LENGTH } from 'constants/passcodes';
import { AnimatedNumPad, Button } from 'components';
import { useCoupledNumPad } from 'components/hooks';
import { ErrorSnackbar } from 'components/snackBar';
import { ROUTES } from 'enums/routes';
import { useCrypto, useEncrypt } from 'hooks';
import { AuthAPI } from 'modules/auth/_api';
import { mocksEnabled } from 'mocks/adapter';
import { DEMO_PASSCODE } from 'mocks/data';
import { useEffect, useRef } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import { ILoginContext } from '../loginPage';
import LoginDrawerContent from '../_components/LoginDrawerContent';

const PassConfirmView = () => {
  const navigate = useNavigate();
  const encrypt = useEncrypt();
  const Crypto = useCrypto();
  const formRef = useRef<HTMLFormElement>(null);
  const { AnimatedNumPadProps, PinInputGroup, pinCode, clearPinCode } = useCoupledNumPad({
    inputCount: PASSCODE_LENGTH,
    openNumPad: true,
    initialCode: mocksEnabled ? DEMO_PASSCODE : '',
  });
  const [formData, setFormData, setCurrentStep] = useOutletContext<ILoginContext>();

  const { mutate: requestOtp, isLoading } = AuthAPI.useRequestOtp({
    onSuccess: otpResponse => {
      setFormData(state => ({
        ...state,
        loginToken: otpResponse.LoginToken,
        last4DigitsPhoneNumber: otpResponse.Last4DigitsPhoneNumber,
      }));
      navigate(ROUTES.LOGIN_CODE);
    },
    onError(error) {
      // Clear passcode.
      clearPinCode();

      // TODO: fix this workaround by sending unique error codes and map them from the FE.
      if (
        error?.response?.data?.technicalMessage ===
        'Attempted to perform an unauthorized operation.'
      ) {
        ErrorSnackbar('Incorrect email or passcode, please try again!');
      } else if (error?.response?.data?.technicalMessage) {
        ErrorSnackbar(error.response.data.technicalMessage);
      } else {
        ErrorSnackbar('Something went wrong, please try again!');
      }
    },
  });

  /**
   * Confirm function to update the outlet context with the pin code
   * todo: you may need to rename pinCode to match the API
   */
  const handleConfirm = () => {
    const newPin = pinCode.join('').toString();
    setFormData(state => ({ ...state, pinCode: newPin }));

    Crypto.generateKeyPair().then(keyPair => {
      Crypto.exportCryptoKey(keyPair?.publicKey).then(async publicKey => {
        requestOtp({
          Email: formData.email,
          PasswordEncrypted: encrypt(newPin || ''),
          PublicKey: publicKey || '',
        });
      });
    });
  };

  useEffect(() => {
    if (!formData.email) navigate(ROUTES.LOGIN);

    setCurrentStep(2);
  }, []);

  return (
    <LoginDrawerContent
      title="Enter your 6-digit passcode"
      subtitle={
        mocksEnabled
          ? 'This is a demo, so any 6 digits work. The passcode is already filled in.'
          : 'This code keeps your Xpence account safe'
      }>
      <div className="mt-8 flex flex-col gap-8 [&_*]:select-none">
        <div className="flex flex-col gap-2">
          <form
            ref={formRef}
            className="flex max-w-full flex-row items-center justify-center gap-2"
            onSubmit={e => e.preventDefault()}>
            <PinInputGroup />
          </form>
        </div>
        <AnimatedNumPad {...AnimatedNumPadProps} />
        <Button
          variant="primary"
          size="large"
          disabled={pinCode.length < PASSCODE_LENGTH || isLoading}
          fullWidth
          onClick={handleConfirm}
          className="select-none dark:hover:bg-primary-purple-hover">
          {isLoading ? <ClipLoader color="inherit" /> : 'Confirm'}
        </Button>
      </div>
    </LoginDrawerContent>
  );
};

export default PassConfirmView;
