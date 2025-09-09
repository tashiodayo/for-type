/**
 * スプレッドシートを開いたときにカスタムメニューを追加します。
 */
function onOpen() {
  SpreadsheetApp.getUi()
      .createMenu('カスタムメニュー')
      .addItem('書式ごとコピーを実行', 'copyRangeWithFormatting')
      .addToUi();
}

/**
 * 指定された範囲のデータと書式を別の場所にコピーします。
 */
function copyRangeWithFormatting() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // --- ↓↓↓ ここを書き換えてください ↓↓↓ ---

  // コピー元のシートと範囲を指定
  const sourceSheetName = 'シート1';
  const sourceRangeString = 'Q18:V28';

  // コピー先のシートと、貼り付けを開始する左上のセルを指定
  const destinationSheetName = 'シート1';
  const destinationCellString = 'A1';

  // --- ↑↑↑ 設定はここまで ↑↑↑ ---

  // スクリプトの本体
  const sourceSheet = ss.getSheetByName(sourceSheetName);
  const destinationSheet = ss.getSheetByName(destinationSheetName);
  
  if (!sourceSheet || !destinationSheet) {
    Logger.log("指定されたシートが見つかりません。シート名を確認してください。");
    return;
  }

  const sourceRange = sourceSheet.getRange(sourceRangeString);
  const destinationRange = destinationSheet.getRange(destinationCellString);

  // 値、数式、書式のすべてをコピーします
  sourceRange.copyTo(destinationRange);
}