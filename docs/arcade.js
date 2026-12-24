"use strict";
const ARCADES={
 drop:{title:"Tri Express",tag:"Blocs · organisation",art:"▦",desc:"Trie une pluie de pièces, remplis des rangées et libère ton entrepôt.",duration:"3–8 min",instructions:"Déplace et dépose les pièces dans la bonne colonne. Une rangée complète disparaît. Les pièces non déposées retournent dans la file.",color:"#b9f188"},
 orbit:{title:"Station Orbite",tag:"Tir · associations",art:"◉",desc:"Fais éclater des constellations en reliant les expressions ou mots de même famille.",duration:"3–8 min",instructions:"Vise avec les flèches. Le tir rencontre la première capsule sur sa trajectoire. Les capsules reliées de même valeur ou famille éclatent.",color:"#b5a5ff"},
 trail:{title:"Jardin Pixel",tag:"Collecte · séquences",art:"▰",desc:"Conduis une chenille qui grandit pour reconstruire une phrase ou ordonner des nombres.",duration:"3–8 min",instructions:"La chenille avance seule après une direction. Collecte les éléments dans l’ordre attendu, puis vérifie la séquence. Pause disponible.",color:"#ffbf76"},
 maze:{title:"Le Facteur Cosmique",tag:"Labyrinthe · stratégie",art:"⟟",desc:"Explore, collecte des ressources et livre une solution construite au terminal.",duration:"3–8 min",instructions:"Récupère les cartes nécessaires puis rejoins le terminal. En mathématiques, les opérations s’appliquent dans l’ordre ; en français, remplis les emplacements.",color:"#7ed9f3"}
};
const arcadeKeys=Object.keys(ARCADES),isArcade=k=>Object.hasOwn(ARCADES,k);
const arcShuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const arcSame=(a,b)=>a[0]===b[0]&&a[1]===b[1],arcKey=(x,y)=>x+","+y;
const arcDirs={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
const ARC_GOALS={drop:6,orbit:4,trail:2,maze:2};
const ARC_PASS={drop:4,orbit:3,trail:2,maze:2};
const ARC_TIMES={drop:[950,750,575],trail:[570,460,370],maze:[1000,800,550]};
let arcClock=null;
function arcadeBest(kind,sub){
 let best=1;for(const s of data.sessions)if(s.subject===sub&&s.arcadeSummary?.kind===kind&&s.game===kind&&!s.arcadeSummary.skill)best=Math.max(best,Math.min(3,Number(s.arcadeSummary.unlocked)||1));
 return best;
}
function arcadeGameCard(k,subject=""){
 const g=ARCADES[k],button=sub=>{let best=arcadeBest(k,sub),label=sub==="français"?"Français":"Maths";return `<div class="game-launch"><button class="btn" onclick="startArcadeAt('${k}','${sub}',${best})">${label} · niv. ${best}</button>${Array.from({length:best-1},(_,i)=>`<button class="arc-restart" onclick="startArcadeAt('${k}','${sub}',${i+1})">Rejouer au niveau ${i+1}</button>`).join("")}</div>`};
 return `<article class="panel retro-card"><div class="retro-preview preview-${k}" aria-hidden="true">${arcadePreview(k)}<span class="retro-label">${g.tag}</span></div><div class="retro-card-body"><div class="spaced"><h3>${g.title}</h3><span class="pill">3 niveaux</span></div><p>${g.desc}</p><div class="arc-launches">${subject?button(subject):button("français")+button("mathématiques")}</div></div></article>`;
}
function arcadePreview(k){
 if(k==="drop")return '<div class="preview-blocks"><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></div>';
 if(k==="orbit")return '<div class="preview-orbs"><b></b><b></b><b></b><b></b><i></i><em></em></div>';
 if(k==="trail")return '<div class="preview-trail-art"><b></b><b></b><b></b><b></b><b></b><i></i></div>';
 return '<div class="preview-maze-art"><b></b><b></b><b></b><b></b><b></b><i></i><em></em></div>';
}
function arcadeView(subject=""){
 return `<div class="intro"><div><div class="caps" style="color:#7160bd">JEUX · 1990s</div><h1>La salle d’arcade.</h1><p>Construis, associe, classe et résous les énigmes en jouant.</p></div><span class="pill">Clavier & tactile</span></div><section class="arcade-hero"><div><div class="caps">Niveaux progressifs</div><h2>Le programme devient un terrain de jeu.</h2><p>Joue aux 58 modules avec ${variantCount()} variantes et six mécaniques. La difficulté s’ajuste par sous-notion selon tes résultats. Les manœuvres, les collisions et la vitesse ne modifient pas ton score de connaissances.</p></div><div class="arcade-hero-icons" aria-hidden="true"><span>▦</span><span>◉</span><span>▰</span><span>⟟</span></div></section><div class="inline-actions"><button class="btn outline" onclick="go('audit')">Audit du programme 2027</button></div>${moduleOverview(subject)}<div class="section-head"><h2>Bornes libres</h2></div><div class="retro-grid">${arcadeKeys.map(k=>arcadeGameCard(k,subject)).join("")}</div><section class="panel arcade-memory"><h2>Sans choix de réponse</h2><p>Retrouve les réponses de mémoire : calculs, termes grammaticaux, accords et réécritures courtes.</p><div class="inline-actions">${subject?`<button class="btn" onclick="start('typed','${subject}')">Saisie libre</button>`:'<button class="btn" onclick="start(\'typed\',\'français\')">Saisie · Français</button><button class="btn outline" onclick="start(\'typed\',\'mathématiques\')">Saisie · Maths</button>'}</div></section>`;
}
function arcadeBanner(){return '<section class="panel arcade-entry"><div class="arcade-entry-icon" aria-hidden="true">▦</div><div><h2>La salle d’arcade</h2><p>58 modules audités · variantes enrichies.</p></div><button class="btn" onclick="go(\'arcade\')">Entrer dans l’arcade</button></section>'}
function arcadeInterlude(){
 if(!session||session.answers.length!==3||session.format==="classic"||isArcade(session.game)||session.game==="typed"||session.arcadeRun)return "";
 return `<div class="interlude"><strong>Pause arcade · mission express</strong><p class="small">Une ou deux actions pédagogiques dans ta discipline, puis retour à la session.</p>${MODULES[session.answers.at(-1).skill]?`<button type="button" class="btn" onclick="moduleInterlude()">Arcade ciblée : ${esc(SKILLS[session.answers.at(-1).skill].name)}</button>`:""}<div class="interlude-buttons">${arcadeKeys.map(k=>`<button type="button" class="btn outline" onclick="continueArcade('${k}')">${ARCADES[k].art} ${ARCADES[k].title}</button>`).join("")}</div></div>`;
}
function startArcadeAt(kind,subject,level){start(kind,subject,"","mix",Math.min(arcadeBest(kind,subject),Math.max(1,level)))}
function continueArcade(kind){
 if(!session||!feedback||!isArcade(kind)||session.answers.length!==3)return;
 const sub=session.subject==="mathématiques"||session.subject==="français"?session.subject:SKILLS[session.answers.at(-1).skill].subject;
 beginArcade(kind,sub,1,true);renderQuiz();
}
function arcHistoryCount(id){return allAnswers().filter(a=>a.id===id).length}
function arcChoose(items,used=[]){
 let candidates=items.filter(x=>!used.includes(x.id));if(!candidates.length)candidates=items;
 return arcShuffle(candidates).sort((a,b)=>arcHistoryCount(a.id)-arcHistoryCount(b.id)||((b.skill&&skillInfo(b.skill).cls==="weak")?1:0)-((a.skill&&skillInfo(a.skill).cls==="weak")?1:0))[0];
}
function beginArcade(kind,subject,level=1,interlude=false,focus=null,variant=""){
 let unlocked=arcadeBest(kind,subject);
 const a={kind,subject,variant,skill:focus||(session.format==="module"?session.skill:null),stageCount:0,level,initialLevel:level,unlocked,interlude,goal:interlude?(kind==="drop"||kind==="orbit"?2:1):ARC_GOALS[kind],attempts:0,correct:0,total:0,score:0,combo:0,cleared:0,misses:0,used:[],paused:false,stageResult:null,ended:false,notice:"",lastMove:Date.now(),lastGravity:Date.now(),round:0};
 session.arcade=a;session.arcadeRun=a;session.question=null;feedback=null;confidence="";selection=-1;
 arcInitStage(a);
 stopArcadeClock();arcClock=setInterval(arcadePulse,90);
}
function stopArcadeClock(){if(arcClock!==null){clearInterval(arcClock);arcClock=null}}
function arcInitStage(a){
 a.attempts=0;a.correct=0;a.paused=false;a.stageResult=null;a.notice="";a.round=0;a.levelData=a.skill?moduleData(a):ACONTENT[a.kind][a.subject][a.level-1];a.stageCount++;
 if(a.kind==="drop"){a.piles=a.levelData.labels.map(()=>[]);a.queue=arcBalanced(a.levelData.items,a.levelData.labels.length,a.goal,a.used);arcSpawnBlock(a)}
 else if(a.kind==="orbit"){a.aim=3;a.pressure=0;arcBuildOrbit(a);arcLoadShot(a)}
 else if(a.kind==="trail")arcSpawnTrail(a);
 else if(a.kind==="maze")arcSpawnMaze(a);else moduleSpawn(a);
}
function arcBalanced(items,lanes,goal,used=[]){
 const queues=Array.from({length:lanes},(_,i)=>arcShuffle(items.filter(x=>x.category===i)).sort((a,b)=>(used.includes(a.id)?100:0)-(used.includes(b.id)?100:0)||arcHistoryCount(a.id)-arcHistoryCount(b.id)));
 let result=[];while(result.length<goal){for(const i of arcShuffle([...Array(lanes).keys()]))if(queues[i].length&&result.length<goal)result.push(queues[i].shift());if(!queues.some(q=>q.length))break}
 return result;
}
function arcRecord(a,item,ok,explanation){
 if(!session||session.arcade!==a||a.stageResult||a.ended)return;
 a.total++;a.attempts++;a.round=a.attempts;a.correct+=+ok;a.combo=ok?a.combo+1:0;
 if(ok)a.score+=100+Math.max(0,a.combo-1)*25;
 a.notice=(ok?"✓ ":"À revoir · ")+explanation;a.noticeOk=ok;
 a.used.push(item.id);session.answers.push({id:item.id,skill:a.skill||item.skill,ok,conf:"play",...(a.skill?{module:a.skill,level:a.level,...(a.variant?{variant:a.variant}:{})}:{}),date:Date.now(),error:ok?"":explanation,format:a.kind,...(a.kind==="forge"&&item.fields?.some(f=>f.text)?{typed:true}:{})});
 if(a.attempts>=a.goal){
  const passed=a.interlude||a.correct>=ARC_PASS[a.kind];
  if(!a.interlude&&passed)a.unlocked=Math.max(a.unlocked,Math.min(3,a.level+1));
  a.stageResult={passed,correct:a.correct,attempts:a.attempts};
  a.ended=a.interlude||!passed||a.level>=3;if(a.skill){a.nextLevel=moduleLevel(a.skill,session.answers,a.variant);a.ended=a.interlude||a.stageCount>=2;}
  a.direction=null;a.paused=true;stopArcadeClock();
 }
}
function arcNextStage(){
 const a=session?.arcade;if(!a?.stageResult)return;
 if(a.ended){arcExit();return}
 a.level=a.skill?a.nextLevel:a.level+1;a.goal=ARC_GOALS[a.kind];arcInitStage(a);stopArcadeClock();arcClock=setInterval(arcadePulse,90);renderQuiz();
}
function arcExit(){
 const a=session?.arcade;if(!a)return;stopArcadeClock();a.paused=true;
 session.arcadeSummary={kind:a.kind,skill:a.skill||undefined,variant:a.variant||undefined,nextLevel:a.skill?a.nextLevel||moduleLevel(a.skill,session.answers,a.variant):undefined,level:a.level,unlocked:a.unlocked,score:a.score,cleared:a.cleared,misses:a.misses,actions:a.total};
 session.arcade=null;
 if(a.interlude){feedback=null;nextQuestion();if(session)renderQuiz()}
 else if(session.answers.length)finishSession();else endEarly();
}
function arcEndEarly(){const a=session?.arcade;if(!a)return;if(!a.total&&a.interlude){arcExit();return}if(a.interlude){arcExit();return}if(session.answers.length){arcExit();return}endEarly()}
function arcadeTogglePause(){const a=session?.arcade;if(!a||a.stageResult)return;a.paused=!a.paused;a.lastMove=a.lastGravity=Date.now();renderQuiz()}
// TRI EXPRESS — chute réelle, piles persistantes, rangées complètes.
function arcSpawnBlock(a){a.block=a.queue[a.attempts]||arcChoose(a.levelData.items,a.used);a.col=Math.floor(a.levelData.labels.length/2);a.row=0;a.landedAt=0;a.lastGravity=Date.now()}
function arcLanding(a,col=a.col){return Math.max(0,7-a.piles[col].length)}
function arcDrop(a){
 if(!a.block||a.stageResult)return;const b=a.block,ok=b.category===a.col,skill=a.subject==="français"&&a.level===2&&b.category<2?"gdet":a.levelData.skill;
 // A selected block is evaluated only on deliberate deposit.
 if(ok){
  if(a.piles[a.col].length>=7){a.piles[a.col]=[];a.misses++;a.combo=0}
  a.piles[a.col].push(b.token);
  while(a.piles.every(p=>p.length>0)){a.piles.forEach(p=>p.shift());a.cleared++;a.score+=150}
 }
 arcRecord(a,{id:b.id,skill},ok,ok?b.why:"« "+b.token+" » → "+a.levelData.labels[b.category]+". "+b.why);
 if(!a.stageResult)arcSpawnBlock(a);renderQuiz();
}
// STATION ORBITE — véritable collision de trajectoire et suppression d'un groupe adjacent.
const ORB_W=7,ORB_H=5;
function arcBuildOrbit(a){
 const groups=arcShuffle(a.levelData.groups).slice(0,Math.min(a.level+2,5));a.orbits=Array.from({length:ORB_H},()=>Array(ORB_W).fill(null));
 // Adjacent vertical pairs of equivalent representations; adjacent columns support larger chains.
 let columnGroups=Array.from({length:ORB_W},(_,x)=>groups[Math.floor(x*groups.length/ORB_W)]);
 let depth=a.level===1?2:a.level===2?3:4;
 for(let x=0;x<ORB_W;x++)for(let y=0;y<depth;y++){
  const g=columnGroups[x];a.orbits[y][x]={key:g.key,text:g.members[(x+y*2)%g.members.length]};
 }
 a.fieldGroups=groups;
}
function arcRay(aim){
 let cells=[];for(let y=ORB_H-1;y>=0;y--){let t=Math.min(1,(ORB_H-y)/3),x=Math.max(0,Math.min(ORB_W-1,Math.round(3+(aim-3)*t)));cells.push([x,y])}return cells;
}
function arcHit(a,aim=a.aim){return arcRay(aim).find(([x,y])=>a.orbits[y][x]!==null)||null}
function arcReachable(a){return [...new Set(Array.from({length:ORB_W},(_,i)=>arcHit(a,i)).filter(Boolean).map(([x,y])=>a.orbits[y][x].key))]}
function arcLoadShot(a){
 let reachable=arcReachable(a);if(!reachable.length){arcBuildOrbit(a);reachable=arcReachable(a)}
 const candidates=arcShuffle(a.fieldGroups.filter(g=>reachable.includes(g.key))).flatMap(g=>arcShuffle(g.members).map(text=>({id:(a.skill?"mod-"+(a.variant||a.skill)+"-":"a-orbit-")+(a.subject==="français"?"f":"m")+"-"+a.level+"-"+encodeURIComponent(g.key)+"-"+encodeURIComponent(text),key:g.key,text})));
 a.shot=arcChoose(candidates,a.used);a.aim=3;
}
function arcCluster(a,x,y,key){
 const queue=[[x,y]],seen=new Set(),out=[];
 while(queue.length){const [x,y]=queue.shift(),id=arcKey(x,y);if(x<0||x>=ORB_W||y<0||y>=ORB_H||seen.has(id)||a.orbits[y][x]?.key!==key)continue;
  seen.add(id);out.push([x,y]);for(const d of Object.values(arcDirs))queue.push([x+d[0],y+d[1]]);
 }return out;
}
function arcFire(a){
 if(a.shooting||!a.shot||a.stageResult)return;
 const hit=arcHit(a);if(!hit){a.misses++;a.combo=0;a.notice="Tir dans le vide : le projectile est récupéré, aucune réponse enregistrée.";a.noticeOk=false;renderQuiz();return}
 const [x,y]=hit,bubble=a.orbits[y][x],q=a.shot,ok=bubble.key===q.key;
 // Explicit firing is the knowledge action. Collision against another family leaves the cluster intact.
 if(ok){const group=arcCluster(a,x,y,q.key);for(const [u,v] of group)a.orbits[v][u]=null;a.cleared+=group.length;a.score+=group.length*35;a.pressure=Math.max(0,a.pressure-1)}
 else{a.pressure++;if(a.pressure>=2){a.pressure=0;arcBuildOrbit(a);a.misses++}}
 arcRecord(a,{id:q.id,skill:a.levelData.skill},ok,ok?"« "+q.text+" » et « "+bubble.text+" » : "+q.key+".":"« "+q.text+" » appartient à "+q.key+", pas à "+bubble.key+".");
 if(!a.stageResult)arcLoadShot(a);renderQuiz();
}
// JARDIN PIXEL — déplacement continu, corps qui grandit, composition ordonnée.
const TRAIL_W=11,TRAIL_H=7;
const TRAIL_POS=[[1,1],[5,1],[9,1],[2,3],[8,3],[1,5],[5,5],[9,5],[3,1],[7,5]];
function arcSpawnTrail(a){
 a.puzzle=arcChoose(a.levelData,a.used);let tokens=arcShuffle([...a.puzzle.target,...a.puzzle.extras].map((text,i)=>({text,id:i})));
 const locations=arcShuffle(TRAIL_POS);
 a.tokens=tokens.map((t,i)=>({...t,x:locations[i][0],y:locations[i][1]}));a.collected=[];a.x=5;a.y=3;a.body=[];a.direction=null;a.lastMove=Date.now();
}
function arcTrailStep(a){
 if(!a.direction||a.collected.length>=a.puzzle.target.length)return;
 const [dx,dy]=arcDirs[a.direction],x=a.x+dx,y=a.y+dy;
 if(x<0||x>=TRAIL_W||y<0||y>=TRAIL_H||a.body.some(p=>arcSame(p,[x,y]))){
  a.misses++;a.combo=0;a.x=5;a.y=3;a.body=[];a.direction=null;a.notice="Collision : chenille replacée. Ta collecte est conservée.";a.noticeOk=false;renderQuiz();return;
 }
 a.body.unshift([a.x,a.y]);a.body=a.body.slice(0,Math.min(10,2+a.collected.length+a.level-1));a.x=x;a.y=y;
 let fruit=a.tokens.find(t=>t.x===x&&t.y===y&&!a.collected.includes(t.id));
 if(fruit){a.collected.push(fruit.id);if(a.collected.length===a.puzzle.target.length)a.direction=null;renderQuiz()}else arcadeDraw();
}
function arcTrailUndo(){const a=session?.arcade;if(a?.kind!=="trail"||a.stageResult)return;a.collected.pop();a.direction=null;a.body=[];renderQuiz()}
function arcTrailReset(){const a=session?.arcade;if(a?.kind!=="trail"||a.stageResult)return;a.collected=[];a.direction=null;a.body=[];a.x=5;a.y=3;renderQuiz()}
function arcTrailCheck(){
 const a=session?.arcade;if(a?.kind!=="trail"||a.stageResult||a.collected.length!==a.puzzle.target.length)return;
 let p=a.puzzle,actual=a.collected.map(id=>a.tokens.find(t=>t.id===id).text),ok=actual.every((t,i)=>t===p.target[i]);
 arcRecord(a,p,ok,(ok?"Séquence correcte. ":"Attendu : "+p.target.join(" · ")+". ")+p.why);
 if(!a.stageResult)arcSpawnTrail(a);renderQuiz();
}
// FACTEUR COSMIQUE — exploration à cases, inventaire, opérations et livraison.
const MAZE_W=11,MAZE_H=9,MAZE_START=[5,7],MAZE_DOCK=[5,0];
const MAZE_POS=[[0,1],[4,1],[6,1],[10,1],[0,6],[4,6],[6,6],[10,6]];
function arcWalls(level){
 let w=new Set();for(const x of [2,8])for(let y=1;y<=7;y++)if(y!==(level===1?3:x===2?2:5)&&y!==6)w.add(arcKey(x,y));
 for(let x=3;x<=7;x++)if(x!==5&&x!==(level===3?4:6))w.add(arcKey(x,4));
 if(level>=2){for(const y of [2,3,5]){w.add(arcKey(4,y));w.add(arcKey(6,y))}}
 if(level>=3){w.add("5,2");w.add("5,5");w.delete("4,3");w.delete("6,5")}
 return w;
}
function arcSpawnMaze(a){
 a.puzzle=arcChoose(a.levelData,a.used);a.walls=arcWalls(a.level);a.inventory=[];a.x=MAZE_START[0];a.y=MAZE_START[1];a.lastMove=Date.now();a.patrolIndex=0;
 const spots=arcShuffle(MAZE_POS);a.cards=arcShuffle(a.puzzle.items.map((c,id)=>({...c,id}))).map((c,i)=>({...c,x:spots[i][0],y:spots[i][1]}));a.dockReady=false;
}
function arcOperate(v,c){return c.op==="+"?v+c.n:c.op==="-"?v-c.n:c.op==="*"?v*c.n:v/c.n}
function arcMazeValue(a){return a.inventory.reduce((v,id)=>arcOperate(v,a.cards.find(c=>c.id===id)),a.puzzle.start)}
function arcMazeFull(a){return a.inventory.length===(a.puzzle.slots?.length||a.puzzle.steps)}
function arcMazePatrol(a){return a.level<2?null:(a.level===2?[[3,3],[3,2],[3,1],[3,2]]:[[7,5],[7,6],[7,7],[7,6]])[a.patrolIndex%4]}
function arcMazeCollision(a){
 const p=arcMazePatrol(a);if(p&&arcSame(p,[a.x,a.y])){a.x=MAZE_START[0];a.y=MAZE_START[1];a.misses++;a.combo=0;a.notice="Patrouille rencontrée : retour au départ, inventaire conservé.";a.noticeOk=false;renderQuiz();return true}return false;
}
function arcMazeStep(a,action){
 const d=arcDirs[action];if(!d)return;const x=a.x+d[0],y=a.y+d[1];
 if(x<0||x>=MAZE_W||y<0||y>=MAZE_H||a.walls.has(arcKey(x,y))){a.notice="Mur : trouve un autre passage.";a.noticeOk=false;arcadeDraw();return}
 a.x=x;a.y=y;if(arcMazeCollision(a))return;
 let card=a.cards.find(c=>c.x===x&&c.y===y&&!a.inventory.includes(c.id));
 if(card){
  if(a.puzzle.slots){let existing=a.inventory.findIndex(id=>a.cards.find(c=>c.id===id).slot===card.slot);
   if(existing>=0){a.inventory.splice(existing,1,card.id);a.notice="Carte du même emplacement remplacée."}else{a.inventory.push(card.id);a.notice="Carte récupérée."}
  }else if(!arcMazeFull(a)){a.inventory.push(card.id);a.notice="Opération embarquée."}else{a.notice="Inventaire plein : retire une carte ou rejoins le terminal."}
  a.noticeOk=true;renderQuiz();return;
 }
 if(arcSame([a.x,a.y],MAZE_DOCK)){a.notice=arcMazeFull(a)?"Terminal atteint. Tu peux livrer.":"Le terminal attend un inventaire complet.";a.noticeOk=arcMazeFull(a);renderQuiz()}else arcadeDraw();
}
function arcMazeUndo(id){const a=session?.arcade;if(a?.kind!=="maze"||a.stageResult)return;a.inventory=a.inventory.filter(x=>x!==id);renderQuiz()}
function arcMazeCheck(){
 const a=session?.arcade;if(a?.kind!=="maze"||a.stageResult||!arcMazeFull(a)||!arcSame([a.x,a.y],MAZE_DOCK))return;
 const p=a.puzzle,ok=p.slots?a.inventory.every(id=>a.cards.find(c=>c.id===id).correct):Math.abs(arcMazeValue(a)-p.target)<1e-8;
 arcRecord(a,p,ok,(ok?"Livraison correcte. ":"Livraison à reprendre. ")+p.why);
 if(!a.stageResult)arcSpawnMaze(a);renderQuiz();
}
// Animation indépendante du budget pédagogique. Aucune collision ou attente n'est évaluée.
function arcadePulse(){
 const a=session?.arcade;if(!a){stopArcadeClock();return}
 if(a.paused||a.stageResult||page!=="quiz")return;
 // Don't advance real-time play in a hidden tab.
 if(typeof document.hidden==="boolean"&&document.hidden)return;
 const now=Date.now();
 if(a.kind==="forge")modulePulse(a);
 if(a.kind==="drop"&&now-a.lastGravity>=ARC_TIMES.drop[a.level-1]){
  a.lastGravity=now;let land=arcLanding(a);
  if(a.row<land){a.row++;a.landedAt=0}
  else if(!a.landedAt)a.landedAt=now;
  else if(now-a.landedAt>=2500){a.misses++;a.combo=0;a.row=0;a.landedAt=0;a.notice="Colis relancé : aucun résultat pédagogique enregistré.";a.noticeOk=false;renderQuiz();return}
  arcadeDraw();
 }
 if(a.kind==="trail"&&a.direction&&now-a.lastMove>=ARC_TIMES.trail[a.level-1]){a.lastMove=now;arcTrailStep(a)}
 if(a.kind==="maze"&&a.level>=2&&now-a.lastMove>=ARC_TIMES.maze[a.level-1]){a.lastMove=now;a.patrolIndex++;if(!arcMazeCollision(a))arcadeDraw()}
}
function arcadeTick(){/* le moteur dispose de son propre intervalle */}
function arcadeAction(action){
 const a=session?.arcade;if(!a||a.stageResult||a.paused)return;
 if(a.kind==="drop"){
  if(action==="left"||action==="right"){a.col=Math.max(0,Math.min(a.piles.length-1,a.col+(action==="left"?-1:1)));a.row=Math.min(a.row,arcLanding(a));a.landedAt=0;arcadeDraw()}
  else if(action==="down"||action==="fire"){a.row=arcLanding(a);arcDrop(a)}
 }else if(a.kind==="orbit"){
  if(action==="left"||action==="right"){a.aim=Math.max(0,Math.min(ORB_W-1,a.aim+(action==="left"?-1:1)));arcadeDraw()}
  else if(action==="fire"||action==="down")arcFire(a);
 }else if(a.kind==="trail"&&arcDirs[action]){
  if(a.collected.length===a.puzzle.target.length)return;
  a.direction=action;a.lastMove=Date.now();arcTrailStep(a);
 }else if(a.kind==="maze")arcMazeStep(a,action);else if(a.kind==="grid")moduleGridAction(a,action);else if(a.kind==="forge")moduleMachineAction(a,action);
}
function bindArcadeKeyboard(){
 window.addEventListener("keydown",event=>{
  if(!session?.arcade||page!=="quiz"||event.ctrlKey||event.metaKey||event.altKey||["INPUT","TEXTAREA","SELECT"].includes(event.target?.tagName))return;
  const action={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"," ":"fire",Enter:"fire",a:"left",d:"right",w:"up",s:"down"}[event.key];
  if(event.key==="p"||event.key==="P"){event.preventDefault();arcadeTogglePause();return}
  if(!action)return;if(event.target?.tagName==="BUTTON"&&(event.key===" "||event.key==="Enter"))return;event.preventDefault();
  if(session.arcade.kind==="trail"&&event.repeat)return;
  arcadeAction(action);
 });
}
function arcHud(a){
 return `<div class="arc-hud" id="arc-hud"><div><span>NIVEAU</span><strong>${a.level} / 3</strong></div><div><span>OBJECTIF</span><strong>${a.correct}/${a.interlude?"–":ARC_PASS[a.kind]}</strong></div><div><span>ACTIONS</span><strong>${a.attempts}/${a.goal}</strong></div><div><span>POINTS ARCADE</span><strong>${a.score.toLocaleString("fr-FR")}</strong></div><div><span>COMBO</span><strong>×${Math.max(1,a.combo)}</strong></div></div>`;
}
function arcPrompt(a){
 if(a.kind==="forge"||a.kind==="grid")return `<div class="arc-mission"><span class="caps">Commande ${a.round+1}</span><p class="arc-bigprompt">${esc(a.puzzle.prompt)}</p></div>`;if(a.kind==="drop")return `<div class="arc-mission"><span class="caps">Pièce en cours · ${a.levelData.title}</span><div class="arc-token">${esc(a.block?.token)}</div>${a.block?.context?`<p>${esc(a.block.context)} · classe le fragment en gras ci-dessus.</p>`:a.skill?"<p>Classe selon la notion travaillée.</p>":"<p>Classe selon la propriété du nombre, pas seulement son écriture.</p>"}<div class="arc-next">File : ${a.queue.slice(a.attempts+1,a.attempts+3).map(x=>esc(x.token)).join(" · ")||"Fin du lot"}</div></div>`;
 if(a.kind==="orbit")return `<div class="arc-mission"><span class="caps">${esc(a.levelData.title)}</span><div class="arc-token orbit-ammo">${esc(a.shot?.text)}</div><p>${esc(a.levelData.instruction)}</p><div class="arc-next">Pression : ${"●".repeat(a.pressure)}${"○".repeat(2-a.pressure)} · ${a.cleared} capsules libérées</div></div>`;
 if(a.kind==="trail")return `<div class="arc-mission"><span class="caps">Séquence ${a.round+1} · ${a.puzzle.target.length} éléments</span><p class="arc-bigprompt">${esc(a.puzzle.prompt)}</p></div>`;
 return `<div class="arc-mission"><span class="caps">Livraison ${a.round+1}</span><p class="arc-bigprompt">${esc(a.puzzle.prompt)}</p></div>`;
}
function arcDropBoard(a){
 const n=a.piles.length;
 const board=Array.from({length:8*n},(_,i)=>{let x=i%n,y=Math.floor(i/n),pile=a.piles[x],pidx=7-y,tile=pile[pidx],active=x===a.col&&y===a.row;
  return `<div class="arc-grid-cell block-cell ${x===a.col?"active-lane":""} ${tile?"stored-cell":""} ${active?"active-block":""}" style="--lane:${x}">${active?`<span>${esc(a.block.token)}</span>`:tile?`<span>${esc(tile)}</span>`:""}</div>`;
 }).join("");
 return `<div class="block-stage"><div class="block-grid" style="--cols:${n}">${board}</div><div class="lane-labels" style="--cols:${n}">${a.levelData.labels.map((l,i)=>`<div class="${i===a.col?"lane-selected":""}">${esc(l)} <small>${a.piles[i].length}</small></div>`).join("")}</div></div>`;
}
function arcOrbitBoard(a){
 const path=arcRay(a.aim),h=arcHit(a),raySet=new Set();for(const p of path){raySet.add(arcKey(...p));if(h&&arcSame(p,h))break}
 const bubbles=a.orbits.flatMap((row,y)=>row.map((b,x)=>`<div class="orbit-cell ${raySet.has(arcKey(x,y))?"beam-cell":""} ${h&&arcSame(h,[x,y])?"impact-cell":""}">${b?`<span class="semantic-bubble">${esc(b.text)}</span>`:""}</div>`)).join("");
 return `<div class="orbit-stage"><div class="orbit-grid">${bubbles}</div><div class="orbit-floor">${Array.from({length:ORB_W},(_,i)=>`<div class="${a.aim===i?"aim-selected":""}">${i===a.aim?"◆":"·"}</div>`).join("")}</div><div class="orbit-turret"><div style="transform:rotate(${(a.aim-3)*13}deg)">▲</div><small>Trajectoire prévue</small></div></div>`;
}
function arcTokenLegend(a,tokens,cls){
 return `<div class="arc-token-legend ${cls}">${tokens.map((t,i)=>`<span class="${t.gone?"token-gone":""}"><b>${t.id+1}</b> ${esc(t.text)}</span>`).join("")}</div>`;
}
function arcTrailBoard(a){
 const all=Array.from({length:TRAIL_W*TRAIL_H},(_,i)=>{let x=i%TRAIL_W,y=Math.floor(i/TRAIL_W),fruit=a.tokens.find(t=>t.x===x&&t.y===y&&!a.collected.includes(t.id)),head=x===a.x&&y===a.y,body=a.body.some(p=>arcSame(p,[x,y]));
  return `<div class="arc-grid-cell trail-cell ${head?"snake-head":body?"snake-body":""} ${fruit?"fruit-cell":""} ${fruit?.text.length>12?"long-token":""}" ${fruit?`title="${esc(fruit.text)}"`:""}>${head?"◆":fruit?`<span class="token-word">${esc(fruit.text)}</span><span class="token-number">${fruit.id+1}</span>`:""}</div>`;
 }).join("");
 return `<div class="trail-stage"><div class="trail-grid">${all}</div>${arcTokenLegend(a,a.tokens.map(t=>({...t,gone:a.collected.includes(t.id)})),"trail-legend")}</div>`;
}
function arcMazeBoard(a){
 const patrol=arcMazePatrol(a);
 const all=Array.from({length:MAZE_W*MAZE_H},(_,i)=>{let x=i%MAZE_W,y=Math.floor(i/MAZE_W),wall=a.walls.has(arcKey(x,y)),card=a.cards.find(c=>c.x===x&&c.y===y&&!a.inventory.includes(c.id)),player=x===a.x&&y===a.y,dock=arcSame([x,y],MAZE_DOCK),hazard=patrol&&arcSame([x,y],patrol);
  return `<div class="arc-grid-cell maze-cell ${wall?"maze-wall":""} ${dock?"maze-dock":""} ${card?"maze-resource":""} ${hazard?"maze-patrol":""} ${player?"maze-player":""}" ${card?`title="${esc(card.text)}"`:""}>${player?"◆":hazard?"✹":dock?"◎":card?`<span class="token-word">${esc(card.text)}</span><span class="token-number">${card.id+1}</span>`:""}</div>`;
 }).join("");
 return `<div class="maze-stage"><div class="maze-grid">${all}</div>${arcTokenLegend(a,a.cards.map(c=>({...c,gone:a.inventory.includes(c.id)})),"maze-legend")}</div>`;
}
function arcadeBoard(){
 let a=session?.arcade;if(!a)return "";
 if(a.kind==="drop")return arcDropBoard(a);
 if(a.kind==="orbit")return arcOrbitBoard(a);
 if(a.kind==="trail")return arcTrailBoard(a);
 return a.kind==="maze"?arcMazeBoard(a):moduleBoard(a);
}
function arcadeDraw(){
 const a=session?.arcade;if(!a)return;let el=document.getElementById("arcade-board"),n=document.getElementById("arcade-notice");if(el)el.innerHTML=arcadeBoard();if(n){n.textContent=a.notice||"";n.className="arc-notice "+(a.noticeOk?"positive":"negative")}
 const deliver=document.getElementById("arc-deliver");if(deliver&&a.kind==="maze")deliver.disabled=!(arcMazeFull(a)&&arcSame([a.x,a.y],MAZE_DOCK));
}
function arcadeButtons(a){
 const disabled=a.paused||a.stageResult?" disabled":"";if(a.kind==="forge")return "";if(a.kind==="grid")return `<div class="arc-controls grid-controls"><button class="retro-key" aria-label="Gauche" onclick="arcadeAction('left')"${disabled}>←</button><button class="retro-key" aria-label="Haut" onclick="arcadeAction('up')"${disabled}>↑</button><button class="retro-key" aria-label="Bas" onclick="arcadeAction('down')"${disabled}>↓</button><button class="retro-key" aria-label="Droite" onclick="arcadeAction('right')"${disabled}>→</button><button class="retro-key primary-key" onclick="arcadeAction('fire')"${disabled}>Poser</button></div>`;
 if(a.kind==="drop"||a.kind==="orbit")return `<div class="arc-controls horizontal"><button class="retro-key" aria-label="Gauche" onclick="arcadeAction('left')"${disabled}>←</button><button class="retro-key primary-key" onclick="arcadeAction('fire')"${disabled}>${a.kind==="drop"?"Déposer":"Tirer"}</button><button class="retro-key" aria-label="Droite" onclick="arcadeAction('right')"${disabled}>→</button></div>`;
 return `<div class="arc-controls dpad"><button class="retro-key up" aria-label="Haut" onclick="arcadeAction('up')"${disabled}>↑</button><button class="retro-key left" aria-label="Gauche" onclick="arcadeAction('left')"${disabled}>←</button><button class="retro-key down" aria-label="Bas" onclick="arcadeAction('down')"${disabled}>↓</button><button class="retro-key right" aria-label="Droite" onclick="arcadeAction('right')"${disabled}>→</button></div>`;
}
function arcInventory(a){if(a.kind==="forge"||a.kind==="grid")return moduleInventory(a);
 if(a.kind==="trail"){
  let answer=a.collected.map(id=>a.tokens.find(t=>t.id===id).text);
  return `<div class="arc-inventory"><div class="spaced"><strong>Séquence récoltée</strong><span>${answer.length}/${a.puzzle.target.length}</span></div><div class="sequence-slots">${Array.from({length:a.puzzle.target.length},(_,i)=>`<span class="${answer[i]?"filled":""}">${answer[i]?esc(answer[i]):"·"}</span>`).join("")}</div><div class="arc-inventory-actions"><button class="btn outline" onclick="arcTrailUndo()" ${!answer.length?"disabled":""}>Retirer le dernier</button><button class="btn outline" onclick="arcTrailReset()">Recommencer</button><button class="btn lime" onclick="arcTrailCheck()" ${answer.length!==a.puzzle.target.length?"disabled":""}>Vérifier la séquence</button></div></div>`;
 }
 if(a.kind==="maze"){
  const p=a.puzzle,inv=a.inventory.map(id=>a.cards.find(c=>c.id===id));
  const content=p.slots?p.slots.map((slot,i)=>{const c=inv.find(i2=>i2.slot===i);return `<div class="inv-slot"><small>${esc(slot)}</small>${c?`<button onclick="arcMazeUndo(${c.id})">${esc(c.text)} ×</button>`:"<span>à récupérer</span>"}</div>`}).join(""):Array.from({length:p.steps},(_,i)=>{const c=inv[i];return `<div class="inv-slot"><small>Opération ${i+1}</small>${c?`<button onclick="arcMazeUndo(${c.id})">${esc(c.text)} ×</button>`:"<span>à récupérer</span>"}</div>`}).join("");
  return `<div class="arc-inventory"><div class="spaced"><strong>Inventaire · ${inv.length}/${p.slots?.length||p.steps}</strong>${p.slots?"":`<span>Départ : ${p.start} · Cible : ${p.target}</span>`}</div><div class="inv-slots">${content}</div><p class="small" style="color:#d8e1f3">Retire une carte en cliquant dessus si besoin. Rejoins le terminal ◎ une fois prêt.</p><button id="arc-deliver" class="btn lime full" ${arcMazeFull(a)&&arcSame([a.x,a.y],MAZE_DOCK)?"":"disabled"} onclick="arcMazeCheck()">Livrer la solution</button></div>`;
 }
 return a.kind==="drop"?`<div class="arc-ministat"><span>Rangées libérées <b>${a.cleared}</b></span><span>Manœuvres interrompues <b>${a.misses}</b></span></div>`:`<div class="arc-ministat"><span>Capsules libérées <b>${a.cleared}</b></span><span>Pression ${a.pressure}/2</span></div>`;
}
function arcStageEnd(a){if(a.skill){return `<section class="arc-stage-end"><div class="caps">Bilan de manche</div><h2>${a.stageResult.passed?"Objectif atteint":"À consolider"}</h2><p>${a.correct}/${a.attempts} actions correctes · ${a.score} points arcade.</p><p>Difficulté ajustée : niveau ${a.nextLevel} · ${MODULE_LEVELS[a.nextLevel-1]}.</p><div class="arc-notice ${a.noticeOk?"positive":"negative"}">${esc(a.notice)}</div><button class="btn lime full" onclick="arcNextStage()">${a.ended?"Voir le bilan":"Poursuivre au niveau "+a.nextLevel}</button></section>`}
 const r=a.stageResult,success=r.passed,levelName=a.kind==="drop"||a.kind==="orbit"?a.levelData.title:"Manche "+a.level;
 return `<section class="arc-stage-end"><div class="caps">${a.interlude?"Intermède terminé":"Fin du niveau "+a.level}</div><h2>${a.interlude?"Retour à la mission":success?(a.level===3?"Borne terminée !":"Niveau réussi !"):"Niveau à consolider"}</h2><p>${r.correct}/${r.attempts} actions pédagogiques correctes · ${a.score} points arcade.</p>${!a.interlude?`<p>${success?(a.level<3?"Le niveau suivant est débloqué. La difficulté et la vitesse augmentent.":"Les trois niveaux sont accessibles."): "Tu peux reprendre ce niveau à ta prochaine session. Les erreurs sont intégrées à tes priorités."}</p>`:""}<div class="arc-notice ${a.noticeOk?"positive":"negative"}">${esc(a.notice)}</div><button class="btn lime full" onclick="arcNextStage()">${a.interlude?"Continuer la session":a.ended?"Voir mon bilan":"Niveau "+(a.level+1)}</button></section>`;
}
function renderArcadeRound(){
 let a=session.arcade,g=ARCADES[a.kind];
 app.innerHTML=`<div class="quiz-wrap arcade-pro-wrap"><div class="quiz-head ${a.kind}"><div><span class="caps">${a.interlude?"Intermède · ":""}${g.tag}</span><h2>${g.title}</h2></div><div class="timer" id="timer">${timerText()}</div></div><section class="arcade-cabinet cabinet-${a.kind} arcade-pro">${arcHud(a)}${a.stageResult?arcStageEnd(a):`<div class="arc-game-head"><p>${g.instructions}</p><button class="arc-pause" onclick="arcadeTogglePause()">${a.paused?"Reprendre":"Pause"}</button></div>${moduleHelp(a)}${arcPrompt(a)}<div class="arc-board-shell ${a.paused?"arc-paused":""}"><div id="arcade-board">${arcadeBoard()}</div>${a.paused?'<div class="pause-overlay"><b>En pause</b><button class="btn lime" onclick="arcadeTogglePause()">Reprendre</button></div>':""}</div>${arcadeButtons(a)}${arcInventory(a)}<div id="arcade-notice" class="arc-notice ${a.noticeOk?"positive":"negative"}" role="status">${esc(a.notice||"")}</div>`}</section><div class="inline-actions"><button class="btn outline" onclick="arcEndEarly()">${a.interlude?"Revenir à la mission":"Terminer et enregistrer"}</button></div></div>`;
}
