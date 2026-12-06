import { Skeleton } from 'components';

const TransactionDrawerLoadingState = () => {
  return (
    <div>
      {/* Top transaction category and name */}
      <div className="flex flex-col items-center justify-center">
        <div className="h-[72px] w-[72px] rounded-[16px] bg-primary-purple">
          <Skeleton dark height={72} width={72} />
        </div>
        <Skeleton dark width={167} height={24} className="mt-4" />
        <Skeleton dark width={167} height={13} className="mt-[7px]" />
        <Skeleton dark width={167} height={13} className="mt-[34px]" />
        <Skeleton dark width={167} height={35} className="mt-[16px]" />
        <Skeleton dark width={102} height={45} className="mt-[16px] rounded-[1000px]" />
        <div className="mt-[42px] flex w-full justify-between">
          <Skeleton dark width={167} height={13} />
          <Skeleton dark width={167} height={13} />
        </div>
        <div className="mt-[42px] flex w-full justify-between">
          <Skeleton dark width={167} height={13} />
          <Skeleton dark width={167} height={13} />
        </div>
      </div>
    </div>
  );
};

export default TransactionDrawerLoadingState;
