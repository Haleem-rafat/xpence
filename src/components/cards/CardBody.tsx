import classNames from 'classnames';
import { Icon } from 'components/icon';
import { ECardState, ECardType } from 'enums/cardStateEnums';
import { Fragment } from 'react';
import { getBgCardClassName } from 'utils/cardStateUtils';
import VisaLogo from './assets/svgs/visa-logo';
import { CardBodyProps } from './cards.types';

// The main Card body component
const CardBody: React.FC<CardBodyProps> = ({
  className,
  cardState,
  cardType,
  childClassName,
  size,
  cardName,
  onEdit,
  children,
  isGrayed = false,
  viewEditPen = true,
}) => {
  const bgCardState = getBgCardClassName(cardType, cardState);
  const cardBgSrc = `/assets/icons/xpence-${
    cardState === ECardState.BLOCKED
      ? 'blocked-'
      : cardState === ECardState.INACTIVE
      ? 'inactive-'
      : ''
  }bg-card.svg`;

  return (
    <div
      className={classNames(
        'card-container relative rounded-3xl',
        className,
        {
          'w-[190px] p-6': size === 'small',
          'h-[315px] w-[212px] px-[24px] pt-[24px] pb-6': size === 'medium',
          'h-[430px] w-72 p-8 ': size === 'large',
        },
        {
          'bg-gray': isGrayed,
          [`${bgCardState}`]: !isGrayed,
        },
      )}>
      {cardState !== ECardState.FROZEN && (
        <img
          src={cardBgSrc}
          className={`absolute ${
            cardState === ECardState.BLOCKED ? 'top-[80px] -right-8' : 'top-0 right-0'
          } h-[107px] w-[117px]`}
          alt=""
        />
      )}
      <div className="card-title max-w-full flex-col items-start overflow-hidden text-soft-white">
        {cardState === ECardState.BLOCKED || cardState === ECardState.FROZEN ? (
          <div>
            <img src="/assets/icons/xpence_logo.svg" alt="" />
          </div>
        ) : (
          <Fragment>
            <div className="flex items-center">
              <p className={`text-[${['small'].includes(size) ? '14px' : '16px'}] font-normal`}>
                {cardState === ECardState.INACTIVE ? 'Inactive Card' : cardName}
              </p>
              {cardState !== ECardState.INACTIVE && viewEditPen && (
                <Icon
                  name={'edit-pen'}
                  className="ml-[8px] text-soft-white"
                  onClick={onEdit}
                  size="small"
                />
              )}
            </div>
            <div className="mt-2 flex items-center">
              <div
                className={`h-1 w-16 rounded-tr-lg rounded-br-lg ${isGrayed && 'bg-gray-dark'}
          ${cardType === ECardType.VIRTUAL ? 'bg-primary-purple' : 'bg-primary-aqua-green'} `}
              />
              <div className="ml-0.5 h-1 w-1 rounded-full bg-soft-white" />
            </div>
          </Fragment>
        )}
      </div>
      <div className={`card-content ${childClassName} scale-in `}>{children}</div>
      <div className="card-footer flex items-center text-soft-white">
        <VisaLogo size={size} />
      </div>
    </div>
  );
};

export default CardBody;
