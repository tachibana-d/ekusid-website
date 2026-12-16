export type ResponseProperty = {
  id: string;
  name: string;
  room: string;
  rent: number;
  managementFee: number;
  layout: string;
  area: string;
  address: string;
  station: string;
  walkMinutes: number;
  deposit: string;
  keyMoney: string;
  facilities: string[];
  moveIn: string;
  viewing: "可能" | "不可";
  imageFile: string;
};
export const responseProperties: ResponseProperty[] = [
  { id: "grand-city-shinjuku-502", name: "グランシティ新宿", room: "502号室", rent: 120000, managementFee: 8000, layout: "1K", area: "21.35㎡", address: "東京都新宿区西新宿1-2-3", station: "JR山手線「新宿」駅 徒歩8分 / 東京メトロ丸ノ内線「西新宿」駅 徒歩5分", walkMinutes: 8, deposit: "1ヶ月", keyMoney: "1ヶ月", facilities: ["オートロック", "宅配ボックス", "モニター付インターホン", "システムキッチン", "浴室乾燥機", "独立洗面台", "エレベーター", "駐輪場"], moveIn: "即入居可", viewing: "可能", imageFile: "グランシティ新宿.png" },
  { id: "parkside-shinjuku-303", name: "パークサイドレジデンス新宿", room: "303号室", rent: 118000, managementFee: 9000, layout: "1K", area: "25.12㎡", address: "東京都新宿区西新宿5-5-1", station: "都営大江戸線「西新宿五丁目」駅 徒歩4分 / 東京メトロ丸ノ内線「西新宿」駅 徒歩8分", walkMinutes: 8, deposit: "1ヶ月", keyMoney: "1ヶ月", facilities: ["オートロック", "宅配ボックス", "モニター付インターホン", "システムキッチン", "浴室乾燥機", "エアコン", "エレベーター", "駐輪場"], moveIn: "2025年9月下旬", viewing: "可能", imageFile: "パークサイドレジデンス新宿.png" },
  { id: "lumiere-nishi-shinjuku-705", name: "ルミエール西新宿", room: "705号室", rent: 130000, managementFee: 8000, layout: "1K", area: "26.40㎡", address: "東京都新宿区西新宿8-12-12", station: "東京メトロ丸ノ内線「西新宿」駅 徒歩5分 / JR山手線「新宿」駅 徒歩9分", walkMinutes: 9, deposit: "1ヶ月", keyMoney: "0ヶ月", facilities: ["オートロック", "宅配ボックス", "モニター付インターホン", "システムキッチン", "浴室乾燥機", "独立洗面台", "エレベーター", "駐輪場"], moveIn: "2025年10月上旬", viewing: "不可", imageFile: "ルミエール西新宿.png" },
];
export const inquiry = {
  customerName: "山田 太郎",
  propertyId: "grand-city-shinjuku-502",
  body: "こちらの物件が気になり問い合わせしました。\nまだ募集中でしたら、今週末に内見を希望しています。\n土曜日の午後だと都合が良いです。\n\nまた、入居時にかかる初期費用の総額も教えていただきたいです。\n\nできれば新宿駅から徒歩10分以内、家賃13万円以内で、ほかにも似た物件があれば紹介していただきたいです。\n\nよろしくお願いします。",
  preferences: ["土曜日午後に内見希望", "初期費用を知りたい", "新宿駅徒歩10分以内", "家賃13万円以内", "類似物件希望"],
};
export const estimate = {
  items: [
    ["賃料", "月額賃料", 120000],
    ["管理費", "月額管理費", 8000],
    ["敷金", "賃料1ヶ月", 120000],
    ["礼金", "賃料1ヶ月", 120000],
    ["前家賃", "賃料1ヶ月", 120000],
    ["前管理費", "管理費1ヶ月", 8000],
    ["保証会社初回保証料", "賃料＋管理費の50%", 64000],
    ["火災保険", "デモ設定", 20000],
    ["24時間サポート", "デモ設定（税込）", 16500],
    ["鍵交換費用", "デモ設定（税込）", 33000],
    ["仲介手数料", "賃料1ヶ月＋消費税（デモ設定）", 132000],
  ] as const,
  total: 633500,
};
export const replyEmail = [
  "山田 太郎 様",
  "",
  "この度はグランシティ新宿 502号室へお問い合わせいただき、ありがとうございます。",
  "",
  "お問い合わせいただいたお部屋は、現在募集中で内見可能です。土曜日午後のご案内も可能ですので、ご都合のよい時間帯を2〜3候補ほどお知らせいただけますでしょうか。",
  "",
  "初期費用は、現時点のデモ条件による概算で633,500円です。入居日に応じた日割り賃料・日割り管理費等により実際の金額は変動しますので、あらかじめご了承ください。",
  "",
  "ご希望に近い物件として、以下の2件もご紹介いたします。",
  "",
  "・パークサイドレジデンス新宿 303号室",
  "  賃料118,000円＋管理費9,000円、25.12㎡。西新宿五丁目駅徒歩4分で、グランシティ新宿より広いお部屋です。内見可能です。",
  "",
  "・ルミエール西新宿 705号室",
  "  賃料130,000円＋管理費8,000円、26.40㎡。新宿駅徒歩9分で、礼金0ヶ月のため初期費用を抑えやすい条件です。ただし、現時点では内見不可です。",
  "",
  "ご希望の内見時間帯と、あわせてご検討される物件がございましたらお知らせください。",
  "",
  "どうぞよろしくお願いいたします。",
].join("\n");
