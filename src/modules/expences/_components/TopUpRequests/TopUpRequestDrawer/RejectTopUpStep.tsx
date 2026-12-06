import React, { useState } from 'react';
import { ErrorSnackbar } from 'components/snackBar';
import { useAppSelector, useAppDispatch } from 'hooks';
import { Expenses } from 'modules/expences/_api';
import {
  selectTopUpOpenedInfo,
  setTopUpOpenedInfo,
  setTopUpRequests,
} from 'modules/expences/_store/expencesSlice';
import { getTopUpRequests } from 'modules/expences/_api/expencesApi';

import { RejectNoteStep } from './Steps';

const RejectTopUpStep: React.FC = () => {
  const [note, setNote] = useState('');

  const dispatch = useAppDispatch();
  const topUpRequest = useAppSelector(selectTopUpOpenedInfo);

  const { mutate: rejectRequest, isLoading } = Expenses.useRejectTopUpRequest(
    {
      requestId: topUpRequest?.Id || '',
      reason: note,
    },
    {
      async onSuccess(data) {
        dispatch(setTopUpOpenedInfo(data));
        const { data: allRequests } = await getTopUpRequests();
        dispatch(setTopUpRequests(allRequests));
      },
      onError(error: any) {
        ErrorSnackbar(error?.message);
      },
    },
  );

  return (
    <RejectNoteStep note={note} loading={isLoading} onSetNote={setNote} onReject={rejectRequest} />
  );
};

export default RejectTopUpStep;
