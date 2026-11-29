// Custom typed Redux hooks for use throughout the application // These provide type

import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Custom typed dispatch hook // Use this instead of plain useDispatch for automatic
export const useAppDispatch = () => useDispatch<AppDispatch>();

// Custom typed selector hook // Use this instead of plain useSelector for automatic
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;