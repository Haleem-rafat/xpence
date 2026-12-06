import { createSlice } from '@reduxjs/toolkit';
import { RootState } from 'store';

const initialState = {
  isLogoutDrawerOpen: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // logout actions : remove all login effects and states...
    toggleLogoutDrawer: state => {
      state.isLogoutDrawerOpen = !state.isLogoutDrawerOpen;
    },
  },
});

/* actions */
export const { toggleLogoutDrawer } = authSlice.actions;

/* selectors */
export const selectDrawerState = (state: RootState) => state.auth.isLogoutDrawerOpen;

/* reducer */
export default authSlice.reducer;
