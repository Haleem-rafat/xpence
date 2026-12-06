import { Button, H2, Illustration, P } from 'components';
import { ErrorSnackbar, SuccessSnackbar } from 'components/snackBar';
import { useAppDispatch, useAppSelector } from 'hooks';
import { CardControl } from 'modules/cards/_api/cardControls';
import {
  selectCardShown,
  selectShownCardLimit,
  setCardPermissions,
  setShownCardLimit,
} from 'modules/cards/_store/userCardsSlice';
import React, { FC } from 'react';

interface RestoreCardSettingsProps {
  onClose: () => void;
  setIsRestoringCard: (value: React.SetStateAction<boolean>) => void;
}

const RestoreCardSettings: FC<RestoreCardSettingsProps> = ({ onClose, setIsRestoringCard }) => {
  const cardShown = useAppSelector(selectCardShown);
  const cardLimit = useAppSelector(selectShownCardLimit);
  const dispatch = useAppDispatch();

  const { mutate, isLoading: updating } = CardControl.useUpdateCardState({
    onSuccess({ data }) {
      SuccessSnackbar('Card settings has been restored');
      onClose();
      setIsRestoringCard(false);
      dispatch(setCardPermissions(data));
      dispatch(setShownCardLimit({ ...cardLimit, OwnerCardLimitAmount: data.CardLimitAmount }));
    },
    onError(error: any) {
      ErrorSnackbar(error?.message);
    },
  });

  const handleChange = (cardId: string) => mutate(cardId);

  return (
    <>
      <H2 className="mt-7">Restore card settings</H2>
      <P className="mt-2">This will reset you card control and limits to default values</P>
      <div className="mt-16 mb-6 flex justify-center">
        <Illustration name="Restore Settings" />
      </div>
      <Button
        size="large"
        variant="primary"
        fullWidth
        disabled={updating}
        onClick={() => {
          handleChange(cardShown?.Id);
        }}>
        Restore original settings
      </Button>
    </>
  );
};

export default RestoreCardSettings;
