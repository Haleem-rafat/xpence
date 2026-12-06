import { useState, useEffect } from 'react';
import { useAppDispatch } from 'hooks';
import { useCurrentName } from 'hooks/useCurrentName';
import { updateCreateCardForm } from 'modules/cards/_store/cardsSlice';
import { ECardState, ECardType } from 'enums/cardStateEnums';
import { Button } from 'components/button';
import { Card } from 'components/cards';
import { Input } from 'components/inputTypes';
import { H2, P } from 'components/typography';

interface CardNickNameStepProps {
  cardType: ECardType;
  onNextStep: () => void;
}

export const CardNicknameStep: React.FC<CardNickNameStepProps> = ({ cardType, onNextStep }) => {
  const dispatch = useAppDispatch();
  const userName = useCurrentName();
  const [cardNickname, setCardNickname] = useState<string>('Card Nickname');
  const type = cardType === ECardType.VIRTUAL ? 'Virtual card' : 'Physical card';

  useEffect(() => {
    setCardNickname('Card Nickname');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardNickname.length === 0]);

  return (
    <>
      <div className="mt-8 text-white">
        <H2>{`Issue a new ${type} to ${userName}`}</H2>
      </div>

      <P className="mt-2 text-white">Recognise your card easily - give it a nickname!</P>
      <P className="mb-8 text-white">
        The cardholder name remains the same. It will be used for shopping online.
      </P>

      <Input
        width="full-width"
        title="Card nickname"
        placeHolder="Please Enter Card nickname"
        maxLength={50}
        onChange={e => {
          setCardNickname(e.currentTarget.value);
        }}
      />

      <div className="mt-6 mb-4">
        <Button
          size="large"
          variant="primary"
          fullWidth
          disabled={cardNickname === 'Card Nickname'}
          onClick={() => {
            dispatch(updateCreateCardForm({ nickname: cardNickname }));
            onNextStep();
          }}>
          Apply Nickname
        </Button>
      </div>

      <Button size="large" variant="secondary" fullWidth onClick={onNextStep}>
        Skip
      </Button>

      <Card
        cardType={cardType}
        cardState={ECardState.BASIC}
        holderName="*****"
        cardName={cardNickname}
        size="large"
        className="mt-14 mb-24"
        viewEditPen={false}
      />
    </>
  );
};
