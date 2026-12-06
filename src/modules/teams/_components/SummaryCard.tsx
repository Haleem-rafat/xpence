import { Icon, IconProps, P } from 'components';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface CountUpProps {
  targetValue: number;
}

const CountUp: React.FC<CountUpProps> = ({ targetValue }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (count < targetValue) {
        setCount(prevCount => prevCount + 1);
      }
    }, 7);

    return () => clearInterval(interval);
  }, [count, targetValue]);

  return (
    <motion.span
      animate={{ scale: [1, 1.5, 1], transition: { duration: 1 } }}
      style={{ fontWeight: 'bold' }}>
      {count.toFixed(0)}
    </motion.span>
  );
};

const SummaryCard: React.FC<{
  title: string;
  count: number;
  icon?: IconProps['name'];
  iconClassName?: IconProps['className'];
}> = ({ title, count, icon, iconClassName }) => (
  <div className="flex max-h-24 flex-row rounded-lg p-4 text-primary-purple-active ring-1 ring-gray dark:text-soft-white desktop:max-h-28">
    {icon && (
      <div className="mr-4 flex h-14 w-14 items-center justify-center rounded-lg bg-gray-light">
        <Icon name={icon} className={iconClassName} />
      </div>
    )}
    <div className="min-h-8 flex min-w-[5rem] flex-col items-center justify-center gap-2">
      <P semibold className="text-center text-sm tablet:whitespace-nowrap">
        {title}
      </P>
      <P className="mt-auto text-base">
        <CountUp targetValue={count} />
      </P>
    </div>
  </div>
);
export default SummaryCard;
