import { Fragment } from 'react';
import { Skeleton, SkeletonType } from 'components';
import { TableCell, TableRow } from 'components/table/table';

const CardTransactionsLoadingState = () => {
  return (
    <>
      <TableRow seperator={false}>
        <TableCell>
          <div className="mt-3">
            <Skeleton shape={SkeletonType.BOX} width={55} height={10} />
          </div>
        </TableCell>
      </TableRow>
      {[1, 2].map(item => (
        <Fragment key={item}>
          <TableRow>
            <TableCell>
              <div className="flex flex-row items-center justify-start gap-2">
                <Skeleton shape={SkeletonType.CIRCLE} width={10} height={10} />
                <Skeleton shape={SkeletonType.BOX} width={65} height={10} />
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-row items-center justify-start gap-3">
                <Skeleton shape={SkeletonType.CIRCLE} width={32} height={32} />
                <Skeleton shape={SkeletonType.BOX} width={65} height={10} />
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-row items-center justify-start gap-3">
                <Skeleton shape={SkeletonType.CIRCLE} width={32} height={32} />
                <Skeleton shape={SkeletonType.BOX} width={75} height={10} />
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-row items-center justify-center gap-3">
                <Skeleton shape={SkeletonType.BOX} width={24} height={24} />
                <Skeleton shape={SkeletonType.BOX} width={24} height={24} />
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-row items-center justify-end gap-3">
                <Skeleton shape={SkeletonType.BOX} width={86} height={10} />
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <div className="flex flex-row items-center justify-start gap-2">
                <Skeleton shape={SkeletonType.CIRCLE} width={10} height={10} />
                <Skeleton shape={SkeletonType.BOX} width={65} height={10} />
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-row items-center justify-start gap-3">
                <Skeleton shape={SkeletonType.CIRCLE} width={32} height={32} />
                <Skeleton shape={SkeletonType.BOX} width={115} height={10} />
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-row items-center justify-start gap-3">
                <Skeleton shape={SkeletonType.CIRCLE} width={32} height={32} />
                <Skeleton shape={SkeletonType.BOX} width={130} height={10} />
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-row items-center justify-center gap-3">
                <Skeleton shape={SkeletonType.BOX} width={24} height={24} />
                <Skeleton shape={SkeletonType.BOX} width={24} height={24} />
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-row items-center justify-end gap-3">
                <Skeleton shape={SkeletonType.BOX} width={175} height={10} />
              </div>
            </TableCell>
          </TableRow>
        </Fragment>
      ))}
    </>
  );
};

export default CardTransactionsLoadingState;
