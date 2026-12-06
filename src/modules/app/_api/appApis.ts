import { api } from 'api';

export const getUserFeatures = () => {
  // TODO: add features endpoint when ready.
  return api.get<string[]>('');
};
