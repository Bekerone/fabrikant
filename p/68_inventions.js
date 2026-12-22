/* ---------- inventions: calendar stages, main story with visitors (timeless) ---------- */
var INVK={shuttleLoom:1.25,shuttleWeave:1.1,frameSpin:1.4,frameHand:1.1,pat:84,rivBoost:0.06,rivMax:0.2};
var INV=[
 {id:'shuttle',who:'kay',n:['Летучий челнок','Flying shuttle'],rumor:28,proto:56,rel:70,spons:600,fee:{money:300,yarn:30},demo:{kind:'weave',lose:2},
  eff:['Открывает новую машину «Станок с челноком»: на 25% быстрее обычного станка. Для дома в конторе можно купить летучий челнок: ручное ткачество станет легче, на 1 проход меньше и на 10% больше времени.','Unlocks a new machine, the flying-shuttle loom: 25% faster than a plain loom. A flying shuttle for your home loom can be bought at the office: 1 fewer pass and 10% more time when weaving by hand.'],
  need:function(){ var n=0; forCells(function(c){ if(c.type==='loom')n++; }); return n>=1; },
  tR:['В Бэри толкуют, что ткач Джон Кей приделал к станку «летучий» челнок: нить летит сама, руки не тянутся.','They say in Bury that the weaver John Kay has fitted a “flying” shuttle to his loom: the thread flies by itself and the hands do not have to pull.'],
  tP:['Кей показал челнок в Бэри. Ткачи недовольны: боятся остаться без работы. Говорят, он ищет, где показать его в деле. Можно поддержать его мастерскую деньгами.','Kay has shown the shuttle in Bury. Weavers are angry, afraid for their work. He is said to be looking for a place to show it in action. You may back his workshop with money.'],
  tO:['Челнок Кея поступил в продажу: мастерские по всей округе ставят его на станки.','Kay’s shuttle is on the market: workshops all around are fitting it to their looms.'],
  L:{
   q0:['Ткач? Мне нужен ткач, который скажет правду, а не комплименты. Я Джон Кей. Вот это, видите, летучий челнок: нить не тянут руками, она летит сама. Покажите, как вы работаете сейчас, и я скажу, подойдёте ли вы.','A weaver? I need one who tells the truth, not compliments. I am John Kay. This, you see, is a flying shuttle: the thread is not pulled by hand, it flies by itself. Show me how you work now and I will tell you if you will do.'],
   fail:['Не то. Руки спешат, а глаз нет. Ещё раз?','No. Your hands hurry and your eyes do not. Again?'],
   q2:['Вот это работа. Теперь о железе: детали стоят £300, да ещё 30 пряжи, чтобы показать челнок в деле. Принесёте?','Now that is work. As for the iron: the parts cost £300, and 30 yarn to show the shuttle in action. Will you bring them?'],
   wait:['Договорились. Остальное моё дело и кузнеца. Приходите, когда будет готово.','Agreed. The rest is for me and the smith. Come back when it is ready.'],
   spons:['Хотите получить его раньше всех и чтобы Грейвс не мог его скопировать? Поддержите мою мастерскую, и челнок ваш с патентом.','Want it before anyone else, and Graves unable to copy it? Back my workshop and the shuttle is yours, with a patent.'],
   ready:['Готово! Ставьте на станок и смотрите, как он летит.','Done! Put it on the loom and watch it fly.'],
   done:['Он ваш. Не жалейте масла.','It is yours. Do not spare the oil.']}},
 {id:'frame',who:'arkwright',n:['Водяная рама','Water frame'],rumor:70,proto:98,rel:126,spons:2000,fee:{money:1200,wheels:2},demo:{kind:'spin',lose:1},
  eff:['Открывает новую машину «Водяная рама»: на 40% быстрее обычной прялки. Для дома в конторе можно купить водяную раму: ручное прядение станет легче, на 1 нажатие меньше и зона шире на 10%. Грейвс больше не может с вами тягаться: его можно выкупить.','Unlocks a new machine, the water frame: 40% faster than a plain spinner. A water frame for your home can be bought at the office: 1 fewer press and a 10% wider zone when spinning by hand. Graves can no longer keep up: you can buy him out.'],
  need:function(){ var n=0; forCells(function(c){ if(c.type==='spinner')n++; }); return n>=1; },
  tR:['Аркрайт строит прялку, которая работает от реки. Говорят, он никого не пускает в мастерскую.','Arkwright is building a spinner that runs on the river. They say he lets no one into his workshop.'],
  tP:['Аркрайт показал раму в деле: нить ровная, как струна, и никаких прях. Он ищет, кто поддержит его, пока не пришли жулики. Можно поддержать его мастерскую.','Arkwright has shown the frame at work: thread as even as a string and no spinners needed. He is looking for backers before the copyists come. You may back his workshop.'],
  tO:['Водяная рама Аркрайта пошла в дело: прялки на реках по всей округе.','Arkwright’s water frame is in use: spinners on rivers all over the district.'],
  L:{
   q0:['Вы тот, кто чинил дом старика? Слыхал. Я Ричард Аркрайт. Прялка у меня работает от реки, и показывать её первому встречному я не стану. Покажите пять ровных нитей из шести. Тогда поговорим.','You are the one who mended the old man’s house? I have heard. I am Richard Arkwright. My frame runs on the river and I will not show it to the first comer. Show me five even threads out of six. Then we talk.'],
   fail:['Нить кривая. Моя прялка кривых не терпит.','The thread is crooked. My frame tolerates no crooked thread.'],
   q2:['Руки у вас есть. Теперь о деньгах: £1 200 и два водяных колеса на вашей фабрике. Без воды рама мертва.','You have hands. Now money: £1,200 and two water wheels at your mill. Without water the frame is dead.'],
   wait:['Дело сделано. Я строю, вы ждёте воду. Приходите, когда рама будет готова.','Done. I build, you wait for the water. Come back when the frame is ready.'],
   spons:['Хотите раньше других и с патентом? Поддержите мою мастерскую, и рама ваша, а Грейвс подождёт.','Want it before the others, with a patent? Back my workshop and the frame is yours, while Graves can wait.'],
   ready:['Рама готова. Вода сильнее рук, помните это.','The frame is ready. Water is stronger than hands, remember that.'],
   done:['Она ваша. Следите, чтобы река не пересохла.','It is yours. See that the river does not run dry.']}},
 {id:'mule',who:'crompton',n:['Мюль-машина','Spinning mule'],rumor:112,proto:140,rel:168,spons:5000,fee:{money:2500,yarn:60},demo:{kind:'spin',lose:1},
  eff:['Открывает новую машину «Мюль-машина»: делает тонкую пряжу, она на 25% дороже. Станок из тонкой пряжи ткёт тонкую ткань, тоже на 25% дороже. Для дома в конторе можно купить мюль: зона в ручном прядении шире на 10%, и каждая третья пряжа получается тонкой.','Unlocks a new machine, the spinning mule: it makes fine yarn worth 25% more. A loom fed fine yarn weaves fine cloth, also worth 25% more. A mule for your home can be bought at the office: a 10% wider zone when spinning by hand, and every third yarn comes out fine.'],
  need:function(){ return hasMachV('frame'); },
  tR:['В Болтоне шепчутся о Сэмюэле Кромптоне: он годами по ночам собирает в мансарде машину, которая прядёт нить тоньше волоса.','In Bolton they whisper about Samuel Crompton: for years he has been building, at night in his attic, a machine that spins thread finer than a hair.'],
  tP:['Кромптон показал свою «мюль»: помесь Дженни и водяной рамы. Пряжа тонкая и крепкая, из неё ткут муслин не хуже индийского. Денег на патент у него нет. Можно поддержать его мастерскую.','Crompton has shown his “mule”, a cross between the jenny and the water frame. The yarn is fine and strong, good for muslin as fine as the Indian. He has no money for a patent. You may back his workshop.'],
  tO:['Мюль-машина Кромптона пошла по фабрикам: тонкая пряжа дешевеет, муслин в моде.','Crompton’s mule is spreading through the mills: fine yarn is getting cheaper and muslin is in fashion.'],
  L:{
   q0:['Тише, тише, не так громко. Я Сэмюэл Кромптон. Не люблю чужих глаз, но про вас говорят, что вы держите слово. Моя машина прядёт нить тоньше волоса. Покажите, что ваши руки умеют прясть ровно: хоть пять нитей из шести.','Quietly, quietly, not so loud. I am Samuel Crompton. I do not like strangers’ eyes, but they say you keep your word. My machine spins thread finer than a hair. Show me your hands can spin evenly: five threads out of six will do.'],
   fail:['Порвалась. Тонкая нить не прощает спешки. Ещё раз, спокойнее.','It broke. Fine thread does not forgive haste. Again, more calmly.'],
   q2:['Хорошо. Мне нужны £2 500 на железные каретки и 60 пряжи для пробы. Принесёте, и я соберу машину у вас на фабрике.','Good. I need £2,500 for the iron carriages and 60 yarn for the trial. Bring them and I will build the machine at your mill.'],
   wait:['Спасибо. Только никому ни слова, пока не будет готово. Приходите позже.','Thank you. Not a word to anyone until it is ready. Come back later.'],
   spons:['Денег на патент у меня нет. Если поможете, машина будет ваша, и никто не сможет её скопировать.','I have no money for a patent. If you help, the machine will be yours and no one will be able to copy it.'],
   ready:['Готово. Каретка ходит туда-сюда, нить тянется тонкая и крепкая. Берегите её от чужих глаз.','Done. The carriage runs to and fro, the thread draws fine and strong. Keep it from prying eyes.'],
   done:['Она ваша. Я снова в мансарде, у меня есть ещё идеи.','It is yours. I am back to my attic; I have more ideas.']}},
 {id:'steam',who:'watt',n:['Паровая машина','Steam engine'],rumor:154,proto:182,rel:210,spons:16000,fee:{money:6000},demo:{kind:'weave',lose:2},
  eff:['Открывает «Паровую машину»: 30 энергии, ставится в любом месте цеха, но ест уголь на £8 в день. Закупщики начинают работать быстрее: шерсть раз в секунду. Открывает агентство в Лондоне.','Unlocks the steam engine: 30 power, can go anywhere in the mill, but burns £8 of coal a day. Buyers work faster: wool once a second. Opens an agency in London.'],
  need:function(){ return hasMachV('mule'); },
  tR:['В Бирмингеме говорят, что шотландец Джеймс Уатт с фабрикантом Болтоном строят паровую машину, которая крутит колесо без всякой реки.','In Birmingham they say the Scotsman James Watt and the manufacturer Boulton are building a steam engine that turns a wheel with no river at all.'],
  tP:['Машина Болтона и Уатта крутит станки на заводе в Сохо. Угля ест немного, а силы как у трёх водяных колёс. Уатт ищет фабрикантов, готовых рискнуть первыми.','The Boulton and Watt engine drives the machines at the Soho works. It burns little coal and has the strength of three water wheels. Watt is looking for mill owners willing to take the first risk.'],
  tO:['Паровые машины Болтона и Уатта ставят по всей Англии: фабрики уходят от рек в города. Лондон ждёт ваших тканей.','Boulton and Watt engines are going up all over England: mills are leaving the rivers for the towns. London awaits your cloth.'],
  L:{
   q0:['Джеймс Уатт. Мой компаньон Болтон говорит, что я слишком придирчив. Возможно. Машина, которая крутит ваши станки, должна быть в руках того, кто понимает ритм. Покажите, как вы держите ритм за станком.','James Watt. My partner Boulton says I am too particular. Perhaps. The engine that drives your machines must be in the hands of someone who understands rhythm. Show me how you keep the rhythm at the loom.'],
   fail:['Сбились. Поршень не прощает сбоев: один лишний удар, и котёл трещит. Ещё раз.','You lost the beat. A piston forgives no slips: one extra stroke and the boiler cracks. Again.'],
   q2:['Ритм у вас есть. Условия Болтона просты: £6 000 за машину и чертежи. Он торгуется лучше меня, так что уступок не ждите.','You have the rhythm. Boulton’s terms are simple: £6,000 for the engine and the drawings. He bargains better than I do, so expect no discounts.'],
   wait:['Мы с Болтоном пришлём всё, как только машина пройдёт испытания. Приходите позже.','Boulton and I will send everything once the engine passes its trials. Come back later.'],
   spons:['Если вложитесь в завод в Сохо, получите машину первым, и Болтон запишет патент на ваше имя для этих мест. Конкурентам придётся ждать.','If you invest in the Soho works you get the engine first, and Boulton will register the patent in your name for these parts. Your rivals will have to wait.'],
   ready:['Готово. Котёл, цилиндр, маховик. Держите уголь сухим, а клапаны чистыми.','Done. Boiler, cylinder, flywheel. Keep the coal dry and the valves clean.'],
   done:['Она ваша. Теперь вам не нужна река, а Лондон рядом.','It is yours. Now you do not need the river, and London is within reach.']}},
 {id:'power',who:'cartwright',n:['Механический ткацкий станок','Power loom'],rumor:196,proto:224,rel:252,spons:20000,fee:{money:9000},demo:{kind:'weave',lose:2},
  eff:['Открывает «Механический станок»: ткёт вдвое быстрее, один рабочий присматривает за двумя такими станками, но берёт 8 энергии. Для дома в конторе можно купить механический станок: в ручном ткачестве ещё на 1 проход меньше.','Unlocks the power loom: it weaves twice as fast and one worker can tend two of them, but it takes 8 power. A power loom for your home can be bought at the office: 1 more pass fewer when weaving by hand.'],
  need:function(){ return hasMachV('steam'); },
  tR:['Говорят, что сельский священник Эдмунд Картрайт, поэт и выпускник Оксфорда, после спора с манчестерскими фабрикантами взялся построить станок, который ткёт сам.','They say a country clergyman, Edmund Cartwright, a poet and an Oxford man, has set out to build a loom that weaves by itself after an argument with Manchester mill owners.'],
  tP:['Станок Картрайта ткёт от паровой машины. Пока он часто ломается, но ткёт вдвое быстрее человека. Священнику нужны деньги и фабрика для пробы.','Cartwright’s loom runs off a steam engine. It still breaks down often, but it weaves twice as fast as a man. The clergyman needs money and a mill for the trial.'],
  tO:['Механические станки Картрайта пошли в дело: ткачи боятся за работу, фабриканты считают прибыль.','Cartwright’s power looms are going into use: weavers fear for their jobs, mill owners count their profits.'],
  L:{
   q0:['Благослови вас Бог. Эдмунд Картрайт, викарий. Не удивляйтесь: я поспорил в Матлоке с манчестерскими господами, что станок можно заставить ткать без ткача. В станках я тогда ничего не смыслил. Покажите, как ткёт хороший ткач, и я пойму, чего не хватает моему.','God bless you. Edmund Cartwright, vicar. Do not be surprised: in Matlock I wagered some Manchester gentlemen that a loom could be made to weave without a weaver. I knew nothing of looms then. Show me how a good weaver works and I will see what mine is missing.'],
   fail:['Нет-нет, челнок ушёл не туда. Даже мой станок так не путается. Попробуем ещё.','No, no, the shuttle went astray. Even my loom does not tangle like that. Let us try again.'],
   q2:['Теперь я вижу. Мне нужны £9 000 на железо и мастеров. Паровая машина для пробы у вас уже есть, а это главное.','Now I see. I need £9,000 for iron and craftsmen. You already have a steam engine for the trial, and that is what matters most.'],
   wait:['Помолюсь за успех. Приходите, когда соберём.','I shall pray for success. Come back when it is assembled.'],
   spons:['Если поможете с патентом, станок будет только у вас в этих местах. Боюсь, без денег я его не уберегу.','If you help with the patent, the loom will be yours alone in these parts. I fear I cannot protect it without money.'],
   ready:['Ткёт! Сам, без ткача. Нужен лишь присмотр: один человек на два станка.','It weaves! By itself, without a weaver. It only needs minding: one person for two looms.'],
   done:['Он ваш. А я вернусь к проповедям и стихам, пока не придумаю что-нибудь ещё.','It is yours. I shall go back to sermons and verse until I think of something else.']}},
 {id:'bleach',who:'tennant',n:['Белильный порошок','Bleaching powder'],rumor:238,proto:266,rel:294,spons:24000,fee:{money:12000},demo:{kind:'weave',lose:2},
  eff:['Открывает «Белильню»: она принимает ткань с пути и делает белёную, на 40% дороже. В Ливерпуле за белёную ткань платят ещё на 10% больше. Теннант знаком с купцами Глазго: открывается агентство в Глазго.','Unlocks the bleachery: it takes cloth from a belt and bleaches it, worth 40% more. In Liverpool bleached cloth fetches another 10% on top. Tennant knows the Glasgow merchants: an agency in Glasgow opens.'],
  need:function(){ return hasMachV('power'); },
  tR:['Из Шотландии пишут: химик Чарльз Теннант нашёл порошок, который белит ткань за часы, а не за месяцы на лугах.','Word from Scotland: the chemist Charles Tennant has found a powder that bleaches cloth in hours instead of months on the meadows.'],
  tP:['Теннант показал белильный порошок в деле: ткань белеет в чане за день. Американские купцы в Ливерпуле платят за белую ткань втридорога. Теннант ищет партнёров.','Tennant has shown his bleaching powder at work: cloth turns white in a vat within a day. American merchants in Liverpool pay dearly for white cloth. Tennant is looking for partners.'],
  tO:['Белильный порошок Теннанта продают по всей стране: луга больше не нужны, белильни растут у каждой фабрики.','Tennant’s bleaching powder is sold all over the country: the meadows are no longer needed and bleacheries spring up by every mill.'],
  L:{
   q0:['Чарльз Теннант, из Глазго. Раньше ткань белили месяцами: кислое молоко, солнце, целые луга под полотном. Мой порошок делает это в чане за день. Но мне нужно знать, что ваша ткань стоит того. Покажите, как вы ткёте.','Charles Tennant, from Glasgow. Cloth used to be bleached for months: sour milk, sunshine, whole meadows under linen. My powder does it in a vat in a day. But I need to know your cloth is worth it. Show me how you weave.'],
   fail:['Узел на узле. Такую ткань белить жалко порошка. Ещё раз.','Knot upon knot. It would be a waste of powder to bleach such cloth. Again.'],
   q2:['Ровно, плотно. Годится. £12 000 на чаны и первую бочку порошка, и белильня будет у вас.','Even and tight. That will do. £12,000 for the vats and the first barrel of powder, and the bleachery is yours.'],
   wait:['Порошок едет из Глазго. Приходите, когда прибудет.','The powder is on its way from Glasgow. Come back when it arrives.'],
   spons:['Патент у меня шотландский. Помогите выправить английский, и в этих краях белить так будете только вы.','My patent is Scottish. Help me secure an English one and you alone will bleach like this in these parts.'],
   ready:['Готово. Чаны полны, ткань белеет на глазах. Только не нюхайте раствор.','Done. The vats are full and the cloth whitens before your eyes. Just do not sniff the solution.'],
   done:['Она ваша. Американцы будут просить ещё.','It is yours. The Americans will be asking for more.']}},
 {id:'jacq',who:'leroux',n:['Жаккардовый станок','Jacquard loom'],rumor:280,proto:308,rel:350,spons:0,smug:{cost:12000,ok:0.65,fine:4000,ban:14},fee:{money:15000},demo:{kind:'weave',lose:2},
  eff:['Открывает «Жаккардовый станок»: он ткёт узорную ткань по перфокартам, она на 60% дороже. В Лондоне за узорную ткань платят ещё на 15% больше.','Unlocks the Jacquard loom: it weaves patterned cloth from punched cards, worth 60% more. In London patterned cloth fetches another 15% on top.'],
  need:function(){ var f=false; forCells(function(c){ if(c.type==='bleach')f=true; }); return f; },
  tR:['В Лионе француз Жозеф Мари Жаккард построил станок, который ткёт узоры по картонным картам с дырочками. Но Франция воюет с Англией, и торговать с французами запрещено.','In Lyon a Frenchman, Joseph Marie Jacquard, has built a loom that weaves patterns from cards with holes in them. But France is at war with England and trade with the French is forbidden.'],
  tP:['Говорят, в порты Ла-Манша тайком привозят чертежи и карты Жаккарда. Таможня ловит контрабандистов, но платят им хорошо. Английские мастера пробуют сделать копию, но не скоро.','They say drawings and cards of Jacquard’s loom are being smuggled into the Channel ports. Customs hunt the smugglers, but they are well paid. English craftsmen are trying to make a copy, but it will take time.'],
  tO:['Английские мастера наконец собрали свой жаккардовый станок. Узорные ткани входят в моду в Лондоне.','English craftsmen have finally built their own Jacquard loom. Patterned cloth is coming into fashion in London.'],
  L:{
   q0:['Bonjour. Жан-Батист Леру, ткач из Лиона, теперь эмигрант. Я видел станок Жаккарда своими глазами и знаю людей, которые могут привезти чертежи. Но сначала покажите, что вы умеете ткать: узор не прощает грубых рук.','Bonjour. Jean-Baptiste Leroux, a weaver from Lyon, now an émigré. I have seen Jacquard’s loom with my own eyes and I know people who can bring the drawings over. But first show me you can weave: a pattern does not forgive clumsy hands.'],
   fail:['Non, non. Узор поплыл. Ещё раз, мсье.','Non, non. The pattern slipped. Again, monsieur.'],
   q2:['Хорошо. Есть два пути. Честный: английские мастера делают копию, и я помогу вам с ней. Это £15 000 и долгое ожидание. Или мои друзья с лодкой привезут настоящие чертежи уже сейчас. Но таможня не спит.','Good. There are two ways. The honest one: English craftsmen are making a copy and I will help you with it. That is £15,000 and a long wait. Or my friends with a boat bring the real drawings now. But customs never sleep.'],
   wait:['Английская копия будет готова не скоро. Наберитесь терпения.','The English copy will not be ready soon. Be patient.'],
   smug:['Мои друзья возьмут £12 000 и переправят чертежи ночью. Если таможня их поймает, деньги пропадут, а вам придётся платить штраф.','My friends will take £12,000 and bring the drawings across by night. If customs catch them, the money is lost and you will have to pay a fine.'],
   smugOk:['Лодка пришла! Чертежи и карты у вас. Никому ни слова, откуда они.','The boat has come in! The drawings and cards are yours. Not a word about where they came from.'],
   smugFail:['Плохие новости: таможня перехватила лодку. Деньги пропали, а на вас наложили штраф. Мои друзья попробуют снова, но не раньше чем через две недели.','Bad news: customs seized the boat. The money is gone and you have been fined. My friends will try again, but not for two weeks.'],
   ready:['Английская копия готова. Ничуть не хуже французской.','The English copy is ready. Not a bit worse than the French one.'],
   done:['Станок ваш. Пусть ваши узоры украсят лучшие гостиные Лондона.','The loom is yours. May your patterns grace the finest drawing rooms of London.']}},
 {id:'rail',who:'stephenson',n:['Железная дорога','Railway'],rumor:322,proto:350,rel:378,spons:35000,fee:{money:22000},demo:{kind:'spin',lose:1},
  eff:['Перевозка во все города вдвое быстрее и вдвое дешевле.','Freight to every city is twice as fast and half the price.'],
  need:function(){ return !!(S.mk&&S.mk.ag&&S.mk.ag.liv); },
  tR:['На севере говорят о Джордже Стефенсоне: сын шахтёра, читать научился только в восемнадцать, а теперь строит паровоз, который тащит вагоны по железным рельсам.','In the north they talk of George Stephenson: a miner’s son who learned to read only at eighteen and now builds a locomotive that pulls wagons along iron rails.'],
  tP:['Между Стоктоном и Дарлингтоном пошёл первый паровоз Стефенсона. Теперь купцы Ливерпуля и Манчестера хотят свою дорогу и ищут пайщиков.','Stephenson’s first locomotive is running between Stockton and Darlington. Now the merchants of Liverpool and Manchester want a line of their own and are looking for shareholders.'],
  tO:['Дорога Ливерпуль — Манчестер открыта: поезда идут быстрее любой баржи. Глазго и вся Британия теперь рядом.','The Liverpool and Manchester line is open: trains run faster than any barge. Glasgow and all of Britain are now within reach.'],
  L:{
   q0:['Джордж Стефенсон. Не смотрите на мой выговор, я с угольных шахт Ньюкасла. Я строю дорогу, по которой ваша ткань доедет до Ливерпуля за часы, а не за дни. Но мне нужны люди, которые сами работают руками. Покажите, как вы прядёте.','George Stephenson. Never mind my accent, I come from the Newcastle coal pits. I am building a road on which your cloth will reach Liverpool in hours, not days. But I need people who work with their own hands. Show me how you spin.'],
   fail:['Сбилось. На шахте за такое сразу ругали. Ещё раз.','You slipped. Down the pit they would shout at you for that. Again.'],
   q2:['Годится. Пай в компании дороги стоит £22 000. Деньги пойдут на рельсы и паровозы, а вы получите дорогу для своих грузов.','That will do. A share in the railway company costs £22,000. The money goes on rails and engines, and you get a line for your goods.'],
   wait:['Рельсы кладём от Ливерпуля. Приходите, когда пустим первый поезд.','We are laying the rails from Liverpool. Come back when the first train runs.'],
   spons:['Если вложитесь сверх пая, ваши вагоны пойдут первыми, раньше всех конкурентов.','If you invest beyond your share, your wagons will run first, ahead of every rival.'],
   ready:['Поезд пошёл! «Ракета» тянет состав быстрее лошади. Ваши грузы теперь едут вдвое быстрее и дешевле.','The train is running! The Rocket pulls the wagons faster than a horse. Your goods now travel twice as fast and at half the cost.'],
   done:['Дорога открыта для всех, кто работает. Глазго, Лондон, вся страна рядом.','The line is open to all who work. Glasgow, London, the whole country is within reach.']}}
];
var INVBY={}; INV.forEach(function(v){ INVBY[v.id]=v; });
var VISPOS={x:32*T+8,y:12*T+12};
function invS(id){ if(!S.inv)S.inv={}; return S.inv[id]||(S.inv[id]={q:0,sp:0,sg:0,dm:0}); }
function invOwnedHtml(){
  var h='', n=0; INV.forEach(function(v){ if(!invHas(v.id))return; n++; h+='<div class="invr"><b>'+L2(v.n)+'<br><small class="dim">'+L2(v.eff)+'</small></b><span class="mono">'+T2('работает','active')+'</span></div>'; });
  if(!n)return ''; return '<section class="card"><h3>'+T2('Изобретения','Inventions')+'</h3>'+h+'<p class="dim">'+T2('Изобретения действуют сами, ставить их никуда не нужно.','Inventions work on their own; there is nothing to install.')+'</p></section>'; }
function invHas(id){ return !!(S.inv&&S.inv[id]&&S.inv[id].q>=4); }
function invStage(v){ return S.day<v.rumor?0:S.day<v.proto?1:S.day<v.rel?2:3; }
function invWheels(){ var n=0; forCells(function(c){ if(c.type==='wheel')n++; }); return n; }
function invVisitor(){
  if(!S.houseDone)return null;
  for(var i=0;i<INV.length;i++){ var v=INV[i], s=invS(v.id); if(s.q>=4)continue; if(invStage(v)>=1&&v.need())return v; }
  return null;
}
function invReady(v){ var s=invS(v.id), st=invStage(v); return s.q>=3&&(st>=3||(s.sp&&st>=2)); }
function invReadyDay(v){ var s=invS(v.id); return s.sp?v.proto:v.rel; }
function invRivCount(){ var n=0; INV.forEach(function(v){ var s=invS(v.id); if(S.day>=v.rel+(s.sp?INVK.pat:0))n++; }); return n; }
function invRivMul(){ return 1+Math.min(INVK.rivMax,invRivCount()*INVK.rivBoost); }
/* ----- calendar announcements ----- */
function invDay(){
  var c=calS(); if(!c.newRum)c.newRum=[];
  INV.forEach(function(v){
    var s=invS(v.id), st=invStage(v); if(st<=s.sg)return; s.sg=st;
    var t=st===1?v.tR:st===2?v.tP:v.tO; c.rum.push({d:S.day,t:t}); c.newRum.push(t); c.sig=1;
    if(st===3&&s.q>=3)note(T2('Ждёт вас: '+L2(v.n)+' готов. Загляните на площадь.','Waiting for you: the '+L2(v.n).toLowerCase()+' is ready. Look in on the square.'));
    else note('☞ '+L2(t));
  });
}
CALTODO.push(function(){
  var v=invVisitor(); if(!v)return null; var s=invS(v.id), nm=L2(VIS[v.who].n);
  if(s.q<2)return [nm+T2(' на площади: показать работу',' on the square: show your work'),T2('сюжет','story')];
  if(s.q===2)return [nm+T2(' ждёт '+fmt(v.fee.money)+(v.fee.yarn?' и '+v.fee.yarn+' пряжи':' и '+v.fee.wheels+' колеса'),' waits for '+fmt(v.fee.money)+(v.fee.yarn?' and '+v.fee.yarn+' yarn':' and '+v.fee.wheels+' wheels')),T2('сюжет','story')];
  return invReady(v)?[nm+T2(': забрать изобретение',': collect the invention'),T2('сюжет','story')]:[nm+T2(': изобретение будет к дню ',': invention ready by day ')+(invReadyDay(v)+1),T2('сюжет','story')];
});
/* ----- visitor on the square ----- */
function drawVisitors(dr){
  var v=invVisitor(); if(!v)return; APS['n_'+v.who]=VIS[v.who].ap;
  dr.push({y:VISPOS.y,f:function(){ drawChar('n_'+v.who,0,0,VISPOS.x,VISPOS.y); }});
}
var INVMSG='', INVMOOD='calm';
function invTalk(){ var v=invVisitor(); if(!v)return; var s=invS(v.id); INVMSG=s.q===0?L2(v.L.q0):s.q===1?L2(v.L.q0):s.q===2?L2(v.L.q2):invReady(v)?L2(v.L.ready):L2(v.L.wait); INVMOOD='calm'; if(s.q===0){ s.q=1; } openDlg('invtalk'); }
function invWhyPay(v){ var f=v.fee; if(S.money<f.money)return T2('Нужно ','Need ')+fmt(f.money); if(f.yarn&&S.stock.yarn<f.yarn)return T2('Нужно пряжи: ','Need yarn: ')+f.yarn; if(f.wheels&&invWheels()<f.wheels)return T2('Нужно колёс на фабрике: ','Need wheels at the mill: ')+f.wheels; return ''; }
function dInvTalk(){
  var v=invVisitor(); if(!v)return '<div class="dhead"><h2>…</h2><button class="btn" data-act="close">'+T2('Закрыть','Close')+'</button></div>';
  var s=invS(v.id), st=invStage(v), h='', b='';
  if(s.q<2)b+='<button class="btn pri" data-act="invgo" data-a="demo">'+T2('Показать работу','Show my work')+(v.demo.kind==='weave'?T2(' (ткачество)',' (weaving)'):T2(' (прядение)',' (spinning)'))+'</button>';
  if(s.q===2)b+='<button class="btn pri" data-act="invgo" data-a="pay" data-dis="invpay">'+T2('Отдать ','Hand over ')+fmt(v.fee.money)+(v.fee.yarn?T2(' и '+v.fee.yarn+' пряжи',' and '+v.fee.yarn+' yarn'):'')+(v.fee.wheels?T2(' (нужно колёс: '+v.fee.wheels+')',' (wheels needed: '+v.fee.wheels+')'):'')+'</button>';
  if(v.smug&&st>=2&&s.q===2&&!(s.sban>S.day))b+='<button class="btn" data-act="invgo" data-a="smug" data-dis="invsmug">'+T2('Контрабанда: ','Smuggling: ')+fmt(v.smug.cost)+T2(' (риск)',' (risky)')+'</button>';
  if(v.spons&&st===2&&!s.sp&&s.q<4)b+='<button class="btn" data-act="invgo" data-a="spons" data-dis="invspons">'+T2('Поддержать мастерскую: ','Back the workshop: ')+fmt(v.spons)+'</button>';
  if(s.q===3&&invReady(v))b+='<button class="btn pri" data-act="invgo" data-a="claim">'+T2('Забрать: ','Collect: ')+L2(v.n)+'</button>';
  var why=s.q===2?invWhyPay(v):'';
  h='<div class="npcrow npcdlg">'+portrait(v.who,INVMOOD,'portrait')+'<div class="npcmain"><div class="dhead"><h2>'+L2(VIS[v.who].n)+' <small class="dim">· '+L2(VIS[v.who].r)+'</small></h2><button class="btn" data-act="close">'+T2('Закрыть','Close')+'</button></div>'+
   '<p class="relrow"><b>'+L2(v.n)+'</b><span class="dim"> · '+(st===0?'':st===1?T2('слух','rumor'):st===2?T2('прототип','prototype'):T2('вышло','released'))+'</span></p>'+
   '<div class="speech">«'+INVMSG+'»</div>'+(why?'<p class="dim">'+why+'</p>':'')+'<div class="row" style="margin:8px 0 6px">'+b+'</div>'+
   (v.smug&&s.sban>S.day&&s.q<4?'<p class="dim">'+T2('Друзья Леру попробуют снова с дня ','Leroux’s friends will try again from day ')+(s.sban+1)+'.</p>':'')+
   (v.smug&&st>=2&&s.q===2&&!(s.sban>S.day)?'<p class="dim">'+T2('Контрабанда: изобретение сразу, но с шансом ','Smuggling: the invention at once, but there is a ')+Math.round((1-v.smug.ok)*100)+T2('% таможня перехватит груз: деньги пропадут и будет штраф ','% chance customs seize it: the money is lost and there is a fine of ')+fmt(v.smug.fine)+'.</p>':'')+
   (v.spons&&st===2&&!s.sp?'<p class="dim">'+T2('Поддержка: изобретение у вас раньше и с патентом, Грейвс получит его на '+INVK.pat+' дней позже.','Backing: you get the invention earlier and patented; Graves gets it '+INVK.pat+' days later.')+'</p>':'')+
   (s.q===3&&!invReady(v)?'<p class="dim">'+T2('Будет готово к дню ','Ready by day ')+(invReadyDay(v)+1)+'.</p>':'')+'</div></div>';
  return h;
}
/* ----- the demonstration (a real mini-game, nothing is consumed) ----- */
function invDemo(){
  var v=invVisitor(); if(!v||MODE==='mini')return; var snap=JSON.stringify({w:S.wool,st:S.stock,en:S.en,sk:S.sk,ds:S.ds,lf:[S.stat.lifeY,S.stat.lifeC]});
  S.wool=Math.max(S.wool,20); S.stock.yarn=v.demo.kind==='weave'?20:0; S.stock.cloth=0; S.en=Math.max(S.en,30);
  closeDlg(); if(v.demo.kind==='weave')startWeave(); else startSpin();
  if(M){ M.demo={snap:snap,id:v.id}; } else invRestore(snap);
}
function invRestore(snap){ var o=JSON.parse(snap); S.wool=o.w; S.stock=o.st; S.en=o.en; S.sk=o.sk; S.ds=o.ds; S.stat.lifeY=o.lf[0]; S.stat.lifeC=o.lf[1]; }
function invDemoEnd(m){
  var d=m.demo, v=INVBY[d.id], ok=m.over&&m.hits>=m.rounds-v.demo.lose&&((m.type==='weave'?m.idx:m.beat)>=m.rounds);
  invRestore(d.snap); var s=invS(v.id);
  if(ok){ s.q=Math.max(s.q,2); INVMSG=L2(v.L.q2); INVMOOD='happy'; } else { INVMSG=L2(v.L.fail); INVMOOD='calm'; }
  return true;
}
function invAfterDemo(){ setTimeout(function(){ if(!DLG&&invVisitor()&&MODE==='walk')openDlg('invtalk'); },0); }
function invAct(a){
  var v=invVisitor(); if(!v)return; var s=invS(v.id);
  if(a==='demo'){ invDemo(); return; }
  if(a==='pay'){ if(invWhyPay(v))return; S.money-=v.fee.money; if(v.fee.yarn)S.stock.yarn-=v.fee.yarn; s.q=3; INVMSG=L2(v.L.wait); INVMOOD='happy'; note(T2('Отдано '+fmt(v.fee.money)+' '+L2(VIS[v.who].n)+'.','Paid '+fmt(v.fee.money)+' to '+L2(VIS[v.who].n)+'.')); }
  if(a==='spons'){ if(invStage(v)!==2||s.sp||S.money<v.spons)return; S.money-=v.spons; s.sp=1; INVMSG=T2('Спасибо, что поверили в меня. Теперь дело пойдёт быстрее. Заходите за изобретением.','Thank you for believing in me. Things will move faster now. Come for the invention.'); INVMOOD='happy'; note(T2('Вы поддержали мастерскую: '+L2(v.n)+' будет у вас раньше, с патентом.','You backed the workshop: the '+L2(v.n).toLowerCase()+' will be yours earlier, patented.')); }
  if(a==='smug'){ var sm=v.smug; if(!sm||s.q!==2||s.sban>S.day||S.money<sm.cost)return; S.money-=sm.cost;
    if(Math.random()<sm.ok){ s.q=4; s.smug=1; INVMSG=L2(v.L.smugOk); INVMOOD='happy'; note('★ '+T2('Получено изобретение: ','Invention acquired: ')+L2(v.n)+'. '+L2(v.eff)); }
    else { S.money-=sm.fine; s.sban=S.day+sm.ban; INVMSG=L2(v.L.smugFail); INVMOOD='calm'; note(T2('Таможня перехватила контрабанду: потеряно '+fmt(sm.cost)+', штраф '+fmt(sm.fine)+'.','Customs seized the smuggled goods: '+fmt(sm.cost)+' lost and a fine of '+fmt(sm.fine)+'.')); } }
  if(a==='claim'){ if(!invReady(v))return; s.q=4; note('★ '+T2('Получено изобретение: ','Invention acquired: ')+L2(v.n)+'. '+L2(v.eff)+' '+T2('Оно действует само, смотрите в инвентаре (Tab).','It works on its own; see the inventory (Tab).')); say(T2('Получено: ','Acquired: ')+L2(v.n)); closeDlg(); save(); return; }
  save(); renderDlg();
}
function invDisabled(n,b){ var v=invVisitor(); if(!v)return true; if(n==='invpay')return !!invWhyPay(v); if(n==='invspons')return S.money<v.spons; if(n==='invsmug')return !v.smug||S.money<v.smug.cost; return false; }
