import { useDraggable }                       from "@dnd-kit/react";
import { imgSrc }                             from "api/asset/route/img";
import clsx                                   from "clsx";
import styles                                 from 'components/note/block/blocks.module.css';
import { Heading }                            from "components/note/block/heading/headings";
import { TextBlock }                          from "components/note/block/text/text";
import { motion }                             from "framer-motion";
import React, { useEffect, useRef, useState } from 'react';
import { createPortal }                       from "react-dom";
import { useBlockCommandStore }               from "stores/note/block/useBlockCommandStore";
import { useBlockSelectStore }                from "stores/note/block/useBlockSelectStore";
import { useEditModeStore }                   from "stores/note/edit-mode/useEditModeStore";
import { useCommonStore }                     from "stores/useCommonStore";
import { HEADER_TYPES }                       from "vars/variables";

/**
 *
 * @param param0
 * @param param0.data {NoteBlock}
 */
export function NoteBlock({ data }) {

	const [hoverOnBlock, setHoverOnBlock] = useState(false);

	const showHandle = () => {
		if(!editable) return;
		setHoverOnBlock(true);
	};

	const [hoverOnCommentArea, setHoverOnCommentArea] = useState(false);

	const editable = useEditModeStore(state => state.isEditable());

	const { ref: blockRef, handleRef } = useDraggable({ id: data.blockId });

	const isSelected = useBlockSelectStore(state => state.isSelected(data.order));

	const expandSelection = useBlockSelectStore(state => state.expandSelection);

	const enableExpandSelection = useBlockSelectStore(state => state.enableExpandSelection);

	const shortcutSample = useBlockCommandStore(state => state.findShortcutSample(data.blockType));

	/** @param e {MouseEvent<HTMLDivElement>} */
	const expandHandler = e => {
		if(!isSelected && enableExpandSelection) {
			e.preventDefault();
			e.stopPropagation();
			expandSelection(data.order);
		}
	};

	return (
		<div ref={blockRef} style={{ "--depth": data.depth }}
		     className={clsx(styles.NoteBlock, HEADER_TYPES.includes(data.blockType) && styles.HeaderNoteBlock)}
		     onMouseOver={showHandle} onMouseLeave={() => setHoverOnBlock(false)} onClickCapture={expandHandler}>

			{/* 버튼 영역 */}
			<div className={styles.HandleArea}>
				<InsertBlockButton visible={hoverOnBlock && editable} />
				<BlockHandle ref={handleRef} visible={hoverOnBlock && editable} onClick={() => {}} />
			</div>

			{/* 블록 영역 */}
			<div className={styles.BlockWrapper}>
				{/*hoverOnBlock &&*/ editable && <ShortcutBadge commandType={data.blockType} shortcut={shortcutSample} />}
				{HEADER_TYPES.includes(data.blockType) && <Heading content={data} />}
				{data.blockType === "TEXT" && <TextBlock id={data.blockId} parent={data.parentId} order={data.order} text={data.content} />}
				{/* mask */}
				{isSelected && <div className={styles.BlockMask}></div>}
			</div>

			{/* 답글 영역 */}
			<div className={styles.CommentButtonArea} onMouseOver={() => setHoverOnCommentArea(true)} onMouseLeave={() => setHoverOnCommentArea(false)} tabIndex={-1}>
				{hoverOnCommentArea && <div className={clsx(styles.BlockButton, styles.BlockButtonWrapper)}
				                            style={{ backgroundImage: `url(${imgSrc("/balloons/balloon_plus_i.svg")})` }}
				                            title="댓글"></div>}
			</div>

		</div>
	);
}

/**
 *
 * @param param0
 * @param param0.commandType {BlockTypes}
 * @param param0.shortcut {string}
 */
function ShortcutBadge({ commandType, shortcut }) {

	const ref = useRef(null);

	const [clicked, setClicked] = useState(false);

	const { data: commands } = useCommonStore(useBlockCommandStore);

	useEffect(() => {
		if(!clicked) return;
		createPortal(
			<motion.div className={styles.Blocks__change_type_dropdown}
			            initial={{ height: 0 }}
			            animate={{ height: "auto" }}
			            exit={{ height: 0 }}
			            transition={{ duration: 0.2 }}>
				<ul className={styles.Blocks__change_type_dropdown__inner}>
					{commands.map((command) => (
						<li key={command.blockType} className={clsx(styles.Blocks__change_type_dropdown__inner_li, commandType === command.blockType && styles.Blocks__change_type_dropdown__inner_active)}>
							{command.typeDescription}
						</li>
					))}
				</ul>
			</motion.div>,
			document.body
		);
	}, [clicked]);

	return (
		<div ref={ref} className={styles.ShortcutSampleBadge} onClick={() => setClicked(true)}>
			{shortcut}
		</div>
	);
}

function InsertBlockButton({ visible, ...rest }) {
	return (
		<div className={styles.BlockButtonWrapper} {...rest} tabIndex={-1}>
			{visible && <div className={styles.BlockButton} style={{ backgroundImage: `url(${imgSrc("/plus/plus_i.svg")})` }}></div>}
		</div>
	);
}

function BlockHandle({ ref, visible, onClick, ...rest }) {
	return (
		<div ref={ref} className={styles.BlockButtonWrapper} onClick={onClick} tabIndex={-1} {...rest}>
			{visible && <div className={styles.BlockButton} style={{ backgroundImage: `url(${imgSrc("/menu/hv-23.svg")})` }}></div>}
		</div>
	);
}
