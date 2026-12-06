import classNames from 'classnames';

export enum EStates {
  PENDING = 'Pending',
  COMPLETED = 'Completed',
  PROCESSING = 'Processing',
  REQUESTING = 'Requesting',
  REJECTED = 'Rejected',
  NEW = 'New',
}

interface StatesProps {
  state: EStates;
}

export const States: React.FC<StatesProps> = ({ state }) => {
  return (
    <div className="flex items-center">
      <div
        className={classNames('mr-1.5 h-2 w-2 rounded-full', {
          'bg-primary-purple': state === EStates.REQUESTING,
          'bg-yellow': state === EStates.PENDING || state === EStates.PROCESSING,
          'bg-primary-aqua-green': state === EStates.COMPLETED,
          'bg-red': state === EStates.REJECTED,
          'bg-primary-pink': state === EStates.NEW,
        })}
      />
    </div>
  );
};
