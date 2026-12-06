import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import React from 'react';

import { DropdownPopupProps } from './popup-interface';

const DropdownPopup: React.FC<DropdownPopupProps> = ({ targetComponent, items }) => {
  const [hover, setHover] = React.useState(false);

  return (
    <div className="relative inline-block text-left">
      <DropdownMenuPrimitive.Root onOpenChange={() => setHover(false)}>
        <DropdownMenuPrimitive.Trigger asChild className="outline-none">
          {targetComponent}
        </DropdownMenuPrimitive.Trigger>
        <DropdownMenuPrimitive.Portal>
          <DropdownMenuPrimitive.Content
            side="left"
            align="center"
            sideOffset={5}
            className={` radix-side-top:animate-slide-up radix-side-bottom:animate-slide-down
              w-max rounded-lg bg-white shadow-[0_5px_20px_0px_rgba(159,166,191,0.2)] ${
                hover && 'hover:bg-primary-purple hover:text-white'
              } 
               ${items?.length === 1 ? 'cursor-pointer' : 'p-6'}
              `}>
            <DropdownMenuPrimitive.Arrow
              width={19}
              height={19}
              className={`fill-current
              ${items?.length === 1 && items[0].disabled && 'text-gray-light'}
              ${hover ? 'text-primary-purple' : ' text-white'}
             `}
            />
            {items.map(({ label, disabled, onSelect }, i) => (
              <DropdownMenuPrimitive.Item
                disabled={disabled}
                key={`${label}-${i}`}
                className={`mb-1.5 flex h-10 cursor-pointer  select-none 
                 items-center rounded-lg
                text-secondary-space-blue outline-none focus:bg-primary-purple focus:text-white 
                ${disabled && ' bg-gray-light text-gray '}
                ${items?.length === 1 ? 'p-4' : 'px-4 py-2'}
                `}
                onMouseEnter={() => {
                  items?.length === 1 && setHover(true);
                }}
                onMouseLeave={() => {
                  items?.length === 1 && setHover(false);
                }}
                onSelect={onSelect}>
                <span className="flex-grow">{label}</span>
              </DropdownMenuPrimitive.Item>
            ))}
          </DropdownMenuPrimitive.Content>
        </DropdownMenuPrimitive.Portal>
      </DropdownMenuPrimitive.Root>
    </div>
  );
};

export default DropdownPopup;
