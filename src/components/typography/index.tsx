import React from 'react';

export const H1 = ({ children, bold }: { bold?: boolean; children: React.ReactNode }) => {
  let h1ClassName = `text-4xl my-auto`;
  if (bold) h1ClassName += ` font-bold`;
  return <h1 className={h1ClassName}>{children}</h1>;
};

export const H2 = ({
  bold,
  children,
  className,
}: {
  bold?: boolean;
  children: React.ReactNode;
  className?: string;
}) => {
  let h2ClassName = `text-2xl my-auto dark:text-white ${className}`;

  if (bold) h2ClassName += ` font-black`;
  else h2ClassName += ` font-bold`;

  return <h2 className={h2ClassName}>{children}</h2>;
};

export const H3 = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <h3 className={`text-xl font-semibold dark:text-white ${className}`}>{children}</h3>;
};

export const H4 = ({ children }: { children: React.ReactNode }) => {
  return <h4 className="text-lg font-bold dark:text-white">{children}</h4>;
};

interface BodyProps
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLParagraphElement>,
    HTMLParagraphElement
  > {
  id?: string;
  bold?: boolean;
  semibold?: boolean;
  regular?: boolean;

  large?: boolean;
  medium?: boolean;
  small?: boolean;
  xsmall?: boolean;

  className?: string;

  children: React.ReactNode;
}

export const P: React.FC<BodyProps> = ({
  bold,
  semibold,
  regular = true,

  large,
  medium = true,
  small,
  xsmall,

  className,
  children,
  id,
  ...props
}) => {
  let pStyle = ``;

  if (bold) pStyle += ` font-black`;
  else if (semibold) pStyle += ` font-bold`;
  else if (regular) pStyle += ` font-normal`;

  if (large) pStyle += ` text-lg`;
  else if (small) pStyle += ` text-sm`;
  else if (xsmall) pStyle += ` text-xs`;
  else if (medium) pStyle += ` text-base`;

  return (
    <p className={`${pStyle} ${className} dark:text-white`} id={id} {...props}>
      {children}
    </p>
  );
};
