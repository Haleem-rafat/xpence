import { AnimatePresence, motion } from 'framer-motion';
import { MiniDashboard, Skeleton, SkeletonType } from 'components';
import { transactionDashboardCardData } from './cardTransactionsData';

const CardTransactionsInfoCard: React.FC<{
  isScrolled: boolean;
  teamMemberTransactionsLoading: boolean;
  userTransactionsLoading: boolean;
}> = ({ isScrolled, teamMemberTransactionsLoading, userTransactionsLoading }) => {
  if (teamMemberTransactionsLoading || userTransactionsLoading) {
    return (
      <div className="ml-2 flex items-center justify-start gap-[19px]">
        {[1, 2, 3, 4, 5].map(item => (
          <div
            key={item}
            className="flex w-44 flex-col items-center justify-center gap-5 bg-gray-light/70 py-4">
            <Skeleton shape={SkeletonType.BOX} width={55} height={55} />
            <Skeleton shape={SkeletonType.BOX} width={150} height={10} />
            <Skeleton shape={SkeletonType.BOX} width={75} height={10} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <AnimatePresence>
      {!isScrolled && (
        <motion.div
          key="card-dashboard-row"
          initial="collapsed"
          animate="open"
          exit="collapsed"
          variants={{
            open: { opacity: 1, height: 'auto' },
            collapsed: { opacity: 0, height: 0 },
          }}
          transition={{ duration: 0.8, ease: [0.04, 0.62, 0.23, 0.98] }}
          className="ml-2 flex items-center justify-start gap-[19px]">
          {transactionDashboardCardData.map(card => (
            <MiniDashboard
              key={card.title}
              horizontal={false}
              title={card.title}
              amount={Number(card.amount)}
              icon={card.icon}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CardTransactionsInfoCard;
