import classNames from 'classnames';
import { AvatarContainer } from 'components';
import { Skeleton, SkeletonType } from 'components/skeleton';
import type { TEmployee } from 'modules/cards/_api/cards/cards.types';
import { EFeature } from 'shared/types';

type TSelected = {
  id: string;
  title: string;
};

interface MemberRowPropsI {
  member: TEmployee;
  statusRender: () => React.ReactNode;
  selectState: {
    selected: TSelected;
    setSelected: React.Dispatch<React.SetStateAction<TSelected>>;
  };
  onSelect?: () => void;
}

const MemberRow = ({ member, selectState, statusRender, onSelect }: MemberRowPropsI) => {
  const { selected, setSelected } = selectState;
  const initialSelected = { id: '', title: '' };
  const memberName = `${member.FirstName} ${member.LastName}`;

  // user ID state
  const isIdPending = member.Features.includes(EFeature.ONBOARDINGCARDS);
  const isIdRequest = !(
    member.Features.includes(EFeature.CARDS) || member.Features.includes(EFeature.ONBOARDINGCARDS)
  );
  const isIdVerficationRequired = isIdPending || isIdRequest;

  const toggleSelectHandler = () => {
    if (isIdVerficationRequired) {
      onSelect && onSelect();
      return;
    }

    setSelected(state => {
      if (state.id === member.UserAccountGuid) return initialSelected;
      else {
        return {
          id: member.UserAccountGuid,
          title: member.FirstName + ' ' + member.LastName,
        };
      }
    });
  };

  return (
    <>
      <li
        className={classNames(
          'cursor-pointer border-b-[1px]',
          'transition-colors duration-300 hover:border-b-transparent',
          'active:bg-primary-purple-active hover:[&_div.main-content]:bg-primary-purple',
        )}
        onClick={toggleSelectHandler}>
        <button
          className={classNames(
            'grid w-full grid-cols-[4.25rem_1fr_1fr]',
            'rounded-lg py-3 px-2',
            'transition-colors hover:bg-primary-purple-hover active:bg-primary-purple-hover/95',
            { 'bg-primary-purple': selected.id === member.UserAccountGuid },
          )}>
          {/* image */}
          <div className="col-start-1 col-end-2 row-start-1 row-end-3 max-w-full overflow-x-hidden text-ellipsis">
            <AvatarContainer
              placeholderClassName="border-white/80 border"
              className="mx-auto"
              imgURL={member?.PhotoUrl}
              name={memberName}
              id={member.UserAccountGuid}
            />
          </div>
          {/* name */}
          <div className="col-start-2 col-end-3 row-start-1 row-end-2 max-w-full justify-self-start overflow-hidden text-ellipsis whitespace-nowrap text-start text-base">
            {memberName}
          </div>
          {/* department */}
          <div className="col-start-2 col-end-3 row-start-2 row-end-3 self-end justify-self-start overflow-hidden text-start text-xs text-gray">
            {member.Title}
          </div>

          {statusRender && statusRender()}
        </button>
      </li>
    </>
  );
};

export const LoadingMemberRow = () => {
  return (
    <li className="cursor-pointer transition-colors duration-300">
      {/* image */}
      <div className="grid w-full grid-cols-[4.25rem_1fr_1fr] gap-3 rounded-lg py-3 px-2 transition-colors">
        <div className="col-start-1 col-end-2 row-start-1 row-end-3 max-w-full overflow-x-hidden">
          <Skeleton dark shape={SkeletonType.CIRCLE} height={50} width={50} />
        </div>
        {/* name */}
        <div className="col-start-2 col-end-3 row-start-1 row-end-2 max-w-full justify-self-start">
          <Skeleton dark shape={SkeletonType.BOX} width={150} height={20} />
        </div>
        {/* department */}
        <div className="col-start-2 col-end-3 row-start-2 row-end-3 self-end justify-self-start overflow-hidden">
          <Skeleton dark shape={SkeletonType.BOX} width={120} height={20} />
        </div>
        {/* status/card issued */}
        <div className="row-end col-start-3 col-end-4 row-start-1">
          <Skeleton className="ml-auto" dark shape={SkeletonType.BOX} width={100} height={20} />
        </div>
        {/* count of cards/ID verification status */}
        <div className="col-start-3 col-end-4 row-start-2 row-end-3 self-end text-end text-base font-normal">
          <Skeleton className="ml-auto" dark shape={SkeletonType.BOX} width={100} height={20} />
        </div>
      </div>
      <div className="mb-4 flex w-full flex-row items-center justify-center">
        <Skeleton dark shape={SkeletonType.BOX} width={500} height={2} />
      </div>
    </li>
  );
};

export default MemberRow;
