import { useState } from 'react';

export const useCardSlider = ({ total = 1 }: { total: number }) => {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const [active, setActive] = useState(0);

  const paginate = (newDirection: number): number => {
    let newPage = 0;
    if (page + newDirection < 0) newPage = total - 1;
    else newPage = (page + newDirection) % total;

    setPage([newPage, newDirection]);
    return newPage;
  };

  return { active, setActive, page, direction, paginate, setPage };
};
