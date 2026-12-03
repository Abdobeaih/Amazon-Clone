"use client";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "@/redux/slices/productSlice";
import { RootState, AppDispatch } from "@/redux/store";
import { Product } from "../../product/types/product.types";

export const useSecondSliderProducts = () => {
  const dispatch: AppDispatch = useDispatch();
  const { products, status, error } = useSelector(
    (state: RootState) => state.products
  );

  // Show the same (empty) markup as the server HTML on the first client render,
  // then reveal the catalog, so hydration never sees a different tree
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Dispatch fetchProducts if status is idle (only on client side)
  useEffect(() => {
    if (typeof window !== "undefined" && status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  // Filter products for second slider (you can customize this) // If we have more than 10
  let secondSliderProducts: Product[] = [];
  if (!mounted) {
    secondSliderProducts = [];
  } else if (products.length > 10) {
    secondSliderProducts = products.slice(5, Math.min(20, products.length));
  } else if (products.length > 0) {
    // If we have 10 or fewer products, just use all of them
    secondSliderProducts = products;
  }

  return {
    products: secondSliderProducts,
    status: mounted ? status : "idle",
    error,
  };
};
