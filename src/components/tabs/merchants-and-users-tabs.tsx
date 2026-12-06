import classNames from 'classnames';
import { formatCurrency } from 'utils/numberUtils';

import { Avatar } from '../avatar';
import { P } from '../typography';

import { MerchantAndUsersTabProps } from './tabs-interface';

export const MerchantAndUsersTabs: React.FC<MerchantAndUsersTabProps> = ({
  name,
  image,
  currencyCode,
  amount,
  percentage,
  disabled,
  className,
  onClick,
}) => {
  return (
    <div
      className={classNames('mb-5 flex w-[500px] items-center justify-between rounded-lg p-4', {
        'bg-gray-dark text-gray opacity-90': disabled,
        'text-white hover:bg-primary-purple active:bg-secondary-dark-blue': !disabled,
        [`${className}`]: className,
      })}
      onClick={onClick}>
      <div className="flex items-center">
        <div className={` ${disabled && 'opacity-40'}  `}>
          <Avatar name={name} src={image} size="xsmall" />
        </div>
        <P className="ml-4">{name}</P>
      </div>
      <P semibold className="flex items-center">
        {formatCurrency(amount, currencyCode)} / {percentage}%
      </P>
    </div>
  );
};
