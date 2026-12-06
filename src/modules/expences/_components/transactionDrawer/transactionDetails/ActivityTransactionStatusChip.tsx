import { ETransactionStatus } from 'modules/cards/_api/cards/cards.types';
import { TTransactionDetailsResponse } from 'modules/expences/_api/expences.types';

const ActivityTransactionStatusChip = ({
  transactionDetails,
}: {
  transactionDetails: TTransactionDetailsResponse;
}) => {
  const status = transactionDetails.Status;

  let className = 'text-white rounded-2xl p-2';
  let text = '';

  switch (status) {
    case ETransactionStatus.DECLINED:
    case ETransactionStatus.DELETED:
      className += ' bg-red';
      text = 'Declined';
      break;

    case ETransactionStatus.SETTLED:
      className += ' bg-primary-aqua-green';
      text = 'Completed';
      break;

    case ETransactionStatus.AUTHORISED:
      className += ' bg-yellow';
      text = 'Processing';
      break;

    default:
      className += ' bg-gray';
      text = 'Status Unknown';
  }

  return <div className={className}>{text}</div>;
};

export default ActivityTransactionStatusChip;
