import ComingSoon, { EComingSoonPages } from 'components/ComingSoon/ComingSoon';
import PageContainer from 'components/pageLayout/PageContainer';

const ContactPage = () => {
  return (
    <PageContainer title="Contacts">
      <ComingSoon page={EComingSoonPages.CONTACTS} />
    </PageContainer>
  );
};

export default ContactPage;
