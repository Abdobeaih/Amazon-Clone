// Custom typed Redux hooks for use throughout the application
import { useLayoutEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import { makeStore } from "./store";
import type { RootState, AppDispatch } from "./store";

export const useAppDispatch = () => useDispatch<AppDispatch>();

// The saved session, cart and list are loaded from localStorage after mount.
// Components that hydrate later (inside Suspense boundaries) would otherwise
// read that saved state during hydration and not match the server HTML. So a
// component sees the empty initial state until it has mounted, then the real one.
const emptyState: RootState = makeStore().getState();

export const useAppSelector: TypedUseSelectorHook<RootState> = <T,>(
  selector: (state: RootState) => T
): T => {
  const real = useSelector(selector);
  const [mounted, setMounted] = useState(false);
  useLayoutEffect(() => setMounted(true), []);
  return mounted ? real : selector(emptyState);
};
