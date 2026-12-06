import { H2, Illustration, P } from 'components';
import { useAppSelector } from 'hooks';
import { selectInviteForm } from 'modules/teams/_store/teamsSlice';
import { ClipLoader } from 'react-spinners';

const InviteConfirmStep: React.FC<{
  invitationStatus: 'loading' | 'error' | 'idle' | 'success';
}> = ({ invitationStatus }) => {
  const inviteForm = useAppSelector(selectInviteForm);

  return (
    <div className="dark mt-8 flex flex-col gap-4">
      <H2>Invite new member</H2>

      {invitationStatus === 'success' && (
        <div className="mt-8 flex h-fit flex-col items-center justify-center">
          <Illustration name="Success" />
          <H2 className="mb-3">Invitation Done</H2>
          <P>
            {inviteForm.FirstName} {inviteForm.LastName} is successfully invited
          </P>
        </div>
      )}

      {invitationStatus === 'loading' && (
        <div className="dark mt-8 flex h-full w-full flex-col items-center justify-center">
          <ClipLoader color="white" size="75px" />
        </div>
      )}

      {invitationStatus === 'error' && (
        <div className="mt-8 flex h-fit flex-col items-center justify-center">
          <Illustration name="Failure" />
          <H2 className="mb-3">Invitation Failed</H2>
          <P>Something went wrong</P>
        </div>
      )}
    </div>
  );
};

export default InviteConfirmStep;
