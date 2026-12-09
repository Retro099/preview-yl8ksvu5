import m from './metrics.json';
const c = m.crm, r = m.rag, s = m.semeval;
export const NOW_UPDATED = '2026-12';
export const nowEn = [
  `Meeting notes service ${c.version} is live on AWS Lambda. Strict exact match ${c.exact_match}, structured entities ${c.structured}, and ${c.attacks_succeeded} of ${c.attacks} held-out prompt-injection attacks succeeded.`,
  `Japanese retrieval evaluation: BM25 vs bge-m3, hit@5 ${r.hit5}, MRR ${r.mrr}.`,
  `SemEval-2027 Task 10 AgentRisk is in development (Qwen3.8-27B, 5-fold CV MAE ${s.mae} vs ${s.tfidf} TF-IDF, ${s.lower} lower, submission January 2027).`,
  'JLPT N2 exam taken in December 2026, waiting for the result.',
];
export const nowJa = [
  `商談メモのサービス ${c.version} を公開し、AWS Lambdaで稼働しています。厳密な完全一致 ${c.exact_match}、構造化エンティティ ${c.structured}、プロンプトインジェクションの保留攻撃 ${c.attacks} 件のうち成功は ${c.attacks_succeeded} 件です。`,
  `日本語の検索評価（BM25とbge-m3の比較）：hit@5 ${r.hit5}、MRR ${r.mrr}。`,
  `SemEval-2027 Task 10 AgentRiskを開発中です（Qwen3.8-27B、5分割交差検証のMAE ${s.mae}、TF-IDFは ${s.tfidf}、${s.lower}低い、提出は2027年1月）。`,
  '2026年12月にJLPT N2を受験し、結果を待っています。',
];
