import { Tabs } from 'components';
import PageBody from 'components/pageLayout/PageBody';
import PageContainer from 'components/pageLayout/PageContainer';
import type { pane } from 'components/tabs';

import CompanyDetailsPane from './_views/CompanyDetailsPane';
import PerksPane from './_views/PerksPane';
import PersonalInformationPane from './_views/PersonalInformationPane';

const panes: pane[] = [
  {
    component: <PersonalInformationPane />,
    key: 'PersonalInformation',
    title: 'Personal Details',
  },
  {
    component: <CompanyDetailsPane />,
    key: 'CompanyDetails',
    title: 'Company Details',
  },
  {
    component: <PerksPane />,
    key: 'Perks',
    title: 'Perks',
  },
];

const MoreInfoPage: React.FC = () => {
  return (
    <PageContainer title="Information">
      <PageBody>
        <Tabs panes={panes} type="basic" />
      </PageBody>
    </PageContainer>
  );
};

export default MoreInfoPage;
