import { useNavigate } from 'react-router-dom';
import { H1, H2, Icon, Illustration, P } from 'components';
import { ROUTES } from 'enums/routes';
import { useMatchIllustration } from './_hooks';
import XpenceLogo from './_assets/XpenceLogo.png';

const UnauthorizedLoginPage = () => {
  const navigate = useNavigate();
  const illustration = useMatchIllustration();

  return (
    <div className="flex h-screen w-screen flex-row">
      <div className="grid h-full w-1/2 place-items-center py-16 px-8">{illustration}</div>

      <div className="dark flex h-full w-1/2 flex-col gap-6 overflow-y-auto bg-secondary-space-blue pb-8 text-white">
        <div className="flex flex-row justify-between p-8 pb-1">
          <img className="h-7 w-[100px]" src={XpenceLogo} />
        </div>

        <a
          className="mx-8 my-4 flex w-fit cursor-pointer flex-row items-center justify-start gap-1 hover:text-secondary-blue"
          onClick={() => navigate(ROUTES.LOGIN)}>
          <Icon name="arrow-right" className="rotate-180" />
          Go back
        </a>

        <div className="flex flex-col items-center gap-20 px-12 text-center">
          <div className="flex flex-col gap-2">
            <H1>Sorry</H1>
            <P>
              Currently only Admin accounts can access the web platform. While we work hard to
              release it to all account types, please login to the Xpence mobile app from below
            </P>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="flex w-fit bg-white p-12">
              <Illustration name="Verify Identity" width="200px" height="200px" />
            </div>

            <div className="flex max-w-md flex-col gap-2">
              <H2>Login to Xpence mobile app</H2>
              <P>
                Scan the QR code and download the Xpence app and you can login with your Xpence
                account
              </P>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedLoginPage;
