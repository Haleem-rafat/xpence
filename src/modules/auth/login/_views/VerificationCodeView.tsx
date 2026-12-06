import { OTP_LENGTH } from 'constants/passcodes';
import classNames from 'classnames';
import { Button, H3, P } from 'components';
import { ErrorSnackbar, SuccessSnackbar } from 'components/snackBar';
import { PinInputGroup } from 'components/V2.0/DataInput/PinInputCode/PinInputCode';
import { ROUTES } from 'enums/routes';
import { useAppDispatch, useAuth, useCrypto, useEncrypt, useLocalStorage } from 'hooks';
import { localStorageKeys } from 'hooks/useLocalstorage';
import { setBusinessFeatures, setFeatures } from 'modules/app/_store/appSlice';
import { AuthAPI } from 'modules/auth/_api';
import moment from 'moment';
import { mocksEnabled } from 'mocks/adapter';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import { ERole } from 'shared/types';
import { ILoginContext } from '../loginPage';
import LoginDrawerContent from '../_components/LoginDrawerContent';

const VerificationCodeView = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const encrypt = useEncrypt();
  const Crypto = useCrypto();
  const { setAuthTokens } = useAuth();
  const [formData, setFormData, setCurrentStep] = useOutletContext<ILoginContext>();
  const [resendTimer, setResendTimer] = useState(0);
  const [, setUserFeatures] = useLocalStorage(localStorageKeys.features, []);
  const [, setLocalBusinessFeatures] = useLocalStorage(localStorageKeys.businessFeatures, []);

  const [lastAction, setLastAction] = useState<'add' | 'erase'>('add');
  const demoCode = mocksEnabled ? '482915'.split('') : [];
  const [pinCode, setPinCode] = useState<(string | number)[]>(demoCode);
  const [seenCode, setSeenCode] = useState<(number | string)[]>(demoCode.map(() => '*'));

  const inputRefs = useRef([...Array(OTP_LENGTH)]);

  const preventRequestDuration = moment.duration(resendTimer, 'seconds');
  const preventRequestMinutes = Math.floor(preventRequestDuration.asMinutes());
  const preventRequestSeconds = preventRequestDuration.seconds();

  const { mutate: login, isLoading } = AuthAPI.useLogin({
    onSuccess: loginResponse => {
      if (loginResponse.UserInfo.RoleInBusiness !== ERole.EMPLOYEE) {
        setAuthTokens({
          token: loginResponse.AccessToken,
          tokenExpiry: loginResponse.AccessTokenExpiration,
          refreshToken: loginResponse.RefreshToken,
          refreshTokenExpiry: loginResponse.RefreshTokenExpiration,
        });

        setUserFeatures(loginResponse.UserInfo.Features);
        setLocalBusinessFeatures(loginResponse.UserInfo.BusinessAllowances);

        dispatch(setFeatures(loginResponse.UserInfo.Features));
        dispatch(setBusinessFeatures(loginResponse.UserInfo.BusinessAllowances));

        SuccessSnackbar('Welcome Back!');
      } else {
        navigate(ROUTES.LOGIN_UNAUTHORIZED);
      }
    },
    onError(error) {
      // Clear OTP.
      clearPinCode();

      // TODO: fix this workaround by sending unique error codes and map them from the FE.
      if (error?.response?.data?.technicalMessage === 'OtpDoNotMatch') {
        ErrorSnackbar('OTP does not match, please try again!');
      } else if (error?.response?.data?.technicalMessage) {
        ErrorSnackbar(error.response.data.technicalMessage);
      } else {
        ErrorSnackbar('Something went wrong, please try again!');
      }
    },
  });

  const { mutate: requestOtp, isLoading: isOtpRequestLoading } = AuthAPI.useRequestOtp({
    onSuccess: otpResponse => {
      setFormData(state => ({
        ...state,
        loginToken: otpResponse.LoginToken,
        last4DigitsPhoneNumber: otpResponse.Last4DigitsPhoneNumber,
      }));

      SuccessSnackbar(`OTP request sent!\tYou have ${otpResponse.AttemptsLeft} attemps left`);
    },
    onError(error) {
      // Clear passcode.
      clearPinCode();

      // TODO: fix this workaround by sending unique error codes and map them from the FE.
      if (error?.response?.data?.code === 'OtpToFast') {
        const duration = moment.duration(error?.response?.data?.technicalMessage, 'seconds');
        const minutes = Math.floor(duration.asMinutes());
        const remainingSeconds = duration.seconds();
        setResendTimer(error?.response?.data?.technicalMessage);
        const timer = setInterval(() => {
          setResendTimer(prev => {
            if (prev > 0) return prev - 1;
            else {
              clearTimeout(timer);
              return prev;
            }
          });
        }, 1000);
        ErrorSnackbar(
          `You have to wait ${minutes ? minutes + ' minutes' : ''}${
            (!!minutes && !!remainingSeconds && ' and ') || ''
          }${remainingSeconds ? remainingSeconds + ' seconds' : ''} seconds before the next try`,
        );
      } else if (error?.response?.data?.technicalMessage) {
        ErrorSnackbar(error.response.data.technicalMessage);
      } else {
        ErrorSnackbar('Something went wrong, please try again!');
      }
    },
  });

  const handleConfirm = async () => {
    await login({ Otp: pinCode.join('').toString(), LoginToken: formData.loginToken });
  };

  const handleInputClick = () => {
    if (pinCode.length > OTP_LENGTH) {
      setPinCode(code => {
        if (code.length >= 1) return code.slice(0, -1);
        else return code;
      });

      setLastAction('erase');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();

    const inputVal = e.target.value.slice(-1);
    if (isNaN(+inputVal) || !inputVal || pinCode.length === OTP_LENGTH) return;

    setPinCode(state => [...state, inputVal]);
    setLastAction('add');
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    if (['Backspace', 'Delete'].includes(e.code)) {
      setPinCode(code => {
        if (code.length >= 1) return code.slice(0, -1);
        else return code;
      });

      setLastAction('erase');
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const regex = /\d{6}/;
    const copiedText = e.clipboardData.getData('text');
    const extractedCode = copiedText.match(regex)?.[0];

    if (extractedCode) {
      setPinCode([...extractedCode.split('')]);
      setSeenCode([...extractedCode.split('')]);
    }
  };

  const clearPinCode = () => {
    setPinCode([]);
    setSeenCode([]);
  };

  const maskEmail = (email: string) => {
    if (email) {
      const [handle, provider] = email.split('@');
      return 'xxxxx' + handle.slice(Math.ceil(handle.length / 2)) + '@' + provider;
    }

    return '';
  };

  const handleResendOtp = () => {
    if (resendTimer) return;
    Crypto.generateKeyPair().then(keyPair => {
      Crypto.exportCryptoKey(keyPair?.publicKey).then(async publicKey => {
        requestOtp({
          Email: formData.email,
          PasswordEncrypted: encrypt(formData.pinCode || ''),
          PublicKey: publicKey || '',
        });
      });
    });
  };

  useEffect(() => {
    if (!formData.email) navigate(ROUTES.LOGIN);
    setCurrentStep(3);
  }, []);

  useEffect(() => {
    if (lastAction === 'erase') {
      inputRefs.current[pinCode.length]?.focus();
    } else {
      inputRefs.current[pinCode.length]?.focus();
    }

    setSeenCode(
      pinCode.map((item, idx, arr) => {
        if (idx === arr.length - 1) {
          return item;
        } else {
          return '*';
        }
      }),
    );

    const timer = setTimeout(() => {
      setSeenCode(pinCode.map(item => '*'));
    }, 1000);

    return () => clearTimeout(timer);
  }, [pinCode]);

  return (
    <LoginDrawerContent
      title="Enter your OTP"
      subtitle={
        mocksEnabled
          ? 'This is a demo, so no code is sent and any 6 digits work.'
          : 'Please enter the verification code sent to your email address'
      }>
      <div className="flex flex-col gap-6">
        <H3 className="text-center ">{maskEmail(formData.email)}</H3>
        <div className="flex flex-row items-center justify-center gap-2">
          <PinInputGroup
            inputRefs={inputRefs}
            count={OTP_LENGTH}
            valueArr={seenCode}
            containerProps={{
              onClick: handleInputClick,
            }}
            pinInputProps={{
              hideBorder: true,
              disabled: false,
              onChange: handleInputChange,
              onKeyUp: handleKeyUp,
              onPaste: handlePaste,
            }}
          />
        </div>

        <Button
          variant="primary"
          size="large"
          className="dark:hover:bg-primary-purple-hover"
          disabled={pinCode.length < OTP_LENGTH || isLoading || isOtpRequestLoading}
          fullWidth
          onClick={handleConfirm}>
          {isLoading ? <ClipLoader color="inherit" /> : 'Apply'}
        </Button>
        <div className="flex flex-row justify-between px-1">
          <P regular>
            {!resendTimer
              ? 'Haven’t received a code?'
              : `${preventRequestMinutes < 10 ? '0' : ''}${preventRequestMinutes}:${
                  preventRequestSeconds < 10 ? '0' : ''
                }${preventRequestSeconds}`}
          </P>

          <P
            regular
            className={classNames(
              'cursor-pointer select-none underline transition-colors dark:hover:text-gray dark:active:text-gray-dark',
              {
                'pointer-events-none cursor-default opacity-60':
                  !!resendTimer || isOtpRequestLoading || isLoading,
              },
            )}
            onClick={handleResendOtp}>
            Send again
          </P>
        </div>
      </div>
    </LoginDrawerContent>
  );
};

export default VerificationCodeView;
