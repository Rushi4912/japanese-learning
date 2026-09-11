import { getExamplesForRomaji } from "./examples";
import { getKatakanaExamplesForRomaji } from "./examples-katakana";
import type { KanaDataset, KanaEntry, KanaScript } from "./types";

interface KanaCell {
  romaji: string;
  hiragana: string;
  katakana: string;
  row: string;
}

/** Gojūon + dakuten + handakuten + yōon in display order. */
const KANA_TABLE: KanaCell[] = [
  { romaji: "a", hiragana: "あ", katakana: "ア", row: "vowels" },
  { romaji: "i", hiragana: "い", katakana: "イ", row: "vowels" },
  { romaji: "u", hiragana: "う", katakana: "ウ", row: "vowels" },
  { romaji: "e", hiragana: "え", katakana: "エ", row: "vowels" },
  { romaji: "o", hiragana: "お", katakana: "オ", row: "vowels" },

  { romaji: "ka", hiragana: "か", katakana: "カ", row: "k" },
  { romaji: "ki", hiragana: "き", katakana: "キ", row: "k" },
  { romaji: "ku", hiragana: "く", katakana: "ク", row: "k" },
  { romaji: "ke", hiragana: "け", katakana: "ケ", row: "k" },
  { romaji: "ko", hiragana: "こ", katakana: "コ", row: "k" },

  { romaji: "sa", hiragana: "さ", katakana: "サ", row: "s" },
  { romaji: "shi", hiragana: "し", katakana: "シ", row: "s" },
  { romaji: "su", hiragana: "す", katakana: "ス", row: "s" },
  { romaji: "se", hiragana: "せ", katakana: "セ", row: "s" },
  { romaji: "so", hiragana: "そ", katakana: "ソ", row: "s" },

  { romaji: "ta", hiragana: "た", katakana: "タ", row: "t" },
  { romaji: "chi", hiragana: "ち", katakana: "チ", row: "t" },
  { romaji: "tsu", hiragana: "つ", katakana: "ツ", row: "t" },
  { romaji: "te", hiragana: "て", katakana: "テ", row: "t" },
  { romaji: "to", hiragana: "と", katakana: "ト", row: "t" },

  { romaji: "na", hiragana: "な", katakana: "ナ", row: "n" },
  { romaji: "ni", hiragana: "に", katakana: "ニ", row: "n" },
  { romaji: "nu", hiragana: "ぬ", katakana: "ヌ", row: "n" },
  { romaji: "ne", hiragana: "ね", katakana: "ネ", row: "n" },
  { romaji: "no", hiragana: "の", katakana: "ノ", row: "n" },

  { romaji: "ha", hiragana: "は", katakana: "ハ", row: "h" },
  { romaji: "hi", hiragana: "ひ", katakana: "ヒ", row: "h" },
  { romaji: "fu", hiragana: "ふ", katakana: "フ", row: "h" },
  { romaji: "he", hiragana: "へ", katakana: "ヘ", row: "h" },
  { romaji: "ho", hiragana: "ほ", katakana: "ホ", row: "h" },

  { romaji: "ma", hiragana: "ま", katakana: "マ", row: "m" },
  { romaji: "mi", hiragana: "み", katakana: "ミ", row: "m" },
  { romaji: "mu", hiragana: "む", katakana: "ム", row: "m" },
  { romaji: "me", hiragana: "め", katakana: "メ", row: "m" },
  { romaji: "mo", hiragana: "も", katakana: "モ", row: "m" },

  { romaji: "ya", hiragana: "や", katakana: "ヤ", row: "y" },
  { romaji: "yu", hiragana: "ゆ", katakana: "ユ", row: "y" },
  { romaji: "yo", hiragana: "よ", katakana: "ヨ", row: "y" },

  { romaji: "ra", hiragana: "ら", katakana: "ラ", row: "r" },
  { romaji: "ri", hiragana: "り", katakana: "リ", row: "r" },
  { romaji: "ru", hiragana: "る", katakana: "ル", row: "r" },
  { romaji: "re", hiragana: "れ", katakana: "レ", row: "r" },
  { romaji: "ro", hiragana: "ろ", katakana: "ロ", row: "r" },

  { romaji: "wa", hiragana: "わ", katakana: "ワ", row: "w" },
  { romaji: "wo", hiragana: "を", katakana: "ヲ", row: "w" },
  { romaji: "n", hiragana: "ん", katakana: "ン", row: "special" },

  { romaji: "ga", hiragana: "が", katakana: "ガ", row: "g" },
  { romaji: "gi", hiragana: "ぎ", katakana: "ギ", row: "g" },
  { romaji: "gu", hiragana: "ぐ", katakana: "グ", row: "g" },
  { romaji: "ge", hiragana: "げ", katakana: "ゲ", row: "g" },
  { romaji: "go", hiragana: "ご", katakana: "ゴ", row: "g" },

  { romaji: "za", hiragana: "ざ", katakana: "ザ", row: "z" },
  { romaji: "ji", hiragana: "じ", katakana: "ジ", row: "z" },
  { romaji: "zu", hiragana: "ず", katakana: "ズ", row: "z" },
  { romaji: "ze", hiragana: "ぜ", katakana: "ゼ", row: "z" },
  { romaji: "zo", hiragana: "ぞ", katakana: "ゾ", row: "z" },

  { romaji: "da", hiragana: "だ", katakana: "ダ", row: "d" },
  { romaji: "di", hiragana: "ぢ", katakana: "ヂ", row: "d" },
  { romaji: "du", hiragana: "づ", katakana: "ヅ", row: "d" },
  { romaji: "de", hiragana: "で", katakana: "デ", row: "d" },
  { romaji: "do", hiragana: "ど", katakana: "ド", row: "d" },

  { romaji: "ba", hiragana: "ば", katakana: "バ", row: "b" },
  { romaji: "bi", hiragana: "び", katakana: "ビ", row: "b" },
  { romaji: "bu", hiragana: "ぶ", katakana: "ブ", row: "b" },
  { romaji: "be", hiragana: "べ", katakana: "ベ", row: "b" },
  { romaji: "bo", hiragana: "ぼ", katakana: "ボ", row: "b" },

  { romaji: "pa", hiragana: "ぱ", katakana: "パ", row: "p" },
  { romaji: "pi", hiragana: "ぴ", katakana: "ピ", row: "p" },
  { romaji: "pu", hiragana: "ぷ", katakana: "プ", row: "p" },
  { romaji: "pe", hiragana: "ぺ", katakana: "ペ", row: "p" },
  { romaji: "po", hiragana: "ぽ", katakana: "ポ", row: "p" },

  { romaji: "kya", hiragana: "きゃ", katakana: "キャ", row: "ky" },
  { romaji: "kyu", hiragana: "きゅ", katakana: "キュ", row: "ky" },
  { romaji: "kyo", hiragana: "きょ", katakana: "キョ", row: "ky" },
  { romaji: "gya", hiragana: "ぎゃ", katakana: "ギャ", row: "gy" },
  { romaji: "gyu", hiragana: "ぎゅ", katakana: "ギュ", row: "gy" },
  { romaji: "gyo", hiragana: "ぎょ", katakana: "ギョ", row: "gy" },

  { romaji: "sha", hiragana: "しゃ", katakana: "シャ", row: "sh" },
  { romaji: "shu", hiragana: "しゅ", katakana: "シュ", row: "sh" },
  { romaji: "sho", hiragana: "しょ", katakana: "ショ", row: "sh" },
  { romaji: "ja", hiragana: "じゃ", katakana: "ジャ", row: "j" },
  { romaji: "ju", hiragana: "じゅ", katakana: "ジュ", row: "j" },
  { romaji: "jo", hiragana: "じょ", katakana: "ジョ", row: "j" },

  { romaji: "cha", hiragana: "ちゃ", katakana: "チャ", row: "ch" },
  { romaji: "chu", hiragana: "ちゅ", katakana: "チュ", row: "ch" },
  { romaji: "cho", hiragana: "ちょ", katakana: "チョ", row: "ch" },

  { romaji: "nya", hiragana: "にゃ", katakana: "ニャ", row: "ny" },
  { romaji: "nyu", hiragana: "にゅ", katakana: "ニュ", row: "ny" },
  { romaji: "nyo", hiragana: "にょ", katakana: "ニョ", row: "ny" },

  { romaji: "hya", hiragana: "ひゃ", katakana: "ヒャ", row: "hy" },
  { romaji: "hyu", hiragana: "ひゅ", katakana: "ヒュ", row: "hy" },
  { romaji: "hyo", hiragana: "ひょ", katakana: "ヒョ", row: "hy" },
  { romaji: "bya", hiragana: "びゃ", katakana: "ビャ", row: "by" },
  { romaji: "byu", hiragana: "びゅ", katakana: "ビュ", row: "by" },
  { romaji: "byo", hiragana: "びょ", katakana: "ビョ", row: "by" },
  { romaji: "pya", hiragana: "ぴゃ", katakana: "ピャ", row: "py" },
  { romaji: "pyu", hiragana: "ぴゅ", katakana: "ピュ", row: "py" },
  { romaji: "pyo", hiragana: "ぴょ", katakana: "ピョ", row: "py" },

  { romaji: "mya", hiragana: "みゃ", katakana: "ミャ", row: "my" },
  { romaji: "myu", hiragana: "みゅ", katakana: "ミュ", row: "my" },
  { romaji: "myo", hiragana: "みょ", katakana: "ミョ", row: "my" },

  { romaji: "rya", hiragana: "りゃ", katakana: "リャ", row: "ry" },
  { romaji: "ryu", hiragana: "りゅ", katakana: "リュ", row: "ry" },
  { romaji: "ryo", hiragana: "りょ", katakana: "リョ", row: "ry" },
];

function buildEntry(cell: KanaCell, script: KanaScript): KanaEntry {
  const character = script === "hiragana" ? cell.hiragana : cell.katakana;
  const examples =
    script === "katakana"
      ? getKatakanaExamplesForRomaji(cell.romaji)
      : getExamplesForRomaji(cell.romaji);

  return {
    character,
    romaji: cell.romaji,
    script,
    row: cell.row,
    audio: `${script}-${cell.romaji}.mp3`,
    exampleWords: examples.slice(0, 3),
  };
}

export function buildKanaDataset(): KanaDataset {
  return {
    hiragana: KANA_TABLE.map((cell) => buildEntry(cell, "hiragana")),
    katakana: KANA_TABLE.map((cell) => buildEntry(cell, "katakana")),
  };
}

export const ROW_LABELS: Record<string, string> = {
  vowels: "Vowels",
  k: "K",
  s: "S",
  t: "T",
  n: "N",
  h: "H",
  m: "M",
  y: "Y",
  r: "R",
  w: "W",
  special: "N",
  g: "G (dakuten)",
  z: "Z / J (dakuten)",
  d: "D (dakuten)",
  b: "B (dakuten)",
  p: "P (handakuten)",
  ky: "KY",
  gy: "GY",
  sh: "SH",
  j: "J",
  ch: "CH",
  ny: "NY",
  hy: "HY",
  by: "BY",
  py: "PY",
  my: "MY",
  ry: "RY",
};

export const ROW_ORDER = [
  "vowels",
  "k",
  "s",
  "t",
  "n",
  "h",
  "m",
  "y",
  "r",
  "w",
  "special",
  "g",
  "z",
  "d",
  "b",
  "p",
  "ky",
  "gy",
  "sh",
  "j",
  "ch",
  "ny",
  "hy",
  "by",
  "py",
  "my",
  "ry",
] as const;
