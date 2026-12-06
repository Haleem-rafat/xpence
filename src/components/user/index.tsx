import classNames from 'classnames';
import { AvatarProps } from 'components/avatar';
import AvatarContainer from 'components/AvatarContainer/AvatarContainer';
import { P } from 'components/typography';

interface UserProps {
  className?: string;
  name: string;
  src?: string;
  team: string;
  id?: string;
  avatarSize?: AvatarProps['size'];
  small?: boolean;
}

export const User: React.FC<UserProps> = ({
  className,
  name,
  team,
  src,
  id,
  avatarSize = 'small',
  small,
}) => {
  return (
    <div className="flex items-center">
      {/* //TODO: uncomment if the image fetching changed */}
      {/*  <Avatar name={name} src={src} size={avatarSize} /> */}
      <AvatarContainer id={id ?? ''} name={name} imgURL={src || ''} size={avatarSize} />
      <div className={`${avatarSize === 'xsmall' || avatarSize === 'small' ? 'ml-3' : 'ml-6'}`}>
        <div
          className={classNames('text-secondary-space-blue dark:text-white', {
            [`${className}`]: !!className,
          })}>
          <P small={small} medium>
            {name}
          </P>
        </div>
        <div className="text-gray">
          <P regular xsmall>
            {team}
          </P>
        </div>
      </div>
    </div>
  );
};
