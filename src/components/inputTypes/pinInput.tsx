import { useState } from 'react';

const PINInput: React.FC<{
  groupName: string;
  onInputChange: () => void;
}> = ({ groupName, onInputChange }) => {
  const [value, setValue] = useState<string>('-');
  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={e => {
          // Accept only number input
          if (/^[0-9]+$/i.test(e.target.value)) {
            setValue(e.target.value);
            onInputChange();
          }
        }}
        onFocus={() => {
          setValue('');
        }}
        maxLength={1}
        className={`${groupName} flex h-[79px] w-[70px] 
          items-center justify-center rounded-[4px] border-[1px] border-soft-white 
        bg-secondary-space-blue py-[16px] px-[24px] 
          text-center text-[36px] text-soft-white transition-colors duration-300
        hover:border-primary-purple`}
      />
    </div>
  );
};

export default PINInput;
