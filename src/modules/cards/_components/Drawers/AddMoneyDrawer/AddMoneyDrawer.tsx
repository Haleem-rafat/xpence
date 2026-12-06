import { Drawer, Icon } from 'components';
import { useAppDispatch } from 'hooks';
import { resetMoveMoneyForm } from 'modules/account/_store/accountSlice';
import AddMoneySteps from './AddMoneySteps';

interface AddMoneyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onDimmerClick: React.MouseEventHandler<HTMLDivElement> | undefined;
}

const AddMoneyDrawer: React.FC<AddMoneyDrawerProps> = ({ isOpen, onClose, onDimmerClick }) => {
  const dispatch = useAppDispatch();

  const handleClose = () => {
    dispatch(resetMoveMoneyForm());
    onClose();
  };

  const handleDimmerClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    dispatch(resetMoveMoneyForm());
    onDimmerClick && onDimmerClick(event);
  };

  return (
    <Drawer onDimmerClick={handleDimmerClick} isOpen={isOpen}>
      <div className="text-white">
        <div className="flex flex-row-reverse justify-between py-10">
          <Icon onClick={handleClose} name="cross" className="cursor-pointer" />
        </div>

        <AddMoneySteps onClose={handleClose} />
      </div>
    </Drawer>
  );
};

export default AddMoneyDrawer;
