import { P, Skeleton, SkeletonType } from 'components';

interface MemberInfoRowProps {
  icon: React.ReactNode;
  title: string;
  detail: string;
}

const MemberInfoRow = ({ title, icon, detail }: MemberInfoRowProps) => {
  return (
    <div className="flex flex-row items-center gap-4 pt-4">
      <span className="rounded-md bg-gray-light p-2">{icon}</span>
      <div className="flex flex-col">
        <P small>{title}</P>
        <P medium>{detail}</P>
      </div>
    </div>
  );
};

export const MemberInfoRowLoading = ({ dark = false }: { dark?: boolean }) => {
  const unitSize = 16;
  const radius = 2 * unitSize;
  return (
    <div className="flex flex-row items-center gap-4 pt-4">
      <span className="rounded-md bg-gray-light p-2">
        <Skeleton shape={SkeletonType.CIRCLE} width={radius} height={radius} dark={dark} />
      </span>
      <div className="flex flex-col gap-3">
        <P small>
          <Skeleton
            shape={SkeletonType.BOX}
            width={10 * unitSize}
            height={0.5 * unitSize}
            dark={dark}
          />
        </P>
        <Skeleton
          shape={SkeletonType.BOX}
          width={8 * unitSize}
          height={0.4 * unitSize}
          dark={dark}
        />
      </div>
    </div>
  );
};

export default MemberInfoRow;
