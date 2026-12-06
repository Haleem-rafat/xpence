import { api } from 'api';
import { TTransferMoneyFromWalletRequest, TWalletOperationsParams } from './accounts.types';

const ACCOUNT_WALLETS_API = 'Account.Wallets/v2.0';

export const getAccountWallets = () => {
  return api.get(`${ACCOUNT_WALLETS_API}/Wallets`);
};

export const getWalletOperations = ({ walletId, page, pageSize }: TWalletOperationsParams) => {
  return api.get(
    `${ACCOUNT_WALLETS_API}/Wallets/${walletId}/Operations?page=${page}&pageSize=${pageSize}`,
  );
};

export const getWalletOperationById = (operationId: string) => {
  return api.get(`${ACCOUNT_WALLETS_API}/Operations/${operationId}`);
};

export const transferMoneyFromWallet = ({
  CardId,
  WalletId,
  Amount,
  CurrencyCode,
  Password,
}: TTransferMoneyFromWalletRequest) => {
  return api.post(`${ACCOUNT_WALLETS_API}/Pipes/XpenceCards/transferFromWallet`, {
    CardId,
    WalletId,
    Amount,
    CurrencyCode,
    Password,
  });
};
