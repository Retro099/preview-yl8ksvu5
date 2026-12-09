// Facts from the owner's approved profile. Newest first. Mercor before Turing, on every page.
export const experience = [
 { when:'Jun 2024 to present', whenJa:'2024年6月〜現在', role:'Data Scientist (LLM Evaluation & Red Teaming)', roleJa:'データサイエンティスト（LLM評価・レッドチーミング）', org:'Outlier (Scale AI)', line:'Contract, remote. LLM evaluation and red teaming, including safety testing and multimodal tasks.', lineJa:'業務委託、リモート。LLMの評価とレッドチーミング（安全性テスト、マルチモーダルを含む）。' },
 { when:'Jul 2023 to May 2024', whenJa:'2023年7月〜2024年5月', role:'Software Engineer (Self-employed)', roleJa:'ソフトウェアエンジニア（個人事業主）', org:'Self-employed', orgJa:'個人事業主', line:'Data-science and data-cleaning projects through Mercor and Turing.', lineJa:'MercorとTuringを通じた、データ分析とデータ整理の案件。' },
 { when:'Jun 2022 to Jun 2023', whenJa:'2022年6月〜2023年6月', role:'Game Engineer', roleJa:'ゲームエンジニア', org:'GodSpeed Games', line:'Unreal Engine 4 and C++. Bunny Park on Xbox, PS4 and PC.', lineJa:'Unreal Engine 4とC++。ゲーム「Bunny Park」（Xbox、PS4、PC）。' },
];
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
 ['LLM evaluation and safety testing','LLMの評価と安全性テスト', 'Test an AI tool for wrong or unsafe answers before a company uses it.', '会社がAIツールを使う前に、まちがった答えや危ない答えをテストします。', 'meeting-notes-to-crm', null],
 ['Python','Python', null, null, null, null],
 ['RAG and search for Japanese text (bge-m3, BM25, ChromaDB)','日本語の検索とRAG（bge-m3、BM25、ChromaDB）', 'Help staff find the right part of Japanese documents.', '社員が日本語の文書から、必要な部分を見つけられるようにします。', 'japanese-document-search', null],
 ['LLM information extraction (Qwen-2.5-72B)','LLMによる情報抽出（Qwen-2.5-72B）', 'Turn Japanese meeting notes into CRM fields instead of typing them by hand.', '日本語の商談メモを、手で入力せずにCRMの項目に入れます。', 'meeting-notes-to-crm', null],
 ['Machine learning (XGBoost, SHAP)','機械学習（XGBoost、SHAP）', 'Flag card payments that may be fraud.', '不正かもしれないカードの支払いを見つけます。', null, 'https://github.com/Retro099/credit-card-fraud-detection'],
 ['FastAPI, Streamlit, Docker, automated tests (CI)','FastAPI、Streamlit、Docker、自動テスト（CI）', 'Let a team try a tool in the browser and keep it tested. The meeting-notes service runs on AWS Lambda, with automatic tests on every change.', 'チームがブラウザでツールを試せて、テストも続けられるようにします。商談メモのサービスはAWS Lambdaで稼働し、変更のたびに自動テストが動きます。', 'meeting-notes-to-crm', null],
 ['Game development (Unreal Engine 4, C++)','ゲーム開発（Unreal Engine 4、C++）', null, null, null, null],
];
