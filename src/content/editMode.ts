import { createContext, useContext } from "react";

// True when a page is rendered under /admin/... (edit mode). Public routes
// render the same page components without it, so customers never get pens.
export const EditModeContext = createContext(false);

export function useEditMode(): boolean {
  return useContext(EditModeContext);
}
