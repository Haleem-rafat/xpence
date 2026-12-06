import { ConfirmPasswordStep, Drawer, H2, Icon, Illustration, P } from 'components';
import type { DrawerProps } from 'components/drawer';
import { useAppDispatch, useAppSelector } from 'hooks';
import { Teams } from 'modules/teams/_api';
import { selectInviteForm, updateInviteForm } from 'modules/teams/_store/teamsSlice';
import { useCallback } from 'react';
import { ClipLoader } from 'react-spinners';
import AddEmployeeForm from '../newCardSteps/AddEmployeeForm';

interface AddEmployeeDrawerProps extends Omit<DrawerProps, 'children'> {
  closeDrawerHandler: () => void;
}

const AddEmployeeDrawer = ({ isOpen, closeDrawerHandler }: AddEmployeeDrawerProps) => {
  const dispatch = useAppDispatch();
  const inviteForm = useAppSelector(selectInviteForm);

  const { mutate: inviteMember, isSuccess, isError, status } = Teams.useInviteTeamMember();

  const activeIdx = inviteForm.step;

  const onClose = () => {
    closeDrawerHandler();
  };

  const RenderedStep = useCallback(() => {
    // request password
    if (activeIdx === 1) {
      return (
        <ConfirmPasswordStep
          onNextStep={password => {
            dispatch(updateInviteForm({ step: 2 }));
            const { step, isDrawerOpen, ...formData } = inviteForm;
            inviteMember({ ...formData, password });
          }}
          actionCreator={updateInviteForm}
          message={`Enter the password to invite ${inviteForm.FirstName} ${inviteForm.LastName}`}
          title="Confirm Invitation"
        />
      );
    }
    // response status
    else if (activeIdx === 2) {
      if (isSuccess) {
        return (
          <div className="dark mt-8 flex h-fit flex-col items-center justify-center">
            <div className="flex w-full flex-row justify-between pt-10">
              <Icon
                onClick={onClose}
                name="cross"
                className="ml-auto mb-3 cursor-pointer text-white"
              />
            </div>
            <Illustration name="Success" />
            <H2 className="mb-3">Invitation Done</H2>
            <P>
              {inviteForm.FirstName} {inviteForm.LastName} is successfully invited
            </P>
          </div>
        );
      } else if (isError) {
        return (
          <div className="dark mt-8 flex h-fit flex-col items-center justify-center">
            <div className="flex w-full flex-row justify-between pt-10">
              <Icon
                onClick={onClose}
                name="cross"
                className="ml-auto mb-3 cursor-pointer text-white"
              />
            </div>
            <Illustration name="Failure" />
            <H2 className="mb-3">Invitation Failed</H2>
            <P>Something went wrong</P>
          </div>
        );
      } else {
        return (
          <div className="dark mt-8 flex h-full w-full flex-col items-center justify-center">
            <ClipLoader color="white" size="75px" />
          </div>
        );
      }
    }
    // default || step 0
    else return <AddEmployeeForm onClose={onClose} />;
  }, [activeIdx, status]);

  return (
    <Drawer isOpen={isOpen} onDimmerClick={onClose}>
      <RenderedStep />
    </Drawer>
  );
};

export default AddEmployeeDrawer;
