import { useState, useEffect } from 'react';
import moment from 'moment';
import { Tabs } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { EProcessingStatus, ITopUpRequest } from 'modules/expences/_store/expencesSlice.types';
import {
  selectLoadingAllCompanyCardTransactions,
  selectTopUpRequests,
  setTopUpOpenedInfo,
} from 'modules/expences/_store/expencesSlice';

import TopUpRequestsTable from './TopUpRequestsTable';
import TopUpRequestDrawer from './TopUpRequestDrawer/TopUpRequestDrawer';

export interface ITopUpRequestsGroupedByDate {
  date: string;
  requests: ITopUpRequest[];
}

export enum ETopUpRequestsTabs {
  ALL = 'all',
  NEW = 'new',
  COMPLETED = 'completed',
  REJECTED = 'rejected',
}

const TopUpRequests = () => {
  const dispatch = useAppDispatch();
  const topUpRequests = useAppSelector(selectTopUpRequests);
  const loading = useAppSelector(selectLoadingAllCompanyCardTransactions);

  const [isRequestDrawerOpen, setIsRequestDrawerOpen] = useState<boolean>(false);
  const [groupedRequests, setGroupedRequests] = useState<ITopUpRequestsGroupedByDate[]>([]);
  const [selectedTab, setSelectedTab] = useState<ETopUpRequestsTabs>(ETopUpRequestsTabs.ALL);

  useEffect(() => {
    let filteredRequests = topUpRequests;

    switch (selectedTab) {
      case ETopUpRequestsTabs.ALL:
        filteredRequests = topUpRequests;
        break;

      case ETopUpRequestsTabs.NEW:
        filteredRequests = topUpRequests.filter(request =>
          [EProcessingStatus.CREATED].includes(request.ProcessingStatus),
        );
        break;

      case ETopUpRequestsTabs.COMPLETED:
        filteredRequests = topUpRequests.filter(request =>
          [EProcessingStatus.APPROVED, EProcessingStatus.APPROVED_AND_CHARGED].includes(
            request.ProcessingStatus,
          ),
        );
        break;

      case ETopUpRequestsTabs.REJECTED:
        filteredRequests = topUpRequests.filter(request =>
          [
            EProcessingStatus.DECLINED,
            EProcessingStatus.CANCELED,
            EProcessingStatus.CANCELED_BY_EMPLOYEE,
            EProcessingStatus.CANCELED_BY_RECONCILATION,
          ].includes(request.ProcessingStatus),
        );
        break;

      default:
        filteredRequests = topUpRequests;
    }

    setGroupedRequests(groupRequestsByData(filteredRequests));
  }, [topUpRequests, selectedTab]);

  const groupRequestsByData = (requests: ITopUpRequest[]) => {
    const sortedRequests = [...requests];

    sortedRequests.sort((a: ITopUpRequest, b: ITopUpRequest) => {
      return b.CreatedDate.localeCompare(a.CreatedDate);
    });

    const requestsGroupedByDate = sortedRequests.reduce(
      (result: { [key: string]: ITopUpRequest[] }, currentValue: ITopUpRequest) => {
        const date: string = moment(currentValue.CreatedDate).format('YYYY-MM-DD').toString();
        result[date] = result[date] || [];
        result[date].push(currentValue);
        return result;
      },
      {},
    );

    const dateGroups: ITopUpRequestsGroupedByDate[] = [];
    Object.keys(requestsGroupedByDate).map((key: string) => {
      return dateGroups.push({
        date: moment(requestsGroupedByDate[key][0]?.CreatedDate).format('LL'),
        requests: requestsGroupedByDate[key],
      });
    });

    return dateGroups;
  };

  return (
    <div className="flex h-full flex-col gap-8">
      <div className="flex items-center justify-between font-semibold">
        <Tabs
          type="filled"
          onTabChange={tab => setSelectedTab(tab as ETopUpRequestsTabs)}
          panes={[
            { title: 'All', key: ETopUpRequestsTabs.ALL, component: null },
            { title: 'New', key: ETopUpRequestsTabs.NEW, component: null },
            { title: 'Completed', key: ETopUpRequestsTabs.COMPLETED, component: null },
            { title: 'Rejected', key: ETopUpRequestsTabs.REJECTED, component: null },
          ]}
        />
      </div>

      <TopUpRequestsTable
        groupedRequests={groupedRequests}
        loading={loading}
        onItemClick={request => {
          dispatch(setTopUpOpenedInfo(request));
          setIsRequestDrawerOpen(true);
        }}
      />
      <TopUpRequestDrawer
        isOpen={isRequestDrawerOpen}
        onClose={() => setIsRequestDrawerOpen(false)}
        onDimmerClick={() => setIsRequestDrawerOpen(false)}
      />
    </div>
  );
};

export default TopUpRequests;
