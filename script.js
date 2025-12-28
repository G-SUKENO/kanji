const grade1Questions = [
  // 一: いち、ひと
  { sentence: "<span class='kanji-highlight'>一</span>ばんになる。", answer: "いち", yomi: "いち" },
  { sentence: "<span class='kanji-highlight'>一</span>つ。", answer: "ひと", yomi: "ひと" },
  { sentence: "<span class='kanji-highlight'>一</span>月。", answer: "いち", yomi: "いち" },
  // 右: みぎ
  { sentence: "<span class='kanji-highlight'>右</span>の手をあげる。", answer: "みぎ", yomi: "みぎ" },
  // 雨: あめ
  { sentence: "あしたは<span class='kanji-highlight'>雨</span>がふるでしょう。", answer: "あめ", yomi: "あめ" },
  // 円: えん、まる
  { sentence: "百<span class='kanji-highlight'>円</span>玉をひろう。", answer: "えん", yomi: "えん" },
  { sentence: "<span class='kanji-highlight'>円</span>いお皿。", answer: "まる", yomi: "まる" },
  // 王: おう
  { sentence: "<span class='kanji-highlight'>王</span>さまのかんむり。", answer: "おう", yomi: "おう" },
  // 音: おと、おん
  { sentence: "ピアノの<span class='kanji-highlight'>音</span>がきこえる。", answer: "おと", yomi: "おと" },
  { sentence: "<span class='kanji-highlight'>音</span>楽をきく。", answer: "おん", yomi: "おん" },
  // 下: した
  { sentence: "机の<span class='kanji-highlight'>下</span>にもぐる。", answer: "した", yomi: "した" },
  // 火: ひ、か
  { sentence: "<span class='kanji-highlight'>火</span>にちかづくとあつい。", answer: "ひ", yomi: "ひ" },
  { sentence: "<span class='kanji-highlight'>火</span>曜日。", answer: "か", yomi: "か" },
  // 花: はな、か
  { sentence: "きれいない<span class='kanji-highlight'>花</span>がさいた。", answer: "はな", yomi: "はな" },
  { sentence: "<span class='kanji-highlight'>花</span>びん。", answer: "か", yomi: "か" },
  // 貝: かい
  { sentence: "海で<span class='kanji-highlight'>貝</span>をさがす。", answer: "かい", yomi: "かい" },
  // 学: まな
  { sentence: "いろいろ<span class='kanji-highlight'>学</span>ぶ。", answer: "まな", yomi: "まな" },
  // 気: き
  { sentence: "元<span class='kanji-highlight'>気</span>にあいさつする。", answer: "き", yomi: "き" },
  // 九: ここの、きゅう
  { sentence: "<span class='kanji-highlight'>九</span>つかぞえる。", answer: "ここの", yomi: "ここの" },
  { sentence: "<span class='kanji-highlight'>九</span>ひきのねこ。", answer: "きゅう", yomi: "きゅう" },
  // 休: やす、きゅう
  { sentence: "日曜日は<span class='kanji-highlight'>休</span>みです。", answer: "やす", yomi: "やす" },
  { sentence: "<span class='kanji-highlight'>休</span>日。", answer: "きゅう", yomi: "きゅう" },
  // 玉: たま
  { sentence: "お<span class='kanji-highlight'>玉</span>じゃくし。", answer: "たま", yomi: "たま" },
  // 金: きん、かね
  { sentence: "<span class='kanji-highlight'>金</span>メダルをもらう。", answer: "きん", yomi: "きん" },
  { sentence: "お<span class='kanji-highlight'>金</span>もち。", answer: "かね", yomi: "かね" },
  // 空: そら、くう
  { sentence: "<span class='kanji-highlight'>空</span>がとてもきれいです。", answer: "そら", yomi: "そら" },
  { sentence: "<span class='kanji-highlight'>空</span>気がきれい。", answer: "くう", yomi: "くう" },
  // 月: つき、げつ
  { sentence: "<span class='kanji-highlight'>月</span>がきれいな夜。", answer: "つき", yomi: "つき" },
  { sentence: "<span class='kanji-highlight'>月</span>曜日。", answer: "げつ", yomi: "げつ" },
  // 犬: いぬ
  { sentence: "公園で<span class='kanji-highlight'>犬</span>とあそぶ。", answer: "いぬ", yomi: "いぬ" },
  // 見: み、けん
  { sentence: "テレビを<span class='kanji-highlight'>見</span>る。", answer: "み", yomi: "み" },
  { sentence: "工場<span class='kanji-highlight'>見</span>学。", answer: "けん", yomi: "けん" },
  // 五: ご、いつ
  { sentence: "<span class='kanji-highlight'>五</span>回手をたたく。", answer: "ご", yomi: "ご" },
  { sentence: "<span class='kanji-highlight'>五</span>つ。", answer: "いつ", yomi: "いつ" },
  // 口: くち
  { sentence: "大きな<span class='kanji-highlight'>口</span>をあける。", answer: "くち", yomi: "くち" },
  // 校: こう
  { sentence: "わたしは<span class='kanji-highlight'>学校</span>に行きたくない!", answer: "がっこう", yomi: "がっこう" },
  // 左: ひだり
  { sentence: "<span class='kanji-highlight'>左</span>にまがる。", answer: "ひだり", yomi: "ひだり" },
  // 三: さん、みっ
  { sentence: "<span class='kanji-highlight'>三</span>人であそぶ。", answer: "さん", yomi: "さん" },
  { sentence: "<span class='kanji-highlight'>三</span>つ。", answer: "みっ", yomi: "みっ" },
  // 山: やま、さん
  { sentence: "<span class='kanji-highlight'>山</span>にのぼる。", answer: "やま", yomi: "やま" },
  { sentence: "富士<span class='kanji-highlight'>山</span>。", answer: "さん", yomi: "さん" },
  // 子: こ
  { sentence: "男の<span class='kanji-highlight'>子</span>が走る。", answer: "こ", yomi: "こ" },
  // 四: よっ、し
  { sentence: "<span class='kanji-highlight'>四</span>つのお菓子。", answer: "よっ", yomi: "よっ" },
  { sentence: "<span class='kanji-highlight'>四</span>月。", answer: "し", yomi: "し" },
  // 糸: いと
  { sentence: "<span class='kanji-highlight'>糸</span>でぬう。", answer: "いと", yomi: "いと" },
  // 字: じ
  { sentence: "きれいに<span class='kanji-highlight'>字</span>を書く。", answer: "じ", yomi: "じ" },
  // 耳: みみ
  { sentence: "<span class='kanji-highlight'>耳</span>をすます。", answer: "みみ", yomi: "みみ" },
  // 七: なな、しち
  { sentence: "<span class='kanji-highlight'>七</span>色の虹。", answer: "なな", yomi: "なな" },
  { sentence: "<span class='kanji-highlight'>七</span>月。", answer: "しち", yomi: "しち" },
  // 車: くるま、しゃ
  { sentence: "<span class='kanji-highlight'>車</span>にのる。", answer: "くるま", yomi: "くるま" },
  { sentence: "電<span class='kanji-highlight'>車</span>。", answer: "しゃ", yomi: "しゃ" },
  // 手: て
  { sentence: "<span class='kanji-highlight'>手</span>をあらう。", answer: "て", yomi: "て" },
  // 手紙: てがみ
  { sentence: "先生に<span class='kanji-highlight'>手紙</span>を書く。", answer: "てがみ", yomi: "てがみ" },
  // 十: じゅっ、とお
  { sentence: "<span class='kanji-highlight'>十</span>回とぶ。", answer: "じゅっ", yomi: "じゅっ" },
  { sentence: "<span class='kanji-highlight'>十</span>日。", answer: "とお", yomi: "とお" },
  // 出: で
  { sentence: "部屋から<span class='kanji-highlight'>出</span>る。", answer: "で", yomi: "で" },
  // 女: おんな
  { sentence: "<span class='kanji-highlight'>女</span>の子があそんでいる。", answer: "おんな", yomi: "おんな" },
  // 小: ちい、しょう
  { sentence: "<span class='kanji-highlight'>小</span>さい虫。", answer: "ちい", yomi: "ちい" },
  { sentence: "<span class='kanji-highlight'>小</span>学校。", answer: "しょう", yomi: "しょう" },
  // 上: あ
  { sentence: "見<span class='kanji-highlight'>上</span>げる。", answer: "あ", yomi: "あ" },
  { sentence: "階段を<span class='kanji-highlight'>上</span>がる。", answer: "あ", yomi: "あ" },
  // 森: もり
  { sentence: "<span class='kanji-highlight'>森</span>の中をあるく。", answer: "もり", yomi: "もり" },
  // 人: ひと、じん、にん
  { sentence: "女の<span class='kanji-highlight'>人</span>がいる。", answer: "ひと", yomi: "ひと" },
  { sentence: "日本<span class='kanji-highlight'>人</span>。", answer: "じん", yomi: "じん" },
  { sentence: "三<span class='kanji-highlight'>人</span>。", answer: "にん", yomi: "にん" },
  // 水: みず、すい
  { sentence: "<span class='kanji-highlight'>水</span>をのむ。", answer: "みず", yomi: "みず" },
  { sentence: "<span class='kanji-highlight'>水</span>曜日。", answer: "すい", yomi: "すい" },
  // 正: ただ、しょう
  { sentence: "<span class='kanji-highlight'>正</span>しいこたえ。", answer: "ただ", yomi: "ただ" },
  { sentence: "<span class='kanji-highlight'>正</span>月。", answer: "しょう", yomi: "しょう" },
  // 生: う
  { sentence: "<span class='kanji-highlight'>生</span>まれる。", answer: "う", yomi: "う" },
  // 青: あお
  { sentence: "<span class='kanji-highlight'>青</span>い空。", answer: "あお", yomi: "あお" },
  // 夕: ゆう
  { sentence: "<span class='kanji-highlight'>夕</span>焼けがきれいだ。", answer: "ゆう", yomi: "ゆう" },
  // 石: いし
  { sentence: "<span class='kanji-highlight'>石</span>を拾う。", answer: "いし", yomi: "いし" },
  // 赤: あか
  { sentence: "<span class='kanji-highlight'>赤</span>いりんごを食べる。", answer: "あか", yomi: "あか" },
  // 千: せん
  { sentence: "<span class='kanji-highlight'>千</span>円札。", answer: "せん", yomi: "せん" },
  // 川: かわ
  { sentence: "<span class='kanji-highlight'>川</span>で魚つり。", answer: "かわ", yomi: "かわ" },
  // 先: さき、せん
  { sentence: "<span class='kanji-highlight'>先</span>に行く。", answer: "さき", yomi: "さき" },
  { sentence: "<span class='kanji-highlight'>先</span>生。", answer: "せん", yomi: "せん" },
  // 早: はや
  { sentence: "<span class='kanji-highlight'>早</span>くおきろ。", answer: "はや", yomi: "はや" },
  // 草: くさ
  { sentence: "<span class='kanji-highlight'>草</span>が生える。", answer: "くさ", yomi: "くさ" },
  // 足: あし、そく、た
  { sentence: "<span class='kanji-highlight'>足</span>が速い。", answer: "あし", yomi: "あし" },
  { sentence: "遠<span class='kanji-highlight'>足</span>。", answer: "そく", yomi: "そく" },
  { sentence: "<span class='kanji-highlight'>足</span>りる。", answer: "た", yomi: "た" },
  // 村: むら
  { sentence: "<span class='kanji-highlight'>村</span>のお祭り。", answer: "むら", yomi: "むら" },
  // 大: おお、だい
  { sentence: "<span class='kanji-highlight'>大</span>きな木。", answer: "おお", yomi: "おお" },
  { sentence: "<span class='kanji-highlight'>大</span>学。", answer: "だい", yomi: "だい" },
  // 男: おとこ、だん
  { sentence: "<span class='kanji-highlight'>男</span>の子。", answer: "おとこ", yomi: "おとこ" },
  { sentence: "<span class='kanji-highlight'>男</span>子。", answer: "だん", yomi: "だん" },
  // 竹: たけ
  { sentence: "<span class='kanji-highlight'>竹</span>の子。", answer: "たけ", yomi: "たけ" },
  // 中: じゅう、ちゅう
  { sentence: "家<span class='kanji-highlight'>中</span>を探す。", answer: "じゅう", yomi: "じゅう" },
  { sentence: "<span class='kanji-highlight'>中</span>学校。", answer: "ちゅう", yomi: "ちゅう" },
  // 虫: むし、ちゅう
  { sentence: "<span class='kanji-highlight'>虫</span>をつかまえる。", answer: "むし", yomi: "むし" },
  { sentence: "昆<span class='kanji-highlight'>虫</span>。", answer: "ちゅう", yomi: "ちゅう" },
  // 町: まち
  { sentence: "<span class='kanji-highlight'>町</span>へ行く。", answer: "まち", yomi: "まち" },
  // 天: てん、あま
  { sentence: "<span class='kanji-highlight'>天</span>気がいい。", answer: "てん", yomi: "てん" },
  { sentence: "<span class='kanji-highlight'>天</span>の川。", answer: "あま", yomi: "あま" },
  // 田: た
  { sentence: "<span class='kanji-highlight'>田</span>んぼのカエル。", answer: "た", yomi: "た" },
  // 土: つち、ど
  { sentence: "<span class='kanji-highlight'>土</span>あそび。", answer: "つち", yomi: "つち" },
  { sentence: "<span class='kanji-highlight'>土</span>曜日。", answer: "ど", yomi: "ど" },
  // 二: ふた、に、ふつ
  { sentence: "<span class='kanji-highlight'>二</span>つください。", answer: "ふた", yomi: "ふた" },
  { sentence: "<span class='kanji-highlight'>二</span>ひき。", answer: "に", yomi: "に" },
  { sentence: "<span class='kanji-highlight'>二</span>日。", answer: "ふつ", yomi: "ふつ" },
  // 日: にち
  // 入: はい、にゅう、い
  { sentence: "お風呂に<span class='kanji-highlight'>入</span>る。", answer: "はい", yomi: "はい" },
  { sentence: "<span class='kanji-highlight'>入</span>学。", answer: "にゅう", yomi: "にゅう" },
  { sentence: "お茶を<span class='kanji-highlight'>入</span>れる。", answer: "い", yomi: "い" },
  // 年: ねん、とし
  { sentence: "一<span class='kanji-highlight'>年</span>生。", answer: "ねん", yomi: "ねん" },
  { sentence: "<span class='kanji-highlight'>年</span>をとる。", answer: "とし", yomi: "とし" },
  // 白: しろ、はく
  { sentence: "<span class='kanji-highlight'>白</span>いごはん。", answer: "しろ", yomi: "しろ" },
  { sentence: "<span class='kanji-highlight'>白</span>鳥。", answer: "はく", yomi: "はく" },
  // 八: や、はち
  { sentence: "<span class='kanji-highlight'>八</span>百屋。", answer: "や", yomi: "や" },
  { sentence: "<span class='kanji-highlight'>八</span>ぴき。", answer: "はち", yomi: "はち" },
  // 百: ひゃく
  { sentence: "<span class='kanji-highlight'>百</span>点をとった。", answer: "ひゃく", yomi: "ひゃく" },
  // 文: ぶん、も
  { sentence: "作<span class='kanji-highlight'>文</span>を書く。", answer: "ぶん", yomi: "ぶん" },
  { sentence: "<span class='kanji-highlight'>文</span>字。", answer: "も", yomi: "も" },
  // 母: はは
  { sentence: "<span class='kanji-highlight'>母</span>のおしりは大きい。", answer: "はは", yomi: "はは" },
  // 北: ほく
  // 木: き、もく
  { sentence: "<span class='kanji-highlight'>木</span>にのぼる。", answer: "き", yomi: "き" },
  { sentence: "<span class='kanji-highlight'>木</span>曜日。", answer: "もく", yomi: "もく" },
  // 本: ほん
  { sentence: "<span class='kanji-highlight'>本</span>を読む。", answer: "ほん", yomi: "ほん" },
  // 名: な、めい
  { sentence: "<span class='kanji-highlight'>名</span>前を書く。", answer: "な", yomi: "な" },
  { sentence: "<span class='kanji-highlight'>名</span>人。", answer: "めい", yomi: "めい" },
  // 目: め
  { sentence: "<span class='kanji-highlight'>目</span>がかゆい。", answer: "め", yomi: "め" },
  // 立: た、りつ
  { sentence: "<span class='kanji-highlight'>立</span>ってください。", answer: "た", yomi: "た" },
  { sentence: "起<span class='kanji-highlight'>立</span>。", answer: "りつ", yomi: "りつ" },
  // 力: ちから
  { sentence: "<span class='kanji-highlight'>力</span>もち。", answer: "ちから", yomi: "ちから" },
  // 林: はやし
  { sentence: "<span class='kanji-highlight'>林</span>に行く。", answer: "はやし", yomi: "はやし" },
  // 六: ろく、むっ
  { sentence: "<span class='kanji-highlight'>六</span>年生。", answer: "ろく", yomi: "ろく" },
  { sentence: "<span class='kanji-highlight'>六</span>つ。", answer: "むっ", yomi: "むっ" },
];

const grade2Questions = [
  // 引: ひ、いん
  { sentence: "ドアを<span class='kanji-highlight'>引</span>く。", answer: "ひ", yomi: "ひ" },
  { sentence: "<span class='kanji-highlight'>引</span>力をならう。", answer: "いん", yomi: "いん" },
  // 羽: はね、う
  { sentence: "鳥の<span class='kanji-highlight'>羽</span>。", answer: "はね", yomi: "はね" },
  { sentence: "<span class='kanji-highlight'>羽</span>毛。", answer: "う", yomi: "う" },
  { sentence: "うさぎを三<span class='kanji-highlight'>羽</span>かう。", answer: "わ", yomi: "わ" },
  // 雲: くも
  { sentence: "白い<span class='kanji-highlight'>雲</span>。", answer: "くも", yomi: "くも" },
  { sentence: "雨<span class='kanji-highlight'>雲</span>。", answer: "ぐも", yomi: "ぐも" },
  // 園: えん
  { sentence: "公<span class='kanji-highlight'>園</span>で遊ぶ。", answer: "えん", yomi: "えん" },
  { sentence: "花<span class='kanji-highlight'>園</span>。", answer: "ぞの", yomi: "ぞの" },
  // 遠: とお、えん
  { sentence: "<span class='kanji-highlight'>遠</span>い国。", answer: "とお", yomi: "とお" },
  { sentence: "<span class='kanji-highlight'>遠</span>足に行く。", answer: "えん", yomi: "えん" },
  // 何: なに、なん
  { sentence: "<span class='kanji-highlight'>何</span>時ですか。", answer: "なん", yomi: "なん" },
  { sentence: "これは<span class='kanji-highlight'>何</span>ですか。", answer: "なに", yomi: "なに" },
  // 科: か
  { sentence: "理<span class='kanji-highlight'>科</span>のじゅぎょう。", answer: "か", yomi: "か" },
  // 夏: なつ、か
  { sentence: "<span class='kanji-highlight'>夏</span>休み。", answer: "なつ", yomi: "なつ" },
  { sentence: "初<span class='kanji-highlight'>夏</span>。", answer: "か", yomi: "か" },
  // 家: いえ、や、か
  { sentence: "<span class='kanji-highlight'>家</span>に帰る。", answer: "いえ", yomi: "いえ" },
  { sentence: "<span class='kanji-highlight'>家</span>族。", answer: "か", yomi: "か" },
  // 歌: うた、か
  { sentence: "<span class='kanji-highlight'>歌</span>をうたう。", answer: "うた", yomi: "うた" },
  { sentence: "校<span class='kanji-highlight'>歌</span>をうたう。", answer: "か", yomi: "か" },
  // 画: が、かく
  { sentence: "<span class='kanji-highlight'>画</span>用紙。", answer: "が", yomi: "が" },
  { sentence: "計<span class='kanji-highlight'>画</span>を立てる。", answer: "かく", yomi: "かく" },
  // 回: まわ、かい
  { sentence: "こまを<span class='kanji-highlight'>回</span>す。", answer: "まわ", yomi: "まわ" },
  { sentence: "一<span class='kanji-highlight'>回</span>休む。", answer: "かい", yomi: "かい" },
  // 会: あ、かい
  { sentence: "友だちに<span class='kanji-highlight'>会</span>う。", answer: "あ", yomi: "あ" },
  { sentence: "運動<span class='kanji-highlight'>会</span>。", answer: "かい", yomi: "かい" },
  // 海: うみ、かい
  { sentence: "広い<span class='kanji-highlight'>海</span>。", answer: "うみ", yomi: "うみ" },
  { sentence: "<span class='kanji-highlight'>海</span>外旅行。", answer: "かい", yomi: "かい" },
  // 絵: え、かい
  { sentence: "<span class='kanji-highlight'>絵</span>本を読む。", answer: "え", yomi: "え" },
  { sentence: "<span class='kanji-highlight'>絵</span>画。", answer: "かい", yomi: "かい" },
  // 外: そと、がい、げ
  { sentence: "<span class='kanji-highlight'>外</span>で遊ぶ。", answer: "そと", yomi: "そと" },
  { sentence: "<span class='kanji-highlight'>外</span>国。", answer: "がい", yomi: "がい" },
  // 角: かど、つの、かく
  { sentence: "机の<span class='kanji-highlight'>角</span>。", answer: "かど", yomi: "かど" },
  { sentence: "牛の<span class='kanji-highlight'>角</span>。", answer: "つの", yomi: "つの" },
  { sentence: "三<span class='kanji-highlight'>角</span>形。", answer: "かく", yomi: "かく" },
  // 楽: たの、がく、らく
  { sentence: "<span class='kanji-highlight'>楽</span>しい。", answer: "たの", yomi: "たの" },
  { sentence: "音<span class='kanji-highlight'>楽</span>。", answer: "がく", yomi: "がく" },
  { sentence: "気<span class='kanji-highlight'>楽</span>。", answer: "らく", yomi: "らく" },
  // 活: かつ
  { sentence: "生<span class='kanji-highlight'>活</span>。", answer: "かつ", yomi: "かつ" },
  // 間: あいだ、ま、かん
  { sentence: "木の<span class='kanji-highlight'>間</span>。", answer: "あいだ", yomi: "あいだ" },
  { sentence: "昼<span class='kanji-highlight'>間</span>。", answer: "ま", yomi: "ま" },
  { sentence: "時<span class='kanji-highlight'>間</span>。", answer: "かん", yomi: "かん" },
  // 丸: まる、がん
  { sentence: "<span class='kanji-highlight'>丸</span>い石。", answer: "まる", yomi: "まる" },
  { sentence: "<span class='kanji-highlight'>丸</span>める。", answer: "まる", yomi: "まる" },
  // 岩: いわ、がん
  { sentence: "大きな<span class='kanji-highlight'>岩</span>。", answer: "いわ", yomi: "いわ" },
  { sentence: "<span class='kanji-highlight'>岩</span>石。", answer: "がん", yomi: "がん" },
  // 顔: かお、がん
  { sentence: "<span class='kanji-highlight'>顔</span>をあらう。", answer: "かお", yomi: "かお" },
  { sentence: "洗<span class='kanji-highlight'>顔</span>。", answer: "がん", yomi: "がん" },
  // 汽: き
  { sentence: "<span class='kanji-highlight'>汽</span>車が走る。", answer: "き", yomi: "き" },
  // 記: き
  { sentence: "日<span class='kanji-highlight'>記</span>を書く。", answer: "き", yomi: "き" },
  // 帰: かえ、き
  { sentence: "家に<span class='kanji-highlight'>帰</span>る。", answer: "かえ", yomi: "かえ" },
  { sentence: "<span class='kanji-highlight'>帰</span>宅。", answer: "き", yomi: "き" },
  // 弓: ゆみ
  { sentence: "<span class='kanji-highlight'>弓</span>矢。", answer: "ゆみ", yomi: "ゆみ" },
  { sentence: "<span class='kanji-highlight'>弓</span>道。", answer: "きゅう", yomi: "きゅう" },
  // 牛: うし、ぎゅう
  { sentence: "<span class='kanji-highlight'>牛</span>のちちしぼり。", answer: "うし", yomi: "うし" },
  { sentence: "<span class='kanji-highlight'>牛</span>乳。", answer: "ぎゅう", yomi: "ぎゅう" },
  // 魚: さかな、ぎょ
  { sentence: "<span class='kanji-highlight'>魚</span>つり。", answer: "さかな", yomi: "さかな" },
  { sentence: "金<span class='kanji-highlight'>魚</span>。", answer: "ぎょ", yomi: "ぎょ" },
  // 京: きょう
  { sentence: "東<span class='kanji-highlight'>京</span>。", answer: "きょう", yomi: "きょう" },
  // 強: つよ、きょう
  { sentence: "<span class='kanji-highlight'>強</span>い風。", answer: "つよ", yomi: "つよ" },
  { sentence: "勉<span class='kanji-highlight'>強</span>。", answer: "きょう", yomi: "きょう" },
  // 教: おし、きょう
  { sentence: "字を<span class='kanji-highlight'>教</span>える。", answer: "おし", yomi: "おし" },
  { sentence: "<span class='kanji-highlight'>教</span>室。", answer: "きょう", yomi: "きょう" },
  // 近: ちか、きん
  { sentence: "<span class='kanji-highlight'>近</span>くの店。", answer: "ちか", yomi: "ちか" },
  { sentence: "<span class='kanji-highlight'>近</span>所。", answer: "きん", yomi: "きん" },
  // 兄: あに、きょう
  { sentence: "私の<span class='kanji-highlight'>兄</span>。", answer: "あに", yomi: "あに" },
  { sentence: "<span class='kanji-highlight'>兄</span>弟。", answer: "きょう", yomi: "きょう" },
  // 形: かたち、けい
  { sentence: "丸い<span class='kanji-highlight'>形</span>。", answer: "かたち", yomi: "かたち" },
  { sentence: "図<span class='kanji-highlight'>形</span>。", answer: "けい", yomi: "けい" },
  // 計: はか、けい
  { sentence: "時計の<span class='kanji-highlight'>計</span>。", answer: "けい", yomi: "けい" },
  { sentence: "長さを<span class='kanji-highlight'>計</span>る。", answer: "はか", yomi: "はか" },
  // 元: もと、げん
  { sentence: "足<span class='kanji-highlight'>元</span>。", answer: "もと", yomi: "もと" },
  { sentence: "<span class='kanji-highlight'>元</span>気な声。", answer: "げん", yomi: "げん" },
  // 言: い、げん
  { sentence: "物を<span class='kanji-highlight'>言</span>う。", answer: "い", yomi: "い" },
  { sentence: "伝<span class='kanji-highlight'>言</span>。", answer: "ごん", yomi: "ごん" },
  // 原: はら、げん
  { sentence: "<span class='kanji-highlight'>原</span>っぱ。", answer: "はら", yomi: "はら" },
  { sentence: "草<span class='kanji-highlight'>原</span>。", answer: "げん", yomi: "げん" },
  // 戸: と
  { sentence: "<span class='kanji-highlight'>戸</span>を開ける。", answer: "と", yomi: "と" },
  // 古: ふる、こ
  { sentence: "<span class='kanji-highlight'>古</span>い本。", answer: "ふる", yomi: "ふる" },
  { sentence: "中<span class='kanji-highlight'>古</span>。", answer: "こ", yomi: "こ" },
  // 午: ご
  { sentence: "<span class='kanji-highlight'>午</span>前。", answer: "ご", yomi: "ご" },
  { sentence: "正<span class='kanji-highlight'>午</span>。", answer: "ご", yomi: "ご" },
  // 後: うし、あと、ご
  { sentence: "<span class='kanji-highlight'>後</span>ろを向く。", answer: "うし", yomi: "うし" },
  { sentence: "<span class='kanji-highlight'>後</span>でやる。", answer: "あと", yomi: "あと" },
  { sentence: "午<span class='kanji-highlight'>後</span>。", answer: "ご", yomi: "ご" },
  // 語: ご
  { sentence: "国<span class='kanji-highlight'>語</span>。", answer: "ご", yomi: "ご" },
  { sentence: "英<span class='kanji-highlight'>語</span>。", answer: "ご", yomi: "ご" },
  // 工: こう
  { sentence: "<span class='kanji-highlight'>工</span>作。", answer: "こう", yomi: "こう" },
  // 公: こう
  { sentence: "<span class='kanji-highlight'>公</span>園。", answer: "こう", yomi: "こう" },
  // 広: ひろ、こう
  { sentence: "<span class='kanji-highlight'>広</span>い部屋。", answer: "ひろ", yomi: "ひろ" },
  { sentence: "<span class='kanji-highlight'>広</span>告。", answer: "こう", yomi: "こう" },
  // 交: まじ、こう
  { sentence: "<span class='kanji-highlight'>交</span>番。", answer: "こう", yomi: "こう" },
  { sentence: "<span class='kanji-highlight'>交</span>わる。", answer: "まじ", yomi: "まじ" },
  // 光: ひかり、こう
  { sentence: "太陽の<span class='kanji-highlight'>光</span>。", answer: "ひかり", yomi: "ひかり" },
  { sentence: "日<span class='kanji-highlight'>光</span>。", answer: "こう", yomi: "こう" },
  // 考: かんが、こう
  { sentence: "<span class='kanji-highlight'>考</span>える。", answer: "かんが", yomi: "かんが" },
  // 行: い、こう
  { sentence: "学校に<span class='kanji-highlight'>行</span>く。", answer: "い", yomi: "い" },
  { sentence: "旅<span class='kanji-highlight'>行</span>。", answer: "こう", yomi: "こう" },
  { sentence: "<span class='kanji-highlight'>行</span>列。", answer: "ぎょう", yomi: "ぎょう" },
  // 高: たか、こう
  { sentence: "<span class='kanji-highlight'>高</span>い山。", answer: "たか", yomi: "たか" },
  { sentence: "<span class='kanji-highlight'>高</span>校生。", answer: "こう", yomi: "こう" },
  // 黄: き
  { sentence: "<span class='kanji-highlight'>黄</span>色。", answer: "き", yomi: "き" },
  // 合: あ、ごう
  { sentence: "話し<span class='kanji-highlight'>合</span>う。", answer: "あ", yomi: "あ" },
  { sentence: "集<span class='kanji-highlight'>合</span>。", answer: "ごう", yomi: "ごう" },
  // 谷: たに
  { sentence: "<span class='kanji-highlight'>谷</span>底。", answer: "たに", yomi: "たに" },
  // 国: くに、こく
  { sentence: "外<span class='kanji-highlight'>国</span>。", answer: "こく", yomi: "こく" },
  { sentence: "<span class='kanji-highlight'>国</span>。", answer: "くに", yomi: "くに" },
  // 黒: くろ、こく
  { sentence: "<span class='kanji-highlight'>黒</span>い犬。", answer: "くろ", yomi: "くろ" },
  { sentence: "<span class='kanji-highlight'>黒</span>板。", answer: "こく", yomi: "こく" },
  // 今: いま、こん
  { sentence: "<span class='kanji-highlight'>今</span>、何時。", answer: "いま", yomi: "いま" },
  { sentence: "<span class='kanji-highlight'>今</span>週。", answer: "こん", yomi: "こん" },
  // 才: さい
  { sentence: "七<span class='kanji-highlight'>才</span>。", answer: "さい", yomi: "さい" },
  // 細: ほそ、こま、さい
  { sentence: "<span class='kanji-highlight'>細</span>い糸。", answer: "ほそ", yomi: "ほそ" },
  { sentence: "<span class='kanji-highlight'>細</span>かい。", answer: "こま", yomi: "こま" },
  // 作: つく、さく
  { sentence: "家を<span class='kanji-highlight'>作</span>る。", answer: "つく", yomi: "つく" },
  { sentence: "<span class='kanji-highlight'>作</span>文。", answer: "さく", yomi: "さく" },
  // 算: さん
  { sentence: "<span class='kanji-highlight'>算</span>数。", answer: "さん", yomi: "さん" },
  { sentence: "計<span class='kanji-highlight'>算</span>。", answer: "さん", yomi: "さん" },
  // 止: と、し
  { sentence: "車が<span class='kanji-highlight'>止</span>まる。", answer: "と", yomi: "と" },
  { sentence: "中<span class='kanji-highlight'>止</span>。", answer: "し", yomi: "し" },
  // 市: し
  { sentence: "<span class='kanji-highlight'>市</span>役所。", answer: "し", yomi: "し" },
  { sentence: "<span class='kanji-highlight'>市</span>場。", answer: "いち", yomi: "いち" },
  // 矢: や
  { sentence: "弓<span class='kanji-highlight'>矢</span>。", answer: "や", yomi: "や" },
  // 姉: あね、ねえ、し
  { sentence: "私の<span class='kanji-highlight'>姉</span>。", answer: "あね", yomi: "あね" },
  { sentence: "お<span class='kanji-highlight'>姉</span>さん。", answer: "ねえ", yomi: "ねえ" },
  { sentence: "<span class='kanji-highlight'>姉</span>妹。", answer: "し", yomi: "し" },
  // 思: おも、し
  { sentence: "<span class='kanji-highlight'>思</span>い出す。", answer: "おも", yomi: "おも" },
  { sentence: "意<span class='kanji-highlight'>思</span>。", answer: "し", yomi: "し" },
  // 紙: かみ、し
  { sentence: "手<span class='kanji-highlight'>紙</span>。", answer: "がみ", yomi: "がみ" },
  { sentence: "用<span class='kanji-highlight'>紙</span>。", answer: "し", yomi: "し" },
  // 寺: てら、じ
  { sentence: "お<span class='kanji-highlight'>寺</span>。", answer: "てら", yomi: "てら" },
  { sentence: "<span class='kanji-highlight'>寺</span>院。", answer: "じ", yomi: "じ" },
  // 自: じ、し
  { sentence: "<span class='kanji-highlight'>自</span>由。", answer: "じ", yomi: "じ" },
  { sentence: "<span class='kanji-highlight'>自</span>ら。", answer: "みずか", yomi: "みずか" },
  // 時: とき、じ
  { sentence: "<span class='kanji-highlight'>時</span>計。", answer: "と", yomi: "と" },
  { sentence: "六<span class='kanji-highlight'>時</span>。", answer: "じ", yomi: "じ" },
  { sentence: "その<span class='kanji-highlight'>時</span>。", answer: "とき", yomi: "とき" },
  // 室: しつ
  { sentence: "教<span class='kanji-highlight'>室</span>。", answer: "しつ", yomi: "しつ" },
  { sentence: "図書<span class='kanji-highlight'>室</span>。", answer: "しつ", yomi: "しつ" },
  // 社: しゃ
  { sentence: "会<span class='kanji-highlight'>社</span>。", answer: "しゃ", yomi: "しゃ" },
  { sentence: "<span class='kanji-highlight'>社</span>会。", answer: "しゃ", yomi: "しゃ" },
  // 弱: よわ、じゃく
  { sentence: "<span class='kanji-highlight'>弱</span>い力。", answer: "よわ", yomi: "よわ" },
  { sentence: "<span class='kanji-highlight'>弱</span>点。", answer: "じゃく", yomi: "じゃく" },
  // 首: くび、しゅ
  { sentence: "<span class='kanji-highlight'>首</span>。", answer: "くび", yomi: "くび" },
  { sentence: "部<span class='kanji-highlight'>首</span>。", answer: "しゅ", yomi: "しゅ" },
  // 秋: あき
  { sentence: "<span class='kanji-highlight'>秋</span>。", answer: "あき", yomi: "あき" },
  { sentence: "<span class='kanji-highlight'>秋</span>分。", answer: "しゅう", yomi: "しゅう" },
  // 週: しゅう
  { sentence: "今<span class='kanji-highlight'>週</span>。", answer: "しゅう", yomi: "しゅう" },
  { sentence: "来<span class='kanji-highlight'>週</span>。", answer: "しゅう", yomi: "しゅう" },
  // 春: はる、しゅん
  { sentence: "<span class='kanji-highlight'>春</span>。", answer: "はる", yomi: "はる" },
  { sentence: "<span class='kanji-highlight'>春</span>分。", answer: "しゅん", yomi: "しゅん" },
  // 書: か、しょ
  { sentence: "<span class='kanji-highlight'>書</span>く。", answer: "か", yomi: "か" },
  { sentence: "図<span class='kanji-highlight'>書</span>館。", answer: "しょ", yomi: "しょ" },
  // 少: すく、すこ、しょう
  { sentence: "<span class='kanji-highlight'>少</span>ない。", answer: "すく", yomi: "すく" },
  { sentence: "<span class='kanji-highlight'>少</span>し。", answer: "すこ", yomi: "すこ" },
  { sentence: "<span class='kanji-highlight'>少</span>年。", answer: "しょう", yomi: "しょう" },
  // 場: ば、じょう
  { sentence: "広<span class='kanji-highlight'>場</span>。", answer: "ば", yomi: "ば" },
  { sentence: "運動<span class='kanji-highlight'>場</span>。", answer: "じょう", yomi: "じょう" },
  // 色: いろ
  { sentence: "<span class='kanji-highlight'>色</span>。", answer: "いろ", yomi: "いろ" },
  { sentence: "景<span class='kanji-highlight'>色</span>。", answer: "しき", yomi: "しき" },
  // 食: た、しょく
  { sentence: "<span class='kanji-highlight'>食</span>べる。", answer: "た", yomi: "た" },
  { sentence: "<span class='kanji-highlight'>食</span>事。", answer: "しょく", yomi: "しょく" },
  // 心: こころ、しん
  { sentence: "<span class='kanji-highlight'>心</span>。", answer: "こころ", yomi: "こころ" },
  { sentence: "中<span class='kanji-highlight'>心</span>。", answer: "しん", yomi: "しん" },
  // 新: あたら、しん
  { sentence: "<span class='kanji-highlight'>新</span>しい。", answer: "あたら", yomi: "あたら" },
  { sentence: "<span class='kanji-highlight'>新</span>聞。", answer: "しん", yomi: "しん" },
  // 親: おや、した、しん
  { sentence: "<span class='kanji-highlight'>親</span>。", answer: "おや", yomi: "おや" },
  { sentence: "<span class='kanji-highlight'>親</span>友。", answer: "しん", yomi: "しん" },
  { sentence: "<span class='kanji-highlight'>親</span>しい。", answer: "した", yomi: "した" },
  // 図: ず、と
  { sentence: "地<span class='kanji-highlight'>図</span>。", answer: "ず", yomi: "ず" },
  { sentence: "<span class='kanji-highlight'>図</span>書館。", answer: "と", yomi: "と" },
  // 数: かず、かぞ、すう
  { sentence: "<span class='kanji-highlight'>数</span>。", answer: "かず", yomi: "かず" },
  { sentence: "<span class='kanji-highlight'>数</span>える。", answer: "かぞ", yomi: "かぞ" },
  { sentence: "算<span class='kanji-highlight'>数</span>。", answer: "すう", yomi: "すう" },
  // 西: にし、せい
  { sentence: "<span class='kanji-highlight'>西</span>。", answer: "にし", yomi: "にし" },
  { sentence: "関<span class='kanji-highlight'>西</span>。", answer: "さい", yomi: "さい" },
  // 声: こえ
  { sentence: "大きな<span class='kanji-highlight'>声</span>。", answer: "こえ", yomi: "こえ" },
  { sentence: "音<span class='kanji-highlight'>声</span>。", answer: "せい", yomi: "せい" },
  // 星: ほし
  { sentence: "<span class='kanji-highlight'>星</span>。", answer: "ほし", yomi: "ほし" },
  { sentence: "<span class='kanji-highlight'>星</span>座。", answer: "せい", yomi: "せい" },
  // 晴: は
  { sentence: "<span class='kanji-highlight'>晴</span>れ。", answer: "は", yomi: "は" },
  { sentence: "<span class='kanji-highlight'>晴</span>天。", answer: "せい", yomi: "せい" },
  // 切: き、せつ
  { sentence: "紙を<span class='kanji-highlight'>切</span>る。", answer: "き", yomi: "き" },
  { sentence: "大<span class='kanji-highlight'>切</span>。", answer: "せつ", yomi: "せつ" },
  // 雪: ゆき
  { sentence: "<span class='kanji-highlight'>雪</span>だるま。", answer: "ゆき", yomi: "ゆき" },
  { sentence: "新<span class='kanji-highlight'>雪</span>。", answer: "せつ", yomi: "せつ" },
  // 船: ふね、せん
  { sentence: "<span class='kanji-highlight'>船</span>。", answer: "ふね", yomi: "ふね" },
  { sentence: "風<span class='kanji-highlight'>船</span>。", answer: "せん", yomi: "せん" },
  // 線: せん
  { sentence: "直<span class='kanji-highlight'>線</span>。", answer: "せん", yomi: "せん" },
  // 前: まえ、ぜん
  { sentence: "名<span class='kanji-highlight'>前</span>。", answer: "まえ", yomi: "まえ" },
  { sentence: "午<span class='kanji-highlight'>前</span>。", answer: "ぜん", yomi: "ぜん" },
  // 組: くみ、そ
  { sentence: "一<span class='kanji-highlight'>組</span>。", answer: "くみ", yomi: "くみ" },
  // 走: はし、そう
  { sentence: "<span class='kanji-highlight'>走</span>る。", answer: "はし", yomi: "はし" },
  { sentence: "競<span class='kanji-highlight'>走</span>。", answer: "そう", yomi: "そう" },
  // 多: おお
  { sentence: "<span class='kanji-highlight'>多</span>い。", answer: "おお", yomi: "おお" },
  { sentence: "<span class='kanji-highlight'>多</span>分。", answer: "た", yomi: "た" },
  // 太: ふと、たい
  { sentence: "<span class='kanji-highlight'>太</span>い。", answer: "ふと", yomi: "ふと" },
  { sentence: "<span class='kanji-highlight'>太</span>陽。", answer: "たい", yomi: "たい" },
  // 体: からだ、たい
  { sentence: "<span class='kanji-highlight'>体</span>。", answer: "からだ", yomi: "からだ" },
  { sentence: "<span class='kanji-highlight'>体</span>育。", answer: "たい", yomi: "たい" },
  // 台: だい
  { sentence: "<span class='kanji-highlight'>台</span>風。", answer: "たい", yomi: "たい" },
  { sentence: "一<span class='kanji-highlight'>台</span>。", answer: "だい", yomi: "だい" },
  // 地: ち
  { sentence: "地<span class='kanji-highlight'>図</span>。", answer: "ち", yomi: "ち" },
  { sentence: "<span class='kanji-highlight'>地</span>面。", answer: "じ", yomi: "じ" },
  // 池: いけ
  { sentence: "<span class='kanji-highlight'>池</span>。", answer: "いけ", yomi: "いけ" },
  { sentence: "電<span class='kanji-highlight'>池</span>。", answer: "ち", yomi: "ち" },
  // 知: し
  { sentence: "<span class='kanji-highlight'>知</span>り合い。", answer: "し", yomi: "し" },
  { sentence: "通<span class='kanji-highlight'>知</span>。", answer: "ち", yomi: "ち" },
  // 茶: ちゃ
  { sentence: "お<span class='kanji-highlight'>茶</span>。", answer: "ちゃ", yomi: "ちゃ" },
  { sentence: "<span class='kanji-highlight'>茶</span>色。", answer: "ちゃ", yomi: "ちゃ" },
  // 昼: ひる
  { sentence: "<span class='kanji-highlight'>昼</span>休み。", answer: "ひる", yomi: "ひる" },
  { sentence: "<span class='kanji-highlight'>昼</span>食。", answer: "ちゅう", yomi: "ちゅう" },
  // 長: なが、ちょう
  { sentence: "<span class='kanji-highlight'>長</span>い。", answer: "なが", yomi: "なが" },
  { sentence: "校<span class='kanji-highlight'>長</span>先生。", answer: "ちょう", yomi: "ちょう" },
  // 鳥: とり、ちょう
  { sentence: "小<span class='kanji-highlight'>鳥</span>。", answer: "とり", yomi: "とり" },
  { sentence: "白<span class='kanji-highlight'>鳥</span>。", answer: "ちょう", yomi: "ちょう" },
  // 朝: あさ
  { sentence: "<span class='kanji-highlight'>朝</span>。", answer: "あさ", yomi: "あさ" },
  { sentence: "<span class='kanji-highlight'>朝</span>食。", answer: "ちょう", yomi: "ちょう" },
  // 直: なお、ちょく
  { sentence: "<span class='kanji-highlight'>直</span>る。", answer: "なお", yomi: "なお" },
  { sentence: "正<span class='kanji-highlight'>直</span>。", answer: "じき", yomi: "じき" },
  { sentence: "<span class='kanji-highlight'>直</span>線。", answer: "ちょく", yomi: "ちょく" },
  // 通: とお、つう
  { sentence: "学校に<span class='kanji-highlight'>通</span>う。", answer: "かよ", yomi: "かよ" },
  { sentence: "<span class='kanji-highlight'>通</span>る。", answer: "とお", yomi: "とお" },
  { sentence: "交通。", answer: "つう", yomi: "つう" },
  // 弟: おとうと
  { sentence: "<span class='kanji-highlight'>弟</span>。", answer: "おとうと", yomi: "おとうと" },
  { sentence: "兄<span class='kanji-highlight'>弟</span>。", answer: "だい", yomi: "だい" },
  // 店: みせ、てん
  { sentence: "お<span class='kanji-highlight'>店</span>。", answer: "みせ", yomi: "みせ" },
  { sentence: "売<span class='kanji-highlight'>店</span>。", answer: "てん", yomi: "てん" },
  // 点: てん
  { sentence: "百<span class='kanji-highlight'>点</span>。", answer: "てん", yomi: "てん" },
  // 電: でん
  { sentence: "<span class='kanji-highlight'>電</span>車。", answer: "でん", yomi: "でん" },
  // 刀: かたな
  { sentence: "<span class='kanji-highlight'>刀</span>。", answer: "かたな", yomi: "かたな" },
  { sentence: "木<span class='kanji-highlight'>刀</span>。", answer: "とう", yomi: "とう" },
  // 冬: ふゆ
  { sentence: "<span class='kanji-highlight'>冬</span>。", answer: "ふゆ", yomi: "ふゆ" },
  { sentence: "<span class='kanji-highlight'>冬</span>眠。", answer: "とう", yomi: "とう" },
  // 当: あ、とう
  { sentence: "<span class='kanji-highlight'>当</span>たる。", answer: "あ", yomi: "あ" },
  { sentence: "本<span class='kanji-highlight'>当</span>。", answer: "とう", yomi: "とう" },
  // 東: ひがし、とう
  { sentence: "<span class='kanji-highlight'>東</span>。", answer: "ひがし", yomi: "ひがし" },
  { sentence: "<span class='kanji-highlight'>東</span>京。", answer: "とう", yomi: "とう" },
  // 答: こた
  { sentence: "<span class='kanji-highlight'>答</span>え。", answer: "こた", yomi: "こた" },
  { sentence: "回<span class='kanji-highlight'>答</span>。", answer: "とう", yomi: "とう" },
  // 頭: あたま、ず
  { sentence: "<span class='kanji-highlight'>頭</span>。", answer: "あたま", yomi: "あたま" },
  { sentence: "<span class='kanji-highlight'>頭</span>きん。", answer: "ず", yomi: "ず" },
  { sentence: "先<span class='kanji-highlight'>頭</span>。", answer: "とう", yomi: "とう" },
  // 同: おな、どう
  { sentence: "<span class='kanji-highlight'>同</span>じ。", answer: "おな", yomi: "おな" },
  { sentence: "<span class='kanji-highlight'>同</span>時。", answer: "どう", yomi: "どう" },
  // 道: みち、どう
  { sentence: "<span class='kanji-highlight'>道</span>。", answer: "みち", yomi: "みち" },
  { sentence: "書<span class='kanji-highlight'>道</span>。", answer: "どう", yomi: "どう" },
  // 読: よ、どく
  { sentence: "<span class='kanji-highlight'>読</span>む。", answer: "よ", yomi: "よ" },
  { sentence: "<span class='kanji-highlight'>読</span>書。", answer: "どく", yomi: "どく" },
  // 内: ない
  { sentence: "校<span class='kanji-highlight'>内</span>。", answer: "ない", yomi: "ない" },
  { sentence: "<span class='kanji-highlight'>内</span>側。", answer: "うち", yomi: "うち" },
  // 南: みなみ
  { sentence: "<span class='kanji-highlight'>南</span>。", answer: "みなみ", yomi: "みなみ" },
  { sentence: "<span class='kanji-highlight'>南</span>極。", answer: "なん", yomi: "なん" },
  // 肉: にく
  { sentence: "<span class='kanji-highlight'>肉</span>。", answer: "にく", yomi: "にく" },
  // 馬: うま
  { sentence: "<span class='kanji-highlight'>馬</span>。", answer: "うま", yomi: "うま" },
  { sentence: "<span class='kanji-highlight'>馬</span>車。", answer: "ば", yomi: "ば" },
  // 売: う、ばい
  { sentence: "<span class='kanji-highlight'>売</span>る。", answer: "う", yomi: "う" },
  { sentence: "<span class='kanji-highlight'>売</span>店。", answer: "ばい", yomi: "ばい" },
  // 買: か
  { sentence: "<span class='kanji-highlight'>買</span>う。", answer: "か", yomi: "か" },
  { sentence: "売<span class='kanji-highlight'>買</span>。", answer: "ばい", yomi: "ばい" },
  // 麦: むぎ
  { sentence: "<span class='kanji-highlight'>麦</span>茶。", answer: "むぎ", yomi: "むぎ" },
  { sentence: "小<span class='kanji-highlight'>麦</span>。", answer: "むぎ", yomi: "むぎ" },
  // 半: はん
  { sentence: "<span class='kanji-highlight'>半</span>分。", answer: "はん", yomi: "はん" },
  // 番: ばん
  { sentence: "一<span class='kanji-highlight'>番</span>。", answer: "ばん", yomi: "ばん" },
  { sentence: "交<span class='kanji-highlight'>番</span>。", answer: "ばん", yomi: "ばん" },
  // 父: ちち、とう
  { sentence: "<span class='kanji-highlight'>父</span>。", answer: "ちち", yomi: "ちち" },
  { sentence: "お<span class='kanji-highlight'>父</span>さん。", answer: "とう", yomi: "とう" },
  { sentence: "祖<span class='kanji-highlight'>父</span>。", answer: "ふ", yomi: "ふ" },
  // 風: かぜ
  { sentence: "<span class='kanji-highlight'>風</span>。", answer: "かぜ", yomi: "かぜ" },
  { sentence: "台<span class='kanji-highlight'>風</span>。", answer: "ふう", yomi: "ふう" },
  // 分: わ、ぶん、ふん
  { sentence: "<span class='kanji-highlight'>分</span>ける。", answer: "わ", yomi: "わ" },
  { sentence: "半<span class='kanji-highlight'>分</span>。", answer: "ぶん", yomi: "ぶん" },
  { sentence: "五<span class='kanji-highlight'>分</span>。", answer: "ふん", yomi: "ふん" },
  // 聞: き、ぶん
  { sentence: "<span class='kanji-highlight'>聞</span>く。", answer: "き", yomi: "き" },
  { sentence: "新<span class='kanji-highlight'>聞</span>。", answer: "ぶん", yomi: "ぶん" },
  // 米: こめ、べい
  { sentence: "お<span class='kanji-highlight'>米</span>。", answer: "こめ", yomi: "こめ" },
  { sentence: "北<span class='kanji-highlight'>米</span>。", answer: "べい", yomi: "べい" },
  { sentence: "新<span class='kanji-highlight'>米</span>。", answer: "まい", yomi: "まい" },
  // 歩: ある、ほ
  { sentence: "<span class='kanji-highlight'>歩</span>く。", answer: "ある", yomi: "ある" },
  { sentence: "散<span class='kanji-highlight'>歩</span>。", answer: "ぽ", yomi: "ぽ" },
  { sentence: "<span class='kanji-highlight'>歩</span>道。", answer: "ほ", yomi: "ほ" },
  // 母: はは、かあ
  { sentence: "<span class='kanji-highlight'>母</span>。", answer: "はは", yomi: "はは" },
  { sentence: "お<span class='kanji-highlight'>母</span>さん。", answer: "かあ", yomi: "かあ" },
  { sentence: "祖<span class='kanji-highlight'>母</span>。", answer: "ぼ", yomi: "ぼ" },
  // 方: かた、どう
  { sentence: "夕<span class='kanji-highlight'>方</span>。", answer: "がた", yomi: "がた" },
  { sentence: "書き<span class='kanji-highlight'>方</span>。", answer: "かた", yomi: "かた" },
  { sentence: "<span class='kanji-highlight'>方</span>向。", answer: "ほう", yomi: "ほう" },
  // 北: きた、ほく
  { sentence: "<span class='kanji-highlight'>北</span>。", answer: "きた", yomi: "きた" },
  { sentence: "東<span class='kanji-highlight'>北</span>。", answer: "ほく", yomi: "ほく" },
  // 毎: まい
  { sentence: "<span class='kanji-highlight'>毎</span>日。", answer: "まい", yomi: "まい" },
  // 妹: いもうと
  { sentence: "<span class='kanji-highlight'>妹</span>。", answer: "いもうと", yomi: "いもうと" },
  { sentence: "姉<span class='kanji-highlight'>妹</span>。", answer: "まい", yomi: "まい" },
  // 万: まん
  { sentence: "一<span class='kanji-highlight'>万</span>。", answer: "まん", yomi: "まん" },
  // 明: あか、めい
  { sentence: "<span class='kanji-highlight'>明</span>るい。", answer: "あか", yomi: "あか" },
  { sentence: "発<span class='kanji-highlight'>明</span>。", answer: "めい", yomi: "めい" },
  // 鳴: な
  { sentence: "鳥が<span class='kanji-highlight'>鳴</span>く。", answer: "な", yomi: "な" },
  // 毛: け、もう
  { sentence: "かみの<span class='kanji-highlight'>毛</span>。", answer: "け", yomi: "け" },
  { sentence: "羽<span class='kanji-highlight'>毛</span>。", answer: "もう", yomi: "もう" },
  // 門: もん
  { sentence: "校<span class='kanji-highlight'>門</span>。", answer: "もん", yomi: "もん" },
  { sentence: "<span class='kanji-highlight'>門</span>松。", answer: "かど", yomi: "かど" },
  // 夜: よる、や
  { sentence: "<span class='kanji-highlight'>夜</span>。", answer: "よる", yomi: "よる" },
  { sentence: "今<span class='kanji-highlight'>夜</span>。", answer: "や", yomi: "や" },
  // 野: の、や
  { sentence: "<span class='kanji-highlight'>野</span>原。", answer: "の", yomi: "の" },
  { sentence: "<span class='kanji-highlight'>野</span>球。", answer: "や", yomi: "や" },
  // 友: とも、ゆう
  { sentence: "<span class='kanji-highlight'>友</span>だち。", answer: "とも", yomi: "とも" },
  { sentence: "親<span class='kanji-highlight'>友</span>。", answer: "ゆう", yomi: "ゆう" },
  // 用: よう
  { sentence: "<span class='kanji-highlight'>用</span>事。", answer: "よう", yomi: "よう" },
  { sentence: "使<span class='kanji-highlight'>用</span>。", answer: "よう", yomi: "よう" },
  // 曜: よう
  { sentence: "日<span class='kanji-highlight'>曜</span>日。", answer: "よう", yomi: "よう" },
  // 来: く、き、こ、らい
  { sentence: "<span class='kanji-highlight'>来</span>る。", answer: "く", yomi: "く" },
  { sentence: "<span class='kanji-highlight'>来</span>月。", answer: "らい", yomi: "らい" },
  // 里: さと
  { sentence: "ふる<span class='kanji-highlight'>里</span>。", answer: "さと", yomi: "さと" },
  // 理: り
  { sentence: "<span class='kanji-highlight'>理</span>科。", answer: "り", yomi: "り" },
  { sentence: "料<span class='kanji-highlight'>理</span>。", answer: "り", yomi: "り" },
  // 話: はな、わ
  { sentence: "手<span class='kanji-highlight'>話</span>。", answer: "わ", yomi: "わ" },
  { sentence: "<span class='kanji-highlight'>話</span>す。", answer: "はな", yomi: "はな" },
  { sentence: "昔<span class='kanji-highlight'>話</span>。", answer: "ばなし", yomi: "ばなし" },
];
const questionData = {
  1: grade1Questions,
  2: grade2Questions,
  3: []
};

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// Elements
const startScreen = document.getElementById("start-screen");
const gradeSelectionScreen = document.getElementById("grade-selection-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const gradeButtons = document.querySelectorAll(".grade-btn");
const backToStartBtn = document.getElementById("back-to-start-btn");

const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionCounter = document.getElementById("question-counter");
const scoreDisplay = document.getElementById("score-display");
const sentenceEl = document.getElementById("sentence");
const answerInput = document.getElementById("answer-input");

const feedbackArea = document.getElementById("feedback-area");
const feedbackMessage = document.getElementById("feedback-message");

const finalScoreEl = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");

// Event Listeners
startBtn.addEventListener("click", showGradeSelection);
backToStartBtn.addEventListener("click", showStartScreen);

gradeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const grade = btn.getAttribute("data-grade");
        if (questionData[grade].length === 0) {
            alert("このがくねんは　まだ　じゅんびちゅう　だよ！");
            return;
        }
        startGame(grade);
    });
});

submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", showStartScreen);

// Allow Enter key to submit
answerInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    if (!submitBtn.classList.contains("hidden") && !submitBtn.disabled) {
      checkAnswer();
    } else if (!nextBtn.classList.contains("hidden")) {
      nextQuestion();
    }
  }
});

function showStartScreen() {
    startScreen.classList.remove("hidden");
    gradeSelectionScreen.classList.add("hidden");
    gameScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
}

function showGradeSelection() {
    startScreen.classList.add("hidden");
    gradeSelectionScreen.classList.remove("hidden");
}

function startGame(grade) {
  score = 0;
  currentQuestionIndex = 0;
  currentQuestions = [...questionData[grade]]; // Copy array

  // Shuffle questions simply
  currentQuestions.sort(() => Math.random() - 0.5);

  gradeSelectionScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  // Play BGM
  const bgm = document.getElementById('bgm');
  bgm.volume = 0.3; // Lower volume
  bgm.play().catch(e => console.log("Audio play failed:", e));

  showQuestion();
}

function showQuestion() {
  const question = currentQuestions[currentQuestionIndex];

  // Update UI
  questionCounter.textContent = `もんだい: ${currentQuestionIndex + 1} / ${
    currentQuestions.length
  }`;
  scoreDisplay.textContent = `てんすう: ${score}`;
  sentenceEl.innerHTML = question.sentence;

  // Reset Input
  answerInput.value = "";
  answerInput.disabled = false;
  answerInput.focus();

  // Reset Feedback
  feedbackArea.classList.add("hidden");
  feedbackMessage.textContent = "";
  feedbackMessage.className = "";
  // Reset Buttons
  submitBtn.classList.remove("hidden");
  submitBtn.disabled = false;
  nextBtn.classList.add("hidden");
}

function checkAnswer() {
  const userAnswer = answerInput.value.trim();
  if (!userAnswer) return;

  const question = currentQuestions[currentQuestionIndex];
  const isCorrect = userAnswer === question.answer;

  if (isCorrect) {
    score += 20; // 100 points max / 5 questions
    feedbackMessage.innerHTML = "せいかい！ 🎉";
    feedbackMessage.className = "correct-text";
    document.getElementById("se-correct").play().catch(e => console.log("SE play failed:", e));
  } else {
    feedbackMessage.innerHTML = `ざんねん... せいかいは 「<span class='wrong-highlight'>${question.yomi}</span>」 だよ。`;
    feedbackMessage.className = "feedback-text";
    document.getElementById("se-incorrect").play().catch(e => console.log("SE play failed:", e));
  }

  // Disable input after answering
  // Disable input after answering
  answerInput.disabled = true;

  // Swap buttons
  submitBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");

  // Show feedback
  feedbackArea.classList.remove("hidden");

  // Auto focus next button for keyboard usability (optional)
  nextBtn.focus();
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < currentQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
    // Only stop BGM if you want to, or just leave it
    // const bgm = document.getElementById('bgm');
    // bgm.pause();

  gameScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScoreEl.textContent = `${score} てん`;

  if (score === 100) {
    resultMessage.textContent = "すごい！ ぜんもんせいかい！ 💮";
  } else if (score >= 60) {
    resultMessage.textContent = "よくがんばったね！ 👍";
  } else {
    resultMessage.textContent = "つぎは がんばろう！ 💪";
  }
}
