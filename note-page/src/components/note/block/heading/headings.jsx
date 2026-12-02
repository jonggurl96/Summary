import styles        from "components/note/block/heading/headings.module.css";
import { TextBlock } from "components/note/block/text/text";
import React         from "react";


export function Heading({ content }) {
	return (
		<div className={styles.HeadingWrapper}>
			<div className={styles.HeadingContentWrapper}>
				<div className={styles.HeadingTagWrapper}>
					<TextBlock id={content.blockId} parent={content.parentId} order={content.order}>
						<>
							{content.blockType === "H1" && <h1 className={styles.Heading}>{content.content}</h1>}
							{content.blockType === "H2" && <h2 className={styles.Heading}>{content.content}</h2>}
							{content.blockType === "H3" && <h3 className={styles.Heading}>{content.content}</h3>}
							{content.blockType === "H4" && <h4 className={styles.Heading}>{content.content}</h4>}
							{content.blockType === "H5" && <h5 className={styles.Heading}>{content.content}</h5>}
							{content.blockType === "H6" && <h6 className={styles.Heading}>{content.content}</h6>}
						</>
					</TextBlock>
				</div>
			</div>
		</div>
	);
}
