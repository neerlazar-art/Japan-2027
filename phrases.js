// Personal phrase reference. No external translation or speech API.
const phraseGroups = [
 {title:'Daily Greetings',items:[
 ['おはようございます。','Ohayou gozaimasu.','Good morning.','Typically used in the morning, roughly until 10:30 AM; timing is flexible.',[['Ohayou','Good morning (casual form)'],['Gozaimasu','Makes the greeting polite']]],
 ['こんにちは。','Konnichiwa.','Hello / good afternoon.','Usually late morning through late afternoon; not a strict time rule.',[['Konnichiwa','A conventional daytime greeting; final は is pronounced wa']]],
 ['こんばんは。','Konbanwa.','Good evening.','Typically used in the evening, around sunset or later.',[['Konbanwa','A conventional evening greeting; final は is pronounced wa']]]
 ]},
 {title:'Dining & Ordering',items:[
 ['お願いします。','Onegaishimasu.','Please.','A polite way to request or order something, including when pointing to a menu item.',[['Onegai','Request or favor'],['Shimasu','Polite form of to do']]],
 ['ありがとうございます。','Arigatou gozaimasu.','Thank you.','Polite thanks when receiving something or thanking staff.',[['Arigatou','Thank you'],['Gozaimasu','Adds politeness']]],
 ['いただきます。','Itadakimasu.','Said before starting a meal.','A customary expression of gratitude before eating.',[['Itadakimasu','Humbly receive; polite form of itadaku']]],
 ['ごちそうさまでした。','Gochisousama deshita.','Thank you for the meal.','Said after eating, including to restaurant staff.',[['Gochisou','A feast or treat'],['Sama','Respectful suffix'],['Deshita','Polite past form of desu']]]
 ]},
 {title:'Casual Conversation',items:[
 ['札幌にいた。','Sapporo ni ita.','I was in Sapporo.','Casual conversation. Substitute Fukuoka or Tokyo for Sapporo.',[['Sapporo','Sapporo'],['Ni','In / at; marks location'],['Ita','Was there; past tense of iru']]],
 ['今は大好きな東京にいる。','Ima wa daisuki na Tokyo ni iru.','Now I’m in Tokyo, my favorite city.','Natural casual phrasing: literally, now I’m in Tokyo, which I love. The subject “I” is implied.',[['Ima','Now'],['Wa','Topic marker; as for now'],['Daisuki','Really like / love'],['Na','Connects daisuki to the noun that follows'],['Tokyo','Tokyo'],['Ni','In / at; marks location'],['Iru','To be / exist (people or animals)']]],
 ['東京が大好き。','Tokyo ga daisuki.','I love Tokyo.','Casual. The pattern is [something] + ga daisuki. Ga does not mean I; the person who likes it is understood from context.',[['Tokyo','Tokyo'],['Ga','Marks the thing that is loved or liked'],['Daisuki','Really like / love']]]
 ]}
];

phraseGroups[0].items.push(['おはよう。','Ohayou.','Good morning (casual).','Use with friends or people you know well.',[['Ohayou','Casual morning greeting']]]);
phraseGroups[1].items.push(
 ['こちらをお願いします。','Kochira o onegaishimasu.','This one, please.','Point to a menu item or product.',[['Kochira','This one / this way'],['O','Object marker'],['Onegaishimasu','Please']]],
 ['お会計お願いします。','Okaikei onegaishimasu.','Check, please.','Ask for the bill at a restaurant.',[['Okaikei','The bill'],['Onegaishimasu','Please']]],
 ['美味しかった。','Oishikatta.','That was delicious.','Casual; add desu to be polite to staff.',[['Oishii','Delicious'],['-katta','Past ending replacing -i']]],
 ['炭酸水','Tansansui','Sparkling water.','Add onegaishimasu when ordering.',[['Tansan','Carbonation'],['Sui','Water']]],
 ['水一本','Mizu ippon','A bottle of water.','Add onegaishimasu when ordering; point to a bottle if needed.',[['Mizu','Water'],['Ippon','One long/cylindrical item']]],
 ['ありがとうございました。美味しかったです。','Arigatou gozaimashita. Oishikatta desu.','Thank you very much. It was delicious.','Polite thanks after a meal.',[['Arigatou gozaimashita','Thank you for what was done'],['Oishikatta','Was delicious'],['Desu','Polite ending']]]
);
phraseGroups.push({title:'Shopping & Everyday',items:[
 ['結構です。','Kekkou desu.','No, thank you.','Polite refusal in context; can also mean fine or sufficient.',[['Kekkou','Fine / sufficient'],['Desu','Polite ending']]],
 ['これはいくらですか。','Kore wa ikura desu ka.','How much is this?','Point to the item.',[['Kore','This'],['Wa','Topic marker'],['Ikura','How much'],['Desu ka','Polite question']]],
 ['化粧室はどこですか。','Keshoushitsu wa doko desu ka.','Where is the bathroom?','A polite way to ask. Toire wa doko desu ka is also common.',[['Keshoushitsu','Restroom'],['Wa','Topic marker'],['Doko','Where'],['Desu ka','Polite question']]]
]},{title:'Transportation & Directions',items:[
 ['この場所をお願いします。','Kono basho o onegaishimasu.','This place, please.','Useful when showing a map; in a taxi, koko made onegaishimasu is natural.',[['Kono','This'],['Basho','Place'],['O','Object marker'],['Onegaishimasu','Please']]],
 ['ここまでお願いします。','Koko made onegaishimasu.','To here, please.','Show the driver a map or address.',[['Koko','Here'],['Made','As far as / to'],['Onegaishimasu','Please']]],
 ['すみません、降ります。','Sumimasen, orimasu.','Excuse me, I’m getting off.','Useful on crowded trains.',[['Sumimasen','Excuse me'],['Orimasu','Get off / alight']]],
 ['右折','Usetsu','Right turn.','Common formal navigation word; migi is simpler in conversation.',[['U','Right'],['Setsu','Turn']]],
 ['左折','Sasetsu','Left turn.','Common formal navigation word; hidari is simpler in conversation.',[['Sa','Left'],['Setsu','Turn']]],
 ['直進','Chokushin','Proceed straight.','Common in navigation; massugu is conversational.',[['Choku','Straight'],['Shin','Advance']]],
 ['右','Migi','Right.','Useful in everyday directions.',[['Migi','Right']]],
 ['左','Hidari','Left.','Useful in everyday directions.',[['Hidari','Left']]],
 ['まっすぐ','Massugu','Straight ahead.','Useful in everyday directions; hold the doubled s briefly.',[['Massugu','Straight ahead']]]
]});
phraseGroups[2].items[2][3]+=' The particle ga may be pronounced with a nasal G in traditional Tokyo speech, rather than a separate N syllable. Both nasal and hard G occur.';
const root=document.getElementById('phrase-list');
const status=document.getElementById('speech-status');
function node(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function message(text,target=status){target.textContent=text;target.hidden=!text}
// Single reliable playback voice. Device/browser speech only; no voice selector.
let activeUtterance;
function speak(text,rate,target){
 const notify=t=>message(t,target);document.querySelectorAll('.phrase-playback-status').forEach(n=>message('',n));
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){notify('Japanese speech unavailable.');return}
 try{
  const engine=window.speechSynthesis;
  const japanese=engine.getVoices().filter(v=>/^ja(?:[-_]|$)/i.test(v.lang));
  const kyoko=japanese.filter(v=>/kyoko|きょうこ/i.test(v.name+' '+v.voiceURI));
  const voice=kyoko.find(v=>v.localService&&v.default)||kyoko.find(v=>v.localService)||kyoko[0];
  engine.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=voice?.lang||'ja-JP';if(voice)u.voice=voice;u.rate=rate;activeUtterance=u;
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))notify('Japanese playback unavailable. Check your device voice settings.')};
  engine.speak(u);
 }catch{notify('Japanese playback unavailable.')}
}
// Compact glosses are aligned beneath spoken Romaji units. Particles use functional labels.
const glosses={
 'Ohayou gozaimasu.':[['Ohayou','Good morning'],['gozaimasu','Polite ending']],
 'Konnichiwa.':[['Konnichiwa','Hello']],
 'Konbanwa.':[['Konbanwa','Good evening']],
 'Ohayou.':[['Ohayou','Good morning']],
 'Onegaishimasu.':[['Onegaishimasu','Please']],
 'Arigatou gozaimasu.':[['Arigatou','Thank you'],['gozaimasu','Polite ending']],
 'Itadakimasu.':[['Itadakimasu','I gratefully receive']],
 'Gochisousama deshita.':[['Gochisousama','A feast / thanks for meal'],['deshita','Was (polite)']],
 'Kochira o onegaishimasu.':[['Kochira','This one'],['o','Object marker'],['onegaishimasu','Please']],
 'Okaikei onegaishimasu.':[['Okaikei','The bill'],['onegaishimasu','Please']],
 'Oishikatta.':[['Oishikatta','Was delicious']],
 'Tansansui':[['Tansan','Carbonation'],['sui','Water']],
 'Mizu ippon':[['Mizu','Water'],['ippon','One bottle']],
 'Arigatou gozaimashita. Oishikatta desu.':[['Arigatou','Thank you'],['gozaimashita','Polite past'],['Oishikatta','Was delicious'],['desu','Polite ending']],
 'Sapporo ni ita.':[['Sapporo','Sapporo'],['ni','In / at'],['ita','Was there']],
 'Ima wa daisuki na Tokyo ni iru.':[['Ima','Now'],['wa','Topic marker'],['daisuki','Really love'],['na','Links to noun'],['Tokyo','Tokyo'],['ni','In / at'],['iru','Am / exist']],
 'Tokyo ga daisuki.':[['Tokyo','Tokyo'],['ga','Marks subject'],['daisuki','Really love']],
 'Kekkou desu.':[['Kekkou','Fine / sufficient'],['desu','Polite ending']],
 'Kore wa ikura desu ka.':[['Kore','This'],['wa','Topic marker'],['ikura','How much'],['desu','Polite ending'],['ka','Question']],
 'Keshoushitsu wa doko desu ka.':[['Keshoushitsu','Restroom'],['wa','Topic marker'],['doko','Where'],['desu','Is (polite)'],['ka','Question']],
 'Kono basho o onegaishimasu.':[['Kono','This'],['basho','Place'],['o','Object marker'],['onegaishimasu','Please']],
 'Koko made onegaishimasu.':[['Koko','Here'],['made','As far as'],['onegaishimasu','Please']],
 'Sumimasen, orimasu.':[['Sumimasen','Excuse me'],['orimasu','Getting off']],
 'Usetsu':[['U','Right'],['setsu','Turn']],
 'Sasetsu':[['Sa','Left'],['setsu','Turn']],
 'Chokushin':[['Choku','Straight'],['shin','Advance']],
 'Migi':[['Migi','Right']],
 'Hidari':[['Hidari','Left']],
 'Massugu':[['Massugu','Straight ahead']]
};

let openPhrase=null;
for(const group of phraseGroups){
 const section=node('section','','phrase-section');section.append(node('h3',group.title));
 for(const [ja,romaji,en,note,words] of group.items){
  const card=node('article','','phrase-card phrase-compact');const trigger=node('button','','phrase-trigger');trigger.type='button';trigger.setAttribute('aria-expanded','false');const labels=node('span','','phrase-labels');labels.append(node('span',en,'phrase-en'),node('span',romaji,'phrase-romaji'));const chevron=node('span','▾','phrase-chevron');trigger.append(labels,chevron);card.append(trigger);
  const detail=node('div','','phrase-expanded');detail.hidden=true;const jp=node('div',ja,'phrase-ja');jp.lang='ja';detail.append(jp);const actions=node('div','','phrase-actions');const playbackStatus=node('p','','phrase-playback-status');playbackStatus.hidden=true;playbackStatus.setAttribute('role','status');
  for(const [label,rate] of [['▶ Normal',1],['▶ Slow',0.4]]){const b=node('button',label,'tool-button');b.type='button';b.setAttribute('aria-label',label.replace('▶ ','')+' pronunciation: '+romaji);b.onclick=()=>speak(ja,rate,playbackStatus);actions.append(b)}
  const explanation=node('div','','phrase-detail');const gloss=node('div','','phrase-gloss');gloss.setAttribute('aria-label','Word-by-word meaning');for(const [word,meaning] of (glosses[romaji]||words)){const unit=node('div','','gloss-unit');unit.append(node('strong',word,'gloss-romaji'),node('span',meaning,'gloss-english'));gloss.append(unit)}explanation.append(node('p',note));detail.prepend(gloss);detail.append(actions,playbackStatus,explanation);card.append(detail);
  const close=()=>{detail.hidden=true;trigger.setAttribute('aria-expanded','false');chevron.textContent='▾';};trigger.onclick=()=>{const wasOpen=!detail.hidden;if(openPhrase)openPhrase();openPhrase=null;if('speechSynthesis' in window)window.speechSynthesis.cancel();if(!wasOpen){detail.hidden=false;trigger.setAttribute('aria-expanded','true');chevron.textContent='▴';openPhrase=close;}};section.append(card);
 }root.append(section);
}
document.querySelectorAll('input[name="city-tab"]').forEach(r=>r.addEventListener('change',()=>{if(r.checked&&r.id!=='tab-radio-phrases'&&'speechSynthesis' in window)window.speechSynthesis.cancel()}));
