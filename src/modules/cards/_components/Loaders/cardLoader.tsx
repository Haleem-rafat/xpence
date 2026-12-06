import React from 'react';
import ContentLoader from 'react-content-loader';

export const CardLoader = (props?: any) => (
  <div
    style={{
      backgroundColor: '#FAFAFA',
      borderRadius: '8px',
    }}>
    <ContentLoader
      speed={2}
      width={280}
      height={80}
      {...props}
      backgroundColor="#F5F5F5"
      foregroundColor="#fff">
      <rect x="9" y="15" rx="8" ry="8" width="56" height="56" />
      <rect x="76" y="25" rx="4" ry="4" width="56" height="8" />
      <rect x="80" y="53" rx="4" ry="4" width="43" height="8" />
      <rect x="153" y="25" rx="0" ry="0" width="107" height="8" />
      <rect x="152" y="50" rx="0" ry="0" width="104" height="8" />
    </ContentLoader>
  </div>
);
