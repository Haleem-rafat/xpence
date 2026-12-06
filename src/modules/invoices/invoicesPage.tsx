import ComingSoon, { EComingSoonPages } from 'components/ComingSoon/ComingSoon';
import PageContainer from 'components/pageLayout/PageContainer';

const InvoicesPage = () => {
  return (
    <PageContainer title="Invoices">
      <ComingSoon page={EComingSoonPages.INOVICES} />
    </PageContainer>
  );
};

export default InvoicesPage;
