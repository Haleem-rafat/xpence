import { IconProps } from 'components/icon';

export class SVGAbortController {
  private static _controllers: { [key: string]: AbortController } = {};
  private constructor(iconName: IconProps['name']) {
    SVGAbortController._controllers[String(iconName)] = new AbortController();
  }
  public static create(iconName: IconProps['name']) {
    if (this._controllers[String(iconName)]) return this._controllers[String(iconName)];
    new SVGAbortController(iconName);
    return this._controllers[String(iconName)];
  }
}
