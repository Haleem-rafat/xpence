import { Tabs } from 'components';
import PageContainer from 'components/pageLayout/PageContainer';

const HelpPage = () => {
  const panes = [
    {
      key: 'faq',
      title: 'FAQs',
      component: (
        <iframe className="h-full w-full" src={process.env.REACT_APP_FAQ_URL} title="Help FAQs" />
      ),
    },
    {
      key: 'privacy-policy',
      title: 'Privacy Policy',
      component: <div></div>,
      disabled: true,
    },
    {
      key: 'terms-conditions',
      title: 'Terms & Conditions',
      component: <div></div>,
      disabled: true,
    },
  ];

  return (
    <PageContainer title="Help">
      <Tabs panes={panes} type="basic" />
    </PageContainer>
  );
};

export default HelpPage;
