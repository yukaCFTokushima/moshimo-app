# シナリオ追加手順

## 1. 人物を追加する（data/personas.json）

```json
{
  "id": "kenji",
  "name": "山本健二",
  "nameNote": "架空の人物",
  "age": 55,
  "prefecture": "徳島県",
  "municipality": "徳島市",
  "municipalityCode": "36201",
  "household": "未婚・一人暮らし",
  "housing": "賃貸",
  "situation": "…",
  "feeling": "…",
  "image": "assets/kenji.png",
  "scenarioId": "kenji-parent-care",
  "regionStatId": "ds-aging-rate-tokushima"
}
```

## 2. 出来事を追加する（data/scenarios.json）

- `events` に場面を並べます。各場面の `choiceSetId` が choices.json のキーを指します
- 2つ目以降の場面では `bridges` に「前の場面の選択ID → つなぎの文章」を書けます
- `insightOptions` `reflectPrompts` `talkPrompts` は人物ごとに変えられます

## 3. 選択肢を追加する（data/choices.json）

キー（例：`"k1"`）ごとに選択肢の配列を書きます。各選択肢の `outcome` には次の項目を必ず入れてください。

| 項目 | 内容 |
| --- | --- |
| life | 選択によって考えられる暮らし |
| merits | よいところ（配列） |
| cautions | 気をつけたいこと（配列） |
| supports | 利用できる可能性がある制度や支援（配列） |
| professionals | 相談できる機関と専門職（配列） |
| resourceIds | resources.json のID（配列） |

## 4. 書き方のルール

- 特定の選択を推奨しない。どの選択肢にも「よいところ」と「気をつけたいこと」を両方書く
- 点数、正解・不正解、成功・失敗の表現を使わない
- 家族がいることを前提にしない
- 不安や死を過度に強調しない
- 実在の施設や制度は resources.json に確認済みの情報として登録し、本文には固有名を書かない

## 5. 確認

`npm test` を実行し、エラーがないことを確認します。

※ 現在の画面は人物1人・場面2つを前提にしています（人物選択画面は未実装）。2人目以降の人物を体験できるようにするには、画面側の対応が必要です。handoff/README.md を参照してください。
