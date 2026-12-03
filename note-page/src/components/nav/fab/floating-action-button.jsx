import { imgSrc }          from "api/asset/route/img";
import React, { useState } from 'react';
import styles              from './floating-action-button.module.css';

/**
 *
 * @param param0
 * @param [props.borderRadius = "50%"] {string|number}
 * @param [props.size = 32] {string|number}
 * @param [props.children] {JSX.Element}
 */
export function Fab(props) {
	const { borderRadius, size, children } = props;

	const [active, setActive] = useState(false);

	if(!active) {
		return (
			<div className={styles.Fab__inactive} onMouseOver={() => setActive(true)}
			     style={{ '--br': borderRadius, '--fab-w': size, backgroundImage: `url(${imgSrc("/plus/plus_i_thick.svg")})` }}></div>
		);
	}

	return (
		<div className={styles.Fab__active} onMouseLeave={() => setActive(false)}>
			{children}
		</div>
	);
}