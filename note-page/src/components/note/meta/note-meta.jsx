import { CaptionTable, TableTd, TableTh, TableTr } from "components/table/table";
import { useNoteDetailStore }                      from "stores/note/detail/useNoteDetailStore";
import { useCommonStore }                          from "stores/useCommonStore";

export function NoteMetadata() {

	const {
		isLoading: noteDetailLoading,
		data     : metadata,
		error    : loadNoteDetailError,
	} = useCommonStore(useNoteDetailStore);

	const { createdBy, createdAt, updatedBy, updatedAt, readCnt } = metadata;

	return (
		<CaptionTable caption="메타데이터" contentError={loadNoteDetailError}>
			<TableTr>
				<TableTh>작성자</TableTh>
				<TableTd loading={noteDetailLoading}>{createdBy}</TableTd>
				<TableTh>작성일시</TableTh>
				<TableTd loading={noteDetailLoading} autoNewline={true}>{createdAt.toISOString()}</TableTd>
			</TableTr>
			<TableTr>
				<TableTh>수정자</TableTh>
				<TableTd loading={noteDetailLoading}>{updatedBy}</TableTd>
				<TableTh>수정일시</TableTh>
				<TableTd loading={noteDetailLoading} autoNewline={true}>{updatedAt.toISOString()}</TableTd>
			</TableTr>
			<TableTr>
				<TableTh>조회권한</TableTh>
				<TableTd loading={noteDetailLoading}>조회가능</TableTd>
				<TableTh>조회수</TableTh>
				<TableTd loading={noteDetailLoading}>{readCnt}</TableTd>
			</TableTr>
		</CaptionTable>
	);
}