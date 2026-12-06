import { useMutation, UseMutationOptions, useQuery, UseQueryOptions } from '@tanstack/react-query';
import { IBusinessPerson, ITeamMemberInfo } from './teams.types';
import {
  getAllTeamInfo,
  getMemberInfo,
  getMemberInfoByUserId,
  inviteTeamMember,
  revokeMemberInvitation,
  updateMemeberInfo,
} from './teamsApi';

export type useQueryResult =
  | (Omit<UseQueryOptions<any, unknown, any, string[]>, 'initialData' | 'queryFn' | 'queryKey'> & {
    initialData?: (() => undefined) | undefined;
  })
  | undefined;

export type useMutationResult = Omit<
  UseMutationOptions<any, unknown, any, string[]>,
  'mutationKey' | 'mutationFn'
>;

export const Teams = {
  useGetAllTeamInfo: (options?: useQueryResult) => {
    return useQuery({
      queryKey: ['teamsList'],
      queryFn: async (): Promise<ITeamMemberInfo[]> => getAllTeamInfo().then(data => data.data),
      ...options,
    });
  },

  useGetMemberInfo: (businessPersonId: string, options?: useQueryResult) => {
    return useQuery({
      queryKey: ['team-member', businessPersonId],
      queryFn: async (): Promise<IBusinessPerson> =>
        getMemberInfo(businessPersonId).then(data => data.data),
      enabled: !!businessPersonId,
      ...options,
    });
  },
  useGetMemberInfoByUserId: (userAccountId: string, options?: useQueryResult) => {
    return useQuery({
      queryKey: ['team-member', userAccountId],
      queryFn: async (): Promise<IBusinessPerson> =>
        getMemberInfoByUserId(userAccountId).then(data => data.data),
      enabled: !!userAccountId,
      ...options,
    });
  },

  useUpdateMemberInfo: (options?: useMutationResult) => {
    return useMutation(['updateMember'], updateMemeberInfo, options);
  },

  useInviteTeamMember: (options?: useMutationResult) => {
    return useMutation(['inviteMember'], inviteTeamMember, options);
  },

  useRevokeInvite: (options?: useMutationResult) => {
    return useMutation(['revokeMemberInvite'], revokeMemberInvitation, options);
  },
};
