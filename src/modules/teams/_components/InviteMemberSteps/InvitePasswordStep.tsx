import { ConfirmPasswordStep, StepProps } from 'components';
import { useAppSelector } from 'hooks';
import { selectInviteForm, updateInviteForm } from 'modules/teams/_store/teamsSlice';

type InvitePasswordStepProps = Omit<StepProps, 'onNextStep'> & {
  onNextStep: (password: string) => void;
};

const InvitePasswordStep: React.FC<InvitePasswordStepProps> = ({ onNextStep }) => {
  const inviteForm = useAppSelector(selectInviteForm);

  return (
    <ConfirmPasswordStep
      onNextStep={password => onNextStep && onNextStep(password as any)}
      actionCreator={updateInviteForm}
      message={`Enter the password to invite ${inviteForm.FirstName} ${inviteForm.LastName}`}
      title="Confirm Invitation"
    />
  );
};

export default InvitePasswordStep;
