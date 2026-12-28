(()=>{
const rows=[
 [
  7006,
  "juunen-hiyadare",
  20,
  "Juunen Hiyadare (Cold perilla udon)|주넨 히야다레(들깨 냉우동)|Juunen hiyadare (udon frío con perilla)|じゅうねん冷やだれ|紫苏籽冷乌冬",
  "udon:180g,perilla seeds:18g,dashi:90ml,soy sauce:12ml",
  "Cook udon as directed, rinse cold and drain. Grind toasted perilla seeds, whisk in chilled dashi and soy, and serve as a dip.|우동을 포장 안내대로 익혀 찬물에 헹군다. 볶은 들깨를 갈아 차가운 다시와 간장을 섞어 찍어 먹는다.|Cuece el udon según el envase, enjuágalo en frío y escúrrelo. Muele perilla tostada, bate con dashi frío y soja y sirve como salsa.|うどんを表示どおりにゆで、冷水で洗う。炒ったえごまをすり、冷たいだしと醤油を合わせ、つけだれにする。|乌冬按包装煮好，用冷水冲洗沥干。炒香的紫苏籽磨碎，加冷高汤与酱油调成蘸汁。"
 ],
 [
  6462,
  "fukushima-hatto",
  30,
  "Hatto (Buckwheat squares with perilla)|핫토(들깨 메밀떡)|Hatto (cuadros de trigo sarraceno con perilla)|はっとう|紫苏籽荞麦方糕",
  "buckwheat flour:45g,glutinous rice flour:25g,water:48ml,perilla seeds:12g,sugar:9g",
  "Knead both flours with measured warm water, flatten and cut small squares. Boil in a separate pot of water until cooked through; drain and coat with crushed toasted perilla and sugar.|두 가루를 계량한 따뜻한 물로 반죽해 납작하게 편 뒤 네모로 썬다. 별도 물에 속까지 삶아 건져 볶아 으깬 들깨와 설탕을 묻힌다.|Amasa ambas harinas con el agua tibia medida, aplana y corta cuadrados. Hiérvelos en otra olla hasta cocerlos por dentro, escurre y cubre con perilla tostada molida y azúcar.|二種の粉を分量のぬるま湯でこね、平らにして四角く切る。別の湯で中までゆで、水を切って炒りえごまと砂糖をまぶす。|两种粉加定量温水揉匀，压平切方块。另起一锅水煮透，沥干后裹炒香磨碎的紫苏籽和糖。"
 ],
 [
  6455,
  "boutara-ni",
  80,
  "Boutara-ni (Sweet soy braised dried cod)|보타라니(말린 대구 간장조림)|Boutara-ni (bacalao seco guisado con soja)|棒たら煮|甜酱油炖干鳕鱼",
  "dried cod:65g,water:350ml,soy sauce:18ml,sugar:12g,ginger:5g",
  "Soak the cod in the refrigerator according to its package, then drain and remove bones. Simmer with fresh measured water, soy, sugar and ginger until fully cooked and tender; time excludes soaking.|포장 안내대로 대구를 냉장 상태에서 불리고 물기를 빼 가시를 제거한다. 계량한 새 물과 간장·설탕·생강에 푹 조린다. 소요 시간은 불리는 시간을 제외한다.|Remoja el bacalao en refrigeración según el envase, escurre y quita las espinas. Cuece con agua nueva medida, soja, azúcar y jengibre hasta ablandar; el tiempo no incluye el remojo.|棒たらを表示どおり冷蔵庫で戻し、骨を除く。分量の新しい水、醤油、砂糖、しょうがで中まで柔らかく煮る。戻し時間は別。|干鳕鱼按包装说明冷藏泡发，沥干去刺。加定量清水、酱油、糖和姜炖至熟软；不计浸泡时间。"
 ],
 [
  6450,
  "uchimame-kombu",
  30,
  "Uchimame to Kiri-kombu no Nimono (Soybeans and kelp)|우치마메 기리콘부 니모노(납작콩 다시마조림)|Uchimame con kombu guisado|打ち豆と切り昆布の煮物|压扁黄豆炖海带",
  "uchimame:40g,dried shredded kelp:8g,carrot:45g,fried tofu:25g,dashi:240ml,soy sauce:12ml",
  "Prepare packaged beans and kelp as directed. Simmer them with shredded carrot and tofu in dashi and soy until the beans are fully tender and the broth reduces.|포장 안내대로 납작콩과 다시마를 손질한다. 채 썬 당근·유부를 넣어 다시와 간장에 콩이 푹 익고 국물이 줄 때까지 조린다.|Prepara los granos y el kombu según el envase. Cuece con zanahoria, tofu frito, dashi y soja hasta ablandar los granos y reducir el caldo.|打ち豆と切り昆布を表示どおり下ごしらえする。細切りのにんじんと油揚げを加え、だしと醤油で豆が柔らかく煮汁が減るまで煮る。|按包装处理压扁黄豆和海带丝。与胡萝卜丝、油豆腐、高汤和酱油一起煮至豆软收汁。"
 ],
 [
  6099,
  "shingoro",
  18,
  "Shingoro (Grilled rice with perilla miso)|신고로(들깨 된장 밥구이)|Shingoro (tortita de arroz con miso y perilla)|しんごろう|紫苏籽味噌烤饭团",
  "cooked rice:155g,perilla seeds:12g,miso:12g,sugar:5g",
  "Partly mash warm rice and shape two thick ovals. Mix ground toasted perilla with miso and sugar, spread over the rice and broil until lightly browned.|따뜻한 밥을 살짝 으깨 타원 두 개로 빚는다. 볶아 간 들깨와 미소·설탕을 섞어 바르고 윗불에 노릇하게 굽는다.|Machaca un poco el arroz tibio y forma dos óvalos. Mezcla perilla tostada molida, miso y azúcar, unta y gratina hasta dorar.|温かいご飯を半つぶしにし、小判形を二つ作る。すった炒りえごま、味噌、砂糖を混ぜて塗り、焼き色をつける。|温米饭稍捣碎捏成两个椭圆团。炒香磨碎的紫苏籽与味噌、糖拌匀抹上，烤至微黄。"
 ],
 [
  6089,
  "junen-botamochi",
  20,
  "Junen-botamochi (Perilla-coated sticky rice)|주넨 보타모치(들깨 찹쌀경단)|Junen-botamochi (bolas de arroz con perilla)|じゅうねんぼたもち|紫苏籽糯米团",
  "cooked glutinous rice:150g,perilla seeds:16g,sugar:9g,salt:1g",
  "Lightly mash warm sticky rice and form three small ovals. Toast the perilla seeds, grind with sugar and salt, and roll the ovals in the mixture.|따뜻한 찹쌀밥을 살짝 으깨 세 덩이로 빚는다. 들깨를 볶아 설탕·소금과 갈고 경단에 골고루 묻힌다.|Machaca ligeramente el arroz glutinoso tibio y forma tres óvalos. Tuesta la perilla, muélela con azúcar y sal y reboza las piezas.|温かいもち米を軽くつぶし、三つに丸める。えごまを炒って砂糖と塩とともにすり、全体にまぶす。|温糯米饭稍捣碎，捏成三个椭圆团。紫苏籽炒香后与糖和盐磨碎，均匀裹在饭团外。"
 ],
 [
  6078,
  "shimi-dofu-tamago-toji",
  25,
  "Shimi-dofu no Tamago-toji (Dried tofu with egg)|시미도후 다마고토지(동결건조 두부 달걀조림)|Shimi-dofu con huevo cuajado|しみ豆腐の卵とじ|冻干豆腐鸡蛋煮",
  "freeze-dried tofu:25g,egg:50g,komatsuna:70g,dashi:200ml,soy sauce:12ml",
  "Rehydrate tofu as directed, squeeze and cut. Simmer with chopped greens in dashi and soy, then pour in beaten egg and cook until completely set.|안내대로 두부를 불려 짜고 썬다. 썬 고마쓰나와 함께 다시·간장에 끓인 뒤 푼 달걀을 부어 완전히 익힌다.|Rehidrata el tofu según el envase, exprime y corta. Cuece con komatsuna picada en dashi y soja, añade huevo batido y cuaja por completo.|しみ豆腐を表示どおり戻して絞り、切る。小松菜とだし、醤油で煮て、溶き卵を回し入れ完全に火を通す。|冻干豆腐按说明泡发，挤水切块。与切好的小松菜用高汤和酱油煮，再倒入蛋液煮至完全凝固。"
 ],
 [
  2789,
  "miso-kanpura",
  25,
  "Miso Kanpura (Miso-glazed potatoes)|미소 간푸라(감자 된장조림)|Miso kanpura (patatas glaseadas con miso)|味噌かんぷら|味噌裹汁小土豆",
  "baby potatoes:200g,miso:16g,sugar:8g,vegetable oil:8ml,water:20ml",
  "Steam scrubbed potatoes until fork-tender. Brown in oil, then toss over low heat with miso, sugar and measured water until glossy.|깨끗이 문질러 씻은 감자를 포크가 들어갈 때까지 찐다. 기름에 노릇하게 굽고 약불에서 미소·설탕·계량한 물로 윤기 나게 조린다.|Cuece al vapor las patatas lavadas hasta ablandar. Dóralas en aceite y mézclalas a fuego bajo con miso, azúcar y el agua medida hasta glasearlas.|よく洗った小じゃがいもを柔らかく蒸す。油で焼き色をつけ、味噌、砂糖、分量の水を加えて弱火で照りを出す。|小土豆刷净蒸软，用油煎至金黄。加味噌、糖和定量水，小火翻拌至裹汁发亮。"
 ],
 [
  2784,
  "zakuzaku",
  35,
  "Zakuzaku (Diced root vegetable soup)|자쿠자쿠(깍둑 뿌리채소국)|Zakuzaku (sopa de raíces en dados)|ざくざく|福岛根菜丁汤",
  "taro:75g,carrot:40g,burdock root:35g,daikon:65g,chicken thigh:85g,dashi:330ml,soy sauce:13ml",
  "Peel and dice the vegetables and cut chicken separately. Simmer everything in dashi and soy until taro is tender and the chicken reaches 74°C in the center.|채소 껍질을 벗겨 깍둑썰고 닭은 따로 자른다. 다시와 간장에 토란이 부드럽고 닭 중심이 74°C가 될 때까지 끓인다.|Pela y corta las verduras en dados; corta el pollo aparte. Cuece con dashi y soja hasta ablandar el taro y que el pollo llegue a 74 °C en el centro.|野菜の皮をむいて角切りにし、鶏肉は別に切る。だしと醤油で、里芋が柔らかく鶏肉の中心が74℃になるまで煮る。|蔬菜去皮切丁，鸡肉另切。用高汤和酱油煮至芋头软透、鸡肉中心达到74°C。"
 ],
 [
  2773,
  "fukushima-cabbage-mochi",
  17,
  "Kyabetsu Mochi (Cabbage with grilled rice cakes)|캬베쓰 모치(양배추 떡볶음)|Kyabetsu mochi (col con tortas de arroz)|キャベツ餅|卷心菜炒年糕",
  "mochi:90g,cabbage:150g,vegetable oil:8ml,soy sauce:12ml",
  "Toast bite-size mochi pieces until soft. Stir-fry sliced cabbage in oil until wilted, coat with soy and toss with the mochi just before serving.|한입 크기로 자른 모치를 부드럽게 굽는다. 썬 양배추를 기름에 볶아 숨을 죽이고 간장으로 간한 뒤 먹기 직전에 떡을 섞는다.|Tuesta bocados de mochi hasta ablandarlos. Saltea la col en aceite, aliña con soja y mezcla con el mochi justo antes de servir.|一口大に切った餅を柔らかく焼く。切ったキャベツを油でしんなり炒め、醤油を絡めて食べる直前に餅と和える。|年糕切成小块烤软。卷心菜切条用油炒软，加酱油调味，出锅前拌入年糕。"
 ]
];
const dict="udon|우동면|fideos udon|うどん|乌冬面;perilla seeds|들깨|semillas de perilla|えごま|紫苏籽;dashi|다시 육수|caldo dashi|だし|日式高汤;soy sauce|간장|salsa de soja|醤油|酱油;buckwheat flour|메밀가루|harina de trigo sarraceno|そば粉|荞麦粉;glutinous rice flour|찹쌀가루|harina de arroz glutinoso|もち米粉|糯米粉;water|물|agua|水|水;sugar|설탕|azúcar|砂糖|糖;dried cod|말린 대구|bacalao seco|棒たら|干鳕鱼;ginger|생강|jengibre|しょうが|姜;uchimame|말린 납작콩|soja seca aplastada|打ち豆|压扁干黄豆;dried shredded kelp|말린 채다시마|kombu seco en tiras|すき昆布|干海带丝;carrot|당근|zanahoria|にんじん|胡萝卜;fried tofu|유부|tofu frito|油揚げ|油豆腐;cooked rice|밥|arroz cocido|ご飯|熟米饭;miso|미소 된장|miso|味噌|味噌;cooked glutinous rice|찹쌀밥|arroz glutinoso cocido|炊いたもち米|熟糯米饭;salt|소금|sal|塩|盐;freeze-dried tofu|동결건조 두부|tofu liofilizado|しみ豆腐|冻干豆腐;egg|달걀|huevo|卵|鸡蛋;komatsuna|고마쓰나|komatsuna|小松菜|小松菜;baby potatoes|알감자|patatas pequeñas|小じゃがいも|小土豆;vegetable oil|식용유|aceite vegetal|植物油|植物油;taro|토란|taro|里芋|芋头;burdock root|우엉|raíz de bardana|ごぼう|牛蒡;daikon|무|daikon|大根|白萝卜;chicken thigh|닭다리살|muslo de pollo|鶏もも肉|鸡腿肉;mochi|모치 떡|mochi|切り餅|日式年糕;cabbage|양배추|col|キャベツ|卷心菜".split(';').map(v=>v.split('|'));
const w=window,langs=['ko','es','ja','zh'];w.EXTRA_RECIPES ||= [];w.RECIPE_I18N ||= {};w.INGREDIENT_I18N ||= {};
for(const [i,l] of langs.entries()){w.INGREDIENT_I18N[l] ||= {};for(const [k,...v] of dict)w.INGREDIENT_I18N[l][k] ??=v[i];}
for(const [ref,key,m,title,spec,steps] of rows){
const id='japan-fukushima-'+key,n=title.split('|'),s=steps.split('|').map(t=>t.match(/[^.。]+[.。]?/g).map(p=>p.trim()).filter(Boolean)),ing=spec.split(',').map(p=>p.match(/^(.+):(\d+)(g|ml)$/));
w.EXTRA_RECIPES.push({id,n:n[0],c:'Japan',region:'Fukushima',m,f:'🇯🇵',co:'#bc002d',x:ing.map(a=>a[1]),q:ing.map(a=>[+a[2],a[3]]),s:s[0],source:'https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/'+ref+'/index.html',sourceNote:'MAFF Our Regional Cuisines documents dish identity and characteristic ingredients; independent one-serving home adaptation.',license:'Original WorldCook wording; no source text or photos reused. No separate reuse license granted here.'});
w.RECIPE_I18N[id]=Object.fromEntries(langs.map((l,i)=>[l,[n[i+1],s[i+1]]]));
}
w.WORLDCOOK_CATALOG=Object.assign(w.WORLDCOOK_CATALOG||{},{version:'2026-12-29',total:1060,lastBatch:'recipe-batch-20261229.js',dailyBatchSize:10});
})();
