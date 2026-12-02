import './App.css';
import { imgSrc }                                            from "api/asset/route/img";
import Accordion                                             from "components/accordion/Accordion";
import { ErrorIconMessage }                                  from "components/message/with-icon";
import { Fab }                                               from "components/nav/fab/floating-action-button";
import { NoteContents }                                      from "components/note/contents/contents";
import { NoteMetadata }                                      from "components/note/meta/note-meta";
import { Toc }                                               from "components/note/toc/table-of-contents";
import AppContainer                                          from "components/template/container/AppContainer";
import AppFooter                                             from "components/template/footer/AppFooter";
import AppHeader                                             from "components/template/header/AppHeader";
import AppLeftSide                                           from "components/template/side/AppLeftSide";
import AppRightSide                                          from "components/template/side/AppRightSide";
import { Tree }                                              from "components/tree/Tree";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useScrollHeaderStore }                              from "stores/note/block/header/useScrollHeaderStore";
import { useBlockCommandStore }                              from "stores/note/block/useBlockCommandStore";
import { useBlockSelectStore }                               from "stores/note/block/useBlockSelectStore";
import { useNoteDetailStore }                                from "stores/note/detail/useNoteDetailStore";
import { useEditModeStore }                                  from "stores/note/edit-mode/useEditModeStore";
import { useDirectoryStore }                                 from "stores/note/path/useDirectoryStore";
import { useCommonStore }                                    from "stores/useCommonStore";
import { HEADER_TYPES }                                      from "vars/variables";

const SLIDE_LEFT_BUTTON_IMG_SRC = imgSrc("/arrows/first_arrow.svg");

const SLIDE_RIGHT_BUTTON_IMG_SRC = imgSrc("/arrows/end_arrow.svg");

const MANUAL_ID = "MANUAL";

const samplepath = "/sample/path";

export default function App() {

	const userId = 'SYSTEM';

	const {
		isLoading: directoryLoading,
		data     : noteHierarchy,
		error    : loadError
	} = useCommonStore(useDirectoryStore);

	const [leftVisible, setLeftVisible] = useState(true);

	const [manual, setManual] = useState(MANUAL_ID);

	const {
		data     : noteDetail,
		fetchData: loadNoteDetail
	} = useCommonStore(useNoteDetailStore);

	const headerBlockIds = useMemo(() => {
		const headerBlocks = noteDetail.blocks.filter(block => HEADER_TYPES.includes(block.blockType));
		return headerBlocks.sort((a, b) => a.order - b.order).map(block => block.blockId);
	}, [noteDetail]);

	useEffect(() => {
		loadNoteDetail(manual);
	}, [manual]);

	/**
	 *
	 * @param id {string} note id / folder id
	 * @param type {"NOTE"|"FOLDER"}
	 */
	const clickTree = (id, type) => {
		if(type === "NOTE") {
			setManual(id);
		}
		else if(type === "FOLDER") {
			console.log(`${id} folder clicked`);
		}
	};

	const {
		fetchData: loadEditMode,
		isIdle   : editModeIdle,
		isLoading: editModeLoading,
		data     : editMode,
		error    : loadEditModeError,
		dispatch : dispatchEditMode
	} = useCommonStore(useEditModeStore);

	const setMaximumOrder = useBlockSelectStore(state => state.setMaximumOrder);

	useEffect(() => {
		if(editModeIdle)
			loadEditMode(userId);
	}, [editModeIdle, loadEditMode, userId]);

	const changeEditMode = (modeId) => {
		dispatchEditMode({ ...editMode, selected: modeId });
	};

	useEffect(() => {
		if(noteDetail) {
			setMaximumOrder(noteDetail.blocks.length);
		}

	}, [noteDetail, setMaximumOrder]);

	const {
		isIdle   : commandLoadIdle,
		isLoading: commandLoading,
		isLoaded : commandLoaded,
		error    : commandLoadError,
		data     : blockCommands
	} = useCommonStore(useBlockCommandStore);

	const findCommand = useBlockCommandStore(state => state.findCommand);

	const focus = useBlockSelectStore(state => state.focus);

	const noteContentRef = useRef(null);

	// selection change event handler
	const selectionChangeHandler = useCallback(() => {
		const selection = window.getSelection();
		if(!selection) {
			focus(null);

		}
		if(noteContentRef.current.contains(selection.focusNode)) {
			const element = selection.focusNode instanceof Element ? selection.focusNode : selection.focusNode?.parentElement;
			const blockId = element?.closest("[data-block-id]").getAttribute('data-block-id');
			focus(blockId);
		}
	}, [focus, noteContentRef]);

	useEffect(() => {
		if(!noteContentRef.current) return;
		document.addEventListener('selectionchange', selectionChangeHandler);
		return () => {
			document.removeEventListener('selectionchange', selectionChangeHandler);
		};
	}, [selectionChangeHandler]);

	const setScrollBlockId = useScrollHeaderStore(state => state.setScrollBlockId);

	// div.below-header scroll handler
	const belowHeaderScrollHandler = useCallback(() => {
		const foundIndex = headerBlockIds.findLastIndex(blockId => {
			const headerEl = document.querySelector(`[data-block-id="${blockId}"]`);
			const headerTop = headerEl.getBoundingClientRect().top;
			return headerTop < 120;
		});

		setScrollBlockId(headerBlockIds[foundIndex === -1 ? 0 : foundIndex]);
	}, [headerBlockIds, setScrollBlockId]);

	return (
		<AppContainer>
			<AppHeader />
			<div className="below-header" onScroll={belowHeaderScrollHandler}>
				<main className="app-main">

					{/* 왼쪽 폴더 메뉴 영역 */}
					<AppLeftSide leftVisible={leftVisible} userId={userId}>
						<div className="app-left-slide-header" style={{ justifyContent: leftVisible ? 'space-between' : 'center' }}>
							{leftVisible && <h1>파일찾기</h1>}
							<button className="app-left-slide-close-button" onClick={() => setLeftVisible(!leftVisible)}>
								<img src={leftVisible ? SLIDE_LEFT_BUTTON_IMG_SRC : SLIDE_RIGHT_BUTTON_IMG_SRC} alt="폴더구조 메뉴 닫기 버튼" />
							</button>
						</div>

						<hr />

						<div className="app-left-slide-body">
							{directoryLoading && "로딩중"}
							{noteHierarchy && (<Tree data={noteHierarchy} minimize={!leftVisible} onClick={clickTree} />)}
							{loadError && <ErrorIconMessage message={loadError} />}
						</div>
					</AppLeftSide>

					{/* 가운데 노트 영역 */}
					<article className="app-content">
						<div className="app-content-body">

							{/* 노트 제목 영역 */}
							<div className="app-content-header">
								<h1>노트 제목</h1>
								<div className="app-content-meta">
									{samplepath && <span className="app-content-breadcrumb">{samplepath}</span>}
									<div className="note-editmode-area">
										{editModeLoading && <span>로딩중</span>}
										{editMode && (
											<>
												<div className="note-editmode-button-mask"
												     style={{ left: `calc(100% / 3 * ${editMode.modes.findIndex(mode => mode.id === editMode.selected)})` }} />
												{editMode.modes.map(mode => (
													<div key={mode.id}
													     className="note-editmode-button"
													     onClick={() => changeEditMode(mode.id)}
													     title={mode.name}>
														<img src={imgSrc(mode.iconPath)} alt={mode.description} />
													</div>
												))}
											</>
										)}
										{loadEditModeError && <ErrorIconMessage message={loadEditModeError} />}
									</div>
								</div>
							</div>

							{/* 노트 내용 영역 */}
							<div ref={noteContentRef} className="note-content-area">
								<div className="note-content-area-back">
									<div className="note-content-side"></div>
									<div className="note-content-surface"></div>
									<div className="note-content-side"></div>
								</div>
								<NoteContents />
							</div>

						</div>
					</article>

					{/* 오른쪽 메타데이터 영역 */}
					<AppRightSide>
						<Accordion title="Metadata">
							<NoteMetadata />
						</Accordion>
					</AppRightSide>

				</main>
				<AppFooter>footer</AppFooter>
			</div>
			<Fab>
				<Toc />
			</Fab>
		</AppContainer>
	);
}
