import { P, UserCard } from 'components';
import { ListRowRenderer } from 'react-virtualized';
import { EView } from '../teamsPage';
import { ITeamMemberInfo } from '../_api/teams.types';
import MemberRow from './MemberRow';

interface WrapperProps {
  children: React.ReactNode;
  key: string;
  style: React.CSSProperties;
  view: EView;
  rowLetter: string;
}

const Wrapper: React.FC<WrapperProps> = ({ children, key, style, view, rowLetter }) => {
  return (
    <div key={key} className="flex flex-col py-6" style={style}>
      <P bold className="mb-3 pl-6">
        {rowLetter}
      </P>
      <div className={`flex flex-row flex-wrap pl-4 ${view == EView.GRID_VIEW && 'gap-4'}`}>
        {children}
      </div>
    </div>
  );
};

export const switchViewRenderFn = (
  groupsAlphaArray: string[],
  groupedUsers: Record<string, ITeamMemberInfo[]>,
  menuItems: (id: string) => { label: string; disabled: boolean; onSelect: () => void }[],
) => {
  return (view: EView) => {
    const rowViewRender: ListRowRenderer = ({ key, index, style }) => {
      const rowLetter = groupsAlphaArray[index];
      const members = groupedUsers[rowLetter];

      if (view === EView.GRID_VIEW)
        return (
          <Wrapper key={key} style={style} view={view} rowLetter={rowLetter}>
            {members.map(item => (
              <UserCard
                menuItems={menuItems(item.BusinessPersonGuid)}
                key={item.UserAccountGuid + '-team-member-card'}
                name={`${item.FirstName} ${item.LastName}`}
                status={item.BusinessPersonStatus}
                title={item.Title || ''}
                src={item.PhotoThumbnailUrl || item.PhotoUrl}
              />
            ))}
          </Wrapper>
        );

      return (
        <Wrapper key={key} style={style} view={view} rowLetter={rowLetter}>
          {members.map(item => (
            <MemberRow
              key={item.UserAccountGuid + '-team-member-row'}
              member={item}
              menuItems={menuItems(item.BusinessPersonGuid)}
            />
          ))}
        </Wrapper>
      );
    };

    return rowViewRender;
  };
};
