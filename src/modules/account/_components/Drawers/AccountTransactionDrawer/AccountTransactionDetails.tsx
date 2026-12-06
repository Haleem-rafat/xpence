import moment from 'moment';
import { H1, H3, Icon, P } from 'components';
import { DrawerFailedState } from 'shared/components';

import { EWalletOperationStatus, TWalletOperation } from 'modules/account/_api/accounts.types';
import { formatCurrency } from 'utils/numberUtils';
import {
  getOperationIconName,
  getOperationTransactionType,
} from 'helpers/account/walletOperationsHelper';
import TransactionDrawerLoadingState from 'modules/expences/_components/transactionDrawer/TransactionDrawerLoadingState';
import OperationDetailsGrid from './OperationDetailsGrid';

interface AccountTransactionDetailsProps {
  loading: boolean;
  transactionDetails: TWalletOperation | null;
}

const AccountTransactionDetails: React.FC<AccountTransactionDetailsProps> = ({
  loading,
  transactionDetails,
}) => {
  const StatusChip = () => {
    const status = transactionDetails?.Status;

    let className = 'text-white rounded-2xl p-2';
    let text = '';

    switch (status) {
      case EWalletOperationStatus.BLOCKED_BY_ADMIN:
      case EWalletOperationStatus.CANCELED:
      case EWalletOperationStatus.CANCELED_BY_ADMIN:
      case EWalletOperationStatus.CANCELED_BY_RECONCILIATION:
      case EWalletOperationStatus.DELETED:
      case EWalletOperationStatus.ERROR:
      case EWalletOperationStatus.PROCESSING_FAILED:
      case EWalletOperationStatus.COMPLETED_BUT_FAILED_TO_SETTLE:
        className += ' bg-red';
        text = 'Failed';
        break;

      case EWalletOperationStatus.COMPLETED:
      case EWalletOperationStatus.PROCESSING_COMPLETED:
      case EWalletOperationStatus.SETTLED:
        className += ' bg-primary-aqua-green';
        text = 'Completed';
        break;

      case EWalletOperationStatus.PROCESSING:
      case EWalletOperationStatus.STARTED:
        className += ' bg-yellow';
        text = 'Processing';
        break;

      case EWalletOperationStatus.REPLACED:
      case EWalletOperationStatus.REPLACED_BY_NEXT_OPERATION:
        className += ' bg-yellow';
        text = 'Replaced';
        break;

      case EWalletOperationStatus.NONE:
      default:
        className += ' bg-gray';
        text = 'Unknown';
    }

    return <div className={className}>{text}</div>;
  };

  if (loading && !transactionDetails) return <TransactionDrawerLoadingState />;

  if (!transactionDetails?.Id) return <DrawerFailedState />;

  return (
    <div className="flex flex-col gap-6">
      {/* Category and name */}
      <div className="flex flex-col items-center justify-center gap-2">
        <div className="h-[72px] w-[72px] rounded-lg bg-primary-purple">
          <Icon
            className="m-auto mt-4"
            name={getOperationIconName(getOperationTransactionType(transactionDetails))}
            size="large"
          />
        </div>

        <div className="flex flex-col items-center justify-center">
          <H3>{getOperationTransactionType(transactionDetails)}</H3>
          <P small className="text-sm">
            {moment(transactionDetails?.CreatedAt).format('DD MMMM YYYY, LT')}
          </P>
        </div>
      </div>

      {/* Amount section */}
      <div className="flex flex-col items-center justify-center">
        <P large className="text-gray">
          Amount
        </P>
        <H1>{formatCurrency(transactionDetails?.Amount || 0, transactionDetails?.CurrencyCode)}</H1>
      </div>

      <div className="flex items-center justify-center">
        <StatusChip />
      </div>

      {/* Details section */}
      <div className="flex flex-col gap-2">
        <OperationDetailsGrid transactionDetails={transactionDetails} />
      </div>
    </div>
  );
};

export default AccountTransactionDetails;
