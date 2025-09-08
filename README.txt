医療DX実践講座 ランディングページ

作成者：Rioto3
作成日：2025年9月1日

概要
医療機関系eラーニング募集のためのランディングページシステム。
Reactベース静的サイト。

対象読者
- システム運用者・管理者
- ウェブサイト管理担当者

主要設定ファイル
public/media-data.json
メディアリンク、アナリティクス設定の集約ファイル。
以下の項目を設定可能：

- GA4_TRACKING_ID：Google Analytics 4のトラッキングID
- Instagram URL：@アカウント名部分
- Facebook URL：Facebookページ完全URL
- Udemy URL：各講座のUdemyページURL

Google Analytics 4設定手順
https://analytics.google.com/analytics/web/#/analysis/a367602166p504132586
1. GA4で新しいプロパティを作成
2. 測定IDを取得（G-XXXXXXXXXX形式）
3. media-data.jsonのGA4_TRACKING_IDを実際のIDに置換
4. サイトを再デプロイ

現在は仮設定ID使用中。

技術仕様
- フレームワーク：React（静的ビルド）
- デプロイ方式：静的ファイル（HTML/CSS/JS）
- レスポンシブ対応：完全対応
- ブラウザ対応：モダンブラウザ全般

サーバー要件
- 静的ファイルホスティング対応
- HTTPS推奨
- 帯域制限なし推奨（画像多数使用のため）

更新・保守
設定変更時はmedia-data.jsonを編集後、再ビルド・デプロイが必要。
