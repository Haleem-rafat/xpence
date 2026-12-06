import React, { MouseEventHandler, useEffect } from 'react';
import { useLocalStorage, useAppSelector } from 'hooks';
import { Icon } from 'components/icon';
import { Illustration } from 'components/illustration';
import { H3, P } from 'components/typography';
import { Button } from 'components/button';
import { useDispatch } from 'react-redux';
import { resetCreateCardForm, selectCreateCardForm } from 'modules/cards/_store/cardsSlice';
import { useShowSnackbar } from 'components/snackBar';
import { useNavigate } from 'react-router-dom';
import { Skeleton, SkeletonType } from 'components';
import { EUserCardsPageTab } from 'modules/cards/userCardsPage';

interface CardCreatedStepProps {
  resetGlobalStepper: () => void;
  onClose: MouseEventHandler<SVGAElement>;
}

export const CardCreatedStep: React.FC<CardCreatedStepProps> = ({
  resetGlobalStepper,
  onClose,
}) => {
  const navigate = useNavigate();
  const [selectedCard] = useLocalStorage('selected-card');

  const dispatch = useDispatch();
  const cardForm = useAppSelector(selectCreateCardForm);
  const showSnackbar = useShowSnackbar();

  const renderDetails = () => {
    if (cardForm.loading) {
      return (
        <div className="flex flex-col items-center justify-center gap-4">
          <Skeleton height={275} width={300} dark shape={SkeletonType.BOX} />
          <Skeleton height={30} width={100} dark shape={SkeletonType.BOX} />
          <Skeleton height={15} width={400} dark shape={SkeletonType.BOX} />
          <Skeleton height={15} width={400} dark shape={SkeletonType.BOX} />
        </div>
      );
    }
    if (cardForm.error) {
      return (
        <>
          <div className="mb-8 flex flex-col items-center justify-center text-center">
            <Illustration name="Failure" />
            <H3>Something went wrong!</H3>
            <P className="mt-2">Something went wrong while creating your card, please try again.</P>
          </div>
        </>
      );
    }

    if (selectedCard === 'physical' && cardForm.success) {
      return (
        <>
          <div className="flex justify-center">
            <Illustration name="Expence cart Virtual" />
          </div>
          <div className="mb-8 flex flex-col items-center justify-center text-center">
            <H3>Success</H3>
            <P>Congrats! You&apos;ve got a new physical Xpence card.</P>
            <P>You&apos;ll see it in the app within 3 minutes.</P>
          </div>
        </>
      );
    }

    if (selectedCard === 'virtual' && cardForm.success) {
      return (
        <>
          <div className="flex justify-center">
            <Illustration name="Expence card Virtual" />
          </div>
          <div className="mb-8 flex flex-col items-center justify-center text-center">
            <H3>Virtual card created!</H3>
            <P>You have successfully created a new Virtual card to self.</P>
            <P>The card will be visible within 3 minutes</P>
          </div>
        </>
      );
    }
  };

  useEffect(() => {
    if (!!cardForm.error && !cardForm.loading) {
      showSnackbar({
        isShow: true,
        text:
          (cardForm.errorResponse as any)?.response?.data?.technicalMessage ||
          (cardForm.errorResponse as any)?.response?.data?.message ||
          (cardForm.errorResponse as any)?.message ||
          'Something went wrong',
        type: 'error',
      });
    }
  }, [cardForm.error, cardForm.errorResponse, cardForm.loading]);

  return (
    <div className="pt-8 text-white">
      <Icon name="cross" className="mb-8 ml-auto cursor-pointer" onClick={onClose} />

      {renderDetails()}
      {cardForm.loading ? (
        <div className="mt-8 flex flex-col items-center justify-center gap-6">
          <Skeleton height={65} width={500} dark shape={SkeletonType.BOX} />
          <Skeleton height={65} width={500} dark shape={SkeletonType.BOX} />
        </div>
      ) : (
        <>
          <Button
            size="large"
            variant="primary"
            fullWidth
            className="my-4"
            onClick={() => {
              dispatch(resetCreateCardForm());
              resetGlobalStepper();
            }}>
            Create another card
          </Button>
          <Button
            size="large"
            variant="secondary"
            fullWidth
            onClick={() => {
              navigate(`/cards/${cardForm.userId}`, {
                state: {
                  sectionKey: EUserCardsPageTab.CARD_CONTROLS,
                  cardId: cardForm.id,
                },
              });
            }}>
            Set Controls
          </Button>{' '}
        </>
      )}
    </div>
  );
};
