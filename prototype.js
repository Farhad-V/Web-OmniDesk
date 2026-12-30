'use strict';
const byId=id=>document.getElementById(id);
const emails=[
 {subject:'Sprint review — delivery checklist',sender:'Mira Stein',address:'mira@example.test',date:'Dec 28, 10:16',read:false,status:'open',labels:['Inbox','Important'],body:'Hi Farhad,\n\nThe draft review is ready. Could you check the acceptance criteria and add the outstanding verification items before the next team sync?\n\nWe will keep the release notes focused on verified outcomes.\n\nBest,\nMira'},
 {subject:'Updated API design notes',sender:'Leon Park',address:'leon@example.test',date:'Dec 27, 16:40',read:true,status:'open',labels:['Inbox','Updates'],body:'Hi Farhad,\n\nI have added the provider boundary and pagination considerations to our design notes. The read-only integration scope remains unchanged.\n\nThanks,\nLeon'},
 {subject:'Workshop invitation',sender:'Engineering Team',address:'team@example.test',date:'Dec 27, 09:25',read:false,status:'open',labels:['Inbox'],body:'Join our fictional design workshop to discuss the workspace navigation and keyboard flow.'},
 {subject:'Earlier planning notes',sender:'Mira Stein',address:'mira@example.test',date:'Dec 22, 14:15',read:true,status:'archived',labels:['Updates'],body:'These sample planning notes were archived after the review.'}
];
const chats=[
 {title:'Product team',type:'Supergroup',unread:2,preview:'The review notes are ready.',messages:[['Mira','Can we review the updated checklist tomorrow?','10:15'],['Leon','Yes. The notes are ready for discussion.','10:22'],['Mira','Thanks! Keep the verification claims tied to evidence.','10:27']],older:[['Leon','I have added the initial draft to the review folder.','09:45']]},
 {title:'Design review',type:'Private chat',unread:0,preview:'Contrast and keyboard checks.',messages:[['Mira','The dark theme looks ready for the next design review.','09:42'],['Mira','Let’s verify focus and contrast in the real application.','09:51']],older:[]},
 {title:'Developer notes',type:'Supergroup',unread:1,preview:'Provider integration notes.',messages:[['Leon','Here are the updated integration notes for our fictional workspace.','08:20']],older:[]}
];
let provider='gmail',emailIndex=0,chatIndex=0,olderVisible=false;
function node(tag,cls,body){const e=document.createElement(tag);if(cls)e.className=cls;if(body!==undefined)e.textContent=body;return e}
function clear(e){e.replaceChildren()}
function pill(text,cls='label'){return node('span',cls,text)}
function button(text,cls,onClick){const b=node('button',cls,text);b.type='button';b.addEventListener('click',onClick);return b}
function metrics(items,unread){byId('total').textContent=items.length;byId('unread').textContent=unread;byId('read').textContent=items.length-unread;byId('unreadBar').style.transform='scaleX('+(items.length?unread/items.length:0)+')'; document.querySelector('.chart-read').style.visibility=items.length?'visible':'hidden'}
function emailList(){
 const q=byId('gmailSearch').value.toLowerCase();const read=byId('readFilter').value,status=byId('statusFilter').value,label=byId('labelFilter').value;
 const visible=emails.map((e,i)=>({...e,i})).filter(e=>(e.subject+' gmail '+e.sender).toLowerCase().includes(q)&&(read==='all'||e.read===(read==='read'))&&(status==='all'||e.status===status)&&(label==='all'||e.labels.includes(label)));
 if(!visible.some(e=>e.i===emailIndex))emailIndex=visible[0]?.i??-1;metrics(visible,visible.filter(e=>!e.read).length);byId('gmailCount').textContent=visible.length;
 const list=byId('gmailList');clear(list);for(const e of visible){const b=button('', 'conversation-item'+(e.i===emailIndex?' selected':''),()=>{emailIndex=e.i;emailList()});b.setAttribute('aria-pressed',String(e.i===emailIndex));const h=node('span','conversation-item-heading');h.append(node('strong','',e.subject));if(!e.read)h.append(pill('Unread','unread-indicator'));const m=node('span','conversation-meta');m.append(node('span','','gmail'),node('span','',e.status),node('span','',e.date));const labels=node('span','conversation-labels');for(const l of e.labels)labels.append(pill(l));b.append(h,m,labels);list.append(b)}
 if(!visible.length)list.append(node('p','demo-empty','No conversations found'));
 const d=byId('gmailDetail');clear(d);const e=emails[emailIndex];if(!e){d.append(node('p','demo-empty','Adjust the search, status, label, and read-state filters.'));return}
 const heading=node('div','detail-heading');const left=node('div');left.append(node('h3','',e.subject),node('p','demo-message-label','Gmail · '+e.status));heading.append(left,pill(e.read?'Read':'Unread','read-state'+(e.read?'':' unread')));
 const card=node('article','message-card'), m=node('div','message-heading'), sender=node('div','message-sender'), icon=node('span','sender-avatar demo-avatar',e.sender.split(' ').map(s=>s[0]).join('').slice(0,2));const details=node('div');details.append(node('strong','',e.sender),node('p','message-address',e.address));sender.append(icon,details);m.append(sender,node('time','',e.date));card.append(m,node('p','demo-message',e.body));const wrap=node('div','message-list');wrap.append(card);d.append(heading,wrap);
}
function chatList(){
 const q=byId('chatSearch').value.toLowerCase();const visible=chats.map((e,i)=>({...e,i})).filter(e=>(e.title+' '+e.preview).toLowerCase().includes(q));
 if(!visible.some(e=>e.i===chatIndex)){chatIndex=visible[0]?.i??-1;olderVisible=false}
 metrics(visible,visible.filter(e=>e.unread>0).length);byId('chatCount').textContent=visible.length;const l=byId('chatList');clear(l);
 for(const e of visible){const b=button('', 'telegram-chat-item'+(e.i===chatIndex?' selected':''),()=>{chatIndex=e.i;olderVisible=false;chatList()});b.setAttribute('aria-pressed',String(e.i===chatIndex));const avatar=node('span','telegram-chat-avatar demo-avatar',e.title.split(' ').map(s=>s[0]).join(''));const copy=node('span','demo-chat-copy');copy.append(node('strong','',e.title),node('span','',e.preview));b.append(avatar,copy);if(e.unread)b.append(pill(String(e.unread),'unread-indicator'));l.append(b)}
 if(!visible.length)l.append(node('p','demo-empty','No chats match your search.'));
 const d=byId('chatDetail'), info=byId('chatInfo');clear(d);clear(info);const e=chats[chatIndex];if(!e){d.append(node('p','demo-empty','Select a chat to view its read-only history.'));return}
 const header=node('header','telegram-conversation-header');const h=node('div');h.append(node('h3','',e.title),node('small','',e.type));header.append(h,pill('Read only','read-state'));const messages=node('div','telegram-message-list');
 if(e.older.length&&!olderVisible)messages.append(button('Load older messages','secondary-button',()=>{olderVisible=true;chatList()}));
 for(const [sender,body,time] of [...(olderVisible?e.older:[]),...e.messages]){const m=node('article','telegram-bubble');m.append(node('strong','',sender),node('p','',body),node('time','',time));messages.append(m)}
 const composer=node('div','telegram-composer');const input=node('input');input.disabled=true;input.placeholder='Sending is unavailable in read-only MVP';input.setAttribute('aria-label','Message sending unavailable');composer.append(input);d.append(header,messages,composer);
 info.append(node('h3','','Chat information'),node('p','',e.title),node('p','telegram-readonly-note',e.type+' · Sample messages only. The prototype never connects to Telegram.'));
}
function setProvider(p){provider=p;byId('gmail').hidden=p!=='gmail';byId('telegram').hidden=p!=='telegram';for(const b of document.querySelectorAll('[data-provider]')){const active=b.dataset.provider===p;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))}byId('overviewTitle').textContent=p==='gmail'?'Gmail overview':'Telegram overview';byId('countsLabel').textContent=p==='gmail'?'conversations on this page':'chats currently loaded';p==='gmail'?emailList():chatList()}
document.querySelectorAll('[data-provider]').forEach(b=>b.addEventListener('click',()=>setProvider(b.dataset.provider)));
byId('gmailFilters').addEventListener('submit',e=>{e.preventDefault();emailList()});['readFilter','statusFilter','labelFilter'].forEach(id=>byId(id).addEventListener('change',emailList));byId('chatFilters').addEventListener('submit',e=>{e.preventDefault();chatList()});
byId('theme').addEventListener('click',()=>{const dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';byId('theme').textContent=dark?'Light mode':'Dark mode'});
byId('motion').addEventListener('click',()=>{const full=document.documentElement.dataset.motion!=='full';document.documentElement.dataset.motion=full?'full':'reduced';byId('motion').textContent=full?'Motion on':'Motion off';byId('motion').setAttribute('aria-pressed',String(full))});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');function systemMotion(){if(reduced.matches){document.documentElement.dataset.motion='reduced';byId('motion').disabled=true;byId('motion').textContent='Motion off';byId('motion').setAttribute('aria-pressed','false')}else{byId('motion').disabled=false}}reduced.addEventListener('change',systemMotion);systemMotion();
byId('chartToggle').addEventListener('click',()=>{const expanded=document.querySelector('.inbox-telemetry').classList.toggle('expanded');byId('chartToggle').setAttribute('aria-expanded',String(expanded));byId('chartToggle').textContent=expanded?'Hide chart':'Show chart'});
byId('filterToggle').addEventListener('click',()=>{const expanded=document.querySelector('.inbox-filters').classList.toggle('expanded');byId('filterToggle').setAttribute('aria-expanded',String(expanded));byId('filterToggle').firstChild.textContent=expanded?'Hide filters ':'Show filters '});
byId('sync').addEventListener('click',()=>{byId('syncStatus').textContent='Simulation complete: the local fixture is unchanged. No provider activity.'});
byId('reset').addEventListener('click',()=>{byId('gmailFilters').reset();byId('chatFilters').reset();emailIndex=0;chatIndex=0;olderVisible=false;byId('syncStatus').textContent='No provider requests will be made.';setProvider('gmail')});
setProvider('gmail');
