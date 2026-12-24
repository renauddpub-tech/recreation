const SKILLS = {
 nature:{name:"Classes grammaticales",subject:"français",game:"polar"},
 fonction:{name:"Fonctions syntaxiques",subject:"français",game:"polar"},
 phrase:{name:"Phrase complexe",subject:"français",game:"polar"},
 accord:{name:"Orthographe et conjugaison",subject:"français",game:"tv"},
 lexique:{name:"Lexique et compréhension",subject:"français",game:"tv"},
 nombre:{name:"Nombres et fractions",subject:"mathématiques",game:"math"},
 proportion:{name:"Proportionnalité",subject:"mathématiques",game:"math"},
 geometrie:{name:"Géométrie et mesures",subject:"mathématiques",game:"math"},
 raisonnement:{name:"Algèbre et probabilités",subject:"mathématiques",game:"math"},
 didfr:{name:"Didactique du français",subject:"français",game:"class"},
 didmath:{name:"Didactique des mathématiques",subject:"mathématiques",game:"class"},
};
const BANK=[];
function q(skill,level,question,options,correct,explanation,errors=[]){BANK.push({id:skill+"-"+(BANK.filter(x=>x.skill===skill).length+1),skill,level,question,options,correct,explanation,errors});}
q("nature",1,"Dans « Les élèves attentifs écoutent », quelle est la nature du mot attentifs ?",["Adjectif","Adverbe","Nom commun","Épithète"],0,"Attentifs est un adjectif qualificatif. Épithète désigne sa fonction, pas sa nature.",["","Confusion adjectif/adverbe","Confusion nom/adjectif","Confusion nature/fonction"]);
q("nature",1,"Dans « Elle avance lentement », quelle est la classe de lentement ?",["Adjectif","Adverbe","Verbe","Préposition"],1,"Lentement est un adverbe : il modifie le verbe avance et est invariable.");
q("nature",1,"Dans « Nous parlons de ce livre », quelle est la nature de ce ?",["Pronom personnel","Adjectif qualificatif","Déterminant démonstratif","Nom"],2,"Ce accompagne le nom livre : c'est un déterminant démonstratif.");
q("nature",2,"Dans « Je le connais », quelle est la nature de le ?",["Article défini","Pronom personnel","Préposition","Adverbe"],1,"Le remplace un groupe nominal et se rapporte au verbe connais : c'est un pronom personnel.");
q("nature",2,"Dans « Bien qu'il pleuve, je sors », bien que est…",["Une locution conjonctive de subordination","Un adverbe seul","Une préposition","Une conjonction de coordination"],0,"Bien que introduit une proposition subordonnée concessive.");
q("fonction",1,"Dans « Le professeur semble fatigué », quelle est la fonction de fatigué ?",["Épithète","Attribut du sujet","Adjectif","COD"],1,"Fatigué est attribut du sujet, relié au sujet par le verbe attributif sembler.",["Confusion attribut/épithète","","Confusion nature/fonction","Confusion attribut/COD"]);
q("fonction",1,"Dans « Les élèves lisent un roman », quelle est la fonction de un roman ?",["Sujet","COI","Complément du nom","COD"],3,"Un roman complète directement le verbe lisent. On peut le remplacer par le pronom le.");
q("fonction",1,"Dans « La voiture de Paul est rouge », de Paul est…",["Complément du nom voiture","COI du verbe","Sujet","Attribut"],0,"De Paul complète le nom voiture et non le verbe.");
q("fonction",2,"Dans « À midi, elle écrit à son frère », quelle est la fonction de à son frère ?",["Complément circonstanciel de temps","COI","COD","Complément du nom"],1,"À son frère est un complément indirect du verbe écrire. À midi est le complément circonstanciel de temps.");
q("fonction",2,"Dans « Je trouve cette maison charmante », quelle est la fonction de charmante ?",["Attribut du sujet","Épithète","Attribut du COD","COD"],2,"Charmante caractérise cette maison, COD de trouve : c'est un attribut du COD.");
q("phrase",1,"Combien de propositions dans « Il pleut, mais nous sortons » ?",["Une","Deux","Trois","Aucune"],1,"Deux verbes conjugués, deux propositions indépendantes coordonnées par mais.");
q("phrase",1,"Dans « Je pense que tu as raison », que tu as raison est…",["Une relative","Une indépendante","Une subordonnée conjonctive complétive","Une interrogative directe"],2,"La proposition complète le verbe pense et est introduite par que.");
q("phrase",2,"Dans « Le livre que tu lis me plaît », que tu lis est…",["Une subordonnée relative","Une complétive","Une circonstancielle","Une indépendante"],0,"Elle complète l'antécédent livre. Que est un pronom relatif.");
q("phrase",2,"Dans « Quand la cloche sonne, les élèves entrent », la subordonnée exprime…",["La cause","La conséquence","Le but","Le temps"],3,"Quand introduit ici une subordonnée circonstancielle de temps.");
q("accord",1,"Quelle phrase est correctement accordée ?",["Les fleurs est fanées.","Les fleurs sont fané.","Les fleurs sont fanées.","Les fleur sont fanées."],2,"Le sujet fleurs est au féminin pluriel : sont et fanées s'accordent avec lui.");
q("accord",1,"Complète : « Elles se sont ___ à huit heures. »",["levé","levées","levés","lever"],1,"Se lever est ici employé avec être et le pronom se est COD : levées s'accorde avec elles.");
q("accord",2,"Complète : « Les lettres que j'ai ___ sont longues. »",["écrit","écrits","écrire","écrites"],3,"Avec avoir, le participe passé s'accorde avec le COD placé avant : les lettres.");
q("accord",2,"Dans « Si j'avais le temps, je lirais », lirais est au…",["Conditionnel présent","Futur simple","Imparfait","Subjonctif présent"],0,"Lirais est au conditionnel présent, dans une construction hypothétique.");
q("lexique",1,"Quel mot contient à la fois un préfixe et un suffixe ?",["Injustement","Chat","Table","Bleu"],0,"Injustement contient le préfixe in- (négation), la base juste et le suffixe -ment.");
q("lexique",1,"Quel est l'antonyme de parcimonieux ?",["Économe","Généreux","Prudent","Rare"],1,"Parcimonieux signifie excessivement économe ou mesuré ; généreux est son contraire dans ce contexte.");
q("lexique",2,"« La ville s'endormait sous la pluie. » Quelle figure domine ?",["Hyperbole","Antithèse","Personnification","Énumération"],2,"La ville reçoit une action humaine, s'endormir : personnification.");
q("lexique",2,"Un narrateur dit « je » et raconte ce qu'il a vécu. Il est ici…",["Nécessairement l'auteur","Absent du récit","Omniscient par définition","Un personnage du récit"],3,"Le narrateur participe à l'histoire. Il ne faut pas le confondre avec l'auteur réel.");
q("nombre",1,"Calcule 2/3 + 1/4.",["3/7","11/12","3/12","2/7"],1,"2/3 = 8/12 ; 1/4 = 3/12 ; la somme vaut 11/12.",["Addition des dénominateurs","","Numérateurs non convertis","Confusion de procédure"]);
q("nombre",1,"Quelle fraction est égale à 0,75 ?",["1/4","7/5","3/4","75/10"],2,"0,75 = 75/100 = 3/4.");
q("nombre",1,"Quel est le résultat de 3/5 × 10 ?",["6","2","30/50","13/5"],0,"3/5 × 10 = 30/5 = 6.");
q("nombre",2,"Calcule 5/6 − 1/4.",["4/2","4/10","5/12","7/12"],3,"5/6 = 10/12 et 1/4 = 3/12, donc 7/12.");
q("nombre",2,"Quel nombre est le plus grand ?",["0,8","0,79","0,805","0,799"],2,"0,805 > 0,800 > 0,799 > 0,790.");
q("proportion",1,"3 gâteaux nécessitent 450 g de farine. Pour 5 gâteaux ?",["600 g","750 g","900 g","1 350 g"],1,"450 ÷ 3 = 150 g par gâteau ; 150 × 5 = 750 g.");
q("proportion",1,"Un article à 80 € est soldé à −25 %. Quel est son prix ?",["20 €","55 €","60 €","100 €"],2,"25 % de 80 vaut 20 ; le prix final est 60 €.");
q("proportion",2,"Une carte est à l'échelle 1:25 000. Que représentent 4 cm ?",["100 m","1 km","10 km","25 km"],1,"4 × 25 000 cm = 100 000 cm = 1 km.");
q("proportion",2,"Un prix augmente de 20 % puis baisse de 20 %. Variation totale ?",["0 %","+4 %","−20 %","−4 %"],3,"1,20 × 0,80 = 0,96 : diminution de 4 %.");
q("geometrie",1,"Un rectangle mesure 7 cm sur 4 cm. Son aire ?",["22 cm²","28 cm²","11 cm","28 cm"],1,"Aire = longueur × largeur = 28 cm². Le périmètre est 22 cm.");
q("geometrie",1,"Convertis 2,5 m² en cm².",["250","2 500","25 000","250 000"],2,"1 m² = 10 000 cm² ; 2,5 m² = 25 000 cm².");
q("geometrie",2,"Un triangle rectangle a des côtés de l'angle droit de 6 et 8 cm. Hypoténuse ?",["10 cm","14 cm","48 cm","√14 cm"],0,"Pythagore : √(6² + 8²) = √100 = 10 cm.");
q("geometrie",2,"Volume d'un pavé droit de 3 cm × 4 cm × 5 cm ?",["12 cm³","60 cm²","120 cm³","60 cm³"],3,"Volume = 3 × 4 × 5 = 60 cm³.");
q("raisonnement",1,"Résous 3x + 5 = 20.",["x = 3","x = 5","x = 15","x = 25/3"],1,"3x = 15 ; x = 5.");
q("raisonnement",1,"Un sac contient 3 boules rouges et 2 bleues. Probabilité de tirer une bleue ?",["2/3","3/5","2/5","1/2"],2,"Deux issues favorables sur cinq équiprobables : 2/5.");
q("raisonnement",2,"Moyenne des valeurs 4, 7, 9 et 12 ?",["8","7","9","32"],0,"Somme 32, divisée par 4 : moyenne 8.");
q("raisonnement",2,"On lance deux dés équilibrés indépendants. Probabilité d'obtenir deux 6 ?",["1/6","1/12","1/3","1/36"],3,"Les événements sont indépendants : 1/6 × 1/6 = 1/36.");
q("didfr",1,"Un élève écrit « Les chats mange ». Quelle activité cible le mieux l'erreur ?",["Copier dix fois la phrase","Faire varier le nombre du sujet et observer le verbe","Apprendre une liste de noms","Corriger seulement la ponctuation"],1,"Faire varier le sujet permet d'observer la relation sujet-verbe et l'accord en nombre.");
q("didfr",1,"Pour aider à repérer le verbe conjugué, quelle manipulation est pertinente ?",["Changer uniquement la couleur des mots","Compter les syllabes","Changer le temps de la phrase","Supprimer tous les noms"],2,"Changer le temps fait varier la forme du verbe conjugué et aide à le repérer.");
q("didfr",2,"Un élève confond nature et fonction. Quelle remédiation est la plus ciblée ?",["Comparer un même adjectif épithète puis attribut","Apprendre uniquement des définitions","Faire une dictée sans correction","Étudier la ponctuation"],0,"Comparer des contextes montre qu'une nature peut correspondre à plusieurs fonctions.");
q("didfr",2,"Pour vérifier la compréhension d'un texte, quelle consigne dépasse le simple repérage ?",["Recopier le titre","Compter les paragraphes","Souligner les majuscules","Justifier une inférence à partir d'indices du texte"],3,"Une inférence justifiée exige de relier des indices et de construire du sens.");
q("didmath",1,"Un élève affirme que 1/2 + 1/3 = 2/5. Quelle remédiation est la plus pertinente ?",["Réciter les tables","Représenter les fractions avec des bandes de même unité","Donner plus d'additions identiques sans explication","Convertir toutes les fractions en pourcentages"],1,"Les bandes permettent de comprendre pourquoi les parts doivent être exprimées dans une unité commune.");
q("didmath",1,"Un élève écrit 0,7 < 0,65 car 7 < 65. Quel support cible l'obstacle ?",["Une dictée de nombres entiers","Une table de multiplication","Un tableau de numération décimale ou une droite graduée","Un chronomètre"],2,"Comparer les dixièmes et centièmes ou placer les valeurs sur une droite aide à comprendre l'ordre décimal.");
q("didmath",2,"Un élève confond aire et périmètre. Quelle tâche distingue bien les notions ?",["Comparer deux rectangles de même périmètre mais d'aires différentes","Calculer uniquement des périmètres","Mémoriser les deux mots","Mesurer le temps de calcul"],0,"Par exemple les rectangles 1×5 et 2×4 ont pour périmètre 12, mais des aires 5 et 8.");
q("didmath",2,"Une élève réussit un problème en dessinant des groupes. Quelle suite favorise l'abstraction ?",["Interdire immédiatement le dessin","Changer de sujet","Donner directement la réponse","Relier son dessin à une écriture multiplicative"],3,"Relier la représentation au symbole construit le sens de la multiplication.");
const WRITING=[
{skill:"fonction",question:"Dans « Le livre que tu lis me plaît », analyse la proposition « que tu lis » et justifie ta réponse.",model:"C'est une proposition subordonnée relative introduite par le pronom relatif que. Elle complète son antécédent, le nom livre. Que est COD de lis.",criteria:["Identifier la subordonnée relative","Nommer l'antécédent livre","Justifier le rôle du pronom relatif"]},
{skill:"proportion",question:"Un article à 120 € baisse de 15 %. Rédige une solution justifiée.",model:"15 % de 120 = 0,15 × 120 = 18 €. Le prix réduit est 120 − 18 = 102 €. On peut aussi multiplier par 0,85.",criteria:["Calculer la remise (18 €)","Soustraire la remise ou utiliser 0,85","Conclure avec le prix et l'unité (102 €)"]},
{skill:"didfr",question:"Un élève écrit « Les enfants joue ». Propose un objectif de séance et une activité de remédiation.",model:"Objectif : comprendre l'accord du verbe avec le sujet en nombre. Faire comparer « L'enfant joue » et « Les enfants jouent », puis manipuler des sujets singuliers/pluriels et verbaliser les changements.",criteria:["Formuler un objectif précis","Proposer une manipulation sujet-verbe","Prévoir une verbalisation ou une vérification"]},
{skill:"didmath",question:"Un élève compare 0,4 et 0,35 et choisit 0,35. Propose une hypothèse et une remédiation.",model:"Il compare peut-être 4 et 35 comme des entiers. Représenter les deux nombres dans un tableau de numération ou sur une droite : 0,4 = 0,40 > 0,35. Vérifier avec une nouvelle comparaison.",criteria:["Formuler une hypothèse prudente","Utiliser la numération ou la droite graduée","Prévoir un nouvel exercice de vérification"]}
];

// Parcours approfondi : identifiants nouveaux, les résultats du premier prototype restent valides.
const GRAMMAR={
 gclass:{name:"Nature ou fonction ?",tip:"La nature indique ce qu’est le mot (nom, adjectif, pronom…). La fonction indique son rôle (sujet, COD, épithète…). Un même adjectif peut changer de fonction.",test:"Compare « une élève sérieuse » et « l’élève est sérieuse » : même nature, deux fonctions."},
 gdet:{name:"Déterminants et pronoms",tip:"Un déterminant accompagne un nom ; un pronom se substitue souvent à un groupe et peut dépendre d’un verbe. Observe le contexte plutôt que la forme seule.",test:"« Le chat » : article ; « je le vois » : pronom personnel."},
 ginvar:{name:"Mots invariables",tip:"L’adverbe modifie un mot ou la phrase ; la préposition introduit un complément ; la conjonction relie des unités ou introduit une subordonnée.",test:"« Très vite » : adverbes ; « avec lui » : préposition ; « mais » : coordination."},
 gsubject:{name:"Sujet et verbe",tip:"Repère le verbe conjugué en changeant le temps, puis teste le sujet par encadrement ou remplacement par il/elle/ils/elles. Le sujet peut suivre le verbe.",test:"« Au loin arrivent les trains » → « Ils arrivent »."},
 gobjects:{name:"COD et COI",tip:"Identifie le verbe, puis son complément d’objet. Le COD est directement construit ; le COI est généralement introduit par une préposition. La pronominalisation aide.",test:"« Il lit le journal » → il le lit ; « il parle à Léa » → il lui parle."},
 gattr:{name:"Attribut et épithète",tip:"L’épithète appartient au groupe nominal ; l’attribut caractérise le sujet par l’intermédiaire d’un verbe attributif, ou le COD dans certaines constructions.",test:"« Un dossier compliqué » (épithète) / « Le dossier paraît compliqué » (attribut)."},
 gcomp:{name:"Compléments du nom et circonstanciels",tip:"Demande de quel élément dépend le complément : un nom, un verbe ou la phrase. Les circonstanciels sont souvent déplaçables ou supprimables ; ce ne sont pas des tests absolus.",test:"« Le livre de Léa » complète livre ; « Le matin, Léa lit » précise le temps."},
 gcoord:{name:"Propositions et coordination",tip:"Repère les verbes conjugués et les liens entre propositions. Juxtaposition : ponctuation ; coordination : conjonction de coordination ; subordination : dépendance syntaxique.",test:"« Il pleut, je reste » : juxtaposition ; « Il pleut et je reste » : coordination."},
 grel:{name:"Relatives et complétives",tip:"La relative complète généralement un antécédent et le pronom relatif a une fonction dans la subordonnée. La complétive complète notamment un verbe ; que est une conjonction sans fonction interne.",test:"« Le film que je regarde » : relative ; « Je pense que le film est bon » : complétive."},
 gcirc:{name:"Subordonnées circonstancielles",tip:"Identifie la relation logique : temps, cause, but, concession, condition, conséquence. Le sens de la relation est déterminant.",test:"« Parce qu’il pleut » : cause ; « pour que tu comprennes » : but."}
};
for(const [id,g] of Object.entries(GRAMMAR))SKILLS[id]={name:g.name,subject:"français",game:"polar",grammar:true};
// Chaque question reçoit des distracteurs explicités ; l'explication donne la manipulation ou le critère pertinent.
function gq(id,l,p,a,c,e,why={}){q(id,l,p,a,c,e,a.map((v,i)=>i===c?"":why[i]||"Distinction à vérifier : « "+v+" » / « "+a[c]+" »"))}
gq("gclass",1,"« Le petit chat dort. » Quelle est la nature de petit ?",["Épithète","Adjectif","Sujet","Nom"],1,"Petit est un adjectif qualificatif. Il a ici la fonction d’épithète du nom chat.",{0:"Confusion entre nature et fonction",2:"Confusion entre nature et fonction"});
gq("gclass",1,"« Le dossier semble urgent. » Quelle est la fonction de urgent ?",["Adjectif","COD","Attribut du sujet","Adverbe"],2,"Urgent est attribut du sujet dossier, relié au sujet par semble. Sa nature reste adjectif.",{0:"Nature donnée à la place de la fonction"});
gq("gclass",1,"« Paul observe la rue. » Quelle paire nature/fonction décrit Paul ?",["Nom propre / sujet","Sujet / nom propre","Pronom / COD","Nom commun / sujet"],0,"Paul est un nom propre ; il est sujet du verbe observe.",{1:"Nature et fonction inversées"});
gq("gclass",2,"« Elles semblent calmes. » Quelle paire décrit elles ?",["Sujet / pronom","Déterminant / sujet","Nom / attribut","Pronom personnel / sujet"],3,"Elles est un pronom personnel, sujet du verbe semblent.");
gq("gclass",2,"« La lecture du roman plaît. » Nature de du roman ?",["Groupe prépositionnel","Complément du nom","COD","Adverbe"],0,"Du roman est un groupe prépositionnel (de + le roman) ; sa fonction est complément du nom lecture.",{1:"Fonction donnée à la place de la nature du groupe"});
gq("gclass",2,"Dans « Le bleu est ma couleur préférée », quelle est la nature de bleu ?",["Adjectif épithète","Adverbe","Nom commun","Attribut du sujet"],2,"Ici, bleu est substantivé : précédé de l’article le, il désigne une couleur et fonctionne comme un nom.");
gq("gdet",1,"« Le dossier est prêt. » Nature de le ?",["Pronom personnel","Article défini","Adverbe","Préposition"],1,"Le introduit le nom dossier : article défini.",{0:"Confusion article/pronom"});
gq("gdet",1,"« Je le relis. » Nature de le ?",["Article défini","Pronom personnel","Nom","Déterminant démonstratif"],1,"Le remplace un groupe nominal et est COD de relis.",{0:"Confusion article/pronom"});
gq("gdet",1,"« Cette idée est intéressante. » Nature de cette ?",["Déterminant démonstratif","Pronom démonstratif","Adjectif qualificatif","Article indéfini"],0,"Cette accompagne le nom idée ; c’est un déterminant démonstratif.");
gq("gdet",2,"« Celui-ci est intéressant. » Nature de celui-ci ?",["Déterminant","Adverbe","Pronom démonstratif","Nom propre"],2,"Celui-ci désigne un élément sans accompagner un nom : pronom démonstratif.");
gq("gdet",2,"« Leur travail avance. » Nature de leur ?",["Pronom personnel","Article","Adverbe","Déterminant possessif"],3,"Leur accompagne travail et marque le possesseur : déterminant possessif.",{0:"Confusion pronom/déterminant possessif"});
gq("gdet",2,"« Je leur écris. » Nature de leur ?",["Déterminant possessif","Pronom personnel","Adjectif","Nom"],1,"Leur signifie à eux/à elles ; il est pronom personnel COI du verbe écris.");
gq("ginvar",1,"« Elle répond rapidement. » Nature de rapidement ?",["Adverbe","Adjectif","Préposition","Nom"],0,"Rapidement modifie répond et est invariable : adverbe.");
gq("ginvar",1,"« Nous partons avec lui. » Nature de avec ?",["Adverbe","Conjonction de coordination","Préposition","Pronom"],2,"Avec introduit le groupe lui : préposition.");
gq("ginvar",1,"« Je viens, mais je reste peu. » Nature de mais ?",["Préposition","Conjonction de coordination","Adjectif","Pronom"],1,"Mais coordonne deux propositions indépendantes.");
gq("ginvar",2,"« Je reste parce qu’il pleut. » Nature de parce que ?",["Préposition","Adverbe de manière","Conjonction de coordination","Locution conjonctive de subordination"],3,"Parce que introduit une subordonnée causale.");
gq("ginvar",2,"« Elle est très attentive. » Quel mot très modifie-t-il ?",["Elle","Est","Attentive","Aucun"],2,"Très est un adverbe d’intensité qui modifie l’adjectif attentive.");
gq("ginvar",2,"« Avant le cours, je lis. » Nature de avant ?",["Préposition","Conjonction de coordination","Verbe","Pronom"],0,"Avant introduit le groupe nominal le cours. C’est une préposition dans ce contexte.");
gq("gsubject",1,"« Les enfants du voisin jouent. » Quel groupe est sujet de jouent ?",["Du voisin","Les enfants du voisin","Jouent","Le voisin"],1,"Les enfants du voisin est le groupe sujet ; son noyau pluriel enfants commande l’accord.");
gq("gsubject",1,"« Dans la cour courent les élèves. » Quel est le sujet ?",["Dans la cour","Courent","Les élèves","Cour"],2,"Le sujet est inversé : les élèves courent. On peut le remplacer par ils.");
gq("gsubject",1,"Quel verbe est conjugué dans « Elle veut lire » ?",["Veut","Lire","Elle","Veut lire sont deux verbes conjugués"],0,"Veut est conjugué au présent ; lire est à l’infinitif.");
gq("gsubject",2,"« Que veulent les élèves ? » Sujet de veulent ?",["Que","Veulent","Aucun","Les élèves"],3,"Les élèves est sujet inversé ; que est COD de veulent.");
gq("gsubject",2,"« La plupart des élèves ont répondu. » Où se trouve le verbe conjugué ?",["Répondu","Ont répondu","Des élèves","La plupart"],1,"Ont répondu est le verbe répondre au passé composé, avec l’auxiliaire conjugué ont.");
gq("gsubject",2,"« Lire chaque jour enrichit le vocabulaire. » Quel est le sujet ?",["Le vocabulaire","Chaque jour","Lire chaque jour","Enrichit"],2,"Le groupe infinitif lire chaque jour est sujet du verbe enrichit.");
gq("gobjects",1,"« Léo prépare le repas. » Fonction de le repas ?",["COI","COD","Sujet","Attribut"],1,"Léo le prépare : le repas est COD.");
gq("gobjects",1,"« Nina téléphone à son père. » Fonction de à son père ?",["COD","Complément du nom","COI","Sujet"],2,"Téléphoner à quelqu’un : construction indirecte. Nina lui téléphone.");
gq("gobjects",1,"« Il offre un livre à Ana. » Quel est le COD ?",["Un livre","À Ana","Il","Offre"],0,"Il offre quoi ? Un livre. À Ana est le complément d’objet indirect (second).");
gq("gobjects",2,"« Je m’en souviens. » Quelle fonction a en ?",["Sujet","COD","Attribut","COI"],3,"Se souvenir de quelque chose : en reprend ce complément construit avec de.");
gq("gobjects",2,"« Elle les écoute. » Quelle est la fonction de les ?",["Déterminant","COI","COD","Attribut"],2,"Les est un pronom qui remplace directement l’objet du verbe écouter.");
gq("gobjects",2,"« Il donne des conseils aux élèves. » Fonction de aux élèves ?",["COI (complément d’objet second)","COD","Complément du nom conseils","Complément circonstanciel de lieu"],0,"Donner quelque chose à quelqu’un : aux élèves est le complément d’objet indirect second.");
gq("gattr",1,"« Un enfant curieux questionne. » Fonction de curieux ?",["Attribut du sujet","Épithète","COD","Sujet"],1,"Curieux est dans le groupe nominal un enfant curieux : épithète.");
gq("gattr",1,"« L’enfant paraît curieux. » Fonction de curieux ?",["Épithète","COD","Attribut du sujet","Nom"],2,"Curieux caractérise le sujet via le verbe attributif paraît.");
gq("gattr",1,"« Les fleurs deviennent rouges. » Fonction de rouges ?",["Attribut du sujet","Épithète","COI","Sujet"],0,"Rouges est relié au sujet fleurs par deviennent.");
gq("gattr",2,"« Je la trouve juste. » Fonction de juste ?",["Épithète","Attribut du sujet","Adverbe","Attribut du COD"],3,"Juste caractérise la (pronom COD de trouve) : attribut du COD.");
gq("gattr",2,"« Les dossiers difficiles restent sur la table. » Fonction de difficiles ?",["Attribut du sujet","Épithète","COD","Complément circonstanciel"],1,"Difficiles appartient au groupe nominal les dossiers difficiles ; c’est une épithète.");
gq("gattr",2,"« On a élu Léa présidente. » Fonction de présidente ?",["COD","Sujet","Attribut du COD","Complément du nom"],2,"Léa est COD de a élu ; présidente indique la qualité attribuée à Léa.");
gq("gcomp",1,"« Le sac de Zoé est lourd. » Fonction de de Zoé ?",["Complément du nom sac","COI","COD","Sujet"],0,"De Zoé dépend du nom sac, et non du verbe.");
gq("gcomp",1,"« Le soir, elle révise. » Fonction de le soir ?",["COD","Complément circonstanciel de temps","Sujet","Attribut"],1,"Le soir précise quand elle révise et peut être déplacé.");
gq("gcomp",1,"« Il lit dans le jardin. » Fonction de dans le jardin ?",["COI","COD","Complément circonstanciel de lieu","Complément du nom"],2,"Dans le jardin situe l’action de lire.");
gq("gcomp",2,"« La salle de classe est vide. » Fonction de de classe ?",["COI","CC de lieu","Attribut","Complément du nom salle"],3,"De classe précise la nature de la salle ; il dépend du nom salle.");
gq("gcomp",2,"« Grâce à son travail, il progresse. » Quel rapport exprime grâce à son travail ?",["Le temps","La cause","Le but","La concession"],1,"Le travail est présenté comme la cause favorable du progrès.");
gq("gcomp",2,"« Elle lit avec attention. » Fonction de avec attention ?",["Complément du nom","COI","Complément circonstanciel de manière","COD"],2,"Avec attention indique comment elle lit ; il est complément circonstanciel de manière.");
gq("gcoord",1,"« Il pleut ; je rentre. » Comment les propositions sont-elles liées ?",["Juxtaposition","Coordination","Subordination","Il n’y en a qu’une"],0,"Les propositions indépendantes sont séparées par un point-virgule : juxtaposition.");
gq("gcoord",1,"« Il neige et les routes blanchissent. » Quel lien ?",["Juxtaposition","Coordination","Subordination","Complément du nom"],1,"Et coordonne deux propositions indépendantes.");
gq("gcoord",1,"« Elle espère que tu viendras. » Quel lien ?",["Coordination","Juxtaposition","Subordination","Aucun"],2,"Que introduit une proposition dépendant du verbe espère.");
gq("gcoord",2,"« Il ouvre la porte, entre et s’assoit. » Combien de verbes conjugués ?",["Un","Deux","Quatre","Trois"],3,"Ouvre, entre et s’assoit sont trois formes conjuguées.");
gq("gcoord",2,"« Je lis quand j’ai le temps. » Combien de propositions à verbe conjugué ?",["Deux","Une","Trois","Quatre"],0,"Je lis est la principale ; quand j’ai le temps est la subordonnée.");
gq("gcoord",2,"« Il veut partir mais il attend. » Quel groupe contient un infinitif ?",["Il attend","Il veut partir","Mais il","Aucun"],1,"Partir est à l’infinitif, tandis que veut et attend sont conjugués.");
gq("grel",1,"« Le chat que tu vois est noir. » Nature de que tu vois ?",["Complétive","Relative","Circonstancielle","Indépendante"],1,"Que tu vois complète l’antécédent chat ; que est pronom relatif.");
gq("grel",1,"« Je sais que tu viens. » Nature de que tu viens ?",["Relative","Indépendante","Complétive conjonctive","Circonstancielle"],2,"Elle complète le verbe sais. Que est conjonction de subordination.");
gq("grel",1,"« La maison qui domine la vallée est ancienne. » Antécédent de qui ?",["Maison","Vallée","Ancienne","Domine"],0,"La relative qui domine la vallée complète maison.");
gq("grel",2,"« Le message que j’attends arrivera. » Fonction de que dans la relative ?",["Sujet","COI","Attribut","COD"],3,"J’attends le message : que reprend message et est COD de attends.");
gq("grel",2,"« L’élève qui parle est concentré. » Fonction de qui dans la relative ?",["COD","Sujet","COI","Complément circonstanciel"],1,"Qui reprend l’élève et est sujet de parle.");
gq("grel",2,"« Je souhaite que tu réussisses. » Fonction de que tu réussisses ?",["Complément du nom","Sujet","COD du verbe souhaite","Attribut"],2,"Je souhaite cela : la complétive est COD de souhaite.");
gq("gcirc",1,"« Lorsque le cours finit, ils sortent. » La subordonnée exprime…",["Le temps","La cause","Le but","La condition"],0,"Lorsque situe le moment de l’action principale.");
gq("gcirc",1,"« Il reste parce qu’il pleut. » La subordonnée exprime…",["Le but","La cause","La concession","La conséquence"],1,"La pluie motive son maintien : cause.");
gq("gcirc",1,"« Je répète pour que tu comprennes. » La subordonnée exprime…",["Le temps","La conséquence","Le but","La cause"],2,"Pour que introduit le résultat recherché : but.");
gq("gcirc",2,"« Bien qu’il soit fatigué, il travaille. » Relation ?",["Cause","Temps","Condition","Concession"],3,"Bien que introduit un obstacle qui n’empêche pas l’action : concession.");
gq("gcirc",2,"« Si tu viens, nous commencerons. » Relation ?",["Condition","Cause","But","Concession"],0,"La venue est une condition du commencement.");
gq("gcirc",2,"« Il a tant plu que la rivière a débordé. » Relation ?",["Cause","Conséquence","Concession","But"],1,"Le débordement est le résultat de la pluie : conséquence.");

// Le Comptoir : micro-compétences du CRPE bac+5, exercices originaux.
// Les lettres A/B/C indexent les hypothèses d'erreur, et non des diagnostics définitifs.
const MATH={
 mdecimal:{name:"Numération et décimaux",group:"Nombres et calculs",tip:"Aligne les chiffres selon leur rang ; complète les décimaux avec des zéros à droite. Un nombre décimal n'est pas deux entiers séparés.",test:"0,7 = 0,70 > 0,68.",errors:["Comparer les chiffres comme des entiers","Décaler la virgule dans le mauvais sens","Confondre valeur et rang du chiffre"]},
 mfraction:{name:"Fractions et rationnels",group:"Nombres et calculs",tip:"Les fractions représentent des parts d'une même unité. Pour additionner, ramène au même dénominateur ; pour multiplier, multiplie numérateurs et dénominateurs.",test:"2/3 + 1/6 = 4/6 + 1/6 = 5/6.",errors:["Additionner ou soustraire les dénominateurs","Modifier une seule partie de la fraction","Confondre les règles des opérations"]},
 mcalcul:{name:"Calcul et priorités",group:"Nombres et calculs",tip:"Parenthèses, puissances, multiplications/divisions, puis additions/soustractions. À priorité égale, avance de gauche à droite.",test:"12 − 2 × 4 = 4 ; (12 − 2) × 4 = 40.",errors:["Calculer strictement de gauche à droite","Erreur de signe","Confondre les priorités ou les parenthèses"]},
 mdivis:{name:"Divisibilité et arithmétique",group:"Nombres et calculs",tip:"Un multiple de n vaut n × k avec k entier. Pour 3 ou 9, examine la somme des chiffres ; pour 4, les deux derniers chiffres.",test:"264 : 2+6+4=12, donc divisible par 3 ; 64 divisible par 4.",errors:["Confondre diviseur et multiple","Appliquer le mauvais critère de divisibilité","Confondre nombre premier et nombre impair"]},
 mpower:{name:"Puissances, racines et écriture scientifique",group:"Nombres et calculs",tip:"a^n est un produit de n facteurs a. √a désigne la racine non négative. En notation scientifique, le coefficient est entre 1 inclus et 10 exclu.",test:"(−3)²=9 ; −3²=−9 ; 0,0042=4,2 × 10⁻³.",errors:["Confondre puissance et multiplication","Erreur de signe ou d'exposant","Appliquer une règle de racine à tort"]},
 mprop:{name:"Proportionnalité et échelles",group:"Problèmes et grandeurs",tip:"Vérifie qu'il existe un coefficient multiplicateur constant. Reviens à l'unité ou utilise un tableau ; harmonise les unités.",test:"5 objets à 12 € → 2,40 € chacun → 8 objets à 19,20 €.",errors:["Utiliser une différence au lieu d'un rapport","Inverser le coefficient","Assimiler toute relation à une proportion"]},
 mpercent:{name:"Pourcentages et évolutions",group:"Problèmes et grandeurs",tip:"Une part p % vaut p/100 du total. Une hausse de p % multiplie par 1+p/100 ; une baisse par 1−p/100. Les évolutions successives se multiplient.",test:"100 € × 1,20 × 0,80 = 96 €, soit −4 %.",errors:["Confondre remise et prix final","Choisir une mauvaise base de référence","Additionner les taux successifs"]},
 munits:{name:"Conversions, durées et vitesses",group:"Problèmes et grandeurs",tip:"Convertis avant de calculer. 1 h = 60 min ; v=d/t. Un changement d'unité de longueur par 100 change les aires par 10 000 et les volumes par 1 000 000.",test:"90 min = 1,5 h ; 60 km en 1,5 h = 40 km/h.",errors:["Traiter les durées comme des décimaux","Inverser distance, temps et vitesse","Oublier le facteur d'unité"]},
 malgebra:{name:"Expressions, équations et inéquations",group:"Algèbre",tip:"Développe en distribuant à chaque terme. Pour isoler x, effectue la même opération des deux côtés. Une multiplication ou division par un négatif inverse l'inégalité.",test:"3(x−2)=12 → x−2=4 → x=6.",errors:["Oublier un terme dans la distribution","Transformer seulement un membre ou mal isoler x","Oublier l'inversion d'une inégalité"]},
 mfunc:{name:"Fonctions et modélisation",group:"Algèbre",tip:"L'image est le résultat de f(x) ; un antécédent est une valeur de x. Une fonction affine f(x)=ax+b n'est proportionnelle que si b=0.",test:"f(x)=3x+5 : f(2)=11 ; 2 est un antécédent de 11.",errors:["Confondre image et antécédent","Oublier le terme fixe","Confondre fonction affine et proportionnalité"]},
 marea:{name:"Périmètres, aires et angles",group:"Géométrie",tip:"Le périmètre mesure le contour ; l'aire mesure la surface. Utilise des unités carrées et distingue rayon, diamètre, base et hauteur.",test:"Rectangle 5×3 : P=16 cm, A=15 cm².",errors:["Confondre aire et périmètre","Oublier le facteur 1/2 ou le rayon","Erreur sur les propriétés d'angles ou les unités"]},
 msolid:{name:"Volumes et solides",group:"Géométrie",tip:"Prisme/cylindre : aire de base × hauteur ; pyramide/cône : diviser encore par 3. 1 dm³ = 1 L et 1 cm³ = 1 mL.",test:"Cylindre rayon 2, hauteur 3 : V=12π cm³.",errors:["Confondre aire et volume","Oublier un facteur (rayon, hauteur ou tiers)","Erreur de conversion cubique"]},
 mgeo:{name:"Pythagore, Thalès et géométrie",group:"Géométrie",tip:"Pythagore nécessite un triangle rectangle ; sa réciproque permet de le démontrer. Pour Thalès, vérifie alignement et parallélisme puis respecte les côtés correspondants.",test:"Triangle rectangle de côtés 9 et 12 : hypoténuse 15.",errors:["Additionner les longueurs au lieu des carrés","Utiliser le théorème sans vérifier les conditions","Inverser les rapports ou les côtés"]},
 mstats:{name:"Statistiques et lecture de données",group:"Données et numérique",tip:"Trie avant de calculer la médiane. Moyenne pondérée = somme des valeurs × effectifs / effectif total. Étendue = maximum − minimum.",test:"2, 4, 9 : médiane 4, moyenne 5, étendue 7.",errors:["Confondre moyenne, médiane et étendue","Oublier les effectifs ou le dénominateur","Ne pas trier ou mal lire les données"]},
 mprob:{name:"Probabilités et dénombrement",group:"Données et numérique",tip:"En équiprobabilité, divise issues favorables par issues possibles. Pour deux événements indépendants simultanés, multiplie. Pour « au moins un », utilise souvent le complément.",test:"Deux pièces équilibrées : P(au moins une face)=1−1/4=3/4.",errors:["Mal dénombrer les issues","Additionner au lieu de multiplier ou inversement","Confondre événement et événement contraire"]},
 mcode:{name:"Tableur et algorithmique",group:"Données et numérique",tip:"Suis la valeur des variables à chaque étape. Une boucle répète un bloc ; une condition choisit un chemin. Au tableur, le signe $ fixe une référence lors de la recopie.",test:"x=2 ; répéter 3 fois x←x+4 : x=14.",errors:["Ignorer une itération ou une mise à jour","Confondre condition et répétition","Confondre référence absolue et relative"]}
};
for(const [id,m] of Object.entries(MATH))SKILLS[id]={name:m.name,subject:"mathématiques",game:"math",math:true};
// Chaque entrée : réponse exacte, puis trois distracteurs associés à un obstacle explicite.
function mq(k,l,p,correct,wrong,explanation){q(k,l,p,[correct,...wrong.map(x=>x[0])],0,explanation,["",...wrong.map(x=>MATH[k].errors[x[1]])]);}
mq("mdecimal",1,"Quel nombre est le plus grand ?","0,609",[["0,59",0],["0,6",0],["0,096",2]],"Écris 0,609 ; 0,590 ; 0,600 ; 0,096. Compare les dixièmes, centièmes, millièmes.");
mq("mdecimal",1,"Dans 37,482, quelle est la valeur du chiffre 8 ?","0,08",[["8",2],["0,8",2],["0,008",2]],"Le 8 est au rang des centièmes, donc vaut 8/100.");
mq("mdecimal",1,"Quel nombre obtient-on en multipliant 0,036 par 100 ?","3,6",[["0,00036",1],["0,36",1],["36",2]],"Multiplier par 100 décale les rangs de deux positions vers les unités supérieures : 3,6.");
mq("mdecimal",2,"Quel nombre est compris entre 2,39 et 2,4 ?","2,395",[["2,401",0],["2,309",2],["2,49",0]],"2,390 < 2,395 < 2,400. Il existe une infinité de décimaux entre les deux.");
mq("mdecimal",2,"Arrondis 18,957 au dixième.","19,0",[["18,9",2],["18,96",2],["19,1",2]],"Le chiffre des centièmes est 5 : on arrondit le dixième supérieur. 18,9 devient 19,0.");
mq("mdecimal",2,"Quel est le résultat de 4,08 ÷ 0,1 ?","40,8",[["0,408",1],["4,8",2],["408",1]],"Diviser par 0,1 revient à multiplier par 10.");
mq("mfraction",1,"Calcule 3/4 + 1/8.","7/8",[["4/12",0],["4/8",1],["3/32",2]],"3/4 = 6/8. On ajoute 1/8, soit 7/8.");
mq("mfraction",1,"Simplifie 18/24.","3/4",[["3/24",1],["18/4",1],["9/8",1]],"Divise le numérateur ET le dénominateur par 6.");
mq("mfraction",1,"Calcule 5/6 − 1/3.","1/2",[["4/3",0],["4/6",1],["4/9",0]],"5/6 − 2/6 = 3/6 = 1/2.");
mq("mfraction",2,"Calcule 4/5 × 15/8.","3/2",[["19/13",0],["4/8",1],["32/75",2]],"4×15/(5×8)=60/40=3/2.");
mq("mfraction",2,"Calcule 3/7 ÷ 9/14.","2/3",[["27/98",2],["3/14",1],["3/2",2]],"Diviser par 9/14 revient à multiplier par 14/9 : 42/63=2/3.");
mq("mfraction",2,"Une cuve est remplie aux 3/5. On ajoute 1/4 de sa capacité. Quel est le niveau ?","17/20",[["4/9",0],["4/20",1],["3/20",2]],"3/5 = 12/20 ; 1/4 = 5/20. Somme : 17/20.");
mq("mcalcul",1,"Calcule 18 − 3 × 4.","6",[["60",0],["−6",1],["12",2]],"La multiplication est prioritaire : 18 − 12 = 6.");
mq("mcalcul",1,"Calcule (18 − 3) × 4.","60",[["6",2],["−60",1],["15",2]],"La parenthèse vaut 15, puis 15 × 4 = 60.");
mq("mcalcul",1,"Calcule −7 + 12 − 9.","−4",[["4",1],["−28",1],["14",2]],"−7+12=5 ; 5−9=−4.");
mq("mcalcul",2,"Calcule 24 ÷ 6 × 2.","8",[["2",2],["72",0],["4",2]],"Division et multiplication ont la même priorité : (24÷6)×2 = 8.");
mq("mcalcul",2,"Calcule 5 − (−3) × 2.","11",[["−1",1],["16",0],["4",2]],"Le produit vaut −6, donc 5−(−6)=11.");
mq("mcalcul",2,"Calcule 30 − 2 × (3 + 4).","16",[["196",0],["28",2],["−16",1]],"Parenthèse 7, produit 14, différence 16.");
mq("mdivis",1,"Lequel est divisible par 9 ?","351",[["3151",1],["309",1],["90,9",0]],"3+5+1=9 ; 351=9×39. Un test de divisibilité porte sur des entiers.");
mq("mdivis",1,"Quel nombre est premier ?","29",[["21",2],["39",2],["1",2]],"29 n'a pas de diviseur premier inférieur ou égal à √29 (2,3,5) ; 1 n'est pas premier.");
mq("mdivis",1,"Lequel est un diviseur de 48 ?","8",[["96",0],["10",1],["5",1]],"48=8×6. 96 est un multiple de 48.");
mq("mdivis",2,"Quel est le plus petit multiple commun de 12 et 18 ?","36",[["6",0],["30",1],["216",0]],"12=2²×3 ; 18=2×3². Le PPCM vaut 2²×3²=36.");
mq("mdivis",2,"Quel est le plus grand diviseur commun de 84 et 126 ?","42",[["252",0],["21",0],["36",1]],"84=2×42 et 126=3×42 : PGCD=42.");
mq("mdivis",2,"Un nombre s'écrit 10a+5 (a entier positif). Qu'est-ce qui est toujours vrai ?","Il est divisible par 5.",[["Il est premier.",2],["Il est multiple de 10.",1],["Il divise 10.",0]],"10a+5=5(2a+1).");
mq("mpower",1,"Que vaut 2⁵ ?","32",[["10",0],["25",0],["−32",1]],"2×2×2×2×2=32.");
mq("mpower",1,"Que vaut (−4)² ?","16",[["−16",1],["−8",0],["8",0]],"Les parenthèses incluent le signe : (−4)×(−4)=16.");
mq("mpower",1,"Quelle est l'écriture scientifique de 0,00073 ?","7,3 × 10⁻⁴",[["7,3 × 10⁴",1],["73 × 10⁻⁵",1],["0,73 × 10⁻³",1]],"Le coefficient doit être compris entre 1 et 10 (10 exclu), d'où 7,3 × 10⁻⁴.");
mq("mpower",2,"Simplifie 10³ × 10⁻⁵.","10⁻²",[["10⁻¹⁵",0],["10²",1],["10⁸",1]],"Même base : on additionne les exposants 3 + (−5) = −2.");
mq("mpower",2,"Que vaut √(36+64) ?","10",[["14",2],["50",0],["100",2]],"36+64=100 puis √100=10. La racine ne se distribue pas sur une somme.");
mq("mpower",2,"Que vaut (3²)³ ?","729",[["243",0],["18",0],["81",1]],"Une puissance de puissance multiplie les exposants : 3⁶=729.");
mq("mprop",1,"4 kg de pommes coûtent 10 €. Combien coûtent 7 kg au même tarif ?","17,50 €",[["13 €",0],["2,80 €",1],["70 €",1]],"Prix unitaire 10÷4=2,50 € ; 7×2,50=17,50 €.");
mq("mprop",1,"Une carte est au 1:50 000. Que représentent 3 cm ?","1,5 km",[["150 km",1],["150 m",1],["53 km",0]],"3×50 000 cm=150 000 cm=1 500 m.");
mq("mprop",1,"Quel tableau est proportionnel ?","(2, 6), (5, 15), (8, 24)",[["(2, 6), (5, 9), (8, 12)",0],["(2, 5), (5, 8), (8, 11)",0],["(2, 6), (5, 15), (8, 23)",2]],"Dans le premier tableau, chaque deuxième valeur vaut trois fois la première.");
mq("mprop",2,"Pour 12 personnes, il faut 900 g de riz. Pour 18 personnes ?","1 350 g",[["906 g",0],["600 g",1],["1 800 g",2]],"18/12 = 1,5 ; 900×1,5 = 1 350.");
mq("mprop",2,"L'aire d'un carré est-elle proportionnelle à son côté ?","Non : doubler le côté quadruple l'aire.",[["Oui : le côté et l'aire augmentent.",2],["Oui : multiplier par 2 multiplie l'aire par 2.",2],["Non : l'aire diminue.",0]],"A=c² ; si c double, (2c)²=4c².");
mq("mprop",2,"Une maquette à l'échelle 1:20 mesure 12 cm. Quel est l'objet réel ?","2,4 m",[["0,6 cm",1],["24 m",1],["32 cm",0]],"12×20=240 cm=2,4 m.");
mq("mpercent",1,"Une veste de 90 € est soldée de 30 %. Prix final ?","63 €",[["27 €",0],["60 €",1],["117 €",0]],"Remise 0,30×90=27 € ; prix 90−27=63 €.");
mq("mpercent",1,"Dans un groupe de 80, 12 personnes parlent espagnol. Quel pourcentage ?","15 %",[["12 %",1],["6,67 %",1],["85 %",0]],"12/80=0,15, soit 15 %.");
mq("mpercent",1,"Le prix de 60 € augmente de 15 %. Nouveau prix ?","69 €",[["9 €",0],["75 €",1],["51 €",0]],"60×1,15=69.");
mq("mpercent",2,"Après une réduction de 20 %, un article coûte 64 €. Prix initial ?","80 €",[["76,80 €",1],["51,20 €",1],["84 €",0]],"64 représente 80 % du prix initial : 64/0,8=80.");
mq("mpercent",2,"Une augmentation de 10 % suivie d'une augmentation de 20 % donne…","+32 %",[["+30 %",2],["+2 %",2],["+120 %",1]],"1,10×1,20=1,32, soit +32 %.");
mq("mpercent",2,"Un effectif passe de 50 à 60. Quel taux d'évolution ?","+20 %",[["+10 %",1],["+16,7 %",1],["+120 %",0]],"Variation / valeur initiale = (60−50)/50=0,2.");
mq("munits",1,"Convertis 2 h 15 min en heures décimales.","2,25 h",[["2,15 h",0],["2,5 h",0],["135 h",2]],"15 min = 15/60 h = 0,25 h.");
mq("munits",1,"Convertis 7,2 km en mètres.","7 200 m",[["720 m",2],["72 m",2],["0,0072 m",2]],"1 km=1 000 m ; 7,2×1 000=7 200.");
mq("munits",1,"Un vélo parcourt 18 km en 45 min. Quelle vitesse moyenne ?","24 km/h",[["13,5 km/h",1],["40 km/h",0],["0,4 km/h",2]],"45 min=0,75 h ; vitesse=18/0,75=24 km/h.");
mq("munits",2,"Convertis 0,35 m² en cm².","3 500 cm²",[["35 cm²",2],["350 cm²",2],["350 000 cm²",2]],"1 m²=100² cm²=10 000 cm².");
mq("munits",2,"Convertis 72 km/h en m/s.","20 m/s",[["72 m/s",2],["259,2 m/s",1],["2 m/s",2]],"72×1 000/3 600=20 m/s.");
mq("munits",2,"À 5 km/h, combien de temps pour parcourir 12,5 km ?","2 h 30 min",[["2 h 5 min",0],["62,5 h",1],["24 min",1]],"t=d/v=12,5/5=2,5 h=2 h 30.");
mq("malgebra",1,"Développe 3(x+4).","3x+12",[["3x+4",0],["x+12",0],["7x",1]],"Distribue 3 à chacun des termes.");
mq("malgebra",1,"Résous 5x−7=18.","x=5",[["x=11/5",1],["x=25",1],["x=125",1]],"Ajoute 7 : 5x=25 ; divise par 5.");
mq("malgebra",1,"Réduis 4x+3−2x+5.","2x+8",[["10x",0],["2x+2",1],["6x+8",1]],"Regroupe les termes en x et les constantes séparément.");
mq("malgebra",2,"Factorise 6x+9.","3(2x+3)",[["3(2x+9)",0],["6(x+9)",0],["9(x+6)",0]],"Le facteur commun 3 donne 3×2x+3×3.");
mq("malgebra",2,"Résous −2x > 8.","x < −4",[["x > −4",2],["x < 4",1],["x > 4",2]],"Diviser par −2 inverse le sens de l'inégalité.");
mq("malgebra",2,"Un nombre augmenté de son double vaut 42. Quelle équation convient ?","x+2x=42",[["x+2=42",0],["2x=42",1],["x²=42",1]],"Le nombre est x, son double 2x ; leur somme est 42.");
mq("mfunc",1,"Si f(x)=4x+3, quelle est l'image de 5 ?","23",[["20",1],["0,5",0],["12",0]],"f(5)=4×5+3=23.");
mq("mfunc",1,"Si f(x)=2x−4, quel est un antécédent de 10 ?","7",[["16",0],["3",0],["5",1]],"On résout 2x−4=10 : x=7.");
mq("mfunc",1,"Laquelle modélise une situation proportionnelle ?","f(x)=3x",[["f(x)=3x+1",2],["f(x)=x²",2],["f(x)=7",2]],"Une relation proportionnelle est de la forme kx.");
mq("mfunc",2,"Un taxi facture 5 € de prise en charge et 2 € par km. Prix pour x km ?","5+2x",[["5x+2",0],["2x",1],["7x",2]],"Le forfait est constant ; les kilomètres coûtent 2x.");
mq("mfunc",2,"A(x)=50+3x ; B(x)=80+x. Pour quelle valeur les coûts sont-ils égaux ?","15",[["30",1],["65",0],["10",1]],"50+3x=80+x → 2x=30 → x=15.");
mq("mfunc",2,"Pour f(x)=−2x+6, que se passe-t-il quand x augmente de 1 ?","f(x) diminue de 2.",[["f(x) augmente de 6.",1],["f(x) augmente de 2.",0],["f(x) ne change pas.",2]],"Le coefficient directeur est −2 : une unité en x correspond à −2 en image.");
mq("marea",1,"Rectangle 8 cm × 3 cm : périmètre ?","22 cm",[["24 cm",0],["11 cm",0],["22 cm²",2]],"2×(8+3)=22 cm ; l'aire vaut 24 cm².");
mq("marea",1,"Triangle de base 10 cm et de hauteur 6 cm : aire ?","30 cm²",[["60 cm²",1],["16 cm²",0],["30 cm",2]],"A=base×hauteur/2=30 cm².");
mq("marea",1,"Disque de diamètre 8 cm : aire exacte ?","16π cm²",[["64π cm²",1],["8π cm²",0],["16π cm",2]],"Rayon=4 cm ; A=πr²=16π cm².");
mq("marea",2,"Un triangle possède des angles de 37° et 82°. Quel est le troisième ?","61°",[["119°",2],["81°",2],["241°",2]],"La somme des angles du triangle vaut 180°, donc 180−37−82=61.");
mq("marea",2,"Deux rectangles 2×8 et 4×6 cm ont le même périmètre. Compare leurs aires.","16 cm² et 24 cm²",[["20 cm² chacun",0],["20 cm et 20 cm",0],["10 cm² chacun",0]],"P=20 cm pour chacun, mais A=2×8=16 et 4×6=24.");
mq("marea",2,"Cercle de rayon 5 cm : longueur exacte du contour ?","10π cm",[["25π cm",0],["5π cm",1],["10π cm²",2]],"P=2πr=10π cm.");
mq("msolid",1,"Pavé droit 4 cm × 5 cm × 6 cm : volume ?","120 cm³",[["148 cm³",0],["20 cm³",1],["120 cm²",0]],"V=4×5×6=120 cm³.");
mq("msolid",1,"Convertis 2,4 L en cm³.","2 400 cm³",[["24 cm³",2],["240 cm³",2],["2,4 cm³",2]],"1 L=1 dm³=1 000 cm³.");
mq("msolid",1,"Cube d'arête 3 cm : volume ?","27 cm³",[["54 cm³",0],["9 cm³",1],["27 cm²",0]],"V=3³=27 cm³. 54 cm² est l'aire totale.");
mq("msolid",2,"Cône de rayon 3 cm, hauteur 4 cm : volume exact ?","12π cm³",[["36π cm³",1],["4π cm³",1],["12π cm²",0]],"V=πr²h/3=π×9×4/3=12π.");
mq("msolid",2,"Convertis 0,008 m³ en litres.","8 L",[["0,8 L",2],["80 L",2],["8 000 L",2]],"1 m³=1 000 L ; 0,008×1 000=8.");
mq("msolid",2,"On double toutes les dimensions d'un pavé. Son volume est…","Multiplié par 8.",[["Multiplié par 2.",1],["Multiplié par 4.",0],["Multiplié par 6.",1]],"Les trois dimensions doublent : facteur 2³=8.");
mq("mgeo",1,"Triangle rectangle de côtés perpendiculaires 5 cm et 12 cm. Hypoténuse ?","13 cm",[["17 cm",0],["169 cm",0],["7 cm",2]],"c²=25+144=169 ; c=13.");
mq("mgeo",1,"Un triangle de côtés 6, 8 et 11 cm est-il rectangle ?","Non : 6²+8²≠11².",[["Oui : 6+8>11.",1],["Oui : 6²+8²=11².",0],["Oui : tous les triangles à côtés entiers le sont.",1]],"36+64=100 et 11²=121 ; la réciproque ne s'applique pas.");
mq("mgeo",1,"Dans tout triangle, peut-on utiliser a²+b²=c² ?","Non, seulement si le triangle est rectangle avec c pour hypoténuse.",[["Oui, toujours.",1],["Oui, si c est le plus petit côté.",2],["Oui, si les trois côtés sont différents.",1]],"Pythagore requiert un angle droit et identifie l'hypoténuse opposée à cet angle.");
mq("mgeo",2,"Dans ABC, M sur AB, N sur AC, MN parallèle à BC. AM=3, AB=9, AC=12. AN ?","4",[["36",2],["9",2],["15",0]],"AM/AB=AN/AC=1/3 ; AN=12/3=4.");
mq("mgeo",2,"Triangle rectangle : hypoténuse 15, un côté 9. Autre côté ?","12",[["6",0],["24",0],["√306",2]],"Autre côté²=15²−9²=144.");
mq("mgeo",2,"Agrandissement de rapport 1,5 : un segment de 8 cm devient…","12 cm",[["9,5 cm",0],["5,33 cm",2],["18 cm",2]],"Le rapport d'agrandissement multiplie les longueurs : 8×1,5=12.");
mq("mstats",1,"Quelle est la médiane de 9, 2, 4, 15, 1 ?","4",[["9",2],["6,2",0],["14",0]],"Tri : 1,2,4,9,15 ; la troisième valeur est 4.");
mq("mstats",1,"Étendue de 4, 7, 10, 12 ?","8",[["8,25",0],["12",0],["29",1]],"Maximum moins minimum : 12−4=8.");
mq("mstats",1,"Moyenne des valeurs 2, 6, 10 ?","6",[["18",1],["8",0],["10",0]],"(2+6+10)/3=6.");
mq("mstats",2,"Trois élèves ont 8 et deux ont 13. Moyenne du groupe ?","10",[["10,5",1],["50",1],["13",0]],"(3×8+2×13)/5=50/5=10.");
mq("mstats",2,"Médiane de la série 2, 4, 8, 20 ?","6",[["8",2],["4",2],["8,5",0]],"Effectif pair : moyenne des deux valeurs centrales (4+8)/2=6.");
mq("mstats",2,"Sur 30 réponses, 12 sont « oui », 9 « non », 9 « sans avis ». Fréquence de « oui » ?","40 %",[["12 %",1],["60 %",2],["133 %",1]],"12/30=0,4=40 %.");
mq("mprob",1,"Un dé équilibré : probabilité d'un résultat pair ?","1/2",[["1/3",0],["2/3",0],["1/6",0]],"Trois résultats pairs sur six : 2,4,6.");
mq("mprob",1,"Sac : 4 rouges, 3 vertes, 5 bleues. P(non rouge) ?","2/3",[["1/3",2],["8/4",0],["1/2",0]],"Non rouge : 3+5=8 issues sur 12 ; 8/12=2/3.");
mq("mprob",1,"Deux pièces équilibrées indépendantes : P(deux piles) ?","1/4",[["1",1],["1/2",0],["3/4",2]],"P=1/2×1/2=1/4.");
mq("mprob",2,"Deux dés équilibrés : P(somme égale à 7) ?","1/6",[["1/12",0],["1/36",0],["7/12",0]],"6 couples ordonnés favorables sur 36 : 6/36.");
mq("mprob",2,"Deux tirages indépendants, P(succès)=0,3 chacun. P(au moins un succès) ?","0,51",[["0,6",1],["0,09",2],["0,49",2]],"Complément : 1−P(deux échecs)=1−0,7²=0,51.");
mq("mprob",2,"Deux jetons tirés sans remise d'un sac de 2 rouges et 3 bleus. P(deux rouges) ?","1/10",[["4/25",0],["4/5",1],["2/5",0]],"P=2/5×1/4=2/20=1/10 ; le deuxième tirage dépend du premier.");
mq("mcode",1,"x=5. Répéter 4 fois : x←x+3. Valeur finale ?","17",[["12",0],["8",0],["20",1]],"x évolue : 8,11,14,17.");
mq("mcode",1,"x=8. Si x>5 alors x←x−2, sinon x←x+2. Valeur finale ?","6",[["10",1],["8",0],["4",1]],"La condition est vraie, donc seule la première branche s'exécute.");
mq("mcode",1,"Au tableur, quelle formule additionne B2 à B8 ?","=SOMME(B2:B8)",[["=B2+B8",2],["=MOYENNE(B2:B8)",2],["=SOMME(B2;B8)",2]],"Les deux-points désignent une plage continue, pas uniquement ses extrémités.");
mq("mcode",2,"La cellule C2 contient =B2*$A$1. Recopiée en C3, elle devient…","=B3*$A$1",[["=B2*$A$1",2],["=B3*$A$2",2],["=C3*$A$1",2]],"B2 est relative et avance d'une ligne, $A$1 est absolue.");
mq("mcode",2,"x=1. Répéter 3 fois : x←2×x+1. Valeur finale ?","15",[["7",0],["9",0],["8",0]],"Les valeurs successives sont 3,7,15 : chaque étape réutilise le résultat précédent.");
mq("mcode",2,"Un lutin avance de 50 puis tourne de 90° ; le bloc est répété 4 fois. Quel tracé ?","Un carré fermé",[["Un triangle",0],["Une ligne droite",1],["Un pentagone",0]],"Quatre segments de même longueur, quatre angles droits : le tracé revient au point de départ.");
// Cas didactiques : le recul sur les erreurs d'élèves se travaille à l'oral aussi.
WRITING.push(
 {skill:"mgeo",question:"Un triangle a pour côtés 7, 24 et 25 cm. Montre qu'il est rectangle et précise le théorème utilisé.",model:"25 est la plus grande longueur. 7²+24²=49+576=625=25². Par la réciproque du théorème de Pythagore, le triangle est rectangle et son hypoténuse mesure 25 cm.",criteria:["Identifier le plus grand côté","Calculer et comparer les carrés","Citer la réciproque et conclure"]},
 {skill:"mpercent",question:"Un tarif augmente de 25 %, puis diminue de 25 %. Démontre que le tarif initial n'est pas retrouvé.",model:"Pour un prix initial P, le prix final vaut P×1,25×0,75=0,9375P : la baisse réelle est de 6,25 %.",criteria:["Utiliser les deux coefficients","Multiplier les coefficients","Interpréter 0,9375 comme une baisse de 6,25 %"]},
 {skill:"mfraction",question:"Un élève écrit 2/3+1/4=3/7. Explique son erreur et propose une activité pour l'aider.",model:"Il semble additionner numérateurs et dénominateurs. Utiliser deux bandes de même longueur, subdivisées en douzièmes : 2/3=8/12 et 1/4=3/12. On obtient 11/12. Vérifier avec une nouvelle somme.",criteria:["Identifier une hypothèse","Représenter des unités identiques","Prévoir un transfert vers une nouvelle question"]},
 {skill:"mstats",question:"Un élève calcule la moyenne de 3 notes de 8 et 2 notes de 13 en faisant (8+13)/2. Analyse et corrige.",model:"Il oublie les effectifs. Les cinq notes totalisent 3×8+2×13=50 ; la moyenne vaut 10. Vérifier avec une série d'effectifs différents.",criteria:["Identifier l'oubli des effectifs","Calculer la moyenne pondérée","Proposer une vérification"]});

// Extension CRPE 2027 : notions complémentaires, réparties en missions courtes.
function frenchModule(id,name,group,tip,test,rows){
 GRAMMAR[id]={name,group,tip,test};SKILLS[id]={name,subject:"français",game:"polar",grammar:true};
 rows.forEach(([p,a,b,c,d,e],i)=>gq(id,i<3?1:2,p,[a,b,c,d],0,e));
}
function mathModule(id,name,group,tip,test,rows){
 MATH[id]={name,group,tip,test,errors:["Confusion de définition ou de propriété","Erreur de calcul ou de transcription","Raisonnement incomplet ou condition oubliée"]};
 SKILLS[id]={name,subject:"mathématiques",game:"math",math:true};
 rows.forEach(([p,a,b,c,d,e],i)=>mq(id,i<3?1:2,p,a,[[b,0],[c,1],[d,2]],e));
}
frenchModule("fphrase","Types et formes de phrases","Syntaxe","Distingue le type de phrase (déclaratif, interrogatif, impératif) et ses formes : négative, passive, emphatique, impersonnelle.","« C'est Marie qui vient » : forme emphatique.",[
["« Ferme la porte ! » : type ?","Impératif","Interrogatif","Déclaratif","Passif","Le verbe à l'impératif exprime un ordre."],
["« Le pain est vendu par Léa » : forme ?","Passive","Interrogative","Négative","Emphatique","Le sujet subit l'action ; le complément d'agent indique qui agit."],
["« Il neige » : forme ?","Impersonnelle","Passive","Emphatique","Négative","Il ne désigne ici aucun référent."],
["Transformation passive de « Paul lit ces lettres ».","Ces lettres sont lues par Paul.","Paul est lu par ces lettres.","Ces lettres ont lu Paul.","Ces lettres sont lu.","Le COD devient sujet, avec accord du participe."],
["« Ne viendras-tu pas ? »","Interrogative et négative","Impérative et négative","Déclarative passive","Interrogative affirmative","L'inversion marque l'interrogation ; ne…pas marque la négation."],
["« C'est ce livre que je veux » met en relief…","Le COD","Le sujet","Le verbe","Le COI","Le groupe ce livre est COD de veux ; le tour clivé le met en relief."]
]);
frenchModule("fsub","Interrogatives indirectes, infinitives, participiales","Syntaxe","Repère le mot introducteur, le verbe et son sujet ; une interrogative indirecte rapporte une question ; une participiale peut avoir son sujet propre.","« Je demande où tu vas » : interrogative indirecte.",[
["« Je sais pourquoi elle part » : subordonnée ?","Interrogative indirecte","Relative","Indépendante","Circonstancielle de cause","Elle rapporte une interrogation en dépendant de sais."],
["« J'entends les oiseaux chanter » : chanter est…","Un infinitif","Un participe passé","Un verbe conjugué","Un gérondif","Chanter est à l'infinitif."],
["« Le chat parti, la souris sort » : le chat parti ?","Participiale","Relative","Complétive en que","Interrogative","Le participe a un sujet propre, le chat."],
["Transformation de « Où vas-tu ? » après « Il demande… »","où tu vas.","où vas-tu.","que tu vas où.","où tu vas ?","L'interrogative indirecte ne conserve pas l'inversion ni le point d'interrogation ici."],
["« Il ignore si elle viendra » : si introduit…","Une interrogative indirecte totale","Une condition","Une relative","Une comparaison","Une réponse par oui ou non est attendue."],
["Dans « La nuit tombant, nous sommes rentrés », sujet de tombant ?","La nuit","Nous","Tombant","Rentrés","La nuit est le sujet propre du participe présent."]
]);
frenchModule("fneg","Négation et interrogation au lycée","Syntaxe","La négation totale porte sur la proposition ; la partielle cible un élément. Ne…que exprime une restriction. Distingue interrogation totale, partielle, directe et indirecte.","« Il ne lit que des romans » : restriction.",[
["« Je ne vois personne » : négation ?","Partielle","Restrictive","Totale avec pas","Affirmation","Personne nie un constituant, les personnes vues."],
["« Il ne mange que du pain » exprime…","Une restriction","Une négation totale","Une interrogation","Une opposition","Il mange uniquement du pain."],
["« As-tu compris ? » est une interrogation…","Totale directe","Partielle directe","Indirecte","Rhétorique nécessairement","Une réponse oui/non suffit."],
["« Pourquoi part-il ? » est…","Partielle directe","Totale directe","Indirecte","Déclarative","Pourquoi porte sur la cause."],
["« Je crains qu'il ne parte » : ne est…","Explétif","Une négation totale","Un pronom","Une restriction","Ce ne n'a pas de sens négatif ici."],
["« Je n'ai jamais vu ce film » : mot négatif cible…","Le temps","Le lieu","La cause","Le sujet","Jamais nie toute occurrence temporelle."]
]);
frenchModule("fverb","Morphologie verbale : temps, modes, formes","Conjugaison et orthographe","Identifie radical et terminaison, auxiliaire et participe ; distingue temps simples et composés, indicatif, conditionnel, subjonctif, impératif, infinitif et participe.","« Nous avions fini » : plus-que-parfait.",[
["« Nous finissions » : temps ?","Imparfait","Présent","Passé simple","Futur","La terminaison -issions correspond à l'imparfait."],
["« Ils eurent fini » : temps ?","Passé antérieur","Plus-que-parfait","Passé composé","Futur antérieur","Auxiliaire au passé simple + participe."],
["« Qu'elle vienne ! » : mode ?","Subjonctif","Indicatif","Impératif","Infinitif","Vienne est au subjonctif présent."],
["« Vous aurez compris » : temps ?","Futur antérieur","Conditionnel passé","Passé antérieur","Futur simple","Auxiliaire au futur + participe passé."],
["« Nous vîmes » : temps ?","Passé simple","Imparfait","Présent","Passé composé","Vîmes est le passé simple de voir."],
["« Ayant terminé » est…","Participe composé","Gérondif","Infinitif passé","Indicatif passé composé","Ayant est le participe présent de l'auxiliaire."]
]);
frenchModule("fvalues","Valeurs des temps et des modes","Conjugaison et orthographe","Ne confonds pas identification du temps et valeur en contexte : arrière-plan, premier plan, habitude, vérité générale, anticipation, hypothèse, injonction.","« Tous les jours il lisait » : habitude.",[
["« La terre tourne autour du Soleil » : présent de…","Vérité générale","Narration","Futur","Injonction","La phrase énonce un fait général."],
["« Il dormait quand un bruit retentit » : imparfait ?","Arrière-plan","Action achevée ponctuelle","Ordre","Condition","Il décrit une situation en cours."],
["« Chaque matin, elle courait » : imparfait ?","Habitude","Hypothèse","Antériorité","Premier plan","Chaque matin indique une répétition."],
["« Si j'avais su, je serais venu » : conditionnel passé ?","Irréel du passé","Futur certain","Impératif","Vérité générale","L'action n'a pas eu lieu dans cette hypothèse."],
["« Il dit qu'il viendra » → au passé : Il a dit qu'il…","viendrait","vient","viendra toujours obligatoirement","vînt","Le conditionnel marque le futur dans le passé."],
["« Bien qu'il soit tard, elle continue » : subjonctif ?","Concession","Ordre direct","Certitude future","Habitude","Bien que introduit une concession et appelle le subjonctif."]
]);
frenchModule("fgn","Accords dans le groupe nominal et sujet-verbe","Conjugaison et orthographe","Repère le noyau nominal, genre et nombre ; identifie le sujet du verbe indépendamment de sa position et des noms intercalés.","« Les portes du hall restent ouvertes ».",[
["Choisis la graphie correcte.","Des robes bleues","Des robes bleu","Des robe bleues","Des robes bleus","Bleues s'accorde avec robes."],
["« Au loin ___ les trains »","arrivent","arrive","arriver","arrivés","Le sujet inversé trains est pluriel."],
["« La liste des élèves ___ longue. »","est","sont","être","étant","Le noyau sujet est liste, singulier."],
["« Les élèves et leur maître ___ »","partent","part","parti","partir","Les sujets coordonnés par et forment un pluriel."],
["« Des yeux ___ »","marron","marrons","marronnes","maron","Le nom de couleur marron employé comme adjectif reste invariable."],
["« Une des personnes qui ___ ici »","travaillent","travaille","travailler","travaillé","Qui a pour antécédent personnes, pluriel."]
]);
frenchModule("fpp","Participes passés et formes en -é/-er","Conjugaison et orthographe","Avec être, accord avec le sujet (hors cas pronominaux particuliers) ; avec avoir, accord avec COD antéposé. Pour -é/-er, remplace par un verbe du troisième groupe.","« Les pommes que j'ai prises ».",[
["« Elles sont ___ »","parties","parti","partis","partir","Avec être, accord avec elles."],
["« Ils ont ___ des fruits »","mangé","mangés","manger","mangées","COD après avoir : pas d'accord."],
["« Je vais ___ »","marcher","marché","marchés","marchait","On peut remplacer par partir : infinitif."],
["« Les lettres qu'elle a ___ »","écrites","écrit","écrits","écrire","COD lettres avant avoir."],
["« Elles se sont ___ les mains »","lavé","lavées","lavés","laver","Le COD les mains est après ; se est COI."],
["« Elles se sont ___ » (parler)","parlé","parlées","parlés","parler","Parler à quelqu'un : se est COI, pas d'accord."]
]);
frenchModule("forth","Homophones, orthographe lexicale et ponctuation","Conjugaison et orthographe","Utilise les familles de mots et les substitutions grammaticales ; la ponctuation structure le sens. Distingue accents, doubles consonnes et lettres muettes.","« a » → « avait » ; « à » est une préposition.",[
["« Il ___ mangé »","a","à","as","ah","Il avait mangé : auxiliaire avoir."],
["« Ils ___ levés »","se sont","ce sont","se son","ce son","Se est pronom réfléchi ; sont auxiliaire."],
["Orthographe correcte ?","Acquérir","Aquerir","Acquérrir","Aquérir","Acquérir s'écrit avec cq."],
["« ___ soient les circonstances »","Quelles que","Quelque","Quelques","Quelle que","Quel s'accorde avec circonstances féminin pluriel."],
["« Il ___ est allé » (de ce lieu)","s'en","sans","sens","sent","S'en associe se et en."],
["Dans « Mangeons, les enfants ! », la virgule isole…","L'apostrophe","Le COD","Le sujet grammatical","Un complément du nom","Les enfants sont les destinataires, non l'objet du verbe."]
]);
frenchModule("flex","Morphologie lexicale et étymologie","Lexique","Distingue base, préfixe, suffixe, composition, famille et emprunt. L'étymologie éclaire l'histoire d'un mot sans déterminer seule son sens actuel.","Imprévisible : im- + prévisible, négation.",[
["Dans « relire », re- indique…","Répétition","Négation","Lieu","Diminution","Relire signifie lire de nouveau."],
["« Lavable » : suffixe -able exprime…","Possibilité","Action passée","Opposition","Quantité","Lavable : qui peut être lavé."],
["« Porte-monnaie » est formé par…","Composition","Suffixation seule","Préfixation seule","Conversion","Deux mots sont assemblés."],
["Même famille morphologique que « terre » ?","Terrien","Terrible","Terme","Taire","Terrien est dérivé de terre."],
["« Impossible » : im- est une variante de…","in-","re-","a-","pré-","Le préfixe négatif in- s'assimile devant p."],
["« Téléphone » associe des éléments grecs évoquant…","Distance et voix","Temps et écriture","Eau et forme","Terre et lumière","Télé- signifie loin ; -phone renvoie au son ou à la voix."]
]);
frenchModule("fsem","Relations de sens et niveaux de langue","Lexique","Distingue synonymie en contexte, antonymie, polysémie, homonymie, hyperonymie et champ lexical ; adapte le registre à la situation.","Rose : fleur ou couleur (polysémie).",[
["Hyperonyme de chêne ?","Arbre","Forêt","Feuille","Bouleau","Arbre désigne une catégorie qui contient le chêne."],
["Antonyme de lucide ?","Aveuglé","Clairvoyant","Attentif","Raisonnable","Au figuré, aveuglé s'oppose à lucide."],
["« Bouquin » par rapport à « livre » : registre ?","Familier","Soutenu","Scientifique","Archaïque","Bouquin appartient au registre familier."],
["« La tête » (du corps) et « la tête » (d’un clou) illustrent…","La polysémie","L'antonymie","La dérivation","L'hyperonymie","Un même mot a plusieurs sens."],
["« Ver, verre, vert » sont…","Homophones","Synonymes","Antonymes","Dérivés","Même prononciation, sens et graphies différents."],
["« Brise, rafale, tempête » constituent…","Un champ lexical du vent","Une seule famille morphologique","Des antonymes","Un seul mot polysémique","Les mots appartiennent au même domaine de sens."]
]);
frenchModule("ftext","Cohérence textuelle, reprises et discours rapporté","Lecture et écriture","Suis les référents, connecteurs, enchaînements temporels et énonciation. Distingue discours direct, indirect et indirect libre.","« Elle dit qu'elle viendra » : indirect.",[
["« Toutefois » marque…","Une opposition","Une cause","Une succession","Une conséquence","Toutefois introduit une nuance oppositive."],
["« Léa prend son sac. Elle part. » Elle reprend…","Léa","Sac","Part","Son","Le pronom personnel reprend le référent Léa."],
["« Il pleut, donc je reste » : donc ?","Conséquence","Cause","Concession","But","Rester est présenté comme conséquence."],
["« Il dit : je reviendrai » → indirect au passé.","Il a dit qu'il reviendrait.","Il a dit : je reviendrai.","Il a dit qu'il revient hier.","Il a dit de reviendrait.","Le pronom et le temps sont adaptés."],
["« Il était furieux. Pourquoi fallait-il toujours attendre ? » : effet possible ?","Discours indirect libre","Citation directe nécessairement","Dialogue explicite","Discours narrativisé uniquement","La voix du personnage affleure sans verbe introducteur."],
["Dans « Paul a perdu son parapluie. Cet objet lui était précieux », cet objet est…","Une reprise nominale","Une ellipse du verbe","Un connecteur","Un adverbe","Le groupe nominal reprend parapluie."]
]);
frenchModule("flit","Lecture littéraire : récit, théâtre, poésie, argumentation","Lecture et écriture","Appuie toute interprétation sur un indice précis. Distingue narrateur et auteur, focalisation, genre, procédés stylistiques et effets de sens.","« La mer rugit » : personnification.",[
["Une didascalie sert à…","Indiquer des éléments de mise en scène","Définir une rime","Identifier l'auteur du récit","Formuler une thèse","Les didascalies renseignent le jeu, les gestes, le décor."],
["« Cette nouvelle m'a brisé le cœur » : procédé ?","Métaphore","Litote","Anaphore","Onomatopée","L'expression transpose la souffrance morale en brisure matérielle."],
["La focalisation interne donne accès…","Au point de vue d'un personnage","À toutes les pensées nécessairement","À l'auteur réel","Uniquement aux dialogues","Le lecteur perçoit à travers un personnage."],
["« Je meurs de faim » : figure ?","Hyperbole","Antithèse","Euphémisme","Gradation nécessaire","L'exagération intensifie la faim."],
["Des rimes ABAB sont…","Croisées","Plates","Embrassées","Libres nécessairement","Les sons alternent."],
["Un texte défend une thèse à l'aide de raisons : visée dominante ?","Argumentative","Descriptive","Injonctive uniquement","Narrative uniquement","Les arguments servent à faire adhérer à une position."]
]);
frenchModule("fread","Compréhension fine et inférences","Lecture et écriture","Distingue explicite, implicite et interprétation ; justifie une inférence par des indices convergents. Compare point de vue et intention.","« Ses chaussures dégoulinaient » suggère une exposition à l'eau.",[
["« Lina replia son parapluie en entrant. » Que sait-on explicitement ?","Elle replie son parapluie.","Il a plu exactement dix minutes.","Elle est en retard.","Elle est triste.","Seule l'action de replier est énoncée."],
["« Il consulta trois fois l'horloge, puis soupira. » Inférence plausible ?","Il s'impatiente.","Il est forcément malade.","Il ignore l'heure.","Il rit.","La répétition et le soupir suggèrent l'impatience."],
["Une interprétation solide doit…","S'appuyer sur le texte","Reposer uniquement sur le goût personnel","Répéter le texte","Deviner la biographie","Les indices justifient le sens proposé."],
["« Même Zoé a réussi » présuppose…","Sa réussite était peu attendue.","Personne n'a réussi.","Zoé a échoué.","Zoé est absente.","Même signale un cas présenté comme peu probable."],
["« Il prétend être innocent » : le verbe souligne…","Une prise de distance envers l'affirmation","Une certitude du narrateur","Un ordre","L'impossibilité grammaticale","Prétendre peut signaler une réserve."],
["Deux personnages racontent différemment un événement. On doit…","Comparer leurs points de vue et indices","Choisir automatiquement le premier","Confondre auteur et narrateur","Ignorer les contradictions","Les narrateurs peuvent avoir des perspectives et intérêts distincts."]
]);
frenchModule("farg","Argumentation, synthèse et expression écrite","Lecture et écriture","Réponds au problème posé, organise une progression d'idées, donne des exemples analysés, articule les paragraphes et relis la langue.","Idée → argument → exemple → analyse.",[
["Une problématique efficace…","Pose une tension ou question précise","Répète le sujet sans question","Annonce uniquement une citation","Donne seulement son opinion","Elle oriente le développement."],
["Le rôle d'un exemple dans un argument est…","D'étayer et d'éclairer l'idée","De remplacer toute justification","De décorer le paragraphe","D'allonger la copie","L'exemple doit être relié à l'argument."],
["« Certes…, néanmoins… » permet…","De concéder puis nuancer","D'énumérer uniquement","De dater","De définir","La concession reconnaît une objection avant de la dépasser."],
["Une introduction comporte idéalement…","Cadrage, problème et démarche","Un résumé de toute la conclusion","Une liste de citations sans lien","Un jugement sans justification","L'introduction situe et organise la réponse."],
["La paraphrase consiste à…","Redire sans analyser","Construire une objection","Démontrer une interprétation","Mettre en relation deux exemples","Reformuler sans expliciter la portée reste insuffisant."],
["Une conclusion efficace…","Répond au problème à partir du raisonnement","Introduit un argument central inédit","Répète mot à mot le sujet","Énumère des exemples sans lien","Elle clôt la démonstration."]
]);
frenchModule("fdid","Didactique : oral, lecture, écriture et langue (cycles 1–3)","Didactique","Identifie l'obstacle à partir d'une production, formule un objectif mesurable, propose une activité puis un critère d'évaluation. Distingue décodage, fluence, compréhension et production.","Un élève décode sans comprendre : travailler les inférences et le lexique.",[
["Au cycle 1, syllabation orale : objectif ?","Conscience phonologique","Orthographe lexicale exhaustive","Lecture silencieuse autonome","Analyse du COD","Segmenter les mots oralement prépare le code."],
["Au CP, associer /m/ au graphème m relève…","Du principe alphabétique","De l'interprétation littéraire seule","De l'accord du sujet","De la production de récit","Le code relie phonèmes et graphèmes."],
["Un élève lit juste mais très lentement. Priorité ?","Automatiser le décodage et la fluence","Élargir seulement le vocabulaire","Supprimer la lecture orale","Évaluer uniquement l'orthographe","La fluence se travaille avec des lectures répétées et guidées."],
["Pour travailler la compréhension implicite…","Faire verbaliser les indices du texte","Faire recopier le passage","Donner systématiquement la réponse","Évaluer seulement la vitesse","La verbalisation rend les inférences explicites."],
["Un élève produit un récit désordonné. Remédiation ?","Planifier puis réviser avec une trame","Corriger seulement les accents","Demander un texte plus long immédiatement","Noter sans retour","La planification et la révision structurent l'écrit."],
["En grammaire, une manipulation pertinente est…","Transformer puis expliciter ce qui change","Mémoriser sans contexte uniquement","Supprimer tous les verbes","Deviner la réponse","La manipulation permet de vérifier un critère syntaxique."]
]);
mathModule("mreal","Ensembles de nombres, intervalles et valeur absolue","Nombres et calculs","Distingue N, Z, D, Q et R ; la valeur absolue est une distance à zéro. Un intervalle ouvert exclut sa borne.","−3 ∈ Z et Q ; |−3|=3.",[
["Lequel n'est pas rationnel ?","√2","−4","0,125","2/7","√2 est irrationnel."],
["Lequel est rationnel non décimal ?","1/3","3/8","−4","0,25","1/3 a une écriture décimale infinie périodique."],
["|−8| vaut…","8","−8","0","64","La distance de −8 à 0 vaut 8."],
["x ∈ [−2 ; 5[ : quel nombre est exclu ?","5","−2","0","4,9","Le crochet ouvert à droite exclut 5."],
["|x−3| ≤ 2 équivaut à…","x ∈ [1 ; 5]","x ∈ [−2 ; 2]","x ≥ 5","x ≤ 1","La distance à 3 est inférieure ou égale à 2."],
["Encadrement de √20 entre deux entiers consécutifs ?","4 < √20 < 5","3 < √20 < 4","5 < √20 < 6","9 < √20 < 10","16 < 20 < 25."]
]);
mathModule("mrel","Nombres relatifs, calcul mental et ordre de grandeur","Nombres et calculs","Additionne ou soustrais des relatifs en tenant compte du signe ; multiplie/divise avec la règle des signes. Estime avant le calcul.","−7−(−3)=−4.",[
["−8 + 5 =","−3","3","−13","13","On se déplace de 5 vers la droite depuis −8."],
["−6 × (−4) =","24","−24","−10","10","Deux facteurs négatifs donnent un produit positif."],
["−12 ÷ 3 =","−4","4","−36","−9","Un quotient de signes opposés est négatif."],
["Ordre de grandeur de 19,8 × 49,9 ?","1 000","100","10 000","70","20 × 50 ≈ 1 000."],
["−5−(−9) =","4","−14","14","−4","Soustraire −9 revient à ajouter 9."],
["2−3×(−4) =","14","−4","4","−10","Le produit vaut −12 ; 2−(−12)=14."]
]);
mathModule("mfactor","Factorisation, identités remarquables, produit nul","Algèbre","Développe ou factorise en préservant l'égalité ; utilise les identités remarquables et la règle du produit nul.","x²−9=(x−3)(x+3).",[
["Factorise 6x+9.","3(2x+3)","3(2x+9)","6(x+9)","9(x+6)","Le facteur commun est 3."],
["(x+4)² =","x²+8x+16","x²+16","x²+4x+16","2x+16","Le double produit est 2×x×4."],
["(x−5)(x+5) =","x²−25","x²+25","x²−10x+25","x²−5","Différence de deux carrés."],
["(x−2)(x+7)=0 : solutions ?","2 et −7","−2 et 7","2 seulement","−7 seulement","Un des deux facteurs est nul."],
["Factorise x²+10x+25.","(x+5)²","(x−5)²","(x+25)²","(x+10)(x+5)","Le terme médian est 2×5x."],
["x²=49 : solutions réelles ?","−7 et 7","7 uniquement","−7 uniquement","24,5","Les deux nombres opposés ont pour carré 49."]
]);
mathModule("msign","Équations, inéquations et quotients","Algèbre","Précise les valeurs interdites ; une équation conserve ses solutions sous transformations équivalentes. Utilise la règle des signes.","2x−4≥0 ⇔ x≥2.",[
["3x+7=22 : x =","5","3","29/3","15","3x=15, donc x=5."],
["−2x>6 équivaut à…","x<−3","x>−3","x<3","x>3","La division par −2 inverse le sens."],
["Valeur interdite de 1/(x−4) ?","4","−4","0","1","Le dénominateur ne peut être nul."],
["(x−1)/(x+2)=0 : x =","1","−2","2","−1","Numérateur nul et dénominateur non nul."],
["Pour x>3, signe de (x−3)(x+1) ?","Positif","Négatif","Nul","Indéterminé","Les deux facteurs sont positifs."],
["2(x+1)=2x+2 : solutions ?","Tous les réels","0 seulement","Aucune","1 seulement","L'égalité est une identité."]
]);
mathModule("mproof","Logique, raisonnement et démonstration","Algèbre","Distingue implication, réciproque, contre-exemple et preuve générale. Un exemple confirme une conjecture sans la démontrer.","Tout multiple de 4 est pair ; 6 réfute la réciproque.",[
["Pour réfuter « tous les impairs sont premiers », choisir…","9","3","5","7","9 est impair et divisible par 3."],
["Si n est pair, n s'écrit…","2k, k entier","2k+1","k/2 pour tout k","n²","La définition donne n=2k."],
["La réciproque de « A implique B » est…","B implique A","Non A implique B","A et B","Non B implique non A","La réciproque échange hypothèse et conclusion."],
["Somme de deux entiers impairs : preuve ?","(2a+1)+(2b+1)=2(a+b+1)","3+5=8 seulement","Tous les nombres sont pairs","Un dessin sans justification","La factorisation établit la parité pour tous a,b entiers."],
["Pour démontrer que 3 divise 6n+9…","6n+9=3(2n+3)","Essayer n=1","6n+9 est impair","6n+9 est toujours premier","Le facteur 3 est explicite pour tout n entier."],
["Un rectangle est-il toujours un carré ?","Non : un rectangle 2×5 est un contre-exemple.","Oui car quatre angles droits.","Oui car quatre côtés.","Impossible à décider.","Les côtés adjacents peuvent avoir des longueurs différentes."]
]);
mathModule("mtransform","Symétries, translations, rotations et homothéties","Géométrie","Les isométries conservent longueurs et angles. Une homothétie de rapport k multiplie les longueurs par |k|, les aires par k².","Rapport 2 : aire ×4.",[
["La symétrie centrale de centre O est une rotation de…","180°","90°","360°","45°","Un demi-tour autour de O."],
["Une translation conserve…","Les longueurs et les angles","Seulement les aires","Seulement la direction verticale","Aucune longueur","Elle déplace sans déformer."],
["Homothétie de rapport 3 : aire ×","9","3","6","27","Les deux dimensions sont multipliées par 3."],
["Homothétie de rapport −2 : longueur ×","2","−2","4","1/2","Une longueur est positive ; facteur absolu."],
["Symétrique de (3;−2) par rapport à l'origine ?","(−3;2)","(3;2)","(−3;−2)","(2;−3)","On oppose les deux coordonnées."],
["Rapport 1/2 : volume ×","1/8","1/2","1/4","2","Les trois dimensions sont divisées par 2."]
]);
mathModule("mplane","Triangles, quadrilatères, constructions et repérage","Géométrie","Utilise les propriétés des figures, l'inégalité triangulaire, les angles et les coordonnées ; ne déduis pas une propriété de l'apparence du dessin.","Triangle 3, 4, 8 impossible : 3+4<8.",[
["Lequel est nécessairement un parallélogramme ?","Un rectangle","Un trapèze quelconque","Un triangle","Un pentagone","Les côtés opposés du rectangle sont parallèles."],
["Triangle isocèle : les angles à la base sont…","Égaux","Toujours droits","Toujours 60°","Supplémentaires","Deux côtés égaux donnent deux angles opposés égaux."],
["Un triangle de côtés 2,3,6 est…","Impossible","Rectangle","Équilatéral","Isocèle","2+3<6 viole l'inégalité triangulaire."],
["Milieu de A(2;4) et B(6;−2) ?","(4;1)","(8;2)","(2;−1)","(4;−1)","Moyenne des abscisses et des ordonnées."],
["Deux triangles ont leurs trois côtés égaux deux à deux. Ils sont…","Superposables","Nécessairement rectangles","Toujours équilatéraux","De rapport 2","Le critère côté-côté-côté garantit l'isométrie."],
["Un quadrilatère dont les diagonales se coupent en leur milieu est…","Un parallélogramme","Nécessairement un carré","Nécessairement un losange","Un triangle","Cette propriété caractérise le parallélogramme."]
]);
mathModule("mtrig","Trigonométrie et triangles semblables","Géométrie","Dans un triangle rectangle, sin=opposé/hypoténuse, cos=adjacent/hypoténuse, tan=opposé/adjacent. Deux triangles semblables ont leurs côtés proportionnels.","cos 60°=1/2.",[
["Dans un triangle rectangle, sin d'un angle aigu =","Opposé/hypoténuse","Adjacent/hypoténuse","Opposé/adjacent","Hypoténuse/opposé","C'est la définition du sinus."],
["tan α =","Opposé/adjacent","Adjacent/hypoténuse","Hypoténuse/adjacent","Adjacent/opposé","La tangente compare les deux côtés de l'angle droit."],
["Triangle rectangle, hypoténuse 10, angle 60°, côté adjacent ?","5","10√3","20","10","10×cos 60°=5."],
["Deux triangles semblables, côtés 3 et 6 correspondants. Rapport ?","2","3","1/3","9","6/3=2."],
["Si tan α=1 pour un angle aigu, α vaut…","45°","30°","60°","90°","Les côtés opposé et adjacent sont égaux."],
["Deux triangles ont deux angles égaux deux à deux. Ils sont…","Semblables","Toujours superposables","Toujours rectangles","Toujours isocèles","Le troisième angle est également égal."]
]);
mathModule("mdid","Didactique des nombres, problèmes et géométrie (cycles 1–3)","Didactique","Analyse les procédures plutôt que le seul résultat. Propose manipulation, représentation, verbalisation puis entraînement et vérification.","0,7 < 0,65 ? Comparer sur une droite et écrire 0,70.",[
["Un enfant récite de 1 à 10 sans dénombrer. Travailler…","La correspondance terme à terme et le cardinal","Les équations","Le tracé du compas","La division décimale","Réciter n'est pas dénombrer ; chaque objet doit être compté une fois."],
["Pour 32−17, un élève calcule 17−2. Observer…","Sa compréhension de la numération et de l'échange","Uniquement son écriture","Son niveau en géométrie","Son vocabulaire littéraire","L'erreur peut révéler un obstacle de valeur positionnelle."],
["Pour introduire 1/4 au cycle 3, proposer…","Une unité partagée en quatre parts égales","Quatre objets de tailles différentes arbitraires","Une règle de calcul seule","Une note avant l'activité","L'égalité des parts est essentielle."],
["Un élève dit qu'un carré incliné n'est pas un carré. Remédiation ?","Comparer des figures tournées et leurs propriétés","Imposer une orientation unique","Apprendre une image par cœur","Supprimer les figures inclinées","Les propriétés sont indépendantes de l'orientation."],
["Pour vérifier le transfert après une remédiation sur la proportionnalité…","Proposer un problème différent avec le même invariant","Répéter la correction mot à mot","Ne faire aucune évaluation","Changer complètement de compétence","Une autre situation permet de vérifier la compréhension."],
["Un élève résout tous les problèmes par addition. Travailler…","Le sens des opérations et la représentation des situations","La vitesse de copie","Seulement les tables","Les angles exclusivement","Le choix d'opération doit découler de la structure du problème."]
]);
frenchModule("fculture","Culture littéraire et artistique du cycle 4","Lecture et écriture","Relie textes et enjeux : construction de soi, relations à autrui, société, monde imaginaire, engagement, information et progrès. Appuie tes références sur des œuvres réellement connues.","Un récit utopique peut questionner la société contemporaine.",[
["Le récit autobiographique explore notamment…","La construction de soi","La mesure des angles","L'effacement nécessaire de tout narrateur","La seule histoire fictive","L'autobiographie interroge mémoire, identité et choix de narration."],
["Une comédie satirique peut servir à…","Dénoncer des travers sociaux par le rire","Interdire toute critique sociale","Énumérer des données","Prouver une identité algébrique","La satire utilise le comique pour mettre en question des comportements."],
["Un poème lyrique exprime souvent…","Des émotions et un rapport au monde","Une démonstration mathématique","Un règlement officiel","Une carte géographique","Le lyrisme explore la subjectivité et les émotions."],
["Un récit d'anticipation peut…","Interroger les conséquences du progrès scientifique","Ne parler que de faits avérés du passé","Exclure toute réflexion politique","Supprimer toute invention","La fiction permet de projeter et questionner des possibles."],
["Pour analyser un article d'opinion, il faut distinguer…","Les faits, leurs sources et les jugements","Uniquement le nombre de mots","La couleur du titre et la vérité","Le lieu et la ponctuation seulement","Les affirmations vérifiables et les prises de position ne se confondent pas."],
["Dans une tragédie, un conflit entre devoir et désir permet d'étudier…","Les dilemmes individuels et collectifs","Uniquement la longueur des vers","La seule biographie de l'auteur","Les règles du calcul littéral","Le conflit dramatique met en tension des valeurs et choix."]
]);
mathModule("mdata","Représentations, tableaux, fréquences et graphiques","Données et numérique","Lis les axes, unités et échelles. Une fréquence vaut effectif de la catégorie divisé par effectif total. Dans un diagramme circulaire, angle=360° × fréquence.","12 sur 40 = 30 %, secteur de 108°.",[
["12 élèves sur 40 : fréquence ?","30 %","12 %","40 %","48 %","12/40=0,3."],
["Dans un diagramme circulaire, un quart vaut…","90°","45°","25°","180°","360/4=90."],
["Un graphique commence à 90 au lieu de 0. Risque ?","Amplifier visuellement les différences","Changer les données numériques","Rendre les pourcentages impossibles","Supprimer tous les écarts","L'échelle peut donner une impression trompeuse."],
["Sur 50 réponses, 15 sont A et 20 B. Les autres représentent…","30 %","35 %","15 %","70 %","Il reste 15 réponses, soit 15/50."],
["Moyenne des valeurs 2 (effectif 3) et 5 (effectif 2) ?","3,2","3,5","7","16","(2×3+5×2)/5=16/5."],
["Secteur de 144° : fréquence ?","40 %","14,4 %","25 %","60 %","144/360=0,4."]
]);
mathModule("mspace","Espace : repérage, patrons et sections","Géométrie","Identifie les solides et leurs propriétés, visualise patrons et coupes. Une section parallèle à une base de prisme est congruente à cette base.","Un cube possède 6 faces, 12 arêtes et 8 sommets.",[
["Nombre d'arêtes d'un cube ?","12","6","8","24","Quatre arêtes sur chaque base et quatre verticales."],
["La section d'un cylindre droit parallèle à sa base est…","Un disque","Un triangle","Un rectangle","Un segment","La coupe a la même forme que la base."],
["Un patron de cube comporte…","Six carrés","Six triangles","Quatre rectangles","Huit carrés","Les six faces sont carrées."],
["Sur un pavé, dimensions 3, 4, 12 : diagonale de l'espace ?","13","19","7","√12","√(9+16+144)=13."],
["Un prisme droit à base triangulaire a…","5 faces","4 faces","6 faces","3 faces","Deux bases triangulaires et trois faces latérales."],
["Coupe d'une sphère par un plan passant par son centre : rayon ?","Celui de la sphère","La moitié","Le double","Zéro","La section est un grand cercle."]
]);
mathModule("mprime","PGCD, nombres premiers et fractions irréductibles","Nombres et calculs","Décompose en facteurs premiers ; le PGCD utilise les facteurs communs aux exposants minimaux. Simplifie numérateur et dénominateur par le même diviseur.","PGCD(24,36)=12 ; 24/36=2/3.",[
["Décomposition en facteurs premiers de 60 ?","2²×3×5","2×3×5","6×10","2³×5","4×3×5=60."],
["PGCD de 18 et 30 ?","6","3","12","90","6 est le plus grand diviseur commun."],
["Fraction irréductible de 42/56 ?","3/4","6/8","21/28","4/3","Division des deux termes par 14."],
["Plus petit multiple commun de 12 et 18 ?","36","6","72","30","36 est divisible par 12 et 18 ; aucun multiple positif inférieur ne l'est."],
["Plus grand nombre de lots identiques avec 48 pommes et 72 poires, sans reste ?","24","12","6","120","PGCD(48,72)=24 ; 2 pommes et 3 poires par lot."],
["Pour qu'une fraction irréductible soit décimale, son dénominateur contient seulement…","Les facteurs premiers 2 et/ou 5","Le facteur 3","Des facteurs premiers impairs","N'importe quels facteurs","Une puissance de 10 ne contient que 2 et 5."]
]);
WRITING.push(
{skill:"farg",question:"Rédige en 8 minutes un paragraphe argumenté : la fiction peut-elle aider à comprendre le réel ? Utilise une œuvre connue et analyse ton exemple.",model:"La fiction donne parfois à voir des mécanismes difficiles à percevoir au quotidien. Dans les Fables de La Fontaine, les animaux rendent visibles des rapports de domination : le loup impose sa force à l'agneau malgré les objections de celui-ci. Le détour imaginaire offre ainsi une grille de lecture des injustices réelles. Il ne faut toutefois pas confondre fiction et témoignage factuel.",criteria:["Thèse explicite","Exemple littéraire précis et analysé","Nuance ou lien au sujet","Syntaxe et orthographe relues"]},
{skill:"fgn",question:"Réécris au pluriel : « La jeune élève, qui avait oublié son cahier, est arrivée en retard et s'est installée près de la fenêtre. » Explique deux accords.",model:"Les jeunes élèves, qui avaient oublié leurs cahiers, sont arrivées en retard et se sont installées près de la fenêtre. Arrivées s'accorde avec élèves féminin pluriel ; avaient s'accorde avec qui, dont l'antécédent est élèves. Le participe oublié ne s'accorde pas avec le COD placé après.",criteria:["Transformation cohérente au pluriel","Accords verbaux corrects","Justification grammaticale de deux accords"]},
{skill:"fvalues",question:"Analyse les temps et leurs valeurs : « Chaque hiver, la rivière gelait. Un matin, la glace se fendit. »",model:"Gelait : indicatif imparfait, valeur d'habitude indiquée par chaque hiver. Se fendit : indicatif passé simple, événement ponctuel de premier plan introduit par un matin.",criteria:["Temps et modes identifiés","Valeur de l'imparfait justifiée","Valeur du passé simple justifiée"]},
{skill:"flex",question:"Analyse la formation et le sens des mots « imprévisible » et « prévisible », puis propose un exemple contextualisé.",model:"Prévisible : base verbale prévoir et suffixe -ible, possibilité ; imprévisible : préfixe négatif im- ajouté à prévisible. Une tempête imprévisible est une tempête que l'on ne pouvait anticiper.",criteria:["Base et suffixe identifiés","Préfixe expliqué","Exemple cohérent"]},
{skill:"fread",question:"« Depuis son arrivée, Nora ne cessait de regarder la porte. Quand la poignée tourna, elle se redressa. » Explique deux inférences plausibles en citant des indices.",model:"Nora attend vraisemblablement quelqu'un : elle regarde la porte sans cesse. Elle paraît attentive ou impatiente, car elle se redresse immédiatement au mouvement de la poignée. Ces indices suggèrent ces interprétations sans prouver son état d'esprit.",criteria:["Deux inférences plausibles","Indices textuels cités","Distinction entre fait et hypothèse"]},
{skill:"fsub",question:"Délimite et analyse les propositions de « Quand la cloche sonna, les élèves qui attendaient dans la cour comprirent que le cours allait commencer. »",model:"Quand la cloche sonna : subordonnée circonstancielle de temps. Les élèves comprirent : principale (avec ses expansions). Qui attendaient dans la cour : relative, antécédent élèves. Que le cours allait commencer : complétive COD de comprirent.",criteria:["Principale identifiée","Circonstancielle et relative identifiées","Complétive et fonction justifiées"]},
{skill:"mprime",question:"Un professeur dispose de 84 crayons et 126 feutres. Il veut former le maximum de lots identiques sans reste. Justifie le nombre de lots et leur composition.",model:"Le nombre de lots doit être diviseur commun de 84 et 126. PGCD(84,126)=42, car 126−84=42 et 84=2×42. On obtient donc 42 lots comportant chacun 2 crayons et 3 feutres.",criteria:["Modélisation par un diviseur commun","PGCD calculé et justifié","Composition et vérification"]},
{skill:"mproof",question:"Démontre que le carré d'un entier impair est impair.",model:"Soit n un entier impair. Il existe un entier k tel que n=2k+1. Alors n²=4k²+4k+1=2(2k²+2k)+1. Comme 2k²+2k est entier, n² est impair.",criteria:["Écriture générale de l'impair","Développement correct","Conclusion par la définition"]},
{skill:"mreal",question:"Traduis |x−4|≤3 en intervalle, justifie graphiquement ou par une phrase et donne un exemple exclu.",model:"La distance de x à 4 est au plus 3. Ainsi 4−3≤x≤4+3, donc x∈[1;7]. Par exemple 8 est exclu car |8−4|=4>3.",criteria:["Sens de la valeur absolue","Intervalle correct","Contre-exemple justifié"]},
{skill:"mtrig",question:"Une échelle de 5 m forme un angle de 60° avec le sol horizontal. Calcule la hauteur atteinte et justifie.",model:"Le mur est vertical ; le triangle est rectangle. La hauteur est le côté opposé à 60° et l'échelle l'hypoténuse. sin 60°=h/5, donc h=5√3/2≈4,33 m.",criteria:["Triangle rectangle identifié","Rapport trigonométrique correct","Résultat avec unité"]},
{skill:"mspace",question:"Un carton cubique de côté 30 cm est rempli à moitié d'eau. Quel volume d'eau en litres ? Justifie les unités.",model:"Volume du cube : 30³=27 000 cm³. La moitié vaut 13 500 cm³. Comme 1 L=1 000 cm³, il reste 13,5 L d'eau.",criteria:["Volume du solide correct","Moitié calculée","Conversion en litres"]},
{skill:"mdid",question:"Une élève de CE2 pense que 1/5 est plus grand que 1/3 parce que 5>3. Propose une hypothèse, un objectif, une activité et une vérification.",model:"Elle applique peut-être la comparaison des entiers aux dénominateurs. Objectif : comprendre que plus le nombre de parts égales d'une même unité augmente, plus chaque part est petite. Découper deux bandes identiques en trois et cinq parts, comparer puis verbaliser. Vérifier avec 1/4 et 1/6.",criteria:["Hypothèse prudente","Objectif précis","Même unité et parts égales","Exercice de transfert"]}
);
for(const [k,g] of Object.entries(GRAMMAR))if(!g.group)g.group="Syntaxe";
frenchModule("foral","Oral, écoute et prise de parole","Lecture et écriture","Adapter son propos à l'auditoire, écouter et reformuler une question, structurer une réponse et s'appuyer sur des éléments précis.","Répondre en trois temps : idée, exemple, justification.",[
["Avant de répondre à une question du jury mal comprise, mieux vaut…","La reformuler pour vérifier le sens","Répondre sur un autre sujet","Ignorer la question","Réciter un texte sans écouter","La reformulation vérifie la compréhension et organise la réponse."],
["Une lecture à voix haute expressive suppose…","Compréhension, groupes de sens et prosodie","Vitesse maximale uniquement","Pauses à chaque mot","Monotonie systématique","Le phrasé et l'intonation servent le sens."],
["Un exposé oral clair commence par…","Annoncer le sujet et l'organisation","Donner tous les détails sans hiérarchie","Lire toutes ses notes mot à mot","Conclure avant d'expliquer","Une structure explicite facilite l'écoute."],
["Pour débattre d'une interprétation littéraire…","Écouter l'objection et y répondre avec des indices","Ne jamais nuancer sa lecture","Interrompre systématiquement","Confondre avis et preuve","Le débat interprétatif confronte les hypothèses au texte."],
["« Je vous ai compris » ne suffit pas à montrer l'écoute. Quelle action l'atteste ?","Reformuler fidèlement le propos","Changer de sujet","Parler plus longtemps","Répéter le dernier mot seulement","Une reformulation rend manifeste la compréhension."],
["Pour évaluer un exposé d'élève, choisir…","Critères de contenu, structure et intelligibilité","Uniquement le volume sonore","Uniquement la mémoire mot à mot","Uniquement l'accent régional","L'évaluation porte sur des compétences explicites."]
]);
frenchModule("fphon","Système phonologique, graphèmes et morphèmes","Conjugaison et orthographe","Distingue phonème (unité sonore distinctive), graphème (unité graphique) et morphème (unité de sens). L'orthographe encode aussi des marques grammaticales silencieuses.","Dans « chat », ch représente généralement /ʃ/.",[
["Dans « chat », le groupe ch représente…","Un phonème","Deux phonèmes","Une syllabe à lui seul","Une terminaison verbale","Ch transcrit ici un son unique /ʃ/."],
["Dans « bateau », eau constitue…","Un graphème pour /o/","Trois phonèmes distincts","Un préfixe","Une terminaison de pluriel","Eau transcrit un seul phonème."],
["Le s de « chats » est notamment…","Un morphogramme grammatical","Un phonème toujours prononcé","Un préfixe","Un accent","Il marque le pluriel à l'écrit sans être prononcé isolément."],
["Quel mot comporte deux syllabes orales ?","Maison","Chat","Train","Loup","Maison se segmente oralement en deux syllabes."],
["Dans « ils parlent », le suffixe verbal -ent est…","Une marque de personne et de nombre non prononcée ici","Un phonème nasal toujours prononcé","Un déterminant","Un préfixe","Il distingue la 3e personne du pluriel à l'écrit."],
["Deux mots ayant le même son final mais des graphies distinctes :","Mot et eau","Chat et chien","Loup et chat","Pain et pomme","Mot et eau se terminent tous deux par /o/."]
]);
mathModule("mroot","Calcul exact, racines et encadrements","Nombres et calculs","Conserve les expressions exactes tant que possible. Pour a,b positifs, √(ab)=√a×√b ; encadre à partir de carrés et distingue troncature et arrondi.","√72=6√2 ; 1,41<√2<1,42.",[
["√50 se simplifie en…","5√2","25√2","10√5","25","50=25×2."],
["√9 × √16 vaut…","12","7","25","144","3×4=12."],
["Arrondi au centième de 3,146 ?","3,15","3,14","3,1","3,146","Le troisième chiffre après la virgule vaut 6."],
["Encadrement de √7 au dixième ?","2,6<√7<2,7","2,5<√7<2,6","3,4<√7<3,5","6,9<√7<7","2,6²=6,76 et 2,7²=7,29."],
["(√3+2)(√3−2) =","−1","1","7","−4","Différence de carrés : 3−4=−1."],
["Plus petite puissance de 2 strictement supérieure à 100 ?","2⁷","2⁶","2⁵","2⁸","2⁶=64 et 2⁷=128."]
]);
mathModule("mrate","Grandeurs composées, débits et masses volumiques","Problèmes et grandeurs","Identifie les rapports entre grandeurs et harmonise les unités. Une grandeur quotient se calcule en divisant les grandeurs pertinentes.","Débit=volume/temps ; masse volumique=masse/volume.",[
["Un robinet fournit 24 L en 3 min. Débit ?","8 L/min","72 L/min","21 L/min","3/24 L/min","24/3=8."],
["Une voiture parcourt 150 km en 2 h. Vitesse moyenne ?","75 km/h","300 km/h","148 km/h","0,013 km/h","Distance divisée par durée."],
["Masse 600 g et volume 200 cm³ : masse volumique ?","3 g/cm³","120 000 g/cm³","0,33 g/cm³","400 g/cm³","600/200=3."],
["Un débit de 2 L/s pendant 1 min 30 produit…","180 L","120 L","260 L","3 L","90 s × 2 L/s=180 L."],
["Une vitesse de 72 km/h vaut…","20 m/s","72 m/s","25,92 m/s","259,2 m/s","72×1000/3600=20."],
["Une carte au 1:25 000 : 4 cm représentent…","1 km","100 m","10 km","25 km","4×25 000=100 000 cm=1 km."]
]);
