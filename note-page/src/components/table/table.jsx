import clsx                        from "clsx";
import { ErrorIconMessage }        from "components/message/with-icon";
import React, { useRef, useState } from 'react';
import styles                      from "./table.module.css";

/**
 * @param param0
 * @param param0.style {React.CSSProperties}
 * @param param0.children {string}
 */
export function TableTr({ style, children }) {
	return <div className={styles.Tr} style={style}>{children}</div>;
}

export function TableTh({ style, children }) {
	return <div className={styles.Th} style={style}>{children}</div>;
}

/**
 * @param param0
 * @param param0.autoNewline {boolean}
 * @param param0.style {React.CSSProperties}
 * @param param0.loading {boolean}
 * @param param0.children {string|number}
 */
export function TableTd({ autoNewline, style, loading, children }) {
	return (
		<div className={clsx(styles.Td, autoNewline && 'auto-newline')} style={style}>
			{loading ? (
				<div className="skeleton"></div>
			) : <span>{children}</span>}
		</div>
	);
}

/** Table Component with caption. */
export function CaptionTable({ caption, contentError, children }) {

	const tableRef = useRef(null);

	const [captionInfo, setCaptionInfo] = useState({ show: false, top: 0, right: 0 });

	const showCaption = () => {
		const rect = tableRef.current.getBoundingClientRect();
		setCaptionInfo({ show: true, top: rect.bottom + 5, right: window.innerWidth - rect.right });
	};

	const hideCaption = () => setCaptionInfo({ show: false, top: 0, right: 0 });

	return (
		<>
			{contentError ? (
				<ErrorIconMessage message="데이터를 가져오지 못했습니다." />
			) : (
				<div ref={tableRef} className={styles.Table} onMouseOver={showCaption} onMouseLeave={hideCaption}>{children}</div>
			)}
			{captionInfo.show && <div className={styles.TableCaption}><span>{caption}</span></div>}
		</>
	);
}
