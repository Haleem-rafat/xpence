import { ECountryCode, countries, countriesMeta, defaultCountryCode } from 'constants/countries';
import * as Select from '@radix-ui/react-select';
import { Icon } from 'components';
import React, { useEffect, useRef, useState } from 'react';
import cx from 'classnames';
import { CountryFlag } from 'components/flags/flags';
import useLocalStorage, { localStorageKeys } from 'hooks/useLocalstorage';
import { useDiscovery } from 'hooks';

const RegionSelect: React.FC = () => {
  const [country, setCountry] = useLocalStorage(localStorageKeys.country, defaultCountryCode);
  const selectRef = useRef<HTMLDivElement>(null);
  const selectTriggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const { getConfig } = useDiscovery({ country, enabled: false });

  const handleRegionChange = (countryCode: ECountryCode) => {
    setCountry(countryCode);
  };

  useEffect(() => {
    if (country) getConfig();
  }, [country]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!selectTriggerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [selectTriggerRef]);

  return (
    <Select.Root value={country} onValueChange={handleRegionChange} open={isOpen}>
      <div
        ref={selectRef}
        className="relative z-20 [&>div]:!top-16 [&>div]:!right-8 [&>div]:!left-auto
          [&>div]:!z-20 [&>div]:!h-full [&>div]:!w-32 [&>div]:!min-w-[auto]"></div>
      <Select.Trigger
        className="flex flex-row items-center justify-center bg-transparent"
        aria-label={country}
        onClick={() => setIsOpen(true)}
        ref={selectTriggerRef}>
        <Select.Value aria-label={country}>
          <CountryFlag country={countriesMeta[country as ECountryCode]?.flag} size="large" />
        </Select.Value>
        <Select.Icon className="ml-2">
          <Icon name="arrow-right" className="rotate-90" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal container={selectRef.current}>
        <Select.Content>
          <Select.Viewport className="rounded-lg bg-white p-2 shadow-lg dark:bg-gray-800">
            <Select.Group>
              {countries.map(countryCode => (
                <Select.Item
                  key={countryCode + '-region'}
                  value={countryCode}
                  disabled={countryCode === country}
                  className={cx(
                    'relative flex items-center rounded-md px-8 py-2 text-sm font-medium text-gray-700 focus:bg-gray-100 dark:text-gray-300 dark:focus:bg-gray-900',
                    'radix-disabled:opacity-50',
                    'radix-highlighted:cursor-pointer radix-highlighted:bg-secondary-dark-blue/70',
                    'select-none focus:outline-none',
                  )}>
                  <Select.ItemIndicator className="absolute left-2 inline-flex items-center">
                    <Icon name="check" size="medium" className="text-black" />
                  </Select.ItemIndicator>
                  <Select.ItemText>
                    <CountryFlag country={countriesMeta[countryCode]?.flag} size="large" />
                  </Select.ItemText>
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
};

export default RegionSelect;
