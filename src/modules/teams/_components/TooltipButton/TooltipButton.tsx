import { Button, Icon, IconProps } from 'components';
import { Tooltip } from 'react-daisyui';
import classes from './TooltipButton.module.css';

interface TooltipButtonProps {
  disabled?: boolean;
  icon: IconProps['name'];
  message: string;
  children: React.ReactNode;
  onClick: React.DOMAttributes<HTMLButtonElement>['onClick'];
}

const TooltipButton: React.FC<TooltipButtonProps> = ({
  children,
  onClick,
  icon,
  message,
  disabled = false,
}) => (
  <Button
    disabled={disabled}
    size="large"
    variant="primary"
    startIcon={icon}
    endIcon="arrow-right"
    onClick={onClick}
    className={
      classes['drawer-button'] +
      ' w-full items-center justify-between !bg-secondary-space-blue dark:hover:!bg-primary-purple'
    }>
    <span className="mr-auto flex flex-row items-center gap-3">
      <span>{children}</span>
      <Tooltip message={message}>
        <Icon size="small" name="info" />
      </Tooltip>
    </span>
  </Button>
);

export default TooltipButton;
