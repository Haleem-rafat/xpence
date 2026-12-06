import { Button, Icon, P } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { selectAccountWallet, updateMoveMoneyForm } from 'modules/account/_store/accountSlice';

import { EAddMoneyMethod } from 'modules/account/_store/accountSlice.types';
import moment from 'moment';

interface ChooseMethodStepProps {
  date: any;
  onNextStep?: () => void;
}

const ChooseMethodStep: React.FC<ChooseMethodStepProps> = ({ date, onNextStep }) => {
  const dispatch = useAppDispatch();
  const wallet = useAppSelector(selectAccountWallet);

  const handleMethodChange = (method: EAddMoneyMethod) => {
    const source = method === EAddMoneyMethod.WALLET ? wallet : null;
    dispatch(updateMoveMoneyForm({ addingMethod: method, source }));
    onNextStep && onNextStep();
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <P semibold className="text-[1.5rem]">
          Top-up request
        </P>
        <P>{moment(date).format('DD MMMM YYYY, HH:MM')}</P>
      </div>

      <div className="flex w-full flex-col justify-center gap-8">
        <Button
          fullWidth
          variant="primary"
          className="flex h-[126px] flex-col justify-center gap-2 border-[1px] border-white border-opacity-20"
          onClick={() => handleMethodChange(EAddMoneyMethod.WALLET)}>
          <div className="flex flex-col gap-2">
            <Icon name="wallet" className="self-center" />
            <div className="underline">Top-up from wallet</div>
          </div>
        </Button>

        <Button
          fullWidth
          variant="primary"
          className="flex h-[126px] flex-col justify-center gap-2 border-[1px] border-white border-opacity-20"
          onClick={() => handleMethodChange(EAddMoneyMethod.CARD)}>
          <div className="flex flex-col gap-2">
            <Icon name="xpence-card" className="self-center" />
            <div className="underline">Add money from your Xpence card</div>
          </div>
        </Button>
      </div>
    </div>
  );
};

export default ChooseMethodStep;
