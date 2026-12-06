import { useEffect, useState } from 'react';
import classNames from 'classnames';
import { useAppSelector } from 'hooks';
/* components */
import { cardStateMap, ECardState } from 'enums/cardStateEnums';
import { Toggle } from 'components/controls/toggle';
import { Icon, IconProps } from 'components/icon';
import CirlceTailSpinner from 'components/Loaders/CirlceTailSpinner/CirlceTailSpinner';
import { P } from 'components/typography';
import { selectCardShown } from 'modules/cards/_store/userCardsSlice';

interface SetControlsCardProps {
  icon: IconProps['name'];
  title: string;
  readOnly: boolean;
  descriptionEnabled: JSX.Element;
  descriptionDisabled: JSX.Element;
  checked: boolean;
  isGrayedOut?: boolean;
  onChange: () => void;
  isLoading?: boolean;
}

const SetControlsCard: React.FC<SetControlsCardProps> = ({
  icon,
  title,
  readOnly,
  descriptionEnabled,
  descriptionDisabled,
  checked,
  isGrayedOut,
  onChange,
  isLoading,
}) => {
  const [value, setValue] = useState(checked);

  const shownCard = useAppSelector(selectCardShown);
  const isToggleDisabled =
    isLoading || cardStateMap[shownCard?.CardStatus] === ECardState.FROZEN || readOnly;

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!readOnly) {
      setValue(e.target.checked);
      onChange();
    }
  };

  useEffect(() => {
    setValue(checked);
  }, [checked]);

  return (
    <div
      className={classNames(
        'mb-2 min-h-[101px] w-full px-8 py-6',
        'rounded-lg border-[1px] border-gray-light',
        'bg-soft-white dark:bg-secondary-space-blue',
        'text-secondary-space-blue dark:text-soft-white',
        { 'opacity-40': isGrayedOut },
      )}>
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center justify-between">
          <div>
            <Icon
              name={icon}
              className="fill-secondary-space-blue text-secondary-space-blue dark:fill-soft-white dark:text-soft-white"
            />
          </div>
          <div className="ml-4 mr-auto flex flex-col items-start justify-start">
            <P className="font-normal">{title}</P>

            <P className="mt-2 hidden tablet:block" small>
              {value ? descriptionDisabled : descriptionEnabled}
            </P>
          </div>
        </div>

        {isLoading ? (
          <CirlceTailSpinner color="primary" size="sm" />
        ) : (
          <Toggle
            defaultChecked={value}
            checked={value}
            onChange={handleOnChange}
            disabled={isToggleDisabled}
          />
        )}
      </div>
    </div>
  );
};

export default SetControlsCard;
