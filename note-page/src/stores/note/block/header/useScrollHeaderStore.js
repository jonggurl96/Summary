import { create } from "zustand";

export const useScrollHeaderStore = create((set, _get) => ({
	blockId         : null,
	setScrollBlockId: blockId => set({ blockId }),
}));