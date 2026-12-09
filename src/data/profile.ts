// Facts from the owner's approved profile. Newest first. Mercor before Turing, on every page.
export const experience = [
 { when:'Jun 2024 to present', whenJa:'2024年6月〜現在', role:'Data Scientist (LLM Evaluation & Red Teaming)', roleJa:'データサイエンティスト（LLM評価・レッドチーミング）', org:'Outlier (Scale AI)', line:'Contract, remote. I design adversarial and safety test cases for frontier LLMs, analyse failures across text, code, audio and image/video, and check system behaviour such as latency, data sources and context loading.', lineJa:'業務委託、リモート。最先端のLLMに対する敵対的テストと安全性テストを設計し、テキスト、コード、音声、画像・動画にわたる失敗を分析します。レイテンシ、データの出所、コンテキストの読み込みなど、システムの挙動も確認します。' },
 { when:'Jul 2023 to May 2024', whenJa:'2023年7月〜2024年5月', role:'Software Engineer (Self-employed)', roleJa:'ソフトウェアエンジニア（個人事業主）', org:'Self-employed', orgJa:'個人事業主', line:'I built data-science and software projects for clients through Mercor and Turing.', lineJa:'MercorとTuringを通じて、クライアント向けのデータサイエンスとソフトウェアのプロジェクトを作りました。' },
 { when:'Jun 2022 to Jun 2023', whenJa:'2022年6月〜2023年6月', role:'Game Engineer', roleJa:'ゲームエンジニア', org:'GodSpeed Games', line:'Unreal Engine 4 and C++ gameplay engineering. I shipped Bunny Park on Xbox, PS4 and PC.', lineJa:'Unreal Engine 4とC++でゲームプレイを実装し、ゲーム「Bunny Park」をXbox、PS4、PC向けに出荷しました。' },
];
export const aboutBlurb = {
 en:'Engineer with about 4 years across game development, software and AI/ML. I build and evaluate LLM systems end to end: a Japanese meeting-notes-to-CRM extraction service running on AWS Lambda, Japanese retrieval evaluation, and a risk-assessment system for AI agents for SemEval-2027 (AgentRisk). At Outlier (Scale AI) I evaluate and red-team frontier LLMs for accuracy and safety, and trace failures back to their root cause. Before that I shipped Bunny Park on Xbox, PS4 and PC in Unreal Engine 4 and C++. I work in Python, AWS and agent tooling, and I\'m building toward AI/ML engineering work in Japan.',
 ja:'ゲーム開発、ソフトウェア、AI/MLをあわせて約4年のエンジニアです。LLMのシステムを、設計から公開まで自分で作り、評価しています。AWS Lambdaで稼働している日本語の商談メモからCRMへの抽出サービス、日本語の検索評価、そしてSemEval-2027向けのAIエージェントのリスク評価システム（AgentRisk）です。Outlier（Scale AI）では、最先端のLLMを精度と安全性の両面で評価し、レッドチーミングを行い、失敗の原因をたどります。その前は、Unreal Engine 4とC++で、ゲーム「Bunny Park」をXbox、PS4、PC向けに出荷しました。Python、AWS、エージェントのツールを使い、日本でのAI/MLエンジニアの仕事に向けて準備しています。',
};
export const education = {
 en:'B.Tech in Computer Science and Engineering, Gandhi Institute for Technology (GIFT), Odisha, under BPUT, 2021.',
 ja:'コンピュータサイエンス・エンジニアリングのB.Tech。Gandhi Institute for Technology（GIFT）、オディシャ、BPUT、2021年。',
};
export const roleTitle = {
 en:'Software, data and AI/ML engineer',
 ja:'ソフトウェア、データ、AI/MLエンジニア',
};
export const yearsLine = { en:'About 4 years of experience.', ja:'経験は約4年です。' };
export const baseLine = {
 en:'Based in India; available to start work in Japan about 3 months after an offer.',
 ja:'インド在住。内定から約3か月後に、日本での勤務を開始できます。',
};
export const japaneseLine = {
 en:'Japanese: intermediate. JLPT N2 exam taken in December 2026, waiting for the result.',
 ja:'日本語：中級。2026年12月にJLPT N2を受験済み、結果待ち。',
};
export const skills: [string, string, string|null, string|null, string|null, string|null][] = [
 // [EN, JA, how it helps EN, JA, project slug or null, external URL or null]. Measured numbers stay on the project page.
 ['LLM evaluation and safety testing','LLMの評価と安全性テスト', 'Design accuracy and safety tests for an LLM system before a company ships it.', '会社がLLMシステムを出す前に、精度と安全性のテストを設計します。', 'meeting-notes-to-crm', null],
 ['Python','Python', null, null, null, null],
 ['RAG and search for Japanese text (bge-m3, BM25, ChromaDB)','日本語の検索とRAG（bge-m3、BM25、ChromaDB）', 'Help staff find the right part of Japanese documents.', '社員が日本語の文書から、必要な部分を見つけられるようにします。', 'japanese-document-search', null],
 ['LLM information extraction (Qwen-2.5-72B)','LLMによる情報抽出（Qwen-2.5-72B）', 'Turn Japanese meeting notes into CRM fields instead of typing them by hand.', '日本語の商談メモを、手で入力せずにCRMの項目に入れます。', 'meeting-notes-to-crm', null],
 ['Machine learning (XGBoost, SHAP)','機械学習（XGBoost、SHAP）', 'Flag card payments that may be fraud.', '不正かもしれないカードの支払いを見つけます。', null, 'https://github.com/Retro099/credit-card-fraud-detection'],
 ['FastAPI, Streamlit, Docker, automated tests (CI)','FastAPI、Streamlit、Docker、自動テスト（CI）', 'Let a team try a tool in the browser and keep it tested. The meeting-notes service runs on AWS Lambda, with automatic tests on every change.', 'チームがブラウザでツールを試せて、テストも続けられるようにします。商談メモのサービスはAWS Lambdaで稼働し、変更のたびに自動テストが動きます。', 'meeting-notes-to-crm', null],
 ['Game development (Unreal Engine 4, C++)','ゲーム開発（Unreal Engine 4、C++）', null, null, null, null],
];
