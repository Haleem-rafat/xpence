import { AnimatePresence, motion, usePresence } from 'framer-motion';
import NumPad from './NumPad';

interface AnimatedNumPadProps {
  showNumPad: boolean;
  motionProps: any;
  numPadProps: {
    onErasePress: (e: React.MouseEvent) => void;
    onKeyPadPress: (e: React.MouseEvent, value: string | number) => void;
    keysDisabled: boolean;
    eraseDisabled: boolean;
  };
}

const AnimatedNumPad = ({ showNumPad, motionProps, numPadProps }: AnimatedNumPadProps) => {
  const presence = usePresence();

  return (
    <AnimatePresence>
      {showNumPad && (
        <motion.div
          {...motionProps}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          custom={presence}
          className="flex items-center justify-center">
          <NumPad {...numPadProps} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnimatedNumPad;
