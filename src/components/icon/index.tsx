import SVG from 'react-inlinesvg';
import classNames from 'classnames';
import { useAppDispatch, useAppSelector } from 'hooks';
import { selectSVG, setSVG } from 'modules/app/_store/appSlice';
import { SVGAbortController } from 'helpers/SVGAbortController';

export interface IconProps {
  name:
    | 'added'
    | 'add-from'
    | 'additional-settings'
    | 'add-money'
    | 'add-note'
    | 'service'
    | 'meals'
    | 'address'
    | 'all-cards'
    | 'arrow-left'
    | 'arrow-right'
    | 'attach'
    | 'bag'
    | 'bank'
    | 'bills'
    | 'calendar'
    | 'camera'
    | 'card-details'
    | 'cards'
    | 'car'
    | 'cash'
    | 'check'
    | 'category'
    | 'cloud-service'
    | 'company'
    | 'contact-payment'
    | 'cross'
    | 'danger-circle'
    | 'danger'
    | 'dark-mode'
    | 'dashboard'
    | 'delete'
    | 'department'
    | 'download'
    | 'dots'
    | 'info'
    | 'edit-square'
    | 'edit-pen'
    | 'entertainment'
    | 'equipment-and-materials'
    | 'expenses'
    | 'filter'
    | 'fi_delete'
    | 'globe'
    | 'hide'
    | 'home'
    | 'id-number'
    | 'in-person'
    | 'in-person-payment'
    | 'lock'
    | 'logout'
    | 'mail'
    | 'map'
    | 'marketing'
    | 'mark'
    | 'merchant'
    | 'menu'
    | 'missing-information'
    | 'no-attachment'
    | 'no-attachment-fill'
    | 'more'
    | 'notification'
    | 'office'
    | 'operating-address'
    | 'other'
    | 'passcode'
    | 'payment-method'
    | 'phone-new'
    | 'phone'
    | 'large-plus'
    | 'plus'
    | 'plus-square'
    | 'profile-nickname'
    | 'receipt'
    | 'restore'
    | 'tooltip-arrow'
    | 'revoke'
    | 'search'
    | 'send'
    | 'show'
    | 'snow-flake'
    | 'support'
    | 'suspended'
    | 'tax-number'
    | 'local-cash-withdrawals'
    | 'travel'
    | 'teams'
    | 'top-bar-menu'
    | 'transactions'
    | 'topup'
    | 'tag'
    | 'unlock'
    | 'upload'
    | 'wallet'
    | 'warning'
    | 'xpence-card'
    | 'copy'
    | 'power'
    | 'cloud'
    | 'allTransactions'
    | 'inTransactions'
    | 'outTransactions'
    | 'rotate-right'
    | 'min-max'
    | undefined;

  className?: React.HTMLAttributes<HTMLOrSVGElement>['className'];
  includeStroke?: boolean;
  size?: 'small' | 'medium' | 'large';
  onClick?: React.MouseEventHandler<SVGElement>;
}

export const Icon = ({
  name,
  size = 'medium',
  includeStroke = false,
  className = 'text-blue-800 dark:text-white',
  onClick,
}: IconProps) => {
  const dispatch = useAppDispatch();
  const storedSVG = useAppSelector(selectSVG)(name || '');
  const abortController = SVGAbortController.create(name);
  const signal = abortController.signal;

  /*************/
  let isFillIcon = false;
  switch (name) {
    case 'add-note':
    case 'attach':
    case 'allTransactions':
    case 'bank':
    case 'cards':
    case 'car':
    case 'bag':
    case 'cash':
    case 'in-person-payment':
    case 'equipment-and-materials':
    case 'cloud-service':
    case 'contact-payment':
    case 'cross':
    case 'dark-mode':
    case 'entertainment':
    case 'expenses':
    case 'globe':
    case 'id-number':
    case 'in-person':
    case 'marketing':
    case 'mark':
    case 'travel':
    case 'office':
    case 'payment-method':
    case 'phone-new':
    case 'search':
    case 'wallet':
    case 'logout':
    case 'xpence-card':
    case 'transactions':
    case 'category':
    case 'service':
    case 'meals':
    case 'local-cash-withdrawals':
    case 'topup':
    case 'copy':
    case 'power':
    case 'dots':
    case 'tooltip-arrow':
    case 'warning':
    case 'rotate-right':
      isFillIcon = true;
  }

  /*************/
  const cls = classNames({
    'w-4 h-4': size === 'small',
    'w-6 h-6': size === 'medium',
    'w-10 h-10': size === 'large',
    '[&_path]:fill-current': isFillIcon,
    '[&_path]:stroke-transparent': isFillIcon && !includeStroke,
    '[&_path]:fill-transparent [&_path]:stroke-current': !isFillIcon,
    [`${className}`]: className,
  });

  if (storedSVG?.content) return <SVG src={storedSVG?.content} onClick={onClick} className={cls} />;

  return (
    <SVG
      cacheRequests
      className={cls}
      onClick={onClick}
      src={`/assets/icons/${name}.svg`}
      fetchOptions={{ signal: signal }}
      loader={<div className={className} />}
      preProcessor={(content: string) => {
        dispatch(setSVG({ name: name || '', content, isFetching: false }));
        abortController.abort();
        return content;
      }}
    />
  );
};
