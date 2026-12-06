import { countriesMeta, ECountryCode } from 'constants/countries';
import { useEffect } from 'react';
import { Button } from 'components';
import { CountryFlag } from 'components/flags/flags';
import { ROUTES } from 'enums/routes';
import { useNavigate, useOutletContext } from 'react-router-dom';
import useLocalStorage, { localStorageKeys } from 'hooks/useLocalstorage';
import { ILoginContext } from '../loginPage';
import LoginDrawerContent from '../_components/LoginDrawerContent';

const SelectRegionView = () => {
  const navigate = useNavigate();
  const [country, setCountry] = useLocalStorage(localStorageKeys.country);
  const [, , setCurrentStep] = useOutletContext<ILoginContext>();

  useEffect(() => {
    setCurrentStep(0);

    if (country) navigate(ROUTES.LOGIN_MAIL);
  }, []);

  const handleCountrySelection = (countryCode: ECountryCode) => {
    setCountry(countryCode);
    navigate(ROUTES.LOGIN_MAIL);
  };

  return (
    <LoginDrawerContent
      title="Welcome to Xpence"
      subscript="beta"
      subtitle="Please select the country where your business is registered.">
      <div className="mt-8 flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <Button
            fullWidth
            size="large"
            variant="secondary"
            className="flex h-32 flex-col gap-4"
            onClick={() => handleCountrySelection(ECountryCode.UAE)}>
            <CountryFlag country={countriesMeta[ECountryCode.UAE].flag} size="large" />
            <div>{countriesMeta[ECountryCode.UAE].name}</div>
          </Button>

          <div className="flex flex-row items-center justify-center gap-6 text-gray">
            <div className="w-24 border-2 border-gray"></div>
            <div>or</div>
            <div className="w-24 border-2 border-gray"></div>
          </div>

          <Button
            fullWidth
            size="large"
            variant="secondary"
            className="flex h-32 flex-col gap-4"
            onClick={() => handleCountrySelection(ECountryCode.BAHRAIN)}>
            <CountryFlag country={countriesMeta[ECountryCode.BAHRAIN].flag} size="large" />
            <div>{countriesMeta[ECountryCode.BAHRAIN].name}</div>
          </Button>
        </div>

        {/* <div className="mt-4 flex flex-col gap-6">
          <Button
            fullWidth
            size="large"
            variant="primary"
            className="flex flex-col gap-4 dark:hover:bg-primary-purple-hover"
            onClick={() => navigate(ROUTES.LOGIN_COUNTRIES)}>
            Search country
          </Button>
          <Button fullWidth size="large" variant="secondary" className="flex flex-col gap-4">
            I don&apos;t have a company yet
          </Button>
        </div> */}
      </div>
    </LoginDrawerContent>
  );
};

export default SelectRegionView;
