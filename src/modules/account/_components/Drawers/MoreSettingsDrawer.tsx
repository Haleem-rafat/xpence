import React, { useEffect, useState } from 'react';
import { Button, Drawer, H2, Icon, IconProps, P } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import {
  selectAccountOpenDrawer,
  selectAccountWallet,
  selectMoveMoneyForm,
  setAccountOpenDrawer,
  updateMoveMoneyForm,
} from 'modules/account/_store/accountSlice';
import { EAccountDrawers, EAddMoneyMethod } from 'modules/account/_store/accountSlice.types';

import MoveMoneyStepper, {
  EMoveMoneyStep,
} from 'modules/account/_components/MoveMoneyStepper/MoveMoneyStepper';
import { AccountAPI } from 'modules/account/_api';

interface ISettingsOption {
  key: string;
  title: string;
  icon: IconProps['name'];
  onClick: () => void;
}

enum EAccountSettingsView {
  OPTIONS = 'options',
  MOVE_MONEY_TO_CARD = 'moveMoneyToCard',
}

const MoreSettingsDrawer: React.FC = () => {
  const [view, setView] = useState(EAccountSettingsView.OPTIONS);

  const dispatch = useAppDispatch();
  const openDrawer = useAppSelector(selectAccountOpenDrawer);
  const isOpen = openDrawer === EAccountDrawers.MORE_SETTINGS;
  const moveMoneyForm = useAppSelector(selectMoveMoneyForm);
  const wallet = useAppSelector(selectAccountWallet);

  const {
    mutate: transferMoneyFromWallet,
    isLoading: isLoadingTransferFromWallet,
    isError: isErrorTransferFromWallet,
    data: transferResponse,
  } = AccountAPI.useTransferMoneyFromWallet({
    WalletId: moveMoneyForm.source?.Id || '',
    CardId: moveMoneyForm.target?.Id || '',
    Amount: moveMoneyForm.amount,
    CurrencyCode: moveMoneyForm.source?.CurrencyCode || '',
    Password: moveMoneyForm.password,
  });

  useEffect(() => {
    dispatch(
      updateMoveMoneyForm({
        loading: isLoadingTransferFromWallet,
        error: isErrorTransferFromWallet,
        success: !!transferResponse?.Status,
      }),
    );
  }, [dispatch, isLoadingTransferFromWallet, isErrorTransferFromWallet]);

  const options: ISettingsOption[] = [
    {
      key: 'move-money-to-cards',
      title: 'Move money to cards',
      icon: 'xpence-card',
      onClick: () => {
        dispatch(updateMoveMoneyForm({ addingMethod: EAddMoneyMethod.WALLET, source: wallet }));
        setView(EAccountSettingsView.MOVE_MONEY_TO_CARD);
      },
    },
  ];

  const handleClose = () => {
    dispatch(updateMoveMoneyForm({ target: null, amount: 0, success: false }));
    dispatch(setAccountOpenDrawer(EAccountSettingsView.OPTIONS));
    setView(EAccountSettingsView.OPTIONS);
  };

  return (
    <Drawer onDimmerClick={handleClose} isOpen={isOpen}>
      <div className="text-white">
        <div className="flex flex-row-reverse justify-between py-10">
          <Icon onClick={handleClose} name="cross" className="cursor-pointer" />
        </div>

        {/* Settings Options */}
        {view === EAccountSettingsView.OPTIONS && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <H2>More actions</H2>
              <P>
                Use your Xpence Wallet to instantly transfer money to your team cards or manage your
                top-up requests
              </P>
            </div>

            <div className="flex flex-col gap-2">
              {options.map(option => (
                <Button
                  key={option.key}
                  fullWidth
                  variant="primary"
                  startIcon={option.icon}
                  endIcon="arrow-right"
                  className="h-[72px]"
                  onClick={option.onClick}>
                  {option.title}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Move money to cards stepper */}
        {view === EAccountSettingsView.MOVE_MONEY_TO_CARD && (
          <MoveMoneyStepper
            canChange={{ source: false, target: true }}
            steps={[
              EMoveMoneyStep.PREVIEW,
              EMoveMoneyStep.CONFIRM_PASSWORD,
              EMoveMoneyStep.RESULTS,
            ]}
            onMoveMoney={transferMoneyFromWallet}
            onCloseStepper={handleClose}
            onBackClick={() => setView(EAccountSettingsView.OPTIONS)}
          />
        )}
      </div>
    </Drawer>
  );
};

export default MoreSettingsDrawer;
