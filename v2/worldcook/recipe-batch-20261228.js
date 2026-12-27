(()=>{
const rows=[
 [
  6943,
  "hokki-meshi",
  40,
  "Hokki-meshi (Surf clam rice)|홋키메시(북방조개밥)|Hokki-meshi (arroz con almeja)|ほっき飯|北寄贝饭",
  "rice:75g,surf clam meat:85g,soy sauce:10ml,water:135ml",
  "Simmer sliced clam in soy and water until fully cooked; lift it out. Cook rinsed rice in 120 ml of the broth, then fold in the clam and serve hot.|간장물에 조갯살을 익혀 건진다. 국물 120mL로 씻은 쌀을 익힌 뒤 조갯살을 섞어 뜨겁게 낸다.|Cuece la almeja troceada en agua y soja; retírala. Cuece el arroz lavado en 120 ml del caldo, mezcla con la almeja y sirve caliente.|水と醤油で切った貝を中まで煮て取り出す。煮汁120mlで洗った米を炊き、貝を混ぜて温かいうちに出す。|贝肉切片，加水和酱油煮透后捞出。取120毫升汤汁煮淘好的米，拌回贝肉趁热吃。"
 ],
 [
  6935,
  "heso-daikon-nishime",
  45,
  "Heso-daikon no Nishime (Dried radish stew)|헤소다이콘 니시메(말린 무 조림)|Heso-daikon no nishime (daikon seco guisado)|へそ大根の煮しめ|冻干萝卜炖菜",
  "heso daikon:25g,carrot:45g,taro:80g,dashi:260ml,soy sauce:12ml",
  "Soak packaged heso daikon as directed and drain. Slice carrot and peeled taro; simmer everything in dashi and soy until the taro is soft throughout.|포장 안내대로 헤소다이콘을 불려 건진다. 당근과 껍질 벗긴 토란을 썰어 다시와 간장에 넣고 토란이 속까지 부드러워지도록 조린다.|Remoja el daikon según el envase y escúrrelo. Corta zanahoria y taro pelado y cuece todo en dashi y soja hasta que el taro esté tierno.|へそ大根を表示どおりに戻す。にんじんと皮をむいた里芋を切り、だしと醤油で里芋が柔らかくなるまで煮る。|按包装泡开萝卜干并沥水。胡萝卜和去皮芋头切块，加高汤和酱油一起炖至芋头软透。"
 ],
 [
  6398,
  "nasu-iri",
  20,
  "Nasu-iri (Eggplant with fried wheat gluten)|나스이리(가지와 아부라후 볶음)|Nasu-iri (berenjena con gluten frito)|なす炒り|茄子炒油麸",
  "eggplant:150g,aburafu:20g,vegetable oil:8ml,dashi:80ml,miso:12g",
  "Soften sliced eggplant in oil, turning frequently. Add torn aburafu, dashi and miso and cook until the eggplant is tender and the liquid is almost gone.|가지를 썰어 기름에 뒤집어가며 볶는다. 찢은 아부라후·다시·미소를 넣어 가지가 부드러워지고 국물이 거의 없어질 때까지 익힌다.|Saltea la berenjena en aceite, dándole la vuelta. Añade aburafu, dashi y miso y cocina hasta ablandar y reducir el líquido.|切ったなすを油で返しながら炒める。ちぎった油麩、だし、味噌を加え、なすが柔らかく汁気が少なくなるまで煮る。|茄子切片，用油翻炒。加入掰开的油麸、高汤和味噌，煮至茄子软嫩、汤汁收干。"
 ],
 [
  6368,
  "shiso-maki",
  18,
  "Shiso-maki (Shiso rolls with walnut miso)|시소마키(호두 미소 차조기말이)|Shiso-maki (rollitos de shiso y miso con nuez)|しそ巻き|紫苏核桃味噌卷",
  "green shiso:9g,miso:16g,walnuts:10g,sugar:6g,vegetable oil:8ml",
  "Crush walnuts and mix with miso and sugar. Put small portions on dry shiso leaves, roll tightly and shallow-fry seam down, turning once until crisp.|으깬 호두에 미소와 설탕을 섞는다. 물기를 닦은 차조기 잎에 조금씩 넣어 말고 이음매가 아래로 가게 지진 뒤 한 번 뒤집어 바삭하게 익힌다.|Machaca nueces y mezcla con miso y azúcar. Reparte en hojas secas de shiso, enrolla y fríe con el cierre hacia abajo; da la vuelta hasta que queden crujientes.|くるみをつぶして味噌と砂糖を混ぜる。水気を拭いた青じそで包み、巻き終わりを下にして油で焼き、返してカリッとさせる。|核桃捣碎拌味噌和糖。用擦干的紫苏叶包好，收口朝下煎，再翻面煎脆。"
 ],
 [
  5637,
  "kishazu-iri",
  20,
  "Kishazu-iri (Simmered okara and vegetables)|키샤즈이리(비지와 채소 조림)|Kishazu-iri (okara con verduras)|きしゃず炒り|牛蒡豆渣煮",
  "okara:100g,carrot:35g,burdock root:30g,dashi:120ml,soy sauce:10ml",
  "Cut carrot and burdock into matchsticks and simmer in dashi until just tender. Add okara and soy, breaking up lumps, and cook until hot and crumbly.|당근과 우엉을 채 썰어 다시에 부드럽게 익힌다. 비지와 간장을 넣고 덩어리를 풀어가며 보슬보슬하게 익힌다.|Corta zanahoria y bardana en tiras y cuece en dashi. Agrega okara y soja, deshaz los grumos y cocina hasta que quede caliente y suelto.|にんじんとごぼうを細切りにし、だしで柔らかく煮る。おからと醤油を加え、ほぐしながら火を通し、ぱらっと仕上げる。|胡萝卜和牛蒡切丝，用高汤煮软。加豆渣和酱油，搅散结块，煮至热透松散。"
 ],
 [
  4665,
  "ichijiku-kanroni",
  35,
  "Ichijiku no Kanroni (Fig compote)|이치지쿠 간로니(무화과 설탕조림)|Ichijiku no kanroni (compota de higos)|いちじくの甘露煮|糖煮无花果",
  "figs:160g,sugar:30g,water:100ml,lemon juice:5ml",
  "Trim fig stems and heat sugar, water and lemon juice in a small pan. Add figs and simmer gently until tender and syrupy; cool before serving.|무화과 꼭지를 떼고 작은 냄비에 설탕·물·레몬즙을 데운다. 무화과를 넣고 부드러워지고 국물이 시럽처럼 될 때까지 약불에 조린 뒤 식힌다.|Corta los tallos y calienta agua, azúcar y limón. Añade los higos, cuece suavemente hasta que estén tiernos y deja enfriar.|いちじくの軸を取り、水、砂糖、レモン汁を温める。いちじくを加え、柔らかく煮汁がとろっとするまで弱火で煮て冷ます。|剪去无花果蒂，加热水、糖和柠檬汁。放入无花果小火煮至软嫩、汤汁浓稠，放凉食用。"
 ],
 [
  4643,
  "aburafu-don",
  18,
  "Aburafu Don (Fried wheat gluten rice bowl)|아부라후돈(튀긴 밀글루텐 덮밥)|Aburafu don (arroz con gluten frito)|油麩丼|油麸鸡蛋盖饭",
  "aburafu:25g,onion:50g,egg:50g,dashi:100ml,soy sauce:10ml,cooked rice:160g",
  "Simmer sliced onion in dashi and soy until soft; add thick aburafu slices to absorb the broth. Pour in beaten egg, cook until fully set and slide onto warm rice.|썬 양파를 다시와 간장에 익히고 두껍게 썬 아부라후를 넣어 국물을 흡수시킨다. 푼 달걀을 부어 속까지 익힌 뒤 따뜻한 밥 위에 얹는다.|Cuece la cebolla en dashi y soja; añade rodajas de aburafu para que absorban caldo. Vierte huevo batido, cuaja por completo y sirve sobre arroz tibio.|玉ねぎをだしと醤油で煮て、厚切りの油麩を加えて煮汁を吸わせる。溶き卵を回し入れ、完全に固まったらご飯にのせる。|洋葱用高汤和酱油煮软，放厚切油麸吸汁。倒入蛋液煮至凝固，盖在温米饭上。"
 ],
 [
  4498,
  "kaki-namasu",
  20,
  "Kaki Namasu (Radish and dried persimmon salad)|가키 나마스(무·곶감 초무침)|Kaki namasu (ensalada de daikon y caqui seco)|柿なます|柿饼萝卜醋拌菜",
  "daikon:100g,carrot:35g,dried persimmon:30g,rice vinegar:14ml,salt:1g",
  "Shred daikon and carrot, toss with salt and squeeze after 8 minutes. Slice the dried persimmon, remove seeds and toss with the vegetables and vinegar.|무와 당근을 채 썰어 소금에 버무리고 8분 뒤 물기를 짠다. 곶감의 씨를 빼고 채 썬 뒤 채소와 쌀식초에 버무린다.|Ralla el daikon y la zanahoria, mezcla con sal y exprime a los 8 minutos. Corta el caqui seco sin semillas y mezcla con verduras y vinagre.|大根とにんじんを細切りにして塩を振り、8分後にしぼる。種を取った干し柿を細切りにし、野菜と米酢で和える。|萝卜和胡萝卜切丝，拌盐放8分钟后挤水。柿饼去籽切丝，与蔬菜和米醋拌匀。"
 ],
 [
  3755,
  "myoga-hayaki",
  25,
  "Myoga no Hayaki (Leaf-wrapped miso cakes)|묘가 하야키(양하잎 된장구이)|Myoga no hayaki (masa con miso en hoja de myoga)|みょうがの葉焼き|蘘荷叶烤味噌饼",
  "myoga leaves:15g,wheat flour:55g,miso:12g,sugar:9g,water:38ml",
  "Mix flour, miso, sugar and water into a thick paste. Wrap small flattened portions in clean culinary myoga leaves, roast at 190°C until cooked through, about 15 minutes, and discard the leaves before eating.|밀가루·미소·설탕·물을 되직하게 섞는다. 조금씩 납작하게 만들어 씻은 식용 양하잎으로 감싸고 190°C에서 약 15분 속까지 구운 뒤 잎은 벗긴다.|Mezcla harina, miso, azúcar y agua. Envuelve porciones planas en hojas culinarias limpias de myoga, hornea a 190 °C unos 15 minutos hasta cocer y retira las hojas antes de comer.|小麦粉、味噌、砂糖、水を混ぜる。平たい小分けを洗った食用みょうがの葉で包み、190℃で約15分、中まで焼いて葉を外す。|面粉、味噌、糖和水调成稠糊。分成小扁饼，用洗净的食用蘘荷叶包好，190°C烤约15分钟至熟透，食用前去叶。"
 ],
 [
  2597,
  "sasa-kamaboko-isobeage",
  16,
  "Sasa Kamaboko no Isobeage (Aonori fish cake fritters)|사사카마보코 이소베아게(파래옷 어묵튀김)|Sasa kamaboko isobeage (pastel de pescado frito con aonori)|笹かまぼこの磯辺揚げ|青海苔炸鱼糕",
  "sasa kamaboko:100g,wheat flour:35g,water:45ml,aonori:2g,vegetable oil:20ml",
  "Whisk flour, cold water and aonori into a light batter and coat the fish cakes. Shallow-fry until the coating is crisp on both sides and the centers are hot.|밀가루·찬물·아오노리를 섞어 어묵에 얇게 입힌다. 기름에 양면이 바삭하고 속이 뜨거울 때까지 지진다.|Bate harina, agua fría y aonori y reboza los pasteles de pescado. Fríe por ambos lados hasta que estén crujientes y calientes por dentro.|小麦粉、冷水、青のりを混ぜ、笹かまぼこに薄く付ける。両面がカリッとし、中まで温まるように揚げ焼きにする。|面粉、冷水和青海苔调成薄糊，裹在鱼糕上。少油煎至两面酥脆、中心热透。"
 ]
];
const dict="rice|쌀|arroz|米|大米;surf clam meat|북방조갯살|carne de almeja hokki|ほっき貝のむき身|北寄贝肉;soy sauce|간장|salsa de soja|醤油|酱油;water|물|agua|水|水;heso daikon|헤소다이콘|daikon seco heso|へそ大根|冻干萝卜;carrot|당근|zanahoria|にんじん|胡萝卜;taro|토란|taro|里芋|芋头;dashi|다시 육수|caldo dashi|だし|日式高汤;eggplant|가지|berenjena|なす|茄子;aburafu|아부라후|gluten frito aburafu|油麩|油麸;vegetable oil|식용유|aceite vegetal|植物油|植物油;miso|미소 된장|miso|味噌|味噌;green shiso|푸른 차조기|shiso verde|青じそ|青紫苏;walnuts|호두|nueces|くるみ|核桃;sugar|설탕|azúcar|砂糖|糖;okara|비지|okara|おから|豆渣;burdock root|우엉|bardana|ごぼう|牛蒡;figs|무화과|higos|いちじく|无花果;lemon juice|레몬즙|zumo de limón|レモン汁|柠檬汁;onion|양파|cebolla|玉ねぎ|洋葱;egg|달걀|huevo|卵|鸡蛋;cooked rice|밥|arroz cocido|ご飯|熟米饭;daikon|무|daikon|大根|白萝卜;dried persimmon|곶감|caqui seco|干し柿|柿饼;rice vinegar|쌀식초|vinagre de arroz|米酢|米醋;salt|소금|sal|塩|盐;myoga leaves|양하잎|hojas de myoga|みょうがの葉|蘘荷叶;wheat flour|밀가루|harina de trigo|小麦粉|小麦粉;sasa kamaboko|사사카마보코 어묵|pastel de pescado sasa kamaboko|笹かまぼこ|笹鱼糕;aonori|아오노리|alga aonori|青のり|青海苔".split(';').map(v=>v.split('|'));
const w=window,langs=['ko','es','ja','zh'];w.EXTRA_RECIPES ||= [];w.RECIPE_I18N ||= {};w.INGREDIENT_I18N ||= {};
for(const [i,l] of langs.entries()){w.INGREDIENT_I18N[l] ||= {};for(const [k,...v] of dict)w.INGREDIENT_I18N[l][k] ??=v[i];}
for(const [ref,key,m,title,spec,steps] of rows){
const id='japan-miyagi-'+key,n=title.split('|'),s=steps.split('|').map(t=>t.match(/[^.。]+[.。]?/g).map(p=>p.trim()).filter(Boolean)),ing=spec.split(',').map(p=>p.match(/^(.+):(\d+)(g|ml)$/));
w.EXTRA_RECIPES.push({id,n:n[0],c:'Japan',region:'Miyagi',m,f:'🇯🇵',co:'#bc002d',x:ing.map(a=>a[1]),q:ing.map(a=>[+a[2],a[3]]),s:s[0],source:'https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/'+ref+'/index.html',sourceNote:'MAFF Our Regional Cuisines documents the dish. WorldCook quantities and cooking instructions are an independent one-serving home adaptation.',license:'Original WorldCook wording; no source text or photos reused; no separate reuse license granted here.'});
w.RECIPE_I18N[id]=Object.fromEntries(langs.map((l,i)=>[l,[n[i+1],s[i+1]]]));
}
w.WORLDCOOK_CATALOG=Object.assign(w.WORLDCOOK_CATALOG||{},{version:'2026-12-28',total:1050,lastBatch:'recipe-batch-20261228.js',dailyBatchSize:10});
})();
