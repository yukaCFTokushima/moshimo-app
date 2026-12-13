# 地域データ差し替え手順

他の自治体で使う場合は、主に data/resources.json と data/datasets.json を差し替えます。シナリオの本文には地域固有の情報を書かない方針のため、多くの場合そのまま使えます。

## 1. resources.json の項目

| 項目 | 内容 |
| --- | --- |
| id | 一意のID（例：r-houkatsu） |
| municipalityCode | 全国地方公共団体コード（徳島市は 36201、都道府県のみは 36 など） |
| prefecture / municipality | 都道府県／市町村 |
| category | 「相談窓口」または「制度・サービスを調べる」 |
| name / description | 名称／説明 |
| address / phone | 所在地／電話番号（公式情報のみ。不明なら空文字） |
| url / urlNote | 公式URL／URLについての補足 |
| source / terms | データ出典／利用条件 |
| checkedAt | 公式情報を確認した日（YYYY-MM-DD）。未確認なら null |
| status | verified（確認済み）／general（一般的な情報）／sample（未確認のサンプル） |

## 2. 差し替えの手順

1. 対象自治体の公式サイトで、地域包括支援センター、介護保険の担当窓口、社会福祉協議会などを確認します
2. 確認できた情報だけを `status: "verified"` とし、`checkedAt` に確認日を書きます
3. 確認できない情報は推測で書かず、`status: "sample"`、`checkedAt: null` にします。画面には「サンプル・未確認」と表示されます
4. 介護サービス情報公表システムと医療情報ネットのURLは、都道府県コードを変更します
   - https://www.kaigokensaku.mhlw.go.jp/<都道府県コード>/
   - https://www.iryou.teikyouseido.mhlw.go.jp/znk-web/juminkanja/S2310/initialize?pref=<都道府県コード>
5. personas.json の `municipality` `municipalityCode` と、datasets.json の地域統計を更新します
6. `npm test` で整合性を確認します

## 3. 公開前の確認

制度や連絡先は変わることがあります。公開前と実証の前に、公式サイトで再確認し確認日を更新してください。
