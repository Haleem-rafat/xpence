import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Button } from 'components/button';
import { Icon } from 'components/icon';
import { P } from 'components';
import React from 'react';

import {
  NotePopupProps,
  PopupProps,
  ReceiptPopupProps,
  SummaryPopupProps,
} from './popup-interface';

export const Popup: React.FC<PopupProps> = ({
  targetComponent,
  type,
  totalNumberOfReceipts,
  receiptImage,
  noteBody,
  summaryDate,
  totalSpend,
  totalCategory,
  totalSpender,
  totalMerchants,
  merchantLogo,
  buttonOnClick,
}) => {
  switch (type) {
    case 'note':
      return (
        <NotePopup
          targetComponent={targetComponent}
          noteBody={noteBody}
          buttonOnClick={buttonOnClick}
        />
      );
    case 'receipt':
      return (
        <ReceiptPopup
          targetComponent={targetComponent}
          buttonOnClick={buttonOnClick}
          receiptImage={receiptImage}
          totalNumberOfReceipts={totalNumberOfReceipts}
        />
      );
    case 'summary':
      return (
        <SummaryPopup
          targetComponent={targetComponent}
          summaryDate={summaryDate}
          totalSpend={totalSpend}
          totalCategory={totalCategory}
          totalSpender={totalSpender}
          totalMerchants={totalMerchants}
          merchantLogo={merchantLogo}
        />
      );
    default:
      return (
        <NotePopup
          targetComponent={targetComponent}
          noteBody={noteBody}
          buttonOnClick={buttonOnClick}
        />
      );
  }
};

const SummaryPopup: React.FC<SummaryPopupProps> = ({
  targetComponent,
  summaryDate,
  totalSpend,
  totalCategory,
  totalSpender,
  totalMerchants,
  merchantLogo,
}) => {
  return (
    <div className="relative inline-block text-left">
      <PopoverPrimitive.Root>
        <PopoverPrimitive.Trigger>{targetComponent}</PopoverPrimitive.Trigger>
        <PopoverPrimitive.Content
          side="right"
          align="center"
          sideOffset={14}
          className={`radix-side-top:animate-slide-up radix-side-bottom:animate-slide-down
            w-[271px] rounded-lg bg-white p-4
            text-secondary-space-blue shadow-[0_5px_20px_0px_rgba(159,166,191,0.2)]`}>
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <P semibold small>
                  {`${summaryDate} Summary`}
                </P>
              </div>
            </div>
            <div className="flex justify-between">
              <div className="flex-col">
                <P xsmall className="mt-3">
                  Total Spend
                </P>
                <P xsmall className="mt-2">
                  Total Category
                </P>
                <P xsmall className="mt-2">
                  Total Spender
                </P>
                <P xsmall className="mt-2">
                  Total Merchants
                </P>
              </div>
              <div className="flex-col text-right">
                <P xsmall medium className="mt-3">
                  {totalSpend}
                </P>
                <P xsmall medium className="mt-2">
                  {totalCategory}
                </P>
                <P xsmall medium className="mt-2">
                  {totalSpender}
                </P>
                <div className="mt-2 flex items-center justify-end">
                  <img className="mr-1 h-4 w-4 rounded-full" src={merchantLogo} alt="logo" />
                  <P xsmall medium>
                    {totalMerchants}
                  </P>
                </div>
              </div>
            </div>
          </>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Root>
    </div>
  );
};

const ReceiptPopup: React.FC<ReceiptPopupProps> = ({
  targetComponent,
  totalNumberOfReceipts,
  receiptImage,
  buttonOnClick,
}) => {
  return (
    <div className="relative inline-block text-left">
      <PopoverPrimitive.Root>
        <PopoverPrimitive.Trigger>{targetComponent}</PopoverPrimitive.Trigger>
        <PopoverPrimitive.Content
          side="right"
          align="center"
          sideOffset={0}
          className={`radix-side-top:animate-slide-up radix-side-bottom:animate-slide-down
            w-[272px] rounded-lg bg-white p-6
          text-secondary-space-blue shadow-[0_5px_20px_0px_rgba(159,166,191,0.2)]`}>
          <PopoverPrimitive.Arrow width={19} height={19} className="fill-current text-white" />
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Icon name="attach" className="text-secondary-space-blue" />
                <P semibold>Attached receipt</P>
              </div>
              <div className="flex items-center">
                <P small semibold className="text-primary-purple">
                  1
                </P>
                <P small semibold>
                  /{totalNumberOfReceipts}
                </P>
              </div>
            </div>
            <img
              src={receiptImage}
              alt="receiptImage"
              className="mx-auto mt-6 h-[237px] rounded-sm"
            />
            <div className="flex items-center justify-between">
              <div></div>
              <Button
                endIcon="arrow-right"
                size="small"
                variant="primary"
                className="mt-7 justify-center text-sm font-bold"
                onClick={buttonOnClick}>
                View All
              </Button>
            </div>
          </>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Root>
    </div>
  );
};
const NotePopup: React.FC<NotePopupProps> = ({ targetComponent, noteBody, buttonOnClick }) => {
  return (
    <div className="relative inline-block text-left">
      <PopoverPrimitive.Root>
        <PopoverPrimitive.Trigger>{targetComponent}</PopoverPrimitive.Trigger>
        <PopoverPrimitive.Content
          side="right"
          align="center"
          sideOffset={0}
          className={`radix-side-top:animate-slide-up radix-side-bottom:animate-slide-down
            w-[409px] rounded-lg bg-white p-6
            text-secondary-space-blue shadow-[0_5px_20px_0px_rgba(159,166,191,0.2)]`}>
          <PopoverPrimitive.Arrow width={19} height={19} className="fill-current text-white" />
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Icon name="add-note" className="text-secondary-space-blue" />
                <P semibold>Note</P>
              </div>
            </div>
            <P className="mt-4 font-normal">{noteBody}</P>
            <div className="flex items-center justify-between">
              <div></div>
              <Button
                endIcon="arrow-right"
                size="small"
                variant="primary"
                className="mt-7 justify-center text-sm font-bold"
                onClick={buttonOnClick}>
                Edit Note
              </Button>
            </div>
          </>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Root>
    </div>
  );
};
