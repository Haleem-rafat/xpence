import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from 'hooks';
import { TWallet } from 'modules/account/_api/accounts.types';
import {
  selectAccountWallet,
  selectWallletOperations,
  setAccountWallets,
  setWalletOperations,
} from 'modules/account/_store/accountSlice';
import { AccountAPI } from '../_api';

export const useWalletsAndOperations = (operationsPageSize = 50) => {
  const dispatch = useAppDispatch();
  const wallet = useAppSelector(selectAccountWallet);

  const walletOperations = useAppSelector(selectWallletOperations);

  const { isLoading: isLoadingWallets, refetch: getWallet } = AccountAPI.useGetWallets({
    enabled: false,
    onSuccess(data) {
      dispatch(setAccountWallets(data.Results));
    },
  });

  const currentWallet: TWallet | undefined = wallet;

  const { isFetching: isOperationsLoading, refetch: getWalletOperations } =
    AccountAPI.useGetWalletOperations(
      {
        walletId: currentWallet?.Id || '',
        page: 1,
        pageSize: operationsPageSize,
      },
      {
        enabled: false,
        onSuccess(data) {
          dispatch(setWalletOperations(data));
        },
      },
    );

  useEffect(() => {
    if (currentWallet) {
      getWalletOperations();
    }
  }, [currentWallet]);

  return {
    walletOperations,
    isLoadingWallets,
    isOperationsLoading,
    currentWallet,
    getWallet,
  };
};
