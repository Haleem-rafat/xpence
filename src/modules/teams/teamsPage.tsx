import { breakpoint } from 'constants/breakpoints';
import classNames from 'classnames';
import { Button, Icon, Tabs } from 'components';
import PageContainer from 'components/pageLayout/PageContainer';
import { useLocalStorage, useMediaQuery } from 'hooks';
import { useState } from 'react';
import { Tooltip } from 'react-daisyui';
import { EBusinessPersonStatus } from 'shared/types';
import { Teams } from './_api';
import { ITeamMemberInfo } from './_api/teams.types';
import InviteMemberDrawer from './_components/Drawers/InviteMemberDrawer';
import SummaryCard from './_components/SummaryCard';
import MembersPane from './_views/MembersPane';

export enum EView {
  LIST_VIEW = 'list',
  GRID_VIEW = 'grid',
}

export enum ETeamCategory {
  ALL = 'all',
  INVITED = 'invited',
  SUSPENDED = 'suspended',
  ACTIVE = 'active',
}
export interface IDataState {
  isSuccess: boolean;
  isLoading: boolean;
  isError: boolean;
}

const panes = (view: EView, data: ITeamMemberInfo[], dataState: IDataState) => [
  {
    key: 'all-members',
    title: 'All members',
    component: (
      <MembersPane
        category={ETeamCategory.ALL}
        dataState={dataState}
        view={view}
        members={data.filter(
          (item: ITeamMemberInfo) =>
            item.BusinessPersonStatus === EBusinessPersonStatus.ACTIVE ||
            item.BusinessPersonStatus === EBusinessPersonStatus.INVITED,
        )}
      />
    ),
  },
  {
    key: 'active-members',
    title: 'Active members',
    component: (
      <MembersPane
        category={ETeamCategory.ACTIVE}
        dataState={dataState}
        view={view}
        members={data.filter(
          (item: ITeamMemberInfo) => item.BusinessPersonStatus === EBusinessPersonStatus.ACTIVE,
        )}
      />
    ),
  },
  {
    key: 'invited-members',
    title: 'Invited members',
    component: (
      <MembersPane
        category={ETeamCategory.INVITED}
        dataState={dataState}
        view={view}
        members={data.filter(
          (item: ITeamMemberInfo) => item.BusinessPersonStatus === EBusinessPersonStatus.INVITED,
        )}
      />
    ),
  },
  {
    key: 'suspended-members',
    title: 'Suspended members',
    component: (
      <MembersPane
        category={ETeamCategory.SUSPENDED}
        dataState={dataState}
        view={view}
        members={data.filter(
          (item: ITeamMemberInfo) => item.BusinessPersonStatus === EBusinessPersonStatus.SUSPENDED,
        )}
      />
    ),
  },
];

const TeamsPage = () => {
  const [activeView, setActiveView] = useLocalStorage('teams-view', EView.GRID_VIEW);
  const isMobileOrTablet = useMediaQuery(breakpoint.mobile, breakpoint.desktop);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeList, setActiveList] = useState([]);
  const [invitedList, setInvitedList] = useState([]);
  const {
    data: allList,
    isLoading,
    isError,
    isSuccess,
  } = Teams.useGetAllTeamInfo({
    onSuccess(data) {
      data.sort((item1: ITeamMemberInfo, item2: ITeamMemberInfo) => {
        return (
          item1.FirstName.toLowerCase().localeCompare(item2.FirstName.toLowerCase()) ||
          item1.LastName.toLowerCase().localeCompare(item2.LastName.toLowerCase())
        );
      });
      setActiveList(
        data.filter(
          (item: ITeamMemberInfo) => item.BusinessPersonStatus === EBusinessPersonStatus.ACTIVE,
        ),
      );
      setInvitedList(
        data.filter(
          (item: ITeamMemberInfo) => item.BusinessPersonStatus === EBusinessPersonStatus.INVITED,
        ),
      );
    },
  });

  const closeDrawerHandler = () => setIsDrawerOpen(false);

  return (
    <PageContainer
      title="Teams"
      header={
        <Button
          size="medium"
          startIcon="plus-square"
          variant="primary"
          onClick={() => setIsDrawerOpen(true)}>
          Add Member
        </Button>
      }>
      <div className="flex h-full max-h-32 flex-row gap-4 p-1 tablet:h-fit">
        <SummaryCard title="All Team members" count={allList?.length || 0} />
        <SummaryCard title="Active Team members" count={activeList?.length || 0} />
        <SummaryCard title="Invited Team members" count={invitedList?.length || 0} />
      </div>

      <div className="relative">
        <div className="absolute right-0 hidden flex-row flex-nowrap gap-5 rounded-xl bg-white px-4 py-4 text-gray dark:bg-primary-purple-active desktop:flex">
          <Tooltip color="secondary" message="Table view" position="bottom">
            <Icon
              className={classNames('cursor-pointer transition-colors', {
                'text-primary-purple': activeView === EView.LIST_VIEW,
                ' hover:text-primary-purple/70': activeView !== EView.LIST_VIEW,
              })}
              onClick={() => setActiveView(EView.LIST_VIEW)}
              size="medium"
              name="menu"
            />
          </Tooltip>
          <Tooltip color="secondary" message="Cards view" position="bottom">
            <Icon
              className={classNames('cursor-pointer transition-colors ', {
                'text-primary-purple': activeView === EView.GRID_VIEW,
                'hover:text-primary-purple/70': activeView !== EView.GRID_VIEW,
              })}
              onClick={() => setActiveView(EView.GRID_VIEW)}
              size="medium"
              name="category"
            />
          </Tooltip>
        </div>
        <Tabs
          panes={panes(activeView, allList || [], { isSuccess, isLoading, isError })}
          type="basic"
          render={() =>
            (isMobileOrTablet && (
              <div className="ml-auto flex flex-row flex-nowrap gap-5 rounded-xl bg-white px-4 py-1 text-gray dark:bg-primary-purple-active">
                <Tooltip color="secondary" message="Table view" position="bottom">
                  <Icon
                    className={classNames('cursor-pointer transition-colors', {
                      'text-primary-purple': activeView === EView.LIST_VIEW,
                      ' hover:text-primary-purple/70': activeView !== EView.LIST_VIEW,
                    })}
                    onClick={() => setActiveView(EView.LIST_VIEW)}
                    size="medium"
                    name="menu"
                  />
                </Tooltip>
                <Tooltip color="secondary" message="Cards view" position="bottom">
                  <Icon
                    className={classNames('cursor-pointer transition-colors ', {
                      'text-primary-purple': activeView === EView.GRID_VIEW,
                      'hover:text-primary-purple/70': activeView !== EView.GRID_VIEW,
                    })}
                    onClick={() => setActiveView(EView.GRID_VIEW)}
                    size="medium"
                    name="category"
                  />
                </Tooltip>
              </div>
            )) || <></>
          }
        />
      </div>
      <InviteMemberDrawer isOpen={isDrawerOpen} closeDrawerHandler={closeDrawerHandler} />
    </PageContainer>
  );
};

export default TeamsPage;
