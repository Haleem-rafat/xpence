import { useEffect } from 'react';
import { Button, Card, CardSlider, H2, H3, P, StepProps, useCardSlider } from 'components';
import { useCurrentName } from 'hooks/useCurrentName';
import { ECardState, ECardType, EUICardType } from 'enums/cardStateEnums';

interface FirstSelfCardStepProps extends StepProps {
  setStepsBasedOnCard: (arg: EUICardType) => void;
}

const FirstSelfCardStep: React.FC<FirstSelfCardStepProps> = ({
  setStepsBasedOnCard,
  onNextStep,
}) => {
  const { active, ...sliderProps } = useCardSlider({ total: 2 });
  const userName = useCurrentName();
  useEffect(() => {
    if (active === 1 /* physcial card */) {
      setStepsBasedOnCard(EUICardType.PHYSICAL);
    } else {
      setStepsBasedOnCard(EUICardType.VIRTUAL);
    }
  }, [active]);

  return (
    <div className="mt-8">
      <H2>Issue a new card to {userName}</H2>
      <P>Choose which card do you prefer to create</P>
      <div className="mt-10 ml-28 text-secondary-space-blue ">
        <CardSlider
          items={[
            {
              component: () => (
                <Card
                  holderName={userName}
                  cardName="Card nickname"
                  cardNumber={'1234'}
                  size="medium"
                  cardState={ECardState.BASIC}
                  cardType={ECardType.PALSTIC}
                  viewEditPen={false}
                />
              ),
              key: 'first-card',
              value: 'card-id',
            },
            {
              component: () => (
                <Card
                  holderName={userName}
                  cardName="Card nickname"
                  cardNumber={'1234'}
                  size="medium"
                  cardState={ECardState.BASIC}
                  cardType={ECardType.VIRTUAL}
                  viewEditPen={false}
                />
              ),
              key: 'second-card',
              value: 'card-id',
            },
          ]}
          {...sliderProps}
          // eslint-disable-next-line @typescript-eslint/no-empty-function
          onClick={() => {}}
          showPage={true}
        />
      </div>

      <div className="my-8 text-center">
        {active === 0 && (
          <>
            <H3>Virtual card</H3>
            <P className="py-2">Get a virtual card -to {userName} can use it online only</P>
          </>
        )}

        {active === 1 && (
          <>
            <H3>Physical card</H3>
            <P className="py-2">Get a new Xpence card delivered</P>
          </>
        )}
      </div>

      <Button size="large" fullWidth variant="primary" onClick={onNextStep}>
        Apply
      </Button>
    </div>
  );
};
export default FirstSelfCardStep;
