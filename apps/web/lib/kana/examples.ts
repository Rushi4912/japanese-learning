import type { KanaExampleWord } from "./types";

/** Real example words keyed by romaji — shared across scripts where applicable. */
export const KANA_EXAMPLES: Record<string, KanaExampleWord[]> = {
  a: [
    { word: "あめ", reading: "ame", meaning: "rain", dictionarySlug: "ame" },
    { word: "あか", reading: "aka", meaning: "red", dictionarySlug: "aka" },
    { word: "あさ", reading: "asa", meaning: "morning", dictionarySlug: "asa" },
  ],
  i: [
    { word: "いぬ", reading: "inu", meaning: "dog", dictionarySlug: "inu" },
    { word: "いえ", reading: "ie", meaning: "house", dictionarySlug: "ie" },
    { word: "いち", reading: "ichi", meaning: "one", dictionarySlug: "ichi" },
  ],
  u: [
    { word: "うみ", reading: "umi", meaning: "sea", dictionarySlug: "umi" },
    { word: "うし", reading: "ushi", meaning: "cow", dictionarySlug: "ushi" },
    { word: "うた", reading: "uta", meaning: "song", dictionarySlug: "uta" },
  ],
  e: [
    { word: "えき", reading: "eki", meaning: "station", dictionarySlug: "eki" },
    { word: "えん", reading: "en", meaning: "yen", dictionarySlug: "en" },
    { word: "えいご", reading: "eigo", meaning: "English", dictionarySlug: "eigo" },
  ],
  o: [
    { word: "おと", reading: "oto", meaning: "sound", dictionarySlug: "oto" },
    { word: "おか", reading: "oka", meaning: "hill", dictionarySlug: "oka" },
    { word: "おちゃ", reading: "ocha", meaning: "tea", dictionarySlug: "ocha" },
  ],
  ka: [
    { word: "かさ", reading: "kasa", meaning: "umbrella", dictionarySlug: "kasa" },
    { word: "かお", reading: "kao", meaning: "face", dictionarySlug: "kao" },
    { word: "かぜ", reading: "kaze", meaning: "wind; cold", dictionarySlug: "kaze" },
  ],
  ki: [
    { word: "きく", reading: "kiku", meaning: "to listen; chrysanthemum", dictionarySlug: "kiku" },
    { word: "き", reading: "ki", meaning: "tree", dictionarySlug: "ki" },
    { word: "きた", reading: "kita", meaning: "north", dictionarySlug: "kita" },
  ],
  ku: [
    { word: "くつ", reading: "kutsu", meaning: "shoes", dictionarySlug: "kutsu" },
    { word: "くち", reading: "kuchi", meaning: "mouth", dictionarySlug: "kuchi" },
    { word: "くも", reading: "kumo", meaning: "cloud; spider", dictionarySlug: "kumo" },
  ],
  ke: [
    { word: "けさ", reading: "kesa", meaning: "this morning", dictionarySlug: "kesa" },
    { word: "けむり", reading: "kemuri", meaning: "smoke", dictionarySlug: "kemuri" },
  ],
  ko: [
    { word: "こえ", reading: "koe", meaning: "voice", dictionarySlug: "koe" },
    { word: "ここ", reading: "koko", meaning: "here", dictionarySlug: "koko" },
    { word: "こども", reading: "kodomo", meaning: "child", dictionarySlug: "kodomo" },
  ],
  sa: [
    { word: "さかな", reading: "sakana", meaning: "fish", dictionarySlug: "sakana" },
    { word: "さくら", reading: "sakura", meaning: "cherry blossom", dictionarySlug: "sakura" },
    { word: "さむい", reading: "samui", meaning: "cold", dictionarySlug: "samui" },
  ],
  shi: [
    { word: "しお", reading: "shio", meaning: "salt", dictionarySlug: "shio" },
    { word: "しろ", reading: "shiro", meaning: "white", dictionarySlug: "shiro" },
    { word: "しごと", reading: "shigoto", meaning: "work; job", dictionarySlug: "shigoto" },
  ],
  su: [
    { word: "すし", reading: "sushi", meaning: "sushi", dictionarySlug: "sushi" },
    { word: "すき", reading: "suki", meaning: "like; fond of", dictionarySlug: "suki" },
    { word: "すこし", reading: "sukoshi", meaning: "a little", dictionarySlug: "sukoshi" },
  ],
  se: [
    { word: "せんせい", reading: "sensei", meaning: "teacher", dictionarySlug: "sensei" },
    { word: "せかい", reading: "sekai", meaning: "world", dictionarySlug: "sekai" },
  ],
  so: [
    { word: "そら", reading: "sora", meaning: "sky", dictionarySlug: "sora" },
    { word: "そと", reading: "soto", meaning: "outside", dictionarySlug: "soto" },
    { word: "そば", reading: "soba", meaning: "buckwheat noodles; beside", dictionarySlug: "soba" },
  ],
  ta: [
    { word: "たべる", reading: "taberu", meaning: "to eat", dictionarySlug: "taberu" },
    { word: "たかい", reading: "takai", meaning: "tall; expensive", dictionarySlug: "takai" },
    { word: "たまご", reading: "tamago", meaning: "egg", dictionarySlug: "tamago" },
  ],
  chi: [
    { word: "ちず", reading: "chizu", meaning: "map", dictionarySlug: "chizu" },
    { word: "ちかい", reading: "chikai", meaning: "near", dictionarySlug: "chikai" },
    { word: "ちいさい", reading: "chiisai", meaning: "small", dictionarySlug: "chiisai" },
  ],
  tsu: [
    { word: "つき", reading: "tsuki", meaning: "moon; month", dictionarySlug: "tsuki" },
    { word: "つくえ", reading: "tsukue", meaning: "desk", dictionarySlug: "tsukue" },
    { word: "つよい", reading: "tsuyoi", meaning: "strong", dictionarySlug: "tsuyoi" },
  ],
  te: [
    { word: "て", reading: "te", meaning: "hand", dictionarySlug: "te" },
    { word: "てがみ", reading: "tegami", meaning: "letter", dictionarySlug: "tegami" },
    { word: "てんき", reading: "tenki", meaning: "weather", dictionarySlug: "tenki" },
  ],
  to: [
    { word: "とけい", reading: "tokei", meaning: "clock; watch", dictionarySlug: "tokei" },
    { word: "とり", reading: "tori", meaning: "bird", dictionarySlug: "tori" },
    { word: "ともだち", reading: "tomodachi", meaning: "friend", dictionarySlug: "tomodachi" },
  ],
  na: [
    { word: "なつ", reading: "natsu", meaning: "summer", dictionarySlug: "natsu" },
    { word: "なまえ", reading: "namae", meaning: "name", dictionarySlug: "namae" },
    { word: "なか", reading: "naka", meaning: "inside", dictionarySlug: "naka" },
  ],
  ni: [
    { word: "にく", reading: "niku", meaning: "meat", dictionarySlug: "niku" },
    { word: "にほん", reading: "nihon", meaning: "Japan", dictionarySlug: "nihon" },
    { word: "にわ", reading: "niwa", meaning: "garden", dictionarySlug: "niwa" },
  ],
  nu: [
    { word: "ぬの", reading: "nuno", meaning: "cloth", dictionarySlug: "nuno" },
    { word: "ぬる", reading: "nuru", meaning: "to paint; to varnish", dictionarySlug: "nuru" },
  ],
  ne: [
    { word: "ねこ", reading: "neko", meaning: "cat", dictionarySlug: "neko" },
    { word: "ねる", reading: "neru", meaning: "to sleep", dictionarySlug: "neru" },
  ],
  no: [
    { word: "のむ", reading: "nomu", meaning: "to drink", dictionarySlug: "nomu" },
    { word: "のり", reading: "nori", meaning: "seaweed", dictionarySlug: "nori" },
  ],
  ha: [
    { word: "はな", reading: "hana", meaning: "flower; nose", dictionarySlug: "hana" },
    { word: "はし", reading: "hashi", meaning: "bridge; chopsticks", dictionarySlug: "hashi" },
    { word: "はやい", reading: "hayai", meaning: "fast; early", dictionarySlug: "hayai" },
  ],
  hi: [
    { word: "ひ", reading: "hi", meaning: "fire; day", dictionarySlug: "hi" },
    { word: "ひこうき", reading: "hikouki", meaning: "airplane", dictionarySlug: "hikouki" },
    { word: "ひる", reading: "hiru", meaning: "noon", dictionarySlug: "hiru" },
  ],
  fu: [
    { word: "ふね", reading: "fune", meaning: "ship; boat", dictionarySlug: "fune" },
    { word: "ふゆ", reading: "fuyu", meaning: "winter", dictionarySlug: "fuyu" },
    { word: "ふく", reading: "fuku", meaning: "clothes; to blow", dictionarySlug: "fuku" },
  ],
  he: [
    { word: "へた", reading: "heta", meaning: "unskilled", dictionarySlug: "heta" },
    { word: "へや", reading: "heya", meaning: "room", dictionarySlug: "heya" },
  ],
  ho: [
    { word: "ほん", reading: "hon", meaning: "book", dictionarySlug: "hon" },
    { word: "ほし", reading: "hoshi", meaning: "star", dictionarySlug: "hoshi" },
    { word: "ほんとう", reading: "hontou", meaning: "truth; really", dictionarySlug: "hontou" },
  ],
  ma: [
    { word: "まち", reading: "machi", meaning: "town", dictionarySlug: "machi" },
    { word: "まど", reading: "mado", meaning: "window", dictionarySlug: "mado" },
    { word: "まつ", reading: "matsu", meaning: "pine tree; to wait", dictionarySlug: "matsu" },
  ],
  mi: [
    { word: "みず", reading: "mizu", meaning: "water", dictionarySlug: "mizu" },
    { word: "みち", reading: "michi", meaning: "road; way", dictionarySlug: "michi" },
    { word: "みる", reading: "miru", meaning: "to see", dictionarySlug: "miru" },
  ],
  mu: [
    { word: "むし", reading: "mushi", meaning: "insect", dictionarySlug: "mushi" },
    { word: "むずかしい", reading: "muzukashii", meaning: "difficult", dictionarySlug: "muzukashii" },
  ],
  me: [
    { word: "め", reading: "me", meaning: "eye", dictionarySlug: "me" },
    { word: "めがね", reading: "megane", meaning: "glasses", dictionarySlug: "megane" },
  ],
  mo: [
    { word: "もり", reading: "mori", meaning: "forest", dictionarySlug: "mori" },
    { word: "もん", reading: "mon", meaning: "gate", dictionarySlug: "mon" },
    { word: "もっと", reading: "motto", meaning: "more", dictionarySlug: "motto" },
  ],
  ya: [
    { word: "やま", reading: "yama", meaning: "mountain", dictionarySlug: "yama" },
    { word: "やさい", reading: "yasai", meaning: "vegetable", dictionarySlug: "yasai" },
    { word: "やすい", reading: "yasui", meaning: "cheap", dictionarySlug: "yasui" },
  ],
  yu: [
    { word: "ゆき", reading: "yuki", meaning: "snow", dictionarySlug: "yuki" },
    { word: "ゆめ", reading: "yume", meaning: "dream", dictionarySlug: "yume" },
  ],
  yo: [
    { word: "よる", reading: "yoru", meaning: "night", dictionarySlug: "yoru" },
    { word: "よむ", reading: "yomu", meaning: "to read", dictionarySlug: "yomu" },
    { word: "よこ", reading: "yoko", meaning: "beside; horizontal", dictionarySlug: "yoko" },
  ],
  ra: [
    { word: "らく", reading: "raku", meaning: "comfort; ease", dictionarySlug: "raku" },
    { word: "らいねん", reading: "rainen", meaning: "next year", dictionarySlug: "rainen" },
  ],
  ri: [
    { word: "りす", reading: "risu", meaning: "squirrel", dictionarySlug: "risu" },
    { word: "りんご", reading: "ringo", meaning: "apple", dictionarySlug: "ringo" },
    { word: "りょこう", reading: "ryokou", meaning: "travel", dictionarySlug: "ryokou" },
  ],
  ru: [
    { word: "るす", reading: "rusu", meaning: "absence", dictionarySlug: "rusu" },
    { word: "るい", reading: "rui", meaning: "kind; category", dictionarySlug: "rui" },
  ],
  re: [
    { word: "れきし", reading: "rekishi", meaning: "history", dictionarySlug: "rekishi" },
    { word: "れい", reading: "rei", meaning: "example; zero", dictionarySlug: "rei" },
  ],
  ro: [
    { word: "ろく", reading: "roku", meaning: "six", dictionarySlug: "roku" },
    { word: "ろうそく", reading: "rousoku", meaning: "candle", dictionarySlug: "rousoku" },
  ],
  wa: [
    { word: "わかる", reading: "wakaru", meaning: "to understand", dictionarySlug: "wakaru" },
    { word: "わたし", reading: "watashi", meaning: "I; me", dictionarySlug: "watashi" },
  ],
  wo: [
    { word: "を", reading: "wo", meaning: "object marker particle", dictionarySlug: "wo" },
    { word: "をと", reading: "oto", meaning: "sound", dictionarySlug: "oto" },
  ],
  n: [
    { word: "ほん", reading: "hon", meaning: "book", dictionarySlug: "hon" },
    { word: "せんせい", reading: "sensei", meaning: "teacher", dictionarySlug: "sensei" },
    { word: "にほん", reading: "nihon", meaning: "Japan", dictionarySlug: "nihon" },
  ],
  ga: [
    { word: "がっこう", reading: "gakkou", meaning: "school", dictionarySlug: "gakkou" },
    { word: "がくせい", reading: "gakusei", meaning: "student", dictionarySlug: "gakusei" },
  ],
  gi: [
    { word: "ぎん", reading: "gin", meaning: "silver", dictionarySlug: "gin" },
    { word: "ぎゅうにく", reading: "gyuuniku", meaning: "beef", dictionarySlug: "gyuuniku" },
  ],
  gu: [
    { word: "ぐあい", reading: "guai", meaning: "condition; health", dictionarySlug: "guai" },
  ],
  ge: [
    { word: "げんき", reading: "genki", meaning: "healthy; energetic", dictionarySlug: "genki" },
    { word: "げんかん", reading: "genkan", meaning: "entryway", dictionarySlug: "genkan" },
  ],
  go: [
    { word: "ごはん", reading: "gohan", meaning: "rice; meal", dictionarySlug: "gohan" },
    { word: "ごご", reading: "gogo", meaning: "afternoon", dictionarySlug: "gogo" },
  ],
  za: [
    { word: "ざっし", reading: "zasshi", meaning: "magazine", dictionarySlug: "zasshi" },
  ],
  ji: [
    { word: "じかん", reading: "jikan", meaning: "time", dictionarySlug: "jikan" },
    { word: "じしょ", reading: "jisho", meaning: "dictionary", dictionarySlug: "jisho" },
    { word: "じてんしゃ", reading: "jitensha", meaning: "bicycle", dictionarySlug: "jitensha" },
  ],
  zu: [
    { word: "ず", reading: "zu", meaning: "diagram; figure", dictionarySlug: "zu" },
    { word: "ずぼん", reading: "zubon", meaning: "trousers", dictionarySlug: "zubon" },
  ],
  ze: [
    { word: "ぜんぶ", reading: "zenbu", meaning: "all", dictionarySlug: "zenbu" },
  ],
  zo: [
    { word: "ぞう", reading: "zou", meaning: "elephant", dictionarySlug: "zou" },
    { word: "ぞっこん", reading: "zokkon", meaning: "deeply in love", dictionarySlug: "zokkon" },
  ],
  da: [
    { word: "だいがく", reading: "daigaku", meaning: "university", dictionarySlug: "daigaku" },
    { word: "だいじょうぶ", reading: "daijoubu", meaning: "okay; all right", dictionarySlug: "daijoubu" },
  ],
  di: [
    { word: "ちから", reading: "chikara", meaning: "power; strength", dictionarySlug: "chikara" },
  ],
  du: [
    { word: "づつう", reading: "zutsuu", meaning: "headache", dictionarySlug: "zutsuu" },
  ],
  de: [
    { word: "でんわ", reading: "denwa", meaning: "telephone", dictionarySlug: "denwa" },
    { word: "でんき", reading: "denki", meaning: "electricity", dictionarySlug: "denki" },
  ],
  do: [
    { word: "どうぶつ", reading: "doubutsu", meaning: "animal", dictionarySlug: "doubutsu" },
    { word: "どこ", reading: "doko", meaning: "where", dictionarySlug: "doko" },
  ],
  ba: [
    { word: "ばしょ", reading: "basho", meaning: "place", dictionarySlug: "basho" },
    { word: "ばん", reading: "ban", meaning: "evening; counter for orders", dictionarySlug: "ban" },
  ],
  bi: [
    { word: "びょういん", reading: "byouin", meaning: "hospital", dictionarySlug: "byouin" },
    { word: "びる", reading: "biru", meaning: "building", dictionarySlug: "biru" },
  ],
  bu: [
    { word: "ぶた", reading: "buta", meaning: "pig", dictionarySlug: "buta" },
    { word: "ぶんぽう", reading: "bunpou", meaning: "grammar", dictionarySlug: "bunpou" },
  ],
  be: [
    { word: "べんきょう", reading: "benkyou", meaning: "study", dictionarySlug: "benkyou" },
    { word: "べんり", reading: "benri", meaning: "convenient", dictionarySlug: "benri" },
  ],
  bo: [
    { word: "ぼく", reading: "boku", meaning: "I (male)", dictionarySlug: "boku" },
    { word: "ぼうし", reading: "boushi", meaning: "hat", dictionarySlug: "boushi" },
  ],
  pa: [
    { word: "ぱん", reading: "pan", meaning: "bread", dictionarySlug: "pan" },
    { word: "ぱすぽーと", reading: "pasupooto", meaning: "passport", dictionarySlug: "pasupooto" },
  ],
  pi: [
    { word: "ぴあの", reading: "piano", meaning: "piano", dictionarySlug: "piano" },
    { word: "ぴくるす", reading: "pikurusu", meaning: "picnic", dictionarySlug: "pikurusu" },
  ],
  pu: [
    { word: "ぷーる", reading: "puuru", meaning: "pool", dictionarySlug: "puuru" },
  ],
  pe: [
    { word: "ぺん", reading: "pen", meaning: "pen", dictionarySlug: "pen" },
    { word: "ぺこぺこ", reading: "peko peko", meaning: "starving", dictionarySlug: "pekopeko" },
  ],
  po: [
    { word: "ぽけっと", reading: "poketto", meaning: "pocket", dictionarySlug: "poketto" },
    { word: "ぽすと", reading: "posuto", meaning: "post; mail", dictionarySlug: "posuto" },
  ],
  kya: [
    { word: "きゃく", reading: "kyaku", meaning: "guest; customer", dictionarySlug: "kyaku" },
    { word: "きゃりー", reading: "kyarii", meaning: "curry", dictionarySlug: "kyarii" },
  ],
  kyu: [
    { word: "きゅう", reading: "kyuu", meaning: "nine; emergency", dictionarySlug: "kyuu" },
    { word: "きゅうり", reading: "kyuuri", meaning: "cucumber", dictionarySlug: "kyuuri" },
  ],
  kyo: [
    { word: "きょう", reading: "kyou", meaning: "today", dictionarySlug: "kyou" },
    { word: "きょうしつ", reading: "kyoushitsu", meaning: "classroom", dictionarySlug: "kyoushitsu" },
  ],
  gya: [
    { word: "ぎゃく", reading: "gyaku", meaning: "reverse; opposite", dictionarySlug: "gyaku" },
  ],
  gyu: [
    { word: "ぎゅうにゅう", reading: "gyuunyuu", meaning: "milk", dictionarySlug: "gyuunyuu" },
  ],
  gyo: [
    { word: "ぎょうざ", reading: "gyouza", meaning: "dumpling", dictionarySlug: "gyouza" },
  ],
  sha: [
    { word: "しゃしん", reading: "shashin", meaning: "photograph", dictionarySlug: "shashin" },
    { word: "しゃべる", reading: "shaberu", meaning: "to chat", dictionarySlug: "shaberu" },
  ],
  shu: [
    { word: "しゅくだい", reading: "shukudai", meaning: "homework", dictionarySlug: "shukudai" },
    { word: "しゅみ", reading: "shumi", meaning: "hobby", dictionarySlug: "shumi" },
  ],
  sho: [
    { word: "しょうゆ", reading: "shouyu", meaning: "soy sauce", dictionarySlug: "shouyu" },
    { word: "しょうがっこう", reading: "shougakkou", meaning: "elementary school", dictionarySlug: "shougakkou" },
  ],
  ja: [
    { word: "じゃま", reading: "jama", meaning: "hindrance", dictionarySlug: "jama" },
    { word: "じゃがいも", reading: "jagaimo", meaning: "potato", dictionarySlug: "jagaimo" },
  ],
  ju: [
    { word: "じゅう", reading: "juu", meaning: "ten", dictionarySlug: "juu" },
    { word: "じゅぎょう", reading: "jugyou", meaning: "class; lesson", dictionarySlug: "jugyou" },
  ],
  jo: [
    { word: "じょうず", reading: "jouzu", meaning: "skillful", dictionarySlug: "jouzu" },
    { word: "じょうほう", reading: "jouhou", meaning: "information", dictionarySlug: "jouhou" },
  ],
  cha: [
    { word: "ちゃいろ", reading: "chairo", meaning: "brown", dictionarySlug: "chairo" },
    { word: "ちゃわん", reading: "chawan", meaning: "rice bowl", dictionarySlug: "chawan" },
  ],
  chu: [
    { word: "ちゅう", reading: "chuu", meaning: "middle; inside", dictionarySlug: "chuu" },
    { word: "ちゅうごく", reading: "chuugoku", meaning: "China", dictionarySlug: "chuugoku" },
  ],
  cho: [
    { word: "ちょうど", reading: "choudo", meaning: "exactly", dictionarySlug: "choudo" },
    { word: "ちょうちょ", reading: "choucho", meaning: "butterfly", dictionarySlug: "choucho" },
  ],
  nya: [
    { word: "にゃん", reading: "nyan", meaning: "meow", dictionarySlug: "nyan" },
  ],
  nyu: [
    { word: "にゅうがく", reading: "nyuugaku", meaning: "school admission", dictionarySlug: "nyuugaku" },
  ],
  nyo: [
    { word: "にょろにょろ", reading: "nyoronyoro", meaning: "wiggling", dictionarySlug: "nyoronyoro" },
  ],
  hya: [
    { word: "ひゃく", reading: "hyaku", meaning: "hundred", dictionarySlug: "hyaku" },
    { word: "ひゃっはー", reading: "hyahhaa", meaning: "exclamation of effort", dictionarySlug: "hyahhaa" },
  ],
  hyu: [
    { word: "ひゅう", reading: "hyuu", meaning: "whoosh (sound)", dictionarySlug: "hyuu" },
  ],
  hyo: [
    { word: "ひょう", reading: "hyou", meaning: "table; label", dictionarySlug: "hyou" },
    { word: "ひょうたん", reading: "hyoutan", meaning: "gourd", dictionarySlug: "hyoutan" },
  ],
  bya: [
    { word: "びゃく", reading: "byaku", meaning: "hundred (in compounds)", dictionarySlug: "byaku" },
  ],
  byu: [
    { word: "びゅーりんぐ", reading: "byuuringu", meaning: "healing", dictionarySlug: "byuuringu" },
  ],
  byo: [
    { word: "びょうき", reading: "byouki", meaning: "illness", dictionarySlug: "byouki" },
  ],
  pya: [
    { word: "ぴゃん", reading: "pyan", meaning: "bang (sound)", dictionarySlug: "pyan" },
  ],
  pyu: [
    { word: "ぴゅう", reading: "pyuu", meaning: "squeak (sound)", dictionarySlug: "pyuu" },
  ],
  pyo: [
    { word: "ぴょん", reading: "pyon", meaning: "hop (sound)", dictionarySlug: "pyon" },
  ],
  mya: [
    { word: "みゃく", reading: "myaku", meaning: "pulse", dictionarySlug: "myaku" },
  ],
  myu: [
    { word: "みゅうじっく", reading: "myuujikku", meaning: "music", dictionarySlug: "myuujikku" },
  ],
  myo: [
    { word: "みょうじ", reading: "myouji", meaning: "family name", dictionarySlug: "myouji" },
  ],
  rya: [
    { word: "りゃく", reading: "ryaku", meaning: "abbreviation", dictionarySlug: "ryaku" },
    { word: "りゃん", reading: "ryan", meaning: "lion (loanword)", dictionarySlug: "ryan" },
  ],
  ryu: [
    { word: "りゅう", reading: "ryuu", meaning: "dragon", dictionarySlug: "ryuu" },
    { word: "りゅうがく", reading: "ryuugaku", meaning: "study abroad", dictionarySlug: "ryuugaku" },
  ],
  ryo: [
    { word: "りょう", reading: "ryou", meaning: "dormitory; both", dictionarySlug: "ryou" },
    { word: "りょうり", reading: "ryouri", meaning: "cooking; cuisine", dictionarySlug: "ryouri" },
  ],
};

export function getExamplesForRomaji(romaji: string): KanaExampleWord[] {
  return KANA_EXAMPLES[romaji] ?? [];
}
