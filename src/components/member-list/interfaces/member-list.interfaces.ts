type statusValues = 'pending' | 'requested';

export interface FuncProps {
  onClick?: (e: any) => any;
}

export interface Items extends FuncProps {
  id: string;
  title: string;
  img: string;
  description: string;
  cardIssued: number;
  status?: statusValues;
}

export interface MemberListProps extends FuncProps {
  items: Items[];
  search?: boolean;
  alphanumeric?: boolean;
}
