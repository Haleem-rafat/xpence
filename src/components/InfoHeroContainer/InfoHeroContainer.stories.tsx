import { ComponentMeta } from '@storybook/react';
import { H3 } from 'components';
import AvatarContainer from 'components/AvatarContainer/AvatarContainer';

import InfoHeroContainer, { InfoHeroContainerLoading } from './InfoHeroContainer';

export default {
  title: 'Design System/Info Hero Card',
  component: InfoHeroContainer,
  subcomponents: { AvatarContainer },
} as ComponentMeta<typeof InfoHeroContainer>;

export const HeroCard = () => (
  <InfoHeroContainer imgURL="" name="Anynomus User">
    <div className="flex flex-row items-center gap-1 divide-x">
      <H3>User Name</H3>
      <H3>&nbsp;User Position</H3>
    </div>
  </InfoHeroContainer>
);

export const LoadingheroCard = () => <InfoHeroContainerLoading />;
