import type { IconProps } from 'components';
import moment from 'moment';

import { ICompanyInformationAPI, IPersonalInformationAPI } from '../_api/moreInfo.types';

export interface IInfoDataCard {
  title: string;
  detail?: string | number;
  iconName: IconProps['name'];
}

export const buildPersonalInfoArray = (personInfo: IPersonalInformationAPI): IInfoDataCard[] => [
  {
    title: 'Email Address',
    detail: personInfo?.emailAddress,
    iconName: 'mail',
  },
  {
    title: 'Phone number',
    detail: personInfo?.phoneNumber,
    iconName: 'phone',
  },
  {
    title: 'Date of Birth',
    detail: moment(personInfo?.dateOfBirth).format('LL'),
    iconName: 'calendar',
  },
  {
    title: 'Address line 1 ',
    detail: personInfo?.residenceAddressLine1,
    iconName: 'home',
  },
  {
    title: 'Address line 2',
    detail: personInfo?.residenceAddressLine2,
    iconName: 'home',
  },
  {
    title: 'City',
    detail: personInfo?.residenceAddressCity,
    iconName: 'address',
  },
  {
    title: 'Country',
    detail: personInfo?.residenceCountryCode,
    iconName: 'map',
  },
  {
    title: 'Postcode',
    detail: personInfo?.residenceAddressPostCode,
    iconName: 'passcode',
  },
  {
    title: 'ID Number',
    detail: personInfo?.personIdentityCode,
    iconName: 'id-number',
  },
];

export const buildCompanyInfoArray = (companyInfo: ICompanyInformationAPI): IInfoDataCard[] => [
  {
    title: 'Email Address',
    detail: companyInfo?.email,
    iconName: 'mail',
  },
  {
    title: 'Phone number',
    detail: companyInfo?.phone,
    iconName: 'phone',
  },
  {
    title: 'Address line 1 ',
    detail: companyInfo?.addressLine1,
    iconName: 'home',
  },
  {
    title: 'Address line 2',
    detail: companyInfo?.addressLine2,
    iconName: 'home',
  },
  {
    title: 'Address line 3',
    detail: companyInfo?.addressLine3,
    iconName: 'home',
  },
  {
    title: 'City',
    detail: companyInfo?.addressCity,
    iconName: 'address',
  },
  {
    title: 'Country',
    detail: companyInfo?.businessInCountryCode,
    iconName: 'map',
  },
  {
    title: 'Postcode',
    detail: companyInfo?.addressPostCode,
    iconName: 'passcode',
  },
];
