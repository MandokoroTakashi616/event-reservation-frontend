# イベント予約管理システム

  ## プロジェクト概要
  このプロジェクトは、イベントの作成・管理・予約が行えるWebアプリケーションです。管理者はイベントの作成・編集・削除ができ、一般ユーザーは公開されたイベントを閲覧・予約できます。

## 主な機能
- イベント一覧表示（一般ユーザー向け）
- イベント詳細表示
- イベントの作成・編集・削除（管理者機能）
- イベントの検索・フィルタリング
- ログイン機能

## 認証・権限設計（フロント）

- **AuthGuard（全体）**: `src/components/AuthGuard.tsx`
  - `/login` 以外の全ページで `localStorage.token` が無ければ `/login` に強制リダイレクト。
  - `src/app/layout.tsx` で全体をラップ。
- **ログイン**: `src/app/login/page.tsx`
  - 成功時に `localStorage.token` と `localStorage.user` を保存。
  - `role` に応じて遷移先を分岐。
    - ADMIN → `/admin/events`
    - USER → `/`
- **管理画面ガード**: `src/app/admin/layout.tsx`
  - `localStorage.user.role !== 'ADMIN'` の場合 `/` に遷移、未ログインは `/login` へ。
- **ログアウト**: `src/components/LogoutButton.tsx`
  - `localStorage` の `token` と `user` を削除し `/login` へ。
  - 管理画面サイドバーと、一般ユーザー用ヘッダーに配置。

## 画面構成とナビゲーション

- **トップ（一般向け）**: `src/app/page.tsx`
  - イベント一覧を表示。各イベントの詳細へ遷移可能。
- **イベント詳細（一般向け）**: `src/app/events/[id]/page.tsx`
  - イベント情報の表示と「予約する」導線（`/events/[id]/reserve`）。
- **予約フロー（一般向け）**
  - 予約ページ: `src/app/events/[id]/reserve/page.tsx`
    - ログイン中ユーザーの `user.id` と `event.id` で予約作成（`POST /reservations`）。
  - 完了ページ: `src/app/events/[id]/reserve/complete/page.tsx`
    - 文言を整備し、`/reservations` へのリンクを表示。
  - 予約一覧: `src/app/reservations/page.tsx`
    - `GET /reservations?userId={id}` のレスポンス（`eventTitle`, `eventDate`）をテーブル表示。
    - ページ先頭に「戻る」ボタンを追加（前画面へ）。
- **一般ユーザー用ヘッダー**: `src/components/AppHeader.tsx`
  - `/login` と `/admin/*` では非表示。
  - 「予約一覧」ボタンと「ログアウト」ボタンを配置。

- **管理画面レイアウト**: `src/app/admin/layout.tsx`
  - サイドメニュー（トグル開閉、ログアウトボタン付き）。
  - メニュー項目:
    - イベント管理: `/admin/events`
    - 予約一覧: `/admin/reservations`（アイコン: `ListChecks`）
    - ユーザー管理: `/admin/users`

- **管理: 予約一覧**: `src/app/admin/reservations/page.tsx`
  - `GET /reservations/all` のレスポンス（`userName`, `eventTitle`）を表示。

## API 連携（フロント）

- **APIクライアント**: `src/lib/api.ts`
  - `localStorage.token` が存在する場合、自動で `Authorization: Bearer <token>` を付与（GET/POST/PUT/DELETE）。
  - `credentials: 'include'` は維持（Cookieベースの互換性確保）。

- **利用エンドポイント（主要）**
  - `POST /auth/login`（ログイン）
  - `GET /events`, `GET /events/{id}`（イベント取得）
  - `POST /events`, `PUT /events/{id}`, `DELETE /events/{id}`（管理）
  - `POST /reservations`（予約作成）
  - `GET /reservations?userId={id}`（ユーザーの予約一覧: `eventTitle`, `eventDate`）
  - `GET /reservations/all`（管理者用: 全予約一覧: `userName`, `eventTitle`）

## 役割別の動作フロー

- **一般ユーザー**
  - ログイン → トップ（イベント一覧）
  - イベント詳細 → 予約する → 完了 → 予約一覧
  - ヘッダーから「予約一覧」や「ログアウト」利用可

- **管理者**
  - ログイン → `/admin/events`
  - サイドメニューから「イベント管理」「予約一覧」「ユーザー管理」に遷移
  - 非管理者で `/admin/*` にアクセスするとトップへ戻る

## 今後の拡張候補

- **予約キャンセルの導線**
  - 一覧レスポンスに `reservationId` を含める、もしくは `DELETE /reservations?userId=..&eventId=..` のようなAPIを追加すると、
    一般/管理の両画面でキャンセルボタンを実装可能。
- **エラー処理の強化**
  - `api.ts` で `401` を検出して自動ログアウト or 再ログイン誘導。
- **SSR/ミドルウェア**
  - 現状は影響最小化のためクライアントサイドガード。必要に応じて `middleware.ts` やサーバーコンポーネントでの保護も検討可能。
