import React from 'react';
import ContentLoader from 'react-content-loader';

export const ControlLoader = (props?: any) => {
  const ref = React.useRef<HTMLDivElement>(null);

  return (
    <div ref={ref}>
      <ContentLoader
        speed={2}
        width={'100%'}
        height={99}
        backgroundColor="#f3f3f3"
        foregroundColor="#ecebeb"
        style={{
          background: '#FAFAFA',
          border: '1px solid rgba(194, 194, 194, 0.3)',
          borderRadius: 8,
          paddingTop: '0.7rem',
          marginBottom: '0.5rem',
        }}
        {...props}>
        <circle cx="32" cy="29" r="18" />
        <rect x="66" y="17" rx="4" ry="4" width="137" height="10" />
        <rect x="69" y="47" rx="4" ry="4" width="300" height="10" />
        <rect
          x={(ref?.current?.getBoundingClientRect()?.width || 100) - 50}
          y="24"
          rx="4"
          ry="4"
          width="42"
          height="24"
        />
      </ContentLoader>
    </div>
  );
};
