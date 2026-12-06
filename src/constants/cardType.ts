import { ECardType, EUICardType } from 'enums/cardStateEnums';

/* A map of the Card Type values. API<->UI */
export const UICardTypeMap = {
  [EUICardType.PHYSICAL]: ECardType.PALSTIC,
  [EUICardType.VIRTUAL]: ECardType.VIRTUAL,
};
