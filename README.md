# TypeScript Vue3 Portfolio

Vue 3 + TypeScriptで構築した技術ポートフォリオです。ヒーロー／スキル／経験／プロジェクト／実績サマリ／コンタクトといった各セクションをデータ駆動で管理し、コンポーネント間で型安全に共有しています。

## 技術スタック

- Vue 3（`<script setup>` + Composition API）
- TypeScript
- Vite
- PostCSS / カスタムデザインシステム

## 主な見どころ

- **データ駆動構成**：`src/data/portfolio.ts`で定義したデータを各セクションへPropsで受け渡し。
- **テーマ切り替え**：ライト／ダークテーマをローカルストレージに保持し再訪時に復元。
- **スキルフィルタ**：レベル別タブでスキルセットを瞬時に切り替え。
- **プロジェクトフィルタ**：ドメイン別のフィルタによりB2B/B2C/R&D案件を俯瞰。
- **レスポンシブレイアウト**：モバイル〜デスクトップまで段階的に最適化。

## セットアップ

```bash
npm install
npm run dev
npm run build
npm run preview
```

## ディレクトリ構成

- `src/types/portfolio.ts`：共有型定義
- `src/data/portfolio.ts`：ポートフォリオのマスターデータ
- `src/components`：セクションごとのUIコンポーネント
- `src/App.vue`：テーマ管理と全体レイアウト

## ライセンス

MIT License
