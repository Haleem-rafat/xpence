import { P } from '../typography';

import { NBDTabProps } from './tabs-interface';

export const NBDTabs: React.FC<NBDTabProps> = ({ amount, disabled, className, onClick }) => {
  return (
    <div
      className={` group mb-5 flex w-[500px] rounded-lg p-4
               ${
                 disabled
                   ? 'bg-gray-dark text-gray'
                   : 'border-[1px] border-white text-white hover:border-primary-purple  hover:bg-primary-purple active:border-secondary-dark-blue active:bg-secondary-dark-blue disabled:border-gray-dark group-active:bg-secondary-dark-blue'
               }
                ${className}`}
      onClick={onClick}>
      <P
        semibold
        className={` ${
          disabled
            ? 'bg-gray-dark'
            : ' bg-primary-purple  group-active:bg-secondary-dark-blue group-disabled:bg-gray-dark'
        } flex h-[50px] w-[50px] items-center justify-center rounded
                `}>
        EM
      </P>
      <div className="ml-4 text-left">
        <P>Emirates NBD</P>
        <P semibold>{amount}</P>
      </div>
    </div>
  );
};
