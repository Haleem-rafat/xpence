import { Icon, IconProps } from 'components';
import MemberInfoRow, { MemberInfoRowLoading } from 'components/MemberInfoRow/MemberInfoRow';

const MemberInfoContainer = ({
  infoList,
  isLoading,
}: {
  isLoading: boolean;
  infoList?: {
    icon: IconProps['name'];
    title: string;
    detail: string;
  }[];
}) => {
  if (isLoading)
    return (
      <div className="flex flex-col gap-4 divide-y-2 divide-gray-dark">
        <MemberInfoRowLoading dark />
        <MemberInfoRowLoading dark />
        <MemberInfoRowLoading dark />
      </div>
    );

  return (
    <div className="flex flex-col gap-4 divide-y-2 divide-gray-dark">
      {infoList?.length &&
        infoList.map(item => (
          <MemberInfoRow
            key={item.title + 'member-info'}
            icon={<Icon name={item.icon} className="text-black" />}
            title={item.title}
            detail={item.detail}
          />
        ))}
    </div>
  );
};

export default MemberInfoContainer;
