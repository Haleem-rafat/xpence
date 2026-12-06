import { Icon } from 'components/icon';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import './dropdown.css';

import { DropdownProps } from './interfaces/dropdown.interfaces';

export const Dropdown: React.FC<DropdownProps> = ({ filter = false, ...props }): JSX.Element => {
  if (filter) return <FilterDropdown {...props} />;
  return <BasicDropdown {...props} />;
};

// Basic Dropdown Component
const BasicDropdown = ({
  items,
  onChange,
  title,
  placeholder,
  onSelect,
  defaultSelected = '',
}: DropdownProps) => {
  const [collapse, setCollapse] = useState<boolean>(true);
  const [selected, setSelected] = useState<string | number>(defaultSelected);

  onChange = e => {
    setSelected(e.target.getAttribute('value'));
    setCollapse(true);
    onSelect && onSelect(e);
    return e.target.getAttribute('value');
  };

  return (
    <div className="relative w-[400px]">
      <div
        className="flex cursor-pointer items-center justify-between rounded-[8px] border-[1px] border-soft-white py-[18px] px-3 text-gray-dark transition-colors duration-200 hover:border-primary-purple hover:bg-primary-purple hover:text-soft-white"
        onClick={() => setCollapse(prev => !prev)}>
        <p
          className={`absolute -top-2 left-4 rounded-b-[8px] bg-secondary-space-blue px-2 text-[12px] text-soft-white transition-opacity ${
            collapse && !selected ? 'opacity-0' : 'opacity-100'
          } duration-300 ease-in`}>
          {title}
        </p>
        <p className={selected ? 'text-soft-white' : ''}>{selected ? selected : placeholder}</p>
        <Icon
          name="arrow-left"
          className={`${collapse ? '-rotate-90' : 'rotate-90'} text-soft-white`}
        />
      </div>

      <AnimatePresence>
        {!collapse && (
          <motion.ul
            className="mt-[16px] transition-all duration-300 [&_li:not(:last-child)]:mb-[8px]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.1, staggerChildren: 0.2 }}>
            {items.map(
              (item, i) =>
                item && (
                  <motion.li
                    key={i}
                    className="cursor-pointer rounded-[8px] border-[1px] border-gray-dark p-[16px] text-soft-white"
                    value={item}
                    onClick={onChange}>
                    {item}
                  </motion.li>
                ),
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

// Filter Dropdown component
const FilterDropdown = ({ items, filter, onChange }: DropdownProps): JSX.Element => {
  const [collapse, setCollapse] = useState<boolean>(true);
  const [selected, setSelected] = useState<string | number>('');

  const handleOnClickEvent = (e: any) => {
    const dropdown = document.querySelector('.dropdown');
    if (!dropdown?.contains(e.target)) {
      setCollapse(true);
    }
  };

  onChange = (e: any) => {
    setSelected(e.target.getAttribute('value'));
    setCollapse(true);
    return e.target.getAttribute('value');
  };

  useEffect(() => {
    document.addEventListener('click', handleOnClickEvent);
    return () => {
      document.removeEventListener('click', handleOnClickEvent);
    };
  }, []);

  return (
    <div className="dropdown mx-auto my-3 w-[200px]">
      <a
        href="#"
        className={`flex items-center justify-between gap-3 bg-gray-light px-2 py-3 text-black ${
          collapse ? 'rounded-[6px]' : 'rounded-t-[6px]'
        }`}
        onClick={e => {
          e.preventDefault();
          setCollapse(prev => !prev);
        }}>
        <div className="text-[16px]">
          Sort By: <span className="ml-1 font-semibold">{selected}</span>
        </div>
        <Icon size="small" name="arrow-left" className={collapse ? '-rotate-90' : 'rotate-90'} />
      </a>
      <ul className={`${collapse ? 'hidden' : 'visible'} text-[16px]`}>
        {items.length > 0 &&
          items.map((item: string, i: number) => (
            <li
              key={i}
              onClick={onChange}
              className={`cursor-pointer p-1 ${selected === item ? 'active' : ''}`}
              value={item}>
              <option value={item} className="rounded-lg py-2 px-5 transition-colors duration-300">
                {item}
              </option>
            </li>
          ))}
        {items.length === 0 && <li className={`cursor-not-allowed p-1 text-gray`}>No options</li>}
      </ul>
    </div>
  );
};
