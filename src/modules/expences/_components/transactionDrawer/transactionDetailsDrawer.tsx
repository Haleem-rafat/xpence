import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from 'hooks';
import { Drawer, Icon } from 'components';
import { Expenses } from 'modules/expences/_api/index';
import {
  selectTransactionOpenedInfo,
  setTransactionDrawerContent,
} from 'modules/expences/_store/expencesSlice';
import { TTransactionDetailsResponse } from 'modules/expences/_api/expences.types';
import TransactionDetails from 'modules/expences/_components/transactionDrawer/transactionDetails/transactionDetails';
import { EDrawerContent } from 'modules/expences/_store/expencesSlice.types';

import AttachReceipt from './attachReceipt';
import AttachAttribute from './attachAttribute';

interface TransactionDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  onDimmerClick: React.MouseEventHandler<HTMLDivElement>;
}

const TransactionDetailsDrawer: React.FC<TransactionDetailsProps> = ({
  isOpen,
  onClose,
  onDimmerClick,
}) => {
  const disptach = useAppDispatch();
  const drawerContent = useAppSelector(selectTransactionOpenedInfo).drawerContent;
  let drawerContentComponent: JSX.Element;
  const [transactionDetails, setTransactionDetails] = useState<TTransactionDetailsResponse>();

  const transactionDetailsInfo = useAppSelector(selectTransactionOpenedInfo);
  const { mutate: getTransactionDetails, isLoading: isTransactionDetailsLoading } =
    Expenses.useGetTransactionDetails(transactionDetailsInfo, {
      onSuccess(data) {
        setTransactionDetails(data);
      },
    });

  const dispatchDrawerContent = (drawerContent: EDrawerContent) => {
    disptach(setTransactionDrawerContent(drawerContent));
  };

  // Fetch or Reload data when the TRAN_DETAILS content is loaded into the drawer
  useEffect(() => {
    if (isOpen && drawerContent === EDrawerContent.TRAN_DETAILS) getTransactionDetails();
  }, [isOpen, drawerContent, getTransactionDetails]);

  switch (drawerContent) {
    case EDrawerContent.TRAN_DETAILS:
      drawerContentComponent = (
        <TransactionDetails
          onOpenTagDrawer={() => dispatchDrawerContent(EDrawerContent.ATTACH_TAG)}
          onOpenNoteDrawer={() => dispatchDrawerContent(EDrawerContent.ATTACH_NOTE)}
          onOpenReceiptDrawer={() => dispatchDrawerContent(EDrawerContent.ATTACH_RECEIPT)}
          isTransactionDetailsLoading={isTransactionDetailsLoading}
          transactionDetails={transactionDetails}
          updateTransactionDetails={getTransactionDetails}
        />
      );
      break;
    case EDrawerContent.ATTACH_NOTE:
      drawerContentComponent = (
        <AttachAttribute
          variant="Note"
          onCloseDrawer={() => {
            dispatchDrawerContent(EDrawerContent.TRAN_DETAILS);
          }}
        />
      );
      break;
    case EDrawerContent.ATTACH_TAG:
      drawerContentComponent = (
        <AttachAttribute
          variant="Tag"
          onCloseDrawer={() => {
            dispatchDrawerContent(EDrawerContent.TRAN_DETAILS);
          }}
        />
      );
      break;
    case EDrawerContent.ATTACH_RECEIPT:
      drawerContentComponent = (
        <AttachReceipt
          onCloseDrawer={() => {
            dispatchDrawerContent(EDrawerContent.TRAN_DETAILS);
          }}
        />
      );
      break;
    default:
      drawerContentComponent = <></>;
  }

  return (
    <Drawer
      // Close the drawer and reset initial drawer content back to the transaction details
      onDimmerClick={e => {
        dispatchDrawerContent(EDrawerContent.TRAN_DETAILS);
        return onDimmerClick(e);
      }}
      isOpen={isOpen}>
      <div className="text-white">
        {/* The top buttons */}
        <div className="flex flex-row-reverse justify-between py-10">
          <Icon
            // Close the drawer and reset initial drawer content back to the transaction details
            onClick={() => {
              dispatchDrawerContent(EDrawerContent.TRAN_DETAILS);
              onClose();
            }}
            name="cross"
            className="cursor-pointer"
          />
          {drawerContent !== EDrawerContent.TRAN_DETAILS && (
            <Icon
              onClick={() => {
                dispatchDrawerContent(EDrawerContent.TRAN_DETAILS);
              }}
              name="arrow-left"
              className="cursor-pointer text-white"
            />
          )}
        </div>

        {drawerContentComponent}
      </div>
    </Drawer>
  );
};

export default TransactionDetailsDrawer;
