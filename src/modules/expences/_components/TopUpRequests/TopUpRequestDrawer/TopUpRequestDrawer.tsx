import { useEffect, useState } from 'react';
import { Drawer, Icon } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { selectTopUpOpenedInfo, setTopUpOpenedInfo } from 'modules/expences/_store/expencesSlice';
import { Expenses } from 'modules/expences/_api';
import { EProcessingStatus } from 'modules/expences/_store/expencesSlice.types';

import { resetMoveMoneyForm } from 'modules/account/_store/accountSlice';
import CompletedTopUp from './CompletedTopUp';
import ProcessTopUp from './ProcessTopUp';
import ApproveTopUpSteps from './ApproveTopUpSteps';
import RejectTopUpStep from './RejectTopUpStep';

interface ITopUpRequestDrawer {
  isOpen: boolean;
  onClose: () => void;
  onDimmerClick: React.MouseEventHandler<HTMLDivElement>;
}

enum ETopUpProcessingFlow {
  UNSET = 'unset',
  TOP_UP = 'topUp',
  REJECT = 'reject',
}

const TopUpRequestDrawer: React.FC<ITopUpRequestDrawer> = ({ isOpen, onClose, onDimmerClick }) => {
  const [processingFlow, setProcessingFlow] = useState<ETopUpProcessingFlow>(
    ETopUpProcessingFlow.UNSET,
  );

  const dispatch = useAppDispatch();
  const topUpRequest = useAppSelector(selectTopUpOpenedInfo);

  const handleClose = () => {
    dispatch(resetMoveMoneyForm());
    onClose();
  };

  Expenses.useGetTopUpRequestById(topUpRequest?.Id || '', {
    enabled: !!topUpRequest?.Id,
    onSuccess: data => dispatch(setTopUpOpenedInfo({ ...topUpRequest, ...data })),
  });

  const isCompleted =
    topUpRequest?.ProcessingStatus &&
    [
      EProcessingStatus.APPROVED,
      EProcessingStatus.APPROVED_AND_CHARGED,
      EProcessingStatus.CANCELED,
      EProcessingStatus.CANCELED_BY_EMPLOYEE,
      EProcessingStatus.CANCELED_BY_RECONCILATION,
      EProcessingStatus.DECLINED,
      EProcessingStatus.ERROR,
    ].includes(topUpRequest?.ProcessingStatus);

  const ProcessingSteps = () => {
    switch (processingFlow) {
      case ETopUpProcessingFlow.UNSET:
        return (
          <ProcessTopUp
            onTopUpClick={() => setProcessingFlow(ETopUpProcessingFlow.TOP_UP)}
            onRejectClick={() => setProcessingFlow(ETopUpProcessingFlow.REJECT)}
          />
        );

      case ETopUpProcessingFlow.TOP_UP:
        return <ApproveTopUpSteps onClose={handleClose} />;

      case ETopUpProcessingFlow.REJECT:
        return <RejectTopUpStep />;

      default:
        return (
          <ProcessTopUp
            onTopUpClick={() => setProcessingFlow(ETopUpProcessingFlow.TOP_UP)}
            onRejectClick={() => setProcessingFlow(ETopUpProcessingFlow.REJECT)}
          />
        );
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setProcessingFlow(ETopUpProcessingFlow.UNSET);
      dispatch(setTopUpOpenedInfo(null));
      dispatch(resetMoveMoneyForm());
    }
  }, [isOpen]);

  return (
    <Drawer onDimmerClick={onDimmerClick} isOpen={isOpen}>
      <div className="text-white">
        <div className="flex flex-row-reverse justify-between py-10">
          <Icon onClick={handleClose} name="cross" className="cursor-pointer" />

          {[ETopUpProcessingFlow.TOP_UP, ETopUpProcessingFlow.REJECT].includes(processingFlow) && (
            <Icon
              onClick={() => {
                setProcessingFlow(ETopUpProcessingFlow.UNSET);
                dispatch(resetMoveMoneyForm());
              }}
              name="arrow-left"
              className="cursor-pointer"
            />
          )}
        </div>

        {isCompleted ? <CompletedTopUp /> : <ProcessingSteps />}
      </div>
    </Drawer>
  );
};

export default TopUpRequestDrawer;
