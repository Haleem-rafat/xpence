export const showCardNumber = (cardNumber: string) => {
  return '*' + cardNumber?.slice(-4);
};

export const CARD_EXPIRY_DATE_FORMAT = 'MM/YY';
