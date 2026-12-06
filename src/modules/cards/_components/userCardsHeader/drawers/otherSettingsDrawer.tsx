import { FC, useEffect, useState } from 'react';
import { Button, Drawer, H2, Icon, IconProps, P } from 'components';
import RestoreCardSettings from '../../otherSettings/restoreCardSettings/restoreCardSettings';
import WithPinCodeScreen from '../../WithPinCodeScreen/WithPinCodeScreen';

interface OtherSettingsDrawerProps {
  onDimmerClick: React.MouseEventHandler<HTMLDivElement> | undefined;
  isOpen: boolean;
  onClose: () => void;
}

type TSettingsButton = {
  key: ESettingScreens;
  startIcon: IconProps['name'];
  text: string;
};
enum ESettingScreens {
  MAIN = 'main',
  VIEW_PIN = 'viewPin',
  CHANGE_PIN = 'cahngePin',
  CARD_NAME = 'cardName',
  REPORT = 'report',
  RESTORE = 'restore',
}

const settingButtons: Array<TSettingsButton> = [
  // Card nickname is to be added later
  // { key: ESettingScreens.CARD_NAME, text: 'Card nickname', startIcon: 'profile-nickname' },
  { key: ESettingScreens.RESTORE, text: 'Restore card settings', startIcon: 'restore' },
];

const OtherSettingsDrawer: FC<OtherSettingsDrawerProps> = ({ onDimmerClick, isOpen, onClose }) => {
  const [isRestoringCard, setIsRestoringCard] = useState<boolean>(false);
  const [view, setView] = useState<ESettingScreens>();

  const SettingRender = () => {
    switch (view) {
      case ESettingScreens.RESTORE:
        return <RestoreCardSettings onClose={onClose} setIsRestoringCard={setIsRestoringCard} />;
      default:
        return (
          <>
            <div className="mb-4 pt-7">
              <H2>Other settings</H2>
              <P className="pt-2">You can manage your additional settings bellow</P>
            </div>
            {settingButtons.map(settingsBtn => (
              <Button
                key={settingsBtn.key}
                fullWidth
                variant="primary"
                startIcon={settingsBtn.startIcon}
                endIcon="arrow-right"
                className="mt-4 h-[72px]"
                onClick={() => setView(settingsBtn.key)}>
                {settingsBtn.text}
              </Button>
            ))}
          </>
        );
    }
  };

  useEffect(() => {
    setView(ESettingScreens.MAIN);
  }, [isOpen]);

  return (
    <Drawer isOpen={isOpen} onDimmerClick={onDimmerClick}>
      <div className="py-10 text-white">
        <Icon name="cross" onClick={onClose} className="ml-auto cursor-pointer" />
        <SettingRender />
      </div>
    </Drawer>
  );
};

export default OtherSettingsDrawer;
