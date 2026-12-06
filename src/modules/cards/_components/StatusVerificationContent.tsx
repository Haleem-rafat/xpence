import { useQueryClient } from '@tanstack/react-query';
import { Button, ConfirmPasswordStep, H2, Illustration, P, Toggle } from 'components';
import { ErrorSnackbar, SuccessSnackbar } from 'components/snackBar';
import { useAppDispatch, useAppSelector } from 'hooks';
import { Teams } from 'modules/teams/_api';
import { useEffect, useState } from 'react';
import { EFeature } from 'shared/types';
import { TEmployee } from '../_api/cards/cards.types';
import { selectRequestIdForm, updateRequestIdForm } from '../_store/cardsSlice';

export const PendingVerificationContent = () => (
  <>
    <Illustration name="Face ID" />
    <div className="flex w-4/5 flex-col items-center justify-center gap-1">
      <H2> ID Verification Pending</H2>
      <P className="text-center">
        A verification request has been sent and must be compleated before the new card can be
        issued.
      </P>
    </div>
  </>
);

export const RequestVerificationContent = ({ member }: { member: TEmployee }) => {
  const [step, setStep] = useState(0);
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const requestIdForm = useAppSelector(selectRequestIdForm);
  const featuresList = requestIdForm.Features || [];
  const isChecked = featuresList.includes(EFeature.ONBOARDINGCARDS);
  const { mutate, isSuccess, isError, isLoading } = Teams.useInviteTeamMember({
    onError: (error: any) => {
      ErrorSnackbar(
        error?.response?.data?.technicalMessage || error?.message || 'Something went wrong!',
      );
    },

    onSuccess: () => {
      SuccessSnackbar('Sent ID verification request');
      queryClient.invalidateQueries(['EmployeeList']);
    },
  });

  const handleFeatureToggle: React.ChangeEventHandler<HTMLInputElement> = () => {
    const newFeaturesList = !isChecked
      ? [...featuresList, EFeature.ONBOARDINGCARDS]
      : featuresList.filter(item => item !== EFeature.ONBOARDINGCARDS);
    dispatch(
      updateRequestIdForm({
        Features: newFeaturesList,
        RoleInBusiness: requestIdForm.RoleInBusiness,
      }),
    );
  };

  const handleConfirmRequest = (password: string) => mutate({ ...requestIdForm, password });

  const renderStep = () => {
    if (isSuccess) {
      return (
        <div className="mt-8 flex h-fit flex-col items-center justify-center">
          <Illustration name="Success" />
          <H2 className="mb-3">Invitation Done</H2>
          <P>
            {member.FirstName} {member.LastName} ID verification sent
          </P>
        </div>
      );
    }

    if (isError) {
      return (
        <div className="mt-8 flex h-fit flex-col items-center justify-center">
          <Illustration name="Failure" />
          <H2 className="mb-3">Request Failed</H2>
          <P>Something went wrong</P>
        </div>
      );
    } else {
      if (step === 0) {
        return (
          <>
            <div className="flex w-full flex-col">
              <H2>Request ID Verification</H2>
              <P>
                {member.FirstName} {member.LastName}
              </P>
            </div>
            <P>
              Please enable card permission for this employee prior to issuing cards. Also, the
              employee will need to finish ID Verification before you can issue card.
            </P>
            <div className="flex h-full w-full flex-col gap-3">
              <div className="flex h-full w-full flex-row">
                <P className="mr-auto capitalize">Cards</P>
                <Toggle onChange={handleFeatureToggle} checked={isChecked} disabled={isLoading} />
              </div>
              <P small>
                Enabling this means that you can issue physical and virtual cards to this employee
              </P>
              <Button className="mt-12" onClick={() => setStep(1)}>
                Confirm
              </Button>
            </div>
          </>
        );
      } else if (step === 1) {
        return (
          <ConfirmPasswordStep
            actionCreator={updateRequestIdForm}
            title={`Request ID verifiaction for ${member.FirstName} ${member.LastName}`}
            message="Enter your password to confirm ID verification request"
            onNextStep={handleConfirmRequest}
          />
        );
      }
    }
  };

  useEffect(() => {
    dispatch(updateRequestIdForm({ ...member, Features: [] }));
  }, []);

  return (
    <div className="dark flex h-full w-full flex-col items-center justify-center gap-8">
      {renderStep()}
    </div>
  );
};
