export interface PopupProps {
  targetComponent: React.ReactNode;
  type: 'receipt' | 'note' | 'summary';
  totalNumberOfReceipts?: number;
  receiptImage?: string;
  noteBody?: string;
  summaryDate?: string;
  totalSpend?: string;
  totalCategory?: string;
  totalSpender?: string;
  totalMerchants?: string;
  merchantLogo?: string;
  buttonOnClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
}

export interface SummaryPopupProps {
  targetComponent: React.ReactNode;
  summaryDate?: string;
  totalSpend?: string;
  totalCategory?: string;
  totalSpender?: string;
  totalMerchants?: string;
  merchantLogo?: string;
}

export interface ReceiptPopupProps {
  targetComponent: React.ReactNode;
  totalNumberOfReceipts?: number;
  receiptImage?: string;
  buttonOnClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
}

export interface NotePopupProps {
  targetComponent: React.ReactNode;
  noteBody?: string;
  buttonOnClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
}

interface Item {
  label: string;
  disabled?: boolean;
  onSelect?: ((event: Event) => void) | undefined;
}

export interface DropdownPopupProps {
  targetComponent: React.ReactNode;
  items: Item[];
}
