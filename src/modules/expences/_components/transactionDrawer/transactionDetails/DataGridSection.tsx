import { P } from 'components';
import { transactionDetailsDataItems } from 'helpers/transactions/transactionDetailsHelper';
import { TTransactionDetailsResponse } from 'modules/expences/_api/expences.types';

interface DataGridSectionProps {
  transactionDetails: TTransactionDetailsResponse;
}

const DataGridSection: React.FC<DataGridSectionProps> = ({ transactionDetails }) => {
  const gridItems: { title: string; value: string | number }[] =
    transactionDetailsDataItems(transactionDetails);
  return (
    <div className="flex flex-col gap-2">
      {gridItems.map(gridItem => {
        if (gridItem.value)
          return (
            <div key={gridItem.value} className="flex w-full items-center justify-between">
              <P>{gridItem.title}</P>
              <P className="place-self-end self-center font-bold">{gridItem.value}</P>
            </div>
          );
        return <></>;
      })}
    </div>
  );
};

export default DataGridSection;
