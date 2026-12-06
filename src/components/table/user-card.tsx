import * as Separator from '@radix-ui/react-separator';
import classNames from 'classnames';
import AvatarContainer from 'components/AvatarContainer/AvatarContainer';
import { Icon } from 'components/icon';
import DropdownPopup from 'components/popup/dropdown-popup';
import { Skeleton, SkeletonType } from 'components/skeleton';
import { P } from 'components/typography';
import { EBusinessPersonStatus } from 'shared/types';
import './user-card.css';

interface UserCardProps {
  className?: string;
  title: string;
  name: string;
  menuItems?: {
    label: string;
    disabled: boolean;
    onSelect: any;
  }[];
  src?: string;
  status: EBusinessPersonStatus;
}

export const UserCard: React.FC<UserCardProps> = ({
  className,
  title,
  name,
  src,
  status,
  menuItems,
}) => {
  const isActive =
    status === EBusinessPersonStatus.ACTIVE ||
    status === EBusinessPersonStatus.ACTIVEUPDATEREQUIRED;

  const isPending =
    status === EBusinessPersonStatus.SUSPENDED || status === EBusinessPersonStatus.INVITED;

  const isRejected =
    status === EBusinessPersonStatus.REJECTED ||
    status === EBusinessPersonStatus.REJECTEDBYTIMEOUT ||
    status === EBusinessPersonStatus.ARCHIVED ||
    status === EBusinessPersonStatus.TERMINATED ||
    status === EBusinessPersonStatus.CLOSED;

  const isUnkown = status === EBusinessPersonStatus.UNKNOWN;
  return (
    <div
      className={classNames(
        className,
        'user-card custom-shadow group',
        'relative h-48 w-52 select-none rounded-lg',
        'shadow-xl hover:shadow-lg active:shadow',
        { 'cursor-pointer': menuItems?.length },
      )}
      // make the default behaviour of click is the first choice
      onClick={menuItems?.length && menuItems[0].onSelect}>
      {/* {menuItems?.length && (
        <div className="absolute right-0 top-0 p-3">
          <DropdownPopup
            items={menuItems}
            targetComponent={
              <button>
                <Icon
                  name="dots"
                  className="cursor-pointer text-gray-light transition-colors hover:!text-primary-purple-hover group-hover:text-primary-purple-hover/50"
                />
              </button>
            }
          />
        </div>
      )} */}
      <div className="mx-auto w-fit pt-5">
        <AvatarContainer
          placeholderClassName="!bg-primary-purple [&>span]:!text-lg"
          id={name + 'img'}
          imgURL={src || ''}
          name={name}
          size="large"
        />
      </div>
      <div className="absolute bottom-0 flex h-[4.375rem] w-full items-center justify-between rounded-b-lg  p-4">
        <div>
          <div className="text-gray">
            <P regular xsmall>
              {title}
            </P>
          </div>
          <div className="mt-0.5 text-secondary-space-blue">
            <P regular xsmall>
              {name}
            </P>
          </div>
        </div>
        <Separator.Root className="h-7 w-[0.06rem] rounded bg-gray-light" />
        <div>
          <div className="flex justify-end text-gray">
            <P regular xsmall>
              Status
            </P>
          </div>
          <div className="mt-0.5 flex items-center text-secondary-space-blue ">
            <div
              className={classNames('mr-1 h-2 w-2 rounded-full', {
                'bg-primary-aqua-green': isActive,
                'bg-yellow': isPending,
                'bg-primary-pink': isUnkown,
                'bg-red': isRejected,
              })}></div>
            <P regular xsmall>
              {status}
            </P>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LoadingUserCard = () => {
  return (
    <div
      className={classNames(
        'user-card custom-shadow group',
        'relative h-48 w-52 select-none rounded-lg',
        'shadow-xl hover:shadow-lg active:shadow',
      )}>
      <div className="mx-auto w-fit pt-5">
        <Skeleton shape={SkeletonType.CIRCLE} width={100} height={100} />
      </div>
      <div className="absolute bottom-0 flex h-[4.375rem] w-full items-center justify-between rounded-b-lg  p-4">
        <div>
          <div className="text-gray">
            <Skeleton shape={SkeletonType.BOX} width={80} height={10} />
          </div>
          <div className="mt-0.5 text-secondary-space-blue">
            <Skeleton shape={SkeletonType.BOX} width={70} height={10} />
          </div>
        </div>
        <Separator.Root className="h-7 w-[0.06rem] rounded bg-gray-light" />
        <div>
          <div className="flex justify-end text-gray">
            <Skeleton shape={SkeletonType.BOX} width={30} height={10} />
          </div>
          <div className="mt-0.5 flex items-center text-secondary-space-blue ">
            <Skeleton shape={SkeletonType.BOX} width={30} height={10} />
          </div>
        </div>
      </div>
    </div>
  );
};
