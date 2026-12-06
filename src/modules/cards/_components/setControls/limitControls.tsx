import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector, useLocalStorage } from 'hooks';
import { CardsLimit } from 'components';
import { getCardBalance } from 'utils/cardUtils';
import { Cards } from 'modules/cards/_api/cards';
import { TCardLimit } from 'modules/cards/_api/cards/cards.types';
import {
  selectAllUserCardsById,
  selectAllUserCardsByIdLoading,
  selectCardLimitLoading,
  selectCardShown,
  setCardLimitLoading,
  setShownCardLimit,
} from 'modules/cards/_store/userCardsSlice';

interface LimitControlsProps {
  disabled: boolean;
  onDarkBackground: boolean;
}

export const LimitControls: React.FC<LimitControlsProps> = ({ disabled, onDarkBackground }) => {
  const cardShown = useAppSelector(selectCardShown);
  const cards = useAppSelector(selectAllUserCardsById);
  const cardLimitLoading = useAppSelector(selectCardLimitLoading);
  const cardsLoading = useAppSelector(selectAllUserCardsByIdLoading);

  const [storedUserId] = useLocalStorage('userId');
  const [cardLimit, setCardLimit] = useState<TCardLimit>();

  const dispatch = useAppDispatch();

  const params = useParams();
  const userId: string | undefined = params?.id;

  const { isLoading: loadingUserCardLimit, refetch: refetchUserCardLimit } =
    Cards.useGetUserCardLimit(cardShown?.Id, {
      onSuccess(data) {
        setCardLimit(data?.data);
      },
      enabled: false,
    });

  const { isLoading: loadingTeamMemberCardLimit, refetch: refetchTeamMemberCardLimit } =
    Cards.useGetTeamMemberCardLimit(cardShown?.Id, userId as string, {
      onSuccess(data) {
        setCardLimit(data?.data);
      },
      enabled: false,
    });

  useEffect(() => {
    if (cardShown?.Id && userId) {
      if (userId && userId !== storedUserId) {
        refetchTeamMemberCardLimit();
      } else {
        refetchUserCardLimit();
      }
    }
  }, [cardShown, userId]);

  useEffect(() => {
    if (cardLimit) {
      dispatch(setShownCardLimit(cardLimit));
    }
  }, [cardLimit]);

  useEffect(() => {
    const loading = userId !== storedUserId ? loadingTeamMemberCardLimit : loadingUserCardLimit;
    dispatch(setCardLimitLoading(loading));
  }, [loadingTeamMemberCardLimit, loadingUserCardLimit]);

  if (cardLimitLoading || cardsLoading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <CardsLimit
        currencyCode={cardShown?.CurrencyCode}
        amount={
          (cardLimit?.OwnerCardLimitAmount || 0) - (getCardBalance(cardShown?.Id, cards) || 0)
        }
        progress={
          ((getCardBalance(cardShown?.Id, cards) || 0) / (cardLimit?.OwnerCardLimitAmount || 0)) *
          100
        }
        totalNumber={cardLimit?.OwnerCardLimitAmount || 0}
        long
        disabled={disabled}
        onDarkBackground={onDarkBackground}
      />
    </div>
  );
};
