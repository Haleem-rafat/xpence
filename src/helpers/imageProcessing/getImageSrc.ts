import { api } from 'api';

export const getImageSrc = async (img: string, onImageLoad?: HTMLImageElement['onload']) =>
  api.get(img, { responseType: 'blob' }).then(({ data }) => {
    const image = new Image();
    image.src = URL.createObjectURL(data);
    if (onImageLoad) image.onload = onImageLoad;
    return image.src;
  });
