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
const root=document.getElementById('phrase-list');
const status=document.getElementById('speech-status');
function node(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function message(text,target=status){target.textContent=text;target.hidden=!text}
function speak(text,rate,target){
 const notify=text=>message(text,target); document.querySelectorAll('.phrase-playback-status').forEach(n=>message('',n));
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){notify('Japanese speech is not supported in this browser.');return}
 try{
  const engine=window.speechSynthesis;const voices=engine.getVoices();const jp=voices.filter(v=>/^ja(?:[-_]|$)/i.test(v.lang));
  if(voices.length&&!jp.length){notify('Japanese voice unavailable. Enable or download a Japanese text-to-speech voice in your device settings.');return}
  const voice=jp.find(v=>v.localService)||jp[0];const utterance=new SpeechSynthesisUtterance(text);utterance.lang='ja-JP';if(voice)utterance.voice=voice;utterance.rate=rate;
  engine.cancel();notify('');utterance.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))notify('Japanese playback unavailable. Check your device’s Japanese speech voice and internet connection.')};engine.speak(utterance);
 }catch{notify('Japanese playback unavailable on this device.')}
}
for(const group of phraseGroups){const section=node('section','','phrase-section');section.append(node('h3',group.title));for(const [ja,romaji,en,note,words] of group.items){const card=node('article','','phrase-card');const jp=node('div',ja,'phrase-ja');jp.lang='ja';card.append(jp,node('div',romaji,'phrase-romaji'),node('div',en,'phrase-en'));const actions=node('div','','phrase-actions');const playbackStatus=node('p','','phrase-playback-status');playbackStatus.hidden=true;playbackStatus.setAttribute('role','status');for(const [label,rate] of [['▶ Normal',1],['▶ Slow',0.65]]){const button=node('button',label,'tool-button');button.type='button';button.setAttribute('aria-label',label.replace('▶ ','')+' pronunciation: '+romaji);button.onclick=()=>speak(ja,rate,playbackStatus);actions.append(button)}card.append(actions,playbackStatus);const detail=node('details','','phrase-detail');detail.append(node('summary','Details'));const dl=node('dl');for(const [word,meaning] of words){dl.append(node('dt',word),node('dd',meaning))}detail.append(dl,node('p',note));card.append(detail);section.append(card)}root.append(section)}
// Stop playback on a tab switch so phrases do not speak over the travel guide.
document.querySelectorAll('input[name="city-tab"]').forEach(r=>r.addEventListener('change',()=>{if(r.checked&&r.id!=='tab-radio-phrases'&&'speechSynthesis' in window)window.speechSynthesis.cancel()}));
