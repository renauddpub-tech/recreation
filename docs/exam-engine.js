/* Simulation des écrits : les tentatives sont indépendantes des sessions de 10 min. */
const EXAM_LIMIT=180*60*1000;
const examById=id=>EXAMS.find(e=>e.id===id);
const examQuestions=e=>e.parts.flatMap((p,pi)=>p.questions.map((q,qi)=>({...q,key:pi+"-"+qi,part:pi,number:qi+1})));
const examAttempts=()=>data.exams??(data.exams=[]);
let examSelected=null,examMode="split",examFilter="",examSaveError=false;
function validExams(list){
 if(list===undefined)return true;
 return Array.isArray(list)&&list.length<=300&&list.every(a=>{
  const e=examById(a?.exam);if(!e)return false;
  const qs=examQuestions(e),keys=new Map(qs.map(q=>[q.key,q]));
  return typeof a.id==="string"&&/^[\w-]{1,100}$/.test(a.id)&&["strict","split"].includes(a.mode)&&["running","paused","submitted"].includes(a.status)&&Number.isFinite(a.created)&&Number.isFinite(a.elapsed)&&a.elapsed>=0&&a.elapsed<=EXAM_LIMIT&&Number.isInteger(a.index)&&a.index>=0&&a.index<qs.length&&
  (a.status==="running"?Number.isFinite(a.since):a.since===null)&&
  a.answers&&typeof a.answers==="object"&&!Array.isArray(a.answers)&&Object.entries(a.answers).every(([k,v])=>keys.has(k)&&typeof v==="string"&&v.length<=20000)&&
  Array.isArray(a.marked)&&a.marked.every(k=>keys.has(k))&&a.scores&&typeof a.scores==="object"&&Object.entries(a.scores).every(([k,v])=>keys.has(k)&&Number.isFinite(v)&&v>=0&&v<=keys.get(k).points);
 });
}
function examPersist(){examSaveError=!Store.save(data);const el=document.getElementById("exam-save-status");if(el)el.textContent=examSaveError?"Sauvegarde impossible sur cet appareil. Exporte tes données avant de quitter.":"Copie sauvegardée sur cet appareil."}
function examElapsed(a,now=Date.now()){return Math.min(EXAM_LIMIT,a.elapsed+(a.status==="running"?Math.max(0,now-a.since):0))}
function examRemaining(a,now=Date.now()){return Math.max(0,EXAM_LIMIT-examElapsed(a,now))}
function examClock(a){let sec=Math.ceil(examRemaining(a)/1000);return [Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(n=>String(n).padStart(2,"0")).join(":")}
function examDuration(a){let m=Math.floor(examElapsed(a)/60000);return Math.floor(m/60)+" h "+String(m%60).padStart(2,"0")+" min"}
function examSync(){
 let changed=false;
 for(const a of examAttempts())if(a.status==="running"&&examRemaining(a)===0){a.status="submitted";a.elapsed=EXAM_LIMIT;a.since=null;a.submitted=Date.now();a.auto=true;changed=true}
 if(changed)examPersist();return changed;
}
function examCreate(id,mode=examMode){
 examSync();const e=examById(id);if(!e||!["split","strict"].includes(mode))return;
 const active=examAttempts().find(a=>a.exam===id&&a.status!=="submitted");
 if(active){examOpen(active.id);return}
 // No two concurrent timers: resume or finish the first active attempt.
 const running=examAttempts().find(a=>a.status==="running");
 if(running){alert("Une épreuve est déjà en cours. Termine-la ou mets-la en pause (mode fractionné) avant de démarrer la suivante.");examOpen(running.id);return}
 if(!confirm("Démarrer les 3 heures ? "+(mode==="strict"?"Le chronomètre continue même si tu quittes la page.":"Tu pourras mettre la copie en pause et la reprendre plus tard.")))return;
 if(examAttempts().length>=300){alert("Limite de 300 copies atteinte.");return}
 const a={id:crypto.randomUUID?.()||"exam-"+Date.now(),exam:id,created:Date.now(),mode,status:"running",elapsed:0,since:Date.now(),index:0,answers:{},marked:[],scores:{},submitted:null};
 examAttempts().push(a);examSelected=a.id;examPersist();go("examens");
}
function examCurrent(){return examAttempts().find(a=>a.id===examSelected)}
function examOpen(id){examSync();if(!examAttempts().some(a=>a.id===id))return;examSelected=id;go("examens")}
function examList(){examSelected=null;go("examens")}
function examResume(){
 examSync();const a=examCurrent();if(!a||a.status!=="paused")return;
 if(examAttempts().some(x=>x.status==="running"&&x.id!==a.id)){alert("Une autre épreuve est en cours.");return}
 a.status="running";a.since=Date.now();examPersist();render("examens");
}
function examPause(){
 examSync();const a=examCurrent();if(!a||a.status!=="running"||a.mode!=="split")return;
 a.elapsed=examElapsed(a);a.status="paused";a.since=null;examPersist();render("examens")
}
function examSelect(i){examSync();let a=examCurrent();if(!a||a.status!=="running")return;const qs=examQuestions(examById(a.exam));if(i<0||i>=qs.length)return;a.index=i;examPersist();render("examens")}
function examAnswer(k,value){
 examSync();const a=examCurrent();if(!a||a.status!=="running"){render("examens");return}
 if(!examQuestions(examById(a.exam)).some(q=>q.key===k))return;
 a.answers[k]=String(value).slice(0,20000);examPersist();
 const p=document.getElementById("exam-progress");if(p)p.textContent=Object.values(a.answers).filter(v=>v.trim()).length+"/"+examQuestions(examById(a.exam)).length+" réponses";
 const dot=document.getElementById("exam-nav-"+k);if(dot)dot.classList.toggle("answered",!!a.answers[k].trim());
}
function examMark(k){
 examSync();const a=examCurrent();if(!a||a.status!=="running")return;
 a.marked=a.marked.includes(k)?a.marked.filter(x=>x!==k):[...a.marked,k];examPersist();render("examens")
}
function examSubmit(){
 examSync();const a=examCurrent();if(!a||a.status==="submitted")return;
 const n=examQuestions(examById(a.exam)).filter(q=>!(a.answers[q.key]||"").trim()).length;
 if(!confirm((n?n+" réponse(s) vide(s). ":"")+"Rendre définitivement la copie ? La correction deviendra visible et tes réponses seront verrouillées."))return;
 a.elapsed=examElapsed(a);a.status="submitted";a.since=null;a.submitted=Date.now();examPersist();render("examens")
}
function examScore(k,value){
 const a=examCurrent(),q=a&&examQuestions(examById(a.exam)).find(q=>q.key===k);if(!q||a.status!=="submitted")return;
 if(value==="")delete a.scores[k];else{const n=Number(value);if(!Number.isFinite(n)||n<0||n>q.points)return;a.scores[k]=n}
 examPersist();const sum=document.getElementById("exam-score");if(sum)sum.textContent=examScoreLabel(a);
 const marked=document.getElementById("exam-graded");if(marked)marked.textContent=Object.keys(a.scores).length+" / "+examQuestions(examById(a.exam)).length+" questions évaluées";
}
function examScoreLabel(a){const qs=examQuestions(examById(a.exam)),marked=Object.keys(a.scores).length;return !marked?"— / 20":Object.values(a.scores).reduce((n,x)=>n+x,0).toLocaleString("fr-FR")+" / 20"+(marked<qs.length?" (provisoire)":"")}
function examPulse(){if(typeof data==="undefined")return;let changed=examSync();if(page!=="examens")return;if(changed){render("examens");return}const a=examCurrent(),el=document.getElementById("exam-clock");if(a&&el&&a.status==="running")el.textContent=examClock(a)}
function examStatus(a){return a.status==="submitted"?"Copie rendue":a.status==="paused"?"En pause":"En cours"}
function examView(){
 examSync();const a=examCurrent();
 if(a)return a.status==="submitted"?examCorrection(a):a.status==="paused"?examPaused(a):examPaper(a);
 const as=examAttempts().slice().reverse();
 return `<div class="intro"><div><div class="caps">Admissibilité · CRPE externe bac+5</div><h1>Examens blancs</h1><p>Le concours dans les conditions de l’écrit, sans correction pendant l’épreuve.</p></div><span class="pill">3 h · /20</span></div>
 <section class="exam-hero panel"><div><span class="caps">Choisis tes conditions</span><h2>À toi de rendre ta copie.</h2><p>Les sujets sont inédits, fondés sur les structures et compétences des annales 2025 et 2026. Aucune aide affichée pendant l’épreuve.</p></div><div class="exam-mode"><label class="${examMode==="split"?"chosen":""}"><input type="radio" name="exam-mode" ${examMode==="split"?"checked":""} onchange="examMode='split';render('examens')"><b>Fractionné</b><small>180 min de travail cumulées. Pause et reprise à volonté.</small></label><label class="${examMode==="strict"?"chosen":""}"><input type="radio" name="exam-mode" ${examMode==="strict"?"checked":""} onchange="examMode='strict';render('examens')"><b>Conditions strictes</b><small>3 h d’une traite, même si tu fermes l’onglet.</small></label></div></section>
 ${as.length?`<div class="section-head"><h2>Mes copies</h2></div><div class="exam-history">${as.map(x=>{const e=examById(x.exam);return `<article class="panel exam-history-row"><div><b>${esc(e.title)}</b><p class="small">${esc(e.subject)} · ${examStatus(x)} · ${x.mode==="strict"?"Strict":"Fractionné"} · ${x.status==="submitted"?examScoreLabel(x):examClock(x)+" restant"} · ${new Date(x.created).toLocaleDateString("fr-FR")}</p></div><button class="btn outline" onclick="examOpen('${x.id}')">${x.status==="submitted"?"Corriger / consulter":"Reprendre"}</button></article>`}).join("")}</div>`:""}
 <div class="section-head"><h2>Bibliothèque des sujets</h2><span class="small">${EXAMS.length} sujets inédits</span></div><div class="exam-grid">${EXAMS.map(e=>{const old=as.find(x=>x.exam===e.id&&x.status!=="submitted");return `<article class="panel exam-card"><div class="exam-cover ${e.subject==="français"?"fr":"ma"}"><span>${e.subject==="français"?"Aa":"∑"}</span><small>${e.subject.toUpperCase()} · ${e.id.slice(-2)}</small></div><div class="exam-card-body"><h3>${esc(e.title)}</h3><p>${esc(e.source)}</p><p class="small">${e.parts.length} parties/exercices · ${examQuestions(e).length} questions · 20 points</p><button class="btn full" onclick="${old?"examOpen('"+old.id+"')":"examCreate('"+e.id+"')"}">${old?"Reprendre":"Démarrer le sujet"}</button></div></article>`}).join("")}</div>
 <div class="note"><b>À savoir.</b> La note est une autoévaluation guidée à partir des corrigés et du barème indicatif, pas une notation officielle ni une correction automatique de la rédaction. En conditions strictes, le temps continue hors de cette page ; seule une pause explicite en mode fractionné arrête le temps. Les copies sont locales et incluses dans l’export de progression. <a href="https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-ecrites-et-rapports-des-jurys-des-crpe-1163" target="_blank" rel="noopener noreferrer">Annales et rapports du ministère</a>.</div>`;
}
function examPaused(a){let e=examById(a.exam);return `<div class="intro"><div><h1>Épreuve en pause</h1><p>${esc(e.title)} · ${esc(e.subject)}</p></div><button class="btn outline" onclick="examList()">Mes examens</button></div><section class="panel exam-paused"><div class="exam-clock">${examClock(a)}</div><h2>Ta copie est enregistrée.</h2><p>Le temps est arrêté. Les questions et réponses ne sont pas accessibles pendant la pause.</p><div class="inline-actions"><button class="btn lime" onclick="examResume()">Reprendre l’épreuve</button><button class="btn outline" onclick="examSubmit()">Rendre ma copie</button></div></section>`}
function examPaper(a){
 const e=examById(a.exam),qs=examQuestions(e),q=qs[a.index],done=qs.filter(x=>(a.answers[x.key]||"").trim()).length;
 return `<div class="intro exam-paper-title"><div><div class="caps">${esc(e.subject)} · ${a.mode==="split"?"Mode fractionné":"Conditions strictes"}</div><h1>${esc(e.title)}</h1></div><button class="btn outline" onclick="examList()">Mes examens</button></div><div class="exam-toolbar panel"><div><span class="small">TEMPS RESTANT</span><div class="exam-clock" id="exam-clock">${examClock(a)}</div></div><span class="pill" id="exam-progress">${done}/${qs.length} réponses</span><div class="inline-actions">${a.mode==="split"?'<button class="btn outline" onclick="examPause()">Mettre en pause</button>':""}<button class="btn" onclick="examSubmit()">Rendre la copie</button></div></div>
 <div class="exam-layout"><aside class="panel exam-index"><h3>Ma copie</h3>${e.parts.map((p,pi)=>`<div><p class="small"><b>${esc(p.title)}</b> · ${p.questions.reduce((n,x)=>n+x.points,0)} pts</p><div class="exam-nav-questions">${qs.map((x,i)=>x.part===pi?`<button id="exam-nav-${x.key}" class="${a.index===i?'current ':''}${(a.answers[x.key]||"").trim()?'answered ':''}${a.marked.includes(x.key)?'flagged':''}" aria-label="Question ${i+1}" onclick="examSelect(${i})">${x.number}${a.marked.includes(x.key)?"⚑":""}</button>`:"").join("")}</div></div>`).join("")}<p class="small">✓ Réponses enregistrées · ⚑ à relire</p></aside><div class="exam-writing">
 ${e.text?`<details class="panel exam-text" ${a.index===0?"open":""}><summary>Texte support intégral</summary><div>${esc(e.text)}</div></details>`:""}
 <section class="panel exam-question"><div class="spaced"><span class="caps">${esc(e.parts[q.part].title)} · question ${q.number}</span><span class="pill">${q.points.toLocaleString("fr-FR")} pt(s)</span></div><h2>${esc(q.prompt)}</h2><label for="exam-response">Ta réponse rédigée (calculs, étapes, justification)</label><textarea id="exam-response" maxlength="20000" spellcheck="false" oninput="examAnswer('${q.key}',this.value)" placeholder="Rédige ta copie ici…">${esc(a.answers[q.key]||"")}</textarea><p class="small" id="exam-save-status">${examSaveError?"Sauvegarde indisponible sur cet appareil.":"Copie sauvegardée sur cet appareil."}</p><div class="exam-controls"><button class="btn outline" onclick="examSelect(${a.index-1})" ${a.index===0?"disabled":""}>← Précédent</button><button class="btn outline" onclick="examMark('${q.key}')">${a.marked.includes(q.key)?"⚑ Marquée":"⚑ À relire"}</button>${a.index===qs.length-1?'<button class="btn" onclick="examSubmit()">Rendre la copie</button>':`<button class="btn" onclick="examSelect(${a.index+1})">Suivant →</button>`}</div></section><p class="small">${e.subject==="français"?"Aucun document ni calculatrice. Les réponses et le développement doivent être rédigés.":"Calculatrice autorisée selon les conditions de l’épreuve. Justifie chaque réponse ; privilégie les valeurs exactes puis les arrondis demandés."}</p></div></div>`;
}
function examCorrection(a){
 const e=examById(a.exam),qs=examQuestions(e);
 return `<div class="intro"><div><div class="caps">Copie rendue · autoévaluation guidée</div><h1>${esc(e.title)}</h1><p>${esc(e.subject)} · ${examDuration(a)} · ${a.auto?"Temps écoulé":"Copie verrouillée"} · ${a.mode==="strict"?"Conditions strictes":"Fractionné"}</p></div><button class="btn outline" onclick="examList()">Mes examens</button></div><section class="panel exam-result"><div><span class="caps">Note indicative</span><h2 id="exam-score">${examScoreLabel(a)}</h2><p id="exam-graded">${Object.keys(a.scores).length} / ${qs.length} questions évaluées</p></div><div><h3>Compare ta réponse et les critères</h3><p>Attribue les points toi-même par demi-points (ou quarts de point). Corrige tes erreurs sur papier. Le barème est indicatif, pas celui d’un jury.</p></div></section>
 ${e.text?`<details class="panel exam-text"><summary>Texte support</summary><div>${esc(e.text)}</div></details>`:""}
 ${e.parts.map((p,pi)=>`<div class="section-head"><h2>${esc(p.title)}</h2><span>${p.questions.reduce((n,x)=>n+x.points,0)} pts</span></div>${qs.filter(q=>q.part===pi).map(q=>`<article class="panel exam-correct"><div class="spaced"><b>Question ${q.number} · ${q.points} pt(s)</b><label>Points <select onchange="examScore('${q.key}',this.value)"><option value="">—</option>${Array.from({length:Math.round(q.points*4)+1},(_,i)=>i/4).map(n=>`<option value="${n}" ${a.scores[q.key]===n?"selected":""}>${n.toLocaleString("fr-FR")} / ${q.points}</option>`).join("")}</select></label></div><h3>${esc(q.prompt)}</h3><div class="exam-compare"><div><h4>Ma copie</h4><p class="exam-response-read">${esc(a.answers[q.key]||"Sans réponse.")}</p></div><div><h4>Proposition de corrigé</h4><p>${esc(q.model)}</p><ul>${q.criteria.map(c=>`<li>${esc(c)}</li>`).join("")}</ul></div></div></article>`).join("")}`).join("")}
 <div class="note">Les points attribués sont sauvegardés automatiquement. Les copies d’examen ne modifient pas artificiellement les statistiques des jeux de 10 minutes.</div><button class="btn" onclick="examList()">Retour à mes examens</button>`;
}
