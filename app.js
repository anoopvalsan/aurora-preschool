'use strict';
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const programs = [
 {name:'Tiny beginnings',age:'18 months–2 years',icon:'sprout',description:'A gentle introduction to a world beyond home, with familiar rhythms and plenty of reassurance.',activities:['Sensory trays, textures, and simple creative play','Songs, picture books, and first conversations','Movement, pretend play, and practising everyday routines']},
 {name:'Little explorers',age:'2–3 years',icon:'compass',description:'A world of “what’s that?” and “let me try”, where growing independence meets playful discovery.',activities:['Building, sorting, and solving simple puzzles','Stories, songs, and naming the world around us','Small-group play and practising taking turns']},
 {name:'Wonder makers',age:'3–4 years',icon:'blocks',description:'Space for imagination to lead the way, with hands-on experiences that turn little questions into big discoveries.',activities:['Art, role play, and storytelling adventures','Exploring patterns, counting, and early mark-making','Nature-inspired investigations and collaborative play']},
 {name:'Bright adventurers',age:'4–5 years',icon:'book',description:'Confidence for the next chapter, built through joyful learning and the satisfaction of doing things for themselves.',activities:['Sound games, story creation, and early writing','Practical maths through measuring, making, and play','Team projects, problem-solving, and independent routines']}
];
const days = {
 morning:[['sun','A warm little welcome','A familiar hello, a place for their bag, and time to settle into play.'],['chat','Circle up, little friends','Songs, stories, and a chance to share something from their world.'],['blocks','Follow that curiosity','Open-ended building, puzzles, and pretend play to get ideas moving.']],
 discover:[['palette','Make something wonderfully yours','Paint, clay, colour, and the joy of trying a new idea.'],['leaf','Take wonder outside','Fresh air, movement, and noticing the tiny things in nature.'],['compass','A question becomes an adventure','Sorting, counting, testing, and discovering through hands-on play.']],
 unwind:[['heart','A little pause together','Time for a snack, a drink, and the everyday practice of caring for ourselves.'],['book','One more lovely story','A quieter corner, a favourite book, and a moment to slow down.'],['music','A happy goodbye','Remembering the day’s discoveries and getting ready to share them at home.']]
};
let previousFocus;
function openDialog(dialog){previousFocus=document.activeElement;dialog.showModal();document.body.classList.add('modal-open');}
function closeDialog(dialog){dialog.close();}
$$('dialog').forEach(dialog=>{
 $('.close-modal',dialog).addEventListener('click',()=>closeDialog(dialog));
 dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog(dialog);}});
 dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.classList.remove('modal-open');previousFocus?.focus();});
});
$$('[data-program]').forEach(button=>button.addEventListener('click',()=>{
 const p=programs[Number(button.dataset.program)];
 $('#program-content').innerHTML=`<div class="modal-icon">${icon(p.icon)}</div><p class="eyebrow">${p.age}</p><h2 id="program-title">${p.name}</h2><p>${p.description}</p><h3>Room for discovery</h3><ul>${p.activities.map(a=>`<li>${a}</li>`).join('')}</ul><p class="small-note">Illustrative program content. Discuss availability and the right fit at your visit.</p>`;
 $('#visit-form select').value=p.age;openDialog($('#program-dialog'));
}));
function visit(){$('#visit-form').hidden=false;$('#enquiry-result').hidden=true;openDialog($('#visit-dialog'));}
$$('[data-visit]').forEach(button=>button.addEventListener('click',visit));
$('#program-visit').addEventListener('click',()=>{$('#program-dialog').close();visit();});
$('#privacy-open').addEventListener('click',()=>openDialog($('#privacy-dialog')));
function setDay(key,focus=false){const selected=$(`[data-day="${key}"]`);$$('[data-day]').forEach(tab=>{const active=tab===selected;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});$('#day-panel').setAttribute('aria-labelledby',selected.id);$('#day-panel').innerHTML=days[key].map(([i,title,text])=>`<div class="day-event"><div class="event-icon">${icon(i)}</div><div><h3>${title}</h3><p>${text}</p></div></div>`).join('');if(focus)selected.focus();}
$$('[data-day]').forEach((tab,index)=>{tab.addEventListener('click',()=>setDay(tab.dataset.day));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%3;if(e.key==='ArrowLeft')next=(index+2)%3;if(e.key==='Home')next=0;if(e.key==='End')next=2;if(next!==undefined){e.preventDefault();setDay($$('[data-day]')[next].dataset.day,true);}});});setDay('morning');
const toggle=$('.menu-toggle');toggle.addEventListener('click',()=>{const expanded=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!expanded));toggle.setAttribute('aria-label',expanded?'Open navigation':'Close navigation');$('#navigation').classList.toggle('open',!expanded);});
function closeMenu(){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');$('#navigation').classList.remove('open');}
$$('#navigation a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus();}});
const dateInput=$('input[name="date"]');const now=new Date();dateInput.min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
$('#year').textContent=now.getFullYear();let enquiry='';
$('#visit-form').addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const d=new FormData(e.currentTarget);enquiry=`Hello Aurora!\n\nI’d love to learn more and arrange a visit.\n\nParent or guardian: ${d.get('parent').trim()}\nEmail: ${d.get('email').trim()}\nChild’s age group: ${d.get('age')}\nPreferred visit date: ${d.get('date')}\n${d.get('message').trim()?`\nA little more from us:\n${d.get('message').trim()}\n`:''}\nThis is a visit enquiry. The date is subject to confirmation.`;$('#enquiry-text').textContent=enquiry;$('#visit-form').hidden=true;$('#enquiry-result').hidden=false;$('#copy-status').textContent='';$('#copy-enquiry').focus();});
$('#edit-enquiry').addEventListener('click',()=>{$('#visit-form').hidden=false;$('#enquiry-result').hidden=true;$('input[name="parent"]').focus();});
$('#copy-enquiry').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(enquiry);$('#copy-status').textContent='Enquiry copied. Keep it ready to share.';}catch{$('#copy-status').textContent='Copy is unavailable in this browser. Use Download enquiry to save a copy.';}});
$('#download-enquiry').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([enquiry],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='aurora-visit-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#copy-status').textContent='Your enquiry is ready to download. It has not been sent.';});
