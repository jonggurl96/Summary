import clsx                    from "clsx";
import styles                  from 'components/note/block/text/text.module.css';
import { useBlockSelectStore } from "stores/note/block/useBlockSelectStore";

/**
 *
 * @param param0
 * @param param0.id {string}
 * @param [props.parent] {string}
 * @param param0.order {number}
 * @param param0.text {string}
 * @param param0.style {React.CSSProperties}
 * @param param0.children {React.JSX.Element}
 * @returns {React.JSX.Element}
 * @constructor
 */
export function TextBlock(props) {

	const { id, parent, order, text, style = {}, children } = props;

	const { focusBlock, focus } = useBlockSelectStore();

	const isFocused = focusBlock === id;

	const enablePlaceholder = !text && isFocused;

	const enableExpandSelection = useBlockSelectStore(state => state.enableExpandSelection);

	return (
		<div data-block-id={id}
		     data-parent={parent}
		     data-order={order}
		     className={clsx(styles.TextBlock, enablePlaceholder && styles.TextBlockPlaceholder)}
		     style={Object.assign(style, { userSelect: enableExpandSelection ? 'none' : 'text' })}
		     onBlur={() => focus(null)}
		     onClick={() => focus(id)}>
			{children || text}
		</div>
	);
}
