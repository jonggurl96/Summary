import { create } from "zustand";

export const useBlockSelectStore = create((set, get) => ({
	selectedBlockOrders  : /** @type {number[]} */ [],
	focusBlock           : /** @type {string} */ null,
	selectedStartOrder   : 1,
	selectedEndOrder     : 1,
	maximumOrder         : 1,
	enableExpandSelection: false,

	/** @type {function()} */
	resetSelection: () => set({ selectedBlockOrders: [], focusBlock: null, selectedStartOrder: 1, selectedEndOrder: 1 }),

	/** @type {function(number[], number, number)} */
	setSelection: (orders, startOrder, endOrder) => set({
		selectedBlockOrders: orders,
		focusBlock         : null,
		selectedStartOrder : startOrder,
		selectedEndOrder   : endOrder
	}),

	/** @type {function(number): boolean} */
	isSelected: order => get().selectedBlockOrders.includes(order),

	/** @type {function(string|null)} */
	focus: blockId => set({ focusBlock: blockId, selectedBlockOrders: [], selectedStartOrder: 1, selectedEndOrder: 1 }),

	/** @type {function("UP"|"DOWN")} */
	changeSelection: (direction) => {
		const startOrder = get().selectedStartOrder;
		const endOrder = get().selectedEndOrder;
		const maximumOrder = get().maximumOrder;

		console.log(startOrder, endOrder, maximumOrder);

		const lastOrder = direction === "UP" ? endOrder - 1 : endOrder + 1;
		const sampledOrder = Math.min(Math.max(1, lastOrder), maximumOrder);

		set({
			selectedBlockOrders: Array.from({ length: Math.abs(sampledOrder - startOrder) + 1 }).map((_, i) => i + Math.min(sampledOrder, startOrder)),
			selectedEndOrder   : sampledOrder,
		});
	},

	/** @type {function(number)} */
	expandSelection: order => {
		const startOrder = Math.min(order, get().selectedStartOrder);
		const endOrder = Math.max(order, get().selectedEndOrder);
		set({
			selectedBlockOrders: Array.from({ length: Math.abs(endOrder - startOrder) + 1 }).map((_, i) => i + Math.min(startOrder, endOrder)),
			selectedStartOrder : startOrder,
			selectedEndOrder   : endOrder,
		});
	},

	selectedAnyBlocks: () => get().selectedBlockOrders.length > 0,

	setMaximumOrder: maximumOrder => set({ maximumOrder }),

	setEnableExpandSelection: enableExpandSelection => set({ enableExpandSelection }),

}));