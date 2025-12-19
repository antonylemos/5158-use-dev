import { create } from "zustand";
import { createCartSlice, type CartSlice } from "./slices/cart.slice";

type BoundStore = CartSlice;

export const useBoundStore = create<BoundStore>()((...rest) => ({
  ...createCartSlice(...rest),
}))