// データ整合性テスト：node tests/validate-data.mjs
import { readFileSync } from 'node:fs';
const load = n => JSON.parse(readFileSync(new URL('../data/' + n + '.json', import.meta.url), 'utf8'));
const personas = load('personas'), scenarios = load('scenarios'), choices = load('choices'),
  resources = load('resources'), datasets = load('datasets'), survey = load('survey');
const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };
const resIds = new Set(resources.map(r => r.id));
check(resIds.size === resources.length, 'resources.json に重複IDがあります');
for (const p of personas) {
  const sc = scenarios.find(s => s.id === p.scenarioId);
  check(sc, `人物 ${p.id} のシナリオ ${p.scenarioId} がありません`);
  check(!p.regionStatId || datasets.some(d => d.id === p.regionStatId), `人物 ${p.id} の regionStatId が datasets.json にありません`);
}
for (const sc of scenarios) {
  check(sc.events.length > 0, `シナリオ ${sc.id} に出来事がありません`);
  sc.events.forEach((ev, i) => {
    const set = choices[ev.choiceSetId];
    check(Array.isArray(set) && set.length >= 2, `出来事 ${ev.id} の選択肢 ${ev.choiceSetId} が2つ未満です`);
    if (i > 0 && ev.bridges) {
      const prev = choices[sc.events[i - 1].choiceSetId] || [];
      for (const c of prev) check(ev.bridges[c.id], `出来事 ${ev.id} に ${c.id} のつなぎ文がありません`);
    }
  });
}
for (const [key, set] of Object.entries(choices)) for (const c of set) {
  const o = c.outcome || {};
  for (const f of ['life', 'merits', 'cautions', 'supports', 'professionals', 'resourceIds']) check(o[f] && o[f].length, `選択肢 ${c.id} の outcome.${f} がありません`);
  for (const rid of o.resourceIds || []) check(resIds.has(rid), `選択肢 ${c.id} の resourceId ${rid} が resources.json にありません`);
  const text = JSON.stringify(c);
  for (const w of ['正解', '不正解', '成功', '失敗', '点']) check(!text.includes(w), `選択肢 ${c.id} に評価的な表現「${w}」が含まれています`);
}
const required = ['id', 'municipalityCode', 'prefecture', 'municipality', 'category', 'name', 'description', 'url', 'source', 'terms', 'checkedAt', 'status'];
for (const r of resources) {
  for (const f of required) check(f in r, `地域資源 ${r.id} に項目 ${f} がありません`);
  check(['verified', 'general', 'sample'].includes(r.status), `地域資源 ${r.id} の status が不正です`);
  if (r.status === 'verified') {
    check(/^\d{4}-\d{2}-\d{2}$/.test(r.checkedAt || ''), `確認済みの地域資源 ${r.id} に確認日がありません`);
    check(/^https:\/\//.test(r.url || ''), `確認済みの地域資源 ${r.id} に https の公式URLがありません`);
  } else check(!r.checkedAt || r.status !== 'sample', `サンプルの地域資源 ${r.id} に確認日が入っています`);
}
check(survey.questions.length >= 5, 'アンケートの5段階評価の設問が5つ未満です');
const sf = load('support-functions');
check(sf.functions.length === 9, '支援機能が9つではありません');
for (const f of sf.functions) {
  check(f.options && f.options.length, `支援機能 ${f.id} に選択肢がありません`);
  for (const rid of f.resourceIds || []) check(resIds.has(rid), `支援機能 ${f.id} の resourceId ${rid} が resources.json にありません`);
}
for (const w of sf.worries) check(w.id === 'unknown' || sf.functions.some(f => f.id === w.id), `心配ごと ${w.id} に対応する支援機能がありません`);
for (const sc of scenarios) for (const e of sc.episodes || []) check(['available', 'planned'].includes(e.status), `エピソード ${e.id} の status が不正です`);
if (errors.length) { console.error('NG\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`OK: 人物${personas.length} / シナリオ${scenarios.length} / 選択肢セット${Object.keys(choices).length} / 地域資源${resources.length}`);
