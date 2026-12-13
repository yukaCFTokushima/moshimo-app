# Handoff：もしも、の前に。（React・TypeScript・Vite 再実装）

## 概要

架空の人物の人生後半を疑似体験し、医療・介護・住まい・暮らしについて考えるきっかけをつくるスマートフォンファーストのWebアプリ。UDC2026（アクティビティ／医療・健康）応募用。ログイン・バックエンド・生成AIは使わず、GitHub Pagesで公開する。

## このフォルダのファイルについて

`prototype.dc.html` は HTML で作られた**動作する設計リファレンス**であり、本番コードとしてそのまま移植するものではない。リポジトリ直下の index.html は同じものを公開用に置いたもの。これを **React + TypeScript + Vite** で再実装すること。見た目・文言・画面遷移・データ構造はプロトタイプに合わせる。

ローカル確認：リポジトリ直下で `npm run serve` → http://localhost:8080/handoff/prototype.dc.html

## 忠実度

**ハイフィデリティ**。色・文字・余白・文言・挙動は確定。ピクセル単位で再現する。

## 推奨構成

```
src/
  main.tsx, App.tsx          画面状態（useReducer）とルーティング
  types.ts                   データ型（このフォルダの types.ts をそのまま使用）
  data/                      ../data/*.json を import（または public/data から fetch）
  screens/                   Top, About, Persona, Event, Outcome, Insight, Reflect, Next, Recap, Survey, End, Sources
  components/                Header, Progress, PrimaryButton, SecondaryButton, ChoiceCard, ResourceCard, Rating5, CheckOption
  lib/storage.ts             アンケート回答の localStorage 保存
  lib/export.ts              JSON / CSV / PDF（印刷）出力
tests/                       Vitest：分岐、戻る、回答保存・出力、データ整合性
```

- vite.config.ts の `base` をリポジトリ名に合わせる（例：`/moshimo-mae/`）
- データ整合性テストは既存の tests/validate-data.mjs を流用
- 画面ごとにURLは分けなくてよい（プロトタイプは単一ページ内の状態遷移）。ブラウザバックで「戻る」と同じ動きにする場合は history.pushState を使う

## 画面

共通レイアウト：本文は最大幅 560px・中央寄せ、左右 16px、上 20px／下 56px。各画面は縦並び（gap 14〜24px）。

### ヘッダー（全画面・sticky）
- 高さ最小 64px、背景 #FAF6EE、下線 1px #E7E0D2
- 左：「‹ 戻る」（トップ以外・履歴がある時）。中央：ロゴ（二つの楕円の吹き出し＋「もしも、の前に。」Zen Maru Gothic 700 17px）。右：「文字 大／文字 標準」トグル、「やめる」（体験中のみ → 終了画面へ）
- ボタン：高さ 44px 以上、角丸 999px、枠 2px #CFC6B4、白背景、15〜16px 太字
- 進捗バー（人物〜次の一歩）：6分割、達成 #1E5E5A／未達 #E2DACB、高さ 6px、右に「3/6 場面 2」などの文字表記（色だけに依存しない）

### 01 トップ
タイトル「もしも、の前に。」Zen Maru Gothic 700 40px＋黄色の下線（220×8px #F3D26B）、サブ「人生後半戦シミュレーター」17px #4E3F86。風景画像（46:17、角丸24px）。白カード（角丸24px、padding 28/22）に「誰かの人生を体験してみませんか？」27px／説明18px／「正解も不正解もありません。」#1E5E5A 太字。主ボタン「体験をはじめる ›」、副ボタン「このアプリについて」。所要時間とプライバシーの注記 15px。キャッチコピー 18px #4E3F86。

### このアプリについて
目的、ACPとの関係、「大切にしていること」6項目（✓付き）、「今あるもの（実装済み）」淡緑カード／「将来の構想（未実装）」ラベンダーカード（2列、狭幅で1列）。「データと出典を見る」「体験をはじめる」。

### 02 人物の紹介
「ある人の人生を体験します」。白カード：写真 104×114px 角丸18px、名前 28px＋「（架空の人物）」、年齢 22px。3列の属性（住まい／家族／家）、状況 19px。ラベンダーカードに本人の気持ち（Zen Maru Gothic 21px、かぎ括弧）。点線枠で「徳島県のいま」統計と出典。主ボタン「この人の人生を体験する ›」。

### 03／05 出来事
黄色のピル「場面 1」。場面2では前の選択に応じたつなぎ文（scenarios.json の bridges）。白カードに本文 20px。問い 24px。選択肢カード：最小高さ 72px、角丸20px、枠2px #DDD6C8（hover で #1E5E5A・背景 #F3F8F6）、左に 42px の円形アルファベット（#1E5E5A 地に白文字）、ラベル 19px 太字、サブ 15px。体験済みの選択肢には「体験済み」ラベル（点数・正誤は出さない）。注記「どれを選んでも大丈夫です。…」

### 04 選択による展開
選んだ選択肢の再掲 → 「その後の暮らし」白カード → 「よいところ」淡緑 #E5EFD9 → 「気をつけたいこと」淡黄 #FBF1D3 → 「利用できる可能性がある制度や支援」ラベンダー #ECE7F6（ピル）→ 「相談できる専門職」白（枠付きピル）→ 折りたたみ「関係する相談先・情報源を見る」（ResourceCard）。各ブロックに見出しを付け色だけに依存しない。注記「物語は架空です。…」。主ボタン「次の場面へ進む ›」（場面2では「体験をふりかえる ›」）、副ボタン「別の選択を体験する」。

### 06 気づき
複数選択のチェック項目（高さ60px、選択時は枠#1E5E5A＋✓）。未選択でも「次へ」可。

### 07 自分に置き換える
「もし、自分だったら。」30px。4つの問いそれぞれに任意のテキストエリア。保存・送信しない旨の注記。

### 08 話す・調べる
6項目のアコーディオン：話しはじめのことば／地域の相談窓口（相談窓口カテゴリ）／医療や介護の制度（検索サイト）／振り返り（Recap画面へ）／別の人生（準備中の説明＋もう一度）／今日はここまで（終了画面へ）。主ボタン「体験後アンケートへ ›」。

### 振り返り
選んだ選択、ほかに体験した選択、気づき、置き換えの回答を表示。保存しない旨の注記。

### 09 体験後アンケート
5問×5段階（1〜5のボタン、高さ52px、選択時 #1E5E5A 地に白、再タップで解除、両端に意味ラベル）＋自由記述2つ。「回答を保存する」「回答せずに終える」。

### 終了
「今日はここまで。」または「ありがとうございました。」。アンケート未回答ならリンク。「はじめに戻る」で入力内容をすべて消去。折りたたみ「実証担当者の方へ」：保存件数、JSON／CSV／PDF出力、全消去（確認ダイアログ）。

### データと出典
datasets.json を「使用中」（淡緑）／「未実装・候補」（ラベンダー）のバッジ付きで一覧。resources.json の全項目（ID、自治体、分類、公式URL、所在地、電話、出典、利用条件、確認日）。

## ResourceCard
名称 17px 太字＋状態バッジ（verified：「確認済み YYYY-MM-DD」#2F5A2A／general：「一般的な情報」#5A574F／sample：「サンプル・未確認」#6B5310、いずれも枠線付き12px）。説明 15px、所在地、電話（tel: リンク、括弧内の補足は番号から除く）、「◯◯のサイトを開く ↗」（新しいタブ）、URL補足。

## 状態

```ts
type State = {
  screen: Screen; history: { screen: Screen; eventIdx: number }[];
  eventIdx: number;                       // 0 = 場面1, 1 = 場面2
  picks: Record<string, string>;          // choiceSetId → 最後に選んだ choice.id
  visited: Record<string, string[]>;      // choiceSetId → 体験した choice.id
  insights: string[]; reflect: Record<string, string>;
  ratings: Record<string, number | undefined>; free: Record<string, string>;
  open: string | null;                    // 次の一歩のアコーディオン
  big: boolean;                           // 文字サイズ（本文を1.18倍）
  surveyDone: boolean;
};
```

- 画面遷移は必ず history に積み、「戻る」で取り出す。遷移時はページ先頭にスクロール
- 選択肢タップ → picks と visited を更新して Outcome へ。「別の選択を体験する」→ 同じ場面へ
- アンケート保存：localStorage キー `moshimo-mae.responses.v1` に配列で追記。項目は docs/SURVEY.md。reflect（置き換えの自由記述）は含めない
- 「はじめに戻る」で survey 以外の state を初期化（共用タブレットで次の参加者に備える）

## デザイントークン

- 背景 #FAF6EE／カード #FFFFFF／本文 #2B2A27／補足 #5A574F・#4A4741
- メイン #1E5E5A（hover #164845）／ロゴ青緑 #2E8C8C
- ラベンダー 地 #ECE7F6・文字 #4E3F86・ロゴ #9B8BD1
- 淡緑 地 #E5EFD9・文字 #3D5A22／淡黄 地 #FBF1D3・文字 #6B5310／黄 #F3D26B
- 枠線 #DDD6C8（入力・カード）、#CFC6B4（ヘッダーボタン）、#E7E0D2（区切り）
- 危険操作 #A33A2E
- フォント：見出し Zen Maru Gothic 500/700、本文 BIZ UDPGothic 400/700（Google Fonts）
- 文字：本文 17〜20px、注記 14〜15px、最小 12px（バッジのみ）
- 角丸：カード 20〜24px、選択肢 18〜20px、入力 14px、ボタン 999px
- ボタン：主 64px（白文字 20px 太字）、副 56px（枠 2px #1E5E5A）。タップ領域は最低 44px
- フォーカス：outline 3px #4E3F86、offset 3px
- 影は使わない

## アクセシビリティ（WCAG 2.2 AA 目標）
- 選択状態は aria-pressed / aria-checked / aria-expanded で示し、✓・文字ラベルを併用
- 5段階評価は role="radiogroup"、各ボタンに aria-label（例「1：まったく思わない」）
- 画像には alt。装飾画像は alt=""
- 文字サイズトグルで全体を拡大できること

## 素材
- assets/michiko.png、assets/landscape.png：企画書のモックアップから切り出した仮画像。公開前に権利を確認し差し替える

## ファイル
- prototype.dc.html：動作する設計リファレンス
- types.ts：data/*.json の型定義
- ../data/*.json：データ（そのまま使用）
- ../docs/*.md：各種手順
- ../tests/validate-data.mjs：データ整合性テスト
