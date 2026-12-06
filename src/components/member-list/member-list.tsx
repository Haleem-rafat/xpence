/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-const */
/* eslint-disable eqeqeq */
import React from 'react';
import Fuse from 'fuse.js';
import { Icon } from 'components/icon';

import { prefix } from './constants/alpha-letters.constants';
import { prefixer } from './constants/alpha-letters.functions';
import { Items, MemberListProps } from './interfaces/member-list.interfaces';

import './member-list.css';

export const MemberList: React.FunctionComponent<MemberListProps> = ({
  items,
  ...props
}): JSX.Element => {
  const [activeItems, setActiveItems] = React.useState<string[]>([]);

  React.useEffect(() => {
    props.onClick?.(activeItems);
  }, [activeItems]);

  //  Handle on select values
  const handleOnClick = (obj: { active: boolean; value: string }): string[] | void => {
    if (obj?.active) setActiveItems(prev => [...prev, obj.value]);
    else {
      const filtered = activeItems.filter(o => ![obj.value].includes(o));

      setActiveItems(filtered);
    }
  };

  if (props.search) return <SearchMemberList items={items} {...props} />;

  return (
    <React.Fragment>
      <div className="bg-secondary-space-blue p-10">
        <ul className="w-[500px] list-none text-soft-white">
          {items?.map((item, i) => (
            <BasicItem {...item} key={i} onClick={handleOnClick} />
          ))}
        </ul>
      </div>
    </React.Fragment>
  );
};

const BasicItem: React.FC<Items> = ({ ...props }): JSX.Element => {
  const [active, setActive] = React.useState('');

  const handleOnClick = (value: string): string | void => {
    setActive(value === active ? '' : value);

    props.onClick?.({
      active: value === active,
      value,
    });
  };

  return (
    <React.Fragment>
      <li
        className={` ${
          active === props.id
            ? 'border-b-transparent [&_div.main-content]:bg-primary-purple'
            : 'border-b-soft-white'
        } cursor-pointer border-b-[1px] transition-colors duration-300 hover:border-b-transparent hover:[&_div.main-content]:bg-primary-purple`}
        onClick={() => handleOnClick(props.id)}>
        <div
          className={`main-content flex items-center justify-between rounded-[8px] py-3 px-2 transition-colors duration-300`}>
          <div className="flex items-center justify-start">
            <img src={props.img} alt="Avatar " className="h-[50px] w-[50px]" />

            <div className="ml-[24px] text-soft-white">
              <p className="text-[16px]">{props.title}</p>
              <p className="text-[12px] text-gray">{props.description}</p>
            </div>
          </div>

          <div className="text-soft-white">
            <p className="text-right text-[12px] text-gray">
              {props.status ? 'Status' : 'Card Issued'}
            </p>
            {props.status == 'pending' ? (
              <div className="flex items-center justify-end text-[16px]">
                <div className="mr-[4px] h-[9px] w-[9px] rounded-full bg-yellow"></div>
                <p>ID Verification Pending</p>
              </div>
            ) : props.status == 'requested' ? (
              <div className="flex items-center justify-end">
                <Icon name="danger-circle" />
                <p>ID Verification Pending</p>
              </div>
            ) : (
              <p className="text-right text-[16px] font-bold">{props.cardIssued}</p>
            )}
          </div>
        </div>
      </li>
      {/* <hr className="bg-soft-white mb-2" /> */}
    </React.Fragment>
  );
};

const SearchMemberList = ({ ...props }: MemberListProps) => {
  const [members, setMembers] = React.useState<object[]>([]);

  React.useEffect(() => {
    if (props.items?.length === 0) return;

    props.items = props.items.sort((a, b) => String(a.title).localeCompare(String(b.title)));

    const prefixes = prefixer(props.items);

    setMembers(prefixes);
  }, [props.items]);

  const handleOnChange = (e: any) => {
    const value = e.target.value;

    if (value === '') {
      const prefixes = prefixer(props.items);

      setMembers(prefixes);
      return;
    }

    const fuse = new Fuse(props.items, {
      keys: ['title'],
      threshold: 0.1,
    });

    const results = fuse.search(value).map(o => o.item);

    const prefixes: any[] = prefixer(results);

    setMembers(prefixes);
  };

  const handleOnClick = (v: string) => {
    if (v === '') return setMembers(prefixer(props.items));

    const filtered = prefixer(props.items).filter((o: any) => o.prefix === v);

    setMembers(filtered);
  };

  return (
    <div className="bg-secondary-space-blue p-10">
      <div className="w-[500px]">
        <div className="relative text-soft-white">
          <div>
            <label
              htmlFor="default-search"
              className="sr-only mb-2 text-sm font-medium text-soft-white ">
              Search
            </label>
            <div
              className={`relative
        text-soft-white  focus:text-gray-800`}>
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Icon name="search" className="text-soft-white" size="medium" />
              </div>
              <input
                type="search"
                id="default-search"
                className="block h-16 w-full rounded-lg border border-gray-200 bg-transparent p-4 pl-12
              text-sm  text-[16px] focus:text-soft-white
             focus:outline-none
             focus:ring-0
               "
                placeholder="Search..."
                onChange={handleOnChange}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="my-10 flex w-full items-start gap-5">
        <AlphanumericList items={props.items} onClick={handleOnClick} />

        <div className="w-[470px]">
          {members.map(
            (item: any, i: number): JSX.Element => (
              <div className="mb-10 text-soft-white" key={i}>
                <p>{item.prefix.toUpperCase()}</p>
                <ul className="list-none">
                  {item?.content?.map((o: any, j: number) => (
                    <BasicItem {...o} key={j} />
                  ))}
                </ul>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
};

const AlphanumericList = ({ onClick }: MemberListProps): JSX.Element => {
  const [active, setActive] = React.useState<string>('');

  const handleOnClick = (value: string) => {
    const result = value === active ? '' : value;
    setActive(result);
    onClick?.(result);
  };

  return (
    <div className="text-center">
      <ul className="text-soft-white">
        {prefix.en.map((a, i) => (
          <li
            className={`${
              active === a ? 'rounded-[8px] bg-primary-purple' : ''
            } cursor-pointer rounded-[8px] p-1 transition-colors duration-200 hover:bg-primary-purple`}
            key={i}
            onClick={() => handleOnClick(a)}>
            {a.toUpperCase()}
          </li>
        ))}
      </ul>
    </div>
  );
};
