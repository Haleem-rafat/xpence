import { MemberRow } from 'components';
import { useAppDispatch } from 'hooks';
import { TEmployee } from 'modules/cards/_api/cards/cards.types';
import { resetRequestIdForm } from 'modules/cards/_store/cardsSlice';
import { useState } from 'react';
import { EFeature } from 'shared/types';
import IdVerificationDrawer from '../Drawers/IdVerificationDrawer';
import RenderedStatus from '../RenderedStatus';

type TSelected = {
  id: string;
  title: string;
};
interface AddMemberRowProps {
  member: TEmployee;
  selected: TSelected;
  setSelected: React.Dispatch<React.SetStateAction<TSelected>>;
}
const AddMemberRow = ({ member, selected, setSelected }: AddMemberRowProps) => {
  const dispatch = useAppDispatch();
  const isIdPending = member.Features.includes(EFeature.ONBOARDINGCARDS);
  const isIdRequest = !(
    member.Features.includes(EFeature.CARDS) || member.Features.includes(EFeature.ONBOARDINGCARDS)
  );
  const isIdVerficationRequired = isIdPending || isIdRequest;
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const closeDrawerHandler = () => {
    setIsDrawerOpen(false);
    dispatch(resetRequestIdForm());
  };
  return (
    <>
      <MemberRow
        member={member}
        selectState={{ selected, setSelected }}
        statusRender={() => <RenderedStatus member={member} />}
        onSelect={() => setIsDrawerOpen(true)}
      />
      {isIdVerficationRequired && (
        <IdVerificationDrawer
          isDrawerOpen={isDrawerOpen}
          closeDrawerHandler={closeDrawerHandler}
          isIdPending={isIdPending}
          member={member}
        />
      )}
    </>
  );
};
export default AddMemberRow;
