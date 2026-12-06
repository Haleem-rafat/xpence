import { useEffect, useState } from 'react';
import { CompactCard, CompactCardLoader, H2, Input, P } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { ECardType } from 'enums/cardStateEnums';
import { Cards } from 'modules/cards/_api/cards';
import { TCard, TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';
import { IBusinessCard } from 'modules/cards/_store/types/cardsSlice.types';
import { selectMoveMoneyForm, updateMoveMoneyForm } from 'modules/account/_store/accountSlice';
import { showCardNumber } from 'helpers/cardNumber';
import { EAddMoneyMethod } from 'modules/account/_store/accountSlice.types';
import { getTeamMemberCardLimit } from 'modules/cards/_api/cards/cardsApis';

interface ChooseTargetCardStepProps {
  onNextStep: () => void;
}

const ChooseTargetCardStep: React.FC<ChooseTargetCardStepProps> = ({ onNextStep }) => {
  const [search, setSearch] = useState('');
  const [allCards, setAllCards] = useState([]);
  const [filteredCards, setFilteredCards] = useState([]);
  const dispatch = useAppDispatch();

  useEffect(() => {
    setFilteredCards(
      allCards.filter((card: IBusinessCard) =>
        card.FullName.toLowerCase().includes(search.toLowerCase()),
      ),
    );
  }, [search, allCards]);

  const moveMoneyForm = useAppSelector(selectMoveMoneyForm);
  const source = moveMoneyForm.source;
  const addingMethod = moveMoneyForm.addingMethod;

  const sourceCardType =
    addingMethod === EAddMoneyMethod.WALLET
      ? 'Wallet'
      : source && 'CardType' in source && source?.CardType === ECardType.VIRTUAL
      ? 'Virtual card'
      : 'Physical card';
  const sourceName =
    addingMethod === EAddMoneyMethod.WALLET
      ? 'Wallet'
      : `${
          source && 'FullName' in source ? source?.FullName : ''
        } ${sourceCardType} ${showCardNumber(
          source && 'CardNumber' in source ? source?.CardNumber : '',
        )}`;

  const userCards = filteredCards.filter((card: IBusinessCard) => card.IsMyCard);
  const teamCards = filteredCards.filter((card: IBusinessCard) => !card.IsMyCard);

  const { isLoading } = Cards.useGetAllBusinessCards(
    { page: 1, pageSize: 50 },
    {
      onSuccess(data) {
        setAllCards(data);
        setFilteredCards(data);
      },
      cacheTime: 0,
    },
  );

  const handleSelectCard = async (card: TCard | TTeamMemberCard) => {
    const amount = moveMoneyForm.amount > card.Balance ? 0 : moveMoneyForm.amount;
    const { data: limits } = await getTeamMemberCardLimit(
      card.Id,
      'UserId' in card ? card.UserId : '',
    );
    dispatch(
      updateMoveMoneyForm({
        target: card,
        targetLimit: limits.OwnerCardLimitAmount,
        amount,
        recipientName: card.FullName,
      }),
    );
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
        <H2>Add money from your Wallet</H2>
        <P>From {sourceName} to Xpence card. Please select the card you want to top-up</P>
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

        {isLoading ? (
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

export default ChooseTargetCardStep;
