import { Button, H2, P, StepProps } from 'components';
import { useAppSelector } from 'hooks';
import { hasBusinessFeature } from 'modules/app/_store/appSlice';
import { selectInviteForm } from 'modules/teams/_store/teamsSlice';
import { EFeature } from 'shared/types';
import FeatureToggle from '../FeatureToggle';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface InviteSelectProductStepProps extends StepProps {}

const InviteSelectProductStep = ({ onNextStep }: InviteSelectProductStepProps) => {
  const inviteForm = useAppSelector(selectInviteForm);
  const companyHasFeature = useAppSelector(hasBusinessFeature);
  const hasInvoicesPsp = companyHasFeature(EFeature.INVOICES_PSP);

  const invoicesFeatureKeys = hasInvoicesPsp
    ? [EFeature.INVOICES, EFeature.INVOICES_PSP]
    : EFeature.INVOICES;

  const handleSubmit = (e: any) => {
    onNextStep && onNextStep(e);
  };

  return (
    <div className="dark mt-8 flex flex-col gap-4">
      <H2>Select product</H2>
      <P>Please select product for {`${inviteForm.FirstName} ${inviteForm.LastName}`}</P>

      <div className="mt-8 flex flex-col gap-4">
        <FeatureToggle
          title="Cards"
          storeKey={EFeature.ONBOARDINGCARDS}
          description="Enabling this means that you can issue physical and virtual cards to this employee."
        />
        <FeatureToggle
          title="Invoices"
          storeKey={invoicesFeatureKeys}
          description="Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet."
        />
      </div>
      <Button className="mt-16" disabled={!inviteForm.Features.length} onClick={handleSubmit}>
        Submit
      </Button>
    </div>
  );
};

export default InviteSelectProductStep;
