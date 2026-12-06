import { ECountryCode, countries, countriesMeta } from 'constants/countries';
import { useEffect, useState } from 'react';
import classNames from 'classnames';
import { Button, SearchInput } from 'components';
import { CountryFlag } from 'components/flags/flags';
import { ROUTES } from 'enums/routes';
import useLocalStorage, { localStorageKeys } from 'hooks/useLocalstorage';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { useDiscovery } from 'hooks';
import { ILoginContext } from '../loginPage';
import LoginDrawerContent from '../_components/LoginDrawerContent';

const CountryListSelectorView = () => {
  const navigate = useNavigate();
  const [country, setCountry] = useLocalStorage(localStorageKeys.country);
  const [, , setCurrentStep] = useOutletContext<ILoginContext>();

  const [search, setSearch] = useState('');
  const [filteredCountries, setFilteredCountries] = useState(countries);

  const { getConfig } = useDiscovery({ country, enabled: false });

  const onCountrySelect = (code: ECountryCode) => {
    setCountry(code);
    navigate(ROUTES.LOGIN_MAIL);
  };

  useEffect(() => {
    setCurrentStep(101);
  }, []);

  useEffect(() => {
    if (country) getConfig();
  }, [country]);

  useEffect(() => {
    setFilteredCountries(
      countries.filter(countryCode => {
        const countryName = countriesMeta[countryCode].name;
        return countryName.toLowerCase().includes(search.toLowerCase());
      }),
    );
  }, [search]);

  return (
    <LoginDrawerContent>
      <div className="flex h-[70vh] flex-col justify-between">
        <div className="flex flex-col gap-4">
          <SearchInput
            fullWidth
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="select region"
            className="mb-8"
            autoFocus
          />

          {filteredCountries.map(countryCode => (
            <Button
              key={countryCode}
              fullWidth
              size="large"
              variant="primary"
              className={classNames('flex flex-row !justify-start gap-4 capitalize', {
                '!bg-transparent hover:!bg-primary-purple': countryCode !== country,
                '!bg-primary-purple': countryCode === country,
              })}
              onClick={() => onCountrySelect(countryCode)}>
              <>
                <CountryFlag country={countriesMeta[countryCode].flag} size="large" />
                {countriesMeta[countryCode].name}
              </>
            </Button>
          ))}
        </div>
        <Button fullWidth size="large" variant="secondary" className="flex flex-col gap-4">
          I don&apos;t have a company yet
        </Button>
      </div>
    </LoginDrawerContent>
  );
};
export default CountryListSelectorView;
