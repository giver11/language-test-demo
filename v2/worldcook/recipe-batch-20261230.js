(()=>{
const rows=[
 [
  7325,
  "imo-miso",
  25,
  "Imo-miso (Yuzu miso taro)|이모미소(유자 토란조림)|Imo-miso (taro con miso y yuzu)|芋みそ|柚香味噌芋头",
  "taro:160g,dashi:150ml,miso:15g,yuzu zest:1g",
  "Peel and cube the taro, then simmer in dashi until completely tender. Dissolve the miso in the remaining broth, coat the taro and finish with yuzu zest.|토란을 벗겨 깍둑썰고 다시에 완전히 부드러워지도록 끓인다. 남은 국물에 미소를 풀어 토란에 입히고 유자 껍질을 뿌린다.|Pela y corta el taro, y cuécelo en dashi hasta ablandarlo por completo. Disuelve el miso en el caldo restante, baña el taro y añade ralladura de yuzu.|里芋の皮をむいて切り、だしで中まで柔らかく煮る。残った煮汁に味噌を溶いて絡め、柚子皮を散らす。|芋头去皮切块，用高汤煮至软透。剩余汤汁化开味噌裹住芋头，撒柚子皮屑。"
 ],
 [
  6661,
  "anbo",
  30,
  "Anbo (Rice buns with miso greens)|안보(된장 채소소 쌀찐빵)|Anbo (bollitos de arroz con verduras y miso)|あんぼ（菜の味噌あん）|味噌菜馅米团",
  "rice flour:65g,water:56ml,pickled mustard greens:40g,miso:8g",
  "Chop the drained greens and mix with miso. Knead flour with hot measured water, enclose the filling in two discs and steam until the wrappers are cooked through, about 15 minutes.|물기를 뺀 절임채소를 다져 미소와 섞는다. 쌀가루에 계량한 뜨거운 물을 넣어 반죽하고 두 장으로 펴 소를 넣어 약 15분 속까지 찐다.|Pica las hojas escurridas y mézclalas con miso. Amasa la harina con el agua caliente medida, rellena dos discos y cuece al vapor unos 15 minutos, hasta cocer la masa.|水気を切った漬け菜を刻み、味噌と混ぜる。米粉を分量の湯でこね、二枚に広げて具を包み、中まで約15分蒸す。|腌芥菜沥干切碎拌味噌。米粉加定量热水揉匀，分两份包馅，蒸约15分钟至外皮熟透。"
 ],
 [
  6642,
  "fukashi-nasu",
  25,
  "Fukashi Nasu (Steamed eggplant)|후카시 나스(가지찜)|Fukashi nasu (berenjena al vapor)|ふかしなす|蒸茄子",
  "eggplant:170g,soy sauce:10ml,Japanese mustard:2g",
  "Halve the eggplant lengthwise and steam until the flesh yields easily to a fork. Cool, tear into strips and dip in soy sauce mixed with mustard.|가지를 길게 반으로 잘라 포크가 쉽게 들어갈 때까지 찐다. 식혀 길게 찢고 겨자를 섞은 간장에 찍는다.|Parte la berenjena a lo largo y cuécela al vapor hasta que esté tierna. Déjala enfriar, desmenúzala en tiras y moja en soja con mostaza.|なすを縦半分に切り、箸がすっと通るまで蒸す。冷まして裂き、からし醤油を添える。|茄子纵切两半，蒸至叉子能轻松扎入。放凉撕条，蘸芥末酱油。"
 ],
 [
  6224,
  "hiyashi-shiru-miso-jitate",
  15,
  "Hiyashi-shiru Miso-jitate (Chilled cucumber miso soup)|히야시지루 미소지타테(오이 냉된장국)|Hiyashi-shiru miso-jitate (sopa fría de pepino y miso)|冷やし汁味噌仕立て|黄瓜味噌冷汤",
  "cucumber:90g,green shiso:4g,miso:18g,dashi:240ml",
  "Slice the cucumber thinly and shred the shiso. Whisk miso into chilled dashi, add the vegetables and serve cold.|오이를 얇게 썰고 차조기를 채 썬다. 차가운 다시에 미소를 풀고 채소를 넣어 차게 낸다.|Corta el pepino fino y el shiso en tiras. Bate el miso con dashi frío, añade las verduras y sirve frío.|きゅうりを薄切りにし、青じそを刻む。冷たいだしに味噌を溶いて野菜を加え、冷たいまま出す。|黄瓜切薄片，紫苏切丝。冷高汤中化开味噌，加入蔬菜冷食。"
 ],
 [
  3574,
  "kurumafu-nimono",
  30,
  "Kurumafu no Nimono (Simmered wheat gluten rings)|쿠루마후 니모노(밀글루텐 고리 조림)|Kurumafu no nimono (aros de gluten guisados)|車麩の煮物|车轮面筋煮物",
  "kurumafu:25g,eggplant:100g,green beans:50g,dashi:230ml,soy sauce:14ml",
  "Soak the gluten rings according to the package, squeeze gently and halve them. Simmer with sliced eggplant and green beans in dashi and soy until the vegetables are soft and the rings have absorbed the broth.|포장 안내대로 고리를 불려 살짝 짜고 반으로 자른다. 썬 가지와 껍질콩을 넣고 다시·간장에 채소가 부드럽고 고리에 간이 밸 때까지 조린다.|Remoja los aros según el envase, exprime suavemente y corta por la mitad. Cuece con berenjena, judías verdes, dashi y soja hasta ablandar y que los aros absorban el caldo.|車麩を表示どおり戻し、軽く絞って半分に切る。なすといんげんを加え、だしと醤油で柔らかく味が染みるまで煮る。|按包装泡发面筋圈，轻挤水后切半。加茄子、四季豆、高汤和酱油，煮至菜软、面筋吸汁。"
 ],
 [
  2576,
  "salmon-yakizuke",
  25,
  "Salmon Yakizuke (Grilled salmon in soy dressing)|연어 야키즈케(구운 연어 간장절임)|Salmón yakizuke (salmón asado en aderezo de soja)|鮭の焼き漬け|酱汁浸烤鲑鱼",
  "salmon:135g,soy sauce:16ml,mirin:15ml,dashi:45ml",
  "Broil deboned salmon until cooked through and flaky. Simmer soy, mirin and dashi for 2 minutes, pour over the hot fish and let it absorb the dressing for 5 minutes.|가시를 뺀 연어를 윗불로 속까지 구워 살이 쉽게 갈라지게 한다. 간장·미림·다시를 2분 끓여 뜨거운 생선에 붓고 5분 둔다.|Asa el salmón sin espinas hasta que se desmenuce fácilmente. Hierve soja, mirin y dashi 2 minutos, vierte sobre el pescado caliente y deja reposar 5 minutos.|骨を除いた鮭を中まで焼く。醤油、みりん、だしを2分煮て熱い鮭にかけ、5分なじませる。|去刺鲑鱼烤至熟透易分片。酱油、味醂和高汤煮2分钟，浇在热鱼上浸5分钟。"
 ],
 [
  1590,
  "kirizai",
  12,
  "Kirizai (Natto and chopped pickles)|기리자이(낫토와 절임채소 무침)|Kirizai (natto con encurtidos picados)|きりざい|纳豆拌碎腌菜",
  "natto:45g,nozawana pickles:45g,daikon:45g,sesame seeds:4g",
  "Drain and mince the pickles and finely dice the daikon. Stir into natto, finish with sesame and serve immediately.|절임채소 물기를 빼 잘게 다지고 무를 작게 깍둑썬다. 낫토에 섞어 참깨를 뿌리고 바로 낸다.|Escurre y pica los encurtidos y corta el daikon en dados finos. Mezcla con natto, añade sésamo y sirve enseguida.|野沢菜漬けの水気を切って刻み、大根を細かい角切りにする。納豆に混ぜ、ごまを振ってすぐ出す。|野泽菜腌菜沥水切碎，萝卜切小丁。拌入纳豆，撒芝麻后立即食用。"
 ],
 [
  1581,
  "shoyu-okowa",
  40,
  "Shoyu Okowa (Soy sticky rice with kidney beans)|쇼유 오코와(강낭콩 간장 찰밥)|Shoyu okowa (arroz glutinoso con frijoles y soja)|醤油おこわ|酱油芸豆糯米饭",
  "glutinous rice:85g,cooked kidney beans:60g,soy sauce:12ml,water:108ml",
  "Rinse the rice and combine it with the measured water, soy and fully cooked beans. Cover and cook over low heat until tender, then rest covered for 10 minutes.|찹쌀을 씻어 계량한 물·간장·완전히 익힌 강낭콩과 섞는다. 뚜껑을 덮어 약불로 부드럽게 익히고 10분 뜸 들인다.|Lava el arroz y mezcla con el agua medida, soja y frijoles ya cocidos. Tapa y cuece a fuego bajo hasta ablandar; deja reposar tapado 10 minutos.|もち米を洗い、分量の水、醤油、加熱済みのいんげん豆を加える。ふたをして弱火で炊き、10分蒸らす。|糯米淘净，加定量水、酱油和熟芸豆。加盖小火煮软，再焖10分钟。"
 ],
 [
  988,
  "niigata-noppe",
  35,
  "Noppe (Niigata taro and scallop stew)|놋페(니가타 토란·가리비 조림)|Noppe (guiso de taro y vieiras)|のっぺ|新潟芋头扇贝炖菜",
  "taro:120g,carrot:40g,shiitake:35g,scallops:75g,dashi:240ml,soy sauce:12ml",
  "Dice peeled taro, carrot and mushrooms and simmer in dashi and soy until the taro is fully tender. Add scallops and simmer until opaque and firm throughout.|껍질 벗긴 토란·당근·표고를 깍둑썰어 다시와 간장에 토란이 속까지 부드러워지도록 익힌다. 가리비를 넣어 속까지 불투명하고 단단해질 때까지 끓인다.|Corta el taro pelado, zanahoria y setas en dados y cuece en dashi y soja hasta ablandar por completo. Añade vieiras y cuece hasta que estén opacas y firmes.|里芋、にんじん、しいたけを角切りにし、だしと醤油で里芋が中まで柔らかくなるまで煮る。ほたてを加え、中まで火を通す。|去皮芋头、胡萝卜和香菇切丁，加高汤和酱油煮至芋头软透。加扇贝煮至内外不透明且肉质紧实。"
 ],
 [
  1006,
  "igoneri",
  65,
  "Igoneri (Sado seaweed jelly)|이고네리(사도 해초묵)|Igoneri (gel de algas de Sado)|いごねり|佐渡海藻冻",
  "dried igogusa:12g,water:280ml,ginger:4g,soy sauce:8ml",
  "Rinse food-grade igogusa and simmer in the measured water, stirring and crushing until it becomes a thick paste. Spread thinly in a tray, chill until firm, slice and dress with grated ginger and soy.|식용 이고구사를 헹궈 계량한 물에 넣고 으깨며 저어 걸쭉하게 끓인다. 쟁반에 얇게 펴 차게 굳히고 채 썰어 간 생강과 간장을 곁들인다.|Enjuaga el alga comestible y cuécela en el agua medida, removiendo y aplastando hasta espesar. Extiende en una bandeja, enfría hasta cuajar, corta y aliña con jengibre rallado y soja.|食用のいご草を洗い、分量の水で混ぜつぶしながらとろみが出るまで煮る。バットに薄く広げて冷やし固め、切っておろししょうがと醤油を添える。|食用海草冲洗后加定量水，边压边搅煮成稠糊。薄铺入盘冷藏凝固，切条后加姜泥和酱油。"
 ]
];
const dict="taro|토란|taro|里芋|芋头;dashi|다시 육수|caldo dashi|だし|日式高汤;miso|미소 된장|miso|味噌|味噌;yuzu zest|유자 껍질|ralladura de yuzu|柚子皮|柚子皮屑;rice flour|쌀가루|harina de arroz|米粉|米粉;water|물|agua|水|水;pickled mustard greens|절인 갓|hojas de mostaza encurtidas|からし菜の漬物|腌芥菜;eggplant|가지|berenjena|なす|茄子;soy sauce|간장|salsa de soja|醤油|酱油;Japanese mustard|일본 겨자|mostaza japonesa|からし|日式芥末;cucumber|오이|pepino|きゅうり|黄瓜;green shiso|푸른 차조기|shiso verde|青じそ|青紫苏;kurumafu|쿠루마후|aros de gluten|車麩|车轮面筋;green beans|껍질콩|judías verdes|いんげん|四季豆;salmon|연어|salmón|鮭|鲑鱼;mirin|미림|mirin|みりん|味醂;natto|낫토|natto|納豆|纳豆;nozawana pickles|노자와나 절임|nozawana encurtida|野沢菜漬け|腌野泽菜;daikon|무|daikon|大根|白萝卜;sesame seeds|참깨|sésamo|ごま|芝麻;glutinous rice|찹쌀|arroz glutinoso|もち米|糯米;cooked kidney beans|삶은 강낭콩|frijoles cocidos|ゆでいんげん豆|熟芸豆;carrot|당근|zanahoria|にんじん|胡萝卜;shiitake|표고버섯|shiitake|しいたけ|香菇;scallops|가리비|vieiras|ほたて|扇贝;dried igogusa|말린 이고구사|alga igogusa seca|乾燥いご草|干伊古海草;ginger|생강|jengibre|しょうが|姜".split(';').map(v=>v.split('|'));
const w=window,langs=['ko','es','ja','zh'];w.EXTRA_RECIPES ||= [];w.RECIPE_I18N ||= {};w.INGREDIENT_I18N ||= {};
for(const [i,l] of langs.entries()){w.INGREDIENT_I18N[l] ||= {};for(const [k,...v] of dict)w.INGREDIENT_I18N[l][k] ??=v[i];}
for(const [ref,key,m,title,spec,steps] of rows){
const id='japan-niigata-'+key,n=title.split('|'),s=steps.split('|').map(t=>t.match(/[^.。]+[.。]?/g).map(p=>p.trim()).filter(Boolean)),ing=spec.split(',').map(p=>p.match(/^(.+):(\d+)(g|ml)$/));
w.EXTRA_RECIPES.push({id,n:n[0],c:'Japan',region:'Niigata',m,f:'🇯🇵',co:'#bc002d',x:ing.map(a=>a[1]),q:ing.map(a=>[+a[2],a[3]]),s:s[0],source:'https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/'+ref+'/index.html',sourceNote:'MAFF Our Regional Cuisines documents the dish. Independently written one-serving home adaptation.',license:'Original WorldCook wording; no source text or imagery reused; no separate reuse license granted here.'});
w.RECIPE_I18N[id]=Object.fromEntries(langs.map((l,i)=>[l,[n[i+1],s[i+1]]]));
}
w.WORLDCOOK_CATALOG=Object.assign(w.WORLDCOOK_CATALOG||{},{version:'2026-12-30',total:1070,lastBatch:'recipe-batch-20261230.js',dailyBatchSize:10});
})();
