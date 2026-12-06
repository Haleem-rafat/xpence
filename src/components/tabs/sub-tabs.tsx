import * as TabsRadix from '@radix-ui/react-tabs';

import { Icon, IconProps } from '../icon';

interface IPane {
  title: string;
  component: React.ReactNode;
  disabled?: boolean;
  startIcon?: IconProps['name'];
  endIcon?: IconProps['name'];
}

interface SubTabsProps {
  panes: IPane[];
}

const renderTabsList = ({ panes }: SubTabsProps) => {
  return panes.map(pane => (
    <TabsRadix.Trigger
      className="first-letter mr-2 h-10 rounded-lg bg-gray-light px-4 py-2
              text-secondary-space-blue hover:bg-secondary-dark-blue
              hover:text-white disabled:bg-gray-dark
              disabled:text-gray radix-state-active:bg-primary-purple radix-state-active:text-white"
      value={pane.title}
      disabled={pane.disabled ? true : false}
      key={pane.title}>
      <span className="flex items-center">
        {pane?.startIcon && <Icon name={pane?.startIcon} className="mr-1.5" />}
        <span className="flex items-start">
          {pane.title}
          {pane?.endIcon && <Icon name={pane?.endIcon} className="ml-1.5 h-3 w-3 " />}
        </span>
      </span>
    </TabsRadix.Trigger>
  ));
};

const renderTabsContent = ({ panes }: SubTabsProps) => {
  return panes.map(pane => (
    <TabsRadix.Content className="mr-2 mt-6 focus:outline-none" value={pane.title} key={pane.title}>
      {pane.component}
    </TabsRadix.Content>
  ));
};

export const SubTabs = ({ panes }: SubTabsProps) => {
  return (
    <div>
      <TabsRadix.Root defaultValue={panes[0].title} activationMode="manual">
        <TabsRadix.List className="flex items-center">{renderTabsList({ panes })}</TabsRadix.List>
        {renderTabsContent({ panes })}
      </TabsRadix.Root>
    </div>
  );
};
