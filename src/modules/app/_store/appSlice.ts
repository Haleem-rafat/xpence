import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EFeature } from 'shared/types';
import type { RootState } from 'store';
import { IAppState } from './appSlice.types';

const initialState: IAppState = {
  features: [],
  businessFeatures: [],
  thumbnails: {},
  svgs: {},
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setFeatures: (state, action) => {
      state.features = action.payload;
    },
    setBusinessFeatures: (state, action) => {
      state.businessFeatures = action.payload;
    },
    addThumbnail: (state, { payload }) => {
      state.thumbnails = { ...state.thumbnails, ...payload };
    },
    setSVG: (
      state,
      action: PayloadAction<{
        name: string;
        content: string;
        isFetching: boolean;
      }>,
    ) => {
      state.svgs[action.payload.name] = {
        content: action.payload.content,
        isFetching: action.payload.isFetching,
      };
    },
  },
});

export const selectFeatures = (state: RootState) => state.app.features;
export const selectThumbnails = (state: RootState) => state.app.thumbnails;
export const selectSVG = (state: RootState) => (svgName: string) => state.app.svgs[svgName];
export const hasFeature = (state: RootState) => (feature: EFeature) =>
  state.app.features?.indexOf(feature) >= 0;
export const hasBusinessFeature = (state: RootState) => (feature: EFeature) =>
  state.app.businessFeatures?.indexOf(feature) >= 0;

export const { setFeatures, setBusinessFeatures, setSVG, addThumbnail } = appSlice.actions;
export default appSlice.reducer;
