import clsx                     from "clsx";
import { ErrorIconMessage }     from "components/message/with-icon";
import { useMemo }              from "react";
import { useScrollHeaderStore } from "stores/note/block/header/useScrollHeaderStore";
import { useNoteDetailStore }   from "stores/note/detail/useNoteDetailStore";
import { useCommonStore }       from "stores/useCommonStore";
import { HEADER_TYPES }         from "vars/variables";
import styles                   from "./table-of-contents.module.css";

export function Toc() {

	const {
		isLoading: noteDetailLoading,
		data     : noteDetail,
		error    : loadNoteDetailError,
	} = useCommonStore(useNoteDetailStore);

	const sortedHeaders = useMemo(() => {
		const sortedHeaders = noteDetail.blocks.filter(block => HEADER_TYPES.includes(block.blockType))
			.map(({ blockId, blockType, content, order }) => ({ blockId, blockType, content, order, depth: Number(blockType.replace("H", "")) }));
		sortedHeaders.sort((a, b) => a.order - b.order);
		return sortedHeaders;
	}, [noteDetail]);

	const linkToBlock = blockId => {
		document.querySelector(`[data-block-id="${blockId}"]`).scrollIntoView({ behavior: 'smooth' });
	};

	const scrollBlockId = useScrollHeaderStore(state => state.blockId);

	if(loadNoteDetailError) return <ErrorIconMessage message="Error loading note" />;

	return (
		<div className={styles.Toc}>
			<div className={styles.Toc__container}>
				{sortedHeaders.map(({ blockId, blockType, content, order, depth }) => (
					<div key={blockId} className={clsx(styles.Toc__wrapper, scrollBlockId === blockId && styles.Toc___wrapper_scroll_header)}>
						<div className={styles.Toc__contents}>

							{/* header level tag area */}
							<div className={styles.Toc__header_tag_area} style={{ "--depth": depth }}>
								<span className={styles.Toc__header_level}>{blockType.toLowerCase()}</span>
							</div>

							<div className={styles.Toc__header_link_area} onClick={() => linkToBlock(blockId)}>
								{noteDetailLoading ? (
									<div className="skeleton"></div>
								) : (
									<>
										{/* header level link */}
										<span className={styles.Toc__header_link}>{content}</span>

										<div className={styles.Toc__header_link_dot}></div>

										{/* 공백 */}
										<div className={styles.Toc__header_item_end}>
											Line.{order}
										</div>
									</>
								)}

							</div>

						</div>
					</div>
				))}
			</div>

		</div>
	);
}

