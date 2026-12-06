import React from 'react';
import ContentLoader from 'react-content-loader';

export const CardInfoLoader = (props?: any) => (
  <ContentLoader
    speed={2}
    width={641}
    height={307}
    viewBox="0 0 641 307"
    backgroundColor="#fafafa"
    foregroundColor="#f5f5f5"
    {...props}>
    <rect x="0" y="0" rx="4" ry="4" width="110" height="10" />
    <rect x="126" y="43" rx="4" ry="4" width="58" height="10" />
    <rect x="0" y="78" rx="4" ry="4" width="35" height="10" />
    <rect x="0" y="138" rx="4" ry="4" width="71" height="10" />
    <rect x="503" y="137" rx="4" ry="4" width="138" height="10" />
    <rect x="0" y="186" rx="4" ry="4" width="180" height="10" />
    <rect x="0" y="164" rx="4" ry="4" width="641" height="8" />
    <rect x="44" y="70" rx="4" ry="4" width="45" height="26" />
    <rect x="0" y="251" rx="4" ry="4" width="179" height="56" />
    <rect x="201" y="251" rx="4" ry="4" width="219" height="56" />
    <rect x="444" y="251" rx="4" ry="4" width="197" height="56" />
    <rect x="0" y="29" rx="4" ry="4" width="110" height="24" />
  </ContentLoader>
);
