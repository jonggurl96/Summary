import { DragDropProvider }    from "@dnd-kit/react";
import { NoteBlock }           from "components/note/block/blocks";
import React, { useEffect }    from 'react';
import { useBlockSelectStore } from "stores/note/block/useBlockSelectStore";
import { useNoteDetailStore }  from "stores/note/detail/useNoteDetailStore";
import { useCommonStore }      from "stores/useCommonStore";

/**
 *
 * @param props
 * @param props.noteData {NoteDetail}
 */
export function NoteContents({ noteData }) {

	const {
		isLoading: noteDetailLoading,
		isLoaded : noteDetailLoaded,
		error    : loadNoteDetailError,
	} = useCommonStore(useNoteDetailStore);

	const resetSelection = useBlockSelectStore(state => state.resetSelection);

	const setSelection = useBlockSelectStore(state => state.setSelection);

	const selectBlocks = () => {
		const anchorNode = window.getSelection().anchorNode;
		const focusNode = window.getSelection().focusNode;

		const anchorElement = anchorNode instanceof HTMLElement ? anchorNode : anchorNode.parentElement;
		const focusElement = focusNode instanceof HTMLElement ? focusNode : focusNode.parentElement;

		const order1 = Number(anchorElement.getAttribute('data-order'));
		const order2 = Number(focusElement.getAttribute('data-order'));

		if(isNaN(order1) || isNaN(order2)) return;

		const startOrder = Math.min(order1, order2);
		const endOrder = Math.max(order1, order2);
		const orders = Array.from({ length: endOrder - startOrder + 1 }, (_, i) => startOrder + i);
		const blocks = [];
		document.querySelectorAll('.text-content-block').forEach(el => {
			if(orders.includes(Number(el.getAttribute('data-order'))))
				blocks.push(el.getAttribute('data-block-id'));
		});

		window.getSelection().removeAllRanges();
		setSelection(blocks);
	};

	const keydownHandler = e => {
		switch(e.key) {
			case 'Escape':
				const selection = window.getSelection();
				if(selection.anchorNode && selection.focusNode)
					selectBlocks();
				else
					resetSelection();
				break;
			default:
				return;
		}
	};

	useEffect(() => {
		document.addEventListener('keydown', keydownHandler);
		return () => document.removeEventListener('keydown', keydownHandler);
	}, [keydownHandler]);

	if(noteDetailLoading || !noteData) return <span>로딩중</span>;
	if(loadNoteDetailError) return <span>에러</span>;
	if(noteDetailLoaded && noteData) {
		return (
			<DragDropProvider onDragEnd={e => console.log(e)}>
				{noteData.blocks.map(block => <NoteBlock key={block.blockId} data={block} />)}
			</DragDropProvider>
		);
	}
}
