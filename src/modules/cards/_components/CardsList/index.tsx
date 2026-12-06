/* eslint-disable @typescript-eslint/no-explicit-any */
import { breakpoint } from 'constants/breakpoints';
import classNames from 'classnames';
import { H2, Icon, Illustration, P, User } from 'components';
import Alphabet from 'components/alphabet';
import { TableLoader } from 'components/cards/tableLoader';
import { InfiniteLoadingList } from 'components/InfiniteLoadingList';
import { TableCell, TableHeader, TableHeaderCell, TableRow } from 'components/table/table';
import { cardStateMap, ECardState, ECardType } from 'enums/cardStateEnums';
import { AnimatePresence, motion } from 'framer-motion';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import { showCardNumber } from 'helpers/cardNumber';
import { useAppDispatch, useAppSelector, useMediaQuery } from 'hooks';
import { hasFeature } from 'modules/app/_store/appSlice';
import { getAllBusinessCards } from 'modules/cards/_api/cards/cardsApis';
import {
  selectCardsSummary,
  setAllBusinessCards,
  setTeamCards,
  setUserCards,
} from 'modules/cards/_store/cardsSlice';
import { IBusinessCard } from 'modules/cards/_store/types/cardsSlice.types';
import { setCardShown } from 'modules/cards/_store/userCardsSlice';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'react-virtualized/styles.css';
import { EFeature } from 'shared/types';

export type TCardHolder = {
  id: string;
  name: string;
  image: string;
  team: string;
  cards: IBusinessCard[];
  expanded: boolean;
};

interface CardsListProps {
  list: IBusinessCard[];
  allCardsList: IBusinessCard[];
  totalCount: number;
  currentPage: number;
  showCardSummary?: boolean;
  expandFirstRow?: boolean;
  onSetCurrentPage: (page: number) => void;
}

export const CardsList: React.FC<CardsListProps> = ({
  list,
  allCardsList,
  totalCount,
  currentPage,
  showCardSummary = false,
  expandFirstRow = false,
  onSetCurrentPage,
}) => {
  const [cardHolders, setCardHolders] = useState<TCardHolder[]>([]);
  const [openIndex, setOpenIndex] = useState<number>(-1);
  const [cardsCurrencyCode, setCardsCurrencyCode] = useState<string>();

  const listRef = useRef<any>();

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const userHasFeature = useAppSelector(hasFeature);
  const inProgressRequestsCount =
    useAppSelector(selectCardsSummary).TopUpRequestsSummary.InProgressCount;

  const isMobile = useMediaQuery(breakpoint.mobile, breakpoint.tablet);
  const isTablet = useMediaQuery(breakpoint.tablet, breakpoint.desktop);
  const isDesktop = useMediaQuery(breakpoint.desktop);

  const PAGE_SIZE = 30;
  const ALPHABET_HEIGHT = 60;
  const CARD_HOLDER_HEIGHT = 85;
  const CARD_HEIGHT = 45;

  useEffect(() => {
    listRef?.current?.recomputeRowHeights();
  }, [openIndex, cardHolders, isMobile, isTablet]);

  useEffect(() => {
    if (list.length > 0) setCardsCurrencyCode(list[0].CurrencyCode);

    const cardsGroupedByUser = groupCardsByUser(list);

    ////////////
    // To have Infinite Loading working as intended we need to match the length
    // of "cardHolders" with the length of "list", so we are adding "dummy" items
    // to "cardHolders" with the remaining length ((page * page size) - cardHolders length).
    //
    // These dummy items are removed once we fetch all items (list length === total count)
    ////////////

    const totalItemsCount = currentPage * PAGE_SIZE;
    const dummyArrayLength = Math.max(totalItemsCount - cardsGroupedByUser.length, 0);
    const dummyArray =
      list.length === totalCount
        ? []
        : Array(dummyArrayLength)
            .fill(0)
            .map((_, index) => ({
              id: `dummy-item-${index}`,
              name: '',
              image: '',
              team: '',
              cards: [],
              expanded: false,
            }));

    const newCardHolders = [...cardsGroupedByUser, ...dummyArray];

    setCardHolders(newCardHolders);
  }, [list]);

  const loadMoreRows = async () => {
    const page = currentPage + 1;
    onSetCurrentPage(page);

    const response = await getAllBusinessCards({ page, pageSize: PAGE_SIZE });

    const responseList = response.data;
    const newList = [...allCardsList, ...responseList];

    dispatch(setAllBusinessCards(newList));
    dispatch(setUserCards(newList.filter((card: IBusinessCard) => card.IsMyCard)));
    dispatch(setTeamCards(newList.filter((card: IBusinessCard) => !card.IsMyCard)));
  };

  const getUserTotalBalance = (cards: IBusinessCard[]) => {
    const totalBalance = cards.reduce((accumulator, current) => accumulator + current.Balance, 0);
    return (
      <AnimatePresence>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex items-center font-semibold">
          <BalanceFormatter
            value={totalBalance}
            fixedComponent={children => (
              <span className="font-semibold dark:text-white">{children}</span>
            )}
            decimalComponent={children => (
              <P xsmall className="font-semibold">
                {children}
              </P>
            )}
            currencyCode={cardsCurrencyCode}
          />
        </motion.span>
      </AnimatePresence>
    );
  };

  useEffect(() => {
    expandFirstRow && setOpenIndex(0);
  }, [expandFirstRow]);

  const rowRenderer = ({ index, isLoaded }: { index: number; isLoaded: boolean }) => {
    let content;
    const row = cardHolders[index];

    const showInitials = cardHolders.length > 1;
    const isExpanded = openIndex === index;

    if (row && isLoaded && !row.id.includes('dummy')) {
      content = (
        <>
          {(index === 0 || cardHolders[index].name[0] !== cardHolders[index - 1].name[0]) &&
            showInitials && (
              <TableRow seperator={false} className="pt-4">
                <TableCell>
                  <P semibold id={`initial-alphabet-${row.name[0]}`}>
                    {row.name[0]}
                  </P>
                </TableCell>
              </TableRow>
            )}
          <TableRow
            seperator={openIndex !== index}
            className="align-center flex cursor-pointer pt-[10px] pb-[5px] hover:bg-gray-light dark:hover:bg-secondary-dark-purple"
            onClick={() => {
              Number(row.cards.length) > 0 && (isExpanded ? setOpenIndex(-1) : setOpenIndex(index));
            }}>
            <TableCell className={`flex ${isExpanded ? 'flex-[2]' : 'flex-[6]'}`}>
              <User
                id={row.id}
                name={row.name}
                src={row.image}
                team={row.team}
                avatarSize="medium"
              />
            </TableCell>
            {isExpanded && (
              <>
                <TableCell className="flex flex-[1]"></TableCell>
                {isDesktop && <TableCell className="flex flex-[1]"></TableCell>}
                <TableCell className="flex flex-[1] items-center justify-end">
                  {Number(row.cards.length) > 0 && getUserTotalBalance(row?.cards)}
                </TableCell>
              </>
            )}
            <TableCell className="flex flex-[1]" align="center">
              <div className="flex h-10 w-11 items-center justify-center self-center rounded-lg bg-gray-light text-secondary-space-blue">
                {row.cards.length}
                <Icon
                  name="arrow-left"
                  size="small"
                  className={classNames({
                    'rotate-90': openIndex === index,
                    '-rotate-90': openIndex !== index,
                    'text-gray': Number(row.cards.length) === 0,
                  })}
                />
              </div>
            </TableCell>
          </TableRow>
          {openIndex === index &&
            row.cards.map((card: IBusinessCard) => businessCardRenderer({ card }))}
        </>
      );
    } else {
      content = (
        <TableRow>
          <TableLoader />
        </TableRow>
      );
    }

    return content;
  };

  const businessCardRenderer = ({
    card,
    loading = false,
  }: {
    card: IBusinessCard;
    loading?: boolean;
  }) => {
    let content;

    if (!loading) {
      const { Balance, CardNumber, CardStatus, CardType, CurrencyCode, Id, UserId, NickName } =
        card;

      const status = cardStateMap[CardStatus];

      content = (
        <TableRow
          onClick={() => {
            navigate(`/cards/${UserId}`);
            dispatch(setCardShown(card));
          }}
          className="flex cursor-pointer hover:bg-gray-light dark:hover:bg-secondary-dark-purple">
          <TableCell key={Id} className="flex flex-[2] overflow-hidden whitespace-nowrap">
            <div className="mobile:pl-6 flex w-full items-center gap-2 pl-3 font-medium dark:text-white tablet:gap-4 tablet:pl-6 desktop:gap-6 desktop:pl-12">
              <Icon
                className={classNames({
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
              <span className="w-full overflow-hidden text-ellipsis">{NickName || CardType}</span>
            </div>
          </TableCell>
          <TableCell className="flex flex-[1] overflow-hidden whitespace-nowrap dark:text-white">
            {showCardNumber(CardNumber)}
          </TableCell>
          {isDesktop && (
            <TableCell className="flex flex-[1] overflow-hidden whitespace-nowrap capitalize dark:text-white">
              {status}
            </TableCell>
          )}
          <TableCell className="flex flex-[1] items-center overflow-hidden whitespace-nowrap dark:text-white [&>*]:ml-auto">
            <BalanceFormatter
              inline
              value={Balance}
              currencyCode={CurrencyCode}
              fixedComponent={children => <span className="font-semibold">{children}</span>}
              decimalComponent={children => (
                <P xsmall className="font-semibold">
                  {children}
                </P>
              )}
            />
          </TableCell>
          <TableCell className="flex flex-[1]"></TableCell>
        </TableRow>
      );
    } else {
      content = (
        <TableRow>
          <TableLoader />
        </TableRow>
      );
    }

    return (
      <div className="align-center flex flex-col" key={card.Id}>
        {content}
      </div>
    );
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
        image: cardsGroupedById[key][0].PhotoThumbnailUrl ?? cardsGroupedById[key][0].PhotoUrl,
        team: '',
        cards: cardsGroupedById[key],
        expanded: false,
      });
    });

    return userGroups;
  };

  const rowHeight = ({ index }: { index: number }) => {
    const numOfChildren = cardHolders[index]?.cards?.length || 0;
    const isExpanded = openIndex === index;
    const isDummy = cardHolders[index]?.id?.includes('dummy');
    const isFirst = cardHolders[index]?.name[0] !== cardHolders[index - 1]?.name[0];

    let height = 0;

    if (isDummy) return height;
    if (isExpanded) height += numOfChildren * CARD_HEIGHT;
    if (isFirst) height += ALPHABET_HEIGHT;

    return height + CARD_HOLDER_HEIGHT;
  };

  const headers = ['Holder', 'Card number', 'Card Status', 'Available balance', 'Number of cards'];

  const headersRenderer = () => {
    return (
      <TableHeader className="flex flex-col">
        <TableRow header className="flex">
          {headers.map((header: string, index: number) => {
            const isFirstItem = index === 0;

            return (
              <TableHeaderCell key={index} className="flex" style={{ flex: isFirstItem ? 2 : 1 }}>
                {header}
              </TableHeaderCell>
            );
          })}
        </TableRow>
      </TableHeader>
    );
  };

  const onLetterScroll = (id: string) => {
    const index = cardHolders.findIndex((holder: TCardHolder) => holder?.name[0] === id);
    if (index >= 0) listRef?.current?.scrollToRow(index);
  };

  const showInitials = cardHolders.length > 1;
  const verificationRequired = userHasFeature(EFeature.ONBOARDINGCARDS);

  return (
    <div className="flex h-full w-full flex-col gap-6">
      {showInitials && (
        <div
          id="alphabet-container"
          className={classNames('absolute z-10 flex h-[540px]', {
            'top-[485px]': showCardSummary,
            'left-[245px] top-[395px]': isDesktop,
            'left-[5px] top-[338px]': isTablet,
            'left-[5px] top-[420px]': isMobile,
          })}>
          <Alphabet onLetterClick={onLetterScroll} />
        </div>
      )}

      {showCardSummary && (
        <div
          className="flex h-[45px] w-full items-center justify-between rounded-lg
          bg-gray-light p-3 text-sm font-medium dark:text-secondary-space-blue">
          <span className="flex items-center">
            <Icon name="danger-circle" size="small" className="mx-2.5 fill-secondary-space-blue" />
            {inProgressRequestsCount} Requests pending
          </span>
          <Icon name="arrow-right" className="fill-secondary-space-blue" size="small" />
        </div>
      )}

      {verificationRequired ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-8">
          <Illustration name="Verify Identity" />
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
        <InfiniteLoadingList
          listRef={listRef}
          list={list}
          hideHeaders={!isDesktop}
          totalCount={totalCount}
          pageSize={PAGE_SIZE}
          rowCount={cardHolders.length}
          rowRenderer={rowRenderer}
          headersRenderer={headersRenderer}
          rowHeight={rowHeight}
          onLoadMoreRows={loadMoreRows}
        />
      )}
    </div>
  );
};
