import { api } from 'api';

import { TTransferFromCardToCardRequest } from './topUpFromCard.types';

const TOP_UP_FROM_CARD_API = 'topUpFromCard/v2.0/';

export const transferFromCardToCard = ({
  SourceCardId,
  TargetCardId,
  Amount,
  TransferType,
  Password,
}: TTransferFromCardToCardRequest) => {
  return api.post(`${TOP_UP_FROM_CARD_API}transferFromCardToCard`, {
    SourceCardId,
    TargetCardId,
    Amount,
    TransferType,
    Password,
  });
};
