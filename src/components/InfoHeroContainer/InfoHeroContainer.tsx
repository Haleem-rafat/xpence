import classNames from 'classnames';
import AvatarContainer from 'components/AvatarContainer/AvatarContainer';
import { P } from 'components/typography';
import { useState } from 'react';
import ContentLoader from 'react-content-loader';
import classes from './InfoHeroContainer.module.css';

interface InfoHeroContainerP {
  imgURL: string;
  name?: string;
  avatarId?: string;
  children: React.ReactNode;
  updatePhotoHandler?: () => void;
}

const InfoHeroContainer = ({
  imgURL,
  name = '',
  avatarId = '',
  children,
  updatePhotoHandler,
}: InfoHeroContainerP) => {
  const [noSrc, setNoSrc] = useState(false);

  return (
    <div
      className={classNames(
        classes.container,
        'flex flex-row items-center gap-4',
        'p-4',
        'text-white',
      )}>
      <div className="group relative overflow-hidden rounded-full">
        <P
          bold
          className={classNames(
            'absolute inset-0 z-10 hidden cursor-pointer',
            'items-center justify-center whitespace-nowrap',
            'underline',
            'opacity-0 transition-opacity duration-300 group-hover:flex group-hover:opacity-100',
            { 'bg-primary-purple-active/50': !noSrc, 'bg-primary-purple-active': noSrc },
          )}>
          <span onClick={updatePhotoHandler}>Edit Photo</span>
        </P>
        <AvatarContainer
          setNoSrc={setNoSrc}
          imgURL={imgURL}
          id={avatarId}
          name={name}
          diameter="100px"
        />
      </div>
      {children}
    </div>
  );
};

export const InfoHeroContainerLoading = () => {
  return (
    <div
      className={classNames(
        classes.container,
        'flex flex-row items-center gap-4',
        'p-4',
        'text-white',
      )}>
      <ContentLoader
        speed={2}
        width="100%"
        height="100%"
        backgroundColor="#3700b3"
        foregroundColor="#4386fb">
        <circle cx="3rem" cy="3.5rem" r="3rem" />
        <rect x="8rem" y="2rem" rx="3" ry="3" width="15rem" height="1rem" />
        <rect x="8rem" y="4rem" rx="3" ry="3" width="10rem" height="1rem" />
      </ContentLoader>
    </div>
  );
};

export default InfoHeroContainer;
