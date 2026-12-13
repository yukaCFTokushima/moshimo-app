# 開発環境構築手順

## 必要なもの

- Node.js 18 以上（テストの実行とローカルサーバーに使用）
- Git

ビルドは不要です。

## ローカルで動かす

データは `fetch` で読み込むため、ファイルを直接ダブルクリックで開くと読み込めません。ローカルサーバーを使ってください。

```bash
git clone <このリポジトリのURL>
cd <リポジトリ名>
npm run serve        # http://localhost:8080 で起動
```

`npm run serve` は `npx http-server` を使います。Python がある場合は `python3 -m http.server 8080` でも構いません。

## テスト

```bash
npm test
```

`tests/validate-data.mjs` が data/ のJSONの整合性（参照先の存在、必須項目、確認日の有無など）を検査します。

## GitHub Pages で公開する

1. GitHub にリポジトリを作成し、このフォルダの中身をすべて push します
2. リポジトリの Settings → Pages → Build and deployment の Source を「GitHub Actions」にします
3. main ブランチに push すると `.github/workflows/pages.yml` がテストを実行し、成功すると公開されます

公開URLは `https://<ユーザー名>.github.io/<リポジトリ名>/` です。

## 画面の編集

画面の構成とスタイルは index.html の `<x-dc>` 内、画面の動作は末尾の `class Component` にあります。文章や制度情報は data/ のJSONを編集してください。
