// Design tokens & sample lesson data
export const PollyTokens = {
  themes: {
    blossom: { name:'Blossom', bg:'#fff8f0', surface:'#fff', cream:'#feeddd', peach:'#fec1b6', pink:'#f3a6ba', rose:'#df678f', lilac:'#9391bc', mint:'#7abcc4', ink:'#3a2a3a', muted:'#8a7c8a', border:'rgba(58,42,58,0.08)' },
    candy:   { name:'Candy',   bg:'#fff1f4', surface:'#fff', cream:'#feeddd', peach:'#fec1b6', pink:'#f3a6ba', rose:'#df678f', lilac:'#9391bc', mint:'#7abcc4', ink:'#3a2a3a', muted:'#8a7c8a', border:'rgba(58,42,58,0.08)' },
    dusk:    { name:'Dusk',    bg:'#f4f1f8', surface:'#fff', cream:'#feeddd', peach:'#fec1b6', pink:'#f3a6ba', rose:'#df678f', lilac:'#9391bc', mint:'#7abcc4', ink:'#2c2438', muted:'#7e7790', border:'rgba(44,36,56,0.08)' },
  },
  langColors: { EN:'#7abcc4', ZH:'#df678f', JA:'#9391bc', KO:'#fec1b6' },
  langName:   { EN:'English', ZH:'中文', JA:'日本語', KO:'한국어' },
  fonts: {
    display: '"Fraunces", Georgia, serif',
    text:    '"Nunito", -apple-system, system-ui, sans-serif',
    cjk:     '"Hiragino Sans", "Noto Sans JP", "Noto Sans KR", "Noto Sans SC", system-ui, sans-serif',
  },
};

export const LessonData = {
  id:1, level:'A1', title:'Hello & Introductions', subtitle:'Greet someone & say your name', xp:25, duration:'8 min',
  phrases: [
    { id:'p1', concept:'Greeting',
      EN:{text:'Hello, nice to meet you.', pron:'həˈloʊ'},
      ZH:{text:'你好，很高兴认识你。', pron:'Nǐ hǎo, hěn gāoxìng rènshí nǐ.'},
      JA:{text:'こんにちは、はじめまして。', pron:'Konnichiwa, hajimemashite.'},
      KO:{text:'안녕하세요, 만나서 반갑습니다.', pron:'Annyeonghaseyo, mannaseo bangapseumnida.'} },
    { id:'p2', concept:'My name is…',
      EN:{text:'My name is Mina.', pron:'maɪ neɪm ɪz'},
      ZH:{text:'我叫米娜。', pron:'Wǒ jiào Mǐnà.'},
      JA:{text:'私の名前はミナです。', pron:'Watashi no namae wa Mina desu.'},
      KO:{text:'제 이름은 미나입니다.', pron:'Je ireumeun Mina-imnida.'} },
    { id:'p3', concept:'Where are you from?',
      EN:{text:'Where are you from?', pron:'wɛr ɑr ju frʌm'},
      ZH:{text:'你来自哪里？', pron:'Nǐ láizì nǎlǐ?'},
      JA:{text:'どこから来ましたか？', pron:'Doko kara kimashita ka?'},
      KO:{text:'어디에서 오셨어요?', pron:'Eodieseo osyeosseoyo?'} },
  ],
  vocab: [
    { word_EN:'hello', word_ZH:'你好', word_JA:'こんにちは', word_KO:'안녕하세요', pron_ZH:'nǐ hǎo', pron_JA:'konnichiwa', pron_KO:'annyeonghaseyo', level:'A1', mastery:0.8 },
    { word_EN:'name',  word_ZH:'名字', word_JA:'名前',     word_KO:'이름',       pron_ZH:'míngzì', pron_JA:'namae',     pron_KO:'ireum',          level:'A1', mastery:0.6 },
    { word_EN:'meet',  word_ZH:'认识', word_JA:'会う',     word_KO:'만나다',     pron_ZH:'rènshí', pron_JA:'au',        pron_KO:'mannada',        level:'A1', mastery:0.3 },
    { word_EN:'from',  word_ZH:'来自', word_JA:'から',     word_KO:'에서',       pron_ZH:'láizì',  pron_JA:'kara',      pron_KO:'eseo',           level:'A1', mastery:0.5 },
    { word_EN:'happy', word_ZH:'高兴', word_JA:'嬉しい',   word_KO:'기쁘다',     pron_ZH:'gāoxìng',pron_JA:'ureshii',   pron_KO:'gippeuda',       level:'A2', mastery:0.2 },
  ],
  chatStory: {
    title:'At the café ☕',
    chars:[ { id:'mina', name:'Mina', color:'#f3a6ba', initial:'M' }, { id:'leo', name:'Leo', color:'#9391bc', initial:'L' } ],
    messages:[
      { who:'leo',  EN:'Hi! Is this seat taken?',     ZH:'嗨！这个座位有人吗？',   JA:'こんにちは！この席空いてますか？', KO:'안녕하세요! 이 자리 비었어요?' },
      { who:'mina', EN:'No, please sit down!',         ZH:'没有，请坐！',          JA:'いいえ、どうぞ座ってください！',   KO:'아니요, 앉으세요!' },
      { who:'leo',  EN:"I'm Leo. Nice to meet you.",   ZH:'我叫Leo。很高兴认识你。', JA:'僕はレオです。はじめまして。',     KO:'저는 레오예요. 만나서 반갑습니다.' },
      { who:'mina', EN:"I'm Mina! Where are you from?", ZH:'我叫米娜！你从哪里来？', JA:'ミナです！どこから来ましたか？',   KO:'저는 미나예요! 어디에서 오셨어요?' },
      { who:'leo',  EN:"I'm from Seoul. And you?",     ZH:'我来自首尔。你呢？',     JA:'ソウルから来ました。あなたは？',   KO:'저는 서울에서 왔어요. 당신은요?' },
    ],
  },
  quiz: [
    { type:'mc',  q:'How do you say "hello" in Japanese?', options:['ありがとう','こんにちは','さようなら','すみません'], answer:1 },
    { type:'fib', q:'我___米娜。 (My name is Mina.)',         options:['是','叫','在','有'], answer:1 },
    { type:'mc',  q:'Which one means "name" in Korean?',     options:['이름','나이','나라','시간'], answer:0 },
    { type:'mc',  q:'"Where are you from?" in Japanese:',    options:['お元気ですか？','どこから来ましたか？','なんですか？','いつですか？'], answer:1 },
  ],
};
