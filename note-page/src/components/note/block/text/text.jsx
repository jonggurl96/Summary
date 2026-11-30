import clsx                    from "clsx";
import styles                  from 'components/note/block/text/text.module.css';
import { useBlockSelectStore } from "stores/note/block/useBlockSelectStore";

/**
 *
 * @param props
 * @param props.id {string}
 * @param [props.parent] {string}
 * @param props.text {string}
 * @param props.style {React.CSSProperties}
 * @returns {React.JSX.Element}
 * @constructor
 */
export function TextBlock({ id, parent, text, style }) {

	const focusBlock = useBlockSelectStore(state => state.focusBlock);

	const focus = useBlockSelectStore(state => state.focus);

	const isFocused = focusBlock === id;

	const enablePlaceholder = !text && isFocused;

	return (
		<div data-block-id={id}
		     data-parent={parent}
		     className={clsx(styles.TextBlock, enablePlaceholder && styles.TextBlockPlaceholder)}
		     style={style}
		     onClick={() => focus(id)}>
			{text}
		</div>
	);
}
