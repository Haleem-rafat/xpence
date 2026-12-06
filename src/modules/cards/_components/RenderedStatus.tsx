import { EStates, States } from 'components';
import { TEmployee } from 'modules/cards/_api/cards/cards.types';
import { EFeature } from 'shared/types';

interface RenderedStatusProps {
  member: TEmployee;
}
const RenderedStatus = ({ member }: RenderedStatusProps) => {
  // user ID state
  const isIdPending = member.Features.includes(EFeature.ONBOARDINGCARDS);
  const isIdRequest = !(
    member.Features.includes(EFeature.CARDS) || member.Features.includes(EFeature.ONBOARDINGCARDS)
  );
  const isIdVerficationRequired = isIdPending || isIdRequest;
  if (isIdVerficationRequired) {
    return (
      <>
        {/* status */}
        <div className="col-start-3 col-end-4 row-start-1 row-end-2 text-end text-xs text-gray">
          Status
        </div>

        {/* ID verification status */}
        <div className="col-start-3 col-end-4 row-start-2 row-end-3 flex flex-row items-center self-end text-end text-base font-normal">
          <States state={isIdPending ? EStates.PENDING : EStates.REQUESTING} />
          <span className="whitespace-nowrap">
            {isIdPending ? 'ID Verification Pending' : 'Request ID Verification '}
          </span>
        </div>
      </>
    );
  }

  return (
    <>
      {/* card issued */}
      <div className="col-start-3 col-end-4 row-start-1 row-end-2 text-end text-xs text-gray">
        Card Issued
      </div>

      {/* count of cards */}
      <div className="col-start-3 col-end-4 row-start-2 row-end-3 self-end text-end text-base font-normal">
        {member.Cards.length}
      </div>
    </>
  );
};

export default RenderedStatus;
