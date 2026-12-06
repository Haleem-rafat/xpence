import { ECountryCode } from 'constants/countries';
import type { RootState } from 'store';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TGroupedWalletOperationsByDate } from 'modules/account/_api/accounts.types';
import {
  EAccountDrawers,
  EAddMoneyMethod,
  IAccountMoveMoneyForm,
  IAccountState,
  IBusinessInfo,
} from './accountSlice.types';

const initialState: IAccountState = {
  wallets: [],
  walletOperations: {
    Results: [],
    CurrentPage: 0,
    PageCount: 0,
    PageSize: 0,
    RowCount: 0,
    FirstRowOnPage: 0,
    LastRowOnPage: 0,
  },
  businessInfo: {
    businessName: '',
    country: ECountryCode.BAHRAIN,
  },
  openDrawer: EAccountDrawers.NONE,
  moveMoneyForm: {
    addingMethod: EAddMoneyMethod.NONE,
    source: null,
    target: null,
    targetLimit: 0,
    amount: 0,
    password: '',
    recipientName: '',
    loading: false,
    error: false,
    success: false,
  },
  openedTransaction: null,
  groupedWalletOperations: [],
};

export const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {
    setAccountWallets: (state, action) => {
      state.wallets = action.payload;
    },
    setWalletOperations: (state, action) => {
      state.walletOperations = action.payload;
    },
    clearWalletOperations: state => {
      state.walletOperations = initialState.walletOperations;
    },
    setAccountOpenDrawer: (state, action) => {
      state.openDrawer = action.payload;
    },
    setGroupedWalletOperations: (
      state,
      action: PayloadAction<TGroupedWalletOperationsByDate[]>,
    ) => {
      state.groupedWalletOperations = action.payload;
    },
    setBusinessInfo: (state, action: PayloadAction<IBusinessInfo>) => {
      state.businessInfo = action.payload;
    },
    updateMoveMoneyForm: (state, action: PayloadAction<Partial<IAccountMoveMoneyForm>>) => {
      state.moveMoneyForm = {
        ...state.moveMoneyForm,
        ...action.payload,
      };
    },
    resetMoveMoneyForm: state => {
      state.moveMoneyForm = initialState.moveMoneyForm;
    },
    setAccountOpenedTransaction: (state, action) => {
      state.openedTransaction = action.payload;
    },
  },
});

export const {
  setAccountWallets,
  setWalletOperations,
  clearWalletOperations,
  setAccountOpenDrawer,
  setBusinessInfo,
  setGroupedWalletOperations,
  updateMoveMoneyForm,
  resetMoveMoneyForm,
  setAccountOpenedTransaction,
} = accountSlice.actions;

export const selectAccountWallet = (state: RootState) => state.account.wallets?.[0];
export const selectWallletOperations = (state: RootState) => state.account.walletOperations;
export const selectAccountOpenDrawer = (state: RootState) => state.account.openDrawer;
export const selectMoveMoneyForm = (state: RootState) => state.account.moveMoneyForm;
export const selectBusinessInfo = (state: RootState) => state.account.businessInfo;
export const selectAccountOpenedTransaction = (state: RootState) => state.account.openedTransaction;
export const selectGroupedWalletOperations = (state: RootState) =>
  state.account.groupedWalletOperations;

export default accountSlice.reducer;
