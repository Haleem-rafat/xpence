import classNames from 'classnames';
import { P } from 'components/typography';

interface AlphabetProps {
  activeChar?: string;
  direction?: 'vertical' | 'horizontal';
  onLetterClick: (arg1: string) => void;
}

const Alphabet: React.FC<AlphabetProps> = ({
  onLetterClick,
  direction = 'vertical',
  activeChar = '',
}) => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const renderLetters = () => {
    return alphabet.map(char => (
      <Letter key={char} onClick={() => onLetterClick(char)} isActive={activeChar === char}>
        {char}
      </Letter>
    ));
  };

  return (
    <div
      className={classNames('flex items-center justify-start p-4', {
        'w-0 flex-col overflow-y-auto overflow-x-hidden': direction === 'vertical',
        'w-full flex-row overflow-y-hidden overflow-x-scroll': direction === 'horizontal',
      })}>
      {renderLetters()}
    </div>
  );
};

const Letter = ({
  children,
  onClick,
  isActive,
}: {
  children: string;
  onClick: () => void;
  isActive: boolean;
}) => {
  return (
    <div
      onClick={onClick}
      className={classNames(
        'cursor-pointer select-none',
        'flex items-center justify-center',
        'font-bold text-primary-purple',
        'aspect-square h-full rounded-lg text-center text-xs',
        'transition-colors hover:bg-primary-purple-hover hover:text-soft-white dark:hover:bg-secondary-dark-purple',
        { 'bg-primary-purple-hover !text-soft-white': isActive },
      )}>
      <P semibold small>
        {children}
      </P>
    </div>
  );
};

export default Alphabet;
