import { Avatar, AvatarProps } from 'components/avatar';
import { getImageSrc } from 'helpers/imageProcessing/getImageSrc';
import { useAppDispatch, useAppSelector, useIntersection } from 'hooks';
import { addThumbnail, selectThumbnails } from 'modules/app/_store/appSlice';
import { useEffect, useRef, useState } from 'react';

/**
 * Container:
 * - load and inject image files to the avatar
 * - delay call the api of image till needed
 */
interface AvatarContainerProp extends Omit<AvatarProps, 'src'> {
  imgURL: string;
  id: string;
  setNoSrc?: React.Dispatch<React.SetStateAction<boolean>>;
  [x: string]: any;
}

/** To optimize the image fetching:\
 * unify the "id" naming with form\
 * "`userId`-photo" for large photo\
 * or "`userId`" for thumbnails
 */
const AvatarContainer: React.FC<AvatarContainerProp> = ({ imgURL, id, setNoSrc, ...props }) => {
  const dispatch = useAppDispatch();
  const thumbnails = useAppSelector(selectThumbnails);
  const [src, setSrc] = useState<string | Blob | undefined>();
  const ref = useRef() as React.Ref<HTMLSpanElement>;
  const isVisible = useIntersection(ref, '100px');

  useEffect(() => {
    if (!!id && 'id' in thumbnails) {
      setSrc(thumbnails[id]);
    } else if (isVisible && imgURL) {
      getImageSrc(imgURL)
        .then(src => {
          setSrc(src);
          dispatch(addThumbnail({ [`${id}`]: src }));
        })
        .catch(err => {
          setSrc(undefined);
          dispatch(addThumbnail({ [`${id}`]: '' }));
          setNoSrc && setNoSrc(true);
        });
    }
  }, [isVisible, id]);

  useEffect(() => {
    return () => {
      if (src) URL.revokeObjectURL(src as string);
    };
  }, []);

  return (
    <span ref={ref}>
      <Avatar src={src as string} {...props} />
    </span>
  );
};

export default AvatarContainer;
