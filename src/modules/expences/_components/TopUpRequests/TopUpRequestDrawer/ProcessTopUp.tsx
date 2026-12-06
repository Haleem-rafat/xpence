import moment from 'moment';
import { Button, P, Receipts, User } from 'components';
import * as Separator from '@radix-ui/react-separator';
import { useAppSelector } from 'hooks';
import { selectTopUpOpenedInfo } from 'modules/expences/_store/expencesSlice';
import { formatCurrency } from 'utils/numberUtils';
import NewTopUpRequestLoadingState from '../NewTopUpRequestLoadingState';

interface IProcessTopUp {
  onTopUpClick: () => void;
  onRejectClick: () => void;
}

const ProcessTopUp: React.FC<IProcessTopUp> = ({ onTopUpClick, onRejectClick }) => {
  const topUpRequest = useAppSelector(selectTopUpOpenedInfo);
  const topUpUserName =
    topUpRequest?.RequestedUserFirstName || topUpRequest?.RequestedUserLastName
      ? `${topUpRequest.RequestedUserFirstName} ${topUpRequest?.RequestedUserLastName}`
      : '';
  if (!topUpRequest?.TopUpType) return <NewTopUpRequestLoadingState />;
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex w-full flex-col gap-2">
        <P semibold className="text-[1.5rem]">
          Top-up request
        </P>
        <P>{moment(topUpRequest?.CreatedDate).format('DD MMMM YYYY, HH:MM')}</P>
      </div>

      <div className="flex w-full flex-col gap-4">
        <P medium>Top-up requested by:</P>
        <div className="dark flex w-full justify-between">
          <User name={topUpUserName} team="" avatarSize="medium" />
          <div className="flex flex-col items-end">
            <P semibold>{formatCurrency(topUpRequest?.Amount || 0, topUpRequest?.CurrencyCode)}</P>
            <P small className="dark:text-gray">
              Amount requested
            </P>
          </div>
        </div>
        <Separator.Root orientation="horizontal" className="h-0.5 bg-soft-white bg-opacity-20" />
      </div>

      <div className="flex w-full flex-col gap-2">
        {topUpRequest?.Note ? (
          <>
            <P semibold>Request reason:</P>
            <P small>{topUpRequest?.Note}</P>
          </>
        ) : (
          <P semibold>No request reason given</P>
        )}
      </div>

      {topUpRequest?.File && (
        <Receipts
          readOnly
          attachmentFiles={[
            {
              file: topUpRequest?.File,
              fileId: topUpRequest?.FileName || '',
              mimeType: topUpRequest.MimeType,
              thumbnail: topUpRequest?.Thumbnail,
            },
          ]}
        />
      )}

      <div className="flex w-full flex-col items-center gap-4">
        <Button size="large" variant="primary" onClick={onTopUpClick} fullWidth>
          Top-up
        </Button>
        <Button size="large" variant="secondary" onClick={onRejectClick} fullWidth>
          Reject
        </Button>
      </div>
    </div>
  );
};

export default ProcessTopUp;
