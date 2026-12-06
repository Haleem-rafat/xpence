import { PinInputGroup } from 'components/V2.0/DataInput/PinInputCode/PinInputCode';
import { useEffect, useRef, useState } from 'react';

/**
 * use example
 * <AnimatedNumPad {...AnimatedNumPadProps} />
 */

const useCoupledNumPad = ({
  inputCount,
  openNumPad = false,
  initialCode = '',
}: {
  inputCount: number;
  openNumPad?: boolean;
  initialCode?: string;
}) => {
  const keypadRef = useRef<HTMLDivElement>(null);

  const [showNumPad, setShowNumPad] = useState<boolean>(openNumPad);
  const [pinCode, setPinCode] = useState<(number | string)[]>(initialCode.split('').filter(Boolean));
  const [seenCode, setSeenCode] = useState<(number | string)[]>(
    initialCode.split('').filter(Boolean).map(() => '*'),
  );
  const [pinLimit, setPinLimit] = useState({
    isFull: initialCode.length >= inputCount,
    isEmpty: !initialCode,
  });

  const onKeyInputHandler = (e: React.MouseEvent, value: string | number) => {
    e.preventDefault();

    if (pinLimit.isFull) return;
    setPinCode(state => [...state, value]);
  };

  const onEraseHandler = (e: React.MouseEvent) => {
    e.preventDefault();

    if (pinLimit.isEmpty) return;
    setPinCode(state => state.slice(0, -1));
  };

  const clearPinCode = () => {
    setPinCode([]);
    setSeenCode([]);
    setPinLimit({ isFull: false, isEmpty: true });
  };

  /***********/
  const numPadProps = {
    onErasePress: onEraseHandler,
    onKeyPadPress: onKeyInputHandler,
    keysDisabled: pinLimit.isFull,
    eraseDisabled: pinLimit.isEmpty,
  };

  const motionProps = {
    ref: keypadRef,
  };

  /***********/
  useEffect(() => {
    if (!pinCode.length) {
      setPinLimit(state => ({ ...state, isEmpty: true }));
    } else if (pinCode.length > inputCount - 1) {
      setPinLimit(state => ({ ...state, isFull: true }));
    } else {
      setPinLimit({ isFull: false, isEmpty: false });
    }
  }, [pinCode.length]);

  useEffect(() => {
    if (showNumPad && keypadRef.current) {
      keypadRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [showNumPad]);

  useEffect(() => {
    setSeenCode(
      pinCode.map((item, idx, arr) => {
        if (idx === arr.length - 1) {
          return item;
        } else {
          return '*';
        }
      }),
    );

    const timer = setTimeout(() => {
      setSeenCode(pinCode.map(item => '*'));
    }, 1000);
    return () => clearTimeout(timer);
  }, [pinCode]);

  /* REFACTOR IS NEEDED */
  return {
    AnimatedNumPadProps: {
      showNumPad,
      numPadProps,
      motionProps,
    },
    numPadProps,
    motionProps,

    showNumPad,
    pinCode,
    clearPinCode,
    pinLimit,
    PinInputGroup: ({ hideBorder = false }: { hideBorder?: boolean }) => (
      <PinInputGroup
        count={inputCount}
        valueArr={seenCode}
        hideBorder={hideBorder}
        focusedAddedCondition={showNumPad}
        containerProps={{ onClick: () => setShowNumPad(true) }}
      />
    ),
  };
};

export default useCoupledNumPad;
