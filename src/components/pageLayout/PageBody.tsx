import classNames from 'classnames';

interface PageBodyProps {
  children: React.ReactNode;
  className?: string;
}

const PageBody = ({ children, className }: PageBodyProps) => {
  return (
    <div
      className={classNames('flex h-full overflow-hidden', {
        [`${className}`]: !!className,
      })}>
      {children}
    </div>
  );
};

export default PageBody;
