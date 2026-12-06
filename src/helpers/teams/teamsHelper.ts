/**
 * 1. calculate row height
 * 2. calculate column width
 *
 * 3. calculate coulmns count
 * 4. calculate rows count
 *
 * 5. find rows height
 *
 */

export const calculateGroupedRowHeight = (collectionObject: Record<string, any[]>) => {
  return (index: number, width: number, isGrid: boolean) => {
    const rowLetter = Object.keys(collectionObject)[index];
    //constants
    const PADDING_BOTTOM = 40;
    const ALPHA_HEIGHT = 36;
    const ALPHA_ARR_WIDTH = 36;
    const ROW_HEIGHT = 80; // single item-row height
    const COL_WIDTH = 210; // single item-card height
    const COL_HEIGHT = 192; // single item-card width
    const GAP = width > 2 * COL_WIDTH + 16 ? 16 : 0;

    let o_height = 0;

    const colsCount = Math.floor(isGrid ? (width - ALPHA_ARR_WIDTH) / (COL_WIDTH + GAP) : 1);
    const membersCount = collectionObject[rowLetter].length;
    const rowsCount = Math.max(Math.ceil(membersCount / colsCount), 1);

    if (isGrid) {
      o_height = COL_HEIGHT * rowsCount + GAP * (rowsCount - 1);
    } else {
      o_height = ROW_HEIGHT * rowsCount;
    }

    return o_height + PADDING_BOTTOM + ALPHA_HEIGHT;
  };
};
