import { DragDropProvider }           from "@dnd-kit/react";
import { NoteBlock }                  from "components/note/block/blocks";
import React, { useEffect, useState } from 'react';
import { useBlockSelectStore }        from "stores/note/block/useBlockSelectStore";
import { useNoteDetailStore }         from "stores/note/detail/useNoteDetailStore";
import { useCommonStore }             from "stores/useCommonStore";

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

	const changeSelection = useBlockSelectStore(state => state.changeSelection);

	const selectedAnyBlocks = useBlockSelectStore(state => state.selectedAnyBlocks());

	const [enableExpandSelection, setEnableExpandSelection] = useState(false);

	const selectBlocks = () => {
		const anchorNode = window.getSelection().anchorNode;
		const focusNode = window.getSelection().focusNode;

		const anchorElement = anchorNode instanceof HTMLElement ? anchorNode : anchorNode.parentElement;
		const focusElement = focusNode instanceof HTMLElement ? focusNode : focusNode.parentElement;

		const startOrder = Number(anchorElement.getAttribute('data-order'));
		const endOrder = Number(focusElement.getAttribute('data-order'));

		if(isNaN(startOrder) || isNaN(endOrder)) return;

		const minOrder = Math.min(startOrder, endOrder);
		const maxOrder = Math.max(startOrder, endOrder);
		const orders = Array.from({ length: maxOrder - minOrder + 1 }, (_, i) => minOrder + i);

		window.getSelection().removeAllRanges();
		setSelection(orders, startOrder, endOrder);
	};

	/**
	 * @param e {KeyboardEvent<HTMLDivElement>}
	 * 키보드 입력 핸들러
	 *
	 * <h1>기능</h1>
	 * - 여러 줄 선택 후 ESC 입력 시 다중 블록 선택
	 * - Shift + ArrowUp: 선택된 다중 블록 중 마지막으로 선택된 블록을 하나 위 블록으로 수정
	 * - Shift + ArrowDown: 선택된 다중 블록 중 마지막으로 선택된 블록을 하나 아래 블록으로 수정
	 */
	const keydownHandler = e => {
		// shift key가 눌린 경우 enableExpandSelection true
		if(e.shiftKey) setEnableExpandSelection(selectedAnyBlocks);

		// ESC, Escape
		if(e.key === 'Escape') {
			const selection = window.getSelection();
			if(selection.anchorNode && selection.focusNode)
				selectBlocks();
			else
				resetSelection();
		}

		// Shift + 위 방향키로 선택영역 변경
		else if(e.key === 'ArrowUp' && e.shiftKey) {
			if(selectedAnyBlocks)
				changeSelection('UP');
		}

		// Shift + 아래 방향키로 선택영역 변경
		else if(e.key === 'ArrowDown' && e.shiftKey) {
			if(selectedAnyBlocks)
				changeSelection('DOWN');
		}
	};

	/** @param e {KeyboardEvent<HTMLDivElement>} */
	const keyUpHandler = e => {
		setEnableExpandSelection(false);
	};

	useEffect(() => {
		document.addEventListener('keydown', keydownHandler);
		document.addEventListener('keyup', keyUpHandler);
		return () => {
			document.removeEventListener('keydown', keydownHandler);
			document.removeEventListener('keyup', keyUpHandler);
		};
	}, [keydownHandler]);

	if(noteDetailLoading || !noteData) return <span>로딩중</span>;
	if(loadNoteDetailError) return <span>에러</span>;
	if(noteDetailLoaded && noteData) {
		return (
			<DragDropProvider onDragEnd={e => console.log(e)}>
				{noteData.blocks.map(block => <NoteBlock key={block.blockId} data={block} enableExpandSelection={enableExpandSelection} />)}
			</DragDropProvider>
		);
	}
}
