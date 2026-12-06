import { useState } from 'react';
import { useAppDispatch, useAppSelector } from 'hooks';
import { CardControl } from 'modules/cards/_api/cardControls';
import {
  TTransactionState,
  TCardControl,
  TUpdateTransactionBody,
} from 'modules/cards/_api/cardControls/cardsControls.types';
import {
  selectCardShown,
  selectCardsPermissions,
  setCardPermissions,
  setToggleLoading,
} from 'modules/cards/_store/userCardsSlice';
import SetControlsCard from 'components/setControlsCard';
import { ErrorSnackbar, SuccessSnackbar } from 'components/snackBar';

import { getPermissionsControlsByCardType } from 'modules/cards/_utils';
import { permissionControlLimits } from './transactionsControlLimitData';

export const TransactionsControlLimit: React.FC<{
  isGrayedOut: boolean;
}> = ({ isGrayedOut }) => {
  const dispatch = useAppDispatch();
  const cardShown = useAppSelector(selectCardShown);
  const cardPermissions = useAppSelector(selectCardsPermissions);
  const [transactionsLoading, setTransactionsLoading] = useState<{ [x: string]: boolean }>({});

  const updateCardPermissionDTO = (enable: boolean): TUpdateTransactionBody => {
    return {
      cardId: cardShown?.Id,
      data: {
        AllTransactionsAllowed: enable,
        CardControlPermissionType: 'ContactlessTransactions',
      },
    };
  };

  const { isLoading } = CardControl.useGetCardState(cardShown?.Id, {
    onSuccess(data) {
      dispatch(setCardPermissions(data));
    },
    onError(error: any) {
      ErrorSnackbar(error?.message);
    },
  });

  const { mutate: updateCardPermission, isLoading: loadingUpdatingCardPermission } =
    CardControl.useUpdateCardPermission({
      onSuccess({ data }) {
        dispatch(setCardPermissions(data));
        dispatch(setToggleLoading(false));

        // Disabling the PosTransaction will disable contactless operation, and vice versa
        if (!data.PosTransactionsAllowed && data.ContactlessTransactionsAllowed)
          updateCardPermission(updateCardPermissionDTO(false));
        if (data.PosTransactionsAllowed && !data.ContactlessTransactionsAllowed)
          updateCardPermission(updateCardPermissionDTO(true));

        if (!loadingUpdatingCardPermission) SuccessSnackbar('Permission updated successfully');
      },
      onError(error: any) {
        ErrorSnackbar(error?.message);
        dispatch(setToggleLoading(false));
      },
    });

  const handleChange = (data: TTransactionState) => {
    updateCardPermission({ cardId: cardShown?.Id, data });
  };

  if (isLoading) return <h2>Loading...</h2>;

  function getTransactionState(type: TCardControl) {
    return !!cardPermissions[type];
  }

  return (
    <div className="mb-11 h-full overflow-auto">
      {cardPermissions &&
        getPermissionsControlsByCardType(
          cardShown.CardType,
          permissionControlLimits(cardShown.CurrencyCode),
        ).map(permissionControl => (
          <SetControlsCard
            key={permissionControl.transactionName}
            icon={permissionControl.icon}
            title={permissionControl.title}
            readOnly={loadingUpdatingCardPermission}
            descriptionDisabled={permissionControl.descriptionDisabled}
            descriptionEnabled={permissionControl.descriptionEnabled}
            checked={getTransactionState(permissionControl.type)}
            isGrayedOut={isGrayedOut}
            isLoading={
              loadingUpdatingCardPermission &&
              transactionsLoading[permissionControl.transactionName]
            }
            onChange={() => {
              setTransactionsLoading({ [permissionControl.transactionName]: true });
              dispatch(setToggleLoading(true));
              handleChange({
                CardControlPermissionType: permissionControl.transactionName,
                AllTransactionsAllowed: !getTransactionState(permissionControl.type),
              });
            }}
          />
        ))}
    </div>
  );
};
