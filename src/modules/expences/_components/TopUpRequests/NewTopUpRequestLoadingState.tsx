import { Skeleton, SkeletonType } from 'components';

const NewTopUpRequestLoadingState = () => {
  return (
    <div>
      {/* Top transaction category and name */}
      <div className="flex flex-col">
        <Skeleton dark width={162} height={29} />
        <Skeleton dark width={162} height={22} className="mt-2" />
        <Skeleton dark width={133} height={24} className="mt-8" />
        <div className="mt-4 flex w-full items-center justify-between">
          <div className="flex items-center justify-between">
            <Skeleton dark shape={SkeletonType.CIRCLE} width={50} height={50} />
            <div className="mx-3">
              <Skeleton dark width={167} height={13} />
              <Skeleton dark width={167} height={13} className="mt-3" />
            </div>
          </div>
          <div className="mx-3">
            <Skeleton dark width={99} height={13} />
            <Skeleton dark width={99} height={13} className="mt-3" />
          </div>
        </div>
        <Skeleton dark width={114} height={22} className="mt-[42px]" />
        <Skeleton dark width={450} height={22} className="mt-4" />
      </div>
    </div>
  );
};

export default NewTopUpRequestLoadingState;
