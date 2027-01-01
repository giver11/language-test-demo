(()=>{
const rows=[
 [
  "7458",
  "decchi-yokan",
  "100",
  "Decchi Yokan (soft red-bean jelly)",
  "뎃치 요칸(부드러운 팥양갱)",
  "Decchi Yokan (gel suave de azuki)",
  "でっち羊かん",
  "福井软红豆羊羹",
  "red bean paste:65g,agar powder:1g,water:120ml,sugar:7g",
  "Boil the agar in water until dissolved. Whisk in paste and sugar, pour into a shallow mold and refrigerate until set.",
  "물에 한천을 끓여 녹인다. 팥앙금과 설탕을 섞어 얕은 틀에 붓고 냉장고에서 굳힌다.",
  "Hierve el agar en agua hasta disolverlo. Mezcla con la pasta y el azúcar, vierte en un molde bajo y refrigera hasta cuajar.",
  "水で寒天を煮溶かす。こしあんと砂糖を混ぜ、浅い型に流して冷やし固める。",
  "水中煮化琼脂。拌入豆沙和糖，倒入浅模冷藏至凝固。"
 ],
 [
  "7419",
  "tobitsuki-dango",
  "30",
  "Tobitsuki Dango (cowpea rice dumplings)",
  "도비쓰키 당고(동부 쌀경단)",
  "Tobitsuki Dango (bolitas de arroz con caupí)",
  "とびつき団子",
  "豇豆糯米团",
  "glutinous rice flour:35g,rice flour:20g,water:48ml,cooked cowpeas:45g,sugar:10g",
  "Mix both flours with sugar and water into a soft dough. Press cooked cowpeas onto small balls and steam until firm with no raw flour center.",
  "두 가루에 설탕과 물을 섞어 부드럽게 반죽한다. 작게 빚어 삶은 동부를 눌러 붙이고 가운데까지 익도록 찐다.",
  "Mezcla las harinas con el azúcar y el agua. Forma bolitas, presiona los caupíes cocidos sobre ellas y cuece al vapor hasta que no quede masa cruda.",
  "粉二種を砂糖と水でこねる。小さく丸めてゆでささげを押しつけ、中心まで蒸す。",
  "两种米粉加糖和水揉团。搓成小球，压上熟豇豆，蒸至中心熟透。"
 ],
 [
  "6880",
  "otsubo",
  "32",
  "Otsubo (sweet azuki and taro)",
  "오쓰보(팥·토란 달콤조림)",
  "Otsubo (azuki y taro dulces)",
  "おつぼ",
  "红豆炖芋头",
  "taro:125g,cooked adzuki beans:75g,water:180ml,sugar:13g,salt:1g",
  "Peel and dice the taro, then simmer in water until tender all the way through. Add cooked beans, sugar and salt and simmer until the broth lightly coats the taro.",
  "토란을 벗겨 썰고 물에서 속까지 부드럽게 익힌다. 삶은 팥과 설탕, 소금을 넣고 국물이 토란에 가볍게 묻을 정도로 조린다.",
  "Pela y trocea el taro y hiérvelo hasta que esté tierno por dentro. Añade los azuki cocidos, el azúcar y la sal y reduce hasta que el líquido cubra el taro ligeramente.",
  "里芋の皮をむいて切り、水で中まで柔らかく煮る。ゆで小豆、砂糖、塩を加え、煮汁が絡むまで煮る。",
  "芋头去皮切丁，加水煮至软透。加熟红豆、糖和盐，煮到汁水略能挂住芋头。"
 ],
 [
  "6403",
  "akakabura-suzuke",
  "45",
  "Akakabura Suzuke (quick red-turnip pickle)",
  "아카카부라 스즈케(붉은 순무 초절임)",
  "Akakabura Suzuke (nabo rojo en vinagre)",
  "赤かぶらの酢漬け",
  "醋渍红芜菁",
  "red turnip:150g,salt:2g,rice vinegar:24ml,sugar:9g",
  "Slice the turnip thinly and toss with salt for ten minutes. Drain, mix with vinegar and sugar, and refrigerate for at least thirty minutes before serving.",
  "붉은 순무를 얇게 썰어 소금에 10분 절인다. 물기를 빼고 쌀식초와 설탕을 섞어 냉장고에서 30분 이상 둔다.",
  "Corta el nabo fino y déjalo diez minutos con sal. Escurre, mezcla con vinagre y azúcar y refrigera al menos treinta minutos.",
  "赤かぶを薄切りにして塩をまぶし、10分置く。水気を切って酢と砂糖を混ぜ、冷蔵庫で30分以上置く。",
  "红芜菁切薄片，加盐放十分钟。沥干后拌米醋和糖，冷藏至少三十分钟。"
 ],
 [
  "6381",
  "cha-meshi",
  "35",
  "Cha-meshi (roasted tea rice with soybeans)",
  "차메시(호지차 콩밥)",
  "Cha-meshi (arroz con té tostado y soja)",
  "茶めし",
  "焙茶黄豆饭",
  "short-grain rice:70g,glutinous rice:25g,cooked soybeans:45g,brewed hojicha:130ml,soy sauce:7ml",
  "Rinse and drain both rices, then add cooled tea, soy sauce and cooked soybeans. Cook as white rice and rest covered for ten minutes before fluffing.",
  "두 쌀을 씻어 물기를 빼고 식힌 호지차, 간장, 삶은 콩을 넣는다. 백미처럼 밥을 짓고 뚜껑을 덮어 10분 뜸을 들인 뒤 섞는다.",
  "Lava y escurre los arroces, añade té frío, salsa de soja y soja cocida. Cocina como arroz blanco y deja reposar tapado diez minutos antes de soltarlo.",
  "米ともち米を洗って水を切り、冷ましたほうじ茶、醤油、ゆで大豆を加える。白米と同様に炊き、10分蒸らしてほぐす。",
  "两种米淘洗沥干，加入冷焙茶、酱油和熟黄豆。按白米饭方式煮熟，盖盖焖十分钟后拨松。"
 ],
 [
  "5789",
  "bokkake",
  "25",
  "Bokkake (root vegetable broth over rice)",
  "봇카케(뿌리채소 국물밥)",
  "Bokkake (arroz con caldo de raíces)",
  "ぼっかけ",
  "根菜浇汁饭",
  "cooked rice:155g,thick fried tofu:55g,burdock root:40g,carrot:40g,konjac noodles:55g,dashi:260ml,soy sauce:12ml",
  "Simmer sliced burdock and carrot in dashi until tender. Add rinsed konjac, tofu and soy sauce, heat through and ladle over hot rice.",
  "썬 우엉과 당근을 다시에 부드럽게 익힌다. 헹군 곤약면과 두부, 간장을 더해 데우고 따뜻한 밥에 붓는다.",
  "Cuece la bardana y la zanahoria en dashi hasta ablandarlas. Calienta los fideos de konjac enjuagados y el tofu con la soja y vierte sobre arroz caliente.",
  "ごぼうとにんじんをだしで柔らかく煮る。洗った糸こんにゃく、厚揚げ、醤油を加えて温め、熱いご飯にかける。",
  "牛蒡和胡萝卜切片，用高汤煮软。加洗过的魔芋丝、厚炸豆腐和酱油煮热，浇在热米饭上。"
 ],
 [
  "5064",
  "gonza",
  "25",
  "Gonza (daikon with crushed soybeans)",
  "곤자(으깬 콩 무조림)",
  "Gonza (daikon con soja machacada)",
  "ごんざ・ごんじなます",
  "碎黄豆炖白萝卜",
  "daikon:130g,carrot:40g,cooked soybeans:65g,water:120ml,soy sauce:12ml",
  "Cut the vegetables into strips and simmer with water until tender. Roughly crush the cooked soybeans, add them with soy sauce and simmer until little liquid remains.",
  "무와 당근을 채 썰어 물을 넣고 부드럽게 익힌다. 삶은 콩을 굵게 으깨 간장과 함께 넣고 물기가 거의 없어질 때까지 조린다.",
  "Corta las verduras en tiras y cuécelas en agua hasta ablandarlas. Machaca la soja cocida, añade la salsa y reduce hasta que quede poco líquido.",
  "大根とにんじんを細切りにし、水で柔らかく煮る。ゆで大豆を粗くつぶして醤油と加え、汁気が少なくなるまで煮る。",
  "白萝卜和胡萝卜切丝加水煮软。熟黄豆粗压碎，与酱油一同加入，炖至汁少。"
 ],
 [
  "3818",
  "choju-namasu",
  "25",
  "Choju Namasu (sesame-miso vegetable salad)",
  "초주 나마스(참깨 미소 채소무침)",
  "Choju Namasu (ensalada de verduras con sésamo y miso)",
  "長寿なます",
  "芝麻味噌拌菜",
  "daikon:100g,carrot:40g,snow peas:30g,fried tofu:25g,sesame seeds:8g,rice vinegar:18ml,miso:10g,sugar:5g",
  "Cut the vegetables and tofu into thin strips and briefly blanch the snow peas. Grind sesame, mix with vinegar, miso and sugar, then toss with the drained vegetables and tofu.",
  "채소와 유부를 채 썰고 완두 꼬투리는 살짝 데친다. 참깨를 갈아 쌀식초, 미소, 설탕과 섞고 물기 뺀 채소와 유부를 무친다.",
  "Corta las verduras y el tofu en tiras y escalda los tirabeques. Muele el sésamo, mézclalo con vinagre, miso y azúcar y aliña las verduras escurridas y el tofu.",
  "野菜と油揚げを細切りにし、絹さやはさっとゆでる。すりごまに酢、味噌、砂糖を混ぜ、水気を切った野菜と油揚げを和える。",
  "蔬菜和油豆腐切丝，荷兰豆略焯。芝麻磨碎，与米醋、味噌和糖调匀，拌入沥干的蔬菜和油豆腐。"
 ],
 [
  "2871",
  "furu-takuan-nimono",
  "35",
  "Furu-takuan Nimono (simmered pickled daikon)",
  "후루 다쿠안 니모노(숙성 단무지 조림)",
  "Furu-takuan Nimono (daikon encurtido guisado)",
  "古たくあんの煮物",
  "炖陈腌萝卜",
  "takuan:125g,water:250ml,dashi:125ml,soy sauce:5ml,chili flakes:1g",
  "Slice commercial takuan and soak briefly in the water to temper its saltiness, then drain. Simmer with dashi, soy and chili until the slices soften and the broth reduces.",
  "시판 숙성 단무지를 썰고 물에 잠시 담가 짠맛을 뺀 뒤 건진다. 다시, 간장, 고춧가루를 넣고 단무지가 부드러워지고 국물이 줄 때까지 조린다.",
  "Corta el takuan comercial y déjalo brevemente en agua para suavizar la sal, luego escurre. Cuece con dashi, soja y chile hasta ablandarlo y reducir el caldo.",
  "市販の古たくあんを切り、水にしばらくさらして塩気を抜く。だし、醤油、唐辛子で柔らかくなるまで煮詰める。",
  "市售陈腌萝卜切片，略泡水去咸后沥干。加高汤、酱油和辣椒碎炖软收汁。"
 ],
 [
  "2842",
  "atsuage-nitano",
  "25",
  "Atsuage no Nitano (braised thick fried tofu)",
  "아쓰아게 노 니타노(두툼한 튀김두부 조림)",
  "Atsuage no Nitano (tofu frito grueso guisado)",
  "厚揚げの煮たの",
  "炖厚炸豆腐",
  "thick fried tofu:160g,dashi:180ml,soy sauce:12ml,mirin:12ml,sugar:5g",
  "Rinse the tofu with hot water and cut it into thick pieces. Simmer gently in dashi seasoned with soy, mirin and sugar, turning once so both sides absorb the broth.",
  "튀김두부를 뜨거운 물로 헹구고 두껍게 자른다. 다시에 간장과 미림, 설탕을 넣어 약불에 조리면서 한 번 뒤집어 양쪽에 국물이 배게 한다.",
  "Enjuaga el tofu con agua caliente y córtalo en trozos gruesos. Cuece suavemente en dashi con soja, mirin y azúcar, dándole una vuelta para que absorba el caldo por ambos lados.",
  "厚揚げに熱湯をかけて厚めに切る。だし、醤油、みりん、砂糖で弱火で煮て、一度返して両面に味を含ませる。",
  "厚炸豆腐用热水冲后切厚块。放入加酱油、味醂和糖的高汤小火炖，中途翻面一次使两面入味。"
 ]
];
const labels="red bean paste,팥앙금,pasta de azuki,こしあん,豆沙;agar powder,한천 가루,agar en polvo,粉寒天,琼脂粉;water,물,agua,水,水;sugar,설탕,azúcar,砂糖,糖;glutinous rice flour,찹쌀가루,harina de arroz glutinoso,もち米粉,糯米粉;rice flour,쌀가루,harina de arroz,米粉,米粉;cooked cowpeas,삶은 동부,caupí cocido,ゆでささげ,熟豇豆;taro,토란,taro,里芋,芋头;cooked adzuki beans,삶은 팥,azuki cocidos,ゆで小豆,熟红豆;salt,소금,sal,塩,盐;red turnip,붉은 순무,nabo rojo,赤かぶ,红芜菁;rice vinegar,쌀식초,vinagre de arroz,米酢,米醋;short-grain rice,멥쌀,arroz de grano corto,うるち米,短粒米;glutinous rice,찹쌀,arroz glutinoso,もち米,糯米;cooked soybeans,삶은 대두,soja cocida,ゆで大豆,熟黄豆;brewed hojicha,우린 호지차,té hōjicha preparado,ほうじ茶,焙茶茶汤;soy sauce,간장,salsa de soja,醤油,酱油;cooked rice,밥,arroz cocido,ご飯,米饭;thick fried tofu,두툼한 튀김두부,tofu frito grueso,厚揚げ,厚炸豆腐;burdock root,우엉,raíz de bardana,ごぼう,牛蒡;carrot,당근,zanahoria,にんじん,胡萝卜;konjac noodles,곤약면,fideos de konjac,糸こんにゃく,魔芋丝;dashi,다시 육수,caldo dashi,だし,日式高汤;daikon,무,daikon,大根,白萝卜;snow peas,완두 꼬투리,tirabeques,絹さや,荷兰豆;fried tofu,유부,tofu frito fino,油揚げ,油豆腐皮;sesame seeds,참깨,sésamo,ごま,芝麻;miso,미소 된장,miso,味噌,味噌;takuan,단무지,takuan,たくあん,日式腌萝卜;chili flakes,고춧가루,chile en copos,唐辛子フレーク,辣椒碎;mirin,미림,mirin,みりん,味醂".split(';').map(v=>v.split(','));
const w=window,langs=['ko','es','ja','zh'];
w.EXTRA_RECIPES ||= []; w.RECIPE_I18N ||= {}; w.INGREDIENT_I18N ||= {};
for(const [i,l] of langs.entries()){w.INGREDIENT_I18N[l] ||= {}; for(const [k,...v] of labels)w.INGREDIENT_I18N[l][k] ??=v[i];}
for(const [ref,key,m,en,ko,es,ja,zh,spec,...instructions] of rows){
const id='japan-fukui-'+key,n=[en,ko,es,ja,zh],s=instructions.map(t=>t.match(/[^.。]+[.。]?/g).map(v=>v.trim()).filter(Boolean)),ing=spec.split(',').map(p=>p.match(/^(.+):(\d+)(g|ml)$/));
w.EXTRA_RECIPES.push({id,n:en,c:'Japan',region:'Fukui',m:+m,f:'🇯🇵',co:'#bc002d',x:ing.map(a=>a[1]),q:ing.map(a=>[+a[2],a[3]]),s:s[0],source:'https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/'+ref+'/index.html',sourceNote:'Japanese MAFF regional cuisine reference; independent one-serving home adaptation.',license:'Original WorldCook wording; source text and images not republished; no separate reuse license granted.'});
w.RECIPE_I18N[id]=Object.fromEntries(langs.map((l,i)=>[l,[n[i+1],s[i+1]]]));
}
w.WORLDCOOK_CATALOG=Object.assign(w.WORLDCOOK_CATALOG||{},{version:'2027-01-02',total:1100,lastBatch:'recipe-batch-20270102.js',dailyBatchSize:10});
})();
