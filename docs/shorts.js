// Réponses ouvertes : uniquement des questions dont la correction peut être vérifiée sans IA.
const SHORTS=[];
function short(skill,question,answer,explanation,aliases=[],numeric=false,level=1){
 SHORTS.push({id:"s-"+skill+"-"+(SHORTS.filter(q=>q.skill===skill).length+1),skill,level,question,answer:String(answer),aliases:aliases.map(String),numeric,explanation,short:true});
}
function sn(k,p,a,e,l=1){short(k,p,a,e,[],true,l)}
function st(k,p,a,e,v=[],l=1){short(k,p,a,e,v,false,l)}
// Mathématiques : variantes réellement distinctes ; réponses numériques décimales ou fractionnaires.
for(const [a,b,c,d] of [[1,2,1,3],[2,5,1,4],[3,4,1,6],[1,8,2,3],[5,6,1,9],[3,7,2,5]]){
 const n=a*d+b*c,z=b*d;
 sn("mfraction","Calcule "+a+"/"+b+" + "+c+"/"+d+". Réponds par une fraction ou un décimal exact.",n+"/"+z,"Dénominateur commun "+z+" : "+(a*d)+" + "+(b*c)+" = "+n+", soit "+n+"/"+z+".",2);
}
for(const [a,b] of [[6,4],[9,7],[12,3],[8,5],[14,6],[3,8]]){
 sn("mrel","Calcule −"+a+" × (−"+b+").",a*b,"Le produit de deux nombres négatifs est positif : "+a+"×"+b+"="+a*b+".");
 sn("mcalcul","Calcule "+(a+20)+" − "+a+" × "+b+".",a+20-a*b,"Multiplication prioritaire : "+a+"×"+b+"="+a*b+".");
 sn("marea","Calcule l’aire, en cm², d’un triangle de base "+a+" cm et de hauteur "+b+" cm. Nombre seul.",a*b/2,"Aire = base × hauteur ÷ 2 = "+a*b/2+" cm².");
 sn("msolid","Volume en cm³ d’un pavé de dimensions "+a+" × "+b+" × 2 cm ? Nombre seul.",a*b*2,"V = longueur × largeur × hauteur = "+(a*b*2)+" cm³.");
 sn("mfunc","f(x) = "+a+"x + "+b+". Calcule f(3).",3*a+b,"On remplace x par 3 : "+a+"×3+"+b+"="+(3*a+b)+".");
 sn("msign","Résous "+a+"x + "+b+" = "+(a*(b%5+2)+b)+". Saisis la valeur de x.",b%5+2,"On soustrait "+b+" puis on divise par "+a+".");
 sn("mcode","Une variable vaut "+a+". On ajoute "+b+" à sa valeur 3 fois. Valeur finale ?",a+3*b,"Après trois itérations : "+a+" + 3×"+b+" = "+(a+3*b)+".");
}
for(const p of [5,10,15,20,25,30]){
 sn("mpercent","Prix initial 200 €. Remise de "+p+" %. Quel est le prix final en euros ? Nombre seul.",200*(100-p)/100,"Multiplier 200 par "+(100-p)+"/100 donne "+200*(100-p)/100+".");
}
for(const [a,b] of [[3,7],[4,9],[6,5],[7,4],[8,6],[9,3]]){
 sn("mprop",a+" objets coûtent "+(a*b)+" €. Combien coûtent "+(a+2)+" objets au même prix unitaire ? Nombre seul.",(a+2)*b,"Le prix unitaire est "+b+" €. Multiplie par "+(a+2)+".");
 sn("munits","Convertis "+a+" h "+(b*5)+" min en minutes. Nombre seul.",a*60+b*5,"Une heure vaut 60 minutes : "+a+"×60+"+(b*5)+".");
 sn("mrate","Un robinet fournit "+(a*b)+" litres en "+a+" minutes. Quel débit en L/min ? Nombre seul.",b,"Débit = volume/durée = "+b+".");
 sn("mdecimal","Convertis "+(a*100+b)+"/100 en écriture décimale.",(a*100+b)/100,"Diviser par 100 décale la virgule de deux rangs.");
 sn("mstats","Calcule la moyenne de "+a+", "+b+" et "+(a+b)+". Réponse exacte.",2*(a+b)+"/3","Somme = "+(2*(a+b))+" ; diviser par 3.");
 sn("mdata",a+" personnes sur "+(a*[2,4,5,10,20,25][a%6])+" ont choisi A. Donne le pourcentage (nombre seul).",100/[2,4,5,10,20,25][a%6],"Effectif divisé par total, puis multiplié par 100.");
}
for(const [a,b,h] of [[3,4,5],[5,12,13],[6,8,10],[8,15,17],[7,24,25],[9,12,15]]){
 sn("mgeo","Les deux côtés de l’angle droit mesurent "+a+" cm et "+b+" cm. Hypoténuse en cm ? Nombre seul.",h,"Pythagore : "+a+"²+"+b+"²="+h+"².");
}
for(const n of [2,3,4,5,6,7]){
 sn("mpower","Calcule "+n+"³.",n**3,"Trois facteurs "+n+" : "+n+"×"+n+"×"+n+".");
 sn("mroot","Calcule √"+n*n+".",n,"La racine carrée est le nombre positif de carré "+n*n+".");
 sn("mtransform","Une homothétie de rapport "+n+" multiplie les aires par quel facteur ?",n*n,"Le facteur d’aire est le carré du rapport.");
 sn("mreal","Calcule |−"+(n*3)+"|.",n*3,"Il s’agit de la distance à zéro.");
 sn("mprob","Un sac contient "+n+" jetons rouges et "+(n+3)+" bleus. Probabilité de tirer un rouge ? Réponse exacte (fraction ou décimal exact).", n+"/"+(n*2+3),"Il y a "+n+" issues favorables sur "+(2*n+3)+" issues équiprobables.");
}
for(const [a,b,g] of [[12,18,6],[24,40,8],[21,35,7],[32,48,16],[45,60,15],[27,36,9]]){
 sn("mprime","Calcule le PGCD("+a+" ; "+b+").",g,"Le plus grand diviseur commun est "+g+".");
}
for(const [a,b] of [[12,4],[20,5],[36,6],[42,7],[63,9],[49,7]]){
 sn("mdivis",a+" est un multiple de "+b+". Quel entier k vérifie "+a+" = "+b+" × k ?",a/b,"Diviser "+a+" par "+b+" donne "+a/b+".");
}
for(const [p,a,e,v] of [
 ["Dans « Les élèves attentifs lisent », donne la nature de « attentifs ».","adjectif","Attentifs est un adjectif qualificatif.",["adjectif qualificatif"]],
 ["Dans « Elle parle doucement », nature de « doucement » ?","adverbe","Doucement est invariable et modifie le verbe.",[]],
 ["Dans « Ce livre est passionnant », nature de « livre » ?","nom commun","Livre désigne ici un objet.",["nom"]],
 ["Dans « Il vient avec nous », nature de « avec » ?","préposition","Avec introduit le complément.",[]]
])st("gclass",p,a,e,v);
for(const [p,a,e,v] of [
 ["Dans « Je le connais », nature de « le » ?","pronom personnel","Le remplace un groupe nominal.",["pronom"]],["Dans « Cette table est solide », nature de « cette » ?","déterminant démonstratif","Cette accompagne le nom.",["déterminant"]],["Dans « Mon stylo est cassé », nature de « mon » ?","déterminant possessif","Mon indique le possesseur.",["déterminant"]],["Dans « Ils arrivent », nature de « ils » ?","pronom personnel","Ils est un pronom personnel sujet.",["pronom"]]
])st("gdet",p,a,e,v);
for(const [p,a,e,v] of [
 ["Dans « Elle marche lentement », nature de « lentement » ?","adverbe","Il modifie marche.",[]],["Dans « Elle part car il pleut », nature de « car » ?","conjonction de coordination","Car coordonne les propositions.",[]],["Dans « Il arrive après le cours », nature de « après » ?","préposition","Après introduit le GN le cours.",[]]
])st("ginvar",p,a,e,v);
for(const [p,a,e,v] of [
 ["« Au loin arrivent les trains. » Recopie le groupe sujet.","les trains","Les trains est sujet inversé.",[]],["« La couleur des feuilles change. » Recopie le groupe sujet entier.","la couleur des feuilles","Le noyau est couleur.",[]],["« Dans la cour jouent les enfants. » Recopie le groupe sujet.","les enfants","Les enfants commande jouent.",[]]
])st("gsubject",p,a,e,v);
for(const [p,a,e,v] of [
 ["« Elle lit un livre. » Fonction de « un livre » ?","COD","Complément d’objet direct de lit.",["complément d’objet direct","complément d'objet direct"]],["« Il téléphone à sa sœur. » Fonction de « à sa sœur » ?","COI","Complément d’objet indirect de téléphone.",["complément d’objet indirect","complément d'objet indirect"]],["« Nous regardons le ciel. » Fonction de « le ciel » ?","COD","Le ciel est COD de regardons.",["complément d’objet direct"]]
])st("gobjects",p,a,e,v);
for(const [k,p,a,e,v] of [
 ["gattr","« Le ciel paraît sombre. » Fonction de « sombre » ?","attribut du sujet","Sombre caractérise le sujet par le verbe paraît.",[]],
 ["gattr","« Un ciel sombre » : fonction de « sombre » ?","épithète","Sombre complète directement le nom ciel.",["épithète liée"]],
 ["gcomp","« Le sac de Julie » : fonction de « de Julie » ?","complément du nom","Le groupe dépend du nom sac.",[]],
 ["gcomp","« À midi, nous partons. » Fonction de « À midi » ?","complément circonstanciel de temps","Le groupe indique le moment.",["CC de temps","complément de temps"]],
 ["gcoord","« Il pleut, je reste. » Quel lien unit les propositions ?","juxtaposition","La virgule juxtapose les deux propositions.",[]],
 ["gcoord","« Il pleut et je reste. » Quel lien ?","coordination","Et coordonne les propositions.",[]],
 ["grel","« Je pense que tu viendras. » Type de subordonnée introduite par que ?","complétive","Elle est complément du verbe pense.",["subordonnée complétive","conjonctive complétive"]],
 ["grel","« Le livre que je lis » : type de proposition introduite par que ?","relative","Elle complète livre.",["subordonnée relative"]],
 ["gcirc","« Parce qu'il pleut, je reste. » Relation logique ?","cause","Parce que exprime la cause.",["la cause"]],
 ["gcirc","« Bien qu'il pleuve, je sors. » Relation logique ?","concession","Bien que exprime la concession.",["la concession"]],
 ["fphrase","« Ferme la porte ! » Type de phrase ?","impératif","Ce type exprime une injonction.",["injonctif","impérative"]],
 ["fphrase","« Il neige. » Forme de phrase ?","impersonnelle","Il ne renvoie à aucun référent.",["impersonnel"]],
 ["fsub","« Je ne sais pas où il va. » Nature de « où il va » ?","interrogative indirecte","Elle rapporte une question.",["subordonnée interrogative indirecte"]],
 ["fneg","« Il ne lit que des romans. » Quelle valeur a ne…que ?","restriction","Il lit uniquement des romans.",["restrictive"]],
 ["fverb","« Nous finissions » : donne le temps.","imparfait","Il s’agit de l’imparfait de l’indicatif.",["imparfait de l'indicatif"]],
 ["fverb","« Vous aurez compris » : donne le temps.","futur antérieur","Auxiliaire au futur + participe passé.",[]],
 ["fvalues","« Chaque matin, il courait. » Valeur de l’imparfait ?","habitude","Chaque matin indique une récurrence.",["répétition","itératif"]],
 ["fvalues","« La Terre tourne autour du Soleil. » Valeur du présent ?","vérité générale","Le fait est présenté comme généralement vrai.",["présent de vérité générale"]],
 ["flex","Quel est le préfixe du verbe « relire » ?","re","Re- indique la répétition.",["re-"]],
 ["flex","Quel est le suffixe de « lavable » ?","able","-able exprime la possibilité.",["-able"]],
 ["fsem","Donne le registre de langue du mot « bouquin ».","familier","Bouquin est un équivalent familier de livre.",["registre familier"]],
 ["ftext","Le connecteur « pourtant » introduit quelle relation logique ?","opposition","Pourtant signale un contraste.",["concession","l'opposition"]],
 ["flit","« La ville s’endormait. » Quelle figure de style ?","personnification","Une ville reçoit un comportement humain.",[]],
 ["flit","« Je meurs de faim. » Quelle figure ?","hyperbole","L’expression exagère la sensation.",[]],
 ["fphon","Combien de syllabes orales dans « maison » ?","2","Maison se segmente en mai-son.",["deux"]]
])st(k,p,a,e,v);
for(const [k,p,a,e] of [
 ["fgn","Complète : « Les portes restent ___ » (ouvert).","ouvertes","Accord au féminin pluriel avec portes."],
 ["fgn","Complète : « Au loin ___ les trains » (arriver au présent).","arrivent","Le sujet inversé est pluriel."],
 ["fgn","Complète : « Une liste de noms ___ affichée » (être, présent).","est","Le noyau du sujet liste est singulier."],
 ["fpp","Complète : « Les pommes que j’ai ___ » (manger).","mangées","COD pommes placé avant l’auxiliaire avoir."],
 ["fpp","Complète : « Elles se sont ___ les mains » (laver).","lavé","Le COD les mains est placé après."],
 ["fpp","Complète : « Je vais ___ » (marcher).","marcher","Après vais, le verbe est à l’infinitif."],
 ["forth","Complète : « Il ___ mangé » (a/à).","a","A pourrait être remplacé par avait."],
 ["forth","Complète : « Elle est partie ___ Paris » (a/à).","à","À introduit le complément de lieu."],
 ["forth","Écris correctement le verbe qui signifie obtenir : aquérir / acquérir.","acquérir","La graphie correcte contient cq."]
])st(k,p,a,e);
// Réécritures courtes : ne pas confondre correction automatique et rédaction argumentée.
for(const [k,p,a,e,v] of [
 ["fgn","Réécris au pluriel : « Le chat noir dort. »","Les chats noirs dorment.","Le déterminant, le nom, l’adjectif et le verbe passent au pluriel.",[]],
 ["fgn","Remplace « il » par « elles » : « Il est heureux. »","Elles sont heureuses.","Le verbe prend la troisième personne du pluriel, l’attribut s’accorde au féminin pluriel.",[]],
 ["fpp","Réécris avec « elles » : « Il est parti. »","Elles sont parties.","Avec être, le participe passé s’accorde avec le sujet.",[]],
 ["fpp","Réécris en commençant par « Les pommes » : « J’ai mangé les pommes. » (forme passive)","Les pommes ont été mangées.","Le COD devient sujet de la voix passive, et le participe s’accorde.",["Les pommes ont été mangées par moi."]],
 ["fverb","Conjugue « aller » à l’imparfait, 1re personne du pluriel (pronom compris).","nous allions","Le radical all- reçoit la terminaison -ions.",[]],
 ["fverb","Conjugue « voir » au passé simple, 3e personne du singulier (avec il).","il vit","Le passé simple de voir est je vis, tu vis, il vit.",[]],
 ["fphrase","Transforme en négation avec ne…pas : « Je comprends. »","Je ne comprends pas.","La négation encadre le verbe conjugué.",[]],
 ["fphrase","Mets à la voix passive : « Le vent arrache la branche. »","La branche est arrachée par le vent.","L’ancien COD devient sujet et l’ancien sujet complément d’agent.",[]],
 ["forth","Complète la phrase entière : « ___ enfants ___ partis. » (ces/ses et sont/son ; démonstratif)","Ces enfants sont partis.","Ces est un déterminant démonstratif ; sont est l’auxiliaire être.",[]],
 ["gsubject","Dans « Chacun de ces livres semble passionnant », recopie le groupe sujet.","Chacun de ces livres","Le noyau du groupe sujet est chacun.",[]],
 ["fneg","Réécris à la forme négative avec jamais : « Il vient toujours. »","Il ne vient jamais.","Ne et jamais encadrent le verbe et nient la fréquence temporelle.",[]],
 ["ftext","Passe au discours indirect : « Il dit : je suis prêt. » (commence par Il dit que)","Il dit qu’il est prêt.","Le pronom de première personne est remplacé par la troisième personne.",[]]
])st(k,p,a,e,v,2);
function normalizeShort(s){return String(s).normalize("NFC").toLocaleLowerCase("fr").trim().replace(/[’‘]/g,"'").replace(/\s+/g," ").replace(/[.!?]+$/,"")}
function parseNumber(s){
 s=String(s).trim().replace(/[\s\u202f\u00a0]/g,"").replace(/[−–]/g,"-").replace(/,/g,".");
 if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:\/[+-]?(?:\d+(?:\.\d+)?|\.\d+))?$/.test(s)||s.length>70)return NaN;
 const [a,b]=s.split("/").map(Number);return b===undefined?a:b===0?NaN:a/b;
}
function shortCorrect(q,value){
 if(!String(value).trim())return false;
 if(q.numeric){if(q.skill==="mdecimal"&&String(value).includes("/"))return false;const x=parseNumber(value),y=parseNumber(q.answer);return Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=1e-10*Math.max(1,Math.abs(y))}
 const norm=normalizeShort(value);return [q.answer,...q.aliases].some(a=>normalizeShort(a)===norm);
}
