(()=>{
const rows=[
 [
  7375,
  "tsuboni",
  35,
  "Tsuboni (Taro and fern stew)|쓰보니(토란 고사리 조림)|Tsuboni (taro y helecho guisados)|つぼ煮|芋头蕨菜煮物",
  "taro:100g,prepared ostrich fern:40g,carrot:40g,fried tofu:25g,dashi:220ml,soy sauce:12ml",
  "Dice peeled taro and carrot and simmer in dashi until soft.|껍질 벗긴 토란과 당근을 썰어 다시에 푹 익힌다.|Corta taro pelado y zanahoria y cuécelos en dashi hasta ablandar.|里芋とにんじんを切り、だしで柔らかく煮る。|芋头去皮，与胡萝卜切块，加高汤煮软。",
  "Add fully cooked, commercially prepared fern, sliced fried tofu and soy; simmer for 5 more minutes.|완전히 익혀 판매하는 고사리와 썬 유부·간장을 넣어 5분 더 조린다.|Agrega helecho comercial ya cocido, tofu frito y soja; cuece 5 minutos más.|市販の加熱済みこごみ、油揚げ、醤油を加えて5分煮る。|加入市售熟蕨菜、油豆腐和酱油，再煮5分钟。"
 ],
 [
  7366,
  "mikka-dango-jiru",
  25,
  "Mikka no Dango Jiru (Rice dumpling and taro-stalk soup)|밋카 당고지루(쌀경단 토란줄기국)|Mikka no dango jiru (sopa de bolitas de arroz)|三日の団子汁|芋梗米团汤",
  "glutinous rice flour:50g,water:40ml,cooked taro stalks:60g,dashi:300ml,miso:17g",
  "Mix flour with measured water and shape small, flat dumplings.|가루에 계량한 물을 섞어 작고 납작한 경단을 빚는다.|Mezcla harina y agua medida y forma bolitas aplanadas.|もち米粉と分量の水を混ぜ、小さく平たい団子を作る。|糯米粉加定量水拌匀，捏成小扁团。",
  "Simmer the dumplings and cooked taro stalks in dashi until the dumplings are cooked through; dissolve miso off the heat.|경단과 익힌 토란줄기를 다시에 넣어 속까지 익히고 불을 끈 뒤 미소를 푼다.|Cuece las bolitas y los tallos ya cocidos en dashi hasta que la masa esté hecha; disuelve miso fuera del fuego.|団子と加熱済みずいきをだしで煮て、団子に火が通ったら火を止めて味噌を溶く。|米团和熟芋梗放入高汤煮透，关火化入味噌。"
 ],
 [
  6699,
  "shiro-ebi-somen",
  22,
  "Shiro-ebi Suboshi-dashi no Somen (White shrimp broth noodles)|시로에비 소멘(흰새우 육수 소면)|Somen en caldo de camarón blanco|白えび素干しだしのそうめん|白虾干高汤素面",
  "somen:75g,dried white shrimp:12g,water:320ml,soy sauce:12ml",
  "Simmer dried shrimp in the measured water for 10 minutes and add soy sauce.|말린 흰새우를 계량한 물에 10분 끓이고 간장으로 간한다.|Cuece los camarones secos 10 minutos en el agua medida y añade soja.|白えびの素干しを分量の水で10分煮て醤油を加える。|白虾干加定量水煮10分钟，加入酱油。",
  "Cook the somen separately according to the packet, drain and ladle the shrimp broth over it.|소면을 포장 안내대로 따로 삶아 건지고 새우 육수를 붓는다.|Cuece los fideos aparte según el envase, escurre y vierte el caldo.|そうめんを表示どおり別ゆでして水を切り、えびだしを注ぐ。|素面按包装另煮沥干，浇上虾汤。"
 ],
 [
  6690,
  "myoga-zushi",
  25,
  "Myoga Zushi (Pickled myoga sushi)|묘가즈시(양하초밥)|Myoga zushi (sushi de myoga encurtido)|みょうが寿司|蘘荷寿司",
  "myoga:45g,cooked rice:150g,rice vinegar:22ml,sugar:7g,salt:1g",
  "Halve the myoga buds and blanch briefly. Mix vinegar, sugar and salt; steep the drained buds in half the mixture for 10 minutes.|양하 꽃봉오리를 반으로 잘라 살짝 데친다. 쌀식초·설탕·소금을 섞어 절반에 물기 뺀 봉오리를 10분 담근다.|Parte y escalda brevemente los brotes. Mezcla vinagre, azúcar y sal y marina los brotes escurridos en la mitad durante 10 minutos.|みょうがを半分に切ってさっとゆでる。酢、砂糖、塩を混ぜ、半量に水切りしたみょうがを10分漬ける。|蘘荷花苞切半略焯。米醋、糖、盐拌匀，取一半浸泡沥干的花苞10分钟。",
  "Fold the other half of the dressing into warm rice, shape small portions and top with the drained myoga.|남은 배합초를 따뜻한 밥에 섞어 작게 빚고 건져낸 양하를 얹는다.|Mezcla el resto del aliño con arroz tibio, forma porciones pequeñas y pon el myoga encima.|残りの合わせ酢を温かいご飯に混ぜ、小さく握ってみょうがをのせる。|剩余醋汁拌入温饭，捏成小团，放上沥干的蘘荷。"
 ],
 [
  6196,
  "takenoko-misoni",
  25,
  "Takenoko Misoni (Bamboo shoots braised in miso)|다케노코 미소니(죽순 된장조림)|Takenoko misoni (bambú guisado con miso)|たけのこの味噌煮|味噌炖竹笋",
  "cooked bamboo shoots:150g,kombu:3g,water:220ml,miso:17g,sugar:5g",
  "Warm kombu in measured water, remove it before the boil and add sliced cooked shoots.|계량한 물에 다시마를 데워 끓기 전에 건지고 익힌 죽순을 썰어 넣는다.|Calienta kombu en el agua medida, retíralo antes de hervir y añade el bambú cocido en láminas.|分量の水で昆布を温め、沸騰前に取り出し、ゆでたけのこを切って加える。|海带在定量水中加热，沸腾前捞出，加入切片熟竹笋。",
  "Simmer for 10 minutes, stir in miso and sugar and reduce gently until the sauce coats the slices.|10분 끓이고 미소와 설탕을 넣어 약불로 간이 배도록 졸인다.|Cuece 10 minutos, mezcla miso y azúcar y reduce a fuego suave hasta cubrir las láminas.|10分煮て味噌と砂糖を加え、弱火で煮汁が絡むまで煮る。|煮10分钟，加入味噌和糖，小火收汁至裹住笋片。"
 ],
 [
  6189,
  "ika-satoimo-nimono",
  35,
  "Ika Satoimo Nimono (Squid and taro stew)|이카 사토이모 니모노(오징어 토란조림)|Ika satoimo nimono (calamar con taro)|いかと里芋の煮物|鱿鱼炖芋头",
  "squid:105g,taro:145g,dashi:240ml,soy sauce:14ml,sugar:6g",
  "Peel and chop the taro; simmer in dashi, soy and sugar until completely tender.|토란 껍질을 벗겨 썰고 다시·간장·설탕에 속까지 부드럽게 익힌다.|Pela y trocea el taro; cuece con dashi, soja y azúcar hasta ablandarlo por completo.|里芋の皮をむいて切り、だしと醤油、砂糖で柔らかく煮る。|芋头去皮切块，加高汤、酱油和糖煮至软透。",
  "Slice the cleaned squid into rings and add it at the end; simmer just until fully opaque and cooked through.|손질한 오징어를 링으로 썰어 마지막에 넣고 불투명해져 속까지 익으면 낸다.|Corta el calamar limpio en aros y añádelo al final; cuece hasta que esté opaco y completamente hecho.|下処理済みのいかを輪切りにし、最後に加えて中まで火を通す。|洗净的鱿鱼切圈，最后放入，煮至完全不透明且熟透。"
 ],
 [
  4796,
  "osuwai",
  20,
  "Osuwai (Sweet-sour radish and carrot)|오스와이(무·당근 초무침)|Osuwai (daikon y zanahoria agridulces)|おすわい|糖醋萝卜胡萝卜丝",
  "daikon:130g,carrot:45g,fried tofu:20g,rice vinegar:18ml,sugar:7g,salt:1g",
  "Cut radish and carrot into fine strips, salt for 8 minutes and squeeze out the liquid.|무와 당근을 가늘게 썰어 소금에 8분 두었다가 물기를 짠다.|Corta daikon y zanahoria en tiras, sala 8 minutos y exprime.|大根とにんじんを細切りにし、塩を振って8分置き、水気を絞る。|萝卜和胡萝卜切细丝，撒盐放8分钟后挤水。",
  "Toss with thinly sliced fried tofu, vinegar and sugar and let the dressing settle for 5 minutes.|채 썬 유부와 쌀식초·설탕을 넣어 버무리고 5분 둔다.|Mezcla con tofu frito en tiras, vinagre y azúcar y deja reposar 5 minutos.|細切りの油揚げ、酢、砂糖で和え、5分なじませる。|拌入油豆腐丝、米醋和糖，静置5分钟。"
 ],
 [
  4787,
  "yogoshi",
  17,
  "Yogoshi (Greens with sesame miso)|요고시(참깨 된장 잎채소무침)|Yogoshi (verduras de hoja con sésamo y miso)|よごし|芝麻味噌拌青菜",
  "daikon leaves:140g,miso:12g,sesame seeds:8g,vegetable oil:5ml",
  "Blanch the leaves until tender, drain well and chop them finely.|무청을 부드럽게 데쳐 물기를 빼고 잘게 썬다.|Escalda las hojas hasta ablandar, escurre y pícalas.|大根葉を柔らかくゆで、水気を切って刻む。|萝卜叶焯软，沥水切碎。",
  "Briefly stir-fry the greens in oil, then mix in miso and crushed toasted sesame and serve.|기름에 무청을 잠깐 볶고 미소와 빻은 볶은 참깨를 섞어 낸다.|Saltea brevemente en aceite y mezcla con miso y sésamo tostado machacado.|油でさっと炒め、味噌とすった炒りごまを混ぜる。|用油略炒萝卜叶，拌入味噌和压碎的熟芝麻。"
 ],
 [
  3615,
  "kuromame-okowa",
  40,
  "Kuromame Okowa (Sticky rice with black soybeans)|구로마메 오코와(검은콩 찰밥)|Kuromame okowa (arroz glutinoso con soja negra)|黒豆おこわ|黑大豆糯米饭",
  "glutinous rice:85g,cooked black soybeans:55g,water:120ml,salt:1g",
  "Rinse the rice and combine it with measured water, salt and fully cooked soybeans.|찹쌀을 씻어 계량한 물과 소금, 완전히 익힌 검은콩을 섞는다.|Lava el arroz y mézclalo con agua medida, sal y soja negra ya cocida.|もち米を洗い、分量の水、塩、加熱済み黒豆を加える。|糯米淘净，加入定量水、盐和熟黑大豆。",
  "Bring to a simmer, cover and cook on low until the rice is tender; rest covered for 10 minutes.|끓기 시작하면 덮어 약불에 밥을 익힌 뒤 10분 뜸 들인다.|Lleva a hervor suave, tapa y cuece a fuego bajo hasta ablandar; deja reposar tapado 10 minutos.|煮立ったらふたをし、弱火で炊き、10分蒸らす。|煮开后加盖小火煮熟，再焖10分钟。"
 ],
 [
  2622,
  "tororo-kombu-rice-balls",
  12,
  "Tororo Kombu Rice Balls|토로로 곤부 주먹밥|Bolas de arroz con tororo kombu|とろろ昆布のおにぎり|细刨海带饭团",
  "cooked rice:160g,tororo kombu:7g,salt:1g",
  "Mix salt into warm rice and divide it in two; shape with damp hands.|따뜻한 밥에 소금을 섞고 둘로 나눠 물 묻힌 손으로 빚는다.|Mezcla la sal con arroz tibio, divide en dos y da forma con las manos húmedas.|温かいご飯に塩を混ぜて二等分し、湿らせた手で握る。|温米饭拌盐分两份，湿手捏成饭团。",
  "Separate the shaved kelp into wisps and press it around the rice balls before serving.|얇게 깎은 다시마를 가볍게 풀어 주먹밥 겉에 눌러 붙인다.|Separa el kombu en hebras y presiónalas alrededor de las bolas de arroz.|とろろ昆布をほぐしておにぎりの周りに貼り付ける。|刨丝海带轻轻拨松，按贴在饭团外层。"
 ]
];
const dict="taro|토란|taro|里芋|芋头;prepared ostrich fern|손질한 코고미(청나래고사리)|brotes de helecho avestruz preparados|下処理済みのこごみ|处理好的荚果蕨嫩芽;carrot|당근|zanahoria|にんじん|胡萝卜;fried tofu|유부|tofu frito fino|油揚げ|油豆腐皮;dashi|다시 육수|caldo dashi|だし|日式高汤;soy sauce|간장|salsa de soja|醤油|酱油;glutinous rice flour|찹쌀가루|harina de arroz glutinoso|もち米粉|糯米粉;water|물|agua|水|水;cooked taro stalks|삶은 토란대|tallos de taro cocidos|下ゆでしたずいき|煮熟的芋梗;miso|미소 된장|miso|味噌|味噌;somen|소면|fideos sōmen|そうめん|日式素面;dried white shrimp|말린 흰새우|camarones blancos secos|干し白えび|干白虾;myoga|묘가(양하)|myōga (jengibre japonés)|みょうが|蘘荷;cooked rice|밥|arroz cocido|ご飯|米饭;rice vinegar|쌀식초|vinagre de arroz|米酢|米醋;sugar|설탕|azúcar|砂糖|糖;salt|소금|sal|塩|盐;cooked bamboo shoots|삶은 죽순|brotes de bambú cocidos|ゆでたけのこ|煮熟的竹笋;kombu|다시마|alga kombu|昆布|昆布;squid|오징어|calamar|いか|鱿鱼;daikon|무|daikon|大根|白萝卜;daikon leaves|무청|hojas de daikon|大根の葉|萝卜叶;sesame seeds|참깨|sésamo|ごま|芝麻;vegetable oil|식용유|aceite vegetal|植物油|植物油;glutinous rice|찹쌀|arroz glutinoso|もち米|糯米;cooked black soybeans|삶은 검정콩|soja negra cocida|ゆで黒豆|熟黑大豆;tororo kombu|채 썬 다시마(토로로 곤부)|kombu rallado (tororo kombu)|とろろ昆布|薄削昆布丝".split(';').map(v=>v.split('|'));
const w=window,langs=['ko','es','ja','zh'];w.EXTRA_RECIPES ||= [];w.RECIPE_I18N ||= {};w.INGREDIENT_I18N ||= {};
for(const [i,l] of langs.entries()){w.INGREDIENT_I18N[l] ||= {};for(const [k,...v] of dict)w.INGREDIENT_I18N[l][k] ??=v[i];}
for(const [ref,key,m,title,spec,prep,cook] of rows){
const id='japan-toyama-'+key,n=title.split('|'),s=prep.split('|').map((v,i)=>[v,cook.split('|')[i]]),ing=spec.split(',').map(p=>p.match(/^(.+):(\d+)(g|ml)$/));
w.EXTRA_RECIPES.push({id,n:n[0],c:'Japan',region:'Toyama',m,f:'🇯🇵',co:'#bc002d',x:ing.map(a=>a[1]),q:ing.map(a=>[+a[2],a[3]]),s:s[0],source:'https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/'+ref+'/index.html',sourceNote:'MAFF Our Regional Cuisines documents the dish. Independently written one-serving home adaptation.',license:'Original WorldCook wording; no source text or imagery reused; no separate reuse license granted here.'});
w.RECIPE_I18N[id]=Object.fromEntries(langs.map((l,i)=>[l,[n[i+1],s[i+1]]]));
}
w.WORLDCOOK_CATALOG=Object.assign(w.WORLDCOOK_CATALOG||{},{version:'2026-12-31',total:1080,lastBatch:'recipe-batch-20261231.js',dailyBatchSize:10});
})();
