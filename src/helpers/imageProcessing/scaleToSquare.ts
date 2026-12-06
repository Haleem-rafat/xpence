export const scaleToSquare = (image: HTMLImageElement | HTMLCanvasElement) => {
  const imageAspectRatio = image.width / image.height;
  let scaledWidth = image.width;
  let scaledHeight = image.height * imageAspectRatio;

  if (imageAspectRatio > 1) {
    scaledWidth = image.width;
    scaledHeight = image.height * imageAspectRatio;
  } else {
    scaledWidth = image.width * imageAspectRatio;
    scaledHeight = image.height;
  }
  return [scaledWidth, scaledHeight];
};
