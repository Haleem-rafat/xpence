/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { getUserFeatures } from './appApis';

export const AppAPI = {
  useGetUserFeatures: (
    options?: Omit<
      UseQueryOptions<unknown, unknown, unknown, string[]>,
      'initialData' | 'queryFn' | 'queryKey'
    > & { initialData?: (() => undefined) | undefined },
  ) => {
    return useQuery(['user-features'], async () => (await getUserFeatures()).data, options);
  },
};
