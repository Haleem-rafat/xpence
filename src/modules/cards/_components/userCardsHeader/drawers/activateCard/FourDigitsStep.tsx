import { useState, useEffect } from 'react';
import { AnimatedNumPad, Button, H2, P } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import {
  selectCardShown,
  selectAllUserCardsById,
  setCardShown,
} from 'modules/cards/_store/userCardsSlice';
import { cardStateMap, ECardState } from 'enums/cardStateEnums';
import { useShowSnackbar } from 'components/snackBar';
import { updateActivateCardForm } from 'modules/cards/_store/cardsSlice';
import { useParams } from 'react-router-dom';
import { isValidLastFourDigits } from 'utils/cardUtils';
import { useCoupledNumPad } from 'components/hooks';

const LAST_FOUR_DIGITS_START = 12;

interface FourDigitStepProps {
  onNextStep: () => void;
}

const DIGIT_LIMIT = 4;

const FourDigitStep: React.FC<FourDigitStepProps> = ({ onNextStep }) => {
  const { PinInputGroup, pinCode, AnimatedNumPadProps } = useCoupledNumPad({
    inputCount: DIGIT_LIMIT,
  });

  const { userId } = useParams();
  const showSnackbar = useShowSnackbar();

  // Component states
  const [lastFourDigits, setLastFourDigits] = useState<string>('');

  // Store options
  const dispatch = useAppDispatch();
  const shownCard = useAppSelector(selectCardShown);
  const allUserCards = useAppSelector(selectAllUserCardsById);

  const onApplyClick = () => {
    isValidLastFourDigits(lastFourDigits);
    let isCardFound = false;
    allUserCards.forEach(card => {
      if (
        card.CardNumber.slice(LAST_FOUR_DIGITS_START) === lastFourDigits &&
        cardStateMap[card.CardStatus] === ECardState.INACTIVE
      ) {
        isCardFound = true;
        if (shownCard !== card) dispatch(setCardShown(card));
        dispatch(
          updateActivateCardForm({
            cardId: card.Id,
            userId: userId,
          }),
        );
        onNextStep();
      }
    });
    !isCardFound &&
      showSnackbar({
        isShow: true,
        text: `The last 4 digits is invalid, we didn't recognize card with this last 4 digits.
      Please try again!`,
        type: 'error',
      });
  };

  useEffect(() => {
    if (pinCode.length > 3) setLastFourDigits(pinCode.join(''));
  }, [pinCode]);

  return (
    <div className="pt-8">
      <H2>Card Activation</H2>

      <P className="pt-2">
        Please confirm your card number. Enter the last 4-digits of your card number, as shown on
        the back of your card.
      </P>

      <div className="mx-auto mt-8 flex w-full justify-center space-x-5">
        <PinInputGroup />
      </div>
      <div className="dark my-8">
        <AnimatedNumPad {...AnimatedNumPadProps} />
      </div>
      <div className="mt-8">
        <Button
          variant="primary"
          size="large"
          disabled={!isValidLastFourDigits(lastFourDigits) || pinCode.length < DIGIT_LIMIT}
          onClick={onApplyClick}>
          Apply
        </Button>
      </div>
    </div>
  );
};

export default FourDigitStep;
