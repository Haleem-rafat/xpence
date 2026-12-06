import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from 'store';

import {
  IExpencesState,
  TTransactionOpenedInfo,
  TNoteUpdateDto,
  ETransactionType,
  TAttachmentUpdateDto,
  EDrawerContent,
  TTagUpdateDto,
  EDateRange,
} from './expencesSlice.types';

const initialState: IExpencesState = {
  allCompanyCardTransactions: {
    Results: [],
    CurrentPage: 0,
    PageCount: 0,
    PageSize: 0,
    RowCount: 0,
    FirstRowOnPage: 0,
    LastRowOnPage: 0,
  },
  loadingAllCompanyCardTransactions: false,
  filteredTransactionsCount: {
    TransactionsWithoutNoteCount: 0,
    TransactionsWithoutReceiptCount: 0,
    TransactionsWithoutNoteAndReceiptCount: 0,
  },
  transactionOpenedInfo: {
    userId: '',
    cardId: '',
    transactionId: '',
    note: '',
    tag: '',
    drawerContent: EDrawerContent.TRAN_DETAILS,
  },
  topUpRequests: [],
  topUpOpenedInfo: null,
  filterValues: {
    transactionType: ETransactionType.NONE,
    datePeriod: {
      from: '',
      to: '',
    },
  },
};

export const expensesSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    setAllCompanyCardTransaction: (state, action) => {
      state.allCompanyCardTransactions = action.payload;
    },
    setLoadingAllCompanyCardTransaction: (state, action) => {
      state.loadingAllCompanyCardTransactions = action.payload;
    },
    clearAllCompanyTransactions: state => {
      state.allCompanyCardTransactions = initialState.allCompanyCardTransactions;
    },
    setFilteredTransactionsCount: (state, action) => {
      state.filteredTransactionsCount = action.payload;
    },
    setTransactionDrawerContent: (
      state: IExpencesState,
      action: { payload: EDrawerContent; type: string },
    ) => {
      state.transactionOpenedInfo.drawerContent = action.payload;
    },
    setTransactionOpenedInfo: (
      state: IExpencesState,
      action: { payload: TTransactionOpenedInfo; type: string },
    ) => {
      state.transactionOpenedInfo = action.payload;
    },
    updateTransactionNote: (
      state: IExpencesState,
      action: { payload: TNoteUpdateDto; type: string },
    ) => {
      const transactionId = state.allCompanyCardTransactions.Results.findIndex(value => {
        return value.Id === action.payload.transactionId;
      });
      state.allCompanyCardTransactions.Results[transactionId].Note = action.payload.note;
      state.allCompanyCardTransactions.Results[transactionId].HasNotes = action.payload.hasNotes;
    },
    updateTransactionTag: (
      state: IExpencesState,
      action: { payload: TTagUpdateDto; type: string },
    ) => {
      const transactionId = state.allCompanyCardTransactions.Results.findIndex(value => {
        return value.Id === action.payload.transactionId;
      });
      state.allCompanyCardTransactions.Results[transactionId].Tag = action.payload.tag;
      state.allCompanyCardTransactions.Results[transactionId].HasTag = action.payload.hasTag;
    },
    updateTransactionAttachment: (
      state: IExpencesState,
      action: { payload: TAttachmentUpdateDto; type: string },
    ) => {
      const transactionId = state.allCompanyCardTransactions.Results.findIndex(value => {
        return value.Id === action.payload.transactionId;
      });
      state.allCompanyCardTransactions.Results[transactionId].HasAttachments =
        action.payload.hasAttachment;
    },
    setTopUpRequests: (state, action) => {
      state.topUpRequests = action.payload;
    },
    setTopUpOpenedInfo: (state, action) => {
      state.topUpOpenedInfo = action.payload;
    },
    setDateRangeFilter: (state, action) => {
      state.filterValues.datePeriod = action.payload;
    },
    setTransactionDateRange: (
      state: IExpencesState,
      action: { payload: EDateRange; type: string },
    ) => {
      state.filterValues.dateRange = action.payload;
    },
    setTransactionTypeFilter: (state, action) => {
      state.filterValues.transactionType = action.payload;
    },
    clearTransactionFilter: state => {
      state.filterValues = initialState.filterValues;
    },
  },
});

export const {
  setAllCompanyCardTransaction,
  setLoadingAllCompanyCardTransaction,
  setFilteredTransactionsCount,
  setTransactionDrawerContent,
  setTransactionOpenedInfo,
  updateTransactionNote,
  updateTransactionTag,
  updateTransactionAttachment,
  setTopUpRequests,
  setTopUpOpenedInfo,
  setDateRangeFilter,
  setTransactionTypeFilter,
  setTransactionDateRange,
  clearTransactionFilter,
  clearAllCompanyTransactions,
} = expensesSlice.actions;

export const selectAllCompanyCardTransactions = (state: RootState) =>
  state.expences.allCompanyCardTransactions;
export const selectLoadingAllCompanyCardTransactions = (state: RootState) =>
  state.expences.loadingAllCompanyCardTransactions;
export const selectFilteredTransactionsCount = (state: RootState) =>
  state.expences.filteredTransactionsCount;
export const selectTransactionOpenedInfo = (state: RootState) =>
  state.expences.transactionOpenedInfo;
export const selectTopUpRequests = (state: RootState) => state.expences.topUpRequests;
export const selectTopUpOpenedInfo = (state: RootState) => state.expences.topUpOpenedInfo;
export const selectFilterValues = (state: RootState) => state.expences.filterValues;

export default expensesSlice.reducer;
