import { CardControl } from 'modules/cards/_api/cardControls';
import {
  TCardPermissionsState,
  TCategoryState,
  TXpenceCategory,
} from 'modules/cards/_api/cardControls/cardsControls.types';
import { ErrorSnackbar, SuccessSnackbar } from 'components/snackBar';
import SetControlsCard from 'components/setControlsCard';
import { useAppDispatch, useAppSelector } from 'hooks';
import { useState, useEffect } from 'react';
import {
  selectCardShown,
  selectCardState,
  setCardPermissions,
  setToggleLoading,
} from 'modules/cards/_store/userCardsSlice';

import { categories } from './categoriesControlLimitData';

export const CategoryControlLimit = () => {
  const dispatch = useAppDispatch();
  const cardShown = useAppSelector(selectCardShown);
  const cardState = useAppSelector(selectCardState);

  const [categoriesData, setCategoriesData] = useState<TCardPermissionsState>(
    {} as TCardPermissionsState,
  );
  const [categoriesLoading, setCategoriesLoading] = useState<{ [x: string]: boolean }>({});

  const { isLoading } = CardControl.useGetCardState(cardShown?.Id, {
    onSuccess(data) {
      setCategoriesData(data);
      dispatch(setCardPermissions(data));
    },
    onError(error: any) {
      ErrorSnackbar(error?.message);
    },
  });

  const { mutate: updateCategoryControl, isLoading: updating } = CardControl.useUpdateCategoryState(
    {
      onSuccess({ data }) {
        setCategoriesData(data);
        SuccessSnackbar('Category control updated successfully');
        dispatch(setToggleLoading(false));
        dispatch(setCardPermissions(data));
      },
      onError(error: any) {
        ErrorSnackbar(error?.message);
        dispatch(setToggleLoading(false));
      },
    },
  );

  const handleChange = (categoryControlState: TCategoryState) => {
    const category = {
      cardId: cardShown?.Id,
      data: categoryControlState,
    };
    updateCategoryControl(category);
  };

  useEffect(() => {
    if (cardState) setCategoriesData(cardState);
  }, [cardState]);

  if (isLoading) return <h2>Loading...</h2>;

  function getCategoryState(name: TXpenceCategory) {
    return !!categoriesData?.CategoriesAllowances?.find(
      (category: any) => category?.XpenceCc === name,
    )?.CategoryAllowed;
  }

  return (
    <div>
      {categoriesData &&
        categories.map(
          (category, index) =>
            category.editable && (
              <SetControlsCard
                key={index}
                icon={category.icon}
                title={category.title}
                readOnly={updating}
                isLoading={updating && categoriesLoading[category.title]}
                descriptionDisabled={category.descriptionDisabled}
                descriptionEnabled={category.descriptionEnabled}
                checked={getCategoryState(category.xpenceCCName)}
                onChange={() => {
                  setCategoriesLoading({ [category.title]: true });
                  dispatch(setToggleLoading(true));
                  handleChange({
                    Category: category.xpenceCCName,
                    AllTransactionsAllowed: !getCategoryState(category.xpenceCCName),
                  });
                }}
              />
            ),
        )}
    </div>
  );
};
