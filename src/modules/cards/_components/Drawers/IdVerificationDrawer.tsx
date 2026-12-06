import { Drawer, Icon } from 'components';
import { TEmployee } from 'modules/cards/_api/cards/cards.types';
import React from 'react';
import {
  PendingVerificationContent,
  RequestVerificationContent,
} from '../StatusVerificationContent';

interface IdVerificationDrawerProps {
  isDrawerOpen: boolean;
  isIdPending: boolean;
  member: TEmployee;
  closeDrawerHandler: () => void;
}

const IdVerificationDrawer = ({
  isDrawerOpen,
  isIdPending,
  member,
  closeDrawerHandler,
}: IdVerificationDrawerProps) => {
  return (
    <Drawer isOpen={isDrawerOpen} onDimmerClick={closeDrawerHandler}>
      <div className="dark flex h-fit w-full flex-col items-center justify-center gap-3">
        <div className="mt-8 mb-5 flex w-full flex-row justify-between">
          <Icon
            name="arrow-left"
            className="mr-auto cursor-pointer text-white hover:text-primary-purple-hover"
            onClick={closeDrawerHandler}
          />
        </div>
        {isIdPending ? (
          <PendingVerificationContent />
        ) : (
          <RequestVerificationContent member={member} />
        )}
      </div>
    </Drawer>
  );
};

export default IdVerificationDrawer;
