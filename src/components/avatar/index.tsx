import classNames from 'classnames';
import { getInits } from 'utils/stringUtils';
type avatarSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xLarge';

export interface AvatarProps {
  src?: string;
  name: string;
  className?: string;
  placeholderClassName?: React.HTMLAttributes<HTMLDivElement>['className'];
  size?: avatarSize;
  diameter?: string;
}

const avatarSizesStyles: { [key in avatarSize]: string } = {
  xsmall: 'w-[32px] h-[32px]',
  small: 'w-[40px] h-[40px]',
  medium: 'w-[50px] h-[50px] text-2xl',
  large: 'w-[90px] h-[90px] text-4xl',
  xLarge: 'w-[100px] h-[100px] text-4xl',
};

export const Avatar = ({
  src,
  name,
  className,
  placeholderClassName,
  diameter,
  size = 'medium',
}: AvatarProps) => {
  const dimensions = avatarSizesStyles[size];

  if (src) {
    return (
      <img
        className={classNames('rounded-full bg-gray-dark object-cover', {
          [dimensions]: !diameter?.length,
          [`${className}`]: !!className,
        })}
        style={(diameter?.length && { width: diameter, height: diameter }) || {}}
        src={src}
        alt="Rounded avatar"
      />
    );
  }

  return (
    <div
      className={classNames(
        'relative inline-flex items-center justify-center',
        'overflow-hidden rounded-full',
        'bg-secondary-space-blue dark:border-[0.5px]',
        placeholderClassName,
        { [dimensions]: !diameter?.length },
      )}
      style={(diameter?.length && { width: diameter, height: diameter }) || {}}>
      <span className="text-base font-bold text-soft-white">{getInits(name)}</span>
    </div>
  );
};
