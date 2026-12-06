export interface MerchantAndUsersTabProps {
  name: string;
  image?: string;
  currencyCode: string,
  amount: number;
  percentage: number;
  disabled?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

export interface NBDTabProps {
  amount: string;
  disabled?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}
