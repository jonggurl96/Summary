import clsx                    from "clsx";
import styles                  from 'components/note/block/text/text.module.css';
import { useBlockSelectStore } from "stores/note/block/useBlockSelectStore";

/**
 *
 * @param props
 * @param props.id {string}
 * @param props.text {string}
 * @param props.editable {boolean}
 * @param props.style {React.CSSProperties}
 * @param props.order {number}
 * @returns {React.JSX.Element}
 * @constructor
 */
export function TextBlock({ id, text, editable, style, order }) {

	const focusBlock = useBlockSelectStore(state => state.focusBlock);

	const focus = useBlockSelectStore(state => state.focus);

	const isFocused = focusBlock === id;

	const enablePlaceholder = !text && isFocused;

	return (
		<div data-block-id={id} className={clsx(styles.TextBlock, enablePlaceholder && styles.TextBlockPlaceholder)} style={style} data-block-order={order}
		     onFocus={() => console.log("id")}
		     onClick={() => focus(id)}>
			{text}
		</div>
	);
}
