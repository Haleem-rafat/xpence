import React from 'react';

interface TextAreaProps
  extends React.DetailedHTMLProps<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    HTMLTextAreaElement
  > {
  title: string;
  onValueChange: (str: string) => void;
  haveGradient?: boolean;
  maxNumberOfCharacters?: number;
  placeHolder?: string;
  disabled?: boolean;
  width?: string;
}

const TextArea: React.FC<TextAreaProps> = ({ haveGradient = false, ...inputProps }) => {
  if (haveGradient) return <GradientTextArea {...inputProps} />;
  return <RegularGradientTextArea {...inputProps} />;
};

const GradientTextArea: React.FC<Omit<TextAreaProps, 'haveGradient'>> = ({
  disabled = false,
  width = 'w-64',
  maxNumberOfCharacters = 140,
  placeHolder = '',
  onValueChange,
  ...inputProps
}) => {
  return (
    <div
      className={`relative h-36 w-full rounded-lg bg-gradient-to-t from-gradient-purple to-gradient-mint ${width}`}>
      <div className="h-[150px] max-w-screen-sm items-center justify-center p-[1px]">
        <textarea
          id="message"
          rows={4}
          onChange={e => {
            if (e.target.value.length <= maxNumberOfCharacters) {
              onValueChange(e.target.value);
            }
          }}
          className="block h-[142px] w-full resize-none rounded-lg border-none bg-secondary-space-blue
           p-2.5 text-sm text-soft-white focus:outline-none"
          placeholder={placeHolder}
          disabled={disabled}
          {...inputProps}></textarea>
      </div>
    </div>
  );
};

const RegularGradientTextArea: React.FC<
  Omit<TextAreaProps, 'haveGradient'> &
    React.DetailedHTMLProps<React.TextareaHTMLAttributes<HTMLTextAreaElement>, HTMLTextAreaElement>
> = ({
  disabled = false,
  width = 'w-64',
  maxNumberOfCharacters = 140,
  placeHolder = '',
  onValueChange,
  ...inputProps
}) => {
  return (
    <div className={`relative ${width}`}>
      <div className="mt-4">
        <textarea
          id="message"
          rows={4}
          onChange={e => {
            if (e.target.value.length <= maxNumberOfCharacters) {
              onValueChange(e.target.value);
            }
          }}
          className="block h-[150px] w-full rounded-lg border border-soft-white
          bg-secondary-space-blue p-2.5 text-sm text-soft-white focus:border-secondary-blue
           focus:outline-none focus:ring-1 focus:ring-blue-500  disabled:border-none disabled:bg-gray-dark"
          placeholder={placeHolder}
          disabled={disabled}
          {...inputProps}></textarea>
      </div>
    </div>
  );
};

export default TextArea;
