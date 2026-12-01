import { useDraggable }        from "@dnd-kit/react";
import { imgSrc }              from "api/asset/route/img";
import clsx                    from "clsx";
import styles                  from 'components/note/block/blocks.module.css';
import { TextBlock }           from "components/note/block/text/text";
import React, { useState }     from 'react';
import { useBlockSelectStore } from "stores/note/block/useBlockSelectStore";
import { useEditModeStore }    from "stores/note/edit-mode/useEditModeStore";

/**
 *
 * @param props
 * @param props.data {NoteBlock}
 */
export function NoteBlock(props) {

	const {
		data, enableExpandSelection
	} = props;

	const BLOCK_TYPE = data.blockType.toUpperCase();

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

	/** @param e {MouseEvent<HTMLDivElement>} */
	const expandHandler = e => {
		if(!isSelected && enableExpandSelection) {
			e.preventDefault();
			e.stopPropagation();
			expandSelection(data.order);
		}
	};

	return (
		<div ref={blockRef} className={styles.NoteBlock} style={{ "--depth": data.depth }} onMouseOver={showHandle} onMouseLeave={() => setHoverOnBlock(false)} onClickCapture={expandHandler}>
			{/* 버튼 영역 */}
			<div className={styles.HandleArea}>
				<InsertBlockButton visible={hoverOnBlock && editable} />
				<BlockHandle ref={handleRef} visible={hoverOnBlock && editable} onClick={() => {}} />
			</div>

			{/* 블록 영역 */}
			<div className={styles.BlockWrapper}>
				{/*{BLOCK_TYPE === "TEXT" && <TextBlock id={id} text={children.toString()} editable={editable} focus={focus} />}*/}
				{/*{BLOCK_TYPE === "H1" && <H1 editable={editable} focus={focus}>{children}</H1>}*/}
				{/*{BLOCK_TYPE === "H2" && <H2 editable={editable} focus={focus}>{children}</H2>}*/}
				{/*{BLOCK_TYPE === "H3" && <H3 editable={editable} focus={focus}>{children}</H3>}*/}
				{/*{BLOCK_TYPE === "H4" && <H4 editable={editable} focus={focus}>{children}</H4>}*/}
				{/*{BLOCK_TYPE === "H5" && <H5 editable={editable} focus={focus}>{children}</H5>}*/}
				{/*{BLOCK_TYPE === "H6" && <H6 editable={editable} focus={focus}>{children}</H6>}*/}
				<TextBlock id={data.blockId} parent={data.parentId} order={data.order} text={data.content} style={{ userSelect: enableExpandSelection ? 'none' : 'text' }} />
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
