import classNames from 'classnames';
import { AnimatePresence, motion } from 'framer-motion';
import { wrap } from 'popmotion';
import { useState } from 'react';

import { Icon } from '../icon';

import { swipePower, SWIPE_CONFIDENCE_THRESHOLD, variants } from './cardSliderConfig';
import { SliderItemInterface } from './cardSliderItemInterface';
import SliderButton from './SliderButton';
import { useCardSlider } from './useSlider';

interface CardSliderProps {
  page: number;
  direction: number;
  paginate: (direction: number) => number;
  setActive: React.Dispatch<React.SetStateAction<number>>;
  items: SliderItemInterface[];
  onClick: (page: number) => void;
  onChange?: (page: number) => void;
  showPage: boolean;
}

const CardSlider: React.FC<CardSliderProps> = ({
  page,
  direction,
  paginate,
  items,
  setActive,
  onClick,
  onChange,
  showPage,
}) => {
  const imageIndex = (page: number) => {
    const result = wrap(0, items.length, page);
    setActive(result);

    return result;
  };
  const indexes = items.length > 1 ? [0, 1] : [0];

  return (
    <div>
      <div className="relative h-[315px] w-fit pl-[30px] pr-4">
        <AnimatePresence initial={false} custom={{ direction, page }}>
          {/* This array is the number of items to show behind the active item */}
          <SliderButton
            key="left-arrow"
            onClick={() => {
              onClick(paginate(-1));
            }}
            className={`absolute top-[145px] left-[15px] z-10 h-7 w-7 !p-1 opacity-70`}>
            <Icon name="arrow-left" className="text-current" />
          </SliderButton>
          {indexes?.map(index => {
            const item = items[imageIndex(page + index)];
            return (
              <motion.div
                key={page + index}
                className={classNames('absolute h-auto w-auto cursor-grab rounded-3xl', {
                  'shadow-[-1px_1px_10px_5px_rgba(0,0,0,0.3)]': !index,
                })}
                layout
                drag={index === 0 && 'x'}
                dragConstraints={{ right: 0, top: 0, left: 0, bottom: 0 }}
                dragElastic={0.5}
                custom={{ direction, i: index, page }}
                variants={variants(items.length)}
                initial="enter"
                animate="center"
                transition={{
                  x: { type: 'tween' },
                  scale: { type: 'tween', elapsed: 0.1 },
                  zIndex: { delay: direction > 0 ? 0.15 : 0 },
                }}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -SWIPE_CONFIDENCE_THRESHOLD || offset.x < -730) {
                    onClick(paginate(-1));
                  } else if (swipe > SWIPE_CONFIDENCE_THRESHOLD || offset.x > 730) {
                    onClick(paginate(1));
                  }
                }}>
                {item?.component(index === 1)}
              </motion.div>
            );
          })}

          <SliderButton
            key="right-arrow"
            onClick={() => {
              onClick(paginate(1));
            }}
            className={`absolute 
              top-[145px] left-[225px]
              z-10 h-7 w-7 !p-1`}>
            <Icon name="arrow-right" className="text-current" />
          </SliderButton>
        </AnimatePresence>
      </div>
      {/* <div className="pt-[19.6rem]"></div> */}
    </div>
  );
};

export { useCardSlider, CardSlider };
