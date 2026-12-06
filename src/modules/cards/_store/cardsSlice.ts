import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from 'store';

import {
  IActivateCardForm,
  IBusinessCard,
  ICardsState,
  ICreateCardForm,
  IRequestIdForm,
} from './types/cardsSlice.types';

// Define the initial state using that type
const initialState: ICardsState = {
  allBusinessCards: [],
  userCards: [],
  teamCards: [],
  createCardForm: {
    id: '',
    userId: '',
    cardType: '',
    nickname: '',
    address: '1',
    password: '',
    loading: false,
    error: false,
    errorResponse: {},
    success: false,
  },
  activateCardForm: {
    activateCard: true,
    cardId: '',
    password: '',
    pin: '',
    userId: '',
  },
  requestIdForm: {
    RoleInBusiness: '',
    password: '',
  },
  loading: false,
  cardsSummary: {
    CardsSummary: {
      TotalBalance: 0,
      TotalCardsCount: 0,
      OwnerBalance: 0,
      OwnerCardsCount: 0,
    },
    TopUpRequestsSummary: {
      InProgressCount: 0,
      InProgressTotalAmount: 0,
    },
  },
};

export const cardsSlice = createSlice({
  name: 'cards',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    // Use the PayloadAction type to declare the contents of `action.payload`
    setAllBusinessCards: (state, action) => {
      state.allBusinessCards = action.payload;
    },
    setUserCards: (state, action) => {
      state.userCards = action.payload;
    },
    setTeamCards: (state, action) => {
      state.teamCards = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    updateBusinessCard: (state, action: PayloadAction<{ id: string; card: IBusinessCard }>) => {
      state.allBusinessCards = state.allBusinessCards.map((card: IBusinessCard) => {
        if (card.Id === action.payload.id) return action.payload.card;
        return card;
      });
    },
    updateCreateCardForm: (state, action: PayloadAction<Partial<ICreateCardForm>>) => {
      state.createCardForm = {
        ...state.createCardForm,
        ...action.payload,
      };
    },
    updateActivateCardForm: (state, action: PayloadAction<Partial<IActivateCardForm>>) => {
      state.activateCardForm = {
        ...state.activateCardForm,
        ...action.payload,
      };
    },

    updateRequestIdForm: (state, action: PayloadAction<Partial<IRequestIdForm>>) => {
      state.requestIdForm = {
        ...state.requestIdForm,
        RoleInBusiness: action.payload.PersonRoleInBusiness || '',
        ...action.payload,
      };
    },
    resetRequestIdForm: state => {
      state.requestIdForm = initialState.requestIdForm;
    },
    resetCreateCardForm: state => {
      state.createCardForm = initialState.createCardForm;
    },
    setCardsSummary: (state, action) => {
      state.cardsSummary = action.payload;
    },
    clearCardsSummary: state => {
      state.cardsSummary = initialState.cardsSummary;
    },
  },
});

export const {
  setAllBusinessCards,
  setUserCards,
  setTeamCards,
  setLoading,
  updateBusinessCard,
  updateCreateCardForm,
  updateActivateCardForm,
  updateRequestIdForm,
  resetCreateCardForm,
  resetRequestIdForm,
  setCardsSummary,
  clearCardsSummary,
} = cardsSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectAllBusinessCards = (state: RootState) => state.cards.allBusinessCards;
export const selectUserCards = (state: RootState) => state.cards.userCards;
export const selectTeamCards = (state: RootState) => state.cards.teamCards;
export const selectCardsLoading = (state: RootState) => state.cards.loading;
export const selectCreateCardForm = (state: RootState) => state.cards.createCardForm;
export const selectActivateCardForm = (state: RootState) => state.cards.activateCardForm;
export const selectRequestIdForm = (state: RootState) => state.cards.requestIdForm;
export const selectCardsSummary = (state: RootState) => state.cards.cardsSummary;

export default cardsSlice.reducer;
