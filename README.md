# 消費期限チェック

お菓子・カップ麺などの消費期限を、スタッフみんなで管理するアプリです。

- 画面：このリポジトリ（GitHub Pages）
- データ：Googleスプレッドシート（Google Apps Script の API 経由）

ファイル

- `index.html` … アプリ本体
- `sw.js` … 2回目以降をすぐ開くためのキャッシュ
- `manifest.json`, `icon-*.png` … ホーム画面に追加したときの名前とアイコン
- `zxing.min.js` … バーコード読み取り（@zxing/library 0.21.3, Apache License 2.0）
