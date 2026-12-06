import { EFeature } from 'shared/types';

export interface IAppState {
  features: EFeature[];
  businessFeatures: EFeature[];
  thumbnails: { [x: string]: string };
  svgs: {
    [name: string]: {
      content: string;
      isFetching: boolean;
    };
  };
}
