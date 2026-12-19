/* NCLEX Shift v0.53-clean — Unified Modular Application Shell
   Consolidates Gemini + Claude + ChatGPT consensus:
   - Zero dead game systems (Realms, Cardiac Mire, Gear/Forge, Weekly Boss, Habit, Planner, old Delegation, Break Room Feed deleted)
   - 3-Tab Mobile Shell (Shift / Recall / Exam + hidden Review)
   - Data Safety Hub (versioned export, verified import preview, atomic pre-restore snapshot, 7-day reminder)
   - Optional Learner-Paced Cue-First Reveal on suitable Case File stems
   - Exam-Condition Focus Sprints (10/15 interleaved live items, delayed feedback)
   - Shared Recall Queue (recall.js): missed cards, case and sprint questions, and commissions on one dated list
   - Honest 2026 Blueprint Coverage (bank coverage, never pass prediction)
   - Upgraded Memory Wall (Pin from Pearls/Proof A, Connects to..., Print Cartolina)
   - Voluntary vs. Review/Testing Open Logger + Mode-Switch Telemetry
   - Proof A guarded by LEARNER in both connPanel() and connView(), Mr. Ortiz labeled Delayed practice
*/
(function(){
'use strict';

const E = window.SHIFT;
const app = document.getElementById('app');
const note = document.getElementById('note');
const BK = window.BACKUP;
const SP = window.SPRINTS;
const escRaw = x => String(x).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

let LEARNER = true;
const lt = x => {
  if (!LEARNER || typeof x !== 'string' || !window.RELEASE || !RELEASE.learnerText) return x;
  const r = RELEASE.learnerText(x);
  return r === '' && x ? 'source in reviewer notes' : r;
};
const esc = x => escRaw(lt(x));

let C = window.CONTENT;
const ALLI = () => (window.CASES || []).concat(window.ORIENT || []).flatMap(c => c.items);
const ALLC = () => (window.CASES || []).concat(window.ORIENT || []).flatMap(c => c.cards);
const item = id => C.items.find(x => x.id === id) || window.CONTENT.items.find(x => x.id === id) || ALLI().find(x => x.id === id);
const card = id => C.cards.find(x => x.id === id) || window.CONTENT.cards.find(x => x.id === id) || ALLC().find(x => x.id === id);
const refresh = () => { C = E.liveContent(st, window.CONTENT, window.CASES); };

const TYPE = {
  single:'Single answer', sata:'Select all that apply', selectN:'Select N',
  matrix:'Grid', dyad:'Cause and effect', highlight:'Highlight', bowtie:'Bow-tie',
  cloze:'Drop-down', drag:'Drag and drop', matrixMulti:'Grid, several per row',
  group:'Select all, grouped', highlightTable:'Highlight in table',
  ordered:'Put in order', calc:'Calculation'
};
const tname = it => (it.trend ? 'Trend · ' : '') + (it.type === 'cloze' && it.rows ? 'Drop-down in table' : TYPE[it.type]);
let held = null;
const PH = ['handoff','rounds','debrief','charting'], PHN = ['Handoff','Rounds','Debrief','Charting'];
let st, view = 'today', lensOpen = false, confirmReset = false, ck = { dayType:null, energy:'ok', mode:null };

// v0.53-clean UI state
let cueRevealed = {};
let sprintRun = null;
// R44.1: an unfinished sprint is saved with main progress after every answer. Only ids, picks and scores are stored;
// questions are looked up again on load. If a question no longer exists, the saved sprint is dropped, not guessed.
function sprintEntry(e) {
  const cs = e && (window.CASES || []).find(c => c.id === e.caseId), it = cs && (cs.items || []).find(x => x.id === e.itemId);
  if (!it) return null;
  const stNum = it.originalStation || (cs.items.indexOf(it) + 1);
  return { itemId: e.itemId, caseId: e.caseId, caseTitle: cs.title, cn: e.cn, item: it, patient: cs.patient || null, timeline: (cs.timeline || []).filter(x => !x.from_item || stNum >= x.from_item), policy_exhibit: cs.policy_exhibit || null, handoff: it.station === 'objection' && cs.handoff || null, originalStation: stNum };
}
function packSprint(r) {
  const p = r && { items: r.items.map(e => ({ itemId: e.itemId, caseId: e.caseId, cn: e.cn })), idx: r.idx, answers: r.answers, done: !!r.done };
  if (p && r.train) p.train = r.train;   // R46.0: training for one judgement step (never counted as a check)
  return p;
}
function unpackSprint(p) {
  if (!p || typeof p !== 'object' || !Array.isArray(p.items) || !p.items.length || !Array.isArray(p.answers) || !Number.isInteger(p.idx)) return null;
  const items = p.items.map(sprintEntry), n = items.length;
  if (items.some(x => !x) || p.answers.length !== p.idx || p.idx > n || !!p.done !== (p.idx === n)) return null;
  if (!p.answers.every(a => a && a.score && Number.isFinite(a.score.points) && Number.isFinite(a.score.max))) return null;
  const out = { items, idx: p.idx, answers: p.answers, done: !!p.done };
  const t = p.train;
  if (t && typeof t === 'object' && window.NURSE && window.NURSE.STEPS.includes(t.step) && (t.mixed === null || window.NURSE.STEPS.includes(t.mixed)) && Array.isArray(t.mix) && t.mix.length === n && t.before && typeof t.before === 'object')
    out.train = { step: t.step, mixed: t.mixed, mix: t.mix.map(x => !!x), before: { n: Number.isInteger(t.before.n) ? t.before.n : 0, now: Number.isInteger(t.before.now) ? t.before.now : null, held: Number.isInteger(t.before.held) ? t.before.held : null } };
  else if (t !== undefined) return null;
  return out;
}
function withSprint(s, r) { const n = JSON.parse(JSON.stringify(s)); if (r) n.sprintLive = packSprint(r); else delete n.sprintLive; return n; }
let backupPreview = null, backupMsg = '', backupErr = '';
let pilotBannerDismissed = false;

const ls = (() => { try { return window.localStorage; } catch (e) { return null; } })();

function boot(saved) {
  const L = ls ? E.load(ls) : { state: E.initial(), note: 'This browser blocks saving. Progress lasts until you close the page.' };
  st = saved && E.valid(saved) ? saved : L.state;
  const hyNote = ls && BK && BK.guardHyState ? BK.guardHyState(ls, E) : '';
  releaseCheck();
  refresh();
  note.textContent = [L.note, hyNote].filter(Boolean).join(' ');
  rqBoot();
  sprintRun = unpackSprint(st.sprintLive);
  if (!sprintRun && st.sprintLive) { st = withSprint(st, null); if (ls) E.save(ls, st); }   // R46.0: drop a damaged saved run
  if (sprintRun) view = 'sprint';
  else if (st.shift) view = 'shift';
  else if (st.play && !st.play.done) view = 'file';
  render(false);
}

function releaseCheck() {
  if (!window.RELEASE) return;
  let seen = null;
  try { seen = ls && ls.getItem('nclex-shift-release'); } catch (e) {}
  const now = RELEASE.VERSION;
  if (seen === now) return;
  try { if (ls) ls.setItem('nclex-shift-release', now); } catch (e) {}
  if (seen && st && st.play && st.play.caseId && !(window.CASES || []).some(c => c.id === st.play.caseId) && !(window.ORIENT || []).some(c => c.id === st.play.caseId)) {
    st = E.fileExit(st);
    if (ls) E.save(ls, st);
  }
}

function set(n, focus = true) {
  if (n === st) return false;
  st = n;
  refresh();
  if (ls && !E.save(ls, st)) note.textContent = 'Progress could not be saved on this browser.';
  render(focus);
  return true;
}

function icsText(title, start, desc) {
  const f = t => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const esc2 = x => String(x).replace(/\\/g, '\\\\').replace(/[,;]/g, m => '\\' + m).replace(/\n/g, '\\n');
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NCLEX Shift//EN','BEGIN:VEVENT','UID:'+start+'-'+Math.random().toString(36).slice(2)+'@nclex-shift','DTSTAMP:'+f(Date.now()),'DTSTART:'+f(start),'DTEND:'+f(start+15*60000),'SUMMARY:'+esc2(title),'DESCRIPTION:'+esc2(desc),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc2(title),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
}
async function saveIcs(name, text) { return saveFile(name, text, 'text/calendar'); }

function caseOfCard(cid) { return FILES.find(c => (c.cards || []).some(k => k.id === cid)); }

function patientStatus(cs, P) {
  let pts = 0, max = 0;
  cs.items.forEach(x => { const a = P.answers[x.id]; if (a) { pts += a.score.points; max += a.score.max; } });
  if (!max) return 'Monitoring';
  const pct = pts / max;
  if (pct >= 0.85) return 'Recovering';
  if (pct >= 0.65) return 'Stable';
  if (pct >= 0.45) return 'Guarded';
  return 'Needs review';
}

/* ---------- Commissions (kept frozen for 14-day pilot) ---------- */
let cmSel=null,cmWho=[],cmBrief=[],cmOpen=null,cmRes=null,cmPeek=null,cmErr='',cmTimer=null,cmVerbs=[],cmRadio=null,cmMsg='';
// ---- original chibi portraits, drawn in SVG; outfits unlock with bond ----
const CM_LOOK={joel:{skin:'#8d5524',hair:'#1f140d',style:'curly',scrub:'#1f9e8f',dark:'#137366',acc:'belt'},
  rosa:{skin:'#f1c9a5',hair:'#2a1a14',style:'bun',scrub:'#e46f9a',dark:'#b84574',acc:'flower'},
  maya:{skin:'#5c3a21',hair:'#140c08',style:'puffs',scrub:'#7e57c2',dark:'#5a3a99',acc:'penlight'},
  ken:{skin:'#f3d6b8',hair:'#151515',style:'part',scrub:'#2f4b7c',dark:'#1e3357',acc:'pencil',glasses:true},
  rn:{skin:'#c68a5e',hair:'#2b1b12',style:'bob',scrub:'#1565c0',dark:'#0d47a1',acc:'steth'}};
const CM_RING=['#c9b48c','#8fbf9a','#86a8e8','#c08be0','#f2c75c'];
const CM_OUTFIT=['Day-one scrubs','ID lanyard','Signature gear','Scrub jacket','Gold star'];
function cmOutfit(id){const c=st.comm||{},lv=id==='rn'?3:COMM.level((c.bond||{})[id]||0),pick=(c.outfit||{})[id];return Math.min(lv,pick||lv);}
function cmPortrait(id,size,tier){const L=CM_LOOK[id];tier=tier||cmOutfit(id);const ring=CM_RING[tier-1],u='p'+id+tier+size;
  const staffArt=window.HY_ART&&window.HY_ART.staff&&window.HY_ART.staff[id];
  if(staffArt){return `<svg class="cm-por cm-por-gouache" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="c${u}"><circle cx="32" cy="32" r="29"/></clipPath></defs><circle cx="32" cy="32" r="31" fill="#FAF6EE" stroke="${ring}" stroke-width="2.6"/><image href="${staffArt}" x="2" y="2" width="60" height="60" clip-path="url(#c${u})" preserveAspectRatio="xMidYMin slice"/>${tier>=5?'<g fill="#f2c75c" stroke="#7a5216" stroke-width=".6"><path d="M53 7 l1.6 3.2 3.4.5-2.5 2.3.6 3.4-3.1-1.7-3.1 1.7.6-3.4-2.5-2.3 3.4-.5z"/></g>':''}</svg>`;}
  const hairBack={curly:'',bun:`<circle cx="32" cy="9" r="7" fill="${L.hair}"/>`,puffs:`<circle cx="15" cy="17" r="7" fill="${L.hair}"/><circle cx="49" cy="17" r="7" fill="${L.hair}"/>`,part:'',bob:`<path d="M15 26 q-2 16 6 20 h22 q8-4 6-20 z" fill="${L.hair}"/>`}[L.style];
  const hairTop={curly:`<path d="M17 25 q-1-12 15-13 q16 1 15 13 q-3-5-6-4 q-2-4-5-2 q-3-4-6-1 q-3-3-6 1 q-4-1-7 6z" fill="${L.hair}"/>${[20,25,31,37,43].map((x,k)=>`<circle cx="${x}" cy="${15+(k%2)*2}" r="4" fill="${L.hair}"/>`).join('')}`,
    bun:`<path d="M17 27 q0-15 15-15 q15 0 15 15 q-6-7-15-7 q-9 0-15 7z" fill="${L.hair}"/>`,
    puffs:`<path d="M17 26 q0-14 15-14 q15 0 15 14 q-7-6-15-6 q-8 0-15 6z" fill="${L.hair}"/>`,
    part:`<path d="M17 26 q0-15 16-14 q14 1 14 14 q-5-6-12-6 l-4 3 q-8-1-14 3z" fill="${L.hair}"/>`,
    bob:`<path d="M16 28 q0-16 16-16 q16 0 16 16 q-4-8-10-8 q-6 3-12 1 q-6 1-10 7z" fill="${L.hair}"/>`}[L.style];
  const acc=tier<3?'':{belt:`<rect x="14" y="56" width="36" height="4" rx="2" fill="#f2c75c" stroke="#7a5216" stroke-width=".8"/>`,flower:`<g transform="translate(44 16)"><circle r="2.4" cx="0" cy="-3" fill="#ffd1dc"/><circle r="2.4" cx="3" cy="0" fill="#ffd1dc"/><circle r="2.4" cx="0" cy="3" fill="#ffd1dc"/><circle r="2.4" cx="-3" cy="0" fill="#ffd1dc"/><circle r="1.6" fill="#f2c75c"/></g>`,
    penlight:`<rect x="38" y="47" width="2" height="9" rx="1" fill="#eee" stroke="#555" stroke-width=".5"/><rect x="41" y="47" width="2" height="9" rx="1" fill="#f2c75c"/>`,pencil:`<rect x="44" y="18" width="2.4" height="11" rx="1" transform="rotate(35 45 23)" fill="#f2c75c" stroke="#7a5216" stroke-width=".5"/>`,
    steth:`<path d="M24 45 q-2 10 8 12 q10-2 8-12" fill="none" stroke="#263238" stroke-width="1.8"/><circle cx="32" cy="57" r="2.4" fill="#90a4ae" stroke="#263238" stroke-width="1"/>`}[L.acc];
  const jacket=tier>=4?`<path d="M10 64 q1-14 12-18 l3 18z M54 64 q-1-14-12-18 l-3 18z" fill="${L.dark}"/>`:'';
  const lanyard=tier>=2?`<path d="M26 45 l7 10 l6-10" fill="none" stroke="${tier>=5?'#f2c75c':'#eceff1'}" stroke-width="1.4"/><rect x="30" y="54" width="7" height="8" rx="1" fill="#fff" stroke="#90a4ae" stroke-width=".6"/>${tier>=5?'<path d="M33.5 55.5 l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z" fill="#f2c75c"/>':''}`:'';
  const glasses=L.glasses?`<g fill="none" stroke="#263238" stroke-width="1.2"><circle cx="26" cy="30" r="3.6"/><circle cx="38" cy="30" r="3.6"/><path d="M29.6 30 h4.8"/></g>`:'';
  return `<svg class="cm-por" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="g${u}" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="${ring}"/></radialGradient><clipPath id="c${u}"><circle cx="32" cy="32" r="30"/></clipPath></defs>
  <circle cx="32" cy="32" r="31" fill="url(#g${u})" stroke="${ring}" stroke-width="2"/><g clip-path="url(#c${u})">${hairBack}
  <path d="M8 66 q2-20 24-21 q22 1 24 21z" fill="${L.scrub}"/><path d="M26 45 l6 8 6-8" fill="${L.skin}"/>${jacket}${lanyard}
  <rect x="28" y="38" width="8" height="8" fill="${L.skin}"/><circle cx="17" cy="30" r="3" fill="${L.skin}"/><circle cx="47" cy="30" r="3" fill="${L.skin}"/><circle cx="32" cy="28" r="15" fill="${L.skin}"/>
  ${hairTop}<ellipse cx="26" cy="30" rx="2" ry="2.6" fill="#1b1b1b"/><ellipse cx="38" cy="30" rx="2" ry="2.6" fill="#1b1b1b"/><circle cx="26.7" cy="29" r=".8" fill="#fff"/><circle cx="38.7" cy="29" r=".8" fill="#fff"/>
  <circle cx="22" cy="35" r="2.4" fill="#ff8a80" opacity=".45"/><circle cx="42" cy="35" r="2.4" fill="#ff8a80" opacity=".45"/><path d="M29 36 q3 3 6 0" fill="none" stroke="#5d2b1d" stroke-width="1.3" stroke-linecap="round"/>${glasses}${acc}</g>
  ${tier>=5?`<g fill="#f2c75c"><path d="M54 6 l1.4 3 3 .4-2.2 2 .6 3-2.8-1.6-2.8 1.6.6-3-2.2-2 3-.4z"/><circle cx="8" cy="12" r="1.4"/><circle cx="58" cy="50" r="1.2"/></g>`:''}</svg>`;}

// ---- v0.35 sound and haptics: tiny synthesized chimes (no audio files), with a mute switch ----
const SFX={ctx:null,on(){return !((st.comm||{}).mute);},
  ac(){try{if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;this.ctx=new A();}if(this.ctx.state==='suspended')this.ctx.resume();return this.ctx;}catch(e){return null;}},
  note(f,t,d,type,v){const c=this.ac();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.value=f;const t0=c.currentTime+t;g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(v||0.08,t0+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g).connect(c.destination);o.start(t0);o.stop(t0+d+0.05);},
  P:{send:[[523,0,.12,'triangle'],[659,.09,.16,'triangle']],back:[[784,0,.5],[988,.12,.5],[1319,.24,.7]],chest:[[659,0,.18,'triangle'],[784,.07,.18,'triangle'],[988,.14,.18,'triangle'],[1319,.21,.3,'triangle'],[1568,.3,.5]],
    level:[[523,0,.2,'square',.04],[659,.15,.2,'square',.04],[784,.3,.2,'square',.04],[1047,.45,.6,'square',.05]],good:[[659,0,.15],[880,.1,.3]],bad:[[330,0,.25,'sine',.06],[262,.18,.35,'sine',.06]],tap:[[1200,0,.04,'sine',.03]]},
  H:{send:20,back:[30,40,30],chest:40,level:[40,60,40,60,80],good:25,bad:80,tap:8},
  play(n){if(!this.on())return;(this.P[n]||[]).forEach(x=>this.note(x[0],x[1],x[2],x[3],x[4]));try{navigator.vibrate&&navigator.vibrate(this.H[n]||0);}catch(e){}}};
// ---- v0.35 station scene: an animated ward map. Staff walk to the room, work, and walk back. ----
const CM_ROOMS={};['1','2','3','4','5','6'].forEach((r,i)=>CM_ROOMS[r]={x:i*60,top:true});['7','8','9','10','11','12'].forEach((r,i)=>CM_ROOMS[r]={x:i*60,top:false});
function cmSpot(room,f){const R=CM_ROOMS[room],dx=R.x+30,door=R.top?92:140,inside=R.top?52:178,home={x:180,y:124};
  const lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});const D={x:dx,y:door},I={x:dx,y:inside};
  if(f>=1)return home;if(f<0.1)return lerp(home,D,f/0.1);if(f<0.2)return lerp(D,I,(f-0.1)/0.1);if(f<0.8)return I;if(f<0.9)return lerp(I,D,(f-0.8)/0.1);return lerp(D,home,(f-0.9)/0.1);}
function cmSceneSvg(c,B,now,day){const done=c.done[day]||{},onBoard={};B.forEach(b=>{onBoard[COMM.find(b.id).room]=b.id;});
  const bgArt=(window.HY_ART&&window.HY_ART.station)||'';
  const rooms=Object.keys(CM_ROOMS).map(r=>{const R=CM_ROOMS[r],cid=onBoard[r],p=cid&&COMM.find(cid),o=cid&&c.out[cid],d=cid&&done[cid];
    const y=R.top?10:148;
    const isBack=!!(o&&now>=o.back);
    const fill=!cid?'rgba(255,253,249,0.52)':d?'rgba(227,240,236,0.92)':isBack?'rgba(254,244,226,0.96)':o?'rgba(255,253,249,0.92)':'rgba(255,253,249,0.94)';
    const stroke=!cid?'rgba(45,106,94,0.22)':d?'#247A4B':isBack?'#C47A20':o?'#2D6A5E':'rgba(45,106,94,0.55)';
    const sw=isBack||o?'2':'1.4';
    const badge=d?'✓':isBack?'!':o?'…':cid?(p.icon||'•'):'';
    const g=`<rect x="${R.x}" y="${y}" width="60" height="72" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" filter="url(#cmcard)"/>`
      +`<rect x="${R.x+8}" y="${y+6}" width="44" height="15" rx="7.5" fill="${cid?'#1B473F':'rgba(31,38,36,0.34)'}"/>`
      +`<text x="${R.x+30}" y="${y+16.5}" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="8.5" font-weight="800" letter-spacing="0.2" text-anchor="middle" fill="#FFFDF9">Rm ${r}</text>`
      +(badge?`<text x="${R.x+30}" y="${y+46}" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="${d||isBack?21:19}" font-weight="800" text-anchor="middle" fill="${isBack?'#A45D0E':d?'#1A6B40':'#1F2624'}">${badge}</text>`:'')
      +(cid&&!d&&!o?`<rect x="${R.x+15}" y="${y+54}" width="30" height="13" rx="6.5" fill="#E3F0EC"/><text x="${R.x+30}" y="${y+63.5}" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="8" font-weight="800" text-anchor="middle" fill="#1B473F">${p.mins*COMM.SCALE}m</text>`:'');
    return cid?`<g class="cm-roomg" role="button" tabindex="0" data-act="cm-room" data-c="${cid}" aria-label="Room ${r}: ${esc(p.title)}${d?', done':o?(isBack?', back with a report':', staff working'):', open'}">${g}</g>`:`<g aria-hidden="true">${g}</g>`;}).join('');
  const walkers=[];COMM.STAFF.forEach((sx,i)=>{const k=Object.keys(c.out).find(id=>c.out[id].who.includes(sx.id));let pos={x:74+i*30,y:124},attr='';
    if(k){const o=c.out[k],room=COMM.find(k).room,f=Math.max(0,Math.min(1,(now-o.at)/Math.max(1,o.back-o.at))),off=o.who.indexOf(sx.id)*14;pos=cmSpot(room,f);pos={x:pos.x+off,y:pos.y};attr=` data-walk="${o.at}|${o.back}|${room}|${off}"`;}
    const back=k&&now>=c.out[k].back;
    walkers.push(`<g class="cm-walk${k?'':' idle'}"${attr} transform="translate(${pos.x} ${pos.y})"><g transform="translate(-13 -13)">${cmPortrait(sx.id,26).replace('<svg ','<svg x="0" y="0" ')}</g>${back?'<g class="cm-bang"><circle cx="11" cy="-13" r="7" fill="#C47A20" stroke="#FFFDF9" stroke-width="1.4"/><text x="11" y="-9.5" font-size="10" font-weight="800" text-anchor="middle" fill="#FFFDF9">!</text></g>':''}</g>`);});
  const rnOut=Object.keys(c.out).find(id=>c.out[id].who[0]==='rn');let me;
  if(rnOut){const o=c.out[rnOut],f=Math.max(0,Math.min(1,(now-o.at)/Math.max(1,o.back-o.at))),pos=cmSpot(COMM.find(rnOut).room,f);me=`<g class="cm-walk" data-walk="${o.at}|${o.back}|${COMM.find(rnOut).room}|0" transform="translate(${pos.x} ${pos.y})"><g transform="translate(-13 -13)">${cmPortrait('rn',26).replace('<svg ','<svg x="0" y="0" ')}</g></g>`;}
  else me=`<g class="cm-walk idle" transform="translate(236 124)"><g transform="translate(-13 -13)">${cmPortrait('rn',26).replace('<svg ','<svg x="0" y="0" ')}</g></g>`;
  return `<div class="cm-scene cm-scene-gouache"><svg viewBox="0 0 360 230" role="group" aria-label="Cozy Hospital Wing map: tap a lit room to open its commission"><defs><filter id="cmcard" x="-8%" y="-8%" width="116%" height="116%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#1F2624" flood-opacity="0.16"/></filter></defs>${bgArt?`<image href="${bgArt}" x="0" y="0" width="360" height="230" preserveAspectRatio="xMidYMid slice"/><rect width="360" height="230" fill="rgba(246,242,235,0.22)"/>`:`<rect width="360" height="230" fill="#EFE8DC"/>`}${rooms}<rect x="132" y="94" width="96" height="19" rx="9.5" fill="#1B473F" stroke="#FFFDF9" stroke-width="1.4"/><text x="180" y="106.5" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif" font-size="8.5" font-weight="800" letter-spacing="0.8" text-anchor="middle" fill="#FFFDF9">STATION DESK</text>${walkers.join('')}${me}</svg></div>`;}
function cmSceneTick(){const n=Date.now();document.querySelectorAll('.cm-walk[data-walk]').forEach(el=>{const [a0,b0,room,off]=el.dataset.walk.split('|');const f=Math.max(0,Math.min(1,(n-+a0)/Math.max(1,+b0-+a0)));const p=cmSpot(room,f);el.setAttribute('transform',`translate(${p.x+ +off} ${p.y})`);});}
function cmChest(){return `<svg class="cm-chest" width="96" height="72" viewBox="0 0 48 36" aria-hidden="true"><ellipse class="glow" cx="24" cy="18" rx="18" ry="10" fill="#fff1b8"/><rect x="6" y="18" width="36" height="16" rx="2" fill="#8d5a2b" stroke="#3a2716" stroke-width="1.2"/><rect x="6" y="24" width="36" height="3" fill="#e0b44c"/><rect x="21" y="22" width="6" height="7" rx="1" fill="#e0b44c" stroke="#7a5216" stroke-width=".8"/><g class="lid"><path d="M6 18 q0-10 18-10 q18 0 18 10z" fill="#a0692f" stroke="#3a2716" stroke-width="1.2"/><rect x="6" y="15" width="36" height="3" fill="#e0b44c"/></g></svg>`;}
function cmNow(){return Date.now();}
function cmFmt(ms){ms=Math.max(0,ms);const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),sx=Math.floor(ms%60000/1000);return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(sx).padStart(2,'0');}
function cmDur(min){min=Math.round(min);const h=Math.floor(min/60),m=min%60;return h?(h+' h'+(m?' '+m+' min':'')):m+' min';}
function cmClock(t){const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
function cmFaces(w,size){return w.map(x=>cmPortrait(x==='rn'?'rn':x,size)).join('');}
function cmNames(w){return w[0]==='rn'?'You':w.map(x=>COMM.staff(x).name).join(' and ');}
function cmTest(){return E.reviewState(st).on;}
function commPanel(){const c=(st.comm||{}),out=c.out||{},now=cmNow(),back=Object.keys(out).filter(k=>now>=out[k].back).length,away=Object.keys(out).length-back;
  return `<section class="cm-hall" style="margin-top:16px" aria-labelledby="cmp"><div class="row" style="align-items:center;gap:10px"><div style="display:flex">${['joel','rosa','maya','ken'].map((x,k)=>`<span style="margin-left:${k?-14:0}px">${cmPortrait(x,40)}</span>`).join('')}</div><div style="flex:1;min-width:150px"><h2 id="cmp" style="margin:0">Team commissions</h2><p class="small" style="margin:0">Send your team on today’s client tasks. Brief them well and they come back with finds, reports and a stronger bond.${back?` <strong>${back} back with a report.</strong>`:''}${away?` ${away} out.`:''}</p></div><button type="button" data-act="cm-open">${back?'See reports':'Open the board'}</button></div></section>`;}
function cmHearts(xp){const l=COMM.level(xp);return '♥'.repeat(l)+'♡'.repeat(5-l);}
function cmBarPct(xp){const l=COMM.level(xp),lo=COMM.LEVELS[l-1],hi=COMM.nextAt(xp);return hi==null?100:Math.round((xp-lo)/(hi-lo)*100);}
function cmRib(p){return p.pair?['party','Party']:p.judge?['trial','Trial']:['task','Task'];}
function cmTrail(o,now){const pct=Math.max(0,Math.min(1,(now-o.at)/Math.max(1,o.back-o.at)));return `<div class="cm-trail" aria-hidden="true"><span class="home">🏥</span><span class="door">🚪</span><span class="walker" data-trail="${o.at}|${o.back}" style="left:calc(${Math.round(pct*100)}% * .78 + 24px)">${cmFaces(o.who,30)}</span></div>`;}
function commView(){const S=COMM.ensure(st),c=S.comm,day=E.today(st),now=cmNow(),rk=COMM.rank(c),B=COMM.board(day,rk),done=c.done[day]||{};
  if(cmRes)return cmResult();
  if(cmOpen&&c.out[cmOpen])return cmReport(c);
  const nextR=COMM.RANKS[rk],rpct=nextR==null?100:Math.round((c.rankXp-COMM.RANKS[rk-1])/(nextR-COMM.RANKS[rk-1])*100);
  const ready=Object.keys(c.out).filter(k=>now>=c.out[k].back);
  const rets=ready.map(k=>{const o=c.out[k];return `<div class="cm-ret"><span style="display:flex">${cmFaces(o.who,44)}</span><div style="flex:1"><strong>${esc(cmNames(o.who))} ${o.who[0]==='rn'||o.who.length>1?'are':'is'} back!</strong><br><span class="small">${esc(COMM.find(k).title)}</span></div><button type="button" data-act="cm-report" data-c="${k}">Open report</button></div>`;}).join('');
  const team=COMM.STAFF.map(p=>{const ok=Object.keys(c.out).find(k=>c.out[k].who.includes(p.id)),xp=c.bond[p.id],tir=COMM.tired(c,day,p.id);const stt=ok?(now>=c.out[ok].back?'<span class="small"><strong>Back!</strong></span>':`<span class="small">Out · <span class="cm-time" data-back="${c.out[ok].back}">${cmFmt(c.out[ok].back-now)}</span></span>`):`<span class="small">${tir?'😮‍💨 Tired today':'Ready'}</span>`;
    return `<button type="button" class="cm-st${cmPeek===p.id?' sel':''}${ok?' out':''}" data-act="cm-peek" data-p="${p.id}" aria-pressed="${cmPeek===p.id}" aria-label="${esc(p.name)}, ${p.role}, bond ${COMM.level(xp)}"><span class="lv">Lv ${COMM.level(xp)}</span>${cmPortrait(p.id,72)}<span class="nm">${esc(p.name)}</span><span class="rl">${p.role}</span><span class="cm-hearts" aria-hidden="true">${cmHearts(xp)}</span><span class="cm-bar" aria-hidden="true"><i style="width:${cmBarPct(xp)}%"></i></span><span class="cm-likes">♥ ${esc(p.likes)}</span>${stt}</button>`;}).join('')+
    `<div class="cm-st" style="cursor:default">${cmPortrait('rn',72)}<span class="nm">You</span><span class="rl">RN</span><span class="small">Focus ${'●'.repeat(COMM.focusLeft(c,day))}${'○'.repeat(COMM.RN_FOCUS-COMM.focusLeft(c,day))}</span><span class="small">For work only you can do.</span></div>`;
  const peek=cmPeek?(()=>{const p=COMM.staff(cmPeek),l=COMM.level(c.bond[p.id]),cur=cmOutfit(p.id);return `<div class="cm-peek"><div class="row" style="gap:10px;align-items:center">${cmPortrait(p.id,88)}<div style="flex:1;min-width:160px"><p style="margin:0"><strong>${esc(p.name)}</strong> · ${esc(p.line)}</p><p class="small" style="margin:4px 0 0"><strong>Outfit:</strong> ${esc(CM_OUTFIT[cur-1])}</p></div></div>
    <div class="cm-outfit" role="group" aria-label="Outfits">${CM_OUTFIT.map((n,k)=>k<l?`<button type="button" class="${cur===k+1?'on':'alt'}" data-act="cm-outfit" data-p="${p.id}" data-t="${k+1}" aria-pressed="${cur===k+1}" aria-label="${esc(n)}" title="${esc(n)}">${cmPortrait(p.id,40,k+1)}</button>`:`<span class="small muted" title="${esc(n)}" style="align-self:center">🔒 Bond ${k+1}</span>`).join('')}</div>
    <p class="small" style="margin:6px 0"><strong>Can do (${p.role}):</strong> ${esc(COMM.CAN[p.role])}</p><p class="small" style="margin:0 0 6px"><strong>Likes:</strong> ${esc(p.likes)} tasks (faster, better finds) · <strong>Quirk:</strong> ${esc(p.quirk)}</p><p class="small muted" style="margin:0">Trust grows, scope doesn’t: a higher bond brings outfits, stories and better finds, never tasks outside the rules. Anyone sent out more than twice in a day gets tired: slower, and no rare finds.</p><ul class="small" style="margin:6px 0 0">${p.story.map((t,i)=>l>=i+2?`<li>${esc(t)}</li>`:`<li class="muted">🔒 Story at bond ${i+2}</li>`).join('')}</ul></div>`;})():'';
  const jobs=B.map(b=>{const p=COMM.find(b.id),o=c.out[b.id],d=done[b.id],rb=cmRib(p);const w=o?cmNames(o.who):d?cmNames(d.who):'';
    const loot=p.items.map(i=>`<span class="${i.rare?'r':''}" title="${c.items[i.id]?esc(i.name):i.rare?'Rare find':'Unknown find'}">${(c.items[i.id]?i.icon:'❔')}</span>`).join('');
    const meta=`<span>⏱ ${cmDur(p.mins*COMM.SCALE)}</span>${p.pair?'<span>👥 two people</span>':''}`;
    const state=d?`<span class="small">✓ Done by ${esc(w)}</span>`:o?`<span class="small">${esc(w)} · ${now>=o.back?'<strong>back</strong>':`<span class="cm-time" data-back="${o.back}">${cmFmt(o.back-now)}</span> left`}</span>`:'';
    const outCtl=o&&now<o.back?`${cmTrail(o,now)}<div class="cm-out">${o.who[0]!=='rn'?(o.radio?`<span class="small muted">📻 radioed</span>`:`<button type="button" class="link" data-act="cm-radio" data-c="${b.id}">📻 Radio a trigger</button>`):''}<button type="button" class="link" data-act="cm-cal" data-c="${b.id}">📅 Remind me</button>${cmTest()?`<button type="button" class="link" data-act="cm-hurry" data-c="${b.id}">Hurry back (review mode)</button>`:''}</div>${cmRadio===b.id?cmRadioSheet(p,rk):''}`:'';
    return `<div id="cmj-${b.id}"><button type="button" class="cm-job${d?' done':''}${o?' away':''}" data-act="cm-job" data-c="${b.id}" ${d?'disabled':''}><span class="cm-rib ${rb[0]}">${rb[1]}</span><span class="ic" aria-hidden="true">${p.icon}</span><span><span class="tt">${esc(p.title)}</span><br><span class="small">${esc(p.client)}</span><span class="cm-meta">${meta}</span>${state?'<br>'+state:''}<span class="cm-loot" aria-label="Possible finds">${loot}</span></span></button>${outCtl}${cmSel===b.id&&!o&&!d?cmSheet(c,p,day,rk):''}</div>`;}).join('');
  const have=COMM.allItems().filter(i=>c.items[i.id]).length,all=COMM.allItems().length;
  const kits=COMM.RECIPES.map(R=>{const can=COMM.canCraft(c,R.id);return `<div class="cm-item${c.kits[R.id]?' rare':''}"><span class="big" aria-hidden="true">${R.icon}</span><b>${esc(R.name)}${c.kits[R.id]?' ×'+c.kits[R.id]:''}</b>${c.kits[R.id]?esc(R.fact):''}<div class="small" style="margin:4px 0">${R.needs.map(n=>{const it=COMM.item(n);return `${(c.items[n]||0)>0?it.icon:'❔'} ${esc(it.name)}`;}).join(' + ')}</div><button type="button" class="${can?'':'alt'}" data-act="cm-craft" data-k="${R.id}" ${can?'':'disabled'}>Craft</button></div>`;}).join('');
  return `<section class="cm-hall" aria-labelledby="cmh"><div class="pl-top"><h2 id="cmh" style="margin:0;flex:1"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:7px" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="2.5"/><path d="M9 2.5h6v3H9z"/><path d="M8 11h8M8 15h5"/></svg>Station board</h2><button type="button" class="alt" data-act="cm-mute" aria-pressed="${!!c.mute}" aria-label="${c.mute?'Sound and vibration off':'Sound and vibration on'}">${c.mute?'🔇':'🔊'}</button>${view==='today'?'':'<button type="button" class="alt" data-act="cm-exit">Leave</button>'}</div>
  <p class="small" style="margin:0"><strong>${esc(COMM.RANK_NAMES[rk-1])}</strong></p><div class="cm-rankbar" aria-label="Board rank progress ${rpct}%"><i style="width:${rpct}%"></i></div>
  <p class="small muted" style="margin:0 0 6px">Pick a task, choose who goes, and tell them what to report. They only report what you ask for. Quick 2–4 minute micro-shifts: dispatch a scenario, review a card or two, and collect the report right away.</p>${cmMsg?`<p class="cm-ret" style="display:block" role="status">${esc(cmMsg)}</p>`:''}${rets}${cmSceneSvg(c,B,now,day)}
  <h3 style="margin:10px 0 0">Your team</h3><div class="cm-team">${team}</div>${peek}
  <h3 style="margin:14px 0 0">Today’s commissions</h3><div class="cm-board">${jobs}</div>
  <details style="margin-top:10px"><summary><strong>Satchel</strong> <span class="small muted">${have} of ${all} finds</span></summary><div class="cm-items">${COMM.allItems().map(i=>c.items[i.id]?`<div class="cm-item${i.rare?' rare':''}"><span class="big" aria-hidden="true">${i.icon}</span><b>${esc(i.name)}${c.items[i.id]>1?' ×'+c.items[i.id]:''}</b>${esc(i.fact)}</div>`:`<div class="cm-item lock${i.rare?' rare':''}"><span class="big" aria-hidden="true">❔</span><b>${i.rare?'Rare find':'Not found yet'}</b></div>`).join('')}</div>
  <h3 style="margin:10px 0 0">Kits</h3><p class="small muted" style="margin:0">Combine finds into kits. Bring a kit into the Cardiac Mire for a 🛡 shield.</p><div class="cm-items">${kits}</div></details>
  <p class="small muted" style="margin-top:10px">${esc(COMM.SOURCES)}. Study Preview · Author Review Pending (no external RN sign-off).</p></section>`;}
function cmSheet(c,p,day,rk){const who=cmWho;const opts=COMM.STAFF.map(x=>{const b=COMM.busy(c,x.id),on=who.includes(x.id);return `<button type="button" class="${on?'on':'alt'}" data-act="cm-who" data-w="${x.id}" ${b?'disabled':''} aria-pressed="${on}">${cmPortrait(x.id,32)} ${esc(x.name)} <span class="small">${x.role}${COMM.tired(c,day,x.id)?' · tired':''}</span>${b?' (out)':''}</button>`;}).join('')+(p.pair?'':`<button type="button" class="${who[0]==='rn'?'on':'alt'}" data-act="cm-who" data-w="rn" ${COMM.focusLeft(c,day)<=0?'disabled':''} aria-pressed="${who[0]==='rn'}">${cmPortrait('rn',32)} You <span class="small">RN</span></button>`);
  const roles=[...new Set(who.map(w=>w==='rn'?'RN':COMM.staff(w).role))];
  const chips=who.length&&who[0]!=='rn'&&(p.chips||[]).length?`<p class="small" style="margin:10px 0 4px"><strong>Handoff note:</strong> “Tell me right away if…” <span class="muted">(up to 2)</span></p><div class="row" style="gap:6px;flex-wrap:wrap">${COMM.chipsFor(p,rk).map(ch=>{const on=cmBrief.includes(ch.id);return `<button type="button" class="${on?'on':'alt'}" data-act="cm-chip" data-g="${ch.id}" aria-pressed="${on}">⚡ ${esc(ch.text)}</button>`;}).join('')}</div>`:'';
  return `<div class="cm-sheet" role="group" aria-label="Send someone"><p class="small" style="margin:0 0 6px"><strong>${p.pair?'Who goes? Pick two.':'Who goes?'}</strong></p><div class="cm-who">${opts}</div>${roles.map(r=>`<p class="small muted" style="margin:6px 0 0">${r}: ${esc(COMM.CAN[r])}</p>`).join('')}${chips}<p class="pl-err" role="alert">${esc(cmErr)}</p><div class="row" style="gap:8px;margin-top:8px"><button type="button" data-act="cm-send" ${who.length?'':'disabled'} style="flex:1">${who[0]==='rn'?'Go yourself':'Send'}</button><button type="button" class="alt" data-act="cm-cancel">Cancel</button></div></div>`;}
function cmRadioSheet(p,rk){return `<div class="cm-sheet" role="group" aria-label="Radio a trigger"><p class="small" style="margin:0 0 6px"><strong>📻 One radio call:</strong> “Also, tell me right away if…”</p><div class="row" style="gap:6px;flex-wrap:wrap">${COMM.chipsFor(p,rk).map(ch=>`<button type="button" class="alt" data-act="cm-radio-send" data-g="${ch.id}">⚡ ${esc(ch.text)}</button>`).join('')}</div><p class="small" style="margin:6px 0 0"><button type="button" class="link" data-act="cm-radio-cancel">Never mind</button></p></div>`;}
function cmReport(c){const r=COMM.report(c,cmOpen),o=c.out[cmOpen],p=COMM.find(cmOpen);
  const brief=o.brief.map(g=>(COMM.chipsFor(p,3).find(x=>x.id===g)||{}).text).filter(Boolean);
  const belt=r.kind==='trigger'?`<p style="margin:14px 0 6px"><strong>Your move.</strong> <span class="small muted">Tap up to 3 actions in the order you’d do them.</span></p><div class="cm-belt">${COMM.VERBS.map(v=>{const i=cmVerbs.indexOf(v.id);return `<button type="button" class="cm-skill${i>=0?' on':''}" data-act="cm-verb" data-v="${v.id}" aria-pressed="${i>=0}"><span class="vi" aria-hidden="true">${v.icon}</span>${esc(v.name)}${i>=0?` <span class="vn">${i+1}</span>`:''}</button>`;}).join('')}</div><button type="button" data-act="cm-do" ${cmVerbs.length?'':'disabled'} style="width:100%;margin-top:10px">Do it${cmVerbs.length?': '+cmVerbs.map(v=>COMM.VERBS.find(x=>x.id===v).name).join(' → '):''}</button>`:`<button type="button" data-act="cm-do" style="margin-top:8px">Open the satchel</button>`;
  return `<section class="cm-hall" aria-labelledby="cmr"><h2 id="cmr" style="margin:0">${esc(p.title)}</h2><div class="cm-rep"><div class="row" style="gap:10px;align-items:center"><span style="display:flex">${cmFaces(o.who,64)}</span><div><strong style="font-family:Georgia,serif;font-size:1.1rem">${esc(cmNames(o.who))}</strong><br><span class="small muted">${brief.length?'Your note: tell me if '+brief.map(esc).join('; '):o.who[0]==='rn'?'You went yourself.':'You gave no handoff note.'}</span></div></div>
  <ol class="cm-tl">${r.lines.map(l=>`<li><span class="small muted">${cmClock(l.at)}</span> ${esc(l.text)}</li>`).join('')}</ol>${belt}</div><p class="small"><button type="button" class="link" data-act="cm-back">Back to the board</button></p></section>`;}
function cmResult(){const {res,report:r}=cmRes,c=st.comm,p=COMM.find(res.cid),D=res.dispatch,V=id=>COMM.VERBS.find(x=>x.id===id);
  const sent=res.who[0]==='rn'?'You (RN)':res.who.map(w=>COMM.staff(w).name+' ('+COMM.staff(w).role+')').join(' and ');
  const dHead={best:'✔ Right person.',ok:'◐ Safe, but more than the task needed.',rnTeam:'↺ Your team could have done this.',wrong:'✖ Not the right person for this.'}[D.verdict];
  const dMore=D.verdict==='ok'?` Sending the ${D.best} keeps ${res.who.map(w=>COMM.staff(w).role).includes('LPN')?'your LPN free for medications and data collection':'more qualified staff free'}.`:D.verdict==='rnTeam'?' Save your RN focus for assessment, first teaching and anyone unstable.':'';
  const row=(ic,title,body)=>`<div class="cm-why"><span class="ic" aria-hidden="true">${ic}</span><div><p class="small muted" style="margin:0">${title}</p><p style="margin:2px 0 0">${body}</p></div></div>`;
  const names={AP:'Joel or Rosa',LPN:'Maya or Ken',RN:'You'},bestLbl=D.best==='RN'?'You (RN)':(p.pair?`Two ${D.best}s (${D.best==='AP'?'Joel and Rosa':'Maya and Ken'})`:`An ${D.best} (${names[D.best]})`);
  const right=D.verdict==='best'?'':`<br><strong>Right staff: ${esc(bestLbl)}.</strong>`;
  let rows=row('👤','Who you sent: '+esc(sent),`<strong>${dHead}</strong>${right} ${esc(D.text)}${esc(dMore)}`+(r.kind==='bounce'?` <br><span class="small">Why ${esc(sent)} couldn’t: ${esc(r.why)}</span>`:'')+qaFoot('comm',p.id));
  if(r.kind==='unsafe')rows+=row('📉','What happened',`<strong>The walk went wrong.</strong> ${esc(r.why)}`);
  if(res.ask&&r.kind!=='bounce'&&res.who[0]!=='rn'){const okAsk=res.asked;rows+=row('⚡','What you asked them to report',okAsk?`<strong>✔ You asked for the one that mattered:</strong> “${esc(res.ask)}.”${res.caught?' Your radio call reached them in time.':''}`:`<strong>✖ The trigger that mattered:</strong> “${esc(res.ask)}.” ${r.kind==='missed'?'Nobody asked, so it waited until they were done.':'Nothing happened this time, but it’s the one to include every time.'}`);}
  if(r.kind==='trigger'){const g=res.grade;rows+=row('🩺','What you did: '+res.verbs.map(v=>V(v).name).join(' → '),(g.grade==='good'?'<strong>✔ Safe and complete.</strong> ':g.grade==='partial'?`<strong>◐ Safe, but not finished.</strong> Still needed: ${g.missing.map(v=>V(v).name).join(', ')}. `:`<strong>✖ That risks the client.</strong> ${g.bad.length?g.bad.map(v=>V(v).name).join(', ')+' delays what they need. ':''}`)+esc(res.why)+(g.tip?`<br><span class="small">Tip: ${esc(g.tip)}</span>`:''));}
  else if(r.kind==='missed')rows+=row('🩺','Why it matters',esc(res.why));
  else if(r.kind==='rn'&&p.rnText)rows+=row('🩺','What you did',esc(p.rnText));
  const play=r.kind==='trigger'?`<ol class="cm-tl">${res.verbs.map(v=>`<li>${V(v).icon} ${esc(V(v).did)}</li>`).join('')}</ol>`:'';
  const rv=RQ&&RQ.commVerdict(res),verdict=`${play}<h3 class="cm-rh">Rationale</h3>${rows}${rv&&!rv.ok?RQ_BACK:''}`;
  const loot=res.loot.map(id=>{const i=COMM.item(id);return `<div class="cm-item new${i.rare?' rare':''}"><span class="big" aria-hidden="true">${i.icon}</span><b>${esc(i.name)}${res.fresh.includes(id)?' · NEW':''}</b>${esc(i.fact)}</div>`;}).join('');
  const bonds=res.who[0]==='rn'?'':res.who.map(w=>{const x=COMM.staff(w);return `<div class="row" style="gap:8px;align-items:center;margin:6px 0">${cmPortrait(w,44)}<p style="margin:0;flex:1"><strong>${esc(x.name)}</strong> bond +${res.xp}${res.likes&&res.xp&&x.likes===p.kind?' (likes this kind of task)':''}${res.tired.includes(w)?' · was tired, so no rare finds':''}<br><span class="cm-hearts">${cmHearts(c.bond[w])}</span></p></div>`;}).join('');
  const ups=res.levelUps.map(u=>`<div class="cm-ret">${cmPortrait(u.who,56)}<p style="margin:0"><strong>${esc(COMM.staff(u.who).name)}: bond ${u.level}!</strong> New outfit: ${esc(CM_OUTFIT[u.level-1])}. ${esc(COMM.staff(u.who).story[u.level-2]||'')}</p></div>`).join('');
  return `<section class="cm-hall" aria-labelledby="cmx"><h2 id="cmx" style="margin:0">${esc(p.title)}</h2><div class="cm-rep">${verdict}</div>
  ${loot?`${cmChest()}<h3 style="margin:4px 0 0;text-align:center">Brought back</h3><div class="cm-items">${loot}</div>${res.pairBonus?'<p class="small">👥 Good pairing: an extra find.</p>':''}`:'<p class="small muted">Nothing brought back.</p>'}${bonds}${ups}
  ${res.rankedUp?`<p class="cm-ret" style="display:block"><strong>🏅 Board rank up!</strong> ${esc(COMM.RANK_NAMES[res.rank-1])}. New kinds of commissions are on tomorrow’s board.</p>`:''}
  <button type="button" data-act="cm-done">Back to the board</button></section>`;}
function cmTickStart(){if(cmTimer)return;cmTimer=setInterval(()=>{if(view!=='comm'&&view!=='today'){clearInterval(cmTimer);cmTimer=null;return;}let flip=false;const n=Date.now();document.querySelectorAll('[data-back]').forEach(el=>{const ms=+el.dataset.back-n;if(ms<=0)flip=true;else el.textContent=cmFmt(ms);});document.querySelectorAll('[data-trail]').forEach(el=>{const [a0,b0]=el.dataset.trail.split('|').map(Number);const pct=Math.max(0,Math.min(1,(n-a0)/Math.max(1,b0-a0)));el.style.left=`calc(${Math.round(pct*100)}% * .78 + 24px)`;});cmSceneTick();if(flip){SFX.play('back');}if(flip&&(view==='today'||(!cmSel&&!cmOpen&&!cmRes&&!cmRadio)))render(false);},1000);}



/* ---------- QA / Reports ---------- */
let rpK=null,rpSaved=false;
const RP_REASONS=[['fact','A fact is wrong'],['key','The answer key is wrong'],['two','More than one answer could be right'],['unclear','The wording is unclear'],['typo','Typo'],['other','Something else']];
function draftBadge(kind,id){return window.RELEASE&&RELEASE.clinicalDraft&&RELEASE.clinicalDraft(kind,id)?`<p class="draftb" role="note"><span aria-hidden="true">✎</span> Study Preview · Author Review Pending — checked against cited open sources (no external RN sign-off)</p>`:'';}
function rpBtn(kind,id){return `<button type="button" class="link rpbtn" data-act="rp-open" data-k="${esc(kind+':'+id)}">Report a problem</button>`;}
function qaFoot(kind,id){return draftBadge(kind,id)+rpBtn(kind,id);}
function rpLabel(k){const i=k.indexOf(':'),kind=k.slice(0,i),id=k.slice(i+1);if(kind==='card'){const c=card(id);return c?c.front:id;}if(kind==='comm'){const p=COMM.find(id);return p?p.title:id;}if(kind==='item'||kind==='feed'){const it=(ALLI().find(x=>x.id===id));return it?it.stem:id;}return id;}
function rpSheet(){if(rpSaved)return `<div class="rpsheet" role="dialog" aria-modal="true" aria-labelledby="rph"><h2 id="rph">Thanks, it’s logged</h2><p class="small">It’s saved on this device with the content version. Reviewers see it under Reported problems.</p><div class="row"><button type="button" data-act="rp-cancel">Close</button></div></div>`;
  return `<div class="rpsheet" role="dialog" aria-modal="true" aria-labelledby="rph"><h2 id="rph">Report a problem</h2><p class="small muted" style="margin:0 0 8px">${esc(rpLabel(rpK)).slice(0,140)}</p>
  <fieldset><legend class="small">What’s wrong?</legend>${RP_REASONS.map(([v,l],i)=>`<label class="rpopt"><input type="radio" name="rpr" value="${v}"${i===0?' checked':''}> ${esc(l)}</label>`).join('')}</fieldset>
  <label class="small" for="rpn">Details (optional)</label><textarea id="rpn" maxlength="500" rows="3" placeholder="What did you expect, and where did you check it?"></textarea>
  <div class="row"><button type="button" data-act="rp-save">Save report</button><button type="button" class="alt" data-act="rp-cancel">Cancel</button></div></div>`;}
function rpCsv(L){const q=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"';return ['when,content,what,reason,details,version,status'].concat(L.map(r=>[r.at,r.k,rpLabel(r.k),(RP_REASONS.find(x=>x[0]===r.reason)||['',''])[1],r.note,r.v,r.status].map(q).join(','))).join('\n');}
function reportsPanel(){const L=st.reports||[];return `<section class="panel"><h2>Reported problems (${L.length})</h2>${L.length?`<ul class="rplist">${L.slice().reverse().map(r=>`<li><b>${esc((RP_REASONS.find(x=>x[0]===r.reason)||['',''])[1])}</b> · ${esc(r.k)} · ${esc(r.at.slice(0,16).replace('T',' '))}<br><span class="small">${esc(rpLabel(r.k)).slice(0,120)}</span>${r.note?`<br><span class="small muted">“${esc(r.note)}”</span>`:''}</li>`).join('')}</ul><div class="row"><button type="button" data-act="rp-dl">Download as CSV</button><button type="button" class="alt" data-act="rp-clear">Clear all</button></div><p class="small muted" id="rpmsg" role="status"></p>`:'<p class="small muted">Nothing reported yet. Every question, card and gear card has a “Report a problem” link.</p>'}</section>`;}
async function saveFile(name,text,type){const blob=new Blob([text],{type});
  /* iPhone: the Share sheet (Save to Files) is the reliable way out; it has to start before any await. */
  if(window.OFFLINE&&OFFLINE.useShare()&&typeof File!=='undefined'){let f;try{f=new File([blob],name,{type});}catch(e){f=null;}if(f&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return 'saved';}catch(e){if(e&&e.name==='AbortError')return 'declined';}}}
  try{const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(dl){await dl.save({filename:name,data:blob});return 'saved';}}catch(e){if(e&&/declin|cancel|denied/i.test(String(e.code||e.message||'')))return 'declined';}
  try{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);return 'saved';}catch(e){return 'failed';}}



/* ---------- 3-Tab Shell & Subnavigation ---------- */
const NAV_ICONS = {
  hyfeed: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h6"/></svg>',
  recall: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="10" cy="10" r="2"/></svg>',
  wall: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
  blindspots: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>',
  binder: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  files: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  skills: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M12 7.5V12m0 0-4.5 4M12 12l4.5 4"/></svg>',
  comm: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="2.5"/><path d="M9 2.5h6v3H9zM8 11h8M8 15h5"/></svg>',
  exam: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
  more: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  hooks: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3v9a4 4 0 0 1-8 0v-1"/><path d="M14 3h3"/><path d="M6 11l-2 2"/></svg>',
  space: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21h6M12 17v4M7 9a5 5 0 0 1 10 0c0 3-2 4-2 8H9c0-4-2-5-2-8z"/></svg>',
  settings: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
  nurse: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v4a4 4 0 0 1-8 0z"/><path d="M5 21a7 7 0 0 1 14 0"/><path d="M12 15v4M10 17h4"/></svg>',
  blueprint: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z"/><path d="M9 3v15M15 6v15"/></svg>',
  guide: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>'
};
const NAVSUB = {
  recall: [['hyfeed','V2 Visual Cards'], ['recall','Pearls'], ['wall','Memory Wall'], ['blindspots','Recall Queue'], ['binder','Binder']],
  ward: [['ready','Readiness Board'], ['nurse','Your nurse'], ['week','Shift Report'], ['files','Case Files (' + (window.CASES ? window.CASES.length : 50) + ')'], ['skills','Skill Trees'], ['comm','Station Board']],
  exam: [['exam','Charge nurse check'], ['guide','Field Guide'], ['blueprint','2026 Blueprint']],
  more: [['more','Plan'], ['space','Study Space'], ['hooks','My hooks'], ['settings','Backup & Settings']]
};
function subnav() {
  const g = ['hyfeed','recall','pearlbook','pearls','wall','blindspots','binder'].includes(view) ? 'recall'
    : ['ready','nurse','week','bay','bundle','files','skills','comm'].includes(view) ? 'ward'
    : ['exam','sprint','blueprint','trial','guide','kingdom','cond','twin'].includes(view) ? 'exam'
    : ['more','space','hooks','settings'].includes(view) ? 'more' : null;
  if (!g || view === 'pearls' || view === 'sprint') return '';
  const active = view === 'pearlbook' ? 'recall' : view === 'bay' || view === 'bundle' ? 'ready' : ['kingdom','cond','twin'].includes(view) ? 'guide' : view;
  return `<nav class="subnav" aria-label="Section">${NAVSUB[g].map(x => `<button type="button" class="${active === x[0] ? 'on' : 'alt'}" data-nav="${x[0]}" aria-current="${active === x[0] ? 'page' : 'false'}">${NAV_ICONS[x[0]] || ''}${x[1]}</button>`).join('')}</nav>`;
}

function render(focus) {
  LEARNER = true;
  if (st.review && (st.review.on || st.review.useApproved)) {
    st.review.on = false;
    st.review.useApproved = false;
  }
  if (view === 'review' || view === 'conn') view = 'today';
  // Leaving a finished sprint's results closes it; an unfinished one stays saved.
  if (view !== 'sprint' && sprintRun && sprintRun.done) { sprintRun = null; st = withSprint(st, null); if (ls) E.save(ls, st); }
  const cur = view === 'review' ? 'review'
    : ['hyfeed','recall','pearlbook','pearls','wall','blindspots','rq','binder'].includes(view) ? 'hyfeed'
    : ['ready','nurse','week','bay','bundle','files','file','skills','comm'].includes(view) || (view === 'sprint' && sprintRun && sprintRun.train) ? 'files'
    : ['exam','sprint','blueprint','trial','guide','kingdom','cond','twin'].includes(view) ? 'exam'
    : ['more','space','hooks','settings'].includes(view) ? 'more'
    : 'today';
  document.querySelectorAll('header [data-nav]').forEach(b => {
    if (b.dataset.nav === cur) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  const tb = document.getElementById('topbanner');
  const liveN = (window.CASES || []).filter(cs => E.caseStatus(st, cs).approved).length;
  if (tb) {
    const context = view === 'review'
      ? 'Reviewer mode. You are checking <b>draft clinical cases</b>; nothing here counts as study.'
      : view === 'sprint' || view === 'exam'
        ? 'Exam-condition practice uses live items with zero hints and delayed end-of-set feedback. Scores reflect practice sets, never an NCLEX pass prediction.'
        : view === 'file' && st.play && /^or-/.test(st.play.caseId)
          ? 'Orientation. Exam facts come from NCSBN’s April 2026 Candidate Bulletin and the 2026 RN test plan.'
          : E.reviewState(st).useApproved && liveN
            ? `Rounds use <b>${liveN} case${liveN > 1 ? 's' : ''} you approved</b>; strategy cards are real tactics.`
            : view === 'today' ? 'Confirm facts against the cited sources.'
              : 'Clinical content is checked against cited open sources for personal study. Confirm facts against the cited sources before relying on them.';
    const notice = '<b>Study Preview · Author Review Pending</b> (no external RN sign-off). ';
    tb.innerHTML = (view === 'review' ? '' : notice) + context;
  }
  if (view === 'today' || view === 'recall' || view === 'pearls') plRefresh();
  let html = '';
  if (view === 'conn') html = connView();
  else if (view === 'hyfeed' || view === 'hy') html = window.HY_V054 ? HY_V054.renderPearlFeedV2(st) : '';
  else if (view === 'recall' || view === 'pearlbook') html = `<h1>Pearls &amp; Atlas</h1>${pearlPanel()}${pearlAtlas() || '<p class="muted">No pearls kept yet. Open your satchel above.</p>'}${pearlStaged()}`;
  else if (view === 'pearls') html = pearlsView();
  else if (view === 'wall') html = wall();
  else if (view === 'blindspots') html = rqPage();
  else if (view === 'rq') html = rqView();
  else if (view === 'binder') html = binder();
  else if (view === 'exam') html = examHubView();
  else if (view === 'sprint') html = sprintView();
  else if (view === 'blueprint') html = blueprintView();
  else if (view === 'guide') html = gdIndex();
  else if (view === 'kingdom') html = gdKingdom();
  else if (view === 'cond') html = gdCond();
  else if (view === 'twin') html = gdTwin();
  else if (view === 'comm') html = commView();
  else if (view === 'skills') html = skillsView();
  else if (view === 'ready') html = readyView();
  else if (view === 'nurse') html = nrView();
  else if (view === 'week') html = weekView();
  else if (view === 'bay') html = bnBayView();
  else if (view === 'bundle') html = bnBundleView();
  else if (view === 'more') html = planView();
  else if (view === 'space') html = spaceView();
  else if (view === 'hooks') html = hooksView();
  else if (view === 'pocket') html = pocketView();
  else if (view === 'hook') html = hookView();
  else if (view === 'settings') html = settingsView();
  else if (view === 'trial') html = trialView();
  else if (view === 'file' && st.play) html = fileplay();
  else if (view === 'files' || view === 'file') html = filesBoard();
  else if (view === 'review') html = review();
  else if (view === 'shift' && st.shift) html = shift();
  else html = today();

  app.innerHTML = subnav() + html;
  if (view === 'today' && !st.shift && typeof cmTickStart === 'function') cmTickStart();
  if (rpK) app.insertAdjacentHTML('beforeend', rpSheet());
  else if (chestOpen && RD) { app.insertAdjacentHTML('beforeend', rdChestSheet()); const ch = document.getElementById('chh'); if (ch) ch.focus({ preventScroll: true }); focus = false; }
  else if (frameUp && RD && !(view === 'sprint' && sprintRun && !sprintRun.done)) { app.insertAdjacentHTML('beforeend', frameSheet()); const fh = document.getElementById('fuh'); if (fh) fh.focus({ preventScroll: true }); focus = false; }
  else if (bundleUp.length && BN && RD && !(view === 'sprint' && sprintRun && !sprintRun.done)) { const h = bnSheet(); if (h) { app.insertAdjacentHTML('beforeend', h); const bh = document.getElementById('bnh'); if (bh) bh.focus({ preventScroll: true }); focus = false; } }
  else if (levelUp && NR && RD && !(view === 'sprint' && sprintRun && !sprintRun.done)) { app.insertAdjacentHTML('beforeend', nrLevelSheet()); const lh = document.getElementById('nrh'); if (lh) lh.focus({ preventScroll: true }); focus = false; }
  if (focus) {
    const h = app.querySelector('h1');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: false }); }
  }
  if (tour == null && !st.onboard.done && view === 'today' && !st.shift) tour = 0;
  if (tour != null) drawTour();
}

/* ---------- Pilot Open Logger & Data Safety Hub ---------- */
function pilotOpenBar() {
  if (!SP || pilotBannerDismissed) return '';
  const today = E.today(st);
  const logs = st.pilotLog || [];
  const todayEntry = logs.slice().reverse().find(x => x.day === today);
  if (todayEntry) {
    const lbl = todayEntry.kind === 'voluntary' ? 'Voluntary study' : 'Review / testing';
    return `<div class="pilot-bar" role="region" aria-label="Session tag"><span class="small">Today’s open logged as <b>${esc(lbl)}</b>.</span><div class="row" style="gap:6px"><button type="button" class="alt pill-btn" data-act="pilot-log" data-kind="${todayEntry.kind === 'voluntary' ? 'review' : 'voluntary'}">Switch to ${todayEntry.kind === 'voluntary' ? 'Review / testing' : 'Voluntary study'}</button></div></div>`;
  }
  return `<div class="pilot-bar" role="region" aria-label="Tag this open"><span class="small"><b>Pilot check:</b> Is this a voluntary study open, or review/testing?</span><div class="row" style="gap:6px"><button type="button" class="pill-btn" data-act="pilot-log" data-kind="voluntary">Voluntary study</button><button type="button" class="alt pill-btn" data-act="pilot-log" data-kind="review">Review / testing</button></div></div>`;
}

function pilotTelemetryPanel() {
  if (!SP) return '';
  const s = SP.pilotSummary(st);
  return `<section class="panel" style="margin:8px 0" aria-labelledby="ptel"><h2 id="ptel" style="margin:0 0 6px">Pilot telemetry (Reviewer)</h2>
  <p class="small" style="margin:0 0 4px">Voluntary study opens: <b>${s.voluntaryOpens}</b> (${s.voluntaryDays} distinct day${s.voluntaryDays === 1 ? '' : 's'}) · Review / testing opens: <b>${s.reviewOpens}</b> · Mode switches: <b>${s.modeSwitches}</b></p>
  <p class="small muted" style="margin:0">Review/testing opens are kept separate so builder checks never inflate voluntary-return counts.</p></section>`;
}

function backupReminderBanner() {
  if (!BK) return '';
  const rem = BK.reminderStatus(st, E.today(st));
  if (!rem.due) return '';
  const msg = rem.daysSince == null
    ? 'You haven’t backed up yet. Clearing your browser would erase your progress.'
    : `It’s been ${rem.daysSince} days since your last backup.`;
  return `<div class="backup-banner" role="region" aria-label="Backup reminder"><p class="small" style="margin:0"><b>Data safety:</b> ${esc(msg)}</p><div class="row" style="gap:8px"><button type="button" class="alt" data-act="bk-dismiss">Remind me in 7 days</button></div></div>`;
}

function backupHub() {
  if (!BK) return '';
  const sum = BK.summarize(st);
  const last = st.backup && st.backup.lastExport ? st.backup.lastExport : 'Never';
  const hasSnap = !!(ls && ls.getItem(BK.SNAPSHOT_KEY));
  const hasRec = !!(ls && E.recoveryInfo(ls).length);
  let prevHtml = '';
  if (backupErr) prevHtml = `<div class="backup-err" role="alert"><p class="small" style="margin:0"><b>Import blocked:</b> ${esc(backupErr)} Your existing progress was not changed.</p></div>`;
  else if (backupPreview) {
    const p = backupPreview.summary;
    prevHtml = `<div class="backup-preview" role="region" aria-label="Import preview"><p style="margin:0 0 6px"><b>Ready to restore backup</b> (schema v${backupPreview.schemaVersion}, exported ${esc(backupPreview.exportedAt || 'unknown')})</p>
    <p class="small" style="margin:0 0 8px">Contains: ${p.days} study days · ${p.filesDone} Case Files · ${p.pearlsKept} kept pearls · ${p.wallNotes} Memory Wall notes · ${p.sprintsDone} sprints · ${p.recallOpen} in the Recall Queue.</p>
    <p class="small muted" style="margin:0 0 8px">Your current progress will be snapshotted automatically before restoring.</p>
    <div class="row" style="gap:8px"><button type="button" data-act="bk-apply">Confirm restore</button><button type="button" class="alt" data-act="bk-cancel">Cancel</button></div></div>`;
  }
  return `<section class="panel" style="margin-top:16px" aria-labelledby="bkh"><h2 id="bkh">Data safety &amp; backups</h2>
  <p class="small muted" style="margin:0 0 8px">Saved locally on this device (${sum.days} study days · ${sum.pearlsKept} pearls · ${sum.wallNotes} wall notes · last export: ${esc(last)}). Export a JSON backup anytime so browser storage clearing never loses your work.</p>
  <div class="row" style="gap:8px;flex-wrap:wrap">
    <button type="button" data-act="bk-export">Export JSON backup</button>
    <label class="alt" style="display:inline-flex;align-items:center;padding:8px 14px;border-radius:10px;border:1px solid var(--line);cursor:pointer;font-weight:700;min-height:40px">Import JSON backup<input type="file" id="bk-file" accept=".json,application/json,text/plain" style="display:none"></label>
    <button type="button" class="alt" data-act="bk-snap">Save a snapshot here</button>
    ${hasSnap ? '<button type="button" class="alt" data-act="bk-restore-snap">Restore snapshot</button>' : ''}
    ${hasRec ? '<button type="button" class="alt" data-act="bk-recovery">Download recovery copy</button>' : ''}
  </div>
  ${backupMsg ? `<p class="small" role="status" style="margin:8px 0 0"><b>${esc(backupMsg)}</b></p>` : ''}
  ${prevHtml}</section>`;
}

/* ---------- What today needs: shared by Today and Plan ---------- */
function dayParts() {
  const w = E.week(st), sh = st.shift, owned = Object.keys(st.cards), dToday = E.today(st), S = st.settings;
  const doneToday = st.days.includes(dToday), o = E.outlook(st, C), rv = E.restedVsTired(st);
  if (!ck.dayType) ck.dayType = st.dayTypes[dToday] || 'dayshift';
  const p = E.plan(st, C, { dayType: ck.dayType, energy: ck.energy, mode: ck.mode || undefined });
  const sugg = E.suggestMode(ck.dayType, ck.energy), sleepy = ck.dayType === 'postnight' && E.inSleepWindow(S, new Date());
  const MIN = { '2':'2 min', '5':'5 min', '15':'15 min' };
  const DS = E.dailySet(st, FILES, SK), dsN = { path:'Path first', balanced:'Balanced', tree:'Tree focus' }[DS.style];
  const duePearls = PL ? PL.due(st, dToday, plElig()).length : 0;
  const satPearls = PL && st.pearls && st.pearls.sat ? st.pearls.sat.ids.length : 0;
  const nextCase = DS.items.find(x => !x.done);
  const nextCsObj = nextCase ? FILES.find(c => c.id === nextCase.id) : null;
  const rqS = RQ ? rvSum() : { now: 0, due: 0, total: 0 };

  // 1-tap primary CTA above the fold
  let heroTitle, heroSub, heroBtn, heroSecondary = '';
  if (sprintRun && !sprintRun.done) {
    heroTitle = sprintRun.train ? 'Resume your training' : 'Resume your charge nurse check';
    heroSub = `Question ${sprintRun.idx + 1} of ${sprintRun.items.length}. Your answers are saved.`;
    heroBtn = `<button type="button" class="hero-cta" data-act="sp-resume">${sprintRun.train ? 'Resume training' : 'Resume check'}</button>`;
  } else if (sh) {
    heroTitle = `Resume your ${MIN[sh.mode || '15']} shift`;
    heroSub = `You’re on ${PHN[PH.indexOf(sh.phase)]}${sh.phase === 'rounds' ? ', question ' + (sh.r + 1) + ' of ' + sh.rounds.length : ''}. Everything you did is saved.`;
    heroBtn = `<button type="button" class="hero-cta" data-act="go">Resume shift</button>`;
  } else if (rqS.now > 0) {
    heroTitle = `${rqS.now} review${rqS.now === 1 ? '' : 's'} ${rqS.doneToday ? 'left today' : 'ready'}`;
    heroSub = `${rqS.checks ? 'Missed questions and spaced checks' : 'Questions you missed'}, back on their due day.${rqS.total > rqS.now ? ` ${rqS.total - rqS.now} more wait their turn.` : ''}`;
    heroBtn = `<button type="button" class="hero-cta" data-act="rq-start">Start review</button>`;
    heroSecondary = rqS.now > RQ.TIRED ? `<button type="button" class="hero-sub" data-act="rq-tired">Just ${RQ.TIRED}, I’m tired</button>` : nextCsObj ? `<button type="button" class="hero-sub" data-file="${esc(nextCsObj.id)}">Or open ${esc(nextCsObj.title)}</button>` : '';
  } else if (duePearls > 0) {
    heroTitle = `${duePearls} pearl${duePearls === 1 ? '' : 's'} ready for recall`;
    heroSub = 'A quick 2-minute check before you start a Case File or a charge nurse check.';
    heroBtn = `<button type="button" class="hero-cta" data-act="pr-due">Review due pearls</button>`;
    if (nextCsObj) heroSecondary = `<button type="button" class="hero-sub" data-file="${esc(nextCsObj.id)}">Or open ${esc(nextCsObj.title)}</button>`;
  } else if (nextCsObj) {
    heroTitle = `Next up: ${nextCsObj.title}`;
    heroSub = nextCase.why || 'One short clinical shift with recovery and optional cue-first reveal.';
    heroBtn = `<button type="button" class="hero-cta" data-file="${esc(nextCsObj.id)}">Start Case File</button>`;
    heroSecondary = `<button type="button" class="hero-sub" data-act="sp-start" data-n="10">Charge nurse check · 10 questions</button>`;
  } else if (satPearls > 0) {
    heroTitle = `${satPearls} new pearl${satPearls === 1 ? '' : 's'} in your satchel`;
    heroSub = 'Pick up one pearl and choose whether to pin it to your Memory Wall.';
    heroBtn = `<button type="button" class="hero-cta" data-act="pr-open">Open satchel</button>`;
    heroSecondary = `<button type="button" class="hero-sub" data-act="sp-start" data-n="10">Charge nurse check · 10 questions</button>`;
  } else {
    heroTitle = doneToday ? 'Shift done. Another one is optional.' : 'Ready for a short shift?';
    heroSub = 'Start a 10-question charge nurse check or pick a Case File from the Ward tab.';
    heroBtn = `<button type="button" class="hero-cta" data-act="sp-start" data-n="10">Start a charge nurse check</button>`;
    heroSecondary = `<button type="button" class="hero-sub" data-nav="files">Browse Case Files</button>`;
  }

  const ups = RD ? RD.upsToday(st, dToday) : 0, busy = sh || (sprintRun && !sprintRun.done);
  const hero = `<section class="shift-hero" aria-labelledby="t"><p class="eyebrow" style="color:rgba(255,255,255,.8);margin:0">${esc(dToday)}${ups ? ` · <span class="rd-ups">${ups} framed up today</span>` : ''}${st.offset ? ' · test clock' : ''}</p><h1 id="t">${esc(heroTitle)}</h1>${busy || !RQ ? '' : rdTodayBar(rqS)}<p>${o.back && !sh ? `Welcome back. It’s been ${o.gap} days, and nothing reset. ` : ''}${esc(heroSub)}</p>${busy ? '' : rdHeroBar()}<div class="row" style="gap:10px;flex-wrap:wrap">${heroBtn}${heroSecondary}</div></section>`;

  const what0 = [p.handoff.length ? p.handoff.length + ' due card' + (p.handoff.length > 1 ? 's' : '') : '', p.intro ? '1 new card' : '', p.rounds.length ? p.rounds.length + ' question' + (p.rounds.length > 1 ? 's' : '') : ''].filter(Boolean).join(' + ');
  const chip = (name, val, label, cur) => `<label class="chip"><input type="radio" name="${name}" value="${val}"${cur === val ? ' checked' : ''}><span>${label}</span></label>`;
  const ckForm = `<form id="ck" class="ck"><fieldset><legend>Today is</legend><div class="chips">${Object.keys(E.DAY_TYPES).map(k => chip('dt', k, E.DAY_TYPES[k].label, ck.dayType)).join('')}</div></fieldset>
    <fieldset><legend>Energy</legend><div class="chips">${[['wrecked','Wrecked'],['ok','OK'],['sharp','Sharp']].map(x => chip('en', x[0], x[1], ck.energy)).join('')}</div></fieldset>
    <fieldset><legend>Length</legend><div class="chips">${['2','5','15'].map(m => chip('md', m, MIN[m] + (m === sugg ? ' · suggested' : ''), ck.mode || sugg)).join('')}</div></fieldset></form>
    ${sleepy ? '<p class="note-in">It’s your sleep window. Sleep is what locks in yesterday’s learning.</p>' : ''}`;

  const quickRound = sh ? '' : `<section class="board quick" style="margin-top:16px" aria-labelledby="qrh"><div class="row" style="align-items:center;gap:10px"><div style="flex:1;min-width:180px"><h2 id="qrh" style="margin:0">Quick question round</h2><p class="small" style="margin:2px 0 0">${p.empty ? 'Nothing due right now. Rest counts.' : esc(MIN[p.mode]) + ': ' + esc(what0) + '.'}</p></div>${p.empty ? '' : `<button type="button" class="alt" data-act="go">${doneToday ? 'Another round' : 'Start round'}</button>`}</div>
    <details class="small" style="margin-top:8px"${window.__ckOpen ? ' open' : ''} ontoggle="window.__ckOpen=this.open"><summary>Adjust for today (shift, energy, length)</summary>${ckForm}</details></section>`;

  const daily = DS.items.length ? `<section class="panel" style="margin-top:16px" aria-labelledby="dsx"><h2 id="dsx">Today’s Case Files <span class="small muted">· ${dsN}</span></h2><ul class="dset">${DS.items.map(x => { const cs = FILES.find(c => c.id === x.id); return `<li${x.done ? ' class="done"' : ''}><span class="nd" aria-hidden="true">${x.done ? '✓' : '◆'}</span><div><b>${esc(cs.title)}</b><br><span class="small muted">${esc(x.why)}</span></div>${x.done ? '<span class="small">Done today</span>' : `<button type="button" class="alt small-btn" data-file="${esc(x.id)}">Open</button>`}</li>`; }).join('')}</ul></section>` : '';

  const exam = o.daysLeft == null ? '<p class="small muted">Add your exam date to see a countdown.</p>' : o.passed ? '<p class="small">Exam date has passed. Update it if you rescheduled.</p>'
    : `<p><span class="big">${o.daysLeft}</span> days to your exam.</p><p class="small ${o.feasible === false ? 'warn' : 'muted'}">${o.unseen ? `${o.unseen} cards not started. Planning for 70% of days happening, that’s ${o.needPerDay} new/day.` : 'Every strategy card is in your binder.'}</p>`;
  const stat = rv.rested || rv.tired ? `<p class="small muted">Question accuracy: rested ${rv.rested ? rv.rested.pct + '% (' + rv.rested.n + ')' : 'none yet'}, tired ${rv.tired ? rv.tired.pct + '% (' + rv.tired.n + ')' : 'none yet'}.</p>` : '';

  return { hero, plan: `${quickRound}${daily}
  <div class="grid2" style="margin-top:16px">
    <section class="panel" aria-labelledby="wk"><h2 id="wk">This week: ${w.done} of ${w.target} shifts</h2>
      <div class="weekrow">${w.days.map((d, i) => `<div class="day ${d.done ? 'done' : ''} ${d.today ? 'today' : ''} ${d.excused && !d.done ? 'excused' : ''}" title="${d.day}"><span>${'MTWTFSS'[i]}</span></div>`).join('')}</div>
      <p class="small muted">Nothing resets if you miss a day.</p>${stat}</section>
    <section class="panel" aria-labelledby="pl"><h2 id="pl">Exam plan</h2>${exam}
      <form id="settings" class="setgrid">
        <label>Exam date<input type="date" id="s-exam" value="${esc(S.examDate)}"></label>
        <label>Sleep from<input type="time" id="s-ss" value="${esc(S.sleepStart)}"></label>
        <label>until<input type="time" id="s-se" value="${esc(S.sleepEnd)}"></label>
        <label>Reviews / day off<input type="number" id="s-rc" min="5" max="200" value="${S.reviewCap}"></label>
        <label>New cards / day<input type="number" id="s-nc" min="0" max="20" value="${S.newCap}"></label>
      </form></section>
  </div>`, sh };
}

/* ---------- Today: one action, one card, one ward strip (R44.3) ---------- */
function builderOn() { return !!(st.prefs && st.prefs.builder); }
function wardStrip() {
  if (typeof COMM === 'undefined') return '';
  const c = COMM.ensure(st).comm, day = E.today(st), now = cmNow(), ids = Object.keys(c.out), home = ids.filter(k => now >= c.out[k].back), away = ids.filter(k => now < c.out[k].back);
  const left = COMM.board(day, COMM.rank(c)).filter(b => !c.out[b.id] && !(c.done[day] || {})[b.id]).length, nm = k => cmNames(c.out[k].who);
  const next = away.slice().sort((a, b) => c.out[a].back - c.out[b].back)[0];
  const head = home.length ? `${home.length === 1 ? nm(home[0]) : home.length + ' teams'} ${home.length > 1 || c.out[home[0]].who.length > 1 || c.out[home[0]].who[0] === 'rn' ? 'are' : 'is'} back` : away.length ? `${nm(next)} ${c.out[next].who.length > 1 || c.out[next].who[0] === 'rn' ? 'are' : 'is'} out` : left ? `${left} task${left === 1 ? '' : 's'} on the board` : 'Board done for today';
  const line = home.length ? 'A report is waiting for you.' : away.length ? `Back in <span class="cm-time" data-back="${c.out[next].back}">${cmFmt(c.out[next].back - now)}</span>` : left ? 'Send someone. 2–4 minutes.' : 'New tasks arrive tomorrow.';
  const who = home.length ? c.out[home[0]].who : away.length ? c.out[next].who : ['joel', 'rosa', 'maya', 'ken'];
  // R46.1: when the board has nothing waiting (no report, no team out), the strip shows today's shift event instead.
  const sh = !home.length && !away.length && typeof gdShiftCard === 'function' ? gdShiftCard() : ''; if (sh) return sh;
  return `<section class="ward-strip" aria-labelledby="wsh"><span class="ws-faces" aria-hidden="true">${cmFaces(who, who.length > 2 ? 30 : 36)}</span><div class="ws-copy"><h2 id="wsh">${esc(head)}</h2><p class="small muted" style="margin:0">${line}</p></div><button type="button" class="${home.length ? '' : 'alt'}" data-act="cm-open" aria-label="${home.length ? 'Open the report' : 'Open the station board'}">${home.length ? 'Report' : 'Board'}</button></section>`;
}
function today() {
  const P = dayParts(), rem = BK ? BK.reminderStatus(st, E.today(st)) : { due: false };
  return `${builderOn() ? pilotOpenBar() : ''}${rdReportStrip()}${rdChestCard()}${P.hero}${pkStrip()}${window.HY_V054 ? hkTodayCard(rdTodayCard(HY_V054.renderTodayCard(st))) : ''}${wardStrip()}
  ${window.OFFLINE && OFFLINE.state.waiting ? `<p class="today-foot"><button type="button" class="link" data-act="app-update">A new version is ready · Update</button></p>` : ''}
  ${rem.due ? `<p class="today-foot"><button type="button" class="link" data-nav="settings">Back up your progress · ${rem.daysSince == null ? 'never backed up' : 'last backup ' + rem.daysSince + ' days ago'}</button></p>` : ''}`;
}

/* ---------- More tab: Plan, Study Space, Backup & Settings ---------- */
function offlineRow(row) {
  const O = window.OFFLINE, S = O ? O.state : { web: false };
  if (!S.web) return row('Offline &amp; Home Screen', 'Opened from a file, so it works offline already. To use it on an iPhone, or as an app icon, open it from its web address. The README explains how.', '');
  if (!S.sw) return row('Offline &amp; Home Screen', 'This browser can’t save the app for offline use. Try Safari on iPhone or Chrome on Android.', '');
  const off = S.waiting ? 'A new version is ready.' : S.ready ? `Works offline. All ${S.total} files are saved on this device.` : S.total ? `Saving for offline use: ${S.have} of ${S.total} files. Keep it open a moment.` : 'Saving for offline use…';
  const home = S.standalone ? 'Opened from your Home Screen.'
    : S.ios ? 'To keep it as an app: tap Share, then Add to Home Screen, and open it from the new icon. If your progress isn’t there, export a backup here and import it in the app.'
      : S.canInstall ? 'You can install it as an app.' : 'To keep it as an app, use the browser menu: Install app or Add to Home screen.';
  const keep = S.persisted === false ? ' Your progress stays under this web address on this device, and the browser may clear it if space runs low, so export backups now and then.' : ' Your progress stays under this web address on this device.';
  const btn = S.waiting ? '<button type="button" class="small-btn" data-act="app-update">Update</button>' : (!S.standalone && S.canInstall) ? '<button type="button" class="small-btn" data-act="app-install">Install</button>' : '';
  return row('Offline &amp; Home Screen', `${off} ${home}${keep}`, btn);
}
function clockNote() { return st.offset ? `<p class="banner warm">Test clock is ${st.offset} day${st.offset === 1 ? '' : 's'} ahead, so dates here aren’t real. <button type="button" class="link" data-act="clock0">Set it back to today</button></p>` : ''; }
function planView() { return `<h1>Plan</h1>${clockNote()}${dayParts().plan}${connPanel()}`; }
function spaceView() { return `<h1>Study Space</h1>${window.HY_V054 ? HY_V054.renderStudySpace(st) : ''}`; }
function settingsView() {
  const row = (title, text, btn) => `<div class="set-row"><div><b>${title}</b><br><span class="small muted">${text}</span></div>${btn}</div>`, on = builderOn();
  const tog = (act, isOn, label) => `<button type="button" class="${isOn ? '' : 'alt'} small-btn" data-act="${act}" aria-pressed="${isOn}" aria-label="${label}: ${isOn ? 'on' : 'off'}">${isOn ? 'On' : 'Off'}</button>`;
  return `<h1>Backup &amp; Settings</h1>${clockNote()}${backupReminderBanner()}${backupHub()}
  <section class="panel" style="margin-top:16px" aria-labelledby="sth"><h2 id="sth">Settings</h2>
    ${offlineRow(row)}
    ${row('Answer before choices', 'Think of your answer first, then see the options.', tog('cue-toggle', cueFirstOn(), 'Answer before choices'))}
    ${row('Tips', 'Short tips the first time you meet a station.', tog(st.tips.off ? 'tips-on' : 'tips-off', !st.tips.off, 'Tips'))}
    ${row('Tutorial', 'A quick look at where things are.', '<button type="button" class="alt small-btn" data-act="tour-replay">Replay</button>')}
    ${row('Builder tools', 'For testing the app: pilot check, test clock and problem reports.', tog('builder-toggle', on, 'Builder tools'))}
    ${confirmReset ? `<div class="set-row reset"><p class="small" role="alert" style="margin:0"><b>Erase all study and card progress on this device?</b> Your theme, saved snapshot and recovery copies stay.</p><div class="row" style="gap:8px"><button type="button" data-act="reset-yes">Yes, erase everything</button><button type="button" class="alt" data-act="reset-no">Cancel</button></div></div>`
      : row('Start over', 'Erase all study and card progress.', '<button type="button" class="alt small-btn" data-act="reset">Reset</button>')}
  </section>
  ${on ? `<section class="panel builder" style="margin-top:16px" aria-labelledby="blh"><h2 id="blh">Builder tools</h2>
    <p class="small muted" style="margin:0 0 8px">Test clock: ${esc(E.today(st))}${st.offset ? ' (+' + st.offset + 'd)' : ''}. Moving it changes every due date.</p>
    <div class="row" style="gap:8px"><button type="button" class="alt" data-act="clock">Move clock +1 day</button><button type="button" class="alt" data-act="clock7">Skip a week</button></div></section>
    ${pilotTelemetryPanel()}${reportsPanel()}` : ''}`;
}
function shiftPhases(sh) { const p = []; if (sh.handoff.length || sh.intro) p.push('handoff'); if (sh.rounds.length) p.push('rounds'); if (sh.rounds.length && sh.debrief !== false) p.push('debrief'); p.push('charting'); return p; }

/* ---------- Upgraded Memory Wall (st.wall + Connects to + Print Cartolina) ---------- */
const TOPICS = ['Management of Care','Safety and Infection Prevention and Control','Health Promotion and Maintenance','Psychosocial Integrity','Basic Care and Comfort','Pharmacological and Parenteral Therapies','Reduction of Risk Potential','Physiological Adaptation','Test-taking strategy'];
const KIND = { own:'Mine', card:'From binder', error:'From a miss' };
const TIPS = { content:'It’s pinned to your wall and comes back for recall.', misread:'Read the last line of the stem first and mark words like first, best or further teaching.', format:'Open the Strategy Lens for this question type next time, until it fades.', changed:'Change an answer only when you find a specific fact that proves the first one wrong.', tired:'Logged against your energy, not your knowledge. Hard sets belong on rested days.' };
let wallFilter = 'all', editing = null, flipped = {}, confirmDel = null;

function wall() {
  const W = st.wall || {}, ids = Object.keys(W).sort((a, b) => W[a].due < W[b].due ? -1 : W[a].due > W[b].due ? 1 : 0);
  const due = E.dueNotes(st).length, es = E.errorSummary(st);
  const shown = ids.filter(k => wallFilter === 'all' || W[k].kind === wallFilter), ed = editing && W[editing];
  const form = `<form id="note" class="noteform" novalidate><h2>${ed ? 'Edit note' : 'Pin a note'}</h2>
    <label for="n-front">Question side <span class="muted small">(write it as a question)</span></label><textarea id="n-front" maxlength="${E.NOTE_MAX}" placeholder="e.g. What makes a risk 'live' rather than contained?">${ed ? esc(ed.front) : ''}</textarea>
    <label for="n-back">Answer side</label><textarea id="n-back" maxlength="${E.NOTE_MAX}" placeholder="The answer, plus its main exception">${ed ? esc(ed.back) : ''}</textarea>
    <label for="n-link">Connects to... <span class="muted small">(optional — link to another pearl, drug, or client cue)</span></label><input type="text" id="n-link" maxlength="140" placeholder="e.g. Furosemide -> K+ -> Digoxin toxicity" value="${ed && ed.link ? esc(ed.link) : ''}" style="width:100%;padding:8px 10px;border-radius:10px;border:1px solid var(--line);margin-bottom:8px">
    <label for="n-topic">Test-plan area</label><select id="n-topic">${TOPICS.map(t => `<option${ed && ed.topic === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>
    <p class="err" id="n-err" role="status"></p><div class="row"><button type="submit">${ed ? 'Save note' : 'Pin to wall'}</button>${ed ? '<button type="button" class="alt" data-act="cancel-edit">Cancel</button>' : ''}</div></form>`;
  const errs = es.total ? `<section class="panel" aria-labelledby="el"><h2 id="el">Error log: ${es.total} tagged miss${es.total > 1 ? 'es' : ''}</h2>
    <div class="errbars">${Object.keys(E.ERROR_TAGS).map(k => `<div class="eb"><span>${esc(E.ERROR_TAGS[k])}</span><span class="bar"><i style="width:${es.total ? Math.round(100 * es.counts[k] / es.total) : 0}%"></i></span><b>${es.counts[k]}</b></div>`).join('')}</div>
    ${es.top ? `<p class="small" style="margin-top:10px"><b>Your most common miss: ${esc(E.ERROR_TAGS[es.top].toLowerCase())}.</b> ${esc(TIPS[es.top])}</p>` : ''}</section>`
    : '<section class="panel"><h2>Error log</h2><p class="small muted">When you miss a question, Debrief asks why. The pattern shows up here.</p></section>';
  const notes = shown.length ? shown.map((k, i) => {
    const n = W[k], isDue = n.due <= E.today(st);
    return `<article class="note k-${n.kind}" style="--tilt:${[-1.4,1,-0.6,1.6,-1][i % 5]}deg"><span class="pin" aria-hidden="true"></span>
      <p class="nmeta">${esc(KIND[n.kind] || 'Note')}${n.tag ? ' · ' + esc(E.ERROR_TAGS[n.tag]) : ''}${isDue ? ' · <b>due</b>' : ''}</p>
      <h3>${esc(n.front)}</h3>
      ${n.link ? `<p class="nlink">Connects to: ${esc(n.link)}</p>` : ''}
      ${flipped[k] ? `<p class="nback">${esc(n.back)}</p>` : ''}
      <p class="nmeta">${n.kind === 'error' ? '' : esc(n.topic) + ' · '}recall ${esc(n.due)}${n.recalls ? ' · recalled ' + n.recalls + '×' : ''}</p>
      <div class="row nbtns"><button type="button" class="link" data-flipnote="${k}">${flipped[k] ? 'Hide answer' : 'Peek'}</button><button type="button" class="link" data-edit="${k}">Edit</button>${confirmDel === k ? `<button type="button" class="link danger" data-del="${k}">Yes, remove</button><button type="button" class="link" data-act="del-no">Keep</button>` : `<button type="button" class="link" data-askdel="${k}">Remove</button>`}</div></article>`;
  }).join('') : `<p class="muted empty">${ids.length ? 'No notes in this filter.' : 'Your wall is empty. Pin a note below, pin a pearl from Recall, or tag a miss in Debrief.'}</p>`;
  return `<div class="print-head"><h1>NCLEX Shift · Memory Wall (Cartolina)</h1><p>Printed ${esc(E.today(st))} · ${ids.length} pinned notes · Learner copy (draft clinical notes; confirm against cited sources)</p></div>
    <div class="row" style="align-items:center;justify-content:space-between;gap:10px"><h1 style="margin:0">Memory Wall</h1><button type="button" class="alt no-print" data-act="wall-print">Print Cartolina</button></div>
    <p class="muted">Your cartolina, on your phone. Arrange what you want to keep, link it in your own words, and print anytime.</p>
    <div class="row no-print" style="margin:6px 0 10px"><b>${ids.length} note${ids.length === 1 ? '' : 's'} · ${due} due</b><div class="chips wallchips">${[['all','All'],['own','Mine'],['card','From binder'],['error','From a miss']].map(x => `<button type="button" class="fchip" data-filter="${x[0]}" aria-pressed="${wallFilter === x[0]}">${x[1]}</button>`).join('')}</div></div>
    <div class="cartolina">${notes}</div>
    <div class="grid2 no-print" style="margin-top:18px">${form}${errs}</div>`;
}

/* ---------- Shared Recall Queue (logic in recall.js) ---------- */
const RQ = window.RECALL;
const RQ_BACK = '<p class="small" style="margin:6px 0 0"><b>Added to your Recall Queue. It comes back tomorrow.</b></p>';
let rq = null;   // the session on screen: { list, i, show, fb, log, who, trig, step, verbs, held }
const RQ_ITEMS = {};
(window.ORIENT || []).concat(window.CASES || []).forEach(cs => (cs.items || []).forEach(it => { RQ_ITEMS[it.id] = cs; }));
const RQ_WHY = { sure: 'Sure, but wrong', wrong: 'Missed', partial: 'Partly right', unsure: 'Right, but not sure', who: 'Wrong person sent', trigger: 'Trigger not given', action: 'Response incomplete', self: 'You said Not yet on its pocket note' };
function rqGet(k) {
  const p = String(k).split(':');
  if (p[0] === 'card') { const c = window.HY_V054 && HY_V054.HY_CARDS.find(x => x.id === p[1]), g = c && c.glances[+p[2]]; return g ? { type: 'card', c, g, idx: +p[2], title: c.title, from: 'Card', group: c.id } : null; }
  if (p[0] === 'item') { const cs = RQ_ITEMS[p[1]], e = cs && (cs.items || []).find(x => x.id === p[1]); return e ? { type: 'item', cs, it: e, title: cs.title, from: 'Case question', group: cs.id } : null; }
  if (p[0] === 'comm') { const j = typeof COMM !== 'undefined' && COMM.find(p[1]); return j ? { type: 'comm', p: j, title: j.title, from: 'Delegation', group: j.id } : null; }
  return null;
}
const rqElig = k => !!rqGet(k), rqGroup = k => (rqGet(k) || {}).group;
function rqSum() { return RQ.summary(st, E.today(st), rqElig); }
function rqDay(d) { const t = E.today(st); if (d === RQ.add(t, 1)) return 'tomorrow'; const [y, m, x] = d.split('-').map(Number); return 'on ' + new Date(y, m - 1, x).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
// Runs at start, after a restore and after a reset: repairs the saved queue, or starts one from misses already on record.
function rqBoot() {
  rq = null; frameUp = null; chestOpen = false; repWhich = null; pkShow = false; pkMsg = ''; hkEdit = null; hkSaved = '';
  if (RQ) {
    const hy = window.HY_V054 ? HY_V054.loadUi().arcadeStats : null, s = RQ.seed(st, E.today(st), hy);
    if (JSON.stringify(s.recall) !== JSON.stringify(st.recall)) { st = s; if (ls) E.save(ls, st); }
  }
  rdBoot(); rdSnap();
  // R45.2: saved pocket notes and hooks are repaired once at start; reads after that can trust them.
  if (PK && st.pocket !== undefined) { const c = PK.clean(st.pocket); if (JSON.stringify(c) !== JSON.stringify(st.pocket)) { st = Object.assign({}, st, { pocket: c }); if (ls) E.save(ls, st); } }
  // R45.3: repair saved bundle data, and restore (quietly, with no sheet) any bundle already complete at update or restore.
  bundleUp = [];
  if (BN && RD) {
    if (st.ward !== undefined) { const c = BN.clean(st.ward); if (JSON.stringify(c) !== JSON.stringify(st.ward)) { st = Object.assign({}, st, { ward: c }); if (ls) E.save(ls, st); } }
    const r = BN.sweep(st, E.today(st), bnStepIn(st)); if (r.st !== st) { st = r.st; if (ls) E.save(ls, st); }
  }
  // R46.0: repair the saved nurse record and catch the level up to the frames, quietly (no sheet at start).
  levelUp = null;
  if (NR && RD) { const n = NR.lift(Object.assign({}, st, { nurse: NR.clean(st.nurse) }), RD, RD_CTX); if (JSON.stringify(n.nurse) !== JSON.stringify(st.nurse)) { st = n; if (ls) E.save(ls, st); } }
  // R46.1: repair the Field Guide record (drill bests and today's shift event).
  if (window.GUIDE && st.guide !== undefined) { const g = window.GUIDE.clean(st.guide); if (JSON.stringify(g) !== JSON.stringify(st.guide)) { st = Object.assign({}, st, { guide: g }); if (ls) E.save(ls, st); } }
  if (view === 'pocket' || view === 'hook' || view === 'bay' || view === 'bundle' || view === 'nurse') view = 'today';
}
// Any scored case or sprint question. Help from the Strategy Lens is not a miss, and not proof of recall either.
function rqNote(s, id, sc, sure, lens) {
  s = rdNote(s, 'i:' + id, sc.points === sc.max, !lens, sure);
  if (!RQ) return s;
  const k = 'item:' + id, t = E.today(s), full = sc.points === sc.max;
  if (!full) return RQ.miss(s, k, t, sure ? 'sure' : sc.points > 0 ? 'partial' : 'wrong');
  return lens ? s : sure ? RQ.right(s, k, t) : RQ.unsure(s, k, t);
}
function rqNoteComm(s, res) {
  const v = RQ && RQ.commVerdict(res); if (!v) return s;
  const k = 'comm:' + res.cid, t = E.today(s); return v.ok ? RQ.right(s, k, t) : RQ.miss(s, k, t, v.why);
}
function rqStart(max) {
  const list = rvList(max);
  rq = { list, i: 0, log: [] }; rqFresh(); view = 'rq'; render(true); window.scrollTo(0, 0);
}
function rqFresh() { Object.assign(rq, { show: false, fb: null, who: null, trig: null, step: 0, verbs: [], hkSkip: false }); held = null; hkSaved = ''; }
function rqCur() { return rq && rq.list[rq.i] || null; }
function rqCommit(ok, opt) {
  const cur = rqCur(), t = E.today(st); if (!cur || rq.fb) return; opt = opt || {};
  let s = st;
  const fid = PK ? pkFid(cur.k) : null, hint = !!(fid && PK.hinted(st, fid, t));
  if (hint) opt.hint = true;
  if (cur.retry) s = RQ.retried(s, cur.k);
  else {
    s = RQ.answer(s, cur.k, { ok, unsure: !!opt.unsure || (ok && hint), why: opt.why }, t);
    s = rdNote(s, rdKeyOf(cur.k), ok, !hint, opt.sure);
    if (fid) s = PK.answer(s, fid, ok, !hint, t);
    if (!ok) rq.list.splice(Math.min(rq.list.length, rq.i + 1 + RQ.RETRY_AFTER), 0, { k: cur.k, retry: true });
    rq.log.push({ k: cur.k, ok });
  }
  rq.fb = Object.assign({ ok }, opt); set(s, false);
  const f = app.querySelector('.rq-fb'); if (f) f.scrollIntoView({ block: 'nearest' });
}
function rqLine(cur) {
  if (cur.retry) return rq.fb.ok ? 'Good second look. It still comes back tomorrow, because same-day repeats don’t count.' : 'Still settling. It comes back tomorrow.';
  const x = RQ.rec(st, cur.k); if (!x) { const r = rdKeyOf(cur.k); return RD && r && RD_CTX.area[r] ? (rq.shift ? 'Shift event. Frame: ' : 'Spaced check. Frame: ') + RD.FRAMES[rdStep(r)] + '. ' + rdNextLine(r) : ''; }
  if (x.done) return 'Repaired: five right answers on five different days.';
  return (rq.fb.ok ? rq.fb.hint ? 'Right with your hook open, so it counts as Seen and repeats this gap. ' : rq.fb.unsure ? 'Right, but not sure, so it repeats this gap. ' : `Step ${x.step} of ${RQ.GAPS.length}. ` : 'You’ll see it once more today. ') + 'Comes back ' + rqDay(x.due) + '.';
}
function rqFoot(cur, body, extra) {
  return `<section class="panel rq-fb ${rq.fb.ok ? 'ok' : 'no'}" role="status"><p class="rq-verdict"><b>${rq.fb.ok ? '✓ Right' : '✗ Not yet'}</b></p>${body}<p class="small" style="margin:8px 0 0"><b>${esc(rqLine(cur))}</b></p></section>${extra || ''}
  <div class="row" style="margin-top:12px"><button type="button" data-act="rq-next">${rq.i + 1 < rq.list.length ? 'Next' : 'Finish'}</button></div>`;
}
function rqCard(cur, q) {
  const g = q.g, fb = rq.fb, radar = g.mode === 'radar';
  const seed = hsh(E.today(st) + cur.k + (cur.retry ? 'r' : '')) % 1000000, o = HY_V054.encounterOrder(q.c, q.idx, { arcadeSeed: seed });
  const blank = fb ? `<span class="hy-blank ok">${esc(o.list[o.ans])}</span>` : '<span class="hy-blank">______</span>';
  const stem = radar ? `<div class="hy-radar-stmt">“${esc(g.statement || g.q)}”</div>` : g.mode === 'chart' ? `<h1 class="rq-stem">${esc(g.template || g.q).replace('[ ___ ]', blank)}</h1>` : `<h1 class="rq-stem">${esc(g.q)}</h1>`;
  const gate = !fb && !radar && cueFirstOn() && !rq.show;
  const cls = (hit, pick) => fb ? hit ? ' ok' : pick ? ' bad' : '' : '', dis = fb ? ' disabled' : '';
  const opts = radar ? `<div class="hy-radar-row"><button type="button" class="hy-radar-btn safe${cls(g.isSafe, fb && fb.pick === 'safe')}" data-act="rq-pick" data-i="safe"${dis}>✓ SAFE ACTION</button><button type="button" class="hy-radar-btn unsafe${cls(!g.isSafe, fb && fb.pick === 'unsafe')}" data-act="rq-pick" data-i="unsafe"${dis}>✕ UNSAFE TRAP</button></div>`
    : `<div class="hy-arcade-choices">${o.list.map((x, i) => `<button type="button" class="hy-choice-btn${cls(i === o.ans, fb && fb.pick === i)}" data-act="rq-pick" data-i="${i}"${dis}>${esc(x)}</button>`).join('')}</div>`;
  const note = `<details class="small" style="margin-top:8px"><summary>Open the full card: ${esc(q.c.title)}</summary><ul>${q.c.blocks.map(b => `<li><b>${esc(b.label)}:</b> ${esc(b.text)}</li>`).join('')}</ul><p style="margin:0"><b>${esc(q.c.mnemonicTitle)}</b></p></details>`;
  const fid = pkFid(cur.k), before = fb ? '' : hkSlot(fid, pkFact(fid), false, false, 'rq', cur.retry);
  return `${radar ? '<h1 class="rq-stem">Safe or unsafe?</h1>' : ''}${stem}${before}${gate ? `<div class="cue-gate"><p class="small"><b>Say your answer first.</b> Then check it against the choices.</p><button type="button" data-act="rq-show">Show choices</button></div>` : opts}
  ${fb ? rqFoot(cur, `<p style="margin:0">${esc(g.a)}</p>${!fb.ok && g.trapNote && g.trapNote !== g.a ? `<p class="small" style="margin:8px 0 0">${esc(g.trapNote)}</p>` : ''}${note}`, `<div class="pk-after">${hkSlot(fid, pkFact(fid), true, fb.ok, 'rq', cur.retry)}</div>`) : ''}`;
}
function handoffExhibit(h) {
  return h ? `<div class="handoff won"><p class="who">${esc(h.speaker)} handed off. You objected to the marked line:</p>${h.script.map((l, i) => `<p class="hline${i === h.flaw ? ' flaw' : ''}" style="margin:0 0 6px">“${esc(l)}”${i === h.flaw ? ' <b>(your objection)</b>' : ''}</p>`).join('')}</div>` : '';
}
function rqItem(cur, q) {
  const e = sprintEntry({ itemId: q.it.id, caseId: q.cs.id }) || { timeline: [], patient: q.cs.patient, policy_exhibit: q.cs.policy_exhibit }, it = q.it, fb = rq.fb;
  const gate = !fb && cueFirstOn() && SP && SP.supportsCueFirst(it) && !rq.show;
  return `${e.patient ? `<p class="small muted" style="margin:0 0 8px"><b>${esc(e.patient.alias)}</b> · ${esc(e.patient.setting || '')}${e.patient.one_liner ? ' — ' + esc(e.patient.one_liner) : ''}</p>` : ''}${e.policy_exhibit ? policyHtml(e.policy_exhibit) : ''}
  ${e.timeline.length ? `<details class="exhibit" open><summary>Chart · ${esc(e.patient ? e.patient.alias : q.cs.title)}</summary><div class="scroll"><table class="ext"><tbody>${e.timeline.map(x => `<tr><th scope="row">${esc(x.t)}</th><td>${esc(x.data)}</td></tr>`).join('')}</tbody></table></div></details>` : ''}
  ${handoffExhibit(e.handoff)}${gdIntent(it)}<h1 class="rq-stem">${esc(it.stem)}</h1>
  ${gate ? `<div class="cue-gate"><p class="small"><b>Form your call first.</b> Then check it against the choices.</p><button type="button" data-act="rq-show">Show choices</button></div>`
    : `<form id="q" novalidate>${body(it, fb ? fb.picks : null)}<p class="err" id="err" role="status"></p>${fb ? '' : '<div class="row"><button type="submit" data-sure="1">Commit · I’m sure</button><button type="submit" class="alt" data-sure="0">Commit · Not sure</button></div>'}</form>`}
  ${fb ? rqFoot(cur, `<p class="small" style="margin:0 0 6px">${fb.score.points} of ${fb.score.max} points</p><p style="margin:0">${esc(it.why)}</p>${qaFoot('item', it.id)}`) : ''}`;
}
const RQ_WHO = { AP: 'An AP (Joel or Rosa)', LPN: 'An LPN (Maya or Ken)', RN: 'You, the RN' };
function rqComm(cur, q) {
  const p = q.p, fb = rq.fb, ev = p.event, trigs = ev ? COMM.chipsFor(p, 3) : [], best = COMM.dispatch(p, ['joel']).best;
  const pickBtn = (on, act, i, label, hit) => `<button type="button" class="hy-choice-btn${fb || rq.step ? hit ? ' ok' : on ? ' bad' : '' : on ? ' on' : ''}" data-act="${act}" data-i="${i}" aria-pressed="${on}"${fb || rq.step ? ' disabled' : ''}>${esc(label)}</button>`;
  const ask = `<h2 class="rq-q">Who should ${p.pair ? 'two of ' : ''}${p.pair ? 'the team be' : 'do this'}?</h2><div class="hy-arcade-choices">${['AP', 'LPN', 'RN'].map(r => pickBtn(rq.who === r, 'rq-who', r, p.pair && r !== 'RN' ? 'Two ' + r + 's' : RQ_WHO[r], r === best)).join('')}</div>
    ${ev ? `<h2 class="rq-q">“Tell me right away if…”</h2><div class="hy-arcade-choices">${trigs.map(x => pickBtn(rq.trig === x.id, 'rq-trig', x.id, x.text, x.id === ev.ask)).join('')}</div>` : ''}`;
  const act = rq.step || (fb && ev) ? `<div class="rq-said"><p style="margin:0"><b>The report:</b> “${esc(ev.said)}”</p></div><h2 class="rq-q">What do you do? Tap up to three, in order.</h2><div class="rq-verbs">${COMM.VERBS.map(v => { const n = rq.verbs.indexOf(v.id); return `<button type="button" class="hy-choice-btn${fb ? ev.need.includes(v.id) ? ' ok' : n >= 0 && ev.bad.includes(v.id) ? ' bad' : '' : n >= 0 ? ' on' : ''}" data-act="rq-verb" data-i="${v.id}" aria-pressed="${n >= 0}"${fb ? ' disabled' : ''}>${esc(v.name)}${n >= 0 ? ` <b>${n + 1}</b>` : ''}</button>`; }).join('')}</div>` : '';
  const go = fb ? '' : rq.step ? `<button type="button" data-act="rq-comm2"${rq.verbs.length ? '' : ' disabled'}>Do it</button>` : `<button type="button" data-act="rq-comm1"${rq.who && (!ev || rq.trig) ? '' : ' disabled'}>${ev ? 'Send them' : 'Commit'}</button>`;
  const row = (ok, t) => `<p class="small" style="margin:0 0 6px"><b>${ok ? '✓' : '✗'}</b> ${t}</p>`;
  return `<h1 class="rq-stem">${esc(p.title)}</h1><p class="small muted" style="margin:0 0 10px">${esc(p.client)}</p>${ask}${act}${go ? `<div class="row" style="margin-top:12px">${go}</div>` : ''}
  ${fb ? rqFoot(cur, row(fb.whoOk, esc(p.who)) + (ev ? row(fb.trigOk, `The trigger that matters: ${esc((trigs.find(x => x.id === ev.ask) || {}).text || '')}.`) + row(fb.actOk, esc(ev.why)) : p.why ? `<p class="small" style="margin:0">${esc(p.why)}</p>` : '')) : ''}`;
}
function rqView() {
  const S = rvSum(), cur = rqCur();
  if (!rq || !cur) {
    const L = rq ? rq.log : [], ok = L.filter(x => x.ok).length, miss = L.filter(x => !x.ok), more = Math.min(S.total, 5);
    return `<h1>${L.length ? 'Review done' : 'Nothing to review right now'}</h1>
    ${L.length ? `<p><span class="big">${ok} of ${L.length}</span> right the first time.</p>` : '<p class="muted">Questions you miss in cards, cases, sprints and delegation come back here on their due day.</p>'}
    ${miss.length ? `<section class="panel" style="margin:12px 0"><h2 style="margin:0 0 6px">Back tomorrow</h2><ul class="rq-list">${miss.map(x => { const q = rqGet(x.k); return q ? `<li>${esc(q.title)} <span class="small muted">· ${esc(q.from)}</span></li>` : ''; }).join('')}</ul></section>` : ''}
    <p class="small muted">${S.tomorrow ? `${S.tomorrow} due by tomorrow${S.tomorrow > S.cap ? `; your limit is ${S.cap} a day, so the rest wait their turn` : ''}. ` : ''}${S.repaired ? `${S.repaired} repaired so far.` : ''}</p>
    <div class="row"><button type="button" data-nav="today">Back to Today</button>${more ? `<button type="button" class="alt" data-act="rq-more" data-n="${more}">Do ${more} more</button>` : ''}<button type="button" class="link" data-nav="blindspots">See the queue</button></div>`;
  }
  const q = rqGet(cur.k), x = RQ.rec(st, cur.k);
  const head = `<div class="sprint-bar"><span class="small"><b>Review</b> · ${rq.i + 1} of ${rq.list.length}${cur.retry ? ' · Second look' : ''}</span><button type="button" class="link" data-act="rq-exit">Stop here</button></div>`;
  if (!q) return head + '<p>This question is no longer in the app.</p><button type="button" data-act="rq-next">Next</button>';
  const eyebrow = `<p class="eyebrow">${rq.shift ? 'Shift event · ' : ''}${esc(q.from)}${q.type === 'item' ? ' · ' + esc(q.title) + ' · ' + esc(tname(q.it)) : q.type === 'card' ? ' · ' + esc(q.c.system) : ''}${x && !rq.fb ? ` · ${esc(RQ_WHY[x.why])}` : !x && !cur.retry && !rq.shift ? ' · Spaced check' : ''}</p>`;
  return head + eyebrow + (q.type === 'card' ? rqCard(cur, q) : q.type === 'item' ? rqItem(cur, q) : rqComm(cur, q));
}
function rqPage() {
  if (!RQ) return '<p class="muted">Recall Queue unavailable.</p>';
  const S = rqSum(), t = E.today(st), m = st.recall ? st.recall.items : {}, due = RQ.due(st, t, rqElig), later = RQ.open(st, rqElig).filter(k => m[k].due > t).sort((a, b) => m[a].due < m[b].due ? -1 : m[a].due > m[b].due ? 1 : a < b ? -1 : 1);
  const li = k => { const q = rqGet(k), x = m[k]; return `<li><div><b>${esc(q.title)}</b><br><span class="small muted">${esc(q.from)}${q.type === 'card' ? ' · round ' + (q.idx + 1) : ''} · ${esc(RQ_WHY[x.why])}${x.step && x.why !== 'unsure' || x.right ? ` · step ${x.step} of ${RQ.GAPS.length}` : ''}</span></div><span class="small rq-when">${x.due <= t ? '<b>Due</b>' : esc(rqDay(x.due).replace(/^on /, ''))}</span></li>`; };
  const list = (L, n) => `<ul class="dset rq-dset">${L.slice(0, n).map(li).join('')}</ul>${L.length > n ? `<p class="small muted">and ${L.length - n} more</p>` : ''}`;
  const amb = SP ? Object.values(st.blindSpots || {}).filter(b => b && b.ambiguous > 0 && RQ_ITEMS[b.itemId]) : [];
  return `<h1>Recall Queue</h1>
  <p class="muted">Everything you miss in cards, cases, sprints and delegation comes back here: after 1 day, then 3, 8, 15 and 30. Five right answers on five different days repair it.</p>
  <section class="panel" style="margin:12px 0"><h2 style="margin:0 0 6px">${S.now ? `${S.now} for today` : S.doneToday ? 'Done for today' : 'Nothing due today'}</h2>
    <p class="small" style="margin:0 0 10px">${S.open} in the queue · ${S.repaired} repaired${S.due > S.now ? ` · ${S.due - S.now} more waiting their turn` : ''}</p>
    ${S.due ? `<div class="row" style="gap:10px">${S.now ? `<button type="button" data-act="rq-start">Start review</button>` : `<button type="button" data-act="rq-more" data-n="${Math.min(5, S.due)}">Do ${Math.min(5, S.due)} more</button>`}${S.now > RQ.TIRED ? `<button type="button" class="alt" data-act="rq-tired">Just ${RQ.TIRED}, I’m tired</button>` : ''}</div>` : ''}
    <p class="small" style="margin:12px 0 4px"><b>Daily limit</b></p><div class="row" style="gap:6px" role="group" aria-label="Daily limit">${RQ.CAPS.map(c => `<button type="button" class="fchip" data-act="rq-cap" data-n="${c[1]}" aria-pressed="${S.cap === c[1]}">${c[0]} · ${c[1]}</button>`).join('')}</div>
    <p class="small muted" style="margin:6px 0 0">Nothing is lost if you skip days. The limit stays the same when you come back.${/^\d{4}/.test(st.settings.examDate) ? ' Gaps shrink as your exam date gets closer.' : ''}</p></section>
  ${due.length ? `<h2>Due</h2>${list(due, 20)}` : ''}${later.length ? `<h2>Coming up</h2>${list(later, 20)}` : ''}
  ${!S.open ? '<section class="panel"><p class="small muted" style="margin:0">The queue is empty. Miss a question anywhere and it will show up here tomorrow.</p></section>' : ''}
  ${amb.length ? `<h2>Flagged as unclear</h2><ul class="dset">${amb.map(b => { const cs = RQ_ITEMS[b.itemId], it = cs.items.find(x => x.id === b.itemId); return `<li><span class="nd" aria-hidden="true">?</span><div><b>${esc(cs.title)}</b><br><span class="small muted">${esc(it.stem.slice(0, 120))}</span></div><button type="button" class="alt small-btn" data-file="${esc(cs.id)}">Open case</button></li>`; }).join('')}</ul>` : ''}`;
}


/* ---------- Readiness ladder, card frames and the Readiness Board (logic in ready.js, R45.0) ---------- */
const RD = window.READY;
const RD_CTX = RD ? RD.build(window.HY_V054 ? HY_V054.HY_CARDS : [], window.CASES || [], window.REGISTRY) : null;
const RD_AREA = RD ? Object.fromEntries(RD.AREAS.map(a => [a[0], a])) : {};
let frameUp = null;   // the best frame rise not yet shown: { k, from, to }
const rdKeyOf = k => { const p = String(k).split(':'); return p[0] === 'card' && p[1] ? 'c:' + p[1] : p[0] === 'item' && p[1] ? 'i:' + p[1] : null; };
function rdNote(s, k, ok, unaided, sure) {
  if (!RD || !k || !RD_CTX.area[k]) return s;
  const r = RD.note(s, k, { ok: !!ok, unaided: !!unaided, sure: typeof sure === 'boolean' ? sure : undefined }, E.today(s), RD_CTX);
  r.ups.forEach(u => { if (!frameUp || u.to > frameUp.to || (u.to === frameUp.to && u.k === k)) frameUp = u; });
  if (!r.ups.length && !r.downs.length) return r.st;
  let n = bnSweep(r.st);
  // R46.0: a frame up can raise the level. The level shown never drops, so only a new peak counts.
  if (NR && r.ups.length) {
    const was = NR.clean(s.nurse).peak, lifted = NR.lift(n, RD, RD_CTX), now = NR.clean(lifted.nurse).peak;
    if (now > was) { const u = r.ups.slice().sort((a, b) => b.to - a.to)[0]; levelUp = { from: was, to: now, k: u.k, frame: u.to }; }
    n = lifted;
  }
  return n;
}
function rdBoot() {
  if (!RD) return;
  const ui = window.HY_V054 ? HY_V054.loadUi() : {}, best = {}, items = {};
  Object.keys(st.files || {}).forEach(id => { const f = st.files[id]; if (f && f.closed) best[id] = f.best; });
  (window.CASES || []).forEach(cs => { items[cs.id] = (cs.items || []).map(x => x.id); });
  const s = RD.seed(st, E.today(st), { hyStats: ui.arcadeStats || {}, hyGlances: ui.glances || {}, closedBest: best, caseItems: items });
  if (JSON.stringify(s.ready) !== JSON.stringify(st.ready)) { st = s; if (ls) E.save(ls, st); }
}
const rdStep = k => RD ? RD.step(st, k, RD_CTX) : 0;
function rdCounts(keys) { return RD ? RD.counts(st, keys || RD_CTX.keys, RD_CTX) : [0, 0, 0, 0, 0]; }
function rdName(k) {
  if (k.charAt(0) === 'c') { const c = window.HY_V054 && HY_V054.HY_CARDS.find(x => x.id === k.slice(2)); return c ? { title: c.title, from: c.system, card: true } : { title: k.slice(2), from: 'Card', card: true }; }
  const cs = RQ_ITEMS[k.slice(2)], it = cs && cs.items.find(x => x.id === k.slice(2));
  return { title: it ? it.stem : k.slice(2), from: cs ? 'Case question · ' + cs.title : 'Case question', card: false };
}
// Open misses stay with the Recall Queue; spaced checks never double them up.
function rdSkip() {
  const m = (st.recall && st.recall.items) || {}, open = {};
  Object.keys(m).forEach(k => { if (!m[k].done) { const r = rdKeyOf(k); if (r) open[r] = 1; } });
  return k => !!open[k] || !RD_CTX.area[k];
}
// A spaced check asks a card round the learner has already met, rotating through them.
function rdAsk(k) {
  if (k.charAt(0) === 'i') return 'item:' + k.slice(2);
  const cid = k.slice(2), x = RD.rec(st, k), ui = window.HY_V054 ? HY_V054.loadUi() : {}, g = Math.max(1, Math.min(5, (ui.glances || {})[cid] || 1));
  return 'card:' + cid + ':' + ((x ? x.n : 0) % g);
}
function rvChecks() { if (!RD || !RQ) return []; return RD.checks(st, E.today(st), RD_CTX, rdSkip()).map(c => ({ k: rdAsk(c.k), c })).filter(x => rqElig(x.k)); }
function rvSum() {
  const S = rqSum(); if (!RD) return Object.assign({ checks: 0, total: S.due }, S);
  const n = rvChecks().length, left = RQ.left(st, E.today(st));
  return Object.assign({}, S, { checks: n, total: S.due + n, now: Math.min(S.due + n, left) });
}
// Misses first, then spaced checks, then same-day second looks.
function rvList(max) {
  const t = E.today(st), n = max == null ? RQ.left(st, t) : max, list = RQ.session(st, t, rqElig, rqGroup, max);
  const fresh = list.filter(x => !x.retry), again = list.filter(x => x.retry);
  if (RD && fresh.length < n) { const have = new Set(list.map(x => x.k)); rvChecks().filter(x => !have.has(x.k)).slice(0, n - fresh.length).forEach(x => { have.add(x.k); fresh.push({ k: x.k, retry: false, check: true }); }); }
  return fresh.concat(again);
}
const rdPct = (a, b) => b ? Math.round(100 * a / b) : 0;
function rdChip(s, extra) { return `<span class="rd-chip rd-c${s}">${esc(RD.FRAMES[s])} · ${esc(RD.STEPS[s])}${extra ? ' · ' + esc(extra) : ''}</span>`; }
function rdDay(d) { const [y, m, x] = d.split('-').map(Number); return new Date(y, m - 1, x).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); }
function rdNextLine(k) {
  const nx = RD.next(st, k, RD_CTX), t = E.today(st);
  if (!nx.on) return nx.text;
  return nx.on <= t ? nx.text.replace('on or after this day', 'today') : nx.text.replace('on or after this day', 'on or after ' + rdDay(nx.on));
}
function rdSegs(c, tone) {
  const tot = c.reduce((a, b) => a + b, 0) || 1;
  return [4, 3, 2, 1].map(s => c[s] ? `<span class="rd-seg rd-s${s}${tone ? ' ' + tone : ''}" style="width:${(100 * c[s] / tot).toFixed(1)}%"></span>` : '').join('');
}
function rdHeroBar() {
  if (!RD) return '';
  const c = rdCounts(), w = RD.week(st, E.today(st)), tot = RD_CTX.keys.length, up = w.r + w.h;
  return `<a href="#ready" class="rd-hbar" data-nav="ready" aria-label="Readiness Board: ${c[4]} Holo, ${c[3]} Rare, ${c[2]} Uncommon, ${c[1]} Common, ${c[0]} new, of ${tot}">
    <span class="rd-hbar-top"><b>Holo ${c[4]} · Rare ${c[3]}</b>${up ? `<span class="rd-up">+${up} this week</span>` : ''}</span>
    <span class="rd-bar rd-bar-hero" aria-hidden="true">${rdSegs(c, 'on-dark')}</span>
    <span class="rd-hbar-foot"><span>of ${tot} cards and questions</span><span>Readiness Board ›</span></span></a>`;
}
function rdTodayBar(S) {
  if (!RQ) return '';
  const cap = S.cap, done = S.doneToday, on = Math.min(done, cap);
  return `<div class="rd-today"><div class="rd-ticks" role="img" aria-label="Today: ${on} of ${cap} reviews done">${Array.from({ length: cap }, (_, i) => `<span${i < on ? ' class="on"' : ''}></span>`).join('')}</div>
    <p class="rd-today-t">Today ${on} of ${cap}${done > cap ? ` · ${done - cap} extra` : ''} · stopping early is fine</p></div>`;
}
// The Today card shows its frame and what moves it up next.
function rdTodayCard(html) {
  if (!RD || !html || !window.HY_V054) return html;
  const k = 'c:' + HY_V054.loadUi().pinnedCardId, s = rdStep(k);
  return html.replace('<div class="hy-sticky-card">', `<div class="hy-sticky-card rd-card rd-f${s}">`)
    .replace('<div class="hy-gdots">', `<p class="rd-cardnext">${rdChip(s)} <span>${esc(rdNextLine(k))}</span></p><div class="hy-gdots">`);
}
const RD_RULES = ['Seen once', 'Right with no hint', 'Right with no hint again, 7+ days later', 'Right with no hint 21+ days later, and a linked case question right'];
function rdFrameRules() {
  return `<div class="rd-frames">${[1, 2, 3, 4].map(s => `<div class="rd-mini rd-f${s}"><b>${RD.FRAMES[s]}</b><span class="rd-mini-step">${RD.STEPS[s]}</span><span>${RD_RULES[s - 1]}</span></div>`).join('')}</div>`;
}
function rdBeds() {
  const by = {}; RD.AREAS.forEach(a => by[a[0]] = []); RD_CTX.keys.forEach(k => by[RD_CTX.area[k]].push(k));
  return RD.AREAS.map(a => { const L = by[a[0]], c = rdCounts(L), held = c[3] + c[4]; return { a, keys: L, c, held, lamp: RD.lamp(held, L.length) }; });
}
function rdDimmest(beds) { return beds.slice().sort((x, y) => x.lamp.pct - y.lamp.pct || y.a[3] - x.a[3])[0]; }
const RD_BED = '<svg width="34" height="22" viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3v17M2 14h30v6M2 10h9a3 3 0 0 1 3 3v1M14 9h14a4 4 0 0 1 4 4v1"/></svg>';
const RD_CJ = ['Recognize cues', 'Analyze cues', 'Prioritize hypotheses', 'Generate solutions', 'Take action', 'Evaluate outcomes'];
function rdJudgement() {
  const rows = RD_CJ.map(name => ({ name, n: 0, held: 0 }));
  Object.keys(RQ_ITEMS).forEach(id => { const it = RQ_ITEMS[id].items.find(x => x.id === id), r = it && rows.find(x => x.name === it.cjmm), k = 'i:' + id; if (!r || !RD.rec(st, k)) return; r.n++; if (rdStep(k) >= 3) r.held++; });
  const ready = rows.filter(r => r.n >= 3);
  if (!ready.length) return `<section class="panel rd-panel"><h2>Judgement steps</h2><p class="small muted" style="margin:0">Answer a few case questions and this shows which clinical judgement step holds up best after a gap.</p></section>`;
  rows.forEach(r => r.pct = r.n >= 3 ? rdPct(r.held, r.n) : null);
  const weak = ready.slice().sort((a, b) => a.pct - b.pct)[0], C = 2 * Math.PI * 52, seg = C / 6, g = 3;
  const ring = rows.map((r, i) => `<circle cx="64" cy="64" r="52" fill="none" class="rd-ring-seg" stroke-opacity="${r.pct == null ? 0.12 : (0.25 + 0.7 * r.pct / 100).toFixed(2)}" stroke-width="14" stroke-dasharray="${(seg - g).toFixed(1)} ${(C - seg + g).toFixed(1)}" stroke-dashoffset="${(-seg * i).toFixed(1)}" transform="rotate(-90 64 64)"/>`).join('');
  return `<section class="panel rd-panel"><h2>Judgement steps</h2><div class="rd-jrow">
    <svg class="rd-ring" width="128" height="128" viewBox="0 0 128 128" role="img" aria-label="Six clinical judgement steps; weakest is ${esc(weak.name)} at ${weak.pct}%"><circle cx="64" cy="64" r="52" fill="none" class="rd-ring-bg" stroke-width="14"/>${ring}<text x="64" y="60" text-anchor="middle" class="rd-ring-t1">Weakest</text><text x="64" y="76" text-anchor="middle" class="rd-ring-t2">${esc(weak.name.split(' ')[0])}</text></svg>
    <div class="rd-jlist">${rows.map((r, i) => `<div class="${r === weak ? 'weak' : ''}"><span>${i + 1}. ${esc(r.name)}</span><span>${r.pct == null ? '–' : r.pct + '%'}</span></div>`).join('')}</div></div>
    <p class="small muted" style="margin:8px 0 0">Of the case questions you have answered, the share now Rare or Holo, by judgement step. A dash means fewer than 3 answered.</p></section>`;
}
function readyView() {
  if (!RD) return '<h1>Readiness Board</h1><p class="muted">Readiness Board unavailable.</p>';
  const c = rdCounts(), tot = RD_CTX.keys.length, w = RD.week(st, E.today(st)), beds = rdBeds(), dim = rdDimmest(beds), lo = Math.min(...beds.map(b => b.lamp.pct)), hi = Math.max(...beds.map(b => b.lamp.pct));
  const leg = [[4, w.h], [3, w.r], [2, 0], [1, 0], [0, 0]].map(([s, d]) => `<span class="rd-leg"><span class="rd-sw rd-s${s}"></span>${s ? RD.FRAMES[s] : 'New'} ${c[s]}${d ? ` <b class="rd-up2">+${d}</b>` : ''}</span>`).join('');
  const bedHtml = beds.map(b => {
    const op = hi > lo ? 0.18 + 0.78 * (b.lamp.pct - lo) / (hi - lo) : b.lamp.pct ? 0.6 : 0.18, isDim = b === dim && b.keys.length;
    return `<div class="rd-bed${isDim ? ' dim' : ''}"><div class="rd-bed-top">${RD_BED}<span class="rd-lamp" style="opacity:${op.toFixed(2)}" role="img" aria-label="Lamp ${b.lamp.pct}% lit"></span></div>
      <div class="rd-bed-name">${esc(b.a[1])}</div>
      <div class="rd-bed-pct"><span>${b.lamp.pct}%</span><span class="small muted">Rare or Holo</span></div>
      <div class="rd-bed-bar"><i style="width:${b.lamp.pct}%"></i></div>
      <div class="rd-bed-need">${b.lamp.need ? `${b.lamp.need} more Rare to brighten` : 'Lamp fully lit'}</div>
      <div class="small muted rd-bed-meta">${b.a[2]}–${b.a[3]}% of exam · ${b.keys.length} items${isDim ? ' · dimmest' : ''}</div>${bnBedLine(b.a[0])}</div>`;
  }).join('');
  return `<h1>Readiness Board</h1>
  <p class="muted" style="margin-top:0">What you still know after a gap, by exam area. Every card and case question carries a frame that only moves up when you answer without help.</p>
  <section class="panel rd-panel"><div class="rd-total"><b>${c[3] + c[4]} of ${tot} cards and questions are Rare or Holo</b></div>
    <div class="rd-bar" role="img" aria-label="${c[4]} Holo, ${c[3]} Rare, ${c[2]} Uncommon, ${c[1]} Common, ${c[0]} new">${rdSegs(c)}</div>
    <div class="rd-legend">${leg}</div>${w.d ? `<p class="small muted" style="margin:6px 0 0">${w.d} slipped back this week after a miss. They keep at least Uncommon and their clock restarts.</p>` : ''}</section>
  <h2 class="rd-h2">Card frames</h2><p class="small muted rd-sub">Earned by answering, never drawn by chance. Only answers without a hint move a frame up; hints still help, that answer just doesn’t count toward it.</p>${rdFrameRules()}
  ${bnWeekPanel()}
  <h2 class="rd-h2">The ward</h2><p class="small muted rd-sub">8 beds, one per exam area, biggest exam share first. A lamp brightens as more of its cards and questions reach Rare. Each bed’s cards sit in small bundles of linked topics; open a bed to see its bay.</p>
  <div class="rd-beds">${bedHtml}</div>
  ${(() => { const fa = RD.focusArea(st, E.today(st)); return fa ? `<p class="small" style="margin:14px 0 6px">This week’s focus: <b>${esc(RD_AREA[fa][1])}</b></p><div class="row" style="margin:0 0 14px;gap:10px"><button type="button" data-act="rd-bed" data-a="${esc(fa)}">Review 5 from your focus bed</button><button type="button" class="alt" data-act="rd-unfocus">Drop the focus</button></div>` : `<div class="row" style="margin:14px 0"><button type="button" data-act="rd-bed" data-a="${esc(dim.a[0])}">Review 5 from the dimmest bed</button></div>`; })()}
  <div class="row" style="margin:0 0 14px"><button type="button" class="alt" data-nav="week">Weekly Shift Report ›</button></div>
  ${rdJudgement()}
  <p class="small muted">An item is one high-yield card or one case question. Which exam area each of the 210 cards belongs to, and which case questions count as its topic, is a draft mapping for review, like the rest of this Study Preview.</p>`;
}
// Five from one bed: due misses, then spaced checks, then Seen, then new.
function rdBedStart(code, n) {
  const t = E.today(st), inBed = k => { const r = rdKeyOf(k); return r && RD_CTX.area[r] === code; }, out = [], have = new Set();
  const take = k => { if (out.length < n && k && rqElig(k) && !have.has(k)) { have.add(k); out.push({ k, retry: false }); } };
  RQ.due(st, t, rqElig).filter(inBed).forEach(take);
  rvChecks().filter(x => inBed(x.k)).forEach(x => take(x.k));
  const keys = RD_CTX.keys.filter(k => RD_CTX.area[k] === code), fresh = k => { const x = RD.rec(st, k); return !x || x.l !== t; };
  keys.filter(k => rdStep(k) === 1 && fresh(k)).forEach(k => take(rdAsk(k)));
  keys.filter(k => rdStep(k) === 0).sort((a, b) => (hsh(t + a) % 9973) - (hsh(t + b) % 9973) || (a < b ? -1 : 1)).forEach(k => take(rdAsk(k)));
  if (!out.length) { const nt = document.getElementById('note'); if (nt) nt.textContent = 'Everything in this bed was answered today. Come back tomorrow.'; return; }
  rq = { list: RQ.spread(out.map(x => x.k), rqGroup).map(k => ({ k, retry: false })), i: 0, log: [] }; rqFresh(); view = 'rq'; render(true); window.scrollTo(0, 0);
}
function frameSheet() {
  const u = frameUp, k = u.k, x = RD.rec(st, k), nm = rdName(k), bed = rdBeds().find(b => b.a[0] === RD_CTX.area[k]);
  const days = x && x.ok.length ? Math.max(0, Math.round((Date.parse(x.ok[x.ok.length - 1]) - Date.parse(x.ok[0])) / 86400000)) : 0;
  const head = u.to === 4 ? 'Locked in: you still knew it three weeks on.' : 'You still knew it after a week. That counts as Held.';
  const track = [1, 2, 3, 4].map(s => `<div class="rd-tk${s < u.to ? ' done' : s === u.to ? ' now' : ''}"><span class="rd-dot rd-s${s}"></span><span><b>${RD.FRAMES[s]}</b><br>${RD.STEPS[s]}</span></div>`).join('');
  const before = bed ? RD.lamp(bed.held - (u.from < 3 ? 1 : 0), bed.keys.length).pct : 0;
  return `<div class="rd-sheet" role="dialog" aria-modal="true" aria-labelledby="fuh"><div class="rd-sheet-in">
    <p class="rd-eyebrow">Frame up</p><h2 id="fuh" tabindex="-1">${esc(RD.FRAMES[u.from])} → ${esc(RD.FRAMES[u.to])}</h2><p class="small" style="margin:0 0 12px">${head}</p>
    <div class="rd-fcard rd-f${u.to}"><div class="rd-fcard-top"><span class="rd-eyebrow2">${esc(nm.from)}</span>${rdChip(u.to)}</div>
      <p class="rd-fcard-title">${esc(nm.title.length > 140 ? nm.title.slice(0, 137) + '…' : nm.title)}</p>
      <p class="small" style="margin:0">Right with no hint, ${days} day${days === 1 ? '' : 's'} after you first got it right without help.</p>
      ${x && x.ok.length ? `<p class="rd-dates">${x.ok.slice(0, 1).concat(x.ok.length > 2 ? [x.ok[x.ok.length - 2]] : [], x.ok.length > 1 ? [x.ok[x.ok.length - 1]] : []).map(d => `<span>Right ${esc(rdDay(d))}</span>`).join('')}</p>` : ''}</div>
    <div class="rd-track">${track}</div>
    <p class="small" style="margin:10px 0">${esc(rdNextLine(k))}</p>
    ${bed ? `<p class="small rd-bedline"><span class="rd-lamp sm" aria-hidden="true"></span><span><b>${esc(bed.a[1])}</b> ${u.from < 3 ? `${before}% → ${bed.lamp.pct}% Rare or Holo${bed.lamp.need ? ` · ${bed.lamp.need} more to brighten the lamp` : ''}` : `now ${bed.c[4]} Holo of ${bed.keys.length}`}</span></p>` : ''}
    <div class="row" style="gap:10px;margin-top:12px"><button type="button" data-act="fu-close">Keep going</button><button type="button" class="alt" data-act="fu-board">Readiness Board</button></div>
  </div></div>`;
}


/* ---------- R45.1: night chest, Weekly Shift Report, weekly focus (data in ready.js) ---------- */
let chestOpen = false, chestN = 0;    // the opened-chest sheet is showing, and how many lamps it held
let repWhich = null;      // 'this' or 'last' on the Shift Report
const RD_COMPANION = 'Mara (night nurse)';
function rdJudgeRows() {
  const rows = RD_CJ.map(name => ({ name, n: 0, held: 0, pct: null }));
  Object.keys(RQ_ITEMS).forEach(id => { const it = RQ_ITEMS[id].items.find(x => x.id === id), r = it && rows.find(x => x.name === it.cjmm), k = 'i:' + id; if (!r || !RD.rec(st, k)) return; r.n++; if (rdStep(k) >= 3) r.held++; });
  rows.forEach(r => { r.pct = r.n >= 3 ? rdPct(r.held, r.n) : null; });
  return rows;
}
// First open of each week keeps a picture of the judgement steps and beds, so the report can show change.
function rdSnap() {
  if (!RD) return;
  const w = RD.weekStart(E.today(st)); if (st.ready && st.ready.snaps && st.ready.snaps[w]) return;
  const b = {}; rdBeds().forEach(x => { b[x.a[0]] = x.lamp.pct; });
  st = RD.setSnap(st, w, { j: rdJudgeRows().map(r => r.pct), b }); if (ls) E.save(ls, st);
}
function rdChestCard() {
  if (!RD || !RQ) return '';
  const t = E.today(st), L = RD.lamps(st, t); if (!L.n || (st.ready.chest && st.ready.chest.o === t)) return '';
  const when = !L.since && L.days > 1 ? 'are waiting in the chest' : L.days > 1 || (L.since && RD.add(L.since, 1) < RD.add(t, -1)) ? 'went in since you last opened it' : 'went in overnight';
  return `<section class="rd-chest" aria-labelledby="rdch"><span class="rd-chest-art" aria-hidden="true">${rdChestSvg(L.n, false)}</span>
    <div class="rd-chest-txt"><p class="rd-eyebrow">Night chest</p><h2 id="rdch">${L.n} lamp${L.n === 1 ? '' : 's'} ${L.n === 1 ? when.replace('are waiting', 'is waiting') : when}</h2>
    <p class="small muted" style="margin:0">One for each answer you got right without help.</p></div>
    <button type="button" data-act="chest-open">Open</button></section>`;
}
function rdChestSvg(n, open) {
  const lights = open ? Array.from({ length: Math.min(n, 10) }, (_, i) => `<circle cx="${22 + (i % 5) * 13}" cy="${34 + Math.floor(i / 5) * 11}" r="4.2" fill="#F4D58D" stroke="#C9821F" stroke-width="1"/>`).join('') : '';
  const lid = open ? '<path d="M10 30 L18 8 L80 8 L88 30 Z" fill="#B9874A" stroke="#6B4A1C" stroke-width="2.4" stroke-linejoin="round"/>' : '<path d="M10 34 Q10 14 30 14 L68 14 Q88 14 88 34 Z" fill="#B9874A" stroke="#6B4A1C" stroke-width="2.4"/>';
  return `<svg viewBox="0 0 98 84" width="100%" height="100%">${lid}${open ? '<ellipse cx="49" cy="34" rx="34" ry="10" fill="#FFE9B0" opacity="0.9"/>' + lights : ''}<rect x="10" y="34" width="78" height="42" rx="5" fill="#C99A5B" stroke="#6B4A1C" stroke-width="2.4"/><rect x="43" y="44" width="12" height="14" rx="2" fill="#F0B04A" stroke="#6B4A1C" stroke-width="2"/></svg>`;
}
// What today's round holds, in the order the review runs it.
function rdRound() {
  const list = RQ ? rvList() : [], misses = list.filter(x => !x.retry && !x.check).length, checks = list.filter(x => x.check), again = list.filter(x => x.retry).length;
  const could = []; const want = new Set(checks.map(x => x.k));
  rvChecks().forEach(x => { if (want.has(x.k) && could.length < 3 && x.c.step >= 2) could.push({ k: x.c.for, to: x.c.step + 1 }); });
  return { total: list.length, misses, checks: checks.length, again, could };
}
function rdCompanion(R, t) {
  const holo = R.could.find(c => c.to === 4), first = R.could[0];
  if (!R.total) return RQ && RQ.left(st, t) === 0 ? 'Today’s review limit is already done. Everything else keeps until tomorrow.' : 'Nothing is due today; your frames are holding. A new card or a case file is the way forward.';
  if (holo) return `One of yours could be locked in today: ${rdName(holo.k).title.slice(0, 70)}. Worth a look first.`;
  if (first) return `${rdName(first.k).title.slice(0, 70)} could reach ${RD.FRAMES[first.to]} today if you get it without help.`;
  if (R.misses) return `${R.misses} from the last few days came back. Start there while it’s quiet.`;
  return ['Quiet night. The round is ready when you are.', 'Nothing urgent overnight. A short round keeps things fresh.'][hsh(t) % 2];
}
function rdChestSheet() {
  const t = E.today(st), R = rdRound();
  const rows = [[R.checks, 'spaced check', 'cards and questions whose next frame can be earned today'], [R.misses, 'missed question', 'back on their due day'], [R.again, 'second look', 'from earlier misses']].filter(r => r[0]);
  return `<div class="rd-sheet" role="dialog" aria-modal="true" aria-labelledby="chh"><div class="rd-sheet-in">
    <div class="rd-chest-head"><span class="rd-chest-art lg" aria-hidden="true">${rdChestSvg(chestN, true)}</span><div><p class="rd-eyebrow">Night chest · opened</p><h2 id="chh" tabindex="-1">${R.total ? 'Today’s round is ready' : 'All done for today'}</h2><p class="small muted" style="margin:0">${chestN} lamp${chestN === 1 ? '' : 's'} from answers right without help</p></div></div>
    <p class="rd-companion"><b>${RD_COMPANION}:</b> “${esc(rdCompanion(R, t))}”</p>
    ${R.total ? `<section class="panel rd-panel"><p class="rd-label">In the chest · ${R.total} review${R.total === 1 ? '' : 's'}</p>${rows.map(r => `<div class="rd-crow"><b class="rd-cn">${r[0]}</b><span><b>${r[1]}${r[0] === 1 ? '' : 's'}</b> · ${r[2]}</span></div>`).join('')}</section>` : ''}
    ${R.could.length ? `<section class="panel rd-panel"><p class="rd-label">Could frame up today</p>${R.could.map(c => `<div class="rd-crow2"><span>${esc(rdName(c.k).title.slice(0, 80))}</span><span class="rd-chip rd-c${c.to}">could reach ${RD.FRAMES[c.to]}</span></div>`).join('')}</section>` : ''}
    <p class="small muted">The chest holds no new facts and nothing random: it opens reviews that are already due. More lamps never mean more rewards, only a record of your answers.</p>
    <div class="row" style="gap:10px">${R.total ? `<button type="button" data-act="chest-go">Start today’s round</button>${R.total > RQ.TIRED ? `<button type="button" class="alt" data-act="chest-3">Just ${RQ.TIRED}</button>` : ''}` : ''}<button type="button" class="alt" data-act="chest-close">${R.total ? 'Later' : 'Close'}</button></div>
  </div></div>`;
}
// Monday onwards, until opened: last week's report waits on Today.
function rdReportStrip() {
  if (!RD) return '';
  const t = E.today(st), w = RD.weekStart(t), lw = RD.add(w, -7), S = RD.span(st, lw, RD.add(w, -1));
  if (!S.a || (st.ready && st.ready.rep === w)) return '';
  return `<button type="button" class="rd-strip" data-act="rep-open">Your week is in · ${S.r + S.h} moved up to Rare or Holo <span aria-hidden="true">›</span></button>`;
}
function rdWeekLabel(a, b) { return `${rdDay(a)} – ${rdDay(b)}`; }
function weekView() {
  if (!RD) return '<h1>Weekly Shift Report</h1><p class="muted">Unavailable.</p>';
  const t = E.today(st), w = RD.weekStart(t), lw = RD.add(w, -7);
  const which = repWhich || (RD.span(st, lw, RD.add(w, -1)).a && t < RD.add(w, 3) ? 'last' : 'this');
  const a = which === 'last' ? lw : w, b = which === 'last' ? RD.add(w, -1) : t, S = RD.span(st, a, b);
  const snaps = st.ready.snaps || {}, before = snaps[a], after = which === 'last' ? snaps[w] : null;
  const beds = rdBeds(), nowJ = rdJudgeRows(), fa = RD.focusArea(st, t);
  const afterB = x => after ? after.b[x.a[0]] : x.lamp.pct, afterJ = i => after ? after.j[i] : nowJ[i].pct;
  const delta = (x, y) => x == null || y == null ? '' : ` <span class="muted">(${y - x > 0 ? '+' : y - x < 0 ? '−' : ''}${Math.abs(y - x)})</span>`;
  const dayRow = Array.from({ length: 7 }, (_, i) => { const d = RD.add(a, i), on = S.days.includes(d), fut = d > t; return `<span class="rd-dd${on ? ' on' : ''}${fut ? ' fut' : ''}" title="${esc(rdDay(d))}">${'MTWTFSS'[i]}</span>`; }).join('');
  const up = S.r + S.h, slip = S.dk.slice(-10);
  const dim = beds.filter(x => x.keys.length).sort((x, y) => afterB(x) - afterB(y)).slice(0, 3);
  const sw = {}; S.sw.forEach(k => { if (k.charAt(0) !== 'i') return; const id = k.slice(2), cs = RQ_ITEMS[id], it = cs && cs.items.find(x => x.id === id); if (it && it.cjmm) sw[it.cjmm] = (sw[it.cjmm] || 0) + 1; });
  const swTop = Object.keys(sw).sort((x, y) => sw[y] - sw[x])[0];
  const pctS = S.s1 ? rdPct(S.s1r, S.s1) : null, pctN = S.s0 ? rdPct(S.s0r, S.s0) : null;
  const line = S.a ? `${up} card${up === 1 ? '' : 's'} and question${up === 1 ? '' : 's'} moved up to Rare or Holo.${S.d ? ` ${S.d} slipped back.` : ''}${dim[0] ? ` ${dim[0].a[1]} is the dimmest bed.` : ''}` : (which === 'last' ? 'No answers last week. Nothing is lost; your frames and beds are as you left them.' : 'Nothing answered yet this week. Your frames and beds are as you left them.');
  const nextArea = dim[0] && dim[0].a[0];
  return `<h1>Weekly Shift Report</h1>
  <div class="row" style="gap:8px;margin:0 0 12px" role="group" aria-label="Which week"><button type="button" class="${which === 'this' ? '' : 'alt'}" data-act="rep-week" data-w="this" aria-pressed="${which === 'this'}">This week</button><button type="button" class="${which === 'last' ? '' : 'alt'}" data-act="rep-week" data-w="last" aria-pressed="${which === 'last'}">Last week</button></div>
  <p class="small muted" style="margin-top:0">${esc(rdWeekLabel(a, which === 'last' ? b : RD.add(w, 6)))}${which === 'this' ? ' · so far' : ''}</p>
  <section class="rd-wline"><p class="rd-eyebrow">Your week in one line</p><p class="rd-wline-t">${esc(line)}</p></section>
  <section class="panel rd-panel"><h2>Days on the ward</h2><div class="rd-days">${dayRow}</div>
    <p class="small muted" style="margin:8px 0 0">${S.days.length} of 7 days · ${S.a} answer${S.a === 1 ? '' : 's'}. There is no streak to keep: missed days cost nothing.</p></section>
  <section class="panel rd-panel"><h2>Moved up</h2>
    ${[[4, S.h, 'Locked in, still right 21+ days on'], [3, S.r, 'Held, still right 7+ days on'], [2, S.l, 'Learned, right without help']].map(([s, n, txt]) => `<div class="rd-wrow"><span class="rd-sw rd-s${s}"></span><span class="rd-wrow-t"><b>${RD.FRAMES[s]}</b> · ${txt}</span><b class="rd-wn">+${n}</b></div>`).join('')}</section>
  <section class="panel rd-panel"><h2>Slipped back</h2>
    ${slip.length ? `<p class="small muted" style="margin:0 0 6px">A miss restarts the clock. These keep at least Uncommon and come back as reviews.</p>${slip.map(x => `<div class="rd-wrow2"><span>${esc(rdName(x[0]).title.slice(0, 70))}</span><span class="muted">${RD.FRAMES[x[1]]} → ${RD.FRAMES[x[2]]}</span></div>`).join('')}<div class="row" style="margin-top:10px"><button type="button" class="alt" data-act="rep-slipped" data-w="${which}">Review ${slip.length === 1 ? 'it' : `these ${slip.length}`} now</button></div>` : '<p class="small muted" style="margin:0">Nothing slipped back. Every Rare and Holo frame held.</p>'}</section>
  <section class="panel rd-panel"><h2>Dimmest beds</h2><p class="small muted" style="margin:0 0 6px">Share at Rare or Holo${before ? ` (change ${which === 'last' ? 'over the week' : 'since your first visit this week'})` : ''}</p>
    ${dim.map((x, i) => `<div class="rd-wbed"><div class="rd-wrow2"><span${i === 0 ? ' class="rd-weak"' : ''}>${esc(x.a[1])}</span><span><b>${afterB(x)}%</b>${before ? delta(before.b[x.a[0]], afterB(x)) : ''}</span></div><div class="rd-bed-bar"><i style="width:${afterB(x)}%"></i></div></div>`).join('')}</section>
  <section class="panel rd-panel"><h2>Can you trust “Sure”?</h2>
    ${S.s1 + S.s0 ? `<div class="rd-trust"><div class="rd-tbox sure"><b>${pctS == null ? '–' : pctS + '%'}</b><span>of answers marked <b>Sure</b> were right (${S.s1r} of ${S.s1})</span></div><div class="rd-tbox"><b>${pctN == null ? '–' : pctN + '%'}</b><span>of answers marked <b>Not sure</b> were right (${S.s0r} of ${S.s0})</span></div></div>
    <p class="small muted" style="margin:8px 0 0">${S.s1 - S.s1r ? `${S.s1 - S.s1r} answer${S.s1 - S.s1r === 1 ? ' was' : 's were'} Sure and wrong${swTop ? `, mostly in ${esc(swTop)}` : ''}. Look at those first: confident errors stick.` : 'No confident errors this week.'}</p>` : '<p class="small muted" style="margin:0">Case questions in reviews and sprints ask whether you are sure. Answer a few to see this.</p>'}</section>
  <section class="panel rd-panel"><h2>Judgement steps</h2><p class="small muted" style="margin:0 0 6px">Share of answered case questions now Rare or Holo${before ? ' (change)' : ''}. A dash means fewer than 3 answered.</p>
    ${nowJ.map((r, i) => `<div class="rd-wrow2"><span>${i + 1}. ${esc(r.name)}</span><span><b>${afterJ(i) == null ? '–' : afterJ(i)}</b>${before ? delta(before.j[i], afterJ(i)) : ''}</span></div>`).join('')}</section>
  ${nextArea ? `<section class="panel rd-panel"><h2>${which === 'last' ? 'This week' : 'Rest of the week'}</h2>
    ${fa ? `<p style="margin:0 0 10px">Your focus: <b>${esc(RD_AREA[fa][1])}</b>. The Readiness Board’s bed button reviews from it.</p><div class="row"><button type="button" class="alt" data-act="rd-unfocus">Drop the focus</button></div>`
      : `<p style="margin:0 0 10px">Suggested focus: <b>${esc(RD_AREA[nextArea][1])}</b>. Five a day from that bed is the quickest way to brighten it.</p><div class="row"><button type="button" data-act="rd-focus" data-a="${esc(nextArea)}">Make it ${which === 'last' ? 'this' : 'the'} week’s focus</button></div><p class="small muted" style="margin:6px 0 0">Optional. You can change or drop it any day.</p>`}</section>` : ''}
  <p class="small muted">Weeks run Monday to Sunday on this device’s clock. Last week’s report waits on Today from Monday until you open it.</p>`;
}

/* ---------- Exam Hub, Focus Sprints & 2026 Blueprint ---------- */
function examHubView() {
  const liveCount = (window.CASES || []).reduce((s, c) => s + (c.items || []).length, 0);
  const hist = ((st.sprints && st.sprints.history) || []).slice().reverse().slice(0, 5);
  const busy = sprintRun && !sprintRun.done, tr = busy && sprintRun.train;
  return `<p class="rd-eyebrow2" style="margin:0 0 2px">Exam Sprint · end of shift</p>
  <h1 style="margin:0 0 6px">Charge nurse check</h1>
  <p class="muted" style="margin-top:0">End of shift: the charge nurse checks your calls. Live case questions from all 8 areas, mixed together. No hints, no Strategy Lens, and no feedback until the end, like the exam.</p>
  ${busy ? `<section class="panel" style="margin:12px 0" aria-labelledby="spr"><h2 id="spr" style="margin:0 0 6px">${tr ? 'Training in progress' : 'Check in progress'}</h2>
    <p class="small" style="margin:0 0 12px">${tr ? esc(sprintRun.train.step) + ' training, question' : 'Question'} ${sprintRun.idx + 1} of ${sprintRun.items.length}. Your answers are saved. Starting a check replaces it.</p>
    <div class="row" style="gap:10px"><button type="button" data-act="sp-resume">${tr ? 'Resume training' : 'Resume check'}</button><button type="button" class="alt" data-act="sp-discard">Discard it</button></div></section>` : ''}
  <section class="panel" style="margin:12px 0">
    <h2 style="margin:0 0 6px">Start a check</h2>
    <p class="small muted" style="margin:0 0 12px">${liveCount} questions across ${(window.CASES || []).length} Case Files. A practice score, never a pass prediction.</p>
    <div class="row" style="gap:10px">
      <button type="button" data-act="sp-start" data-n="10">10 questions</button>
      <button type="button" class="alt" data-act="sp-start" data-n="15">15 questions</button>
    </div>
  </section>
  ${hist.length ? `<section class="panel" style="margin-top:16px"><h2>Recent checks</h2><ul class="dset">${hist.map(h => `<li><div><b>${esc(rdDay(h.day))}</b> · ${h.count} questions · <b>${h.pct}%</b></div></li>`).join('')}</ul></section>` : ''}
  <p class="small muted" style="margin-top:12px">Every answer here is given without help, so it counts for your frames and judgement stats.</p>`;
}

function sprintView() {
  if (!sprintRun) return examHubView();
  if (sprintRun.done && sprintRun.train) return nrTrainDone();
  if (sprintRun.done && NR) return nrReportView();
  if (sprintRun.done) {
    let pts = 0, max = 0;
    const byCn = {};
    sprintRun.items.forEach((entry, i) => {
      const a = sprintRun.answers[i];
      if (!a) return;
      pts += a.score.points; max += a.score.max;
      if (!byCn[entry.cn]) byCn[entry.cn] = { pts: 0, max: 0, n: 0 };
      byCn[entry.cn].pts += a.score.points; byCn[entry.cn].max += a.score.max; byCn[entry.cn].n++;
    });
    const pct = max ? Math.round(100 * pts / max) : 0;
    return `<h1>Focus Sprint complete</h1>
    <p><span class="big">${pct}%</span> of points (${pts}/${max}) across ${sprintRun.items.length} mixed live items.</p>
    <p class="small muted">Practice set diagnostic only — never an NCLEX pass prediction.</p>
    <section class="panel" style="margin:12px 0"><h2>Category breakdown</h2>
    <table class="bp-table"><thead><tr><th>Client Needs</th><th class="num">Items</th><th class="num">Points</th></tr></thead><tbody>
    ${Object.keys(byCn).map(k => {
      const row = SP.BLUEPRINT_2026.find(b => b.code === k);
      return `<tr><td>${esc(row ? row.name : k)}</td><td class="num">${byCn[k].n}</td><td class="num">${byCn[k].pts}/${byCn[k].max}</td></tr>`;
    }).join('')}</tbody></table></section>
    <h2>Item review</h2>
    ${sprintRun.items.map((entry, i) => {
      const a = sprintRun.answers[i], full = a && a.score.points === a.score.max;
      return `<details class="bpage"><summary>${full ? '✓' : '✗'} Q${i + 1} · ${esc(entry.caseTitle)} (${a ? a.score.points + '/' + a.score.max : '—'})</summary>
        <p class="small"><b>${esc(entry.item.stem)}</b></p>
        <p class="small">${esc(entry.item.why)}</p>${full ? '' : RQ_BACK}${qaFoot('item', entry.item.id)}</details>`;
    }).join('')}
    <div class="row" style="margin-top:14px"><button type="button" data-act="sp-exit">Back to Exam</button><button type="button" class="alt" data-act="sp-start" data-n="${sprintRun.items.length}">New ${sprintRun.items.length}-item Sprint</button></div>`;
  }
  const entry = sprintRun.items[sprintRun.idx];
  const it = entry.item;
  const spChart = (entry.timeline || []).length ? `<details class="exhibit" open><summary>Chart · ${esc((entry.patient && entry.patient.alias) || entry.caseTitle)}</summary><div class="scroll"><table class="ext"><tbody>${entry.timeline.map(x => `<tr><th scope="row">${esc(x.t)}</th><td>${esc(x.data)}</td></tr>`).join('')}</tbody></table></div></details>` : '';
  const spPatient = entry.patient ? `<p class="small muted" style="margin:0 0 8px"><b>${esc(entry.patient.alias)}</b> · ${esc(entry.patient.setting || '')}${entry.patient.one_liner ? ' — ' + esc(entry.patient.one_liner) : ''}</p>` : '';
  const spPolicy = entry.policy_exhibit ? policyHtml(entry.policy_exhibit) : '';
  const spName = sprintRun.train ? `Training · ${esc(sprintRun.train.step)}${sprintRun.train.mixed ? ' + 1 mixed in' : ''}` : 'Charge nurse check';
  return `<div class="sprint-bar"><span class="small"><b>${spName}</b> · Question ${sprintRun.idx + 1} of ${sprintRun.items.length} · No hints</span><button type="button" class="link" data-act="sp-exit">Save and exit</button></div>
  <p class="eyebrow">${esc(entry.caseTitle)} · ${esc(tname(it))}</p>
  ${spPatient}${spPolicy}${spChart}${handoffExhibit(entry.handoff)}
  ${draftBadge('item', it.id)}
  ${gdIntent(it)}<h1 style="font-size:1.2rem">${esc(it.stem)}</h1>
  <form id="q" novalidate>${body(it, null)}<p class="err" id="err" role="status"></p>
  <div class="row"><button type="submit" data-sure="1">Commit · I’m sure</button><button type="submit" class="alt" data-sure="0">Commit · Not sure</button></div></form>`;
}

function blueprintView() {
  if (!SP) return '';
  const cprBar = window.HY_V054 ? HY_V054.renderCprBar(st) : '';
  const bp = SP.blueprintSummary(window.CASES || [], window.TAGS);
  const badge = s => s === 'ok' ? '<span class="bp-tag bp-ok">In range</span>'
    : s === 'under' ? '<span class="bp-tag bp-under">Under floor</span>'
    : '<span class="bp-tag bp-over">Above ceiling</span>';
  return `${cprBar}<h1>2026 NCLEX-RN Bank Coverage</h1>
  <p class="muted">Compares live items in this app (${bp.total} items across ${(window.CASES || []).length} Case Files) against the official 2026–2029 NCSBN RN Test Plan percentages. This measures content bank coverage only, never personal exam readiness or pass prediction.</p>
  <div class="scroll"><table class="bp-table"><thead><tr><th>Client Needs Category</th><th class="num">Live</th><th class="num">Bank %</th><th class="num">2026 Target</th><th>Status</th></tr></thead><tbody>
  ${bp.rows.map(r => `<tr><td>${esc(r.name)}</td><td class="num">${r.count}</td><td class="num">${r.pct}%</td><td class="num">${r.min}–${r.max}%</td><td>${badge(r.status)}</td></tr>`).join('')}
  </tbody></table></div>
  <p class="small muted" style="margin-top:10px">Note: Pharmacological &amp; Parenteral Therapies (CN-PPT) and Management of Care (CN-MOC) are currently under the 2026 floor, while Psychosocial Integrity (CN-PSY) is within range.</p>`;
}

/* ---------- Reviewer Mode ---------- */
const CASES=window.CASES||[],FILES=(window.ORIENT||[]).concat(CASES),RV_CASES=[];
let rvCase=null,rvIdx=0,copied='';
// Re-review queue (v0.28): approvals made before content fingerprints, or before an edit, are stale until re-confirmed.
let rrArm=null;
function staleList(){const CH=(window.RELEASE&&RELEASE.CHANGED)||{};return RV_CASES.map(cs=>({cs,items:cs.items.map((it,i)=>({it,i})).filter(x=>E.verdictOf(st,x.it,cs)==='stale').map(x=>Object.assign(x,{changed:CH[x.it.id]||null}))})).filter(g=>g.items.length);}
function rereviewPanel(){const L=staleList(),n=L.reduce((a,g)=>a+g.items.length,0);if(!n)return '';
  return `<section class="panel" aria-labelledby="rrq"><h2 id="rrq">Re-review queue <span class="small muted">· ${n} approval${n===1?'':'s'} to re-confirm</span></h2><p class="small">These were approved before approvals were tied to the exact content. Items marked <b>changed</b> were edited after v0.15 and need a fresh look. For the rest, re-read them and re-confirm in one go per case.</p>
  ${L.map(g=>{const same=g.items.filter(x=>!x.changed),armed=rrArm===g.cs.id;return `<details class="rrcase"${armed?' open':''}><summary><b>${esc(g.cs.title)}</b> <span class="small muted">· ${g.items.length} stale${g.items.some(x=>x.changed)?' · '+g.items.filter(x=>x.changed).length+' changed':''}</span></summary><ul class="small rrlist">${g.items.map(x=>`<li>${x.changed?'<span class="rstat s-warn">changed</span> ':''}<button type="button" class="link" data-rr-open="${esc(g.cs.id)}" data-i="${x.i}">${esc(x.it.id)}</button> ${esc(x.it.stem.slice(0,90))}${x.it.stem.length>90?'…':''}${x.changed?`<br><span class="muted">${esc(x.changed)}</span>`:''}</li>`).join('')}</ul>${same.length?`<button type="button" class="${armed?'':'alt'}" data-act="rr-confirm" data-case="${esc(g.cs.id)}">${armed?`Confirm: I re-read these ${same.length} items`:`Re-confirm ${same.length} unchanged item${same.length===1?'':'s'}`}</button>`:''}</details>`;}).join('')}</section>`;}
function review(){return (rvCase?'':reportsPanel())+review0();}
function review0(){
  const R=E.reviewState(st);
  if(!rvCase){
    const rows=RV_CASES.map(cs=>{const x=E.caseStatus(st,cs),c=x.counts;return `<article class="panel rcase"><p class="eyebrow" style="margin:0">${esc(cs.activity.split(';')[0])}</p><h2>${esc(cs.title)}</h2>
    <p class="small muted">${esc(cs.patient.one_liner)}</p><p class="small"><span class="rstat s-${x.approved?'ok':c.reject?'bad':c.revise?'warn':'open'}">${esc(x.label)}</span> ${c.approve} approved · ${c.revise} revise · ${c.reject} reject · ${c.open} not reviewed</p>
    <button type="button" data-rcase="${esc(cs.id)}">${c.open===cs.items.length?'Start review':'Continue review'}</button></article>`}).join('');
    const nApproved=RV_CASES.filter(cs=>E.caseStatus(st,cs).approved).length;
    return `<h1>Reviewer mode</h1><p class="banner warm"><b>Draft clinical content, for your sign-off only.</b> Answers here are for checking the items and never change your study progress, cards or scores.</p>${pilotTelemetryPanel()}
    ${rereviewPanel()}<div class="rcases">${rows}</div>
    <section class="panel" style="margin-top:16px"><h2>Use approved cases in my own Rounds</h2><p class="small muted">${nApproved} of ${RV_CASES.length} cases fully approved. A case joins your Rounds and binder only when all six of its items are approved. Approved cases then replace the practice placeholder questions.</p>
    <button type="button" class="${R.useApproved?'':'alt'}" data-act="use-approved" aria-pressed="${R.useApproved}">${R.useApproved?'On: approved cases are in my Rounds':'Off: tap to add approved cases'}</button></section>
    <section class="panel" style="margin-top:16px"><h2>Send your verdicts back</h2><p class="small muted">Copy this and paste it into the chat. I'll revise the cases from your notes.</p>
    <textarea id="rv-export" readonly rows="8">${esc(E.reviewExport(st,RV_CASES))}</textarea><div class="row" style="margin-top:8px"><button type="button" class="alt" data-act="rv-copy">Copy verdicts</button><span class="small muted" role="status">${esc(copied)}</span></div></section>
    <p style="margin-top:16px"><button type="button" class="alt" data-act="rev-off">Turn reviewer mode off</button></p>`;
  }
  const cs=RV_CASES.find(c=>c.id===rvCase),it=cs.items[rvIdx],t=R.tries[it.id],v=R.items[it.id];
  const ex=`<details class="exhibit" open><summary>Chart and exhibits</summary>${cs.policy_exhibit?`<p class="small"><b>Rules for this case.</b> ${esc(cs.policy_exhibit)}</p>`:''}<div class="scroll"><table class="ext"><tbody>${cs.timeline.filter(x=>!x.from_item||rvIdx+1>=x.from_item).map(x=>`<tr${x.from_item&&rvIdx+1===x.from_item?' class="newrow"':''}><th scope="row">${esc(x.t)}</th><td>${x.from_item&&rvIdx+1===x.from_item?'<b>New:</b> ':''}${esc(x.data)}</td></tr>`).join('')}</tbody></table></div></details>`;
  let h=`<p class="eyebrow">Review · ${esc(cs.title)} · item ${rvIdx+1} of ${cs.items.length} · ${esc(it.cjmm)} · ${tname(it)}</p>${window.RELEASE&&RELEASE.withdrawn('items',it.id)?`<p class="note-in"><b>Withdrawn from learners.</b> ${esc(RELEASE.withdrawn('items',it.id))}. It stays here for review only.</p>`:''}${E.verdictOf(st,it,cs)==='stale'?'<p class="note-in"><b>Changed since you approved it.</b> Approval no longer counts. Review this version again.</p>':''}${ex}<h1>${esc(it.stem)}</h1>
  <form id="q" novalidate>${body(it,t?t.picks:null)}<p class="err" id="err" role="status"></p>${t?'':'<div class="row"><button type="submit">Lock answer</button></div>'}</form>`;
  if(t){const sc=t.score;h+=`<div class="replay" role="status"><p class="big">${sc.points} / ${sc.max}</p><p><b>Score replay.</b> Scored ${esc(sc.rule)}${sc.wrong!=null?`: ${sc.right} right, ${sc.wrong} wrong`:''}.</p><p>${esc(it.why)}</p>${lens(it).replace('class="lens"','class="lens" style="background:transparent"')}${qaFoot('item',it.id)}</div>
    <div class="row"><button type="button" class="link" data-act="rv-retry">Try again</button></div>`;}
  h+=`<section class="panel verdict" aria-labelledby="vd"><h2 id="vd">Your verdict</h2><div class="whychips">${Object.keys(E.VERDICTS).map(k=>`<button type="button" class="fchip v-${k}" data-verdict="${k}" aria-pressed="${!!v&&v.v===k}">${E.VERDICTS[k]}</button>`).join('')}</div>
  <label for="rv-note" class="small" style="display:block;margin-top:10px">Notes or replacement wording</label><textarea id="rv-note" rows="3">${v?esc(v.note):''}</textarea>
  <p class="small muted">${v?'Saved '+esc(E.VERDICTS[v.v])+(v.note?' with a note':'')+'. Notes save when you pick a verdict.':'Pick a verdict to save. Your note saves with it.'}</p></section>
  <details class="small"><summary>Flags for this case</summary><ul>${cs.review_flags.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><p>Sources: ${cs.sources.map(x=>esc(x.ref)).join('; ')}</p></details>
  <div class="row" style="margin-top:14px"><button type="button" class="alt" data-act="rv-prev"${rvIdx?'':' disabled'}>Previous item</button>${rvIdx<cs.items.length-1?'<button type="button" data-act="rv-next">Next item</button>':'<button type="button" data-act="rv-list">Finish case</button>'}<button type="button" class="link" data-act="rv-list">All cases</button></div>`;
  return h;
}


/* ---------- Case Files: the playable layer ---------- */


/* ---------- Case Files Board ---------- */
const STN={brief:{n:'Briefing',v:'Learn the rules the exam plays by.',g:'i',go:'Lock it in'},anatomy:{n:'Dissection',v:'Take the question apart before you answer it.',g:'✂',go:'Lock it in'},chart:{n:'Chart Detective',v:'Find the cues that matter.',g:'⌕',go:'Confirm findings'},overnight:{n:'Overnight Report',v:'Spot what changed while you were away.',g:'◐',go:'Confirm what changed'},deduce:{n:'Deduction Board',v:'Pin the pieces into one explanation.',g:'⊹',go:'Pin it'},objection:{n:'Handoff Objection',v:'One line of this handoff is unsafe. Catch it.',g:'!',go:'Rest my case'},hand:{n:'Care Plan Hand',v:'Play the right cards. Some are traps.',g:'♠',go:'Play my hand'},gear:{n:'Gear Up',v:'Get the sequence right. All or nothing.',g:'⛨',go:'Lock sequence'},delegate:{n:'Delegation Party',v:'Every task needs the right owner.',g:'⚑',go:'Send the team'},board:{n:'Ward Board',v:'Set the order of moves.',g:'☰',go:'Lock the board'},recheck:{n:'Recheck',v:'Did your plan work?',g:'↻',go:'Sign off'},math:{n:'Med Math',v:'Run the numbers. Exact answer only.',g:'∑',go:'Check my math'}};
const DEF_ST={'Recognize cues':'chart','Analyze cues':'deduce','Prioritize hypotheses':'board','Generate solutions':'hand','Take action':'delegate','Evaluate outcomes':'recheck'};
const stOf=it=>STN[it.station||DEF_ST[it.cjmm]]||STN.chart;
const SHORT={'Orientation':'Orientation','Pharmacological and Parenteral Therapies':'Pharm & Parenteral','Reduction of Risk Potential':'Risk Reduction','Management of Care':'Mgmt of Care','Safety and Infection Prevention and Control':'Safety & Infection','Physiological Adaptation':'Physiological Adapt.','Physiological Adaptation: Emergencies':'PA: Emergencies','Physiological Adaptation: Body Systems':'PA: Body Systems','Health Promotion and Maintenance':'Health Promotion','Psychosocial Integrity':'Psychosocial','Basic Care and Comfort':'Basic Care','Mixed multi-system gate':'Mixed systems'};
let fileLens=false,fileLensUsed=false;
const RANKS=[['E','Student Nurse',['Management of Care','Safety and Infection Prevention and Control']],['D','New Grad',['Pharmacological and Parenteral Therapies','Reduction of Risk Potential']],['C','Staff RN',['Physiological Adaptation: Emergencies','Physiological Adaptation: Body Systems']],['B','Charge RN',['Health Promotion and Maintenance','Psychosocial Integrity']],['A','Preceptor',['Basic Care and Comfort','Mixed multi-system gate']],['S','Rapid Response',['Practice runs across all 8 categories']]];
function filesBoard(){
  const B=E.fileBoard(st,FILES),os=E.orientationStatus(st),passedE=E.trialStatus(st,FILES,'E').state.passed;
  const folder=(f,locked)=>{const cs=FILES.find(c=>c.id===f.id),pip=cs.items.map((it,i)=>{const s=stOf(it);const cls=f.inProgress!=null?(i<f.inProgress?'done':i===f.inProgress?'on':''):f.closed?'done':'';return `<span class="pip ${cls}" title="${esc(s.n)}">${s.g}</span>`}).join('');
    const label=f.inProgress!=null?'Continue at station '+(f.inProgress+1):f.closed?'Replay':'Open';
    return `<article class="folder${f.closed?' closed':''}${locked?' locked':''}"><span class="ftab">${esc(cs.track?'Track '+(cs.track==='check'?'test-out':cs.track):SHORT[f.gate]||SHORT[f.need]||f.need)}</span>${f.closed?`<span class="stamp" aria-label="Closed, best ${f.best}%">${cs.track?'Cleared':'Closed'}<br>${f.best}%</span>`:''}
    <h2>${esc(f.title)}</h2>${cs.track?'':`<p class="small"><b>${esc(f.patient.alias)}</b> · ${esc(f.patient.setting)}</p>${cs.topic?`<p class="small topic">Topic: ${esc(cs.topic)}</p>`:''}`}<p class="small muted">${esc(f.patient.one_liner)}</p>
    <div class="pips" aria-label="${cs.items.length} stations">${pip}</div>
    ${locked?`<p class="small lockline">Locked for now.</p><button type="button" class="link" data-file="${esc(f.id)}">Play anyway</button>`:`<button type="button" class="${f.inProgress!=null||!f.closed?'':'alt'}" data-file="${esc(f.id)}">${label}</button>`}</article>`};
  const ori=B.filter(b=>/^or-/.test(b.id)),cases=B.filter(b=>!/^or-/.test(b.id)),lockedE=!os.cleared,passedD=E.trialStatus(st,FILES,'D').state.passed,lockedD=!passedE,passedC=E.trialStatus(st,FILES,'C').state.passed,lockedC=!passedD,passedB=E.trialStatus(st,FILES,'B').state.passed,lockedB=!passedC,passedA=E.trialStatus(st,FILES,'A').state.passed,lockedA=!passedB;
  const gateIcon=(name)=>{
    if(/Pharmacol/i.test(name)) return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>';
    if(/Safety|Infection/i.test(name)) return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>';
    if(/Physiolog|Reduction|Risk/i.test(name)) return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3-9 4 18 3-9h4"/></svg>';
    if(/Psychosocial/i.test(name)) return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z"/></svg>';
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>';
  };
  const gate=(name,i,lockedE)=>{const list=cases.filter(b=>(b.gate||b.need)===name);return `<div class="gate"><div class="gate-head-row"><span class="gate-ic" aria-hidden="true">${gateIcon(name)}</span><h3 style="margin:0">Gate ${i+1} · ${esc(name)}</h3></div><p class="small muted">${list.length} Case File${list.length===1?'':'s'}. Each one is a 6-station Clinical Judgment (CJMM) patient case.</p>${lockedE?`<ul class="minis">${list.map(f=>`<li><span>${esc(f.title)}</span><button type="button" class="link" data-file="${esc(f.id)}">Play anyway</button></li>`).join('')}</ul>`:`<div class="folders">${list.map(f=>folder(f,false)).join('')}</div>`}</div>`};
  const g=E.skillGrid(st,CASES),needs=g.needs.filter(n=>cases.some(b=>b.need===n));
  const grid=`<div class="scroll"><table class="skill"><thead><tr><th scope="col">Step</th>${needs.map(n=>`<th scope="col" class="c">${esc(SHORT[n]||n)}</th>`).join('')}</tr></thead><tbody>${g.steps.map(stp=>`<tr><th scope="row">${esc(stp)}</th>${needs.map(n=>{const c=g.cell(stp,n);return `<td class="c"><span class="sk" style="--f:${c?c.pct:0}%">${c?c.pct+'%':'·'}</span></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;
  const passedS=E.trialStatus(st,FILES,'S').state.passed,lockedS=!passedA;
  const closedCount=cases.filter(b=>b.closed).length;
  const wardArt=window.HY_ART&&window.HY_ART.ward;
  const curRankLabel=passedS?'Rank S · Rapid Response':passedA?'Rank A · Preceptor':passedB?'Rank B · Charge RN':passedC?'Rank C · Staff RN':passedD?'Rank D · New Grad':passedE?'Rank E · Student Nurse':'Orientation Floor';
  const wardHero=`<section class="ward-hero" aria-label="Clinical Ward overview">
    <div>
      <span class="ward-hero-eyebrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>Clinical Ward · Hybrid Art Studio</span>
      <h1>Your Clinical Ward</h1>
      <p class="muted" style="margin:0">Climb from Orientation through Rank E–S across <b>${cases.length} NGN Case Files</b>. Each folder trains all 6 Clinical Judgment steps, while brass stamps track closed cases and guidance fades as you advance.</p>
      <div class="ward-hero-stats">
        <span class="ward-stat-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>${closedCount} / ${cases.length} Files Closed</span>
        <span class="ward-stat-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 2l3 7h7l-5.5 4.2L18.5 21 12 16.8 5.5 21l2-7.8L2 9h7z"/></svg>${esc(curRankLabel)}</span>
        <button type="button" class="hy-btn-sm primary" data-nav="comm">Open Station Board (Staff)</button>
      </div>
    </div>
    ${wardArt?`<div class="ward-hero-art"><img src="${wardArt}" alt="Editorial Vector-Gouache Cozy Hospital Wing illustration"/><div class="ward-art-cap"><span>Editorial Gouache Wing</span><span>Study Preview · Author Review Pending</span></div></div>`:''}
  </section>
  <details class="ward-guide">
    <summary><span class="ward-guide-head"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>How to Use the Ward</span><span class="small muted">Tap to hide/show</span></summary>
    <div class="ward-guide-grid">
      <div class="ward-step"><div class="ward-step-top"><span class="ward-step-ic" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></span><h3>1. Clear Orientation → Climb Ranks</h3></div><p>Start with Orientation (or take the test-out check) to unlock Rank E. Each rank has two NCLEX Client Needs gates—or use <b>Play anyway</b> to open any file now.</p></div>
      <div class="ward-step"><div class="ward-step-top"><span class="ward-step-ic" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12h4l3-9 4 18 3-9h4"/></svg></span><h3>2. Work 6-Station Case Files</h3></div><p>Open any folder to play 6 sequential NGN stations (Recognize Cues → Evaluate Outcomes), including chart exhibits, Handoff Objections, and +/− scoring.</p></div>
      <div class="ward-step"><div class="ward-step-top"><span class="ward-step-ic" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg></span><h3>3. Pass Trials &amp; Skill Trees</h3></div><p>Use Strategy Lens while practicing, then pass each rank’s 2-file Trial (no Lens) to promote. Switch to <b>Skill Trees</b> above to drill by body system.</p></div>
      <div class="ward-step"><div class="ward-step-top"><span class="ward-step-ic" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="4" width="16" height="17" rx="2.5"/><path d="M9 2.5h6v3H9zM8 11h8M8 15h5"/></svg></span><h3>4. Staff Shifts &amp; Status Window</h3></div><p>Tap <b>Station Board</b> above for 2–4 min delegation shifts with Joel, Rosa, Maya &amp; Ken, and check the <b>Status Window</b> below to spot weak CJMM steps.</p></div>
    </div>
  </details>`;
  return `${wardHero}
  <section class="rank" aria-labelledby="r-o"><div class="rhead"><span class="rk ${os.cleared?'ok':'on'}" aria-hidden="true">${os.cleared?'✓':'O'}</span><div><h2 id="r-o">Orientation</h2><p class="small muted" style="margin:0">${os.cleared?(os.viaCheck?'Cleared through the test-out check.':'Cleared. Both tracks are done.'):`Track A ${os.a?'done':'to do'} · Track B ${os.b?'done':'to do'} · or test out with ${E.CLEAR_PCT}% on the check.`}</p></div></div>
  <div class="folders">${ori.map(f=>folder(f,false)).join('')}</div></section>
  <section class="rank${lockedE?' dim':''}" aria-labelledby="r-e"><div class="rhead"><span class="rk ${passedE?'ok':lockedE?'':'on'}" aria-hidden="true">${passedE?'✓':'E'}</span><div><h2 id="r-e">Rank E · Student Nurse</h2><p class="small muted" style="margin:0">${passedE?'Passed. Rank D is unlocked.':lockedE?'Unlocks when you clear the Orientation.':'Unlocked. Clear each gate, then take the rank-up trial.'}</p></div></div>
  ${RANKS[0][2].map((n,i)=>gate(n,i,lockedE)).join('')}${trialCard('E')}</section>
  <section class="rank${lockedD?' dim':''}" aria-labelledby="r-d"><div class="rhead"><span class="rk ${passedD?'ok':lockedD?'':'on'}" aria-hidden="true">${passedD?'✓':'D'}</span><div><h2 id="r-d">Rank D · New Grad</h2><p class="small muted" style="margin:0">${passedD?'Passed. Rank C is unlocked.':lockedD?'Unlocks when you pass the Rank E trial.':'Unlocked. Clear each gate, then take the Rank D trial.'}</p></div></div>
  ${RANKS[1][2].map((n,i)=>gate(n,i,lockedD)).join('')}${trialCard('D')}</section>
  <section class="rank${lockedC?' dim':''}" aria-labelledby="r-c"><div class="rhead"><span class="rk ${passedC?'ok':lockedC?'':'on'}" aria-hidden="true">${passedC?'✓':'C'}</span><div><h2 id="r-c">Rank C · Staff RN</h2><p class="small muted" style="margin:0">${passedC?'Passed. Rank B is unlocked.':lockedC?'Unlocks when you pass the Rank D trial.':'Unlocked. Clear each gate, then take the Rank C trial.'}</p></div></div>
  ${RANKS[2][2].map((n,i)=>gate(n,i,lockedC)).join('')}${trialCard('C')}</section>
  <section class="rank${lockedB?' dim':''}" aria-labelledby="r-b"><div class="rhead"><span class="rk ${passedB?'ok':lockedB?'':'on'}" aria-hidden="true">${passedB?'✓':'B'}</span><div><h2 id="r-b">Rank B · Charge RN</h2><p class="small muted" style="margin:0">${passedB?'Passed. Rank A is unlocked.':lockedB?'Unlocks when you pass the Rank C trial.':'Unlocked. Clear each gate, then take the Rank B trial.'}</p></div></div>
  ${RANKS[3][2].map((n,i)=>gate(n,i,lockedB)).join('')}${trialCard('B')}</section>
  <section class="rank${lockedA?' dim':''}" aria-labelledby="r-a"><div class="rhead"><span class="rk ${passedA?'ok':lockedA?'':'on'}" aria-hidden="true">${passedA?'✓':'A'}</span><div><h2 id="r-a">Rank A · Preceptor</h2><p class="small muted" style="margin:0">${passedA?'Passed. Rank S is unlocked.':lockedA?'Unlocks when you pass the Rank B trial.':'Unlocked. Clear each gate, then take the Rank A trial. Mixed cases pull several systems into one client.'}</p></div></div>
  ${RANKS[4][2].map((n,i)=>gate(n,i,lockedA)).join('')}${trialCard('A')}</section>
  <section class="rank${lockedS?' dim':''}" aria-labelledby="r-s"><div class="rhead"><span class="rk ${passedS?'ok':lockedS?'':'on'}" aria-hidden="true">${passedS?'★':'S'}</span><div><h2 id="r-s">Rank S · Rapid Response</h2><p class="small muted" style="margin:0">${passedS?'Earned. Keep running practice checks; each run draws different Case Files.':lockedS?'Unlocks when you pass the Rank A trial.':'Unlocked. Practice runs mix all 8 exam categories, no Lens.'}</p></div></div>${trialCard('S')}${lockedS?'':sTrendPanel()}</section>
  <section class="panel" style="margin-top:18px" aria-labelledby="sk"><h2 id="sk">Status window</h2><p class="small muted">Each cell fills only by doing that step in a Case File: your accuracy so far, step by step.</p>${grid}</section>`;
}

// ---------- Battle layer: the boss is the patient's illness; your scored answers are the fight ----------


/* ---------- Pearls, Frozen Body Atlas & Skippable Oyster ---------- */
const PL=window.PEARLS,PT=window.PEARL_TEXT;let plIdx=0,plShow=false,plMore=false,plLog=[],plPeek=false,plCalMsg='',plMode='new',plQueue=[],plTyped='',plConf=null,plRes=null;
function plPool(){const seen={},out=[];ALLC().concat((window.CONTENT&&window.CONTENT.cards)||[]).forEach(c=>{if(c&&c.id&&c.back&&!seen[c.id]){seen[c.id]=1;out.push(c);}});return PL.poolOrder(out,st,E.today(st));}
function plElig(){const o={};plPool().forEach(c=>o[c.id]=1);return o;}
const PL_PACE=[['Light',1],['Steady',3],['Focused',5],['Intense',8]];
function plPace(){const v=st.pearls&&st.pearls.pace;return PL_PACE.some(x=>x[1]===v)?v:3;}
function plRefresh(){if(!PL)return;const r=PL.fill(st,plPool(),Date.now(),E.today(st),plPace());if(r.added||!st.pearls||JSON.stringify(r.st.pearls.sat)!==JSON.stringify(st.pearls.sat)){st=r.st;if(ls)E.save(ls,st);}}
function plCard(id){return card(id);}
function plSrc(id){const cs=caseOfCard(id);return cs?cs.title:'Strategy card';}
function plGem(sh){return {dull:'⚪',bright:'🔵',gleaming:'💎',heirloom:'👑'}[sh]||'🦪';}
function plText(id){const w=PT&&PT.approved(id);if(w)return {prompt:w.prompt,answer:w.answer,more:'',written:true};const c=plCard(id),sp=PL.split(c?c.back:'');return {prompt:c?c.front:'',answer:sp.answer,more:sp.more,written:false};}
function pearlPanel(){if(!PL)return '';const p=st.pearls||{},n=(p.sat&&p.sat.ids.length)||0,today=E.today(st),el=plElig(),S=PL.stats(st,today,el),dueN=PL.due(st,today,el).length,K=PL.counts(st);
  const keptIds=Object.keys(p.kept||{}).filter(id=>PL.shine(p.kept[id])&&el[id]);let moment='';
  if(keptIds.length){const pick=keptIds[hsh(today+new Date().getHours())%keptIds.length],t=plText(pick);
    moment=`<div class="plmoment"><p class="small muted" style="margin:0">Pearl of the moment ${plGem(PL.shine(p.kept[pick]))} · practice only</p><p style="margin:2px 0"><b>${esc(t.prompt)}</b></p>${plPeek?`<p class="small" style="margin:0">${esc(t.answer)}</p>`:`<button type="button" class="link" data-act="pr-peek">Think first, then show</button>`}</div>`;}
  return `<section class="panel plpanel" style="margin-top:16px" aria-labelledby="plh"><div class="row" style="align-items:center;gap:10px"><button type="button" class="atmini" data-act="at-open" aria-label="Open your body atlas">${atlasSvg({mini:true})}</button><div style="flex:1;min-width:170px"><h2 id="plh" style="margin:0">Pearls</h2>
  <p style="margin:2px 0 0"><b>Verified knowledge: ${S.verified}</b> of ${S.studied} studied <button type="button" class="link small" data-act="pr-why" aria-expanded="${plWhy?'true':'false'}">what counts?</button></p></div></div>
  ${plWhy?`<p class="small" style="margin:6px 0 0">A pearl counts as verified when you typed its answer correctly on two different days, one of them at least 2 days after you first kept it, and it isn't overdue. Self-checks (think, then flip) help you practise but don't count. Only pearls with signed-off wording can be typed. This tracks study progress; it isn't a pass prediction.</p>`:''}
  <div class="row" style="gap:8px;margin-top:10px">${n?`<button type="button" data-act="pr-open">New pearls (${n})</button>`:''}${dueN?`<button type="button" class="${n?'alt':''}" data-act="pr-due">✨ Polish (${dueN})</button>`:''}</div>
  ${(()=>{const x=atNext();return x?`<p class="small atnext" style="margin:8px 0 0">Next: <b>${x.need} more</b> ${esc(x.z.name)} pearl${x.need>1?'s':''} and it ${x.verb}.</p>`:'';})()}
  <div class="row" style="gap:6px;margin-top:8px" role="group" aria-label="Presentation"><button type="button" class="chip${plFocus()?'':' on'}" aria-pressed="${!plFocus()}" data-act="pr-mode" data-m="cozy">Cozy</button><button type="button" class="chip${plFocus()?' on':''}" aria-pressed="${plFocus()}" data-act="pr-mode" data-m="focus">Focus</button><span class="small muted" style="align-self:center">Same pearls and schedule; Focus skips animations.</span></div>
  <p class="small" style="margin:8px 0 0">${n||dueN?'':`Your staff are gathering pearls. A new one arrives about every 1½ hours (up to ${plPace()} a day at your pace). `}${S.recheck?`<b>${S.recheck}</b> need${S.recheck>1?'':'s'} a recheck. `:''}Collection: ⚪ ${K.dull} 🔵 ${K.bright} 💎 ${K.gleaming} 👑 ${K.heirloom}</p>
  <details class="small plpace"${plPaceOpen?' open':''} ontoggle="plPaceOpen=this.open"><summary>Pace: ${esc(PL_PACE.find(x=>x[1]===plPace())[0])}, ${plPace()} new a day</summary><p class="small muted" style="margin:4px 0 6px">Every pearl you keep adds future reviews, so more new pearls means more review later. Pick what fits your week; you can change it anytime.</p><div class="row" style="gap:6px">${PL_PACE.map(x=>`<button type="button" class="chip${plPace()===x[1]?' on':''}" aria-pressed="${plPace()===x[1]}" data-act="pr-pace" data-n="${x[1]}">${x[0]} · ${x[1]}/day</button>`).join('')}</div>${S.due>15?'<p class="small" style="margin:6px 0 0"><b>Lots of reviews due.</b> A lighter pace for a few days lets you catch up.</p>':''}</details>${moment}</section>`;}
let plPaceOpen=false;
let plWhy=false;
function plStart(mode){const today=E.today(st);plMode=mode;plReveal=null;plFlash='';plQueue=mode==='due'?PL.due(st,today,plElig()):((st.pearls&&st.pearls.sat.ids)||[]).slice();plIdx=0;plShow=false;plMore=false;plLog=[];plCalMsg='';plTyped='';plConf=null;plRes=null;}
function pearlsView(){if(!PL)return '';const today=E.today(st),ids=plQueue;
  if(plReveal)return `<p><button type="button" class="link" data-act="pr-exit">← Pearls</button></p>`+pearlReveal();
  if(plIdx>=ids.length){const kept=plLog.filter(x=>x.ok).length,up=PL.upcoming(st,today,5,plElig()),dem=plLog.filter(x=>x.r==='right').length;
    return `<p><button type="button" class="link" data-act="pr-exit">← Pearls</button></p><h1>${plMode==='due'?'Reviews done':'Satchel sorted'}</h1><p>${plLog.length?`You got <b>${kept}</b> of ${plLog.length}${dem?`, ${dem} typed and checked`:''}. ${plLog.length-kept?'The rest come back tomorrow; nothing is lost.':''}`:'Nothing waiting right now.'}</p>
    ${kept?`<section class="panel" style="margin:10px 0"><p style="margin:0 0 4px"><b>You lit ${kept} pearl${kept>1?'s':''} today.</b></p><div class="atwrap">${atlasSvg({fresh:new Set(plLog.filter(x=>x.ok).map(x=>x.id))})}</div></section>`:''}
    <ul class="pllog">${plLog.map(x=>`<li>${x.ok?plGem(x.after):'↺'} ${esc(plText(x.id).prompt)} <span class="small">(${x.r==='right'?'typed, checked':x.r==='unverified'?'typed, not recognised':x.r==='wrong'?'not yet':'self-check'}${x.same?', already counted today':''})</span></li>`).join('')}</ul>
    ${up.length?`<section class="panel" style="margin-top:12px"><h2 style="margin:0 0 4px">Refreshers coming up</h2><p class="small" style="margin:0 0 6px">${up.map(u=>`${esc(u.date)}: ${u.n}`).join(' · ')}</p><p class="small muted" style="margin:0 0 8px">Recalling on separate days, at growing gaps, is what makes a fact stick. Calendar events only say how many pearls are due, never a fact or an answer. Events you save stay on your phone until you delete them.</p><button type="button" class="alt" data-act="pr-cal">Add refreshers to my calendar</button>${plCalMsg?`<p class="small" role="status">${esc(plCalMsg)}</p>`:''}</section>`:''}
    <p style="margin-top:12px"><button type="button" data-act="pr-exit">Back to Pearls</button></p>`;}
  const id=ids[plIdx],c=plCard(id),rec=((st.pearls||{}).kept||{})[id];
  if(!c)return `<p>That pearl is no longer available.</p><button type="button" data-act="pr-skip">Skip</button>`;
  const t=plText(id),head=`<p><button type="button" class="link" data-act="pr-exit">← Pearls</button></p>${plFlash?`<p class="small plflash" role="status">${esc(plFlash)}</p>`:''}<p class="eyebrow">Pearl ${plIdx+1} of ${ids.length} · ${rec?(rec.recheck?'Recheck':'Refresher')+' '+plGem(PL.shine(rec)):'New pearl'}</p>`;
  const card0=`<section class="panel plcardv"><p class="small muted" style="margin:0 0 6px">${esc(plSrc(id))}${t.written?' · signed-off wording':' · self-check only (this wording isn’t signed off yet)'}</p><h1 style="margin:0 0 10px;font-size:1.35rem">${esc(t.prompt)}</h1>`;
  const ans=`<p class="plans">${esc(t.answer)}</p>${t.more?(plMore?`<p class="small">${esc(t.more)}</p>`:'<p style="margin:4px 0"><button type="button" class="link" data-act="pr-more">More</button></p>'):''}<p style="margin:4px 0">${qaFoot('card',id)}</p>`;
  if(t.written){
    if(!plRes)return head+card0+`<label class="small" for="pltype">Type your answer (a few words is enough)</label><input id="pltype" class="pltype" autocomplete="off" autocapitalize="off" value="${escRaw(plTyped)}">
      <p class="small" style="margin:8px 0 4px">How sure are you? (optional)</p><div class="row" style="gap:6px">${['Guessing','Unsure','Sure'].map(x=>`<button type="button" class="chip${plConf===x?' on':''}" aria-pressed="${plConf===x}" data-act="pr-conf" data-conf="${x}">${x}</button>`).join('')}</div>
      <div class="row" style="margin-top:10px"><button type="button" data-act="pr-check">Check</button><button type="button" class="alt" data-act="pr-dunno">I don't know</button></div></section>`;
    const msg=plRes==='right'?'✅ That matches the answer.':plRes==='wrong'?'Not this time. Here is the answer.':'I couldn’t match your wording, so this one isn’t counted as checked. Compare with the answer:';
    return head+card0+`<p class="small">You wrote: “${esc(plTyped||'(nothing)')}”</p><p role="status"><b>${msg}</b></p>${ans}
      ${plRes==='unverified'?`<p class="small muted" style="margin:8px 0 6px">For scheduling only: was it the same idea?</p><div class="row"><button type="button" data-act="pr-had">Same idea</button><button type="button" class="alt" data-act="pr-not">Not quite</button></div>`:`<p style="margin-top:10px"><button type="button" data-act="${plRes==='right'?'pr-had':'pr-not'}">Next</button></p>`}</section>`;}
  return head+card0+(plShow?`${ans}<p class="small muted" style="margin:10px 0 6px">Did you have it before you looked?</p><div class="row"><button type="button" data-act="pr-had">I had it</button><button type="button" class="alt" data-act="pr-not">Not yet</button></div>`
    :`<p class="small">Answer in your head first. Saying it out loud works even better.</p><button type="button" data-act="pr-show">Show the answer</button>`)+'</section>';}
function pearlIcs(up){const f=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const esc2=x=>String(x).replace(/\\/g,'\\\\').replace(/[,;]/g,m=>'\\'+m).replace(/\n/g,'\\n');
  const ev=up.map(u=>{const start=new Date(u.date+'T12:30:00').getTime(),t='🦪 Pearl refresher: '+u.n+' pearl'+(u.n>1?'s':'')+' due';return ['BEGIN:VEVENT','UID:pearl-'+u.date+'@nclex-shift','DTSTAMP:'+f(Date.now()),'DTSTART:'+f(start),'DTEND:'+f(start+10*60000),'SUMMARY:'+esc2(t),'DESCRIPTION:'+esc2('Open NCLEX Shift and recall them before you look.'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc2(t),'TRIGGER:PT0M','END:VALARM','END:VEVENT'].join('\r\n');});
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NCLEX Shift//EN'].concat(ev,['END:VCALENDAR']).join('\r\n');}
function pearlStaged(){if(!PT||LEARNER)return '';return `<section class="panel" style="margin-top:16px"><h2 style="margin:0 0 6px">Written pearls (Reviewer)</h2><p class="small muted" style="margin:0 0 8px">Staged until you sign them off. Approved ones let learners type answers for verified recall.</p>${PT.TEXT.map(t=>`<details class="plrow"><summary>${esc(PT.status(t.id))} · ${esc(t.prompt)}</summary><p class="small" style="margin:4px 0">Answer: ${esc(t.answer)}</p><p class="small muted" style="margin:0">Counts as right if it contains: ${esc(t.accept.join(' | '))}${t.reject?` · wrong if: ${esc(t.reject.join(' | '))}`:''} · Source: ${esc(t.src)}</p></details>`).join('')}</section>`;}
function pearlAtlas(){if(!PL)return '';const k=(st.pearls&&st.pearls.kept)||{},el=plElig(),ids=Object.keys(k).filter(id=>PL.shine(k[id])&&el[id]&&plCard(id));
  const atl=`<section class="panel" style="margin-top:16px" aria-labelledby="ath"><h2 id="ath" style="margin:0 0 4px">Body atlas</h2><p class="small muted" style="margin:0 0 8px">Every pearl you keep lights up where it belongs and stays yours. Rings fill toward the next level: an area wakes at 3, glows at 7, shines at 12 and radiates at 20.</p><div class="atwrap">${atlasSvg({})}</div>${atLegend()}</section>`;
  if(!ids.length)return atl;const order={heirloom:0,gleaming:1,bright:2,dull:3};ids.sort((a,b)=>order[PL.shine(k[a])]-order[PL.shine(k[b])]);
  return atl+`<section class="panel" style="margin-top:16px" aria-labelledby="pla"><h2 id="pla" style="margin:0 0 6px">Your pearls</h2><p class="small muted" style="margin:0 0 8px">Tap to check yourself; answers stay hidden until you open them.</p>${ids.map(id=>{const c=plCard(id);return `<details class="plrow"><summary>${plGem(PL.shine(k[id]))} ${esc(plText(id).prompt)} <span class="small muted">· ${k[id].recheck?'needs recheck':'next '+esc(k[id].due||'')}${PL.verified(k[id],E.today(st))?' · verified':''}</span></summary><p class="small" style="margin:4px 0 0">${esc(plText(id).answer)}</p></details>`;}).join('')}</section>`;}
// ---------- v0.51: Body Atlas. Every pearl you keep lights up where it belongs ----------
const AT_ZONES=[
 {z:'brain',name:'Brain & mind',b:['Neurological','Psychiatric'],c:'#b884ff',x:150,y:44},
 {z:'glands',name:'Glands',b:['Endocrine'],c:'#ffb347',x:150,y:98},
 {z:'lungs',name:'Lungs',b:['Respiratory'],c:'#6fa8ff',x:150,y:150},
 {z:'heart',name:'Heart',b:['Cardiovascular'],c:'#ff5a4a',x:160,y:172},
 {z:'gut',name:'Gut & liver',b:['Gastrointestinal & Hepatic'],c:'#d9a35a',x:150,y:222},
 {z:'kidneys',name:'Kidneys',b:['Renal & Urological'],c:'#c9657e',x:150,y:252},
 {z:'blood',name:'Blood',b:['Hematology & Oncology'],c:'#e0313d',x:80,y:196},
 {z:'bones',name:'Bones & movement',b:['Musculoskeletal'],c:'#d9cfb4',x:150,y:340},
 {z:'skin',name:'Skin',b:['Integumentary & Burns'],c:'#f0a98a',x:220,y:196},
 {z:'safety',name:'Safety',b:['Safety & Infection Prevention'],c:'#ffd66b',x:36,y:56,star:'🛡️'},
 {z:'lead',name:'Leadership',b:['Leadership & Management'],c:'#ffd66b',x:264,y:56,star:'📋'},
 {z:'pharm',name:'Pharmacology',b:['Pharmacology'],c:'#ffd66b',x:30,y:140,star:'💊'},
 {z:'acute',name:'Emergency & surgery',b:['Emergency & Critical Care','Perioperative'],c:'#ffd66b',x:270,y:140,star:'🚑'},
 {z:'life',name:'Across the lifespan',b:['Maternal & Newborn','Pediatric','Geriatric'],c:'#ffd66b',x:30,y:300,star:'🌱'},
 {z:'care',name:'Care foundations',b:['Fundamentals','Community & Population Health'],c:'#ffd66b',x:270,y:300,star:'🤲'},
 {z:'compass',name:'Test strategy',b:[],c:'#ffd66b',x:150,y:404,star:'🧭'}];
const AT_SHINE={dull:'#aeb9c7',bright:'#4d8dff',gleaming:'#2fd3e3',heirloom:'#f2b632'};
const AT_WAKE=3;
function atZoneOf(id){const cs=caseOfCard(id),R=window.REGISTRY;const b=cs&&R&&R.MAP[cs.id]?R.MAP[cs.id].b[0]:null;if(!b)return 'compass';const z=AT_ZONES.find(x=>x.b.includes(b));return z?z.z:'care';}
// v0.52: every pearl ever kept stays in the atlas. Withdrawn ones show as paused (no text, not reviewable, never counted as verified).
function atKept(){const k=(st.pearls&&st.pearls.kept)||{};return Object.keys(k).filter(id=>PL.shine(k[id]));}
const AT_LEVELS=[[3,'wakes'],[7,'glows'],[12,'shines'],[20,'radiates']];
function atLevel(n){let l=0;AT_LEVELS.forEach((x,i)=>{if(n>=x[0])l=i+1;});return l;}
function atNextFor(n){const x=AT_LEVELS.find(x=>n<x[0]);return x?{need:x[0]-n,verb:x[1],at:x[0]}:null;}
function atNext(){const g=atGroups();let best=null;AT_ZONES.forEach(Z=>{const n=g[Z.z].filter(p=>!p.paused).length;if(!n)return;const nx=atNextFor(n);if(nx&&(!best||nx.need<best.need))best=Object.assign({z:Z},nx);});return best;}
function atEv(id,rec,today,el){if(!el[id])return 'paused';if(PL.verified(rec,today))return 'verified';return (rec.commits&&rec.commits.length)?'shown':'self';}
function atDue(rec,today){return !!(rec.recheck||(rec.due&&rec.due<=today));}
function plFocus(){return !!(st.pref&&st.pref.focus);}
function atGroups(){const g={};AT_ZONES.forEach(z=>g[z.z]=[]);const k=(st.pearls&&st.pearls.kept)||{},el=plElig(),today=E.today(st);atKept().forEach(id=>{const ev=atEv(id,k[id],today,el);g[atZoneOf(id)].push({id,sh:PL.shine(k[id]),ev,paused:ev==='paused',due:ev!=='paused'&&atDue(k[id],today)});});return g;}
function atBest(list){const o=['heirloom','gleaming','bright','dull'];for(const x of o)if(list.some(p=>p.sh===x))return x;return null;}
// Organ shapes are original, simple and stylised (no anatomy-diagram copying).
function atShape(z,on,col){const f=on?col:'currentColor',op=on?1:.14,A=`fill="${f}" fill-opacity="${op}"`;switch(z){
 case 'brain':return `<path ${A} d="M128 46c0-14 10-22 22-22s22 8 22 22c0 10-8 16-22 16s-22-6-22-16z"/><path d="M150 26v34M139 34c4 4 4 10 0 14M161 34c-4 4-4 10 0 14" stroke="${on?'#fff':'currentColor'}" stroke-opacity=".45" fill="none" stroke-width="1.5"/>`;
 case 'glands':return `<path ${A} d="M150 98c-4-6-14-8-16-2s6 10 16 6c10 4 18 0 16-6s-12-4-16 2z"/>`;
 case 'lungs':return `<path ${A} class="at-breathe" d="M146 128c-2 0-4 2-4 6v44c0 8-8 12-16 10-10-2-14-12-12-26 2-18 12-34 32-34zM154 128c2 0 4 2 4 6v44c0 8 8 12 16 10 10-2 14-12 12-26-2-18-12-34-32-34z"/>`;
 case 'heart':return `<path ${A} class="at-beat" d="M160 186c-12-8-18-14-18-22 0-6 4-9 9-9 4 0 7 2 9 5 2-3 5-5 9-5 5 0 9 3 9 9 0 8-6 14-18 22z"/>`;
 case 'gut':return `<path ${A} d="M128 210c6-8 22-10 34-6 10 4 14 12 8 18-6 6-16 2-22 6-6 4-14 4-20-2-4-4-4-10 0-16z"/>`;
 case 'kidneys':return `<path ${A} class="at-flow" d="M132 242c-6 2-8 10-6 16s8 8 12 4c2-2 0-6 2-8s4-2 4-6c0-6-6-8-12-6zM168 242c6 2 8 10 6 16s-8 8-12 4c-2-2 0-6-2-8s-4-2-4-6c0-6 6-8 12-6z"/>`;
 case 'blood':return `<path ${A} class="at-beat" d="M80 184c6 8 10 14 10 19a10 10 0 0 1-20 0c0-5 4-11 10-19z"/>`;
 case 'bones':return `<g ${A}><rect x="128" y="300" width="7" height="70" rx="3"/><rect x="165" y="300" width="7" height="70" rx="3"/><circle cx="131.5" cy="300" r="6"/><circle cx="168.5" cy="300" r="6"/><circle cx="131.5" cy="370" r="6"/><circle cx="168.5" cy="370" r="6"/></g>`;
 case 'skin':return `<path ${A} d="M212 188c6-4 14-2 16 4 2 8-6 14-16 12-6-2-6-12 0-16z"/>`;}
 return '';}
function atlasSvg(o){o=o||{};const g=atGroups(),fresh=o.fresh||new Set(),focus=o.focus,total=atKept().length,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const atlasImg=(window.HY_ART&&window.HY_ART.atlas)||'';
 const body=atlasImg
   ? `<g aria-hidden="true"><rect x="0" y="0" width="300" height="420" rx="18" fill="#FAF8F4"/><image href="${atlasImg}" x="4" y="6" width="292" height="408" preserveAspectRatio="xMidYMid meet"/></g>`
   : `<g aria-hidden="true"><rect x="0" y="0" width="300" height="420" rx="18" fill="#FAF8F4"/><circle cx="150" cy="44" r="31" fill="currentColor" fill-opacity=".08"/></g>`;
 const zones=AT_ZONES.map(Z=>{const L=g[Z.z],live=L.filter(p=>!p.paused).length,on=live>0,lv=atLevel(live),wake=lv>=1&&!rm&&!plFocus(),best=atBest(L.filter(p=>!p.paused)),col=Z.c;
   const dots=L.slice(0,18).map((p,i)=>{const a=i*2.4,r=Z.star?14+i*1.2:6+i*1.6,x=Z.x+Math.cos(a)*r,y=Z.y+Math.sin(a)*r*.8;const rr=fresh.has(p.id)?5:p.sh==='heirloom'?3.6:p.sh==='gleaming'?3.2:2.7,c0=AT_SHINE[p.sh];
     if(p.paused)return `<circle class="at-dot at-paused" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-dasharray="1.5 1.5"/>`;
     return `<circle class="at-dot ev-${p.ev}${fresh.has(p.id)?' at-new':''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr}" fill="${p.ev==='self'?'#FFFDF9':c0}" stroke="${p.ev==='self'?c0:p.ev==='verified'?'#F2B632':'#FFFDF9'}" stroke-width="${p.ev==='self'?1.8:p.ev==='verified'?1.8:1}"/>${p.due&&!plFocus()?`<circle class="at-polish" cx="${(x+3.5).toFixed(1)}" cy="${(y-3.5).toFixed(1)}" r="1.6" fill="#fff"/>`:''}`;}).join('');
   const ring=on&&!o.mini?(()=>{const nx=atNextFor(live),prev=lv?AT_LEVELS[lv-1][0]:0,fr=nx?(live-prev)/(nx.at-prev):1,R0=Z.star?20:Z.z==='bones'?30:Z.z==='lungs'?30:20,C=2*Math.PI*R0;return `<circle cx="${Z.x}" cy="${Z.y}" r="${R0}" fill="${col}" fill-opacity=".10" stroke="${col}" stroke-opacity=".28" stroke-width="2"/><circle class="at-ring" cx="${Z.x}" cy="${Z.y}" r="${R0}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="${(C*fr).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${Z.x} ${Z.y})"/>`;})():'';
   const pin=Z.star
     ? `<circle cx="${Z.x}" cy="${Z.y}" r="${on?12+Math.min(L.length,6):10}" fill="${on?col:'rgba(255,253,249,0.88)'}" stroke="${col}" stroke-width="1.5"${best==='heirloom'||best==='gleaming'?' filter="url(#atglow)"':''}/><text x="${Z.x}" y="${Z.y+4.5}" text-anchor="middle" font-size="12" opacity="${on?1:.65}">${Z.star}</text>`
     : `<circle cx="${Z.x}" cy="${Z.y}" r="${on?9:6.5}" fill="${on?col:'rgba(255,253,249,0.72)'}" fill-opacity="${on?'.88':'.72'}" stroke="${on?'#FFFDF9':col}" stroke-width="${on?2:1.2}"${best==='heirloom'||best==='gleaming'?' filter="url(#atglow)"':''}/>`;
   return `<g class="at-z at-${Z.z}${wake?' at-wake':''}${focus===Z.z?' at-focus':''}" data-zone="${Z.z}"><title>${esc(Z.name)}: ${live} pearl${live===1?'':'s'}${L.length>live?`, ${L.length-live} paused`:''}</title>${ring}${pin}${dots}</g>`;}).join('');
 return `<svg class="atlas atlas-vector${o.mini?' mini':''}" viewBox="0 0 300 420" role="img" aria-label="Crisp Modern Medical Vector Body Atlas: ${total} pearl${total===1?'':'s'} lit across ${AT_ZONES.filter(Z=>g[Z.z].length).length} areas"><defs><filter id="atglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${body}${zones}</svg>`;}
function atLegend(){const g=atGroups();return `<ul class="atleg">${AT_ZONES.map(Z=>{const L=g[Z.z],n=L.filter(p=>!p.paused).length,pz=L.length-n,lv=atLevel(n),nx=atNextFor(n),prev=lv?AT_LEVELS[lv-1][0]:0,fr=nx?(n-prev)/(nx.at-prev):1;
  return `<li class="${n?'':'off'}"><span class="atsw" style="background:${Z.c}"></span>${esc(Z.name)} <b>${n}</b>${lv?' <span aria-label="awake">✨</span>'.repeat(Math.min(lv,1))+(lv>1?`<span class="small"> ${esc(AT_LEVELS[lv-1][1])}</span>`:''):''}${pz?` <span class="small muted">(${pz} paused)</span>`:''}
  <span class="atbar" role="img" aria-label="${nx?`${nx.need} more to ${nx.verb==='wakes'?'wake':nx.verb.replace(/s$/,'')}`:'top level'}"><i style="width:${Math.round(fr*100)}%;background:${Z.c}"></i></span></li>`;}).join('')}</ul>
  <p class="small muted" style="margin:8px 0 0">○ hollow: self-checked only · ● filled: typed and checked · gold ring: verified · white spark: ready to polish · dashed: paused while its source is corrected (still yours).</p>`;}
// The reveal after a pearl is kept: the oyster opens, the pearl flies to its place in the atlas.
let plReveal=null,plFlash='';
function pearlReveal(){const R=plReveal,Z=AT_ZONES.find(z=>z.z===R.zone),g=atGroups(),n=g[R.zone].filter(p=>!p.paused).length,up=R.before!==R.after&&R.before,lvNow=AT_LEVELS.find(x=>x[0]===n),nx=atNextFor(n),AT_WAKE=3;
 const nm={dull:'Dull',bright:'Bright',gleaming:'Gleaming',heirloom:'Heirloom'};
 return `<div class="plrev${R.polish?' polish':''}" role="status" data-act="pr-next"><div class="row plrev-top"><div class="oyster open" aria-hidden="true"><div class="shell top"></div><div class="pearl" style="--pc:${AT_SHINE[R.after]||'#fff'}"></div><div class="shell bot"></div></div>
  <div class="plrev-txt"><p class="plrev-h">${R.polish?`✨ <b>Polished</b>`:up?`${plGem(R.before)} → ${plGem(R.after)} <b>${nm[R.after]}!</b>`:R.before?`${plGem(R.after)} <b>Remembered</b>`:`${plGem(R.after)} <b>Pearl kept</b>`}</p>
  <p class="small" style="margin:0">${R.polish?`You relearned it, so the recheck mark is cleared. It's back on its schedule in <b>${esc(Z.name)}</b>.`:R.before?`<b>${esc(Z.name)}</b> holds ${n} pearl${n===1?'':'s'}.`:`+1 <b>${esc(Z.name)}</b>, now ${n} pearl${n===1?'':'s'}.`}${!R.polish&&!R.before&&lvNow?` <b>This area ${lvNow[1].replace('wakes','just woke up').replace(/^(glows|shines|radiates)$/,'now $1')}!</b>`:!R.polish&&!R.before&&nx?` ${nx.need} more and it ${nx.verb}.`:''}</p>
  <p style="margin:8px 0 0"><button type="button" data-act="pr-next">${plIdx>=plQueue.length?'See your atlas':'Next pearl'}</button></p></div></div>
  <div class="atwrap rev">${atlasSvg({fresh:new Set([R.id]),focus:R.zone})}</div></div>`;}
// ---------- v0.50: Proof A, The Electrolyte Connection (draft, Reviewer mode only) ----------


/* ---------- Proof A (Guarded by LEARNER in BOTH connPanel and connView; Mr. Ortiz labeled Delayed practice) ---------- */
const CN = window.CONNECTION;
let cnSel = null, cnSet = [], cnChain = {}, cnBad = [], cnTr = false, cnTrSel = null;
function connPanel() {
  if (!CN || LEARNER) return '';
  const S = CN.summary(st), today = E.today(st), ready = CN.transferReady(st, today);
  return `<section class="panel" style="margin-top:16px;border-style:dashed" aria-labelledby="cnh"><p class="eyebrow" style="margin:0">Draft proof · Reviewer only</p><h2 id="cnh" style="margin:2px 0 4px">🧪 ${esc(CN.PROOF.title)}</h2>
  <p class="small" style="margin:0 0 8px">${S.stage === 'done' ? (S.transfer ? `Done. Delayed practice case (Mr. Ortiz): ${S.transfer.ok ? 'right' : 'missed'}${S.transfer.early ? ' (taken early, for testing)' : ''}.` : ready ? '<b>The delayed practice case (Mr. Ortiz) is ready.</b>' : `Done. Delayed practice opens on ${esc(S.transferDue)}.`) : 'Investigate a lab change, decide, then rebuild the drug–electrolyte chain.'}</p>
  <div class="row" style="gap:8px">${S.stage !== 'done' ? `<button type="button" data-act="cn-open">${S.stage === 'brief' ? 'Start' : 'Continue'}</button>` : ''}${ready ? '<button type="button" data-act="cn-tr">Open delayed practice</button>' : ''}${S.stage === 'done' && !S.transfer && !ready ? '<button type="button" class="alt" data-act="cn-tr-force">Show delayed practice now (testing)</button>' : ''}${S.stage !== 'brief' ? '<button type="button" class="link" data-act="cn-reset">Reset proof</button>' : ''}</div></section>`;
}
function cnFb(q, ok, chosen, multi) {
  const wr = (multi ? chosen.filter(i => !q.key.includes(i)).concat(q.key.filter(i => !chosen.includes(i))) : [chosen]).filter(i => q.wrong[i]);
  return `<section class="panel" role="status"><p style="margin:0 0 6px"><b>${ok ? '✅ Right.' : 'Not this time.'}</b></p>${q.concept ? `<p class="small" style="margin:0 0 6px"><b>Concept:</b> ${esc(q.concept)}</p>` : ''}<p class="small" style="margin:0 0 6px"><b>Why:</b> ${esc(q.why)}</p>
  ${wr.length ? `<ul class="small" style="margin:0 0 6px;padding-left:18px">${wr.map(i => `<li>“${esc(q.options[i])}”: ${esc(q.wrong[i])}</li>`).join('')}</ul>` : ''}<details class="small"><summary>Why each other option is wrong</summary><ul style="padding-left:18px">${q.options.map((o, i) => q.wrong[i] ? `<li>“${esc(o)}”: ${esc(q.wrong[i])}</li>` : '').join('')}</ul></details><p class="small muted" style="margin:6px 0 0">Source: ${esc(q.src)}</p></section>`;
}
function connView() {
  if (!CN || LEARNER) return '';
  const P = CN.PROOF, r = CN.rec(st), head = `<p><button type="button" class="link" data-act="cn-exit">← Shift</button></p><p class="eyebrow">Draft proof (Reviewer only) · ${esc(P.title)}</p>`;
  if (cnTr) {
    const T = P.transfer, done = r.transfer;
    return head + `<h1 style="font-size:1.3rem">Delayed practice · Mr. Ortiz</h1><p class="small muted">Delayed practice (not an independent unseen transfer test while the same reviewer holds the key). No hints; your first answer is recorded.</p><section class="panel"><p style="margin:0 0 4px">${esc(T.client)}</p><p class="small" style="margin:0">${esc(T.labs)}</p></section><h2 style="font-size:1.1rem">${esc(T.stem)}</h2>
    ${done ? `<p role="status"><b>${done.ok ? '✅ Right.' : 'Not this time.'}</b> ${esc(T.why)}</p><p class="small muted">Answered ${done.delayDays} day${done.delayDays === 1 ? '' : 's'} after finishing the proof${done.early ? ' (early, for testing)' : ''}. Source: ${esc(T.src)}</p><button type="button" data-act="cn-exit">Back to Shift</button>`
    : `<div class="cnopts">${T.options.map((o, i) => `<button type="button" class="opt${cnTrSel === i ? ' on' : ''}" aria-pressed="${cnTrSel === i}" data-act="cn-trpick" data-i="${i}">${esc(o)}</button>`).join('')}</div><p><button type="button" data-act="cn-trgo" ${cnTrSel == null ? 'disabled' : ''}>Commit</button></p>`}`;
  }
  const brief = `<section class="panel"><div class="shmsg"><span class="shface">${cmPortrait(P.brief.who, 44)}</span><p style="margin:0"><b>Maya (LPN):</b> “${esc(P.brief.text)}”</p></div><p class="small" style="margin:8px 0 0">${esc(P.client)}</p></section>`;
  if (r.stage === 'brief') return head + brief + '<p><button type="button" data-act="cn-look">Look into it</button></p>';
  if (r.stage === 'investigate') {
    return head + brief + `<h2 style="font-size:1.1rem">Check what you need</h2><p class="small muted">Tap to open. Opened ${r.seen.length} of ${P.evidence.length}.</p><div class="cnev">${P.evidence.map(e => { const o = r.seen.includes(e.id); return `<button type="button" class="cncard${o ? ' open' : ''}" data-act="cn-ev" data-id="${e.id}" aria-expanded="${o}"><b>${esc(e.label)}</b>${o ? `<span class="small">${esc(e.text)}</span>` : '<span class="small muted">Tap to open</span>'}</button>`; }).join('')}</div>
    <h2 style="font-size:1.1rem;margin-top:16px">${esc(P.q1.stem)}</h2><div class="cnopts">${P.q1.options.map((o, i) => `<button type="button" class="opt${cnSel === i ? ' on' : ''}" aria-pressed="${cnSel === i}" data-act="cn-pick" data-i="${i}">${esc(o)}</button>`).join('')}</div><p><button type="button" data-act="cn-q1" ${cnSel == null ? 'disabled' : ''}>Commit</button></p>`;
  }
  if (r.stage === 'q1-fb') { const ok = r.q1.last === P.q1.key; return head + cnFb(P.q1, ok, r.q1.last, false) + `<p>${ok ? '<button type="button" data-act="cn-to-q2">Next</button>' : '<button type="button" data-act="cn-retry1">Try again</button>'}</p>${!ok ? '<p class="small muted">Your first answer stays recorded; getting it right now counts as recovery.</p>' : ''}`; }
  if (r.stage === 'q2') { return head + `<h2 style="font-size:1.1rem">${esc(P.q2.stem)}</h2><div class="cnopts">${P.q2.options.map((o, i) => `<button type="button" class="opt${cnSet.includes(i) ? ' on' : ''}" aria-pressed="${cnSet.includes(i)}" data-act="cn-tick" data-i="${i}">${esc(o)}</button>`).join('')}</div><p><button type="button" data-act="cn-q2" ${cnSet.length ? '' : 'disabled'}>Commit</button></p>`; }
  if (r.stage === 'q2-fb') { const ok = r.q2.last.slice().sort().join() === P.q2.key.slice().sort().join(); return head + cnFb(P.q2, ok, r.q2.last, true) + `<p>${ok ? '<button type="button" data-act="cn-to-chain">Next: connect it</button>' : '<button type="button" data-act="cn-retry2">Try again</button>'}</p>`; }
  if (r.stage === 'chain') {
    const C0 = P.chain, sel = (f, list) => `<select class="cnsel${cnBad.includes(f) ? ' bad' : ''}" data-cn-f="${f}" aria-label="${f[0] === 'n' ? 'Concept' : 'Link'} ${f.slice(1)}"><option value="">Choose…</option>${list.map(x => `<option${cnChain[f] === x ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
    return head + `<h2 style="font-size:1.1rem">Rebuild the chain</h2><p class="small muted">How do Mrs. Nair’s medicines and her potassium connect? Pick each piece.</p><div class="cnchain">${sel('n1', C0.nodes)}${sel('l1', C0.links)}${sel('n2', C0.nodes)}${sel('l2', C0.links)}${sel('n3', C0.nodes)}</div>
    ${cnBad.length ? `<p role="status" class="small"><b>${cnBad.length === 1 ? 'One piece doesn’t hold' : cnBad.length + ' pieces don’t hold'}.</b> They’re marked; change just those.</p>` : ''}<p><button type="button" data-act="cn-chain">Check the chain</button></p>`;
  }
  if (r.stage === 'done') {
    const S = CN.summary(st);
    return head + `<h1 style="font-size:1.3rem">Connection made</h1><section class="panel"><p class="cnline"><b>Furosemide</b> → can cause → <b>Low potassium</b> → raises the risk of → <b>Digoxin toxicity</b></p><p class="small">${esc(P.chain.why)}</p></section>
    <ul class="small" style="padding-left:18px"><li>Decision: ${esc(S.q1)}</li><li>Actions: ${esc(S.q2)}</li><li>Chain: ${esc(S.chain)}</li><li>Cues opened before deciding: ${S.cuesSeen} of 4</li></ul>
    <p class="small">A pearl on digoxin and potassium was added to your satchel. Delayed practice (Mr. Ortiz) opens on <b>${esc(S.transferDue)}</b>.</p>
    <div class="row" style="gap:8px"><button type="button" data-act="cn-pin">Pin chain to Memory Wall</button><button type="button" class="alt" data-act="cn-exit">Back to Shift</button></div>`;
  }
  return head;
}

/* ---------- Ward Shift Strip & Case File Player (with Optional Cue-First Reveal & Confidence Tracking) ---------- */
const SH_BY_STATION={chart:'rn',overnight:'rn',deduce:'rn',objection:'rn',hand:'maya',delegate:'rosa',board:'ken',gear:'ken',math:'maya',recheck:'joel'};
const SH_BY_STEP={'Recognize cues':'rn','Analyze cues':'rn','Prioritize hypotheses':'rn','Generate solutions':'maya','Take action':'rosa','Evaluate outcomes':'joel'};
const SH_ASK={rn:['You open the chart. What stands out?','Put it together. What is going on?','What comes first?'],maya:'“What do you want me to do?”',rosa:'“I’m free. What should I do first?”',ken:'“Ready when you are. What’s the plan?”',joel:'“Here are the new numbers.”'};
function shWho(it){return (it.station&&SH_BY_STATION[it.station])||SH_BY_STEP[it.cjmm]||'rn';}
function shClock(i){const m=7*60+i*25;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');}
function shAsk(it,who){if(who!=='rn')return SH_ASK[who];if(it.station==='math')return 'The order is in. Work out the dose.';const k=it.cjmm==='Recognize cues'?0:it.cjmm==='Analyze cues'?1:2;return SH_ASK.rn[k];}
function shiftStrip(cs,P,it){if(typeof COMM==='undefined')return '';const who=shWho(it),S=who==='rn'?null:COMM.staff(who),a=P.answers[it.id],cond=patientStatus(cs,P);
  const nm=S?`${esc(S.name)} (${S.role})`:'You (RN)';
  let line;if(!a)line=`<b>${nm}</b> ${esc(shAsk(it,who))}`;
  else{const full=a.score.points===a.score.max,part=!full&&a.score.points>0;
    line=who==='rn'?(full?`Good call. ${esc(cs.patient.alias)} is <b>${esc(cond)}</b>.`:`Not quite. ${esc(cs.patient.alias)} is <b>${esc(cond)}</b>. Read why below.`)
      :(full?`<b>${esc(S.name)}:</b> “On it.” ${esc(cs.patient.alias)} is <b>${esc(cond)}</b>.`:part?`<b>${esc(S.name)}:</b> “I’ll do what’s clear, but check the rest with me.” ${esc(cs.patient.alias)} is <b>${esc(cond)}</b>.`:`<b>${esc(S.name)}:</b> “Are you sure? That doesn’t look right.” ${esc(cs.patient.alias)} is <b>${esc(cond)}</b>.`);}
  return `<div class="shstrip" role="group" aria-label="On the ward"><span class="shclock">🏥 On the ward</span><span class="small shwhere">${esc(cs.patient.setting||'')}</span><div class="shmsg"><span class="shface">${cmPortrait(who,44)}</span><p style="margin:0">${line}</p></div></div>`;}
// When a file closes, each teammate who brought you a station you got fully right gains 1 bond (once per play).
function shGrantBond(cs,P){if(typeof COMM==='undefined'||P.bondGiven||cs.track||(st.trial&&!st.trial.done))return;const s2=COMM.ensure(st),c=s2.comm,got={};
  cs.items.forEach(x=>{const w=shWho(x),a=P.answers[x.id];if(w!=='rn'&&a&&a.score.points===a.score.max)got[w]=1;});
  c.shBond=c.shBond||{};const day=E.today(st);if(c.shBond[cs.id]===day){P.bondGiven=[];return;}c.shBond[cs.id]=day;
  const list=Object.keys(got).map(w=>{const before=COMM.level(c.bond[w]||0);c.bond[w]=(c.bond[w]||0)+1;return {w,up:COMM.level(c.bond[w])>before};});
  P.bondGiven=list;if(s2.play)s2.play.bondGiven=list;st=s2;if(ls)E.save(ls,st);}
function shBondRecap(P){const g=P.bondGiven||[];if(!g.length)return '';return `<section class="panel" style="margin-top:12px" aria-labelledby="shb"><h2 id="shb" style="margin:0 0 6px">Your team</h2><div class="row" style="gap:12px">${g.map(x=>{const S=COMM.staff(x.w);return `<div style="text-align:center">${cmPortrait(x.w,48)}<p class="small" style="margin:2px 0 0"><b>${esc(S.name)}</b> +1 bond${x.up?' · level up!':''}</p></div>`;}).join('')}</div><p class="small muted" style="margin:6px 0 0">Teammates whose questions you got fully right trust you more, once per file per day. Bond carries into Team commissions.</p></section>`;}
// v0.49: where this Case File sits in the curriculum (proposed mapping, shown on the first station)
function regChips(id){const R=window.REGISTRY,m=R&&R.MAP[id];if(!m)return '';return `<p class="regchips small" aria-label="Topic links">${m.b.map((b,i)=>`<span class="regchip${i?'':' main'}">${esc(b)}</span>`).join('')}${m.h.map(h=>`<span class="regchip hub">${esc(h)}</span>`).join('')}</p>`;}


function cueFirstOn() { return !(st.prefs && st.prefs.cueFirst === false); }

function fileplay() {
  const P = st.play, cs = FILES.find(c => c.id === P.caseId);
  if (P.done) return fileClosed(cs, P);
  const it = cs.items[P.idx], S = stOf(it), a = P.answers[it.id], obj = E.needsObjection(cs, it), objDone = !obj || P.objected[it.id];
  const pips = `<ol class="stations" aria-label="Stations">${cs.items.map((x, i) => { const sx = stOf(x), ax = P.answers[x.id]; return `<li class="${i < P.idx ? 'done' : i === P.idx ? 'on' : ''}"><span class="pip" aria-hidden="true">${sx.g}</span><span class="sn">${esc(sx.n)}</span>${ax && i < P.idx ? `<span class="small">${ax.score.points}/${ax.score.max}</span>` : ''}</li>`; }).join('')}</ol>`;
  const stNum = it.originalStation || (P.idx + 1);
  const chart = !(cs.timeline || []).length ? '' : `<details class="exhibit"${P.idx === 0 || it.station === 'chart' ? ' open' : ''}><summary>Chart · ${esc(cs.patient.alias)}</summary><div class="scroll"><table class="ext"><tbody>${cs.timeline.filter(x => !x.from_item || stNum >= x.from_item).map(x => `<tr${x.from_item && stNum === x.from_item ? ' class="newrow"' : ''}><th scope="row">${esc(x.t)}</th><td>${x.from_item && stNum === x.from_item ? '<b>New:</b> ' : ''}${esc(x.data)}</td></tr>`).join('')}</tbody></table></div></details>`;
  const inTrial = !!(st.trial && !st.trial.done && st.trial.queue[st.trial.idx] === cs.id), trialLens = inTrial && E.trialLensOK(st, CASES, SK, cs.id);
  const useCueGate = !a && !inTrial && cueFirstOn() && SP && SP.supportsCueFirst(it) && !cueRevealed[it.id];

  let h = `<p class="eyebrow">${inTrial ? (st.trial.rank === 'S' ? 'Practice run' : 'Rank ' + st.trial.rank + ' trial') + ' · file ' + (st.trial.idx + 1) + ' of ' + st.trial.queue.length : cs.track ? 'Orientation' : 'File'} · ${esc(cs.title)} · station ${P.idx + 1} of ${cs.items.length}</p>${P.idx === 0 ? regChips(cs.id) : ''}${inTrial && P.idx === 0 ? tipFor('trial') : ''}${shiftStrip(cs, P, it)}${pips}
  ${tipFor(it.station || '')}<section class="station st-${esc(it.station || 'x')}"><div class="shead"><span class="sglyph" aria-hidden="true">${S.g}</span><div><h1>${esc(S.n)}</h1><p class="small" style="margin:0">${esc(S.v)}</p></div></div>${cs.policy_exhibit ? policyHtml(cs.policy_exhibit) : ''}${chart}`;
  if (obj) {
    const H = cs.handoff;
    h += `<div class="handoff${P.objected[it.id] ? ' won' : ''}"><p class="who">${esc(H.speaker)} hands off:</p>${H.script.map((l, i) => `<button type="button" class="hline${P.objected[it.id] && i === H.flaw ? ' flaw' : ''}${P.last === 'overruled' && P.lastLine === i ? ' over' : ''}" data-line="${i}"${P.objected[it.id] ? ' disabled' : ''}>“${esc(l)}”</button>`).join('')}
    ${P.objected[it.id] ? `<p class="objection drop" role="status">Objection!</p><p class="small">${a ? esc(H.why) : 'Sustained: line ' + (H.flaw + 1) + ' is unsafe. Now make your case below.'}</p>` : P.last === 'overruled' ? '<p class="overruled" role="status">Overruled. That line holds up. Read it again: which one puts someone at risk?</p>' : '<p class="small muted">Tap the line you object to.</p>'}</div>`;
  }
  if (objDone) {
    h += `${gdIntent(it)}<h2 class="qstem">${esc(it.stem)}</h2>`;
    if (useCueGate) {
      h += `<div class="cue-gate"><p class="small"><b>Form your call first</b> before seeing the options. What is your clinical priority or action here?</p><div class="row" style="gap:8px"><button type="button" data-act="cue-show" data-id="${esc(it.id)}">Show choices</button><button type="button" class="link" data-act="cue-toggle">Always show choices immediately</button></div></div>`;
    } else {
      h += `<form id="q" novalidate>${body(it, a ? a.picks : null)}<p class="err" id="err" role="status"></p>${a ? '' : `<div class="row"><button type="submit" data-sure="1">${esc(S.go)} · I’m sure</button><button type="submit" class="alt" data-sure="0">Not sure</button>${inTrial && !trialLens ? '<span class="small muted">No Strategy Lens in a trial.</span>' : `<button type="button" class="link" data-act="file-lens" aria-expanded="${fileLens}">${fileLens ? 'Hide strategy' : 'Strategy'}</button>${trialLens ? '<span class="small muted">Specialist perk: Lens allowed</span>' : ''}`}</div>`}</form>${!a && fileLens && (!inTrial || trialLens) ? lens(it) : ''}`;
    }
  }
  h += '</section>';
  if (a) {
    const sc = a.score, full = sc.points === sc.max;
    const isAmbig = !!(st.blindSpots && st.blindSpots[it.id] && st.blindSpots[it.id].ambiguous);
    h += `<div class="replay ${full ? 'clear' : ''}" role="status"><p class="big">${full ? 'Station cleared' : 'Partial'} · ${sc.points}/${sc.max}</p><p><b>Scored ${esc(sc.rule)}</b>${sc.wrong != null ? `: ${sc.right} right, ${sc.wrong} wrong` : ''}.</p><p style="margin:0">${esc(it.why)}</p>${full ? '' : RQ_BACK}<div class="row" style="margin-top:8px;gap:10px;align-items:center"><button type="button" class="link" data-act="flag-ambig" data-id="${esc(it.id)}" data-cs="${esc(cs.id)}">${isAmbig ? 'Flagged as ambiguous ✓' : 'Question seems ambiguous'}</button>${qaFoot('item', it.id)}</div></div>
    <div class="row"><button type="button" data-act="file-next">${P.idx + 1 < cs.items.length ? 'Next station: ' + esc(stOf(cs.items[P.idx + 1]).n) : 'Close the file'}</button><button type="button" class="link" data-act="file-exit">Save and leave</button></div>`;
  } else {
    h += `<p style="margin-top:12px"><button type="button" class="link" data-act="file-exit">${inTrial ? 'Pause the trial' : 'Save and leave'}</button></p>`;
  }
  return h;
}

function fileClosed(cs, P) {
  shGrantBond(cs, P);
  const S = P.summary, os = E.orientationStatus(st), isO = !!cs.track;
  return `<section class="closedfile"><span class="stamp big-stamp drop">${isO ? (cs.track === 'check' ? (S.pct >= E.CLEAR_PCT ? 'Test-out passed' : 'Not yet') : 'Track cleared') : 'Case closed'}</span>${isO ? `<p class="banner ${os.cleared ? '' : 'warm'}">${os.cleared ? 'Orientation cleared. Rank E is unlocked.' : cs.track === 'check' ? `You need ${E.CLEAR_PCT}% to test out.` : `One track down.`}</p>` : ''}<h1>${esc(cs.title)}</h1><p><span class="big">${S.pct}%</span> of points · best ${S.best}% · play ${S.plays}</p>
  <ol class="stations recap">${cs.items.map(x => { const sx = stOf(x), ax = P.answers[x.id]; return `<li class="${ax.score.points === ax.score.max ? 'done' : 'part'}"><span class="pip" aria-hidden="true">${sx.g}</span><span class="sn">${esc(sx.n)}</span><span class="small">${ax.score.points}/${ax.score.max}</span></li>`; }).join('')}</ol>
  ${S.overruled ? `<p class="small muted">Overruled ${S.overruled} time${S.overruled > 1 ? 's' : ''} before the objection landed.</p>` : ''}
  ${S.cards.length ? `<h2>Added to your binder</h2><div class="binder">${S.cards.map(id => { const c = card(id); return `<div class="badge t0 drop"><span class="tierchip t0 tier">Common</span><h3>${esc(c.front)}</h3><p class="small">${esc(c.back)}</p></div>`; }).join('')}</div><p class="small muted">They come back for recall tomorrow in your Handoff.</p>` : ''}
  ${shBondRecap(P)}<div class="row" style="margin-top:14px">${S.trial ? `<button type="button" data-act="trial-next">${st.trial.idx + 1 < st.trial.queue.length ? 'Next trial file' : 'See the trial result'}</button>` : `<button type="button" data-act="file-exit">Back to Case Files</button><button type="button" class="alt" data-file-replay="${esc(cs.id)}">Replay this file</button>`}</div></section>`;
}

/* ---------- Trials, Tips, Tour, Skills, Binder, Shift & All 13 NGN Item Renderers ---------- */
function trialCard(rk){const T=E.trialStatus(st,FILES,rk);
  const head=rk==='S'?`<h3>Practice run</h3><p class="small muted">Four full Case Files from four different exam categories, back to back: 24 questions, no Strategy Lens. Aim for about 2 minutes a question, the exam’s pace. You meet the <b>practice target</b> at ${E.S_READY}% overall with every category at ${E.S_FLOOR}% or more. Two runs cover all 8 categories.</p>`:`<h3>Rank-up trial</h3><p class="small muted">Two full Case Files back to back, one from each gate, your weakest first. No Strategy Lens. Pass at ${E.CLEAR_PCT}%, scored question by question. A miss keeps all your progress.</p>`;
  if(T.active)return `<div class="trial on">${head}<button type="button" data-act="trial-go" data-rank="${rk}">${rk==='S'?'Continue the run':'Continue the trial'} (file ${st.trial.idx+1} of ${st.trial.queue.length})</button></div>`;
  if(!T.ready)return `<div class="trial">${head}<p class="small"><b>Locked.</b> ${T.prereq?'':T.prev?'Pass the Rank '+T.prev+' trial. ':'Clear the Orientation. '}${rk==='S'?'Practice runs open after Rank A.':''}${T.gates.map(g=>`${esc(SHORT[g.need]||g.need)}: ${g.closed?'✓ a file closed':'close one Case File'}`).join(' · ')}</p></div>`;
  return `<div class="trial on">${head}${T.state.attempts?`<p class="small">${rk==='S'?'Runs':'Attempts'} ${T.state.attempts} · best ${T.state.best}%${T.state.passed?(rk==='S'?' · <b>Rank S earned</b>':' · <b>passed</b>'):''}</p>`:''}<div class="row"><button type="button" data-act="trial-start" data-rank="${rk}">${rk==='S'?(T.state.attempts?'Start another readiness run':'Start your first readiness run'):T.state.attempts?'Take the trial again':'Start the Rank '+rk+' trial'}</button>${T.last?'<button type="button" class="alt" data-act="trial-view">See last result</button>':''}</div></div>`;}
function trialView(){const T=st.trial,R=T&&T.result;if(!R)return filesBoard();if(T.rank==='S')return sView(T,R);
  const bar=(label,pct)=>`<div class="eb"><span>${esc(label)}</span><span class="bar"><i style="width:${pct==null?0:pct}%"></i></span><span>${pct==null?'–':pct+'%'}</span></div>`;
  const tips={C:'Replay the Case Files in the gate where your content score is lowest.',D:'Your weakest step was “'+(R.weakestStep||'')+'”. Replay a Case File and slow down at that station.',E:'Formats with +/− scoring cost you most. Turn the Strategy Lens back on for select-all, highlight and multi-answer grids.',F:'Prioritization was your weakest track. Replay the Handoff Objection and prioritize stations.'};
  const rk=T.rank,NEXT={E:'Rank D · New Grad',D:'Rank C · Staff RN',C:'Rank B · Charge RN',B:'Rank A · Preceptor',A:'Rank S · Rapid Response'},NEXTG={E:'Its gates are open now: pharmacology and reduction of risk.',D:'Its gates are open now: physiological adaptation, emergencies and body systems.',C:'Its gates are open now: health promotion and psychosocial integrity.',B:'Its gates are open now: basic care and comfort, and a mixed multi-system gate.',A:'Practice runs are open now: four Case Files from four exam categories, no Lens, scored by category.'};
  return `<section class="closedfile"><span class="stamp big-stamp drop">${R.passed?'Rank '+rk+' passed':'Not yet'}</span><h1>Rank ${rk} trial</h1><p><span class="big">${R.pct}%</span> across ${R.items} questions · you need ${E.CLEAR_PCT}%</p>
  ${R.passed?`<p class="banner">Promoted to <b>${NEXT[rk]}</b>. ${NEXTG[rk]}</p>`:`<p class="banner warm">Nothing is lost. ${esc(tips[R.weakest]||'')}</p>`}
  <h2>By track</h2><div class="errbars">${R.tracks.map(t=>bar(t.id+'. '+t.name+(t.id==='C'?' (weakest gate)':t.id==='D'?' (weakest step)':t.id==='E'?' (+/− formats)':''),t.pct)).join('')}</div>
  <h2>Critical thinking by step</h2><div class="errbars">${E.STEP_ORDER.map(k=>bar(k,R.tracks[1].parts[k])).join('')}</div>
  <h2>Content by gate</h2><div class="errbars">${Object.keys(R.tracks[0].parts).map(k=>bar(SHORT[k]||k,R.tracks[0].parts[k])).join('')}</div>
  <div class="row" style="margin-top:14px"><button type="button" data-act="trial-done">Back to the path</button>${R.passed?'':`<button type="button" class="alt" data-act="trial-start" data-rank="${rk}">Try again</button>`}</div></section>`;}
function sTrendPanel(){const tr=E.sTrend(st);if(!tr.runs.length)return '';
  const cell=p=>p==null?'<span class="muted">not yet run</span>':`<span class="chipst ${p>=E.S_READY?'ok':p>=E.S_FLOOR?'':'warn'}">${p}%</span>`;
  return `<div class="panel" style="margin-top:12px"><h3 style="margin-top:0">Practice performance</h3><p class="small">${tr.runs.length} run${tr.runs.length>1?'s':''} · last: <b>${esc(tr.runs[tr.runs.length-1].verdict)}</b> at ${tr.runs[tr.runs.length-1].pct}%${tr.streak>1?` · Consecutive runs meeting the practice target: ${tr.streak}`:''}</p>
  <div class="scroll"><table><thead><tr><th scope="col">Category</th><th scope="col" class="c">Latest run</th></tr></thead><tbody>${tr.latest.map(r=>`<tr><th scope="row" style="font-weight:400">${esc(SHORT[r.need]||r.need)}</th><td class="c">${cell(r.pct)}</td></tr>`).join('')}</tbody></table></div>
  <p class="small muted">Runs ${tr.runs.slice(-8).map(r=>r.pct+'%').join(' → ')}</p><p class="small muted">Practice readiness only, built on draft cases. It doesn’t predict your NCLEX result.</p></div>`;}
function sView(T,R){const bar=(label,pct)=>`<div class="eb"><span>${esc(label)}</span><span class="bar"><i style="width:${pct==null?0:pct}%"></i></span><span>${pct==null?'–':pct+'%'}</span></div>`;
  const parts=R.tracks[0].parts,weak=Object.keys(parts).sort((a,b)=>parts[a]-parts[b])[0],pace=R.minutes!=null&&R.items?Math.round(10*R.minutes/R.items)/10:null;
  const msg=R.verdict==='Practice target met'?(R.earned?'Practice target met on two runs in a row, all 8 categories covered. <b>Rank S earned.</b> Keep running checks as your exam gets closer.':'Every category in this run cleared the bar. Run again: the next run covers the other four categories, and two runs meeting the target in a row earn Rank S.'):R.verdict==='Close'?`Overall you’re close. ${esc(SHORT[weak]||weak)} held you back; replay its Case Files on the path, then run again.`:`Not yet. Start with ${esc(SHORT[weak]||weak)}: replay its Case Files with the Lens on, then run again.`;
  return `<section class="closedfile"><span class="stamp big-stamp drop">${esc(R.verdict)}</span><h1>Practice run</h1><p><span class="big">${R.pct}%</span> across ${R.items} questions · Practice target needs ${E.S_READY}% overall and ${E.S_FLOOR}% in every category</p>
  <p class="banner${R.verdict==='Practice target met'?'':' warm'}">${msg}</p>
  <h2>By exam category</h2><div class="errbars">${Object.keys(parts).map(k=>bar(SHORT[k]||k,parts[k])).join('')}</div>
  <h2>Critical thinking by step</h2><div class="errbars">${E.STEP_ORDER.map(k=>bar(k,R.tracks[1].parts[k])).join('')}</div>
  ${pace!=null&&R.minutes>=1?`<p class="small" style="margin-top:12px">Clock time ${R.minutes} min, about ${pace} min a question${pace>2.5?'. The exam allows about 2; practice the Lens tactics to speed up your reads.':'.'} Paused time counts.</p>`:''}
  <p class="small muted">Practice readiness only, built on draft cases. It doesn’t predict your NCLEX result.</p>
  <div class="row" style="margin-top:14px"><button type="button" data-act="trial-done">Back to the path</button><button type="button" class="alt" data-act="trial-start" data-rank="S">Run again</button></div></section>`;}
const TIPS_ST={brief:'Briefings teach the exam’s own rules. Answer first, then read why.',anatomy:'Dissection: find the parts of a question before you try to answer it.',chart:'Chart Detective: highlight only what changes your next move. Extra highlights cancel correct ones.',overnight:'Overnight Report: read each row left to right. The change matters more than any one number.',deduce:'Deduction Board: build one explanation. Every piece has to fit the others.',objection:'Handoff Objection: tap the unsafe line. A wrong tap is “Overruled” and costs no points.',hand:'Care Plan Hand: some cards are traps. Playing a trap costs as much as missing a good card.',gear:'Gear Up: prepare the equipment or medication. Check the scoring line: put-in-order is all or nothing; grouped select-all is +/−.',delegate:'Delegation Party: assessment, teaching and judgment stay with the RN.',board:'Ward Board: set the order. Whoever is in danger right now goes first.',recheck:'Recheck: judge each finding against the goal of the plan.',math:'Med Math: exact answers only. Keep units in the set-up and round once.',trial:'Rank trial: no Strategy Lens, two files back to back. Your result comes broken down by track.'};
function tipFor(key){if(!TIPS_ST[key]||st.tips.off||st.tips.seen[key])return '';return `<aside class="tip" role="note"><p><b>Tip.</b> ${esc(TIPS_ST[key])}</p><div class="row"><button type="button" class="alt" data-tip="${esc(key)}">Got it</button><button type="button" class="link" data-act="tips-off">Turn off tips</button></div></aside>`;}
/* ---------- onboarding tour: skippable, replayable ---------- */
const TOUR=[{t:null,h:'Welcome to your first shift',b:'Four quick stops. You can skip them any time.'},
 {t:'.shift-hero',h:'Start here',b:'One next step, chosen for you. Anything you miss comes back here on its due day.'},
 {t:'.hy-sticky-card',h:'One card',b:'Five short rounds. Play them in a spare minute, or flip to the note.'},
 {t:'.ward-strip',h:'Your ward',b:'Send your team on a task, tell them what to report, and collect it a few minutes later.'},
 {t:'header .v054-dock',h:'Everything else',b:'Ward has case files, Play has cards and reviews, Map has sprints, and More has your plan, backups and settings.'},
 {t:null,h:'Where to start',b:'Start with the Orientation, or take its test-out if you already know the exam.',last:true}];
let tour=null;
function drawTour(){document.getElementById('coach')?.remove();if(tour==null)return;const T=TOUR[tour],el=T.t&&document.querySelector(T.t);
  const d=document.createElement('div');d.id='coach';d.innerHTML=`<div class="coach-dim"></div>${el?'<div class="coach-spot"></div>':''}<div class="coach-card" role="dialog" aria-modal="true" aria-labelledby="coach-h" tabindex="-1"><p class="small muted" style="margin:0 0 4px">Tutorial · ${tour+1} of ${TOUR.length}</p><h2 id="coach-h">${esc(T.h)}</h2><p>${esc(T.b)}</p><div class="row">${T.last?'<button type="button" data-tour="orient">Go to the Orientation</button><button type="button" class="alt" data-tour="done">Explore on my own</button>':`<button type="button" data-tour="next">${tour?'Next':'Start the tour'}</button><button type="button" class="link" data-tour="skip">Skip tutorial</button>`}</div></div>`;
  document.body.appendChild(d);const card=d.querySelector('.coach-card');
  if(el){el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect(),sp=d.querySelector('.coach-spot');sp.style.cssText=`top:${r.top-6}px;left:${r.left-6}px;width:${r.width+12}px;height:${r.height+12}px`;
    const ch=card.offsetHeight,below=r.bottom+14+ch<innerHeight-8;card.style.top=(below?r.bottom+14:r.top-14-ch>=12?r.top-14-ch:Math.max(12,innerHeight-ch-12))+'px';}
  else card.classList.add('mid');
  card.focus();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tour]');if(!b)return;const a=b.dataset.tour;
  if(a==='next'){tour++;drawTour();return;}
  const fin=a!=='skip';tour=null;drawTour();if(a==='orient')view='files';set(E.setOnboard(st,{skipped:!fin,step:fin?TOUR.length:0}));});
app.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('g[role=button][data-act]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
// rc2 (Gemini F2): Enter in the nameplate box saves it, like the Save button, and keeps the cursor in the box.
app.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target&&e.target.id==='nr-title'&&window.NURSE){e.preventDefault();set(window.NURSE.setPrefs(st,{title:e.target.value}),false);const i=app.querySelector('#nr-title');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length);}}});
document.addEventListener('keydown',e=>{if(tour!=null&&e.key==='Escape'){tour=null;drawTour();set(E.setOnboard(st,{skipped:true}));}});
addEventListener('resize',()=>{if(tour!=null)drawTour();});
addEventListener('offline-change',()=>{if(view==='settings'||view==='today')render(false);});


/* ---------- topic skill trees ---------- */
const SK=window.SKILLS||{chapters:[],trees:[],weights:{}};
let treePeek=null;
function skillsView(){
  const T=SK.trees.map(t=>E.treeProgress(st,CASES,SK,t.id)),mine=st.build&&st.build.tree,cv=E.coverage(st,SK);
  const chap=n=>SK.chapters.find(c=>c.n===n);
  const nodeRow=nd=>{const c=chap(nd.n),lab={empty:'No cases yet',ready:'Ready',progress:nd.pct+'%',mastered:'Mastered'}[nd.state];
    return `<li class="node ${nd.state}"><span class="nd" aria-hidden="true">${nd.state==='mastered'?'★':nd.state==='empty'?'·':'◆'}</span><div><b>${LEARNER?'':`Ch ${c.n} · `}${esc(c.t)}</b><br><span class="small muted">${LEARNER?'Topic area':`Topic area`}${nd.cases.length?` · ${nd.cases.length} Case File${nd.cases.length>1?'s':''}`:''}</span>
    ${nd.cases.length?`<div class="row" style="margin-top:6px">${nd.cases.map(id=>{const cs=CASES.find(x=>x.id===id),f=st.files[id];return `<button type="button" class="alt small-btn" data-file="${esc(id)}">${esc(cs.title)}${f&&f.closed?' · '+f.best+'%':''}</button>`}).join('')}</div>`:''}</div><span class="chipst">${esc(lab)}</span></li>`};
  const card=t=>`<article class="treecard${t.id===mine?' mine':''}"><h3>${esc(t.name)}${E.specialist(st,CASES,SK,t.id).earned?' <span class="chipst">★ Specialist</span>':''}</h3><p class="small muted">${esc(SK.trees.find(x=>x.id===t.id).blurb)}</p><p class="small">${t.total} chapters · ${t.cases} Case File${t.cases===1?'':'s'}${t.closed?` · ${t.closed} closed, avg ${t.pct}%`:''}</p><div class="bar"><i style="width:${t.total?Math.round(100*t.mastered/t.total):0}%"></i></div><div class="row" style="margin-top:8px">${t.id===mine?'<span class="small"><b>Your main tree</b></span>':`<button type="button" class="${mine?'alt':''}" data-tree="${t.id}">${mine?'Switch to this tree':'Choose this tree'}</button>`}<button type="button" class="link" data-peek="${t.id}">${treePeek===t.id?'Hide branches':'See branches'}</button></div>${treePeek===t.id&&t.id!==mine?`<ul class="nodes">${t.nodes.map(nodeRow).join('')}</ul>`:''}</article>`;
  const M=mine&&T.find(t=>t.id===mine);
  const Q=mine?E.treeQueue(st,CASES,SK,mine):[],SP=mine?E.specialist(st,CASES,SK,mine):null,ADV=E.adviseTree(st,CASES,SK),sty=E.styleOf(st),pf=(st.build&&st.build.prefs)||{weak:[],approach:'fix'},REC=E.recommendTrees(st,CASES,SK,pf);
  const nextQ=Q.find(q=>q.best==null||q.best<80)||Q[0];
  const play=M&&M.cases?`<div class="row" style="margin:10px 0">${nextQ?`<button type="button" data-file="${esc(nextQ.id)}">Practice this tree</button>`:''}<span class="small muted">Weakest first: new cases, then your lowest scores.</span></div>
    <ol class="small qlist">${Q.slice(0,3).map(q=>`<li>${esc(CASES.find(c=>c.id===q.id).title)} <span class="muted">· ${esc(q.why)}</span></li>`).join('')}</ol>
    <p class="small">${SP.earned?`<b>★ ${esc(SP.title)}.</b> Perk unlocked: the Strategy Lens is allowed in rank trials on ${esc(M.name)} cases.`:`<b>Specialist:</b> close all ${SP.cases} ${esc(M.name)} Case Files with an 80% average (now ${SP.closed} of ${SP.cases}${SP.pct!=null?', '+SP.pct+'%':''}). Perk: the Strategy Lens in rank trials on this tree’s cases.`}</p>`:'';
  const adv=ADV?`<p class="banner warm">${esc(ADV.msg)} <button type="button" class="alt small-btn" data-tree="${esc(ADV.id)}">Switch to ${esc(ADV.name)}</button></p>`:'';
  const chooser=`<section class="panel" aria-labelledby="hc"><h2 id="hc">Help me choose a tree</h2><p class="small muted">Tell it how you feel and how you like to review. It suggests three trees from your answers and your results so far, and updates as you play. You decide.</p>
    <form id="tq" class="ck"><fieldset><legend>Which topics feel weakest?</legend><div class="chips">${SK.trees.map(t=>`<label class="chip"><input type="checkbox" name="wk" value="${t.id}"${pf.weak.includes(t.id)?' checked':''}><span>${esc(t.name)}</span></label>`).join('')}</div></fieldset>
    <fieldset><legend>How do you want to review?</legend><div class="chips">${Object.keys(E.APPROACHES).map(k=>`<label class="chip"><input type="radio" name="ap" value="${k}"${pf.approach===k?' checked':''}><span>${esc(E.APPROACHES[k])}</span></label>`).join('')}</div></fieldset>
    <button type="button" data-act="tree-suggest">Suggest trees</button></form>
    <ol class="recs">${REC.map(r=>`<li><b>${esc(r.name)}</b>${r.mine?' <span class="small muted">· your tree</span>':''}<br><span class="small muted">${esc(r.why.join(' · ')||'A good general start')}</span>${r.mine?'':`<br><button type="button" class="alt small-btn" data-tree="${esc(r.id)}">Choose ${esc(r.name)}</button>`}</li>`).join('')}</ol></section>`;
  const styleP=`<section class="panel" aria-labelledby="rs"><h2 id="rs">Your review style</h2><p class="small muted">Sets how much your tree shapes Today’s Case Files. Change it any time.</p><div class="chips">${[['path','Path first','Follow the ranks; your tree just tracks progress'],['balanced','Balanced','Your tree, your exam gaps and the Path'],['tree','Tree focus','Mostly your tree, plus one exam gap']].map(x=>`<button type="button" class="${sty===x[0]?'':'alt '}stylebtn" data-style="${x[0]}" aria-pressed="${sty===x[0]}"><b>${x[1]}</b><br><span class="small">${x[2]}</span></button>`).join('')}</div></section>`;
  const cov=`<section class="panel" aria-labelledby="cov"><h2 id="cov">Exam coverage</h2><p class="small muted">Your tree is your choice; the exam isn’t. This shows how your practice so far spreads across the 8 test-plan categories, next to their exam weight.${cv.total<12?' It fills in once you’ve answered at least 12 Case File questions.':''}</p>
    <div class="scroll"><table><thead><tr><th scope="col">Category</th><th scope="col" class="c">Exam</th><th scope="col" class="c">You</th></tr></thead><tbody>${cv.rows.map(r=>`<tr${r.under?' class="under"':''}><th scope="row" style="font-weight:400">${esc(SHORT[r.need]||r.need)}${r.under?'<br><span class="chipst warn">Under-practiced</span>':''}</th><td class="c">${r.lo}–${r.hi}%</td><td class="c">${r.share}%<br><span class="small muted">${r.n} q${r.pct==null?'':' · '+r.pct+'% right'}</span></td></tr>`).join('')}</tbody></table></div></section>`;
  return `<h1>Skills</h1><p class="muted">Pick a topic tree to grow first, like choosing a class, or let the helper below suggest one. Each branch is a topic area; it fills only when you clear its Case Files. Ranks on the Path still test every category, so a tree is a focus, not a way around the exam.</p>
  ${M?`<section class="panel mytree" aria-labelledby="mt"><h2 id="mt">${esc(M.name)} <span class="small muted">· your main tree</span></h2><p class="small">${M.mastered} of ${M.total} branches mastered · ${M.cases} Case File${M.cases===1?'':'s'} so far${M.closed?` · average ${M.pct}%`:''}</p><div class="bar big"><i style="width:${M.total?Math.round(100*M.mastered/M.total):0}%"></i></div>${adv}${M.cases?play:'<p class="banner warm">No Case Files in this tree yet. Its branches show the topics to study; cases arrive in later builds.</p>'}<ul class="nodes">${M.nodes.map(nodeRow).join('')}</ul></section>`:''}
  ${mine?styleP+chooser:chooser+styleP}<h2 style="margin-top:20px">${mine?'Other trees':'Choose your starting tree'}</h2><div class="trees">${T.filter(t=>t.id!==mine).map(card).join('')}</div>${cov}`;}

/* ---------- Binder ---------- */
function binder(){
  return `<h1>Binder</h1><p class="muted">Common: added. Uncommon: recalled once. Rare: recalled on two different days. Holo: Rare and used correctly in a question without the Lens.</p>
  <div class="binder">${C.cards.concat(ALLC().filter(x=>st.cards[x.id]&&!C.cards.some(y=>y.id===x.id))).map(c=>{const s=st.cards[c.id];if(!s)return `<div class="badge locked"><span class="tierchip tier">Locked</span><h3>${esc(c.topic)}</h3><p class="small">Unlocks in a future shift.</p></div>`;
  return `<div class="badge t${s.level}"><span class="tierchip t${s.level} tier">${E.TIERS[s.level]}</span><h3>${esc(c.front)}</h3><p class="small">${esc(c.back)}</p>${draftBadge('card',c.id)}<p class="small muted">${esc(c.topic)} · next recall ${esc(s.due)}</p>${E.noteFor(st,'card',c.id)?'<p class="small muted">On your wall</p>':`<button type="button" class="alt" data-pin="${esc(c.id)}">Pin to wall</button>`}</div>`}).join('')}</div>
  <p style="margin-top:16px"><button type="button" class="alt" data-nav="today">Back to Today</button></p>`;
}

/* ---------- Shift ---------- */
function shift(){
  const sh=st.shift,ph=shiftPhases(sh),pi=ph.indexOf(sh.phase);
  const track=`<div class="track" style="grid-template-columns:repeat(${ph.length},minmax(0,1fr))" aria-label="Shift progress">${ph.map((x,i)=>`<span class="${i<pi?'done':i===pi?'on':''}">${PHN[PH.indexOf(x)]}</span>`).join('')}</div>`;
  return track+`<section class="card" id="card">${({handoff,rounds,debrief,charting})[sh.phase](sh)}</section>`;
}
function handoff(sh){
  if(!sh.handoff.length){const c=card(sh.intro);return `<p class="eyebrow">Handoff · new card</p><h1>A new card for your binder</h1>
  <div class="badge t0 drop"><span class="tierchip t0 tier">Common</span><h3>${esc(c.front)}</h3><p>${esc(c.back)}</p></div>
  <p class="small muted" style="margin-top:10px">It comes back for recall tomorrow. Remember it then and it levels up.</p><div class="row"><button type="button" data-act="ack">Add to binder and start rounds</button></div>`;}
  const id=sh.handoff[sh.h];
  if(st.wall&&st.wall[id]){const n=st.wall[id];return `<p class="eyebrow">Handoff · ${sh.h+1} of ${sh.handoff.length} · wall note (${esc(KIND[n.kind]).toLowerCase()})</p><h1>${esc(n.front)}</h1>
  ${sh.flipped?`<div class="lens"><p style="margin:0">${esc(n.back)}</p></div><p>Did you get it before you looked?</p><div class="row"><button type="button" data-act="got">Got it</button><button type="button" class="alt" data-act="notyet">Not yet</button></div>`
  :`<label for="say" class="small muted">Say it out loud or type it. This box isn't marked.</label><textarea id="say"></textarea><div class="row" style="margin-top:10px"><button type="button" data-act="flip">Show answer</button></div>`}`;}
  const c=card(id),s=st.cards[id];
  return `<p class="eyebrow">Handoff · card ${sh.h+1} of ${sh.handoff.length}</p><h1>${esc(c.front)}</h1>
  ${sh.flipped?`<div class="lens"><p style="margin:0">${esc(c.back)}</p>${qaFoot('card',c.id)}</div><p>Did you get it before you looked?</p><div class="row"><button type="button" data-act="got">Got it</button><button type="button" class="alt" data-act="notyet">Not yet</button></div>`
  :`<label for="say" class="small muted">Say it out loud or type it. This box isn't marked.</label><textarea id="say"></textarea><div class="row" style="margin-top:10px"><button type="button" data-act="flip">Show answer</button></div>`}
  <p class="small muted" style="margin-top:12px">Currently <span class="tierchip t${s.level}">${E.TIERS[s.level]}</span></p>`;
}
// v0.26: a case's rules (scope, privacy) travel with its items to every route, shown before you answer
const POLICY_OF=id=>{const cs=(window.CASES_ALL||CASES).find(c=>c.policy_exhibit&&c.items.some(i=>i.id===id));return cs?cs.policy_exhibit:'';};
const policyHtml=p=>/^Rules for this case/.test(p)?`<p class="note-in policy">${esc(p)}</p>`:`<p class="note-in policy"><b>Rules for this case.</b> ${esc(p)}</p>`;
const policyBox=id=>{const p=POLICY_OF(id);return p?policyHtml(p):'';};
function rounds(sh){
  const id=sh.rounds[sh.r],it=item(id),a=sh.answers[id]||{},done=!!a.score,faded=E.lensFaded(st,it.type);
  let h=`<p class="eyebrow">Rounds · question ${sh.r+1} of ${sh.rounds.length} · ${tname(it)}</p>${policyBox(id)}${gdIntent(it)}<h1>${esc(it.stem)}</h1>`;
  h+=`<form id="q" novalidate>${body(it,done?a.picks:null)}<p class="err" id="err" role="status"></p>`;
  if(!done)h+=`<div class="row"><button type="submit">Lock my answer</button>${faded&&!lensOpen?'<button type="button" class="link" data-act="lens">Lens (you rarely need it now)</button>':lensOpen?'':'<button type="button" class="alt" data-act="lens">Strategy Lens</button>'}</div>`;
  h+='</form>';
  if(lensOpen||a.lens&&!done)h+=lens(it);
  if(done){const sc=a.score;h+=`<div class="replay" role="status"><p class="big">${sc.points} / ${sc.max}</p><p><b>Score replay.</b> Scored ${esc(sc.rule)}${sc.wrong!=null?`: ${sc.right} right, ${sc.wrong} wrong`:''}.${a.lens?' You used the Lens, so this counts as assisted (half XP).':''}</p><p style="margin:0">${esc(it.why)}</p>${qaFoot('item',it.id)}</div>
  <div class="row"><button type="button" data-act="next">${sh.r+1<sh.rounds.length?'Next question':'Go to debrief'}</button></div>`;}
  return h;
}
function lens(it){return `<dl class="lens" aria-label="Strategy Lens"><dt>What it's asking</dt><dd>${esc(it.lens.decoder)}</dd><dt>How this type scores</dt><dd>${esc(it.lens.tactic)}</dd><dt>Rule to use</dt><dd>${esc(it.lens.frame)}</dd></dl>`;}
function mk(isKey,picked,done){if(!done)return '';if(picked&&isKey)return '<span class="mark right">✓ +1</span>';if(picked)return '<span class="mark wrong">✗ wrong</span>';if(isKey)return '<span class="mark miss">missed</span>';return '';}
function trendTable(tr){return `<div class="scroll trend"><table class="ext"><caption class="small muted">Readings over time</caption><thead><tr>${tr.head.map((h,i)=>`<th scope="col"${i?' class="c"':''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tr.rows.map(r=>`<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(v=>`<td class="c">${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
function body(it,p){return (it.trend?trendTable(it.trend):'')+body0(it,p);}
function ok1(good,keyTxt){return good?'<span class="mark right">✓ +1</span>':'<span class="mark wrong">✗ '+esc(keyTxt)+'</span>';}
/* stable per-item shuffle: options never sit in authoring order, and the order is the same on every render */
function hsh(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function numOf(x){const m=String(x).replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?parseFloat(m[0]):0;}
function ord(it,salt,n,arr){if(arr&&arr.every(x=>/^[\d<>≤≥-]/.test(String(x).trim())))return [...Array(n).keys()].sort((i,j)=>(numOf(arr[i])-numOf(arr[j]))||(i-j));// numbers read lowest to highest, as on the exam, whatever order they were written in
let a=hsh(it.id+'|'+salt);const o=[...Array(n).keys()];
  for(let i=n-1;i>0;i--){a=Math.imul(a^(a>>>15),2246822507)>>>0;a=Math.imul(a^(a>>>13),3266489909)>>>0;a=(a^(a>>>16))>>>0;const j=a%(i+1);[o[i],o[j]]=[o[j],o[i]];}
  if(n>2&&o.every((v,i)=>v===i)){o.push(o.shift());}return o;}
function body0(it,p){
  const done=!!p,dis=done?' disabled':'',t=it.type;held=null;
  if(t==='single'||t==='sata'||t==='selectN'){const multi=t!=='single';
    return `<fieldset><legend>${t==='single'?'Choose one.':t==='sata'?'Select all that apply.':'Select '+it.n+'.'} ${t==='selectN'?'<span id="cnt" class="muted small">0 of '+it.n+' selected</span>':''}</legend>${ord(it,'o',it.options.length,it.options).map(i=>{const o=it.options[i],pk=done&&p.includes(i),k=it.key.includes(i);
    return `<label class="opt ${done?(pk&&k?'right':pk?'wrong':''):''}"><input type="${multi?'checkbox':'radio'}" name="o" value="${i}"${pk?' checked':''}${dis}><span>${esc(o)}</span>${mk(k,pk,done)}</label>`}).join('')}</fieldset>`;}
  if(t==='matrix')return `<div class="scroll"><table><thead><tr><th scope="col">Item</th>${it.cols.map(c=>`<th scope="col" class="c">${esc(c)}</th>`).join('')}${done?'<th class="c">Result</th>':''}</tr></thead><tbody>${ord(it,'r',it.rows.length).map(i=>{const r=it.rows[i];return `<tr><th scope="row" style="font-weight:400">${esc(r)}</th>${it.cols.map((c,j)=>`<td class="c"><input type="radio" name="r${i}" value="${j}" aria-label="${esc(r)}: ${esc(c)}"${done&&p[i]===j?' checked':''}${dis}></td>`).join('')}${done?`<td class="c">${p[i]===it.key[i]?'<span class="mark right">✓</span>':'<span class="mark wrong">✗ '+esc(it.cols[it.key[i]])+'</span>'}</td>`:''}</tr>`}).join('')}</tbody></table></div>`;
  if(t==='dyad'){const sel=(n,arr,v)=>`<select id="${n}" aria-label="${n==='d0'?'First blank':'Second blank'}"${dis}><option value="">Choose…</option>${ord(it,n,arr.length,arr).map(i=>`<option value="${i}"${v===i?' selected':''}>${esc(arr[i])}</option>`).join('')}</select>`;
    return `<p class="sentence">${esc(it.before)}${sel('d0',it.left,done?p[0]:null)}${esc(it.middle)}${sel('d1',it.right,done?p[1]:null)}${esc(it.after)}</p>${done?`<p class="small">Key: <b>${esc(it.left[it.key[0]])}</b> / <b>${esc(it.right[it.key[1]])}</b></p>`:''}`;}
  if(t==='highlight')return `<p class="small muted">Tap an entry to highlight it. Tap again to remove.</p><div class="tokens">${(it.fixedOrder?[...it.tokens.keys()]:ord(it,'t',it.tokens.length)).map(i=>{const x=it.tokens[i],pk=done&&p.includes(i),k=it.key.includes(i);return `<button type="button" class="tok ${done?(pk&&k?'right':pk?'wrong':''):''}" data-tok="${i}" aria-pressed="${pk}"${dis}>${esc(x)} ${mk(k,pk,done)}</button>`}).join('')}</div>`;
  if(t==='bowtie'){const grp=(g,arr,lim,title)=>`<fieldset><legend>${title}</legend>${ord(it,g,arr.length).map(i=>{const o=arr[i],pk=done&&p[g].includes(i),k=it.key[g].includes(i);return `<label class="opt ${done?(pk&&k?'right':pk?'wrong':''):''}"><input type="${lim===1?'radio':'checkbox'}" name="${g}" value="${i}"${pk?' checked':''}${dis}><span>${esc(o)}</span>${mk(k,pk,done)}</label>`}).join('')}</fieldset>`;
    return `<div class="bow"><div class="wing">${grp('a',it.actions,2,'2 actions to take')}</div><div class="mid">${grp('c',it.conditions,1,'1 condition')}</div><div class="wing">${grp('p',it.params,2,'2 things to monitor')}</div></div>`;}
  if(t==='cloze'){const sel=(j,v)=>`<select id="b${j}" aria-label="Blank ${j+1}"${dis}><option value="">Choose…</option>${ord(it,it.blanks[j].join('|'),it.blanks[j].length,it.blanks[j]).map(i=>`<option value="${i}"${v===i?' selected':''}>${esc(it.blanks[j][i])}</option>`).join('')}</select>`;
    const fb=j=>done?' '+ok1(p[j]===it.key[j],it.blanks[j][it.key[j]]):'';
    if(it.rows)return `<div class="scroll"><table><thead><tr>${it.head.map((h,i)=>`<th scope="col"${i?' class="c"':''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${it.rows.map((r,j)=>`<tr><th scope="row" style="font-weight:400">${esc(r.label)}</th><td class="c">${sel(j,done?p[j]:null)}${fb(j)}</td></tr>`).join('')}</tbody></table></div>`;
    return `<p class="sentence">${it.parts.map(x=>typeof x==='number'?sel(x,done?p[x]:null)+fb(x):esc(x)).join('')}</p>`;}
  if(t==='drag'){const nb=it.parts.filter(x=>typeof x==='number').length;
    return `<p class="small muted">Tap a word, then tap a space to place it. Tap a filled space to take the word back.</p><div class="bank" role="group" aria-label="Word bank">${ord(it,'b',it.bank.length).map(i=>{const w=it.bank[i];return `<button type="button" class="chip" data-bank="${i}" aria-pressed="false"${done&&p.includes(i)?' data-used="1"':''}${dis}>${esc(w)}</button>`}).join('')}</div>
    <p class="sentence">${it.parts.map(x=>{if(typeof x!=='number')return esc(x);const v=done?p[x]:null;return `<button type="button" class="slot" data-slot="${x}" data-v="${v==null?'':v}" aria-label="Space ${x+1}${v==null?', empty':': '+esc(it.bank[v])}"${dis}>${v==null?'&nbsp;':esc(it.bank[v])}</button>${done?' '+ok1(p[x]===it.key[x],it.bank[it.key[x]]):''}`}).join('')}</p><p class="small muted" id="dragst" role="status">${done?'':'0 of '+nb+' spaces filled'}</p>`;}
  if(t==='matrixMulti')return `<div class="scroll"><table><thead><tr><th scope="col">Finding</th>${it.cols.map(c=>`<th scope="col" class="c">${esc(c)}</th>`).join('')}</tr></thead><tbody>${ord(it,'mr',it.rows.length).map(i=>{const r=it.rows[i];return `<tr><th scope="row" style="font-weight:400">${esc(r)}</th>${it.cols.map((c,j)=>{const pk=done&&p[i].includes(j),k=it.key[i].includes(j);return `<td class="c"><input type="checkbox" name="m${i}" value="${j}" aria-label="${esc(r)}: ${esc(c)}"${pk?' checked':''}${dis}>${done?'<br>'+mk(k,pk,done):''}</td>`}).join('')}</tr>`}).join('')}</tbody></table></div>`;
  if(t==='group')return it.groups.map((g,j)=>`<fieldset><legend>${esc(g.label)}: select all that apply.</legend>${ord(it,'g'+g.label,g.options.length).map(i=>{const o=g.options[i],pk=done&&p[j].includes(i),k=it.key[j].includes(i);return `<label class="opt ${done?(pk&&k?'right':pk?'wrong':''):''}"><input type="checkbox" name="g${j}" value="${i}"${pk?' checked':''}${dis}><span>${esc(o)}</span>${mk(k,pk,done)}</label>`}).join('')}</fieldset>`).join('');
  if(t==='highlightTable'){let n=0;return `<p class="small muted">Tap a reading to highlight it. Tap again to remove.</p><div class="scroll"><table class="hlt"><thead><tr>${it.head.map((h,i)=>`<th scope="col"${i?' class="c"':''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${it.rows.map(r=>`<tr><th scope="row" style="font-weight:400">${esc(r.label)}</th>${r.cells.map(c=>{const i=n++,pk=done&&p.includes(i),k=it.key.includes(i);return `<td class="c"><button type="button" class="tok cell ${done?(pk&&k?'right':pk?'wrong':''):''}" data-tok="${i}" aria-pressed="${pk}" aria-label="${esc(r.label)}: ${esc(c)}"${dis}>${esc(c)}</button>${done?mk(k,pk,done):''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;}
  if(t==='ordered'){const li=(i,pos)=>`<li data-i="${i}"><span>${esc(it.options[i])}</span>${done?' '+ok1(i===it.key[pos],it.options[it.key[pos]]):`<span class="mv"><button type="button" class="alt" data-mv="-1" aria-label="Move up: ${esc(it.options[i])}">↑</button><button type="button" class="alt" data-mv="1" aria-label="Move down: ${esc(it.options[i])}">↓</button><button type="button" class="alt" data-unplace="${i}" aria-label="Take back: ${esc(it.options[i])}">✕</button></span>`}</li>`;
    return `${done?'':`<p class="small muted">Tap each step in the order it should happen. Use the arrows to fix the order.</p><div class="bank" role="group" aria-label="Steps to place">${ord(it,'p',it.options.length).map(i=>`<button type="button" class="chip" data-place="${i}">${esc(it.options[i])}</button>`).join('')}</div>`}<p class="small" style="margin:0 0 6px"><b>Your order</b> <span class="muted" id="ordst" role="status">${done?'':'0 of '+it.options.length+' placed'}</span></p><ol class="order" id="order">${done?p.map(li).join(''):''}</ol>`;}
  if(t==='calc')return `<p><label for="calc" class="small muted">Your answer${it.round?' ('+esc(it.round)+')':''}</label><br><input id="calc" inputmode="decimal" autocomplete="off" value="${done?esc(String(p[0])):''}"${dis}> ${esc(it.unit||'')} ${done?ok1(Math.abs(p[0]-it.key[0])<=(it.tol||0)+1e-9,String(it.key[0])+' '+(it.unit||'')):''}</p>`;
}
function ordCount(it){const n=document.querySelectorAll('#order li').length,o=document.getElementById('ordst');if(o)o.textContent=n+' of '+it.options.length+' placed';}
function curItem(){if(view==='rq'){const c=rqCur(),q=c&&!rq.fb&&rqGet(c.k);return q&&q.type==='item'?q.it:null;}if(view==='sprint'&&sprintRun&&!sprintRun.done)return sprintRun.items[sprintRun.idx].item;if(view==='review'&&rvCase)return RV_CASES.find(c=>c.id===rvCase).items[rvIdx];if(view==='file'&&st.play)return E.fileItem(st,FILES);return st.shift&&st.shift.phase==='rounds'?item(st.shift.rounds[st.shift.r]):null;}
function picks(it){
  const f=document.getElementById('q'),t=it.type,on=n=>[...f.querySelectorAll(`input[name="${n}"]:checked`)].map(x=>+x.value);
  if(t==='matrix')return it.rows.map((_,i)=>{const x=f.querySelector(`input[name="r${i}"]:checked`);return x?+x.value:null});
  if(t==='dyad'){const a=f.querySelector('#d0').value,b=f.querySelector('#d1').value;return [a===''?null:+a,b===''?null:+b];}
  if(t==='highlight')return [...f.querySelectorAll('.tok[aria-pressed=true]')].map(x=>+x.dataset.tok);
  if(t==='bowtie')return {c:on('c'),a:on('a'),p:on('p')};
  if(t==='cloze')return it.blanks.map((_,j)=>{const v=f.querySelector('#b'+j).value;return v===''?null:+v});
  if(t==='drag')return [...f.querySelectorAll('.slot')].sort((a,b)=>a.dataset.slot-b.dataset.slot).map(x=>x.dataset.v===''?null:+x.dataset.v);
  if(t==='matrixMulti')return it.rows.map((_,i)=>on('m'+i));
  if(t==='group')return it.groups.map((_,j)=>on('g'+j));
  if(t==='highlightTable')return [...f.querySelectorAll('.tok[aria-pressed=true]')].map(x=>+x.dataset.tok);
  if(t==='ordered')return [...f.querySelectorAll('#order li')].map(x=>+x.dataset.i);
  if(t==='calc'){const v=f.querySelector('#calc').value.trim().replace(',','.');return v===''||isNaN(+v)?[]:[+v];}
  return on('o');
}
function debrief(sh){
  const m=E.missed(st);
  return `<p class="eyebrow">Debrief</p><h1>${m.length?m.length+' to look at again':'Clean rounds'}</h1>
  <p class="muted">${m.length?'Open each explanation. Reading why is where the learning sticks, and it earns 2 XP each.':'Every question was fully right. You can still reread any explanation from your binder later.'}</p>
  ${m.map(id=>{const it=item(id),a=sh.answers[id];return `<div class="panel" style="margin:10px 0"><p class="small muted" style="margin:0 0 4px">${tname(it)} · ${a.score.points} of ${a.score.max}</p><p><b>${esc(it.stem)}</b></p>${sh.opened[id]?`<p style="margin:0">${esc(it.why)}</p><p class="small muted" style="margin:8px 0 0">Rule: ${esc(it.lens.frame)}</p>
  <fieldset style="margin:12px 0 0"><legend class="small">Why did you miss it?</legend><div class="whychips">${Object.keys(E.ERROR_TAGS).map(k=>`<button type="button" class="fchip" data-tag="${k}" data-item="${esc(id)}" aria-pressed="${(sh.tags||{})[id]===k}">${esc(E.ERROR_TAGS[k])}</button>`).join('')}</div></fieldset>
  ${(sh.tags||{})[id]?`<p class="small" style="margin:8px 0 0">Pinned to your wall. ${esc(TIPS[sh.tags[id]])}</p>`:''}`:`<button type="button" class="alt" data-open="${esc(id)}">Open explanation</button>`}</div>`}).join('')}
  <div class="row" style="margin-top:12px"><button type="button" data-act="chart">Go to charting</button></div>`;
}
function charting(sh){
  const ups=sh.levelUps.filter(u=>u.from!==null),d=sh.drop&&card(sh.drop),w=E.week(st);
  return `<p class="eyebrow">Charting</p><h1>Shift summary</h1>
  <p><span class="big">+${sh.xp}</span> XP this shift</p>
  ${ups.length?`<h2>Level-ups</h2>${ups.map(u=>`<p>${esc(card(u.id).front)} <span class="tierchip t${u.from}">${E.TIERS[u.from]}</span> → <span class="tierchip t${u.to}">${E.TIERS[u.to]}</span></p>`).join('')}`:''}
  ${d?`<h2>New card</h2><div class="badge t0 drop"><span class="tierchip t0 tier">Common</span><h3>${esc(d.front)}</h3><p>${esc(d.back)}</p></div>`:'<p class="muted">Your binder is complete.</p>'}
  ${sh.light?'<p class="small muted">Logged as a tired session, so its scores are kept apart from your rested ones.</p>':''}
  <p style="margin-top:12px">This week: ${w.done+(w.days.find(x=>x.today).done?0:1)} of ${w.target} shifts once you finish.</p>
  <div class="row"><button type="button" data-act="end">Done for now</button></div>`;
}

/* ---------- events ---------- */


/* ---------- R45.2: pocket notes and memory hooks (logic in pocket.js) ---------- */
const PK = window.POCKET;
let pkShow = false, pkMsg = '';        // pocket note: answer shown; a line for the next note
let hkEdit = null;                     // hook editor: { f, back }
let hkSaved = '';                      // fact whose hook was just saved in the review box
const PK_HOW = ['It shows <b>after</b> you answer this question next time, and on its pocket note.', 'You can open it as a hint before answering, but then that answer counts as Seen only.', 'It stays a draft until you check it against the card. A catchy hook with a wrong fact spreads easily.', 'It never earns points on its own.'];
const pkCardOf = cid => window.HY_V054 ? HY_V054.HY_CARDS.find(c => c.id === cid) : null;
function pkFact(f) { const p = String(f).split(':'), c = pkCardOf(p[0]), g = c && c.glances[+p[1]]; return g ? { f, c, g, i: +p[1] } : null; }
const pkFid = k => { const p = String(k).split(':'); return p[0] === 'card' && p.length === 3 ? p[1] + ':' + p[2] : null; };
// The one fact a hook belongs to, as the card states it.
function pkFactText(q) { const g = q.g; return g.mode === 'chart' && g.template && Array.isArray(g.chips) && g.chips[g.answerIdx] ? g.template.replace('[ ___ ]', g.chips[g.answerIdx]) : g.a; }
const pkCue = q => q.g.mode === 'radar' ? 'Safe or unsafe? ' + (q.g.statement || q.g.q) : q.g.q;
const pkWhere = q => `${q.c.title} · round ${q.i + 1}`;
// Facts from cards already met: rounds cleared, rounds missed, or rounds in the Recall Queue. The round waiting on the
// Today card is left out, so a note never gives it away.
function pkCands() {
  if (!window.HY_V054) return [];
  const ui = HY_V054.loadUi(), gl = ui.glances || {}, stats = ui.arcadeStats || {}, rqi = (st.recall && st.recall.items) || {}, out = [], pin = ui.pinnedCardId;
  HY_V054.HY_CARDS.forEach(c => {
    const n = Math.max(0, Math.min(5, gl[c.id] || 0)), miss = (stats[c.id] && stats[c.id].missedRounds) || [], s = RD ? rdStep('c:' + c.id) : 1;
    c.glances.forEach((g, i) => {
      if (c.id === pin && i === n && n < 5) return;
      if (i < n || miss.includes(i) || rqi['card:' + c.id + ':' + i]) out.push({ f: c.id + ':' + i, s });
    });
  });
  return out;
}
// Facts whose question is waiting in today's review: their note waits until that question is answered.
function pkPending() {
  const t = E.today(st), out = new Set(), addK = k => { const f = pkFid(k); if (f) out.add(f); };
  if (RQ) RQ.due(st, t, rqElig).forEach(addK);
  if (RD && RQ) rvChecks().forEach(x => addK(x.k));
  if (window.HY_V054) { const ui = HY_V054.loadUi(), n = (ui.glances || {})[ui.pinnedCardId] || 0; if (n < 5) out.add(ui.pinnedCardId + ':' + n); }
  return out;
}
function pkEnsure() {
  if (!PK || !window.HY_V054) return;
  const t = E.today(st); if (st.pocket && st.pocket.day && st.pocket.day.d === t) return;
  const pend = pkPending(), s = PK.pick(st, t, pkCands(), f => pend.has(f));
  if (s !== st) { st = s; if (ls) E.save(ls, st); }
}
function pkToday() {
  const t = E.today(st), d = PK.day(st, t), pend = pkPending(), keys = d.keys.filter(f => pkFact(f));
  return { keys, r: d.r, left: keys.filter(f => !d.r[f] && !pend.has(f)), held: keys.filter(f => !d.r[f] && pend.has(f)) };
}
function pkStrip() {
  if (!PK || !window.HY_V054) return '';
  pkEnsure(); const T = pkToday(); if (!T.keys.length) return '';
  if (!T.left.length) return T.held.length ? `<p class="pk-wait small muted">${T.held.length} pocket note${T.held.length === 1 ? ' waits' : 's wait'} until you answer ${T.held.length === 1 ? 'its question' : 'their questions'} in review.</p>` : '';
  const n = T.left.length;
  return `<button type="button" class="pk-strip" data-act="pk-start" aria-label="Pocket notes: ${n === T.keys.length ? n + ' for today' : n + ' of ' + T.keys.length + ' left'}, about ${Math.max(1, Math.round(n * 0.4))} minute${Math.round(n * 0.4) > 1 ? 's' : ''}. Start"><span><b>Pocket notes</b> · ${n === T.keys.length ? n + ' for today' : n + ' of ' + T.keys.length + ' left'}</span><span class="pk-go">Start ›</span></button>`;
}
function pkHookBox(f, h, mode) {
  // mode: 'note' on a pocket note; 'after' after answering (asks whether it helped); 'hint' opened before answering.
  const t = E.today(st), ask = mode === 'after' && h.d < t && !PK.asked(st, f, t);
  return `<div class="pk-hook${mode === 'hint' ? ' hint' : ''}"><div class="pk-hook-top"><span class="pk-lab">${mode === 'hint' ? 'YOUR HOOK · OPENED AS A HINT' : 'YOUR HOOK'}</span>${h.c ? '<span class="pk-chip ok">Checked against the card</span>' : '<span class="pk-chip draft">Draft · not checked yet</span>'}</div>
    <p class="pk-hook-t">“${escRaw(h.t)}”</p>
    ${ask ? `<div class="pk-help" role="group" aria-label="Did your hook help?"><span class="small">Did it help this time?</span><button type="button" class="alt small-btn" data-act="hk-help" data-f="${escRaw(f)}" data-v="1">It helped</button><button type="button" class="alt small-btn" data-act="hk-help" data-f="${escRaw(f)}" data-v="0">Not this time</button></div>` : mode === 'after' && h.d < t ? '<p class="small muted" style="margin:4px 0 0">Thanks. Noted for today.</p>' : ''}</div>`;
}
function pocketView() {
  if (!PK || !window.HY_V054) return '<h1>Pocket notes</h1><p class="muted">Pocket notes are not available here.</p>';
  pkEnsure();
  const T = pkToday(), f = T.left[0], done = T.keys.filter(x => T.r[x]).length, head = `<div class="pk-head"><button type="button" class="link" data-nav="today">‹ Today</button><h1>Pocket notes</h1></div>`;
  if (!f) {
    const k = T.keys.filter(x => T.r[x] === 'k').length, n = T.keys.filter(x => T.r[x] === 'n').length;
    return `${head}${pkMsg ? `<p class="small" role="status"><b>${esc(pkMsg)}</b></p>` : ''}<section class="panel"><h2 style="margin:0 0 6px">${T.keys.length ? (done ? 'Pocket notes done' : 'Nothing to show yet') : 'No pocket notes today'}</h2>
      <p style="margin:0 0 8px">${T.keys.length ? done ? `You knew ${k} of ${done}.${n ? ` ${n} come${n === 1 ? 's' : ''} back tomorrow, with ${n === 1 ? 'its question' : 'their questions'} in your next review.` : ''}` : '' : 'Pocket notes come from cards you have already met. Clear a few card rounds and they start tomorrow.'}</p>
      ${T.held.length ? `<p class="small muted" style="margin:0 0 8px">${T.held.length} note${T.held.length === 1 ? ' waits' : 's wait'} until you answer ${T.held.length === 1 ? 'its question' : 'their questions'} in review, so the note doesn’t give the answer away.</p>` : ''}
      <p class="small muted" style="margin:0">Pocket notes never move a frame. The card’s question, answered without a hint, is what does.</p></section>
      <div class="row" style="margin-top:12px"><button type="button" data-nav="today">Back to Today</button><button type="button" class="link" data-nav="hooks">My hooks</button></div>`;
  }
  const q = pkFact(f), s = RD ? rdStep('c:' + q.c.id) : 1, h = PK.hook(st, f), pos = T.keys.indexOf(f);
  const dots = `<div class="pk-dots" aria-hidden="true">${T.keys.map((x, i) => `<span class="${T.r[x] ? 'on' : i === pos ? 'cur' : ''}"></span>`).join('')}</div>`;
  const top = `<div class="pk-meta"><span>Note ${done + 1} of ${T.keys.length}</span><span>From cards you’ve met</span></div>${dots}`;
  const chip = RD ? rdChip(s) : '', eyebrow = `<div class="pk-card-top"><span class="pk-sys">${esc(q.c.system)} · ${esc(q.c.title)}</span>${chip}</div>`;
  if (!pkShow) return `${head}${pkMsg ? `<p class="small" role="status"><b>${esc(pkMsg)}</b></p>` : ''}${top}
    <section class="pk-card rd-f${s}">${eyebrow}<p class="pk-cue">${esc(pkCue(q))}</p>
      <div class="pk-gate"><b>Say it in your head first.</b> A full answer, not a feeling of knowing. Then check.</div>
      <button type="button" class="pk-big" data-act="pk-show">Show the note</button></section>
    <p class="small muted">Pocket notes are a warm-up: they never move a frame. The card’s question, answered without a hint, is what does.</p>`;
  return `${head}${top}
    <section class="pk-card rd-f${s}">${eyebrow}<p class="small muted" style="margin:0">${esc(pkCue(q))}</p><p class="pk-ans">${esc(q.g.a)}</p>
      <div class="pk-own"><span class="pk-lab">CARD’S HOOK</span><p style="margin:2px 0 0"><b>${esc(q.c.mnemonicTitle)}.</b> ${esc((q.c.mnemonicLines || [])[0] || '')}</p></div>
      ${h ? pkHookBox(f, h, 'note') : `<button type="button" class="link pk-write" data-act="hk-new" data-f="${escRaw(f)}" data-back="pocket">Write your own hook for this fact</button>`}
      <p class="pk-src">Source: ${esc(q.c.openSource)}</p></section>
    <p class="pk-q">Did you have it?</p>
    <div class="pk-rate"><button type="button" data-act="pk-rate" data-v="k">Knew it</button><button type="button" class="alt" data-act="pk-rate" data-v="n">Not yet</button></div>
    <p class="small muted"><b>Not yet</b> brings this note back tomorrow and puts the card’s question in your next review. <b>Knew it</b> moves on; the frame still waits for the real question.</p>`;
}
// Inline box under a missed card question in review.
function hkWriteBox(f, q) {
  const first = !Object.keys((st.pocket && st.pocket.hooks) || {}).length;
  return `<section class="panel pk-write-box" aria-labelledby="hkw"><div class="pk-row"><h2 id="hkw">Write your own hook</h2><span class="small muted"><b>Optional</b></span></div>
    <p class="small muted" style="margin:0 0 8px">Making your own hook is one of the better-tested ways to remember. A hook belongs to one fact, not the whole card. Tie it to this one:</p>
    <p class="pk-fact"><b>Fact:</b> ${esc(pkFactText(q))}</p>
    <label class="sr-only" for="hk-text">Your hook</label><textarea id="hk-text" class="hk-text" maxlength="${PK.MAX_LEN}" rows="3" data-f="${escRaw(f)}" placeholder="A sound-alike, a picture, a rhyme or first letters"></textarea>
    <div class="pk-row small muted"><span>A sound-alike, a picture, a rhyme or first letters</span><span class="hk-count" aria-live="polite">0 / ${PK.MAX_LEN}</span></div>
    <div class="row" style="gap:10px;margin-top:6px"><button type="button" data-act="hk-save" data-f="${escRaw(f)}">Save as draft</button><button type="button" class="alt" data-act="hk-skip">Skip</button></div>
    ${first ? `<h3 class="pk-how">How your hook is used</h3><ul class="pk-howl">${PK_HOW.map(x => `<li>${x}</li>`).join('')}</ul>` : `<details class="small" style="margin-top:8px"><summary>How your hook is used</summary><ul class="pk-howl">${PK_HOW.map(x => `<li>${x}</li>`).join('')}</ul></details>`}</section>`;
}
// The hook slot on a card question: before answering it can be opened as a hint; after answering it shows.
function hkSlot(f, q, answered, ok, where, retry) {
  if (!PK || !f) return '';
  const h = PK.hook(st, f), t = E.today(st);
  if (!answered) {
    if (!h) return '';
    return PK.hinted(st, f, t) ? pkHookBox(f, h, 'hint') : `<div class="pk-hintbtn"><button type="button" class="alt small-btn" data-act="hk-hint" data-f="${escRaw(f)}" data-where="${where}">Show my hook</button><span class="small muted">This answer then counts as Seen only.</span></div>`;
  }
  if (h) return pkHookBox(f, h, retry ? 'note' : 'after') + (hkSaved === f ? '<p class="small" role="status" style="margin:6px 0 0"><b>Saved as a draft.</b> Check it against the card in <button type="button" class="link" data-nav="hooks">My hooks</button>.</p>' : '');
  if (ok) return '';
  if (where === 'rq' && !retry && !(rq && rq.hkSkip)) return hkWriteBox(f, q);
  return `<p class="pk-write"><button type="button" class="link" data-act="hk-new" data-f="${escRaw(f)}" data-back="${where === 'rq' ? 'rq' : 'today'}">Write your own hook for this fact</button></p>`;
}
// The Today card: the hook slot sits under the question, above the frame line.
function hkTodayCard(html) {
  if (!PK || !html || !window.HY_V054 || html.indexOf('hy-arcade-box') < 0) return html;
  const ui = HY_V054.loadUi(), cid = ui.pinnedCardId, n = (ui.glances || {})[cid] || 0; if (n >= 5) return html;
  const f = cid + ':' + n, q = pkFact(f); if (!q) return html;
  const fb = ui.arcadeFeedback, slot = hkSlot(f, q, !!fb, !!(fb && fb.ok), 'today', false);
  if (!slot) return html;
  const at = html.indexOf('<p class="rd-cardnext">');
  return at < 0 ? html : html.slice(0, at) + `<div class="pk-today">${slot}</div>` + html.slice(at);
}
function hookView() {
  const f = hkEdit && hkEdit.f, q = f && pkFact(f);
  if (!PK || !q) return '<h1>Your hook</h1><p class="muted">This fact is no longer in the app.</p><button type="button" data-nav="hooks">My hooks</button>';
  const h = PK.hook(st, f), v = h ? h.t : '';
  return `<div class="pk-head"><button type="button" class="link" data-act="hk-back">‹ Back</button><h1>${h ? 'Edit your hook' : 'Write your own hook'}</h1></div>
    <p class="small muted" style="margin:0 0 8px">${esc(pkWhere(q))}</p>
    <section class="panel"><p class="small muted" style="margin:0 0 6px">A hook belongs to one fact, not the whole card. Tie it to this one:</p>
      <p class="pk-fact"><b>Fact:</b> ${esc(pkFactText(q))}</p>
      <label class="sr-only" for="hk-text">Your hook</label><textarea id="hk-text" class="hk-text" maxlength="${PK.MAX_LEN}" rows="3" data-f="${escRaw(f)}" placeholder="A sound-alike, a picture, a rhyme or first letters">${escRaw(v)}</textarea>
      <div class="pk-row small muted"><span>A sound-alike, a picture, a rhyme or first letters</span><span class="hk-count" aria-live="polite">${v.length} / ${PK.MAX_LEN}</span></div>
      <div class="row" style="gap:10px;margin-top:8px"><button type="button" data-act="hk-save" data-f="${escRaw(f)}">${h && h.c ? 'Save (back to draft)' : 'Save as draft'}</button><button type="button" class="alt" data-act="hk-back">Cancel</button>${h ? `<button type="button" class="link danger" data-act="hk-del" data-f="${escRaw(f)}">Delete hook</button>` : ''}</div>
      ${h && h.c ? '<p class="small muted" style="margin:8px 0 0">Changing a checked hook makes it a draft again until you check it.</p>' : ''}</section>
    <section class="panel" style="margin-top:12px"><h2 style="margin:0 0 6px">How your hook is used</h2><ul class="pk-howl">${PK_HOW.map(x => `<li>${x}</li>`).join('')}</ul></section>`;
}
function hooksView() {
  if (!PK) return '<h1>My hooks</h1><p class="muted">Hooks are not available here.</p>';
  const H = (st.pocket && st.pocket.hooks) || {}, S = PK.stats(st), C = PK.compare(st);
  const ks = Object.keys(H).filter(f => pkFact(f)).sort((a, b) => (!!H[a].c - !!H[b].c) || (H[a].e < H[b].e ? 1 : H[a].e > H[b].e ? -1 : a < b ? -1 : 1));
  const stat = (n, l) => `<div class="pk-stat"><b>${n}</b><span>${l}</span></div>`;
  const use = h => h.y + h.n ? `Helped ${h.y} of ${h.y + h.n} time${h.y + h.n === 1 ? '' : 's'}` : `Wrote ${rdDay(h.d)} · not rated yet`;
  const items = ks.map(f => {
    const h = H[f], q = pkFact(f), s = RD ? rdStep('c:' + q.c.id) : 1;
    return `<article class="pk-item rd-l${s}"><div class="pk-row"><b class="pk-it">${esc(pkWhere(q))}</b>${RD ? `<span class="rd-chip rd-c${s}">${esc(RD.FRAMES[s])}</span>` : ''}</div>
      <p class="pk-hook-t">“${escRaw(h.t)}”</p>
      <div class="pk-row"><span class="pk-chip ${h.c ? 'ok' : 'draft'}">${h.c ? 'Checked against the card' : 'Draft · not checked yet'}</span><span class="small muted">${use(h)}</span></div>
      ${h.c ? `<div class="row" style="margin-top:4px"><button type="button" class="link" data-act="hk-new" data-f="${escRaw(f)}" data-back="hooks">Edit</button></div>`
        : `<div class="pk-cmp"><div class="mine"><span class="pk-lab">YOUR HOOK</span>${escRaw(h.t)}</div><div class="card"><span class="pk-lab">THE CARD SAYS</span>${esc(pkFactText(q))}</div></div>
      <div class="row pk-cmp-btns"><button type="button" data-act="hk-check" data-f="${escRaw(f)}">Matches: mark checked</button><button type="button" class="alt" data-act="hk-new" data-f="${escRaw(f)}" data-back="hooks">Edit</button></div>`}</article>`;
  }).join('');
  const hc = C.h[1], uc = C.u[1];
  const cmp = hc + uc ? `<p style="margin:0 0 6px">A week after writing a hook, questions with one: <b>${C.h[0]} of ${hc}</b> right without help. Questions you missed without writing one: <b>${C.u[0]} of ${uc}</b>, a week after the miss.</p>
      <p class="small muted" style="margin:0">${hc < 10 || uc < 10 ? 'Small numbers for now, so read them loosely. ' : ''}${C.open ? `${C.open} more ${C.open === 1 ? 'is waiting for its' : 'are waiting for their'} week. ` : ''}This is the check the four-week test uses to decide whether hooks stay prominent.</p>`
    : `<p class="small muted" style="margin:0">${C.open ? `${C.open} question${C.open === 1 ? ' is waiting for its' : 's are waiting for their'} week. ` : ''}A week after you write a hook, or miss a question without one, its next answer without help shows up here. Then you can see whether hooks help you.</p>`;
  return `<h1>My hooks</h1>
    <div class="pk-stats">${stat(S.n, S.n === 1 ? 'hook' : 'hooks')}${stat(S.draft, 'to check')}${stat(S.asked ? `${S.y} / ${S.asked}` : '–', 'said they helped')}</div>
    ${items || `<section class="panel"><p style="margin:0 0 6px"><b>No hooks yet.</b></p><p class="small muted" style="margin:0">When you miss a card question in review, you can write your own hook for that one fact. It shows after you answer next time, and on its pocket note.</p></section>`}
    <section class="panel" style="margin-top:12px"><h2 style="margin:0 0 6px">Do hooks help you?</h2>${cmp}</section>`;
}
// R45.2.1: every pocket and hook change says so when this browser could not save it.
function pkSave() { if (ls && !E.save(ls, st)) note.textContent = 'Progress could not be saved on this browser.'; }
// Clicks for pocket notes and hooks. Returns true when handled.
function pkClick(b) {
  const a = b.dataset.act, t = E.today(st), f = b.dataset.f;
  if (a === 'pk-start') { pkShow = false; pkMsg = ''; view = 'pocket'; render(true); window.scrollTo(0, 0); return true; }
  if (a === 'pk-show') { pkShow = true; render(false); const an = app.querySelector('.pk-ans'); if (an) { an.setAttribute('tabindex', '-1'); an.focus({ preventScroll: true }); } return true; }
  if (a === 'pk-rate') {
    const T = pkToday(), cur = T.left[0]; if (!cur || !pkShow) return true;
    const knew = b.dataset.v === 'k'; let s = PK.rate(st, cur, knew, t);
    if (!knew && RQ) s = RQ.queue(s, 'card:' + cur, t);
    pkShow = false; pkMsg = knew ? '' : 'Back tomorrow, with its question in your next review.';
    st = s; pkSave();
    render(true); window.scrollTo(0, 0); return true;
  }
  if (a === 'hk-new') { hkEdit = { f, back: b.dataset.back || view }; view = 'hook'; render(true); window.scrollTo(0, 0); return true; }
  if (a === 'hk-back') { const back = hkEdit ? hkEdit.back : 'hooks'; hkEdit = null; view = back === 'rq' && !rq ? 'today' : back; render(true); window.scrollTo(0, 0); return true; }
  if (a === 'hk-save') {
    const el = document.getElementById('hk-text'), v = PK.text(el ? el.value : '');
    if (!v) { if (el) { el.focus(); el.setAttribute('aria-invalid', 'true'); } return true; }
    st = PK.setHook(st, f, v, t); pkSave();
    if (view === 'hook') { const back = hkEdit ? hkEdit.back : 'hooks'; hkEdit = null; hkSaved = back === 'hooks' ? '' : f; view = back === 'rq' && !rq ? 'today' : back; render(true); window.scrollTo(0, 0); }
    else { hkSaved = f; render(false); }
    return true;
  }
  if (a === 'hk-del') { st = PK.delHook(st, f); pkSave(); const back = hkEdit ? hkEdit.back : 'hooks'; hkEdit = null; view = back === 'rq' && !rq ? 'today' : back; render(true); return true; }
  if (a === 'hk-skip') { if (rq) rq.hkSkip = true; render(false); return true; }
  if (a === 'hk-check') { st = PK.check(st, f, t); pkSave(); render(false); return true; }
  if (a === 'hk-help') { st = PK.helped(st, f, b.dataset.v === '1', t); pkSave(); render(false); return true; }
  if (a === 'hk-hint') {
    st = PK.useHint(st, f, t);
    // On the Today card the round is marked as helped, the same as the card's own hint.
    if (b.dataset.where === 'today' && window.HY_V054) {
      const ui = HY_V054.loadUi(), p = f.split(':'), c = pkCardOf(p[0]);
      if (c && ui.pinnedCardId === c.id && ((ui.glances || {})[c.id] || 0) === +p[1]) {
        const key = HY_V054.roundKey(c, +p[1]); ui.arcadeStats = ui.arcadeStats || {};
        const S = ui.arcadeStats[c.id] || { firstTry: 0, attempts: 0, missedRounds: [], firstTryKeys: [], assistedKeys: [] };
        S.assistedKeys = Array.isArray(S.assistedKeys) ? S.assistedKeys : []; S.firstTryKeys = Array.isArray(S.firstTryKeys) ? S.firstTryKeys : [];
        if (!S.firstTryKeys.includes(key) && !S.assistedKeys.includes(key)) S.assistedKeys.push(key);
        ui.arcadeStats[c.id] = S; HY_V054.saveUi(undefined, ui);
      }
    }
    pkSave(); render(false); return true;
  }
  return false;
}

/* ---------- R45.3: care bundles, bed bays and this week on the ward (logic in bundles.js) ---------- */
const BN = window.BUNDLES;
let bundleUp = [];      // bundles completed by recent answers, not yet shown: [{ id, full }]
let bayCode = null, bundleId = null;
const bnStepIn = s => cid => RD ? RD.step(s, 'c:' + cid, RD_CTX) : 0;
const bnStep = cid => rdStep('c:' + cid);
const bnBedNo = code => RD ? RD.AREAS.findIndex(a => a[0] === code) + 1 : 0;
const bnCard = cid => window.HY_V054 ? HY_V054.HY_CARDS.find(c => c.id === cid) : null;
function bnPip(s, big) { return `<span class="bn-pip bn-p${s}${big ? ' big' : ''}" aria-hidden="true"></span>`; }
function bnPips(steps, big) { return `<span class="bn-pips" role="img" aria-label="${steps.filter(s => s >= 3).length} of ${steps.length} Held">${steps.map(s => bnPip(s, big)).join('')}</span>`; }
// After any answer: bundles that are complete now for the first time restore their fixture, quietly saved, shown once.
function bnSweep(s) {
  if (!BN || !RD) return s;
  const r = BN.sweep(s, E.today(s), bnStepIn(s));
  r.newly.forEach(id => { if (!bundleUp.some(x => x.id === id)) bundleUp.push({ id, full: r.beds.includes(BN.BY_ID[id].bed) }); });
  return r.st;
}
// Answers per bed this week (Monday to today), from the ladder's daily log.
function bnWeek() {
  const t = E.today(st), sp = RD.span(st, RD.weekStart(t), t), by = sp.ar || {};
  let before = 0; const L = (st.ready && st.ready.log) || {};
  sp.days.forEach(d => { const e = L[d], n = e && e.ar ? Object.values(e.ar).reduce((a, b) => a + b, 0) : 0; if (e && e.a > n) before += e.a - n; });
  return { by, before, visited: RD.AREAS.filter(a => by[a[0]] > 0).length };
}
// Questions from a set of cards and case questions that are due or can move up today: due misses, spaced checks,
// Seen ones not answered today, then new ones. The same order as a bed's review.
function bnAsks(keys, n) {
  const t = E.today(st), set = new Set(keys), mine = k => { const r = rdKeyOf(k); return r && set.has(r); }, out = [], have = new Set();
  const take = k => { if ((n == null || out.length < n) && k && rqElig(k) && !have.has(k)) { have.add(k); out.push(k); } };
  RQ.due(st, t, rqElig).filter(mine).forEach(take);
  rvChecks().filter(x => mine(x.k)).forEach(x => take(x.k));
  const fresh = k => { const x = RD.rec(st, k); return !x || x.l !== t; };
  keys.filter(k => rdStep(k) === 1 && fresh(k)).forEach(k => take(rdAsk(k)));
  keys.filter(k => rdStep(k) === 0).sort((a, b) => (hsh(t + a) % 9973) - (hsh(t + b) % 9973) || (a < b ? -1 : 1)).forEach(k => take(rdAsk(k)));
  return out;
}
function bnStart(list, empty) {
  if (!list.length) { const nt = document.getElementById('note'); if (nt) nt.textContent = empty; return; }
  rq = { list: RQ.spread(list, rqGroup).map(k => ({ k, retry: false })), i: 0, log: [] }; rqFresh(); view = 'rq'; render(true); window.scrollTo(0, 0);
}
// Five from the quiet beds, taken in turn so each quiet bed gets a look.
function bnQuietStart(codes) {
  const per = codes.map(c => bnAsks(RD_CTX.keys.filter(k => RD_CTX.area[k] === c), 5)), out = [];
  for (let i = 0; out.length < 5 && per.some(l => l.length > i); i++) per.forEach(l => { if (out.length < 5 && l[i]) out.push(l[i]); });
  bnStart(out, 'Nothing in the quiet beds can move today. Come back tomorrow.');
}
function bnCanMove(b) { return bnAsks(b.cards.map(c => 'c:' + c)).length; }
function bnWeekPanel() {
  if (!BN) return '';
  const W = bnWeek(), t = E.today(st), quiet = RD.AREAS.filter(a => !(W.by[a[0]] > 0));
  const boxes = RD.AREAS.map((a, i) => { const n = W.by[a[0]] || 0; return `<span class="bn-wk${n ? ' on' : ''}"><b>${n || '–'}</b><i>${i + 1}</i></span>`; }).join('');
  const rows = quiet.map(a => { const c = BN.closest(st, a[0], bnStep); if (!c) return ''; const m = bnCanMove(c.b);
    return `<div class="bn-qrow"><div><span class="small muted"><b>${bnBedNo(a[0])}. ${esc(a[1])}</b></span><br><button type="button" class="link bn-qname" data-act="bn-bundle" data-id="${c.b.id}">${esc(c.b.name)}</button></div><div class="bn-qr"><b>${c.held} of ${c.total} Held</b><br><span class="small muted">${m ? `${m} can move up today` : 'Nothing due today'}</span></div></div>`; }).join('');
  return `<section class="panel rd-panel bn-week"><h2>This week on the ward</h2>
    <p class="small" style="margin:0 0 8px">${W.visited === 8 ? 'You answered in all 8 beds this week.' : `You answered in <b>${W.visited} of 8 beds</b>. The exam covers all eight, so the quiet ones are worth a short visit.`}</p>
    <div class="bn-wks" role="img" aria-label="Answers this week by bed: ${RD.AREAS.map(a => W.by[a[0]] || 0).join(', ')}">${boxes}</div>
    <p class="small muted" style="margin:6px 0 0">Answers per bed, Monday to today. Nothing is lost in a quiet bed.${W.before ? ` ${W.before} answer${W.before === 1 ? '' : 's'} from before this update aren’t split by bed.` : ''}</p></section>
  ${quiet.length ? `<section class="panel rd-panel"><h2>Closest bundle in each quiet bed</h2>${rows}
    <div class="row" style="margin-top:10px"><button type="button" data-act="bn-quiet">Review 5 from quiet beds</button></div>
    <p class="small muted" style="margin:6px 0 0">Only questions that are due or can move up today, taken from each quiet bed in turn.</p></section>` : ''}`;
}
// The line under each bed on the Readiness Board.
function bnBedLine(code) {
  if (!BN || !BN.BEDS[code]) return '';
  const B = BN.bed(st, code, bnStep), W = bnWeek(), n = W.by[code] || 0;
  const segs = B.list.map(x => `<span class="${x.restored ? 'on' : ''}"></span>`).join('');
  return `<div class="bn-bsegs" aria-hidden="true">${segs}</div><button type="button" class="link bn-open" data-act="bn-bay" data-a="${code}"><b>${B.restored} of ${B.n}</b> bundle${B.n === 1 ? '' : 's'}${B.full ? ' · full' : ''} ›</button>
    <div class="small bn-bweek${n ? '' : ' quiet'}">${n ? `${n} answer${n === 1 ? '' : 's'} this week` : 'Quiet this week'}</div>`;
}
// The bay: window (blind up once the bed is full), the bed, and one fixture per bundle.
function bnBaySvg(B) {
  const up = !!B.full;
  return `<svg class="bn-baysvg" viewBox="0 0 340 150" role="img" aria-label="Bed ${bnBedNo(B.code)} bay: ${B.restored} of ${B.n} fixtures restored, blind ${up ? 'up' : 'down'}">
    <rect x="0" y="0" width="340" height="150" rx="14" class="bn-wall"/><rect x="0" y="112" width="340" height="38" class="bn-floor"/>
    <rect x="122" y="12" width="96" height="58" rx="6" class="${up ? 'bn-sky' : 'bn-glass'}"/><line x1="170" y1="12" x2="170" y2="70" class="bn-frame"/>
    ${up ? '<circle cx="196" cy="34" r="9" class="bn-sun"/><rect x="122" y="12" width="96" height="8" rx="3" class="bn-blind"/>' : '<rect x="122" y="12" width="96" height="46" rx="6" class="bn-blind"/>'}
    <rect x="108" y="84" width="124" height="30" rx="8" class="bn-bed"/><rect x="112" y="77" width="34" height="14" rx="5" class="bn-pillow"/><rect x="146" y="79" width="86" height="11" rx="5" class="bn-sheetc"/>
    <line x1="114" y1="114" x2="114" y2="128" class="bn-leg"/><line x1="226" y1="114" x2="226" y2="128" class="bn-leg"/>
    <text x="170" y="142" text-anchor="middle" class="bn-label">BED ${bnBedNo(B.code)}</text></svg>`;
}
function bnBayView() {
  if (!BN || !RD || !BN.BEDS[bayCode]) return '<h1>Bed</h1><p class="muted">This bed is not available.</p><button type="button" data-nav="ready">Readiness Board</button>';
  const B = BN.bed(st, bayCode, bnStep), a = RD_AREA[bayCode], c = BN.closest(st, bayCode, bnStep);
  const fix = B.list.map(x => `<div class="bn-fix${x.restored ? ' on' : ''}"><b>${esc(x.b.fixture)}</b><span>${x.restored ? `Restored ${esc(rdDay(x.restored))}` : `${x.held}/${x.total} Held`}</span></div>`).join('');
  const rows = B.list.map(x => `<button type="button" class="bn-row${x.complete ? ' done' : ''}" data-act="bn-bundle" data-id="${x.b.id}">
      <span class="bn-row-top"><b>${esc(x.b.name)}</b>${x.complete ? '<span class="bn-chip ok">Complete</span>' : `<span class="small"><b>${x.held} of ${x.total} Held</b></span>`}</span>
      <span class="bn-row-top">${bnPips(x.steps)}<span class="small muted">${x.restored ? 'Restored' : 'Restores'}: ${esc(x.b.fixture)}${x.slipped ? ` · ${x.slipped} slipped back` : ''}</span></span></button>`).join('');
  return `<div class="pk-head"><button type="button" class="link" data-nav="ready">‹ Readiness Board</button><h1>Bed ${bnBedNo(bayCode)} · ${esc(a[1])}</h1></div>
    <section class="panel bn-bay">${bnBaySvg(B)}
      <div class="bn-row-top" style="margin-top:8px"><b>${B.restored} of ${B.n} bundles restored</b><span class="small muted">${B.heldCards} of ${B.cards} cards Held</span></div>
      <p class="small muted" style="margin:4px 0 0">${B.full ? `Every bundle here is complete: the blind is up at bed ${bnBedNo(bayCode)}.` : `Each complete bundle puts one thing back in the bay. When all ${B.n} are back, the blind goes up at bed ${bnBedNo(bayCode)}.`}</p>
      <div class="bn-fixes">${fix}</div></section>
    <div class="bn-legend small muted">${bnPip(0)} New ${bnPip(1)} Common ${bnPip(2)} Uncommon ${bnPip(3)} Rare ${bnPip(4)} Holo</div>
    <div class="bn-rows">${rows}</div>
    ${c ? `<div class="row" style="margin-top:12px"><button type="button" data-act="bn-review" data-id="${c.b.id}">Review the closest bundle: ${esc(c.b.name)}</button></div>` : ''}
    <p class="small muted">A bundle is complete when all its cards are Held (Rare or Holo) at the same time. The grouping is a draft for review, like the rest of this Study Preview.</p>`;
}
function bnBundleView() {
  const b = BN && BN.BY_ID[bundleId];
  if (!b || !RD) return '<h1>Bundle</h1><p class="muted">This bundle is not available.</p><button type="button" data-nav="ready">Readiness Board</button>';
  const x = BN.status(st, b, bnStep), m = bnCanMove(b);
  const cards = b.cards.map((cid, i) => { const c = bnCard(cid), k = 'c:' + cid, s = x.steps[i];
    return `<div class="bn-card">${bnPip(s, true)}<div><div class="bn-row-top"><b>${esc(c ? c.title : cid)}</b>${rdChip(s)}</div><p class="small muted" style="margin:2px 0 0">${esc(rdNextLine(k))}</p></div></div>`; }).join('');
  const togo = x.total - x.held;
  return `<div class="pk-head"><button type="button" class="link" data-act="bn-bay" data-a="${b.bed}">‹ Bed ${bnBedNo(b.bed)}</button><h1>${esc(b.name)}</h1></div>
    <section class="panel rd-panel"><div class="bn-row-top"><b>${x.held} of ${x.total} Held</b>${bnPips(x.steps, true)}</div>
      <p class="small" style="margin:6px 0 0">${x.complete ? `Complete. The <b>${esc(b.fixture)}</b> is back in bed ${bnBedNo(b.bed)}’s bay.` : x.restored ? `The <b>${esc(b.fixture)}</b> stays in the bay. ${x.slipped} card${x.slipped === 1 ? '' : 's'} slipped back after a miss; its question is already in your review.` : `Restores the <b>${esc(b.fixture)}</b> in bed ${bnBedNo(b.bed)}’s bay. ${togo} card${togo === 1 ? '' : 's'} to go.`}</p></section>
    <section class="panel rd-panel"><h2>The ${x.total} cards</h2>${cards}</section>
    <section class="panel rd-panel"><h2>Why they’re linked</h2><p class="small bn-draft"><b>Draft grouping · yours to change</b></p><p class="small" style="margin:0">${esc(b.why)}</p></section>
    ${m ? `<div class="row"><button type="button" data-act="bn-review" data-id="${b.id}">Review what can move today (${m})</button></div>` : `<p class="small muted">Nothing here can move up today. Each card’s next step is above.</p>`}
    <p class="small muted">Cards can’t move up before their day, so there’s nothing to rush.</p>`;
}
function bnSheet() {
  const u = bundleUp[0], b = BN.BY_ID[u.id];
  if (!b) { bundleUp.shift(); return ''; }
  const x = BN.status(st, b, bnStep), B = BN.bed(st, b.bed, bnStep);
  const lines = b.cards.map((cid, i) => { const c = bnCard(cid); return `<div class="bn-sline"><span>${esc(c ? c.title : cid)}</span>${rdChip(x.steps[i], null)}</div>`; }).join('');
  return `<div class="rd-sheet" role="dialog" aria-modal="true" aria-labelledby="bnh"><div class="rd-sheet-in">
    <p class="rd-eyebrow">Bundle complete · Bed ${bnBedNo(b.bed)}</p><h2 id="bnh" tabindex="-1">${esc(b.name)}</h2>
    <p class="small" style="margin:0 0 10px">All ${b.cards.length} cards are Held at the same time. The <b>${esc(b.fixture)}</b> is back in bed ${bnBedNo(b.bed)}’s bay.</p>
    ${u.full ? `<p class="small bn-full"><b>Bed ${bnBedNo(b.bed)} is complete.</b> Every bundle is back, and the blind is up.</p>` : ''}
    <div class="bn-sheet-bay">${bnBaySvg(B)}</div>
    <div class="bn-slines">${lines}</div>
    <p class="small bn-stays">It stays. If a card in this bundle slips back after a miss, the bundle shows it and its question comes back in review. Nothing in the bay is ever taken away.</p>
    <div class="row" style="gap:10px;margin-top:12px"><button type="button" data-act="bn-seebed" data-a="${b.bed}">See bed ${bnBedNo(b.bed)}</button><button type="button" class="alt" data-act="bn-close">Close</button></div>
  </div></div>`;
}
function bnClick(el) {
  const a = el.dataset.act;
  if (a === 'bn-close') { bundleUp.shift(); render(false); return true; }
  if (a === 'bn-seebed') { bundleUp.shift(); bayCode = el.dataset.a; view = 'bay'; render(true); window.scrollTo(0, 0); return true; }
  if (a === 'bn-bay') { bayCode = el.dataset.a; view = 'bay'; render(true); window.scrollTo(0, 0); return true; }
  if (a === 'bn-bundle') { bundleId = el.dataset.id; view = 'bundle'; render(true); window.scrollTo(0, 0); return true; }
  if (a === 'bn-review') { const b = BN.BY_ID[el.dataset.id]; if (b) bnStart(bnAsks(b.cards.map(c => 'c:' + c), 5), 'Nothing in this bundle can move today.'); return true; }
  if (a === 'bn-quiet') { const W = bnWeek(); bnQuietStart(RD.AREAS.filter(x => !(W.by[x[0]] > 0)).map(x => x[0])); return true; }
  return false;
}

/* ---------- Event Listeners ---------- */
app.addEventListener('click', e => {
  if (window.HY_V054) { const hr = HY_V054.handleAction(e.target, undefined, undefined, m => { const nt = document.getElementById('note'); if (nt) nt.textContent = m; }); if (hr && (hr.missed || hr.answered)) { if (hr.missed && RQ) st = RQ.miss(st, hr.missed, E.today(st), 'wrong'); if (hr.answered) { st = rdNote(st, 'c:' + hr.answered.cid, hr.answered.ok, hr.answered.unaided); if (PK) st = PK.answer(st, hr.answered.cid + ':' + hr.answered.round, hr.answered.ok, hr.answered.unaided, E.today(st)); } if (ls && !E.save(ls, st)) hr.msg = 'Progress could not be saved on this browser.'; } if (hr && hr.msg) { const nt = document.getElementById('note'); if (nt) nt.textContent = hr.msg; } if (hr && hr.rerender) render(false); if (hr && hr.handled) return; }
  {
    const rb = e.target.closest('[data-act^="rp-"]');
    if (rb) {
      const a = rb.dataset.act;
      if (a === 'rp-open') { rpK = rb.dataset.k; rpSaved = false; render(false); document.getElementById('rph')?.focus?.(); return; }
      if (a === 'rp-cancel') { rpK = null; rpSaved = false; render(false); return; }
      if (a === 'rp-save') {
        const r = (document.querySelector('input[name=rpr]:checked') || {}).value || 'other';
        const nt = (document.getElementById('rpn') || {}).value || '';
        const n = JSON.parse(JSON.stringify(st));
        n.reports = n.reports || [];
        n.reports.push({ k: rpK, reason: r, note: nt.trim().slice(0, 500), at: new Date().toISOString(), v: window.RELEASE ? RELEASE.VERSION : '', status: 'open' });
        rpSaved = true; set(n, false); render(false); return;
      }
      if (a === 'rp-dl') { (async () => { const m = document.getElementById('rpmsg'), r = await saveFile('nclex-shift-reported-problems.csv', rpCsv(st.reports || []), 'text/csv'); if (m) m.textContent = r === 'saved' ? 'Saved.' : r === 'declined' ? 'Download declined.' : 'Couldn’t download here.'; })(); return; }
      if (a === 'rp-clear') { const n = JSON.parse(JSON.stringify(st)); n.reports = []; set(n, false); render(false); return; }
    }
  }
  const pb = e.target.closest('[data-act^="pk-"],[data-act^="hk-"]'); if (pb && PK && pkClick(pb)) return;
  const bn = e.target.closest('[data-act^="bn-"]'); if (bn && BN && RD && bnClick(bn)) return;
  const nr = e.target.closest('[data-act^="nr-"]'); if (nr && NR && RD && nrClick(nr)) return;
  const gd = e.target.closest('[data-act^="gd-"]'); if (gd && GD && RD && gdClick(gd)) return;
  const fu = e.target.closest('[data-act="fu-close"],[data-act="fu-board"]'); if (fu) { frameUp = null; if (fu.dataset.act === 'fu-board') { view = 'ready'; render(true); window.scrollTo(0, 0); } else render(false); return; }
  const rb2 = e.target.closest('[data-act="rd-bed"]'); if (rb2 && RD && RQ) { rdBedStart(rb2.dataset.a, 5); return; }
  const r1 = e.target.closest('[data-act^="chest-"],[data-act^="rep-"],[data-act="rd-focus"],[data-act="rd-unfocus"]');
  if (r1 && RD) {
    const a1 = r1.dataset.act, t1 = E.today(st);
    if (a1 === 'chest-open') { chestN = RD.lamps(st, t1).n; st = RD.openChest(st, t1); if (ls) E.save(ls, st); chestOpen = true; render(false); return; }
    if (a1 === 'chest-close') { chestOpen = false; render(false); return; }
    if (a1 === 'chest-go' || a1 === 'chest-3') { chestOpen = false; rqStart(a1 === 'chest-3' ? RQ.TIRED : undefined); return; }
    if (a1 === 'rep-open') { st = JSON.parse(JSON.stringify(st)); st.ready.rep = RD.weekStart(t1); if (ls) E.save(ls, st); repWhich = 'last'; view = 'week'; render(true); window.scrollTo(0, 0); return; }
    if (a1 === 'rep-week') { repWhich = r1.dataset.w === 'last' ? 'last' : 'this'; render(false); return; }
    if (a1 === 'rep-slipped' && RQ) {
      const w = RD.weekStart(t1), a = r1.dataset.w === 'last' ? RD.add(w, -7) : w, b = r1.dataset.w === 'last' ? RD.add(w, -1) : t1, have = new Set(), list = [];
      RD.span(st, a, b).dk.slice(-10).forEach(x => { const k = rdAsk(x[0]); if (rqElig(k) && !have.has(k)) { have.add(k); list.push({ k, retry: false }); } });
      if (!list.length) return; rq = { list, i: 0, log: [] }; rqFresh(); view = 'rq'; render(true); window.scrollTo(0, 0); return;
    }
    if (a1 === 'rd-focus' || a1 === 'rd-unfocus') { st = RD.setFocus(st, a1 === 'rd-focus' ? r1.dataset.a : null, RD.weekStart(t1)); if (ls) E.save(ls, st); render(false); return; }
  }
  const nav = e.target.closest('[data-nav]'); if (nav) { if (nav.tagName === 'A') e.preventDefault(); view = nav.dataset.nav; render(true); window.scrollTo(0, 0); return; }
  const go = e.target.closest('[data-go]'); if (go) { const map = { files: 'files', hy: 'hyfeed', exam: 'exam', map: 'blueprint', today: 'today' }; view = map[go.dataset.go] || 'today'; render(true); return; }
  const bk = e.target.closest('[data-bank]'); if (bk && !bk.disabled) { if (bk.dataset.used) return; held = held === +bk.dataset.bank ? null : +bk.dataset.bank; app.querySelectorAll('[data-bank]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.bank === held)); return; }
  const sl = e.target.closest('[data-slot]'); if (sl && !sl.disabled) {
    const it = curItem();
    const free = v => { if (v !== '') delete app.querySelector(`[data-bank="${v}"]`).dataset.used; };
    if (held != null) { free(sl.dataset.v); sl.dataset.v = held; sl.textContent = it.bank[held]; app.querySelector(`[data-bank="${held}"]`).dataset.used = '1'; held = null; app.querySelectorAll('[data-bank]').forEach(x => x.setAttribute('aria-pressed', 'false')); }
    else if (sl.dataset.v !== '') { free(sl.dataset.v); sl.dataset.v = ''; sl.innerHTML = '&nbsp;'; }
    const all = app.querySelectorAll('.slot'), fill = [...all].filter(x => x.dataset.v !== '').length, ds = document.getElementById('dragst');
    if (ds) ds.textContent = fill + ' of ' + all.length + ' spaces filled'; return;
  }
  const pl = e.target.closest('[data-place]'); if (pl && !pl.dataset.used) {
    const it = curItem(), i = +pl.dataset.place; pl.dataset.used = '1'; pl.disabled = true;
    const li = document.createElement('li'); li.dataset.i = i;
    li.innerHTML = `<span class="otxt">${esc(it.options[i])}</span><span class="omv"><button type="button" class="alt" data-mv="-1" aria-label="Move up">↑</button><button type="button" class="alt" data-mv="1" aria-label="Move down">↓</button><button type="button" class="alt" data-unplace="${i}" aria-label="Remove">×</button></span>`;
    document.getElementById('order').appendChild(li); ordCount(it); return;
  }
  const up = e.target.closest('[data-unplace]'); if (up) { const it = curItem(), ch = app.querySelector(`[data-place="${up.dataset.unplace}"]`); up.closest('li').remove(); delete ch.dataset.used; ch.disabled = false; ch.focus(); ordCount(it); return; }
  const mv = e.target.closest('[data-mv]'); if (mv) { const li = mv.closest('li'), d = +mv.dataset.mv, sib = d < 0 ? li.previousElementSibling : li.nextElementSibling; if (sib) { d < 0 ? li.parentNode.insertBefore(li, sib) : li.parentNode.insertBefore(sib, li); const b5 = li.querySelector(`[data-mv="${d}"]`); if (b5) b5.focus(); } return; }
  const tok = e.target.closest('[data-tok]'); if (tok && !tok.disabled) { tok.setAttribute('aria-pressed', tok.getAttribute('aria-pressed') !== 'true'); return; }
  const op = e.target.closest('[data-open]'); if (op) { set(E.openRationale(st, op.dataset.open), false); return; }
  const tg = e.target.closest('[data-tag]'); if (tg) { set(E.tagError(st, C, tg.dataset.item, tg.dataset.tag), false); const b2 = app.querySelector(`[data-tag="${tg.dataset.tag}"][data-item="${tg.dataset.item}"]`); if (b2) b2.focus(); return; }
  const pn = e.target.closest('[data-pin]'); if (pn) { set(E.pinCard(st, C, pn.dataset.pin), false); return; }
  const fl = e.target.closest('[data-filter]'); if (fl) { wallFilter = fl.dataset.filter; render(false); return; }
  const fn = e.target.closest('[data-flipnote]'); if (fn) { flipped[fn.dataset.flipnote] = !flipped[fn.dataset.flipnote]; render(false); const b3 = app.querySelector(`[data-flipnote="${fn.dataset.flipnote}"]`); if (b3) b3.focus(); return; }
  const edb = e.target.closest('[data-edit]'); if (edb) { editing = edb.dataset.edit; render(false); const t = document.getElementById('n-front'); if (t) { t.focus(); t.scrollIntoView({ block: 'center' }); } return; }
  const ad = e.target.closest('[data-askdel]'); if (ad) { confirmDel = ad.dataset.askdel; render(false); return; }
  const rro = e.target.closest('[data-rr-open]'); if (rro) { rvCase = rro.dataset.rrOpen; rvIdx = +rro.dataset.i; render(true); return; }
  const rc = e.target.closest('[data-rcase]'); if (rc) { rvCase = rc.dataset.rcase; rvIdx = 0; render(true); return; }
  const dl = e.target.closest('[data-del]'); if (dl) { if (editing === dl.dataset.del) editing = null; confirmDel = null; set(E.deleteNote(st, dl.dataset.del), false); return; }
  const fo = e.target.closest('[data-file]'); if (fo) { fileLens = false; fileLensUsed = false; cueRevealed = {}; view = 'file'; if (!set(E.startFile(st, FILES, fo.dataset.file))) render(true); return; }
  const fr = e.target.closest('[data-file-replay]'); if (fr) { fileLens = false; fileLensUsed = false; cueRevealed = {}; view = 'file'; set(E.startFile(E.fileExit(st), FILES, fr.dataset.fileReplay)); return; }
  const sy = e.target.closest('[data-style]'); if (sy) { set(E.setStyle(st, sy.dataset.style)); return; }
  if (e.target.closest('[data-act="tree-suggest"]')) { const f = document.getElementById('tq'); set(E.setPrefs(st, { weak: [...f.querySelectorAll('input[name=wk]:checked')].map(x => x.value), approach: (f.querySelector('input[name=ap]:checked') || {}).value })); return; }
  const tr = e.target.closest('[data-tree]'); if (tr) { treePeek = null; set(E.chooseTree(st, tr.dataset.tree, SK)); scrollTo(0, 0); return; }
  const pk = e.target.closest('[data-peek]'); if (pk) { treePeek = treePeek === pk.dataset.peek ? null : pk.dataset.peek; render(false); return; }
  const tp = e.target.closest('[data-tip]'); if (tp) { set(E.seeTip(st, tp.dataset.tip), false); return; }
  const hl = e.target.closest('[data-line]'); if (hl && !hl.disabled) { set(E.objectLine(st, FILES, +hl.dataset.line), false); const o = app.querySelector('.objection,.overruled'); if (o) o.scrollIntoView({ block: 'nearest' }); const q = app.querySelector('.qstem'); if (q && st.play.objected[E.fileItem(st, FILES).id]) { q.setAttribute('tabindex', '-1'); q.focus(); } return; }

  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;

  // v0.53-clean: Pilot open logger, Backup Hub, Cue-First, Focus Sprints, Blind-Spot flag, Print Wall
  if (a === 'pilot-log') { if (SP) set(SP.logOpen(st, b.dataset.kind, '', E.today(st), new Date().toISOString()), false); return; }
  if (a === 'bk-export') {
    if (!BK) return;
    const text = BK.exportString(st, new Date().toISOString());
    const fname = 'nclex-shift-backup-' + E.today(st) + '.json';
    saveFile(fname, text, 'application/json').then(r => {
      backupMsg = r === 'saved' ? 'Backup exported (' + fname + ').' : r === 'declined' ? 'Export cancelled.' : 'Could not download here.';
      if (r === 'saved') set(BK.markExported(st, E.today(st)), false);
      else render(false);
    });
    return;
  }
  if (a === 'bk-dismiss') { if (BK) set(BK.dismissReminder(st, E.today(st)), false); return; }
  if (a === 'bk-apply') {
    if (!BK || !backupPreview) return;
    const res = BK.applyImport(ls, st, backupPreview, E);
    backupPreview = null;
    if (!res.ok) { backupErr = res.error; render(false); return; }
    sprintRun = unpackSprint(res.state.sprintLive);
    if (window.HY_V054) HY_V054.applyTheme();
    backupErr = ''; backupMsg = 'Backup restored. Previous state saved as a recovery snapshot.';
    st = res.state; rqBoot(); refresh(); render(false); return;
  }
  if (a === 'bk-cancel') { backupPreview = null; backupErr = ''; render(false); return; }
  if (a === 'bk-snap') {
    if (!BK || !ls) { backupErr = 'Local storage unavailable for snapshots.'; render(false); return; }
    const sr = BK.saveSnapshot(ls, st, new Date().toISOString());
    if (!sr || !sr.ok) { backupErr = (sr && sr.error) || 'Could not save local snapshot.'; backupMsg = ''; render(false); return; }
    backupErr = ''; backupMsg = 'Snapshot saved on this device.'; render(false); return;
  }
  if (a === 'bk-restore-snap') {
    if (!BK || !ls) return;
    const res = BK.restoreSnapshot(ls, st, E, FILES);
    if (!res.ok) { backupErr = res.error; backupMsg = ''; render(false); return; }
    sprintRun = unpackSprint(res.state.sprintLive);
    if (window.HY_V054) HY_V054.applyTheme();
    backupErr = ''; backupMsg = 'Snapshot restored (' + (res.savedAt || '').slice(0, 10) + ').';
    st = res.state; rqBoot(); refresh(); render(false); return;
  }
  if (a === 'bk-recovery') {
    if (!ls) return;
    const fname = 'nclex-shift-recovery-' + E.today(st) + '.json';
    saveFile(fname, JSON.stringify({ app: 'nclex-shift-recovery', copies: E.recoveryInfo(ls) }, null, 2), 'application/json').then(r => {
      backupMsg = r === 'saved' ? 'Recovery copy downloaded (' + fname + ').' : r === 'declined' ? 'Download cancelled.' : 'Could not download here.';
      render(false);
    });
    return;
  }
  if (a === 'cue-show') { cueRevealed[b.dataset.id] = true; render(false); return; }
  if (a === 'cue-toggle') { const s2 = JSON.parse(JSON.stringify(st)); s2.prefs = s2.prefs || {}; s2.prefs.cueFirst = !cueFirstOn(); set(s2, false); return; }
  if (a === 'flag-ambig') {
    if (!SP) return;
    const id = b.dataset.id, csId = b.dataset.cs;
    const ans = st.play && st.play.answers && st.play.answers[id];
    const ok = ans ? ans.score.points === ans.score.max : false;
    set(SP.recordConfidence(st, id, csId, ok, 'Unsure', true, E.today(st)), false); return;
  }
  if (a === 'sp-start') {
    if (!SP) return;
    const n = +b.dataset.n || 10;
    const built = SP.buildSprint(window.CASES || [], window.TAGS, n, Date.now());
    sprintRun = { items: built.items.map(sprintEntry).filter(Boolean), idx: 0, answers: [], done: false };
    view = 'sprint'; set(withSprint(st, sprintRun)); window.scrollTo(0, 0); return;
  }
  if (a === 'sp-exit') { view = sprintRun && sprintRun.train ? 'nurse' : 'exam'; render(true); window.scrollTo(0, 0); return; }
  if (a === 'rq-start') { rqStart(); return; }
  if (a === 'rq-tired') { rqStart(RQ.TIRED); return; }
  if (a === 'rq-more') { rqStart(+b.dataset.n || 5); return; }
  if (a === 'rq-cap') { set(RQ.setCap(st, +b.dataset.n), false); return; }
  if (a === 'rq-exit') { rq = null; view = 'today'; render(true); window.scrollTo(0, 0); return; }
  if (a && a.indexOf('rq-') === 0) {
    const cur = rqCur(); if (!cur) return;
    const q = rqGet(cur.k), v = b.dataset.i;
    if (a === 'rq-next') { if (q && !rq.fb) return; rq.i++; rqFresh(); render(true); window.scrollTo(0, 0); return; }
    if (rq.fb || !q) return;
    if (a === 'rq-show') { rq.show = true; render(false); return; }
    if (a === 'rq-pick' && q.type === 'card') {
      if (q.g.mode === 'radar') { rqCommit((v === 'safe') === !!q.g.isSafe, { pick: v, why: 'wrong' }); return; }
      const o = HY_V054.encounterOrder(q.c, q.idx, { arcadeSeed: hsh(E.today(st) + cur.k + (cur.retry ? 'r' : '')) % 1000000 });
      rqCommit(+v === o.ans, { pick: +v, why: 'wrong' }); return;
    }
    if (q.type !== 'comm') return;
    const ev = q.p.event, whoOk = rq.who === COMM.dispatch(q.p, ['joel']).best, trigOk = !ev || rq.trig === ev.ask;
    if (a === 'rq-who' && !rq.step) { rq.who = v; render(false); return; }
    if (a === 'rq-trig' && !rq.step) { rq.trig = v; render(false); return; }
    if (a === 'rq-comm1' && rq.who && (!ev || rq.trig)) { if (ev) { rq.step = 1; render(false); const el = app.querySelector('.rq-said'); if (el) el.scrollIntoView({ block: 'start' }); } else rqCommit(whoOk, { whoOk, why: 'who' }); return; }
    if (a === 'rq-verb' && rq.step) { rq.verbs = rq.verbs.includes(v) ? rq.verbs.filter(x => x !== v) : rq.verbs.length < 3 ? rq.verbs.concat(v) : rq.verbs; render(false); return; }
    if (a === 'rq-comm2' && rq.step && rq.verbs.length) { const actOk = COMM.grade(q.p, rq.verbs).grade === 'good'; rqCommit(whoOk && trigOk && actOk, { whoOk, trigOk, actOk, why: !whoOk ? 'who' : !trigOk ? 'trigger' : 'action' }); return; }
    return;
  }
  if (a === 'app-update') { if (!(window.OFFLINE && OFFLINE.update())) render(false); return; }
  if (a === 'app-install') { if (window.OFFLINE) OFFLINE.install().then(() => render(false)); return; }
  if (a === 'builder-toggle') { const s2 = JSON.parse(JSON.stringify(st)); s2.prefs = Object.assign({}, s2.prefs, { builder: !builderOn() }); set(s2, false); return; }
  if (a === 'clock0') { const s2 = JSON.parse(JSON.stringify(st)); s2.offset = 0; ck.dayType = null; set(s2, false); return; }
  if (a === 'sp-resume') { if (!sprintRun) return; view = 'sprint'; render(true); window.scrollTo(0, 0); return; }
  if (a === 'sp-discard') { sprintRun = null; set(withSprint(st, null)); return; }
  if (a === 'wall-print') { try { window.print(); } catch (err) {} return; }
  if (a === 'pr-pin') {
    const pid = b.dataset.pid, t = plText(pid), cs = caseOfCard(pid);
    if (t && t.prompt) {
      set(E.addNote(st, { front: t.prompt, back: t.answer + (t.more ? ' ' + t.more : ''), topic: cs ? cs.title : 'Test-taking strategy', kind: 'own' }), false);
      note.textContent = 'Pinned to your Memory Wall.';
    }
    return;
  }
  if (a === 'cn-pin') {
    set(E.addNote(st, { front: 'How do furosemide, potassium, and digoxin connect?', back: 'Furosemide -> can cause -> Low potassium -> raises the risk of -> Digoxin toxicity.', topic: 'Pharmacological and Parenteral Therapies', kind: 'own' }), false);
    note.textContent = 'Pinned connection chain to your Memory Wall.'; return;
  }

  // Reviewer re-review confirm
  if (a === 'rr-confirm') {
    const id = b.dataset.case; if (rrArm !== id) { rrArm = id; render(false); return; }
    const g = staleList().find(x => x.cs.id === id); let n = st;
    (g ? g.items : []).filter(x => !x.changed).forEach(x => { const v = E.reviewState(n).items[x.it.id]; n = E.setVerdict(n, x.it.id, 'approve', v ? v.note : '', undefined, E.contentHash(x.it, g.cs)); });
    rrArm = null; set(n, false); return;
  }

  // Proof A (Reviewer only)
  if (a === 'cn-open') { if (LEARNER) return; cnSel = null; cnSet = []; cnBad = []; cnTr = false; view = 'conn'; render(false); window.scrollTo(0, 0); return; }
  if (a === 'cn-exit') { view = 'today'; cnTr = false; render(false); window.scrollTo(0, 0); return; }
  if (a === 'cn-reset') { const s2 = JSON.parse(JSON.stringify(st)); if (s2.conn) delete s2.conn[CN.PROOF.id]; cnSel = null; cnSet = []; cnChain = {}; cnBad = []; set(s2, false); return; }
  if (a === 'cn-look') { const s2 = CN.ensure(st); s2.conn[CN.PROOF.id].stage = 'investigate'; set(s2, false); return; }
  if (a === 'cn-ev') { set(CN.inspect(st, b.dataset.id), false); return; }
  if (a === 'cn-pick') { cnSel = +b.dataset.i; render(false); return; }
  if (a === 'cn-q1') { set(CN.answer1(st, cnSel, E.today(st)).st, false); window.scrollTo(0, 0); return; }
  if (a === 'cn-retry1') { const s2 = CN.ensure(st); s2.conn[CN.PROOF.id].stage = 'investigate'; cnSel = null; set(s2, false); return; }
  if (a === 'cn-to-q2') { const s2 = CN.ensure(st); s2.conn[CN.PROOF.id].stage = 'q2'; cnSet = []; set(s2, false); window.scrollTo(0, 0); return; }
  if (a === 'cn-tick') { const i = +b.dataset.i; cnSet = cnSet.includes(i) ? cnSet.filter(x => x !== i) : cnSet.concat(i); render(false); return; }
  if (a === 'cn-q2') { set(CN.answer2(st, cnSet, E.today(st)).st, false); window.scrollTo(0, 0); return; }
  if (a === 'cn-retry2') { const s2 = CN.ensure(st); s2.conn[CN.PROOF.id].stage = 'q2'; cnSet = []; set(s2, false); return; }
  if (a === 'cn-to-chain') { const s2 = CN.ensure(st); s2.conn[CN.PROOF.id].stage = 'chain'; cnChain = {}; cnBad = []; set(s2, false); window.scrollTo(0, 0); return; }
  if (a === 'cn-chain') {
    document.querySelectorAll('[data-cn-f]').forEach(x => cnChain[x.dataset.cnF] = x.value);
    const r = CN.submitChain(st, cnChain, E.today(st)); cnBad = r.bad; let s2 = r.st;
    if (r.ok && PL) { const pid = CN.PROOF.reward, p2 = PL.ensure(s2); if (!(p2.pearls.kept[pid]) && !p2.pearls.sat.ids.includes(pid)) p2.pearls.sat.ids.push(pid); s2 = p2; }
    set(s2, false); window.scrollTo(0, 0); return;
  }
  if (a === 'cn-tr' || a === 'cn-tr-force') { if (LEARNER) return; if (a === 'cn-tr-force' && !CN.transferReady(st, E.today(st), true)) return; cnTr = true; cnTrSel = null; view = 'conn'; render(false); window.scrollTo(0, 0); return; }
  if (a === 'cn-trpick') { cnTrSel = +b.dataset.i; render(false); return; }
  if (a === 'cn-trgo') { set(CN.answerTransfer(st, cnTrSel, E.today(st)).st, false); window.scrollTo(0, 0); return; }

  // Pearls & Frozen Atlas
  if (a === 'pr-open' || a === 'pr-due') { plStart(a === 'pr-due' ? 'due' : 'new'); view = 'pearls'; render(false); window.scrollTo(0, 0); return; }
  if (a === 'pr-why') { plWhy = !plWhy; render(false); return; }
  if (a === 'pr-pace') { const s2 = PL.ensure(st); s2.pearls.pace = +b.dataset.n; plPaceOpen = true; set(s2, false); return; }
  if (a === 'pr-show') { plShow = true; render(false); return; }
  if (a === 'pr-more') { plMore = true; render(false); return; }
  if (a === 'pr-peek') { plPeek = true; render(false); return; }
  if (a === 'pr-skip') { plIdx++; render(false); return; }
  if (a === 'pr-exit') { view = 'recall'; plReveal = null; plLog = []; plQueue = []; render(false); window.scrollTo(0, 0); return; }
  if (a === 'pr-conf') { const i2 = document.getElementById('pltype'); if (i2) plTyped = i2.value; plConf = plConf === b.dataset.conf ? null : b.dataset.conf; render(false); const i3 = document.getElementById('pltype'); if (i3) i3.focus(); return; }
  if (a === 'pr-check' || a === 'pr-dunno') { const i2 = document.getElementById('pltype'); plTyped = a === 'pr-dunno' ? "I don't know" : (i2 ? i2.value : ''); plRes = PT.grade(plQueue[plIdx], plTyped); render(false); return; }
  if (a === 'pr-had' || a === 'pr-not') {
    const id = plQueue[plIdx], t = plText(id), okk = a === 'pr-had';
    const opt = t.written && plRes ? { kind: 'commit', result: plRes, conf: plConf, v: PT.key(PT.get(id)) } : { kind: 'self', result: okk ? 'right' : 'wrong' };
    const prevRec = (st.pearls && st.pearls.kept && st.pearls.kept[id]) || null;
    const before = prevRec ? PL.shine(prevRec) : null;
    const rr = PL.recall(st, id, okk, E.today(st), opt), s2 = rr.st;
    const after = PL.shine(s2.pearls.kept[id]);
    plLog.push({ id, ok: okk, before, after, ev: opt.kind, r: opt.kind === 'self' && okk ? 'self' : opt.result, same: !!rr.same });
    plIdx++; plShow = false; plMore = false; plPeek = false; plTyped = ''; plConf = null; plRes = null;
    // R44.0: only a recalled pearl gets the reveal; a miss gets a short note and moves on.
    if (okk && !plFocus()) { plFlash = ''; plReveal = { id, zone: atZoneOf(id), before, after, ok: okk, polish: !!(prevRec && prevRec.recheck) }; }
    else plFlash = okk ? 'Recorded.' : 'Not yet. It comes back tomorrow.';
    set(s2, false); window.scrollTo(0, 0); return;
  }
  if (a === 'at-open') { view = 'recall'; render(false); window.scrollTo(0, 0); return; }
  if (a === 'pr-mode') { const s2 = JSON.parse(JSON.stringify(st)); s2.pref = Object.assign({}, s2.pref, { focus: b.dataset.m === 'focus' }); set(s2, false); return; }
  if (a === 'pr-next') { plReveal = null; plFlash = ''; render(false); window.scrollTo(0, 0); return; }
  if (a === 'pr-cal') { const up = PL.upcoming(st, E.today(st), 7, plElig()); saveIcs('pearl-refreshers.ics', pearlIcs(up)).then(x => { plCalMsg = x === 'saved' ? 'Saved. Open the file to add reminders.' : x === 'declined' ? 'Not saved.' : 'Could not save here.'; render(false); }); return; }

  // Commissions (kept frozen)
  if (a === 'cm-cal') { const o = ((st.comm || {}).out || {})[b.dataset.c]; if (!o) return; const p = COMM.find(b.dataset.c), who = o.who[0] === 'rn' ? 'You' : o.who.map(w => COMM.staff(w).name).join(' and '); saveIcs('nclex-shift-return.ics', icsText(who + ' is back: ' + p.title, o.back, 'Open NCLEX Shift to read the report.')).then(x => { cmMsg = x === 'saved' ? '📅 Calendar reminder saved.' : x === 'declined' ? 'No reminder saved.' : 'Couldn’t save here.'; render(false); }); return; }
  if (a === 'cm-open') { cmSel = null; cmWho = []; cmBrief = []; cmOpen = null; cmRes = null; cmErr = ''; cmRadio = null; cmMsg = ''; view = 'comm'; render(false); cmTickStart(); window.scrollTo(0, 0); return; }
  if (a === 'cm-exit') { cmSel = null; cmOpen = null; cmRes = null; cmRadio = null; view = 'today'; render(false); window.scrollTo(0, 0); return; }
  if (a === 'cm-peek') { cmPeek = cmPeek === b.dataset.p ? null : b.dataset.p; render(false); return; }
  if (a === 'cm-job') { const c = (st.comm || {}).out || {}, id = b.dataset.c; cmMsg = ''; if (c[id]) { if (Date.now() >= c[id].back) { cmOpen = id; cmVerbs = []; render(false); window.scrollTo(0, 0); } return; } cmSel = cmSel === id ? null : id; cmWho = []; cmBrief = []; cmErr = ''; render(false); return; }
  if (a === 'cm-who') { const w = b.dataset.w, p = COMM.find(cmSel); if (w === 'rn') { cmWho = cmWho[0] === 'rn' ? [] : ['rn']; cmBrief = []; } else if (p && p.pair) { cmWho = cmWho.filter(x => x !== 'rn'); cmWho = cmWho.includes(w) ? cmWho.filter(x => x !== w) : cmWho.length < 2 ? cmWho.concat(w) : [cmWho[1], w]; } else cmWho = cmWho[0] === w ? [] : [w]; cmErr = ''; render(false); return; }
  if (a === 'cm-chip') { const g = b.dataset.g; if (cmBrief.includes(g)) cmBrief = cmBrief.filter(x => x !== g); else if (cmBrief.length < 2) cmBrief.push(g); else { cmErr = 'Keep the note short: two things at most.'; } render(false); return; }
  if (a === 'cm-cancel') { cmSel = null; cmWho = []; cmBrief = []; cmErr = ''; render(false); return; }
  if (a === 'cm-send') { const r = COMM.send(st, E.today(st), cmSel, cmWho, cmBrief, Date.now(), null); if (r.error) { cmErr = r.error; render(false); return; } cmSel = null; cmWho = []; cmBrief = []; cmErr = ''; set(r.s, false); SFX.play('send'); cmTickStart(); return; }
  if (a === 'cm-radio') { cmRadio = cmRadio === b.dataset.c ? null : b.dataset.c; render(false); return; }
  if (a === 'cm-radio-cancel') { cmRadio = null; render(false); return; }
  if (a === 'cm-radio-send') { const r = COMM.radio(st, cmRadio, b.dataset.g, Date.now()); cmRadio = null; if (r.error) { cmMsg = r.error; render(false); return; } cmMsg = '📻 Message passed on.'; set(r.s, false); SFX.play('tap'); return; }
  if (a === 'cm-report') { cmOpen = b.dataset.c; cmVerbs = []; render(false); window.scrollTo(0, 0); return; }
  if (a === 'cm-back') { cmOpen = null; render(false); return; }
  if (a === 'cm-verb') { SFX.play('tap'); const v = b.dataset.v; cmVerbs = cmVerbs.includes(v) ? cmVerbs.filter(x => x !== v) : cmVerbs.length < 3 ? cmVerbs.concat(v) : cmVerbs; render(false); return; }
  if (a === 'cm-do') { const r = COMM.claim(st, cmOpen, Date.now(), cmVerbs, E.today(st)); if (r.error) { render(false); return; } cmRes = { res: r.res, report: r.report }; cmOpen = null; cmVerbs = []; set(rqNoteComm(r.s, r.res), false); window.scrollTo(0, 0); { const R = r.res, bad = (R.grade && R.grade.grade === 'poor') || ['missed','bounce','unsafe'].includes(R.kind); SFX.play(R.loot.length ? 'chest' : bad ? 'bad' : 'good'); if (R.levelUps.length || R.rankedUp) setTimeout(() => SFX.play('level'), 700); } return; }
  if (a === 'cm-done') { cmRes = null; render(false); window.scrollTo(0, 0); return; }
  if (a === 'cm-hurry') { set(COMM.hurry(st, b.dataset.c, Date.now()), false); return; }
  if (a === 'cm-outfit') { const s2 = COMM.ensure(st); s2.comm.outfit = s2.comm.outfit || {}; s2.comm.outfit[b.dataset.p] = +b.dataset.t; set(s2, false); return; }
  if (a === 'cm-mute') { const s2 = COMM.ensure(st); s2.comm.mute = !s2.comm.mute; set(s2, false); if (!s2.comm.mute) SFX.play('tap'); return; }
  if (a === 'cm-room') { const id = b.dataset.c, o = ((st.comm || {}).out || {})[id], dn = ((st.comm || {}).done || {})[E.today(st)] || {}; SFX.play('tap'); if (o && Date.now() >= o.back) { cmOpen = id; cmVerbs = []; render(false); window.scrollTo(0, 0); return; } if (!o && !dn[id]) { cmSel = id; cmWho = []; cmBrief = []; cmErr = ''; render(false); } const el = document.getElementById('cmj-' + id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (a === 'cm-craft') { const r = COMM.craft(st, b.dataset.k); if (r.error) { cmMsg = r.error; render(false); return; } cmMsg = 'Crafted: ' + COMM.RECIPES.find(R => R.id === b.dataset.k).name + '.'; set(r.s, false); SFX.play('chest'); return; }

  // Case files, Trials, Shift & Core controls
  if (a === 'file-next') { fileLens = false; fileLensUsed = false; set(E.fileNext(st, FILES)); return; }
  if (a === 'trial-start') { fileLens = false; fileLensUsed = false; const n = E.startTrial(E.trialExit(st), FILES, b.dataset.rank || 'E'); if (n.trial) { view = 'file'; set(n); } return; }
  if (a === 'trial-go') { view = 'file'; render(true); return; }
  if (a === 'trial-next') { const n = E.trialAdvance(st, FILES); view = n.trial && n.trial.done ? 'trial' : 'file'; set(n); return; }
  if (a === 'trial-view') { view = 'trial'; render(true); return; }
  if (a === 'trial-done') { view = 'files'; set(E.trialExit(st)); return; }
  if (a === 'tips-off') { set(E.tipsOff(st, true), false); return; }
  if (a === 'tips-on') { set(E.tipsOff(st, false), false); return; }
  if (a === 'tour-replay') { set(E.replayOnboard(st), false); view = 'today'; tour = 0; render(true); return; }
  if (a === 'file-exit') { view = 'files'; set(st.play && st.play.done ? E.fileExit(st) : st, true) || render(true); return; }
  if (a === 'file-lens') { fileLens = !fileLens; if (fileLens) fileLensUsed = true; b.textContent = fileLens ? 'Hide strategy' : 'Strategy'; b.setAttribute('aria-expanded', fileLens); const f = document.getElementById('q'), old = f.parentNode.querySelector(':scope > .lens'); if (old) old.remove(); if (fileLens) f.insertAdjacentHTML('afterend', lens(curItem())); return; }
  if (a === 'go') { view = 'shift'; lensOpen = false; if (!st.shift) set(E.startShift(st, C, undefined, { dayType: ck.dayType, energy: ck.energy, mode: ck.mode || undefined })); else render(true); }
  else if (a === 'ack') set(E.ackIntro(st));
  else if (a === 'flip') set(E.flip(st));
  else if (a === 'got' || a === 'notyet') set(E.recall(st, a === 'got'));
  else if (a === 'lens') { lensOpen = true; set(E.useLens(st), false); }
  else if (a === 'next') { lensOpen = false; set(E.nextRound(st)); }
  else if (a === 'chart') set(E.toCharting(st, C));
  else if (a === 'end') { view = 'today'; set(E.endShift(st)); }
  else if (a === 'clock' || a === 'clock7') { const n = JSON.parse(JSON.stringify(st)); n.offset = (n.offset || 0) + (a === 'clock7' ? 7 : 1); ck.dayType = null; set(n, false); }
  else if (a === 'cancel-edit') { editing = null; render(false); }
  else if (a === 'del-no') { confirmDel = null; render(false); }

  else if (a === 'reset') { confirmReset = true; render(false); const y = app.querySelector('[data-act=reset-yes]'); if (y) y.scrollIntoView({ block: 'center' }); }
  else if (a === 'reset-no') { confirmReset = false; render(false); }
  else if (a === 'reset-yes') {
    // R44.1: cards live in their own record, so both are cleared, along with anything still open on screen.
    confirmReset = false; view = 'today';
    const cardsOk = !window.HY_V054 || HY_V054.resetProgress();
    sprintRun = null; cueRevealed = {}; plQueue = []; plLog = []; plReveal = null; plFlash = '';
    cmSel = null; cmWho = []; cmBrief = []; cmOpen = null; cmRes = null; cmRadio = null; cmMsg = '';
    editing = null; flipped = {}; confirmDel = null; backupPreview = null; backupErr = ''; backupMsg = '';
    ck = { dayType: null, energy: 'ok', mode: null };
    st = E.initial(); rqBoot(); if (ls) E.save(ls, st); refresh(); render(true); window.scrollTo(0, 0);
    if (!cardsOk) note.textContent = 'Card progress could not be cleared on this browser.';
  }
});

document.querySelector('header').addEventListener('click', e => {
  if (window.HY_V054) { const hr = HY_V054.handleAction(e.target, undefined, undefined, m => { const nt = document.getElementById('note'); if (nt) nt.textContent = m; }); if (hr && hr.msg) { const nt = document.getElementById('note'); if (nt) nt.textContent = hr.msg; } if (hr && hr.rerender) render(false); if (hr && hr.handled) return; }
  const nav = e.target.closest('[data-nav]');
  if (nav) { view = nav.dataset.nav; render(true); window.scrollTo(0, 0); }
});

app.addEventListener('change', e => {
  if (e.target.id === 'bk-file' && BK) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = BK.inspectImport(String(reader.result || ''), E);
      if (!res.ok) { backupPreview = null; backupErr = res.error; }
      else { backupErr = ''; backupPreview = res; }
      render(false);
    };
    reader.readAsText(file);
    return;
  }
  if (e.target.closest('#ck')) {
    const f = e.target;
    if (f.name === 'dt') { ck.dayType = f.value; ck.mode = null; }
    if (f.name === 'en') { ck.energy = f.value; ck.mode = null; }
    if (f.name === 'md') ck.mode = f.value;
    render(false);
    const el = app.querySelector(`#ck input[name="${f.name}"][value="${f.value}"]`);
    if (el) el.focus();
    return;
  }
  if (e.target.closest('#settings')) {
    const n = JSON.parse(JSON.stringify(st)), v = id => app.querySelector(id).value;
    const num = (id, lo, hi, d) => { const x = parseInt(v(id), 10); return isNaN(x) ? d : Math.min(hi, Math.max(lo, x)); };
    n.settings.examDate = /^\d{4}-\d\d-\d\d$/.test(v('#s-exam')) ? v('#s-exam') : '';
    n.settings.sleepStart = v('#s-ss') || n.settings.sleepStart;
    n.settings.sleepEnd = v('#s-se') || n.settings.sleepEnd;
    n.settings.reviewCap = num('#s-rc', 5, 200, n.settings.reviewCap);
    n.settings.newCap = num('#s-nc', 0, 20, n.settings.newCap);
    const id = e.target.id; set(n, false);
    const el = app.querySelector('#' + id); if (el) el.focus();
    return;
  }
  const it = curItem(); if (!it) return;
  if (it.type === 'selectN') { const n = app.querySelectorAll('input[name=o]:checked').length, c = document.getElementById('cnt'); if (c) c.textContent = n + ' of ' + it.n + ' selected'; }
  if (it.type === 'bowtie' && e.target.type === 'checkbox') { const g = app.querySelectorAll(`input[name="${e.target.name}"]:checked`); if (g.length > 2) e.target.checked = false; }
});

app.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'note') {
    const f = document.getElementById('n-front').value, b = document.getElementById('n-back').value, t = document.getElementById('n-topic').value;
    const lk = (document.getElementById('n-link') || {}).value || '';
    if (!f.trim() || !b.trim()) { document.getElementById('n-err').textContent = 'Fill in both sides.'; return; }
    let s2;
    if (editing) {
      s2 = E.editNote(st, editing, { front: f, back: b, topic: t });
      if (s2.wall && s2.wall[editing]) s2.wall[editing].link = lk.trim().slice(0, 140);
      editing = null; set(s2, false);
    } else {
      const beforeKeys = Object.keys(st.wall || {});
      s2 = E.addNote(st, { front: f, back: b, topic: t, kind: 'own' });
      const added = Object.keys(s2.wall || {}).find(k => !beforeKeys.includes(k));
      if (added && lk.trim()) s2.wall[added].link = lk.trim().slice(0, 140);
      set(s2, false);
    }
    const msg = document.getElementById('n-err'); if (msg) msg.textContent = 'Pinned to your Memory Wall.';
    return;
  }
  if (view === 'sprint' && sprintRun && !sprintRun.done) {
    const entry = sprintRun.items[sprintRun.idx], it = entry.item, fp = picks(it);
    if (!E.validPicks(it, fp)) { document.getElementById('err').textContent = E.pickError(it, Array.isArray(fp) ? fp.filter(x => x != null) : fp); return; }
    const sc = E.score(it, fp);
    const sure = !(e.submitter && e.submitter.dataset.sure === '0');
    sprintRun.answers.push({ picks: fp, score: sc, sure });
    let s2 = SP ? SP.recordConfidence(st, it.id, entry.caseId, sc.points === sc.max, sure ? 'Sure' : 'Unsure', false, E.today(st)) : st;
    sprintRun.idx++;
    if (sprintRun.idx >= sprintRun.items.length && sprintRun.train) sprintRun.done = true;
    else if (sprintRun.idx >= sprintRun.items.length) {
      sprintRun.done = true;
      const pts = sprintRun.answers.reduce((a, x) => a + x.score.points, 0);
      const max = sprintRun.answers.reduce((a, x) => a + x.score.max, 0);
      s2 = JSON.parse(JSON.stringify(s2));
      s2.sprints = s2.sprints && !Array.isArray(s2.sprints) ? s2.sprints : { history: [] };
      s2.sprints.history = (s2.sprints.history || []).concat({ day: E.today(s2), count: sprintRun.items.length, pts, max, pct: max ? Math.round(100 * pts / max) : 0 });
    }
    set(withSprint(rqNote(s2, it.id, sc, sure, false), sprintRun), false); window.scrollTo(0, 0); return;
  }
  if (view === 'rq') {
    const ri = curItem(); if (!ri) return; const rp = picks(ri);
    if (!E.validPicks(ri, rp)) { document.getElementById('err').textContent = E.pickError(ri, Array.isArray(rp) ? rp.filter(x => x != null) : rp); return; }
    const rs = E.score(ri, rp), ok = rs.points === rs.max, sure = !(e.submitter && e.submitter.dataset.sure === '0');
    rqCommit(ok, { picks: rp, score: rs, unsure: ok && !sure, sure, why: sure ? 'sure' : rs.points > 0 ? 'partial' : 'wrong' }); return;
  }
  if (view === 'file' && st.play) {
    const fi = E.fileItem(st, FILES), fp = picks(fi);
    if (!E.validPicks(fi, fp)) { document.getElementById('err').textContent = E.pickError(fi, Array.isArray(fp) ? fp.filter(x => x != null) : fp); return; }
    const sure = !(e.submitter && e.submitter.dataset.sure === '0');
    let n1 = E.fileAnswer(st, FILES, fp);
    const an = n1.play && n1.play.answers[fi.id];
    if (an && SP) { n1 = SP.recordConfidence(n1, fi.id, st.play.caseId, an.score.points === an.score.max, sure ? 'Sure' : 'Unsure', false, E.today(n1), !!fileLensUsed); if (n1.play && n1.play.answers && n1.play.answers[fi.id]) n1.play.answers[fi.id].lensUsed = !!fileLensUsed; }
    if (an) n1 = rqNote(n1, fi.id, an.score, sure, !!fileLensUsed);
    set(n1, false);
    const r = app.querySelector('.replay'); if (r) r.scrollIntoView({ block: 'nearest' });
    return;
  }
  if (view === 'review' && rvCase) {
    const ri = RV_CASES.find(c => c.id === rvCase).items[rvIdx], rp = picks(ri);
    if (!E.validPicks(ri, rp)) { document.getElementById('err').textContent = E.pickError(ri, Array.isArray(rp) ? rp.filter(x => x != null) : rp); return; }
    set(E.reviewTry(st, ri, rp), false);
    const rr = app.querySelector('.replay'); if (rr) rr.scrollIntoView({ block: 'nearest' });
    return;
  }
  const it = item(st.shift.rounds[st.shift.r]), p = picks(it);
  if (!E.validPicks(it, p)) { document.getElementById('err').textContent = E.pickError(it, Array.isArray(p) ? p.filter(x => x != null) : p); return; }
  lensOpen = false; set(E.answer(st, C, p), false);
  const r = app.querySelector('.replay'); if (r) r.scrollIntoView({ block: 'nearest' });
});

/* ---------- R46.0: Your nurse, training the weakest step, level and rank (logic in nurse.js) ---------- */
const NR = window.NURSE;
let levelUp = null;     // { from, to, k, frame }: a new peak level reached by a frame up, not yet shown
const NR_ITEMS = (() => {   // every case question on the ladder, in content order, with its step and case
  const out = [];
  (window.CASES || []).forEach(cs => (cs.items || []).forEach(it => { if (RD_CTX && RD_CTX.area['i:' + it.id] && it.cjmm) out.push({ id: it.id, caseId: cs.id, cjmm: it.cjmm }); }));
  return out;
})();
function nrStats() { return NR.stats(st, NR_ITEMS, RD, RD_CTX, E.today(st)); }
function nrPct(v) { return v === null ? '–' : v + '%'; }

// Six-sided chart: Right now (teal, outer) and Held (amber, inner). A step under 3 answers sits at the centre
// and is labelled with a dash. All text stays inside the 400 × 290 box at any width (checked by the tests).
function nrRadar(rows, weak) {
  const cx = 200, cy = 142, R = 84, pt = (i, v) => { const a = (-90 + i * 60) * Math.PI / 180; return [cx + R * v / 100 * Math.cos(a), cy + R * v / 100 * Math.sin(a)]; };
  const poly = vals => vals.map((v, i) => pt(i, v).map(x => x.toFixed(1)).join(',')).join(' ');
  const grid = [25, 50, 75, 100].map(v => `<polygon points="${poly([v, v, v, v, v, v])}" class="nr-grid"/>`).join('')
    + rows.map((r, i) => { const [x, y] = pt(i, 100); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="nr-grid"/>`; }).join('');
  const any = rows.some(r => r.ok);
  const shapes = any ? `<polygon points="${poly(rows.map(r => r.ok ? r.nowPct : 0))}" class="nr-now"/><polygon points="${poly(rows.map(r => r.ok ? r.heldPct : 0))}" class="nr-held"/>` : '';
  const pos = [[200, 26, 'middle'], [296, 82, 'start'], [296, 210, 'start'], [200, 262, 'middle'], [104, 210, 'end'], [104, 82, 'end']];
  const labels = rows.map((r, i) => { const [x, y, a] = pos[i], w = weak && weak.name === r.name;
    return `<text x="${x}" y="${y}" text-anchor="${a}" class="nr-lbl${w ? ' w' : ''}">${esc(r.short)}</text><text x="${x}" y="${y + 15}" text-anchor="${a}" class="nr-val">${r.ok ? r.nowPct + '% · ' + r.heldPct + '% Held' : '–'}</text>`; }).join('');
  const aria = 'Judgement stats. ' + rows.map(r => r.ok ? `${r.name}: ${r.nowPct}% right now, ${r.heldPct}% Held, from ${r.n} questions` : `${r.name}: not enough answers yet, ${r.n} of 3`).join('. ') + '.';
  return `<svg class="nr-radar" viewBox="0 0 400 290" role="img" aria-label="${esc(aria)}">${grid}${shapes}${labels}</svg>`;
}

function nrView() {
  if (!NR || !RD) return '<h1>Your nurse</h1><p class="muted">Not available in this browser.</p>';
  const p = NR.profile(st, RD, RD_CTX), rows = nrStats(), weak = NR.weakest(rows), wk = RD.week(st, E.today(st));
  const ups = wk.r + wk.h, last = ((st.sprints && st.sprints.history) || []).slice(-1)[0];
  const hooks = PK && st.pocket && st.pocket.hooks ? Object.keys(st.pocket.hooks).length : 0;
  const ranks = NR.RANKS.map((r, i) => `<li class="${i === p.rank ? 'on' : i < p.rank ? 'past' : ''}"${i === p.rank ? ' aria-current="step"' : ''}><i></i><span>${esc(r.name)}</span><span>L${r.level}</span></li>`).join('');
  const oldNote = rows.some(r => r.oldPct !== null) ? 'Weakest: the lowest of right now and Held (Held counts only questions you first answered a week or more ago).' : 'Weakest, for now: lowest right now. Held joins in once a step has 3 questions a week or more old.';
  const tr = sprintRun && !sprintRun.done && sprintRun.train ? sprintRun : null;
  const statRows = rows.map(r => `<div class="nr-row nr-card${weak && weak.name === r.name ? ' weak' : ''}">
      <div class="nr-row-top"><b>${esc(r.name)}${weak && weak.name === r.name ? ' <span class="nr-tag">weakest</span>' : ''}</b><span>${r.ok ? `<b>${r.nowPct}%</b> right now · <b class="nr-heldtxt">${r.heldPct}%</b> Held` : `– · ${r.n} answered, needs 3`}</span></div>
      <div class="nr-bar" aria-hidden="true">${r.ok ? `<i class="now" style="width:${r.nowPct}%"></i><i class="held" style="width:${r.heldPct}%"></i>` : ''}</div>
      <div class="nr-row-n">${r.ok ? `from ${r.n} case question${r.n === 1 ? '' : 's'}` : `answer ${3 - r.n} more without help to show this stat`}</div></div>`).join('');
  const nrSty = nrStyleOpen ? `<div class="nr-cust" role="region" aria-label="Badge style">
      <p class="nr-cust-lbl">Badge colour</p><div class="nr-sw-row" role="group" aria-label="Badge colour">${NR.TINTS.map(t => `<button type="button" class="nr-sw${p.tint === t.id ? ' on' : ''}" data-act="nr-tint" data-v="${t.id}" aria-pressed="${p.tint === t.id}"><i style="background:${t.swatch}"></i><span>${esc(t.name)}</span></button>`).join('')}</div>
      <p class="nr-cust-lbl">Emblem pin</p><div class="nr-sw-row" role="group" aria-label="Emblem pin">${NR.PINS.map(x => `<button type="button" class="nr-pinbtn${p.pin === x.id ? ' on' : ''}" data-act="nr-pin" data-v="${x.id}" aria-pressed="${p.pin === x.id}">${esc(x.name)}</button>`).join('')}</div>
      <label class="nr-cust-lbl" for="nr-title">Nameplate (optional, up to ${NR.TITLE_MAX} characters)</label>
      <div class="nr-title-row"><input id="nr-title" class="nr-title-in" type="text" maxlength="${NR.TITLE_MAX}" autocomplete="off" placeholder="E · Night shift" value="${esc(p.title)}"><button type="button" class="nr-title-btn" data-act="nr-title">Save</button></div>
      <p class="nr-cust-note">Looks only: colour, pin and nameplate never change points, levels or ranks.</p></div>` : '';
  return `<div class="nr-head-row"><h1>Your nurse</h1><button type="button" class="alt nr-cust-tog" data-act="nr-style" aria-expanded="${nrStyleOpen}">${nrStyleOpen ? 'Done' : 'Badge style'}</button></div>
  ${tr ? `<section class="panel nr-resume" aria-labelledby="nrrs"><h2 id="nrrs">Training in progress</h2>
    <p class="small" style="margin:0 0 10px">${esc(tr.train.step)} · question ${tr.idx + 1} of ${tr.items.length}. Your answers so far are saved.</p>
    <div class="row" style="gap:10px"><button type="button" data-act="sp-resume">Resume training</button><button type="button" class="alt" data-act="nr-discard">Discard it</button></div></section>` : ''}
  <section class="nr-hero nr-tint-${p.tint}" aria-labelledby="nrlv">
    <div class="nr-hero-id">${NR.badge(p.rank, `Ward nurse badge: ${p.rankName}, stage ${p.rank + 1} of 5`, { pin: p.pin, tint: p.tint })}<div class="nr-hero-main">
    <p class="nr-eye">${esc(p.rankName)} · stage ${p.rank + 1} of 5${p.title ? ` · <span class="nr-plate">${esc(p.title)}</span>` : ''}</p>
    <div class="nr-hero-top"><p class="nr-lv" id="nrlv">Level ${p.level}</p>
      <div class="nr-pts"><span>${p.rare} Rare · ${p.holo} Holo</span><b>${p.points} point${p.points === 1 ? '' : 's'}</b></div></div></div></div>
    <div class="nr-next"><span>${p.level >= NR.TOP ? 'Top level' : `${p.toNext} more point${p.toNext === 1 ? '' : 's'} to Level ${p.level + 1}`}</span>${ups ? `<span class="nr-wk">${ups} frame${ups === 1 ? '' : 's'} up this week</span>` : ''}</div>
    <div class="nr-pbar" role="progressbar" aria-label="Progress to the next level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p.pct}"><i style="width:${p.pct}%"></i></div>
    ${p.behind ? `<p class="nr-behind">${p.behind} point${p.behind === 1 ? '' : 's'} slipped back after misses. Your level stays; win ${p.behind === 1 ? 'it' : 'them'} back in review.</p>` : ''}
    <ol class="nr-ranks" aria-label="Ranks">${ranks}</ol>
    ${nrSty}
    <p class="nr-foot">Points come only from frames: 1 for each card or case question at Rare, 2 at Holo; 10 points a level. A level, once reached, stays.</p>
  </section>
  <section class="panel rd-panel" aria-labelledby="nrjs">
    <h2 id="nrjs">Judgement stats</h2>
    <p class="small muted" style="margin:0 0 6px">The six steps of clinical judgement, from case questions you answered without help. <b>Right now</b>: the last answer was right. <b class="nr-heldtxt">Held</b>: now Rare or Holo.</p>
    <div class="nr-radar-wrap">${nrRadar(rows, weak)}</div>
    <p class="nr-legend" aria-hidden="true"><span><i class="now"></i>Right now</span><span><i class="held"></i>Held</span></p>
    <div class="nr-cards">${statRows}</div>
    ${tr ? `<button type="button" class="nr-train" data-act="sp-resume">Resume ${esc(tr.train.step)} training</button>`
      : weak ? `<button type="button" class="nr-train" data-act="nr-train" data-step="${esc(weak.name)}">Train ${esc(weak.name)} · 5 questions</button>
      <p class="small muted" style="margin:6px 0 0">${oldNote} Training gives 4 questions from this step and 1 from another, so you still have to read what each one asks.</p>`
      : `<p class="small muted" style="margin:10px 0 0">Answer 3 case questions in a step without help to see its stat and train it.</p>`}
  </section>
  <section class="panel rd-panel">
    <div class="nr-split"><div><h2 class="nr-clip-h" style="margin:0 0 4px">${NR.clipboard()}<span>Charge nurse check</span></h2><p class="small muted" style="margin:0">${last ? `Last check ${esc(rdDay(last.day))}: <b>${last.pct}%</b>` : 'The end-of-shift check: 10 or 15 questions from all 8 areas, no hints, results at the end.'}</p></div>
    <button type="button" class="alt" data-nav="exam">Start a check</button></div>
  </section>
  <button type="button" class="nr-link" data-nav="hooks"><span><b>Your hooks</b><br><span class="small muted">${hooks} hook${hooks === 1 ? '' : 's'}</span></span><span aria-hidden="true">›</span></button>
  <p class="small muted" style="margin-top:12px">Ranks borrow the names of Benner’s novice-to-expert stages as a picture of your practice in this app. They are not a prediction of passing the NCLEX.</p>`;
}

function nrTrainStart(step) {
  if (!NR || !RD || !NR.STEPS.includes(step)) return;
  if (sprintRun && !sprintRun.done && !sprintRun.train) { view = 'exam'; render(true); note.textContent = 'Finish or discard your charge nurse check first.'; return; }
  if (sprintRun && !sprintRun.done && sprintRun.train) { view = 'sprint'; render(true); window.scrollTo(0, 0); return; }   // resume, never restart
  const t = E.today(st), rows = nrStats(), row = rows.find(r => r.name === step);
  const due = RQ ? RQ.due(st, t, k => k.indexOf('item:') === 0).map(k => k.slice(5)) : [];
  const checks = RD.checks(st, t, RD_CTX, rdSkip()).filter(c => c.k.charAt(0) === 'i').map(c => c.k.slice(2));
  const set5 = NR.trainSet(st, step, NR_ITEMS, RD, RD_CTX, due, checks, t);
  if (!set5) return;
  const items = set5.items.map(x => sprintEntry({ itemId: x.id, caseId: x.caseId, cn: RD_CTX.area['i:' + x.id] })).filter(Boolean);
  if (items.length !== set5.items.length) return;
  sprintRun = { items, idx: 0, answers: [], done: false, train: { step, mixed: set5.mixed, mix: set5.items.map(x => x.mixed), before: { n: row.n, now: row.nowPct, held: row.heldPct } } };
  view = 'sprint'; set(withSprint(st, sprintRun)); window.scrollTo(0, 0);
}

function nrTrainDone() {
  const t = sprintRun.train, row = nrStats().find(r => r.name === t.step);
  const right = sprintRun.answers.filter(a => a.score.points === a.score.max).length, miss = sprintRun.items.length - right;
  const list = sprintRun.items.map((e, i) => { const a = sprintRun.answers[i], ok = a && a.score.points === a.score.max;
    return `<li><details class="nr-q"><summary><span class="nr-mk ${ok ? 'ok' : 'no'}" role="img" aria-label="${ok ? 'right' : 'missed'}">${ok ? '✓' : '✗'}</span><span class="nr-q-t"><b>${esc(e.caseTitle)}</b>${t.mix[i] ? ` <span class="nr-tag mix">mixed in · ${esc(e.item.cjmm)}</span>` : ''}<br><span class="small muted">${esc(e.item.stem)}</span></span></summary>
      <div class="nr-q-why"><p class="small">${esc(e.item.why)}</p>${ok ? '' : RQ_BACK}${qaFoot('item', e.item.id)}</div></details></li>`; }).join('');
  return `<p class="rd-eyebrow">Training · ${esc(t.step)}</p>
  <h1 style="margin:2px 0 10px">${right} of ${sprintRun.items.length} right without help</h1>
  <section class="panel rd-panel">
    <div class="nr-row-top"><b>${esc(t.step)}</b><span class="small">${row.n} answered now</span></div>
    <p class="nr-move"><b>${nrPct(t.before.now)} → ${nrPct(row.nowPct)}</b> <span class="small muted">right now</span></p>
    <p class="small" style="margin:0">Held is ${nrPct(row.heldPct)}. It climbs only when these come back after a gap of a week and you still know them.</p>
  </section>
  <section class="panel rd-panel"><h2>The ${sprintRun.items.length} questions</h2><p class="small muted" style="margin:-4px 0 6px">Open one to see why.</p><ul class="nr-qlist">${list}</ul>
    <p class="small muted" style="margin:8px 0 0">${miss ? `${miss === 1 ? 'The one you missed comes' : 'The ' + miss + ' you missed come'} back in review tomorrow. ` : ''}${t.mixed ? `The mixed-in question counts for ${esc(t.mixed)}.` : ''}</p></section>
  <div class="row" style="margin-top:14px;gap:10px"><button type="button" data-act="sp-exit">Back to Your nurse</button><button type="button" class="alt" data-act="nr-train" data-step="${esc(t.step)}">5 more</button></div>`;
}

function nrReportView() {
  const rows = sprintRun.items.map((e, i) => { const a = sprintRun.answers[i]; return { cjmm: e.item.cjmm, cn: e.cn, points: a.score.points, max: a.score.max }; });
  const area = c => { const r = SP && SP.BLUEPRINT_2026.find(b => b.code === c); return r ? r.name : c; };
  const r = NR.report(rows, area, SP ? SP.BLUEPRINT_2026.map(b => b.code) : []);
  const li = (x, w) => `<li${w ? ' class="weak"' : ''}><span>${esc(x.name)}</span><b>${x.right} of ${x.n}</b></li>`;
  return `<p class="rd-eyebrow">Charge nurse’s report · ${r.n} questions</p>
  <h1 style="margin:2px 0 6px">${r.right} of ${r.n} calls right</h1>
  <p class="small muted" style="margin:0 0 12px">${r.pct}% of points (${r.pts} of ${r.max}, with partial credit). A practice score, never a pass prediction.</p>
  <section class="nr-note" aria-labelledby="nrcn"><div class="nr-note-top">${NR.clipboard()}<p class="nr-note-eye" id="nrcn">Charge nurse’s handoff note</p></div><p class="nr-note-line">${esc(r.line)}</p><p class="nr-note-sub">Written from your results, the same way every time.</p></section>
  <section class="panel rd-panel"><h2>By judgement step</h2><ul class="nr-list">${r.byStep.map(x => li(x, r.weak && r.weak.name === x.name)).join('')}</ul>
    ${r.weak ? `<button type="button" class="nr-train" data-act="nr-train" data-step="${esc(r.weak.name)}">Train ${esc(r.weak.name)} · 5 questions</button>` : ''}</section>
  <section class="panel rd-panel"><h2>By exam area</h2><ul class="nr-list">${r.byArea.map(x => li(x, false)).join('')}</ul></section>
  <h2>Review each answer</h2>
  ${sprintRun.items.map((e, i) => { const a = sprintRun.answers[i], full = a && a.score.points === a.score.max;
    return `<details class="bpage"><summary>${full ? '✓' : '✗'} Q${i + 1} · ${esc(e.caseTitle)} (${a ? a.score.points + '/' + a.score.max : '—'})</summary><p class="small"><b>${esc(e.item.stem)}</b></p><p class="small">${esc(e.item.why)}</p>${full ? '' : RQ_BACK}${qaFoot('item', e.item.id)}</details>`; }).join('')}
  <div class="row" style="margin-top:14px;gap:10px"><button type="button" data-act="sp-exit">Done</button><button type="button" class="alt" data-act="sp-start" data-n="${r.n}">New ${r.n}-question check</button></div>`;
}

function nrLevelSheet() {
  const u = levelUp, p = NR.profile(st, RD, RD_CTX), nm = rdName(u.k), cs = nm.card ? null : RQ_ITEMS[u.k.slice(2)];
  const what = nm.card ? `<b>${esc(nm.title)}</b>` : `A question in <b>${esc(cs ? cs.title : 'a case')}</b>`;
  const why = u.frame === 4 ? (nm.card ? `${what} reached Holo: you still knew it three weeks on, and a linked case question was right.` : `${what} reached Holo: you still knew it three weeks on.`) : `${what} reached Rare: you still knew it a week later.`;
  const rankUp = NR.rankOf(u.to) > NR.rankOf(u.from);
  return `<div class="rd-sheet" role="dialog" aria-modal="true" aria-labelledby="nrh"><div class="rd-sheet-in">
    <div class="nr-sheet-id">${NR.badge(NR.rankOf(u.to), `Ward nurse badge: ${NR.RANKS[NR.rankOf(u.to)].name}`, (n => ({ pin: n.pin, tint: n.tint }))(NR.clean(st.nurse)))}<div>
    <p class="rd-eyebrow">${rankUp ? 'New rank · ' : 'Level up · '}${esc(NR.RANKS[NR.rankOf(u.to)].name)}</p>
    <h2 id="nrh" tabindex="-1" class="nr-sheet-h">Level ${u.from} → ${u.to}</h2></div></div>
    <p class="small" style="margin:0 0 10px">${why} ${p.points} points in all.</p>
    <div class="nr-sheet-box"><div class="nr-next"><span>Level ${p.level}</span><span>${p.level >= NR.TOP ? 'Top level' : `${p.toNext} point${p.toNext === 1 ? '' : 's'} to Level ${p.level + 1}`}</span></div>
      <div class="nr-pbar light" aria-hidden="true"><i style="width:${p.pct}%"></i></div>
      ${p.nextRank ? `<p class="small muted" style="margin:6px 0 0">${p.levelsToRank} level${p.levelsToRank === 1 ? '' : 's'} to <b>${esc(p.nextRank.name)}</b> (Level ${p.nextRank.level}).</p>` : ''}</div>
    <p class="small" style="margin:10px 0 0">Points come only from frames. If a card slips back after a miss, its point goes with it until you win it back, but your level stays.</p>
    <div class="row" style="gap:10px;margin-top:12px"><button type="button" data-act="nr-close">Keep going</button><button type="button" class="alt" data-act="nr-open">Your nurse</button></div>
  </div></div>`;
}

function nrClick(el) {
  const a = el.dataset.act;
  if (a === 'nr-train') { nrTrainStart(el.dataset.step); return true; }
  if (a === 'nr-close') { levelUp = null; render(false); return true; }
  if (a === 'nr-discard') { sprintRun = null; set(withSprint(st, null)); return true; }
  if (a === 'nr-open') { levelUp = null; view = 'nurse'; render(true); window.scrollTo(0, 0); return true; }
  // R46.1 badge style: looks only (colour, pin, nameplate).
  if (a === 'nr-style') { nrStyleOpen = !nrStyleOpen; render(false); const b = app.querySelector('[data-act="nr-style"]'); if (b) b.focus(); return true; }
  if (a === 'nr-tint' || a === 'nr-pin') { set(NR.setPrefs(st, a === 'nr-tint' ? { tint: el.dataset.v } : { pin: el.dataset.v }), false); const b = app.querySelector(`[data-act="${a}"][data-v="${el.dataset.v}"]`); if (b) b.focus(); return true; }
  if (a === 'nr-title') { const i = app.querySelector('#nr-title'); set(NR.setPrefs(st, { title: i ? i.value : '' }), false); const b = app.querySelector('[data-act="nr-title"]'); if (b) b.focus(); return true; }
  return false;
}

// ---------- R46.1 Field Guide: 13 kingdoms, condition and twin cards, the twin drill, shift events ----------
// Everything here reads frames; nothing here writes them. The drill keeps only a best score (st.guide).
const GD = window.GUIDE;
let gdK = 'glands', gdC = 'dka', gdP = 'dka-hhs', gdDrill = null, nrStyleOpen = false;
function gdRows() { return GD.summary(HY_V054.HY_CARDS, id => rdStep('c:' + id)); }
function gdOk() { return !!(GD && RD && RD_CTX && window.HY_V054); }
function gdIndex() {
  if (!gdOk()) return '<h1>Field Guide</h1><p class="muted">Not available in this browser.</p>';
  const rows = gdRows(), held = rows.reduce((a, r) => a + r.held, 0), total = rows.reduce((a, r) => a + r.n, 0);
  const list = rows.map(r => `<button type="button" class="gd-row${r.pairs.length ? ' has' : ''}" style="--kc:${r.k.col}" data-act="gd-king" data-v="${r.k.id}">${GD.emblem(r)}
    <span class="gd-row-main"><span class="gd-row-top"><b>${esc(r.k.name)}</b><span class="gd-row-n">${r.held} of ${r.n} Held</span></span>
    <span class="gd-row-sub">${r.pairs.length ? `<b>${r.pairs.length * 2} conditions</b>` : 'Conditions coming'} · ${r.lit} of 4 places lit</span></span><span class="gd-chev" aria-hidden="true">›</span></button>`).join('');
  return `<h1>Field Guide</h1>
  <p class="small muted" style="margin:-4px 0 10px">Your ${total} cards in 13 kingdoms, by body system. A kingdom lights up only as its cards reach Rare and Holo. 12 conditions so far, as 6 twin pairs, all drafts until signed off.</p>
  <div class="gd-chips"><span class="gd-chip on">${held} of ${total} cards Held</span><span class="gd-chip">6 twin pairs</span></div>
  <div class="gd-list">${list}</div>
  <p class="small muted" style="margin:12px 0 0">The ward’s 8 beds are still how the exam weighs these; the kingdoms are how you study them. Both fill from the same frames.</p>`;
}
function gdStarLine(x, held, holo) {
  if (x.stars === 0) return `Lights up at ${x.need} Held card${x.need === 1 ? '' : 's'} (you have ${held})`;
  if (x.stars === 1) return `Second star at ${Math.ceil(x.need / 2)} Holo (you have ${holo})`;
  if (x.stars === 2) return `Third star at ${x.need} Holo (you have ${holo})`;
  return 'All three stars lit';
}
function gdKingdom() {
  if (!gdOk()) return gdIndex();
  const rows = gdRows(), r = rows.find(x => x.k.id === gdK) || rows[0];
  const places = r.structures.map(x => `<li class="gd-st"><span class="gd-st-t"><b>${esc(x.name)}</b><span class="small muted">${gdStarLine(x, r.held, r.holo)}</span></span><span class="gd-stars" role="img" aria-label="${x.stars} of 3 stars">${'★'.repeat(x.stars)}<span class="gd-off">${'☆'.repeat(3 - x.stars)}</span></span></li>`).join('');
  const conds = r.pairs.map(p => [p.a, p.b].map(id => { const c = GD.CONDITIONS[id], tw = GD.CONDITIONS[id === p.a ? p.b : p.a];
    return `<button type="button" class="gd-cond" data-act="gd-cond" data-v="${id}"><span><b>${esc(c.name)}</b><br><span class="small muted">Twin: ${esc(tw.short)} · from ${esc(p.card)}</span></span>${rdChip(rdStep('c:' + p.card))}</button>`; }).join('')).join('');
  const cards = r.cards.map(c => `<li class="gd-card"><span><span class="muted">${esc(c.id.slice(3))}</span> · ${esc(c.title)}</span>${rdChip(rdStep('c:' + c.id))}</li>`).join('');
  return `<button type="button" class="link gd-back" data-nav="guide">‹ Field Guide</button>
  <p class="rd-eyebrow">Kingdom</p><h1 style="margin:2px 0 4px">${esc(r.k.name)}</h1>
  <p class="small muted" style="margin:0 0 10px">${r.held} of ${r.n} cards Held · ${r.holo} Holo · ${r.lit} of 4 places lit</p>
  ${GD.scene(r)}
  <section class="panel rd-panel" aria-labelledby="gdpl"><h2 id="gdpl">Places</h2><p class="small muted" style="margin:-4px 0 6px">Each place lights up only from your frames: the first star from Held cards, more stars from Holo. Nothing to buy and nothing to wait for.</p><ul class="gd-sts">${places}</ul></section>
  <section class="panel rd-panel" aria-labelledby="gdco"><h2 id="gdco">Conditions</h2>${r.pairs.length ? `<div class="gd-conds">${conds}</div><p class="small muted" style="margin:8px 0 0">Drafts until E signs them off. The frame shown is the card’s own.</p>` : '<p class="small muted" style="margin:0">None in this kingdom yet.</p>'}</section>
  <section class="panel rd-panel" aria-labelledby="gdca"><h2 id="gdca">Cards in this kingdom</h2><ul class="gd-cards">${cards}</ul></section>`;
}
function gdSrc(keys) { return `<p class="gd-src">Source: ${keys.map(s => esc(GD.SRC[s])).join('; ')}</p>`; }
function gdCond() {
  if (!gdOk() || !GD.CONDITIONS[gdC]) return gdIndex();
  const c = GD.CONDITIONS[gdC], p = GD.pair(c.pair), k = GD.kingdom(p.kingdom), tw = GD.CONDITIONS[p.a === gdC ? p.b : p.a];
  const secs = GD.SECTIONS.map(([key, title], i) => `<section class="panel rd-panel gd-sec${key === 'trap' ? ' trap' : ''}"><h2>${i + 1} · ${key === 'apart' ? 'Apart from its twin, ' + esc(tw.short) : title}</h2><p>${esc(c[key][0])}</p>${gdSrc(c[key][1])}</section>`).join('');
  return `<button type="button" class="link gd-back" data-act="gd-king" data-v="${k.id}">‹ ${esc(k.name)}</button>
  <div class="gd-chips"><span class="gd-draft">Draft · needs E’s sign-off</span>${rdChip(rdStep('c:' + c.card))}</div>
  <h1 style="margin:6px 0 2px">${esc(c.name)}</h1><p class="small muted" style="margin:0 0 12px">${esc(k.name)} · Twin: ${esc(tw.short)} · Card ${esc(c.card)}</p>
  ${secs}
  ${c.breaks ? `<section class="panel rd-panel gd-sec"><h2>Where the picture breaks</h2><p>${esc(c.breaks[0])}</p>${gdSrc(c.breaks[1])}</section>` : ''}
  <div class="row" style="gap:10px;margin-top:12px"><button type="button" data-act="gd-twin" data-v="${p.id}">Compare with ${esc(tw.short)}</button><button type="button" class="alt" data-nav="hyfeed">Open the cards</button></div>
  <p class="small muted" style="margin:10px 0 0">Built from card ${esc(c.card)} and the sources on each section. A draft until E signs it off. The frame is the card’s own: nothing here adds points.</p>`;
}
function gdDrillView(p, A, B) {
  const d = gdDrill, n = p.cues.length, best = (GD.clean(st.guide).twins[p.id] || {}).best;
  if (d.done) return `<p class="nr-move" style="margin:0"><b>${d.score} of ${n}</b> <span class="small muted">told apart</span></p>
    <p class="small" style="margin:6px 0 0">${best !== undefined ? `Best so far: ${best} of ${n}. ` : ''}Practice only: this drill never changes frames or levels.</p>
    <div class="row" style="gap:10px;margin-top:10px"><button type="button" data-act="gd-drill">Again</button><button type="button" class="alt" data-act="gd-drill-close">Done</button></div>`;
  const cue = p.cues[d.i], opts = [['a', A.short], ['b', B.short], ['both', 'Both']];
  return `<p class="small muted" style="margin:0 0 6px">Cue ${d.i + 1} of ${n} · Which one does it fit?</p>
    <p class="gd-cue">${esc(cue.q)}</p>
    <div class="gd-opts" role="group" aria-label="Your answer">${opts.map(([v, l]) => `<button type="button" class="gd-opt${d.pick === null ? '' : v === cue.ans ? ' ok' : d.pick === v ? ' no' : ''}" data-act="gd-ans" data-v="${v}"${d.pick === null ? '' : ' disabled'}>${esc(l)}</button>`).join('')}</div>
    ${d.pick !== null ? `<p class="gd-fb ${d.pick === cue.ans ? 'ok' : 'no'}" role="status"><b>${d.pick === cue.ans ? 'Right.' : `Not this time: ${cue.ans === 'both' ? 'both' : esc(cue.ans === 'a' ? A.short : B.short)}.`}</b> ${esc(cue.why)}</p>
    <button type="button" data-act="gd-next" style="margin-top:8px">${d.i + 1 < n ? 'Next cue' : 'See how you did'}</button>` : ''}`;
}
function gdTwin() {
  if (!gdOk() || !GD.pair(gdP)) return gdIndex();
  const p = GD.pair(gdP), A = GD.CONDITIONS[p.a], B = GD.CONDITIONS[p.b], k = GD.kingdom(p.kingdom), rec = GD.clean(st.guide).twins[p.id];
  const rows = p.rows.map(r => `<div class="gd-tr"><b>${esc(r[0])}</b><span>${esc(r[1])}</span><span>${esc(r[2])}</span></div>`).join('');
  const drilling = gdDrill && gdDrill.id === p.id;
  return `<button type="button" class="link gd-back" data-act="gd-king" data-v="${k.id}">‹ ${esc(k.name)}</button>
  <div class="gd-chips"><span class="gd-draft">Draft · needs E’s sign-off</span></div>
  <h1 style="margin:6px 0 10px">${esc(A.short)} and ${esc(B.short)}, side by side</h1>
  <section class="gd-tell"><b>The tell-apart:</b> ${esc(p.tell)}</section>
  <section class="panel rd-panel"><h2>Side by side</h2><div class="gd-tr gd-th"><span></span><span>${esc(A.short)}</span><span>${esc(B.short)}</span></div>${rows}${gdSrc(p.rowSrc)}</section>
  <section class="panel rd-panel"><h2>Same first steps</h2><p>${esc(p.same[0])}</p>${gdSrc(p.same[1])}</section>
  <section class="panel rd-panel" aria-labelledby="gddr"><h2 id="gddr">Tell them apart</h2>
    ${drilling ? gdDrillView(p, A, B) : `<p class="small muted" style="margin:-4px 0 8px">${p.cues.length} cues, one at a time: ${esc(A.short)}, ${esc(B.short)} or both. ${rec ? `Best so far: ${rec.best} of ${p.cues.length}.` : ''} Practice only: it never changes frames or levels.</p>
    <button type="button" data-act="gd-drill">Tell them apart · ${p.cues.length} cues</button>`}</section>
  <div class="row" style="gap:10px;margin-top:12px"><button type="button" class="alt" data-act="gd-cond" data-v="${p.a}">${esc(A.short)} card</button><button type="button" class="alt" data-act="gd-cond" data-v="${p.b}">${esc(B.short)} card</button></div>`;
}
// Intent line: part of the case, like the stem, so answers still count as given without help.
function gdIntent(it) {
  const t = GD && it ? GD.intent(it.id) : '';
  return t ? `<section class="gd-intent"><p class="gd-intent-eye">If nothing changes</p><p style="margin:0">${esc(t)}</p></section>` : '';
}
// Today's shift event: one Safety & Leadership case question a day (due reviews first, then spaced checks, then new).
function gdShiftCands() {
  const t = E.today(st), ok = id => { const a = RD_CTX.area['i:' + id]; return (a === 'CN-MOC' || a === 'CN-SIPC') && RQ_ITEMS[id] && !(window.RELEASE && RELEASE.withdrawn && RELEASE.withdrawn('items', id)); };
  const due = RQ.due(st, t, k => k.indexOf('item:') === 0).map(k => k.slice(5)).filter(ok);
  const checks = RD.checks(st, t, RD_CTX, rdSkip()).filter(c => c.k.charAt(0) === 'i').map(c => c.k.slice(2)).filter(ok);
  const fresh = NR_ITEMS.map(x => x.id).filter(id => ok(id) && !RD.rec(st, 'i:' + id));
  return [...new Set(due.concat(checks, fresh))];
}
function gdShiftCard() {   // shown in place of Today's ward strip when the board has nothing waiting; same height
  if (!gdOk() || !RQ) return '';
  // rc2 (Gemini F3): an event started today is dropped if its question has since been withdrawn or removed.
  const gone = id => !RQ_ITEMS[id] || !!(window.RELEASE && RELEASE.withdrawn && RELEASE.withdrawn('items', id));
  const t = E.today(st), pk = GD.shiftPick(st, gdShiftCands(), t, gone); if (!pk) return '';
  const cs = RQ_ITEMS[pk.k], it = cs && cs.items.find(x => x.id === pk.k); if (!it) return '';
  const rec = RD.rec(st, 'i:' + pk.k), time = ((cs.timeline || [])[0] || {}).t || '';
  if (pk.started && rec && rec.l === t) return '';   // done for today: the board strip comes back
  return `<section class="ward-strip gd-shift" aria-labelledby="wsh"><span class="gd-shift-ico" aria-hidden="true"><svg viewBox="0 0 40 44" width="30" height="33"><rect x="5" y="7" width="30" height="33" rx="6" fill="#7D490C"/><rect x="13" y="3" width="14" height="7" rx="3" fill="#F0B04A"/><path d="M12 18h16M12 24h16M12 30h10" stroke="#FFF7E8" stroke-width="2.2" stroke-linecap="round"/></svg></span>
    <div class="ws-copy"><p class="gd-shift-eye">Shift event${/^\d{4}$/.test(time) ? ' · ' + esc(time) : ''} · Safety &amp; Leadership</p><h2 id="wsh">${esc(cs.title)}</h2></div>
    <button type="button" data-act="gd-shift" data-v="${esc(pk.k)}" aria-label="Take the shift event: ${esc(cs.title)}, 1 question">${pk.started ? 'Back to it' : 'Take it'}</button></section>`;
}
function gdClick(el) {
  const a = el.dataset.act, v = el.dataset.v;
  if (a === 'gd-king' && GD.kingdom(v)) { gdK = v; gdDrill = null; view = 'kingdom'; render(true); window.scrollTo(0, 0); return true; }
  if (a === 'gd-cond' && GD.CONDITIONS[v]) { gdC = v; gdDrill = null; view = 'cond'; render(true); window.scrollTo(0, 0); return true; }
  if (a === 'gd-twin' && GD.pair(v)) { gdP = v; gdDrill = null; view = 'twin'; render(true); window.scrollTo(0, 0); return true; }
  // rc2 (Gemini F1): every drill step puts keyboard focus on the next thing to press, not on the page.
  const fx = sel => { const b = app.querySelector(sel); if (b) b.focus(); };
  if (a === 'gd-drill') { gdDrill = { id: gdP, i: 0, pick: null, score: 0, done: false }; render(false); const h = document.getElementById('gddr'); if (h) h.scrollIntoView({ block: 'start' }); fx('[data-act="gd-ans"]'); return true; }
  if (a === 'gd-drill-close') { gdDrill = null; render(false); fx('[data-act="gd-drill"]'); return true; }
  if (a === 'gd-ans' && gdDrill && gdDrill.pick === null && !gdDrill.done) {
    const p = GD.pair(gdDrill.id); gdDrill.pick = v; if (p && v === p.cues[gdDrill.i].ans) gdDrill.score++; render(false); fx('[data-act="gd-next"]'); return true;
  }
  if (a === 'gd-next' && gdDrill && gdDrill.pick !== null) {
    const p = GD.pair(gdDrill.id);
    if (gdDrill.i + 1 < p.cues.length) { gdDrill.i++; gdDrill.pick = null; render(false); fx('[data-act="gd-ans"]'); return true; }
    gdDrill.done = true; set(GD.recordDrill(st, p.id, gdDrill.score, E.today(st)), false); fx('[data-act="gd-drill"]'); return true;
  }
  if (a === 'gd-shift' && RQ_ITEMS[v]) {
    const t = E.today(st); st = GD.startShift(st, v, t); if (ls) E.save(ls, st);
    rq = { list: [{ k: 'item:' + v, retry: false }], i: 0, log: [], shift: true }; rqFresh(); view = 'rq'; render(true); window.scrollTo(0, 0); return true;
  }
  return false;
}

window.claude?.hot?.ready ? window.claude.hot.ready(() => boot(window.claude?.hot?.data)) : boot(null);
})();

if (window.HY_V054) HY_V054.applyTheme();
document.addEventListener('input', function (e) {
  var hk = e.target && e.target.classList && e.target.classList.contains('hk-text') ? e.target : null;
  if (hk) { var box = hk.closest('section') || hk.parentNode, c = box && box.querySelector('.hk-count'); if (c) c.textContent = hk.value.length + ' / ' + hk.maxLength; hk.removeAttribute('aria-invalid'); return; }
  var inp = e.target && e.target.closest && e.target.closest('[data-hy-picker-search]');
  if (!inp) return;
  var drawer = inp.closest('.hy-picker-drawer');
  if (!drawer) return;
  var q = (inp.value || '').trim().toLowerCase();
  var btns = drawer.querySelectorAll('.hy-qpin');
  for (var i = 0; i < btns.length; i++) {
    var hay = btns[i].getAttribute('data-hy-search') || btns[i].textContent.toLowerCase();
    btns[i].style.display = (!q || hay.indexOf(q) >= 0) ? '' : 'none';
  }
});
