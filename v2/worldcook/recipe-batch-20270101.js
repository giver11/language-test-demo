(()=>{
const rows=[
 [
  "7397",
  "hasu-mushi",
  "30",
  "Hasu-mushi (steamed lotus root)",
  "하스무시(연근찜)",
  "Hasu-mushi (raíz de loto al vapor)",
  "はす蒸し",
  "莲藕蒸团",
  "lotus root:130g,egg white:25g,cooked shrimp:35g,dashi:70ml,potato starch:4g",
  "Grate the lotus root, mix with egg white and fold in chopped shrimp. Steam in a bowl until set, then pour over dashi heated with the starch until glossy.",
  "연근을 갈아 흰자와 섞고 잘게 썬 익힌 새우를 넣는다. 그릇에 담아 굳을 때까지 찐 뒤 다시에 전분을 풀어 끓인 소스를 붓는다.",
  "Ralla el loto, mezcla con la clara y añade las gambas picadas. Cuece al vapor en un cuenco hasta que cuaje y salsea con el dashi espesado con fécula.",
  "れんこんをすりおろして卵白と混ぜ、刻んだえびを加える。器で固まるまで蒸し、片栗粉でとろみをつけただしをかける。",
  "莲藕擦碎拌入蛋清和切碎的熟虾。盛入碗中蒸至凝固，浇上用淀粉煮稠的高汤。"
 ],
 [
  "6372",
  "ebisu-berobero",
  "55",
  "Ebisu (savory egg agar)",
  "에비스(달걀 한천묵)",
  "Ebisu (gelatina salada de huevo)",
  "えびす（べろべろ）",
  "惠比寿蛋冻",
  "egg:50g,agar powder:2g,dashi:160ml,soy sauce:6ml,ginger:3g",
  "Boil the dashi with agar and soy, stirring to dissolve. Drizzle in beaten egg and simmer until cooked, add grated ginger, then pour into a shallow dish and chill until firm.",
  "다시에 한천과 간장을 넣어 저으며 끓인다. 푼 달걀을 가늘게 부어 익힌 뒤 간 생강을 넣고 얕은 그릇에서 차갑게 굳힌다.",
  "Hierve el dashi con agar y soja hasta disolver. Vierte el huevo batido en hilo, cuece bien, añade jengibre rallado y enfría en un molde bajo hasta cuajar.",
  "だしに寒天と醤油を入れて煮溶かす。溶き卵を細く流して火を通し、おろししょうがを加え、浅い器で冷やし固める。",
  "高汤加琼脂和酱油煮至溶解。细细倒入蛋液煮熟，加姜泥，倒入浅盘冷藏凝固。"
 ],
 [
  "6361",
  "ishiru-nabe",
  "25",
  "Ishiru-nabe (Noto seafood hotpot)",
  "이시루나베(노토 해산물 전골)",
  "Ishiru-nabe (guiso de marisco de Noto)",
  "いしる鍋",
  "能登鱼露海鲜锅",
  "ishiru fish sauce:12ml,squid:90g,napa cabbage:130g,shiitake:35g,dashi:300ml",
  "Bring dashi and ishiru to a simmer and cook sliced cabbage and shiitake until tender. Add sliced squid and simmer just until opaque and cooked through.",
  "다시와 이시루를 끓여 썬 배추와 표고버섯을 부드럽게 익힌다. 썬 오징어를 넣어 속까지 불투명하게 익힌다.",
  "Calienta el dashi con ishiru y cuece la col china y el shiitake hasta que estén tiernos. Añade el calamar en tiras y cuece hasta que quede opaco y bien hecho.",
  "だしといしるを温め、切った白菜としいたけを柔らかく煮る。いかを加え、中まで火を通す。",
  "高汤加鱼露煮开，放白菜和香菇煮软。加入切好的鱿鱼，煮至不透明且熟透。"
 ],
 [
  "5054",
  "nasu-oranda-ni",
  "25",
  "Nasu no Oranda-ni (braised eggplant)",
  "나스노 오란다니(가지 간장조림)",
  "Nasu no Oranda-ni (berenjena guisada)",
  "なすのオランダ煮",
  "日式煎茄子炖煮",
  "eggplant:180g,vegetable oil:12ml,dashi:120ml,soy sauce:10ml,mirin:10ml",
  "Score the eggplant skin and brown the cut pieces in oil. Add dashi, soy and mirin, cover and simmer until the pieces are tender and glossy.",
  "가지 껍질에 칼집을 내고 썰어 기름에 노릇하게 굽는다. 다시·간장·미림을 더해 뚜껑을 덮고 부드럽고 윤기 나게 조린다.",
  "Marca la piel de la berenjena, córtala y dórala en aceite. Incorpora dashi, soja y mirin, tapa y guisa hasta que esté tierna y brillante.",
  "なすの皮に切り込みを入れて切り、油で焼く。だし、醤油、みりんを入れ、ふたをして柔らかく煮る。",
  "茄子皮划刀后切块，用油煎上色。加入高汤、酱油和味醂，盖盖炖软收亮。"
 ],
 [
  "3771",
  "itoko-jiru",
  "30",
  "Itoko-jiru (adzuki and root vegetable soup)",
  "이토코지루(팥·뿌리채소국)",
  "Itoko-jiru (sopa de adzuki y raíces)",
  "いとこ汁",
  "红豆根菜汤",
  "cooked adzuki beans:60g,tofu:75g,daikon:80g,carrot:40g,dashi:300ml,miso:16g",
  "Dice radish and carrot and simmer in dashi until tender. Add cooked adzuki and tofu to heat through, then dissolve miso off the heat.",
  "무와 당근을 작게 썰어 다시에서 부드럽게 끓인다. 삶은 팥과 두부를 넣어 데우고 불을 끈 뒤 미소를 푼다.",
  "Cuece el daikon y la zanahoria en dados en dashi hasta ablandarlos. Calienta dentro el tofu y los adzuki cocidos, apaga y disuelve el miso.",
  "大根とにんじんを角切りにし、だしで柔らかく煮る。ゆで小豆と豆腐を温め、火を止めて味噌を溶く。",
  "白萝卜和胡萝卜切丁，用高汤煮软。加入熟红豆和豆腐加热，关火后化开味噌。"
 ],
 [
  "3228",
  "kaga-kyuri-ankake",
  "25",
  "Kaga Kyuri Ankake (cucumber in thickened sauce)",
  "가가 규리 안카케(오이 고기소스 조림)",
  "Kaga Kyuri Ankake (pepino con salsa espesa)",
  "加賀太きゅうりのあんかけ",
  "加贺大黄瓜肉末羹",
  "cucumber:180g,ground pork:65g,dashi:170ml,soy sauce:10ml,potato starch:5g,water:15ml",
  "Peel and seed the cucumber, then simmer thick slices in dashi with soy. Break in the pork and cook thoroughly; stir in starch mixed with cold water and bring back to a simmer.",
  "오이를 벗겨 씨를 빼고 두껍게 썰어 다시와 간장에 끓인다. 돼지고기를 잘게 풀어 완전히 익히고 찬물에 푼 전분을 넣어 다시 끓인다.",
  "Pela y despepita el pepino y cuece rodajas gruesas en dashi con soja. Desmenuza y cocina bien el cerdo; añade la fécula disuelta en agua fría y vuelve a hervir suavemente.",
  "きゅうりの皮と種を除き、厚切りにしてだしと醤油で煮る。豚ひき肉をほぐして火を通し、水溶き片栗粉を加えて再び煮立てる。",
  "黄瓜去皮去籽切厚片，用高汤和酱油煮。加猪肉末搅散煮透，再加水淀粉煮稠。"
 ],
 [
  "2741",
  "mettajiru",
  "35",
  "Mettajiru (pork and sweet potato miso soup)",
  "멧타지루(돼지고기·고구마 미소국)",
  "Mettajiru (sopa de miso con cerdo y batata)",
  "めった汁",
  "猪肉红薯味噌汤",
  "pork belly:70g,sweet potato:100g,daikon:65g,carrot:35g,dashi:320ml,miso:18g",
  "Simmer bite-size roots in dashi until almost tender. Add thin pork slices and cook through; skim the broth, turn off the heat and stir in miso.",
  "한입 크기로 썬 뿌리채소를 다시에 거의 익을 때까지 끓인다. 얇은 돼지고기를 익히고 거품을 걷어 불을 끈 뒤 미소를 푼다.",
  "Cuece las raíces troceadas en dashi hasta que casi estén tiernas. Agrega el cerdo en láminas y cocina bien; retira la espuma, apaga y disuelve el miso.",
  "根菜を一口大に切り、だしで柔らかくなるまで煮る。薄切りの豚肉を加えて火を通し、あくを取って火を止め、味噌を溶く。",
  "根菜切块后用高汤煮至将软。放薄猪肉片煮熟，撇去浮沫，关火拌入味噌。"
 ],
 [
  "1618",
  "takenoko-konbu",
  "30",
  "Takenoko Konbu (bamboo shoots with kelp)",
  "다케노코 곤부(죽순·다시마 조림)",
  "Takenoko Konbu (bambú guisado con kombu)",
  "たけのこ昆布",
  "竹笋炖昆布",
  "cooked bamboo shoots:150g,kombu:6g,water:230ml,soy sauce:12ml,mirin:10ml",
  "Soak kombu in the measured water until pliable and slice it. Simmer kombu and sliced cooked bamboo shoots in the soaking water with soy and mirin until the broth reduces.",
  "계량한 물에 다시마를 불려 썬다. 불린 물에 다시마, 썬 삶은 죽순, 간장과 미림을 넣고 국물이 줄 때까지 조린다.",
  "Remoja el kombu en el agua medida y córtalo. Cuece el kombu y el bambú cocido en el agua del remojo con soja y mirin hasta reducir el caldo.",
  "昆布を分量の水で戻して切る。戻し汁に昆布とゆでたけのこ、醤油、みりんを加え、煮汁が減るまで煮る。",
  "昆布用定量清水泡软切丝。用泡昆布的水加熟竹笋、昆布、酱油和味醂炖至汤汁收浓。"
 ],
 [
  "490",
  "jibuni",
  "30",
  "Jibuni (duck and wheat-gluten stew)",
  "지부니(오리고기·밀글루텐 조림)",
  "Jibuni (guiso de pato y gluten de trigo)",
  "治部煮",
  "鸭肉面筋炖菜",
  "duck breast:110g,wheat flour:8g,sudare-fu:35g,shiitake:35g,dashi:240ml,soy sauce:13ml,wasabi:2g",
  "Simmer the mushrooms and wheat gluten in soy-seasoned dashi. Dust thin duck slices in flour, slip them into the broth and cook through; serve with wasabi.",
  "간장을 넣은 다시에 버섯과 밀글루텐을 끓인다. 얇게 썬 오리고기에 밀가루를 입혀 국물에서 속까지 익히고 고추냉이를 곁들인다.",
  "Cuece las setas y el gluten en dashi con soja. Enharina láminas finas de pato y cuécelas bien en el caldo; sirve con wasabi.",
  "だしに醤油を入れ、しいたけとすだれ麩を煮る。薄切りの鴨に小麦粉をまぶし、煮汁で十分に火を通してわさびを添える。",
  "高汤加酱油煮香菇和面筋。鸭肉切薄片裹面粉，在汤中煮透，配山葵食用。"
 ],
 [
  "477",
  "nasu-somen",
  "25",
  "Nasu Somen (eggplant and thin noodles)",
  "나스 소멘(가지 소면)",
  "Nasu Somen (fideos finos con berenjena)",
  "なすそうめん",
  "茄子素面",
  "eggplant:140g,somen:75g,dashi:250ml,soy sauce:13ml,mirin:10ml",
  "Simmer sliced eggplant in dashi seasoned with soy and mirin. Boil the noodles separately, drain and warm them briefly in the eggplant broth.",
  "썬 가지를 간장과 미림을 넣은 다시에 끓인다. 소면은 따로 삶아 물기를 뺀 뒤 가지 국물에서 짧게 데운다.",
  "Cuece la berenjena cortada en dashi con soja y mirin. Hierve los fideos aparte, escúrrelos y caliéntalos brevemente en el caldo de berenjena.",
  "切ったなすを醤油とみりん入りのだしで煮る。そうめんを別ゆでして湯を切り、なすの煮汁でさっと温める。",
  "茄子切片，加酱油和味醂在高汤里煮软。素面另煮并沥干，放入茄子汤中稍微加热。"
 ]
];
const labels="lotus root,연근,raíz de loto,れんこん,莲藕;egg white,달걀흰자,clara de huevo,卵白,蛋清;cooked shrimp,익힌 새우,gambas cocidas,加熱済みえび,熟虾;dashi,다시 육수,caldo dashi,だし,日式高汤;potato starch,감자전분,fécula de patata,片栗粉,马铃薯淀粉;egg,달걀,huevo,卵,鸡蛋;agar powder,한천 가루,agar en polvo,粉寒天,琼脂粉;soy sauce,간장,salsa de soja,醤油,酱油;ginger,생강,jengibre,しょうが,姜;ishiru fish sauce,이시루 어장,salsa de pescado ishiru,いしる,能登鱼露;squid,오징어,calamar,いか,鱿鱼;napa cabbage,배추,col china,白菜,大白菜;shiitake,표고버섯,shiitake,しいたけ,香菇;eggplant,가지,berenjena,なす,茄子;vegetable oil,식용유,aceite vegetal,植物油,植物油;mirin,미림,mirin,みりん,味醂;cooked adzuki beans,삶은 팥,adzuki cocidos,ゆで小豆,熟红豆;tofu,두부,tofu,豆腐,豆腐;daikon,무,daikon,大根,白萝卜;carrot,당근,zanahoria,にんじん,胡萝卜;miso,미소 된장,miso,味噌,味噌;cucumber,오이,pepino,きゅうり,黄瓜;ground pork,다진 돼지고기,cerdo picado,豚ひき肉,猪肉末;water,물,agua,水,水;pork belly,삼겹살,panceta,豚バラ肉,五花肉;sweet potato,고구마,batata,さつまいも,红薯;cooked bamboo shoots,삶은 죽순,bambú cocido,ゆでたけのこ,熟竹笋;kombu,다시마,alga kombu,昆布,昆布;duck breast,오리 가슴살,pechuga de pato,鴨胸肉,鸭胸肉;wheat flour,밀가루,harina de trigo,小麦粉,小麦粉;sudare-fu,스다레후(밀글루텐),gluten de trigo sudare-fu,すだれ麩,帘纹面筋;wasabi,고추냉이,wasabi,わさび,山葵;somen,소면,fideos sōmen,そうめん,日式素面".split(';').map(v=>v.split(','));
const w=window,langs=['ko','es','ja','zh'];
w.EXTRA_RECIPES ||= []; w.RECIPE_I18N ||= {}; w.INGREDIENT_I18N ||= {};
for(const [i,l] of langs.entries()){w.INGREDIENT_I18N[l] ||= {}; for(const [k,...v] of labels)w.INGREDIENT_I18N[l][k] ??=v[i];}
for(const [ref,key,m,en,ko,es,ja,zh,spec,...instructions] of rows){
const id='japan-ishikawa-'+key,n=[en,ko,es,ja,zh],s=instructions.map(t=>t.match(/[^.。]+[.。]?/g).map(v=>v.trim()).filter(Boolean)),ing=spec.split(',').map(p=>p.match(/^(.+):(\d+)(g|ml)$/));
w.EXTRA_RECIPES.push({id,n:en,c:'Japan',region:'Ishikawa',m:+m,f:'🇯🇵',co:'#bc002d',x:ing.map(a=>a[1]),q:ing.map(a=>[+a[2],a[3]]),s:s[0],source:'https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/'+ref+'/index.html',sourceNote:'Japanese MAFF regional cuisine reference; independent one-serving home adaptation.',license:'Original WorldCook wording; source text and images not republished; no separate reuse license granted.'});
w.RECIPE_I18N[id]=Object.fromEntries(langs.map((l,i)=>[l,[n[i+1],s[i+1]]]));
}
w.WORLDCOOK_CATALOG=Object.assign(w.WORLDCOOK_CATALOG||{},{version:'2027-01-01',total:1090,lastBatch:'recipe-batch-20270101.js',dailyBatchSize:10});
})();
