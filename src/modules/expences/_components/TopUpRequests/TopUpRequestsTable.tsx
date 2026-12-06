import { EStates, H2, Illustration, P, States, Table, User } from 'components';
import { TableLoader } from 'components/cards/tableLoader';
import {
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from 'components/table/table';
import { EProcessingStatus, ITopUpRequest } from 'modules/expences/_store/expencesSlice.types';
import moment from 'moment';
import React, { FC } from 'react';
import { BalanceFormatter } from '../../../../helpers/balanceFormatter';

import { ITopUpRequestsGroupedByDate } from './TopUpRequests';

interface ITopUpRequestsTable {
  groupedRequests: ITopUpRequestsGroupedByDate[];
  loading: boolean;
  onItemClick: (request: ITopUpRequest) => void;
}

const TopUpRequestsTable: FC<ITopUpRequestsTable> = ({ groupedRequests, loading, onItemClick }) => {
  const handleItemClick = (result: ITopUpRequest) => {
    onItemClick(result);
  };

  const RequestsEmptyState = () => (
    <div className="w-full">
      <div className="flex justify-center">
        <Illustration name="Empty card transactions" width="400px" height="300px" />
      </div>
      <H2 className="text-center text-secondary-space-blue dark:text-white">No requests found</H2>
      <P className="mx-auto mt-2 w-[366px] text-center text-secondary-space-blue">
        No requests found for the selected filter
      </P>
    </div>
  );

  function renderRequestStatus(status: EProcessingStatus) {
    switch (status) {
      case EProcessingStatus.CREATED:
        return <States state={EStates.NEW} />;

      case EProcessingStatus.PROCESSING:
        return <States state={EStates.PENDING} />;

      case EProcessingStatus.APPROVED:
      case EProcessingStatus.APPROVED_AND_CHARGED:
        return <States state={EStates.COMPLETED} />;

      case EProcessingStatus.DECLINED:
      case EProcessingStatus.CANCELED:
      case EProcessingStatus.CANCELED_BY_EMPLOYEE:
      case EProcessingStatus.CANCELED_BY_RECONCILATION:
      case EProcessingStatus.ERROR:
        return <States state={EStates.REJECTED} />;

      default:
        return <States state={EStates.NEW} />;
    }
  }

  if (!groupedRequests.length) return <RequestsEmptyState />;

  return (
    <Table className="flex flex-col overflow-hidden">
      <TableHeader className="flex flex-col">
        <TableRow header className="flex flex-1">
          <TableHeaderCell className="hidden flex-[1] tablet:flex">Date</TableHeaderCell>
          <TableHeaderCell className="flex flex-[2]">Card Holder</TableHeaderCell>
          <TableHeaderCell className="flex flex-[1]">Card to be topped-up</TableHeaderCell>
          {/* <TableHeaderCell className="flex flex-[1]">Justification</TableHeaderCell> */}
          <TableHeaderCell align="right" className="flex flex-[1] justify-end px-8">
            Amount
          </TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody className="flex h-full flex-col overflow-auto">
        {groupedRequests.map((group: ITopUpRequestsGroupedByDate) =>
          loading ? (
            <TableRow key={group.date} className="flex flex-1">
              <TableLoader />
            </TableRow>
          ) : (
            <React.Fragment key={group.date}>
              <TableRow seperator={false} className="flex flex-1">
                <TableCell>
                  <P semibold className="mt-3 dark:text-white">
                    {group.date}
                  </P>
                </TableCell>
              </TableRow>
              {group?.requests?.map((request: ITopUpRequest) => (
                <TableRow
                  key={request.Id}
                  className="flex flex-1 cursor-pointer items-center hover:bg-soft-white dark:hover:bg-secondary-dark-purple"
                  onClick={() => handleItemClick(request)}>
                  <TableCell className="hidden flex-[1] tablet:flex">
                    <div className="flex items-center">
                      {renderRequestStatus(request.ProcessingStatus)}
                      <P className="text-gray-dark">{moment(request.CreatedDate).format('LT')}</P>
                    </div>
                  </TableCell>
                  <TableCell className="flex flex-[2]">
                    <User
                      name={request.FirstName + ' ' + request.LastName}
                      src={request?.PhotoThumbnailUrl}
                      team={request.Title}
                      avatarSize="xsmall"
                    />
                  </TableCell>
                  <TableCell className="flex flex-[1]">
                    <P>*{request.TargetCardLast4Digits}</P>
                  </TableCell>
                  {/* <TableCell className="flex flex-[1]">
											<TransactionJustification
												hasAttachments={result.HasAttachments}
												hasNotes={result.HasNotes}
												note={result.Note}
											/>
										</TableCell> */}
                  <TableCell align="right" className="flex flex-[1] font-bold">
                    <BalanceFormatter
                      inline
                      value={request.Amount || 0}
                      currencyCode={request.CurrencyCode}
                      fixedComponent={children => <P bold>{children}</P>}
                      decimalComponent={children => <P bold>{children}</P>}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </React.Fragment>
          ),
        )}
      </TableBody>
    </Table>
  );
};

export default TopUpRequestsTable;
