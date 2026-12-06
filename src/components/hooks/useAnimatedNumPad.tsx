import NumPad from 'components/NumPad/NumPad';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback } from 'react';
import useCoupledNumPad from './useCoupledNumPad';

/* NEED REFACTOR */

const useAnimatedNumPad = (length: number) => {
  const { PinInputGroup, motionProps, numPadProps, pinCode, showNumPad } = useCoupledNumPad({
    inputCount: length,
  });

  const AnimatedNumPad = useCallback(
    () => (
      <AnimatePresence>
        {showNumPad && (
          <motion.div {...motionProps} className="flex items-center justify-center">
            <NumPad {...numPadProps} />
          </motion.div>
        )}
      </AnimatePresence>
    ),
    [showNumPad, numPadProps.keysDisabled, numPadProps.eraseDisabled],
  );
  return {
    pinCode,
    PinInputGroup,
    AnimatedNumPad,
  };
};

export default useAnimatedNumPad;
