/* Catalogue de situations originales : aucun QCM n'est utilisé par les quatre moteurs. */
const ACONTENT={drop:{},orbit:{},trail:{},maze:{}};
function dropLevel(subject,level,title,labels,skill,items){
 (ACONTENT.drop[subject]??=[])[level-1]={title,labels,skill,items:items.map(([token,category,context,why],i)=>({id:"a-drop-"+(subject==="français"?"f":"m")+"-"+level+"-"+i,token,category,context:context||"",why:why||token+" appartient à « "+labels[category]+" »."}))};
}
dropLevel("français",1,"Atelier des mots",["Nom","Verbe","Adjectif"],"gclass",[
 ["orage",0,"L’orage approche.","Un nom désigne ici un phénomène."],["courent",1,"Les enfants courent.","Le verbe se conjugue."],["bleue",2,"Une robe bleue.","L’adjectif qualifie robe."],
 ["silence",0,"Le silence règne."],["semble",1,"Il semble heureux."],["sombre",2,"Une nuit sombre."],["liberté",0,"La liberté importe."],["écrit",1,"Elle écrit une lettre."],["vastes",2,"De vastes jardins."],
 ["joie",0,"Une joie immense."],["partir",1,"Il veut partir."],["calmes",2,"Des eaux calmes."],["livres",0,"Les livres sont ouverts."],["arrivent",1,"Les trains arrivent."],["fragiles",2,"Des objets fragiles."]
]);
dropLevel("français",2,"Mots outils en contexte",["Déterminant","Pronom","Adverbe","Préposition","Conjonction"],"ginvar",[
 ["ce",0,"Ce film me plaît.","Ce accompagne le nom film."],["le",1,"Je le connais.","Le remplace un GN."],["très",2,"Elle est très calme."],["chez",3,"Nous allons chez toi."],["mais",4,"Il pleut mais je sors."],
 ["leurs",0,"Leurs cahiers sont rangés."],["lui",1,"Je lui parle."],["souvent",2,"Elle vient souvent."],["sans",3,"Il part sans manteau."],["lorsque",4,"Je lis lorsque tu dors."],
 ["une",0,"Une porte s’ouvre."],["qui",1,"L’élève qui parle écoute."],["demain",2,"Nous partons demain."],["avec",3,"Il écrit avec soin."],["car",4,"Je reste car il pleut."]
]);
dropLevel("français",3,"Fonctions de la phrase",["Sujet","COD","COI","CC","Attribut"],"fonction",[
 ["les trains",0,"Au loin arrivent les trains."],["un gâteau",1,"Lina prépare un gâteau."],["à Léa",2,"Il téléphone à Léa."],["ce matin",3,"Ce matin, ils partent."],["fatiguée",4,"Elle paraît fatiguée."],
 ["la liste",0,"La liste est longue."],["son livre",1,"Il lit son livre."],["de son projet",2,"Elle parle de son projet."],["dans le jardin",3,"Dans le jardin, il chante."],["heureux",4,"Ils semblent heureux."],
 ["les étoiles",0,"Brillent les étoiles."],["le ciel",1,"Nous observons le ciel."],["à ses amis",2,"Il écrit à ses amis."],["avec prudence",3,"Avec prudence, elle avance."],["difficile",4,"L’exercice devient difficile."]
]);
dropLevel("mathématiques",1,"Magasin des nombres",["Entier","Décimal non entier","Rationnel non décimal"],"mdecimal",[
 ["8",0,"","8 est un entier."],["0,75",1,"","0,75 est décimal et non entier."],["1/3",2,"","1/3 n’a pas d’écriture décimale finie."],["12/4",0,"","12/4=3."],["7/2",1,"","7/2=3,5."],["2/7",2,"","7 ne divise aucune puissance de 10."],
 ["0",0],["3/8",1,"","3/8=0,375."],["5/6",2,"","La fraction irréductible contient le facteur 3 au dénominateur."],["20/5",0],["9/10",1],["4/9",2],["25",0],["7/20",1],["1/11",2]
]);
const divisionItems=[];for(let n=11;n<=70;n++){let cat=n%6===0?2:n%2===0?0:n%3===0?1:3;divisionItems.push([String(n),cat,"",n+" est "+["divisible par 2 mais pas 3","divisible par 3 mais pas 2","divisible par 2 et 3","divisible ni par 2 ni par 3"][cat]+"."])}
dropLevel("mathématiques",2,"Usine de divisibilité",["2 seul","3 seul","2 et 3","Ni 2 ni 3"],"mdivis",divisionItems);
dropLevel("mathématiques",3,"Entrepôt des réels",["Naturel","Entier négatif","Décimal non entier","Rationnel non décimal","Irrationnel"],"mreal",[
 ["√49",0,"","√49=7."],["−12/3",1,"","−12/3=−4."],["−3/8",2,"","−3/8=−0,375."],["−5/7",3],["√2",4,"","√2 est irrationnel."],
 ["0",0],["−√81",1],["12/5",2],["1/6",3],["π",4],["2³",0],["−9",1],["0,002",2],["7/12",3],["√5",4],["√100",0],["−30/6",1],["13/20",2],["4/15",3],["√3",4]
]);
function orbitLevel(subject,level,title,instruction,skill,groups){(ACONTENT.orbit[subject]??=[])[level-1]={title,instruction,skill,groups:groups.map(([key,...members])=>({key,members}))}}
orbitLevel("français",1,"Constellations de sens","Associe des synonymes dans ce sens courant.", "fsem",[
 ["joie","joie","bonheur","allégresse","gaieté","jubilation"],["tristesse","tristesse","chagrin","peine","mélancolie","affliction"],["colère","colère","fureur","rage","courroux","ire"],["peur","peur","crainte","effroi","frayeur","terreur"],["rapidité","rapidité","vitesse","célérité","promptitude","vivacité"]
]);
orbitLevel("français",2,"Familles en orbite","Élimine les capsules qui appartiennent à la même famille morphologique.", "flex",[
 ["terre","terre","terrain","terrestre","terrien","terrasse"],["chant","chant","chanter","chanteur","chanson","chantonner"],["lait","lait","laitier","laitage","allaiter","laiterie"],["jour","jour","journée","journal","journalier","ajourner"],["port","port","porter","porteur","transport","portable"]
]);
orbitLevel("français",3,"Résonances logiques","Associe les connecteurs exprimant la même relation.", "ftext",[
 ["cause","puisque","car","parce que","étant donné que","vu que"],["conséquence","donc","ainsi","par conséquent","de ce fait","si bien que"],["concession","certes… mais","pourtant","néanmoins","bien que","quoique"],["addition","de plus","en outre","également","aussi","par ailleurs"],["but","afin que","pour que","dans le but de","en vue de","afin de"]
]);
orbitLevel("mathématiques",1,"Valeurs équivalentes","Associe les écritures d'une même fraction.", "mfraction",[
 ["1/2","1/2","2/4","3/6","4/8","5/10","6/12"],["1/3","1/3","2/6","3/9","4/12","5/15","6/18"],["2/3","2/3","4/6","6/9","8/12","10/15","12/18"],["3/4","3/4","6/8","9/12","12/16","15/20","18/24"],["2/5","2/5","4/10","6/15","8/20","10/25","12/30"]
]);
orbitLevel("mathématiques",2,"Pourcentages interstellaires","Associe les fractions, décimaux et pourcentages de même valeur.", "mpercent",[
 ["0,2","20 %","1/5","0,2","2/10","20/100"],["0,25","25 %","1/4","0,25","2/8","75/300"],["0,4","40 %","2/5","0,4","4/10","40/100"],["0,75","75 %","3/4","0,75","6/8","75/100"],["1,25","125 %","5/4","1,25","10/8","125/100"]
]);
orbitLevel("mathématiques",3,"Calculs en collision","Associe des expressions de même valeur (respecte les priorités).", "mcalcul",[
 ["12","3×4","2+5×2","√144","24/2","2²×3"],["16","2⁴","4×4","√256","32/2","20−2×2"],["9","3²","18/2","√81","12−3","2×5−1"],["25","5²","100/4","√625","30−5","5+4×5"],["8","2³","16/2","√64","3×3−1","2+3×2"]
]);
function trailPuzzle(sub,level,skill,prompt,target,extras=[],why=""){const list=(ACONTENT.trail[sub]??=[]);let l=list[level-1]??(list[level-1]=[]);l.push({id:"a-trail-"+(sub==="français"?"f":"m")+"-"+level+"-"+l.length,skill,prompt,target,extras,why:why||"Ordre attendu : "+target.join(" · ")+". "})}
trailPuzzle("français",1,"fgn","Mets au pluriel : « Le petit chien court. »",["Les","petits","chiens","courent"],["petit","chien","court"],"Le nom, le déterminant, l’adjectif et le verbe s’accordent.");
trailPuzzle("français",1,"fgn","Mets au féminin : « Le garçon est content. »",["La","fille","est","contente"],["Le","garçon","content"],"Le sujet féminin singulier commande l’attribut contente.");
trailPuzzle("français",1,"fgn","Mets au pluriel : « La porte reste ouverte. »",["Les","portes","restent","ouvertes"],["porte","reste","ouverte"]);
trailPuzzle("français",1,"fgn","Mets au pluriel : « Un chat noir dort. »",["Des","chats","noirs","dorment"],["Un","noir","dort"]);
trailPuzzle("français",2,"fpp","Mets au féminin pluriel : « Il est parti tôt. »",["Elles","sont","parties","tôt"],["ils","partis","est"],"Avec être, le participe passé s’accorde avec le sujet.");
trailPuzzle("français",2,"fpp","Transforme au pluriel : « Elle s’est levée tôt. »",["Elles","se","sont","levées","tôt"],["levé","est","s’est"]);
trailPuzzle("français",2,"fverb","Mets au futur simple : « Nous prenons le train. »",["Nous","prendrons","le","train"],["prenons","prendront","prendriez"]);
trailPuzzle("français",2,"fverb","Mets au plus-que-parfait : « Ils finissent leur travail. »",["Ils","avaient","fini","leur","travail"],["ont","finissaient","finis"]);
trailPuzzle("français",3,"fphrase","Mets à la voix passive : « Le vent arrache la branche. »",["La","branche","est","arrachée","par","le vent"],["arrache","arraché","a"]);
trailPuzzle("français",3,"fpp","Complète au passé composé : « Les lettres que je ... sont longues. » (écrire)",["Les lettres","que","j’ai","écrites","sont","longues"],["écrit","écrits","est"]);
trailPuzzle("français",3,"fneg","Réécris à la forme négative avec jamais : « Il vient toujours ici. »",["Il","ne","vient","jamais","ici"],["pas","toujours","vas"]);
trailPuzzle("français",3,"ftext","Passe au discours indirect : « Il dit : je suis prêt. »",["Il dit","qu’","il","est","prêt"],["je","suis","était"],"Le pronom change de personne ; le verbe introducteur est au présent.");
trailPuzzle("mathématiques",1,"mdecimal","Récolte les nombres dans l’ordre croissant.",["0,09","0,19","0,8","0,81"]);
trailPuzzle("mathématiques",1,"mdecimal","Récolte les nombres dans l’ordre croissant.",["0,101","0,11","0,2","0,21"]);
trailPuzzle("mathématiques",1,"mrel","Récolte les nombres du plus petit au plus grand.",["−5","−2","0","3"]);
trailPuzzle("mathématiques",1,"mdecimal","Récolte les nombres du plus petit au plus grand.",["1,05","1,09","1,1","1,2"]);
trailPuzzle("mathématiques",2,"mfraction","Récolte les fractions dans l’ordre croissant.",["1/6","1/3","1/2","2/3","5/6"]);
trailPuzzle("mathématiques",2,"mfraction","Récolte les fractions dans l’ordre croissant.",["1/8","1/4","3/8","5/8","3/4"]);
trailPuzzle("mathématiques",2,"mrel","Récolte les nombres relatifs du plus petit au plus grand.",["−4,5","−3","−1,2","0","2,1"]);
trailPuzzle("mathématiques",2,"mfraction","Récolte les fractions dans l’ordre croissant.",["2/7","3/8","1/2","4/5","7/6"]);
trailPuzzle("mathématiques",3,"mreal","Récolte les valeurs dans l’ordre croissant.",["−√9","−1,5","1/4","50 %","√2","2"]);
trailPuzzle("mathématiques",3,"mreal","Récolte les valeurs dans l’ordre croissant.",["−4/3","−0,5","0","25 %","3/4","√3"]);
trailPuzzle("mathématiques",3,"mpercent","Récolte du plus petit au plus grand.",["12 %","1/5","0,3","40 %","2/3","0,9"]);
trailPuzzle("mathématiques",3,"mpower","Récolte les valeurs dans l’ordre croissant.",["2⁰","3¹","√16","2³","3²","2⁴"]);
function mazeFr(level,skill,prompt,slots,items,why){const ls=(ACONTENT.maze["français"]??=[]),l=ls[level-1]??(ls[level-1]=[]);l.push({id:"a-maze-f-"+level+"-"+l.length,skill,prompt,slots,items:items.map(([text,slot,correct])=>({text,slot,correct})),why})}
mazeFr(1,"fgn","Répare : « Les fleurs ___ ___ ». Emporte un verbe et un adjectif.",["Verbe","Adjectif"],[["sont",0,true],["est",0,false],["fanées",1,true],["fané",1,false],["fanés",1,false]],"Le sujet fleurs est féminin pluriel : sont fanées.");
mazeFr(1,"fgn","Répare : « Les chats ___ ___ ». Emporte un verbe et un adjectif.",["Verbe","Adjectif"],[["semblent",0,true],["semble",0,false],["contents",1,true],["content",1,false],["contentes",1,false]],"Le sujet chats est masculin pluriel : semblent contents.");
mazeFr(1,"fgn","Répare : « La porte ___ ___ ».",["Verbe","Adjectif"],[["reste",0,true],["restent",0,false],["ouverte",1,true],["ouverts",1,false],["ouvertes",1,false]],"Porte est féminin singulier.");
mazeFr(2,"fpp","Répare : « Les lettres qu’elle a ___ ___ longues ».",["Participe","Verbe"],[["écrites",0,true],["écrit",0,false],["écrits",0,false],["sont",1,true],["est",1,false],["être",1,false]],"COD lettres placé avant avoir ; écrit s’accorde au féminin pluriel. Sujet lettres : sont.");
mazeFr(2,"fpp","Répare : « Elles se sont ___ les mains, puis sont ___ ».",["Participe 1","Participe 2"],[["lavé",0,true],["lavées",0,false],["lavés",0,false],["parties",1,true],["parti",1,false],["partis",1,false]],"Se laver les mains : COD après. Avec être, parties s’accorde avec elles.");
mazeFr(2,"fverb","Au plus-que-parfait : « Les élèves ___ déjà ___ » (finir).",["Auxiliaire","Participe"],[["avaient",0,true],["a",0,false],["auront",0,false],["fini",1,true],["finis",1,false],["finir",1,false]],"Avoir à l’imparfait et participe fini, sans COD antéposé.");
mazeFr(3,"fgn","Répare : « Les ___ garçons ___ ___ ».",["Adjectif 1","Verbe","Adjectif 2"],[["jeunes",0,true],["jeune",0,false],["semblent",1,true],["semble",1,false],["attentifs",2,true],["attentif",2,false],["attentive",2,false],["sembler",1,false]],"Les trois formes s’accordent avec garçons (masculin pluriel).");
mazeFr(3,"fpp","Répare : « Les pommes que ___ ___ ___ mûres ».",["Pronom + auxiliaire","Participe","Verbe"],[["j’ai",0,true],["j’a",0,false],["mangées",1,true],["mangé",1,false],["sont",2,true],["est",2,false],["mangés",1,false],["être",2,false]],"Le COD pommes est antéposé : mangées ; pommes commande sont.");
mazeFr(3,"fverb","Futur simple : « Nous ___, vous ___, ils ___ » (venir).",["Nous","Vous","Ils"],[["viendrons",0,true],["viendrions",0,false],["viendrez",1,true],["venez",1,false],["viendront",2,true],["viendra",2,false],["venaient",2,false]],"Radical viendr- et terminaisons du futur -ons, -ez et -ont.");
function mazeMath(level,skill,start,target,steps,ops,why){let ls=(ACONTENT.maze["mathématiques"]??=[]),l=ls[level-1]??(ls[level-1]=[]);l.push({id:"a-maze-m-"+level+"-"+l.length,skill,start,target,steps,items:ops.map(([text,op,n])=>({text,op,n})),prompt:"Pars de "+start+". Atteins "+target+" avec exactement "+steps+" cartes-opérations différentes. Elles s’appliquent dans l’ordre de collecte.",why})}
mazeMath(1,"mcalcul",5,15,2,[["+ 2","+",2],["× 3","*",3],["− 2","-",2],["+ 10","+",10],["× 2","*",2],["+ 5","+",5]],"Par exemple 5×2+5=15.");
mazeMath(1,"mcalcul",4,18,2,[["+ 2","+",2],["× 3","*",3],["− 1","-",1],["+ 5","+",5],["× 2","*",2],["− 3","-",3]],"Une solution est (4+2)×3=18.");
mazeMath(1,"mcalcul",8,6,2,[["÷ 2","/",2],["+ 2","+",2],["× 2","*",2],["− 2","-",2],["+ 4","+",4],["− 3","-",3]],"Par exemple 8÷2+2=6.");
mazeMath(2,"mrel",-3,12,2,[["× (−2)","*",-2],["+ 6","+",6],["− 3","-",3],["× 3","*",3],["+ 4","+",4],["÷ 2","/",2]],"Une solution : −3×(−2)+6=12.");
mazeMath(2,"mcalcul",120,1,2,[["÷ 60","/",60],["+ 1","+",1],["× 2","*",2],["÷ 2","/",2],["− 60","-",60],["+ 60","+",60]],"Une solution : 120÷60=2, puis 2÷2=1.");
mazeMath(2,"mfraction",1,0.75,2,[["÷ 2","/",2],["+ 1/4","+",0.25],["× 3","*",3],["− 1/2","-",0.5],["÷ 4","/",4],["+ 1","+",1]],"Une solution : 1÷2+1/4=3/4.");
mazeMath(3,"mpercent",100,88,3,[["× 1,2","*",1.2],["× 0,8","*",0.8],["− 8","-",8],["+ 10","+",10],["÷ 2","/",2],["× 1,1","*",1.1],["− 12","-",12],["+ 2","+",2]],"Une solution : 100×1,2×0,8−8=88.");
mazeMath(3,"mcalcul",-4,18,3,[["× (−2)","*",-2],["+ 4","+",4],["× 3","*",3],["+ 1","+",1],["÷ 2","/",2],["− 6","-",6],["× 2","*",2],["− 2","-",2]],"Une solution : (−4+1)×(−2)×3=18.");
mazeMath(3,"mfraction",2,3,3,[["÷ 4","/",4],["+ 1/2","+",0.5],["× 3","*",3],["− 1","-",1],["× 2","*",2],["+ 1/4","+",0.25],["÷ 2","/",2],["− 1/2","-",0.5]],"Une solution : 2÷4+1/2=1, puis ×3=3.");
