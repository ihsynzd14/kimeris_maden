"use client";

import { createContext, useContext } from "react";

type SidebarState = {
  collapsed: boolean;
  toggle: () => void;
};

export const AdminSidebarContext = createContext<SidebarState>({
  collapsed: false,
  toggle: () => {},
});

export function useAdminSidebar() {
  return useContext(AdminSidebarContext);
}
