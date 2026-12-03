import React  from 'react';
import styles from "./modal.module.css";

/**
 *
 * @param param0
 * @param param0.blur {string|number}
 * @param param0.children {JSX.Element}
 */
export function Modal({ blur, children }) {
	const style = {
		"--blur": blur,
	};
	return (
		<div className={styles.Modal__wrapper} style={style}>
			<div className={styles.Modal__contents}>{children}</div>
		</div>
	);
}

