import { Button, H2, Icon, Illustration, P } from 'components';
import { EUserType, NewCardProps } from 'components/cards/newCard';
import { useLocalStorage, useAppDispatch, useAppSelector } from 'hooks';
import { hasFeature } from 'modules/app/_store/appSlice';
import { updateCreateCardForm } from 'modules/cards/_store/cardsSlice';
import { EFeature } from 'shared/types';

/** Selecting a user type to issue
 *  @setUser {self | employee}
 */
const ForWhichUser = ({
  onDrawerClose,
  onNextStep,
  setUser,
}: {
  onDrawerClose: NewCardProps['onClose'];
  onNextStep: () => void;
  setUser: React.Dispatch<React.SetStateAction<EUserType>>;
}) => {
  const dispatch = useAppDispatch();
  const [storedUserId] = useLocalStorage('userId');
  const userHasFeature = useAppSelector(hasFeature);
  const verificationRequired = userHasFeature(EFeature.ONBOARDINGCARDS);

  return (
    <div className="pt-8 text-white">
      <Icon name="cross" onClick={onDrawerClose} className="ml-auto cursor-pointer" />

      <div className="mt-8">
        <H2>Issue a new card</H2>
        <P className="py-2">
          You can issue cards to yourself to manage office expenses or you can issue card to a team
          member.
        </P>
      </div>

      {verificationRequired ? (
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-8">
          <div className="bg-white p-12">
            <Illustration name="Verify Identity" />
          </div>
          <div className="flex max-w-[400px] flex-col items-center gap-2 text-center">
            <H2 className="my-0">Verify your identity</H2>
            <P>
              Scan the QR code and download the Xpence app,
              <br />
              go to <b>Cards {'>'} My Cards</b> and follow the steps
            </P>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <Button
            endIcon="arrow-right"
            startIcon="profile-nickname"
            variant="primary"
            className="h-[72px]"
            onClick={() => {
              setUser(EUserType.SELF);
              dispatch(
                updateCreateCardForm({
                  userId: storedUserId,
                }),
              );
              onNextStep();
            }}
            fullWidth>
            Issue a new card to self
          </Button>

          <Button
            endIcon="arrow-right"
            startIcon="teams"
            variant="primary"
            fullWidth
            className="mt-4 h-[72px]"
            onClick={() => {
              setUser(EUserType.EMPLOYEE);
              dispatch(
                updateCreateCardForm({
                  userId: storedUserId,
                }),
              );
              onNextStep();
            }}>
            Issue a new card to a team member
          </Button>
        </div>
      )}
    </div>
  );
};

export default ForWhichUser;
