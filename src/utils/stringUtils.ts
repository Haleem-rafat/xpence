/* eslint-disable prefer-const */
export function getInits(name: string) {
  const strname = name?.split(' ');
  const strArr: string[] = [];

  if (strname?.length > 0) {
    for (let s = 0; s < 2; s++) {
      strname[s] = strname[s]?.charAt(0)?.toUpperCase();
      strArr.push(strname[s]);
    }
  }
  return strArr.join('');
}

export function collapseText(text: string, maxLength = 10) {
  if (text?.length > maxLength) return `${text?.substring(0, maxLength)}...`;
  return text;
}

export const splitOnCapital = (str: string) =>
  str
    .trim()
    .split(/(?=[A-Z])/)
    .map(element => element.trim())
    .join(' ');
