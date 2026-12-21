// Familles de recettes : une base commune, puis des variantes.
// Ligne « # » : # id | dessin | minutes | envies | ingrédients de base | étapes ({p} = geste propre à la variante)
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

# curry|riz|35|m|oignon 1,ail 2,gingembre 15,curry 2,laitcoco 400,riz 300,huile 2,coriandre 0.5|Fais revenir l’oignon, l’ail et le gingembre 5 minutes dans l’huile, puis ajoute le curry. / {p} / Verse le lait de coco et laisse mijoter à feu doux jusqu’à ce que tout soit bien cuit, environ 15 minutes. / Parsème de coriandre et sers avec le riz.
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

# wok|wok|25|m|ail 2,gingembre 15,soja 4,miel 1,maizena 1,huile 2,riz 300|Prépare tous les ingrédients avant d’allumer le feu, et lance la cuisson du riz. / Mélange la sauce soja, le miel, la fécule et 80 ml d’eau. / {p} / Ajoute l’ail, le gingembre et la sauce, laisse épaissir 1 à 2 minutes, puis sers avec le riz.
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

# tacos|tacos|30|sm|tortilla 8,oignonrouge 1,citronvert 1,yaourt 100|Émince l’oignon rouge et laisse-le mariner dans la moitié du jus de citron vert. / {p} / Réchauffe les tortillas 30 secondes par face dans une poêle sèche. / Garnis-les, puis ajoute l’oignon, le yaourt et le reste du citron vert.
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
goulash|Goulasch de bœuf au paprika|rbo|*|m@160|boeufbraiser 900,paprika 5,poivron 2,tomateboite 1,pommedeterre 700,bouillon 1|Ajoute le paprika, la viande, les tomates et 700 ml de bouillon. Mijote 1 h 45, ajoute poivrons et pommes de terre, puis poursuis 35 minutes.
navarin|Navarin d’agneau printanier|bov|p|@115|agneau 900,carotte 4,navet 4,petitpois 200,concentre 1,farine 20,pommedeterre 500|Remets l’agneau, ajoute la farine, le concentré, les herbes et 900 ml d’eau. Mijote 1 heure, ajoute les légumes 30 minutes et les petits pois à la fin.
haricots-saucisse|Haricots blancs et saucisses à la tomate|rbw|ah|b|saucisse 4,haricotblanc 3,tomateboite 1,carotte 2,concentre 1|Remets les saucisses avec les carottes, les tomates, le concentré et les herbes. Mijote 25 minutes, ajoute les haricots et poursuis 15 minutes.
ragout-champignons|Ragoût de champignons et lentilles|bBv|ah|l|champignon 600,lentille 250,carotte 3,vinrouge 150,concentre 1,pommedeterre 600|Ajoute les carottes, le vin, le concentré, les lentilles, les herbes et 900 ml d’eau. Mijote 35 minutes et sers avec les pommes de terre vapeur.
legumes-tajine|Tajine de légumes et pois chiches|ojv|*|lm|carotte 4,courgette 2,patatedouce 400,poischiche 1,rashanout 2,raisinsec 40,semoule 280,amande 30|Ajoute le ras el-hanout, les légumes en gros morceaux, les raisins et 400 ml d’eau. Mijote 30 minutes, ajoute les pois chiches et sers avec la semoule et les amandes.
rougail|Rougail saucisse|rbw|*|mi|saucisse 6,tomateboite 2,gingembre 20,curcuma 1,piment 1,riz 300,haricotrouge 1|Remets les saucisses tranchées avec le gingembre, le curcuma, le piment et les tomates. Mijote 35 minutes et sers avec le riz et les haricots rouges.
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
poulet-teriyaki|Bowl de poulet teriyaki|dvow|*|mk|riz 300,poulet 500,soja 4,miel 2,concombre 1,huile 1|Cuis le riz. Dore le poulet en morceaux 8 minutes, ajoute la sauce soja et le miel, puis laisse caraméliser.
boeuf-coreen|Bowl de bœuf caramélisé façon coréenne|bjow|*|m|riz 300,steak 450,soja 4,miel 2,ail 2,concombre 1,oeuf 4,huile 2|Cuis le riz. Saisis le bœuf en lamelles avec l’ail, ajoute sauce soja et miel. Cuis un œuf au plat par personne.
tofu-cacahuete|Bowl de tofu sauce cacahuète|dovm|*|m|riz 300,tofu 400,chourouge 200,beurrecacahuete 3,soja 3,citronvert 1,huile 2|Cuis le riz. Dore le tofu en cubes 8 minutes. Délaye le beurre de cacahuète avec la sauce soja, le citron vert et un peu d’eau tiède.
falafel|Bowl de pois chiches rôtis au paprika|jrvo|*|b|boulgour 260,poischiche 2,paprika 2,tomate 3,yaourt 150,citron 1,huileolive 3|Cuis le boulgour. Rôtis les pois chiches avec l’huile et le paprika 25 minutes à 200 °C. Mélange le yaourt et le citron.
crevette-mangue|Bowl de crevettes et mangue|pjvw|pe|m|riz 300,crevette 400,mangue 1,citronvert 1,concombre 1,soja 3,huile 1|Cuis le riz. Saisis les crevettes 3 minutes, puis mélange la sauce soja et le citron vert.
patatedouce-feta|Bowl patate douce, lentilles et feta|oBwv|ah|b|lentille 250,patatedouce 700,feta 120,roquette 80,moutarde 1,vinaigre 2,huileolive 4|Cuis les lentilles 25 minutes et rôtis la patate douce en cubes 25 minutes à 210 °C. Prépare une vinaigrette.
thon|Bowl de thon, riz et crudités|bvow|*|bk|riz 300,thon 3,mayonnaise 3,soja 2,concombre 1,mais 1|Cuis le riz. Mélange le thon égoutté avec la mayonnaise et la sauce soja.
oeuf-epinard|Bowl quinoa, œuf mollet et épinards|jVow|*||quinoa 260,oeuf 4,epinard 250,champignon 250,soja 3,huile 2|Cuis le quinoa et les œufs 6 minutes 30. Fais sauter les champignons, puis ajoute les épinards.
dinde-ble|Bowl de dinde grillée et houmous|djvo|*||boulgour 260,dinde 450,poischiche 1,tahini 2,citron 1,cumin 1,tomate 2,huileolive 3|Cuis le boulgour et grille la dinde en lanières 7 minutes. Mixe les pois chiches avec le tahini, le citron, le cumin et un peu d’eau.
porc-citronnelle|Bowl de porc grillé et nouilles de riz|bwov|pe|m|nouilleriz 250,echineporc 500,nuocmam 3,sucre 1,ail 2,citronvert 1,concombre 1,menthe 0.25,huile 1|Cuis les nouilles et rince-les. Marine le porc en lamelles avec la moitié du nuoc-mâm, le sucre et l’ail, puis grille-le 8 minutes. Mélange le reste avec le citron vert.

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
`;
