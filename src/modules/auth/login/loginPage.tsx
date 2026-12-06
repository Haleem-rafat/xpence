import { breakpoint } from 'constants/breakpoints';
import { Icon } from 'components';
import { useMediaQuery } from 'hooks';
import { useCallback, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import XpenceLogo from './_assets/XpenceLogo.png';
import RegionSelect from './_components/RegionSelect';
import { useMatchIllustration, useNavigateBack } from './_hooks';

// update the form data interface with the login steps
interface IFormData {
  step: number;
  [s: string]: any;
}

export type ILoginContext = [
  IFormData,
  React.Dispatch<React.SetStateAction<{ [x: string]: any }>>,
  (step: number) => React.Dispatch<React.SetStateAction<{ [x: string]: any }>>,
];

/**
 * Login\
 * `0    `- main (country)\
 * `0.1  `- selector list\
 * `1    `- enter mail\
 * `2    `- passcode confirm\
 * `2.1  `- check your mobile application\
 * `3    `- verification code
 *
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const prevRoute = useNavigateBack();
  const illustration = useMatchIllustration();
  const isSmallerScreen = useMediaQuery(breakpoint.mobile, 760);

  // to share and update form data accross all steps
  // step: refers to the current view step number, 0 is the main login page "first page"
  // navigation between views is not related to step count
  const [formData, setFormData] = useState<IFormData>({ step: 0 });

  // steps        : 1-...
  // middle steps : 101-...
  const setCurrentStep = useCallback(
    (step: number) => setFormData(state => ({ ...state, step })),
    [setFormData],
  );

  return (
    <div className="flex h-screen w-full flex-row tablet:w-screen ">
      <div
        className={classNames('grid h-full place-items-center px-4 py-16 desktop:px-8', {
          hidden: isSmallerScreen,
          'grid w-1/2': !isSmallerScreen,
        })}>
        {illustration}
      </div>

      <div
        className={classNames(
          'dark flex h-full min-w-[150px] flex-col gap-6 overflow-y-auto bg-secondary-space-blue pb-8 text-white',
          { 'w-1/2': !isSmallerScreen, 'w-full': isSmallerScreen },
        )}>
        <div className="flex flex-row items-center justify-between p-8 pb-1">
          <img className="h-[27px] w-[100px]" src={XpenceLogo} />

          {/* region select should be updated to the previous "RegionSelectView" with formData.step */}
          {((formData.step === 1 || formData.step === 2) && <RegionSelect />) || (
            <div className="m-3 h-5"></div>
          )}
        </div>

        {(+formData.step >= 2 && (
          <a
            className="mx-8 my-4 flex w-fit cursor-pointer flex-row items-center justify-start gap-1 hover:text-secondary-blue"
            onClick={() => navigate(prevRoute)}>
            <Icon name="arrow-right" className="rotate-180" />
            Go back
          </a>
        )) || <div className="mx-8 my-6"></div>}

        <div className="mx-4 grow">
          <Outlet context={[formData, setFormData, setCurrentStep]} />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
