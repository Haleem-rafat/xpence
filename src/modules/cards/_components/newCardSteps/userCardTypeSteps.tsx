import { UICardTypeMap } from 'constants/cardType';

import { EUICardType } from 'enums/cardStateEnums';
import { updateCreateCardForm } from 'modules/cards/_store/cardsSlice';

import { CardAddressStep } from './cardAddressStep';
import { CardNicknameStep } from './cardNicknameStep';
import { ConfirmPasswordStep } from './confirmPasswordStep';

export const userCardTypeSteps = (
  type: EUICardType,
  userName: string,
  onNextStep: () => void,
  onCreateCard: (password: string) => void,
) => {
  const cardType = UICardTypeMap[type];

  const stepsArr = [
    <CardNicknameStep key={'step-nickname'} cardType={cardType} onNextStep={onNextStep} />,
    <CardAddressStep key={'step-address'} onNextStep={onNextStep} />,
    <ConfirmPasswordStep
      key="step-password"
      title={`Please confirm that it's you, for creating ${type} card ${userName}.`}
      message="Please enter your password"
      actionCreator={updateCreateCardForm}
      onNextStep={password => {
        onNextStep();
        setTimeout(() => onCreateCard(password), 0);
      }}
    />,
  ];

  //if it is virtual then remove the 2nd step
  if (cardType === UICardTypeMap.virtual) stepsArr.splice(1, 1);

  return stepsArr;
};
