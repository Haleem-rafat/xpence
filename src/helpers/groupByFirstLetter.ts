// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const groupByFirstLetter = <T extends Record<string, any>>(arr: T[], key: keyof T) => {
  return arr.reduce((acc, item) => {
    const firstLetter = item[key][0].toUpperCase();

    if (!acc[firstLetter]) acc[firstLetter] = [];

    acc[firstLetter].push(item);

    return acc;
  }, {} as Record<string, T[]>);
};
