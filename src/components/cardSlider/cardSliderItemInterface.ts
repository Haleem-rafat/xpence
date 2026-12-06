export interface SliderItemInterface {
  key: string;
  value: string;
  component: (isGrayed: boolean) => JSX.Element;
}
