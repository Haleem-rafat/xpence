import classNames from 'classnames';
import { P } from 'components';
import { EBusinessPersonStatus } from 'shared/types';

interface MemberStateProps {
  status: EBusinessPersonStatus;
}

const MemberState: React.FC<MemberStateProps> = ({ status }) => {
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
    <div className="mt-0.5 flex items-center text-secondary-space-blue ">
      <div
        className={classNames('mr-1 h-2 w-2 rounded-full', {
          'bg-primary-aqua-green': isActive,
          'bg-yellow': isPending,
          'bg-primary-pink': isUnkown,
          'bg-red': isRejected,
        })}></div>
      <P regular medium>
        {status}
      </P>
    </div>
  );
};
export default MemberState;
