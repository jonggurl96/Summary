import { create } from "zustand";

export const useBlockSelectStore = create((set, get) => ({
	selectedBlocks: /** @type {string[]} */ [],
	focusBlock    : /** @type {string} */ null,

	/** @type {function()} */
	resetSelection: () => set({ selectedBlocks: [], focusBlock: null }),

	/** @type {function(string)} */
	addSelection: blockId => {
		const idx = get().selectedBlocks.indexOf(blockId);
		if(idx === -1)
			set({ selectedBlocks: [...get().selectedBlocks, blockId], focusBlock: null });
		else
			set({ selectedBlocks: [...get().selectedBlocks.filter((_, index) => index !== idx)], focusBlock: null });
	},

	/** @type {function(string[])} */
	setSelection: blockIds => set({ selectedBlocks: blockIds, focusBlock: null }),

	isSelected: blockId => get().selectedBlocks.includes(blockId),

	/** @type {function(string|null)} */
	focus: blockId => set({ focusBlock: blockId }),

	escapeFocus: () => set({ selectedBlocks: [get().focusBlock], focusBlock: null }),

}));