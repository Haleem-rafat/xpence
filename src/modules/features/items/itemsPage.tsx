import ComingSoon, { EComingSoonPages } from 'components/ComingSoon/ComingSoon';
import PageContainer from 'components/pageLayout/PageContainer';

const ItemsPage = () => {
  return (
    <PageContainer title="items">
      <ComingSoon page={EComingSoonPages.ITEMS} />
    </PageContainer>
  );
};

export default ItemsPage;
