import { EStates, States } from 'components';
import { EWalletOperationStatus } from 'modules/account/_api/accounts.types';

interface WalletOperationStatusProps {
  status: EWalletOperationStatus;
}

const WalletOperationStatus: React.FC<WalletOperationStatusProps> = ({ status }) => {
  switch (status) {
    case EWalletOperationStatus.BLOCKED_BY_ADMIN:
    case EWalletOperationStatus.CANCELED:
    case EWalletOperationStatus.CANCELED_BY_ADMIN:
    case EWalletOperationStatus.CANCELED_BY_RECONCILIATION:
    case EWalletOperationStatus.DELETED:
    case EWalletOperationStatus.ERROR:
    case EWalletOperationStatus.PROCESSING_FAILED:
    case EWalletOperationStatus.COMPLETED_BUT_FAILED_TO_SETTLE:
      return <States state={EStates.REJECTED} />;

    case EWalletOperationStatus.COMPLETED:
    case EWalletOperationStatus.PROCESSING_COMPLETED:
    case EWalletOperationStatus.SETTLED:
      return <States state={EStates.COMPLETED} />;

    case EWalletOperationStatus.PROCESSING:
    case EWalletOperationStatus.STARTED:
      return <States state={EStates.PENDING} />;

    case EWalletOperationStatus.REPLACED:
    case EWalletOperationStatus.REPLACED_BY_NEXT_OPERATION:
    case EWalletOperationStatus.NONE:
    default:
      return <States state={EStates.PENDING} />;
  }
};

export default WalletOperationStatus;
