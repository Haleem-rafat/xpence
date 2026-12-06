import { useEffect, useRef, useState } from 'react';

interface FillHeightContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Wrapper `div` that fills the remaining height and "limited" to it
 */

const FillHeightContainer: React.FC<FillHeightContainerProps> = ({ children, ...rest }) => {
  const [height, setHeight] = useState(window.innerHeight);
  const [distance, setDistance] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setHeight(window.innerHeight);
      setDistance(ref.current?.getBoundingClientRect().top || 0);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div {...rest} ref={ref} style={{ height: height - distance + 'px' }}>
      {children}
    </div>
  );
};

export default FillHeightContainer;
