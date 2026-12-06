import { Button, Card, H3, Illustration, P } from 'components';
import moment from 'moment';
import { cardStateMap } from 'enums/cardStateEnums';
import { TCard } from 'modules/cards/_api/cards/cards.types';
import { useAppDispatch, useAppSelector } from 'hooks';
import { Cards } from 'modules/cards/_api/cards';
import { setCardShown, setUserCardsById } from 'modules/cards/_store/userCardsSlice';
import { useEffect } from 'react';

interface ActivateCardResultStepProps {
  onCloseDrawer: () => void;
}

const ActivateCardResultStep: React.FC<ActivateCardResultStepProps> = ({ onCloseDrawer }) => {
  const shownCard = useAppSelector(state => state.userCards.cardShown);
  const activateCardForm = useAppSelector(state => state.cards.activateCardForm);

  const dispatch = useAppDispatch();
  const {
    mutate: activateCard,
    isLoading,
    isError,
  } = Cards.usePostActivateCard({
    onSuccess({ data }) {
      dispatch(setUserCardsById(data));
      dispatch(
        setCardShown(
          data.find((card: any) => {
            return card.Id === shownCard.Id;
          }),
        ),
      );
    },
  });

  // Run the mutation on component mount
  useEffect(
    () =>
      activateCard({
        params: { cardId: activateCardForm.cardId },
        body: {
          ActivateCard: true,
          Password: activateCardForm.password,
          Pin: activateCardForm.pin,
          UserId: activateCardForm.userId,
        },
      }),
    [],
  );

  return (
    <div>
      <div className="pt-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center">
            <Illustration name="Restore Settings" />
            <H3>Activating the card...</H3>
          </div>
        ) : isError ? (
          <div>
            <div className="flex flex-col items-center justify-center">
              <Illustration name="Failure" />
              <H3>Activation Failure</H3>
              <P className="max-w-md pt-2 text-center">
                Something wrong happened when trying to activate the card. Please try again later.
              </P>
            </div>
          </div>
        ) : (
          <div className="mt-8 flex w-full flex-col items-center justify-center">
            <Card
              cardState={cardStateMap[shownCard.CardStatus]}
              holderName={shownCard.FullName}
              isGrayed={false}
              cardType={shownCard?.CardType}
              balance={shownCard.Balance}
              currency={shownCard.CurrencyCode}
              cardName={shownCard?.NickName || shownCard.CardType}
              cardNumber={shownCard?.CardNumber}
              size="medium"
              expiry={moment(shownCard?.CardExpireDate).format('MM/YY')}
            />
            <div className="mt-8 flex flex-col items-center">
              <H3>Congratulations!</H3>
              <P className="mt-4 max-w-md text-center">
                Your Xpence card is successfully activated
              </P>
              <div className="mt-6 w-full">
                <Button size="large" variant="primary" onClick={() => onCloseDrawer()} fullWidth>
                  Let&apos;s start
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivateCardResultStep;
