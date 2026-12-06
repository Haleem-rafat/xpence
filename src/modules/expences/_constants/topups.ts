import { EProcessingStatus } from '../_store/expencesSlice.types';

export const topUpStateMap = {
  [EProcessingStatus.APPROVED]: 'Completed',
  [EProcessingStatus.APPROVED_AND_CHARGED]: 'Completed',
  [EProcessingStatus.CANCELED]: 'Canceled',
  [EProcessingStatus.CANCELED_BY_EMPLOYEE]: 'Canceled by employee',
  [EProcessingStatus.CANCELED_BY_RECONCILATION]: 'Canceled by reconcilation',
  [EProcessingStatus.CREATED]: 'Created',
  [EProcessingStatus.DECLINED]: 'Rejected',
  [EProcessingStatus.ERROR]: 'Error',
  [EProcessingStatus.PROCESSING]: 'Processing',
};

export enum ETopUpStatus {
  NEW = 'New',
  COMPLETED = 'Completed',
  REJECTED = 'Rejected',
}
