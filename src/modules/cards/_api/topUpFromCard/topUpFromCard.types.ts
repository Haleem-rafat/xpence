export enum ETransferType {
  UNKNOWN = 'Unknown',
  BY_CARD_HOLDER = 'ByCardHolder',
  BY_MANAGER = 'ByManager',
  BY_ACCOUNTANT = 'ByAccountant',
  BY_COMPANY_OWNER = 'ByCompanyOwner',
  BY_ADMIN = 'ByAdministrator',
}

type TTransferFromCardToCardRequest = {
  SourceCardId: string;
  TargetCardId: string;
  Amount: number;
  TransferType: ETransferType;
  Password: string;
};

export type { TTransferFromCardToCardRequest };
