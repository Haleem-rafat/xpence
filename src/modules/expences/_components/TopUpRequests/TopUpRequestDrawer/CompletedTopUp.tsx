import moment from 'moment';
import { Icon, P, User } from 'components';
import { useAppSelector } from 'hooks';
import { selectTopUpOpenedInfo } from 'modules/expences/_store/expencesSlice';
import { formatCurrency } from 'utils/numberUtils';
import { EProcessingStatus } from 'modules/expences/_store/expencesSlice.types';
import { ETopUpStatus, topUpStateMap } from 'modules/expences/_constants/topups';
import TransactionDrawerLoadingState from '../../transactionDrawer/TransactionDrawerLoadingState';
import TopUpRequestStatusChip from './TopUpRequestStatusChip';

const CompletedTopUp: React.FC = () => {
  const topUpRequest = useAppSelector(selectTopUpOpenedInfo);
  const topUpUserName =
    topUpRequest?.RequestedUserFirstName || topUpRequest?.RequestedUserLastName
      ? `${topUpRequest.RequestedUserFirstName} ${topUpRequest?.RequestedUserLastName}`
      : '';

  const isRejected =
    topUpRequest?.ProcessingStatus &&
    [
      EProcessingStatus.CANCELED,
      EProcessingStatus.CANCELED_BY_EMPLOYEE,
      EProcessingStatus.CANCELED_BY_RECONCILATION,
      EProcessingStatus.DECLINED,
      EProcessingStatus.ERROR,
    ].includes(topUpRequest?.ProcessingStatus);

  const renderRejectedFields = () => {
    return (
      <div className="flex w-full justify-between">
        <P>Rejection date & time</P>
        <P semibold>{moment(topUpRequest?.UpdatedDate).format('lll')}</P>
      </div>
    );
  };

  if (!topUpRequest?.UpdatedDate) return <TransactionDrawerLoadingState />;
  return (
    <div className="flex flex-col items-center gap-8">
      <Icon name="topup" size="large" className="h-20 w-20 rounded-lg bg-primary-purple p-4" />
      <div className="flex w-full flex-col items-center gap-2">
        <P semibold className="text-[1.5rem]">
          Top-up Request
        </P>
        <P small>{moment(topUpRequest?.CreatedDate).format('lll')}</P>
      </div>

      <div className="flex w-full flex-col items-center gap-2">
        <P semibold className={`text-[2.25rem] ${isRejected && 'text-red-600'}`}>
          {formatCurrency(topUpRequest?.Amount || 0, topUpRequest?.CurrencyCode)}
        </P>
        <div className="flex items-center gap-2 text-gray">
          <P medium>Reference number</P>
          <P medium>{topUpRequest?.Code}</P>
        </div>
      </div>

      <TopUpRequestStatusChip
        status={isRejected ? ETopUpStatus.REJECTED : ETopUpStatus.COMPLETED}
      />

      <div className="flex w-full flex-col items-center gap-4">
        {topUpUserName && (
          <div className="dark flex w-full justify-between">
            <User name={topUpUserName} avatarSize="medium" team="" />
            <P className="self-center" semibold>
              *{topUpRequest?.TargetCardLast4Digits}
            </P>
          </div>
        )}

        {/* This is commented to check if the <StatusChip /> does it job or revert back to this */}
        {/* <div className="flex w-full justify-between">
          <P>Request status</P>
          <P semibold>{topUpStateMap[topUpRequest?.ProcessingStatus || EProcessingStatus.ERROR]}</P>
        </div> */}

        {isRejected && renderRejectedFields()}

        <div className="dark flex w-full justify-between">
          <P>Card to be topped-up</P>
          <P semibold>*{topUpRequest?.TargetCardLast4Digits}</P>
        </div>
      </div>

      {isRejected ? (
        <div className="flex w-full flex-col gap-2">
          {topUpRequest?.DeclineReason ? (
            <>
              <P>Rejection reason:</P>
              <P small>{topUpRequest?.DeclineReason}</P>
            </>
          ) : (
            <P>No rejection reason given</P>
          )}
        </div>
      ) : (
        <div className="flex w-full flex-col gap-2">
          {topUpRequest?.DeclineReason ? (
            <>
              <P>Request reason:</P>
              <P small>{topUpRequest?.DeclineReason}</P>
            </>
          ) : (
            <P>No request reason given</P>
          )}
        </div>
      )}
    </div>
  );
};

export default CompletedTopUp;
