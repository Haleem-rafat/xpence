import React from 'react';
import * as Separator from '@radix-ui/react-separator';

interface TableProps {
  className?: string;
  children?: React.ReactNode;
}

export const Table: React.FC<
  TableProps &
    React.DetailedHTMLProps<React.TableHTMLAttributes<HTMLTableElement>, HTMLTableElement>
> = ({ className = '', children }) => {
  return <table className={`${className} w-full`}>{children}</table>;
};

interface TableRowProps {
  className?: string;
  onClick?: () => void;

  seperator?: boolean;
  header?: boolean;
  children?: React.ReactNode;
}

export const TableRow: React.FC<
  TableRowProps &
    React.DetailedHTMLProps<React.HTMLAttributes<HTMLTableRowElement>, HTMLTableRowElement>
> = ({ className = '', seperator = true, header = false, children, onClick }) => {
  return (
    <>
      <tr className={`${className}`} onClick={onClick}>
        {children}
      </tr>
      {seperator && (
        <td colSpan={100}>
          <Separator.Root
            orientation="horizontal"
            className={`${header ? 'mt-3 ml-auto !w-full' : 'mx-6'}
            h-[0.06rem] rounded bg-[#EBEBEB]`}
          />
        </td>
      )}
    </>
  );
};

interface TableHeaderCellProps {
  className?: string;
  children?: React.ReactNode;
  align?: 'right' | 'left' | 'center';
}

export const TableHeaderCell: React.FC<
  TableHeaderCellProps &
    React.DetailedHTMLProps<React.ThHTMLAttributes<HTMLTableCellElement>, HTMLTableCellElement>
> = ({ className = '', children, align = 'left', style = {} }) => {
  return (
    <th
      scope="row"
      style={style}
      className={`py-2.5 px-3 text-base font-medium text-gray-dark desktop:px-6 ${className}
        ${
          align === 'center'
            ? 'justify-center text-center'
            : align === 'right'
            ? 'justify-end text-right'
            : 'border[#EBEBEB] justify-start border-r text-left'
        }`}>
      {children}
    </th>
  );
};

interface TableHeaderProps {
  className?: string;
  children?: React.ReactNode;
}

export const TableHeader: React.FC<TableHeaderProps> = ({ className = '', children }) => {
  return <thead className={`${className}`}>{children}</thead>;
};

interface TableCellProps {
  className?: string;
  children?: React.ReactNode;
  colSpan?: number;
  align?: 'right' | 'left' | 'center';
}

export const TableCell: React.FC<
  TableCellProps &
    React.DetailedHTMLProps<React.TdHTMLAttributes<HTMLTableCellElement>, HTMLTableCellElement>
> = ({ className = '', children, align = 'left', style = {}, colSpan = 1 }) => {
  return (
    <td
      colSpan={colSpan}
      style={style}
      className={`
        py-2.5 px-3 text-base font-normal  text-secondary-space-blue desktop:px-6 ${className}
        ${align === 'right' ? 'justify-end text-right' : ''} 
        ${align === 'left' ? 'justify-start text-left' : ''}
        ${align === 'center' ? 'justify-center text-center' : ''}  
      `}>
      {children}
    </td>
  );
};

interface TableBodyProps {
  className?: string;
  children?: React.ReactNode;
}

export const TableBody: React.FC<
  TableBodyProps &
    React.DetailedHTMLProps<React.HTMLAttributes<HTMLTableSectionElement>, HTMLTableSectionElement>
> = ({ className = '', children }) => {
  return <tbody className={`${className}`}>{children}</tbody>;
};
