import { CompactCard, CompactCardLoader, H2, Input, P } from 'components';
import { ECardType } from 'enums/cardStateEnums';
import { showCardNumber } from 'helpers/cardNumber';
import { useAppDispatch, useAppSelector } from 'hooks';
import { selectMoveMoneyForm, updateMoveMoneyForm } from 'modules/account/_store/accountSlice';
import { Cards } from 'modules/cards/_api/cards';
import { TCard, TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';
import { IBusinessCard } from 'modules/cards/_store/types/cardsSlice.types';
import { useEffect, useState } from 'react';

interface ChooseSourceCardStepProps {
  onNextStep: () => void;
}

const ChooseSourceCardStep: React.FC<ChooseSourceCardStepProps> = ({ onNextStep }) => {
  const [search, setSearch] = useState('');
  const [allCards, setAllCards] = useState([]);
  const [filteredCards, setFilteredCards] = useState([]);
  const [userCards, setUserCards] = useState([]);
  const dispatch = useAppDispatch();

  useEffect(() => {
    setFilteredCards(
      allCards.filter((card: IBusinessCard) =>
        card.FullName.toLowerCase().includes(search.toLowerCase()),
      ),
    );
  }, [search, allCards]);

  const moveMoneyForm = useAppSelector(selectMoveMoneyForm);
  const target = moveMoneyForm.target;
  const targetCardType = target?.CardType === ECardType.VIRTUAL ? 'Virtual card' : 'Physical card';
  const targetName = `${target?.FullName} ${targetCardType} ${showCardNumber(
    target?.CardNumber || '',
  )}`;

  const teamCards = filteredCards.filter((card: IBusinessCard) => !card.IsMyCard);
  const { isLoading: isOtherLoading } = Cards.useGetAllBusinessCards(
    { page: 1, pageSize: 50 },
    {
      onSuccess(data) {
        setAllCards(data);
        setFilteredCards(data);
      },
      cacheTime: 0,
    },
  );
  const { isLoading: isUserLoading } = Cards.useGetUserCards({
    onSuccess(data) {
      setUserCards(data.map((card: IBusinessCard) => ({ ...card, IsMyCard: true })));
    },
    cacheTime: 0,
  });

  const handleSelectCard = (card: TCard | TTeamMemberCard) => {
    const amount = moveMoneyForm.amount > card.Balance ? 0 : moveMoneyForm.amount;
    dispatch(updateMoveMoneyForm({ source: card, amount }));
    onNextStep();
  };

  const CardsListLoader = () => {
    return (
      <div className="flex flex-col gap-4">
        {Array(10)
          .fill(0)
          .map((_, index) => (
            <CompactCardLoader key={index} />
          ))}
      </div>
    );
  };

  return (
    <div className="mt-8 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <H2>Add money from your Xpence card</H2>
        <P>From Xpence to {targetName}. Please select the card you want to transfer money from</P>
      </div>

      <div className="flex w-full flex-col justify-center gap-6">
        <Input
          width="w-full"
          autoFocus
          title="Search"
          placeholder="Search"
          autoComplete="off"
          value={search}
          onChange={e => setSearch(e.currentTarget.value)}
        />

        {isOtherLoading && isUserLoading ? (
          <CardsListLoader />
        ) : (
          <>
            {userCards.length > 0 && (
              <>
                <P semibold>My Cards</P>
                <div className="flex flex-col gap-4">
                  {userCards.map((card: TCard | TTeamMemberCard) => (
                    <CompactCard key={card.Id} card={card} onClick={() => handleSelectCard(card)} />
                  ))}
                </div>
              </>
            )}

            {teamCards.length > 0 && (
              <>
                <P semibold>Team Cards</P>
                <div className="flex flex-col gap-4">
                  {teamCards.map((card: TCard | TTeamMemberCard) => (
                    <CompactCard
                      key={card.Id}
                      card={card}
                      isTeamMember
                      onClick={() => handleSelectCard(card)}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ChooseSourceCardStep;
