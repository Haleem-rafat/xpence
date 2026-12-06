import { useAppDispatch, useAppSelector } from 'hooks';
import { TopUpFromCardAPI } from 'modules/cards/_api/topUpFromCard';
import { ETransferType } from 'modules/cards/_api/topUpFromCard/topUpFromCard.types';
import {
  increaseCardBalanceById,
  selectCardShown,
  selectShownCardLimit,
} from 'modules/cards/_store/userCardsSlice';
import React, { useEffect, useState } from 'react';

import { AccountAPI } from 'modules/account/_api';
import MoveMoneyStepper, {
  EMoveMoneyStep,
} from 'modules/account/_components/MoveMoneyStepper/MoveMoneyStepper';
import { selectMoveMoneyForm, updateMoveMoneyForm } from 'modules/account/_store/accountSlice';
import { EAddMoneyMethod } from 'modules/account/_store/accountSlice.types';
import { ChooseMethodStep } from '../../../../account/_components/MoveMoneyStepper/Steps';

interface AddMoneyStepsProps {
  onClose: () => void;
}

const AddMoneySteps: React.FC<AddMoneyStepsProps> = ({ onClose }) => {
  const dispatch = useAppDispatch();
  const moveMoneyForm = useAppSelector(selectMoveMoneyForm);
  const shownCard = useAppSelector(selectCardShown);
  const shownCardLimit = useAppSelector(selectShownCardLimit).OwnerCardLimitAmount;

  const [isTargetChangable, setTargetChangable] = useState(false);

  const addingMethod = moveMoneyForm.addingMethod;

  const {
    mutate: transferMoneyFromWallet,
    isLoading: isLoadingFromWallet,
    isError: isErrorFromWallet,
  } = AccountAPI.useTransferMoneyFromWallet(
    {
      WalletId: moveMoneyForm.source?.Id || '',
      CardId: moveMoneyForm.target?.Id || '',
      Amount: moveMoneyForm.amount,
      CurrencyCode: moveMoneyForm.source?.CurrencyCode || '',
      Password: moveMoneyForm.password,
    },
    {
      onSuccess() {
        dispatch(
          increaseCardBalanceById({
            id: moveMoneyForm.target?.Id || '',
            amount: moveMoneyForm.amount,
          }),
        );
        setTargetChangable(true);
      },
    },
  );

  const {
    mutate: transferFromCardToCard,
    isLoading: isLoadingFromCardToCard,
    isError: isErrorFromCardToCard,
  } = TopUpFromCardAPI.useTransferFromCardToCard(
    {
      SourceCardId: moveMoneyForm.source?.Id || '',
      TargetCardId: moveMoneyForm.target?.Id || '',
      Amount: moveMoneyForm.amount,
      TransferType: ETransferType.BY_COMPANY_OWNER,
      Password: moveMoneyForm.password,
    },
    {
      onSuccess() {
        dispatch(
          increaseCardBalanceById({
            id: moveMoneyForm.target?.Id || '',
            amount: moveMoneyForm.amount,
          }),
        );
      },
    },
  );

  useEffect(() => {
    dispatch(
      updateMoveMoneyForm({
        loading: isLoadingFromCardToCard || isLoadingFromWallet,
        error: isErrorFromCardToCard || isErrorFromWallet,
      }),
    );
  }, [isLoadingFromCardToCard, isLoadingFromWallet, isErrorFromCardToCard, isErrorFromWallet]);

  useEffect(() => {
    dispatch(
      updateMoveMoneyForm({
        target: shownCard,
        targetLimit: shownCardLimit,
      }),
    );
  }, [shownCard?.Id, shownCardLimit]);

  return (
    <>
      {/* No adding method selected */}
      {addingMethod === EAddMoneyMethod.NONE && <ChooseMethodStep date={new Date()} />}

      {/* Move money from Wallet to Card stepper */}
      {addingMethod === EAddMoneyMethod.WALLET && (
        <MoveMoneyStepper
          canChange={{ source: false, target: isTargetChangable }}
          steps={[EMoveMoneyStep.PREVIEW, EMoveMoneyStep.CONFIRM_PASSWORD, EMoveMoneyStep.RESULTS]}
          activeStep={0}
          onMoveMoney={transferMoneyFromWallet}
          onBackClick={() => dispatch(updateMoveMoneyForm({ addingMethod: EAddMoneyMethod.NONE }))}
          onCloseStepper={onClose}
        />
      )}

      {/* Move monet from Card to Card stepper */}
      {addingMethod === EAddMoneyMethod.CARD && (
        <MoveMoneyStepper
          canChange={{ source: true, target: false }}
          steps={[EMoveMoneyStep.PREVIEW, EMoveMoneyStep.CONFIRM_PASSWORD, EMoveMoneyStep.RESULTS]}
          activeStep={0}
          onMoveMoney={transferFromCardToCard}
          onBackClick={() => dispatch(updateMoveMoneyForm({ addingMethod: EAddMoneyMethod.NONE }))}
          onCloseStepper={onClose}
        />
      )}
    </>
  );
};

export default AddMoneySteps;
