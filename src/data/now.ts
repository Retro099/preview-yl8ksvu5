import m from './metrics.json';
const c = m.crm, s = m.semeval;
export const NOW_UPDATED = '2026-12';
export const nowEn = [
  'Shipped AKECHI-SUN (akechi-sun.com), a 27-page bilingual (EN/JA) tutoring site.',
  `The meeting-notes extraction service ${c.version} is live on AWS Lambda.`,
  `AgentRisk (SemEval-2027 Task 10) is in development. Subtask 1 development baseline: 5-fold CV MAE ${s.mae}.`,
  'JLPT N2 exam taken in December 2026, waiting for the result.',
];
export const nowJa = [
  '日英バイリンガルの日本語レッスン事業サイト「AKECHI-SUN（akechi-sun.com）」（全27ページ）を公開しました。',
  `商談メモの抽出サービス ${c.version} をAWS Lambdaで公開しています。`,
  `SemEval-2027 Task 10 AgentRiskを開発中です。Subtask 1の開発ベースラインは、5分割交差検証のMAE ${s.mae}です。`,
  '2026年12月にJLPT N2を受験済み、結果待ち。',
];
