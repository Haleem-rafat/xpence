import { useQueryClient } from '@tanstack/react-query';
import { Drawer, Icon, Stepper } from 'components';
import { DrawerProps } from 'components/drawer';
import { useAppDispatch } from 'hooks';
import { Teams } from 'modules/teams/_api';
import {
  resetInviteForm,
  selectInviteForm,
  updateInviteForm,
} from 'modules/teams/_store/teamsSlice';
import { useSelector } from 'react-redux';
import InviteConfirmStep from '../InviteMemberSteps/InviteConfirmStep';
import InviteInfoStep from '../InviteMemberSteps/InviteInfoStep';
import InviteMainStep from '../InviteMemberSteps/InviteMainStep';
import InvitePasswordStep from '../InviteMemberSteps/InvitePasswordStep';
import InviteSelectProductStep from '../InviteMemberSteps/InviteSelectProductStep';

interface InviteMemberDrawerProps extends Omit<DrawerProps, 'children'> {
  closeDrawerHandler: () => void;
}

const InviteMemberDrawer = ({ isOpen, closeDrawerHandler }: InviteMemberDrawerProps) => {
  const dispatch = useAppDispatch();
  const inviteForm = useSelector(selectInviteForm);
  const queryClient = useQueryClient();
  const { mutate: inviteMember, status } = Teams.useInviteTeamMember({
    onSuccess: () => queryClient.invalidateQueries(['teamsList']),
  });

  const activeIdx = inviteForm.step;
  const setActiveIdx = (idx: number) => dispatch(updateInviteForm({ step: idx }));

  const onNextStep = () => setActiveIdx(activeIdx + 1);
  const onPreviousStep = () => setActiveIdx(activeIdx - 1);
  const onClose = () => {
    closeDrawerHandler();
    dispatch(resetInviteForm());
  };

  const onInviteConfirm = (password: string) => {
    const formData = { ...inviteForm, password, OwnershipPercentage: 0 } as any;

    delete formData.step;
    delete formData.isDrawerOpen;
    inviteMember(formData);
  };

  // choice is made for adding a second choice (partner)
  const steps = [
    <InviteMainStep key="invite-step-1" onNextStep={onNextStep} onPreviousStep={onPreviousStep} />,
    <InviteInfoStep key="invite-step-2" onNextStep={onNextStep} onPreviousStep={onPreviousStep} />,
    <InviteSelectProductStep
      key="invite-step-3"
      onNextStep={onNextStep}
      onPreviousStep={onPreviousStep}
    />,
    <InvitePasswordStep
      key="invite-step-4"
      onNextStep={password => {
        onNextStep();

        setTimeout(() => onInviteConfirm(password as any), 0);
      }}
      onPreviousStep={onPreviousStep}
    />,
  ];

  return (
    <Drawer isOpen={isOpen} onDimmerClick={onClose}>
      <div className="dark mb-5 flex h-full flex-col text-white">
        <div className="flex flex-col justify-between pt-10">
          {activeIdx === 0 || activeIdx > steps.length - 1 ? (
            <Icon onClick={onClose} name="cross" className="ml-auto mb-3 cursor-pointer" />
          ) : (
            <Icon
              onClick={onPreviousStep}
              name="arrow-left"
              className="mr-auto mb-3 cursor-pointer"
            />
          )}
        </div>
        {activeIdx > steps.length - 1 ? (
          <InviteConfirmStep invitationStatus={status} />
        ) : (
          <Stepper activeIndex={activeIdx} steps={steps} />
        )}
      </div>
    </Drawer>
  );
};

export default InviteMemberDrawer;
