import { Icon, P, Skeleton } from 'components';
import { ECardType } from 'enums/cardStateEnums';
import { TCard, TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';
import { showCardNumber } from 'helpers/cardNumber';
import { BalanceFormatter } from 'helpers/balanceFormatter';
import AvatarContainer from 'components/AvatarContainer/AvatarContainer';

interface ICompactCard {
  card: TCard | TTeamMemberCard;
  isTeamMember?: boolean;
  onClick: () => void;
}

export const CompactCard: React.FC<ICompactCard> = ({ card, isTeamMember = false, onClick }) => {
  const cardColor = card.CardType === ECardType.VIRTUAL ? 'primary-aqua-green' : 'primary-purple';

  return (
    <div
      className={`flex flex-1 cursor-pointer gap-2 rounded-[8px] border-[1px]
        border-white border-opacity-20 hover:bg-${cardColor} hover:border-${cardColor}`}
      onClick={onClick}>
      {isTeamMember && 'PhotoThumbnailUrl' in card ? (
        <div className="flex w-[80px]">
          <div className={`flex h-full w-[5px] rounded-l-[8px] bg-${cardColor}`} />
          <div className="flex w-full items-center justify-center">
            <AvatarContainer
              placeholderClassName="border-white/80 border"
              imgURL={card.PhotoThumbnailUrl}
              name={card.FullName}
              id={card.Id}
            />
          </div>
        </div>
      ) : (
        <div
          className={`flex w-[46px] items-center justify-center rounded-l-[8px] bg-${cardColor}`}>
          <Icon name="xpence-card" className="text-white" />
        </div>
      )}
      <div className="flex flex-1 justify-between">
        <div className="flex flex-col px-2 py-4">
          <P>{showCardNumber(card.CardNumber)}</P>
          <P>{card.FullName}</P>
        </div>
        <div className="flex flex-col items-end p-4">
          <BalanceFormatter
            value={card.Balance}
            currencyCode={card.CurrencyCode}
            fixedComponent={children => <span className="font-semibold">{children}</span>}
            decimalComponent={children => (
              <P xsmall className="font-semibold">
                {children}
              </P>
            )}
          />
          <P>Current Balance</P>
        </div>
      </div>
    </div>
  );
};

export const CompactCardLoader: React.FC = () => {
  return <Skeleton height={80} dark />;
};
