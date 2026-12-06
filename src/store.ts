import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query/react';
import accountSlice from 'modules/account/_store/accountSlice';
import appReducer from 'modules/app/_store/appSlice';
import authReducer from 'modules/auth/_store/authSlice';
import cardsReducer from 'modules/cards/_store/cardsSlice';
import userCardsReducer from 'modules/cards/_store/userCardsSlice';
import expencesSlice from 'modules/expences/_store/expencesSlice';
import teamsSlice from 'modules/teams/_store/teamsSlice';

export const store = configureStore({
  reducer: {
    app: appReducer,
    auth: authReducer,
    cards: cardsReducer,
    userCards: userCardsReducer,
    expences: expencesSlice,
    account: accountSlice,
    teams: teamsSlice,
  },
});

setupListeners(store.dispatch);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
