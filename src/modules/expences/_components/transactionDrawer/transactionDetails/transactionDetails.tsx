import moment from 'moment';
import { ClipLoader } from 'react-spinners';
import { UseMutateFunction } from '@tanstack/react-query';
import { Button, H1, H3, Icon, P, Receipts } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { DrawerFailedState } from 'shared/components';

import { TTransactionDetailsResponse } from 'modules/expences/_api/expences.types';
import { getIconNameByTransactionCategory } from 'helpers/transactions/transactionTableHelper';
import { Expenses } from 'modules/expences/_api';
import {
  selectTransactionOpenedInfo,
  updateTransactionAttachment,
  updateTransactionNote,
  updateTransactionTag,
} from 'modules/expences/_store/expencesSlice';

import TransactionDrawerLoadingState from '../TransactionDrawerLoadingState';
import ActivityTransactionStatusChip from './ActivityTransactionStatusChip';
import DataGridSection from './DataGridSection';

interface TransactionDetailsProps {
  onOpenNoteDrawer: () => void;
  onOpenTagDrawer: () => void;
  onOpenReceiptDrawer: () => void;
  isTransactionDetailsLoading: boolean;
  transactionDetails: TTransactionDetailsResponse | undefined;
  updateTransactionDetails: UseMutateFunction<TTransactionDetailsResponse, unknown, void, unknown>;
}

const TransactionDetails: React.FC<TransactionDetailsProps> = ({
  onOpenNoteDrawer,
  onOpenTagDrawer,
  onOpenReceiptDrawer,
  isTransactionDetailsLoading,
  transactionDetails,
  updateTransactionDetails,
}) => {
  const dispatch = useAppDispatch();
  const tranInfo = useAppSelector(selectTransactionOpenedInfo);

  const deleteReceiptMutation = Expenses.useDeleteReceipt(tranInfo, {
    onSuccess() {
      if (transactionDetails?.Attachments.length === 1)
        dispatch(
          updateTransactionAttachment({
            hasAttachment: false,
            transactionId: tranInfo.transactionId,
          }),
        );
      updateTransactionDetails();
    },
  });
  const showAttachmentMutation = Expenses.useGetAttacchmentFile(tranInfo, {
    onSuccess(data) {
      const win = window.open();
      win?.document?.write(
        `<iframe src="${data}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`,
      );
    },
  });
  const { mutate: deleteNote, isLoading: isDeletingNote } = Expenses.usePostUpdateNote(
    { ...tranInfo, note: '' },
    {
      onSuccess() {
        dispatch(
          updateTransactionNote({
            note: '',
            hasNotes: false,
            transactionId: tranInfo.transactionId,
          }),
        );
        updateTransactionDetails();
      },
    },
  );
  const { mutate: deleteTag, isLoading: isDeletingTag } = Expenses.usePostUpdateTag(
    { ...tranInfo, tag: '' },
    {
      onSuccess() {
        dispatch(
          updateTransactionTag({ tag: '', hasTag: false, transactionId: tranInfo.transactionId }),
        );
        updateTransactionDetails();
      },
    },
  );

  if (isTransactionDetailsLoading) return <TransactionDrawerLoadingState />;
  if (!transactionDetails) return <DrawerFailedState />;

  const categoryIcon = getIconNameByTransactionCategory(transactionDetails.ExpenseCategory);
  return (
    <div className="flex flex-col gap-6 pb-7">
      {/* Top transaction category and name */}
      <div className="flex flex-col items-center justify-center">
        <div className="h-[72px] w-[72px] rounded-lg bg-primary-purple">
          <Icon className="m-auto mt-4" name={categoryIcon} size="large" />
        </div>

        <div className="mt-4">
          <H3>{transactionDetails.MerchantName}</H3>
        </div>
        <P small className="text-sm">
          {moment(transactionDetails.TransactionDate).format('DD MMMM YYYY, LT')}
        </P>
      </div>

      {/* Amount section */}
      <div className="flex flex-col items-center justify-center">
        <P large className="text-gray">
          Amount
        </P>
        <H1>{transactionDetails.Amount + ' ' + transactionDetails.CurrencyCode}</H1>
      </div>

      <div className="flex items-center justify-center">
        {<ActivityTransactionStatusChip transactionDetails={transactionDetails} />}
      </div>

      {/* Grid section */}
      <DataGridSection transactionDetails={transactionDetails} />

      {/* Attachments and note section */}
      {!!transactionDetails.Attachments.length && (
        <Receipts
          onDeleteAttachment={deleteReceiptMutation}
          onShowAttachment={showAttachmentMutation}
          onAddClicked={() => onOpenReceiptDrawer()}
          attachmentFiles={transactionDetails.AttachmentsFiles}
        />
      )}

      {!!transactionDetails.Note && (
        <div className="overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex">
              <Icon name="edit-square" className="text-white" />
              <P className="text-semibold ml-2">Note</P>
            </div>
            {isDeletingNote ? (
              <ClipLoader color="white" />
            ) : (
              <Button
                className="!gap-0 !px-0 !text-white"
                iconClassName="mx-2"
                variant="primary"
                size="small"
                startIcon="delete"
                iconGap={3}
                onClick={() => {
                  deleteNote();
                }}>
                Delete
              </Button>
            )}
          </div>

          <button onClick={() => onOpenNoteDrawer()}>
            <P className="mt-2 max-w-[500px] overflow-hidden text-ellipsis">
              {transactionDetails.Note}
            </P>
          </button>
        </div>
      )}

      {!!transactionDetails.Tag && (
        <div>
          <div className="flex items-center justify-between">
            <div className="flex">
              <Icon name="tag" className="text-white" />
              <P className="text-semibold ml-3">Tag</P>
            </div>
            {isDeletingTag ? (
              <ClipLoader color="white" />
            ) : (
              <Button
                className="!gap-0 !px-0 !text-white"
                iconClassName="mx-2"
                variant="primary"
                size="small"
                startIcon="delete"
                iconGap={3}
                onClick={() => {
                  deleteTag();
                }}>
                Delete
              </Button>
            )}
          </div>

          <button onClick={() => onOpenTagDrawer()}>
            <P className="mt-2">{transactionDetails.Tag}</P>
          </button>
        </div>
      )}

      {/* Buttons section */}
      {!transactionDetails.Attachments.length && (
        <Button
          size="large"
          fullWidth
          variant="secondary"
          startIcon="attach"
          onClick={onOpenReceiptDrawer}>
          Attach receipt
        </Button>
      )}

      {!transactionDetails.Note && (
        <Button
          size="large"
          fullWidth
          variant="secondary"
          startIcon="edit-square"
          onClick={onOpenNoteDrawer}>
          Add a note
        </Button>
      )}

      {!transactionDetails.Tag && (
        <Button
          size="large"
          fullWidth
          variant="secondary"
          startIcon="tag"
          onClick={onOpenTagDrawer}>
          Add a tag
        </Button>
      )}

      {/* Danger zone section */}
      {/* <div className="flex h-[95px] items-center justify-between rounded-lg bg-red">
        <div className="flex items-center">
          <Icon className="ml-[20px] mr-4 text-white" name="danger" large />
          <div className="flex flex-col">
            <P className="text-semibold">Don&apos;t recognise transaction?</P>
            <P>Make a report</P>
          </div>
        </div>

        <Icon name="arrow-right" className="mr-5 text-white" />
      </div> */}
    </div>
  );
};

export default TransactionDetails;
