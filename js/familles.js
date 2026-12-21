// Familles de recettes : une base commune, puis des variantes.
// Ligne « # » : # id | dessin | minutes | envies | ingrédients de base | étapes ({p} = geste propre à la variante)
// Envies : mêmes lettres que js/recettes.js, plus « @minutes » pour changer la durée et « -X » pour retirer la lettre X.
// Ligne variante : id | nom | couleurs | saisons | envies en plus | ingrédients | geste
// Un ingrédient de la variante remplace celui de la base ; la quantité 0 le retire. Pour 4 personnes.
window.FAMILLES_TXT = `
# quiche|tarte|50|kb|patebrisee 1,oeuf 3,cremeliquide 200,lait 100,laitue 1,huileolive 2,vinaigre 1|Préchauffe le four à 180 °C, étale la pâte dans un moule et pique le fond. / {p} / Répartis la garniture sur la pâte. Bats les œufs avec la crème et le lait, poivre, puis verse. / Cuis 35 minutes et sers avec la salade en vinaigrette.
brocoli-chevre|Quiche brocoli et chèvre|jVw|*||brocoli 1,chevre 150|Cuis le brocoli en petits bouquets 5 minutes à l’eau, égoutte-le et coupe le chèvre en rondelles.
thon-tomate|Quiche au thon et à la tomate|jrb|pe||thon 2,tomate 3,moutarde 1|Égoutte le thon, coupe les tomates en rondelles et tartine le fond de tarte de moutarde.
champignon-comte|Quiche aux champignons et comté|jbd|ah|r|champignon 400,comte 100,echalote 1,beurre 20|Dore les champignons et l’échalote dans le beurre à feu vif, puis râpe le comté.
courgette-feta|Quiche courgette, feta et menthe|jvw|pe|l|courgette 3,feta 120,menthe 0.25,huileolive 3|Fais revenir les courgettes en rondelles 8 minutes, puis ajoute la feta émiettée et la menthe.
epinard-saumon|Quiche saumon et épinards|jVp|*||saumon 2,epinard 250,beurre 15|Fais tomber les épinards dans le beurre et presse-les, puis coupe le saumon en cubes.
poulet-poivron|Quiche poulet et poivron|jrd|*||poulet 250,poivron 2,paprika 1,huileolive 3|Fais revenir le poulet en dés et le poivron en lanières avec le paprika pendant 10 minutes.
oignon-bleu|Quiche à l’oignon et au bleu|jbw|ah|r|oignon 4,bleu 120,noix 30,beurre 25|Fais fondre les oignons dans le beurre pendant 20 minutes, puis ajoute le bleu en morceaux et les noix.
asperge-parmesan|Quiche aux asperges et parmesan|jvd|p|l|asperge 400,parmesan 60|Coupe les asperges en tronçons, cuis-les 5 minutes à l’eau et râpe le parmesan.
jambon-fromage|Quiche jambon et emmental|jpw|*||jambon 4,rape 120|Coupe le jambon en lanières et mélange-le avec le fromage.
potimarron-lardon|Quiche potimarron et lardons|job|ah|r|potimarron 400,lardon 150|Fais revenir le potimarron en petits dés et les lardons pendant 12 minutes.
tomate-mozza|Quiche tomate, mozzarella et basilic|jrw|e||tomatecerise 300,mozzarella 1,basilic 0.5,moutarde 1|Coupe les tomates en deux, égoutte la mozzarella et tartine le fond de tarte de moutarde.
chou-curry|Quiche au chou-fleur et curry|jcd|ahp||choufleur 0.5,curry 1,rape 80|Cuis le chou-fleur 6 minutes à l’eau, égoutte-le et mélange-le avec le curry et le fromage.
saumon-poireau|Quiche saumon et poireaux|jpv|*||saumon 2,poireau 2,beurre 20|Fais fondre les poireaux dans le beurre 10 minutes et coupe le saumon en cubes.
saumonfume-epinard|Quiche au saumon fumé et épinards|jpV|*||saumonfume 150,epinard 250|Fais tomber les épinards à la poêle, presse-les et coupe le saumon fumé en lanières.
saumonfume-courgette|Quiche au saumon fumé et courgettes|jpv|pe|l|saumonfume 150,courgette 2,ciboulette 0.5,huileolive 3|Fais revenir les courgettes râpées 6 minutes, puis ajoute le saumon fumé et la ciboulette.
poulet-champignon|Quiche poulet et champignons|jdb|*||poulet 250,champignon 250,huileolive 3|Fais dorer le poulet en petits dés et les champignons 10 minutes.
poulet-curry|Quiche au poulet et au curry|jdo|*||poulet 300,oignon 1,curry 1,huileolive 3|Fais dorer le poulet en petits dés avec l’oignon et le curry 10 minutes.
poulet-poireau|Quiche poulet et poireaux|jdv|ahp||poulet 250,poireau 2,moutarde 1,beurre 20|Fais revenir les poireaux et le poulet en dés 12 minutes dans le beurre, puis tartine la pâte de moutarde.
poulet-brocoli|Quiche poulet et brocoli|jdV|*||poulet 250,brocoli 1,huileolive 3|Cuis le brocoli 5 minutes à l’eau et fais dorer le poulet en petits dés 8 minutes.
jambon-champignon|Quiche jambon et champignons|jpb|*||jambon 3,champignon 250,rape 60,beurre 15|Dore les champignons dans le beurre 8 minutes, puis ajoute le jambon en lanières et le fromage.
jambon-poireau|Quiche jambon et poireaux|jpv|ahp||jambon 3,poireau 3,beurre 20|Fais fondre les poireaux dans le beurre 12 minutes, puis ajoute le jambon en lanières.
jambon-courgette|Quiche jambon et courgettes|jpv|pe||jambon 3,courgette 2,rape 60,huileolive 3|Fais revenir les courgettes en rondelles 8 minutes, puis ajoute le jambon et le fromage.
trois-fromages|Quiche aux trois fromages|jwd|*|r|comte 80,chevre 80,bleu 60|Râpe le comté et coupe le chèvre et le bleu en petits morceaux.
raclette|Quiche à la raclette|jpd|ah|r|raclette 180,jambon 2,oignon 1,beurre 15|Fais fondre l’oignon dans le beurre 8 minutes, puis ajoute le jambon et la raclette en morceaux.
reblochon|Quiche façon tartiflette|jbd|ah|r|reblochon 0.5,lardon 150,pommedeterre 300,oignon 1|Cuis les pommes de terre en dés 12 minutes à l’eau, dore les lardons et l’oignon, puis ajoute le reblochon en tranches.
chevre-tomate|Quiche chèvre et tomates cerises|jrw|e||chevre 150,tomatecerise 250,herbes 1|Coupe les tomates en deux et le chèvre en rondelles, puis ajoute les herbes.
thon-poivron|Quiche au thon et poivrons|jrb|*||thon 2,poivron 2,huileolive 3|Fais revenir les poivrons en lanières 10 minutes et égoutte bien le thon.
crevette-courgette|Quiche crevettes et courgettes|jpv|pe||crevette 250,courgette 2,huileolive 3,ail 1|Fais revenir les courgettes râpées avec l’ail 6 minutes, puis ajoute les crevettes crues bien séchées.
carotte-cumin|Quiche aux carottes et cumin|jow|*||carotte 5,cumin 1,rape 80,huileolive 3|Râpe les carottes et fais-les revenir 8 minutes avec le cumin, puis ajoute le fromage.
lardon-champignon|Quiche lardons et champignons|jbd|*||lardon 150,champignon 300|Dore les lardons et les champignons 10 minutes à feu vif, puis égoutte-les.
chorizo-poivron|Quiche au chorizo et poivrons|jro|*|i|chorizo 80,poivron 2,oignon 1|Fais revenir le chorizo, les poivrons et l’oignon 10 minutes.

# pates|pates|25|k|penne 400,parmesan 40|Porte une grande casserole d’eau salée à ébullition. / {p} / Cuis les pâtes, puis égoutte-les en gardant un verre d’eau de cuisson. / Mélange-les avec la sauce et un peu d’eau de cuisson. Termine avec le parmesan.
norma|Penne aux aubergines et ricotta|rmw|e||aubergine 2,tomateboite 1,ricotta 150,ail 2,basilic 0.5,huileolive 4|Dore les aubergines en cubes 10 minutes, ajoute l’ail et les tomates, puis laisse mijoter 10 minutes. Ajoute la ricotta à la fin.
saucisse-fenouil|Penne à la saucisse et au fenouil|rbv|ah|r|saucisse 3,fenouil 1,tomateboite 1,oignon 1,huileolive 1|Fais dorer la chair des saucisses émiettée avec l’oignon et le fenouil émincés, ajoute les tomates et mijote 12 minutes.
thon-tomate|Penne au thon, tomate et olives|rbn|*|b|thon 2,tomateboite 1,olive 50,ail 2,capre 1,huileolive 2|Fais revenir l’ail, ajoute les tomates, les olives et les câpres, mijote 12 minutes, puis ajoute le thon égoutté.
petitspois-menthe|Pâtes aux petits pois, ricotta et menthe|vwV|pe|l|petitpois 350,ricotta 200,menthe 0.25,citron 0.5|Cuis les petits pois 4 minutes, écrases-en la moitié avec la ricotta, la menthe et le citron.
poulet-poivron|Penne au poulet et poivrons|rdo|*||poulet 400,poivron 2,creme 120,paprika 1,oignon 1,huileolive 2|Dore le poulet en lanières, ajoute l’oignon et les poivrons 8 minutes, puis la crème et le paprika.
chevre-noix|Pâtes au chèvre et aux noix|cwb|ah|r|chevre 180,creme 120,noix 50,epinard 150|Fais fondre le chèvre dans la crème, ajoute les épinards 2 minutes, puis les noix concassées.
courgette-citron|Spaghettis courgette et citron|cvj|pe|lb|penne 0,spaghetti 400,courgette 4,citron 1,ail 2,huileolive 3|Râpe les courgettes et fais-les revenir 8 minutes avec l’ail, puis ajoute le zeste et le jus de citron.
crevettes-ail|Spaghettis aux crevettes et à l’ail|cpv|*||penne 0,spaghetti 400,crevette 400,ail 3,persil 0.5,citron 1,huileolive 4,parmesan 0|Saisis les crevettes 3 minutes avec l’ail et l’huile, puis ajoute le persil et le citron.
butternut-sauge|Pâtes à la crème de butternut|ojb|ah|l|butternut 700,oignon 1,creme 80,noix 30,huileolive 1|Cuis la butternut et l’oignon 15 minutes à l’eau, mixe avec la crème, puis ajoute les noix.
gorgonzola|Tagliatelles au bleu et aux poires|cwj|ah|r|penne 0,tagliatelle 400,bleu 150,creme 150,poire 2,noix 40,parmesan 0|Fais fondre le bleu dans la crème et dore les poires en petits dés à part.
tomates-sechees|Penne aux tomates séchées et roquette|rvj|*||tomatesechee 120,roquette 100,ricotta 150,ail 1,huileolive 2|Hache les tomates séchées avec l’ail et l’huile, puis mélange-les avec la ricotta. Ajoute la roquette au dernier moment.
chou-lardons|Tagliatelles au chou et lardons|cVb|ah|rb|penne 0,tagliatelle 400,chouvert 400,lardon 150,oignon 1,creme 80|Fais revenir les lardons, l’oignon et le chou très finement émincé pendant 15 minutes, puis ajoute la crème.
poireaux-moutarde|Penne aux poireaux et moutarde|cvd|ahp|b|poireau 4,creme 120,moutarde 2,beurre 25|Fais fondre les poireaux dans le beurre 15 minutes, puis ajoute la crème et la moutarde.
pois-chiches|Pâtes aux pois chiches à la provençale|jrd|*|lb|poischiche 1,tomateboite 1,carotte 2,oignon 1,ail 2,herbes 1,huileolive 2|Fais revenir carottes et oignon, ajoute l’ail, les tomates, les herbes et les pois chiches, puis mijote 15 minutes.
chorizo|Penne au chorizo et poivron|rob|*|i|chorizo 120,poivron 2,coulis 300,oignon 1,creme 60|Fais revenir le chorizo, l’oignon et le poivron 10 minutes, puis ajoute le coulis et la crème.
asperges-saumon|Tagliatelles asperges et truite fumée|cvp|p||penne 0,tagliatelle 400,asperge 400,truite 150,creme 150,citron 0.5,parmesan 0|Cuis les asperges en tronçons 5 minutes, puis mélange-les avec la crème chaude, le citron et la truite.

# veloute|bol|35|lb|oignon 1,bouillon 1,huileolive 1,paincampagne 4|Fais revenir l’oignon émincé 5 minutes dans l’huile. / {p} / Couvre de 1 litre d’eau, ajoute le bouillon et cuis 20 à 25 minutes, jusqu’à ce que les légumes soient tendres. / Mixe finement, ajoute la touche finale et sers avec le pain grillé.
carotte-orange|Velouté carotte, orange et gingembre|ojw|*||carotte 8,orange 1,gingembre 20,pommedeterre 150,creme 60|Ajoute les carottes et la pomme de terre en rondelles avec le gingembre. Garde le jus d’orange et la crème pour la fin.
courgette-fromage|Velouté de courgettes au fromage frais|vwV|e|k|courgette 5,pommedeterre 200,ricotta 100|Ajoute les courgettes et la pomme de terre en morceaux. Garde la ricotta pour la fin.
brocoli-bleu|Velouté de brocoli au bleu|Vwv|*||brocoli 2,pommedeterre 250,bleu 60|Ajoute le brocoli et la pomme de terre en morceaux. Garde le bleu pour la fin.
choufleur-curry|Velouté de chou-fleur au curry|jwd|ahp|m|choufleur 1,laitcoco 200,curry 1|Ajoute le chou-fleur en bouquets et le curry. Garde le lait de coco pour la fin.
champignon|Velouté de champignons|bcw|ah|r|champignon 700,pommedeterre 150,creme 100,ail 1|Ajoute les champignons et l’ail, fais-les dorer 8 minutes, puis ajoute la pomme de terre. Garde la crème pour la fin.
patatedouce-coco|Velouté de patate douce et coco|owV|ah|mk|patatedouce 900,laitcoco 200,gingembre 15,citronvert 1|Ajoute la patate douce en cubes et le gingembre. Garde le lait de coco et le citron vert pour la fin.
petitspois|Velouté de petits pois à la menthe|vVw|pe|k|petitpois 700,menthe 0.25,creme 60|Ajoute les petits pois : 10 minutes de cuisson suffisent. Garde la menthe et la crème pour la fin.
butternut-chataigne|Velouté de butternut aux noix|ojb|ah|r|butternut 1000,noix 40,creme 60,muscade 1|Ajoute la butternut en cubes et la muscade. Garde la crème et les noix pour la fin.
tomate-lentilles|Soupe tomate et lentilles corail|row|*||tomateboite 2,lentillecorail 150,cumin 1,yaourt 80|Ajoute les tomates, les lentilles rincées et le cumin. Garde le yaourt pour la fin.
panais-pomme|Velouté de panais et pomme|cwj|ah||panais 5,pomme 1,creme 60|Ajoute les panais et la pomme en morceaux. Garde la crème pour la fin.
fenouil|Velouté de fenouil et pommes de terre|cvw|ahp||fenouil 3,pommedeterre 300,creme 60,citron 0.5|Ajoute le fenouil émincé et les pommes de terre. Garde la crème et le citron pour la fin.
celeri-truite|Velouté de céleri-rave et truite fumée|wpv|ah||celerirave 800,pommedeterre 150,creme 80,truite 100|Ajoute le céleri et la pomme de terre en cubes. Garde la crème et la truite en lanières pour la fin.
epinard|Velouté d’épinards et œuf mollet|Vjw|*||epinard 600,pommedeterre 300,creme 60,oeuf 4|Ajoute les pommes de terre en dés, puis les épinards pour les 5 dernières minutes. Cuis les œufs 6 minutes 30 à part.
poischiches|Soupe de pois chiches au cumin|jrv|*|m|poischiche 2,carotte 2,celeri 1,cumin 2,citron 1|Ajoute les carottes et le céleri en dés, le cumin et les pois chiches. Garde le citron pour la fin.

# curry|riz|35|mI|oignon 1,ail 2,gingembre 15,curry 2,laitcoco 400,riz 300,huile 2,coriandre 0.5|Fais revenir l’oignon, l’ail et le gingembre 5 minutes dans l’huile, puis ajoute le curry. / {p} / Verse le lait de coco et laisse mijoter à feu doux jusqu’à ce que tout soit bien cuit, environ 15 minutes. / Parsème de coriandre et sers avec le riz.
choufleur-pois|Curry de chou-fleur et petits pois|jwv|ahp|lb|choufleur 1,petitpois 200,tomateboite 1|Ajoute le chou-fleur en petits bouquets et les tomates, couvre 10 minutes, puis ajoute les petits pois.
aubergine|Curry d’aubergines|jmv|e|l|aubergine 3,tomate 3|Ajoute les aubergines en cubes et fais-les bien dorer 10 minutes, puis ajoute les tomates.
butternut-epinard|Curry de butternut et épinards|ojV|ah|l|butternut 800,epinard 200|Ajoute la butternut en cubes et 100 ml d’eau. Ajoute les épinards 3 minutes avant la fin.
boeuf|Curry de bœuf aux carottes|bov|*||steak 500,carotte 4,bouillon 1|Ajoute les carottes en fines rondelles et le bouillon. Saisis le bœuf en lamelles à part, puis ajoute-le pour les 3 dernières minutes.
poisson|Curry de poisson aux épinards|wjV|*|l|cabillaud 600,epinard 250,citronvert 1|Ajoute les épinards. Pose le poisson en cubes dans la sauce pour les 8 dernières minutes, puis ajoute le citron vert.
dinde-courgette|Curry de dinde aux courgettes|dvj|e|k|dinde 500,courgette 3|Ajoute la dinde en morceaux, dore-la 6 minutes, puis ajoute les courgettes.
tofu-poivron|Curry de tofu et poivrons|drv|*|l|tofu 400,poivron 2,haricotvert 200|Ajoute le tofu en cubes et fais-le dorer, puis ajoute les poivrons et les haricots verts.
lentilles-carotte|Curry de lentilles vertes et carottes|Boj|*|lba|lentille 250,carotte 4,tomateboite 1|Ajoute les carottes et les lentilles précuites 20 minutes à l’eau, puis les tomates.
porc-ananas|Curry de porc à la mangue|djb|*|k|filetmignon 500,mangue 1,poivron 1|Ajoute le porc en petits morceaux, dore-le 8 minutes, puis ajoute le poivron et la mangue en dés.
oeufs|Curry d’œufs|jow|*|b|oeuf 8,tomateboite 1,epinard 150|Ajoute les tomates et laisse réduire. Ajoute les œufs cuits durs et les épinards 5 minutes avant la fin.
agneau|Curry d’agneau aux pommes de terre|bjd|*|a@110|agneau 700,pommedeterre 500,tomateboite 1|Ajoute l’agneau, dore-le, puis mouille avec 500 ml d’eau et mijote 1 heure. Ajoute les pommes de terre et les tomates avant le lait de coco.
vert-poulet|Curry thaï de poulet aux haricots verts|jdv|*|j-I|curry 0,curryrouge 2,poulet 500,haricotvert 250,nuocmam 1,basilic 0.5|Remplace le curry en poudre par la pâte de curry rouge. Ajoute le poulet en lamelles, dore-le 4 minutes, puis ajoute les haricots verts et le nuoc-mâm.
rouge-boeuf|Curry thaï de bœuf au basilic|rbv|*|j-Ii|curry 0,curryrouge 2,steak 500,poivron 1,basilic 1,nuocmam 1|Remplace le curry en poudre par la pâte de curry rouge. Ajoute le poivron, puis le bœuf en fines lamelles pour les 3 dernières minutes.
rouge-saumon|Curry thaï de saumon|rpV|*|j-I|curry 0,curryrouge 2,saumon 4,epinard 200,citronvert 1|Remplace le curry en poudre par la pâte de curry rouge. Pose le saumon en cubes dans la sauce pour les 7 dernières minutes, avec les épinards.
poulet-ananas|Curry de poulet à l’ananas|jdr|*|jk|poulet 500,ananas 250,poivron 1|Ajoute le poulet en lamelles, dore-le 5 minutes, puis ajoute le poivron et l’ananas.
poulet-epinard|Curry express poulet et épinards|jdV|*|k|poulet 500,epinard 250|Ajoute le poulet en petits morceaux et dore-le 6 minutes. Ajoute les épinards 3 minutes avant la fin.

# wok|wok|25|jm|ail 2,gingembre 15,soja 4,miel 1,maizena 1,huile 2,riz 300|Prépare tous les ingrédients avant d’allumer le feu, et lance la cuisson du riz. / Mélange la sauce soja, le miel, la fécule et 80 ml d’eau. / {p} / Ajoute l’ail, le gingembre et la sauce, laisse épaissir 1 à 2 minutes, puis sers avec le riz.
poulet-brocoli|Wok de poulet au brocoli|dVo|*|lk|poulet 500,brocoli 1,carotte 2,sesame 1|Saisis le poulet en lamelles 6 minutes, ajoute le brocoli et les carottes en fins morceaux, puis poursuis 6 minutes.
boeuf-oignons|Wok de bœuf aux oignons|bwv|*||steak 500,oignon 3,oignonnouveau 1|Saisis le bœuf en lamelles 2 minutes et réserve-le. Fais dorer les oignons 6 minutes, puis remets la viande.
crevettes-courgette|Wok de crevettes et courgettes|pvj|pe|l|crevette 450,courgette 2,poivron 1|Fais sauter les légumes en bâtonnets 6 minutes, puis ajoute les crevettes 3 minutes.
porc-chou|Wok de porc au chou|bvo|ah|b|filetmignon 450,chou 400,carotte 2|Saisis le porc en fines lamelles 5 minutes, puis ajoute le chou et les carottes émincés 6 minutes.
tofu-champignon|Wok de tofu aux champignons|dbv|*|l|tofu 400,champignon 350,haricotvert 250,sesame 1|Dore le tofu 6 minutes et réserve-le. Fais sauter les champignons et les haricots verts précuits, puis remets le tofu.
dinde-poivron|Wok de dinde aux poivrons|drv|*|lk|dinde 500,poivron 2,oignon 1|Saisis la dinde en lanières 5 minutes, puis ajoute les poivrons et l’oignon 6 minutes.
canard-orange|Wok de canard à l’orange|bov|ah||canard 2,orange 1,carotte 2,brocoli 1|Dore le canard en lamelles 4 minutes et réserve-le. Fais sauter les légumes 7 minutes, puis ajoute le jus d’orange et le canard.
legumes-oeuf|Nouilles sautées aux légumes et à l’œuf|jvo|*|lbk|riz 0,nouilleoeuf 300,oeuf 4,carotte 2,chou 250,oignonnouveau 1|Brouille les œufs et réserve-les. Fais sauter les légumes émincés 6 minutes, puis ajoute les nouilles cuites et les œufs.
poulet-nouilles|Nouilles sautées au poulet|dbv|*|k|riz 0,nouilleoeuf 300,poulet 400,carotte 2,courgette 1|Saisis le poulet en lamelles 6 minutes, ajoute les légumes en bâtonnets 5 minutes, puis les nouilles cuites.
boeuf-basilic|Bœuf haché sauté au basilic|bvr|*|i|boeufhache 450,poivron 1,basilic 1,nuocmam 1,piment 1,haricotvert 250|Fais bien dorer le bœuf avec le piment, ajoute le poivron et les haricots verts précuits. Termine avec le nuoc-mâm et le basilic.
saumon-epinard|Wok de saumon et épinards|pVw|*|l|saumon 4,epinard 300,sesame 1|Saisis le saumon en gros cubes 4 minutes, réserve-le, fais tomber les épinards, puis remets le saumon.
porc-aigredoux|Porc à l’aigre-doux|rjv|*|k|filetmignon 500,poivron 1,poivronvert 1,oignon 1,ketchup 3,vinaigre 2|Saisis le porc en cubes 8 minutes, ajoute poivrons et oignon 5 minutes, puis le ketchup et le vinaigre.

# gratin|gratin|55|kr|beurre 40,farine 40,lait 500,rape 100,muscade 1|Préchauffe le four à 200 °C. / {p} / Prépare une béchamel : beurre fondu, farine, puis lait versé peu à peu en fouettant. Ajoute la muscade. / Mets la garniture dans un plat, nappe de béchamel, parsème de fromage et gratine 25 minutes.
brocoli-poulet|Gratin de brocoli au poulet|Vdj|*||brocoli 2,poulet 400,huileolive 1|Cuis le brocoli 5 minutes à l’eau et dore le poulet en dés 7 minutes.
poireaux-jambon|Gratin de poireaux au jambon|vpj|ahp|b|poireau 8,jambon 8|Cuis les poireaux entiers 15 minutes à la vapeur, égoutte-les et roule-les dans le jambon.
potiron-lardons|Gratin de potimarron aux lardons|obj|ah||potimarron 1000,lardon 150,oignon 1|Fais revenir l’oignon et les lardons, puis ajoute le potimarron en cubes 15 minutes.
epinards-oeufs|Gratin d’épinards et œufs durs|Vjw|*|b|epinard 900,oeuf 6,ail 1|Fais tomber les épinards avec l’ail et presse-les. Cuis les œufs 9 minutes, puis coupe-les en deux.
poisson-crevettes|Gratin de poisson et crevettes|wpj|*||cabillaud 400,crevette 250,champignon 250,riz 200|Dore les champignons, puis mélange-les avec le poisson en cubes et les crevettes. Cuis le riz à part.
pommes-saucisse|Gratin de pommes de terre et saucisses|jbd|ah|b|pommedeterre 1000,saucisse 4,oignon 1|Cuis les pommes de terre 15 minutes en rondelles. Dore les saucisses tranchées avec l’oignon.
celeri-pomme|Gratin de céleri-rave et pommes de terre|cjd|ah|b|celerirave 700,pommedeterre 500,ail 1|Cuis le céleri et les pommes de terre en fines tranches 12 minutes à l’eau avec l’ail.
penne-legumes|Gratin de penne aux légumes|jrv|*||penne 300,courgette 2,poivron 1,oignon 1,huileolive 2|Cuis les pâtes 2 minutes de moins que prévu et fais revenir les légumes en dés 10 minutes.
choux-carottes|Gratin de carottes au cumin|oj|*|b|carotte 10,cumin 1,riz 200|Cuis les carottes en rondelles 12 minutes à la vapeur avec le cumin. Cuis le riz à part.
gnocchis-epinards|Gratin de gnocchis aux épinards|cVj|*||gnocchi 700,epinard 400,ail 1|Poche les gnocchis 2 minutes et fais tomber les épinards avec l’ail.
patate-douce|Gratin de patate douce et poulet|odj|ah||patatedouce 900,poulet 350,oignon 1,huileolive 1|Cuis la patate douce en tranches 10 minutes à la vapeur et dore le poulet avec l’oignon.

# pizza|pizza|30|sk|patepizza 2,mozzarella 2|Préchauffe le four à 240 °C avec la plaque dedans. / {p} / Étale les pâtes, ajoute la base et la garniture, puis la mozzarella bien égouttée. / Enfourne 10 à 12 minutes, jusqu’à ce que les bords soient bien dorés.
margherita|Pizza margherita|rwv|*|b|coulis 250,basilic 0.5,huileolive 1|Assaisonne le coulis avec du sel et l’huile. Garde le basilic pour la sortie du four.
4fromages|Pizza aux quatre fromages|wjd|*|r|creme 150,bleu 80,chevre 80,parmesan 40|Assaisonne la crème et coupe les fromages en morceaux.
calabraise|Pizza au chorizo et poivrons|rob|*|i|coulis 200,chorizo 100,poivron 1,oignonrouge 1|Émince très finement le poivron et l’oignon, puis tranche le chorizo.
thon|Pizza au thon, câpres et oignon|rbw|*||coulis 200,thon 2,capre 2,oignonrouge 1|Égoutte bien le thon et émince finement l’oignon.
chicken|Pizza poulet et oignons caramélisés|bdj|*||coulis 200,poulet 300,oignon 2,miel 1,paprika 1,huileolive 2|Fais fondre les oignons avec le miel 15 minutes, puis dore le poulet en dés avec le paprika.
truite|Pizza à la truite fumée et au citron|wpv|*||creme 180,truite 180,citron 0.5,roquette 60|Assaisonne la crème avec le citron. Ajoute la truite et la roquette à la sortie du four seulement.
champignons|Pizza blanche aux champignons|wbv|ah|r|creme 150,champignon 350,ail 1,persil 0.5,huileolive 1|Dore les champignons émincés avec l’ail à feu vif et mélange la crème avec le persil.
jambon-cru|Pizza jambon cru, roquette et parmesan|rpv|*||coulis 200,jambonsec 8,roquette 80,parmesan 40|Garde le jambon, la roquette et le parmesan pour la sortie du four.
butternut|Pizza à la butternut et chèvre|owv|ah||creme 120,butternut 400,chevre 120,miel 1,huileolive 1|Rôtis la butternut en fines tranches 15 minutes avec l’huile. Ajoute le miel en fin de cuisson.
epinards-oeuf|Pizza épinards, ricotta et œuf|wVj|*||coulis 150,epinard 300,ricotta 150,oeuf 2,ail 1|Fais tomber les épinards avec l’ail et presse-les. Casse un œuf au centre de chaque pizza à mi-cuisson.
kebab|Pizza façon kebab|rdw|*||coulis 200,poulet 350,oignonrouge 1,yaourt 100,cumin 1,paprika 1,huileolive 1|Saisis le poulet en fines lamelles avec les épices 8 minutes. Nappe de yaourt à la sortie du four.
jambon-fromage|Pizza jambon fromage|rpj|*||coulis 200,jambon 4,rape 120,mozzarella 1|Coupe le jambon en lanières et assaisonne le coulis avec du sel et du poivre.
jambon-creme|Pizza blanche jambon et emmental|wpj|*||creme 150,jambon 4,rape 150,mozzarella 0,oignon 1|Émince finement l’oignon et coupe le jambon en lanières. L’emmental remplace ici la mozzarella.
jambon-chevre|Pizza jambon, chèvre et miel|wpd|*||creme 150,jambon 4,chevre 120,miel 1|Coupe le jambon et le chèvre. Ajoute le miel à la sortie du four.
jambon-ananas|Pizza jambon ananas|rpj|*||coulis 200,jambon 4,ananas 200|Égoutte bien l’ananas et coupe le jambon en lanières.
jambon-poivron|Pizza jambon et poivrons|rpr|*||coulis 200,jambon 4,poivron 1,origan 1|Émince très finement le poivron et coupe le jambon en lanières. Parsème d’origan.
saumon-epinard|Pizza saumon et épinards|wpV|*||creme 180,saumon 2,epinard 200,citron 0.5|Fais tomber les épinards et presse-les. Coupe le saumon frais en petits cubes et mélange la crème avec le citron.
saumonfume|Pizza au saumon fumé|wpv|*||creme 180,saumonfume 180,ciboulette 0.5,citron 0.5|Mélange la crème et le citron. Ajoute le saumon fumé et la ciboulette à la sortie du four seulement.
saumonfume-courgette|Pizza saumon fumé et courgettes|wpv|pe||creme 150,saumonfume 150,courgette 1,chevre 80|Tranche la courgette très finement. Ajoute le saumon fumé à la sortie du four.
saumon-poireau|Pizza saumon et poireaux|wpv|ahp||creme 150,saumon 2,poireau 2,beurre 20|Fais fondre les poireaux dans le beurre 10 minutes et coupe le saumon en petits cubes.
saumon-tomate|Pizza saumon et tomates cerises|rpv|*||coulis 200,saumon 2,tomatecerise 200,basilic 0.5|Coupe le saumon en petits cubes et les tomates en deux. Ajoute le basilic à la sortie du four.
poulet-champignon|Pizza poulet et champignons|wdb|*||creme 150,poulet 300,champignon 200,huileolive 1|Fais dorer le poulet en petits dés et les champignons 8 minutes.
poulet-curry|Pizza au poulet et curry|jdv|*||creme 150,poulet 300,curry 1,poivron 1,huileolive 1|Fais dorer le poulet en petits dés 8 minutes. Mélange la crème et le curry, puis émince le poivron.
poulet-bbq|Pizza poulet barbecue|bdr|*||poulet 300,ketchup 5,miel 1,paprika 2,oignonrouge 1,huileolive 1|Mélange le ketchup, le miel et le paprika : c’est la base. Fais dorer le poulet en dés 8 minutes et émince l’oignon.
poulet-pesto|Pizza poulet et pesto|vdr|*||pesto 100,poulet 300,tomatecerise 200,huileolive 1|Fais dorer le poulet en petits dés 8 minutes. Le pesto sert de base à la place de la tomate.
boeuf|Pizza bolognaise|rbj|*|r|coulis 250,boeufhache 300,oignon 1,origan 1,huileolive 1|Fais bien dorer le bœuf et l’oignon 8 minutes, puis ajoute le coulis et l’origan.
raclette|Pizza raclette|wpd|ah|r|creme 150,raclette 200,jambonsec 6,pommedeterre 250,mozzarella 0|Cuis les pommes de terre en fines rondelles 8 minutes à l’eau. La raclette remplace la mozzarella, et le jambon cru s’ajoute à la sortie du four.
savoyarde|Pizza savoyarde|wbd|ah|r|creme 150,reblochon 0.5,lardon 150,oignon 1,mozzarella 0|Dore les lardons et l’oignon 6 minutes. Le reblochon en tranches remplace la mozzarella.
crevette|Pizza crevettes et ail|rpv|*||coulis 200,crevette 300,ail 2,persil 0.5,huileolive 1|Mélange les crevettes crues bien séchées avec l’ail et l’huile. Ajoute le persil à la sortie du four.
aubergine|Pizza aubergine et parmesan|rmj|e||coulis 200,aubergine 1,parmesan 50,huileolive 2|Tranche l’aubergine finement, huile-la et grille-la 3 minutes par face.
merguez|Pizza merguez et poivrons|rbv|*|i|coulis 200,merguez 4,poivron 1|Fais dorer les merguez 8 minutes, tranche-les et émince finement le poivron.

# burger|burger|35|sk|painburger 4,laitue 0.5,tomate 1,frites 600|Enfourne les frites à 210 °C en suivant le temps du paquet. / {p} / Toaste les pains 2 minutes, face coupée vers le bas. / Monte les burgers avec la sauce, la salade et la tomate, puis sers aussitôt.
bleu|Burger au bleu et oignons confits|bwm|*|r|boeufhache 500,bleu 100,oignon 2,mayonnaise 2,beurre 20|Fais confire les oignons 15 minutes dans le beurre. Cuis 4 steaks 3 à 4 minutes par face et pose le bleu dessus.
raclette|Burger montagnard|bjd|ah|r|boeufhache 500,raclette 160,oignon 1,cornichon 8,moutarde 1|Fais dorer l’oignon. Cuis 4 steaks 3 à 4 minutes par face, puis fais fondre la raclette dessus.
saumon|Burger de saumon au citron|pvw|*||saumon 4,yaourt 120,citron 1,ciboulette 0.5,concombre 0.5,huile 1|Poêle le saumon 4 minutes par face. Mélange le yaourt, le citron et la ciboulette, puis tranche le concombre.
poulet-avocat|Burger poulet grillé et avocat|dvr|*||poulet 500,avocat 1,citronvert 1,mayonnaise 2,paprika 1,huile 1|Grille le poulet aplati avec le paprika 6 minutes par face. Écrase l’avocat avec le citron vert.
halloumi|Burger d’halloumi et poivron|wrv|*||halloumi 300,poivron 2,pesto 40,huileolive 1|Rôtis les poivrons en quartiers 20 minutes au four, puis grille l’halloumi 2 minutes par face.
champignon|Burger de galette champignons et lentilles|bvw|*|b|lentille 150,champignon 250,oeuf 1,chapelure 60,oignon 1,cheddar 80,ketchup 2,huile 2|Cuis les lentilles, mixe-les avec les champignons dorés, l’œuf, l’oignon et la chapelure. Dore 4 galettes 4 minutes par face.
porc-effiloche|Burger de porc effiloché|bow|*|a@190|echineporc 800,ketchup 5,miel 2,paprika 2,vinaigre 2,chou 200,mayonnaise 2|Mijote le porc 2 h 30 avec le ketchup, le miel, le paprika, le vinaigre et 300 ml d’eau, puis effiloche-le. Mélange le chou et la mayonnaise.
poischiche|Burger de pois chiches au cumin|jvr|*|lb|poischiche 2,carotte 1,oeuf 1,chapelure 60,cumin 2,yaourt 120,huile 2|Écrase les pois chiches avec la carotte râpée, l’œuf, la chapelure et le cumin. Dore 4 galettes 4 minutes par face.
poisson|Burger de poisson pané|dwv|*||cabillaud 500,farine 40,oeuf 1,chapelure 80,mayonnaise 3,cornichon 4,huile 4|Pane le poisson dans la farine, l’œuf et la chapelure, puis dore-le 4 minutes par face. Mélange la mayonnaise et les cornichons hachés.

# tacos|tacos|30|smA|tortilla 8,oignonrouge 1,citronvert 1,yaourt 100|Émince l’oignon rouge et laisse-le mariner dans la moitié du jus de citron vert. / {p} / Réchauffe les tortillas 30 secondes par face dans une poêle sèche. / Garnis-les, puis ajoute l’oignon, le yaourt et le reste du citron vert.
poulet-mangue|Tacos de poulet et mangue|djv|*|kl|poulet 450,mangue 1,avocat 1,paprika 1,huile 1|Dore le poulet en dés avec le paprika 8 minutes, puis coupe la mangue et l’avocat.
crevette|Tacos de crevettes et maïs|pjv|*|l|crevette 400,mais 1,avocat 1,paprika 1,ail 1,huile 1|Saisis les crevettes avec l’ail et le paprika 3 minutes, puis fais griller le maïs dans la même poêle.
patatedouce|Tacos de patate douce et haricots noirs|oBv|ah|lb|patatedouce 600,haricotnoir 1,feta 100,cumin 2,huile 2|Rôtis la patate douce en petits cubes avec le cumin 20 minutes à 220 °C, puis ajoute les haricots.
porc|Tacos de porc épicé|bjv|*|i|echineporc 500,harissa 1,miel 1,mangue 1,coriandre 0.5,huile 1|Coupe le porc en petits dés, mélange avec la harissa et le miel, puis saisis 10 minutes.
steak|Tacos de bœuf grillé et poivrons|brv|*||steak 450,poivron 2,avocat 1,cumin 1,huile 2|Fais griller les poivrons en lanières 8 minutes, puis saisis le steak 2 à 3 minutes par face et tranche-le.
oeuf|Tacos du matin aux œufs et avocat|jvr|*|kb|oeuf 8,avocat 1,tomate 2,cheddar 80,beurre 15|Brouille les œufs dans le beurre à feu doux avec le cheddar, puis coupe la tomate et l’avocat.
champignon|Tacos de champignons et maïs grillé|bjw|*|l|champignon 500,mais 1,feta 80,paprika 1,ail 2,huile 2|Saisis les champignons à feu vif 8 minutes, ajoute l’ail, le paprika et le maïs, puis poursuis 3 minutes.
agneau|Tacos d’agneau au yaourt|bwv|*|@120|agneau 700,cumin 2,tomate 2,menthe 0.25,huileolive 2|Mijote l’agneau 1 h 30 avec le cumin et 500 ml d’eau, puis effiloche-le. Coupe les tomates et cisèle la menthe.
tofu|Tacos de tofu croustillant|dmv|*|l|tofu 400,maizena 3,chourouge 250,soja 2,avocat 1,huile 3|Enrobe le tofu en cubes de fécule, dore-le 8 minutes, puis ajoute la sauce soja. Émince finement le chou.

# salade|salade|25|l|moutarde 1,vinaigre 2,huileolive 4,laitue 1|Prépare une vinaigrette avec la moutarde, le vinaigre, l’huile, du sel et du poivre. / Lave et essore bien la salade. / {p} / Mélange le tout avec la vinaigrette au dernier moment.
lyonnaise|Salade lyonnaise|vbj|*|b|lardon 200,oeuf 4,paincampagne 4|Dore les lardons et le pain en cubes. Cuis les œufs 6 minutes 30, puis écale-les délicatement.
poulet-avocat|Salade poulet, avocat et maïs|dvj|pe|k|poulet 400,avocat 2,mais 1,tomatecerise 200|Grille le poulet 6 minutes par face et tranche-le. Coupe l’avocat et les tomates.
quinoa-potimarron|Salade de quinoa et potimarron rôti|ojv|ah||quinoa 220,potimarron 600,feta 120,noix 40|Rôtis le potimarron en tranches 25 minutes à 200 °C et cuis le quinoa.
grecque|Salade grecque et pois chiches|rwm|e|b|laitue 0,tomate 6,concombre 1,feta 200,olive 80,oignonrouge 1,poischiche 1,origan 1|Coupe les légumes en gros morceaux, égoutte les pois chiches et ajoute la feta avec l’origan.
endives-bleu|Salade d’endives, pommes et bleu|wvj|ah|b|laitue 0,endive 5,pomme 2,bleu 120,noix 60,paincampagne 4|Coupe les endives en lanières et les pommes en dés, puis ajoute le bleu et les noix. Grille le pain.
pates-ete|Salade de pâtes, tomates et mozzarella|rwv|e|kb|penne 350,tomatecerise 350,mozzarella 2,pesto 60,olive 50|Cuis les pâtes, rince-les à l’eau froide, puis mélange-les avec le pesto, les tomates et la mozzarella.
pommesdeterre-hareng|Salade de pommes de terre aux sardines|jbv|*|b|pommedeterre 800,sardine 3,oignonrouge 1,cornichon 6,persil 0.5|Cuis les pommes de terre 20 minutes et assaisonne-les tièdes. Ajoute les sardines, l’oignon et les cornichons.
riz-thon|Salade de riz au thon|wrj|pe|kb|riz 250,thon 2,tomate 3,mais 1,oeuf 4,concombre 0.5|Cuis le riz et rafraîchis-le. Cuis les œufs 9 minutes, puis coupe les crudités en dés.
betterave-truite|Salade de betterave et truite fumée|mpv|*||betterave 4,truite 200,yaourt 100,pommedeterre 500,ciboulette 0.5|Cuis les pommes de terre, coupe les betteraves, puis mélange le yaourt et la ciboulette.
canard|Salade de magret et orange|vbo|ah||canard 2,orange 2,noix 40,pommedeterre 400,huileolive 5|Rissole les pommes de terre en petits cubes. Cuis les magrets 8 minutes côté peau, 4 minutes côté chair, puis tranche-les.
lentilles-saucisse|Salade de lentilles et saucisse|Bbv|*|b|lentille 280,saucisse 3,echalote 1,persil 0.5,carotte 2|Cuis les lentilles 20 à 25 minutes avec les carottes en dés. Poêle les saucisses 15 minutes, puis tranche-les.
asperges-oeuf|Salade d’asperges et œufs mollets|vjw|p||asperge 600,oeuf 4,parmesan 50,paincampagne 4|Cuis les asperges 6 minutes et les œufs 6 minutes 30. Grille le pain et fais des copeaux de parmesan.
crevettes-mangue|Salade de crevettes et mangue|pjv|pe|m|crevette 400,mangue 1,concombre 1,nouilleriz 150,menthe 0.25,citronvert 1|Cuis les nouilles et rince-les. Saisis les crevettes 3 minutes, puis coupe la mangue et le concombre.
chou-pomme|Salade de chou, carotte et poulet croustillant|dvo|ah|k|laitue 0,chou 400,carotte 3,pomme 1,poulet 400,chapelure 80,oeuf 1,huile 3|Râpe le chou, les carottes et la pomme. Pane le poulet en lanières et dore-le 4 minutes par face.

# risotto|riz|35|r|rizrond 320,oignon 1,vinblanc 120,bouillon 2,parmesan 70,beurre 30,huileolive 1|Dilue le bouillon dans 1 litre d’eau chaude. Fais suer l’oignon haché dans l’huile. / Ajoute le riz, remue 2 minutes, puis verse le vin et laisse absorber. Ajoute le bouillon louche par louche, 18 minutes en tout. / {p} / Hors du feu, incorpore le beurre et le parmesan, couvre 2 minutes et sers.
courgette-citron|Risotto courgettes et citron|jvw|pe|l|courgette 3,citron 1|Fais revenir les courgettes en dés à part 8 minutes, puis ajoute-les au riz avec le zeste de citron.
poireaux-truite|Risotto poireaux et truite fumée|cvp|ahp||poireau 3,truite 150|Fais fondre les poireaux à part 12 minutes, puis ajoute-les au riz. Dépose la truite en lanières au moment de servir.
tomate-mozza|Risotto à la tomate et mozzarella|rwv|e|k|coulis 300,mozzarella 1,basilic 0.5|Ajoute le coulis à mi-cuisson, puis la mozzarella en dés et le basilic à la fin.
crevettes|Risotto aux crevettes et petits pois|cpv|*||crevette 350,petitpois 200,citron 0.5,parmesan 40|Ajoute les petits pois 5 minutes avant la fin. Saisis les crevettes à part 3 minutes, puis ajoute-les avec le citron.
epinards-chevre|Risotto épinards et chèvre|cVw|*||epinard 300,chevre 120,parmesan 40|Incorpore les épinards 3 minutes avant la fin, puis le chèvre en morceaux.
betterave|Risotto à la betterave et feta|mwv|ah|l|betterave 3,feta 100,noix 30,parmesan 40|Mixe une betterave et coupe les autres en dés, puis ajoute-les à mi-cuisson. Termine avec la feta et les noix.
chorizo|Risotto au chorizo et poivron|rob|*|i|chorizo 100,poivron 2|Fais revenir le chorizo et les poivrons en dés à part 8 minutes, puis ajoute-les au riz.
poulet-champignon|Risotto poulet et champignons|cbd|*|k|poulet 350,champignon 300|Dore le poulet et les champignons à part 10 minutes, puis ajoute-les au riz.
fenouil-orange|Risotto au fenouil et cabillaud|cwv|ahp|l|fenouil 2,cabillaud 450,parmesan 40|Fais fondre le fenouil émincé à part 12 minutes et ajoute-le au riz. Poêle le poisson 4 minutes par face et pose-le dessus.
potimarron-lardons|Risotto potimarron et lardons|obj|ah|k|potimarron 600,lardon 120|Fais revenir le potimarron en dés et les lardons 15 minutes, puis ajoute-les au riz.

# plaque|roti|50|b|huileolive 4|Préchauffe le four à 200 °C et recouvre une grande plaque de papier cuisson. / Coupe les légumes en morceaux de taille proche et enrobe-les d’huile, de sel et de poivre. / {p} / Remue une fois à mi-cuisson, vérifie que tout est tendre et bien doré, puis sers directement sur la plaque.
saucisse-legumes|Plaque de saucisses et légumes d’hiver|boV|ah|r|saucisse 4,carotte 4,pommedeterre 700,oignonrouge 2,thym 3|Étale tout sur la plaque avec le thym et pose les saucisses dessus. Cuis 40 minutes.
poulet-paprika|Plaque de poulet au paprika et patates|dro|*|k|cuissepoulet 4,pommedeterre 800,poivron 2,oignon 1,paprika 3|Enrobe le poulet et les légumes de paprika. Cuis 45 minutes, jusqu’à ce que le jus du poulet soit clair.
saumon-brocoli|Plaque de saumon, brocoli et citron|pVj|*|l|saumon 4,brocoli 2,pommedeterre 600,citron 1|Cuis les pommes de terre en petits cubes 20 minutes, ajoute le brocoli 8 minutes, puis le saumon et le citron 12 minutes.
poulet-miel-moutarde|Plaque de poulet miel moutarde|doj|ah|k|cuissepoulet 4,moutarde 2,miel 2,carotte 5,panais 3|Badigeonne le poulet de moutarde et de miel. Cuis avec les légumes 45 minutes.
feta-tomates|Plaque de feta et tomates rôties|rwv|e|l|feta 300,tomatecerise 600,poischiche 1,oignonrouge 1,origan 2,semoule 250|Pose la feta au centre des légumes et des pois chiches, avec l’origan. Cuis 30 minutes et prépare la semoule.
merguez-legumes|Plaque de merguez et légumes d’été|brv|e|i|merguez 8,courgette 2,poivron 2,oignonrouge 1,semoule 250,cumin 1|Ajoute le cumin aux légumes et cuis-les 20 minutes. Pose les merguez dessus pour 20 minutes et prépare la semoule.
potimarron-chevre|Plaque de potimarron, chèvre et noix|owb|ah|l|potimarron 1000,oignonrouge 2,chevre 180,noix 50,miel 1,quinoa 250|Cuis les légumes 30 minutes, ajoute le chèvre, les noix et le miel pour 6 minutes. Prépare le quinoa.
porc-pommes|Plaque de filet mignon aux pommes|pjb|ah|r|filetmignon 700,pomme 3,oignon 2,pommedeterre 600,moutarde 1,thym 3|Badigeonne la viande de moutarde. Cuis les pommes de terre et les oignons 15 minutes, puis ajoute la viande et les pommes 30 minutes.
cabillaud-chorizo|Plaque de cabillaud, chorizo et tomates|wrb|*||cabillaud 600,chorizo 80,tomatecerise 400,pommedeterre 700|Cuis les pommes de terre en petits cubes 25 minutes. Ajoute tomates, chorizo et poisson pour 14 minutes.
choufleur-poischiche|Plaque de chou-fleur et pois chiches épicés|jdw|ahp|lm|choufleur 1,poischiche 2,curry 1,oignonrouge 1,yaourt 200,citron 1,painpita 4|Enrobe les légumes et les pois chiches de curry. Cuis 35 minutes, puis sers avec le yaourt au citron et les pitas.
halloumi-legumes|Plaque d’halloumi et légumes du soleil|wrm|e|l|halloumi 350,aubergine 1,courgette 2,poivron 1,herbes 1,boulgour 250|Cuis les légumes 30 minutes avec les herbes. Ajoute l’halloumi en tranches pour 10 minutes et prépare le boulgour.
tofu-patatedouce|Plaque de tofu et patate douce|doV|ah|l|tofu 400,patatedouce 700,brocoli 1,soja 3,miel 1,sesame 1|Mélange le tofu avec la sauce soja et le miel. Cuis la patate douce 20 minutes, puis ajoute le tofu et le brocoli 20 minutes.

# mijote|cocotte|75|ra|oignon 2,ail 2,huileolive 2,laurier 1,thym 2|Fais dorer la viande ou les légumes par petites quantités dans l’huile, puis réserve-les. / Fais fondre les oignons émincés et l’ail dans la même cocotte. / {p} / Goûte, rectifie l’assaisonnement et laisse reposer 10 minutes avant de servir.
poulet-chasseur|Poulet chasseur|dbr|*||cuissepoulet 4,champignon 300,vinblanc 150,tomateboite 1,pommedeterre 700|Remets le poulet avec les champignons, le vin, les tomates et les herbes. Mijote 45 minutes et cuis les pommes de terre à la vapeur.
porc-moutarde|Mijoté de porc à la moutarde|pcv|*|@90|echineporc 800,carotte 4,moutarde 3,creme 120,bouillon 1,riz 300|Remets la viande avec les carottes, les herbes et 500 ml de bouillon. Mijote 1 heure, ajoute la moutarde et la crème, puis sers avec le riz.
boeuf-carottes|Bœuf aux carottes|bor|*|b@160|boeufbraiser 900,carotte 8,concentre 2,bouillon 1,pommedeterre 600|Remets la viande avec le concentré, les herbes et 800 ml de bouillon. Mijote 1 h 45, ajoute carottes et pommes de terre, puis poursuis 40 minutes.
coq-cidre|Poulet au cidre et aux pommes|djw|ah||cuissepoulet 4,cidre 400,pomme 3,creme 120,champignon 200,riz 300|Remets le poulet avec le cidre, les champignons et les herbes. Mijote 40 minutes, ajoute la crème et les pommes dorées, puis sers avec le riz.
veau-olives|Veau aux olives et à la tomate|rvb|*|@125|veau 800,tomateboite 2,olive 100,carotte 3,vinblanc 100,tagliatelle 350|Remets la viande avec le vin, les tomates, les carottes et les herbes. Mijote 1 h 30, ajoute les olives et sers avec les pâtes.
osso-orange|Mijoté de dinde à l’orange|odj|ah|@60|dinde 700,orange 2,carotte 5,bouillon 1,semoule 280,cumin 1|Remets la dinde en gros morceaux avec les carottes, le cumin, le jus des oranges et 300 ml de bouillon. Mijote 35 minutes et sers avec la semoule.
goulash|Goulasch de bœuf au paprika|rbo|*|Em@160|boeufbraiser 900,paprika 5,poivron 2,tomateboite 1,pommedeterre 700,bouillon 1|Ajoute le paprika, la viande, les tomates et 700 ml de bouillon. Mijote 1 h 45, ajoute poivrons et pommes de terre, puis poursuis 35 minutes.
navarin|Navarin d’agneau printanier|bov|p|@115|agneau 900,carotte 4,navet 4,petitpois 200,concentre 1,farine 20,pommedeterre 500|Remets l’agneau, ajoute la farine, le concentré, les herbes et 900 ml d’eau. Mijote 1 heure, ajoute les légumes 30 minutes et les petits pois à la fin.
haricots-saucisse|Haricots blancs et saucisses à la tomate|rbw|ah|b|saucisse 4,haricotblanc 3,tomateboite 1,carotte 2,concentre 1|Remets les saucisses avec les carottes, les tomates, le concentré et les herbes. Mijote 25 minutes, ajoute les haricots et poursuis 15 minutes.
ragout-champignons|Ragoût de champignons et lentilles|bBv|ah|l|champignon 600,lentille 250,carotte 3,vinrouge 150,concentre 1,pommedeterre 600|Ajoute les carottes, le vin, le concentré, les lentilles, les herbes et 900 ml d’eau. Mijote 35 minutes et sers avec les pommes de terre vapeur.
legumes-tajine|Tajine de légumes et pois chiches|ojv|*|Olm|carotte 4,courgette 2,patatedouce 400,poischiche 1,rashanout 2,raisinsec 40,semoule 280,amande 30|Ajoute le ras el-hanout, les légumes en gros morceaux, les raisins et 400 ml d’eau. Mijote 30 minutes, ajoute les pois chiches et sers avec la semoule et les amandes.
rougail|Rougail saucisse|rbw|*|Fmi|saucisse 6,tomateboite 2,gingembre 20,curcuma 1,piment 1,riz 300,haricotrouge 1|Remets les saucisses tranchées avec le gingembre, le curcuma, le piment et les tomates. Mijote 35 minutes et sers avec le riz et les haricots rouges.
joue-biere|Bœuf mijoté à l’orange et au vin rouge|Boj|ah|@165|boeufbraiser 900,vinrouge 400,orange 1,carotte 5,polenta 220,parmesan 40,farine 20|Ajoute la viande, la farine, le vin, le zeste d’orange, les herbes et 400 ml d’eau. Mijote 2 h 15 avec les carottes et sers avec la polenta au parmesan.

# poisson|assiette|30|l|citron 1,huileolive 2|Prépare la garniture en premier, le poisson cuit très vite. / {p} / Assaisonne le poisson et cuis-le 3 à 5 minutes par face à la poêle, jusqu’à ce que la chair se détache facilement. / Arrose de citron et sers aussitôt.
lieu-lentilles|Lieu noir et lentilles à la moutarde|wBv|*|b|lieu 600,lentille 280,carotte 2,echalote 1,moutarde 1,creme 60|Cuis les lentilles et les carottes en dés 25 minutes, égoutte-les, puis ajoute l’échalote, la moutarde et la crème.
cabillaud-puree|Cabillaud et purée de panais|wcv|ah|k|cabillaud 600,panais 5,pommedeterre 300,beurre 30,lait 100|Cuis panais et pommes de terre 20 minutes, puis écrase-les avec le beurre et le lait.
saumon-quinoa|Saumon, quinoa et courgettes|pjv|pe||saumon 4,quinoa 260,courgette 3,yaourt 120,ciboulette 0.5|Cuis le quinoa, dore les courgettes en rondelles 8 minutes, puis mélange le yaourt et la ciboulette.
lieu-ratatouille|Lieu noir et ratatouille express|wrv|e|b|lieu 600,courgette 2,aubergine 1,poivron 1,tomate 3,ail 2,herbes 1,riz 250|Fais revenir tous les légumes en petits dés avec l’ail et les herbes 20 minutes. Cuis le riz.
cabillaud-pesto|Cabillaud au pesto et haricots verts|wvV|*||cabillaud 600,pesto 80,haricotvert 600,pommedeterre 500|Cuis les pommes de terre et les haricots verts. Nappe le poisson de pesto juste après cuisson.
saumon-epinards|Saumon et épinards à la crème|pVc|*|k|saumon 4,epinard 600,creme 120,ail 1,riz 280|Fais tomber les épinards avec l’ail, ajoute la crème et cuis le riz.
lieu-carottes|Lieu noir, carottes au cumin et orange|woj|*|b|lieu 600,carotte 8,orange 1,cumin 1,boulgour 260,coriandre 0.25|Cuis les carottes en rondelles avec le cumin, le jus d’orange et un peu d’eau 15 minutes. Prépare le boulgour.
cabillaud-champignons|Cabillaud aux champignons|wbv|ah||cabillaud 600,champignon 500,creme 100,persil 0.5,echalote 1,riz 280|Dore les champignons et l’échalote 10 minutes, ajoute la crème et le persil. Cuis le riz.
saumon-chou|Saumon et chou rouge aux pommes|pmj|ah||saumon 4,chourouge 600,pomme 2,vinaigre 2,oignon 1,pommedeterre 500|Fais compoter le chou, l’oignon, les pommes et le vinaigre 30 minutes à couvert. Cuis les pommes de terre.
crevettes-polenta|Crevettes à l’ail et polenta|pjr|*||crevette 500,polenta 200,lait 400,tomatecerise 250,ail 3,parmesan 40,persil 0.5|Cuis la polenta dans le lait et 400 ml d’eau, puis ajoute le parmesan. Fais revenir l’ail et les tomates 5 minutes. Les crevettes cuisent 3 minutes en tout.
lieu-vert|Lieu noir, purée de brocoli|wVj|*|kb|lieu 600,brocoli 2,pommedeterre 400,beurre 30,parmesan 30|Cuis le brocoli et les pommes de terre 18 minutes, puis écrase-les avec le beurre et le parmesan.

# bowl|bowl|35|l|avocat 1,carotte 2,sesame 1|Lance la cuisson de la base et prépare la sauce. / {p} / Râpe les carottes et tranche l’avocat. / Dresse chaque bol par zones, arrose de sauce et parsème de sésame.
poulet-teriyaki|Bowl de poulet teriyaki|dvow|*|jmk|riz 300,poulet 500,soja 4,miel 2,concombre 1,huile 1|Cuis le riz. Dore le poulet en morceaux 8 minutes, ajoute la sauce soja et le miel, puis laisse caraméliser.
boeuf-coreen|Bowl de bœuf caramélisé façon coréenne|bjow|*|jm|riz 300,steak 450,soja 4,miel 2,ail 2,concombre 1,oeuf 4,huile 2|Cuis le riz. Saisis le bœuf en lamelles avec l’ail, ajoute sauce soja et miel. Cuis un œuf au plat par personne.
tofu-cacahuete|Bowl de tofu sauce cacahuète|dovm|*|jm|riz 300,tofu 400,chourouge 200,beurrecacahuete 3,soja 3,citronvert 1,huile 2|Cuis le riz. Dore le tofu en cubes 8 minutes. Délaye le beurre de cacahuète avec la sauce soja, le citron vert et un peu d’eau tiède.
falafel|Bowl de pois chiches rôtis au paprika|jrvo|*|b|boulgour 260,poischiche 2,paprika 2,tomate 3,yaourt 150,citron 1,huileolive 3|Cuis le boulgour. Rôtis les pois chiches avec l’huile et le paprika 25 minutes à 200 °C. Mélange le yaourt et le citron.
crevette-mangue|Bowl de crevettes et mangue|pjvw|pe|m|riz 300,crevette 400,mangue 1,citronvert 1,concombre 1,soja 3,huile 1|Cuis le riz. Saisis les crevettes 3 minutes, puis mélange la sauce soja et le citron vert.
patatedouce-feta|Bowl patate douce, lentilles et feta|oBwv|ah|b|lentille 250,patatedouce 700,feta 120,roquette 80,moutarde 1,vinaigre 2,huileolive 4|Cuis les lentilles 25 minutes et rôtis la patate douce en cubes 25 minutes à 210 °C. Prépare une vinaigrette.
thon|Bowl de thon, riz et crudités|bvow|*|bk|riz 300,thon 3,mayonnaise 3,soja 2,concombre 1,mais 1|Cuis le riz. Mélange le thon égoutté avec la mayonnaise et la sauce soja.
oeuf-epinard|Bowl quinoa, œuf mollet et épinards|jVow|*||quinoa 260,oeuf 4,epinard 250,champignon 250,soja 3,huile 2|Cuis le quinoa et les œufs 6 minutes 30. Fais sauter les champignons, puis ajoute les épinards.
dinde-ble|Bowl de dinde grillée et houmous|djvo|*||boulgour 260,dinde 450,poischiche 1,tahini 2,citron 1,cumin 1,tomate 2,huileolive 3|Cuis le boulgour et grille la dinde en lanières 7 minutes. Mixe les pois chiches avec le tahini, le citron, le cumin et un peu d’eau.
porc-citronnelle|Bowl de porc grillé et nouilles de riz|bwov|pe|jm|nouilleriz 250,echineporc 500,nuocmam 3,sucre 1,ail 2,citronvert 1,concombre 1,menthe 0.25,huile 1|Cuis les nouilles et rince-les. Marine le porc en lamelles avec la moitié du nuoc-mâm, le sucre et l’ail, puis grille-le 8 minutes. Mélange le reste avec le citron vert.

# oeufs|tarte|30|b|oeuf 8,paincampagne 4,huileolive 2|Bats les œufs avec du sel et du poivre. / {p} / Verse les œufs sur la garniture dans une grande poêle et cuis 6 minutes à feu doux. / Termine 5 minutes sous le gril, jusqu’à ce que le dessus soit pris, puis sers avec le pain.
poivrons|Frittata aux poivrons et basilic|jrv|e|l|poivron 3,oignon 1,basilic 0.5|Fais revenir les poivrons et l’oignon émincés 12 minutes, puis ajoute le basilic.
pommesdeterre-lardons|Omelette paysanne|jbd|*|r|pommedeterre 500,lardon 150,oignon 1|Fais dorer les pommes de terre en petits dés 15 minutes, puis ajoute les lardons et l’oignon 8 minutes.
brocoli-cheddar|Frittata brocoli et cheddar|jVo|*|k|brocoli 1,cheddar 100|Cuis le brocoli 5 minutes à l’eau, égoutte-le, puis dore-le 3 minutes avec le cheddar râpé par-dessus.
chevre-epinard|Frittata épinards et chèvre|jVw|*|l|epinard 400,chevre 120,ail 1|Fais tomber les épinards avec l’ail, presse-les, puis ajoute le chèvre en rondelles.
tomate-feta|Frittata tomate et feta|jrw|e|l|tomatecerise 350,feta 120,origan 1|Fais revenir les tomates coupées 5 minutes, puis ajoute la feta et l’origan.
poireau-truite|Frittata poireaux et truite fumée|jvp|ahp||poireau 3,truite 120|Fais fondre les poireaux 12 minutes, puis ajoute la truite en lanières.
pates|Omelette de spaghettis|jdr|*|k|spaghetti 200,jambon 3,parmesan 50|Cuis les spaghettis, égoutte-les et fais-les dorer 4 minutes avec le jambon et le parmesan.
patatedouce-chorizo|Frittata patate douce et chorizo|job|ah|i|patatedouce 500,chorizo 80,oignon 1|Fais dorer la patate douce en petits dés 14 minutes, puis ajoute le chorizo et l’oignon 5 minutes.
asperges|Frittata aux asperges et parmesan|jvd|p|l|asperge 450,parmesan 50,ciboulette 0.5|Cuis les asperges 5 minutes à l’eau, puis fais-les dorer 3 minutes avec la ciboulette et le parmesan.
petitspois-menthe|Frittata petits pois, ricotta et menthe|jvw|pe|l|petitpois 300,ricotta 150,menthe 0.25|Cuis les petits pois 4 minutes, puis ajoute la ricotta par cuillerées et la menthe.

# sandwich|sandwich|20|sk|baguette 2,laitue 0.5|Coupe les baguettes en deux et passe-les 4 minutes au four à 180 °C. / {p} / Tartine le pain, puis répartis la garniture et la salade. / Referme en pressant un peu et coupe chaque sandwich en deux.
poulet-curry|Sandwich poulet curry et pomme|djv|*||poulet 400,yaourt 120,curry 1,pomme 1,huile 1|Dore le poulet en dés 8 minutes, laisse tiédir, puis mélange avec le yaourt, le curry et la pomme en petits dés.
steak-oignon|Sandwich au bœuf et oignons fondants|bwv|*|r|steak 450,oignon 3,moutarde 2,cheddar 80,beurre 20|Fais fondre les oignons 15 minutes dans le beurre. Saisis le bœuf 2 à 3 minutes par face, tranche-le et ajoute le cheddar.
thon-oeuf|Sandwich thon, œuf et crudités|bjr|*|b|thon 2,oeuf 3,mayonnaise 3,tomate 2,concombre 0.5|Cuis les œufs 9 minutes, puis mélange-les avec le thon et la mayonnaise. Tranche les crudités.
mozza-tomate|Sandwich chaud tomate, mozzarella et pesto|rwv|e||mozzarella 2,tomate 3,pesto 80|Tranche les tomates et la mozzarella, puis égoutte-les bien. Repasse le sandwich garni 5 minutes au four.
merguez|Sandwich merguez, poivrons et harissa|brv|*|i|merguez 8,poivron 2,harissa 1,yaourt 80,huileolive 1|Fais griller les poivrons en lanières 8 minutes, puis les merguez 10 minutes. Mélange le yaourt et la harissa.
boulettes|Sandwich aux boulettes et sauce tomate|brw|*|r|boeufhache 450,chapelure 40,oeuf 1,coulis 250,mozzarella 1,huileolive 1,origan 1|Forme 16 boulettes avec le bœuf, la chapelure et l’œuf. Dore-les, puis mijote 12 minutes dans le coulis à l’origan.
halloumi|Sandwich halloumi, avocat et concombre|wvr|pe|l|halloumi 300,avocat 1,concombre 0.5,citron 0.5,harissa 0.5|Grille l’halloumi 2 minutes par face. Écrase l’avocat avec le citron et la harissa.
chevre-courgette|Sandwich chèvre, courgettes grillées et miel|wvd|e|l|chevre 200,courgette 2,miel 1,noix 30,huileolive 2|Grille les courgettes en fines tranches 3 minutes par face, puis ajoute le chèvre, le miel et les noix.
porc-bbq|Sandwich au porc et chou croquant|bmw|*||filetmignon 500,ketchup 3,miel 1,paprika 1,chourouge 200,mayonnaise 2,huile 1|Saisis le porc en lamelles 7 minutes, puis enrobe-le de ketchup, miel et paprika. Mélange le chou émincé et la mayonnaise.

# farcis|gratin|60|r|oignon 1,ail 2,huileolive 2,rape 60|Préchauffe le four à 190 °C et prépare les légumes à farcir. / {p} / Remplis les légumes de farce, range-les dans un plat avec un fond d’eau et parsème de fromage. / Cuis 35 minutes, jusqu’à ce que les légumes soient tendres et la farce cuite à cœur.
courgettes-boeuf|Courgettes farcies au bœuf|vbr|e|k|courgette 4,boeufhache 400,tomate 2,persil 0.5,riz 220|Creuse les courgettes. Fais revenir la chair, l’oignon, l’ail, les tomates et le bœuf 10 minutes. Cuis le riz à part.
courgettes-ricotta|Courgettes farcies ricotta et menthe|vwj|e|l|courgette 4,ricotta 300,menthe 0.25,oeuf 1,boulgour 220|Creuse les courgettes. Fais revenir la chair avec l’oignon et l’ail, puis mélange avec la ricotta, l’œuf et la menthe. Prépare le boulgour.
aubergines-agneau|Aubergines farcies au bœuf et cumin|mbr|e|m|aubergine 4,boeufhache 400,tomateboite 1,cumin 2,cannelle 1,semoule 220|Précuis les aubergines coupées en deux 15 minutes, puis creuse-les. Fais revenir la chair avec l’oignon, la viande, les épices et les tomates. Prépare la semoule.
poivrons-riz|Poivrons farcis au riz et au thon|rwb|e|b|poivron 4,riz 180,thon 2,tomate 2,olive 40|Coupe les poivrons en deux. Mélange le riz cuit, le thon, les tomates, les olives, l’oignon et l’ail revenus.
potimarron|Potimarron farci champignons et comté|obj|ah||potimarron 1600,champignon 400,comte 120,rape 0,paincampagne 3,persil 0.5|Précuis le potimarron vidé 25 minutes. Dore champignons, oignon et ail, puis mélange avec le pain en cubes et le comté.
champignons-lentilles|Poivrons farcis aux lentilles|rBv|e|lb|poivron 4,lentille 200,carotte 1,tomate 2,feta 100,rape 0|Coupe les poivrons en deux. Cuis les lentilles, puis mélange-les avec l’oignon, l’ail, la carotte râpée, les tomates et la feta.
patates-thon|Pommes de terre farcies au thon|jbv|*|kb|pommedeterre 1400,thon 2,creme 100,ciboulette 0.5,laitue 1|Cuis de grosses pommes de terre 25 minutes à l’eau et creuse-les. Mélange la chair avec le thon, la crème et la ciboulette. Prépare la salade.
chou-farci|Chou farci en lasagnes|Vbr|ah|a|chouvert 700,porchache 400,coulis 400,carotte 2,riz 150|Blanchis les feuilles de chou 6 minutes. Fais revenir la viande, les carottes, l’oignon et l’ail, puis alterne chou, farce, riz cuit et coulis.

# poulet-minute|assiette|20|ku|poulet 600,huileolive 1|Lance la cuisson de l’accompagnement et coupe le poulet en lanières fines. / Saisis le poulet 6 à 8 minutes à feu vif dans l’huile, jusqu’à ce qu’il soit doré et bien cuit à cœur. / {p} / Goûte, ajuste le sel et le poivre, puis sers aussitôt avec l’accompagnement.
citron|Poulet minute au citron|djv|*|lb|citron 1,ail 2,persil 0.5,riz 280|Ajoute l’ail 1 minute, puis le jus de citron et une cuillère d’eau. Termine avec le persil.
creme-champignon|Poulet crème et champignons|dwb|*|r|champignon 300,creme 150,riz 280|Ajoute les champignons émincés, laisse-les dorer 5 minutes, puis verse la crème et laisse épaissir.
miel-soja|Poulet miel et soja|dbv|*|jm|miel 2,soja 3,ail 1,riz 280,brocoli 1|Ajoute l’ail, le miel et la sauce soja, puis laisse caraméliser 2 minutes. Cuis le brocoli 5 minutes avec le riz.
paprika-creme|Poulet crémeux au paprika|dow|*|b|paprika 2,creme 150,tagliatelle 350|Ajoute le paprika et la crème, puis laisse frémir 3 minutes.
curry-creme|Poulet crème et curry|djw|*|b|curry 1,creme 150,riz 280,petitpois 200|Ajoute le curry, remue 1 minute, puis verse la crème et les petits pois. Laisse frémir 4 minutes.
moutarde-miel|Poulet miel et moutarde|djv|*|b|moutarde 2,miel 1,creme 80,haricotvert 500|Mélange la moutarde, le miel et la crème, verse sur le poulet et laisse frémir 2 minutes.
pesto-tomate|Poulet pesto et tomates cerises|dvr|*||pesto 80,tomatecerise 300,penne 350|Ajoute les tomates coupées en deux, laisse-les fondre 4 minutes, puis enrobe de pesto hors du feu.
tomate-mozza|Poulet tomate et mozzarella|drw|*||coulis 300,mozzarella 1,origan 1,penne 350|Verse le coulis et l’origan, laisse frémir 4 minutes, puis pose la mozzarella et couvre 2 minutes.
coco-citronvert|Poulet coco et citron vert|dwv|*|jm|laitcoco 250,citronvert 1,coriandre 0.5,riz 280|Verse le lait de coco, laisse réduire 5 minutes, puis ajoute le citron vert et la coriandre.
ail-persil|Poulet ail et persil, haricots verts|dvV|*|lb|ail 3,persil 1,beurre 20,haricotvert 600|Ajoute le beurre, l’ail et le persil, puis remue 1 minute.
fromage-ail|Poulet au fromage frais ail et herbes|dwv|*||fromagefrais 150,lait 80,courgette 2,riz 280|Ajoute les courgettes en fines rondelles 5 minutes, puis le fromage frais et le lait. Remue jusqu’à ce que la sauce soit lisse.
epinard-parmesan|Poulet aux épinards et parmesan|dVw|*||epinard 250,creme 120,parmesan 40,tagliatelle 350|Ajoute les épinards, laisse-les tomber 2 minutes, puis incorpore la crème et le parmesan.
tomatesechee|Poulet aux tomates séchées|drw|*||tomatesechee 80,creme 150,ail 1,penne 350|Ajoute les tomates séchées en lanières et l’ail, puis la crème. Laisse frémir 3 minutes.
barbecue|Poulet barbecue et maïs|dbj|*|b|ketchup 4,miel 1,vinaigre 1,paprika 1,mais 2,riz 220|Mélange le ketchup, le miel, le vinaigre et le paprika, enrobe le poulet, puis réchauffe le maïs à côté.
cajun|Poulet épicé façon cajun|dor|*|ib|paprika 2,piment 1,origan 1,poivron 2,riz 280|Ajoute les poivrons en fines lanières et les épices, puis poursuis 5 minutes.
olive-tomate|Poulet tomate et olives|drn|*|l|tomatecerise 350,olive 60,ail 2,semoule 250|Ajoute l’ail, les tomates et les olives, puis laisse compoter 5 minutes.
orange|Poulet à l’orange|doj|*||orange 2,miel 1,soja 1,riz 280,carotte 3|Ajoute les carottes en rubans fins, le jus des oranges, le miel et la sauce soja, puis laisse réduire 5 minutes.
cacahuete|Poulet sauce cacahuète|dbv|*|jm|beurrecacahuete 3,laitcoco 200,soja 2,riz 280,concombre 1|Ajoute le beurre de cacahuète, le lait de coco et la sauce soja, puis remue 3 minutes. Sers avec le concombre frais.
sesame|Poulet croustillant au sésame|djv|*|jm|maizena 3,sesame 3,soja 3,miel 2,riz 280,huileolive 3|Enrobe le poulet de fécule avant de le saisir dans l’huile. Ajoute la sauce soja, le miel et le sésame, puis remue 1 minute.
bleu|Poulet sauce au bleu|dwb|ah|r|bleu 80,creme 150,tagliatelle 350,noix 30|Ajoute la crème et le bleu, laisse fondre 3 minutes, puis parsème de noix.
yaourt-cumin|Poulet au yaourt et cumin|dwv|*|lm|yaourt 200,cumin 1,citron 0.5,concombre 1,semoule 250|Ajoute le cumin 1 minute. Hors du feu, mélange avec le yaourt et le citron, puis sers avec le concombre.
courgette-feta|Poulet, courgettes et feta|dvw|pe|l|courgette 3,feta 120,origan 1,boulgour 250|Ajoute les courgettes en demi-rondelles 6 minutes, puis la feta émiettée et l’origan.
gnocchi|Poulet et gnocchis poêlés à la crème|djw|*|r|gnocchi 700,creme 120,parmesan 40,epinard 150|Réserve le poulet et dore les gnocchis 5 minutes dans la même poêle. Remets le poulet avec la crème, les épinards et le parmesan.

# poulet-four|roti|40|kbu|poulet 600,huileolive 1|Préchauffe le four à 200 °C et sale les filets de poulet. / {p} / Mets tout dans un plat et enfourne 22 à 25 minutes, jusqu’à ce que le poulet soit bien cuit à cœur. / Laisse reposer 3 minutes, puis sers avec le jus du plat.
mozza-tomate|Poulet gratiné tomate mozzarella|dwr|*||tomate 3,mozzarella 1,herbes 1,riz 250|Couvre les filets de tomates en rondelles, de mozzarella et d’herbes. Prépare le riz à part.
jambon-fromage|Poulet farci jambon fromage|dpj|*|r|jambon 4,comte 80,haricotvert 500|Fends les filets en portefeuille, garnis-les de jambon et de comté, puis referme avec un pique. Cuis les haricots verts à part.
pesto|Poulet au four, croûte de pesto|dvj|*||pesto 80,chapelure 40,tomatecerise 300,penne 320|Tartine les filets de pesto, couvre de chapelure et entoure de tomates. Prépare les pâtes à part.
moutarde-chapelure|Poulet croustillant à la moutarde|djv|*||moutarde 3,chapelure 60,brocoli 2|Tartine les filets de moutarde et presse la chapelure dessus. Cuis le brocoli 5 minutes à l’eau.
paprika-patatedouce|Poulet au paprika et patates douces|dor|ah||paprika 2,patatedouce 700,oignonrouge 1,huileolive 3|Coupe les patates douces en petits cubes, mélange avec l’oignon, l’huile et le paprika, puis enfourne-les 10 minutes avant le poulet.
citron-courgette|Poulet au citron et courgettes au four|djv|pe|l|citron 1,courgette 4,ail 2,thym 3,semoule 220|Entoure le poulet de courgettes en petits morceaux, d’ail et de citron en tranches. Prépare la semoule à part.
cordon-bleu|Cordons bleus maison|djp|*|r|jambon 4,rape 80,farine 40,oeuf 2,chapelure 100,petitpois 400,huileolive 3|Fends les filets, garnis-les de jambon et de fromage, puis passe-les dans la farine, l’œuf et la chapelure. Arrose d’huile et cuis les petits pois à part.
creme-poireaux|Poulet au four, crème de poireaux|dvw|ahp|r|poireau 4,creme 150,moutarde 1,riz 250|Émince finement les poireaux, mélange-les avec la crème et la moutarde, puis couvre le poulet. Prépare le riz à part.
nachos|Poulet gratiné façon tex-mex|drj|*|m|coulis 250,poivron 1,mais 1,cheddar 100,cumin 1,riz 250|Couvre le poulet de coulis, de poivron en petits dés, de maïs, de cumin et de cheddar. Prépare le riz à part.
chevre-miel|Poulet au chèvre et au miel|dwj|*||chevre 120,miel 1,noix 30,roquette 80,pommedeterre 600|Cuis les pommes de terre 20 minutes à l’eau. Couvre les filets de chèvre, de miel et de noix, puis sers avec la roquette.
tandoori|Poulet façon tandoori|drw|*|mi|yaourt 200,paprika 2,cumin 1,curry 1,ail 2,citron 0.5,riz 250,concombre 1|Mélange le yaourt, les épices, l’ail et le citron, puis enrobe le poulet. Prépare le riz et le concombre à part.
teriyaki|Poulet teriyaki au four|dbv|*|jm|soja 4,miel 2,ail 1,sesame 1,riz 280,brocoli 1|Mélange la sauce soja, le miel et l’ail, puis nappe le poulet. Prépare le riz et le brocoli, et ajoute le sésame à la fin.

# feuillete|feuillete|45|k|patefeuilletee 2,oeuf 1,laitue 1,huileolive 2,vinaigre 1|Préchauffe le four à 200 °C et bats l’œuf. / {p} / Étale la garniture froide sur une pâte en laissant un bord de 2 cm, couvre avec l’autre et soude à la fourchette. Dore à l’œuf et fais quelques entailles. / Cuis 25 à 30 minutes, jusqu’à ce que le feuilletage soit bien doré, puis sers avec la salade.
jambon-fromage|Feuilleté jambon fromage|djp|*|b|jambon 6,comte 150,moutarde 1|Tartine la pâte de moutarde, puis superpose le jambon et le comté râpé.
jambon-bechamel|Feuilleté jambon et béchamel|dpw|*|r|jambon 5,beurre 30,farine 30,lait 250,rape 80,muscade 1|Prépare une béchamel épaisse avec le beurre, la farine et le lait. Ajoute la muscade, le jambon et le fromage, puis laisse refroidir.
poulet-champignon|Feuilleté poulet et champignons|ddb|*|r|poulet 350,champignon 300,creme 100,ail 1|Fais dorer le poulet en petits dés et les champignons 10 minutes. Ajoute l’ail et la crème, laisse bien réduire et refroidir.
poulet-poireau|Feuilleté poulet et poireaux|ddv|ahp||poulet 350,poireau 3,creme 80,moutarde 1,beurre 20|Fais revenir les poireaux et le poulet en dés 12 minutes dans le beurre. Ajoute la crème et la moutarde, puis laisse refroidir.
poulet-curry|Feuilleté poulet curry|ddj|*|m|poulet 400,oignon 1,curry 1,creme 80|Fais dorer le poulet en petits dés avec l’oignon et le curry 10 minutes. Ajoute la crème, laisse réduire et refroidir.
poulet-fromage|Feuilleté poulet et fromage frais|ddw|*||poulet 350,fromagefrais 150,epinard 200|Fais dorer le poulet en petits dés 8 minutes, ajoute les épinards pour les faire tomber, puis le fromage frais.
saumon-epinard|Feuilleté saumon et épinards|dpV|*||saumon 3,epinard 400,creme 60,citron 0.5|Fais tomber les épinards et presse-les bien. Mélange-les avec la crème et le citron, puis pose dessus le saumon cru sans peau.
saumon-poireau|Feuilleté saumon et poireaux|dpv|ahp||saumon 3,poireau 3,beurre 20,creme 60|Fais fondre les poireaux 12 minutes dans le beurre, ajoute la crème et laisse refroidir. Pose dessus le saumon cru sans peau.
saumonfume|Feuilleté au saumon fumé et fromage frais|dpw|*||saumonfume 200,fromagefrais 150,ciboulette 0.5|Tartine la pâte de fromage frais, puis ajoute le saumon fumé et la ciboulette.
chevre-miel|Feuilleté chèvre, miel et noix|dwj|*||chevre 200,miel 1,noix 40|Coupe le chèvre en rondelles, puis ajoute le miel et les noix concassées.
chevre-courgette|Feuilleté chèvre et courgettes|dwv|pe||chevre 180,courgette 2,ail 1,huileolive 3|Fais revenir les courgettes râpées avec l’ail 8 minutes, laisse refroidir et ajoute le chèvre.
boeuf|Feuilleté au bœuf et oignons|dbr|*|r|boeufhache 400,oignon 2,concentre 1,herbes 1|Fais bien dorer le bœuf et les oignons 10 minutes, ajoute le concentré et les herbes, puis laisse refroidir.
saucisse|Friand à la saucisse|dbj|*|rb|saucisse 4,oignon 1,persil 0.5,moutarde 1|Retire la peau des saucisses. Mélange la chair crue avec l’oignon haché et le persil, puis tartine la pâte de moutarde. Étale la farce en couche fine.
thon-tomate|Feuilleté thon et tomate|dbr|*|b|thon 2,coulis 100,oignon 1,olive 40,huileolive 3|Fais fondre l’oignon 6 minutes, ajoute le coulis et laisse épaissir. Mélange avec le thon égoutté et les olives.
champignon|Feuilleté aux champignons et ail|dbw|ah|r|champignon 500,ail 2,persil 0.5,creme 80,huileolive 3|Fais dorer les champignons 10 minutes à feu vif, ajoute l’ail, le persil et la crème, puis laisse réduire et refroidir.
pommedeterre-lardon|Feuilleté pommes de terre, lardons et fromage|djb|ah|r|pommedeterre 400,lardon 150,rape 100|Cuis les pommes de terre en fines rondelles 8 minutes à l’eau. Dore les lardons, puis mélange avec le fromage.
reblochon|Feuilleté montagnard au reblochon|dwb|ah|r|reblochon 0.5,lardon 120,oignon 1|Dore les lardons et l’oignon 8 minutes, laisse refroidir, puis ajoute le reblochon en tranches.
brocoli-cheddar|Feuilleté brocoli et cheddar|dVo|*||brocoli 1,cheddar 120|Cuis le brocoli 5 minutes à l’eau, égoutte-le très bien, puis mélange avec le cheddar râpé.
legumes|Feuilleté aux légumes du soleil|drv|e||courgette 1,poivron 1,aubergine 1,pesto 60,huileolive 4|Fais revenir les légumes en petits dés 14 minutes, laisse refroidir et mélange avec le pesto.
crevette|Feuilleté de crevettes à l’ail|dpv|*||crevette 350,fromagefrais 100,ail 1,persil 0.5|Hache grossièrement les crevettes bien séchées, puis mélange-les avec le fromage frais, l’ail et le persil.

# torsade|feuillete|30|kb|patefeuilletee 2,oeuf 1,tomate 3,huileolive 1|Préchauffe le four à 200 °C, déroule les pâtes et bats l’œuf. / {p} / Roule les pâtes garnies, coupe des tranches de 2 cm et pose-les à plat sur une plaque. Dore à l’œuf. / Cuis 15 à 18 minutes, jusqu’à ce que les roulés soient dorés, puis sers avec une salade de tomates.
jambon-fromage|Roulés feuilletés jambon fromage|djp|*||jambon 6,rape 120|Couvre les pâtes de jambon et parsème de fromage.
saumonfume|Roulés feuilletés au saumon fumé|dpw|*||saumonfume 180,fromagefrais 150,ciboulette 0.5|Tartine les pâtes de fromage frais, puis ajoute le saumon fumé et la ciboulette.
pesto-mozza|Roulés feuilletés pesto et parmesan|dvw|*||pesto 100,parmesan 50|Tartine les pâtes de pesto et parsème de parmesan.
pizza|Roulés feuilletés façon pizza|drp|*||coulis 120,jambon 3,rape 100,origan 1|Étale une fine couche de coulis, puis ajoute le jambon, le fromage et l’origan.
poulet-curry|Roulés feuilletés au poulet curry|ddj|*||poulet 250,fromagefrais 150,curry 1,huileolive 2|Fais dorer le poulet en tout petits dés 7 minutes, laisse tiédir, puis mélange avec le fromage frais et le curry.
chevre-tomate|Roulés feuilletés chèvre et tomates séchées|dwr|*||chevre 150,tomatesechee 80|Écrase le chèvre, étale-le sur les pâtes et ajoute les tomates séchées hachées.

# quiche-sans-pate|tarte|45|kb|oeuf 4,farine 80,lait 400,rape 80,laitue 1,huileolive 2,vinaigre 1|Préchauffe le four à 180 °C et beurre un moule. / {p} / Mélange la farine et les œufs, puis verse le lait peu à peu en fouettant. Ajoute la garniture et le fromage. / Verse dans le moule, cuis 35 minutes et sers avec la salade.
jambon|Quiche sans pâte jambon fromage|jpw|*||jambon 4,moutarde 1|Coupe le jambon en petits morceaux et ajoute la moutarde aux œufs.
poulet-poivron|Quiche sans pâte poulet et poivron|jdr|*||poulet 250,poivron 1,huileolive 3|Fais dorer le poulet en petits dés et le poivron 10 minutes.
saumon-brocoli|Quiche sans pâte saumon et brocoli|jpV|*||saumon 2,brocoli 1|Cuis le brocoli 4 minutes à l’eau et coupe le saumon cru en cubes.
courgette-chevre|Quiche sans pâte courgette et chèvre|jvw|pe|l|courgette 3,chevre 120,rape 0,huileolive 3|Fais revenir les courgettes râpées 8 minutes et coupe le chèvre en morceaux : il remplace le fromage râpé.
thon-tomate|Quiche sans pâte thon et tomate|jrb|*||thon 2,tomate 2,herbes 1|Égoutte le thon, épépine les tomates et coupe-les en dés, puis ajoute les herbes.
champignon-lardon|Quiche sans pâte lardons et champignons|jbd|*|r|lardon 150,champignon 250|Dore les lardons et les champignons 10 minutes, puis égoutte-les.
epinard-feta|Quiche sans pâte épinards et feta|jVw|*|l|epinard 400,feta 120,rape 0|Fais tomber les épinards et presse-les, puis émiette la feta : elle remplace le fromage râpé.

# nouilles|wok|20|jm|nouilleoeuf 300,ail 2,gingembre 10,soja 4,huile 2|Cuis les nouilles selon le paquet, rince-les à l’eau froide et égoutte-les. / Coupe tout finement avant de commencer, la cuisson va très vite. / {p} / Ajoute l’ail et le gingembre 30 secondes, puis les nouilles et la sauce soja. Fais sauter 2 minutes et sers.
poulet-legumes|Nouilles sautées poulet, chou et carottes|dov|*|kb|poulet 400,chou 250,carotte 2|Saisis le poulet en lamelles 6 minutes, puis ajoute le chou et les carottes en fins bâtonnets 4 minutes.
poulet-cacahuete|Nouilles au poulet sauce cacahuète|dbv|*|k|poulet 400,beurrecacahuete 3,citronvert 1,concombre 0.5|Saisis le poulet en lamelles 7 minutes, puis ajoute le beurre de cacahuète délayé avec le citron vert et un peu d’eau chaude. Sers avec le concombre.
poulet-citronnelle|Nouilles de riz au poulet et basilic|cdv|*|l|nouilleoeuf 0,nouilleriz 280,poulet 400,basilic 1,nuocmam 2,haricotvert 200|Saisis le poulet en lamelles 6 minutes, ajoute les haricots verts précuits et le nuoc-mâm. Garde le basilic pour la fin.
boeuf-brocoli|Nouilles sautées bœuf et brocoli|bVd|*||steak 400,brocoli 1,saucehuitre 2|Cuis le brocoli 3 minutes à l’eau. Saisis le bœuf en lamelles 2 minutes, puis ajoute le brocoli et la sauce huître.
boeuf-hache|Nouilles au bœuf haché caramélisé|bvd|*|k|boeufhache 400,miel 2,oignonnouveau 1,carotte 2|Fais bien dorer le bœuf 7 minutes, ajoute le miel et les carottes râpées, puis les oignons nouveaux.
crevette|Nouilles sautées aux crevettes|pvo|*||crevette 400,poivron 1,oignonnouveau 1,citronvert 1|Fais sauter le poivron en fines lanières 4 minutes, puis ajoute les crevettes 3 minutes. Termine avec les oignons nouveaux et le citron vert.
porc|Nouilles sautées au porc et champignons|bdv|*||filetmignon 400,champignon 250,oignonnouveau 1|Saisis le porc en fines lamelles 5 minutes, puis ajoute les champignons 4 minutes et les oignons nouveaux.
porc-hache|Nouilles au porc haché et épinards|bVd|*|b|porchache 400,epinard 250,harissa 0.5,sesame 1|Fais bien dorer le porc 7 minutes, ajoute la harissa et les épinards, puis termine avec le sésame.
saumon|Nouilles au saumon et courgettes|pvd|*|l|saumon 3,courgette 2,miel 1,sesame 1|Dore le saumon en cubes 4 minutes et réserve-le. Fais sauter les courgettes en bâtonnets 4 minutes, puis remets le saumon avec le miel et le sésame.
legumes|Nouilles sautées aux légumes croquants|vod|*|lb|brocoli 1,carotte 2,poivron 1,cajou 50|Fais sauter tous les légumes en petits morceaux 6 minutes, puis ajoute les noix de cajou.
tofu-cacahuete|Nouilles de riz au tofu et cacahuètes|dvo|*|l|nouilleoeuf 0,nouilleriz 280,tofu 350,carotte 2,cacahuete 40,citronvert 1,maizena 2|Enrobe le tofu en cubes de fécule et dore-le 7 minutes. Ajoute les carottes râpées, puis termine avec les cacahuètes et le citron vert.
canard|Nouilles sautées au canard|bod|ah||canard 2,chou 250,miel 1,oignonnouveau 1|Saisis le canard en fines lamelles 4 minutes et vide l’excès de graisse. Ajoute le chou 4 minutes, puis le miel et les oignons nouveaux.
oeuf-champignon|Nouilles aux champignons et œuf au plat|jbd|*|b|champignon 400,oeuf 4,oignonnouveau 1|Dore les champignons 7 minutes et cuis les œufs au plat à part. Ajoute les oignons nouveaux et pose un œuf sur chaque assiette.

# riz-saute|wok|20|jkb|riz 300,oeuf 2,soja 3,huile 3,oignonnouveau 1|Cuis le riz, étale-le sur un plat et laisse-le refroidir vite. Du riz de la veille gardé au frais convient aussi. / Brouille les œufs dans un peu d’huile et réserve-les. / {p} / Ajoute le riz à feu vif, puis la sauce soja, les œufs et les oignons nouveaux. Fais sauter 3 minutes et sers bien chaud.
poulet|Riz sauté au poulet|djv|*||poulet 350,petitpois 200,carotte 1|Saisis le poulet en petits dés 7 minutes, puis ajoute les petits pois et la carotte en tout petits dés 4 minutes.
poulet-ananas|Riz sauté poulet et ananas|djo|*||poulet 350,ananas 200,cajou 50,curry 1|Saisis le poulet en petits dés avec le curry 7 minutes, puis ajoute l’ananas et les noix de cajou.
crevette|Riz sauté aux crevettes|pjv|*||crevette 350,petitpois 200,ail 2|Saisis les crevettes et l’ail 3 minutes, puis ajoute les petits pois 3 minutes.
boeuf|Riz sauté au bœuf et poivrons|brv|*||steak 350,poivron 2,ail 1|Fais sauter les poivrons en dés 5 minutes, puis ajoute le bœuf en petites lamelles et l’ail 2 minutes.
porc|Riz sauté au porc et chou|bvw|*||porchache 350,chou 250,ail 2|Fais bien dorer le porc 7 minutes, puis ajoute le chou très finement émincé et l’ail 4 minutes.
saumon|Riz sauté au saumon|pvw|*|l|saumon 2,brocoli 1,sesame 1|Dore le saumon en petits cubes 4 minutes, puis ajoute le brocoli précuit et le sésame.
legumes|Riz sauté aux légumes|vow|*|l|carotte 2,courgette 1,mais 1,ail 1|Fais sauter la carotte et la courgette en tout petits dés 6 minutes, puis ajoute l’ail et le maïs.
omurice|Riz à la tomate et omelette japonaise|jrd|*||oeuf 6,poulet 250,ketchup 4,petitpois 150,soja 1|Prépare cette fois les œufs en omelettes fines. Saisis le poulet en petits dés 7 minutes, puis ajoute les petits pois et le ketchup. Sers l’omelette posée sur le riz.

# soupe-asie|bol|25|jml|bouillon 2,ail 2,gingembre 15,soja 3,oignonnouveau 1|Porte 1,3 litre d’eau à ébullition avec le bouillon, l’ail, le gingembre et la sauce soja. / {p} / Laisse frémir jusqu’à ce que tout soit bien cuit. / Répartis dans quatre grands bols et parsème d’oignons nouveaux.
poulet-nouilles|Soupe de nouilles au poulet|cdv|*|kb|poulet 400,nouilleoeuf 200,carotte 2|Ajoute le poulet en fines lamelles et les carottes en rondelles 8 minutes, puis les nouilles 4 minutes.
poulet-coco|Soupe thaïe poulet et coco|wdv|*||poulet 400,laitcoco 400,champignon 200,citronvert 1,nuocmam 1,coriandre 0.5|Ajoute le lait de coco, le poulet en fines lamelles et les champignons 10 minutes. Termine avec le nuoc-mâm, le citron vert et la coriandre.
poulet-mais|Soupe chinoise poulet et maïs|jdw|*|kb|poulet 300,mais 2,oeuf 2,maizena 2|Ajoute le poulet en tout petits dés et le maïs 8 minutes. Épaissis avec la fécule délayée dans un peu d’eau froide, puis verse les œufs battus en filet.
crevette-coco|Soupe de crevettes au curry rouge|opv|*|i|crevette 350,laitcoco 400,curryrouge 2,nouilleriz 200,citronvert 1|Ajoute la pâte de curry et le lait de coco, laisse frémir 5 minutes, puis ajoute les nouilles et les crevettes 4 minutes. Termine avec le citron vert.
boeuf|Soupe de nouilles au bœuf|bcv|*||steak 350,nouilleriz 220,carotte 2,menthe 0.5,citronvert 1|Ajoute les carottes très fines 4 minutes et les nouilles. Ajoute le bœuf en lamelles très fines pour les 2 dernières minutes, puis la menthe et le citron vert.
miso-tofu|Soupe miso au tofu et champignons|cwb|*|b|miso 3,tofu 300,champignon 200,epinard 150,soja 1,nouilleoeuf 200|Ajoute les champignons 5 minutes, puis les nouilles, le tofu en dés et les épinards 4 minutes. Hors du feu, délaye le miso dans une louche de bouillon et mélange.
miso-saumon|Soupe miso au saumon|cpv|*||miso 3,saumon 3,poireau 1,carotte 2,riz 200,soja 1|Ajoute le poireau et les carottes finement émincés 8 minutes, puis le saumon en cubes 5 minutes. Hors du feu, délaye le miso et mélange. Prépare le riz à part.
ravioles-porc|Soupe aux boulettes de porc et chou|cbv|*|kb|porchache 400,chou 300,nouilleriz 150,sesame 1|Forme des petites boulettes avec le porc et le sésame. Plonge-les dans le bouillon 10 minutes avec le chou, puis ajoute les nouilles 4 minutes.
legumes|Soupe de nouilles aux légumes|cvo|*|b|nouilleoeuf 220,carotte 2,brocoli 1,champignon 200,oeuf 4|Ajoute les légumes en petits morceaux 6 minutes, puis les nouilles 4 minutes. Cuis les œufs 7 minutes à part et pose-les dans les bols.

# riz-asie|riz|25|jm|riz 300,huile 1,soja 3|Lance la cuisson du riz. / Prépare les légumes et la sauce avant d’allumer le feu. / {p} / Sers aussitôt sur le riz bien chaud, avec toute la sauce.
oyakodon|Oyakodon, poulet et œufs sur le riz|djw|*|kr|poulet 450,oeuf 6,oignon 2,sucre 1,bouillon 0.5|Fais frémir l’oignon émincé avec la sauce soja, le sucre, le bouillon et 200 ml d’eau. Ajoute le poulet en petits morceaux 8 minutes, verse les œufs battus et couvre jusqu’à ce qu’ils soient pris.
gyudon|Gyudon, bœuf et oignons sur le riz|bwd|*|kr|steak 500,oignon 3,sucre 2,gingembre 15|Fais fondre les oignons émincés 8 minutes. Ajoute la sauce soja, le sucre, le gingembre et 150 ml d’eau, puis le bœuf en lamelles très fines 3 minutes.
katsu|Poulet pané japonais et chou croquant|djv|*|ks|poulet 550,farine 40,oeuf 2,chapelure 100,chou 300,ketchup 3,huile 5|Aplatis le poulet et passe-le dans la farine, l’œuf et la chapelure. Dore-le 5 minutes par face. Mélange le ketchup et la sauce soja, puis sers avec le chou très finement émincé.
katsu-curry|Poulet pané au curry japonais|doj|*|kr|poulet 500,farine 60,oeuf 2,chapelure 100,carotte 2,oignon 1,curry 2,bouillon 1,huile 5|Fais revenir l’oignon et les carottes, ajoute le curry, 20 g de farine et 500 ml de bouillon, puis mijote 12 minutes. Pane le poulet et dore-le 5 minutes par face.
kungpao|Poulet aux cacahuètes façon kung pao|drb|*|i|poulet 550,cacahuete 60,poivron 2,vinaigre 2,sucre 1,piment 1,maizena 1,ail 2|Saisis le poulet en dés 6 minutes, ajoute les poivrons et l’ail 4 minutes. Mélange sauce soja, vinaigre, sucre, piment, fécule et 80 ml d’eau, verse et laisse épaissir. Ajoute les cacahuètes.
poulet-citron|Poulet au citron à la chinoise|djv|*|k|poulet 550,citron 2,miel 3,maizena 4,haricotvert 300,soja 1,huile 3|Enrobe le poulet en morceaux de 3 cuillères de fécule et dore-le 8 minutes. Chauffe le jus des citrons, le miel, la sauce soja, 100 ml d’eau et le reste de fécule, puis nappe. Cuis les haricots verts à part.
poulet-gingembre|Poulet au gingembre et oignons|dwv|*|l|poulet 550,gingembre 40,oignon 2,saucehuitre 2,oignonnouveau 1|Saisis le poulet en lamelles 6 minutes. Ajoute les oignons et le gingembre en fins bâtonnets 5 minutes, puis la sauce soja, la sauce huître et les oignons nouveaux.
poulet-basilic|Poulet haché au basilic thaï|dvj|*|i|poulet 500,basilic 1,ail 3,piment 1,saucehuitre 2,oeuf 4,sucre 1|Hache le poulet au couteau et saisis-le 6 minutes avec l’ail et le piment. Ajoute la sauce soja, la sauce huître et le sucre, puis le basilic. Sers avec un œuf au plat.
bulgogi|Bœuf mariné façon bulgogi|bov|*|k|steak 500,miel 2,ail 2,poire 1,carotte 2,sesame 1,oignonnouveau 1|Râpe la demi-poire et mélange-la avec la sauce soja, le miel et l’ail. Enrobe le bœuf en lamelles, puis saisis-le 3 minutes à feu très vif avec les carottes râpées. Parsème de sésame.
boeuf-huitre|Bœuf sauce huître et brocoli|bVw|*||steak 500,brocoli 2,saucehuitre 3,ail 2,maizena 1|Cuis le brocoli 3 minutes à l’eau. Saisis le bœuf en lamelles 2 minutes, ajoute l’ail, la sauce huître, la fécule délayée dans 80 ml d’eau et le brocoli.
porc-gingembre|Porc au gingembre à la japonaise|bwv|*|b|filetmignon 500,gingembre 30,oignon 2,miel 1,chou 250|Saisis le porc en fines tranches 5 minutes avec l’oignon. Ajoute le gingembre râpé, la sauce soja et le miel, laisse réduire 2 minutes et sers avec le chou émincé.
porc-aubergine|Porc haché et aubergines à l’ail|bmv|e||porchache 400,aubergine 3,ail 4,miel 1,vinaigre 1,huile 4|Dore les aubergines en petits bâtonnets 10 minutes et réserve-les. Fais bien dorer le porc et l’ail, puis remets les aubergines avec la sauce soja, le miel et le vinaigre.
saumon-teriyaki|Saumon teriyaki à la poêle|pbv|*|kl|saumon 4,miel 2,vinaigre 1,sesame 1,haricotvert 400|Cuis le saumon 4 minutes côté peau et 3 minutes de l’autre. Ajoute la sauce soja, le miel et le vinaigre, puis laisse napper. Sers avec les haricots verts et le sésame.
saumon-miso|Saumon au miso et concombre|pcv|*|l|saumon 4,miso 2,miel 1,concombre 1,vinaigre 1,sesame 1,soja 1|Mélange le miso, le miel et la sauce soja, nappe le saumon et cuis-le 12 minutes au four à 200 °C. Assaisonne le concombre avec le vinaigre et le sésame.
crevette-sel|Crevettes sautées à l’ail et citron vert|pvw|*|l|crevette 500,ail 4,citronvert 1,courgette 2,miel 1|Fais sauter les courgettes en demi-rondelles 5 minutes. Ajoute l’ail et les crevettes 3 minutes, puis la sauce soja, le miel et le citron vert.
crevette-aigredouce|Crevettes à l’aigre-douce|prj|*|k|crevette 500,ananas 200,poivron 1,ketchup 3,vinaigre 2,sucre 1,maizena 1,soja 1|Fais sauter le poivron 4 minutes, puis les crevettes 3 minutes. Ajoute l’ananas, le ketchup, le vinaigre, le sucre, la sauce soja et la fécule délayée dans 80 ml d’eau.
tofu-mapo|Tofu façon mapo au porc haché|rwb|*|i|tofu 400,porchache 250,harissa 1,miso 1,ail 2,maizena 1,oignonnouveau 1|Fais bien dorer le porc avec l’ail. Ajoute la harissa, le miso, la sauce soja et 250 ml d’eau, puis le tofu en cubes 6 minutes. Épaissis avec la fécule délayée.
aubergine-miso|Aubergines laquées au miso|mbj|e|l|aubergine 4,miso 3,miel 2,sesame 2,huile 4,soja 1,edamame 300|Coupe les aubergines en tranches et dore-les 10 minutes. Mélange le miso, le miel, la sauce soja et 3 cuillères d’eau, nappe et laisse caraméliser 2 minutes. Sers avec le sésame et les edamames cuits à l’eau.
bibimbap|Bibimbap au bœuf|bvoj|*|kl|boeufhache 350,epinard 250,carotte 2,concombre 1,oeuf 4,harissa 1,miel 1,sesame 1|Fais dorer le bœuf avec la sauce soja et le miel. Fais tomber les épinards, râpe les carottes et tranche le concombre. Dresse par zones avec un œuf au plat, le sésame et un peu de harissa.

# nems|tarte|40|jms|brick 12,laitue 1,menthe 0.5,carotte 2,nuocmam 2,citronvert 1,sucre 1,huile 3,nouilleriz 80|Préchauffe le four à 200 °C, trempe les nouilles et mélange le nuoc-mâm, le citron vert, le sucre et 4 cuillères d’eau pour la sauce. / {p} / Mélange avec les nouilles coupées et les carottes râpées. Roule la farce dans les feuilles de brick et huile-les au pinceau. / Cuis 15 à 18 minutes en les retournant, puis sers dans la salade avec la menthe et la sauce.
poulet|Nems au poulet, cuits au four|dvo|*|k|poulet 400,champignon 150,oignon 1|Hache le poulet, l’oignon et les champignons, puis fais-les bien dorer 8 minutes.
porc|Nems au porc, cuits au four|bvo|*|k|porchache 400,champignon 150,oignon 1|Fais bien dorer le porc avec l’oignon et les champignons hachés 8 minutes.
crevette|Nems aux crevettes, cuits au four|pvo|*||crevette 350,ail 2,oignonnouveau 1|Hache les crevettes et saisis-les 3 minutes avec l’ail et les oignons nouveaux.
legumes|Nems aux légumes, cuits au four|vod|*|l|chou 300,champignon 250,ail 2,soja 2,nuocmam 0|Fais sauter le chou et les champignons hachés 8 minutes avec l’ail. Dans la sauce, remplace le nuoc-mâm par la sauce soja.

# couscous|couscous|55|mO|semoule 400,carotte 4,courgette 2,navet 2,poischiche 1,oignon 1,tomateboite 1,rashanout 2,huileolive 3|Fais revenir l’oignon dans l’huile avec le ras el-hanout. / {p} / Ajoute les carottes, les navets, les tomates et 1,2 litre d’eau. Mijote 20 minutes, puis ajoute les courgettes et les pois chiches pour 12 minutes. / Fais gonfler la semoule dans son volume d’eau bouillante, égrène-la et sers avec les légumes et le bouillon.
poulet|Couscous au poulet|jod|*|k|cuissepoulet 4|Ajoute les cuisses de poulet et dore-les 10 minutes sur toutes les faces.
agneau|Couscous à l’agneau|jbo|*|a@125|agneau 800|Ajoute l’agneau, dore-le, couvre d’eau et mijote 1 heure avant les légumes.
boeuf|Couscous au bœuf|jbv|*|a@160|boeufbraiser 800|Ajoute la viande, dore-la, couvre d’eau et mijote 1 h 30 avant les légumes.
boulettes|Couscous aux boulettes|jbr|*|kb|boeufhache 500,persil 0.5,cumin 1|Mélange le bœuf, le persil et le cumin, forme des boulettes et dore-les. Réserve-les, puis remets-les avec les courgettes.
royal|Couscous royal|jbo|*|r@130|agneau 400,cuissepoulet 4,merguez 4,harissa 1|Dore l’agneau, couvre d’eau et mijote 1 heure. Ajoute le poulet doré en même temps que les légumes, et grille les merguez à part.
legumes|Couscous aux légumes|jov|*|lb|aubergine 1,poivron 1|Ajoute l’aubergine et le poivron en gros morceaux, puis fais-les dorer 5 minutes.
poisson|Couscous au poisson|jwo|*|l|cabillaud 700,cumin 1,citron 1|Garde le poisson pour la fin : pose-le dans le bouillon frémissant pour les 8 dernières minutes, avec le cumin et le citron.
dinde|Couscous à la dinde|jdv|*|kb|dinde 600|Ajoute la dinde en gros morceaux et dore-la 6 minutes. Retire-la, puis remets-la avec les courgettes.
raisins|Couscous poulet, oignons et raisins|jdb|*|k|cuissepoulet 4,oignon 4,raisinsec 100,miel 2,cannelle 1,tomateboite 0|Dore le poulet. À part, fais confire trois oignons émincés avec les raisins, le miel et la cannelle 20 minutes. Oublie les tomates : le bouillon reste doré.
oeufs|Couscous de légumes et œufs durs|jow|*|b|oeuf 6,potimarron 400|Ajoute le potimarron en gros cubes. Cuis les œufs 9 minutes à part et pose-les sur la semoule.

# tajine|tajine|60|mOa|oignon 2,ail 2,rashanout 2,semoule 300,huileolive 2,coriandre 0.5|Fais fondre les oignons et l’ail dans l’huile avec le ras el-hanout. Une cocotte convient très bien si tu n’as pas de plat à tajine. / {p} / Mijote à couvert et à feu doux jusqu’à ce que tout soit tendre, en ajoutant un peu d’eau si besoin. / Parsème de coriandre et sers avec la semoule.
poulet-abricots|Tajine de poulet aux abricots|dov|*|k|cuissepoulet 4,abricotsec 150,miel 1,amande 30|Dore les cuisses, ajoute 300 ml d’eau et compte 40 minutes. Ajoute les abricots et le miel pour les 15 dernières minutes, puis les amandes.
poulet-pommesdeterre|Tajine de poulet aux pommes de terre|djv|*|kb|cuissepoulet 4,pommedeterre 700,curcuma 1,olive 60|Dore les cuisses, ajoute les pommes de terre en quartiers, le curcuma et 400 ml d’eau. Compte 45 minutes et ajoute les olives à la fin.
poulet-carottes|Tajine de poulet aux carottes|dov|*|kb|cuissepoulet 4,carotte 6,cumin 1,citron 0.5|Dore les cuisses, ajoute les carottes, le cumin et 300 ml d’eau. Compte 45 minutes et termine avec le citron.
poulet-miel|Tajine de poulet au miel et raisins|dbj|*|k|cuissepoulet 4,raisinsec 80,miel 2,cannelle 1,amande 30|Dore les cuisses, ajoute les raisins, le miel, la cannelle et 300 ml d’eau. Compte 45 minutes et ajoute les amandes.
kefta|Tajine de boulettes et œufs|rbj|*|k@45|boeufhache 500,tomateboite 2,oeuf 4,cumin 1,persil 0.5|Forme des boulettes avec le bœuf, le cumin et le persil, puis dore-les. Ajoute les tomates, compte 20 minutes, puis casse les œufs dessus pour les 6 dernières minutes.
boeuf-legumes|Tajine de bœuf aux légumes|bov|*|@150|boeufbraiser 800,carotte 4,courgette 2,pommedeterre 400|Dore la viande, couvre d’eau et mijote 1 h 30. Ajoute carottes et pommes de terre 20 minutes, puis les courgettes 15 minutes.
boeuf-pruneaux|Tajine de bœuf aux pruneaux|bBj|ahp|r@140|boeufbraiser 800,pruneau 200,miel 1,cannelle 1,amande 30|Dore la viande, couvre d’eau et mijote 1 h 45. Ajoute les pruneaux, le miel et la cannelle 15 minutes, puis les amandes.
agneau-abricots|Tajine d’agneau aux abricots|boj|*|@125|agneau 800,abricotsec 150,miel 1,amande 30|Dore l’agneau, couvre d’eau et mijote 1 h 30. Ajoute les abricots et le miel 15 minutes, puis les amandes.
agneau-artichaut|Tajine d’agneau aux petits pois|bvV|p|@125|agneau 800,petitpois 400,artichaut 300,citronconfit 0.5|Dore l’agneau, couvre d’eau et mijote 1 h 30. Ajoute les artichauts 15 minutes, puis les petits pois et le citron confit 8 minutes.
poisson|Tajine de poisson aux tomates|wrv|*|l@45|cabillaud 700,tomateboite 1,poivron 1,pommedeterre 400,citron 0.5,cumin 1|Ajoute les pommes de terre en fines rondelles, le poivron, les tomates, le cumin et 200 ml d’eau pour 25 minutes. Pose le poisson et le citron 8 minutes.
patatedouce|Tajine de patate douce et pruneaux|oBj|ah|l@45|patatedouce 800,carotte 3,pruneau 120,poischiche 1|Ajoute la patate douce et les carottes en gros morceaux avec 300 ml d’eau pour 25 minutes, puis les pruneaux et les pois chiches 10 minutes.
courgettes|Tajine de courgettes et pois chiches|vjr|pe|lb@45|courgette 4,tomate 4,poischiche 2,menthe 0.25|Ajoute les tomates, les pois chiches et 150 ml d’eau pour 15 minutes, puis les courgettes en tronçons 15 minutes. Termine avec la menthe.
dinde|Tajine de dinde citron et courgettes|djv|pe|kl@45|dinde 600,courgette 3,citronconfit 0.5,olive 60|Dore la dinde en morceaux et ajoute 200 ml d’eau. Ajoute les courgettes, les olives et le citron confit, puis compte 20 minutes.

# semoule|couscous|20|Ob|semoule 320,huileolive 2,citron 0.5|Verse la semoule dans un plat avec l’huile et une pincée de sel, couvre de son volume d’eau bouillante et laisse gonfler 5 minutes. / {p} / Égrène la semoule à la fourchette et ajoute le citron. / Mélange, goûte et sers tiède ou chaud.
poulet-courgette|Semoule au poulet et courgettes|jdv|pe|lku|poulet 450,courgette 3,cumin 1|Dore le poulet en petits dés 6 minutes avec le cumin, puis ajoute les courgettes en petits dés 6 minutes.
poulet-raisins|Semoule au poulet, raisins et amandes|jdb|*|k|poulet 450,raisinsec 60,amande 40,cannelle 1|Dore le poulet en petits dés 8 minutes avec la cannelle, puis ajoute les raisins et les amandes 2 minutes.
merguez|Semoule aux merguez et poivrons|jbr|*|i|merguez 8,poivron 2|Fais dorer les merguez en tronçons 6 minutes, puis ajoute les poivrons en petits dés 8 minutes.
boeuf|Semoule au bœuf haché et carottes|jbo|*|ku|boeufhache 400,carotte 3,cumin 1,oignon 1|Fais dorer le bœuf et l’oignon 6 minutes avec le cumin, puis ajoute les carottes râpées 5 minutes.
thon|Semoule au thon et tomates|jrv|pe|ku|thon 2,tomate 4,concombre 1|Coupe les tomates et le concombre en petits dés, puis ajoute le thon égoutté.
feta|Semoule, feta et légumes croquants|jwr|pe|l|feta 180,tomatecerise 250,concombre 1,menthe 0.5,poischiche 1|Coupe les tomates et le concombre, puis ajoute les pois chiches, la feta émiettée et la menthe.
crevettes|Semoule aux crevettes et petits pois|jpv|*|l|crevette 400,petitpois 250,ail 2,paprika 1|Cuis les petits pois 4 minutes. Saisis les crevettes 3 minutes avec l’ail et le paprika, puis mélange.
carotte-pois|Semoule aux carottes et pois chiches|jow|*|la|carotte 4,poischiche 2,cumin 2,raisinsec 40|Fais revenir les carottes râpées 5 minutes avec le cumin, puis ajoute les pois chiches et les raisins.

# simple|assiette|25|kbu|beurre 20|Porte une casserole d’eau salée à ébullition pour l’accompagnement. / {p} / Ajoute le beurre dans l’accompagnement égoutté et goûte pour ajuster le sel. / Sers bien chaud.
steak-puree|Steak haché et purée maison|bjv|*|r|boeufhache 500,pommedeterre 1000,lait 150|Cuis les pommes de terre en petits cubes 15 minutes, puis écrase-les avec le lait chaud. Forme 4 steaks et cuis-les 4 minutes par face.
steak-coquillettes|Steak haché et coquillettes|bjr|*||boeufhache 500,coquillettes 350,ketchup 2|Cuis les coquillettes. Forme 4 steaks et cuis-les 4 minutes par face.
steak-haricots|Steak haché et haricots verts|bvV|*|l|boeufhache 500,haricotvert 700,ail 1|Cuis les haricots verts 9 minutes et ajoute l’ail. Forme 4 steaks et cuis-les 4 minutes par face.
jambon-puree|Jambon et purée maison|pjw|*||jambon 8,pommedeterre 1000,lait 150|Cuis les pommes de terre en petits cubes 15 minutes, puis écrase-les avec le lait chaud. Sers avec le jambon.
jambon-coquillettes|Coquillettes au jambon et fromage|pjw|*||jambon 4,coquillettes 400,rape 100|Cuis les coquillettes, puis mélange-les avec le jambon en dés et le fromage.
poulet-riz|Poulet poêlé et riz au beurre|dwv|*||poulet 600,riz 300,huile 1|Cuis le riz. Poêle les filets 6 minutes par face, jusqu’à ce qu’ils soient cuits à cœur.
poulet-puree|Poulet poêlé et purée|djw|*||poulet 600,pommedeterre 1000,lait 150,huile 1|Cuis les pommes de terre en petits cubes 15 minutes, puis écrase-les avec le lait chaud. Poêle les filets 6 minutes par face.
poulet-pates|Poulet, pâtes et sauce tomate|drj|*||poulet 500,penne 350,coulis 300,huile 1|Cuis les pâtes. Poêle le poulet en morceaux 8 minutes, puis ajoute le coulis et laisse frémir 4 minutes.
dinde-carottes|Escalope de dinde et carottes|dow|*|l|dinde 550,carotte 8,persil 0.25|Cuis les carottes en fines rondelles 12 minutes. Poêle les escalopes 4 minutes par face et parsème de persil.
dinde-panee|Escalopes panées et petits pois|djv|*||dinde 500,farine 40,oeuf 2,chapelure 100,petitpois 500,huile 4|Cuis les petits pois 5 minutes. Pane les escalopes dans la farine, l’œuf et la chapelure, puis dore-les 4 minutes par face.
saucisse-puree|Saucisses et purée|bjw|*|r|saucisse 4,pommedeterre 1000,lait 150|Cuis les saucisses 15 minutes à la poêle. Cuis les pommes de terre en petits cubes 15 minutes, puis écrase-les avec le lait chaud.
saucisse-riz|Riz à la tomate et saucisses|rbw|*||saucisse 4,riz 300,coulis 300,oignon 1|Fais dorer les saucisses en rondelles et l’oignon 12 minutes, ajoute le coulis, puis mélange avec le riz cuit.
poisson-riz|Poisson poêlé, riz et citron|wjv|*|l|lieu 600,riz 300,citron 1,huile 1|Cuis le riz. Poêle le poisson 3 à 4 minutes par face et arrose-le de citron.
poisson-pane|Poisson pané maison et purée|djw|*||cabillaud 500,farine 40,oeuf 2,chapelure 100,pommedeterre 1000,lait 150,huile 4|Cuis les pommes de terre en petits cubes 15 minutes, puis écrase-les avec le lait chaud. Pane le poisson et dore-le 4 minutes par face.
saumon-riz|Saumon poêlé et riz|pwv|*|l|saumon 4,riz 300,citron 1,courgette 2|Cuis le riz et poêle les courgettes en rondelles 8 minutes. Cuis le saumon 4 minutes par face et ajoute le citron.
saumon-pates|Pâtes au saumon et crème|pcj|*||saumon 3,tagliatelle 380,creme 150,beurre 0|Cuis les pâtes. Fais dorer le saumon en cubes 4 minutes, puis ajoute la crème. Ici, la crème remplace le beurre.
oeufs-riz|Riz, œufs au plat et tomates|wjr|*||oeuf 8,riz 300,tomate 4|Cuis le riz. Cuis les œufs au plat à feu doux et coupe les tomates en rondelles.
porc-pates|Émincé de porc et pâtes au beurre|pjv|*||filetmignon 550,tagliatelle 350,champignon 250,huile 1|Cuis les pâtes. Dore le porc en fines tranches 6 minutes, puis ajoute les champignons 5 minutes.
`;
