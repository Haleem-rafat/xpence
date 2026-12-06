import { Button, Input } from 'components';
import { ROUTES } from 'enums/routes';
import { mocksEnabled } from 'mocks/adapter';
import { DEMO_EMAIL } from 'mocks/data';
import { useEffect, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { ILoginContext } from '../loginPage';
import LoginDrawerContent from '../_components/LoginDrawerContent';

const EnterMailView = () => {
  const navigate = useNavigate();
  const [formData, setFormData, setCurrentStep] = useOutletContext<ILoginContext>();

  const [email, setEmail] = useState({
    value: formData.email || (mocksEnabled ? DEMO_EMAIL : ''),
    isValid: false,
  });

  const emailRgx =
    /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
  const checkValidation = () => {
    const isValidRgx = emailRgx.test(email.value);
    if (isValidRgx) {
      setEmail(state => ({ ...state, isValid: true }));
    } else {
      setEmail(state => ({ ...state, isValid: false }));
    }
  };

  const loginBtnHandler = (
    e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.preventDefault();

    if (email.isValid) {
      setFormData((state: { [x: string]: string }) => ({ ...state, email: email.value }));
      navigate(ROUTES.LOGIN_CONFIRM);
    }
  };
  useEffect(() => {
    setCurrentStep(1);
  }, []);

  useEffect(() => {
    checkValidation();
  }, [email.value]);

  return (
    <LoginDrawerContent
      title="Login to Xpence"
      subscript="beta"
      subtitle="Welcome back! Please enter your business email to log into your Xpence account">
      <form className="mt-8 flex flex-col gap-6" onSubmit={loginBtnHandler}>
        <Input
          title="Email"
          placeHolder=""
          type="email"
          width="w-full"
          autoFocus
          autoComplete="off"
          value={email.value}
          onChange={e => setEmail(state => ({ ...state, value: e.target.value }))}
        />
        <Button
          disabled={!email.isValid}
          variant="primary"
          size="large"
          className="dark:hover:bg-primary-purple-hover"
          fullWidth
          onClick={loginBtnHandler}>
          Login
        </Button>
      </form>
      {/* //TODO: uncomment when register page is provided */}
      {/* <div className="mt-6 flex flex-row justify-center gap-4">
        <span>Not an Xpence user yet?</span>
        <Link to="" className="underline hover:text-secondary-blue">
          Sign up today
        </Link>
      </div> */}
    </LoginDrawerContent>
  );
};

export default EnterMailView;
