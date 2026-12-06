import { EFeature, EFeatureStatus, ERole } from 'shared/types';
import { IBusinessPerson } from '../_api/teams.types';

export enum EGender {
  MALE = 'Male',
  FEMALE = 'Female',
}

export interface IInviteMemberApi {
  FirstName: string;
  LastName: string;
  Title: string;
  Gender: EGender;
  Email: string;
  MobileNo: string;
  Features: EFeature[];
  RoleInBusiness: ERole;
  PersonRoleInBusiness?: ERole; // to match the response from MemberInfos
  OwnershipPercentage?: number;
}

export interface IUpdateFeatureApi {
  FeatureType: EFeature;
  BusinessPersonId: string;
  FeatureStatus: EFeatureStatus;
  Password: string;
}

export interface IRevokeInviteApi {
  BusinessPersonId: string;
  Password: string;
}

interface IInviteMemberForm extends IInviteMemberApi {
  step: number;
  isDrawerOpen: boolean;
  password: string;
}

export interface IEditMemberForm extends IBusinessPerson {
  password: string;
}
export interface ITeamState {
  inviteMemberForm: IInviteMemberForm;
  editMemberForm: IEditMemberForm;
}
