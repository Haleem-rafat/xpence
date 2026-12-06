import classNames from 'classnames';
import { formatCurrency } from 'utils/numberUtils';

interface BalanceFormatterProps {
  value: number;
  currencyCode?: string;
  fixedComponent?: (children: React.ReactNode) => JSX.Element;
  decimalComponent?: (children: React.ReactNode) => JSX.Element;
  inline?: boolean;
  floatingDecimal?: boolean;
}

export const BalanceFormatter: React.FC<BalanceFormatterProps> = ({
  value,
  currencyCode = '',
  fixedComponent = children => <span>{children}</span>,
  decimalComponent = children => <span>{children}</span>,
  inline = false,
  floatingDecimal = false,
}) => {
  const balance = formatCurrency(value, currencyCode || 'BHD');
  const [balanceFixed, balanceDecimal] = balance.split('.');

  return (
    <div
      className={classNames(
        { 'items-center': floatingDecimal, 'items-baseline': !floatingDecimal },
        { flex: !inline, 'inline-flex': inline },
      )}>
      {fixedComponent(balanceFixed + '.')}
      {decimalComponent(balanceDecimal)}
    </div>
  );
};
