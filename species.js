/* Fossil Bay: 126 real dinosaurs. plan | name | length in metres | diet M meat, F fish, P plants | dig site | rarity 1 to 5 | herd size it likes | period | where | gene tweaks */
const SITES=[
 {id:'mor',n:'Morrison Ridge',at:'Western USA',cost:4000,t:35,lv:1,c:'#b5764a'},
 {id:'hel',n:'Hell Creek',at:'Montana, USA',cost:9000,t:45,lv:2,c:'#a59a6a'},
 {id:'eur',n:'Chalk Coast',at:'England and Europe',cost:12000,t:50,lv:2,c:'#c9c4b0'},
 {id:'aus',n:'Winton Outback',at:'Queensland and Victoria, Australia',cost:15000,t:55,lv:3,c:'#c4552e'},
 {id:'gob',n:'Gobi Desert',at:'Mongolia',cost:18000,t:60,lv:3,c:'#d8a458'},
 {id:'chi',n:'Feather Beds',at:'Liaoning and Sichuan, China',cost:20000,t:65,lv:4,c:'#8f9a72'},
 {id:'afr',n:'River of Giants',at:'North and East Africa',cost:26000,t:70,lv:4,c:'#d08a4a'},
 {id:'pat',n:'Patagonia',at:'Argentina',cost:32000,t:80,lv:5,c:'#9a7a68'},
 {id:'old',n:'First Dinosaurs',at:'Triassic and early Jurassic beds, worldwide',cost:16000,t:55,lv:3,c:'#8a4a3a'},
 {id:'sea',n:'Sunken Cliffs',at:'Ancient sea beds of England and Kansas',cost:14000,t:50,lv:2,c:'#5f8f98'}];
const RAW=`
T|Tyrannosaurus|12.3|M|hel|5|1|Late Cretaceous|North America|hH:.54,hL:.9,arm:.24,bR:.42,snag:.5
T|Allosaurus|9.7|M|mor|3|2|Late Jurassic|North America|hH:.4,arm:.48,snag:.9,claw:.3,bR:.33
T|Ceratosaurus|6|M|mor|2|1|Late Jurassic|North America|nose:.55,hH:.4,arm:.32,snag:.7,bR:.31
T|Torvosaurus|10|M|mor|4|1|Late Jurassic|North America|hL:.95,hH:.42,arm:.42,claw:.6
T|Albertosaurus|9|M|hel|3|3|Late Cretaceous|North America|arm:.26,bR:.33,H:1.22,snag:.5
T|Gorgosaurus|8.6|M|hel|3|2|Late Cretaceous|North America|arm:.26,bR:.31,H:1.24,snag:.6
T|Daspletosaurus|9|M|hel|4|2|Late Cretaceous|North America|arm:.28,hH:.52,bR:.37,snag:.7
T|Nanuqsaurus|6.5|M|hel|4|2|Late Cretaceous|Alaska|arm:.26,fur:.55,hH:.46
T|Tarbosaurus|10|M|gob|5|1|Late Cretaceous|Mongolia|arm:.2,hH:.5,hL:.9,bR:.38
T|Alioramus|6|M|gob|3|2|Late Cretaceous|Mongolia|hL:.98,hH:.34,arm:.28,snag:1.3,bR:.27,nar:.6
T|Yutyrannus|8.5|M|chi|4|3|Early Cretaceous|China|fur:1,arm:.42,snag:.7,hH:.46
T|Yangchuanosaurus|10|M|chi|3|2|Late Jurassic|China|arm:.46,snag:.9,hH:.44
T|Monolophosaurus|5.5|M|chi|3|2|Middle Jurassic|China|helm:.5,arm:.46,bR:.3
T|Sinraptor|7.6|M|chi|2|2|Late Jurassic|China|arm:.46,bR:.31,hH:.38
T|Guanlong|3|M|chi|2|2|Late Jurassic|China|helm:.95,fur:.75,arm:.6,bR:.24,hH:.27,hL:.6,lR:.15,tR:.15
T|Dilong|2|M|chi|2|2|Early Cretaceous|China|fur:.9,arm:.55,bR:.24,hH:.27,hL:.6,lR:.14,tR:.14
T|Megalosaurus|7|M|eur|2|1|Middle Jurassic|England|arm:.44,hH:.41
T|Neovenator|7.5|M|eur|2|2|Early Cretaceous|England|arm:.44,bR:.31,hH:.38,snag:.4
T|Eustreptospondylus|6|M|eur|2|1|Middle Jurassic|England|arm:.42,bR:.3,hH:.36
T|Concavenator|6|M|eur|3|1|Early Cretaceous|Spain|sail:.2,sailP:.7,arm:.46,bR:.31
T|Acrocanthosaurus|11.5|M|mor|4|1|Early Cretaceous|North America|sail:.22,sailP:.4,arm:.42,hL:.92
T|Carcharodontosaurus|12|M|afr|5|1|Late Cretaceous|North Africa|hL:1,hH:.48,arm:.32,sail:.08,bR:.4
T|Rugops|6|M|afr|2|1|Late Cretaceous|North Africa|arm:.2,hH:.4,snag:.6,hL:.72
T|Majungasaurus|7|M|afr|3|1|Late Cretaceous|Madagascar|arm:.17,hL:.68,hH:.46,H:.95,dome:.18
T|Giganotosaurus|12.5|M|pat|5|1|Late Cretaceous|Argentina|hL:1.02,hH:.48,arm:.32,sail:.07,bR:.4
T|Mapusaurus|11|M|pat|4|4|Late Cretaceous|Argentina|hL:.98,hH:.45,arm:.32,bR:.37
T|Carnotaurus|8|M|pat|4|1|Late Cretaceous|Argentina|brow:.5,arm:.14,hL:.64,hH:.47,bR:.32,H:1.2,snag:.2
T|Aucasaurus|5.5|M|pat|3|2|Late Cretaceous|Argentina|arm:.15,hL:.62,hH:.4,bR:.29,snag:.6
T|Abelisaurus|7.5|M|pat|3|1|Late Cretaceous|Argentina|arm:.17,hL:.78,hH:.46,snag:.5
T|Megaraptor|8|M|pat|4|1|Late Cretaceous|Argentina|arm:.8,claw:1.4,aR:.08,hH:.33,nar:.6
T|Australovenator|6|M|aus|3|2|Late Cretaceous|Queensland, Australia|arm:.78,claw:1.2,aR:.075,hH:.32,bR:.28,nar:.55
T|Cryolophosaurus|6.5|M|old|4|1|Early Jurassic|Antarctica|fan:1,arm:.46,hH:.38,bR:.3
T|Dilophosaurus|7|M|old|3|2|Early Jurassic|Arizona, USA|twin:1,arm:.55,hH:.34,bR:.28,nL:.75,nar:.6
C|Coelophysis|3|M|old|1|5|Late Triassic|New Mexico, USA|nL:1,hL:.54,fur:.15
C|Herrerasaurus|4.5|M|old|2|2|Late Triassic|Argentina|bR:.27,hL:.62,hH:.28,lR:.15,aR:.06,fur:0,nL:.55
C|Eoraptor|1.2|M|old|1|4|Late Triassic|Argentina|fur:.2,arm:.62
S|Spinosaurus|14|F|afr|5|1|Late Cretaceous|North Africa|sail:.95,sailP:.5,H:.86,snag:.5
S|Suchomimus|10|F|afr|4|2|Early Cretaceous|Niger|sail:.2,sailP:.6
S|Baryonyx|8.5|F|eur|3|2|Early Cretaceous|England|sail:.05,claw:.7,snag:.4
S|Irritator|7.5|F|pat|3|2|Early Cretaceous|Brazil|sail:.3,snag:.7
S|Ichthyovenator|8.5|F|gob|4|1|Early Cretaceous|Laos|sail:.42,sailP:.8
R|Velociraptor|1.8|M|gob|2|4|Late Cretaceous|Mongolia|nar:.72
R|Deinonychus|3.4|M|mor|2|4|Early Cretaceous|North America|
R|Utahraptor|6|M|mor|4|2|Early Cretaceous|Utah, USA|bR:.31,hH:.3,lR:.18,tR:.17,aR:.08
R|Dakotaraptor|5.5|M|hel|4|2|Late Cretaceous|South Dakota, USA|quill:.9,bR:.27,lR:.15
R|Dromaeosaurus|2|M|hel|1|4|Late Cretaceous|North America|hH:.26,nar:.42
R|Atrociraptor|2|M|hel|2|4|Late Cretaceous|Alberta, Canada|hH:.29,hL:.48,nar:.32
R|Troodon|2.4|M|hel|2|3|Late Cretaceous|North America|eye:1.5,H:1.05,hH:.2
R|Microraptor|.9|M|chi|3|4|Early Cretaceous|China|quill:1.2,fur:1,bR:.2
R|Sinornithosaurus|1.2|M|chi|2|3|Early Cretaceous|China|quill:.8,fur:1
R|Zhenyuanlong|1.8|M|chi|3|2|Early Cretaceous|China|quill:1,fur:1
R|Austroraptor|5.5|F|pat|3|2|Late Cretaceous|Argentina|hL:.78,nar:.85,arm:.42
R|Buitreraptor|1.4|M|pat|2|4|Late Cretaceous|Argentina|hL:.6,nar:.85,H:1.05
R|Balaur|2|M|eur|3|2|Late Cretaceous|Romania|bR:.28,claw:.6,hL:.42
C|Compsognathus|1|M|eur|1|6|Late Jurassic|Germany and France|
C|Ornitholestes|2|M|mor|1|3|Late Jurassic|North America|hH:.22,nose:.14
C|Sinosauropteryx|1|M|chi|1|5|Early Cretaceous|China|fur:1,tL:2.9
C|Scipionyx|2|M|eur|2|2|Early Cretaceous|Italy|hH:.24,eye:1.3
C|Coelurus|2.2|M|mor|1|3|Late Jurassic|North America|nL:.85
O|Gallimimus|6|P|gob|2|6|Late Cretaceous|Mongolia|
O|Ornithomimus|3.8|P|hel|1|6|Late Cretaceous|North America|quill:.8
O|Struthiomimus|4.3|P|hel|2|6|Late Cretaceous|North America|
O|Deinocheirus|11|P|gob|5|2|Late Cretaceous|Mongolia|sail:.4,sailP:.5,bR:.44,arm:1.05,aR:.1,claw:.7,duck:.7,hL:.52,lR:.22,tR:.21
O|Pelecanimimus|2.3|F|eur|2|4|Early Cretaceous|Spain|teeth:.3,beak:.3,fan:.3
O|Oviraptor|1.6|P|gob|1|3|Late Cretaceous|Mongolia|helm:.55,nL:.9,hL:.36,hH:.25,quill:.9
O|Citipati|2.9|P|gob|2|2|Late Cretaceous|Mongolia|helm:1.05,nL:1,hL:.36,hH:.25,quill:1
O|Gigantoraptor|8|P|gob|4|1|Late Cretaceous|Mongolia|bR:.38,hL:.4,hH:.26,quill:1,lR:.2
O|Anzu|3.5|P|hel|3|2|Late Cretaceous|North America|helm:1.25,hL:.38,hH:.25,quill:1
O|Caudipteryx|1|P|chi|1|5|Early Cretaceous|China|quill:1.1,nL:.8,tL:1.2
O|Limusaurus|1.7|P|chi|2|5|Late Jurassic|China|arm:.3,quill:.2,fur:.5
Z|Therizinosaurus|10|P|gob|5|1|Late Cretaceous|Mongolia|claw:2.5
Z|Nothronychus|4.5|P|mor|3|2|Late Cretaceous|North America|claw:1.4,bR:.5
Z|Segnosaurus|6|P|gob|3|2|Late Cretaceous|Mongolia|claw:1.2,arm:1
Z|Beipiaosaurus|2.2|P|chi|2|3|Early Cretaceous|China|claw:.8,nL:1.05,fur:1
B|Brachiosaurus|22|P|mor|4|3|Late Jurassic|North America|arm:1.5,nU:58,hump:.1,helm:.35,tL:2.4,nL:2.8
B|Giraffatitan|23|P|afr|4|3|Late Jurassic|Tanzania|arm:1.55,nU:62,helm:.7,tL:2.3,nL:2.9
B|Diplodocus|26|P|mor|3|4|Late Jurassic|North America|nL:3,nU:26,tL:4.6,bR:.44,arm:.92
B|Apatosaurus|22|P|mor|3|3|Late Jurassic|North America|nL:2.7,nR:.34,nU:30,tL:4,bR:.53,arm:.95
B|Brontosaurus|22|P|mor|3|3|Late Jurassic|North America|nL:2.7,nR:.32,nU:36,tL:4,bR:.5,arm:.96
B|Camarasaurus|16|P|mor|2|4|Late Jurassic|North America|nL:2.1,nU:50,hL:.48,hH:.32,tL:2.6
B|Barosaurus|26|P|mor|4|3|Late Jurassic|North America|nL:3.6,nU:36,tL:4,bR:.44
B|Amargasaurus|10|P|pat|4|3|Early Cretaceous|Argentina|neckS:.7,nL:1.9,nU:24,tL:3.2,bR:.45
B|Argentinosaurus|32|P|pat|5|2|Late Cretaceous|Argentina|bR:.62,nL:3.1,nR:.32,lR:.24,aR:.2
B|Patagotitan|31|P|pat|5|2|Late Cretaceous|Argentina|bR:.58,nL:3.2,nR:.3,lR:.23
B|Saltasaurus|11|P|pat|2|4|Late Cretaceous|Argentina|armr:.35,nL:1.9,bR:.54
B|Dreadnoughtus|26|P|pat|5|2|Late Cretaceous|Argentina|bR:.6,nR:.34,nL:2.9,lR:.23
B|Nigersaurus|9|P|afr|3|3|Early Cretaceous|Niger|duck:.9,nL:1.7,nU:14,hL:.4,bR:.42
B|Rebbachisaurus|18|P|afr|3|3|Late Cretaceous|Morocco|sail:.18,nL:2.4,nU:26
B|Mamenchisaurus|24|P|chi|4|3|Late Jurassic|China|nL:4.4,nU:34,nR:.22,tL:2.6
B|Shunosaurus|10|P|chi|2|4|Middle Jurassic|China|club:.7,nL:1.8
B|Diamantinasaurus|16|P|aus|3|3|Late Cretaceous|Queensland, Australia|bR:.56,nL:2.3,lR:.23
B|Savannasaurus|15|P|aus|3|3|Late Cretaceous|Queensland, Australia|bR:.6,bW:1.02,nL:2.2
B|Australotitan|27|P|aus|5|2|Late Cretaceous|Queensland, Australia|bR:.6,nL:3,lR:.24,aR:.2
B|Europasaurus|6|P|eur|2|5|Late Jurassic|Germany|nL:1.9,nU:54,hL:.44,hH:.28
P|Plateosaurus|8|P|old|1|5|Late Triassic|Germany|
P|Massospondylus|4.5|P|old|1|5|Early Jurassic|South Africa|bR:.31
P|Mussaurus|7|P|old|2|5|Early Jurassic|Argentina|quad:.6,arm:.85
P|Lufengosaurus|8|P|chi|2|4|Early Jurassic|China|
H|Parasaurolophus|9.5|P|hel|2|5|Late Cretaceous|North America|tube:1
H|Corythosaurus|8.5|P|hel|2|5|Late Cretaceous|North America|helm:1.15
H|Lambeosaurus|9.4|P|hel|2|5|Late Cretaceous|North America|helm:.95,fan:.7
H|Edmontosaurus|12|P|hel|1|6|Late Cretaceous|North America|hL:.88
H|Maiasaura|9|P|hel|1|6|Late Cretaceous|Montana, USA|snag:.4
H|Gryposaurus|8.5|P|hel|2|5|Late Cretaceous|North America|snag:1.3,hH:.36
H|Saurolophus|10|P|gob|2|5|Late Cretaceous|Mongolia|tube:.35
H|Shantungosaurus|15|P|chi|4|4|Late Cretaceous|China|hL:.9,bR:.46
H|Tsintaosaurus|8.3|P|chi|3|5|Late Cretaceous|China|fan:1.35
H|Olorotitan|9|P|chi|3|4|Late Cretaceous|Russia|helm:1.4,nL:1
H|Charonosaurus|10|P|chi|3|5|Late Cretaceous|China|tube:.8
G|Iguanodon|10|P|eur|1|5|Early Cretaceous|England and Belgium|thumb:1.3,bR:.4,lR:.2,hL:.62,hH:.31,arm:.82,aR:.09,quad:.6,tR:.23
G|Mantellisaurus|7|P|eur|1|5|Early Cretaceous|England|thumb:1,bR:.34,hL:.6,arm:.62
G|Hypsilophodon|1.8|P|eur|1|6|Early Cretaceous|England|H:1.1,bR:.25,eye:1.35,lR:.13,tR:.13
G|Dryosaurus|3|P|mor|1|6|Late Jurassic|North America|H:1.15,bR:.27,lR:.14,tR:.15
G|Camptosaurus|6|P|mor|1|5|Late Jurassic|North America|quad:.55,arm:.78
G|Tenontosaurus|7|P|mor|1|5|Early Cretaceous|North America|tL:2.9,quad:.55,arm:.76
G|Ouranosaurus|8|P|afr|3|4|Early Cretaceous|Niger|sail:.6,sailP:.55,quad:.55,arm:.8,hL:.66,duck:.6,thumb:.7,bR:.36
G|Muttaburrasaurus|8|P|aus|2|4|Early Cretaceous|Queensland, Australia|snag:1.8,thumb:.8,bR:.38,hL:.62,hH:.33,quad:.55,arm:.78,aR:.08,lR:.19,tR:.22
G|Leaellynasaura|1.8|P|aus|2|6|Early Cretaceous|Victoria, Australia|tL:3.6,eye:1.6,fur:.6,bR:.24,lR:.12,tR:.12
G|Psittacosaurus|2|P|gob|1|5|Early Cretaceous|Mongolia and China|cheek:1,beak:1,quill:.12,nL:.45,hH:.32,hL:.44
G|Heterodontosaurus|1.2|P|old|1|5|Early Jurassic|South Africa|fur:.5,teeth:.3,bR:.24,lR:.12,tR:.12
G|Lesothosaurus|1.5|P|old|1|6|Early Jurassic|Lesotho|bR:.23,lR:.11,tR:.12
K|Pachycephalosaurus|4.5|P|hel|2|4|Late Cretaceous|North America|dome:1
K|Stygimoloch|3|P|hel|3|4|Late Cretaceous|North America|dome:.55,fsp:.4,frill:.16
K|Stegoceras|2.2|P|hel|1|5|Late Cretaceous|North America|dome:.7
K|Homalocephale|1.8|P|gob|1|5|Late Cretaceous|Mongolia|dome:.2
K|Prenocephale|2.4|P|gob|2|4|Late Cretaceous|Mongolia|dome:.85
N|Triceratops|8.5|P|hel|3|3|Late Cretaceous|North America|brow:1.15,nose:.42
N|Torosaurus|8|P|hel|3|3|Late Cretaceous|North America|brow:1.1,nose:.3,frill:1.3
N|Styracosaurus|5.5|P|hel|3|4|Late Cretaceous|North America|brow:.1,nose:1.3,fsp:1,frill:.9
N|Centrosaurus|5.5|P|hel|2|6|Late Cretaceous|North America|brow:.1,nose:1.1,fsp:.3,frill:.85
N|Chasmosaurus|4.8|P|hel|2|4|Late Cretaceous|North America|brow:.55,nose:.3,frill:1.35
N|Pachyrhinosaurus|7|P|hel|3|5|Late Cretaceous|Alaska and Canada|brow:.05,nose:0,snag:2.4,fsp:.35,frill:.9
N|Einiosaurus|4.5|P|hel|3|4|Late Cretaceous|Montana, USA|brow:.05,nose:1.15,fsp:.7,frill:.85
N|Kosmoceratops|4.5|P|hel|4|4|Late Cretaceous|Utah, USA|brow:.7,nose:.35,fsp:.55,frill:.95
N|Nasutoceratops|4.5|P|hel|3|4|Late Cretaceous|Utah, USA|brow:1.3,nose:.13,frill:.8,hL:.74
N|Protoceratops|2|P|gob|1|6|Late Cretaceous|Mongolia|brow:.05,nose:.05,frill:.85,bR:.4
N|Sinoceratops|6|P|chi|3|4|Late Cretaceous|China|brow:.05,nose:.9,fsp:.5,frill:.95
Y|Stegosaurus|7.5|P|mor|2|3|Late Jurassic|North America|plate:1.1
Y|Kentrosaurus|4.5|P|afr|2|4|Late Jurassic|Tanzania|plate:.5,tspk:1.4,bspk:.7,nar:1
Y|Tuojiangosaurus|7|P|chi|2|3|Late Jurassic|China|plate:.75,nar:.9
Y|Huayangosaurus|4|P|chi|1|4|Middle Jurassic|China|plate:.5,bspk:.6,arm:.72
Y|Miragaia|6|P|eur|3|3|Late Jurassic|Portugal|nL:1.35,nU:28,plate:.55
Y|Wuerhosaurus|6|P|gob|2|3|Early Cretaceous|China|plate:.65,arm:.52
A|Ankylosaurus|7.5|P|hel|4|1|Late Cretaceous|North America|club:1.4,bR:.5
A|Euoplocephalus|5.5|P|hel|3|2|Late Cretaceous|North America|club:1.15
A|Edmontonia|6|P|hel|3|2|Late Cretaceous|North America|club:0,bspk:1.3
A|Borealopelta|5.5|P|hel|3|2|Early Cretaceous|Alberta, Canada|club:0,bspk:1.1
A|Sauropelta|5.5|P|mor|2|2|Early Cretaceous|North America|club:0,bspk:1.25,tL:2.3
A|Gastonia|5|P|mor|2|3|Early Cretaceous|Utah, USA|club:0,bspk:1.5
A|Polacanthus|5|P|eur|2|3|Early Cretaceous|England|club:0,bspk:1
A|Pinacosaurus|5|P|gob|2|3|Late Cretaceous|Mongolia|club:1,bspk:.4
A|Saichania|5.5|P|gob|3|2|Late Cretaceous|Mongolia|club:1.15,bspk:.7
A|Minmi|3|P|aus|2|3|Early Cretaceous|Queensland, Australia|club:0,armr:.5,bspk:.15,arm:.68,H:.82
A|Kunbarrasaurus|3|P|aus|3|3|Early Cretaceous|Queensland, Australia|club:0,armr:.7,bspk:.2,arm:.66,H:.8
A|Scelidosaurus|4|P|eur|1|3|Early Jurassic|England|club:0,armr:.55,bspk:0,H:.92,arm:.72,bW:1,tL:2.2
M|Mosasaurus|13|F|sea|5|1|Late Cretaceous|North America and Europe|hL:1.05,hH:.4,bR:.4,snag:.3
M|Tylosaurus|12|F|sea|4|1|Late Cretaceous|North America|hL:1.1,nar:.7,tL:2.8,bR:.34
M|Platecarpus|5.5|F|sea|2|2|Late Cretaceous|North America|hL:.75,fluke:.8,bR:.32
M|Elasmosaurus|10.5|F|sea|4|2|Late Cretaceous|North America|nL:3.9,nR:.13,nU:6,hL:.42,hH:.2,nar:.55,tL:1.05,tR:.18,bR:.42,bW:1.1,flip:1.35,fluke:0
M|Plesiosaurus|3.5|F|sea|1|3|Early Jurassic|England|nL:1.9,nR:.14,nU:8,hL:.42,hH:.2,tL:1.15,tR:.17,bR:.36,bW:1.1,flip:1.15,fluke:.15
M|Liopleurodon|7|F|sea|4|1|Middle Jurassic|France and England|hL:1.25,hH:.42,nar:.6,tL:1.3,bR:.44,bW:1,flip:1.35,fluke:.2
M|Pliosaurus|10.5|F|sea|5|1|Late Jurassic|England and Norway|hL:1.35,hH:.48,nar:.55,tL:1.3,bR:.48,bW:1,flip:1.45,fluke:.2
M|Kronosaurus|10|F|aus|5|1|Early Cretaceous|Queensland, Australia|hL:1.4,hH:.44,nar:.62,tL:1.35,bR:.46,bW:1,flip:1.4,fluke:.15
M|Platypterygius|7|F|aus|3|2|Early Cretaceous|Queensland, Australia|hL:1.05,hH:.3,nar:1,nL:.15,bR:.44,tL:1.9,fluke:1.15,fin:1,flip:.75,eye:1.6
M|Umoonasaurus|2.5|F|aus|3|3|Early Cretaceous|South Australia|nL:1.5,nR:.14,hL:.42,hH:.2,tL:1.1,bR:.36,bW:1.05,flip:1.1,fluke:0,fan:.4
M|Ichthyosaurus|3.3|F|sea|1|5|Early Jurassic|England|hL:.95,hH:.27,nar:1,nL:.12,bR:.4,tL:1.8,fluke:1.15,fin:1,flip:.6,eye:1.8
M|Ophthalmosaurus|6|F|sea|2|4|Late Jurassic|England|hL:.95,hH:.3,nar:1,nL:.12,bR:.46,tL:1.75,fluke:1.2,fin:1,flip:.7,eye:2.3,teeth:.4
M|Shonisaurus|15|F|sea|4|2|Late Triassic|Nevada, USA|hL:1.1,hH:.3,nar:1,nL:.2,bR:.52,bW:.76,tL:2.3,fluke:1,fin:.3,flip:1.15,eye:1.3
M|Nothosaurus|4|F|sea|2|3|Middle Triassic|Europe and Israel|nL:1.1,nR:.16,hL:.55,hH:.2,nar:.8,tL:2.1,bR:.28,flip:.6,fluke:.1
M|Archelon|4.6|F|sea|3|1|Late Cretaceous|South Dakota, USA|T:1.05,bR:.46,bW:1.75,belly:0,nL:.3,nR:.17,hL:.5,hH:.3,nar:.4,beak:1,teeth:0,cheek:.2,tL:.55,tR:.1,flip:1.7,fluke:0
W|Pteranodon|6.5|F|sea|3|3|Late Cretaceous|Kansas, USA|crest:.85,hL:1.35
W|Quetzalcoatlus|10.5|M|hel|5|1|Late Cretaceous|Texas, USA|nL:1.45,nR:.085,nU:60,hL:1.45,hH:.25,arm:1.25,wing:1.35,T:.64,H:.7,crest:.16,bR:.155
W|Hatzegopteryx|10.5|M|eur|5|1|Late Cretaceous|Romania|nL:.9,nR:.12,nU:56,hL:1.45,hH:.34,arm:1.2,wing:1.35,T:.66,H:.66,crest:.14,bR:.185,lR:.08,aR:.05
W|Dimorphodon|1.45|M|eur|1|3|Early Jurassic|England|hL:.68,hH:.36,nar:.55,teeth:.8,beak:0,nL:.42,tL:1.3,tR:.034,vane:.5,arm:.85,wing:1.15
W|Rhamphorhynchus|1.8|F|eur|1|4|Late Jurassic|Germany|hL:.78,hH:.2,nar:1,teeth:1,beak:0,nL:.42,tL:1.5,tR:.03,vane:1,arm:.8,wing:1.6
W|Pterodactylus|1.05|F|eur|1|4|Late Jurassic|Germany|hL:1,hH:.2,crest:.14,nL:.72,arm:.92,wing:1.25
W|Tapejara|1.5|P|pat|3|3|Early Cretaceous|Brazil|hL:.8,hH:.28,csl:.85,nL:.66,arm:.98,wing:1.25
W|Tupandactylus|3|P|pat|4|2|Early Cretaceous|Brazil|hL:.95,hH:.3,csl:1.35,nL:.7,wing:1.35
W|Tropeognathus|8.2|F|pat|4|1|Early Cretaceous|Brazil|hL:1.3,hH:.25,keel:1.15,teeth:.9,beak:0,nL:.6,wing:1.75
W|Pterodaustro|2.5|F|pat|2|4|Early Cretaceous|Argentina|hL:1.4,hH:.18,nL:.86,nR:.06,wing:1.25
W|Dsungaripterus|3.2|F|gob|2|3|Early Cretaceous|China|hL:1.12,hH:.27,csl:.22,crest:.14,nL:.72,wing:1.35
W|Nyctosaurus|2.2|F|sea|4|2|Late Cretaceous|Kansas, USA|hL:1.15,hH:.2,antl:.75,nL:.5,wing:1.85
W|Ferrodraco|4|F|aus|3|2|Late Cretaceous|Queensland, Australia|hL:1.15,hH:.24,keel:.8,teeth:.9,beak:0,wing:1.65
W|Thapunngaka|6.8|F|aus|4|1|Early Cretaceous|Queensland, Australia|hL:1.35,hH:.24,keel:1.0,teeth:.9,beak:0,nL:.58,wing:1.75`;
/* ---- skins: natural palettes, then rarer ones that turn up through breeding ---- */
const PAL=[['Fern','#4c5a36','#b3a878','#2a3420'],['Clay','#75563c','#c0a884','#3c2a20'],['Slate','#565e62','#aaa898','#2c3438'],['Sand','#94805a','#cdbf98','#5a4630'],['Rust','#7c4630','#c0a283','#38221c'],['Moss','#3c4a34','#949872','#8a6c30'],['Umber','#5c4c3a','#a8946f','#2a221c'],['Olive','#646038','#bcb084','#7c3e24'],['River','#3e565a','#a0ac9c','#1e2e38'],['Dusk','#564858','#ac9c98','#2c2234'],['Ember','#46302a','#a0745c','#b4522a'],['Reef','#2e5c5a','#b0b090','#c06c34'],['Iris','#48466c','#a8a0b0','#a8803c'],['Tundra','#90908a','#d0ccc0','#4c5054']];
const RAREP=[['Albino','#d8cec4','#efe8de','#c8a8a0','#d0405c',0],['Midnight','#1c1c20','#3c3a40','#0c0c10','#e8b020',0],['Golden','#a87a24','#e0c878','#6c4410','#fff0a0',1],['Sapphire','#1e3c78','#8ca8c4','#48a0c8','#ffffff',1],['Ruby','#701c24','#b88478','#1c1014','#ffd040',1],['Emerald','#145038','#88b490','#c0a030','#f0f060',1],['Aurora','#2c3a70','#7ab4a8','#b04c98','#80ffe0',1],['Ghost','#a8b4bc','#dce4e8','#647884','#90e0ff',0]];
const PLN={T:'Large theropod',S:'Spinosaur',R:'Raptor',C:'Small hunter',O:'Ostrich mimic',Z:'Scythe lizard',B:'Sauropod',P:'Early longneck',H:'Duckbill',G:'Ornithopod',K:'Dome head',N:'Horned face',Y:'Stegosaur',A:'Armoured',M:'Sea reptile',W:'Flying reptile'};
const strH=s=>{let h=7;for(const c of s)h=Math.imul(h,31)+c.charCodeAt(0)|0;return h>>>0};
const SPEC=RAW.trim().split('\n').map((l,i)=>{const[p,n,L,d,site,r,herd,era,at,o]=l.split('|'),ov={};if(o)for(const q of o.split(',')){const[k,v]=q.split(':');ov[k]=+v}const h=strH(n);return{i,id:n.toLowerCase(),p,n,L:+L,d,site,r:+r,herd:+herd,era,at,g:genes(p,ov),sk:{p:[0,1,2,3,4,5,6,7,8,10,1,7][h%12],pat:[5,4,1,2,3,6,8,9,7,5][(h>>>4)%10],pk:.75+(h>>>9)%4*.08}}});
const byId={};for(const s of SPEC)byId[s.id]=s;
for(const[k,p,t]of[['tyrannosaurus',6,5],['triceratops',1,4],['brachiosaurus',2,5],['stegosaurus',7,3],['velociraptor',4,1],['parasaurolophus',0,3],['spinosaurus',8,5],['ankylosaurus',6,0],['diplodocus',5,5],['carnotaurus',10,4],['dilophosaurus',0,2],['therizinosaurus',1,1],['pachycephalosaurus',3,2],['allosaurus',7,1],['giganotosaurus',2,1],['gallimimus',3,6],['mosasaurus',8,5],['elasmosaurus',2,9],['ichthyosaurus',8,0],['archelon',0,4],['kronosaurus',6,5],['liopleurodon',2,6],['plesiosaurus',5,0]])Object.assign(byId[k].sk,{p,pat:t});
/* display length: giants are squeezed and tiny ones enlarged so both are fun to look at */
const dispL=L=>2.45*Math.pow(L,.69);
const skinOf=k=>{okSkin(k);const P=k.rare?RAREP[k.rare-1]:PAL[k.p];return{c1:P[1],c2:P[2],c3:P[3],ce:P[4]||'#d89a20',pat:k.pat,pk:k.pk||1}};
/* eggs and animals from older saves can be missing a pattern or a colour */
const okSkin=k=>{k=k||{};if(!PAL[k.p])k.p=0;if(!PATS[k.pat])k.pat=0;if(k.rare&&!RAREP[k.rare-1])delete k.rare;return k};
const skinName=k=>(okSkin(k).rare?RAREP[k.rare-1][0]:PAL[k.p][0])+' '+PATS[k.pat].toLowerCase();
/* crossbreeding: body genes blend, showpieces such as horns and sails are inherited whole, blended or boosted */
const SHOW=['brow','nose','frill','fsp','dome','tube','fan','twin','helm','sail','plate','tspk','club','armr','bspk','neckS','claw','quill','snag','duck','cheek','thumb','flip','fluke','fin'];
function rngOf(s){let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function cross(a,b,seed){const r=rngOf(seed),m=.25+.5*r(),g={};for(const k in G0){const x=a.g[k]||0,y=b.g[k]||0;if(SHOW.includes(k)){const q=r();g[k]=x&&y?lerp(x,y,r())*(q<.3?1.25:1):(x||y)*(q<.22?0:q<.5?.6:q<.85?1:1.2)}else g[k]=lerp(x,y,clamp(m+(r()-.5)*.3,0,1))}
 const qa=a.g.quad>.5,qb=b.g.quad>.5;g.quad=qa===qb?(qa?1:Math.min(.4,g.quad)):r()<.5?1:.3;if(g.quad>.5){const s=qa?a:b;g.arm=Math.max(g.arm,s.g.arm*.85);g.aR=Math.max(g.aR,s.g.aR*.8);g.claw*=.4}else if(qa!==qb){const s=qa?b:a;g.arm=lerp(g.arm,s.g.arm,.7);g.aR=Math.min(g.aR,.1);g.nU=Math.max(g.nU,30)}g.teeth=r()<.5?a.g.teeth:b.g.teeth;g.beak=g.teeth>.5?Math.min(.2,g.beak):Math.max(a.g.beak,b.g.beak);g.rear=0;{const wa=a.g.swim>.5,wb=b.g.swim>.5;if(wa||wb){const sw=wa&&wb||r()<.5;g.swim=sw?1:0;if(sw){const w=wa?a:b;g.flip=Math.max(.7,g.flip||w.g.flip);g.nU=Math.min(g.nU,14);g.H=w.g.H;g.quad=0;if(!g.fluke&&w.g.fluke)g.fluke=w.g.fluke*.8}else{const l=wa?b:a;for(const k of['H','arm','aR','lR','quad','stout'])g[k]=l.g[k];g.nU=Math.max(g.nU,l.g.nU*.7)}}}
 /* a wing only works as a set: the young take the whole frame from one parent and the colours of a crest from the other */
{const wa=a.g.wing>.1,wb=b.g.wing>.1;if(wa||wb){const fl=wa&&wb||r()<.5,w=fl?(wa&&(!wb||r()<.5)?a:b):(wa?b:a),o=w===a?b:a;for(const k in G0)g[k]=w.g[k];if(fl){for(const k of['crest','csl','keel','antl','vane','brow','nose','dome'])if(o.g[k]>.05)g[k]=Math.max(g[k],o.g[k]*(.4+.4*r())*(/brow|nose|dome/.test(k)?.6:1));if(wb&&wa)for(const k of['nL','hL','wing'])g[k]=lerp(w.g[k],o.g[k],.3*r())}else if(r()<.5)g.crest=.35+.3*r()}}const L=lerp(a.L,b.L,m)*(.9+.3*r()),d=g.teeth>.5?(a.d!=='P'?a.d:b.d!=='P'?b.d:'M'):'P';return{g,L,d,m}}
const syl=(a,b)=>{const c=n=>n.replace(/(osaurus|asaurus|saurus|raptor|ceratops|mimus|titan|venator|onyx|tops|docus|therium|ornis|lophus|cephalus|sauropteryx)$/i,'');const A=c(a),B=/(raptor|ceratops|mimus|titan|venator|docus|saurus|onyx)$/i.exec(b);const h=A.slice(0,Math.max(4,Math.min(7,A.length))).replace(/[aeiou]+$/,'');const m=c(b).slice(0,4).toLowerCase().replace(/[aeiou]+$/,'');return(h+'o'+m+(B?/^[aeiou]/.test(B[0])?'':'o':'o')+(B?B[0].toLowerCase():'saurus')).replace(/oo/g,'o').slice(0,18)};
