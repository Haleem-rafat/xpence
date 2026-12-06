import { ECountryCode } from 'constants/countries';
import { useState } from 'react';
import { useAppDispatch, useAppSelector, useMediaQuery } from 'hooks';
import { Button, Drawer, H2, H3, Icon, IconProps, Illustration, P } from 'components';

import { SuccessSnackbar } from 'components/snackBar';
import {
  selectAccountOpenDrawer,
  selectBusinessInfo,
  setAccountOpenDrawer,
  selectAccountWallet,
} from 'modules/account/_store/accountSlice';
import { EAccountDrawers } from 'modules/account/_store/accountSlice.types';

// This will be stored in the config file we will be storing
const XpenceBankDetails = {
  [ECountryCode.UAE]: {
    AccountName: 'NYMCARD PAYMENT SERVICES L.L.C',
    BankName: 'Mashreq Bank',
    IBAN: 'AE880330000019100939132',
    AccountNumber: '0191-00939-132',
    SwiftCode: 'BOMLAEAD',
    BranchAddress: 'BURJUMAN BRANCH [003]',
  },
  [ECountryCode.BAHRAIN]: {
    AccountName: 'XPENCE BAHRAIN LTD W.L.L',
    BankName: 'AHLI UNITED BANK',
    IBAN: 'BH74AUBB00016306122001',
    AccountNumber: '0016-306122-001',
    SwiftCode: 'AUBBBHBM',
    BranchAddress: 'Al Seef District 428 Building 2495, Road 2832 2424-AL SEEF DISTRICT 428',
  },
};

interface ISettingsOption {
  key: string;
  title: string;
  icon: IconProps['name'];
  onClick: () => void;
}

interface BankDetailsInfo {
  title: string;
  value: string;
  message: string;
}

enum EMoneyToWalletView {
  OPTIONS = 'options',
  BY_BANK = 'topUpByBank',
  SUCCESS_TOPUP = 'successTopUp',
}

const MoneyToWalletDrawer: React.FC = () => {
  const dispatch = useAppDispatch();
  const openDrawer = useAppSelector(selectAccountOpenDrawer);
  const businessInfo = useAppSelector(selectBusinessInfo);
  const wallet = useAppSelector(selectAccountWallet);
  const isOpen = openDrawer === EAccountDrawers.MONEY_TO_WALLET;

  const ACCOUNT_COUNTRY = businessInfo.country;
  const [view, setView] = useState<EMoneyToWalletView>(EMoneyToWalletView.OPTIONS);

  const options: ISettingsOption[] = [
    {
      key: 'add-money-by-bank',
      title: 'Top-up by bank',
      icon: 'bank',
      onClick: () => {
        setView(EMoneyToWalletView.BY_BANK);
      },
    },
  ];

  const AccountInfoPiece: React.FC<BankDetailsInfo> = ({ title, value, message }) => (
    <>
      <P className="mt-2 font-normal">{title}</P>
      <div className="flex items-center justify-between">
        <P className="w-[75%]">{value}</P>
        <div className="tooltip" data-tip="Copy">
          <Icon
            name="bills"
            className="cursor-pointer text-white"
            onClick={() => {
              navigator.clipboard.writeText(value);
              SuccessSnackbar(message);
            }}
          />
        </div>
      </div>
    </>
  );

  const bankDetails: BankDetailsInfo[] = [
    {
      title: 'Account name',
      value: XpenceBankDetails[ACCOUNT_COUNTRY].AccountName,
      message: 'Account name copied',
    },
    {
      title: 'Bank name',
      value: XpenceBankDetails[ACCOUNT_COUNTRY].BankName,
      message: 'Bank name copied',
    },
    {
      title: 'IBAN',
      value: XpenceBankDetails[ACCOUNT_COUNTRY].IBAN,
      message: 'IBAN copied',
    },
    {
      title: 'Account number',
      value: XpenceBankDetails[ACCOUNT_COUNTRY].AccountNumber,
      message: 'Account number copied',
    },
    {
      title: 'SWIFT code',
      value: XpenceBankDetails[ACCOUNT_COUNTRY].SwiftCode,
      message: 'SWIFT code copied',
    },
    {
      title: 'Branch address',
      value: XpenceBankDetails[ACCOUNT_COUNTRY].BranchAddress,
      message: 'Branch address copied',
    },
  ];

  const handleClose = () => {
    dispatch(setAccountOpenDrawer(EAccountDrawers.NONE));
    setView(EMoneyToWalletView.OPTIONS);
  };

  return (
    <Drawer onDimmerClick={handleClose} isOpen={isOpen}>
      <div className="text-white">
        <div className="flex flex-row-reverse justify-between py-10">
          <Icon onClick={handleClose} name="cross" className="cursor-pointer" />
        </div>

        {view === EMoneyToWalletView.OPTIONS && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <H2>Add money to wallet</H2>
              <P>Top-up your Wallet by selecting your preferred method from below</P>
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

        {view === EMoneyToWalletView.BY_BANK && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <H2>How to complete your top-up</H2>
              <P>
                To top-up your Xpence wallet via bank transfer, you will need to initiate the
                payment from your bank account
              </P>
            </div>

            <div className="w-full rounded-[8px] border-[2px] border-white/40 p-6">
              <H2 className="font-semibold">Step 1</H2>
              <H3 className="mt-4">Log into your bank account</H3>
              <P className="mt-[6px] text-secondary-blue">
                Account should belong to {businessInfo.businessName}
              </P>
            </div>

            <div className="w-full rounded-[8px] border-[2px] border-white/40 p-6">
              <H2 bold>Step 2</H2>
              <H3 className="mt-4 font-semibold">Transfer to Xpence account</H3>

              {bankDetails.map(bankDetail => (
                <AccountInfoPiece
                  key={bankDetail.title}
                  title={bankDetail.title}
                  value={bankDetail.value}
                  message={bankDetail.message}
                />
              ))}

              <P className="mt-2 text-secondary-blue">
                Account should belong to {businessInfo.businessName}
              </P>
            </div>

            <div className="w-full rounded-[8px] border-[2px] border-white/40 p-6">
              <H2 className="font-semibold">Step 3</H2>
              <H3 className="mt-4">Add a transfer reference</H3>

              <P className="mt-2 font-normal">Transfer reference</P>
              <div className="flex items-center justify-between">
                <P>
                  {wallet?.Id} {businessInfo.businessName} XP
                </P>
                <Icon
                  name="bills"
                  className="cursor-pointer text-white"
                  onClick={() => {
                    navigator.clipboard.writeText(`${wallet?.Id} ${businessInfo.businessName} XP`);
                    SuccessSnackbar('Transfer reference copied');
                  }}
                />
              </div>
            </div>
            <Button
              fullWidth
              size="large"
              variant="primary"
              className="mb-10 mt-8"
              onClick={() => setView(EMoneyToWalletView.SUCCESS_TOPUP)}>
              Done
            </Button>
          </div>
        )}

        {view === EMoneyToWalletView.SUCCESS_TOPUP && (
          <div className="flex w-full flex-col items-center justify-center">
            <Illustration name="Success" />

            <div className="flex w-full flex-col items-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <H3>Top-up request will be processed</H3>
                <P className="max-w-md text-center">
                  The updated balance will be reflected shortly.
                  <br />
                  We will start processing your top-up request once we receive your transaction,
                </P>
              </div>
              <div className="flex w-full flex-col items-center gap-4">
                <Button
                  size="large"
                  variant="primary"
                  onClick={() => setView(EMoneyToWalletView.OPTIONS)}
                  fullWidth>
                  Top-up again
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
};

export default MoneyToWalletDrawer;
