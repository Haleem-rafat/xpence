import React from 'react';
import LoginDrawerHeader from './LoginDrawerHeader';
interface ContainerProps {
  title?: string;
  subtitle?: string;
  subscript?: string;
  children?: React.ReactNode;
}

const LoginDrawerContent: React.FC<ContainerProps> = ({ title, subtitle, subscript, children }) => {
  const hasHedear = !!(title && subtitle);

  return (
    <div className="dark mx-auto flex max-w-lg flex-col">
      {hasHedear && <LoginDrawerHeader {...{ title, subtitle, subscript }} />}
      {children}
    </div>
  );
};

export default LoginDrawerContent;
