import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { api, EAPI } from 'api';
import {
  ICompanyInformationAPI,
  IPersonalInformationAPI,
} from 'modules/moreInfo/_api/moreInfo.types';
import { setBusinessInfo } from 'modules/account/_store/accountSlice';
import { useEffect } from 'react';
import { useAppDispatch } from './useStore';
import useLocalStorage from './useLocalstorage';

type useQueryResult =
  | (Omit<UseQueryOptions<any, unknown, any, string[]>, 'initialData' | 'queryFn' | 'queryKey'> & {
      initialData?: (() => undefined) | undefined;
    })
  | undefined;

const getPersonalInformation = async () => api.get(EAPI.AUTHV1 + 'Person/GetMyPersonDetails');
const getCompanyInformation = async () => api.get(EAPI.AUTHV1 + 'Businesses/GetMyBusinessMobile');

const Info = {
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

export const useUserInfo = (options?: useQueryResult) => {
  const [, setUserId] = useLocalStorage('userId');

  const {
    data: personData,
    isLoading: personLoading,
    isError: personError,
  } = Info.useGetPersonalInformation(options);

  const {
    data: companyData,
    isLoading: companyLoading,
    isError: companyError,
  } = Info.useGetCompanyInformation(options);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (companyData)
      dispatch(
        setBusinessInfo({
          businessName: companyData.businessName,
          country: companyData.businessInCountryCode,
        }),
      );
  }, [companyData]);

  useEffect(() => {
    if (personData) setUserId(personData.userAccountGuid);
  }, [personData]);

  return {
    person: {
      data: personData,
      isLoading: personLoading,
      isError: personError,
    },

    company: {
      data: companyData,
      isLoading: companyLoading,
      isError: companyError,
    },
  };
};
