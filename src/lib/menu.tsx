import { createContext, useContext } from 'react';

/** Mobile menu state, shared by the page header (top of each page) and the sticky header. */
export interface MenuValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  /** Scrolled past the page header */
  past: boolean;
}

export const MenuContext = createContext<MenuValue>({ open: false, setOpen: () => {}, past: false });
export const useMenu = () => useContext(MenuContext);
