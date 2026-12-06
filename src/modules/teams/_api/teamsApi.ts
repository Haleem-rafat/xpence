import { api, EAPI } from 'api';
import { IRequestIdForm } from 'modules/cards/_store/types/cardsSlice.types';
import { IEditMemberForm, IInviteMemberApi, IRevokeInviteApi } from '../_store/teamsSlice.types';

const TeamAPI = EAPI.AUTHV2 + 'TeamManagement/';

// read
export const getAllTeamInfo = async () => api.get(TeamAPI + 'GetTeamMemberInfos');

export const getMemberInfo = async (businessPersonId: string) =>
  api.get(TeamAPI + 'GetBusinessPerson/' + businessPersonId);
export const getMemberInfoByUserId = async (userAccountId: string) =>
  api.get(TeamAPI + 'GetBusinessPersonByUserId/' + userAccountId);

// create
export const inviteTeamMember = async (MemberData: IInviteMemberApi | IRequestIdForm) =>
  api.post(TeamAPI + 'CreateBusinessPersonInvitation', MemberData);

// update
export const updateMemeberInfo = async (data: IEditMemberForm) =>
  api.put(
    TeamAPI + 'UpdateBusinessPerson',
    { ...data, BusinessPersonId: data.BusinessPersonGuid }, // map the key to match the difference in the PUT endpoint
    {
      headers: {
        accept: 'text/plain',
        'Content-Type': 'application/json-patch+json',
      },
    },
  );

// delete
export const revokeMemberInvitation = async (data: IRevokeInviteApi) =>
  api.delete(TeamAPI + 'DeleteBusinessPersonInvitation', { data });
