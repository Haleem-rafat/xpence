import { H2, Illustration, P } from 'components';
import { TGroupedCompanyTransactionsByDate } from 'modules/expences/_api/expences.types';

const EmptyCardTransactionsState: React.FC<{
  teamMemberTransactionsLoading: boolean;
  userTransactionsLoading: boolean;
  transactions: TGroupedCompanyTransactionsByDate[];
}> = ({ teamMemberTransactionsLoading, userTransactionsLoading, transactions }) => {
  if (!(teamMemberTransactionsLoading || userTransactionsLoading) && transactions?.length === 0)
    return (
      <>
        <div className="flex justify-center">
          <Illustration name="Empty card transactions" />
        </div>
        <H2 className="text-center text-secondary-space-blue dark:text-white">
          You haven&apos;t made any card transactions yet
        </H2>
        <P className="mx-auto mt-2 w-[366px] text-center text-secondary-space-blue">
          This section will be populated with insights when you make at least one transaction a
          month
        </P>
      </>
    );
  return <></>;
};

export default EmptyCardTransactionsState;
