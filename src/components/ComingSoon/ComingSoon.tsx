import { Illustration, IllustrationProps } from 'components/illustration';
import { H1 } from 'components/typography';

export enum EComingSoonPages {
  TEAMS = 'Teams',
  CONTACTS = 'Contacts',
  INOVICES = 'Invoices',
  ITEMS = 'Items',
}

const messageMap = {
  [EComingSoonPages.TEAMS]: `Soon you will be able to invite and manage your team. In the meantime you can invite your team members from the mobile app`,
  [EComingSoonPages.CONTACTS]: `Soon you will be able to create and manage your customers and easily issue invoices to them. In the meantime you can manage your contacts from the mobile app`,
  [EComingSoonPages.INOVICES]: `Soon you will be able to create and manage your products & services catalogue and easily issue add them to your invoices. In the meantime you can manage your items from the mobile app`,
  [EComingSoonPages.ITEMS]: `Soon you will be able to create and manage your products & services catalogue and easily issue add them to your invoices. In the meantime you can manage your items from the mobile app`,
};

interface ComingSoonProps {
  page: EComingSoonPages;
}

const ComingSoon = ({ page }: ComingSoonProps) => {
  const SVGTitle = (page + 'Empty') as IllustrationProps['name'];

  return (
    <div className="grid h-full w-full place-items-center dark:text-white">
      <div className="mb-10">
        <Illustration key={page + '-comingSoon-svg'} name={SVGTitle} width="400px" height="400px" />
      </div>
      <div className="flex flex-col items-center gap-2">
        <H1 bold>{page} coming soon</H1>
        <p className="max-w-lg text-center text-lg font-medium">{messageMap[page]}</p>
      </div>
    </div>
  );
};

export default ComingSoon;
