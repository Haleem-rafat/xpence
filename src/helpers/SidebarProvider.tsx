import { createContext, useState } from 'react';

const initialValue = {
  isOpen: false,
  toggleSideBar: () => null,
};

export const SidebarContext = createContext<{
  isOpen: boolean;
  toggleSideBar: () => void;
}>(initialValue);

export const SidebarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSideBar = () => {
    setIsOpen(state => !state);
  };

  return (
    <SidebarContext.Provider value={{ isOpen, toggleSideBar }}>{children}</SidebarContext.Provider>
  );
};
