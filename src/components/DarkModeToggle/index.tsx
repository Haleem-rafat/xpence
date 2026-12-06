import React, { useEffect } from 'react';
import { useLocalStorage } from 'hooks';
import { Icon } from 'components/icon';
import { P } from 'components/typography';
import { Toggle } from 'components/controls/toggle';

export enum EAppModes {
  LIGHT = 'light',
  DARK = 'dark',
}

export const DarkModeToggle: React.FC = () => {
  const [appMode, setAppMode] = useLocalStorage('app-mode', EAppModes.LIGHT);

  useEffect(() => {
    const bodyEl = document.getElementsByTagName('body')[0];
    const lightClasses = ['light', 'bg-white'];
    const darkClasses = ['dark', 'bg-secondary-space-blue'];

    if (bodyEl) {
      lightClasses.map(className => {
        bodyEl.classList.toggle(className, appMode === EAppModes.LIGHT);
      });
      darkClasses.map(className => {
        bodyEl.classList.toggle(className, appMode === EAppModes.DARK);
      });
    }
  }, [appMode]);

  return (
    <div className="align-center mb-4 flex gap-4">
      <Icon name="dark-mode" />
      <P>Dark Mode</P>
      <Toggle
        defaultChecked={appMode === EAppModes.DARK}
        checked={appMode === EAppModes.DARK}
        onChange={e => setAppMode(e.currentTarget.checked ? EAppModes.DARK : EAppModes.LIGHT)}
      />
    </div>
  );
};
