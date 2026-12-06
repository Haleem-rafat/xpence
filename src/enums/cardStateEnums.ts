// 'Activated' -> Card active UI
// 'DeliveredToCustomer' & 'Created' -> InActiveCard
// 'SuspendedByUser' || 'SuspendedByManager' ||'SuspendedByAdmin' -> Freeze card Ui
// 'StolenOrderedReplacement' || 'Stolen' -> Blocked Card UI
// 'Expired','closed', 'ClosedAndRemoved', 'Locked', 'Damaged','Ordered',Unknown, , ReplacementCreated, ReplacementDelivered,  = No Mapping on UI on app now

export enum ECardStateApiValues {
  SUSPENDED_BY_USER = 'SuspendedByUser',
  SUSPENDED_BY_MANAGER = 'SuspendedByManager',
  SUSPENDED_BY_ADMIN = 'SuspendedByAdmin',
  CREATED = 'Created',
  DELIVERED_TO_CUSTOMER = 'DeliveredToCustomer',
  ACTIVATED = 'Activated',
  STOLEN = 'Stolen',
  STOLEN_ORDERED_REPLACEMENT = 'StolenOrderedReplacement',
}

export enum ECardState {
  FROZEN = 'frozen',
  INACTIVE = 'inactive',
  ACTIVE = 'active',
  BLOCKED = 'blocked',
  BALANCE = 'balance',
  BASIC = 'basic',
}

export enum ECardType {
  PALSTIC = 'Plastic',
  VIRTUAL = 'Virtual',
  TOKEN = 'Token',
  UNKNOWN = 'Unknown',
}

export enum EUICardType {
  PHYSICAL = 'physical',
  VIRTUAL = 'virtual',
}

export const cardStateMap = {
  [ECardStateApiValues.SUSPENDED_BY_USER]: ECardState.FROZEN,
  [ECardStateApiValues.SUSPENDED_BY_MANAGER]: ECardState.FROZEN,
  [ECardStateApiValues.SUSPENDED_BY_ADMIN]: ECardState.FROZEN,

  [ECardStateApiValues.CREATED]: ECardState.INACTIVE,
  [ECardStateApiValues.DELIVERED_TO_CUSTOMER]: ECardState.INACTIVE,

  [ECardStateApiValues.STOLEN]: ECardState.BLOCKED,
  [ECardStateApiValues.STOLEN_ORDERED_REPLACEMENT]: ECardState.BLOCKED,

  [ECardStateApiValues.ACTIVATED]: ECardState.ACTIVE,
};
