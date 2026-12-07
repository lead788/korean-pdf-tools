'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	htmlToPdf: { path: "/rest/html_to_pdf", method: "POST" },
	docxToPdf: { path: "/rest/docx_to_pdf", method: "POST" },
	pdfToDocx: { path: "/rest/pdf_to_docx", method: "POST" },
	pdfToImage: { path: "/rest/pdf_to_image", method: "POST" },
	mergePdf: { path: "/rest/pdf_merge", method: "POST" },
};

/** HTML을 PDF로 변환 */
function htmlToPdf(input, options) {
	return request(OPS.htmlToPdf, input, options);
}

/** DOCX를 PDF로 변환 */
function docxToPdf(input, options) {
	return request(OPS.docxToPdf, input, options);
}

/** PDF를 DOCX로 변환 */
function pdfToDocx(input, options) {
	return request(OPS.pdfToDocx, input, options);
}

/** PDF를 이미지로 변환 */
function pdfToImage(input, options) {
	return request(OPS.pdfToImage, input, options);
}

/** PDF 합치기 */
function mergePdf(input, options) {
	return request(OPS.mergePdf, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		htmlToPdf: bind(htmlToPdf),
		docxToPdf: bind(docxToPdf),
		pdfToDocx: bind(pdfToDocx),
		pdfToImage: bind(pdfToImage),
		mergePdf: bind(mergePdf),
	};
}

module.exports = htmlToPdf;
module.exports.default = htmlToPdf;
Object.assign(module.exports, { htmlToPdf, docxToPdf, pdfToDocx, pdfToImage, mergePdf, createClient, ApickError });
