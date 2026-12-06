import { useMutation, useQuery, UseQueryOptions } from '@tanstack/react-query';
import { ErrorSnackbar, SuccessSnackbar } from 'components/snackBar';

import { ICompanyInformationAPI, IPersonalInformationAPI } from './moreInfo.types';
import {
  getCompanyInformation,
  getPersonalInformation,
  uploadCompanyPhoto,
  uploadPersonPhoto,
} from './moreInfoApi';

export type useQueryResult =
  | (Omit<UseQueryOptions<any, unknown, any, string[]>, 'initialData' | 'queryFn' | 'queryKey'> & {
    initialData?: (() => undefined) | undefined;
  })
  | undefined;

export const Info = {
  useGetPersonalInformation: (options?: useQueryResult) => {
    return useQuery({
      queryKey: ['personInfo'],
      queryFn: async (): Promise<IPersonalInformationAPI> =>
        getPersonalInformation().then(data => data.data),
      ...options,
    });
  },

  useGetCompanyInformation: (options?: useQueryResult) => {
    return useQuery({
      queryKey: ['companyInfo'],
      queryFn: async (): Promise<ICompanyInformationAPI> =>
        getCompanyInformation().then(data => data.data),
      ...options,
    });
  },
};

export const Photo = {
  useUploadPersonAvatar: (options?: useQueryResult) => {
    return useMutation(
      (imageData: File) => {
        const formData = new FormData();
        formData.append('photo', imageData);

        return uploadPersonPhoto(formData);
      },
      {
        onError: () => {
          ErrorSnackbar('Something went wrong!');
        },
        onSuccess: () => {
          SuccessSnackbar('Photo updated successfully');
          setTimeout(() => {
            window.location.reload();
          }, 200);
        },
      },
    );
  },

  useUploadCompanyLogo: (options?: useQueryResult) => {
    return useMutation(
      (imageData: File) => {
        const formData = new FormData();
        formData.append('file', imageData);

        return uploadCompanyPhoto(formData);
      },
      {
        onError: () => {
          ErrorSnackbar('Something went wrong!');
        },
        onSuccess: () => {
          SuccessSnackbar('Photo updated successfully');
          setTimeout(() => {
            window.location.reload();
          }, 6000);
        },
      },
    );
  },
};
