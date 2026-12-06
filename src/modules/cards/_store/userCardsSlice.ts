import { ECountryCode, ECurrencyCode } from 'constants/countries';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ECardStateApiValues, ECardType } from 'enums/cardStateEnums';
import type { RootState } from 'store';

import { TCard, TTeamMemberCard } from '../_api/cards/cards.types';

import { IUserCardsState } from './types/userCardsSlice.types';

// Define the initial state using that type
const initialState: IUserCardsState = {
  userCardsById: [],
  allUserCardsByIdLoading: false,
  cardLimitLoading: false,
  cardShown: {
    Id: '',
    FullName: '',
    CardNumber: '',
    CardExpireDate: '',
    CardStatus: ECardStateApiValues.CREATED,
    Balance: 0,
    CurrencyCode: ECurrencyCode.UAE,
    CardType: ECardType.PALSTIC,
    RequireActivationFrom: '',
    CardProgramId: '',
    NickName: '',
  },
  cardLimit: {
    CardLimitAmount: 0,
    CurrencyCode: '',
    DailyCurrentTopupCount: 0,
    DailyCurrentTopupSum: 0,
    DailyMaxTopupAmount: 0,
    DailyMaxTopupCount: 0,
    MaxCardsPerCompany: 0,
    MaxTopupAmount: 0,
    MinTopupAmount: 0,
    MonthlyCurrentTopupSum: 0,
    MonthlyMaxTopupAmount: 0,
    OwnerCardLimitAmount: 0,
    POsSingleTransactionLimitAmount: 0,
  },
  cardPermissions: {
    CardId: '',
    OnlineTransactionsAllowed: false,
    InternationalTransactionsAllowed: false,
    PosTransactionsAllowed: false,
    AtmTransactionsAllowed: false,
    ContactlessTransactionsAllowed: false,
    CardLimitAmountEnabled: false,
    CardLimitAmount: 0,
    PosTransactionLimitEnabled: false,
    PosTransactionMaxAmount: 0,
    XpenceCategoriesControlOn: false,
    CategoriesAllowances: [],
  },
  cardStateLoading: false,
  toggleLoading: false,
};

export const cardsDetailsSlice = createSlice({
  name: 'cardsDetails',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    // Use the PayloadAction type to declare the contents of `action.payload`
    setUserCardsById: (state, action) => {
      state.userCardsById = action.payload;
    },
    setUserCardsByIdLoading: (state, action) => {
      state.allUserCardsByIdLoading = action.payload;
    },
    setCardShown: (state, action) => {
      state.cardShown = action.payload;
    },
    setShownCardLimit: (state, action) => {
      state.cardLimit = action.payload;
    },
    setCardLimitLoading: (state, action) => {
      state.cardLimitLoading = action.payload;
    },
    setCardPermissions: (state, action) => {
      state.cardPermissions = action.payload;
    },
    setCardStateLoading: (state, action) => {
      state.cardStateLoading = action.payload;
    },
    setToggleLoading: (state, action) => {
      state.toggleLoading = action.payload;
    },
    increaseCardBalanceById: (state, action: PayloadAction<{ id: string; amount: number }>) => {
      state.userCardsById = state.userCardsById.map((card: TCard | TTeamMemberCard) => {
        if (card.Id === action.payload.id)
          return { ...card, Balance: card.Balance + action.payload.amount };
        return card;
      });

      if (state.cardShown.Id === action.payload.id) {
        state.cardShown = {
          ...state.cardShown,
          Balance: state.cardShown.Balance + action.payload.amount,
        };
      }
    },
  },
});

export const {
  setUserCardsById,
  setUserCardsByIdLoading,
  setCardShown,
  setShownCardLimit,
  setCardLimitLoading,
  setToggleLoading,
  setCardPermissions,
  setCardStateLoading,
  increaseCardBalanceById,
} = cardsDetailsSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectAllUserCardsById = (state: RootState) => state.userCards.userCardsById;
export const selectAllUserCardsByIdLoading = (state: RootState) =>
  state.userCards.allUserCardsByIdLoading;
export const selectCardShown = (state: RootState) => state.userCards.cardShown;
export const selectShownCardLimit = (state: RootState) => state.userCards.cardLimit;
export const selectCardLimitLoading = (state: RootState) => state.userCards.cardLimitLoading;
export const selectToggleLoading = (state: RootState) => state.userCards.toggleLoading;
export const selectCardState = (state: RootState) => state.userCards.cardPermissions;
export const selectCardStateLoading = (state: RootState) => state.userCards.cardStateLoading;
export const selectCardsPermissions = (state: RootState) => state.userCards.cardPermissions;

export default cardsDetailsSlice.reducer;
