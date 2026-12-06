import { ETopUpStatus } from 'modules/expences/_constants/topups';

const TopUpRequestStatusChip = ({ status }: { status: ETopUpStatus }) => {
  let className = 'text-white rounded-2xl p-2';
  let text = '';

  switch (status) {
    case ETopUpStatus.REJECTED:
      className += ' bg-red';
      text = 'Rejected';
      break;

    case ETopUpStatus.COMPLETED:
      className += ' bg-primary-aqua-green';
      text = 'Completed';
      break;

    case ETopUpStatus.NEW:
      className += ' bg-yellow';
      text = 'In Progress';
      break;

    default:
      className += ' bg-gray';
      text = 'Status Unknown';
  }

  return <div className={className}>{text}</div>;
};

export default TopUpRequestStatusChip;
