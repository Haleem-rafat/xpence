import React from 'react';
import { Icon, IconProps } from 'components/icon';

type ButtonVariant = 'primary' | 'secondary' | 'physicalCard' | 'visaCard';
type ButtonSize = 'large' | 'medium' | 'small';

interface ButtonProps
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  iconGap?: number;
  startIcon?: IconProps['name'];
  endIcon?: IconProps['name'];
  children: JSX.Element | JSX.Element[] | string;
  iconClassName?: string;
}

interface BaseButtonProps {
  buttonStyles: string;
  size: ButtonSize;
  fullWidth: boolean;
  iconGap?: number;
  startIcon?: IconProps['name'];
  endIcon?: IconProps['name'];
  iconClassName?: string;
}

const BaseButton = ({
  iconGap = 5,
  buttonStyles,
  className,
  iconClassName,
  size,
  fullWidth,
  startIcon,
  endIcon,
  children,
  ...props
}: BaseButtonProps &
  React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>) => {
  if (size === 'large') {
    buttonStyles += ` h-16 px-8 py-3 ${fullWidth ? '' : 'w-[500px]'}`;
  } else if (size === 'small') {
    buttonStyles += ' px-2 py-1';
  } else {
    buttonStyles += ' h-14 px-8 py-3';
  }

  if (fullWidth) {
    buttonStyles += ` w-full pl-8 text-left`;

    if (startIcon || endIcon)
      return (
        <button
          className={`flex items-center justify-between gap-3 rounded-lg outline-none transition-colors duration-300 focus:outline-none ${buttonStyles} ${className}`}
          {...props}>
          <span className={`flex items-center gap-${iconGap}`}>
            {startIcon && <Icon name={startIcon} className="" />}
            {children}
          </span>

          {endIcon && <Icon name={endIcon} className="" />}
        </button>
      );
  }

  return (
    <button
      className={`flex items-center justify-center gap-3 rounded-lg outline-none transition-colors duration-300 focus:outline-none ${buttonStyles} ${className} `}
      {...props}>
      {startIcon && <Icon name={startIcon} className={`${iconClassName}`} />}
      {children}
      {endIcon && <Icon size="small" name={endIcon} className={`${iconClassName} `} />}
    </button>
  );
};

interface ButtonTypeProps
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  variant: ButtonVariant;
  size: ButtonSize;
  fullWidth: boolean;
  startIcon?: IconProps['name'];
  endIcon?: IconProps['name'];
  className?: string;
}

const PrimaryButton: React.FC<ButtonTypeProps> = props => {
  const buttonSizesStyles: { [key in ButtonSize]: string } = {
    large: `bg-primary-purple  text-soft-white hover:bg-primary-purple-hover active:bg-primary-purple-active disabled:bg-gray-dark disabled:text-gray-light
        dark:bg-primary-purple dark:hover:bg-secondary-space-blue dark:disabled:bg-gray-dark dark:disabled:text-gray-light`,
    medium: `bg-secondary-space-blue text-soft-white hover:bg-primary-purple active:bg-secondary-dark-blue disabled:bg-gray-dark disabled:text-gray-light
        dark:bg-primary-purple dark:hover:bg-white dark:hover:text-secondary-space-blue dark:disabled:bg-gray-dark dark:disabled:text-gray-light`,
    small: `text-secondary-space-blue hover:text-primary-purple active:text-secondary-dark-blue disabled:text-gray-dark
        dark:text-white dark:hover:text-primary-purple dark:hover:bg-secondary-space-blue dark:disabled:text-gray-dark`,
  };

  return <BaseButton buttonStyles={buttonSizesStyles[props.size] || ''} {...props} />;
};

const SecondaryButton: React.FC<ButtonTypeProps> = props => {
  let buttonStyles = '';

  switch (props.size) {
    case 'large':
    case 'medium':
      buttonStyles +=
        ' bg-gray-light text-secondary-space-blue hover:bg-primary-purple-hover hover:text-soft-white active:bg-primary-purple active:text-soft-white disabled:bg-gray-dark disabled:text-gray-light';
      break;
    case 'small':
      const buttonClassNames = ` text-secondary-space-blue group-hover:text-primary-purple group-active:text-secondary-dark-blue disabled:text-gray-dark`;
      const svgClassNames = ` [&_svg]:w-7 [&_svg]:h-7 [&_svg]:bg-soft-white [&_svg]:p-1.5 [&_svg]:rounded-full group-hover:[&_svg]:text-white group-hover:[&_svg]:bg-primary-purple group-active:[&_svg]:bg-secondary-dark-blue`;
      buttonStyles += `${buttonClassNames} ${svgClassNames}`;
      break;
  }

  return <BaseButton buttonStyles={buttonStyles} {...props} />;
};

const PhysicalCardButton: React.FC<ButtonTypeProps> = props => {
  const buttonStyles =
    ' border-2 border-primary-aqua-green  text-soft-white hover:bg-primary-aqua-green active:bg-secondary-dark-blue active:border-secondary-dark-blue disabled:bg-gray-dark';

  return <BaseButton buttonStyles={buttonStyles} {...props} />;
};

const VisaCardButton: React.FC<ButtonTypeProps> = props => {
  const buttonStyles =
    ' border-2 border-soft-white  text-soft-white hover:bg-primary-purple hover:border-primary-purple active:bg-secondary-dark-blue active:border-secondary-dark-blue disabled:bg-gray-dark';

  return <BaseButton buttonStyles={buttonStyles} {...props} />;
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'secondary',
  size = 'medium',
  fullWidth = false,
  iconGap = 5,
  endIcon,
  startIcon,
  iconClassName,
  ...props
}) => {
  const buttonProps = {
    variant,
    size,
    fullWidth,
    startIcon,
    endIcon,
    iconClassName,
    ...props,
  };

  switch (variant) {
    case 'primary':
      return <PrimaryButton {...buttonProps} />;
    case 'secondary':
      return <SecondaryButton {...buttonProps} />;
    case 'physicalCard':
      return <PhysicalCardButton {...buttonProps} />;
    case 'visaCard':
      return <VisaCardButton {...buttonProps} />;
    default:
      return <SecondaryButton {...buttonProps} />;
  }
};
