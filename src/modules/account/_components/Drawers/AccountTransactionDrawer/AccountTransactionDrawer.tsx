import React, { useState } from 'react';
import { Drawer, Icon } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import {
  selectAccountOpenDrawer,
  selectAccountOpenedTransaction,
  setAccountOpenDrawer,
  setAccountOpenedTransaction,
} from 'modules/account/_store/accountSlice';
import { EAccountDrawers } from 'modules/account/_store/accountSlice.types';
import AccountTransactionDetails from 'modules/account/_components/Drawers/AccountTransactionDrawer/AccountTransactionDetails';
import { AccountAPI } from 'modules/account/_api';
import { TWalletOperation } from 'modules/account/_api/accounts.types';

const AccountTransactionDrawer: React.FC = () => {
  const dispatch = useAppDispatch();
  const openDrawer = useAppSelector(selectAccountOpenDrawer);
  const isOpen = openDrawer === EAccountDrawers.TRANSACTION_DETAILS;
  const walletOperationId = useAppSelector(selectAccountOpenedTransaction)?.Id;

  const [operationDetails, setOperationDetails] = useState<TWalletOperation | null>(null);

  const { isFetching: isOperationDetailsLoading } = AccountAPI.useGetWalletOperationById(
    walletOperationId || '',
    {
      onSuccess(data) {
        setOperationDetails(data);
      },
      enabled: isOpen && !!walletOperationId,
    },
  );

  const handleClose = () => {
    // cleanup
    setOperationDetails(null);
    dispatch(setAccountOpenedTransaction(null));
    dispatch(setAccountOpenDrawer(EAccountDrawers.NONE));
  };

  return (
    <Drawer onDimmerClick={handleClose} isOpen={isOpen}>
      <div className="text-white">
        <div className="flex flex-row-reverse justify-between py-10">
          <Icon onClick={handleClose} name="cross" className="cursor-pointer" />
        </div>

        <AccountTransactionDetails
          loading={isOperationDetailsLoading}
          transactionDetails={operationDetails}
        />
      </div>
    </Drawer>
  );
};

export default AccountTransactionDrawer;
