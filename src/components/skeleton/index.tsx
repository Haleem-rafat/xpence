import ContentLoader from 'react-content-loader';

export enum SkeletonType {
  BOX = 'box',
  CIRCLE = 'circle',
}

export interface SkeletonProps {
  width?: number;
  height?: number;
  shape?: SkeletonType;
  className?: string;
  dark?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width,
  height,
  className,
  dark,
  shape = SkeletonType.BOX,
}) => {
  return (
    <ContentLoader
      gradientRatio={2}
      backgroundColor={dark ? '#152847' : '#f5f6f7'}
      foregroundColor={dark ? '#5B6D8E' : '#eee'}
      width={width ? `${width}px` : '100%'}
      height={height ? `${height}px` : '100%'}
      className={`${
        shape === SkeletonType.BOX ? 'rounded-[4px]' : 'rounded-full'
      } ${className} max-w-full`}>
      <rect width="100%" height="100%" rx="4" fill="url(#paint0_linear_9_22784)" />
    </ContentLoader>
  );
};
