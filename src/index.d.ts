export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface HtmlToPdfInput {
	/** PDF로 만들 HTML 코드 전체입니다. 공백만 있으면 중단됩니다. 한글이 깨지지 않도록 `<meta charset="utf-8">`를 넣는 것을 권장합니다. */
	html: string;
	/** 페이지 번호 표시 여부입니다. `1`: 표시, `0` 또는 생략: 표시하지 않음. */
	pagination?: number;
}
/** HTML을 PDF로 변환 */
export function htmlToPdf(input: HtmlToPdfInput, options?: ApickOptions): Promise<ApickResponse>;

export interface DocxToPdfInput {
	/** 변환할 DOCX 파일 한 개입니다. */
	docx: Buffer | Uint8Array | Blob | { path: string };
}
/** DOCX를 PDF로 변환 */
export function docxToPdf(input: DocxToPdfInput, options?: ApickOptions): Promise<ApickResponse>;

export interface PdfToDocxInput {
	/** 변환할 PDF 파일 한 개입니다. */
	pdf: Buffer | Uint8Array | Blob | { path: string };
}
/** PDF를 DOCX로 변환 */
export function pdfToDocx(input: PdfToDocxInput, options?: ApickOptions): Promise<ApickResponse>;

export interface PdfToImageInput {
	/** 이미지로 바꿀 PDF 파일 한 개입니다. 모든 페이지를 변환합니다. */
	pdf: Buffer | Uint8Array | Blob | { path: string };
}
/** PDF를 이미지로 변환 */
export function pdfToImage(input: PdfToImageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface MergePdfInput {
	/** 결과에서 가장 앞에 올 PDF 파일입니다. */
	pdf1: Buffer | Uint8Array | Blob | { path: string };
	/** 두 번째로 이어 붙일 PDF 파일입니다. */
	pdf2: Buffer | Uint8Array | Blob | { path: string };
	/** 세 번째 PDF 파일입니다. 더 합치려면 `pdf4`, `pdf5` … 처럼 번호를 이어서 보냅니다. */
	pdf3?: Buffer | Uint8Array | Blob | { path: string };
}
/** PDF 합치기 */
export function mergePdf(input: MergePdfInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	htmlToPdf(input: HtmlToPdfInput, options?: ApickOptions): Promise<ApickResponse>;
	docxToPdf(input: DocxToPdfInput, options?: ApickOptions): Promise<ApickResponse>;
	pdfToDocx(input: PdfToDocxInput, options?: ApickOptions): Promise<ApickResponse>;
	pdfToImage(input: PdfToImageInput, options?: ApickOptions): Promise<ApickResponse>;
	mergePdf(input: MergePdfInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof htmlToPdf;
export default main;
