import { create } from "zustand";

export const useScrollHeaderStore = create((set, get) => ({
	blockId         : null,
	setScrollBlockId: blockId => set({ blockId }),
}));