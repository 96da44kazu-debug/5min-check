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
];