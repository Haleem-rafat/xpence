import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from 'hooks';
import { Expenses } from 'modules/expences/_api';
import {
  selectTopUpOpenedInfo,
  setTopUpOpenedInfo,
  setTopUpRequests,
} from 'modules/expences/_store/expencesSlice';
import { getTopUpRequests } from 'modules/expences/_api/expencesApi';
import { ETransferType } from 'modules/cards/_api/topUpFromCard/topUpFromCard.types';
import { TTeamMemberCard } from 'modules/cards/_api/cards/cards.types';
import { ECardType } from 'enums/cardStateEnums';
import { Cards } from 'modules/cards/_api/cards';
import MoveMoneyStepper, {
  EMoveMoneyStep,
} from 'modules/account/_components/MoveMoneyStepper/MoveMoneyStepper';
import { selectMoveMoneyForm, updateMoveMoneyForm } from 'modules/account/_store/accountSlice';
import { EAddMoneyMethod } from 'modules/account/_store/accountSlice.types';
import { ChooseMethodStep } from '../../../../account/_components/MoveMoneyStepper/Steps';

interface ApproveTopUpStepsProps {
  onClose: () => void;
}

const ApproveTopUpSteps: React.FC<ApproveTopUpStepsProps> = ({ onClose }) => {
  const dispatch = useAppDispatch();
  const topUpRequest = useAppSelector(selectTopUpOpenedInfo);
  const moveMoneyForm = useAppSelector(selectMoveMoneyForm);
  const addingMethod = moveMoneyForm.addingMethod;

  const targetCard = {
    Id: topUpRequest?.TargetCardId,
    Balance: topUpRequest?.Balance,
    CurrencyCode: topUpRequest?.CurrencyCode,
    CardType: ECardType.PALSTIC,
    CardNumber: topUpRequest?.TargetCardLast4Digits,
    FullName: `${topUpRequest?.RequestedUserFirstName} ${topUpRequest?.RequestedUserLastName}`,
  };

  const { refetch: fetchCardLimit } = Cards.useGetTeamMemberCardLimit(
    targetCard.Id || '',
    topUpRequest?.UserId || '',
    {
      onSuccess({ data }) {
        dispatch(updateMoveMoneyForm({ targetLimit: data.OwnerCardLimitAmount }));
      },
      enabled: false,
    },
  );

  const {
    mutate: approveRequestByCard,
    isLoading: isLoadingFromCard,
    isError: isErrorFromCard,
  } = Expenses.useApproveTopUpRequestByCard(
    {
      RequestId: topUpRequest?.Id || '',
      SourceCardId: moveMoneyForm.source?.Id || '',
      TargetCardId: moveMoneyForm.target?.Id || '',
      Amount: moveMoneyForm.amount,
      TransferType: ETransferType.BY_COMPANY_OWNER,
      Password: moveMoneyForm.password,
    },
    {
      async onSuccess(data) {
        dispatch(setTopUpOpenedInfo(data));
        const { data: allRequests } = await getTopUpRequests();
        dispatch(setTopUpRequests(allRequests));
      },
    },
  );

  const {
    mutate: approveRequestByWallet,
    isLoading: isLoadingFromWallet,
    isError: isErrorFromWallet,
  } = Expenses.useApproveTopUpRequestByWallet(
    {
      RequestId: topUpRequest?.Id || '',
      WalletId: moveMoneyForm.source?.Id || '',
      TargetCardId: moveMoneyForm.target?.Id || '',
      Amount: moveMoneyForm.amount,
      TransferType: ETransferType.BY_COMPANY_OWNER,
      Password: moveMoneyForm.password,
    },
    {
      async onSuccess(data) {
        dispatch(setTopUpOpenedInfo(data));
        const { data: allRequests } = await getTopUpRequests();
        dispatch(setTopUpRequests(allRequests));
      },
    },
  );

  useEffect(() => {
    dispatch(
      updateMoveMoneyForm({
        target: targetCard as TTeamMemberCard,
        amount: topUpRequest?.Amount,
      }),
    );

    if (targetCard.Id) fetchCardLimit();
  }, []);

  useEffect(() => {
    dispatch(
      updateMoveMoneyForm({
        loading: isLoadingFromCard || isLoadingFromWallet,
        error: isErrorFromCard || isErrorFromWallet,
      }),
    );
  }, [isLoadingFromCard, isLoadingFromWallet, isErrorFromCard, isErrorFromWallet]);

  return (
    <>
      {/* No adding method selected */}
      {addingMethod === EAddMoneyMethod.NONE && (
        <ChooseMethodStep date={topUpRequest?.CreatedDate} />
      )}

      {/* Approve request by Wallet stepper */}
      {addingMethod === EAddMoneyMethod.WALLET && (
        <MoveMoneyStepper
          canChange={{ source: false, target: false }}
          date={topUpRequest?.CreatedDate}
          steps={[EMoveMoneyStep.PREVIEW, EMoveMoneyStep.CONFIRM_PASSWORD, EMoveMoneyStep.RESULTS]}
          activeStep={0}
          onBackClick={() => dispatch(updateMoveMoneyForm({ addingMethod: EAddMoneyMethod.NONE }))}
          onMoveMoney={approveRequestByWallet}
          onCloseStepper={onClose}
        />
      )}

      {/* Approve request by Card stepper */}
      {addingMethod === EAddMoneyMethod.CARD && (
        <MoveMoneyStepper
          canChange={{ source: true, target: false }}
          date={topUpRequest?.CreatedDate}
          steps={[EMoveMoneyStep.PREVIEW, EMoveMoneyStep.CONFIRM_PASSWORD, EMoveMoneyStep.RESULTS]}
          activeStep={0}
          onBackClick={() => dispatch(updateMoveMoneyForm({ addingMethod: EAddMoneyMethod.NONE }))}
          onMoveMoney={approveRequestByCard}
          onCloseStepper={onClose}
        />
      )}
    </>
  );
};

export default ApproveTopUpSteps;
