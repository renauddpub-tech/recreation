const fs=require('fs'),vm=require('vm'),assert=require('assert');
const el={innerHTML:'',textContent:'',classList:{toggle(){}}},storage={};
const ctx={console,Date,Math,crypto:require('crypto').webcrypto,localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},document:{getElementById:()=>el},window:{addEventListener(){},scrollTo(){}},location:{hash:''},confirm:()=>true,alert(){},setInterval:()=>1,clearInterval(){},setTimeout,URL,Blob};
vm.createContext(ctx);
vm.runInContext(['bank.js','shorts.js','arcade-content.js','module-content.js','variants.js','audit.js','courses.js','exam-content.js','exam-engine.js','arcade.js','module-engine.js','app.js'].map(x=>fs.readFileSync('docs/'+x,'utf8')).join('\n'),ctx);
vm.runInContext(`
if(BANK.length!==new Set(BANK.map(q=>q.id)).size)throw Error('duplicate question id');
if(BANK.some(q=>!SKILLS[q.skill]||q.options.length!==4||new Set(q.options).size!==4||!q.options[q.correct]))throw Error('invalid bank');
for(const k of [...grammarKeys,...mathKeys])if(BANK.filter(q=>q.skill===k).length<6)throw Error('insufficient module '+k);
if(WRITING.some(w=>!SKILLS[w.skill]||!w.criteria.length))throw Error('writing bank');
for(let i=0;i<7;i++){
 let r=recommended();start(r.game,r.subject,r.skill,'classic');
 for(let j=0;j<6&&session;j++){
  choose(session.question.correct);setConfidence('high');validateAnswer();continueQuiz();
 }
 if(session) throw Error('session not completed');
}
if(data.sessions.length!==7)throw Error('session count');
if(!validData(data)||!validData(Store.load()))throw Error('persistence');
if(!report(0).includes('Sessions 1–7'))throw Error('report');
if(!BADGES[4][3]())throw Error('badge');
if(!progress().includes('Bilan 1'))throw Error('progress UI');
start('polar','français','fonction','classic');let first=session.question.skill;choose((session.question.correct+1)%4);setConfidence('high');validateAnswer();continueQuiz();
if(session.question.skill!==first||session.question.level!==1)throw Error('remediation');
console.log(BANK.length+' questions, 7 sessions, persistence, report, badge, adaptive remediation: OK');
`,ctx);
vm.runInContext(`
data=emptyData();
start('polar','français','diagnostic','classic');
let firstSkills=new Set();
for(let j=0;j<6;j++){
 const q=session.question;firstSkills.add(q.skill);
 choose(j===0?(q.correct+1)%4:q.correct);setConfidence(j===0?'high':'mid');validateAnswer();continueQuiz();
}
if(firstSkills.size!==6||grammarCoverage()!==6)throw Error('diagnostic breadth');
const weak=grammarKeys.find(k=>skillInfo(k).cls==='weak');
if(!weak)throw Error('weak diagnostic');
while(grammarCoverage()<grammarKeys.length){start('polar','français','diagnostic','classic');
for(let j=0;j<6;j++){choose(session.question.correct);setConfidence('high');validateAnswer();continueQuiz();}}
if(grammarCoverage()!==grammarKeys.length||!BADGES.at(-1)[3]())throw Error('coverage');
start('polar','français',weak,'classic');
let ids=new Set();
for(let j=0;j<6;j++){
 const q=session.question;if(q.skill!==weak)throw Error('target leaked');
 if(ids.has(q.id))throw Error('duplicate in session');ids.add(q.id);
 const original=BANK.find(x=>x.id===q.id);if(q.options[q.correct]!==original.options[original.correct])throw Error('answer shuffling');
 choose(q.correct);setConfidence('high');validateAnswer();continueQuiz();
}
if(!validData(Store.load()))throw Error('persistence with diagnostic');
if(!grammarView().includes(grammarKeys.length+'/'+grammarKeys.length))throw Error('diagnostic UI');
if(!grammarResult(data.sessions.at(-1)).includes('Dossier de l’enquête'))throw Error('result UI');
console.log('Diagnostic coverage, targeted remediation, shuffled answers, badge, history: OK');
`,ctx);
vm.runInContext(`
{
data=emptyData();
const seen=new Set();
for(let i=0;i<Math.ceil(mathKeys.length/6);i++){
 start('math','mathématiques','mathdiagnostic','classic');
 const skills=new Set();
 for(let j=0;j<6;j++){
  const q=session.question;
  if(!MATH[q.skill]||skills.has(q.skill))throw Error('math diagnostic breadth');
  skills.add(q.skill);seen.add(q.skill);
  choose(j===0?(q.correct+1)%4:q.correct);setConfidence(j===0?'high':'mid');validateAnswer();continueQuiz();
 }
}
if(seen.size!==mathKeys.length||mathCoverage()!==mathKeys.length)throw Error('math coverage');
const k=mathKeys.find(k=>skillInfo(k).cls==='weak');
if(!k||!mathObstacle(k))throw Error('specific obstacle');
const old=new Set(allAnswers().filter(a=>a.skill===k).map(a=>a.id));
start('math','mathématiques',k,'classic');
if(session.question.skill!==k||!session.question.errors.includes(mathObstacle(k))||old.has(session.question.id))throw Error('math remediation personalized');
const ids=new Set();
for(let j=0;j<6;j++){
 const q=session.question;if(q.skill!==k||ids.has(q.id))throw Error('math target or repeat');ids.add(q.id);
 const original=BANK.find(x=>x.id===q.id);if(q.options[q.correct]!==original.options[original.correct])throw Error('math answer shuffling');
 choose(q.correct);setConfidence('high');validateAnswer();continueQuiz();
}
if(!validData(Store.load())||!mathView().includes(mathKeys.length+'/'+mathKeys.length)||!mathResult(data.sessions.at(-1)).includes('Inventaire de la mission'))throw Error('math result or persistence');
if(![ "acquired","consolidated" ].includes(skillInfo(k).cls))throw Error('math remediation mastery');
for(let i=0;i<Math.ceil(mathKeys.length/6)+1;i++){
 start('math','mathématiques','mathdiagnostic','classic');
 for(let j=0;j<6;j++){choose(session.question.correct);setConfidence('high');validateAnswer();continueQuiz();}
}
if(mathChecked()!==mathKeys.length)throw Error('math second pass');
if(!report(0).includes('Sessions 1–7'))throw Error('weekly report');
console.log('Math: extended bank, first and second pass, targeted unseen obstacle, mastery, persistence and weekly report: OK');
}
`,ctx);
vm.runInContext(`
{
 data=emptyData();
 if(SHORTS.length<100||new Set(SHORTS.map(q=>q.id)).size!==SHORTS.length||SHORTS.some(q=>!SKILLS[q.skill]||!shortCorrect(q,q.answer)))throw Error('short bank');
 if(shortCorrect({numeric:true,skill:"mdecimal",answer:"0.5"},"1/2"))throw Error("decimal representation");
 if(!shortCorrect({numeric:true,answer:"1/2"}, "0,50")||!shortCorrect({numeric:true,answer:"1/2"},"2/4")||shortCorrect({numeric:true,answer:"0"},"1/0"))throw Error("numeric equivalence");
 if(shortCorrect({numeric:false,answer:"à",aliases:[]},"a")||!shortCorrect({numeric:false,answer:"COD",aliases:[]}," cod "))throw Error("orthography");
 // Direct typed session and format retention.
 start("typed","mathématiques");
 let labels=[];
 for(let j=0;j<6;j++){
  const q=session.question;if(!q.short)throw Error("typed not open");labels.push(q.id);
  shortInput(j===0?"9999999":q.answer);setConfidence("high");validateAnswer();continueQuiz();
 }
 if(session||data.sessions[0].answers.filter(a=>a.ok).length!==5||data.sessions[0].answers.some(a=>a.format!=="typed")||new Set(labels).size!==6)throw Error("typed session");
 function moveTo(a,x,y,w,h,obstacles){
  const q=[[a.x,a.y,[]]],seen=new Set([arcKey(a.x,a.y)]);
  while(q.length){const [u,v,path]=q.shift();if(u===x&&v===y)return path;for(const [d,[dx,dy]] of Object.entries(arcDirs)){
   const nx=u+dx,ny=v+dy,k=arcKey(nx,ny);if(nx<0||nx>=w||ny<0||ny>=h||seen.has(k)||obstacles.has(k))continue;seen.add(k);q.push([nx,ny,[...path,d]]);
  }}return null;
 }
 function solveOps(p,items=p.items,ids=[],v=p.start){
  if(ids.length===p.steps)return Math.abs(v-p.target)<1e-8?ids:null;
  for(const [i,c] of items.entries())if(!ids.includes(i)){const result=solveOps(p,items,[...ids,i],arcOperate(v,c));if(result)return result}return null;
 }
 for(const sub of ["français","mathématiques"])for(const kind of arcadeKeys)for(const level of ACONTENT[kind][sub]){
  if(kind==="drop"||kind==="orbit"){if(!SKILLS[level.skill])throw Error("bad skill "+level.skill)}
  else for(const p of level)if(!SKILLS[p.skill])throw Error("bad puzzle skill "+p.skill);
  if(kind==="maze"&&sub==="mathématiques")for(const p of level)if(!solveOps(p))throw Error("unsolvable "+p.prompt);
 }
 for(let l=1;l<=3;l++){
  let a={x:5,y:7},walls=arcWalls(l);
  for(const [x,y] of [MAZE_DOCK,...MAZE_POS])if(!moveTo(a,x,y,MAZE_W,MAZE_H,walls))throw Error("maze inaccessible "+l+":"+x+","+y);
 }
 function solveAction(a){
  const kind=a.kind;
  if(kind==="drop"){while(a.col!==a.block.category)arcadeAction(a.col<a.block.category?"right":"left");arcadeAction("fire")}
  if(kind==="orbit"){
   const aim=Array.from({length:ORB_W},(_,i)=>i).find(i=>{let hit=arcHit(a,i);return hit&&a.orbits[hit[1]][hit[0]].key===a.shot.key});
   if(aim===undefined)throw Error("no reachable group");while(a.aim!==aim)arcadeAction(a.aim<aim?"right":"left");arcadeAction("fire")
  }
  if(kind==="trail"){
   for(const word of a.puzzle.target){
    const t=a.tokens.find(t=>t.text===word&&!a.collected.includes(t.id)),obstacles=new Set(a.tokens.filter(x=>x.id!==t.id&&!a.collected.includes(x.id)).map(t=>arcKey(t.x,t.y)));
    for(const p of a.body)obstacles.add(arcKey(...p));let path=moveTo(a,t.x,t.y,TRAIL_W,TRAIL_H,obstacles);
    if(!path){a.body=[];path=moveTo(a,t.x,t.y,TRAIL_W,TRAIL_H,new Set(a.tokens.filter(x=>x.id!==t.id&&!a.collected.includes(x.id)).map(t=>arcKey(t.x,t.y))))}
    if(!path)throw Error("trail inaccessible");
    for(const d of path)arcadeAction(d);
    if(!a.collected.includes(t.id))throw Error("trail did not collect "+word);
   }arcTrailCheck();
  }
  if(kind==="maze"){
   const order=a.puzzle.slots?a.cards.filter(c=>c.correct).sort((a,b)=>a.slot-b.slot).map(c=>c.id):solveOps(a.puzzle,a.cards).map(i=>a.cards[i].id);
   for(const id of order){
    const t=a.cards.find(c=>c.id===id),obs=new Set([...a.walls,...a.cards.filter(c=>c.id!==id&&!a.inventory.includes(c.id)).map(c=>arcKey(c.x,c.y))]);
    const patrol=arcMazePatrol(a);if(patrol)obs.add(arcKey(...patrol));
    const path=moveTo(a,t.x,t.y,MAZE_W,MAZE_H,obs);if(!path)throw Error("card unreachable "+a.puzzle.id+" "+id);for(const d of path)arcadeAction(d);
   }
   const obs=new Set([...a.walls,...a.cards.filter(c=>!a.inventory.includes(c.id)).map(c=>arcKey(c.x,c.y))]);const patrol=arcMazePatrol(a);if(patrol)obs.add(arcKey(...patrol));
   const path=moveTo(a,...MAZE_DOCK,MAZE_W,MAZE_H,obs);if(!path)throw Error("dock inaccessible");for(const d of path)arcadeAction(d);arcMazeCheck()
  }
 }
 for(const sub of ["français","mathématiques"])for(const kind of arcadeKeys){
  start(kind,sub);if(session.question!==null)throw Error("arcade must not use a QCM");
  let a=session.arcade;
  if(kind==="trail"){arcadeAction("up");arcadeAction("down");if(a.misses!==1||session.answers.length)throw Error("collision counted as knowledge");}
  if(kind==="drop"){let row=a.row;a.lastGravity=0;arcadePulse();if(a.row!==row+1)throw Error("gravity");arcadeTogglePause();a.lastGravity=0;row=a.row;arcadePulse();if(a.row!==row)throw Error("pause");arcadeTogglePause()}
  for(let l=1;l<=3;l++){
   if(a.level!==l)throw Error("unlock level");for(let j=0;j<a.goal;j++){let count=session.answers.length;solveAction(a);if(session.answers.length!==count+1||!session.answers.at(-1).ok)throw Error("action failed "+kind+" "+sub+" "+l);}
   if(!a.stageResult?.passed||a.unlocked!==Math.min(l+1,3))throw Error("pass");arcNextStage();
  }
  if(session||data.sessions.at(-1).answers.some(a=>!a.ok||a.conf!=="play"||a.format!==kind)||arcadeBest(kind,sub)!==3)throw Error("results "+kind);
 }
 // Interlude consumes two scored actions then returns to the learning session.
 start("math","mathématiques","mfraction");
 for(let j=0;j<3;j++){const q=session.question;if(q.short)shortInput(q.answer);else choose(q.correct);setConfidence("high");validateAnswer();if(j<2)continueQuiz()}
 if(!arcadeInterlude().includes("Tri Express"))throw Error("interlude missing");
 continueArcade("drop");if(!session.arcade||session.question!==null)throw Error("interlude starts independent engine");
 solveAction(session.arcade);solveAction(session.arcade);arcNextStage();
 if(!session||session.arcade||!session.question)throw Error("interlude did not resume");
 while(session){let q=session.question;if(q.short)shortInput(q.answer);else choose(q.correct);setConfidence("high");validateAnswer();continueQuiz()}
 if(data.sessions.at(-1).answers.filter(a=>a.format==="drop").length!==2)throw Error("interlude persistence");
 if(!validData(Store.load()))throw Error("new formats persistence");
 if(!arcadeView().includes("Le Facteur Cosmique")||!home().includes("La salle d’arcade"))throw Error("arcade discoverability");
 console.log("201 short answers; 24 progressive arcade levels, movement, gravity, pause, cluster collisions, sequence collection, maze solvability, scoring, unlock, interlude and persistence: OK");
}
`,ctx);
vm.runInContext(`
{
 data=emptyData();
 const keys=[...grammarKeys,...mathKeys];
 if(keys.length!==58||Object.keys(MODULES).length!==58||keys.some(k=>!MODULES[k]))throw Error("coverage missing");
 const modes=new Set(keys.map(k=>MODULES[k].kind));if(modes.size!==6)throw Error("mechanics coverage "+[...modes]);
 function solveOps(p,items=p.items,ids=[],v=p.start){
  if(ids.length===p.steps)return Math.abs(v-p.target)<1e-8?ids:null;
  for(const [i,c] of items.entries())if(!ids.includes(i)){const result=solveOps(p,items,[...ids,i],arcOperate(v,c));if(result)return result}return null;
 }
 function solveFocused(a){
  let k=a.kind;
  if(k==="drop"){while(a.col!==a.block.category)arcadeAction(a.col<a.block.category?"right":"left");arcadeAction("fire")}
  if(k==="orbit"){const aim=Array.from({length:ORB_W},(_,i)=>i).find(i=>{let hit=arcHit(a,i);return hit&&a.orbits[hit[1]][hit[0]].key===a.shot.key});if(aim===undefined)throw Error("unreachable orbit");while(a.aim!==aim)arcadeAction(a.aim<aim?"right":"left");arcadeAction("fire")}
  if(k==="trail"){a.collected=a.puzzle.target.map((w,i)=>a.tokens.find(t=>t.id===i).id);arcTrailCheck()}
  if(k==="maze"){const order=solveOps(a.puzzle,a.cards);if(!order)throw Error("unsolvable maze "+a.puzzle.prompt);a.inventory=order.map(i=>a.cards[i].id);[a.x,a.y]=MAZE_DOCK;arcMazeCheck()}
  if(k==="forge"||k==="grid"){for(let i=0;i<a.fields.length;i++)moduleInput(i,String(a.puzzle.fields[i].answer));if(k==="grid")for(const [x,y] of a.puzzle.goal)moduleCell(x,y);moduleValidate()}
 }
 for(const k of keys)for(const v of [...VARIANTS[k],...Object.values(COURSE_VARIANTS).filter(v=>v.k===k)]){
  if(v.ref.some(r=>!SOURCES[r])||!v.title||v.k!==k)throw Error("bad variant "+v.id);
  if(v.id.endsWith("-base"))continue;data=emptyData();
  for(let l=1;l<=3;l++){
   if(v.make)for(let j=0;j<20;j++){const p=v.make(l);if(p.fields?.some(f=>f.text?typeof f.answer!=="string":!Number.isFinite(f.answer)||f.answer<f.min-1e-8||f.answer>f.max+1e-8))throw Error("invalid variant field "+v.id+" "+l+" "+JSON.stringify(p));if(p.goal?.some(([x,y])=>x<0||x>7||y<0||y>7||p.reference?.some(t=>arcSame(t,[x,y]))))throw Error("invalid variant grid "+v.id+" "+JSON.stringify(p));}
   if(v.kind==="trail")for(const p of v.levels[l-1])if(p.target.length+p.extras.length>TRAIL_POS.length)throw Error("too many variant tokens "+v.id);
   start(v.kind,SKILLS[k].subject,k,"module",l,v.id);const a=session.arcade;if(a.variant!==v.id)throw Error("variant launch "+v.id);
   for(let j=0;j<a.goal;j++){solveFocused(a);if(!session.answers.at(-1)?.ok||session.answers.at(-1).variant!==v.id)throw Error("variant action "+v.id+" "+l+" "+a.notice)}
   if(!a.stageResult?.passed)throw Error("variant stage "+v.id);arcExit();if(session||!validData(Store.load()))throw Error("variant save "+v.id);
  }
 }
 console.log(Object.values(VARIANTS).flat().length+" programme variants and "+Object.keys(COURSE_VARIANTS).length+" course games, all three levels and persisted evidence: OK");
 for(const k of keys){
  const m=MODULES[k];
  for(let l=1;l<=3;l++){
   if(m.make){for(let j=0;j<20;j++){const p=m.make(l);if(p.fields?.some(f=>!Number.isFinite(f.answer)||f.answer<f.min-1e-8||f.answer>f.max+1e-8))throw Error("invalid field "+k+" "+l+" "+JSON.stringify(p));if(p.goal?.some(([x,y])=>x<0||x>7||y<0||y>7||p.reference?.some(t=>arcSame(t,[x,y]))))throw Error("invalid grid "+k);if(p.cube&&!cubeNet([...p.reference,...p.goal]))throw Error("invalid net "+l);}}
   if(m.kind==="maze")for(const p of m.levels[l-1])if(!solveOps(p))throw Error("unsolvable "+p.prompt);
   if(m.kind==="trail")for(const p of m.levels[l-1])if(p.target.length+p.extras.length>TRAIL_POS.length)throw Error("too many tokens "+k);
   start(m.kind,SKILLS[k].subject,k,"module",l);const a=session.arcade;if(a.skill!==k||a.level!==l||session.question!==null)throw Error("module launch "+k);
   for(let j=0;j<a.goal;j++){solveFocused(a);if(!session.answers.at(-1)?.ok||session.answers.at(-1).skill!==k||session.answers.at(-1).level!==l)throw Error("focused action "+k+" "+l)}
   if(!a.stageResult?.passed)throw Error("module stage "+k);
   arcExit();if(session||!validData(Store.load()))throw Error("module save "+k)
  }
 }
 if(!moduleOverview().includes("58 modules jouables")||!grammarView().includes("Jouer en arcade")||!mathView().includes("Jouer en arcade"))throw Error("missing access");
 data=emptyData(); if(moduleLevel("marea")!==1)throw Error("starting difficulty");
 let mock=(i,ok,level)=>({id:"test"+i,skill:"marea",module:"marea",level,ok,conf:"play",date:Date.now(),error:"",format:"grid"});
 data.sessions=[{answers:[mock(1,true,1),mock(2,true,1),mock(3,true,1)]}];if(moduleLevel("marea")!==2)throw Error("adapt up");
 data.sessions[0].answers.push(mock(4,true,2),mock(5,true,2));if(moduleLevel("marea")!==3)throw Error("adapt transfer");
 data.sessions[0].answers.push(mock(6,false,3),mock(7,false,3));if(moduleLevel("marea")!==2||moduleLevel("gclass")!==1)throw Error("adapt down independently");
 data=emptyData();
 const v=VARIANTS.marea[1],w=VARIANTS.marea[2];data.sessions=[{answers:[1,2,3].map(i=>({...mock(i,true,1),variant:v.id}))}];
 if(moduleLevel("marea",[],v.id)!==2||moduleLevel("marea",[],w.id)!==1||chooseVariant("marea").id===v.id)throw Error("variant-specific adaptation or new coverage");
 data.sessions[0].answers.push({...mock(4,false,2),variant:v.id},{...mock(5,false,2),variant:v.id});if(moduleLevel("marea",[],v.id)!==1||chooseVariant("marea").id!==v.id)throw Error("variant remediation");
 console.log("58 modules / 174 levels, six mechanics, generated content, skill accuracy, adaptive levels and persistence: OK");
}
`,ctx);
vm.runInContext(`
{let keys=[...grammarKeys,...mathKeys],all=Object.values(VARIANTS).flat();
if(Object.keys(AUDIT).length!==58||keys.some(k=>!AUDIT[k]||!AUDIT[k].scope||!AUDIT[k].gap||!AUDIT[k].added.length||AUDIT[k].added.some(id=>!variantFor(k,id))||AUDIT[k].refs.some(r=>!SOURCES[r])))throw Error("Audit coverage missing");
if(all.length!==new Set(all.map(v=>v.id)).size||auditCount()!==all.length-186)throw Error("Audit totals mismatch");
if(!auditView().includes("Matrice des 58 modules")||!auditView().includes("Réciproque de Thalès")||!auditView().includes("Lille"))throw Error("audit view missing");
if(WRITING.filter(w=>["farg","mgeo","mproof","foral","fdid","mdid"].includes(w.skill)).length<6)throw Error("Missing open exercises");
console.log("Audit: 58 records, "+auditCount()+" targeted additions; "+variantCount()+" total; sources, links and self-assessment: OK");
}
`,ctx);

vm.runInContext(`
data=emptyData();examSelected=null;
if(COURSE_GROUPS.length!==14||Object.keys(COURSE_VARIANTS).length<40||!courseView().includes("les cours mais en moins cool"))throw Error("courses catalogue");
if(EXAMS.length!==4||EXAMS.some(e=>examQuestions(e).reduce((n,q)=>n+q.points,0)!==20||e.minutes!==180))throw Error("exam totals");
examCreate("fr-01","split");let a=examCurrent(),id=a.id;
if(!a||a.status!=="running"||examPaper(a).includes("Proposition de corrigé"))throw Error("exam start");
examAnswer("0-0","Mon premier brouillon");examMark("0-0");examSelect(1);a.since=Date.now()-22*60000;examPause();
if(a.status!=="paused"||a.elapsed<22*60000||examPaused(a).includes("Mon premier brouillon"))throw Error("pause");
data=Store.load();examSelected=null;examOpen(id);a=examCurrent();
if(a.answers["0-0"]!=="Mon premier brouillon"||a.index!==1||!a.marked.includes("0-0")||a.status!=="paused")throw Error("resume storage");
let before=examRemaining(a);examResume();if(a.status!=="running"||Math.abs(examRemaining(a)-before)>1000)throw Error("resume time");
examAnswer("0-1","<script>alert(1)</script>");examSubmit();
if(a.status!=="submitted"||!examCorrection(a).includes("Proposition de corrigé")||examCorrection(a).includes("<script>alert(1)</script>"))throw Error("submission / escaping");
examScore("0-0","1.5");examScore("0-1","2");if(!examScoreLabel(a).includes("3,5")||!validData(Store.load()))throw Error("exam grading");
examCreate("ma-01","strict");a=examCurrent();if(a.mode!=="strict"||examPaper(a).includes("Mettre en pause"))throw Error("strict mode");
examPause();if(a.status!=="running")throw Error("strict pause");
a.since=Date.now()-EXAM_LIMIT-1000;examPulse();if(a.status!=="submitted"||!a.auto||a.elapsed!==EXAM_LIMIT||!validData(Store.load()))throw Error("timeout");
console.log("Courses: "+COURSE_GROUPS.length+" chapters / "+Object.keys(COURSE_VARIANTS).length+" games; exams: "+EXAMS.length+" subjects, 20-point rubrics, pause/resume, strict timeout, persistence, grading and escaping: OK");
`,ctx);
