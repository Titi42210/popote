// Catalogue des ingrédients.
// clé | singulier | pluriel | unité | rayon | grammes par unité | type
// Rayons : L fruits et légumes, B boucherie et charcuterie, P poissonnerie, C fromages, laitages et frais,
//          E épicerie, M cuisines du monde, S surgelés, A boulangerie, V boissons,
//          F apéritif, Q friandises, G petit-déjeuner, X placard (à vérifier)
// Type : v légume, R viande rouge, C porc et charcuterie, V volaille, P poisson et fruits de mer
window.INGREDIENTS_TXT = `
ail|Ail|Ail|gousse|L|5|
asperge|Asperges vertes|Asperges vertes|g|L|1|v
aubergine|Aubergine|Aubergines||L|280|v
avocat|Avocat|Avocats||L|150|v
basilic|Basilic|Basilic|bouquet|L|0|
betterave|Betterave cuite|Betteraves cuites||L|150|v
blette|Blettes|Blettes|g|L|1|v
brocoli|Brocoli|Brocolis||L|400|v
butternut|Butternut|Butternut|g|L|1|v
carotte|Carotte|Carottes||L|120|v
celeri|Branche de céleri|Branches de céleri||L|60|v
celerirave|Céleri-rave|Céleri-rave|g|L|1|v
champignon|Champignons de Paris|Champignons de Paris|g|L|1|v
chou|Chou blanc|Chou blanc|g|L|1|v
chourouge|Chou rouge|Chou rouge|g|L|1|v
choufleur|Chou-fleur|Choux-fleurs||L|800|v
chouvert|Chou vert frisé|Chou vert frisé|g|L|1|v
ciboulette|Ciboulette|Ciboulette|bouquet|L|0|
citron|Citron|Citrons||L|0|
citronvert|Citron vert|Citrons verts||L|0|
concombre|Concombre|Concombres||L|350|v
coriandre|Coriandre fraîche|Coriandre fraîche|bouquet|L|0|
courgette|Courgette|Courgettes||L|220|v
echalote|Échalote|Échalotes||L|30|v
endive|Endive|Endives||L|150|v
epinard|Pousses d’épinards|Pousses d’épinards|g|L|1|v
fenouil|Fenouil|Fenouils||L|250|v
gingembre|Gingembre frais|Gingembre frais|g|L|0|
haricotvert|Haricots verts|Haricots verts|g|L|1|v
laitue|Salade verte|Salades vertes||L|250|v
mangue|Mangue|Mangues||L|250|
menthe|Menthe|Menthe|bouquet|L|0|
navet|Navet|Navets||L|120|v
oignon|Oignon|Oignons||L|100|v
oignonrouge|Oignon rouge|Oignons rouges||L|100|v
oignonnouveau|Oignons nouveaux|Oignons nouveaux|botte|L|120|v
orange|Orange|Oranges||L|0|
panais|Panais|Panais||L|130|v
patatedouce|Patate douce|Patates douces|g|L|1|v
persil|Persil|Persil|bouquet|L|0|
petitpois|Petits pois|Petits pois|g|S|1|v
poire|Poire|Poires||L|0|
poireau|Poireau|Poireaux||L|170|v
poischiche|Pois chiches|Pois chiches|boîte|E|250|
poivron|Poivron rouge|Poivrons rouges||L|160|v
poivronvert|Poivron vert|Poivrons verts||L|160|v
pomme|Pomme|Pommes||L|0|
pommedeterre|Pommes de terre|Pommes de terre|g|L|1|
potimarron|Potimarron|Potimarron|g|L|1|v
roquette|Roquette|Roquette|g|L|1|v
tomate|Tomate|Tomates||L|120|v
tomatecerise|Tomates cerises|Tomates cerises|g|L|1|v
boeufhache|Bœuf haché|Bœuf haché|g|B|1|R
boeufbraiser|Bœuf à braiser|Bœuf à braiser|g|B|1|R
steak|Bavette ou rumsteck|Bavette ou rumsteck|g|B|1|R
agneau|Épaule d’agneau en morceaux|Épaule d’agneau en morceaux|g|B|1|R
veau|Veau à mijoter|Veau à mijoter|g|B|1|R
merguez|Merguez|Merguez||B|60|R
poulet|Filet de poulet|Filets de poulet|g|B|1|V
cuissepoulet|Cuisse de poulet|Cuisses de poulet||B|220|V
pouletentier|Poulet entier|Poulets entiers||B|1400|V
dinde|Escalope de dinde|Escalopes de dinde|g|B|1|V
canard|Magret de canard|Magrets de canard||B|350|V
filetmignon|Filet mignon de porc|Filet mignon de porc|g|B|1|C
echineporc|Échine de porc|Échine de porc|g|B|1|C
porchache|Porc haché|Porc haché|g|B|1|C
saucisse|Saucisse de Toulouse|Saucisses de Toulouse||B|125|C
chorizo|Chorizo|Chorizo|g|B|1|C
lardon|Lardons|Lardons|g|B|1|C
jambon|Jambon blanc|Jambon blanc|tranche|B|45|C
jambonsec|Jambon cru|Jambon cru|tranche|B|20|C
saumon|Pavé de saumon|Pavés de saumon||P|130|P
cabillaud|Dos de cabillaud|Dos de cabillaud|g|P|1|P
lieu|Filet de lieu noir|Filets de lieu noir|g|P|1|P
truite|Truite fumée|Truite fumée|g|P|1|P
crevette|Crevettes décortiquées|Crevettes décortiquées|g|P|1|P
moule|Moules|Moules|g|P|1|P
thon|Thon au naturel|Thon au naturel|boîte|E|110|P
sardine|Sardines à l’huile|Sardines à l’huile|boîte|E|95|P
oeuf|Œuf|Œufs||C|55|
beurre|Beurre|Beurre|g|C|1|
lait|Lait|Lait|ml|C|1|
creme|Crème fraîche|Crème fraîche|g|C|1|
cremeliquide|Crème liquide|Crème liquide|ml|C|1|
yaourt|Yaourt grec|Yaourt grec|g|C|1|
rape|Emmental râpé|Emmental râpé|g|C|1|
comte|Comté|Comté|g|C|1|
cheddar|Cheddar|Cheddar|g|C|1|
parmesan|Parmesan|Parmesan|g|C|1|
mozzarella|Mozzarella|Mozzarellas||C|125|
feta|Feta|Feta|g|C|1|
chevre|Bûche de chèvre|Bûche de chèvre|g|C|1|
reblochon|Reblochon|Reblochons||C|450|
raclette|Fromage à raclette|Fromage à raclette|g|C|1|
bleu|Fromage bleu|Fromage bleu|g|C|1|
ricotta|Ricotta|Ricotta|g|C|1|
halloumi|Halloumi|Halloumi|g|C|1|
tofu|Tofu ferme|Tofu ferme|g|C|1|
gnocchi|Gnocchis frais|Gnocchis frais|g|C|1|
ravioles|Ravioles du Dauphiné|Ravioles du Dauphiné|g|C|1|
patebrisee|Pâte brisée|Pâtes brisées||C|230|
patefeuilletee|Pâte feuilletée|Pâtes feuilletées||C|230|
patepizza|Pâte à pizza|Pâtes à pizza||C|260|
painburger|Pain à burger|Pains à burger||A|0|
painhotdog|Pain à hot-dog|Pains à hot-dog||A|0|
painpita|Pain pita|Pains pita||A|0|
paindemie|Pain de mie|Pain de mie|tranche|A|0|
paincampagne|Pain de campagne|Pain de campagne|tranche|A|0|
baguette|Baguette|Baguettes||A|0|
tortilla|Tortilla de blé|Tortillas de blé||M|0|
tortillamais|Tortilla de maïs|Tortillas de maïs||M|0|
spaghetti|Spaghettis|Spaghettis|g|E|1|
penne|Penne|Penne|g|E|1|
coquillettes|Coquillettes|Coquillettes|g|E|1|
tagliatelle|Tagliatelles|Tagliatelles|g|E|1|
lasagne|Feuilles de lasagnes|Feuilles de lasagnes|g|E|1|
riz|Riz basmati|Riz basmati|g|E|1|
rizrond|Riz à risotto|Riz à risotto|g|E|1|
semoule|Semoule|Semoule|g|E|1|
boulgour|Boulgour|Boulgour|g|E|1|
quinoa|Quinoa|Quinoa|g|E|1|
polenta|Polenta|Polenta|g|E|1|
lentille|Lentilles vertes|Lentilles vertes|g|E|1|
lentillecorail|Lentilles corail|Lentilles corail|g|E|1|
haricotrouge|Haricots rouges|Haricots rouges|boîte|E|250|
haricotblanc|Haricots blancs|Haricots blancs|boîte|E|250|
haricotnoir|Haricots noirs|Haricots noirs|boîte|M|250|
mais|Maïs|Maïs|boîte|E|140|v
tomateboite|Tomates concassées|Tomates concassées|boîte|E|400|v
coulis|Coulis de tomate|Coulis de tomate|ml|E|1|v
concentre|Concentré de tomate|Concentré de tomate|cs|E|0|
olive|Olives|Olives|g|E|1|
cornichon|Cornichons|Cornichons||E|0|
capre|Câpres|Câpres|cs|E|0|
tomatesechee|Tomates séchées|Tomates séchées|g|E|1|
pesto|Pesto|Pesto|g|E|1|
pruneau|Pruneaux|Pruneaux|g|E|0|
raisinsec|Raisins secs|Raisins secs|g|E|0|
amande|Amandes effilées|Amandes effilées|g|E|0|
noix|Cerneaux de noix|Cerneaux de noix|g|E|0|
cajou|Noix de cajou|Noix de cajou|g|F|0|
cacahuete|Cacahuètes|Cacahuètes|g|F|0|
chapelure|Chapelure|Chapelure|g|E|0|
vinblanc|Vin blanc sec|Vin blanc sec|ml|V|0|
vinrouge|Vin rouge|Vin rouge|ml|V|0|
cidre|Cidre brut|Cidre brut|ml|V|0|
laitcoco|Lait de coco|Lait de coco|ml|M|1|
nouilleriz|Nouilles de riz|Nouilles de riz|g|M|1|
nouilleoeuf|Nouilles aux œufs|Nouilles aux œufs|g|M|1|
galetteriz|Galette de riz|Galettes de riz||M|0|
curryrouge|Pâte de curry rouge|Pâte de curry rouge|cs|M|0|
beurrecacahuete|Beurre de cacahuète|Beurre de cacahuète|cs|M|0|
tahini|Tahini|Tahini|cs|M|0|
harissa|Harissa|Harissa|cc|M|0|
nuocmam|Sauce nuoc-mâm|Sauce nuoc-mâm|cs|M|0|P
sesame|Graines de sésame|Graines de sésame|cs|M|0|
citronconfit|Citron confit|Citrons confits||M|0|
frites|Frites|Frites|g|S|1|
galettesarrasin|Galette de sarrasin|Galettes de sarrasin||A|0|
soja|Sauce soja|Sauce soja|cs|X|0|
miel|Miel|Miel|cs|X|0|
moutarde|Moutarde|Moutarde|cs|X|0|
mayonnaise|Mayonnaise|Mayonnaise|cs|X|0|
ketchup|Ketchup|Ketchup|cs|X|0|
huileolive|Huile d’olive|Huile d’olive|cs|X|0|
huile|Huile neutre|Huile neutre|cs|X|0|
vinaigre|Vinaigre|Vinaigre|cs|X|0|
farine|Farine|Farine|g|X|0|
sucre|Sucre|Sucre|cs|X|0|
maizena|Fécule de maïs|Fécule de maïs|cs|X|0|
bouillon|Bouillon cube|Bouillons cubes||X|0|
curry|Curry en poudre|Curry en poudre|cs|X|0|
cumin|Cumin|Cumin|cc|X|0|
paprika|Paprika|Paprika|cc|X|0|
curcuma|Curcuma|Curcuma|cc|X|0|
cannelle|Cannelle|Cannelle|cc|X|0|
rashanout|Ras el-hanout|Ras el-hanout|cs|X|0|
piment|Piment doux en poudre|Piment doux en poudre|cc|X|0|
herbes|Herbes de Provence|Herbes de Provence|cs|X|0|
origan|Origan|Origan|cc|X|0|
thym|Thym|Thym|brin|X|0|
laurier|Feuille de laurier|Feuilles de laurier||X|0|
muscade|Noix de muscade|Noix de muscade|pincée|X|0|
saumonfume|Saumon fumé|Saumon fumé|g|P|1|P
fromagefrais|Fromage frais ail et fines herbes|Fromage frais ail et fines herbes|g|C|1|
ananas|Ananas en morceaux|Ananas en morceaux|g|E|0|
edamame|Edamames écossés|Edamames écossés|g|S|1|
brick|Feuille de brick|Feuilles de brick||C|0|
miso|Pâte de miso|Pâte de miso|cs|M|0|
saucehuitre|Sauce huître|Sauce huître|cs|M|0|P
artichaut|Cœur d’artichaut|Cœurs d’artichaut|g|S|1|v
bananeplantain|Banane plantain|Bananes plantain||L|0|
abricotsec|Abricots secs|Abricots secs|g|E|0|
aneth|Aneth|Aneth|bouquet|L|0|
siroperable|Sirop d’érable|Sirop d’érable|cs|G|0|
choucroute|Choucroute cuite|Choucroute cuite|g|C|1|v
saucissefumee|Saucisse fumée|Saucisses fumées||B|250|C
sarrasin|Graines de sarrasin|Graines de sarrasin|g|E|1|
fusilli|Fusilli|Fusilli|g|E|1|
farfalle|Farfalle|Farfalle|g|E|1|
rigatoni|Rigatoni|Rigatoni|g|E|1|
linguine|Linguine|Linguine|g|E|1|
cannelloni|Cannellonis à garnir|Cannellonis à garnir|g|E|1|
crozet|Crozets|Crozets|g|E|1|
tortellini|Tortellinis au fromage|Tortellinis au fromage|g|C|1|
potbolo|Sauce bolognaise Barilla|Sauce bolognaise Barilla|pot|E|100|R
potcontadino|Ragù Contadino Barilla|Ragù Contadino Barilla|pot|E|66|C
potbasilic|Sauce tomate basilic Barilla|Sauce tomate basilic Barilla|pot|E|350|v
potarrabbiata|Sauce arrabbiata Barilla|Sauce arrabbiata Barilla|pot|E|350|v
potnapo|Sauce napolitaine Barilla|Sauce napolitaine Barilla|pot|E|350|v
potricotta|Sauce tomate ricotta Barilla|Sauce tomate ricotta Barilla|pot|E|300|v
pestorosso|Pesto rosso Barilla|Pesto rosso Barilla|g|E|1|
pestonoix|Pesto ricotta et noix Barilla|Pesto ricotta et noix Barilla|g|E|1|
mascarpone|Mascarpone|Mascarpone|g|C|1|
burrata|Burrata|Burratas||C|125|
fourme|Fourme de Montbrison ou d’Ambert|Fourme de Montbrison ou d’Ambert|g|C|1|
sarasson|Sarasson (ou fromage blanc)|Sarasson (ou fromage blanc)|g|C|1|
tomefraiche|Tome fraîche|Tome fraîche|g|C|1|
montdor|Mont d’Or|Monts d’Or||C|500|
quenelle|Quenelle nature|Quenelles nature||C|80|
volauvent|Croûte de vol-au-vent|Croûtes de vol-au-vent||A|0|
radis|Radis|Radis|botte|L|200|v
flageolet|Flageolets|Flageolets|boîte|E|250|
poivre|Poivre du moulin|Poivre du moulin|cc|X|0|
palourde|Palourdes|Palourdes|g|P|1|P
stjacques|Noix de Saint-Jacques|Noix de Saint-Jacques||P|30|P
saucissoncuire|Saucisson à cuire|Saucissons à cuire||B|600|C
diot|Diot|Diots||B|125|C
porcdemisel|Petit salé (porc demi-sel)|Petit salé (porc demi-sel)|g|B|1|C
rotiporc|Rôti de porc|Rôti de porc|g|B|1|C
cotedeporc|Côte de porc|Côtes de porc||B|180|C
boudinnoir|Boudin noir|Boudins noirs||B|125|C
rotiboeuf|Rôti de bœuf|Rôti de bœuf|g|B|1|R
filetboeuf|Filet de bœuf|Filet de bœuf|g|B|1|R
gigot|Gigot d’agneau|Gigot d’agneau|g|B|1|R
sourisagneau|Souris d’agneau|Souris d’agneau||B|350|R
paupiette|Paupiette de veau|Paupiettes de veau||B|150|R
lapin|Lapin en morceaux|Lapin en morceaux|g|B|1|V
pintade|Pintade|Pintades||B|1300|V
cuissecanard|Cuisse de canard|Cuisses de canard||B|300|V
confitcanard|Cuisse de canard confite|Cuisses de canard confites||B|250|V
patefine|Pâte à tarte flambée|Pâtes à tarte flambée||C|260|
munster|Munster|Munster|g|C|1|
bouillonvolaille|Bouillon cube de volaille|Bouillons cubes de volaille||X|0|V
steakhache|Steak haché frais|Steaks hachés frais||B|125|R
steaksurgele|Steak haché surgelé|Steaks hachés surgelés||S|100|R
levure|Levure boulangère sèche|Levure boulangère sèche|g|X|0|
sucrepoudre|Sucre en poudre|Sucre en poudre|g|X|0|
sucrevanille|Sucre vanillé|Sucre vanillé|sachet|X|0|
sel|Sel|Sel|pincée|X|0|
eau|Eau tiède|Eau tiède|ml|X|0|
levurefraiche|Levure boulangère fraîche|Levure boulangère fraîche|g|C|0|
selfin|Sel fin|Sel fin|g|X|0|
levurechimique|Levure chimique|Levure chimique|sachet|X|0|
olivesvertes|Olives vertes dénoyautées|Olives vertes dénoyautées|g|E|1|
jambonde|Jambon blanc (en dés)|Jambon blanc (en dés)|g|B|1|C
sucreroux|Sucre roux|Sucre roux|g|X|0|
chocolait|Chocolat au lait|Chocolat au lait|g|Q|1|
chocoblanc|Chocolat blanc|Chocolat blanc|g|Q|1|
dindeentiere|Dinde entière|Dinde entière|g|B|1|V
chapon|Chapon|Chapon|g|B|1|V
oie|Oie|Oie|g|B|1|V
caille|Caille|Cailles||B|180|V
marron|Marrons cuits|Marrons cuits|g|E|1|
foiegras|Foie gras cru de canard|Foie gras cru de canard|g|B|1|V
foiegrasmi|Foie gras mi-cuit|Foie gras mi-cuit|g|B|1|V
chairsaucisse|Chair à saucisse|Chair à saucisse|g|B|1|C
boudinblanc|Boudin blanc|Boudins blancs||B|130|C
saucissecocktail|Saucisses cocktail|Saucisses cocktail|g|B|1|C
carreagneau|Carré d’agneau|Carré d’agneau|g|B|1|R
cotebeuf|Côte de bœuf|Côte de bœuf|g|B|1|R
rotiveau|Rôti de veau|Rôti de veau|g|B|1|R
travers|Travers de porc|Travers de porc|g|B|1|C
jambonos|Jambon à cuire avec l’os|Jambon à cuire avec l’os|g|B|1|C
huitre|Huître|Huîtres||P|10|P
langoustine|Langoustine|Langoustines||P|50|P
homard|Homard|Homards||P|300|P
gambas|Gambas crues|Gambas crues||P|25|P
lotte|Queue de lotte|Queue de lotte|g|P|1|P
bar|Bar entier vidé|Bar entier vidé|g|P|1|P
saumonfilet|Filet de saumon entier|Filet de saumon entier|g|P|1|P
grossel|Gros sel|Gros sel|g|E|1|
oeufsaumon|Œufs de saumon|Œufs de saumon|g|P|1|P
blini|Blini|Blinis||P|20|
morille|Morilles séchées|Morilles séchées|g|E|1|
cardon|Cardons|Cardons|g|L|1|v
fraise|Fraises|Fraises|g|L|1|
framboise|Framboises|Framboises|g|S|1|
grenade|Grenade|Grenades||L|250|
passion|Fruit de la passion|Fruits de la passion||L|40|
banane|Banane|Bananes||L|120|
clementine|Clémentine|Clémentines||L|80|
figue|Figues sèches|Figues sèches|g|E|1|
datte|Dattes|Dattes|g|L|1|
chocolatnoir|Chocolat noir|Chocolat noir|g|Q|1|
cacao|Cacao en poudre|Cacao en poudre|g|G|1|
amandepoudre|Poudre d’amandes|Poudre d’amandes|g|E|1|
amandeentiere|Amandes entières|Amandes entières|g|E|1|
noisette|Noisettes|Noisettes|g|E|1|
pistache|Pistaches décortiquées|Pistaches décortiquées|g|F|1|
speculoos|Spéculoos|Spéculoos|g|G|1|
boudoir|Boudoirs|Boudoirs||G|6|
sucreglace|Sucre glace|Sucre glace|g|E|1|
gelatine|Feuille de gélatine|Feuilles de gélatine||E|2|
painepices|Pain d’épices|Pain d’épices|tranche|G|30|
brioche|Brioche|Brioche|tranche|A|35|
confitoignon|Confit d’oignons|Confit d’oignons|cs|E|15|
airelle|Confiture d’airelles|Confiture d’airelles|cs|E|20|
confiture|Confiture de fraises|Confiture de fraises|cs|G|20|
cremarron|Crème de marrons|Crème de marrons|g|G|1|
caramelbeurre|Caramel au beurre salé|Caramel au beurre salé|g|G|1|
cognac|Cognac|Cognac|ml|V|1|
armagnac|Armagnac|Armagnac|ml|V|1|
rhum|Rhum ambré|Rhum ambré|ml|V|1|
champagne|Champagne ou crémant|Champagne ou crémant|ml|V|1|
biere|Bière brune|Bière brune|ml|V|1|
fleuroranger|Eau de fleur d’oranger|Eau de fleur d’oranger|cs|E|10|
filo|Feuille de filo|Feuilles de filo||C|20|
pateravioli|Pâte à raviolis chinois|Pâtes à raviolis chinois||M|8|
cafe|Café fort|Café fort|ml|G|1|
glacevanille|Glace à la vanille|Glace à la vanille|ml|S|1|
quatreepices|Quatre-épices|Quatre-épices|cc|X|2|
eaunature|Eau|Eau|ml|X|1|
cassonade|Cassonade|Cassonade|g|E|1|
balsamique|Vinaigre balsamique|Vinaigre balsamique|ml|E|1|
fondvolaille|Fond de volaille peu salé|Fond de volaille peu salé|ml|E|1|
supremechapon|Suprêmes de chapon|Suprêmes de chapon|g|B|1|V
carcasse|Ailes et carcasses de volaille|Ailes et carcasses de volaille|g|B|1|V
beurredemisel|Beurre demi-sel|Beurre demi-sel|g|C|1|
saintnectaire|Saint-nectaire|Saint-nectaire|g|C|1|
painfigue|Pain aux figues|Pain aux figues|g|A|1|
painseigle|Pain de seigle|Pain de seigle|g|A|1|
praline|Praliné amande|Praliné amande|g|E|1|
crepedentelle|Crêpes dentelle|Crêpes dentelle|g|G|1|
vanille|Gousse de vanille|Gousses de vanille||E|3|
romarin|Romarin|Romarin|brin|L|0|
taboulepret|Taboulé tout prêt|Taboulé tout prêt|g|C|1|
saladetraiteur|Salade toute prête Pierre Martinet|Salade toute prête Pierre Martinet|g|C|1|
piemontaise|Salade piémontaise toute prête|Salade piémontaise toute prête|g|C|1|
carotterapee|Carottes râpées toutes prêtes|Carottes râpées toutes prêtes|g|C|1|v
celeriremoulade|Céleri rémoulade tout prêt|Céleri rémoulade tout prêt|g|C|1|v
macedoine|Macédoine de légumes|Macédoine de légumes|boîte|E|265|v
terrinedepoisson|Terrine de poisson|Terrine de poisson|tranche|P|60|P
rillettesthon|Rillettes de thon|Rillettes de thon|g|P|1|P
surimi|Surimi|Surimi|g|P|1|P
cervelas|Cervelas|Cervelas||B|100|C
jambonpoulet|Jambon de poulet|Jambon de poulet|tranche|B|40|V
rosbiffroid|Rosbif cuit en tranches|Rosbif cuit en tranches|tranche|B|40|R
patecroute|Pâté en croûte|Pâté en croûte|tranche|B|60|C
emmentalbloc|Emmental en morceaux|Emmental en morceaux|g|C|1|
aspergebocal|Petites asperges vertes en bocal|Petites asperges vertes en bocal|g|E|1|v
houmous|Houmous|Houmous|g|C|1|
tzatziki|Tzatziki|Tzatziki|g|C|1|
cordonbleu|Cordon bleu|Cordons bleus||B|110|V
nuggets|Nuggets de poulet|Nuggets de poulet|g|S|1|V
poissonpane|Poisson pané|Poissons panés||S|100|P
knack|Saucisse de Strasbourg|Saucisses de Strasbourg||B|50|C
chipolata|Chipolata|Chipolatas||B|60|C
boulettes|Boulettes de bœuf|Boulettes de bœuf|g|S|1|R
pizzaprete|Pizza toute prête|Pizzas toutes prêtes||S|400|
raviolis|Raviolis en boîte|Raviolis en boîte|boîte|E|800|R
soupeprete|Soupe en brique|Soupe en brique|ml|E|1|v
poelee|Poêlée de légumes|Poêlée de légumes|g|S|1|v
ratatouille|Ratatouille|Ratatouille|boîte|E|375|v
kebab|Viande à kebab|Viande à kebab|g|S|1|V
potatoes|Potatoes|Potatoes|g|S|1|
puree|Purée en flocons|Purée en flocons|sachet|E|125|
saucisson|Saucisson sec|Saucisson sec||B|250|C
nouillespoulet|Nouilles instantanées au poulet|Nouilles instantanées au poulet|paquet|M|1|V
nouillesboeuf|Nouilles instantanées au bœuf|Nouilles instantanées au bœuf|paquet|M|1|R
nouillescanard|Nouilles instantanées au canard|Nouilles instantanées au canard|paquet|M|1|V
nouillesporc|Nouilles instantanées au porc|Nouilles instantanées au porc|paquet|M|1|C
nouillescrevette|Nouilles instantanées aux crevettes|Nouilles instantanées aux crevettes|paquet|M|1|P
nouillesfruitsmer|Nouilles instantanées aux fruits de mer|Nouilles instantanées aux fruits de mer|paquet|M|1|P
nouilleslegume|Nouilles instantanées aux légumes|Nouilles instantanées aux légumes|paquet|M|1|
nouilleschampignon|Nouilles instantanées aux champignons|Nouilles instantanées aux champignons|paquet|M|1|
nouillescurry|Nouilles instantanées au curry|Nouilles instantanées au curry|paquet|M|1|V
nouillescurryvert|Nouilles instantanées au curry vert|Nouilles instantanées au curry vert|paquet|M|1|V
nouillespouletepice|Nouilles instantanées au poulet épicé|Nouilles instantanées au poulet épicé|paquet|M|1|V
nouillesboeufepice|Nouilles instantanées au bœuf épicé|Nouilles instantanées au bœuf épicé|paquet|M|1|R
nouillesfromage|Nouilles instantanées goût fromage|Nouilles instantanées goût fromage|paquet|M|1|V
nouillescarbonara|Nouilles instantanées goût carbonara|Nouilles instantanées goût carbonara|paquet|M|1|C
nouillesteriyaki|Nouilles instantanées goût teriyaki|Nouilles instantanées goût teriyaki|paquet|M|1|V
nouillesyakisoba|Nouilles instantanées sautées façon yakisoba|Nouilles instantanées sautées façon yakisoba|paquet|M|1|V
nouillessoja|Nouilles instantanées à la sauce soja (shoyu)|Nouilles instantanées à la sauce soja (shoyu)|paquet|M|1|V
nouillesmiso|Nouilles instantanées au miso|Nouilles instantanées au miso|paquet|M|1|V
nouillestonkotsu|Nouilles instantanées au bouillon de porc (tonkotsu)|Nouilles instantanées au bouillon de porc (tonkotsu)|paquet|M|1|C
nouillestomyum|Nouilles instantanées tom yam, citronnelle et crevette|Nouilles instantanées tom yam, citronnelle et crevette|paquet|M|1|P
nouilleskimchi|Nouilles instantanées au kimchi|Nouilles instantanées au kimchi|paquet|M|1|P
nouillessesame|Nouilles instantanées au sésame|Nouilles instantanées au sésame|paquet|M|1|V
nouillesbarbecue|Nouilles instantanées goût barbecue|Nouilles instantanées goût barbecue|paquet|M|1|R
nouillescoco|Nouilles instantanées au lait de coco|Nouilles instantanées au lait de coco|paquet|M|1|V
rizexpress|Riz express au micro-ondes|Riz express au micro-ondes|sachet|E|250|
`;
