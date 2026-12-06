interface PageHeaderProps {
  children: React.ReactNode | React.ReactNode[];
}

const PageHeader = ({ children }: PageHeaderProps) => {
  return <div className="flex h-16 items-center justify-between gap-4">{children}</div>;
};
export default PageHeader;
