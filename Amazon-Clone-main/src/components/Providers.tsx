"use client";

import { Provider } from "react-redux";
import { makeStore } from "../redux/store";
import { hydrateAuth } from "../redux/slices/authSlice";
import { hydrateCart } from "../redux/slices/cartSlice";
import { hydrateList } from "../redux/slices/listSlice";
import React, { useLayoutEffect, useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  // One store per mount
  const [store] = useState(makeStore);

  // The store starts empty so server and client HTML match; load the saved
  // session, cart and list before the first paint.
  useLayoutEffect(() => {
    store.dispatch(hydrateAuth());
    store.dispatch(hydrateCart());
    store.dispatch(hydrateList());
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
