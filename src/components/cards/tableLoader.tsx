import { Skeleton, SkeletonType } from '../skeleton';

export const TableLoader = () => (
  <div className="flex h-[60px] items-center gap-3 px-5">
    <Skeleton height={50} width={50} shape={SkeletonType.CIRCLE} />
    <div className="flex flex-col justify-center">
      <Skeleton height={10} width={90} shape={SkeletonType.BOX} />
      <Skeleton height={10} width={90} shape={SkeletonType.BOX} className="mt-4" />
    </div>
  </div>
);
