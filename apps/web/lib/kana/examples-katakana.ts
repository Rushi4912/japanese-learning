import type { KanaExampleWord } from "./types";

/** Katakana example words (loanwords and onomatopoeia) keyed by romaji. */
export const KATAKANA_EXAMPLES: Record<string, KanaExampleWord[]> = {
  a: [
    { word: "アニメ", reading: "anime", meaning: "animation", dictionarySlug: "anime" },
    { word: "アパート", reading: "apaato", meaning: "apartment", dictionarySlug: "apaato" },
  ],
  i: [
    { word: "イギリス", reading: "igirisu", meaning: "United Kingdom", dictionarySlug: "igirisu" },
    { word: "イベント", reading: "ibento", meaning: "event", dictionarySlug: "ibento" },
  ],
  u: [
    { word: "ウイスキー", reading: "uisukii", meaning: "whisky", dictionarySlug: "uisukii" },
    { word: "ウール", reading: "uuru", meaning: "wool", dictionarySlug: "uuru" },
  ],
  e: [
    { word: "エレベーター", reading: "erebeetaa", meaning: "elevator", dictionarySlug: "erebeetaa" },
    { word: "エネルギー", reading: "enerugii", meaning: "energy", dictionarySlug: "enerugii" },
  ],
  o: [
    { word: "オレンジ", reading: "orenji", meaning: "orange", dictionarySlug: "orenji" },
    { word: "オフィス", reading: "ofisu", meaning: "office", dictionarySlug: "ofisu" },
  ],
  ka: [
    { word: "カメラ", reading: "kamera", meaning: "camera", dictionarySlug: "kamera" },
    { word: "カード", reading: "kaado", meaning: "card", dictionarySlug: "kaado" },
    { word: "カフェ", reading: "kafe", meaning: "café", dictionarySlug: "kafe" },
  ],
  ki: [
    { word: "キッチン", reading: "kicchin", meaning: "kitchen", dictionarySlug: "kicchin" },
    { word: "ギター", reading: "gitaa", meaning: "guitar", dictionarySlug: "gitaa" },
  ],
  ku: [
    { word: "クラス", reading: "kurasu", meaning: "class", dictionarySlug: "kurasu" },
    { word: "クリーム", reading: "kuriimu", meaning: "cream", dictionarySlug: "kuriimu" },
  ],
  ke: [
    { word: "ケーキ", reading: "keeki", meaning: "cake", dictionarySlug: "keeki" },
    { word: "ケース", reading: "keesu", meaning: "case", dictionarySlug: "keesu" },
  ],
  ko: [
    { word: "コーヒー", reading: "koohii", meaning: "coffee", dictionarySlug: "koohii" },
    { word: "コピー", reading: "kopii", meaning: "copy", dictionarySlug: "kopii" },
  ],
  sa: [
    { word: "サラダ", reading: "sarada", meaning: "salad", dictionarySlug: "sarada" },
    { word: "サッカー", reading: "sakkaa", meaning: "soccer", dictionarySlug: "sakkaa" },
  ],
  shi: [
    { word: "シャツ", reading: "shatsu", meaning: "shirt", dictionarySlug: "shatsu" },
    { word: "シート", reading: "shiito", meaning: "sheet; seat", dictionarySlug: "shiito" },
  ],
  su: [
    { word: "スープ", reading: "suupu", meaning: "soup", dictionarySlug: "suupu" },
    { word: "スカート", reading: "sukaato", meaning: "skirt", dictionarySlug: "sukaato" },
  ],
  se: [
    { word: "セーター", reading: "seetaa", meaning: "sweater", dictionarySlug: "seetaa" },
    { word: "セット", reading: "setto", meaning: "set", dictionarySlug: "setto" },
  ],
  so: [
    { word: "ソファ", reading: "sofa", meaning: "sofa", dictionarySlug: "sofa" },
    { word: "ソース", reading: "soosu", meaning: "sauce", dictionarySlug: "soosu" },
  ],
  ta: [
    { word: "タクシー", reading: "takushii", meaning: "taxi", dictionarySlug: "takushii" },
    { word: "タオル", reading: "taoru", meaning: "towel", dictionarySlug: "taoru" },
  ],
  chi: [
    { word: "チーズ", reading: "chiizu", meaning: "cheese", dictionarySlug: "chiizu" },
    { word: "チケット", reading: "chiketto", meaning: "ticket", dictionarySlug: "chiketto" },
  ],
  tsu: [
    { word: "ツアー", reading: "tsuaa", meaning: "tour", dictionarySlug: "tsuaa" },
    { word: "ツール", reading: "tsuuru", meaning: "tool", dictionarySlug: "tsuuru" },
  ],
  te: [
    { word: "テレビ", reading: "terebi", meaning: "television", dictionarySlug: "terebi" },
    { word: "テーブル", reading: "teeburu", meaning: "table", dictionarySlug: "teeburu" },
  ],
  to: [
    { word: "トイレ", reading: "toire", meaning: "toilet", dictionarySlug: "toire" },
    { word: "トマト", reading: "tomato", meaning: "tomato", dictionarySlug: "tomato" },
  ],
  na: [
    { word: "ナイフ", reading: "naifu", meaning: "knife", dictionarySlug: "naifu" },
    { word: "ナンバー", reading: "nanbaa", meaning: "number", dictionarySlug: "nanbaa" },
  ],
  ni: [
    { word: "ニュース", reading: "nyuusu", meaning: "news", dictionarySlug: "nyuusu" },
    { word: "ニット", reading: "nitto", meaning: "knit", dictionarySlug: "nitto" },
  ],
  nu: [
    { word: "ヌードル", reading: "nuudoru", meaning: "noodles", dictionarySlug: "nuudoru" },
  ],
  ne: [
    { word: "ネクタイ", reading: "nekutai", meaning: "necktie", dictionarySlug: "nekutai" },
    { word: "ネット", reading: "netto", meaning: "net; internet", dictionarySlug: "netto" },
  ],
  no: [
    { word: "ノート", reading: "nooto", meaning: "notebook", dictionarySlug: "nooto" },
  ],
  ha: [
    { word: "ハンバーガー", reading: "hanbaagaa", meaning: "hamburger", dictionarySlug: "hanbaagaa" },
    { word: "バス", reading: "basu", meaning: "bus", dictionarySlug: "basu" },
  ],
  hi: [
    { word: "ヒーター", reading: "hiitaa", meaning: "heater", dictionarySlug: "hiitaa" },
    { word: "ビール", reading: "biiru", meaning: "beer", dictionarySlug: "biiru" },
  ],
  fu: [
    { word: "フィルム", reading: "firumu", meaning: "film", dictionarySlug: "firumu" },
    { word: "フルーツ", reading: "furuutsu", meaning: "fruit", dictionarySlug: "furuutsu" },
  ],
  he: [
    { word: "ヘリコプター", reading: "herikoputaa", meaning: "helicopter", dictionarySlug: "herikoputaa" },
  ],
  ho: [
    { word: "ホテル", reading: "hoteru", meaning: "hotel", dictionarySlug: "hoteru" },
    { word: "ボタン", reading: "botan", meaning: "button", dictionarySlug: "botan" },
  ],
  ma: [
    { word: "マンガ", reading: "manga", meaning: "manga", dictionarySlug: "manga" },
    { word: "マスク", reading: "masuku", meaning: "mask", dictionarySlug: "masuku" },
  ],
  mi: [
    { word: "ミルク", reading: "miruku", meaning: "milk", dictionarySlug: "miruku" },
    { word: "ミュージック", reading: "myuujikku", meaning: "music", dictionarySlug: "myuujikku" },
  ],
  mu: [
    { word: "ムード", reading: "muudo", meaning: "mood", dictionarySlug: "muudo" },
  ],
  me: [
    { word: "メニュー", reading: "menyuu", meaning: "menu", dictionarySlug: "menyuu" },
    { word: "メール", reading: "meeru", meaning: "email", dictionarySlug: "meeru" },
  ],
  mo: [
    { word: "モデル", reading: "moderu", meaning: "model", dictionarySlug: "moderu" },
  ],
  ya: [
    { word: "ヤクルト", reading: "yakuruto", meaning: "Yakult", dictionarySlug: "yakuruto" },
  ],
  yu: [
    { word: "ユニフォーム", reading: "yunifoomu", meaning: "uniform", dictionarySlug: "yunifoomu" },
  ],
  yo: [
    { word: "ヨーグルト", reading: "yooguruto", meaning: "yogurt", dictionarySlug: "yooguruto" },
  ],
  ra: [
    { word: "ラーメン", reading: "raamen", meaning: "ramen", dictionarySlug: "raamen" },
    { word: "ラジオ", reading: "rajio", meaning: "radio", dictionarySlug: "rajio" },
  ],
  ri: [
    { word: "リモコン", reading: "rimokon", meaning: "remote control", dictionarySlug: "rimokon" },
    { word: "リズム", reading: "rizumu", meaning: "rhythm", dictionarySlug: "rizumu" },
  ],
  ru: [
    { word: "ルール", reading: "ruuru", meaning: "rule", dictionarySlug: "ruuru" },
  ],
  re: [
    { word: "レストラン", reading: "resutoran", meaning: "restaurant", dictionarySlug: "resutoran" },
    { word: "レコード", reading: "rekoodo", meaning: "record", dictionarySlug: "rekoodo" },
  ],
  ro: [
    { word: "ロボット", reading: "robotto", meaning: "robot", dictionarySlug: "robotto" },
  ],
  wa: [
    { word: "ワイン", reading: "wain", meaning: "wine", dictionarySlug: "wain" },
  ],
  wo: [
    { word: "ヲタク", reading: "otaku", meaning: "otaku", dictionarySlug: "otaku" },
  ],
  n: [
    { word: "パン", reading: "pan", meaning: "bread", dictionarySlug: "pan" },
    { word: "コンピューター", reading: "konpyuutaa", meaning: "computer", dictionarySlug: "konpyuutaa" },
  ],
  ga: [
    { word: "ガソリン", reading: "gasorin", meaning: "gasoline", dictionarySlug: "gasorin" },
  ],
  gi: [
    { word: "ギャル", reading: "gyaru", meaning: "gal (young woman)", dictionarySlug: "gyaru" },
  ],
  gu: [
    { word: "グミ", reading: "gumi", meaning: "gummy candy", dictionarySlug: "gumi" },
  ],
  ge: [
    { word: "ゲーム", reading: "geemu", meaning: "game", dictionarySlug: "geemu" },
  ],
  go: [
    { word: "ゴルフ", reading: "gorufu", meaning: "golf", dictionarySlug: "gorufu" },
  ],
  za: [
    { word: "ザル", reading: "zaru", meaning: "strainer", dictionarySlug: "zaru" },
  ],
  ji: [
    { word: "ジャズ", reading: "jazu", meaning: "jazz", dictionarySlug: "jazu" },
    { word: "ジーンズ", reading: "jiinzu", meaning: "jeans", dictionarySlug: "jiinzu" },
  ],
  zu: [
    { word: "ズボン", reading: "zubon", meaning: "trousers", dictionarySlug: "zubon" },
  ],
  ze: [
    { word: "ゼロ", reading: "zero", meaning: "zero", dictionarySlug: "zero" },
  ],
  zo: [
    { word: "ゾウ", reading: "zou", meaning: "elephant", dictionarySlug: "zou" },
  ],
  da: [
    { word: "ダンス", reading: "dansu", meaning: "dance", dictionarySlug: "dansu" },
  ],
  di: [
    { word: "ヂーゼル", reading: "diizeru", meaning: "diesel", dictionarySlug: "diizeru" },
  ],
  du: [
    { word: "ヅル", reading: "zuru", meaning: "to slack off (slang)", dictionarySlug: "zuru" },
  ],
  de: [
    { word: "デザイン", reading: "dezain", meaning: "design", dictionarySlug: "dezain" },
  ],
  do: [
    { word: "ドア", reading: "doa", meaning: "door", dictionarySlug: "doa" },
    { word: "ドライブ", reading: "doraibu", meaning: "drive", dictionarySlug: "doraibu" },
  ],
  ba: [
    { word: "バター", reading: "bataa", meaning: "butter", dictionarySlug: "bataa" },
  ],
  bi: [
    { word: "ビデオ", reading: "bideo", meaning: "video", dictionarySlug: "bideo" },
  ],
  bu: [
    { word: "ブログ", reading: "burogu", meaning: "blog", dictionarySlug: "burogu" },
  ],
  be: [
    { word: "ベッド", reading: "beddo", meaning: "bed", dictionarySlug: "beddo" },
  ],
  bo: [
    { word: "ボール", reading: "booru", meaning: "ball", dictionarySlug: "booru" },
  ],
  pa: [
    { word: "パン", reading: "pan", meaning: "bread", dictionarySlug: "pan" },
    { word: "パーティー", reading: "paatii", meaning: "party", dictionarySlug: "paatii" },
  ],
  pi: [
    { word: "ピアノ", reading: "piano", meaning: "piano", dictionarySlug: "piano" },
  ],
  pu: [
    { word: "プール", reading: "puuru", meaning: "pool", dictionarySlug: "puuru" },
  ],
  pe: [
    { word: "ペン", reading: "pen", meaning: "pen", dictionarySlug: "pen" },
  ],
  po: [
    { word: "ポスト", reading: "posuto", meaning: "post", dictionarySlug: "posuto" },
  ],
  kya: [
    { word: "キャンプ", reading: "kyanpu", meaning: "camp", dictionarySlug: "kyanpu" },
  ],
  kyu: [
    { word: "キュウリ", reading: "kyuuri", meaning: "cucumber", dictionarySlug: "kyuuri" },
  ],
  kyo: [
    { word: "キョウ", reading: "kyou", meaning: "today (colloquial)", dictionarySlug: "kyou" },
  ],
  gya: [
    { word: "ギャグ", reading: "gyagu", meaning: "gag; joke", dictionarySlug: "gyagu" },
  ],
  gyu: [
    { word: "ギュウニク", reading: "gyuuniku", meaning: "beef", dictionarySlug: "gyuuniku" },
  ],
  gyo: [
    { word: "ギョーザ", reading: "gyouza", meaning: "dumpling", dictionarySlug: "gyouza" },
  ],
  sha: [
    { word: "シャワー", reading: "shawaa", meaning: "shower", dictionarySlug: "shawaa" },
  ],
  shu: [
    { word: "シューズ", reading: "shuuzu", meaning: "shoes", dictionarySlug: "shuuzu" },
  ],
  sho: [
    { word: "ショック", reading: "shokku", meaning: "shock", dictionarySlug: "shokku" },
  ],
  ja: [
    { word: "ジャム", reading: "jamu", meaning: "jam", dictionarySlug: "jamu" },
  ],
  ju: [
    { word: "ジュース", reading: "juusu", meaning: "juice", dictionarySlug: "juusu" },
  ],
  jo: [
    { word: "ジョーク", reading: "jooku", meaning: "joke", dictionarySlug: "jooku" },
  ],
  cha: [
    { word: "チャンス", reading: "chansu", meaning: "chance", dictionarySlug: "chansu" },
  ],
  chu: [
    { word: "チューブ", reading: "chuubu", meaning: "tube", dictionarySlug: "chuubu" },
  ],
  cho: [
    { word: "チョコ", reading: "choko", meaning: "chocolate", dictionarySlug: "choko" },
  ],
  nya: [
    { word: "ニャン", reading: "nyan", meaning: "meow", dictionarySlug: "nyan" },
  ],
  nyu: [
    { word: "ニュー", reading: "nyuu", meaning: "new (prefix)", dictionarySlug: "nyuu" },
  ],
  nyo: [
    { word: "ニョロニョロ", reading: "nyoronyoro", meaning: "wiggling", dictionarySlug: "nyoronyoro" },
  ],
  hya: [
    { word: "ヒャッハー", reading: "hyahhaa", meaning: "exclamation of effort", dictionarySlug: "hyahhaa" },
  ],
  hyu: [
    { word: "ヒューマン", reading: "hyuuman", meaning: "human", dictionarySlug: "hyuuman" },
  ],
  hyo: [
    { word: "ヒョウ", reading: "hyou", meaning: "leopard; gauge", dictionarySlug: "hyou" },
  ],
  bya: [
    { word: "ビャンビャン", reading: "byanbyan", meaning: "noodle dish", dictionarySlug: "byanbyan" },
  ],
  byu: [
    { word: "ビュッフェ", reading: "byuffe", meaning: "buffet", dictionarySlug: "byuffe" },
  ],
  byo: [
    { word: "ビョウ", reading: "byou", meaning: "second (time unit)", dictionarySlug: "byou" },
  ],
  pya: [
    { word: "ピャン", reading: "pyan", meaning: "bang (sound)", dictionarySlug: "pyan" },
  ],
  pyu: [
    { word: "ピュア", reading: "pyua", meaning: "pure", dictionarySlug: "pyua" },
  ],
  pyo: [
    { word: "ピョン", reading: "pyon", meaning: "hop (sound)", dictionarySlug: "pyon" },
  ],
  mya: [
    { word: "ミャオ", reading: "myao", meaning: "meow (variant)", dictionarySlug: "myao" },
  ],
  myu: [
    { word: "ミュージック", reading: "myuujikku", meaning: "music", dictionarySlug: "myuujikku" },
  ],
  myo: [
    { word: "ミョウ", reading: "myou", meaning: "name; life", dictionarySlug: "myou" },
  ],
  rya: [
    { word: "リャマ", reading: "ryama", meaning: "llama", dictionarySlug: "ryama" },
  ],
  ryu: [
    { word: "リュック", reading: "ryukku", meaning: "rucksack", dictionarySlug: "ryukku" },
  ],
  ryo: [
    { word: "リョウ", reading: "ryou", meaning: "dormitory", dictionarySlug: "ryou" },
  ],
};

export function getKatakanaExamplesForRomaji(romaji: string): KanaExampleWord[] {
  return KATAKANA_EXAMPLES[romaji] ?? [];
}
