import { breakpoint } from 'constants/breakpoints';
import { EAPI } from 'api';
import AvatarContainer from 'components/AvatarContainer/AvatarContainer';
import { Icon } from 'components/icon';
import { SidebarContext } from 'helpers/SidebarProvider';
import { useMediaQuery, useUserInfo } from 'hooks';
import { isValidElement, useContext } from 'react';

import PageHeader from './PageHeader';

interface PageContainerProps {
  title: string;
  header?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * It renders a container with a title and header, and then renders the children of the page
 * @param  - title - The title of the page.
 * @param  - header - components to put in the header (next to title)
 * @returns React Page component
 */
const PageContainer: React.FC<PageContainerProps> = ({ title, header, children }) => {
  const isMobile = useMediaQuery(breakpoint.mobile, breakpoint.tablet);
  const isTablet = useMediaQuery(breakpoint.tablet, breakpoint.desktop);

  const { toggleSideBar } = useContext(SidebarContext);
  const { person } = useUserInfo();
  const personId = person?.data?.userAccountGuid;
  const personName = `${person?.data?.firstName} ${person?.data?.lastName}`;
  const imgUrl = EAPI.AUTHV1 + 'Person/GetMyPersonPhotoThumbnail';

  /* define the used compoents */
  const HeaderComponent = () =>
    isValidElement(header) ? <div className="ml-10">{header}</div> : null;
  const PageTitle = () => <h1 className="page-title mr-auto">{title}</h1>;
  const render = () => {
    if (isMobile) {
      return (
        <>
          <PageHeader>
            <Icon
              size="medium"
              name="top-bar-menu"
              className="cursor-pointer text-secondary-space-blue hover:text-black hover:drop-shadow [&_path:nth-of-type(2)]:text-primary-purple [&_path:nth-of-type(2)]:hover:text-secondary-purple"
              onClick={toggleSideBar}
            />
            <AvatarContainer id={personId} name={personName} imgURL={imgUrl} />
          </PageHeader>
          <PageHeader>
            <PageTitle />
            <HeaderComponent />
          </PageHeader>
        </>
      );
    }

    if (isTablet) {
      return (
        <PageHeader>
          <div className="flex min-w-[350px] items-center">
            <Icon
              size="medium"
              name="top-bar-menu"
              className="mr-6 cursor-pointer text-secondary-space-blue hover:text-black hover:drop-shadow [&_path:nth-of-type(2)]:text-primary-purple [&_path:nth-of-type(2)]:hover:text-secondary-purple"
              onClick={toggleSideBar}
            />
            <PageTitle />
          </div>

          <div className="flex items-center">
            <AvatarContainer id={personId} name={personName} imgURL={imgUrl} />
            <HeaderComponent />
          </div>
        </PageHeader>
      );
    }

    return (
      <PageHeader>
        <PageTitle />
        <HeaderComponent />
      </PageHeader>
    );
  };

  return (
    <div className="flex h-screen max-h-full flex-col gap-10 overflow-y-auto overflow-x-hidden p-4 dark:bg-secondary-space-blue dark:text-white desktop:overflow-hidden">
      {render()}
      {children}
    </div>
  );
};

export default PageContainer;
