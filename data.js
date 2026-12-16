// =========================================================================
// ★ 毎週金曜日にここに新しい週のデータを「追記」するだけで自動更新されます！
// =========================================================================

// ① 週ごとのテーマ＆ご褒美画像設定（キーは「その週の月曜日の日付 YYYY-MM-DD」）
const WEEKLY_REWARDS = {
  "2026-12-21": {
    themeTitle: "第1回 中1生物・顕微鏡と花のつくりウィーク",
    imageUrl: "rewards/week1_kuroneko_microscope_4819.png",
    imageTitle: "第1週限定：顕微鏡とアブラナを調べる黒猫博士",
    downloadFilename: "kuroneko_science_20261221.png"
  },
"2026-12-28": {
    themeTitle: "第2回 中1生物・葉と光合成ウィーク",
    imageUrl: "rewards/week2_kuroneko_leaf_7294.png",
    imageTitle: "第2週限定：光合成と葉脈を調べる黒猫博士",
    downloadFilename: "kuroneko_science_20261228.png"
  },
"2027-01-04": {
    themeTitle: "第3回 中1生物・シダ・コケと植物分類マスターウィーク",
    imageUrl: "rewards/week3_kuroneko_fern_5831.png",
    imageTitle: "第3週限定：シダとコケの胞子を調べる黒猫博士",
    downloadFilename: "kuroneko_science_20270104.png"
  },
"2027-01-11": {
    themeTitle: "第4回 中1化学・物質の性質と密度マスターウィーク",
    imageUrl: "rewards/week4_kuroneko_density_3912.png",
    imageTitle: "第4週限定：天秤とメスシリンダーで密度を測る黒猫博士",
    downloadFilename: "kuroneko_science_20270111.png"
  },
};

// ② お祝いポップアップ画像の設定（初回設定のみでOK）
const CONGRATS_IMAGES = {
  normal: "rewards/congrats_normal.png",           // 通常おめでとう
  superRare: "rewards/congrats_super_rare.png",   // とてもおめでとう（激レア）
  rareProbability: 0.15                           // 15% の確率で激レア出現
};

// ③ 問題一覧（過去分を消さず、そのまま下に5日分ずつ追加していくだけ！）
const PROBLEMS = [
  // --- 2026-12-21 週（第1回：顕微鏡と花のつくり） ---
  {
    date: "2026-12-21",
    dayLabel: "月",
    title: "ルーペと双眼実体顕微鏡の使い方",
    pdfUrl: "pdf/2026-12-21.pdf",
    answerPdfUrl: "pdf/2026-12-21_ans.pdf",
    answer: "2",
    digit: "4"
  },
  {
    date: "2026-12-22",
    dayLabel: "火",
    title: "光学顕微鏡の操作手順と見え方",
    pdfUrl: "pdf/2026-12-22.pdf",
    answerPdfUrl: "pdf/2026-12-22_ans.pdf",
    answer: "1",
    digit: "8"
  },
  {
    date: "2026-12-23",
    dayLabel: "水",
    title: "花のつくり（被子植物）",
    pdfUrl: "pdf/2026-12-23.pdf",
    answerPdfUrl: "pdf/2026-12-23_ans.pdf",
    answer: "3",
    digit: "1"
  },
  {
    date: "2026-12-24",
    dayLabel: "木",
    title: "裸子植物の特徴（マツのつくり）",
    pdfUrl: "pdf/2026-12-24.pdf",
    answerPdfUrl: "pdf/2026-12-24_ans.pdf",
    answer: "2",
    digit: "6"
  },
  {
    date: "2026-12-25",
    dayLabel: "金",
    title: "種子植物の分類まとめ",
    pdfUrl: "pdf/2026-12-25.pdf",
    answerPdfUrl: "pdf/2026-12-25_ans.pdf",
    answer: "3",
    digit: "3"
  },
// --- 2026-12-28 週（第2回：葉・茎・根と光合成） ---
  {
    date: "2026-12-28",
    dayLabel: "月",
    title: "葉のつくりと光合成のはたらき",
    pdfUrl: "pdf/2026-12-28.pdf",
    answerPdfUrl: "pdf/2026-12-28_ans.pdf",
    answer: "3",
    digit: "7"
  },
  {
    date: "2026-12-29",
    dayLabel: "火",
    title: "光合成の条件を調べる対照実験",
    pdfUrl: "pdf/2026-12-29.pdf",
    answerPdfUrl: "pdf/2026-12-29_ans.pdf",
    answer: "3",
    digit: "2"
  },
  {
    date: "2026-12-30",
    dayLabel: "水",
    title: "植物の呼吸と光合成の関係",
    pdfUrl: "pdf/2026-12-30.pdf",
    answerPdfUrl: "pdf/2026-12-30_ans.pdf",
    answer: "1",
    digit: "9"
  },
  {
    date: "2026-12-31",
    dayLabel: "木",
    title: "蒸散と気孔のつくり（計算演習）",
    pdfUrl: "pdf/2026-12-31.pdf",
    answerPdfUrl: "pdf/2026-12-31_ans.pdf",
    answer: "2",
    digit: "4"
  },
  {
    date: "2027-01-01",
    dayLabel: "金",
    title: "根・茎のつくりと維管束",
    pdfUrl: "pdf/2027-01-01.pdf",
    answerPdfUrl: "pdf/2027-01-01_ans.pdf",
    answer: "2",
    digit: "5"
  },
// --- 2027-01-04 週（第3回：シダ植物・コケ植物と植物の分類まとめ） ---
  {
    date: "2027-01-04",
    dayLabel: "月",
    title: "シダ植物のつくりとふえ方",
    pdfUrl: "pdf/2027-01-04.pdf",
    answerPdfUrl: "pdf/2027-01-04_ans.pdf",
    answer: "3",
    digit: "6"
  },
  {
    date: "2027-01-05",
    dayLabel: "火",
    title: "コケ植物のつくりと特徴",
    pdfUrl: "pdf/2027-01-05.pdf",
    answerPdfUrl: "pdf/2027-01-05_ans.pdf",
    answer: "3",
    digit: "1"
  },
  {
    date: "2027-01-06",
    dayLabel: "水",
    title: "単子葉類と双子葉類のちがい",
    pdfUrl: "pdf/2027-01-06.pdf",
    answerPdfUrl: "pdf/2027-01-06_ans.pdf",
    answer: "3",
    digit: "8"
  },
  {
    date: "2027-01-07",
    dayLabel: "木",
    title: "植物全体の分類系統図まとめ",
    pdfUrl: "pdf/2027-01-07.pdf",
    answerPdfUrl: "pdf/2027-01-07_ans.pdf",
    answer: "3",
    digit: "5"
  },
  {
    date: "2027-01-08",
    dayLabel: "金",
    title: "第1〜3週 植物分野の総合確認テスト",
    pdfUrl: "pdf/2027-01-08.pdf",
    answerPdfUrl: "pdf/2027-01-08_ans.pdf",
    answer: "4",
    digit: "9"
  },
// --- 2027-01-11 週（第4回：物質のすがた・密度と金属の性質） ---
  {
    date: "2027-01-11",
    dayLabel: "月",
    title: "いろいろな物質と金属の共通性質",
    pdfUrl: "pdf/2027-01-11.pdf",
    answerPdfUrl: "pdf/2027-01-11_ans.pdf",
    answer: "3",
    digit: "5"
  },
  {
    date: "2027-01-12",
    dayLabel: "火",
    title: "有機物と無機物の区別・加熱実験",
    pdfUrl: "pdf/2027-01-12.pdf",
    answerPdfUrl: "pdf/2027-01-12_ans.pdf",
    answer: "4",
    digit: "1"
  },
  {
    date: "2027-01-13",
    dayLabel: "水",
    title: "プラスチックの種類と性質",
    pdfUrl: "pdf/2027-01-13.pdf",
    answerPdfUrl: "pdf/2027-01-13_ans.pdf",
    answer: "3",
    digit: "8"
  },
  {
    date: "2027-01-14",
    dayLabel: "木",
    title: "上皿てんびんとメスシリンダーの使い方",
    pdfUrl: "pdf/2027-01-14.pdf",
    answerPdfUrl: "pdf/2027-01-14_ans.pdf",
    answer: "2",
    digit: "9"
  },
  {
    date: "2027-01-15",
    dayLabel: "金",
    title: "密度の計算マスター演習",
    pdfUrl: "pdf/2027-01-15.pdf",
    answerPdfUrl: "pdf/2027-01-15_ans.pdf",
    answer: "7",
    digit: "4"
  },
];