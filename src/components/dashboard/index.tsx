import { P } from 'components/typography';
import { Icon, IconProps } from 'components/icon';
import { BalanceFormatter } from 'helpers/balanceFormatter';

interface DashboardProps {
  horizontal?: boolean;
  title: string;
  balanceTitle?: string;
  amount: number | undefined;
  currencyCode?: string;
  numberOfCards?: number /* for horizontal cards */;
  icon: IconProps['name'];
}

export const MiniDashboard: React.FC<DashboardProps> = ({
  horizontal,
  title,
  balanceTitle,
  amount,
  currencyCode,
  numberOfCards,
  icon,
}) => {
  return (
    <div
      className={`${
        horizontal ? `h-20 rounded-lg p-3` : `min-h-[9.483rem] flex-col rounded-lg p-4`
      } flex w-fit justify-center ring-1 ring-gray`}>
      {horizontal ? (
        <div className="flex items-center justify-center whitespace-nowrap">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-light dark:bg-secondary-space-blue">
            <Icon name={icon} className="text-secondary-space-blue dark:text-soft-white" />
          </div>
          <div className="flex-col border-r-2 border-gray-light px-2 text-center">
            <P semibold small>
              {title}
            </P>
            <P medium>{numberOfCards}</P>
          </div>
          <div className="flex-col px-2 text-center">
            <P semibold small>
              {balanceTitle}
            </P>
            <span className="flex items-center">
              <BalanceFormatter
                floatingDecimal={false}
                value={amount || 0}
                currencyCode={currencyCode}
                fixedComponent={children => <span>{children}</span>}
                decimalComponent={children => <P xsmall>{children}</P>}
              />
            </span>
          </div>
        </div>
      ) : (
        <>
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-light dark:bg-secondary-space-blue">
            <Icon name={icon} />
          </div>
          <div className="mt-5 text-center">
            <P small semibold>
              {title}
            </P>
          </div>
          <div className="mt-2 text-center">
            <P xsmall>{amount}</P>
          </div>
        </>
      )}
    </div>
  );
};
