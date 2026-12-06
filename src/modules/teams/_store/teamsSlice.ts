import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WritableDraft } from 'immer/dist/internal';
import { EBusinessPersonStatus, ERole } from 'shared/types';
import { RootState } from 'store';
import { EGender, ITeamState } from './teamsSlice.types';

const initialState: ITeamState = {
  inviteMemberForm: {
    step: 0,
    isDrawerOpen: false,
    RoleInBusiness: ERole.EMPLOYEE,
    FirstName: '',
    LastName: '',
    Gender: EGender.MALE,
    Email: '',
    MobileNo: '',
    Title: '',
    password: '',
    Features: [],
  },

  editMemberForm: {
    // fetch all user data and send it all again with the updated values
    BusinessPersonGuid: '',
    UserAccountGuid: '',
    BusinessGuid: '',
    PersonGuid: '',

    FirstName: '',
    LastName: '',
    MobileNo: '',
    Title: '',
    Email: '',

    BusinessPersonStatus: EBusinessPersonStatus.UNKNOWN,
    RoleInBusiness: ERole.EMPLOYEE,
    OwnershipPercentage: 0,
    Gender: EGender.MALE,
    Features: [],

    PhotoThumbnailUrl: '',
    PhotoUrl: '',

    CreatedOn: '',
    Dob: '',

    ExternalOnfidoCheckCompleted: false,
    OnfidoCheckCompleted: false,
    XPersonCode: '',

    password: '',
  },
};

export const teamsSlice = createSlice({
  name: 'teams',
  initialState,

  reducers: {
    updateInviteForm: (state, action: PayloadAction<Partial<ITeamState['inviteMemberForm']>>) => {
      state.inviteMemberForm = {
        ...state.inviteMemberForm,
        RoleInBusiness:
          action.payload?.PersonRoleInBusiness ||
          action.payload?.RoleInBusiness ||
          state.inviteMemberForm.RoleInBusiness, //add the both keys to match the form of the two API shapes
        ...action.payload,
      };
    },
    resetInviteForm: state => {
      state.inviteMemberForm = initialState.inviteMemberForm;
    },

    updateEditForm: (state, action: PayloadAction<Partial<ITeamState['editMemberForm']>>) => {
      state.editMemberForm = { ...state.editMemberForm, ...action.payload };
    },
    resetEditForm: state => {
      state.editMemberForm = initialState.editMemberForm;
    },
  },
});

export const { updateInviteForm, resetInviteForm, updateEditForm, resetEditForm } =
  teamsSlice.actions;

export const selectInviteForm = (state: RootState) => state.teams.inviteMemberForm;
export const selectEditForm = (state: RootState) => state.teams.editMemberForm;

export default teamsSlice.reducer;
