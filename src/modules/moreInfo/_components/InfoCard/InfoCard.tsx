import { P, Skeleton, SkeletonType } from 'components';

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  detail: string;
}

const InfoCard = ({ title, icon, detail }: InfoCardProps) => {
  return (
    <div className="mt-auto flex flex-row items-center gap-4">
      <span className="rounded-md bg-gray-light p-2">{icon}</span>
      <div className="flex flex-col">
        <P small>{title}</P>
        <P medium>{detail}</P>
      </div>
    </div>
  );
};

export const InfoCardLoading = () => {
  const unitSize = 16;
  const radius = 2 * unitSize;
  return (
    <div className="flex flex-row items-center gap-4">
      <span className="rounded-md bg-gray-light p-2">
        <Skeleton shape={SkeletonType.CIRCLE} width={radius} height={radius} />
      </span>
      <div className="flex flex-col gap-3">
        <P small>
          <Skeleton shape={SkeletonType.BOX} width={10 * unitSize} height={0.5 * unitSize} />
        </P>
        <Skeleton shape={SkeletonType.BOX} width={8 * unitSize} height={0.4 * unitSize} />
      </div>
    </div>
  );
};

export default InfoCard;
