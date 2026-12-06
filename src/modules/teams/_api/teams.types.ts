import { EBusinessPersonStatus, EFeature, ERole, IObProcessPersonState } from 'shared/types';

export interface IPerson {
  // IDs
  UserAccountGuid: string;
  BusinessGuid: string;
  BusinessPersonGuid: string;

  // Infos
  Title?: string;
  FirstName: string;
  LastName: string;
  Email: string;
  Gender: 'Male' | 'Female';
  MobileNo: string;

  PhotoThumbnailUrl: string;
  PhotoUrl: string;

  // Other
  BusinessPersonStatus: EBusinessPersonStatus;
  Designation?: string;
  Features: EFeature[];
}
export interface ITeamMemberInfo extends IPerson {
  Cards: ITeamMemberCard[];
  PersonRoleInBusiness: ERole;
  ObProcessPersonStates: IObProcessPersonState[];
}

export interface IBusinessPerson extends IPerson {
  PersonGuid: string;

  RoleInBusiness: ERole;
  XPersonCode: string;

  // Address
  AddressLine1?: string;
  AddressLine2?: string;
  City?: string;
  CountryCode?: string;
  PostalCode?: string;

  CreatedOn: string;
  Dob: string;
  ExternalOnfidoCheckCompleted: boolean;
  OnfidoCheckCompleted: boolean;
  OwnershipPercentage: number;
}
export interface ITeamMemberCard {
  Id: string;
  UserId: string;

  CardNumber: string;
  CardStatus: string;
  CardType: string;
  Balance: number;
}
