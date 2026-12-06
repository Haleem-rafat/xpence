/* eslint-disable @typescript-eslint/no-empty-interface */
import * as TabsRadix from '@radix-ui/react-tabs';
import classNames from 'classnames';
import { IconProps } from 'components/icon';

import './index.css';

type typeValues = 'basic' | 'filled';
// type orientationValues = 'horizontal' | 'vertical'

export interface pane {
  title: string;
  component: React.ReactNode;
  disabled?: boolean;
  isGrayedOut?: boolean;
  key: string;
}

interface CommonProps {
  panes: pane[];
  currentSelectedTab?: any;
  isScrollable?: boolean;
  isScrolled?: boolean;
  onTabChange?: (value: string) => void;
  render?: () => JSX.Element;
  // orientation?: orientationValues
}

interface TabsProps extends CommonProps, FilledTabProps {
  type: typeValues;
}

type BasicTabProps = CommonProps;

interface FilledTabProps extends CommonProps {
  startIcon?: IconProps['name'];
  endIcon?: IconProps['name'];
}

export const Tabs: React.FC<TabsProps> = ({ type, ...props }) => {
  switch (type) {
    case 'basic':
      return <BasicTabs {...props} />;
    case 'filled':
      return <FilledTab {...props} />;
    default:
      return <BasicTabs {...props} />;
  }
};

// Basic Tabs Component
export const BasicTabs = ({
  panes,
  currentSelectedTab,
  isScrollable,
  isScrolled,
  onTabChange,
  render = () => <></>,
}: BasicTabProps) => {
  return (
    <TabsRadix.Root
      defaultValue={currentSelectedTab || panes[0].key}
      onValueChange={onTabChange}
      className="flex h-full w-full flex-col gap-4">
      <div
        className={classNames('overflow-x-auto overflow-y-hidden py-3', {
          'fixed left-0 right-0 z-30 w-full bg-white px-4 dark:bg-secondary-space-blue':
            isScrollable && isScrolled,
        })}>
        <TabsRadix.List className="flex gap-3 overflow-x-auto tablet:gap-5 desktop:gap-8">
          {panes.map(pane => (
            <TabsRadix.Trigger
              className={classNames(
                'basic-tab-item whitespace-nowrap bg-transparent py-0 text-xl font-semibold desktop:text-2xl',
                {
                  'opacity-40': pane.isGrayedOut,
                },
              )}
              value={pane.key}
              disabled={pane.disabled ? true : false}
              key={pane.key}>
              {pane.title}
            </TabsRadix.Trigger>
          ))}
        </TabsRadix.List>
      </div>
      {render()}
      {panes.map(
        (p, i) =>
          p.component && (
            <TabsRadix.Content
              className={classNames('h-full overflow-hidden focus:outline-none', {
                'pt-[470px]': isScrollable && isScrolled,
              })}
              value={p.key}
              key={p.key}>
              {p.component}
            </TabsRadix.Content>
          ),
      )}
    </TabsRadix.Root>
  );
};

// Filled Tab Component
export const FilledTab = ({
  panes,
  startIcon,
  endIcon,
  isScrollable,
  isScrolled,
  onTabChange,
}: FilledTabProps) => {
  return (
    <TabsRadix.Root
      defaultValue={panes[0].key}
      activationMode="manual"
      onValueChange={onTabChange}
      className="flex h-full w-full flex-col gap-4">
      <TabsRadix.List className="flex gap-4 overflow-x-auto">
        {panes.map((p, i) => (
          <TabsRadix.Trigger
            className={`
              filled-tab-item hover:bg-primary-purple-hoverhover:text-soft-white disabled:bg-gray-darkdisabled:text-gray
              whitespace-nowrap rounded-[8px] bg-gray-light py-2 px-4 transition-colors duration-300
              dark:bg-secondary-space-blue dark:hover:bg-soft-white dark:hover:text-secondary-space-blue
            `}
            value={p.key}
            disabled={p.disabled ? true : false}
            key={p.key}>
            <div
              className={`${
                startIcon || endIcon ? 'flex items-center gap-2' : ''
              } group-hover:text-soft-white`}>
              {/* <Icon name={'in-person'} size="small" className={startIcon ? 'text-black' : 'hidden'} /> */}
              <p>{p.title}</p>
              {/* <Icon name={'info'} size="small" className={endIcon ? 'text-black' : 'hidden'} /> */}
            </div>
          </TabsRadix.Trigger>
        ))}
      </TabsRadix.List>

      {panes.map(
        (p, i) =>
          p.component && (
            <TabsRadix.Content
              className={classNames('h-full overflow-hidden focus:outline-none', {
                'pt-[60px]': isScrollable && isScrolled,
              })}
              value={p.key}
              key={p.key}>
              {p.component}
            </TabsRadix.Content>
          ),
      )}
    </TabsRadix.Root>
  );
};
