(()=>{
const rows=[
 [
  6971,
  "sanbai-miso",
  35,
  "Sanbai-miso (Azuki rice cake)|산바이 미소(팥떡)|Sanbai-miso (pastel de arroz y azuki)|三杯みそ（小豆餅）|三杯味噌红豆米糕",
  "cooked adzuki beans:70g,rice flour:35g,glutinous rice flour:35g,sugar:10g,water:55ml",
  "Mash beans roughly. Mix with both flours, sugar and water; spread in a shallow dish and steam 20 minutes or until set.|팥을 거칠게 으깨 두 가루·설탕·물과 섞는다. 얕은 그릇에 펴 20분 또는 굳을 때까지 찐다.|Machaca el azuki y mezcla con ambas harinas, azúcar y agua. Extiende en un molde bajo y cuece al vapor 20 minutos o hasta cuajar.|小豆を粗くつぶし、二種の粉、砂糖、水を混ぜる。浅い器に広げ、固まるまで約20分蒸す。|红豆粗捣，与两种米粉、糖和水拌匀。铺入浅盘蒸约20分钟至定型。"
 ],
 [
  6414,
  "tororomamma",
  12,
  "Tororomamma (Miso yam rice bowl)|토로로맘마(미소 마 덮밥)|Tororomamma (arroz con ñame y miso)|とろろまんま|味噌山药盖饭",
  "Japanese mountain yam:100g,miso:10g,dashi:35ml,cooked rice:160g",
  "Peel and grate a cultivated Japanese yam sold for raw use. Stir miso into dashi, blend with the yam and spoon over warm rice.|생식용으로 판매되는 재배 마를 껍질 벗겨 간다. 다시 육수에 미소를 풀어 마에 섞고 따뜻한 밥에 얹는다.|Pela y ralla ñame japonés cultivado apto para comer crudo. Disuelve el miso en dashi, mezcla con el ñame y vierte sobre arroz tibio.|生食用の栽培山の芋をむいてすりおろす。だしで溶いた味噌を混ぜ、温かいご飯にかける。|将可生食的栽培日本山药去皮磨泥。味噌用高汤化开，拌入山药后浇在温米饭上。"
 ],
 [
  6407,
  "shottsuru-nabe",
  25,
  "Shottsuru Nabe (Sandfish hot pot)|쇼쓰루 나베(도루묵 전골)|Shottsuru nabe (guiso de pez de arena)|しょっつる鍋|沙鱼鱼露锅",
  "Japanese sandfish:120g,shottsuru:12ml,napa cabbage:100g,tofu:90g,water:350ml",
  "Bring water and shottsuru to a simmer and soften chopped cabbage. Add tofu and deboned fish; simmer until the fish is fully cooked and flakes easily.|물과 쇼쓰루를 끓여 썬 배추를 부드럽게 익힌다. 두부와 가시를 뺀 도루묵을 넣고 속까지 익힌다.|Hierve agua con shottsuru y ablanda la col troceada. Añade tofu y pescado sin espinas y cuece bien.|水としょっつるを煮立て、切った白菜を柔らかく煮る。豆腐と骨を除いたハタハタを加え、中まで煮る。|水加鱼露煮开，放入切好的白菜煮软。加入豆腐和去刺沙鱼，煮至鱼肉熟透易分开。"
 ],
 [
  4918,
  "junsai-nabe",
  30,
  "Junsai Nabe (Watershield and chicken hot pot)|준사이 나베(순채 닭전골)|Junsai nabe (guiso de pollo y junsai)|じゅんさい鍋|莼菜鸡肉锅",
  "junsai:100g,chicken thigh:90g,burdock root:35g,dashi:340ml,soy sauce:12ml",
  "Simmer sliced burdock and diced chicken in dashi and soy until chicken reaches 74°C. Drain packaged junsai, add it and bring back to a simmer.|다시와 간장에 썬 우엉과 닭을 넣고 닭 중심이 74°C가 되도록 익힌다. 포장 순채의 물을 빼고 넣어 다시 끓인다.|Cuece bardana y pollo en dashi con soja hasta que el pollo alcance 74 °C. Escurre el junsai envasado, añádelo y vuelve a calentar hasta hervir suavemente.|だしと醤油でごぼうと鶏肉を煮て、鶏の中心を74℃まで加熱する。市販のじゅんさいの水を切って加え、ひと煮立ちさせる。|高汤和酱油煮牛蒡与鸡肉至鸡肉中心74°C。沥干包装莼菜，加入后重新煮开。"
 ],
 [
  4909,
  "kamabuku",
  35,
  "Kamabuku (Sweet potato-and-rice-flour loaf)|가마부쿠(감자 찹쌀떡)|Kamabuku (panecillo dulce de patata y arroz)|かまぶく（じゃがいも餅）|土豆糯米甜糕",
  "potato:140g,glutinous rice flour:50g,sugar:15g,salt:1g",
  "Steam peeled potato until soft and mash it. Knead in flour, sugar and salt; shape a short half-round loaf and steam 15 minutes or until cooked throughout.|껍질 벗긴 감자를 쪄서 으깬다. 찹쌀가루·설탕·소금을 섞어 반원통으로 빚고 약 15분 속까지 찐다.|Cuece al vapor la patata pelada y machácala. Amasa con harina, azúcar y sal; forma un panecillo semicilíndrico y cuece al vapor unos 15 minutos hasta que esté hecho.|皮をむいたじゃがいもを蒸してつぶす。粉、砂糖、塩を練り混ぜ、半円柱にして中まで約15分蒸す。|去皮土豆蒸软压泥，揉入糯米粉、糖和盐，整成半圆柱，蒸约15分钟至熟透。"
 ],
 [
  4511,
  "tomburi-nagaimo-ae",
  10,
  "Tomburi no Nagaimo-Ae (Tomburi yam salad)|톰부리 나가이모아에(톰부리 마무침)|Tomburi no nagaimo-ae (ensalada de ñame y tomburi)|とんぶりの長いも和え|地肤子拌长山药",
  "nagaimo:120g,prepared tomburi:25g,soy sauce:8ml",
  "Peel and grate nagaimo sold for raw consumption. Fold in ready-to-eat tomburi and soy sauce, then serve chilled.|생식용 나가이모를 껍질 벗겨 간다. 바로 먹을 수 있는 톰부리와 간장을 섞어 차게 낸다.|Pela y ralla nagaimo apto para comer crudo. Mezcla con tomburi listo para consumir y salsa de soja; sirve frío.|生食用の長いもをむいてすりおろし、そのまま食べられるとんぶりと醤油を混ぜ、冷やして出す。|可生食长山药去皮磨泥，拌入即食地肤子和酱油，冷食。"
 ],
 [
  4507,
  "akita-tara-jiru",
  23,
  "Tara-jiru (Akita cod and leek soup)|타라지루(아키타 대구 대파국)|Tara-jiru (sopa de bacalao y puerro de Akita)|秋田のたら汁|秋田鳕鱼大葱汤",
  "cod:125g,green onion:40g,dashi:310ml,miso:18g",
  "Simmer sliced green onion in dashi and add chunks of boneless cod. Once the cod is opaque and flakes easily, take off the heat and dissolve miso in the broth.|다시에 썬 대파를 끓이고 가시를 뺀 대구를 넣는다. 살이 속까지 익어 잘 갈라지면 불을 끄고 미소를 푼다.|Cuece la cebolleta en dashi y añade bacalao sin espinas. Cuando esté opaco y se separe fácilmente, retira del fuego y disuelve el miso.|だしでねぎを煮て骨を除いたたらを加える。中まで火が通って身がほぐれたら、火を止め味噌を溶く。|高汤煮葱段后加入去刺鳕鱼块。鱼肉熟透易分开时关火，化入味噌。"
 ],
 [
  3783,
  "tofu-castella",
  40,
  "Tofu Castella (Sweet baked tofu slice)|두부 카스텔라(달콤한 두부구이)|Castella de tofu (pastel dulce de tofu)|豆腐カステラ|甜烤豆腐糕",
  "firm tofu:120g,egg:50g,sugar:18g,salt:1g",
  "Press water out of the tofu and blend with egg, sugar and salt. Bake in a shallow lined dish at 175°C until fully set, about 25 minutes, then cool before slicing.|두부 물기를 눌러 빼고 달걀·설탕·소금과 간다. 종이를 깐 얕은 틀에서 175°C로 약 25분, 속까지 굳도록 굽고 식혀 썬다.|Prensa el tofu y tritúralo con huevo, azúcar y sal. Hornea a 175 °C en un molde bajo forrado unos 25 minutos, hasta cuajar; enfría antes de cortar.|豆腐の水気を絞り、卵、砂糖、塩と攪拌する。敷紙を入れた浅い型で175℃、約25分、中まで固まるまで焼き、冷まして切る。|豆腐压去水分，与蛋、糖和盐打匀。倒入铺纸浅模，175°C烤约25分钟至凝固，放凉切片。"
 ],
 [
  3770,
  "tamago-kanten",
  50,
  "Tamago Kanten (Sweet egg agar jelly)|타마고 간텐(달걀 한천 젤리)|Tamago kanten (gelatina de huevo con agar)|卵寒天|鸡蛋琼脂冻",
  "egg:50g,agar powder:2g,water:170ml,sugar:20g",
  "Boil agar and water until dissolved and stir in sugar. Whisk some hot liquid into the beaten egg, return it to the pan and heat while stirring to 71°C; pour into a mold and chill until set.|한천과 물을 끓여 녹이고 설탕을 넣는다. 뜨거운 액을 푼 달걀에 조금 섞은 뒤 냄비로 돌려 저으며 71°C까지 익힌다. 틀에 부어 차게 굳힌다.|Hierve agua y agar hasta disolver y añade azúcar. Templa el huevo batido con parte del líquido, devuelve a la olla y remueve hasta llegar a 71 °C. Vierte en un molde y enfría hasta cuajar.|水と寒天を沸かして溶かし、砂糖を加える。溶き卵に熱い液を少し混ぜて鍋に戻し、混ぜながら71℃まで加熱する。型に流し冷やし固める。|水和琼脂煮至溶解，加入糖。取少量热液调匀蛋液，倒回锅中搅拌加热至71°C，入模冷藏定型。"
 ],
 [
  2641,
  "tenko-azuki-sekihan",
  40,
  "Tenko Azuki no Sekihan (Sticky rice with black-eyed peas)|텐코아즈키 세키한(동부콩 찰밥)|Tenko azuki no sekihan (arroz glutinoso con caupí)|てんこ小豆の赤飯|黑眼豆糯米饭",
  "glutinous rice:85g,cooked black-eyed peas:55g,water:115ml,salt:1g",
  "Rinse the rice and bring it to a simmer with water, cooked peas and salt. Cover and cook over low heat until tender, then rest covered for 10 minutes.|찹쌀을 씻고 물·삶은 동부콩·소금을 넣어 끓인다. 뚜껑을 덮어 약불로 익히고 10분 뜸 들인다.|Lava el arroz y ponlo a hervir con agua, caupí cocido y sal. Tapa, cuece a fuego bajo hasta ablandar y deja reposar 10 minutos tapado.|もち米を洗い、水、ゆでたささげ、塩と煮立てる。ふたをして弱火で柔らかく炊き、10分蒸らす。|糯米淘净，加水、熟黑眼豆和盐煮开，加盖小火煮软，再焖10分钟。"
 ]
];
const labels="cooked adzuki beans|삶은 팥|azuki cocido|ゆで小豆|熟红豆;rice flour|쌀가루|harina de arroz|米粉|米粉;glutinous rice flour|찹쌀가루|harina de arroz glutinoso|もち米粉|糯米粉;sugar|설탕|azúcar|砂糖|糖;water|물|agua|水|水;Japanese mountain yam|일본 산마|ñame japonés|山の芋|日本山药;miso|미소 된장|miso|味噌|味噌;dashi|다시 육수|caldo dashi|だし|日式高汤;cooked rice|밥|arroz cocido|ご飯|熟米饭;Japanese sandfish|도루묵|pez de arena japonés|ハタハタ|日本叉牙鱼;shottsuru|쇼쓰루 어간장|salsa de pescado shottsuru|しょっつる|秋田鱼露;napa cabbage|배추|col china|白菜|大白菜;tofu|두부|tofu|豆腐|豆腐;junsai|순채|junsai|じゅんさい|莼菜;chicken thigh|닭다리살|muslo de pollo|鶏もも肉|鸡腿肉;burdock root|우엉|raíz de bardana|ごぼう|牛蒡;soy sauce|간장|salsa de soja|醤油|酱油;potato|감자|patata|じゃがいも|土豆;salt|소금|sal|塩|盐;nagaimo|나가이모|ñame nagaimo|長いも|长山药;prepared tomburi|식용 톰부리|tomburi preparado|とんぶり|即食地肤子;cod|대구|bacalao|たら|鳕鱼;green onion|대파|cebolleta|ねぎ|大葱;firm tofu|부침용 두부|tofu firme|木綿豆腐|老豆腐;egg|달걀|huevo|卵|鸡蛋;agar powder|한천가루|agar en polvo|粉寒天|琼脂粉;glutinous rice|찹쌀|arroz glutinoso|もち米|糯米;cooked black-eyed peas|삶은 동부콩|caupí cocido|ゆでささげ|熟黑眼豆".split(';').map(s=>s.split('|'));
const w=window,langs=['ko','es','ja','zh'];w.EXTRA_RECIPES ||= [];w.RECIPE_I18N ||= {};w.INGREDIENT_I18N ||= {};
for(const [i,l] of langs.entries()){w.INGREDIENT_I18N[l] ||= {};for(const [k,...v] of labels)w.INGREDIENT_I18N[l][k] ??=v[i];}
for(const [ref,key,m,title,spec,steps] of rows){
const id='japan-'+key,n=title.split('|'),s=steps.split('|').map(t=>t.match(/[^.。]+[.。]?/g).map(p=>p.trim()).filter(Boolean)),ing=spec.split(',').map(p=>p.match(/^(.+):(\d+)(g|ml)$/));
w.EXTRA_RECIPES.push({id,n:n[0],c:'Japan',region:'Akita',m,f:'🇯🇵',co:'#bc002d',x:ing.map(a=>a[1]),q:ing.map(a=>[+a[2],a[3]]),s:s[0],source:'https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/'+ref+'/index.html',sourceNote:'MAFF Our Regional Cuisines documents the dish; this is an independently composed one-serving home adaptation.',license:'Original WorldCook recipe text. No source text or photos reused; no separate reuse license granted here.'});
w.RECIPE_I18N[id]=Object.fromEntries(langs.map((l,i)=>[l,[n[i+1],s[i+1]]]));
}
w.WORLDCOOK_CATALOG=Object.assign(w.WORLDCOOK_CATALOG||{},{version:'2026-12-27',total:1040,lastBatch:'recipe-batch-20261227.js',dailyBatchSize:10});
})();
