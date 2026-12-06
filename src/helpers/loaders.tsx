import ContentLoader from 'react-content-loader';

export const WithLoading = ({
  children,
  loading,
}: {
  children: JSX.Element | string | undefined;
  loading: boolean;
}) => {
  if (loading) {
    return (
      <ContentLoader
        speed={2}
        width={110}
        height={10}
        viewBox="0 0 110 10"
        backgroundColor="#fafafa"
        foregroundColor="#C2C2C2">
        <rect x="0" y="0" rx="4" ry="4" width="110" height="10" />
      </ContentLoader>
    );
  }

  return <>{children}</>;
};
