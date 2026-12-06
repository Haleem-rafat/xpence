type sizeValues = 'small' | 'medium' | 'large';
type onChangeType = (e: any) => string | number;

export interface DropdownProps {
  title: string;
  placeholder: string;
  items: string[];
  filter?: boolean;
  onChange?: onChangeType;
  onSelect?: (e: any) => void;
  defaultSelected?: string;
}
