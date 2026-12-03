import { getNoteBlockCommands } from "api/note/service/note-service";
import { createCommonStore }    from "stores/createCommonStore";

/** @type {ZustandStore<void, BlockCommand[]>} */
export const useBlockCommandStore = createCommonStore({
	fetchFunction   : getNoteBlockCommands,
	dispatchFunction: {
		findCommand       : (_set, get) => blockType => get().data.find(command => command.blockType === blockType),
		findShortcutSample: (_set, get) => blockType => get().data.find(command => command.blockType === blockType)?.shortcutSample || '',
	},
	defaultData     : [],
});