# 要件定義 v0.1
MVP：スマホ優先、ブラウザ・登録不要、低速通信配慮、文字拡大・コントラスト・キーボード操作。トップ→参加説明・同意→任意の事前調査→架空人物紹介→選択と分岐→気づき→自分への置き換え→任意の事後調査→振り返り・次の行動。中断可。家族がいない人にも対応。端末内保存・印刷・削除。匿名評価のみ別管理。初回シナリオは親の突然の入院を仮設定。地域窓口は出典・更新日・利用条件確認後掲載。監修前は明示。実証用QRは配信先確定後。
後続：新着・問いかけ・イベント、団体別QR・匿名集計・CSV・効果レポート、スポンサー・地域別表示・問い合わせ、管理者認証・シナリオ/団体/協賛/活動/地域情報管理・KPI・公開レポート。広告と医療情報を区別。
技術候補：React/TypeScript/Vite、JSONシナリオ、Supabase（必要時、承認後）、Cloudflare Pages（候補）、Playwright。初回はサーバーなしでも体験可能にする。データモデル：scenarios, characters, nodes, choices, sessions, surveys, responses, organizations, activities, feedback, releases, sources, sponsors, plans, reviews。個人の振り返りは端末内のみ。
