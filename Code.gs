/**
 * ===================================================
 * 도형 탐구 웹앱 - 서버 코드 (Code.gs)
 * ===================================================
 * Google Apps Script 웹앱의 진입점입니다.
 * 사용자가 배포된 URL에 접속하면 doGet()이 실행되어
 * HTML 페이지를 제공합니다.
 */

/**
 * 웹앱 진입점 함수
 * - 브라우저에서 웹앱 URL 접속 시 자동 호출됨
 * - Index.html 템플릿을 렌더링하여 반환
 * @return {HtmlOutput} 렌더링된 HTML 페이지
 */
function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('🔷 도형 탐구 웹앱')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * HTML 파일 포함(include) 헬퍼 함수
 * - Index.html에서 다른 HTML 파일(JS 스크립트)을 불러올 때 사용
 * - GAS에서는 .js 파일을 직접 사용할 수 없으므로
 *   <script> 태그가 포함된 .html 파일로 분리하고 이 함수로 포함함
 * 
 * 사용법 (Index.html 내부):
 *   <?!= include('App'); ?>
 *   <?!= include('Tools'); ?>
 *   <?!= include('UI'); ?>
 * 
 * @param {string} filename - 포함할 HTML 파일명 (확장자 제외)
 * @return {string} 해당 HTML 파일의 내용
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
