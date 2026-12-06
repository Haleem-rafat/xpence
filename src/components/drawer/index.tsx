import classNames from 'classnames';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { createPortal } from 'react-dom';
import './index.css';

export interface DrawerProps {
  isOpen: boolean;
  onDimmerClick?: React.MouseEventHandler<HTMLDivElement>;
  children: JSX.Element | string;
}

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onDimmerClick, children }) => {
  const content = (
    <>
      {isOpen && (
        <div
          className="fixed top-0 right-0 z-40 h-screen w-full bg-black opacity-30 tablet:w-screen"
          onClick={onDimmerClick}></div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={classNames(
              'drawer fixed top-0 bottom-0 z-50 min-h-screen py-2 px-10',
              'transform overflow-x-hidden overflow-y-scroll overscroll-y-contain',
              '-right-[580px] w-[580px]',
              'rounded-tl-md rounded-bl-md bg-secondary-space-blue',
              'max-tablet:max-w-full max-tablet:overflow-x-auto max-tablet:rounded-none',
            )}
            initial={{ x: '10px' }}
            animate={{ x: '-580px' }}
            exit={{ x: '580px' }}
            transition={{ type: 'tween', easings: ['easeIn', 'easeOut'] }}>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  return createPortal(content, document.body);
};
