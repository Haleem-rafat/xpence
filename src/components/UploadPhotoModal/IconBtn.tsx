import classNames from 'classnames';
import { Icon, IconProps } from 'components/icon';
import { Button } from 'react-daisyui';

interface IconBtnProp extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  name: IconProps['name'];
  iconClassName?: React.HTMLAttributes<HTMLOrSVGElement>['className'];
}

const IconBtn: React.FC<IconBtnProp> = ({ name, iconClassName, ...rest }) => (
  <Button
    size="xs"
    shape="circle"
    className="group flex h-9 w-9 items-center justify-center overflow-hidden border-none bg-gray-light text-primary-purple-active shadow hover:bg-primary-purple-active hover:text-gray-light"
    {...rest}>
    <Icon
      name={name}
      className={classNames(
        'text-primary-purple-active group-hover:text-gray-light',
        iconClassName,
      )}
    />
  </Button>
);

export default IconBtn;
