import { useEffect, useState } from 'react';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { Icon } from 'components/icon';
import { P } from 'components/typography';
import { User } from 'components/user';
import { CARD_EXPIRY_DATE_FORMAT, showCardNumber } from 'helpers/cardNumber';
import { IBusinessCard } from 'modules/cards/_store/types/cardsSlice.types';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from 'components/table/table';
import Alphabet from 'components/alphabet';
import { useAppDispatch } from 'hooks';
import { setCardShown } from 'modules/cards/_store/userCardsSlice';
import { cardStateMap, ECardState, ECardType } from 'enums/cardStateEnums';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { TableLoader } from 'components/cards/tableLoader';
import { TCardsSummary } from 'modules/cards/_api/cards/cards.types';
import classNames from 'classnames';

export type TCardHolder = {
  id: string;
  name: string;
  image: string;
  team: string;
  cards: IBusinessCard[];
};

export function CardsTable({
  cards,
  isLoading,
  viewCardSummary = false,
  cardsSummary,
}: {
  cards: IBusinessCard[];
  isLoading?: boolean;
  viewCardSummary?: boolean;
  cardsSummary?: TCardsSummary;
}) {
  const [isOpen, setIsOpen] = useState<number>(0);
  const [cardHolders, setCardHolders] = useState<TCardHolder[]>([]);

  useEffect(() => {
    const handleWindowScroll = () => {
      const alphabetContainer = document.getElementById('alphabet-container');
      const cardsTableEl = document.getElementById('cards-table');

      if (cardsTableEl && alphabetContainer) {
        if (cardsTableEl.getBoundingClientRect().top < -45) {
          alphabetContainer.style.position = 'fixed';
          alphabetContainer.style.top = '5px';
        } else {
          alphabetContainer.style.position = 'absolute';
          alphabetContainer.style.top = viewCardSummary ? '9rem' : '4.5rem';
        }
      }
    };

    window.addEventListener('scroll', handleWindowScroll);

    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, []);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const allBusinessCards = cards;

  const onScroll = (id: string) => {
    const letterEl = document.getElementById(`initial-alphabet-${id}`);
    if (letterEl)
      letterEl.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest',
      });
  };

  const groupCardsByUser = (cards: IBusinessCard[]) => {
    const cardsGroupedById = cards.reduce(
      (result: { [key: string]: IBusinessCard[] }, currentValue: IBusinessCard) => {
        // If an array already present for key, push it to the array. Else create an array and push the object
        result[currentValue.UserId] = result?.[currentValue?.UserId] || [];
        result[currentValue.UserId].push(currentValue);
        // Return the current iteration `result` value, this will be taken as next iteration `result` value and accumulate
        return result;
      },
      {},
    ); // empty object is the initial value for result object

    const userGroups: TCardHolder[] = [];

    Object.keys(cardsGroupedById).map((key: string) => {
      return userGroups.push({
        id: cardsGroupedById[key][0].Id,
        name: cardsGroupedById[key][0].FullName,
        image: '',
        team: 'Team Member',
        cards: cardsGroupedById[key],
      });
    });

    return userGroups;
  };

  useEffect(() => {
    if (allBusinessCards && allBusinessCards.length) {
      const cardsGroupedByUser = groupCardsByUser(allBusinessCards);

      setCardHolders(cardsGroupedByUser);
    }
  }, [allBusinessCards]);

  const myCardTableHeaders = [
    'Holder',
    'Card number',
    'Card Status',
    'Card expiry date',
    'Available balance',
    'Number of cards',
  ];

  const renderHeaders = (headers: string[]) => {
    return headers.map((header, index) => {
      const isLastItem = index === headers.length - 1;
      return (
        <TableHeaderCell key={index} {...(isLastItem ? { align: 'right' } : {})}>
          {header}
        </TableHeaderCell>
      );
    });
  };

  const renderCardsRows = (cards: IBusinessCard[]) => {
    return cards.map((card: IBusinessCard) => {
      const {
        Balance,
        CardNumber,
        CardStatus,
        CardExpireDate,
        CardType,
        CurrencyCode,
        Id,
        UserId,
        NickName,
      } = card;

      const status = cardStateMap[CardStatus];

      if (isLoading) {
        return (
          <TableRow key={card.Id || 'card-loader-0'}>
            <TableLoader />
          </TableRow>
        );
      }

      return (
        <TableRow
          key={card.Id}
          onClick={() => {
            navigate(`/cards/${UserId}`);
            dispatch(setCardShown(card));
          }}
          className="cursor-pointer">
          <TableCell key={Id} className="ml-20 flex items-center font-medium dark:text-white">
            <Icon
              className={classNames('mr-6', {
                'text-primary-purple':
                  status === ECardState.ACTIVE && CardType === ECardType.PALSTIC,
                'text-primary-aqua-green':
                  status === ECardState.ACTIVE && CardType === ECardType.VIRTUAL,

                'text-primary-purple-active': status === ECardState.INACTIVE,
                'text-secondary-dark-purple': status === ECardState.BLOCKED,
                'text-gray-dark': status === ECardState.FROZEN,
              })}
              name="xpence-card"
            />
            {NickName || CardType}
          </TableCell>
          <TableCell className="dark:text-white">{showCardNumber(CardNumber)}</TableCell>
          <TableCell className="capitalize dark:text-white">{status}</TableCell>
          <TableCell className="dark:text-white">
            {moment(CardExpireDate).format(CARD_EXPIRY_DATE_FORMAT)}
          </TableCell>
          <TableCell className="flex items-center dark:text-white">
            <BalanceFormatter
              value={Balance}
              currencyCode={CurrencyCode}
              fixedComponent={children => <span className="font-semibold" children={children} />}
              decimalComponent={children => (
                <P xsmall className="font-semibold" children={children} />
              )}
            />
          </TableCell>
        </TableRow>
      );
    });
  };

  const showInitials = cardHolders.length > 1;

  const getUserTotalBalance = (cards: IBusinessCard[]) => {
    const totalBalance = cards.reduce((accumulator, current) => accumulator + current.Balance, 0);
    return (
      <span className="flex items-center font-semibold">
        <BalanceFormatter
          value={totalBalance}
          fixedComponent={children => <span children={children} />}
          decimalComponent={children => <P xsmall className="font-semibold" children={children} />}
        />
      </span>
    );
  };

  return (
    <div id="cards-table" className="relative">
      {showInitials && (
        <div
          id="alphabet-container"
          className={`absolute ${viewCardSummary ? 'top-[9rem]' : 'top-[4.5rem]'} `}>
          <Alphabet onLetterClick={onScroll} />
        </div>
      )}
      {viewCardSummary && (
        <div
          className="my-6 flex h-[45px] w-full items-center justify-between
         rounded-lg bg-gray-light p-3 text-sm font-medium dark:text-secondary-space-blue">
          <span className="flex items-center">
            <Icon name="danger-circle" size="small" className="mx-2.5 fill-secondary-space-blue" />
            {cardsSummary?.TopUpRequestsSummary?.InProgressCount} Requests pending
          </span>
          <Icon name="arrow-right" size="small" className="fill-secondary-space-blue" />
        </div>
      )}
      <Table>
        <TableHeader>
          <TableRow header>{renderHeaders(myCardTableHeaders)}</TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <>
              {Array(5)
                .fill(0)
                .map((_, index) => (
                  <TableRow>
                    <TableLoader />
                  </TableRow>
                ))}
            </>
          ) : null}
          {!isLoading &&
            cardHolders.map((cardHolder: TCardHolder, index: number) => (
              <>
                {(index === 0 || cardHolders[index].name[0] !== cardHolders[index - 1].name[0]) &&
                  showInitials && (
                    <TableRow seperator={false}>
                      <TableCell>
                        <P
                          semibold
                          className="ml-7 mt-4"
                          id={`initial-alphabet-${cardHolder.name[0]}`}>
                          {cardHolder.name[0]}
                        </P>
                      </TableCell>
                    </TableRow>
                  )}
                <TableRow seperator={isOpen !== index}>
                  <TableCell className={showInitials ? '!pl-8' : ''}>
                    <User
                      name={cardHolder.name}
                      src={cardHolder.image}
                      team={cardHolder.team}
                      avatarSize="medium"
                    />
                  </TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell className="mt-3 flex items-center">
                    {Number(cardHolder.cards.length) > 0 &&
                      isOpen !== index &&
                      getUserTotalBalance(cardHolder?.cards)}
                  </TableCell>
                  <TableCell align="right">
                    <div
                      className="float-right flex h-10 w-11 cursor-pointer items-center
                  justify-center rounded-lg bg-gray-light text-secondary-space-blue hover:text-primary-purple"
                      onClick={() => {
                        Number(cardHolder.cards.length) > 0 &&
                          (isOpen === index ? setIsOpen(-1) : setIsOpen(index));
                      }}>
                      {cardHolder.cards.length}
                      <Icon
                        name="arrow-left"
                        size="small"
                        className={`${isOpen === index ? 'rotate-90' : '-rotate-90'} ${
                          Number(cardHolder.cards.length) === 0 && 'text-gray'
                        } `}
                      />
                    </div>
                  </TableCell>
                </TableRow>
                {isOpen === index && renderCardsRows(cardHolder.cards)}
              </>
            ))}
        </TableBody>
      </Table>
    </div>
  );
}
