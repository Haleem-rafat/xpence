import { H2, P, StepProps } from 'components';
import { useAppDispatch } from 'hooks';
import { ERole } from 'shared/types';
import { updateInviteForm } from 'modules/teams/_store/teamsSlice';
import TooltipButton from '../TooltipButton/TooltipButton';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface InviteMainStepProps extends StepProps {}

const InviteMainStep = ({ onNextStep }: InviteMainStepProps) => {
  const dispatch = useAppDispatch();

  const choiceHandler = (event: any, choice: ERole) => {
    if (!choice) return;
    dispatch(updateInviteForm({ RoleInBusiness: choice }));
    onNextStep && onNextStep(event);
  };

  return (
    <div className="dark mt-8 flex flex-col gap-4">
      <H2>Invite new member</H2>
      <P>
        You can Invite team members below, please choose the type of Team member that you want to
        invite
      </P>

      <div className="mt-8 flex flex-col gap-4">
        <TooltipButton
          message="Invite a team member to your company"
          icon="teams"
          onClick={e => choiceHandler(e, ERole.EMPLOYEE)}>
          Team member
        </TooltipButton>
        <TooltipButton
          message="Add a partner"
          icon="profile-nickname"
          onClick={e => choiceHandler(e, ERole.CO_FOUNDER)}>
          Partner & Co-Founder
        </TooltipButton>
      </div>
    </div>
  );
};

export default InviteMainStep;
