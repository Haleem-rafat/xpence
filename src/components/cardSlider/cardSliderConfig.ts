const FLY_MOVE = 150;

export const variants = (length: number) => ({
  enter: ({ direction }: { direction: number }) => {
    return {
      x: direction > 0 ? 3 * 60 - 3 : FLY_MOVE,
      scale: direction > 0 ? 0.8 : 0.9,
    };
  },
  center: ({ i }: { i: number }) => ({
    zIndex: length - i,
    x: -i * 50 - i * -Math.pow(3, 2),
    scale: 1 - 0.1 * i,
  }),
  exit: ({ direction, i }: { direction: number; i: number }) => {
    return {
      zIndex: length - i,
      x: -direction < 0 ? 3 * 60 - 3 * -Math.pow(2, 2) : FLY_MOVE,
      scale: direction < 0 ? 1 - 0.3 : 1,
      opacity: direction > 0 ? 0 : 1,
    };
  },
});

export const SWIPE_CONFIDENCE_THRESHOLD = 10000;

export const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};
