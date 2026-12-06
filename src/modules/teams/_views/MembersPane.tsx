import { breakpoint } from 'constants/breakpoints';
import { Alphabet, FillHeightContainer, H2, H3, Illustration, P } from 'components';
import { LoadingUserCard } from 'components/table/user-card';
import { groupByFirstLetter } from 'helpers/groupByFirstLetter';
import { calculateGroupedRowHeight } from 'helpers/teams/teamsHelper';
import { useMediaQuery } from 'hooks';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AutoSizer as _AutoSizer,
  AutoSizerProps,
  List as _List,
  ListProps,
} from 'react-virtualized';
import 'react-virtualized/styles.css';
import { ETeamCategory, EView, IDataState } from '../teamsPage';
import { ITeamMemberInfo } from '../_api/teams.types';
import MemberProfileDrawer from '../_components/Drawers/MemberProfileDrawer';
import { LoadingMemberRow, MemberListHeader } from '../_components/MemberRow';
import { switchViewRenderFn } from '../_components/switchViewRenderFn';

const AutoSizer = _AutoSizer as unknown as React.FC<AutoSizerProps>;
const List = _List as unknown as React.FC<ListProps>;

interface MemberPaneProps {
  dataState: IDataState;
  view: EView;
  members: ITeamMemberInfo[];
  category: ETeamCategory;
}
interface IDrawer {
  id: string;
  isOpen: boolean;
  view: '' | 'profile' | 'invoke';
}
const MembersPane: React.FC<MemberPaneProps> = ({ view, members = [], dataState, category }) => {
  const { isSuccess, isLoading } = dataState;

  const isMobile = useMediaQuery(breakpoint.mobile, breakpoint.tablet);

  const listRef = useRef<_List>();
  const [activeAlpha, setActiveAlpa] = useState('');
  const [drawer, setDrawer] = useState<IDrawer>({
    isOpen: false,
    view: '',
    id: '',
  });

  const groupedUsers = groupByFirstLetter<ITeamMemberInfo>(members, 'FirstName');
  const groupsAlphaArray = Object.keys(groupedUsers);

  const _rowHeight = calculateGroupedRowHeight(groupedUsers);

  const scrollToRow = (alpha: string) => {
    const idx = groupsAlphaArray.findIndex(item => item.toUpperCase() === alpha.toUpperCase());
    if (idx !== -1 && listRef.current) listRef.current.scrollToRow(idx);
    else changeActiveAlpha('');
  };
  const closeDrawerHandler = () => setDrawer({ isOpen: false, view: '', id: '' });

  const openProfileHandler = (id: string) => {
    setDrawer({ isOpen: true, view: 'profile', id });
  };
  const resendInvitationHandler = (id: string) => {
    /** */
  };
  const revokeInvitationHandler = (id: string) => {
    /** */
  };

  const menuItems = (id: string) => [
    { label: 'Open profile', disabled: false, onSelect: () => openProfileHandler(id) },
    { label: 'Resend Invitation', disabled: false, onSelect: () => resendInvitationHandler(id) },
    { label: 'Revoke Invitation', disabled: false, onSelect: () => revokeInvitationHandler(id) },
  ];

  const switchViewRenderer = switchViewRenderFn(groupsAlphaArray, groupedUsers, menuItems);

  const changeActiveAlpha = (char: string) => {
    if (char) scrollToRow(char);
    setActiveAlpa(char);
  };

  const recompute = () => listRef.current?.recomputeRowHeights();

  useEffect(() => {
    recompute();
  }, [view, isSuccess]);

  useLayoutEffect(() => {
    window.addEventListener('resize', recompute);

    return () => {
      window.removeEventListener('resize', recompute);
    };
  }, []);

  const NoMembers = () => {
    if (category === ETeamCategory.SUSPENDED) {
      return (
        <div className="flex h-fit w-full flex-col items-center justify-center">
          <Illustration name="ItemsEmpty" />
          <H2>You haven&apos;t suspended team members yet</H2>
          <P className="max-w-4/5 min-w-[10rem] text-center">
            If you suspend team members they will be displayed on this page
          </P>
        </div>
      );
    }
    return (
      <div className="flex h-fit w-full flex-col items-center justify-center">
        <Illustration name="TeamsEmpty" />
        <H2>Invite team member</H2>
        <P className="max-w-4/5 min-w-[10rem] text-center">
          Give you team access to your account and enjoy Xpence features together
        </P>
      </div>
    );
  };

  return (
    <div className="flex h-full flex-col rounded-lg desktop:flex-col">
      {/* to keep the layouts similar, this div wrapper should be always exist */}
      <div className="max-desktop:hidden flex w-full flex-grow flex-row items-start justify-center divide-x-2 px-9 pb-4">
        {view === EView.LIST_VIEW && <MemberListHeader />}
      </div>
      <FillHeightContainer className="flex flex-row border-t-2 pb-1">
        {!!members.length && (
          <Alphabet
            onLetterClick={changeActiveAlpha}
            activeChar={activeAlpha}
            direction="vertical"
          />
        )}
        {isLoading ? (
          <LoadingSkeleton view={view} />
        ) : (
          <AutoSizer>
            {({ width, height }) => (
              <List
                noRowsRenderer={() => (
                  <div style={{ width, height, overflow: 'auto' }}>
                    <NoMembers />
                  </div>
                )}
                width={width}
                height={height}
                rowCount={groupsAlphaArray.length}
                rowRenderer={switchViewRenderer(view)}
                rowHeight={({ index }) => _rowHeight(index, width, view === EView.GRID_VIEW)}
                estimatedRowSize={isMobile ? 300 : 800}
                scrollToAlignment="start"
                onScroll={() => {
                  setTimeout(() => {
                    changeActiveAlpha('');
                  }, 500);
                }}
                ref={(ref: any) => {
                  listRef.current = ref;
                }}
              />
            )}
          </AutoSizer>
        )}
      </FillHeightContainer>
      <MemberProfileDrawer
        drawer={drawer}
        revokeInvitationHandler={revokeInvitationHandler}
        resendInvitationHandler={resendInvitationHandler}
        closeDrawerHandler={closeDrawerHandler}
      />
    </div>
  );
};

export default MembersPane;

const LoadingSkeleton: React.FC<{ view: EView }> = ({ view }) => {
  if (view === EView.GRID_VIEW) {
    return (
      <div className="flex w-full flex-col gap-3 p-4">
        <H3>A</H3>
        <div className="flex flex-row flex-wrap gap-4 pt-4">
          <LoadingUserCard />
          <LoadingUserCard />
          <LoadingUserCard />
          <LoadingUserCard />
          <LoadingUserCard />
          <LoadingUserCard />
          <LoadingUserCard />
        </div>
      </div>
    );
  } else {
    return (
      <div className="flex w-full flex-col gap-3 p-4">
        <H3>A</H3>
        <LoadingMemberRow />
        <LoadingMemberRow />
        <LoadingMemberRow />
        <LoadingMemberRow />
        <LoadingMemberRow />
      </div>
    );
  }
};
