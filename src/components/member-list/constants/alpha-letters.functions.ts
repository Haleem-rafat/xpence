/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { prefix } from './alpha-letters.constants';

export const prefixer = (data: any) => {
  const map = data.reduce((p: any, c: any) => {
    const char = c.title.charAt(0).toUpperCase();
    p[char] = [].concat(p[char] || [], c);
    return p;
  }, {});

  const prefixers = Object.keys(map).map((o: any, i) => ({
    prefix: prefix.en.filter(p => p === o.toLowerCase())[0],
    content: Object.values(map)[i],
  }));
  return prefixers;
};
