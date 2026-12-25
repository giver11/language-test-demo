(()=>{
const rows=[
 [
  6894,
  "kurumi-dofu",
  50,
  "Kurumi-dofu (Walnut set pudding)|쿠루미도후(호두 묵)|Kurumi-dofu (cuajada de nuez)|くるみ豆腐|核桃凝糕",
  "walnuts:25g,water:140ml,kudzu starch:14g,sugar:5g",
  "Blend walnuts with water, strain and whisk in starch and sugar.|호두와 물을 갈아 거른 뒤 전분과 설탕을 푼다.|Tritura las nueces con agua, cuela y mezcla con almidón y azúcar.|くるみを水と攪拌してこし、葛粉と砂糖を混ぜる。|核桃加水打碎过滤，拌入葛粉和糖。",
  "Stir over low heat until glossy and thick; pour into a dish and chill until firm.|약불에서 윤기가 나고 걸쭉해질 때까지 저은 뒤 틀에 부어 굳힌다.|Remueve a fuego bajo hasta espesar, vierte en un molde y enfría hasta cuajar.|弱火でつやが出るまで練り、型に流して冷やし固める。|小火搅至浓稠有光泽，倒入模具冷却凝固。"
 ],
 [
  6008,
  "azuki-battou",
  25,
  "Azuki Battou (Sweet red bean noodles)|아즈키 밧토(팥 단국수)|Azuki battou (fideos dulces con azuki)|小豆ばっとう|红豆甜面",
  "wheat flour:55g,water:240ml,cooked adzuki beans:100g,sugar:18g",
  "Knead flour with 27 ml of the water, roll thin and cut short, wide strips.|밀가루에 물 27mL를 넣어 반죽하고 얇게 밀어 짧고 넓게 썬다.|Amasa la harina con 27 ml de agua, estira y corta tiras cortas y anchas.|小麦粉を水27mlでこね、薄く延ばして短い幅広麺に切る。|面粉加27毫升水揉匀，擀薄切成短宽条。",
  "Simmer beans and sugar in the remaining water; add the strips and cook until tender through.|남은 물에 팥과 설탕을 끓이고 면을 넣어 속까지 익힌다.|Hierve los frijoles y el azúcar en el agua restante y cuece las tiras hasta que estén tiernas.|残りの水で小豆と砂糖を煮て、麺を加えて中まで火を通す。|红豆与糖加剩余的水煮开，下面条煮透。"
 ],
 [
  5628,
  "usuyaki",
  15,
  "Usuyaki (Thin savory pancake)|우스야키(얇은 새우전)|Usuyaki (crepe salado con camarón)|うす焼き|虾香薄饼",
  "wheat flour:55g,water:100ml,dried shrimp:7g,green onion:15g,pickled ginger:8g,vegetable oil:5ml",
  "Whisk flour with water and fold in shrimp, sliced onion and chopped ginger.|밀가루에 물을 풀고 새우·송송 썬 파·다진 생강절임을 섞는다.|Bate harina y agua, incorpora camarón, cebolleta y jengibre picado.|小麦粉を水で溶き、干しえび、ねぎ、刻んだ紅しょうがを混ぜる。|面粉加水调匀，拌入虾干、葱和切碎的腌姜。",
  "Spread a thin layer in an oiled skillet and cook both sides until browned and set.|기름 두른 팬에 얇게 펴서 앞뒤를 노릇하게 익힌다.|Extiende una capa fina en una sartén aceitada y dora por ambos lados.|油を引いたフライパンに薄く広げ、両面をこんがり焼く。|锅中抹油，摊成薄饼煎至两面金黄熟透。"
 ],
 [
  4639,
  "kamamochi",
  30,
  "Kamamochi (Walnut miso dumplings)|가마모치(호두 미소 만두)|Kamamochi (bollitos de nuez y miso)|かまもち|核桃味噌馅面团",
  "wheat flour:65g,water:35ml,walnuts:12g,miso:9g,brown sugar:8g",
  "Knead flour and measured water; divide into three discs and seal crushed walnuts, miso and sugar inside.|밀가루와 계량한 물을 반죽해 세 장으로 펴고 으깬 호두·미소·흑설탕을 넣어 봉한다.|Amasa harina y agua, forma tres discos y ciérralos con nueces machacadas, miso y azúcar dentro.|小麦粉と分量の水をこねて三枚に延ばし、砕いたくるみ、味噌、黒砂糖を包む。|面粉加定量水揉匀，分成三张圆皮，包入碎核桃、味噌和红糖。",
  "Boil in a pot of water until the wrappers are fully cooked, then drain.|냄비에 물을 끓여 피가 속까지 익도록 삶아 건진다.|Hierve en una olla con agua hasta cocer bien la masa y escurre.|鍋の湯で皮に火が通るまでゆで、水を切る。|入沸水煮至外皮熟透，捞出沥水。"
 ],
 [
  4637,
  "hechoko-dango",
  25,
  "Hechoko Dango (Millet dumplings in red bean soup)|헤초코 당고(팥국 조경단)|Hechoko dango (bolitas de mijo en sopa de azuki)|へっちょこだんご|小米团红豆汤",
  "glutinous millet flour:45g,water:230ml,cooked adzuki beans:90g,sugar:18g",
  "Mix the millet flour with 30 ml water, roll small balls and press a dimple into each.|찹쌀조 가루를 물 30mL에 반죽해 작은 경단을 빚고 가운데를 누른다.|Mezcla la harina de mijo con 30 ml de agua, haz bolitas y húndelas un poco en el centro.|もちあわ粉に水30mlを混ぜ、小さく丸めて中央をくぼませる。|糯小米粉加30毫升水揉成小球，中间按凹。",
  "Simmer beans with sugar and remaining water; add the dumplings and cook until the centers are done.|남은 물에 팥과 설탕을 끓이고 경단을 넣어 속까지 익힌다.|Hierve el azuki con azúcar y el agua restante; añade las bolitas y cuécelas bien.|残りの水で小豆と砂糖を煮て、団子を加え中まで火を通す。|红豆、糖和剩余的水煮开，下团子煮透。"
 ],
 [
  4365,
  "hina-manju",
  30,
  "Hina Manju (Steamed azuki-filled rice buns)|히나만주(팥소 쌀찐빵)|Hina manju (bollitos de arroz con pasta de azuki)|ひなまんじゅう|豆沙米粉蒸团",
  "rice flour:40g,glutinous rice flour:20g,water:45ml,red bean paste:35g,sugar:6g",
  "Knead the flours, sugar and measured warm water; shape two discs and enclose the bean paste.|두 가루에 설탕과 계량한 따뜻한 물을 섞어 두 장으로 빚고 팥소를 감싼다.|Amasa las harinas con azúcar y el agua tibia medida; forma dos discos y rellena con pasta de azuki.|二種の粉、砂糖、分量のぬるま湯をこね、二枚に広げてあんを包む。|两种米粉加糖和定量温水揉匀，分两份包入豆沙。",
  "Steam on parchment for about 15 minutes until cooked through, then cool slightly.|종이 포일을 깐 찜기에서 약 15분 쪄 속까지 익히고 살짝 식힌다.|Cuece al vapor sobre papel unos 15 minutos hasta cocer bien y deja templar.|敷紙を使い約15分蒸して中まで火を通し、少し冷ます。|垫蒸纸蒸约15分钟至熟透，略放凉。"
 ],
 [
  3635,
  "imonoko-jiru",
  35,
  "Imonoko-jiru (Chicken and taro soup)|이모노코지루(닭고기 토란국)|Imonoko-jiru (sopa de pollo y taro)|芋の子汁|鸡肉芋头汤",
  "taro:120g,chicken thigh:90g,carrot:45g,tofu:60g,dashi:330ml,soy sauce:13ml",
  "Peel the taro and cut it, carrot and chicken into bite-size pieces.|토란 껍질을 벗기고 당근·닭고기와 함께 한입 크기로 썬다.|Pela el taro y corta este, la zanahoria y el pollo en bocados.|里芋の皮をむき、にんじん、鶏肉とともに一口大に切る。|芋头去皮，与胡萝卜和鸡肉切成小块。",
  "Simmer with dashi and soy until the taro is soft and chicken reaches 74°C; add diced tofu for the final 3 minutes.|다시와 간장에 토란이 부드럽고 닭 중심이 74°C가 될 때까지 끓이고 마지막 3분에 두부를 넣는다.|Cuece en dashi y soja hasta ablandar el taro y que el pollo llegue a 74 °C; añade tofu los últimos 3 minutos.|だしと醤油で里芋を柔らかく煮て鶏肉の中心を74℃まで加熱し、最後の3分で豆腐を加える。|加高汤和酱油煮至芋头软、鸡肉中心达74°C，最后3分钟加豆腐。"
 ],
 [
  3627,
  "ochamochi",
  30,
  "Ochamochi (Grilled walnut rice dumplings)|오차모치(호두 소스 쌀경단구이)|Ochamochi (tortitas de arroz con nuez)|お茶もち|核桃酱烤米团",
  "rice flour:65g,water:48ml,walnuts:16g,soy sauce:8ml,mirin:8ml",
  "Knead flour with warm measured water; make three flat pieces and steam until firm throughout.|쌀가루에 계량한 따뜻한 물을 넣어 반죽해 납작한 세 덩이로 빚고 속까지 찐다.|Amasa la harina con el agua tibia medida, forma tres discos y cuécelos al vapor.|米粉を分量のぬるま湯でこね、平たい三枚にして中まで蒸す。|米粉加定量温水揉匀，压成三个扁团蒸透。",
  "Grind walnuts with soy and mirin; spread on the pieces and broil briefly until fragrant.|호두를 갈아 간장·미림을 섞어 바르고 윗불에 향이 날 때까지 굽는다.|Muele nueces con soja y mirin, unta los discos y gratina brevemente hasta que suelten aroma.|くるみをすって醤油とみりんを混ぜ、塗って香ばしく焼く。|核桃磨碎拌酱油和味醂，抹在米团上短时烤香。"
 ],
 [
  1140,
  "sukikonbu-nimono",
  25,
  "Sukikonbu no Nimono (Simmered shredded kelp)|스키콘부 니모노(채 다시마 조림)|Sukikonbu no nimono (kombu guisado)|すき昆布の煮物|细切海带炖菜",
  "dried shredded kelp:10g,carrot:45g,fried tofu:30g,dashi:180ml,soy sauce:12ml",
  "Soak kelp according to its package, drain and slice the carrot and fried tofu into strips.|다시마를 포장 안내대로 불려 건지고 당근과 유부를 채 썬다.|Remoja el kombu según el envase y escúrrelo; corta la zanahoria y el tofu frito en tiras.|すき昆布を表示どおりに戻し、にんじんと油揚げを細切りにする。|按包装说明泡发海带并沥干，胡萝卜和油豆腐切条。",
  "Simmer all ingredients in dashi and soy until tender and the liquid is mostly absorbed.|다시와 간장에 모두 넣고 부드러워져 국물이 거의 잦아들 때까지 조린다.|Cuece todo con dashi y soja hasta que esté tierno y se reduzca casi todo el caldo.|だしと醤油で、具が柔らかく煮汁が少なくなるまで煮る。|加高汤和酱油煮至食材软熟、汤汁基本收干。"
 ],
 [
  1130,
  "ganzuki",
  30,
  "Ganzuki (Steamed brown sugar cake)|간즈키(흑설탕 찜케이크)|Ganzuki (bizcocho al vapor con azúcar moreno)|がんづき|红糖蒸糕",
  "wheat flour:65g,brown sugar:22g,egg:25g,water:35ml,baking soda:1g,rice vinegar:6ml,sesame seeds:4g",
  "Whisk sugar, egg and water; fold in flour and soda, then stir in vinegar just before steaming.|흑설탕·달걀·물을 푼 뒤 밀가루와 베이킹소다를 섞고 찌기 직전에 식초를 넣는다.|Bate azúcar, huevo y agua; mezcla harina y bicarbonato y añade vinagre justo antes de cocer.|黒砂糖、卵、水を混ぜ、粉と重曹を加え、蒸す直前に酢を混ぜる。|红糖、蛋液和水搅匀，拌入面粉和小苏打，蒸前再加米醋。",
  "Pour into a lined ramekin, scatter sesame on top and steam 18–22 minutes until a skewer comes out clean.|종이를 깐 작은 틀에 부어 참깨를 뿌리고 꼬치에 반죽이 묻지 않을 때까지 18~22분 찐다.|Vierte en un molde forrado, espolvorea sésamo y cuece al vapor 18–22 minutos, hasta que el palillo salga limpio.|敷紙を入れた型に流し、ごまを振り、竹串に生地が付かなくなるまで18〜22分蒸す。|倒入铺纸的小模具，撒芝麻，蒸18至22分钟至竹签拔出干净。"
 ]
];
const dict="walnuts|호두|nueces|くるみ|核桃;water|물|agua|水|水;kudzu starch|칡전분|almidón de kudzu|葛粉|葛粉;sugar|설탕|azúcar|砂糖|糖;wheat flour|밀가루|harina de trigo|小麦粉|小麦粉;cooked adzuki beans|삶은 팥|azuki cocido|ゆで小豆|熟红豆;dried shrimp|건새우|camarón seco|干しえび|虾干;green onion|파|cebolleta|ねぎ|葱;pickled ginger|생강절임|jengibre encurtido|紅しょうが|腌姜;vegetable oil|식용유|aceite vegetal|植物油|植物油;miso|미소 된장|miso|味噌|味噌;brown sugar|흑설탕|azúcar moreno|黒砂糖|红糖;glutinous millet flour|찰조가루|harina de mijo glutinoso|もちあわ粉|糯小米粉;rice flour|쌀가루|harina de arroz|米粉|米粉;glutinous rice flour|찹쌀가루|harina de arroz glutinoso|もち米粉|糯米粉;red bean paste|팥소|pasta de azuki|あん|豆沙;taro|토란|taro|里芋|芋头;chicken thigh|닭다리살|muslo de pollo|鶏もも肉|鸡腿肉;carrot|당근|zanahoria|にんじん|胡萝卜;tofu|두부|tofu|豆腐|豆腐;dashi|다시 육수|caldo dashi|だし|日式高汤;soy sauce|간장|salsa de soja|醤油|酱油;mirin|미림|mirin|みりん|味醂;dried shredded kelp|말린 채다시마|kombu seco en tiras|すき昆布|干海带丝;fried tofu|유부|tofu frito|油揚げ|油豆腐;egg|달걀|huevo|卵|鸡蛋;baking soda|베이킹소다|bicarbonato|重曹|小苏打;rice vinegar|쌀식초|vinagre de arroz|米酢|米醋;sesame seeds|참깨|sésamo|ごま|芝麻".split(';').map(s=>s.split('|'));
const w=window,langs=['ko','es','ja','zh'];
w.EXTRA_RECIPES ||= [];w.RECIPE_I18N ||= {};w.INGREDIENT_I18N ||= {};
for(const [i,l] of langs.entries()){w.INGREDIENT_I18N[l] ||= {};for(const [key,...labels] of dict)w.INGREDIENT_I18N[l][key] ??=labels[i];}
for(const [ref,key,m,n,recipe,a,b] of rows){
 const id='japan-iwate-'+key,names=n.split('|'),s1=a.split('|'),s2=b.split('|');
 const ingredients=recipe.split(',').map(v=>v.match(/^(.+):(\d+)(g|ml)$/));
 w.EXTRA_RECIPES.push({id,n:names[0],c:'Japan',region:'Iwate',m,f:'🇯🇵',co:'#bc002d',x:ingredients.map(v=>v[1]),q:ingredients.map(v=>[+v[2],v[3]]),s:[s1[0],s2[0]],source:'https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/'+ref+'/index.html',sourceNote:'MAFF Our Regional Cuisines is the reference for dish identity and characteristic ingredients. Independently written simplified one-serving adaptation.',license:'Original WorldCook text; no source prose or imagery reused. No separate reuse license granted here.'});
 w.RECIPE_I18N[id]=Object.fromEntries(langs.map((l,i)=>[l,[names[i+1],[s1[i+1],s2[i+1]]]]));
}
w.WORLDCOOK_CATALOG=Object.assign(w.WORLDCOOK_CATALOG||{},{version:'2026-12-26',total:1030,lastBatch:'recipe-batch-20261226.js',dailyBatchSize:10});
})();
