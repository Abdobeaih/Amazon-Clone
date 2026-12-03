"use client";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { fetchProducts } from "@/redux/slices/productSlice";
import { RootState, AppDispatch } from "@/redux/store";

export const SearchData = () => {
  const dispatch: AppDispatch = useDispatch();
  const { products, status, error } = useSelector(
    (state: RootState) => state.products
  );

  // Show the same (empty) markup as the server HTML on the first client render,
  // then reveal the catalog, so hydration never sees a different tree
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (typeof window !== "undefined" && status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const sliderProducts = mounted && products.length > 0 ? products : [];

  return {
    products: sliderProducts,
    status: mounted ? status : "idle",
    error,
  };
};
