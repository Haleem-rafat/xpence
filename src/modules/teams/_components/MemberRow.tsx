import { breakpoint } from 'constants/breakpoints';
import { AvatarContainer, P, Skeleton, SkeletonType } from 'components';
import { useMediaQuery } from 'hooks';
import { ITeamMemberInfo } from '../_api/teams.types';
import MemberState from './MemberState';

/* to keep the layout organized change the column widths in ROW and HEADER */
interface IMenuItem {
  label: string;
  disabled: boolean;
  onSelect: any;
}

interface MemberRowProps {
  member: ITeamMemberInfo;
  menuItems?: IMenuItem[];
}

const MemberRow: React.FC<MemberRowProps> = ({ member, menuItems }) => {
  const isMobileOrTablet = useMediaQuery(breakpoint.mobile, breakpoint.desktop);

  const openFirstItemHandler = () => menuItems?.length && menuItems[0].onSelect();

  const MemberAvatar = () => (
    <div className="pl-1 pr-6">
      <AvatarContainer
        placeholderClassName="!bg-primary-purple [&>span]:!text-lg"
        id={member.UserAccountGuid || 'img'}
        imgURL={member.PhotoThumbnailUrl || ''}
        name={`${member.FirstName} ${member.LastName}`}
      />
    </div>
  );
  const MemberName = () => (
    <P
      semibold
      large
      className="overflow-hidden text-ellipsis whitespace-nowrap text-primary-purple-active">
      {`${member.FirstName} ${member.LastName}`}
    </P>
  );

  if (isMobileOrTablet) {
    return (
      <div
        className="group mr-4 flex w-full cursor-pointer flex-row items-center justify-center border-b-[1px] p-3 transition-colors hover:bg-soft-white dark:hover:bg-secondary-dark-purple"
        onClick={openFirstItemHandler}>
        <div className="flex w-[70%] flex-row items-center overflow-hidden">
          <MemberAvatar />

          <div className="flex flex-col">
            <MemberName />
            <P regular className="overflow-hidden text-ellipsis whitespace-nowrap">
              {member.Title || ''}
            </P>
          </div>
        </div>
        <div className="flex h-full w-[30%] flex-row items-start justify-end pr-4">
          <MemberState status={member.BusinessPersonStatus} />
          {/* {menuItems?.length && (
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
      )} */}
        </div>
      </div>
    );
  }

  return (
    <div
      className="group mr-4 flex w-full cursor-pointer flex-row items-center justify-center border-b-[1px] py-3 transition-colors hover:bg-soft-white dark:hover:bg-secondary-dark-purple"
      onClick={openFirstItemHandler}>
      <div className="flex w-[30%] flex-row items-center overflow-hidden">
        <MemberAvatar />
        <MemberName />
      </div>
      <div className="w-[40%] overflow-hidden text-ellipsis whitespace-nowrap">
        {member.Title || ''}
      </div>
      <div className="flex w-[30%] flex-row justify-between pr-4">
        <MemberState status={member.BusinessPersonStatus} />
        {/* {menuItems?.length && (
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
        )} */}
      </div>
    </div>
  );
};

export const MemberListHeader = () => (
  <>
    <P medium className="w-[30%] px-3 text-gray-dark">
      Name
    </P>
    <P medium className="w-[40%] px-3 text-gray-dark">
      Title
    </P>
    <P medium className="w-[30%] px-3 text-gray-dark">
      Status
    </P>
  </>
);

/******Loading********/
export const LoadingMemberRow = () => {
  return (
    <div className="mr-4 flex w-full cursor-pointer flex-row items-center justify-center border-b-[1px] py-3 ">
      <div className="flex w-[30%] flex-row items-center">
        <div className="pl-1 pr-6">
          <Skeleton shape={SkeletonType.CIRCLE} height={50} width={50} />
        </div>
        <P semibold large className="text-primary-purple-active">
          <Skeleton shape={SkeletonType.BOX} width={150} height={25} />
        </P>
      </div>
      <div className="w-[40%]">
        <Skeleton shape={SkeletonType.BOX} width={120} height={25} />
      </div>
      <div className="flex w-[30%] flex-row justify-between pr-4">
        <Skeleton shape={SkeletonType.BOX} width={100} height={25} />
      </div>
    </div>
  );
};

export default MemberRow;
