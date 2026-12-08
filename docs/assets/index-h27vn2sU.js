(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={"绘马已挂上，仅在此标签页保留。":[`Your ema is hung and will stay in this tab only.`,`소원지를 걸었습니다. 이 탭에서만 보관됩니다.`,`繪馬已掛上，只保留在此分頁。`],"绘马已挂上，仅在当前页面保留。":[`Your ema is hung and will stay while this page is open.`,`소원지를 걸었습니다. 이 페이지가 열려 있는 동안만 남습니다.`,`繪馬已掛上，只保留在目前的頁面。`],此处有光:[`Kokoni Akari`,`Kokoni Akari`,`此處有光`],"此处有光 · 1.0":[`Kokoni Akari · 1.0`,`Kokoni Akari · 1.0`,`此處有光 · 1.0`],此处有光园区:[`Kokoni Akari grounds`,`Kokoni Akari 정원`,`此處有光園區`],"此处有光是一座可漫步、参拜与追思的线上园子。":[`Kokoni Akari is an online garden for walking, prayer, and remembrance.`,`Kokoni Akari는 산책하고 기도하며 그리운 이를 기억하는 온라인 정원입니다.`,`此處有光是一座可漫步、參拜與追思的線上園子。`],园区控件:[`Garden controls`,`정원 조작 메뉴`,`園區控制`],语言:[`Language`,`언어`,`語言`],"鼠标拖拽转视角 · 点地行走":[`Drag to look · Click the ground to walk`,`드래그로 둘러보기 · 바닥을 클릭해 이동`,`拖曳轉動視角 · 點地面行走`],"单指转向 · 双指缩放 · 点地行走":[`Swipe to look · Pinch to zoom · Tap to walk`,`한 손가락으로 둘러보기 · 두 손가락으로 확대·축소 · 탭하여 이동`,`單指轉動視角 · 雙指縮放 · 輕點地面行走`],外接键盘:[`External keyboard`,`외장 키보드`,`外接鍵盤`],"行走 ·":[`to walk ·`,`이동 ·`,`行走 ·`],互动:[`to interact`,`상호작용`,`互動`],实走:[`Explore`,`산책`,`漫步`],总览:[`Overview`,`전체 보기`,`總覽`],查看机位:[`Choose a viewpoint`,`시점 선택`,`選擇視角`],园区机位:[`Garden viewpoints`,`정원 시점`,`園區視角`],"纪念记录没有保存期限，存于此浏览器。换设备或清除数据前，请导出备份。":[`Memorial records have no time limit and stay in this browser. Export a backup before switching devices or clearing data.`,`추모 기록에는 보관 기한이 없으며 이 브라우저에 저장됩니다. 기기를 바꾸거나 데이터를 지우기 전에 내보내 보관하세요.`,`紀念紀錄沒有保存期限，儲存在此瀏覽器。更換裝置或清除資料前，請匯出備份。`],设置:[`Settings`,`설정`,`設定`],纪念记录备份与恢复:[`Memorial backup and restore`,`추모 기록 백업 및 복원`,`紀念記錄備份與還原`],导入纪念记录:[`Restore memorial records`,`추모 기록 가져오기`,`匯入紀念記錄`],"未能恢复纪念记录，请检查备份文件或浏览器的存储设置。":[`Could not restore memorial records. Check the backup file or browser storage settings.`,`복원하지 못했습니다. 백업 파일이나 브라우저 저장 설정을 확인해 주세요.`,`無法還原紀念記錄，請檢查備份檔案或瀏覽器的儲存設定。`],收信人的名字:[`Recipient’s name`,`받는 분의 이름`,`收信人的名字`],"想说的一句话（可留空）":[`A few words (optional)`,`전하고 싶은 한마디 (선택)`,`想說的一句話（可留空）`],写下一句愿望:[`Write a wish`,`소원을 한마디 적어 주세요`,`寫下一句願望`],焚送:[`Send with the flame`,`소지 올리기`,`焚送`],把信轻轻放进炉里:[`Place the letter gently in the brazier`,`편지를 화로에 조심히 넣습니다`,`把信輕輕放進爐裡`],纸信在火里慢慢卷起:[`The letter curls slowly in the flame`,`편지가 불꽃 속에서 서서히 말립니다`,`紙信在火裡慢慢捲起`],把心意送给想念的人:[`Send your thoughts to someone you miss`,`그리운 분께 마음을 전합니다`,`把心意送給想念的人`],愿望随火送达:[`Send your wish with the flame`,`불꽃에 소원을 담아 보냅니다`,`願望隨火送達`],导出纪念记录:[`Export memorial records`,`추모 기록 내보내기`,`匯出紀念紀錄`],附近动作:[`Nearby actions`,`주변에서 할 수 있는 동작`,`附近操作`],切换到总览:[`Switch to overview`,`전체 보기로 전환`,`切換至總覽`],切换到实走:[`Return to exploring`,`산책으로 돌아가기`,`切換至漫步`],选择总览机位:[`Choose an overview viewpoint`,`전체 보기 시점 선택`,`選擇總覽視角`],殿内贴图加载失败:[`Could not load the hall finishes`,`전각 내부 마감 자료를 불러올 수 없습니다`,`無法載入殿內材質`],主尊模型加载失败:[`Could not load the Buddha statue`,`본존불을 불러올 수 없습니다`,`無法載入主尊佛像`],声音设置:[`Audio settings`,`소리 설정`,`聲音設定`],音乐:[`Music`,`음악`,`音樂`],声音:[`Sound`,`소리`,`聲音`],开:[`On`,`켜짐`,`開啟`],关:[`Off`,`꺼짐`,`關閉`],暂停:[`Paused`,`일시 정지`,`暫停`],昼夜:[`Day and night`,`낮과 밤`,`晝夜`],跟随本地时间:[`Local time`,`현지 시각에 맞춤`,`依當地時間`],白天:[`Day`,`낮`,`白天`],黄昏:[`Dusk`,`해질녘`,`黃昏`],夜晚:[`Night`,`밤`,`夜晚`],南入口:[`South entrance`,`남쪽 입구`,`南入口`],园区步道:[`Garden path`,`정원 산책로`,`園區步道`],山门:[`Temple gate`,`산문`,`山門`],广场·钟炉:[`Courtyard · Bell and censer`,`마당 · 종과 향로`,`廣場・鐘與香爐`],大香炉近景:[`Censer close-up`,`대형 향로 가까이 보기`,`大香爐近景`],大雄宝殿:[`Great Buddha Hall`,`대웅보전`,`大雄寶殿`],殿内正面礼拜:[`Hall interior · Front worship view`,`법당 안 · 정면 예불 시점`,`殿內正面禮拜`],殿内侧面:[`Hall interior · Side`,`전각 내부 · 측면`,`殿內側面`],主尊近景:[`Buddha close-up`,`본존불 가까이 보기`,`主尊近景`],殿前庭:[`Hall forecourt`,`전각 앞마당`,`殿前庭`],大殿台阶:[`Hall steps`,`전각 돌계단`,`大殿石階`],殿前平台:[`Hall landing`,`전각 앞 단`,`殿前平台`],北桥:[`North bridge`,`북쪽 다리`,`北橋`],纪念园:[`Memorial garden`,`추모 정원`,`紀念園`],"纪念园 · 碑位":[`Memorial garden · Stones`,`추모 정원 · 추모비`,`紀念園・碑位`],"纪念园 · 纸礼":[`Memorial garden · Paper offering`,`추모 정원 · 소지`,`紀念園・紙禮`],碑位地块:[`Memorial stones`,`추모비 구역`,`紀念碑區`],灯区:[`Memorial lamps`,`추모등 구역`,`紀念燈區`],纸礼点:[`Paper offering area`,`소지를 올리는 곳`,`紙禮區`],常灯:[`Everlasting Light`,`상등`,`常燈`],听水亭:[`Listening Pavilion`,`청수정`,`聽水亭`],听水亭·水边:[`Listening Pavilion · Waterside`,`청수정 · 물가`,`聽水亭・水岸`],听水亭·正面:[`Listening Pavilion · Front`,`청수정 · 정면`,`聽水亭・正面`],听水亭·池面:[`Listening Pavilion · Pond`,`청수정 · 연못`,`聽水亭・池畔`],望星台:[`Stargazing terrace`,`별을 보는 누대`,`望星台`],河边小径:[`Riverside path`,`강변 오솔길`,`河岸小徑`],宠物纪念角:[`Pet memorial`,`반려동물 추모 정원`,`寵物紀念角`],东北绿地:[`Northeast lawn`,`북동쪽 잔디밭`,`東北草地`],西南预留:[`Southwest grounds`,`남서쪽 공터`,`西南預留區`],"三礼拜（可选）":[`Three Prostrations`,`삼배`,`三禮拜（可選）`],正在行三拜:[`Offering three prostrations`,`삼배하는 중`,`正在行三拜`],三拜完成:[`Three prostrations complete`,`삼배를 마쳤습니다`,`三拜完成`],"静静停留（跳过参拜）":[`Stay quietly (skip the ritual)`,`참배 대신 조용히 머물기`,`靜靜停留（略過參拜）`],"这是日本神社的礼法。也可以按自己的方式静静停留。":[`This is a Japanese shrine custom. You may simply stay here quietly.`,`일본 신사의 예법입니다. 각자의 방식으로 조용히 머물러도 좋습니다.`,`這是日本神社的禮法。也可以按自己的方式靜靜停留。`],"在这里静静停一会儿，也可以。":[`You are welcome to stay here quietly.`,`잠시 마음을 가라앉히고 쉬어 가세요.`,`在這裡靜靜停一會兒，也可以。`],源自中国与日本传统的占卜小游戏:[`A small divination game from Chinese and Japanese traditions`,`중국과 일본에서 전해 온 작은 점괘 놀이`,`源自中國與日本傳統的占卜小遊戲`],"写下心意，再把信交给火。":[`Write a few words, then entrust the letter to the flame.`,`마음을 적은 뒤 불에 태워 하늘로 편지를 보내는 소지입니다.`,`寫下心意，再把信交給火。`],神社区:[`Shrine grounds`,`신사 경내`,`神社區`],神社:[`Shrine`,`신사`,`神社`],全园总览:[`Garden overview`,`정원 전체 보기`,`全園總覽`],"基线 · 正面":[`Baseline · Front`,`기준 · 정면`,`基準・正面`],"基线 · 侧面":[`Baseline · Side`,`기준 · 측면`,`基準・側面`],"基线 · 俯视":[`Baseline · Overhead`,`기준 · 내려다보기`,`基準・俯視`],"基线 · 人视":[`Baseline · Eye level`,`기준 · 눈높이`,`基準・人眼高度`],"神社 · 鸟居正面":[`Shrine · Torii front`,`신사 · 도리이 정면`,`神社・鳥居正面`],"神社 · 入口望鸟居":[`Shrine · Entrance view`,`신사 · 입구에서 본 도리이`,`神社・入口望鳥居`],"神社 · 区域俯视":[`Shrine · Precinct`,`신사 · 경내 내려다보기`,`神社・區域俯視`],"神社 · 全园俯视":[`Shrine · Garden`,`신사 · 정원 내려다보기`,`神社・全園俯視`],展开参拜动作:[`Show worship actions`,`참배 메뉴 열기`,`展開參拜選單`],收起参拜动作:[`Hide worship actions`,`참배 메뉴 닫기`,`收合參拜選單`],正走向参拜处:[`Heading to the worship area`,`참배 장소로 이동 중`,`正前往參拜處`],请先走到参拜处附近:[`Move closer to the worship area`,`참배 장소에 가까이 가 주세요`,`請先走近參拜處`],广场上香:[`Offer incense in the courtyard`,`마당에서 향 올리기`,`在廣場上香`],上香:[`Offer incense`,`향 올리기`,`上香`],"上香完成 · 香烟已升起":[`Incense offered`,`향을 올렸습니다`,`上香完成・香煙已升起`],合掌:[`Join palms`,`합장`,`合掌`],正在合掌:[`Joining palms`,`합장하는 중`,`正在合掌`],合掌完成:[`Palms joined`,`합장을 마쳤습니다`,`合掌完成`],礼拜:[`Bow in worship`,`예불`,`禮拜`],正在礼拜:[`Bowing`,`예불하는 중`,`正在禮拜`],礼拜完成:[`Bow complete`,`예불을 마쳤습니다`,`禮拜完成`],合掌一礼:[`Palms together and bow once`,`합장하고 한 번 절하기`,`合掌一禮`],领一束线香:[`Take a bundle of incense`,`향 한 묶음 들기`,`領一束線香`],在烛台点燃整束:[`Light the bundle at the candle`,`촛불로 향에 불 붙이기`,`在燭台點燃整束`],用手扇熄明火:[`Fan out the flame by hand`,`손으로 부쳐 불꽃 끄기`,`用手搧熄明火`],垂直插入香炉中央:[`Place it upright in the center`,`향로 한가운데 세우기`,`垂直插入香爐中央`],轻拨香烟拂身:[`Waft the smoke gently toward yourself`,`향 연기를 몸 쪽으로 가볍게 부치기`,`輕撥香煙拂身`],"请用手扇熄明火，不要用口吹。中式三支香可象征戒、定、慧，也可敬奉佛、法、僧三宝。":[`Fan the flame out by hand. In the Chinese tradition, three sticks may represent ethics, meditation and wisdom, or the Three Jewels.`,`불꽃은 입으로 불지 않고 손으로 부쳐 끕니다. 중국의 향 세 자루는 계·정·혜 또는 불·법·승 삼보를 뜻합니다.`,`請用手搧熄明火，別用嘴吹。中式三炷香可象徵戒、定、慧，也可敬奉佛、法、僧三寶。`],为想念的人点一盏灯:[`Light a lamp for someone you miss`,`그리운 이를 위해 등불 켜기`,`為想念的人點一盞燈`],写下名字或一句想说的话:[`Write a name or a few words`,`이름이나 전하고 싶은 한마디를 적어 주세요`,`寫下名字或一句想說的話`],"一盏灯，重在心意。":[`One lamp, offered with care.`,`등불 하나에 마음을 담아 보세요.`,`一盞燈，重在心意。`],点亮纪念灯:[`Light the memorial lamp`,`추모의 등불 켜기`,`點亮紀念燈`],这里是给宠物的纪念之地:[`A place to remember our pets`,`반려동물을 기억하는 곳`,`這裡是給寵物的紀念之地`],"点灯 · 西座":[`Light a lamp · West`,`등 밝히기 · 서쪽`,`點燈・西座`],"点灯 · 东座":[`Light a lamp · East`,`등 밝히기 · 동쪽`,`點燈・東座`],"点灯完成 · 已亮 {n} / 2 盏":[`Lamps lit · {n} of 2`,`등을 밝혔습니다 · {n} / 2`,`點燈完成・已點亮 {n} / 2 盞`],"已点亮 {n} 盏":[`{n} lamps lit`,`밝힌 등 {n}개`,`已點亮 {n} 盞`],掷杯:[`Cast the divination blocks`,`나무패 점괘 놀이`,`擲筊`],正在掷杯:[`Casting the blocks`,`점괘 나무패를 던지는 중`,`正在擲筊`],"圣杯 · 一正一反，允准":[`One flat side up · Yes in this ritual`,`한쪽만 평평한 면 · 허락을 뜻합니다`,`聖筊・一正一反，允准`],"笑杯 · 双平面朝上，神明笑而不答，可再掷":[`Both flat sides up · No answer; try again`,`둘 다 평평한 면 · 답이 없으니 다시 던져 보세요`,`笑筊・兩面平面朝上，未得回覆，可再擲`],"阴杯 · 双凸面朝上，未允":[`Both rounded sides up · No in this ritual`,`둘 다 둥근 면 · 허락하지 않음을 뜻합니다`,`陰筊・兩面凸面朝上，未允`],殿前许愿:[`Make a wish`,`전각 앞에서 소원 빌기`,`殿前許願`],殿前愿架:[`Wish plaque rack`,`전각 앞 소원패 걸이`,`殿前願架`],写一句心愿:[`Write a short wish`,`소원을 한 줄 적어 주세요`,`寫一句心願`],写在这一次来访的愿签上:[`Add this wish to a plaque for this visit`,`이번 방문의 소원패에 적어 주세요`,`寫在這次來訪的願牌上`],请写下一句心愿:[`Please write a short wish`,`소원을 한 줄 적어 주세요`,`請寫一句心願`],挂上愿签:[`Hang the wish plaque`,`소원패 걸기`,`掛上願牌`],本次来访的愿签:[`Wishes from this visit`,`이번 방문의 소원패`,`這次來訪的願牌`],"许愿完成 · 愿签已挂在殿前愿架上":[`Your wish plaque is hanging outside the hall`,`전각 앞 걸이에 소원패를 걸었습니다`,`許願完成・願牌已掛上殿前願架`],"愿架 · {n} 签":[`Wish rack · {n} plaques`,`소원패 걸이 · {n}개`,`願架・{n} 面`],关闭:[`Close`,`닫기`,`關閉`],银纸追思:[`Offer silver paper in remembrance`,`은빛 소지 올리기 (추모)`,`銀紙追思`],金纸祈福:[`Offer gold paper with a wish`,`금빛 소지 올리기 (기원)`,`金紙祈福`],"已献金纸，愿心意随火送出":[`Your wish was entrusted to the flame`,`마음을 불에 맡겼습니다`,`已獻金紙，願心意隨火送出`],"参拜前可先手水。参道正中是神明的通道，请靠边走。":[`You may rinse before visiting the shrine. Please keep to the side of the path.`,`참배 전 손을 씻어도 좋습니다. 참배길 가장자리로 걸어 주세요.`,`參拜前可先手水。參道正中是神明的通道，請靠邊走。`],"手水六步：洗左手 → 洗右手 → 掌心漱口 → 再洗左手 → 立勺洗柄 → 放回勺子":[`Rinse left hand, right hand, mouth from the palm, left hand again, then tip the ladle to rinse its handle and return it.`,`왼손, 오른손, 손에 받은 물로 입, 다시 왼손을 헹군 뒤 국자를 세워 손잡이를 씻고 제자리에 둡니다.`,`手水六步：洗左手 → 洗右手 → 掌心漱口 → 再洗左手 → 立勺洗柄 → 放回勺子`],纳赛钱:[`Offer a coin`,`동전 놓기`,`納賽錢`],献纸礼:[`Make a paper offering`,`종이 공양 올리기`,`獻紙禮`],愿安息:[`Rest peacefully`,`평안히 잠들기를`,`願安息`],一路走好:[`Farewell, gently`,`부디 편히 가기를`,`一路好走`],永远想念你:[`I will always miss you`,`늘 네가 그리울 거야`,`永遠想念你`],愿你安宁:[`May you be at peace`,`평안하기를`,`願你安寧`],常在心间:[`Always in my heart`,`언제나 마음속에`,`常在心間`],想念如初:[`I miss you just as I always did`,`처음처럼 여전히 그리워`,`想念如初`],"谢谢你把平常的日子过成了礼物。":[`Thank you for making ordinary days a gift.`,`평범한 날들을 선물로 만들어 줘서 고마워.`,`謝謝你把平凡的日子變成了禮物。`],"愿你有一片永远晒得到太阳的地方。":[`May you always have a sunny spot.`,`햇볕이 늘 드는 자리가 있기를.`,`願你永遠有一處曬得到太陽的地方。`],"你的小脚印，还在我心里。":[`Your little pawprints are still in my heart.`,`네 작은 발자국이 아직 내 마음에 남아 있어.`,`你的小腳印還留在我心裡。`],"草香、微风和自由，都留给你。":[`The scent of grass, a breeze, and all the freedom are yours.`,`풀 내음과 산들바람과 자유를 네게 남겨 둘게.`,`青草香、微風和自由，都留給你。`],"愿那边的每一条小路都走得轻松。":[`May every little path there be easy to walk.`,`그곳의 작은 길마다 걸음이 가볍기를.`,`願你在那裡每條小路都走得輕鬆。`],"那声轻轻的呼噜，我一直记得。":[`I still remember that soft purr.`,`그 조용한 골골 소리를 아직도 기억해.`,`我一直記得那聲輕輕的呼嚕。`],"一起慢慢走过的日子，我会好好收着。":[`I will treasure the days we walked slowly together.`,`함께 천천히 걸었던 날들을 소중히 간직할게.`,`一起慢慢走過的日子，我會好好珍藏。`],"小小的一生，给了我很大的爱。":[`In your little life you gave me so much love.`,`작은 생으로 내게 큰 사랑을 주었어.`,`小小的一生，給了我好多好多的愛。`],整備中:[`Under preparation`,`정비 중`,`整備中`],敬请期待:[`Please visit again soon`,`다음 방문을 기다릴게요`,`敬請期待`],参拜:[`Pay respects`,`참배`,`參拜`],摇铃:[`Ring the bell`,`방울 울리기`,`搖鈴`],投赛钱:[`Offer a coin`,`봉납함에 동전 넣기`,`奉納賽錢`],二礼二拍手一礼:[`Two bows, two claps, one bow`,`두 번 절하고 두 번 박수 친 뒤 한 번 절하기`,`二禮二拍手一禮`],舀水:[`Scoop water`,`물 뜨기`,`舀水`],"请静静默念。":[`Hold your wish in silence.`,`조용히 마음속으로 소원을 빌어 주세요.`,`請靜靜默念。`],参拜完成:[`Visit complete`,`참배를 마쳤습니다`,`參拜完成`],初詣:[`New Year shrine visit`,`새해 첫 신사 참배`,`初詣`],"西侧 · 沿暖灯去神社":[`Follow the lanterns west to the shrine`,`서쪽 등불을 따라 신사로`,`往西沿暖燈前往神社`],沿石板路去社殿:[`Follow the stone path to the shrine`,`돌길을 따라 신사 본전으로`,`沿石板路前往社殿`],"虚构园区 · 初詣体验":[`A New Year visit in a fictional garden`,`가상의 정원에서 새해 참배 체험`,`虛構園區・初詣體驗`],挂绘马:[`Hang an ema`,`소원지 걸기`,`掛繪馬`],保存御朱印:[`Save goshuin`,`방문 기념 카드 저장`,`儲存御朱印`],绘马已挂上:[`Ema hung`,`소원패를 걸었습니다`,`已掛上繪馬`],"为谁留这份参拜纪念？":[`Who is this visit memento for?`,`누구에게 이 방문의 기념을 남길까요?`,`為誰留這份參拜紀念？`],"这张祝福卡送给谁？":[`Who is this blessing for?`,`누구에게 이 축복을 전할까요?`,`這張祝福卡要送給誰？`],自己:[`Self`,`나`,`自己`],家人:[`Family`,`가족`,`家人`],朋友:[`Friend`,`친구`,`朋友`],"本次绘马无法保存到浏览器。":[`This ema could not be saved in your browser.`,`브라우저에 소원패를 저장하지 못했습니다.`,`這次的繪馬無法儲存至瀏覽器。`],选一份心愿:[`Choose a wish`,`소원 하나 고르기`,`選一個心願`],保存图片:[`Save image`,`이미지 저장`,`儲存圖片`],"图片生成失败，请重试。":[`Could not create the image. Try again.`,`이미지를 만들지 못했습니다. 다시 시도해 주세요.`,`無法產生圖片，請再試一次。`],"初詣纪念 · 虚构场景":[`New Year visit · Fictional garden`,`새해 참배 기념 · 가상의 정원`,`初詣紀念・虛構場景`],健康:[`Health`,`건강`,`健康`],平安:[`Peace`,`평안`,`平安`],学业:[`Studies`,`학업`,`學業`],工作:[`Work`,`일`,`工作`],结缘:[`Connections`,`좋은 인연`,`結緣`],"令和九年 · 丁未":[`Reiwa 9 · Year of the Goat`,`레이와 9년 · 정미년`,`令和九年・丁未`],"窗边的午后，仍有你的位置。":[`There is still a place for you by the afternoon window.`,`오후의 창가엔 여전히 네 자리가 있어.`,`午後的窗邊，仍留著你的位置。`],"谢谢你总是跑来迎接我。":[`Thank you for always running to greet me.`,`늘 달려와 반겨 줘서 고마워.`,`謝謝你總是跑來迎接我。`],"愿你安睡，梦里有暖阳。":[`Sleep gently, with sunshine in your dreams.`,`따스한 햇살을 꿈꾸며 편히 잠들기를.`,`願你安睡，夢裡有暖陽。`],"每次风吹过草地，我都会想起你。":[`When the wind crosses the grass, I think of you.`,`바람이 풀밭을 스칠 때마다 네가 생각나.`,`每次風吹過草地，我都會想起你。`],"那条散步的小路，我还会走。":[`I still take the little path we walked together.`,`함께 산책하던 작은 길을 여전히 걸어.`,`那條散步的小路，我還是會走。`],"我记得你把头轻轻靠过来。":[`I remember how gently you leaned your head against me.`,`네가 살며시 머리를 기대던 걸 기억해.`,`我還記得你把頭輕輕靠過來。`],"星光落下时，愿它照着你的路。":[`May the starlight shine on your path.`,`별빛이 내려 네 길을 비추기를.`,`願落下的星光照亮你的路。`],"晚安，愿你的梦里都是喜欢的地方。":[`Good night. May you dream of all your favorite places.`,`잘 자. 꿈속에는 네가 좋아하는 곳만 있기를.`,`晚安，願你夢裡都是喜歡的地方。`],正面:[`Front`,`정면`,`正面`],侧面:[`Side`,`측면`,`側面`],俯视:[`Overhead`,`내려다보기`,`俯視`],人视:[`Eye level`,`눈높이`,`人眼高度`]},t={收起参拜动作:`参拝メニューを閉じる`,展开参拜动作:`参拝メニューを開く`,正走向参拜处:`お参りの場所へ向かっています`,请先走到参拜处附近:`お参りの場所へ近づいてください`,合掌一礼:`合掌して一礼`,领一束线香:`線香を一束取る`,在烛台点燃整束:`ろうそくで一束に火をつける`,用手扇熄明火:`手であおいで火を消す`,垂直插入香炉中央:`香炉の中央にまっすぐ立てる`,轻拨香烟拂身:`煙をそっと身にまとう`,"请用手扇熄明火，不要用口吹。中式三支香可象征戒、定、慧，也可敬奉佛、法、僧三宝。":`火は手であおいで消し、息は吹きかけません。中国式の三本は戒・定・慧、または仏・法・僧の三宝を表します。`,为想念的人点一盏灯:`想う人に灯明をともす`,写下名字或一句想说的话:`お名前か、ひとことを記す`,"一盏灯，重在心意。":`貧女の一灯。大切なのは、灯に込める心です。`,点亮纪念灯:`追悼の灯をともす`,这里是给宠物的纪念之地:`ここはペットのための場所`,"点灯 · 西座":`灯明をともす（西）`,"点灯 · 东座":`灯明をともす（東）`,请写下一句心愿:`願いをひとこと書いてください`,"许愿完成 · 愿签已挂在殿前愿架上":`本堂前に願い札を掛けました`,广场上香:`広場で線香を供える`,上香:`線香を供える`,合掌:`合掌`,礼拜:`礼拝`,掷杯:`神杯を投げる`,殿前许愿:`願い事を書く`,正在掷杯:`神杯を投げています`,正在合掌:`合掌しています`,正在礼拜:`礼拝しています`,"上香完成 · 香烟已升起":`線香を供えました`,合掌完成:`合掌を終えました`,礼拜完成:`礼拝を終えました`,"点灯完成 · 已亮 {n} / 2 盏":`灯明をともしました（{n} / 2）`,"愿架 · {n} 签":`願い札掛け・{n} 枚`,全园总览:`園内全景`,山门:`山門`,广场·钟炉:`広場（鐘と香炉）`,大香炉近景:`大香炉の近景`,大雄宝殿:`大雄宝殿`,殿内正面礼拜:`堂内・正面の礼拝`,殿内侧面:`堂内・側面`,主尊近景:`ご本尊の近景`,纪念园:`追悼の庭`,"纪念园 · 碑位":`追悼の庭・記念碑`,"纪念园 · 纸礼":`追悼の庭・お焚き上げ`,听水亭:`聴水亭`,听水亭·水边:`聴水亭・水辺`,听水亭·正面:`聴水亭・正面`,听水亭·池面:`聴水亭・池`,望星台:`望星台`,河边小径:`川沿いの小径`,西南预留:`南西の空き地`,北桥:`北の橋`,"圣杯 · 一正一反，允准":`聖杯・表と裏。願いは受け入れられました`,"笑杯 · 双平面朝上，神明笑而不答，可再掷":`笑杯・表が二つ。お答えは出ませんでした。もう一度お試しください`,"阴杯 · 双凸面朝上，未允":`陰杯・裏が二つ。願いは受け入れられませんでした`,愿安息:`安らかにお眠りください`,一路走好:`どうか安らかに`,永远想念你:`いつまでも、あなたを想っています`,愿你安宁:`穏やかでありますように`,常在心间:`いつも心の中に`,想念如初:`あの日と変わらず、あなたを想っています`,"已点亮 {n} 盏":`灯明 {n} 灯`,"谢谢你把平常的日子过成了礼物。":`何気ない毎日を贈り物にしてくれて、ありがとう。`,"愿你有一片永远晒得到太阳的地方。":`いつでも日なたで過ごせますように。`,"你的小脚印，还在我心里。":`きみの小さな足あとが、今も心に残っている。`,"草香、微风和自由，都留给你。":`草の香りとそよ風の中で、自由に過ごしてね。`,"愿那边的每一条小路都走得轻松。":`そちらの小道を、どこまでも軽やかに歩けますように。`,"那声轻轻的呼噜，我一直记得。":`あの小さな寝息を、今も覚えているよ。`,"一起慢慢走过的日子，我会好好收着。":`一緒にゆっくり歩いた日々を、大切にしまっておくね。`,"小小的一生，给了我很大的爱。":`小さな命から、こんなにも大きな愛をもらったよ。`,"三礼拜（可选）":`三礼（任意）`,正在行三拜:`三拝しています`,三拜完成:`三拝を終えました`,源自中国与日本传统的占卜小游戏:`中国と日本の伝統に由来する小さな占い`,神社区:`神社の境内`,碑位地块:`記念碑区画`,灯区:`灯明の区画`,纸礼点:`追悼のお焚き上げ所`,南入口:`南入口`,殿前庭:`本堂前の庭`,大殿台阶:`本堂の石段`,殿前平台:`本堂前の踊り場`,园区步道:`園内の小径`,此处有光:`ここに、あかり`,"绘马已挂上，仅在此标签页保留。":`絵馬を掛けました。このタブ内だけに保存されます。`,"绘马已挂上，仅在当前页面保留。":`絵馬を掛けました。このページを開いている間だけ残ります。`,"此处有光 · 1.0":`ここに、あかり · 1.0`,此处有光园区:`ここに、あかりの園内`,"此处有光是一座可漫步、参拜与追思的线上园子。":`ここに、あかりは、散策し、お参りし、大切な人を偲ぶためのオンラインの庭です。`,园区控件:`園内コントロール`,语言:`言語`,"鼠标拖拽转视角 · 点地行走":`ドラッグで視点を回す・地面をクリックして移動`,"单指转向 · 双指缩放 · 点地行走":`1本指で視点を回す・2本指で拡大縮小・地面をタップして移動`,外接键盘:`外付けキーボード`,"行走 ·":`で移動・`,互动:`で操作`,总览:`俯瞰`,切换到总览:`俯瞰に切り替える`,切换到实走:`散策に切り替える`,选择总览机位:`俯瞰の視点を選ぶ`,园区机位:`園内の視点`,昼夜:`昼夜`,"纪念记录没有保存期限，存于此浏览器。换设备或清除数据前，请导出备份。":`追悼の記録に保存期限はありません。このブラウザに保存されます。機種変更やデータの消去前に、書き出して保管してください。`,设置:`設定`,纪念记录备份与恢复:`追悼記録のバックアップと復元`,导入纪念记录:`追悼記録を読み込む`,"未能恢复纪念记录，请检查备份文件或浏览器的存储设置。":`復元できませんでした。バックアップファイルやブラウザーの保存設定をご確認ください。`,收信人的名字:`手紙を届けたい方のお名前`,"想说的一句话（可留空）":`伝えたいひとこと（任意）`,写下一句愿望:`願いごとをひとこと`,焚送:`火に託す`,把信轻轻放进炉里:`手紙をそっと炉に納めます`,纸信在火里慢慢卷起:`手紙が炎の中でゆっくり丸まります`,把心意送给想念的人:`想いが、大切なあの人に届きますように`,愿望随火送达:`願いを炎に託します`,导出纪念记录:`追悼の記録を書き出す`,附近动作:`近くの操作`,敬请期待:`またお越しください`,"参拜前可先手水。参道正中是神明的通道，请靠边走。":`参拝の前に手水をどうぞ。参道の真ん中は神様の通り道です。`,"手水六步：洗左手 → 洗右手 → 掌心漱口 → 再洗左手 → 立勺洗柄 → 放回勺子":`①左手 ②右手 ③手のひらに水を受けて口をすすぐ ④左手をもう一度 ⑤柄杓を立てて柄を洗う ⑥柄杓を元に戻す`,献纸礼:`紙の供物を捧げる`,银纸追思:`銀紙のお焚き上げ（追悼）`,金纸祈福:`金紙のお焚き上げ（祈願）`,"已献金纸，愿心意随火送出":`金紙を納め、想いを火に託しました`,宠物纪念角:`ペット慰霊の庭`,殿前愿架:`本堂前の願い札掛け`,写一句心愿:`願いをひとこと`,写在这一次来访的愿签上:`今回の訪問の願い札に書く`,关闭:`閉じる`,挂上愿签:`願い札を掛ける`,本次来访的愿签:`今回掛けた願い札`,殿内贴图加载失败:`堂内のテクスチャを読み込めませんでした`,主尊模型加载失败:`ご本尊を表示できませんでした`},n=typeof document>`u`?`zh-Hans`:document.documentElement.lang,r=n===`zh-Hant`?`zh-Hant`:n===`en`||n===`ja`||n===`ko`?n:`zh`,i={en:0,ko:1,"zh-Hant":2};function a(n,a){let o=r===`ja`?t[n]??n:r===`zh`?n:e[n]?.[i[r]]??n;return a===void 0?o:o.replace(`{n}`,String(a))}function o(e){return Object.fromEntries(Object.entries(e).map(([e,t])=>[e,a(t)]))}function s(e){return r===`zh`||r===`ja`||r===`en`?e[r]:o(e.zh)}function c(e){if(r===`zh`)return e;if(r===`ja`){let[t,n,r]=e.split(`-`).map(Number);return`${t}年${n}月${r}日`}return new Intl.DateTimeFormat({en:`en-US`,ko:`ko-KR`,"zh-Hant":`zh-TW`}[r],{year:`numeric`,month:r===`en`?`short`:`numeric`,day:`numeric`,timeZone:`UTC`}).format(new Date(e+`T00:00:00Z`))}var l=document.querySelector(`#garden-language`);if(l.value=r,l.addEventListener(`change`,()=>{try{localStorage.setItem(`guideng-language`,l.value),location.reload()}catch{l.value=r}}),r!==`zh`){document.title=a(document.title);for(let e of document.querySelectorAll(`meta[name="description"],meta[property^="og:"]`))e.content=a(e.content);let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t=e.nextNode();t;t=e.nextNode()){let e=t.textContent?.trim();e&&!t.parentElement?.closest(`option,script`)&&(t.textContent=t.textContent.replace(e,a(e)))}for(let e of document.querySelectorAll(`[aria-label], [title], [placeholder]`))for(let t of[`aria-label`,`title`,`placeholder`]){let n=e.getAttribute(t);n&&e.setAttribute(t,a(n))}let t=document.querySelector(`#view`),n=()=>{for(let e of t.options){let t=a(e.textContent??``);t!==e.textContent&&(e.textContent=t)}};n(),new MutationObserver(n).observe(t,{childList:!0});let r=document.querySelector(`#overview`),i=document.querySelector(`header`);new MutationObserver(()=>{let e=r.getAttribute(`title`);e&&e!==a(e)&&r.setAttribute(`title`,a(e))}).observe(r,{attributes:!0,attributeFilter:[`title`]}),new MutationObserver(()=>{for(let e of i.querySelectorAll(`[role="alert"]`)){let t=e.textContent;t&&t!==a(t)&&(e.textContent=a(t))}}).observe(i,{childList:!0})}var u=new Set;function d(e){if(!u.has(e.event)){u.add(e.event);try{navigator.sendBeacon(`/api/counts/event`,JSON.stringify(e))}catch{}}}function f(e){d({event:e})}function p(e){d({event:`entrance`,type:e})}function m(e){d({event:`garden_entered`,language:e}),window.addEventListener(`pagehide`,()=>p(`normal`),{once:!0})}var h=`attached`,g=1e3,_=1001,v=1002,y=1003,b=1004,x=1005,S=1006,C=1007,w=1008,T=1009,E=1010,D=1011,O=1012,k=1013,A=1014,j=1015,M=1016,ee=1017,te=1018,ne=1020,re=35902,ie=35899,ae=1021,oe=1022,se=1023,N=1026,ce=1027,le=1028,ue=1029,de=1030,fe=1031,pe=1033,me=33776,he=33777,ge=33778,_e=33779,ve=35840,ye=35841,be=35842,xe=35843,Se=36196,Ce=37492,we=37496,Te=37488,Ee=37489,De=37490,Oe=37491,ke=37808,Ae=37809,je=37810,Me=37811,Ne=37812,Pe=37813,Fe=37814,P=37815,Ie=37816,Le=37817,Re=37818,F=37819,ze=37820,Be=37821,Ve=36492,He=36494,Ue=36495,We=36283,Ge=36284,Ke=36285,qe=36286,Je=2201,Ye=2202,Xe=2300,Ze=2301,Qe=2302,$e=2303,et=2400,tt=2401,nt=2402,rt=2500,it=2501,at=3200,ot=`srgb`,st=`srgb-linear`,ct=`linear`,lt=`srgb`,ut=7680,dt=35044,ft=2e3;function pt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function mt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ht(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function gt(){let e=ht(`canvas`);return e.style.display=`block`,e}var _t={};function vt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function yt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=yt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=yt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bt(...e){let t=e.join(` `);t in _t||(_t[t]=!0,I(...e))}function xt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var St={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tt=1234567,Et=Math.PI/180,Dt=180/Math.PI;function Ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wt[e&255]+wt[e>>8&255]+wt[e>>16&255]+wt[e>>24&255]+`-`+wt[t&255]+wt[t>>8&255]+`-`+wt[t>>16&15|64]+wt[t>>24&255]+`-`+wt[n&63|128]+wt[n>>8&255]+`-`+wt[n>>16&255]+wt[n>>24&255]+wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function kt(e,t){return(e%t+t)%t}function At(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function jt(e,t,n){return e===t?0:(n-e)/(t-e)}function Mt(e,t,n){return(1-n)*e+n*t}function Nt(e,t,n,r){return Mt(e,t,1-Math.exp(-n*r))}function Pt(e,t=1){return t-Math.abs(kt(e,t*2)-t)}function Ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function It(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Lt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Rt(e,t){return e+Math.random()*(t-e)}function zt(e){return e*(.5-Math.random())}function Bt(e){e!==void 0&&(Tt=e);let t=Tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vt(e){return e*Et}function Ht(e){return e*Dt}function Ut(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Wt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Gt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Kt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function qt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jt(e,t){if(t.constructor===Float32Array)return e;let n=qt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Yt(e,t){if(t.constructor===Float32Array)return e;let n=qt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z={DEG2RAD:Et,RAD2DEG:Dt,generateUUID:Ot,clamp:R,euclideanModulo:kt,mapLinear:At,inverseLerp:jt,lerp:Mt,damp:Nt,pingpong:Pt,smoothstep:Ft,smootherstep:It,randInt:Lt,randFloat:Rt,randFloatSpread:zt,seededRandom:Bt,degToRad:Vt,radToDeg:Ht,isPowerOfTwo:Ut,ceilPowerOfTwo:Wt,floorPowerOfTwo:Gt,setQuaternionFromProperEuler:Kt,normalize:Yt,denormalize:Jt},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zt.copy(this).projectOnVector(e),this.sub(Zt)}reflect(e){return this.sub(Zt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zt=new V,Qt=new Xt,$t=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(en.makeScale(e,t)),this}rotate(e){return bt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(en.makeRotation(-e)),this}translate(e,t){return bt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(en.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},en=new $t,tn=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nn=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rn(){let e={enabled:!0,workingColorSpace:st,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=on(e.r),e.g=on(e.g),e.b=on(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=sn(e.r),e.g=sn(e.g),e.b=sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ct:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[st]:{primaries:t,whitePoint:r,transfer:ct,toXYZ:tn,fromXYZ:nn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:tn,fromXYZ:nn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),e}var an=rn();function on(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var cn,ln=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cn===void 0&&(cn=ht(`canvas`)),cn.width=e.width,cn.height=e.height;let t=cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ht(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=on(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(on(t[e]/255)*255):t[e]=on(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},un=0,dn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=Ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(fn(r[t].image)):e.push(fn(r[t]))}else e=fn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function fn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ln.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var pn=0,mn=new V,hn=class e extends Ct{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_,i=_,a=S,o=w,s=se,c=T,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pn++}),this.uuid=Ot(),this.name=``,this.source=new dn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mn).x}get height(){return this.source.getSize(mn).y}get depth(){return this.source.getSize(mn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case g:e.x-=Math.floor(e.x);break;case _:e.x=e.x<0?0:1;break;case v:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case g:e.y-=Math.floor(e.y);break;case _:e.y=e.y<0?0:1;break;case v:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null,hn.DEFAULT_MAPPING=300,hn.DEFAULT_ANISOTROPY=1;var gn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_n=class extends Ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:S,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new hn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:S,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new dn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},vn=class extends _n{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yn=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=y,this.minFilter=y,this.wrapR=_,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},bn=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=y,this.minFilter=y,this.wrapR=_,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xn.setFromMatrixColumn(e,0).length(),i=1/xn.setFromMatrixColumn(e,1).length(),a=1/xn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cn,e,wn)}lookAt(e,t,n){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Tn.crossVectors(n,Dn),Tn.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Tn.crossVectors(n,Dn)),Tn.normalize(),En.crossVectors(Dn,Tn),r[0]=Tn.x,r[4]=En.x,r[8]=Dn.x,r[1]=Tn.y,r[5]=En.y,r[9]=Dn.y,r[2]=Tn.z,r[6]=En.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*M+c*re,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*M+f*re,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*M+g*re,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*M+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=xn.set(r[0],r[1],r[2]).length(),o=xn.set(r[4],r[5],r[6]).length(),s=xn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Sn.copy(this);let c=1/a,l=1/o,u=1/s;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=l,Sn.elements[5]*=l,Sn.elements[6]*=l,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ft,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ft,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xn=new V,Sn=new H,Cn=new V(0,0,0),wn=new V(1,1,1),Tn=new V,En=new V,Dn=new V,On=new H,kn=new Xt,An=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return On.makeRotationFromQuaternion(e),this.setFromRotationMatrix(On,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kn.setFromEuler(this),this.setFromQuaternion(kn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER=`XYZ`;var jn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Mn=0,Nn=new V,Pn=new Xt,Fn=new H,In=new V,Ln=new V,Rn=new V,zn=new Xt,Bn=new V(1,0,0),Vn=new V(0,1,0),Hn=new V(0,0,1),Un={type:`added`},Wn={type:`removed`},Gn={type:`childadded`,child:null},Kn={type:`childremoved`,child:null},qn=class e extends Ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mn++}),this.uuid=Ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new An,r=new Xt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new $t}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pn.setFromAxisAngle(e,t),this.quaternion.multiply(Pn),this}rotateOnWorldAxis(e,t){return Pn.setFromAxisAngle(e,t),this.quaternion.premultiply(Pn),this}rotateX(e){return this.rotateOnAxis(Bn,e)}rotateY(e){return this.rotateOnAxis(Vn,e)}rotateZ(e){return this.rotateOnAxis(Hn,e)}translateOnAxis(e,t){return Nn.copy(e).applyQuaternion(this.quaternion),this.position.add(Nn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bn,e)}translateY(e){return this.translateOnAxis(Vn,e)}translateZ(e){return this.translateOnAxis(Hn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?In.copy(e):In.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ln,In,this.up):Fn.lookAt(In,Ln,this.up),this.quaternion.setFromRotationMatrix(Fn),r&&(Fn.extractRotation(r.matrixWorld),Pn.setFromRotationMatrix(Fn),this.quaternion.premultiply(Pn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Un),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wn),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Un),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,e,Rn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,zn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};qn.DEFAULT_UP=new V(0,1,0),qn.DEFAULT_MATRIX_AUTO_UPDATE=!0,qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends qn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Jn={type:`move`},Yn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Zn={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function $n(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,an.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=an.workingColorSpace){return this.r=e,this.g=t,this.b=n,an.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=an.workingColorSpace){if(e=kt(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=$n(i,r,e+1/3),this.g=$n(i,r,e),this.b=$n(i,r,e-1/3)}return an.colorSpaceToWorking(this,r),this}setStyle(e,t=ot){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=Xn[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}copyLinearToSRGB(e){return this.r=sn(e.r),this.g=sn(e.g),this.b=sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return an.workingToColorSpace(er.copy(this),e),Math.round(R(er.r*255,0,255))*65536+Math.round(R(er.g*255,0,255))*256+Math.round(R(er.b*255,0,255))}getHexString(e=ot){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=an.workingColorSpace){an.workingToColorSpace(er.copy(this),t);let n=er.r,r=er.g,i=er.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=an.workingColorSpace){return an.workingToColorSpace(er.copy(this),t),e.r=er.r,e.g=er.g,e.b=er.b,e}getStyle(e=ot){an.workingToColorSpace(er.copy(this),e);let t=er.r,n=er.g,r=er.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Qn);let n=Mt(Zn.h,Qn.h,t),r=Mt(Zn.s,Qn.s,t),i=Mt(Zn.l,Qn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},er=new W;W.NAMES=Xn;var tr=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nr=class extends qn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rr=new V,ir=new V,ar=new V,or=new V,sr=new V,cr=new V,lr=new V,ur=new V,dr=new V,fr=new V,pr=new gn,mr=new gn,hr=new gn,gr=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),rr.subVectors(e,t),r.cross(rr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){rr.subVectors(r,t),ir.subVectors(n,t),ar.subVectors(e,t);let a=rr.dot(rr),o=rr.dot(ir),s=rr.dot(ar),c=ir.dot(ir),l=ir.dot(ar),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,or)!==null&&or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,or)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,or.x),s.addScaledVector(a,or.y),s.addScaledVector(o,or.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return pr.setScalar(0),mr.setScalar(0),hr.setScalar(0),pr.fromBufferAttribute(e,t),mr.fromBufferAttribute(e,n),hr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pr,i.x),a.addScaledVector(mr,i.y),a.addScaledVector(hr,i.z),a}static isFrontFacing(e,t,n,r){return rr.subVectors(n,t),ir.subVectors(e,t),rr.cross(ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rr.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),rr.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sr.subVectors(r,n),cr.subVectors(i,n),ur.subVectors(e,n);let s=sr.dot(ur),c=cr.dot(ur);if(s<=0&&c<=0)return t.copy(n);dr.subVectors(e,r);let l=sr.dot(dr),u=cr.dot(dr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(sr,a);fr.subVectors(e,i);let f=sr.dot(fr),p=cr.dot(fr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(cr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return lr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(lr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sr,a).addScaledVector(cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_r=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,yr):yr.fromBufferAttribute(r,t),yr.applyMatrix4(e.matrixWorld),this.expandByPoint(yr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yr),yr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Or.subVectors(this.max,Dr),xr.subVectors(e.a,Dr),Sr.subVectors(e.b,Dr),Cr.subVectors(e.c,Dr),wr.subVectors(Sr,xr),Tr.subVectors(Cr,Sr),Er.subVectors(xr,Cr);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-Er.z,Er.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,Er.z,0,-Er.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-Er.y,Er.x,0];return!jr(t,xr,Sr,Cr,Or)||(t=[1,0,0,0,1,0,0,0,1],!jr(t,xr,Sr,Cr,Or))?!1:(kr.crossVectors(wr,Tr),t=[kr.x,kr.y,kr.z],jr(t,xr,Sr,Cr,Or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vr=[new V,new V,new V,new V,new V,new V,new V,new V],yr=new V,br=new _r,xr=new V,Sr=new V,Cr=new V,wr=new V,Tr=new V,Er=new V,Dr=new V,Or=new V,kr=new V,Ar=new V;function jr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ar.fromArray(e,a);let o=i.x*Math.abs(Ar.x)+i.y*Math.abs(Ar.y)+i.z*Math.abs(Ar.z),s=t.dot(Ar),c=n.dot(Ar),l=r.dot(Ar);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Mr=new V,Nr=new B,Pr=0,Fr=class extends Ct{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=dt,this.updateRanges=[],this.gpuType=j,this.version=0,this._normalizationScale=e===void 0?void 0:qt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix4(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyNormalMatrix(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.transformDirection(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Jt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Yt(e,this.array):Math.round(e*t)}},Ir=class extends Fr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Lr=class extends Fr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends Fr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rr=new _r,zr=new V,Br=new V,Vr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Rr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(zr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Br)),this.expandByPoint(zr.copy(e.center).sub(Br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hr=0,Ur=new H,Wr=new qn,Gr=new V,Kr=new _r,qr=new _r,Jr=new V,Yr=class e extends Ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=Ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(pt(e)?Lr:Ir)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new $t().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ur.makeRotationFromQuaternion(e),this.applyMatrix4(Ur),this}rotateX(e){return Ur.makeRotationX(e),this.applyMatrix4(Ur),this}rotateY(e){return Ur.makeRotationY(e),this.applyMatrix4(Ur),this}rotateZ(e){return Ur.makeRotationZ(e),this.applyMatrix4(Ur),this}translate(e,t,n){return Ur.makeTranslation(e,t,n),this.applyMatrix4(Ur),this}scale(e,t,n){return Ur.makeScale(e,t,n),this.applyMatrix4(Ur),this}lookAt(e){return Wr.lookAt(e),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Jr.addVectors(this.boundingBox.min,Kr.min),this.boundingBox.expandByPoint(Jr),Jr.addVectors(this.boundingBox.max,Kr.max),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(Kr.min),this.boundingBox.expandByPoint(Kr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Kr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];qr.setFromBufferAttribute(n),this.morphTargetsRelative?(Jr.addVectors(Kr.min,qr.min),Kr.expandByPoint(Jr),Jr.addVectors(Kr.max,qr.max),Kr.expandByPoint(Jr)):(Kr.expandByPoint(qr.min),Kr.expandByPoint(qr.max))}Kr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Jr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Jr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Jr.fromBufferAttribute(a,t),o&&(Gr.fromBufferAttribute(e,t),Jr.add(Gr)),r=Math.max(r,n.distanceToSquared(Jr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Fr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Fr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jr.fromBufferAttribute(e,t),Jr.normalize(),e.setXYZ(t,Jr.x,Jr.y,Jr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Fr(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=dt,this.updateRanges=[],this.version=0,this.uuid=Ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Qr=new V,$r=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:qt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix4(e),this.setXYZ(t,Qr.x,Qr.y,Qr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyNormalMatrix(e),this.setXYZ(t,Qr.x,Qr.y,Qr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.transformDirection(e),this.setXYZ(t,Qr.x,Qr.y,Qr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){vt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Fr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Jt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Yt(e,this.data.array):Math.round(e*t)}},ei=new V,ti=new V,ni=new $t,ri=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ei.subVectors(n,t).cross(ti.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ei),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ni.getNormalMatrix(e),r=this.coplanarPoint(ei).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ii=0,ai=class extends Ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ii++}),this.uuid=Ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ut,this.stencilZFail=ut,this.stencilZPass=ut,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ri().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},oi=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},si,ci=new V,li=new V,ui=new V,di=new B,fi=new B,pi=new H,mi=new V,hi=new V,gi=new V,_i=new B,vi=new B,yi=new B,bi=class extends qn{constructor(e=new oi){if(super(),this.isSprite=!0,this.type=`Sprite`,si===void 0){si=new Yr;let e=new Xr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);si.setIndex([0,1,2,0,2,3]),si.setAttribute(`position`,new $r(e,3,0,!1)),si.setAttribute(`uv`,new $r(e,2,3,!1))}this.geometry=si,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),li.setFromMatrixScale(this.matrixWorld),pi.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ui.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&li.multiplyScalar(-ui.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;xi(mi.set(-.5,-.5,0),ui,a,li,r,i),xi(hi.set(.5,-.5,0),ui,a,li,r,i),xi(gi.set(.5,.5,0),ui,a,li,r,i),_i.set(0,0),vi.set(1,0),yi.set(1,1);let o=e.ray.intersectTriangle(mi,hi,gi,!1,ci);if(o===null&&(xi(hi.set(-.5,.5,0),ui,a,li,r,i),vi.set(0,1),o=e.ray.intersectTriangle(mi,gi,hi,!1,ci),o===null))return;let s=e.ray.origin.distanceTo(ci);s<e.near||s>e.far||t.push({distance:s,point:ci.clone(),uv:gr.getInterpolation(ci,mi,hi,gi,_i,vi,yi,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function xi(e,t,n,r,i,a){di.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?fi.copy(di):(fi.x=a*di.x-i*di.y,fi.y=i*di.x+a*di.y),e.copy(t),e.x+=fi.x,e.y+=fi.y,e.applyMatrix4(pi)}var Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ci.copy(e).add(t).multiplyScalar(.5),wi.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Ci);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wi),o=Ti.dot(this.direction),s=-Ti.dot(wi),c=Ti.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ci).addScaledVector(wi,d),f}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),r=Si.dot(Si)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,N=j-te*ee,ce=M-ne*ee,le=N*se-ce*oe,ue=ie*ce-ae*N,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*ee);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Di=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oi=new H,ki=new Ei,Ai=new Vr,ji=new V,Mi=new V,Ni=new V,Pi=new V,Fi=new V,Ii=new V,Li=new V,Ri=new V,K=class extends qn{constructor(e=new Yr,t=new Di){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ii.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Fi.fromBufferAttribute(s,e),a?Ii.addScaledVector(Fi,r):Ii.addScaledVector(Fi.sub(t),r))}t.add(Ii)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ai.copy(n.boundingSphere),Ai.applyMatrix4(i),ki.copy(e.ray).recast(e.near),Ai.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Ai,ji)===null||ki.origin.distanceToSquared(ji)>(e.far-e.near)**2)||(Oi.copy(i).invert(),ki.copy(e.ray).applyMatrix4(Oi),(n.boundingBox===null||ki.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function zi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ri.copy(s),Ri.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ri);return l<n.near||l>n.far?null:{distance:l,point:Ri.clone(),object:e}}function Bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Mi),e.getVertexPosition(c,Ni),e.getVertexPosition(l,Pi);let u=zi(e,t,n,r,Mi,Ni,Pi,Li);if(u){let e=new V;gr.getBarycoord(Li,Mi,Ni,Pi,e),i&&(u.uv=gr.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=gr.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=gr.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};gr.getNormal(Mi,Ni,Pi,t.normal),u.face=t,u.barycoord=e}return u}var Vi=new gn,Hi=new gn,Ui=new gn,Wi=new gn,Gi=new H,Ki=new V,qi=new Vr,Ji=new H,Yi=new Ei,Xi=class extends K{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=h,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _r),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ki),this.boundingBox.expandByPoint(Ki)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ki),this.boundingSphere.expandByPoint(Ki)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(r),e.ray.intersectsSphere(qi)!==!1&&(Ji.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Ji),(this.boundingBox===null||Yi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Yi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Hi.fromBufferAttribute(r.attributes.skinIndex,e),Ui.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Vi.copy(t),t.set(0,0,0,0)):(Vi.set(t.x,t.y,t.z,1),t.set(0,0,0)),Vi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ui.getComponent(e);if(r!==0){let i=Hi.getComponent(e);Gi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Wi.copy(Vi).applyMatrix4(Gi),r)}}return t.isVector4&&(t.w=Vi.w),t.applyMatrix4(this.bindMatrixInverse)}},Zi=class extends qn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Qi=class extends hn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=y,l=y,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$i=new H,ea=new H,ta=class e{constructor(e=[],t=[]){this.uuid=Ot(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ea;$i.multiplyMatrices(i,t[r]),$i.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qi(t,e,e,se,j);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new Zi),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},na=class extends Fr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new H,ia=new H,aa=[],oa=new _r,sa=new H,ca=new K,la=new Vr,ua=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sa)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _r),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ra),oa.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(oa)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ra),la.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ra),ia.multiplyMatrices(n,ra),ca.matrixWorld=ia,ca.raycast(e,aa);for(let e=0,n=aa.length;e<n;e++){let n=aa[e];n.instanceId=i,n.object=this,t.push(n)}aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(r*this.count),r,this.count,le,j));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},da=new Vr,fa=new B(.5,.5),pa=new V,ma=class{constructor(e=new ri,t=new ri,n=new ri,r=new ri,i=new ri,a=new ri){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ft,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),da.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),da.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(da)}intersectsSprite(e){return da.center.set(0,0,0),da.radius=.7071067811865476+fa.distanceTo(e.center),da.applyMatrix4(e.matrixWorld),this.intersectsSphere(da)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pa.x=r.normal.x>0?e.max.x:e.min.x,pa.y=r.normal.y>0?e.max.y:e.min.y,pa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ha=new H,ga=class e{constructor(){this.coordinateSystem=ft,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ha.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ma),n[e].setFromProjectionMatrix(ha,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ma),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_a=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},va=new V,ya=new V,ba=new H,xa=new Ei,Sa=new Vr,Ca=new V,wa=new V,Ta=class extends qn{constructor(e=new Yr,t=new _a){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)va.fromBufferAttribute(t,e-1),ya.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=va.distanceTo(ya);e.setAttribute(`lineDistance`,new G(n,1))}else I(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Sa.radius+=i,e.ray.intersectsSphere(Sa)===!1)return;ba.copy(r).invert(),xa.copy(e.ray).applyMatrix4(ba);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ea(this,e,xa,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ea(this,e,xa,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ea(this,e,xa,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ea(this,e,xa,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ea(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(va.fromBufferAttribute(s,i),ya.fromBufferAttribute(s,a),n.distanceSqToSegment(va,ya,Ca,wa)>r)return;Ca.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ca);if(!(c<t.near||c>t.far))return{distance:c,point:wa.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Da=new V,Oa=new V,ka=class extends Ta{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Da.fromBufferAttribute(t,e),Oa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Da.distanceTo(Oa);e.setAttribute(`lineDistance`,new G(n,1))}else I(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Aa=class extends Ta{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ja=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ma=new H,Na=new Ei,Pa=new Vr,Fa=new V,Ia=class extends qn{constructor(e=new Yr,t=new ja){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Pa.radius+=i,e.ray.intersectsSphere(Pa)===!1)return;Ma.copy(r).invert(),Na.copy(e.ray).applyMatrix4(Ma);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Fa.fromBufferAttribute(l,n),La(Fa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Fa.fromBufferAttribute(l,a),La(Fa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function La(e,t,n,r,i,a,o){let s=Na.distanceSqToPoint(e);if(s<n){let n=new V;Na.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ra=class extends hn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends hn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ba=class extends hn{constructor(e,t,n=A,r,i,a,o=y,s=y,c,l=N,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Va=class extends Ba{constructor(e,t=A,n=301,r,i,a=y,o=y,s,c=N){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ha=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ua=class e extends Yr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wa=class e extends Yr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ga=class e extends Yr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ka=class e extends Ga{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qa=class e extends Yr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ja=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ya=class extends Ja{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xa=class extends Ya{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Za(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Qa=new V,$a=new V,eo=new Za,to=new Za,no=new Za,ro=class extends Ja{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:($a.subVectors(r[0],r[1]).add(r[0]),c=$a);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Qa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Qa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),eo.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),to.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),no.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(eo.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),to.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),no.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(eo.calc(s),to.calc(s),no.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function io(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ao(e,t){let n=1-e;return n*n*t}function oo(e,t){return 2*(1-e)*e*t}function so(e,t){return e*e*t}function co(e,t,n,r){return ao(e,t)+oo(e,n)+so(e,r)}function lo(e,t){let n=1-e;return n*n*n*t}function uo(e,t){let n=1-e;return 3*n*n*e*t}function fo(e,t){return 3*(1-e)*e*e*t}function po(e,t){return e*e*e*t}function mo(e,t,n,r,i){return lo(e,t)+uo(e,n)+fo(e,r)+po(e,i)}var ho=class extends Ja{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mo(e,r.x,i.x,a.x,o.x),mo(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends Ja{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mo(e,r.x,i.x,a.x,o.x),mo(e,r.y,i.y,a.y,o.y),mo(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Ja{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Ja{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Ja{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(co(e,r.x,i.x,a.x),co(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Ja{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(co(e,r.x,i.x,a.x),co(e,r.y,i.y,a.y),co(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Ja{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(io(o,s.x,c.x,l.x,u.x),io(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},So=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:ro,CubicBezierCurve:ho,CubicBezierCurve3:go,EllipseCurve:Ya,LineCurve:_o,LineCurve3:vo,QuadraticBezierCurve:yo,QuadraticBezierCurve3:bo,SplineCurve:xo}),Co=class extends Ja{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new So[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new So[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wo=class extends Co{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new yo(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ho(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ya(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},To=class extends wo{constructor(e){super(e),this.uuid=Ot(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wo().fromJSON(n))}return this}};function Eo(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Do(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Po(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ko(a,o,n,s,c,l,0),o}function Do(e,t,n,r,i){let a;if(i===is(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ts(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ts(i/r|0,e[i],e[i+1],a);return a&&qo(a,a.next)&&(ns(a),a=a.next),a}function Oo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(qo(n,n.next)||Ko(n.prev,n,n.next)===0)){if(ns(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ko(e,t,n,r,i,a,o){if(!e)return;!o&&a&&zo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?jo(e,r,i,a):Ao(e))t.push(c.i,e.i,l.i),ns(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Mo(Oo(e),t),ko(e,t,n,r,i,a,2)):o===2&&No(e,t,n,r,i,a):ko(Oo(e),t,n,r,i,a,1);break}}}function Ao(e){let t=e.prev,n=e,r=e.next;if(Ko(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Wo(i,s,a,c,o,l,m.x,m.y)&&Ko(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ko(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Vo(p,m,t,n,r),v=Vo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wo(s,u,c,d,l,f,y.x,y.y)&&Ko(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wo(s,u,c,d,l,f,b.x,b.y)&&Ko(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Wo(s,u,c,d,l,f,y.x,y.y)&&Ko(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Wo(s,u,c,d,l,f,b.x,b.y)&&Ko(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Mo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!qo(r,i)&&Jo(r,n,n.next,i)&&Qo(r,i)&&Qo(i,r)&&(t.push(r.i,n.i,i.i),ns(n),ns(n.next),n=e=i),n=n.next}while(n!==e);return Oo(n)}function No(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Go(o,e)){let s=es(o,e);o=Oo(o,o.next),s=Oo(s,s.next),ko(o,t,n,r,i,a,0),ko(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Po(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Do(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ho(o))}i.sort(Fo);for(let e=0;e<i.length;e++)n=Io(i[e],n);return n}function Fo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Io(e,t){let n=Lo(e,t);if(!n)return t;let r=es(n,e);return Oo(r,r.next),Oo(n,n.next)}function Lo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(qo(e,n))return n;do{if(qo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Uo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Qo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ro(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ro(e,t){return Ko(e.prev,e,t.prev)<0&&Ko(t.next,e,e.next)<0}function zo(e,t,n,r){let i=e;do i.z===0&&(i.z=Vo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Bo(i)}function Bo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Vo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ho(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Uo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Wo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Uo(e,t,n,r,i,a,o,s)}function Go(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Zo(e,t)&&(Qo(e,t)&&Qo(t,e)&&$o(e,t)&&(Ko(e.prev,e,t.prev)||Ko(e,t.prev,t))||qo(e,t)&&Ko(e.prev,e,e.next)>0&&Ko(t.prev,t,t.next)>0)}function Ko(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function qo(e,t){return e.x===t.x&&e.y===t.y}function Jo(e,t,n,r){let i=Xo(Ko(e,t,n)),a=Xo(Ko(e,t,r)),o=Xo(Ko(n,r,e)),s=Xo(Ko(n,r,t));return!!(i!==a&&o!==s||i===0&&Yo(e,n,t)||a===0&&Yo(e,r,t)||o===0&&Yo(n,e,r)||s===0&&Yo(n,t,r))}function Yo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Xo(e){return e>0?1:e<0?-1:0}function Zo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Jo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Qo(e,t){return Ko(e.prev,e,e.next)<0?Ko(e,t,e.next)>=0&&Ko(e,e.prev,t)>=0:Ko(e,t,e.prev)<0||Ko(e,e.next,t)<0}function $o(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function es(e,t){let n=rs(e.i,e.x,e.y),r=rs(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ts(e,t,n,r){let i=rs(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ns(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rs(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function is(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var as=class{static triangulate(e,t,n=2){return Eo(e,t,n)}},os=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ss(e),cs(n,e);let a=e.length;t.forEach(ss);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cs(n,t[e]);let o=as.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ss(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cs(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ls=class e extends Yr{constructor(e=new To([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?us:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!os.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];os.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],ee,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ee=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ee[e]=A(t[e],t[r],t[i]);M.push(ee),te=te.concat(ee)}let ne;if(p===0)ne=os.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);N(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ee=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ee[e],a);N(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=os.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),N(x.x,x.y,x.z)):N(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),N(x.x,x.y,x.z)):N(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);N(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ee=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ee[e],r);_?N(i.x,i.y+g[s-1].y,g[s-1].x+n):N(i.x,i.y,c+n)}}}ae(),oe();function ae(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function oe(){let e=r.length/3,t=0;se(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function N(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ds(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new So[i.type]().fromJSON(i)),new e(r,t.options)}},us={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function ds(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var fs=class e extends qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ps=class e extends Yr{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=R(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ms=class e extends Yr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hs=class e extends Yr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gs=class e extends Yr{constructor(e=new To([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;os.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];os.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=os.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return _s(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function _s(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var vs=class e extends Yr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ys=class e extends Yr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},bs=class e extends Yr{constructor(e=new bo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Cs(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Cs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ss(e){let t={};for(let n=0;n<e.length;n++){let r=xs(e[n]);for(let e in r)t[e]=r[e]}return t}function Cs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ws(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ts(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:an.workingColorSpace}var Es={clone:xs,merge:Ss},Ds=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Os=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ks=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ds,this.fragmentShader=Os,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=ws(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new gn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new $t().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},As=class extends ks{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},q=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},js=class extends q{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return R(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ms=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ns=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=at,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ps=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Is(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Ls(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Rs(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function zs(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Bs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Vs=class extends Bs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:et,endingEnd:et}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tt:i=e,o=2*t-n;break;case nt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tt:a=e,s=2*n-t;break;case nt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Hs=class extends Bs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Us=class extends Bs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ws=class extends Bs{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=qs(n,t,g,y,r);i[p]=Gs(x,o,_,b,m)}return i}};function Gs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ks(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function qs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Gs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ks(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Js=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Is(e.settings)&&(n.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Us(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ws(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xe:t=this.InterpolantFactoryMethodDiscrete;break;case Ze:t=this.InterpolantFactoryMethodLinear;break;case Qe:t=this.InterpolantFactoryMethodSmooth;break;case $e:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xe;case this.InterpolantFactoryMethodLinear:return Ze;case this.InterpolantFactoryMethodSmooth:return Qe;case this.InterpolantFactoryMethodBezier:return $e}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Is(this.settings)&&(Ys(this.settings.inTangents,e),Ys(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Is(this.settings)&&(Xs(this.settings.inTangents,e),Xs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&mt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Qe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Is(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ys(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Xs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Js.prototype.ValueTypeName=``,Js.prototype.TimeBufferType=Float32Array,Js.prototype.ValueBufferType=Float32Array,Js.prototype.DefaultInterpolation=Ze;var Zs=class extends Js{constructor(e,t,n){super(e,t,n)}};Zs.prototype.ValueTypeName=`bool`,Zs.prototype.ValueBufferType=Array,Zs.prototype.DefaultInterpolation=Xe,Zs.prototype.InterpolantFactoryMethodLinear=void 0,Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends Js{constructor(e,t,n,r){super(e,t,n,r)}};Qs.prototype.ValueTypeName=`color`;var $s=class extends Js{constructor(e,t,n,r){super(e,t,n,r)}};$s.prototype.ValueTypeName=`number`;var ec=class extends Bs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Xt.slerpFlat(i,0,a,c-o,a,c,s);return i}},tc=class extends Js{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};tc.prototype.ValueTypeName=`quaternion`,tc.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Js{constructor(e,t,n){super(e,t,n)}};nc.prototype.ValueTypeName=`string`,nc.prototype.ValueBufferType=Array,nc.prototype.DefaultInterpolation=Xe,nc.prototype.InterpolantFactoryMethodLinear=void 0,nc.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Js{constructor(e,t,n,r){super(e,t,n,r)}};rc.prototype.ValueTypeName=`vector`;var ic=class{constructor(e=``,t=-1,n=[],r=rt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ot(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(oc(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Js.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Ls(o);o=Rs(o,1,c),s=Rs(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new $s(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ac(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return $s;case`vector`:case`vector2`:case`vector3`:case`vector4`:return rc;case`color`:return Qs;case`quaternion`:return tc;case`bool`:case`boolean`:return Zs;case`string`:return nc}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function oc(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=ac(e.type);if(e.times===void 0){let t=[],n=[];zs(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Is(e.settings)&&(n.settings={inTangents:Fs(e.settings.inTangents,Float32Array),outTangents:Fs(e.settings.outTangents,Float32Array)}),n}var sc={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(cc(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!cc(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cc(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var lc=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},uc=class{constructor(e){this.manager=e===void 0?lc:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var dc={},fc=class extends Error{constructor(e,t){super(e),this.response=t}},pc=class extends uc{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=sc.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(dc[e]!==void 0){dc[e].push({onLoad:t,onProgress:n,onError:r});return}dc[e]=[],dc[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&I(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=dc[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new fc(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{sc.add(`file:${e}`,t);let n=dc[e];delete dc[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=dc[e];if(n===void 0)throw this.manager.itemError(e),t;delete dc[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},mc=new WeakMap,hc=class extends uc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=mc.get(a);e===void 0&&(e=[],mc.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ht(`img`);function s(){l(),t&&t(this);let n=mc.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}mc.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),sc.remove(`image:${e}`);let n=mc.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}mc.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sc.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},gc=class extends uc{constructor(e){super(e)}load(e,t,n,r){let i=new hn,a=new hc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},_c=class extends qn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vc=class extends _c{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yc=new H,bc=new V,xc=new V,Sc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=T,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cc=new V,wc=new Xt,Tc=new V,Ec=class extends qn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=ft,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cc,wc,Tc),Tc.x===1&&Tc.y===1&&Tc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,wc,Tc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Cc,wc,Tc),Tc.x===1&&Tc.y===1&&Tc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,wc,Tc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Dc=new V,Oc=new B,kc=new B,Ac=class extends Ec{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Et*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dt*2*Math.atan(Math.tan(Et*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dc.x,Dc.y).multiplyScalar(-e/Dc.z),Dc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dc.x,Dc.y).multiplyScalar(-e/Dc.z)}getViewSize(e,t){return this.getViewBounds(e,Oc,kc),t.subVectors(kc,Oc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Et*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jc=class extends Sc{constructor(){super(new Ac(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Dt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Mc=class extends _c{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Nc=class extends Sc{constructor(){super(new Ac(90,1,.5,500)),this.isPointLightShadow=!0}},Pc=class extends _c{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fc=class extends Ec{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends Sc{constructor(){super(new Fc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lc=class extends _c{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Rc=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},zc=new WeakMap,Bc=class extends uc{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&I(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&I(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sc.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{zc.has(a)===!0?(r&&r(zc.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return sc.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),zc.set(s,t),sc.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});sc.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vc=-90,Hc=1,Uc=class extends qn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ac(Vc,Hc,e,t);r.layers=this.layers,this.add(r);let i=new Ac(Vc,Hc,e,t);i.layers=this.layers,this.add(i);let a=new Ac(Vc,Hc,e,t);a.layers=this.layers,this.add(a);let o=new Ac(Vc,Hc,e,t);o.layers=this.layers,this.add(o);let s=new Ac(Vc,Hc,e,t);s.layers=this.layers,this.add(s);let c=new Ac(Vc,Hc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wc=class extends Ac{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Gc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){Xt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;Xt.multiplyQuaternionsFlat(e,a,e,t,e,n),Xt.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Kc=`\\[\\]\\.:\\/`,qc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Jc=`[^\\[\\]\\.:\\/]`,Yc=`[^`+Kc.replace(`\\.`,``)+`]`,Xc=`((?:WC+[\\/:])*)`.replace(`WC`,Jc),Zc=`(WCOD+)?`.replace(`WCOD`,Yc),Qc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Jc),$c=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Jc),el=RegExp(`^`+Xc+Zc+Qc+$c+`$`),tl=[`material`,`materials`,`bones`,`map`],nl=class{constructor(e,t,n){let r=n||rl.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rl=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(qc,``)}static parseTrackName(e){let t=el.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tl.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rl.Composite=nl,rl.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rl.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rl.prototype.GetterByBindingType=[rl.prototype._getValue_direct,rl.prototype._getValue_array,rl.prototype._getValue_arrayElement,rl.prototype._getValue_toArray],rl.prototype.SetterByBindingTypeAndVersioning=[[rl.prototype._setValue_direct,rl.prototype._setValue_direct_setNeedsUpdate,rl.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rl.prototype._setValue_array,rl.prototype._setValue_array_setNeedsUpdate,rl.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rl.prototype._setValue_arrayElement,rl.prototype._setValue_arrayElement_setNeedsUpdate,rl.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rl.prototype._setValue_fromArray,rl.prototype._setValue_fromArray_setNeedsUpdate,rl.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var il=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:et,endingEnd:et};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Je,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case it:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case rt:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===Ye;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=tt,r.endingEnd=tt):(r.endingStart=e?this.zeroSlopeAtStart?tt:et:nt,r.endingEnd=t?this.zeroSlopeAtEnd?tt:et:nt)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},al=new Float32Array(1),ol=class extends Ct{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if(u=a[e],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new Gc(rl.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Hs(new Float32Array(2),new Float32Array(2),1,al),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?ic.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?rt:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new il(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?ic.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},sl=new H,cl=class{constructor(e,t,n=0,r=1/0){this.ray=new Ei(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new jn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return sl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sl),this}intersectObject(e,t=!0,n=[]){return ul(e,this,n,t),n.sort(ll),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ul(e[r],this,n,t);return n.sort(ll),n}};function ll(e,t){return e.distance-t.distance}function ul(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ul(r[e],t,n,!0)}}var dl=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=R(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(R(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function fl(e,t,n,r){let i=pl(r);switch(n){case ae:return e*t;case le:case ue:return e*t/i.components*i.byteLength;case de:case fe:return e*t*2/i.components*i.byteLength;case oe:return e*t*3/i.components*i.byteLength;case se:case pe:return e*t*4/i.components*i.byteLength;case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:case xe:return Math.max(e,16)*Math.max(t,8)/4;case ve:case be:return Math.max(e,8)*Math.max(t,8)/2;case Se:case Ce:case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case we:case De:case Oe:case ke:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ae:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case je:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ne:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Fe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case P:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ie:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Le:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Re:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case F:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ze:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Be:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ve:case He:case Ue:return Math.ceil(e/4)*Math.ceil(t/4)*16;case We:case Ge:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ke:case qe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function pl(e){switch(e){case T:case E:return{byteLength:1,components:1};case O:case D:case M:return{byteLength:2,components:1};case ee:case te:return{byteLength:2,components:4};case A:case k:case j:return{byteLength:4,components:1};case re:case ie:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ml(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hl(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var gl={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},_l={basic:{uniforms:Ss([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:gl.meshbasic_vert,fragmentShader:gl.meshbasic_frag},lambert:{uniforms:Ss([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:gl.meshlambert_vert,fragmentShader:gl.meshlambert_frag},phong:{uniforms:Ss([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gl.meshphong_vert,fragmentShader:gl.meshphong_frag},standard:{uniforms:Ss([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gl.meshphysical_vert,fragmentShader:gl.meshphysical_frag},toon:{uniforms:Ss([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new W(0)}}]),vertexShader:gl.meshtoon_vert,fragmentShader:gl.meshtoon_frag},matcap:{uniforms:Ss([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:gl.meshmatcap_vert,fragmentShader:gl.meshmatcap_frag},points:{uniforms:Ss([J.points,J.fog]),vertexShader:gl.points_vert,fragmentShader:gl.points_frag},dashed:{uniforms:Ss([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gl.linedashed_vert,fragmentShader:gl.linedashed_frag},depth:{uniforms:Ss([J.common,J.displacementmap]),vertexShader:gl.depth_vert,fragmentShader:gl.depth_frag},normal:{uniforms:Ss([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:gl.meshnormal_vert,fragmentShader:gl.meshnormal_frag},sprite:{uniforms:Ss([J.sprite,J.fog]),vertexShader:gl.sprite_vert,fragmentShader:gl.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gl.background_vert,fragmentShader:gl.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:gl.backgroundCube_vert,fragmentShader:gl.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gl.cube_vert,fragmentShader:gl.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gl.equirect_vert,fragmentShader:gl.equirect_frag},distance:{uniforms:Ss([J.common,J.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gl.distance_vert,fragmentShader:gl.distance_frag},shadow:{uniforms:Ss([J.lights,J.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:gl.shadow_vert,fragmentShader:gl.shadow_frag}};_l.physical={uniforms:Ss([_l.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:gl.meshphysical_vert,fragmentShader:gl.meshphysical_frag};var vl={r:0,b:0,g:0},yl=new H,bl=new $t;bl.set(-1,0,0,0,1,0,0,0,1);function xl(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new Ua(1,1,1),new ks({name:`BackgroundCubeMaterial`,uniforms:xs(_l.backgroundCube.uniforms),vertexShader:_l.backgroundCube.vertexShader,fragmentShader:_l.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yl.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bl),l.material.toneMapped=an.getTransfer(i.colorSpace)!==lt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new ms(2,2),new ks({name:`BackgroundMaterial`,uniforms:xs(_l.background.uniforms),vertexShader:_l.background.vertexShader,fragmentShader:_l.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=an.getTransfer(i.colorSpace)!==lt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(vl,Ts(e)),n.buffers.color.setClear(vl.r,vl.g,vl.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Sl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Cl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wl(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Tl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ri,s=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var El=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ra(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ua(5,5,5),i=new ks({name:`CubemapFromEquirect`,uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=S),new Uc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Dl=256,Ol=3,kl=20,Al=256,jl=16,Ml=3,Nl=new V,Pl=new W,Fl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Uc(1,10,null),this._boxMesh=new K(new Ua(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Nl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Pl));let h=new Uc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dl,Gt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Dl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Il(e,!1,!1),n=Math.log2(e)-Ol;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Il(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rl(),this._integrationMaterial=zl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/jl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ml)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Al*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Il(e,t,n){return new El(e,{minFilter:w,generateMipmaps:t,type:M,colorSpace:st,depthBuffer:n})}function Ll(e,t,n){return new ks({name:e,uniforms:t,vertexShader:gl.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Rl(){return Ll(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Al}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zl(){return Ll(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bl(){return Ll(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Vl(){return Ll(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hl(){return Ll(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ul(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new El(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Fl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Fl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Wl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Gl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Lr:Ir)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Kl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ql(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Jl(e,t,n){let r=new WeakMap,i=new gn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new yn(h,p,m,u);g.type=j,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Yl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Xl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Zl(e,t,n,r,i,a){let o=new vn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Yr;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new As({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new Fc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new vn(t,n,{type:M,depthBuffer:!1,stencilBuffer:!1}),c=new vn(t,n,{type:M,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ba(t,n),a===!0&&(l.format=ce,l.type=ne)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},an.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Xl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ql=new hn,$l=new Ba(1,1),eu=new Va(1),tu=new yn,nu=new bn,ru=new Ra,iu=[],au=[],ou=new Float32Array(16),su=new Float32Array(9),cu=new Float32Array(4);function lu(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=iu[i];if(a===void 0&&(a=new Float32Array(i),iu[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function uu(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function du(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fu(e,t){let n=au[t];n===void 0&&(n=new Int32Array(t),au[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(uu(n,t))return;e.uniform2fv(this.addr,t),du(n,t)}}function hu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(uu(n,t))return;e.uniform3fv(this.addr,t),du(n,t)}}function gu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(uu(n,t))return;e.uniform4fv(this.addr,t),du(n,t)}}function _u(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(uu(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),du(n,t)}else{if(uu(n,r))return;cu.set(r),e.uniformMatrix2fv(this.addr,!1,cu),du(n,r)}}function vu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(uu(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),du(n,t)}else{if(uu(n,r))return;su.set(r),e.uniformMatrix3fv(this.addr,!1,su),du(n,r)}}function yu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(uu(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),du(n,t)}else{if(uu(n,r))return;ou.set(r),e.uniformMatrix4fv(this.addr,!1,ou),du(n,r)}}function bu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(uu(n,t))return;e.uniform2iv(this.addr,t),du(n,t)}}function Su(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(uu(n,t))return;e.uniform3iv(this.addr,t),du(n,t)}}function Cu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(uu(n,t))return;e.uniform4iv(this.addr,t),du(n,t)}}function wu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(uu(n,t))return;e.uniform2uiv(this.addr,t),du(n,t)}}function Eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(uu(n,t))return;e.uniform3uiv(this.addr,t),du(n,t)}}function Du(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(uu(n,t))return;e.uniform4uiv(this.addr,t),du(n,t)}}function Ou(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ku(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ou($l):Ql,n.setTexture2D(t||a,i)}function Au(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||nu,i)}function ju(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ou(eu):ru,n.setTextureCube(t||a,i)}function Mu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tu,i)}function Nu(e){switch(e){case 5126:return pu;case 35664:return mu;case 35665:return hu;case 35666:return gu;case 35674:return _u;case 35675:return vu;case 35676:return yu;case 5124:case 35670:return bu;case 35667:case 35671:return xu;case 35668:case 35672:return Su;case 35669:case 35673:return Cu;case 5125:return wu;case 36294:return Tu;case 36295:return Eu;case 36296:return Du;case 35678:case 36198:case 36298:case 36306:case 35682:return ku;case 35679:case 36299:case 36307:return Au;case 35680:case 36300:case 36308:case 36293:return ju;case 36289:case 36303:case 36311:case 36292:return Mu}}function Pu(e,t){e.uniform1fv(this.addr,t)}function Fu(e,t){let n=lu(t,this.size,2);e.uniform2fv(this.addr,n)}function Iu(e,t){let n=lu(t,this.size,3);e.uniform3fv(this.addr,n)}function Lu(e,t){let n=lu(t,this.size,4);e.uniform4fv(this.addr,n)}function Ru(e,t){let n=lu(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zu(e,t){let n=lu(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Bu(e,t){let n=lu(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Vu(e,t){e.uniform1iv(this.addr,t)}function Hu(e,t){e.uniform2iv(this.addr,t)}function Uu(e,t){e.uniform3iv(this.addr,t)}function Wu(e,t){e.uniform4iv(this.addr,t)}function Gu(e,t){e.uniform1uiv(this.addr,t)}function Ku(e,t){e.uniform2uiv(this.addr,t)}function qu(e,t){e.uniform3uiv(this.addr,t)}function Ju(e,t){e.uniform4uiv(this.addr,t)}function Yu(e,t,n){let r=this.cache,i=t.length,a=fu(n,i);uu(r,a)||(e.uniform1iv(this.addr,a),du(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ou($l):Ql;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Xu(e,t,n){let r=this.cache,i=t.length,a=fu(n,i);uu(r,a)||(e.uniform1iv(this.addr,a),du(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||nu,a[e])}function Zu(e,t,n){let r=this.cache,i=t.length,a=fu(n,i);uu(r,a)||(e.uniform1iv(this.addr,a),du(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ou(eu):ru;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Qu(e,t,n){let r=this.cache,i=t.length,a=fu(n,i);uu(r,a)||(e.uniform1iv(this.addr,a),du(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tu,a[e])}function $u(e){switch(e){case 5126:return Pu;case 35664:return Fu;case 35665:return Iu;case 35666:return Lu;case 35674:return Ru;case 35675:return zu;case 35676:return Bu;case 5124:case 35670:return Vu;case 35667:case 35671:return Hu;case 35668:case 35672:return Uu;case 35669:case 35673:return Wu;case 5125:return Gu;case 36294:return Ku;case 36295:return qu;case 36296:return Ju;case 35678:case 36198:case 36298:case 36306:case 35682:return Yu;case 35679:case 36299:case 36307:return Xu;case 35680:case 36300:case 36308:case 36293:return Zu;case 36289:case 36303:case 36311:case 36292:return Qu}}var ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nu(t.type)}},td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$u(t.type)}},nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rd=/(\w+)(\])?(\[|\.)?/g;function id(e,t){e.seq.push(t),e.map[t.id]=t}function ad(e,t,n){let r=e.name,i=r.length;for(rd.lastIndex=0;;){let a=rd.exec(r),o=rd.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){id(n,l===void 0?new ed(s,e,t):new td(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nd(s),id(n,e)),n=e}}}var od=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ad(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sd(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cd=37297,ld=0;function ud(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var dd=new $t;function fd(e){an._getMatrix(dd,an.workingColorSpace,e);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(an.getTransfer(e)){case ct:return[t,`LinearTransferOETF`];case lt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pd(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ud(e.getShaderSource(t),r)}return i}function md(e,t){let n=fd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var hd={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function gd(e,t){let n=hd[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var _d=new V;function vd(){return an.getLuminanceCoefficients(_d),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_d.x.toFixed(4)}, ${_d.y.toFixed(4)}, ${_d.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function yd(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Sd).join(`
`)}function bd(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function xd(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Sd(e){return e!==``}function Cd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Td=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(e){return e.replace(Td,Dd)}function Dd(e,t){let n=gl[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ed(n)}var Od=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(e){return e.replace(Od,Ad)}function Ad(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function jd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Md={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Nd(e){return Md[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Pd={302:`ENVMAP_MODE_REFRACTION`};function Fd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Pd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Id={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ld(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Id[e.combine]||`ENVMAP_BLENDING_NONE`}function Rd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Nd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Fd(n),d=Ld(n),f=yd(n),p=bd(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sd).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sd).join(`
`),g.length>0&&(g+=`
`)):(h=[jd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Sd).join(`
`),g=[jd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gl.tonemapping_pars_fragment,n.toneMapping===0?``:gd(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gl.colorspace_pars_fragment,md(`linearToOutputTexel`,n.outputColorSpace),vd(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sd).join(`
`)),o=Ed(o),o=Cd(o,n),o=wd(o,n),s=Ed(s),s=Cd(s,n),s=wd(s,n),o=kd(o),s=kd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=sd(i,i.VERTEX_SHADER,v),x=sd(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=pd(i,b,`vertex`),n=pd(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new od(i,m),w=xd(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,cd)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ld++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var zd=0,Bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vd(e),t.set(e,n)),n}},Vd=class{constructor(e){this.id=zd++,this.code=e,this.usedTimes=0}};function Hd(e){return e===1030||e===37490||e===36285}function Ud(e,t,n,r,i,a){let o=new jn,s=new Bd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=_l[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:N,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&Hd(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(N||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&an.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&an.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=_l[t];n=Es.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Rd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Wd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Gd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Kd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function qd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Gd),r.length>1&&r.sort(t||Kd),i.length>1&&i.sort(t||Kd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Jd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new qd,e.set(t,[i])):n>=r.length?(i=new qd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Yd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Xd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Zd=0;function Qd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function $d(e){let t=new Yd,n=Xd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new H,o=new H;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Qd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Zd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ef(e){let t=new $d(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function tf(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ef(e),t.set(n,[a])):r>=i.length?(a=new ef(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var nf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,af=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],of=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],sf=new H,cf=new V,lf=new V;function uf(e,t,n){let r=new ma,i=new B,a=new B,o=new gn,s=new Ns,c=new Ps,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ks({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:nf,fragmentShader:rf}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Yr;m.setAttribute(`position`,new Fr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new vn(i.x,i.y,{format:de,type:M,minFilter:S,magFilter:S,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ba(i.x,i.y,j),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=N,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y}else l.isPointLight?(d.map=new El(i.x),d.map.depthTexture=new Va(i.x,A)):(d.map=new vn(i.x,i.y),d.map.depthTexture=new Ba(i.x,i.y,A)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=N,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),cf.setFromMatrixPosition(l.matrixWorld),e.position.copy(cf),lf.copy(e.position),lf.add(af[t]),e.up.copy(of[t]),e.lookAt(lf),e.updateMatrixWorld(),n.makeTranslation(-cf.x,-cf.y,-cf.z),sf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(sf,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new vn(i.x,i.y,{format:de,type:M}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function df(e,t){function n(){let t=!1,n=new gn,r=null,i=new gn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=St[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ee=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new gn().fromArray(ae),N=new gn().fromArray(oe);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(ee&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+M-1),re!==t&&(e.activeTexture(t),re=t)}function Te(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+M-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Be(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:Ve}}function ff(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):ht(`canvas`)}function D(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ct:an.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),le(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function le(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[g]:e.REPEAT,[_]:e.CLAMP_TO_EDGE,[v]:e.MIRRORED_REPEAT},he={[y]:e.NEAREST,[b]:e.NEAREST_MIPMAP_NEAREST,[x]:e.NEAREST_MIPMAP_LINEAR,[S]:e.LINEAR,[C]:e.LINEAR_MIPMAP_NEAREST,[w]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=de(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=an.getPrimaries(an.workingColorSpace),r=o.colorSpace===``?null:an.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=je(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=ee(o,t);if(o.isDepthTexture)m=M(o.format===ce,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&be(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=fl(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=fl(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Me(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=Me(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=an.getPrimaries(an.workingColorSpace),r=o.colorSpace===``?null:an.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=je(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=ee(o,h);_e(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===ce,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=Oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(i.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(an.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ue;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ke(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}m.clear(),d.clear()}}function pf(e,t){function n(n,r=``){let i,a=an.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var mf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hf=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ks({vertexShader:mf,fragmentShader:hf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends Ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new gf,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,E=new Ac;E.viewport=new gn;let D=new Ac;D.viewport=new gn;let O=[E,D],k=new Wc,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Yn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Yn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Yn,b[e]=t),t.getHandSpace()};function ee(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}j=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ce:N,a=_.stencil?ne:A);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new vn(d.textureWidth,d.textureHeight,{format:se,type:T,depthTexture:new Ba(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vn(f.framebufferWidth,f.framebufferHeight,{format:se,type:T,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(j!==k.near||M!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),j=k.near,M=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ie(k,i);for(let e=0;e<a.length;e++)ie(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,k,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Dt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let oe=null;function le(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new Ac,o.layers.enable(n),o.viewport=new gn,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ha,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ue=new ml;ue.setAnimationLoop(le),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},vf=new H,yf=new $t;yf.set(-1,0,0,0,1,0,0,0,1);function bf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ts(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(vf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(yf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function xf(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Sf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cf=null;function wf(){return Cf===null&&(Cf=new Qi(Sf,16,16,de,M),Cf.name=`DFG_LUT`,Cf.minFilter=S,Cf.magFilter=S,Cf.wrapS=_,Cf.wrapT=_,Cf.generateMipmaps=!1,Cf.needsUpdate=!0),Cf}var Tf=class{constructor(e={}){let{canvas:t=gt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=T}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([pe,fe,ue]),g=new Set([T,A,O,ne,ee,te]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,k=!1,j=null,re=null,ie=null,ae=null;this._outputColorSpace=ot;let oe=0,se=0,N=null,ce=-1,le=null,de=new gn,me=new gn,he=null,ge=new W(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new gn(0,0,ve,ye),we=new gn(0,0,ve,ye),Te=!1,Ee=new ma,De=new ga,Oe=!1,ke=!1,Ae=new H,je=new V,Me=new gn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),L(`WebGLRenderer: `+e.message),e}function at(){Le=new Wl(P),Le.init(),nt=new pf(P,Le),Re=new wl(P,Le,e,nt),F=new df(P,Le),Re.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),re=P.createFramebuffer(),ie=P.createFramebuffer(),ae=P.createFramebuffer(),ze=new ql(P),Be=new Wd,Ve=new ff(P,Le,F,Be,Re,nt,ze),He=new Ul(D),Ue=new hl(P),rt=new Sl(P,Ue),We=new Gl(P,Ue,ze,rt),Ge=new Yl(P,We,Ue,rt,ze),$e=new Jl(P,Re,Ve),Xe=new Tl(Be),Ke=new Ud(D,He,Le,Re,rt,Xe),qe=new bf(D,Be),Je=new Jd,Ye=new tf(Le),Qe=new xl(D,He,F,Ge,p,s),Ze=new uf(D,Ge,Re),it=new xf(P,ze,Re,F),et=new Cl(P,Le,ze),tt=new Kl(P,Le,ze),ze.programs=Ke.programs,D.capabilities=Re,D.extensions=Le,D.properties=Be,D.renderLists=Je,D.shadowMap=Ze,D.state=F,D.info=ze}m!==1009&&(E=new Zl(m,t.width,t.height,o,r,i));let st=new _f(D,P);this.xr=st,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){st.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(de.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),Qe.dispose(),Je.dispose(),Ye.dispose(),Ve.dispose(),Be.dispose(),He.dispose(),Ge.dispose(),We.dispose(),rt.dispose(),it.dispose(),Ke.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,bt),st.removeEventListener(`sessionend`,St),Ct.stop()};function ct(e){e.preventDefault(),vt(`WebGLRenderer: Context Lost.`),k=!0}function lt(){vt(`WebGLRenderer: Context Restored.`),k=!1;let e=ze.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;at(),ze.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function ut(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),pt(t)}function pt(e){mt(e),Be.remove(e)}function mt(e){let t=Be.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Nt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=Ue.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=Be.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),Oe===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),x=Ye.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),j!==null&&j.updateLights(x.state.lightsArray),ke=this.localClippingEnabled,Oe=Xe.init(this.clippingPlanes,ke),Oe===!0&&Xe.setGlobalState(this.clippingPlanes,t),j!==null&&Ze.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),x=C.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Be.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function yt(e){_t&&_t(e)}function bt(){Ct.stop()}function St(){Ct.start()}let Ct=new ml;Ct.setAnimationLoop(yt),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){_t=e,st.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},st.addEventListener(`sessionstart`,bt),st.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;j!==null&&j.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=E!==null&&(N===null||n)&&E.begin(D,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,N),x=Ye.get(e,C.length),x.init(t),x.state.textureUnits=Ve.getTextureUnits(),C.push(x),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,ft,t.reversedDepth),ke=this.localClippingEnabled,Oe=Xe.init(this.clippingPlanes,ke),b=Je.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,D.sortObjects)}wt(e,t,0,D.sortObjects),b.finish(),j!==null&&j.updateLights(x.state.lightsArray),D.sortObjects===!0&&b.sort(xe,Se),Pe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Pe&&Qe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Xe.beginShadows();let i=x.state.shadowsArray;if(Ze.render(i,e,t),Oe===!0&&Xe.endShadows(),(r&&E.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);Pe&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(b,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Pe&&Qe.render(e),Tt(b,e,t)}N!==null&&se===0&&(Ve.updateMultisampleRenderTarget(N),Ve.updateRenderTargetMipmap(N)),r&&E.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),rt.resetDefaultState(),ce=-1,le=null,C.pop(),C.length>0?(x=C[C.length-1],Ve.setTextureUnits(x.state.textureUnits),Oe===!0&&Xe.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,j!==null&&j.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ge.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Me.z,s,t)}}else a.visible&&b.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Oe===!0&&Xe.setGlobalState(D.clippingPlanes,n),r&&F.viewport(de.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new vn(1,1,{generateMipmaps:!0,type:e?M:T,minFilter:w,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),l=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(ge),_e=D.getClearAlpha(),_e<1&&D.setClearColor(0xffffff,.5),D.clear(),Pe&&Qe.render(n);let u=D.toneMapping;D.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Oe===!0&&Xe.setGlobalState(D.clippingPlanes,r),Dt(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,l),D.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),D.toneMapping=u}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function R(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Ne);let r=Be.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Mt(e,s),d}else s.uniforms=Ke.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,D),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Mt(e,s),r.needsLights=Ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=R(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=Be.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function jt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=od.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Mt(e,t){let n=Be.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?D.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:an.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Be.get(r),b=x.state.lights;if(Oe===!0&&(ke===!0||e!==le)){let t=e===le&&r.id===ce;Xe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===R(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?At(r,t,i,s,h):kt(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,w,v));let T=!1,E=!1,O=!1,k=w.getUniforms(),A=v.uniforms;if(F.useProgram(w.program)&&(T=!0,E=!0,O=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(P,`projectionMatrix`,e.projectionMatrix),k.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&k.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,E=!0,O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(P,`sunShadowMap`,b.state.sunShadowMap,Ve),b.state.directionalShadowMap.length>0&&k.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,Ve),b.state.spotShadowMap.length>0&&k.setValue(P,`spotShadowMap`,b.state.spotShadowMap,Ve),b.state.pointShadowMap.length>0&&k.setValue(P,`pointShadowMap`,b.state.pointShadowMap,Ve)),i.isSkinnedMesh){k.setOptional(P,i,`bindMatrix`),k.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(P,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(k.setOptional(P,i,`batchingTexture`),k.setValue(P,`batchingTexture`,i._matricesTexture,Ve),k.setOptional(P,i,`batchingIdTexture`),k.setValue(P,`batchingIdTexture`,i._indirectTexture,Ve),k.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(P,`batchingColorTexture`,i._colorsTexture,Ve));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&$e.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=wf()),E){if(k.setValue(P,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&Pt(A,O),a&&r.fog===!0&&qe.refreshFogUniforms(A,a),qe.refreshMaterialUniforms(A,r,be,ye,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}od.upload(P,jt(v),A,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(od.upload(P,jt(v),A,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(P,`center`,i.center),k.setValue(P,`modelViewMatrix`,i.modelViewMatrix),k.setValue(P,`normalMatrix`,i.normalMatrix),k.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,w),it.bind(n,w)}}return w}function Pt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Be.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Be.get(e.texture).__webglTexture=t,Be.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Be.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=Be.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(de),F.scissor(me),F.setScissorTest(he),ce=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,Be.get(e.texture).__webglTexture,Be.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Be.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Be.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?Be.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else de.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=re),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(de),F.scissor(me),F.setScissorTest(he),i){let r=Be.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Be.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Be.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function It(e){let t=Be.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=N===null?null:Be.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:Be.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await xt(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Be.get(e),r=Be.get(t),h=Be.get(n.__renderTarget),g=Be.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Be.has(e)){let n=Be.get(e),r=Be.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ie),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){Be.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){oe=0,se=0,N=null,F.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ft}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}},Ef={zh:{name:`宠物纪念角`,dedication:`小小的爱 永恒的安息`,northeastLawn:`东北绿地`,front:`正面`,side:`侧面`,overhead:`俯视`,eye:`人视`,addedInscriptions:[`窗边的午后，仍有你的位置。`,`谢谢你总是跑来迎接我。`,`愿你安睡，梦里有暖阳。`,`每次风吹过草地，我都会想起你。`,`那条散步的小路，我还会走。`,`我记得你把头轻轻靠过来。`,`星光落下时，愿它照着你的路。`,`晚安，愿你的梦里都是喜欢的地方。`]},en:{name:`Pet Memorial`,dedication:`Little loves, eternal rest`,northeastLawn:`Northeast Lawn`,front:`Front`,side:`Side`,overhead:`Overhead`,eye:`Eye level`,addedInscriptions:[`There is still a place for you by the afternoon window.`,`Thank you for always running to greet me.`,`Sleep gently, with sunshine in your dreams.`,`When the wind crosses the grass, I think of you.`,`I still take the little path we walked together.`,`I remember how gently you leaned your head against me.`,`May the starlight shine on your path.`,`Good night. May you dream of all your favorite places.`]},ja:{name:`ペット慰霊の庭`,dedication:`小さな愛に 永遠の安らぎを`,northeastLawn:`北東の芝生`,front:`正面`,side:`側面`,overhead:`俯瞰`,eye:`目線`,addedInscriptions:[`午後の窓辺には、今もきみの場所がある。`,`いつも駆け寄ってくれて、ありがとう。`,`陽だまりの夢を見ながら、ゆっくりおやすみ。`,`草の上を風がわたるたび、きみを思い出す。`,`一緒に散歩した小道を、今も歩いているよ。`,`そっと頭を寄せてくれたこと、覚えているよ。`,`星の光が、きみの道を照らしますように。`,`おやすみ。大好きな場所の夢を見てね。`]}},Df=r===`en`||r===`ja`?Ef[r]:{...Ef.zh,name:a(Ef.zh.name),northeastLawn:a(Ef.zh.northeastLawn),front:a(Ef.zh.front),side:a(Ef.zh.side),overhead:a(Ef.zh.overhead),eye:a(Ef.zh.eye),addedInscriptions:Ef.zh.addedInscriptions.map(e=>a(e))},Of={name:Ef.zh.name,dedication:Ef.zh.dedication},kf=`Asia/Tokyo`,Af={x:-5,z:-36,width:20.43,depth:14.32,ridge:13.51},Y=Af.x,jf=Af.z+Af.depth/2,Mf=-27.6,X=1.2,Nf={x:Y,z:12},Z={entry:{west:-16,east:6,north:9,south:15},gate:{west:-7.2,east:-2.8,north:6,south:9},plazaSouth:{west:-15,east:5,north:-4,south:6},plazaAxis:{west:-8.2,east:-1.8,north:-12,south:-4},plazaWest:{west:-15,east:-12.2,north:-12,south:-4},plazaEast:{west:2.2,east:5,north:-12,south:-4},forecourt:{west:-16,east:6,north:-25,south:-12},stairs:{west:-7.8,east:-2.2,north:Mf,south:-25},landing:{west:-14.5,east:4.5,north:jf+.45,south:Mf},threshold:{west:-7.1,east:-2.9,north:jf-.45,south:jf+.45},hall:{west:-14.05,east:4.05,north:-38,south:jf-.45},hallWest:{west:-14.05,east:-9.4,north:-41,south:-38},hallEast:{west:-.6,east:4.05,north:-41,south:-38},rear:{west:-14.05,east:4.05,north:-42.03,south:-41}},Pf={terrace:{west:Y-Af.width/2,east:Y+Af.width/2,north:-27.88,south:-25.88,height:.4},ding:{x:Y,z:-17.6,baseWidth:2.74,baseHeight:.5},incense:{x:Y,z:-24.04,baseWidth:1.94,baseDepth:1.32,stand:{x:Y,z:-23.07}}},Ff={bell:{x:-9.45,z:-8},censer:{x:-1.34,z:-8,stand:{x:-2.16,z:-8}}},If={bell:{west:-11.9,east:-8.5,north:-11.7,south:-4.3},censer:{west:-1.5,east:1.9,north:-11.7,south:-4.3},altar:{west:-9.1,east:-.9,north:-40.7,south:-38.3}},Lf=7.2,Rf=.9,zf={x:Y,y:2.1,z:-39.5},Bf={west:-7.15,east:-2.85,north:-37.35,south:-36.35},Vf=[-8.6,-1.4].map(e=>({west:e-.33,east:e+.33,north:-37.1,south:-36.44})),Hf=[Bf,...Vf],Uf={west:7,east:13,north:-64,south:23},Wf={west:-34,east:-25,north:-31,south:-21},Gf={west:Uf.west,east:Uf.east,north:-23,south:-21},Kf={west:16,east:32,north:-39,south:-18},qf={west:-35,east:-19,north:-35,south:-12},Jf={name:Df.name,west:16,east:30,north:-14,south:2},Yf={west:16,east:20,north:Kf.south,south:Jf.north},Xf={name:Df.northeastLawn,west:16,east:29,north:-54,south:-43},Zf={name:a(`西南预留`),west:-35,east:-19,north:1,south:12},Qf=[Xf],$f=a(`神社区`),ep=1.3,tp=1.2,np=.32*ep,Q={gate:{x:-20.85,z:10.05,scale:ep,postSpacing:2.56*ep,footing:.48*ep},hall:{x:-32.06,z:8.25,scale:ep,width:3.56*ep,depth:2.62*ep},basin:{x:-25.9,z:5.08,scale:tp,rimHeight:.75},offering:{x:-29.98,z:8.25,width:.94,depth:.71,height:.75,base:np}},rp={x:Q.offering.x+Q.offering.depth/2+.5+.16,z:Q.offering.z},ip={west:Q.hall.x-1.58*ep,east:Q.hall.x+1.58*ep+.8,north:Q.hall.z-Q.hall.width/2-.08*ep,south:Q.hall.z+Q.hall.width/2+.08*ep,height:np,apronLength:.8},ap=-28.57,op=.86,sp={width:.25,depth:.24},cp={x:1.8/(2*op+sp.width),y:1.9/1.5175,z:1.3},lp=.31,up={west:-28.78,east:-27.22,westTaperEnd:-29.22,eastTaperStart:-25.93,width:3.6,rackSetback:1.2},dp={x:ap,scale:cp,roofDepth:lp,postOffset:op,footing:sp,racks:[1,-1].map(e=>({x:ap,z:Q.offering.z+e*(up.width/2+up.rackSetback+lp*cp.z/2),yaw:e>0?Math.PI:0}))},fp={west:up.westTaperEnd,east:up.eastTaperStart,north:Q.offering.z-up.width/2,south:Q.offering.z+up.width/2},pp=dp.racks.map(({x:e,z:t})=>({west:e-1.29,east:e+1.29,north:t<Q.offering.z?t+.2:fp.south-.16,south:t<Q.offering.z?fp.north+.16:t-.2})),mp={west:Zf.east,east:Z.entry.west,north:9,south:11.1},hp=[mp,{west:-24.05,east:mp.west,north:9,south:11.1},{west:-25.7,east:-24.05,north:7.6,south:11.1},{west:-27,east:-25.7,north:7.18,south:9.32},{west:-30.8,east:-27,north:6,south:10.5}],gp={east:hp[2].east-.12,west:hp[2].west+.08};function _p(e){let t=Math.max(0,Math.min(1,(gp.east-e)/(gp.east-gp.west)));return Q.gate.z+(Q.offering.z-Q.gate.z)*t*t*(3-2*t)}var vp=[-1,1].map(e=>({x:-26.5,z:Q.offering.z+e*1.74})),yp=[[-33.5,2.56,4.84,1.45],[-31.73,3.26,5.6,1.53],[-29.38,2.77,4.15,1.3],[-27.85,3.35,3.5,1.06],[-34.1,10.45,4.54,1.15],[-32.48,11.18,3.45,.83],[-24.05,5.47,3.37,.93],[-23.25,7.25,2.97,.87],[-19.72,6.35,3.63,.89]],bp={west:-22.45,east:-20.15,north:Zf.north,south:9},xp={west:-26.9,east:-24.9,north:5.8,south:7.6},Sp={x:16.54,z:-16.58,width:3.03,height:1.75,yaw:Math.PI-.3},Cp={x:19.6,north:-17.3,south:-14.3,height:.75},wp=[[[19.18,-11.18,-1.48],[21.54,-11.52,-2.83],[19.62,-8.82,-1.38],[21.94,-9.12,-.27]],[[24.01,-11.08,2.94],[26.43,-11.21,1.36],[24.21,-8.85,.24],[26.52,-8.64,1.4]],[[19.04,-5.45,-1.39],[21.43,-5.81,-.32],[19.88,-2.81,-1.56],[22.02,-3.06,.18]],[[24.11,-5.23,.34],[26.56,-5.63,1.35],[24.67,-2.62,.08],[26.98,-3.18,1.44]]].flatMap(e=>e.map(([e,t,n])=>({x:e,z:t,yaw:n})));function Tp({x:e,z:t,yaw:n}){return{x:e-.26*Math.cos(n)+.51*Math.sin(n),z:t+.26*Math.sin(n)+.51*Math.cos(n)}}var Ep=[{kind:`cat`,x:20.69,z:-7.1,yaw:-.65},{kind:`dog`,x:25.69,z:-7.26,yaw:.72},{kind:`turtle`,x:23.51,z:-.97,yaw:.2}],Dp=1.2,Op=[{x:17.46,z:-12.72},{x:17.24,z:-9.54},{x:17.38,z:-5.66},{x:17.68,z:-2.47},{x:19.38,z:-.18},{x:23.15,z:.65},{x:26.52,z:.12},{x:28.59,z:-1.88},{x:29.06,z:-5.56},{x:28.82,z:-9.1},{x:28.12,z:-12.1},{x:25.59,z:-13.27},{x:21.5,z:-13.31},{x:19.3,z:-13.15}],kp=[{x:18.64,z:-18},{x:18.61,z:-16.45},{x:18.48,z:-14.98},{x:18.05,z:-13.79},Op[0]],Ap=[Yf],jp=[{name:a(`碑位地块`),west:19,east:29,north:-36,south:-28,height:.42},{name:a(`灯区`),west:24,east:29,north:-25,south:-21,height:.3},{name:a(`纸礼点`),west:19,east:22,north:-25,south:-21,height:.3}],Mp={x:-29.5,z:-33.4},Np={west:-31.55,east:-27.45,north:-35.45,south:-31.35},Pp=[{bounds:Np,height:0,entries:[{x:-29.5,z:Np.south,width:4.1,yaw:0},{x:-29.5,z:Np.north,width:4.1,yaw:Math.PI},{x:Np.west,z:-33.4,width:4.1,yaw:-Math.PI/2},{x:Np.east,z:-33.4,width:4.1,yaw:Math.PI/2}]},{bounds:Z.rear,height:X,entries:[{x:-12.2,z:Z.rear.south,width:4.6,yaw:0},{x:2.2,z:Z.rear.south,width:4.6,yaw:0}]},{bounds:{west:Kf.west,east:Kf.east,north:-38.1,south:-36.28},height:0,entries:[{x:17.64,z:-36.28,width:3.28,yaw:0},{x:30.55,z:-36.28,width:2.9,yaw:0},{x:24,z:-38.1,width:16,yaw:Math.PI}]}],Fp={columnBay:3,eavesHeight:2.3,ridgeHeight:3.6,seatHeight:.41},Ip=Fp.columnBay/2,Lp=[Mp.x-Ip,Mp.x+Ip].flatMap(e=>[Mp.z-Ip,Mp.z+Ip].map(t=>({west:e-.2,east:e+.2,north:t-.2,south:t+.2}))),Rp=[-1,1].map(e=>{let t=Mp.x+e*1.07;return{west:t-.19,east:t+.19,north:Mp.z-1.45,south:Mp.z-.48}}),zp={west:-32,east:-27,north:-20,south:-17};function Bp(e,t){return t.x>=e.west&&t.x<=e.east&&t.z>=e.north&&t.z<=e.south}function Vp(e,t){let n=Math.max(e.west,t.west),r=Math.min(e.east,t.east),i=Math.max(e.north,t.north),a=Math.min(e.south,t.south);return n>=r||i>=a?[e]:[{...e,south:i},{...e,north:a},{west:e.west,east:n,north:i,south:a},{west:r,east:e.east,north:i,south:a}].filter(e=>e.west<e.east&&e.north<e.south)}var Hp=[{west:6,east:Gf.west,north:Gf.north,south:Gf.south},Gf,{west:Gf.east,east:Kf.west,north:Gf.north,south:Gf.south},{west:16,east:20,north:Xf.south,south:Kf.north},{west:qf.east,east:Z.forecourt.west,north:-24.5,south:-20},{west:-23,east:-19,north:qf.south,south:Zf.north}],Up=(e,t)=>({west:e.west-t,east:e.east+t,north:e.north-t,south:e.south+t}),Wp=[Up(Wf,.28),Pp[0].bounds,zp,...[...Lp,...Rp].map(e=>Up(e,.28))].reduce((e,t)=>e.flatMap(e=>Vp(e,t)),[qf]),Gp=[...jp,Pp[2].bounds].reduce((e,t)=>e.flatMap(e=>Vp(e,t)),[Kf]);function Kp(e,t,n){let r=Math.abs(Math.cos(e.yaw)),i=Math.abs(Math.sin(e.yaw)),a=(t*r+n*i)/2,o=(t*i+n*r)/2;return{west:e.x-a,east:e.x+a,north:e.z-o,south:e.z+o}}var qp=[Kp(Sp,Sp.width,.31),{west:Cp.x-.14,east:Cp.x+.14,north:Cp.north,south:Cp.south},...wp.flatMap(e=>[Kp(e,.69,.49),Kp({...Tp(e),yaw:0},.35,.35)]),...Ep.map(e=>Kp(e,.83,.67))].reduce((e,t)=>e.flatMap(e=>Vp(e,Up(t,.2))),[Yf,Jf]),{gate:Jp,basin:Yp}=Q,Xp=[...[-1,1].map(e=>{let t=Jp.z+e*Jp.postSpacing/2;return{west:Jp.x-Jp.footing/2,east:Jp.x+Jp.footing/2,north:t-Jp.footing/2,south:t+Jp.footing/2}}),...[...vp,{x:-27.62,z:5.66}].map(({x:e,z:t})=>Kp({x:e,z:t,yaw:0},.74,.74)),...yp.map(([e,t])=>Kp({x:e,z:t,yaw:0},.24,.24)),ip,{west:Yp.x-1.09*Yp.scale,east:Yp.x+1.09*Yp.scale,north:Yp.z-.83*Yp.scale,south:Yp.z+.83*Yp.scale},...dp.racks.flatMap(({x:e,z:t,yaw:n})=>{let{scale:r,postOffset:i,footing:a}=dp,o=Math.sin(n),s=Math.cos(n),c=(a.width*r.x*Math.abs(s)+a.depth*r.z*Math.abs(o))/2,l=(a.width*r.x*Math.abs(o)+a.depth*r.z*Math.abs(s))/2;return[-i,i].map(n=>{let i=e+n*r.x*s,a=t-n*r.x*o;return{west:i-c,east:i+c,north:a-l,south:a+l}})})].reduce((e,t)=>e.flatMap(e=>Vp(e,Up(t,.22))),[...hp,bp,xp,fp,...pp]),Zp=Hf.reduce((e,t)=>e.flatMap(e=>Vp(e,Up(t,.28))),[Z.hall]),Qp=new Set([Z.landing,Z.threshold,...Zp,Z.hallWest,Z.hallEast,Z.rear]),{ding:$p,incense:em}=Pf,tm=[{west:$p.x-$p.baseWidth/2-.1,east:$p.x+$p.baseWidth/2+.1,north:$p.z-$p.baseWidth/2-.1,south:$p.z+$p.baseWidth/2+.1},{west:em.x-em.baseWidth/2-.1,east:em.x+em.baseWidth/2+.1,north:em.z-em.baseDepth/2-.1,south:em.z+em.baseDepth/2+.1}].reduce((e,t)=>e.flatMap(e=>Vp(e,t)),[Z.forecourt]),nm=[...Object.values(Z).filter(e=>e!==Z.hall&&e!==Z.rear&&e!==Z.forecourt),...tm,...Zp,...Hp,...Wp,zp,...Gp,...qp,...Qf,...Xp];function rm(e,t){return e===Z.stairs?X*(-25-t)/2.6000000000000014:Qp.has(e)?X:0}function im(e){let t=nm.find(t=>Bp(t,e));return t?rm(t,e.z):0}var am=[{bounds:Jf,name:Jf.name},{bounds:Zf,name:$f},...Qf.map(e=>({bounds:e,name:e.name})),{bounds:Gf,name:a(`北桥`)},{bounds:Kf,name:a(`纪念园`)},{bounds:qf,name:a(`听水亭·水边`)},{bounds:Z.entry,name:a(`南入口`)},{bounds:Z.gate,name:a(`山门`)},...[Z.plazaSouth,Z.plazaAxis,Z.plazaWest,Z.plazaEast].map(e=>({bounds:e,name:a(`广场·钟炉`)})),{bounds:Z.forecourt,name:a(`殿前庭`)},{bounds:Z.stairs,name:a(`大殿台阶`)},{bounds:Z.landing,name:a(`殿前平台`)},...[Z.threshold,Z.hall,Z.hallWest,Z.hallEast,Z.rear].map(e=>({bounds:e,name:a(`大雄宝殿`)}))];function om(e){return am.find(({bounds:t})=>Bp(t,e))?.name??a(`园区步道`)}function sm(e,t){let n=Math.max(e.west,t.west),r=Math.min(e.east,t.east),i=Math.max(e.north,t.north),a=Math.min(e.south,t.south);if(!(r<n||a<i||r===n&&a===i))return{x:(n+r)/2,z:(i+a)/2}}function cm(e,t){let n=nm.find(t=>Bp(t,e)),r=nm.find(e=>Bp(e,t));if(!n||!r)return[];let i=[{rect:n,path:[]}],a=new Set([n]);for(let{rect:e,path:n}of i){if(e===r)return[...n,t];for(let t of nm){if(a.has(t))continue;let r=sm(e,t);r&&(a.add(t),i.push({rect:t,path:[...n,r]}))}}return[]}function lm(e,t,n){let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.055));t/=r,n/=r;for(let i=0;i<r;i++){let r={x:e.x+t,z:e.z+n};nm.some(e=>Bp(e,r))?(e.x=r.x,e.z=r.z):(t&&nm.some(t=>Bp(t,{x:r.x,z:e.z}))&&(e.x=r.x),n&&nm.some(t=>Bp(t,{x:e.x,z:r.z}))&&(e.z=r.z))}}var um=Q.gate,dm=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),fm={outside:{x:um.x+1.5,z:um.z},center:{x:um.x,z:um.z},inside:{x:um.x-1.5,z:um.z},basin:{x:Q.basin.x,z:Q.basin.z+1.72*Q.basin.scale},worship:rp,ema:{x:dp.x,z:(pp[0].north+pp[0].south)/2}},pm=({x:e,z:t})=>e<um.x&&t>=5.7&&t<=11.65,mm=({x:e,z:t})=>e>=rp.x-1.6&&e<=um.x+4.1&&t>=4.25&&t<=12.4,hm=e=>nm.some(t=>Bp(t,e));function gm(e){if(!mm(e))return;if(hm(e))return e;let t=1.45,n;for(let r of Xp){let i=Math.min(.08,(r.east-r.west)/2,(r.south-r.north)/2),a=Math.min(r.east-i,Math.max(r.west+i,e.x)),o=Math.min(r.south-i,Math.max(r.north+i,e.z)),s=dm(e,{x:a,z:o});s<t&&(t=s,n={x:a,z:o})}return n}function _m(e,t){let n=Math.ceil(dm(e,t)/.045);for(let r=1;r<n;r++){let i=r/n;if(!hm({x:e.x+(t.x-e.x)*i,z:e.z+(t.z-e.z)*i}))return!1}return!0}function vm(e,t){let n=cm(e,t);if(!n.length||n.length===1)return n;let r=[],i=e;for(let e=0;e<n.length;){let t=n.length-1;for(;t>e&&!_m(i,n[t]);)t--;i=n[t],r.push(i),e=t+1}return r}var ym=[-23.65,-24.13,-24.53,-24.92,-25.32,-25.72,-26.2,-26.77,-27.22].map(e=>({x:e,z:_p(e)}));function bm(e,t){let n=[];for(let r of t){let t=n.at(-1)??e;if(dm(t,r)<.001)continue;let i=_m(t,r)?[r]:vm(t,r);if(!i.length)return[];n.push(...i)}return n}function xm(e,t){if(dm(e,t)<1.2)return vm(e,t);let n=Math.min(e.x,t.x)+.1,r=Math.max(e.x,t.x)-.1,i=ym.filter(e=>e.x>n&&e.x<r);e.x<t.x&&i.reverse();let a=bm(e,[...i,t]);return a.length?a:vm(e,t)}function Sm(e,t){let n=pm(e),r=pm(t);if(n&&r)return xm(e,t);if(!n&&!r)return vm(e,t);let i=n?t:e,a=n?e:t,o=[fm.outside,fm.center,fm.inside],s=n?xm(a,fm.inside):xm(fm.inside,a);if(!s.length&&dm(a,fm.inside)>.001)return vm(e,t);if(!n){let n=bm(i,o);return n.length?[...n,...s]:vm(e,t)}let c=bm(fm.inside,[fm.center,fm.outside,i]);return c.length?[...s,...c]:vm(e,t)}function Cm(){let e=[],t,n=!1,r=0,i,a=!1,o=!1;function s(){e.length=0,t=void 0,r=0,i=void 0,a=!1,o=!1}function c(r,s,c){if(t&&n&&c&&e.length&&dm(t,s)<.3)return t;c&&!hm(s)&&(s=gm(s)??s);let l=c?Sm(r,s):cm(r,s);if(l.length)return e.splice(0,e.length,...l),t=s,n=c,i=void 0,a=!1,o=!1,t}function l(c,l,u,d){if(!e.length||l<=0||!t)return d;if(n&&e.length===1&&dm(c,t)<=.25)return s(),d;let f=e[0].x-c.x,p=e[0].z-c.z;if(Math.hypot(f,p)>.015){let e=Math.atan2(f,p)-d,t=Math.atan2(Math.sin(e),Math.cos(e));d+=Math.max(-l*7,Math.min(l*7,t))}let m=dm(c,t),h=e.length===1?5*Math.min(1,Math.max(.3,m)):5;r+=(h-r)*(1-Math.exp(-l*9));let g=r*l,_={x:c.x,z:c.z};for(;e.length&&g>0;){let t=e[0],n=dm(c,t);if(n<1e-7){e.shift();continue}let r=Math.min(n,g);if(lm(c,(t.x-c.x)*r/n,(t.z-c.z)*r/n),dm(c,t)>.012||r<n)break;c.x=t.x,c.z=t.z,e.shift(),g-=n}if(!e.length)s();else if(dm(_,c)>.003)i=void 0,a=!1;else if(i??=u,u-i>=1e3){let l=a?[]:n?Sm(c,t):cm(c,t);l.length?(e.splice(0,e.length,...l),a=!0,i=u,r=0):(s(),o=!0)}return d}return{steps:e,start:c,advance:l,cancel:s,failed:()=>o}}var wm={garden:{name:`全园总览`,target:[-3,0,-19],offset:[-16,93,63]},gate:{name:`山门`,target:[-5,3.35,7.5],offset:[0,.8,15.5]},plaza:{name:`广场·钟炉`,target:[-5,2.85,-13],offset:[0,3.7,18.1]},censer:{name:`大香炉近景`,target:[.2,1.01,-8],offset:[1.9,2.4,3.2]},hall:{name:`大雄宝殿`,target:[-5,2,-34],offset:[-13,25,28]},prayer:{name:`殿内正面礼拜`,target:[-5,2.82,-37.9],offset:[0,.84,8.25],interior:!0},side:{name:`殿内侧面`,target:[-5,2.95,-37.2],offset:[8.4,.62,2],interior:!0},statue:{name:`主尊近景`,target:[-5,3.65,-39.5],offset:[0,.32,5.55],interior:!0},memorial:{name:`纪念园`,target:[24,.25,-28.5],offset:[-7,24,14]},memorialStones:{name:`纪念园 · 碑位`,target:[23.9,.86,-30.35],offset:[-2.15,2.35,4.8]},memorialPaper:{name:`纪念园 · 纸礼`,target:[20.5,.12,-22.75],offset:[1.46,1.55,2.85]},waterside:{name:`听水亭·水边`,target:[-29.4,1,-26.8],offset:[7,18,18]},pavilion:{name:`听水亭·正面`,target:[-29.5,1.44,-30.6],offset:[2.9,2,10.3]},pond:{name:`听水亭·池面`,target:[-29.55,-.37,-26.1],offset:[4.55,4.22,5.5]},outlook:{name:`望星台`,target:[-29.45,.3,-19.1],offset:[5.12,3.63,5.2]},riverPath:{name:`河边小径`,target:[6.8,.1,-21.35],offset:[-5,5.06,8.2]},petStones:{name:`${Df.name} · ${Df.front}`,target:[22.2,.45,-11.05],offset:[1.2,6.1,13]},petSide:{name:`${Df.name} · ${Df.side}`,target:[22,.45,-11.8],offset:[13.1,5.2,3.1]},petOverhead:{name:`${Df.name} · ${Df.overhead}`,target:[22,0,-11.45],offset:[0,17.1,.025]},petEye:{name:`${Df.name} · ${Df.eye}`,target:[22.2,.75,-11.3],offset:[7.8,.85,9.9],fixedEyeHeight:!0},southwest:{name:`西南预留`,target:[-27,0,6],offset:[-9,18,17]},northeast:{name:Df.northeastLawn,target:[22.5,0,-48.5],offset:[-4,15,11]}},Tm={garden:`全园总览`,gate:`山门`,hall:`大雄宝殿`,shrineOverhead:`神社`,memorial:`纪念园`,petStones:`宠物纪念角`,waterside:`听水亭`};function Em(e,t){for(let[t,n]of Object.entries(Tm))e.add(new Option(a(n),t));if(new URLSearchParams(window.location.search).get(`debugViews`)===`1`)for(let[n,r]of Object.entries(t))Object.hasOwn(Tm,n)||e.add(new Option(a(r.name),n))}var Dm={zh:[`基线 · 正面`,`基线 · 侧面`,`基线 · 俯视`,`基线 · 人视`],en:[`Baseline · Front`,`Baseline · Side`,`Baseline · Overhead`,`Baseline · Eye level`],ja:[`基準 · 正面`,`基準 · 側面`,`基準 · 俯瞰`,`基準 · 目線`]},Om=document.documentElement.lang.split(`-`)[0],[km,Am,jm,Mm]=Om===`en`?Dm.en:Om===`ja`?Dm.ja:Dm.zh,Nm={frameworkFront:{name:km,eye:[-5,5.1,-3.5],target:[-5,5.2,-33],fov:39,scaleAt:[-3.4,-23]},frameworkSide:{name:Am,eye:[15.25,8.25,-21.65],target:[-3.8,3.6,-33.8],fov:62,scaleAt:[3,-24.1]},frameworkOverhead:{name:jm,eye:[-2,160,-20.5],target:[-2,0,-20.5],fov:35,northUp:!0,scaleAt:[-3.4,-23]},frameworkEye:{name:Mm,eye:[-5,1.6,12],target:[-5,4.2,-34],fov:46,scaleAt:[-3.42,-2.5]}},Pm=1.65,Fm={zh:[`神社 · 鸟居正面`,`神社 · 入口望鸟居`,`神社 · 区域俯视`,`神社 · 全园俯视`],en:[`Shrine · Torii`,`Shrine · From entrance`,`Shrine · Precinct`,`Shrine · Garden`],ja:[`神社 · 鳥居正面`,`神社 · 入口から`,`神社 · 境内俯瞰`,`神社 · 全園俯瞰`]},Im=Om===`en`?Fm.en:Om===`ja`?Fm.ja:Fm.zh,Lm={shrineTorii:{name:Im[0],eye:[-15.3,1.6,10.05],target:[-21,1.52,10.05],fov:42,scaleAt:[-20.1,9.46]},shrineEntry:{name:Im[1],eye:[-8.8,1.6,13.15],target:[-21.6,1.42,9.8],fov:40,scaleAt:[-19.8,9.63]},shrineOverhead:{name:Im[2],eye:[-15.2,16.8,18.8],target:[-26.3,.5,7.05],fov:40,scaleAt:[-28.65,8.15]},shrineGarden:{name:Im[3],eye:[-2,135,-21],target:[-2,0,-21],fov:38,northUp:!0,scaleAt:[-28.65,8.15]}},Rm={stone:0xa39c8d,dampStone:7829613,wood:4995116,woodShade:3746852,gravel:0xaca392,tile:4606282,tileLight:6316381,paving:0xb5aa97,soil:9077099,moss:6713685,water:5334368,shallows:7175528,bronze:4412234,lamp:0xd8a46d},zm=(e,t)=>new q({color:e,roughness:t}),Bm=zm(Rm.stone,.94),Vm=zm(Rm.dampStone,.9),$=zm(Rm.wood,.88),Hm=zm(Rm.woodShade,.95),Um=new q({color:Rm.tile,roughness:.88,side:2}),Wm=zm(Rm.tileLight,.92),Gm=zm(Rm.moss,.99),Km=e=>`vec3(`+new W(e).toArray().map(e=>e.toFixed(6)).join(`,`)+`)`,qm=`
  float gardenHash(vec2 q) {
    vec3 p = fract(vec3(q.xyx)*.1031);
    p += dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float gardenNoise(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.0-2.0*f);
    return mix(mix(gardenHash(i),gardenHash(i+vec2(1,0)),f.x),
      mix(gardenHash(i+vec2(0,1)),gardenHash(i+vec2(1,1)),f.x),f.y);
  }
  vec3 soilAndMoss(vec2 p) {
    float mossCoverage = .72*gardenNoise(p*.32)+.28*gardenNoise(p*1.5);
    return mix(${Km(Rm.soil)},${Km(Rm.moss)},smoothstep(.29,.72,mossCoverage)) *
      (.91+.16*gardenNoise(p*3.0));
  }
`;function Jm(e,t,n){return e.customProgramCacheKey=()=>`framework-`+t,e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 gardenPosition;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 gardenLocal = vec4(transformed,1.0);
#ifdef USE_INSTANCING
  gardenLocal = instanceMatrix * gardenLocal;
#endif
gardenPosition = (modelMatrix * gardenLocal).xyz;`),e.fragmentShader=`varying vec3 gardenPosition;
`+qm+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
vec2 p = gardenPosition.xz;
`+n)},e}var Ym=Jm(zm(Rm.soil,1),`terrain`,`
  vec3 grass = soilAndMoss(p);
  float meadow = smoothstep(.32,.68,gardenNoise(p*.58+12.3));
  float grit = smoothstep(.63,.84,gardenHash(floor(p*19.0)));
  float brokenEdge = smoothstep(.44,.71,gardenNoise(p*1.84+4.2));
  vec3 pebbles = mix(${Km(Rm.soil)},${Km(Rm.gravel)},.36+.38*grit);
  grass *= mix(.83,1.10,meadow);
  grass = mix(grass,${Km(5070918)},.30*meadow*brokenEdge);
  diffuseColor.rgb = mix(grass,pebbles,brokenEdge*(1.0-meadow)*.39);
`),Xm=Jm(zm(Rm.soil,1),`terrain-compact`,`
  vec3 grass = soilAndMoss(p);
  float edge = smoothstep(.62,.83,gardenHash(floor(p*5.6)));
  diffuseColor.rgb = mix(grass,${Km(Rm.gravel)},edge*.12);
`),Zm=Jm(zm(Rm.stone,.93),`bank`,`
  float dry = smoothstep(-.20,.24,gardenPosition.y+(gardenNoise(p*4.2)-.5)*.20);
  diffuseColor.rgb = mix(${Km(Rm.dampStone)},${Km(Rm.stone)},dry);
  diffuseColor.rgb *= .91+.15*gardenNoise(p*3.2);
`),Qm=e=>new q({color:e,roughness:.9}),$m=Qm(4796712),eh=Qm(6308919),th=Qm(3548446);Qm(8618365),Qm(0xc1ac8e);var nh=Qm(8745035),rh={box:new Ua,column:new Ga(.5,.5,1,12),footing:new Ga(.37,.5,1,8),bowl:new Ga(.5,.29,1,10),tile:new Ga(.5,.5,1,6),pad:new Ga(.43,.5,1,16)};function ih(e,t=!0){let n=new U;n.name=e;let r=new Map,i=new qn,a=new V(0,1,0);function o(e,t){let n=r.get(e);n||r.set(e,n=new Map);let a=n.get(t);a||n.set(t,a=[]),i.updateMatrix(),a.push(i.matrix.clone())}function s(e,t,n,r,a,s,c,l,u=0){i.position.set(n,r,a),i.scale.set(s,c,l),i.rotation.set(0,u,0),o(e,t)}function c(e,t,n,r,s,c=s){let l=r.clone().sub(n);i.position.copy(n).lerp(r,.5),i.scale.set(s,l.length(),c),i.quaternion.setFromUnitVectors(a,l.normalize()),o(e,t)}function l(){for(let[e,i]of r)for(let[r,a]of i){let i=new ua(rh[e],r,a.length);a.forEach((e,t)=>i.setMatrixAt(t,e)),i.instanceMatrix.needsUpdate=!0,i.castShadow=t,i.receiveShadow=!0,n.add(i)}return n}return{part:s,segment:c,finish:l}}function ah({width:e,depth:t,y:n,lift:r=0},i,a){let o=[[-e,t],[e,t],[e,-t],[-e,-t]],[s,c]=o[i],[l,u]=o[(i+1)%4];return new V(z.lerp(s,l,a),n+r*Math.abs(2*a-1)**3,z.lerp(c,u,a))}function oh(e,t=!0){let n=[],r=[],i=ih(`TileRibs`,!1);for(let a=0;a<4;a++){let o=n.length/3;for(let t of e)for(let e=0;e<=20;e++)n.push(...ah(t,a,e/20).toArray());for(let t=0;t<e.length-1;t++)for(let e=0;e<20;e++){let n=o+t*21+e,i=n+20+1;r.push(n,n+1,i+1,n,i+1,i)}if(t){let t=ah(e[0],a,0).distanceTo(ah(e[0],a,1)),n=Math.ceil(t/.27);for(let t=0;t<n;t++){let r=(t+.5)/n,o=e.map(e=>ah(e,a,r).add(new V(0,.022,0)));o[0].lerp(o[1],.11);for(let e=1;e<o.length;e++){if(o[e-1].distanceToSquared(o[e])<1e-4)continue;let n=(t+a)%5==0?Wm:Um;i.segment(`tile`,n,o[e-1],o[e],.075)}}}}let a=new Yr;a.setAttribute(`position`,new G(n,3)),a.setIndex(r),a.computeVertexNormals();let o=new K(a,Um);o.castShadow=o.receiveShadow=!0;let s=new U;return s.add(o),t&&s.add(i.finish()),s}function sh(e,t,n,r,i,a,o,s){let c=new K(new Ua(a,o,s),t);return c.position.set(n,r,i),c.castShadow=c.receiveShadow=!0,e.add(c),c}function ch(){let e=new U;e.name=`MountainGate`;let t=new U;t.name=`GatePosts`;let n=new U;n.name=`GateCanopy`,e.add(t,n);for(let e of[-4.3,-2.8,2.8,4.3])for(let r of[-1,1])sh(t,Bm,e,.12,r,.62,.24,.62),sh(t,$,e,2.055,r,.48,3.63,.48),sh(n,Hm,e,3.96,r,.68,.22,.65);for(let e of[-1,1])sh(n,$,0,4.02,e,9.25,.3,.43),sh(n,$,0,4.28,e,9.76,.24,.57);return sh(n,Hm,0,4.5,0,10.55,.13,4.12),n.add(oh([{width:5.6,depth:2.38,y:4.5,lift:.34},{width:4.97,depth:2.05,y:4.78,lift:.18},{width:3.73,depth:1.4,y:5.57,lift:.04},{width:3.73,depth:0,y:6.94}])),sh(n,Um,0,6.99,0,7.52,.1,.21),{model:e,posts:t,canopy:n}}var lh=2.58;function uh(){let e=new U;e.name=`BronzeBell`;let t=new q({color:Rm.bronze,metalness:.48,roughness:.48}),n=new q({color:5531227,metalness:.45,roughness:.46}),r=new K(new ps([[.55,-2.31],[.6,-2.31],[.597,-2.24],[.549,-2.14],[.491,-1.96],[.447,-1.69],[.434,-1.39],[.424,-1.02],[.4,-.68],[.346,-.42],[.26,-.29],[.125,-.26],[0,-.26],[0,-.37],[.16,-.39],[.28,-.49],[.328,-.71],[.355,-1.03],[.365,-1.4],[.374,-1.69],[.412,-1.95],[.469,-2.14],[.544,-2.24],[.55,-2.31]].map(([e,t])=>new B(e,t)),72),t);r.name=`BellShell`,e.add(r);for(let[t,r]of[[.545,-2.16],[.449,-1.72],[.43,-1.28],[.372,-.55]]){let i=new K(new ys(t,.014,8,72),n);i.rotation.x=Math.PI/2,i.position.y=r,e.add(i)}let i=new K(new ys(.126,.037,12,40),t);i.position.y=-.163,e.add(i);let a=new qn;return a.name=`HangPoint`,e.add(a),e.scale.set(.86/1.2,1.51/2.31,.86/1.2),e}function dh(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Yr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=fh(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=fh(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function fh(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Fr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function ph(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function mh(e){let t=new Map,n=new Map,r=e.clone();return hh(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function hh(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)hh(e.children[r],t.children[r],n)}var gh=class extends uc{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ch(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new Fh(e)}),this.register(function(e){return new Ih(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Oh(e)}),this.register(function(e){return new kh(e)}),this.register(function(e){return new Ah(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new jh(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Mh(e)}),this.register(function(e){return new bh(e)}),this.register(function(e){return new Lh(e,yh.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Lh(e,yh.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Rh(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Rc.extractUrlBase(e);a=Rc.resolveURL(t,this.path)}else a=Rc.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new pc(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===zh){try{a[yh.KHR_BINARY_GLTF]=new Hh(e)}catch(e){r&&r(e);return}i=JSON.parse(a[yh.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new mg(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case yh.KHR_MATERIALS_UNLIT:a[t]=new xh;break;case yh.KHR_DRACO_MESH_COMPRESSION:a[t]=new Uh(i,this.dracoLoader);break;case yh.KHR_TEXTURE_TRANSFORM:a[t]=new Wh;break;case yh.KHR_MESH_QUANTIZATION:a[t]=new Gh;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function _h(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function vh(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var yh={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},bh=class{constructor(e){this.parser=e,this.name=yh.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],st);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Lc(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Pc(s),o.distance=c;break;case`spot`:o=new Mc(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),og(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},xh=class{constructor(){this.name=yh.KHR_MATERIALS_UNLIT}getMaterialType(){return Di}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],st),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ot))}return Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ch=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_DISPERSION}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Eh=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Dh=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_SHEEN}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],st)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ot)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_VOLUME}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],st),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_IOR}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_SPECULAR}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],st),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ot)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=yh.EXT_MATERIALS_BUMP}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Nh=class{constructor(e){this.parser=e,this.name=yh.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return vh(this.parser,e,this.name)===null?null:js}extendMaterialParams(e,t){let n=vh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Ph=class{constructor(e){this.parser=e,this.name=yh.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Fh=class{constructor(e){this.parser=e,this.name=yh.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ih=class{constructor(e){this.parser=e,this.name=yh.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Lh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Rh=class{constructor(e){this.name=yh.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Yh.TRIANGLES&&e.mode!==Yh.TRIANGLE_STRIP&&e.mode!==Yh.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new H,n=new V,a=new Xt,s=new V(1,1,1),c=new ua(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new na(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Yr,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new na(t.array,t.itemSize,t.normalized))}qn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},zh=`glTF`,Bh=12,Vh={JSON:0x4e4f534a,BIN:5130562},Hh=class{constructor(e){this.name=yh.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bh),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zh)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Bh,i=new DataView(e,Bh),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Vh.JSON){let r=new Uint8Array(e,Bh+a,t);this.content=n.decode(r)}else if(r===Vh.BIN){let n=Bh+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Uh=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=yh.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=eg[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=eg[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Xh[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,st,n)})})}},Wh=class{constructor(){this.name=yh.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gh=class{constructor(){this.name=yh.KHR_MESH_QUANTIZATION}},Kh=class extends Bs{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},qh=new Xt,Jh=class extends Kh{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return qh.fromArray(i).normalize().toArray(i),i}},Yh={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xh={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zh={9728:y,9729:S,9984:b,9985:C,9986:x,9987:w},Qh={33071:_,33648:v,10497:g},$h={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eg={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},tg={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ng={CUBICSPLINE:void 0,LINEAR:Ze,STEP:Xe},rg={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function ig(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new q({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function ag(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function og(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function sg(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function cg(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function lg(e){let t,n=e.extensions&&e.extensions[yh.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+ug(n.attributes):e.indices+`:`+ug(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+ug(e.targets[n]);return t}function ug(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function dg(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function fg(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var pg=new H,mg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _h,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new gc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pc(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return ag(i,a,r),og(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yh.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Rc.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=$h[r.type],t=Xh[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Fr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=$h[r.type],o=Xh[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Xr(f,u/s),t.cache.add(n,c)),p=new $r(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Fr(f,a,d);if(r.sparse!==void 0){let t=$h.SCALAR,n=Xh[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Fr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Zh[n.magFilter]||1006,t.minFilter=Zh[n.minFilter]||1008,t.wrapS=Qh[n.wrapS]||1e3,t.wrapT=Qh[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new hn(e);t.needsUpdate=!0,n(t)}),t.load(Rc.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),og(e,a),e.userData.mimeType=a.mimeType||fg(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[yh.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[yh.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[yh.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ja,ai.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _a,ai.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return q}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[yh.KHR_MATERIALS_UNLIT]){let e=r[yh.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],st),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ot)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||rg.OPAQUE;if(l===rg.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===rg.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Di&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Di&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Di){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],st)}return i.emissiveTexture!==void 0&&a!==Di&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ot)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),og(n,i),t.associations.set(n,{materials:e}),i.extensions&&ag(r,n,i),n})}createUniqueName(e){let t=rl.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[yh.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return gg(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=lg(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[yh.KHR_DRACO_MESH_COMPRESSION]?i(o):gg(new Yr,o,t),o.mode===Yh.TRIANGLE_STRIP?e=e.then(e=>ph(e,1)):o.mode===Yh.TRIANGLE_FAN&&(e=e.then(e=>ph(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?ig(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Yh.TRIANGLES||u.mode===Yh.TRIANGLE_STRIP||u.mode===Yh.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Xi(l,f):new K(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Yh.LINES)d=new ka(l,f);else if(u.mode===Yh.LINE_STRIP)d=new Ta(l,f);else if(u.mode===Yh.LINE_LOOP)d=new Aa(l,f);else if(u.mode===Yh.POINTS)d=new Ia(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&cg(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),og(d,i),u.extensions&&ag(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&ag(r,c[0],i),c[0];let l=new U;i.extensions&&ag(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Ac(z.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Fc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),og(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new H;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ta(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ic(i,void 0,l);return og(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,pg)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Zi:t.length>1?new U:t.length===1?t[0]:new qn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),og(o,i),i.extensions&&ag(n,o,i),i.matrix!==void 0){let e=new H;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new U;n.name&&(i.name=r.createUniqueName(n.name)),og(i,n),n.extensions&&ag(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(mh(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ai||e instanceof hn)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}tg[i.path]===tg.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(tg[i.path]){case tg.weights:l=$s;break;case tg.rotation:l=tc;break;case tg.translation:case tg.scale:l=rc;break;default:l=n.itemSize===1?$s:rc}let u=r.interpolation===void 0?Ze:ng[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+tg[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=dg(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof tc?Jh:Kh)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hg(e,t,n){let r=t.attributes,i=new _r;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=dg(Xh[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=dg(Xh[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Vr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function gg(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=eg[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return an.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${an.workingColorSpace}" not supported.`),og(e,t),hg(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:sg(e,t.targets,n)})}function _g(e,t=1/0){let n=new Map,r=new H;e.updateWorldMatrix(!0,!0),r.copy(e.matrixWorld).invert();let i=new H;e.traverseVisible(e=>{if(!(e instanceof K)||Array.isArray(e.material)||!e.material.visible||e.material.transparent)return;let a=e,{geometry:o,material:s,castShadow:c,receiveShadow:l}=a;i.multiplyMatrices(r,a.matrixWorld);let u=Math.floor(i.elements[12]/t),d=Math.floor(i.elements[14]/t),f=Object.keys(o.attributes).sort().join(`,`),p=[u,d,s.id,c,l,!!o.index,f].join(`/`),m=n.get(p);m?m.push(a):n.set(p,[a])});for(let t of n.values()){if(t.length<2)continue;let n=t.map(e=>e.geometry.clone().applyMatrix4(i.multiplyMatrices(r,e.matrixWorld))),a=dh(n);if(n.forEach(e=>e.dispose()),!a)continue;a.computeBoundingSphere();let o=t[0],s=new K(a,o.material);s.castShadow=o.castShadow,s.receiveShadow=o.receiveShadow,e.add(s),t.forEach(e=>e.removeFromParent())}}var vg=(e,t=.8)=>new q({color:e,roughness:t}),yg=vg(3753278,.56),bg=vg(9405040,.88),xg=vg(7629659,.83),Sg=vg(6310709),Cg=vg(5792072,.91),wg=vg(7238489,.91),Tg=vg(0xb59991,.84),Eg=vg(0xc2b6a2,.86),Dg=vg(9666655,.91),Og=new vs(1,12,7),kg=new vs(1,9,5),Ag={orange:{profile:[[0,.012],[.047,.005],[.075,.025],[.093,.056],[.098,.097],[.085,.138],[.058,.159],[.033,.166],[0,.161]],colors:[0xaa7748,0xba8751,0xa36e42,0xb47f4a],tip:.163,lobes:.012},apple:{profile:[[0,.014],[.044,.006],[.071,.018],[.093,.062],[.099,.107],[.094,.137],[.074,.157],[.046,.159],[.022,.145],[0,.14]],colors:[9590860,0xa06352,9525060,0xab735d],tip:.147,lobes:.049},pear:{profile:[[0,.009],[.045,.006],[.071,.021],[.087,.052],[.086,.089],[.069,.126],[.048,.155],[.037,.19],[.028,.216],[.015,.224],[0,.221]],colors:[9278304,0x989867,0xa6a16a,8620889],tip:.223,lobes:.031}};function jg(e,t=40){return new ps(e.map(([e,t])=>new B(e,t)),t)}function Mg(e,t,n,r=0,i=0,a=0){let o=new K(t,n);return o.position.set(r,i,a),o.receiveShadow=!0,e.add(o),o}function Ng(e,t,n){let r=new ks({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 spot;
      void main(){spot=uv*2.0-1.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 spot;
      void main(){gl_FragColor=vec4(.08,.059,.043,.32*(1.0-smoothstep(.23,1.0,length(spot))));}`});Mg(e,new ms(t*2,n*2),r,0,.002,0).rotation.x=-Math.PI/2}function Pg(e,t,n,r){Mg(e,new bs(new ro(t),12,n,5,!1),r)}function Fg(e,t,n,r,i,a){let o=Mg(e,kg,a,t,n,r);o.scale.set(.068,.013,.025),o.rotation.set(.38,i,.28)}function Ig(e){let t=jg(e.profile,28),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getZ(t),a=n.getY(t),o=1+Math.cos(Math.atan2(r,i)*5+a*12)*e.lobes;n.setXYZ(t,r*o,a,i*o)}return t.computeVertexNormals(),t}function Lg(e,t=!1){let n=new U;n.name=`OfferingPlate-${e}`,Ng(n,.22,.14);let r=t?.175:0,i=Mg(n,jg([[0,.009],[.118,.009],[.132,.022],[.122,.052],[.062,.077],[.054,.137],[.073,.163],[.163,.191],[.205,.215],[.226,.24],[.222,.253],[.207,.254],[.185,.23],[.135,.212],[.071,.205],[0,.202]].map(([e,t])=>[e,t+r*z.smoothstep(t,.045,.15)])),yg);i.scale.z=t?.61:1;let{colors:a,tip:o}=Ag[e],s=Ig(Ag[e]),c=t?[[-.124,.21,.005,.86],[.104,.208,.01,.9],[.013,.322,-.061,.89]]:[[-.094,.214,.052,.94],[.103,.216,.035,.91],[.005,.216,-.101,.9],[.018,.334,-.001,.88]];for(let[t,[i,l,u,d]]of c.entries()){let c=new U;c.position.set(i,l+r,u),c.scale.setScalar(d),c.rotation.set(.08*Math.cos(t*3),t*1.17,.12*Math.sin(t*2.8)),n.add(c),Mg(c,s,vg(a[t],.76));let f=e===`orange`?.012:.035,p=Mg(c,new Ga(.006,.008,f,8),Sg,0,o+f*.36,0);p.rotation.z=.21,(t===0&&e!==`apple`||e===`orange`&&t===3)&&Fg(c,.045,o+.011,.004,-.32,Cg)}return n}function Rg(e,t,n,r,i){let a=new U;a.position.copy(t),a.rotation.set(.58+r*.1,.85*r,.36-r*.5),a.scale.setScalar(n),e.add(a);for(let e=0;e<5;e++){let t=e*Math.PI*2/5,n=Mg(a,Og,i,Math.cos(t)*.036,.009,Math.sin(t)*.036);n.scale.set(.034,.013,.023),n.rotation.y=-t}Mg(a,Og,Dg,0,.027,0).scale.set(.02,.013,.02)}function zg(e){let t=new U;t.name=e<0?`OfferingVase-West`:`OfferingVase-East`,Ng(t,.19,.16),Mg(t,jg([[0,.005],[.1,.005],[.107,.019],[.109,.052],[.146,.127],[.154,.214],[.14,.295],[.108,.355],[.075,.392],[.063,.454],[.067,.486],[.081,.505],[.082,.523],[.07,.534],[.054,.534],[.05,.515],[.051,.486],[.045,.449],[.057,.388],[0,.381]]),bg),Mg(t,jg([[.109,.036],[.113,.046],[.111,.055]]),xg),Mg(t,jg([[.079,.502],[.083,.515],[.079,.526]]),xg);let n=new U;[[-.171,1.11,.022],[.152,.994,.085],[.047,1.217,-.021]].forEach(([t,r,i],a)=>{let o=new V(t*e,r,i);if(Pg(n,[new V(0,.47,0),new V(t*.28*e,.738,i*.24),new V(t*.71*e,r-.139,i*.63),o],.008,Sg),Fg(n,t*.54*e-.03,.707+a*.075,i*.48,.6*e,Cg),Fg(n,t*.78*e+.027,r-.16,i*.72,-.64*e,wg),Rg(n,o,1-a*.1,a,a===1?Eg:Tg),a!==1){let t=o.clone().add(new V(e*.078,-.078,.023));Pg(n,[o.clone().add(new V(0,-.174,0)),t.clone().add(new V(-e*.021,-.034,0)),t],.0047,Sg),Rg(n,t,.48,a+1,Eg)}});let r=new Map;n.updateMatrixWorld(!0),n.traverse(e=>{if(!(e instanceof K)||Array.isArray(e.material))return;let t=r.get(e.material)??[];t.push(e.geometry.clone().applyMatrix4(e.matrixWorld)),r.set(e.material,t)});for(let[e,n]of r){let r=dh(n);r&&Mg(t,r,e);for(let e of n)e.dispose()}return t}function Bg(e){let t=new U;t.name=`HallOfferings`;let n=-36.86,r=[{model:zg(-1),x:Y-1.55,z:n},{model:Lg(`orange`),x:Y-.78,z:n},{model:Lg(`apple`,!0),x:Y,z:-37.17},{model:Lg(`pear`),x:Y+.78,z:n},{model:zg(1),x:Y+1.55,z:n}];for(let{model:n,x:i,z:a}of r)n.position.set(i,e,a),t.add(n);return t}var Vg=new URL(`plaster-C_Q66POV.webp`,import.meta.url).href,Hg=new URL(`stone-B3CfLM8p.webp`,import.meta.url).href;function Ug(){let e=0,t,n,r=new Promise((e,r)=>{t=e,n=r}),i=new gc;function a(r,a,o=g){let s=i.load(r,()=>{e++,e===2&&t()},void 0,n);return s.colorSpace=ot,s.wrapS=s.wrapT=o,s.repeat.set(...a),s.anisotropy=8,s}return{plaster:a(Vg,[4,2],v),stone:a(Hg,[6,9]),ready:r}}var Wg=Qm(5784373),Gg=-42.5,Kg=jf-.47,qg=-14.5,Jg=4.5,Yg=zf.z,Xg=2.65;function Zg(){let e=ih(`HallTimberCeilingGrid`,!1),t=ih(`HallSteppedCaisson`,!1);for(let[t,n,r,i]of[[qg,Y-Xg,Gg,Kg],[Y+Xg,Jg,Gg,Kg],[Y-Xg,Y+Xg,Gg,Yg-Xg],[Y-Xg,Y+Xg,Yg+Xg,Kg]])e.part(`box`,Wg,(t+n)/2,Lf+.075,(r+i)/2,n-t,.15,i-r);for(let t of[-8.2,-6.38,-4.52,-2.65,Xg,4.52,6.38,8.2])e.part(`box`,$m,Y+t,Lf-.1,(Gg+Kg)/2,.2,.24,Kg-Gg);for(let t of[-42.35,-40.7,-38.3,Yg+Xg,-34.92,-32.98,-31.04,Kg-.12]){let n=Jg-Y-Xg;if(Math.abs(t-Yg)<Xg)for(let r of[-1,1])e.part(`box`,eh,Y+r*(Xg+n/2),Lf-.07,t,n,.17,.17);else e.part(`box`,eh,Y,Lf-.08,t,19,.2,.22)}let n=[Xg,2.14,1.69,1.26,.87,.49,0];for(let e=0;e<n.length-1;e++){let r=n[e],i=n[e+1],a=Lf-.12+e*.19,o=r-i,s=r-o/2;for(let n of[-1,1])t.part(`box`,e%2?eh:$m,Y,a,Yg+n*s,2*r,.23,o),t.part(`box`,e%2?eh:$m,Y+n*s,a,Yg,o,.23,2*i),i>0&&(t.part(`box`,nh,Y,a-.114,Yg+n*(i+.047),2*(i+.084),.028,.074),t.part(`box`,nh,Y+n*(i+.047),a-.114,Yg,.074,.028,2*(i+.01)))}t.part(`box`,th,Y,Lf+.69,Yg,.56,.085,.56,Math.PI/4),t.part(`box`,nh,Y,Lf+.63,Yg,.24,.048,.24,Math.PI/4);let r=new U;return r.name=`HallCeiling`,r.add(e.finish(),t.finish()),r}var Qg=Qm(4018507),$g=Qm(2436906),e_=Qm(6502960),t_=Qm(4729638);function n_(){let e=ih(`HallDecorativeCushionArrays`,!1),t=ih(`HallUnlitBronzeStands`,!1),n=ih(`HallSutraCabinets`,!1);for(let r of[-1,1]){for(let t of[3.05,4.42])for(let n of[-30.45,-31.72,-32.99,-34.26])e.part(`pad`,t_,Y+r*t,X+.031,n,.84,.062,.84),e.part(`pad`,e_,Y+r*t,X+.085,n,.82,.102,.82);let i=Y+r*9.19;for(let e of[-30.22,-32.18,-34.14,-36.1,-38.06])t.part(`footing`,Qg,i,X+.048,e,.227,.096,.227),t.part(`column`,Qg,i,X+.39,e,.073,.66,.073),t.part(`column`,nh,i,X+.61,e,.102,.04,.102),t.part(`bowl`,Qg,i,X+.755,e,.245,.13,.245),t.part(`column`,$g,i,X+.819,e,.193,.011,.193);let a=-40.94;n.part(`box`,th,i,X+.099,a,.27,.13,1.84),n.part(`box`,$m,i,X+.45,a,.255,.64,1.71),n.part(`box`,eh,i,X+.8,a,.29,.1,1.88);for(let e of[-.54,0,.54])n.part(`box`,th,i-r*.132,X+.47,a+e,.035,.51,.49),n.part(`box`,eh,i-r*.153,X+.47,a+e,.029,.36,.37),n.part(`box`,nh,i-r*.173,X+.48,a+e,.035,.038,.078)}let r=new U;return r.name=`HallDecorativeFurnishings`,r.add(e.finish(),t.finish(),n.finish()),r}var r_=[Qm(3688788),Qm(4347233),Qm(3490895)],i_=Qm(7826775);function a_(e){let t=document.createElement(`canvas`);t.width=288,t.height=220;let n=t.getContext(`2d`);n.fillStyle=`#c9c0ac`,n.fillRect(0,0,t.width,t.height);let r=1657+e*391,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0,r/4294967296);for(let t=0;t<3;t++){let r=119+t*33,a=n.createLinearGradient(0,r-80,0,r+22);a.addColorStop(0,[`#777f7d`,`#5e6a68`,`#354646`][t]),a.addColorStop(1,`rgba(95,104,99,0)`),n.fillStyle=a,n.beginPath(),n.moveTo(0,r+20);for(let a=0;a<=288;a+=4){let o=Math.sin(a*.024+e*1.7+t)*Math.cos(a*.011-t);n.lineTo(a,r-53*Math.max(0,o+.32)-i()*12)}n.lineTo(288,r+20),n.fill()}for(let t=0;t<33;t++){let t=i()*99+(e%2?181:8),r=168+i()*27,a=9+i()*29;n.strokeStyle=`rgba(43,57,56,.48)`,n.beginPath(),n.moveTo(t,r),n.lineTo(t,r-a);for(let e=1;e<=4;e++){let i=r-a+e*a/5;n.moveTo(t-e*1.5,i+4),n.lineTo(t,i),n.lineTo(t+e*1.7,i+3)}n.stroke()}n.fillStyle=`#875b50`,n.fillRect(249,183,8,10);let a=new za(t);return a.colorSpace=ot,new q({map:a,roughness:1})}function o_(){let e=new U;e.name=`HallWallHangings`;let t=ih(`HallLandscapeFrames`,!1),n=ih(`HallBlueGreyBanners`,!1),r=new Yr;r.setAttribute(`position`,new G([-.47,.91,0,-.16,.91,.045,.16,.91,0,.47,.91,.04,-.47,-.79,0,-.16,-.88,.045,.16,-.94,0,.47,-.78,.04],3)),r.setIndex([0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3]),r.computeVertexNormals();let i=[-31.88,-35.58,-39.36],a=i.map((e,t)=>a_(t)),o=new ms(2.08,1.59);for(let s of[-1,1]){let c=Y+s*9.3;i.forEach((i,l)=>{let u=X+2.44;t.part(`box`,th,c,u,i,.1,1.75,2.26);for(let e of[-1,1])t.part(`box`,eh,c-s*.055,u+e*.829,i,.042,.064,2.24),t.part(`box`,eh,c-s*.055,u,i+e*1.09,.042,1.65,.062);let d=new K(o,a[l]);d.position.set(c-s*.057,u,i),d.rotation.y=-s*Math.PI/2,d.receiveShadow=!0,e.add(d);let f=i+1.52,p=new K(r,r_[l]);p.position.set(c-s*.09,X+3.31,f),p.rotation.y=-s*Math.PI/2,p.receiveShadow=!0,e.add(p),n.part(`box`,th,c-s*.109,X+4.25,f,.12,.072,1.14),n.part(`box`,i_,c-s*.137,X+4.18,f,.024,.029,.95)})}return e.add(t.finish(),n.finish()),e}var s_=new URL(`buddha-hunyuan-v1-yLYrpWiB.glb`,import.meta.url).href,c_=new q({color:5124134,roughness:.87}),l_=new q({color:7031094,roughness:.86}),u_=new q({color:8746602,roughness:.92}),d_=new q({color:9397819,roughness:.57,metalness:.35}),f_=new q({color:8079416,roughness:1}),p_=new q({color:0xb3a48a,roughness:.77});function m_(){let e=new U;e.name=`HallInterior`;let t=[],n=Ug(),r=new q({map:n.stone,roughness:.95}),i=new q({map:n.plaster,roughness:.98,side:2});function a(t,n,r,i,a){let o=new K(t,n);return o.position.set(r,i,a),o.receiveShadow=!0,e.add(o),o}function o(e,n,r,i,o=!1){let{west:s,east:c,north:l,south:u}=e,d=a(new Ua(c-s,r,u-l),i,(s+c)/2,n+r/2,(l+u)/2);return o&&t.push(d),d}o({west:-14.45,east:4.45,north:-42.5,south:jf-.45},X,.014,r);let s=-42.35,c=jf-.46,l=-14.359,u=4.359,d=Lf-X,f=X+d/2;a(new ms(18.778,d),i,Y,f,s);let p=new ms(c-s+.06,d),m=a(p,i,l,f,(s+c)/2);m.rotation.y=Math.PI/2;let h=a(p,i,u,f,(s+c)/2);h.rotation.y=-Math.PI/2;let g=new U;for(let[e,t,n]of[[l,Z.threshold.west-.3,X],[Z.threshold.east+.3,u,X],[Z.threshold.west-.3,Z.threshold.east+.3,X+3.5]]){let r=a(new ms(t-e,Lf-n),i,(e+t)/2,(Lf+n)/2,c);r.rotation.y=Math.PI,g.add(r)}let _=If.altar;o(_,X,.16,u_,!0),o({west:_.west+.1,east:_.east-.1,north:_.north+.06,south:_.south-.06},X+.16,Rf-.24,c_,!0),o(_,zf.y-.08,.08,u_,!0);let v=X+.95;o(Bf,v-.16,.16,c_,!0);for(let e of[Bf.west+.25,Bf.east-.25])for(let t of[-37.12,-36.58])o({west:e-.09,east:e+.09,north:t-.09,south:t+.09},X,.79,l_,!0);let y=Bg(v);_g(y),e.add(y);for(let{west:e,east:n,north:r,south:i}of Vf){let o=(e+n)/2,s=(r+i)/2;a(new Ga(.24,.31,.12,20),d_,o,X+.06,s),a(new Ga(.078,.1,.91,16),c_,o,X+.575,s),t.push(a(new Ga(.31,.2,.14,24),d_,o,X+1.1,s)),a(new Ga(.105,.113,.15,20),p_,o,X+1.22,s)}for(let e of[Y-1.28,Y,Y+1.28])for(let t of[-34.15,-32.75])a(new Ga(.36,.38,.075,32),f_,e,X+.05,t);e.add(Zg(),o_(),n_());let b=new Mc(0xffd6a1,100,27,.52,.73,2);b.position.set(Y,5.45,jf+.25),b.target.position.set(Y,2.8,-39.5);let x=new Mc(0xffdbab,84,15,.54,.86,2);x.position.set(Y+.8,6.25,-35.7),x.target.position.set(Y,3.64,-39.5),e.add(b,b.target,x,x.target);let S=.36;for(let[e,n,r]of[[1.13,.058,.116],[1.04,.168,.104],[1.12,.29,.14]]){let i=a(new Ga(e,e*.955,r,48),d_,zf.x,zf.y+n,zf.z);i.scale.z=.9,t.push(i)}return{group:e,frontLining:g,blockers:t,ready:new gh().loadAsync(s_).then(({scene:n})=>{let r=new U;r.name=`MainBuddha`,r.add(n);let i=new _r().setFromObject(n),a=i.getCenter(new V),o=((Lf-X)*.5-S)/(i.max.y-i.min.y);n.position.set(-a.x,-i.min.y,-a.z),r.scale.setScalar(o),r.position.set(zf.x,zf.y+S,zf.z);let s=new q({color:0xc49548,roughness:.48,metalness:.39});n.traverse(e=>{e instanceof K&&(e.material=s,e.receiveShadow=!0,t.push(e))}),e.add(r)}),texturesReady:n.ready}}var h_={west:Af.x-Af.width/2,east:Af.x+Af.width/2,north:Af.z-Af.depth/2,south:jf};function g_(e){let{west:t,east:n,north:r,south:i}=h_;return{west:t+e,east:n-e,north:r+e,south:i-e}}function __(){let e=new U;e.name=`HallDoubleEaves`,e.position.set(Af.x,0,Af.z);let t=Af.width/2,n=Af.depth/2;e.add(oh([{width:t,depth:n,y:7.11,lift:.34},{width:t-.58,depth:n-.56,y:7.5,lift:.19},{width:t-1.95,depth:n-1.7,y:8.36,lift:.065},{width:t-2.45,depth:n-2.16,y:8.98}])),e.add(oh([{width:t,depth:n,y:7.11,lift:.34},{width:t-.54,depth:n-.53,y:7.3,lift:.09},{width:t-.92,depth:n-.88,y:7.32}],!1)),e.add(oh([{width:t-.34,depth:n-.33,y:7.16},{width:t-.34,depth:n-.33,y:7.34,lift:.22}],!1)),sh(e,Bm,0,9.54,0,Af.width-5.12,1.12,Af.depth-4.6),sh(e,$,0,9.15,0,Af.width-4.8,.32,Af.depth-4.28),e.add(oh([{width:t-1.26,depth:n-1.04,y:10.1,lift:.4},{width:t-1.92,depth:n-1.72,y:10.4,lift:.26},{width:6.25,depth:2.6,y:11.6,lift:.1},{width:4.94,depth:0,y:Af.ridge-.14}])),sh(e,Um,0,Af.ridge-.07,0,9.88,.14,.2);for(let r of[-1,1])sh(e,$,0,7.02,r*(n-1.28),Af.width-1.1,.2,.42),sh(e,$,r*(t-1.28),7.02,0,.42,.2,Af.depth-1.28),sh(e,Hm,0,10.1,r*(n-2.32),Af.width-4,.17,.23),sh(e,Hm,r*(t-2.54),10.1,0,.23,.17,Af.depth-3.6);return e}function v_(){let e=ih(`HallFrontBays`),t=jf+.02,n=[-8.4,-5.4,-2.6,2.6,5.4,8.4];for(let r of n)e.part(`footing`,Bm,Y+r,X+.16,t,.76,.32,.74),e.part(`column`,$,Y+r,3.58,t,.55,4.18,.55),e.part(`box`,Hm,Y+r,6.06,t,.86,.52,.8);for(let r of[0,1,3,4]){let i=n[r],a=n[r+1];e.part(`box`,Hm,Y+(i+a)/2,3.5,t-.13,a-i-.53,4.5,.23),e.part(`box`,$,Y+(i+a)/2,2.48,t+.005,a-i-.61,.16,.08)}return e.part(`box`,$,Y,6.68,t,19.3,.28,.64),e.part(`box`,Hm,Y,5.41,t+.04,3.2,.62,.28),e.finish()}function y_(){let e=ih(`HallSideBays`),t=g_(.55),n=jf-.49;for(let r of[t.west,t.east]){let i=Math.sign(r-Y);for(let t of[-5.65,-2.82,0,2.82,5.65])e.part(`box`,Bm,r+i*.14,1.48,Af.z+t,.38,.49,.73),e.part(`box`,$,r+i*.15,3.79,Af.z+t,.4,4.19,.5),e.part(`box`,Hm,r+i*.17,6,Af.z+t,.55,.36,.82);for(let t of[-4.235,-1.41,1.41,4.235])e.part(`box`,Hm,r+i*.028,3.81,Af.z+t,.085,2.11,1.77),e.part(`box`,Bm,r+i*.095,2.65,Af.z+t,.19,.23,1.94),e.part(`box`,$,r+i*.09,4.9,Af.z+t,.17,.2,1.94);e.part(`box`,$,r,6.46,(t.north+n)/2,.55,.28,n-t.north),e.part(`box`,Bm,r+i*.06,1.42,(t.north+n)/2,.16,.42,n-t.north)}let r=new U;return r.add(e.finish()),r}function b_(e,t,n=Rm.paving){return Jm(new q({color:n,roughness:.96,side:2}),e,`
    vec2 tiles = ${t};
    vec2 aa = max(fwidth(tiles),vec2(.001));
    vec2 distanceToJoint = min(fract(tiles),1.0-fract(tiles));
    float stone = min(smoothstep(.012,.019+aa.x,distanceToJoint.x),
      smoothstep(.012,.019+aa.y,distanceToJoint.y));
    stone = mix(stone,1.0,smoothstep(.12,.43,max(aa.x,aa.y)));
    float tint = .92 + .13*gardenHash(floor(tiles)) + .04*gardenNoise(p*6.3);
    diffuseColor.rgb *= tint * mix(.69,1.0,stone);
  `)}var x_=b_(`paving`,`
  abs(p.x-(${Y.toFixed(1)})) < 2.2 && p.y > -25.0 && p.y < 15.01
    ? vec2((p.x-(${(Y-2.2).toFixed(1)}))/1.4667,(p.y+25.0)/2.37)
    : (p+vec2(.17,.26))/1.16
`),S_=b_(`bridge`,`vec2((p.x-${Gf.west.toFixed(1)})/1.20,(p.y-(${Gf.north.toFixed(1)}))/.86)`,Rm.stone),C_=`
  vec2 q = p*22.0;
  vec2 cell = floor(q);
  vec2 pebble = vec2(gardenHash(cell),gardenHash(cell+vec2(5.0)))*.46+.27;
  float detail = 1.0-smoothstep(.24,.90,max(fwidth(q.x),fwidth(q.y)));
  float grain = (1.0-smoothstep(.12,.40,length(fract(q)-pebble)))*detail;
  vec3 gravelColor = diffuseColor.rgb*(.90+.06*gardenNoise(p*6.0)+grain*.19);
`,w_=Jm(new q({color:Rm.gravel,roughness:.99,side:2}),`gravel`,C_+`diffuseColor.rgb = gravelColor;`);function T_(e,t,n=!1,r=!1){let i=Math.min(...e.map(e=>e.west)),a=Math.max(...e.map(e=>e.east)),o=Math.min(...e.map(e=>e.north)),s=Math.max(...e.map(e=>e.south)),c=e.map(e=>{let t=n?Math.min(1.02,(e.east-e.west)*.32,(e.south-e.north)*.32):.41;return`d = min(d,length(max(abs(p-vec2(${((e.west+e.east)/2).toFixed(3)},${((e.north+e.south)/2).toFixed(3)}))-vec2(${((e.east-e.west)/2-t).toFixed(3)},${((e.south-e.north)/2-t).toFixed(3)}),0.0))-${t.toFixed(3)});`}).join(`
`),l=Jm(new q({color:Rm.gravel,roughness:.99}),`gravel-court-${n}-${r}-${c}`,`
    float d = 10.0;
    ${c}
    float edge = (gardenNoise(p*3.1)-.5)*.25;
    ${n?`edge += .27*sin(p.x*2.25+p.y*.62)+.17*sin(p.y*2.75-p.x*.93);`:``}
    if (d > ${n?`.34`:`.22`}+edge) discard;
    ${C_}
    ${r?`
      float comb = (p.y + .058*sin(p.x*2.3))*10.5;
      float aa = max(fwidth(comb),.001);
      float groove = 1.0-smoothstep(.045,.09+aa,abs(fract(comb)-.5));
      gravelColor *= 1.0-.135*groove*(1.0-smoothstep(.16,.40,aa));
    `:``}
    diffuseColor.rgb = mix(gravelColor,soilAndMoss(p),smoothstep(${n?`-.53,.34`:`-.30,.22`},d-edge));
  `),u=n?1.65:.7,d=new K(new ms(a-i+u,s-o+u),l);return d.rotation.x=-Math.PI/2,d.position.set((i+a)/2,t,(o+s)/2),d.receiveShadow=!0,d}function E_(e=`plaza`){let t=new U;t.name=`BronzeCenser`;let n=new q({color:Rm.bronze,metalness:.48,roughness:.5}),r=new q({color:5663070,metalness:.47,roughness:.46}),i=new K(new ps([[0,.61],[.3,.61],[.47,.73],[.6,.9],[.658,1.1],[.656,1.3],[.603,1.5],[.608,1.65],[.71,1.75],[.71,1.82],[.678,1.85],[.635,1.85],[.62,1.8],[.544,1.63],[.533,1.5],[.58,1.3],[.585,1.13],[.537,.96],[.42,.81],[.26,.74],[0,.74]].map(([e,t])=>new B(e,t)),72),n);i.name=`OpenBasin`,t.add(i);for(let[e,n]of[[.61,1.63],[.664,1.24],[.603,.91]]){let i=new K(new ys(e,.014,8,72),r);i.rotation.x=Math.PI/2,i.position.y=n,t.add(i)}for(let e=0;e<3;e++){let r=e*Math.PI*2/3,i=new V(Math.cos(r)*.54,.075,Math.sin(r)*.54),a=new V(Math.cos(r)*.39,.83,Math.sin(r)*.39).clone().sub(i),o=new K(new Ga(.13,.1,a.length(),16),n);o.position.copy(i).addScaledVector(a,.5),o.quaternion.setFromUnitVectors(new V(0,1,0),a.normalize()),t.add(o);let s=new K(new Ga(.11,.135,.08,20),n);s.position.copy(i),s.position.y=.04,t.add(s)}let a=new qn;if(a.name=`SmokePoint`,a.position.y=1.85,t.add(a),e===`plaza`){let e=.6/1.42;t.scale.set(e,.95/1.85,e)}return t}var D_=e=>new q({color:e,roughness:.97,flatShading:!0}),O_=D_(5522233),k_=[D_(3493187),D_(4217674),D_(5137232)],A_=[D_(4741186),D_(5858891),D_(6713941)];D_(4939848),D_(6583122),D_(5793613),D_(7567702),D_(6515534),D_(8290400),D_(7830385),D_(9013629),D_(6712933);var j_=D_(9210494),M_=D_(7830386),N_=new fs(1,1),P_=new fs(1,0),F_=new Ga(.69,1,1,6),I_=new V(0,1,0);function L_(e,t,n,r,i,a,o=1,s=1,c=1){let l=new K(t,n);return l.position.set(r,i,a),l.scale.set(o,s,c),l.castShadow=!0,l.receiveShadow=!0,e.add(l),l}function R_(e,t,n,r){let i=n.clone().sub(t),a=t.clone().lerp(n,.5);L_(e,F_,O_,a.x,a.y,a.z,r,i.length(),r).quaternion.setFromUnitVectors(I_,i.normalize())}function z_(e,t,n,r){let i=new U;i.name=e===`pine`?`SculptedPine`:`UmbrellaTree`;let a=new V(.12*n,t*.34,0),o=new V(-.13*n,t*.64,.08*n);R_(i,new V,a,t*.032),R_(i,a,o,t*.024);let s=e===`pine`?k_:A_;return(e===`pine`?[[-.55,.55,-.12,.43,.105],[.44,.65,.2,.51,.104],[-.38,.77,.22,.55,.117],[.32,.81,-.29,.41,.108],[-.09,.89,.03,.62,.11]]:[[-.46,.74,-.23,.51,.19],[.44,.74,.1,.51,.17],[-.25,.78,.4,.5,.16],[.26,.8,-.36,.54,.15],[-.04,.83,.03,.65,.17]]).forEach(([r,c,l,u,d],f)=>{let p=new V(r*n,c*t,l*n);R_(i,f<2?a:o,p,t*.012);let m=L_(i,e===`pine`?P_:N_,s[f%s.length],p.x,p.y,p.z,u*n,d*t*(e===`pine`?.66:1),u*n*.87);m.rotation.y=f*.77}),i.rotation.y=r,i}function B_(e=1){let t=new U;t.name=`UnlitStoneLantern`;for(let[e,n,r,i]of[[.31,.37,.13,.065],[.2,.26,.11,.185],[.13,.195,.43,.46],[.28,.2,.1,.725],[.37,.36,.09,.82]])L_(t,new Ga(e,n,r,8),j_,0,i,0);for(let e of[-.16,.16])for(let n of[-.16,.16])L_(t,new Ua(.09,.25,.09),j_,e,.975,n);let n=L_(t,new Ga(.075,.38,.29,4),M_,0,1.23,0);n.rotation.y=Math.PI/4,L_(t,P_,j_,0,1.41,0,.089,.11,.089);let r=new _r().setFromObject(t).max.y;return t.scale.set(e,1.7/r,e),t}function V_(){let e=new U;L_(e,new Ga(.24,.28,.09,8),j_,0,.045,0),L_(e,new Ga(.24,.2,.07,8),j_,0,.125,0);for(let t of[-.125,.125])for(let n of[-.125,.125])L_(e,new Ua(.065,.16,.065),j_,t,.237,n);let t=L_(e,new Ga(.042,.27,.14,4),M_,0,.382,0);return t.rotation.y=Math.PI/4,L_(e,P_,j_,0,.477,0,.057,.046,.057),e}var H_=new q({color:4346695,metalness:.5,roughness:.52}),U_=new q({color:6649189,metalness:.43,roughness:.55}),W_=Jm(new q({color:Rm.paving,roughness:.94}),`hall-forecourt-flags`,`
  float row = floor((p.y+25.0)/1.02);
  vec2 tiles = vec2((p.x+16.0)/1.32+mod(row,2.0)*.5,(p.y+25.0)/1.02);
  vec2 seam = min(fract(tiles),1.0-fract(tiles));
  vec2 aa = max(fwidth(tiles),vec2(.001));
  float joints = min(smoothstep(.012,.024+aa.x,seam.x),smoothstep(.012,.024+aa.y,seam.y));
  diffuseColor.rgb *= mix(.67,1.0,joints)*(.92+.14*gardenHash(floor(tiles))+.045*gardenNoise(p*7.0));
`);function G_(e,t,n){return new K(new bs(new ro(e.map(e=>new V(...e))),18,t,8,!1),n)}function K_(){let e=document.createElement(`canvas`);e.width=256,e.height=416;let t=e.getContext(`2d`),n=a(`此处有光`),i=r===`en`||r===`ko`,o=i?n.split(` `):Array.from(n),s=i?75:Math.min(95,340/o.length);t.font=`600 ${i?62:Math.floor(s*.89)}px "Noto Serif CJK SC","Noto Serif CJK JP","Yu Mincho",serif`,t.textBaseline=`middle`,t.textAlign=`center`;for(let[n,r]of o.entries()){let i=e.height/2+(n-(o.length-1)/2)*s;t.fillStyle=`#748071`,t.fillText(r,130,i+3,220),t.fillStyle=`#222b23`,t.fillText(r,128,i,220)}let c=new za(e);return c.colorSpace=ot,new K(new ms(.53,.9),new q({map:c,transparent:!0,alphaTest:.15,roughness:.76,polygonOffset:!0,polygonOffsetFactor:-2}))}function q_(){let e=new U;e.name=`ForecourtBronzeDing`;let{baseWidth:t,baseHeight:n}=Pf.ding,r=ih(`DingLowStonePlinth`);r.part(`box`,Vm,0,.075,0,t,.15,t),r.part(`box`,Bm,0,.278,0,t-.23,.27,t-.23),r.part(`box`,Bm,0,n-.045,0,t-.08,.09,t-.08),e.add(r.finish());let i=new U;i.position.y=n,e.add(i),i.add(new K(new ps([[0,1.05],[.45,1.05],[.72,1.18],[.9,1.43],[.97,1.71],[.98,2.08],[.96,2.32],[1.01,2.41],[1.01,2.57],[.91,2.57],[.9,2.43],[.88,2.11],[.87,1.77],[.79,1.5],[.63,1.3],[.4,1.2],[0,1.2]].map(([e,t])=>new B(e,t)),48),H_));let a=new Ga(.14,.22,.14,12);for(let e of[Math.PI/2,Math.PI/2+Math.PI*2/3,Math.PI/2+Math.PI*4/3]){let t=G_([[.8,.06,0],[.76,.41,0],[.58,.9,0],[.53,1.27,0]],.16,H_);t.rotation.y=e;let n=new K(a,U_);n.position.set(.8*Math.cos(e),.07,-.8*Math.sin(e)),i.add(t,n)}for(let e of[1.47,2.34,2.52]){let t=new K(new ys(e<2?.908:e<2.4?.974:1.004,.024,8,48),U_);t.rotation.x=Math.PI/2,t.position.y=e,i.add(t)}for(let e of[-1,1])i.add(G_([[e*.85,2.43,-.29],[e*.99,3.06,-.24],[e*1.04,3.19,0],[e*.99,3.06,.24],[e*.85,2.43,.29]],.1,U_));let o=new K(new Ua(.61,.98,.042),H_);o.position.set(0,1.94,.978);let s=K_();return s.position.set(0,1.94,1.003),i.add(o,s),e}function J_(){let e=new U;e.name=`HallForecourtIncenseFurnace`;let{baseWidth:t,baseDepth:n}=Pf.incense,r=ih(`HallIncenseStoneFooting`);r.part(`box`,Bm,0,.048,0,t,.096,n),r.part(`box`,Vm,0,.112,0,t-.14,.037,n-.13),e.add(r.finish());let i=E_(`hall`);i.scale.set(.9,.59,.78),i.position.y=.13,e.add(i);for(let t of[-1,1])e.add(G_([[t*.55,1.04,-.26],[t*.77,1.52,-.24],[t*.79,1.9,-.14],[t*.79,1.9,.14],[t*.77,1.52,.24],[t*.55,1.04,.26]],.073,U_));return e}function Y_(e){let t=new U,n=new K(new Ga(.048,.1,e*.88,7),$);n.position.y=e*.44,n.castShadow=!0,t.add(n);let r=new fs(1,1);for(let[n,i,a,o,s]of[[-.17,.48,.04,.3,.32],[.17,.63,.1,.35,.33],[-.07,.78,-.05,.34,.24],[.02,.88,.07,.23,.16]]){let c=new K(r,Gm);c.position.set(n,e*i,a),c.scale.set(o,e*s,o*.83),c.castShadow=c.receiveShadow=!0,t.add(c)}return t}function X_(){let e=new U;e.name=`HallStoneForecourt`;let{west:t,east:n,south:r}=Z.forecourt,i=Pf.terrace,a=new K(new ms(n-t,r-i.south),W_);a.rotation.x=-Math.PI/2,a.position.set((t+n)/2,.017,(i.south+r)/2),a.receiveShadow=!0,e.add(a);let o=ih(`HallMoonTerrace`),s=i.east-i.west,c=i.south-i.north,l=(i.east+i.west)/2,u=(i.north+i.south)/2;o.part(`box`,Vm,l,.159,u,s,.318,c),o.part(`box`,Bm,l,.354,u,s,.072,c);let d=new K(new ms(s,c),W_);d.rotation.x=-Math.PI/2,d.position.set(l,i.height,u),d.receiveShadow=!0,e.add(o.finish(),d);for(let[t,n,r]of[[-1,-25.7,4.3],[1,-26.3,3.8],[-1,-17.8,4.7],[1,-17.2,3.6]]){let i=t<0?z_(`pine`,r,1.3,n*.44):Y_(r);i.position.set(t<0?-16.62:6.4,0,n),e.add(i)}let f=q_(),p=J_();return{root:e,ding:f,incense:p,smoke:p.getObjectByName(`SmokePoint`)}}var Z_=e=>new q({color:e,roughness:.94,flatShading:!0}),Q_=Z_(0xc29c83),$_=Z_(3287847),e1=Z_(4735034),t1=Z_(5326910),n1=Object.fromEntries(Object.entries({blueGray:[6848384,8557459,5399397],taupe:[7826013,9339250,6379086],warmGray:[8551794,0x9a9386,6906972]}).map(([e,t])=>[e,t.map(Z_)]));function r1(e,t,n=!0){let r=[],i=[];for(let[n,i,a,o=0]of e)for(let e=0;e<t;e++){let s=e*2*Math.PI/t;r.push(Math.sin(s)*i,n,Math.cos(s)*a+o)}for(let n=0;n<e.length-1;n++)for(let e=0;e<t;e++){let r=n*t+e,a=n*t+(e+1)%t;i.push(r,a,r+t,a,a+t,r+t)}if(n){let n=(e.length-1)*t;for(let e=1;e<t-1;e++)i.push(0,e+1,e,n,n+e,n+e+1)}let a=new Yr;return a.setAttribute(`position`,new G(r,3)),a.setIndex(i),a.computeVertexNormals(),a}function i1(e,t){let n=new Yr;return n.setAttribute(`position`,new G(e,3)),n.setIndex(t),n.computeVertexNormals(),n}var a1=r1([[-.13,.144,.116],[-.027,.164,.124],[.095,.177,.125],[.285,.205,.133],[.404,.225,.117],[.468,.141,.086],[.497,.073,.068]],12),o1=new Uint16Array(a1.attributes.position.count*4),s1=new Float32Array(o1.length);for(let e=0;e<a1.attributes.position.count;e++){let t=z.smoothstep(a1.attributes.position.getY(e),-.012,.125);o1[e*4+1]=1,s1[e*4]=1-t,s1[e*4+1]=t}a1.setAttribute(`skinIndex`,new Ir(o1,4)),a1.setAttribute(`skinWeight`,new G(s1,4));var c1=[[.205,.249,.236],[.222,.25,.237],[.242,.246,.234],[.39,.232,.226],[.62,.199,.174],[.86,.164,.124]];function l1(e,t){let n=r1(e,12,t),r=new Float32Array(n.attributes.position.count*3);for(let e=0;e<n.attributes.position.count;e++){let t=n.attributes.position,i=z.clamp((.85-t.getY(e))/.64,0,1);r[e*3]=i*.022,r[e*3+2]=i*.024}return n.morphAttributes.position=[new Fr(r,3)],n.morphTargetsRelative=!0,n.computeBoundingSphere(),n}var u1=l1(c1,!1),d1=l1([[.223,.25,.238],[.239,.247,.236]],!1),f1=r1([[.826,.17,.13],[.836,.177,.135],[.877,.177,.135],[.885,.165,.126]],12),p1=r1([[.449,.068,.061],[.535,.064,.06],[.565,.07,.066]],10),m1=r1([[.516,.047,.057,.023],[.541,.073,.079,.018],[.586,.092,.093,.006],[.658,.097,.096],[.707,.09,.085],[.753,.063,.065],[.769,.029,.036]],10),h1=r1([[.65,.101,.098,-.017],[.713,.101,.099,-.01],[.756,.076,.079,-.01],[.777,.027,.036,-.01]],10),g1=r1([[.735,.048,.049,-.073],[.762,.067,.063,-.076],[.802,.061,.057,-.076],[.82,.035,.033,-.073]],8),_1=new fs(.027,0),v1=new K(a1),y1=new cl;function b1(e,t,n){y1.set(new V(e,t,1),new V(0,0,-1));let r=y1.intersectObject(v1,!1)[0];return r?r.point.z+n:.07+n}function x1(e,t){let n=[],r=[];return e.forEach(([e,i,a],o)=>{for(let s=0;s<=6;s++){let c=z.lerp(e,i,s/6);if(n.push(c,a,b1(c,a,t)),o&&s){let e=(o-1)*7+s-1,t=e+1,n=e+7;r.push(e,n,t,t,n,n+1)}}}),i1(n,r)}var S1=x1([[-.07,.07,.486],[-.05,.05,.453],[-.034,.034,.416],[-.024,.018,.379],[-.012,-.009,.35]],.005),C1=x1([[-.088,-.06,.488],[-.104,-.047,.466],[-.079,-.039,.426],[-.059,-.027,.382],[-.036,-.009,.348]],.008),w1=x1([[.061,.089,.488],[.045,.103,.466],[.023,.084,.426],[.005,.06,.387],[-.018,.039,.346],[-.042,.018,.306],[-.062,-.001,.266],[-.08,-.026,.224],[-.097,-.046,.186]],.012),T1=r1([[-.64,.048,.054],[-.35,.075,.078],[-.12,.089,.087],[.29,.09,.086],[.57,.078,.076]],8),E1=r1([[-.55,.08,.078],[-.19,.091,.088],[.38,.093,.09],[.51,.072,.068],[.525,.063,.058],[.37,.06,.056]],8,!1),D1=r1([[-.064,.021,.028],[-.027,.027,.04],[.029,.022,.041],[.06,.018,.035],[.073,.012,.025]],6),O1=r1([[.068,.052,.059],[.104,.065,.071],[.19,.068,.068],[.34,.051,.057]],8),k1=r1([[0,.08,.119,.037],[.025,.082,.121,.037],[.053,.073,.102,.034],[.081,.057,.07,.008]],8),A1=new V(0,1,0),j1=[[0,.275,-.026,0],[.35,.26,-.17,.33],[1,.1,.29,.28],[1.58,.29,.13,.53],[2,.11,.28,.32],[3,.11,.28,.33],[3.64,.06,.25,.62],[3.84,.06,.17,.62],[4,.16,.22,.42],[4.39,.28,.39,.34],[4.72,.18,.15,.2],[5,.275,-.026,0]],M1=[[0,-.275,-.026,0],[1,-.11,.24,.29],[2,-.18,.23,.26],[2.15,-.06,.33,.37],[2.4,-.29,.24,.32],[2.62,-.045,.35,.38],[2.89,-.28,.24,.31],[3,-.1,.24,.3],[4,-.14,.2,.42],[4.37,-.31,.37,.36],[4.7,-.16,.16,.18],[5,-.275,-.026,0]];function N1(e,t,n){let r=t.findIndex(e=>e[0]>n),i=t[r<0?t.length-1:Math.max(0,r-1)],a=r<0?i:t[r],o=i===a?0:z.smoothstep(n,i[0],a[0]);e.set(z.lerp(i[1],a[1],o),z.lerp(i[2],a[2],o),z.lerp(i[3],a[3],o))}function P1(){let e=new U,t=new q({color:7884860,roughness:.86}),n=new Ga(.0045,.0045,.27,5);for(let r of[-.014,0,.014]){let i=new K(n,t);i.position.set(r,.135,0),e.add(i)}let r=new K(new vs(.019,7,5),new Di({color:0xff7938}));return r.position.y=.266,e.add(r),{group:e,ember:r}}function F1(e){let[t,n,r]=n1[e],i=new U;i.name=`RobeVisitor`;let a=new Zi,o=new Zi;a.add(o);let s=new Xi(a1,t);s.position.y=.83,s.add(a),i.add(s),s.updateMatrixWorld(!0),s.bind(new ta([a,o]));function c(e,t,n,r=0,i=0,a=0){let o=new K(e,t);return o.position.set(r,i,a),n.add(o),o}c(p1,Q_,o),c(m1,Q_,o),c(h1,$_,o),c(g1,$_,o);for(let e of[-1,1])c(_1,Q_,o,e*.09,.609,-.002).scale.set(.57,1,.73);c(S1,Q_,o),c(C1,n,o),c(w1,t,o);let l=c(f1,e1,i),u=c(u1,t,i);u.name=`RobeHem`;let d=c(d1,n,i),f=[-1,1].map(e=>({side:e,upper:c(T1,t,o),lower:c(E1,t,o),hand:c(D1,Q_,o)})),p=[-1,1].map(e=>{let t=new U;return t.position.x=e*.103,c(O1,r,t).name=`TrouserCuff`,c(k1,t1,t),i.add(t),t}),m=new V,h=new V,g=new V,_=new V,v=new V;function y(e,t,n){m.subVectors(n,t),e.scale.y=m.length(),e.quaternion.setFromUnitVectors(A1,m.normalize()),e.position.copy(t).lerp(n,.5)}let b;function x(e,t,n,r,i=0,a,c=0){a&&!b&&(b=P1(),o.add(b.group)),b&&(b.group.visible=!1);let m=a?a.stage+a.progress:0;a?.stage===3&&(r=.17*Math.sin(Math.PI*a.progress));let x=t?Math.sin(e*.01):0,S=z.smoothstep(r,1,2.4),C=Math.min(r,1.31);s.position.y=.83-S*.47,l.scale.y=u.scale.y=d.scale.y=1-S*.56,o.rotation.x=C+c*.29,o.rotation.z=x*.026,u.morphTargetInfluences[0]=d.morphTargetInfluences[0]=x*.82;for(let[e,t]of f.entries()){let{side:r}=t,o=r*x;if(h.set(r*.179,.393,0),g.set(r*z.lerp(.245,.275,n),.171,z.lerp(o*.056,.22,n)),_.set(r*z.lerp(.275,.078+.14*i,n),z.lerp(-.026,.352,n),z.lerp(o*.092,.345,n)),c>0&&(g.lerp(v.set(r*.21,.15,.24),c),_.lerp(v.set(r*.1,.15,.46),c)),S>0&&(g.lerp(v.set(r*.231,.102,.26),S),_.lerp(v.set(r*.246,-.002,.38),S)),a&&(N1(_,r>0?j1:M1,m),g.set(r*.22,_.y*.55+.09,_.z*.46),b&&r>0&&m>.35&&m<3.78)){b.group.visible=!0,b.group.position.copy(_).add(v.set(0,-.013,.021));let e=Math.sin(Math.PI*z.smoothstep(m,1.08,1.96));b.group.rotation.x=e*1.86,b.ember.visible=m>1.47,b.ember.scale.setScalar(m<2.54?1:.38)}y(t.upper,h,g),y(t.lower,g,_),t.hand.position.set(_.x-r*.059*n,_.y+z.lerp(-.055,.061,n),_.z+.019*n),t.hand.rotation.z=r*.094*n,p[e].position.z=o*.096-S*.17,p[e].position.y=Math.max(0,o)*.031}}return x(0,!1,0,0),{root:i,pose:x,rightHand:f[1].hand}}var I1={value:0},L1=new W(0xd7b281);function R1(e){I1.value=e}function z1(e,t,n=.45){let r=typeof t==`string`?`map`:`signGlyph`,i=t===`alpha`?`glyph.a`:t===`light`?`glyph.a * smoothstep(.13,.64,dot(glyph.rgb,vec3(.2126,.7152,.0722)))`:`glyph.r`;return e.onBeforeCompile=e=>{e.uniforms.signNight=I1,e.uniforms.signGlow={value:L1.clone().multiplyScalar(n)},typeof t!=`string`&&(e.uniforms.signGlyph={value:t}),e.fragmentShader=`uniform float signNight; uniform vec3 signGlow; uniform sampler2D signGlyph;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        #ifdef USE_MAP
        vec4 glyph = texture2D(${r},vMapUv);
        outgoingLight += signGlow * (signNight * (${i}));
        #endif
        #include <opaque_fragment>
      `)},e.customProgramCacheKey=()=>`night-ink-${typeof t==`string`?t:`mask`}`,e}function B1(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r.fillStyle=`#000`,r.fillRect(0,0,e,t),r.fillStyle=r.strokeStyle=`#fff`,{ctx:r,map:new za(n)}}var V1=new q({color:Rm.woodShade,roughness:.92}),H1=new q({color:7628116,roughness:1}),U1=[0x9d846a,0xa38e74,9140325,0xad987f,9995636].map(e=>new q({color:e,roughness:.96})),W1=new ms(1,1),G1=new To;G1.moveTo(-.38,-.49),G1.lineTo(.38,-.49),G1.lineTo(.485,-.43),G1.lineTo(.485,.28),G1.lineTo(.31,.48),G1.lineTo(-.31,.48),G1.lineTo(-.485,.28),G1.lineTo(-.485,-.43),G1.closePath();var K1=new ls(G1,{depth:.017,bevelEnabled:!1,curveSegments:1,steps:1}),q1=new vs(.017,8,6);function J1(e,t,n,r=0,i=0,a=0){let o=new K(t,n);return o.position.set(r,i,a),o.castShadow=!0,o.receiveShadow=!0,e.add(o),o}function Y1(e,t,n,r,i,a,o,s=$){return J1(e,new Ua(t,n,r),s,i,a,o)}function X1(e,t,n){return J1(e,new bs(new ro(t.map(e=>new V(...e))),Math.max(8,t.length*3),n,5,!1),H1)}function Z1(e){let t=document.createElement(`canvas`);t.width=192,t.height=384;let n=t.getContext(`2d`);n.font=`500 31px "Noto Serif CJK SC", "Songti SC", serif`,n.fillStyle=`#40342b`,n.textAlign=`center`,n.textBaseline=`middle`;let r=Array.from(e.replace(/\s+/gu,``)),i=r.length>12?[...r.slice(0,11),`…`]:r,a=i.length>6?[i.slice(0,6),i.slice(6)]:[i];a.forEach((e,t)=>{let r=a.length===1?96:126-t*60;e.forEach((e,t)=>n.fillText(e,r,75+t*45,40))});let o=new za(t);return o.colorSpace=ot,o.anisotropy=4,o}function Q1(e,t){let n=new U;n.name=`WishRack`,n.position.set(e,0,t);for(let e of[-1,1]){let t=e*1.145;Y1(n,.27,.115,.3,t,.0575,0,Bm),Y1(n,.16,1.94,.17,t,1.07,0),Y1(n,.202,.09,.204,t,2.015,0,V1),Y1(n,.095,.44,.11,e*.99,1.8,-.031).rotation.z=e*-.49;for(let e of[1.28,1.9])Y1(n,.18,.14,.184,t,e,0,V1),J1(n,q1,$,t,e,.099).scale.set(1,1,.6)}let r=[1.9,1.28].flatMap((e,t)=>(Y1(n,2.44,.102,.121,0,e,0),Y1(n,2.48,.03,.138,0,e+.055,0,V1),Array.from({length:14},(r,i)=>{let a=t*14+i,o=(i-6.5)*.1515+Math.sin(a*2.14)*.005,s=.103+a*7%9*.004,c=.248+a*11%8*.014,l=.086+a*13%7*.015,u=new U;u.position.set(o,e,0),n.add(u),X1(u,[[0,-.054,-.049],[0,.024,-.069],[0,.077,-.043],[0,.076,.042],[0,.015,.076],[0,-.058,.07]],.0048);let d=new U;d.position.set(0,-.052,.07),u.add(d);let f=-l-c/2;X1(d,[[-.004,0,0],[-.009,-l*.44,.009],[0,-l-.02,.019],[.011,-l*.64,.011],[.004,-.004,.001]],.0037),J1(d,q1,H1,0,-l-.018,.02).scale.set(.4,.42,.36),J1(d,K1,U1[a%U1.length],0,f,0).scale.set(s,c,1);let p=z1(new q({transparent:!0,depthWrite:!1,roughness:1}),`alpha`,.38),m=J1(d,W1,p,0,f-.009,.0175);return m.castShadow=!1,m.scale.set(s*.92,c*.85,1),m.visible=!1,{hinge:d,face:m,ink:p,text:``,phase:a*2.39996}}))),i=[6,7,5,8,4,9,3,10,2,11,1,12,0,13].flatMap(e=>[r[e],r[14+e]]),a=i[0];function o(e){let t=e.slice(-28);i.forEach((e,n)=>{let r=t[n]??``;if(r===e.text)return;e.text=r;let i=e.ink.map;e.ink.map=r?Z1(r):null,i?.dispose(),e.ink.needsUpdate=!0,e.face.visible=!!r}),a=i[Math.max(0,t.length-1)]}function s(e,t){let n=e-t,i=n>=0&&n<1700?Math.sin(n/140)*(1-n/1700)*.19:0;for(let t of r)t.hinge.rotation.x=Math.sin(e*.0023+t.phase)*.048+(t===a?i:0),t.hinge.rotation.z=Math.sin(e*.0016+t.phase*1.38)*.031}return{root:n,setWishes:o,update:s}}var $1=new W(0xa9b8ba),e0=new W(0xb7bdbb),t0=new W,n0=new W,r0=new V,i0=new V,a0=42;function o0(){let e=new Uint8Array(36864);for(let t=0;t<96;t++)for(let n=0;n<96;n++){let r=(n+.5)/96*2-1,i=(t+.5)/96*2-1,a=Math.sin(r*9+i*5)*Math.cos(i*11-r*6)*.16+Math.sin(r*18+i*14)*Math.cos(i*19-r*13)*.064,o=Math.hypot(r,i),s=1-z.smoothstep(o+a,.18,.98),c=(n+t*96)*4;e[c]=e[c+1]=e[c+2]=255,e[c+3]=Math.round(255*s*(.82+a))}let t=new Qi(e,96,96,se);return t.colorSpace=ot,t.generateMipmaps=!0,t.minFilter=w,t.magFilter=S,t.needsUpdate=!0,t}var s0=o0();function c0(e,t,n){for(let r of n){r0.subVectors(t,r.position);let n=r0.length();i0.subVectors(r.target.position,r.position).normalize();let i=r0.multiplyScalar(1/Math.max(n,.01)).dot(i0),a=z.smoothstep(i,Math.cos(r.angle),Math.cos(r.angle*(1-r.penumbra))),o=Math.min(.58,a*r.intensity/(n*n+22)*.46);n0.copy(e0).lerp(r.color,.4),e.lerp(n0,o)}}function l0(e,t,n=[],r=!1){let i=new U;i.name=n.length?`HallIncenseSmoke`:`PlazaIncenseSmoke`,e.add(i);let a=r?29:42,o=r?15:22,s=[...Array.from({length:a},(e,t)=>({index:t,plume:!1})),...Array.from({length:o},(e,t)=>({index:t,plume:!0}))].map(({index:e,plume:t})=>{let n=new bi(new oi({map:s0,depthWrite:!1,transparent:!0,opacity:0,rotation:e*2.39996,toneMapped:!1}));return n.visible=!1,i.add(n),{sprite:n,index:e,plume:t}});return e=>{if(i.visible=e>=0&&e<=a0,!i.visible)return;let c=1-z.smoothstep(e,37,a0);for(let{sprite:i,index:l,plume:u}of s){let s=u?6.38:6.426,d=e-s/(u?o:a)*l,f=d%s,p=f/s,m=e-f,h=z.smoothstep(m,.9,6.1),g=1-z.smoothstep(m,30,41);if(i.visible=d>=0&&(!u||p>.22),!i.visible)continue;let _=p**.94,v=Math.sin(f*1.22-m*.89),y=Math.cos(f*.98-m*.73),b=p*p,x=Math.sin(l*2.39996+f*.67);i.position.set(t.x+.43*b+(.19*v+.18*y*b)*_+(u?.32*x*b:0),t.y+2.67*_,t.z+(.16*y-.07*v)*_+(u?.22*x*b:0));let S=(.145+.37*_+.33*b)*(.57+.43*h)*(.82+.18*g);i.scale.set(S*(u?1.63:1),S*(u?1.36:1.34),1),i.material.rotation=l*2.39996+f*.25+v*.29;let C=z.smoothstep(p,u?.2:0,u?.41:.044)*(1-z.smoothstep(p,u?.73:.57,1));i.material.opacity=(u?.087:.4)*(r?1.21:1)*(1-.24*p)*C*(.35+.65*h)*(.21+.79*g)*c*(.87+.13*v),t0.copy(n.length?e0:$1),n.length&&c0(t0,i.position,n),i.material.color.copy(t0)}}}var u0={granted:a(`圣杯 · 一正一反，允准`),laughing:a(`笑杯 · 双平面朝上，神明笑而不答，可再掷`),denied:a(`阴杯 · 双凸面朝上，未允`)},d0=new q({color:8734263,roughness:.71}),f0=new q({color:7420721,roughness:.78}),p0=X+.015,m0=1080,h0=420,g0=new V(0,1,0);function _0(){let e=[],t=[],n=[];for(let r of[!1,!0])for(let i=0;i<=32;i++){let a=Math.PI*i/32,o=Math.sin(a);for(let s=0;s<=8;s++){let c=s/8;if(e.push(-.205*Math.cos(a),r?-.077*Math.sin(c*Math.PI)**.74*o**.53:0,-.065+(.025+.106*c)*o),i===32||s===8)continue;let l=(r?297:0)+i*9+s,u=l+1,d=l+8+1;r?n.push(l,d,u,u,d,d+1):t.push(l,u,d,u,d+1,d)}}let r=new Yr;return r.setAttribute(`position`,new G(e,3)),r.setIndex([...t,...n]),r.addGroup(0,t.length,0),r.addGroup(t.length,n.length,1),r.computeVertexNormals(),r}var v0=_0(),y0=v0.attributes.position,b0=new V;function x0(e){let t=0;for(let n=0;n<y0.count;n++)b0.fromBufferAttribute(y0,n).applyQuaternion(e.quaternion),t=Math.min(t,b0.y);return-t}function S0(){let e=new ks({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.22}},vertexShader:`varying vec2 point;
      void main(){point=uv*2.0-1.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 point;uniform float strength;
      void main(){gl_FragColor=vec4(.15,.11,.08,strength*(1.0-smoothstep(.23,1.0,length(point))));}`}),t=new K(new ms(.62,.36),e);return t.rotation.x=-Math.PI/2,t}function C0(e){return b0.copy(g0).applyQuaternion(e.quaternion).y>0?`flat`:`rounded`}function w0(e,t){let n=new U;n.name=`MoonBlocks`,n.visible=!1,e.add(n);let r=[-1,1].map(e=>{let t=new K(v0,[d0,f0]);t.receiveShadow=!0;let r=S0();return n.add(r,t),{side:e,mesh:t,shadow:r,turns:0,finalRoll:0,yaw:0,stray:0}}),i=0,a=!1,o=!1;function s(e){i=e,a=!0,o=!1,n.visible=!0;for(let e of r)e.turns=e.side*(Math.random()<.5?2:3)*Math.PI*2,e.finalRoll=Math.random()<.5?0:Math.PI,e.yaw=e.side*(.18+Math.random()*.64),e.stray=(Math.random()-.5)*.17}function c(e){if(!a)return;let n=Math.max(0,e-i),s=Math.min(1,n/m0),c=z.clamp((n-m0)/h0,0,1),l=1-(1-s)**1.35,u=Math.sin(c*Math.PI*3.5)*(1-c)**2;for(let e of r){let{mesh:t,shadow:n,side:r,turns:i,finalRoll:a,yaw:o,stray:d}=e,f=s<1?1.08*(1-s)+.94*Math.sin(Math.PI*s):c<.61?.175*Math.sin(Math.PI*c/.61):.048*Math.sin(Math.PI*(c-.61)/.39);t.rotation.set(i*s+a*l+u*.79,o+(1-s)*r*1.25,r*(Math.sin(s*Math.PI)*.48+u*.18),`YXZ`);let p=Y+r*(.23+.13*l)+d*l,m=-32.92-l*(2.07+r*.26)-c*.17;t.position.set(p,p0+Math.max(0,f)+x0(t),m),n.position.set(p,p0+.002,m),n.rotation.z=o,n.material.uniforms.strength.value=.27/(1+f*2.9),n.scale.setScalar(1+f*.21)}if(!o&&n>=m0&&(o=!0,t()),n<1500)return;a=!1;let[d,f]=r.map(e=>C0(e.mesh));return d===f?d===`flat`?u0.laughing:u0.denied:u0.granted}return{start:s,update:c,isTossing:()=>a}}function T0(e){return new q({color:e,roughness:.91,flatShading:!0})}function E0(e,t,n,r,i,a,o=!0){let s=new K(t,n);return s.position.set(r,i,a),s.castShadow=o,s.receiveShadow=o,e.add(s),s}function D0(e,t,n,r,i,a,o,s){return E0(e,new Ua(a,o,s),t,n,r,i)}function O0(e,t,n,r,i,a,o){let s=document.createElement(`canvas`);s.width=512,s.height=128;let c=s.getContext(`2d`);c.font=`48px "Noto Serif CJK SC", "Songti SC", SimSun, serif`,c.fillStyle=n,c.textAlign=`center`,c.textBaseline=`middle`,c.fillText(t,256,64);let l=new za(s);l.colorSpace=ot;let u=new Di({map:l,transparent:!0,alphaTest:.05,depthWrite:!1});E0(e,new ms(r,i),u,0,a,o,!1)}var k0=1800,A0=5700,j0=9200;function M0(e){let t=e===`silver`,n=document.createElement(`dialog`);n.id=`paper-letter-${e}`,n.className=`new-year-dialog`;let r=document.createElement(`form`);r.className=`paper-letter-form`;let i=document.createElement(`h2`);i.id=`${n.id}-title`,i.textContent=a(t?`银纸追思`:`金纸祈福`),n.setAttribute(`aria-labelledby`,i.id);let o=document.createElement(`input`);o.maxLength=36,o.required=t;let s=document.createElement(`label`);s.textContent=a(`收信人的名字`),s.append(o);let c=document.createElement(`textarea`);c.required=!t,c.rows=2,c.maxLength=80;let l=document.createElement(`label`);l.textContent=a(t?`想说的一句话（可留空）`:`写下一句愿望`),l.append(c);let u=document.createElement(`button`);u.textContent=a(`焚送`);let d=document.createElement(`button`);d.type=`button`,d.textContent=a(`关闭`),d.addEventListener(`click`,()=>n.close());let p=document.createElement(`p`);p.role=`status`,r.append(i),t&&r.append(s),r.append(l,u,d,p),n.append(r);let m=document.createElement(`p`);m.className=`paper-rite-caption`,m.role=`status`,m.hidden=!0,document.body.append(n,m);let h=-1/0,g=-1,_;return r.addEventListener(`submit`,e=>{e.preventDefault();let i=t?o:c;i.value.trim()?_?.()?(n.close(),r.reset()):p.textContent=a(`请先走到参拜处附近`):(i.value=``,i.reportValidity())}),n.addEventListener(`close`,()=>{r.reset(),p.textContent=``,_=void 0}),{open(e){n.open||(_=e,n.showModal())},start(e){h=e},update(e){let n=e-h,r=n<1800?0:n<5700?1:n<9200?2:-1;if(r!==g&&(g=r,m.hidden=r<0,m.textContent=r===0?a(`把信轻轻放进炉里`):r===1?a(`纸信在火里慢慢卷起`):r===2?a(t?`把心意送给想念的人`:`愿望随火送达`):``,m.dataset.phase=String(r+1)),r<0)Number.isFinite(h)&&(h=-1/0,f(`paper_rite_completed`));else return{reach:Math.max(0,Math.sin(Math.PI*Math.min(1,n/k0)))}}}}var N0=T0(4998460),P0=T0(8485740),F0=T0(5523780),I0={paper:T0(0xc6c3bb),fold:T0(9343632)},L0={paper:T0(0xc8a45d),fold:T0(0xa38143)},R0=T0(3753795),z0=T0(6706502);function B0(e,t,n,r,{paper:i,fold:a}){let o=new U;o.position.set(t,0,n),o.rotation.y=r,e.add(o);for(let e=0;e<6;e++)D0(o,e%2?i:a,0,.009+e*.009,0,.22,.008,.14);D0(o,z0,0,.059,0,.013,.008,.145),D0(o,z0,0,.059,0,.225,.008,.012)}function V0(e,{paper:t}){let n=new Yr;n.setAttribute(`position`,new G([-.16,.095,0,-.071,.066,.07,.071,.066,.07,.16,.095,0,.071,.066,-.07,-.071,.066,-.07,-.065,.012,0,.065,.012,0,0,.12,0],3)),n.setIndex([0,6,1,1,6,7,1,7,2,2,7,3,3,7,4,4,7,6,4,6,5,5,6,0,1,2,8,4,5,8]);let r=n.toNonIndexed();r.computeVertexNormals();let i=t.clone();i.side=2,E0(e,r,i,-.42,0,.63).rotation.y=-.25}function H0(e,{paper:t,fold:n}){let r=new U;r.position.set(.4,.012,.58),e.add(r);let i=new Yr;i.setAttribute(`position`,new G([0,0,0,-.046,.055,.068,.046,.055,.068,0,.069,.086,0,.107,.133],3)),i.setIndex([0,1,3,0,3,2,1,4,3,3,4,2]),i.computeVertexNormals();let a=t.clone();a.side=2;for(let e=0;e<12;e++){let t=E0(r,i,e<6?a:n,0,0,0);t.rotation.y=e*Math.PI/3+(e<6?0:.5),e>=6&&t.scale.set(.7,1.05,.65)}}function U0(e,t,n,r){let i=r===`gold`?L0:I0,a=new U;if(a.position.set(e,t,n),a.name=r===`gold`?`HallGoldPaperBrazier`:`MemorialSilverPaperBrazier`,E0(a,new Ga(.505,.515,.035,24),N0,0,.018,0),r===`gold`){E0(a,new Ga(.53,.41,.28,24,1,!0),R0,0,.145,0);let e=E0(a,new ys(.52,.04,6,28),R0,0,.285,0);e.rotation.x=-Math.PI/2,E0(a,new Ga(.46,.49,.06,18),N0,0,.11,0)}else{E0(a,new Ga(.43,.51,.16,12),P0,0,.08,0);for(let e of[-1,1])D0(a,F0,e*.32,.22,0,.12,.17,.48),D0(a,F0,e*.48,.447,0,.13,.11,.22);let e=F0.clone();e.side=2,E0(a,new Ga(.49,.37,.29,16,1,!0),e,0,.445,0),E0(a,new Ga(.395,.36,.045,16),N0,0,.31,0),E0(a,new ys(.474,.035,6,16),P0,0,.587,0).rotation.x=-Math.PI/2,V0(a,i),H0(a,i)}B0(a,-.7,.25,-.1,i),B0(a,.06,.77,.29,i);let o=r===`silver`?.35:.145,s=i.paper.clone();s.side=2;let c=E0(a,new ms(.22,.145,8,3),s,0,o,0,!1);c.rotation.x=-Math.PI/2;let l=c.geometry.attributes.position,u=Array.from(l.array),d=new W(3418660),f=new Yr,p=new G(new Float32Array(42),3);f.setAttribute(`position`,p);let m=new Ia(f,new ja({color:0xc79a70,size:.027,transparent:!0,depthWrite:!1}));m.frustumCulled=!1,a.add(m);let h=new U;h.position.y=o,a.add(h);let g=[0xdb965c,0xf0c58c,0xd99b67].map((e,t)=>{let n=new Di({color:e,transparent:!0,depthWrite:!1});return{part:E0(h,new Ka(.087-t*.015,.29-t*.037,5),n,(t-1)*.08,.16,t%2*.07,!1),surface:n}}),_=E0(h,new Wa(.15,12),new Di({color:0xbb784f,transparent:!0,opacity:.42,depthWrite:!1}),0,.038,0,!1);_.rotation.x=-Math.PI/2;let v=new Pc(0xf0b878,0,.9,2);v.position.y=o+.16,a.add(v),c.visible=h.visible=v.visible=m.visible=!1;let y=-1/0;return{root:a,offer(e){y=e},update(e){let t=e-y,n=t>=0&&t<9200,a=z.smoothstep(t,0,k0),f=z.smoothstep(t,k0+400,A0);if(c.visible=n&&t<5700,c.visible){let e=r===`silver`?-1:1;c.position.set(e*.82*(1-a),z.lerp(.95,o,a),0),c.scale.setScalar(1-.66*f),s.color.copy(i.paper.color).lerp(d,f);for(let e=0;e<l.count;e++){let t=u[e*3];l.setZ(e,f*(.12*(Math.abs(t)/.11)**2+.022*Math.sin(t*27+u[e*3+1]*21)))}l.needsUpdate=!0,c.geometry.computeVertexNormals()}let b=z.smoothstep(t,k0,k0+550)*(1-z.smoothstep(t,A0-800,A0+850));h.visible=v.visible=b>0;for(let[t,{part:n,surface:r}]of g.entries())n.rotation.z=Math.sin(e*.007+t*2)*.22,n.scale.y=(.73+.27*Math.sin(e*.009+t*2))*(.48+.52*b),r.opacity=b*(t===1?.74:.49);if(_.material.opacity=b*.42,v.intensity=b*(.24+.04*Math.sin(e*.009)),m.visible=n&&t>=5350,m.visible){let e=z.smoothstep(t,A0-350,j0);for(let t=0;t<p.count;t++){let n=t*2.39996,r=.045+e*(.15+t*.026);p.setXYZ(t,Math.cos(n)*r+.28*e,o+.08+e*(.66+t%6*.19),Math.sin(n)*r)}p.needsUpdate=!0,m.material.opacity=.78*(1-e)}return n}}}var W0=[{label:`领一束线香`,duration:1300},{label:`在烛台点燃整束`,duration:1510},{label:`用手扇熄明火`,duration:1690},{label:`垂直插入香炉中央`,duration:1570},{label:`轻拨香烟拂身`,duration:1680}];function G0(e){let t=document.createElement(`aside`);t.id=`incense-caption`,t.setAttribute(`role`,`status`),document.body.append(t);let n=new U,r=new K(new Ga(.076,.103,.75,10),new q({color:4406579,roughness:.93}));r.position.y=.375;let i=new K(new Ga(.036,.038,.13,10),new q({color:0xdbbf90,roughness:.82}));i.position.y=.815;let o=new K(new vs(.023,8,6),new Di({color:0xffba63}));o.scale.set(.78,1.9,.78),o.position.y=.915,n.add(r,i,o),n.visible=!1,e.add(n);let s,c=-1,l=!1;return{isActive:()=>!!s,start(e,t,r,i){if(s)return;let a=new V(.32,0,.55).applyAxisAngle(new V(0,1,0),t);n.position.copy(e).add(a),n.visible=!0,s={since:performance.now(),place:r,finish:i},c=-1,l=!1},update(e){if(!s)return;let r=Math.max(0,e-s.since),i=0;for(;i<W0.length&&r>=W0[i].duration;)r-=W0[i].duration,i++;let u=i<W0.length?r/W0[i].duration:1;if(!l&&(i>3||i===3&&u>=.78)&&(l=!0,s.place()),i===W0.length){let e=s.finish;s=void 0,n.visible=!1,t.removeAttribute(`data-visible`),delete t.dataset.stage,e()}else return c!==i&&(c=i,t.textContent=`${i+1}/${W0.length} · ${a(W0[i].label)}`,i===2&&(t.textContent+=` · ${a(`请用手扇熄明火，不要用口吹。中式三支香可象征戒、定、慧，也可敬奉佛、法、僧三宝。`)}`),t.dataset.stage=String(i+1),t.setAttribute(`data-visible`,``)),o.scale.y=1.8+.16*Math.sin(e*.04),{stage:i,progress:u}}}}var K0={x:Wf.west-.27,z:-30.35},q0={x:(Np.west+Np.east)/2,z:Np.south},J0=[[174,.071,2.5],[297,.029,1.7],[452,.014,1.1],[710,.008,.77]],Y0=[[211,.072,.16],[468,.04,.093],[753,.019,.065]],X0=[[831,.032,.34],[1191,.024,.39,.2],[917,.023,.31,.41]];function Z0(e,t){let n,r=-1/0,i=-1/0;function a(n,r){for(let[i,a,o,s=0]of n){let n=e.currentTime+s,c=e.createOscillator(),l=e.createGain();c.frequency.value=i,c.connect(l),l.connect(t),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,r*a),n+.012),l.gain.exponentialRampToValueAtTime(1e-4,n+o),c.onended=()=>{c.disconnect(),l.disconnect()},c.start(n),c.stop(n+o)}}return(e,t,o=new Date)=>{let s=`${o.toDateString()}/${o.getHours()}/${o.getTimezoneOffset()}`;n!==void 0&&s!==n&&o.getMinutes()===0&&a(J0,.72),n=s;let c=Math.hypot(e.x-K0.x,e.z-K0.z);c<15&&t>=r&&(Number.isFinite(r)&&a(Y0,1-c/15),r=t+34e3+Math.random()*19e3);let l=Math.hypot(e.x-q0.x,e.z-q0.z);l<4.1&&t>=i&&(Number.isFinite(i)&&a(X0,1-l/4.1),i=t+3300+Math.random()*3500)}}var Q0=16e3,$0=48,ev=Math.PI*2;function tv(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/0x80000000-1)}var nv=[5.4,5.91,16.2,16.78,31.1,31.62,43.4];function rv(e,t){let n=tv(5719),r=0,i=0,a=0,o=new Float32Array(e.length);for(let e=0;e<o.length;e++)o[e]=n();for(let n=0;n<2;n++)for(let s=0;s<o.length;s++){let c=o[s];if(r+=.042*(c-r),i+=.009*(r-i),a+=.24*(c-a),!n)continue;let l=ev*s/o.length;e[s]=(r-i)*(.26+.095*Math.sin(l*5)+.065*Math.cos(l*9)),t[s]=(a-r)*(.28+.09*Math.sin(l*17)+.05*Math.cos(l*33))}nv.forEach((t,n)=>{let r=1540+n%3*160,i=Math.round(.32*Q0);for(let n=0;n<i;n++){let a=n/Q0,o=ev*(r*a+2150*a*a-3800*a*a*a),s=Math.sin(Math.PI*n/i)**3;e[(Math.round(t*Q0)+n)%e.length]+=s*.067*Math.sin(o)}})}function iv(e){let t=()=>e.createBuffer(1,Q0*$0,Q0),n=t(),r=t();return rv(n.getChannelData(0),r.getChannelData(0)),{air:n,water:r}}var av=`./ambient-sound/`;async function ov(e,t){let n=await fetch(av+t);if(!n.ok)throw Error(`Audio file unavailable: ${t}`);return e.decodeAudioData(await n.arrayBuffer())}async function sv(e){let t=await ov(e,`divination-blocks-sfx.mp3`),n=Array.from({length:t.numberOfChannels},(e,n)=>t.getChannelData(n)),r=0;for(let e of n)for(let t of e)r=Math.max(r,Math.abs(t));let i=n.reduce((e,t)=>{let n=t.findIndex(e=>Math.abs(e)>r*.2);return n<0?e:Math.min(e,n)},t.length);return{buffer:t,offset:i===t.length?0:Math.max(0,i/t.sampleRate-.005)}}async function cv(e){throw Error(`Background music is unavailable in the mirror build`)}var lv=`guideng-sound`,uv=`guideng-music`,dv=1.6,fv={zh:{group:`声音设置`,music:`音乐`,sound:`声音`,on:`开`,off:`关`,paused:`暂停`},en:{group:`Audio settings`,music:`Music`,sound:`Sound`,on:`On`,off:`Off`,paused:`Paused`},ja:{group:`サウンド設定`,music:`音楽`,sound:`サウンド`,on:`オン`,off:`オフ`,paused:`一時停止`}};function pv(e){try{return localStorage.getItem(e)!==`off`}catch{return!0}}var mv=pv(lv),hv=pv(uv);function gv(){let e=new AudioContext,t=e.createGain();t.gain.value=+!!mv,t.connect(e.destination);let n=e.createGain();n.connect(t);let r=e.createGain();r.gain.value=0,r.connect(t);let i=e.createGain();i.gain.value=+!!hv,i.connect(r);let a=iv(e);function o(t,n,i=r){let a=e.createGain();a.gain.value=n,a.connect(i);let o=e.createBufferSource();return o.buffer=t,o.loop=!0,o.connect(a),o.start(),a}o(a.air,.046);let s=o(a.water,.01);cv(e).then(({buffer:t,level:n})=>{o(t,0,i).gain.setTargetAtTime(n,e.currentTime,.52)}).catch(()=>{});let c;sv(e).then(e=>{c=e}).catch(()=>{});function l(){if(!c||e.state!==`running`)return;let t=e.createBufferSource(),r=e.createGain();r.gain.value=.25,r.connect(n),t.buffer=c.buffer,t.connect(r),t.onended=()=>{t.disconnect(),r.disconnect()},t.start(e.currentTime,c.offset)}return{context:e,master:t,effects:n,ambient:r,music:i,water:s,playImpact:l,markSounds:Z0(e,n)}}var _v;function vv(){if(!_v)return;let{context:e,master:t,ambient:n,music:r}=_v,i=e.currentTime;t.gain.value=+!!mv,r.gain.value=+!!hv,document.hidden||!mv?(n.gain.cancelScheduledValues(i),n.gain.value=0,e.state!==`closed`&&e.suspend().catch(()=>{})):(n.gain.setTargetAtTime(dv,i,.52),e.state!==`closed`&&e.resume().catch(()=>{}))}function yv(){if(mv&&!document.hidden&&typeof AudioContext<`u`)try{_v?_v.context.state!==`running`&&vv():(_v=gv(),vv())}catch{}}function bv(){if(yv(),mv&&!document.hidden)return _v}function xv(){mv&&!document.hidden&&_v?.playImpact()}function Sv(e){let t=s(fv),n=e.querySelector(`#garden-sound`),r=e.querySelector(`#garden-music`);e.setAttribute(`aria-label`,t.group);for(let[e,i]of[[n,t.sound],[r,t.music]])e.setAttribute(`aria-label`,i);function i(){n.setAttribute(`aria-pressed`,String(mv)),n.title=`${t.sound} · ${mv?t.on:t.off}`,r.setAttribute(`aria-pressed`,String(hv));let e=hv&&!mv,i=e?t.paused:hv?t.on:t.off;r.title=`${t.music} · ${i}`,e?r.setAttribute(`aria-description`,t.paused):r.removeAttribute(`aria-description`)}function a(e,t){try{localStorage.setItem(e,t?`on`:`off`)}catch{}i(),_v?vv():yv()}i(),e.hidden=typeof AudioContext>`u`,document.addEventListener(`click`,t=>{t.isTrusted&&!e.contains(t.target)&&yv()},!0),n.addEventListener(`click`,()=>{mv=!mv,a(lv,mv)}),r.addEventListener(`click`,()=>{hv=!hv,a(uv,hv)}),document.addEventListener(`visibilitychange`,vv)}var Cv=(e,t)=>Math.hypot(Math.max(t.west-e.x,0,e.x-t.east),Math.max(t.north-e.z,0,e.z-t.south)),wv=-1/0;function Tv(e,t){if(!_v||_v.context.state!==`running`||t-wv<180)return;wv=t;let n=Math.min(Cv(e,Uf),Cv(e,Wf)),r=.009+.027*Math.max(0,1-n/12);_v.water.gain.setTargetAtTime(r,_v.context.currentTime,.45),_v.markSounds(e,t)}function Ev(){try{let e=JSON.parse(sessionStorage.getItem(`guideng-rituals`)??`{}`);return{wishes:Array.isArray(e.wishes)?e.wishes.filter(e=>typeof e==`string`):[],lamps:Array.isArray(e.lamps)?e.lamps.filter(e=>e===`westLamp`||e===`eastLamp`):[]}}catch{return{wishes:[],lamps:[]}}}function Dv(e,t,n,r,i,o){let s=new U;e.add(s);let c=Ev(),l=G0(s),u=w0(s,xv),d=U0(-13.35,X,-34.9,`gold`);s.add(d.root);let p=M0(`gold`),m=!1,h=document.querySelector(`.control-dock`),g=document.querySelector(`#ritual-feedback`),_=document.querySelector(`#wish-dialog`),v=document.querySelector(`#wish-text`),y=document.querySelector(`#wish-list`),b=y.querySelector(`ol`),x=[],S=new Set,C,w,T,E;function D(){try{sessionStorage.setItem(`guideng-rituals`,JSON.stringify(c))}catch{}}function O(e,t=!1){g.toggleAttribute(`data-toss-feedback`,t),g.textContent=e,g.hidden=!1,clearTimeout(C),C=setTimeout(()=>{g.hidden=!0},4200)}let k=new V(Y+1.5,1.98,-32.85);function A(e,t,n,o,s=!1){let c=document.createElement(`button`);c.type=`button`,c.dataset.action=e,c.dataset.complete=`false`,c.className=`ritual-target`,c.textContent=t,e===`toss`&&(c.title=a(`源自中国与日本传统的占卜小游戏`)),c.hidden=!0;let f=new V(...n),h=e===`bow`||e===`sambae`?k:f,g={id:e,name:t,label:f,approach:o,indoor:s,button:c,setDistance:i.add(c,h)};x.push(g),c.addEventListener(`click`,()=>{if(w||T||u.isTossing()||l.isActive())return;if(e!==`toss`&&(m=!1),e===`goldPaper`){p.open(()=>r(o,()=>{E=g.label;let t=performance.now();d.offer(t),p.start(t),S.add(e)}));return}w=e;let t=r(o,()=>{w=void 0,E=e===`palms`||e===`bow`||e===`sambae`||e===`toss`?{x:Y,z:-40}:g.label,oe(e)});w&&O(a(t?`正走向参拜处`:`请先走到参拜处附近`)),t||(w=void 0)})}function j(e,t,n,r,i){let a=new K(e,t);return a.position.set(n,r,i),s.add(a),a}let M={plazaIncense:{litAt:-1/0,draw:l0(s,t,[],o)},hallIncense:{litAt:-1/0,draw:l0(s,n,[],o)}},ee=Vf.map((e,t)=>{let n=t===0?`westLamp`:`eastLamp`,r=(e.west+e.east)/2,i=(e.north+e.south)/2,o=j(new vs(.073,12,10),new Di({color:0xffb651}),r,X+1.39,i),c=new Pc(0xffb15f,5,3.1,2);return c.position.copy(o.position),s.add(c),A(n,a(t===0?`点灯 · 西座`:`点灯 · 东座`),[r,X+1.83,i],{x:r,z:-35.82},!0),{id:n,flame:o,light:c}}),te=3.45,ne=-25.3,re=Q1(te,ne);s.add(re.root);let ie=-1/0;function ae(){re.setWishes(c.wishes),y.hidden=c.wishes.length===0,b.replaceChildren(...c.wishes.map(e=>{let t=document.createElement(`li`);return t.textContent=e,t}))}ae(),document.querySelector(`#wish-close`).addEventListener(`click`,()=>_.close()),document.querySelector(`#wish-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=v.value.trim();t?(c.wishes.push(t),D(),ae(),ie=performance.now(),v.value=``,_.close(),O(a(`许愿完成 · 愿签已挂在殿前愿架上`))):(v.setCustomValidity(a(`请写下一句心愿`)),v.reportValidity())}),v.addEventListener(`input`,()=>v.setCustomValidity(``)),A(`plazaIncense`,a(`广场上香`),t.toArray(),Ff.censer.stand),A(`hallIncense`,a(`上香`),n.toArray(),Pf.incense.stand),A(`palms`,a(`合掌`),[Y-1.5,1.98,-32.85],{x:Y-1.5,z:-32.9},!0),A(`bow`,a(`合掌一礼`),[Y+1.5,1.98,-32.85],{x:Y+1.5,z:-32.9},!0),A(`toss`,a(`掷杯`),[Y,1.61,-32.9],{x:Y,z:-32.3},!0),A(`goldPaper`,a(`金纸祈福`),[-13.35,X+.3,-34.9],{x:-12.24,z:-34.9},!0),A(`wish`,a(`殿前许愿`),[te,2.53,ne],{x:te,z:-23.85}),A(`sambae`,a(`三礼拜（可选）`),[Y+1.4,1.9,-32.85],{x:Y+1.4,z:-32.9},!0);function oe(e){if(e===`wish`)_.showModal(),v.focus();else if(e===`toss`)m=!0,u.start(performance.now()),O(a(`正在掷杯`),!0);else if(e===`palms`||e===`bow`||e===`sambae`)T={type:e,start:performance.now()},O(a(e===`sambae`?`正在行三拜`:e===`palms`?`正在合掌`:`正在礼拜`));else if(e===`plazaIncense`||e===`hallIncense`){let t=x.find(t=>t.id===e),n=new V(t.approach.x,0,t.approach.z);l.start(n,Math.atan2(t.label.x-n.x,t.label.z-n.z),()=>{M[e].litAt=performance.now()},()=>{S.add(e),O(a(`上香完成 · 香烟已升起`)),e===`hallIncense`&&f(`hall_incense_completed`)})}else c.lamps.includes(e)||(c.lamps.push(e),D(),O(a(`点灯完成 · 已亮 {n} / 2 盏`,c.lamps.length)))}function se(e,t){let n=l.update(e),r=d.update(e),i=p.update(e),o=u.update(e);o&&(S.add(`toss`),O(o,!0));let s=0,f=0;if(T){let t=(e-T.start)/1e3,n=t/(T.type===`sambae`?9.3:T.type===`bow`?2.25:1.85);if(s=z.smoothstep(n,0,.3)*(1-z.smoothstep(n,.75,1)),T.type===`bow`&&(f=.89*z.smoothstep(n,.15,.44)*(1-z.smoothstep(n,.61,.93))),T.type===`sambae`){let e=z.smoothstep,n=(t-1.5)%2.6;s=e(t,0,.42)*(1-e(t,8.9,9.3)),f=t<1.5?.42*e(t,.3,.65)*(1-e(t,.85,1.35)):2.4*e(n,.04,.95)*(1-e(n,1.4,2.52))}n>=1&&(S.add(T.type),O(T.type===`sambae`?a(`三拜完成`):T.type===`palms`?a(`合掌完成`):a(`礼拜完成`)),T=void 0)}for(let{draw:t,litAt:n}of Object.values(M))t((e-n)/1e3);for(let{id:t,flame:n,light:r}of ee){let i=c.lamps.includes(t);n.visible=r.visible=i,i&&(n.scale.set(.76,1.55+Math.sin(e*.016)*.23,.76),r.intensity=4.3+Math.sin(e*.01)*.75)}re.update(e,ie);let m=[Z.hall,Z.hallWest,Z.hallEast,Z.rear].some(e=>Bp(e,t)),g=m&&Math.hypot(t.x-Y,t.z+33.75)<=6,_=u.isTossing();h.toggleAttribute(`data-tossing`,_);let v=!!(w||T||_||l.isActive());for(let e of x){let{id:n,name:i,approach:o,indoor:s,button:l,setDistance:u}=e,d=n===`goldPaper`?m&&Math.hypot(t.x-o.x,t.z-o.z)<=2.6:s?g:!m&&Math.hypot(t.x-o.x,t.z-o.z)<=(n===`wish`?4.7:n===`hallIncense`?3.1:6.4);if(l.hidden===d&&(l.hidden=!d),!d)continue;l.disabled=v||c.lamps.includes(n)||n===`goldPaper`&&r,u(Math.hypot(t.x-o.x,t.z-o.z));let f=n===`wish`&&c.wishes.length>0,p=f||c.lamps.includes(n)||S.has(n),h=`${f?a(`愿架 · {n} 签`,c.wishes.length):i}${p?` ✓`:``}`;l.textContent!==h&&(l.textContent=h);let _=String(p);l.dataset.complete!==_&&(l.dataset.complete=_)}return{palms:s,bow:f,facing:E,incense:n,paperReach:Math.hypot(t.x+12.24,t.z+34.9)<.55?i?.reach:void 0}}return{update:se,isExpanded:()=>!1,useTossView:()=>m,clearTossView:()=>{m=!1},mayWalk:()=>!T&&!_.open&&!l.isActive()&&!u.isTossing(),cancelApproach:()=>{w=void 0,E=void 0,m=!1}}}function Ov(e,t){let n=[...new Set([2,1.5,1.25].map(t=>Math.min(e,t)))],r=0,i,a=0,o=0;t(n[r]);function s(){i=void 0,a=o=0}function c(e){if(r===n.length-1)return;if(i===void 0){i=e;return}a++;let c=e-i;c<1e3||(o=a*1e3/c<40?o+1:0,o>=3?(t(n[++r]),s()):(i=e,a=0))}return{frame:c,reset:s}}var kv=(e,t)=>e.priority-t.priority||e.distance-t.distance;function Av(e){let t=document.createElement(`div`);t.className=`interaction-anchors`,t.setAttribute(`role`,`group`),t.setAttribute(`aria-label`,a(`附近动作`)),t.hidden=!0,e.after(t);let n=new Map,r=new V,i,o=!1;function s(e,r,{priority:i=0}={}){let a=n.get(r);if(!a){let e=document.createElement(`div`);e.className=`interaction-anchor-row`,e.style.visibility=`hidden`,t.append(e),a={element:e,actions:[]},n.set(r,a)}let o={button:e,priority:i,distance:1/0};return a.actions.push(o),a.element.append(e),e=>{o.distance=e}}function c(a,s){o=s&&!document.querySelector(`dialog[open]`),t.hidden=!o;let c=i;if(i=void 0,o){let t=e.clientWidth,o=e.clientHeight,s=o>280?68:10,c=o-58,l=[],u=[];for(let[e,i]of n){let n=i.actions.filter(e=>!e.button.hidden).sort(kv);if(!n.length){i.element.style.visibility=`hidden`;continue}let s=typeof e==`function`?e():e;if(!s||Math.abs(r.copy(s).project(a).z)>1){i.element.style.visibility=`hidden`;continue}i.element.toggleAttribute(`data-multiple`,n.length>1);let c=n.find(({button:e,distance:t})=>!e.disabled&&Number.isFinite(t));u.push({row:i,leader:c,rank:c??n[0],bounds:{x:(1+r.x)*t/2+13,y:(1-r.y)*o/2-9,width:i.element.offsetWidth,height:i.element.offsetHeight}})}u.sort((e,t)=>kv(e.rank,t.rank));for(let{row:e,bounds:n,leader:r}of u){let a=Math.max(s,c-n.height),o=z.clamp(n.x,10,t-10-n.width),u=z.clamp(n.y-n.height,s,a),d=e=>l.some(t=>o<t.x+t.width+5&&o+n.width+5>t.x&&e<t.y+t.height+5&&e+n.height+5>t.y),f=n.height+6,p=Math.ceil((a-s)/f),m=u;for(let e=1;e<=p&&d(m);e++){let t=u+e*f,n=u-e*f;n>=s&&!d(n)?m=n:t<=a&&!d(t)&&(m=t)}let h=!d(m);e.element.style.visibility=h?`visible`:`hidden`,h&&(e.element.style.transform=`translate(${Math.round(o)}px,${Math.round(m)}px)`,l.push({...n,x:o,y:m}),i??=r?.button)}}c!==i&&(c?.removeAttribute(`data-nearest`),c?.removeAttribute(`aria-keyshortcuts`),i?.setAttribute(`data-nearest`,``),i?.setAttribute(`aria-keyshortcuts`,`E`))}return{add:s,frame:c,triggerNearest(){o&&!document.querySelector(`dialog[open]`)&&i&&!i.hidden&&!i.disabled&&i.click()}}}function jv(e,t){let n=document.querySelector(`.control-dock`),r=document.querySelector(`.scene-title`),i=new V,a=new V,o=!1;function s(s,c){if(o&&=(e.zoom=1,e.clearViewOffset(),!1),!s)return;let l=t.getBoundingClientRect(),u=t.clientWidth,d=t.clientHeight,f=Math.max(12,r.getBoundingClientRect().bottom-l.top+10),p=n.getBoundingClientRect().top-l.top-12;if(p<=f||u<=24)return;let m=1/0,h=-1/0,g=1/0,_=-1/0;for(let t of[-.48,.48])for(let n of[-.04,1.82])for(let r of[-.48,.48]){if(i.set(c.x+t,c.y+n,c.z+r),a.copy(i).applyMatrix4(e.matrixWorldInverse).z>=-e.near)return;i.project(e);let o=(1+i.x)*u*.5,s=(1-i.y)*d*.5;m=Math.min(m,o),h=Math.max(h,o),g=Math.min(g,s),_=Math.max(_,s)}let v=Math.min(1,(u-24)/(h-m),(p-f)/(_-g),p/Math.max(p,_)),y=(e,t)=>(e-t*.5)*v+t*.5,b=z.clamp(0,12-y(m,u),u-12-y(h,u)),x=z.clamp(0,f-y(g,d),p-y(_,d));(v!==1||b!==0||x!==0)&&(e.zoom=v,e.setViewOffset(u,d,-b,-x,u,d),o=!0)}return{frame:s}}var Mv=class e extends K{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new W(8355711):new W(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new ri,d=new V,f=new V,p=new V,m=new H,h=new V(0,0,-1),g=new gn,_=new V,v=new V,y=new gn,b=new H,x=new vn(a,o,{samples:l,type:M}),S=new ks({name:c.name===void 0?`unspecified`:c.name,uniforms:Es.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Mv.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Nv=new W(0xf5eee2),Pv=new W(7777240);function Fv(){let e=new ks({uniforms:{horizon:{value:Nv.clone()},upperSky:{value:Pv.clone()},haze:{value:new W(0xf2eee7)},night:{value:0},daylight:{value:1}},side:1,depthWrite:!1,vertexShader:`
      varying vec3 skyDirection;
      void main() {
        skyDirection = position;
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix)*position,1.0);
        gl_Position = clip.xyww;
      }
    `,fragmentShader:`
      varying vec3 skyDirection;
      uniform vec3 horizon;
      uniform vec3 upperSky;
      uniform vec3 haze;
      uniform float night;
      uniform float daylight;
      float starHash(vec2 p) {
        vec3 q = fract(vec3(p.xyx)*.1031);
        q += dot(q,q.yzx+31.32);
        return fract((q.x+q.y)*q.z);
      }
      void main() {
        vec3 ray = normalize(skyDirection);
        float elevation = max(ray.y,0.0);
        float lowSunGradient = smoothstep(.01,.66,elevation);
        float dayGradient = smoothstep(.005,.45,elevation);
        vec3 color = mix(horizon,upperSky,mix(lowSunGradient,dayGradient,daylight));
        float sheet = .29 + .038*sin(ray.x*8.0+ray.z*5.1);
        float wisps = .53 + .23*sin(ray.x*13.0+ray.z*9.0) + .12*sin(ray.x*31.0-ray.z*15.0);
        float cloud = (1.0-smoothstep(.012,.078,abs(elevation-sheet)))*wisps;
        color = mix(color,haze,cloud*mix(.34,.19,daylight)*(1.0-night*.82));
        if (night > .002 && ray.y > .015) {
          vec2 field = vec2(atan(ray.x,-ray.z)*36.0, asin(ray.y)*42.0);
          vec2 cell = floor(field);
          vec2 place = vec2(starHash(cell+11.0),starHash(cell+29.0))*.55+.225;
          float dist = length(fract(field)-place);
          float size = max(.075,length(fwidth(field))*.74);
          float star = step(.981,starHash(cell))*(1.0-smoothstep(.02,size,dist));
          color += vec3(.56,.74,1.0)*star*smoothstep(.02,.22,elevation)*night*.75;
          float moon = dot(ray,normalize(vec3(-.20,.16,-.96)));
          color += vec3(.25,.39,.63)*smoothstep(.988,.9999,moon)*night*.22;
          color += vec3(.91,.91,.79)*smoothstep(.99976,.99982,moon)*night*.92;
        }
        gl_FragColor = vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),t=new K(new vs(1,24,12),e);return t.name=`GardenSky`,t.frustumCulled=!1,t.renderOrder=1e3,t}var Iv=-.46;function Lv(e){return new gn(e.west,e.east,e.north,e.south)}function Rv(e){return{name:`AfternoonWater`,uniforms:{tDiffuse:{value:null},color:{value:new W},textureMatrix:{value:new H},time:{value:0},reflectionReady:{value:0},mirrorStrength:{value:1},pondRect:{value:Lv(Wf)},riverRect:{value:Lv(Uf)},bridgeRect:{value:Lv(Gf)},deepWater:{value:new W(Rm.water)},shallows:{value:new W(Rm.shallows)},horizon:{value:Nv.clone()},upperSky:{value:Pv.clone()}},vertexShader:`
      uniform mat4 textureMatrix;
      varying vec3 worldPoint;
      ${e?`varying vec4 reflected;`:``}
      void main() {
        vec4 point = vec4(position,1.0);
        worldPoint = (modelMatrix*point).xyz;
        ${e?`reflected = textureMatrix*point;`:``}
        gl_Position = projectionMatrix*modelViewMatrix*point;
      }
    `,fragmentShader:`
      uniform float time;
      uniform vec4 pondRect;
      uniform vec4 riverRect;
      uniform vec4 bridgeRect;
      uniform vec3 deepWater;
      uniform vec3 shallows;
      uniform vec3 horizon;
      uniform vec3 upperSky;
      varying vec3 worldPoint;
      ${e?`uniform sampler2D tDiffuse;
        uniform float reflectionReady;
        uniform float mirrorStrength;
        varying vec4 reflected;`:``}
      void main() {
        vec2 p = worldPoint.xz;
        vec4 rect = p.x < 0.0 ? pondRect : riverRect;
        float bank = min(min(p.x-rect.x,rect.y-p.x),min(p.y-rect.z,rect.w-p.y));
        if (p.x >= bridgeRect.x && p.x <= bridgeRect.y) {
          float shoulder = max(bridgeRect.z-p.y,p.y-bridgeRect.w);
          float shelf = smoothstep(.25,.8,shoulder)*(1.0-smoothstep(1.45,2.35,shoulder));
          bank = mix(bank,min(bank,.66),shelf);
        }
        float detail = 1.0-smoothstep(.07,.38,length(fwidth(p)));
        float wave = sin(dot(p,vec2(4.1,2.6))+time*1.45);
        float swell = sin(dot(p,vec2(1.75,-4.0))-time*.96);
        vec3 viewDir = normalize(cameraPosition-worldPoint);
        float grazing = 1.0-clamp(viewDir.y,0.0,1.0);
        grazing *= grazing;
        vec3 base = mix(shallows,deepWater,smoothstep(.08,1.6,bank+(wave+swell)*.055*detail));
        vec3 reflectedSky = mix(upperSky,horizon,grazing);
        base = mix(base,reflectedSky,.08+grazing*.22);
        base *= 1.0+(wave+swell)*.045*detail;
        ${e?`
          if (reflectionReady > 0.0 && reflected.w > 0.0) {
            vec2 uv = reflected.xy/reflected.w + vec2(wave,swell)*.003*detail;
            vec2 margin = min(uv,1.0-uv);
            float inside = smoothstep(0.0,.035,min(margin.x,margin.y));
            float nearCamera = 1.0-smoothstep(13.0,24.0,length(cameraPosition-worldPoint));
            vec3 mirror = texture2D(tDiffuse,clamp(uv,.001,.999)).rgb;
            base = mix(base,mirror*.66,reflectionReady*mirrorStrength*inside*nearCamera*(.12+grazing*.36));
          }`:``}
        gl_FragColor = vec4(base,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}}function zv(){let e=({west:e,east:t,north:n,south:r})=>[e,-r,0,t,-r,0,t,-n,0,e,-r,0,t,-n,0,e,-n,0];return new Yr().setAttribute(`position`,new G([...e(Wf),...e(Uf)],3))}function Bv(e){let t=new Mv(e,{textureWidth:320,textureHeight:224,multisample:0,clipBias:.002,shader:Rv(!0)}),n=t.onBeforeRender,r=new V(1/0,1/0,1/0),i=new Xt,a=new H,o=new ma,s=new H,c=[new _r(new V(Wf.west,-.49,Wf.north),new V(Wf.east,-.43000000000000005,Wf.south)),new _r(new V(Uf.west,-.49,Gf.north-11),new V(Uf.east,-.43000000000000005,Gf.south+11))],l=-1/0;return t.onBeforeRender=(e,u,d,f,p,m)=>{s.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),o.setFromProjectionMatrix(s);let h=d.position.y>-.46&&d.position.y<22&&c.some(e=>e.distanceToPoint(d.position)<9.5&&o.intersectsBox(e)),g=t.material.uniforms.reflectionReady;if(!h){g.value=0;return}let _=performance.now(),v=t.userData.lightingChanged||r.distanceToSquared(d.position)>.12||1-Math.abs(i.dot(d.quaternion))>12e-5||!a.equals(d.projectionMatrix);v&&_-l>=135&&(t.getReflectionCamera(d).layers.set(1),n.call(t,e,u,d,f,p,m),r.copy(d.position),i.copy(d.quaternion),a.copy(d.projectionMatrix),l=_,t.userData.lightingChanged=!1),g.value=Number(_-l<135||!v)},t}function Vv(e){let t=zv(),n=e?new K(t,new ks(Rv(!1))):Bv(t);n.name=`PondAndRiverWater`,n.position.y=Iv,n.rotation.x=-Math.PI/2;let r=n.material;return{surface:n,update(e){r.uniforms.time.value=e},setLighting(e,t,i,a,o){let{uniforms:s}=r;s.deepWater.value.copy(e),s.shallows.value.copy(t),s.horizon.value.copy(i),s.upperSky.value.copy(a),s.mirrorStrength.value=o,n.userData.lightingChanged=!0}}}var Hv=e=>new Ms({color:e}),Uv=Hv(6450256),Wv=Hv(6713693),Gv=Hv(7103829),Kv=Hv(8752508);function qv(){let e=[],t=[];for(let n=0;n<64;n++){let r=n/64*Math.PI*2,i=4*Math.sin(r*7+.5)+2*Math.cos(r*11),a=5.8+2.2*Math.sin(r*5+.6)+1.2*Math.cos(r*9);for(let[t,n]of[[-20,-.08],[0,a],[15,-.08]]){let a=i+t;e.push(-4+(105+a)*Math.cos(r),n,-23+(103+a)*Math.sin(r))}let o=n*3,s=(n+1)%64*3;t.push(o,s,o+1,s,s+1,o+1,o+1,s+1,o+2,s+1,s+2,o+2)}let n=new Yr;return n.setAttribute(`position`,new G(e,3)),n.setIndex(t),n.computeVertexNormals(),new K(n,Kv)}function Jv(e){let t=new U,n=e?57:64,r=e?n:n*2,i=new ua(new fs(1,0),Wv,r),a=new ua(new Ga(.14,.21,1,5),Gv,r),o=new H,s=new W;for(let e=0;e<r;e++){let t=e>=n,r=(e+(t?.5:0))/n*Math.PI*2+.04*Math.sin(e*2.81),c=3*Math.sin(e*3.15)+(t?11:0),l=-4+(63+c)*Math.cos(r),u=-23+(58+c)*Math.sin(r),d=4.6+1.35*Math.sin(e*1.43)+1.03*Math.cos(e*.31)+(t?1.5:0),f=2.65+.54*Math.cos(e*2.97);o.makeScale(f,d*.38,f*.91).setPosition(l,d*.7,u),i.setMatrixAt(e,o);let p=.81+.17*(.5+.5*Math.sin(e*2.21));i.setColorAt(e,s.setRGB(p,p,.98*p)),o.makeScale(1,d*.55,1).setPosition(l,d*.275,u),a.setMatrixAt(e,o)}return t.add(a,i),t}var Yv=[[[-40,16.8],[-17.8,16.8]],[[5.7,16.8],[Uf.west-.45,16.8]],[[Uf.east+.45,16.8],[37.3,16.8]],[[37.3,16.8],[41.2,13.1]],[[41.2,13.1],[41.2,-56.4]],[[41.2,-56.4],[37,-61]],[[37,-61],[Uf.east+.5,-61]],[[Uf.west-.5,-61],[-39,-61]],[[-39,-61],[-43,-56.4]],[[-43,-56.4],[-43,13.7]],[[-43,13.7],[-40,16.8]]];function Xv(e,t){let n=Yv.flatMap(([[t,n],[r,i]])=>{let a=Math.ceil(Math.hypot(r-t,i-n)/(e?1.48:1.24));return Array.from({length:a+1},(e,o)=>[t+(r-t)*o/a,n+(i-n)*o/a])}),r=new ua(new fs(1,0),Uv,n.length),i=new H,a=new W;return n.forEach(([n,o],s)=>{let c=.77+.11*Math.sin(s*1.21)+.09*Math.cos(s*.49);i.makeScale(e?1.17:.98,c,e?1.17:.98).setPosition(n,t(n,o)+c*.47,o),r.setMatrixAt(s,i);let l=.84+.13*(.5+.5*Math.sin(s*.92));r.setColorAt(s,a.setRGB(l,l,l))}),r}function Zv(e){let t=[8551253,9142358,7829073],n=6509882,r=16.8,i=-17.8,a=5.7,o=new ua(new Ua(1,1,1),Hv(0xffffff),267);o.name=`SouthBambooBoundary`;let s=new Xt,c=new H,l=new V(0,1,0),u=new W,d=0;function f(e,t,n,r){let i=t.clone().sub(e);s.setFromUnitVectors(l,i.clone().normalize()),c.compose(e.clone().lerp(t,.5),s,new V(n,i.length(),n)),o.setMatrixAt(d,c),o.setColorAt(d++,u.setHex(r))}for(let o=0;o<=12;o++){let s=z.lerp(i,a,o/12),c=e(s,r);f(new V(s,c,r),new V(s,c+1.26,r),.105,n);for(let e of[.33,.98])f(new V(s,c+e-.018,r),new V(s,c+e+.018,r),.115,5458229);if(o===12)break;let l=z.lerp(i,a,(o+1)/12);for(let t of[.33,.98])f(new V(s,c+t,r),new V(l,e(l,r)+t,r),.063,n);for(let n=1;n<=17;n++){let i=z.lerp(s,l,n/18),a=e(i,r),c=1.1+.075*Math.sin(n*1.7+o);f(new V(i,a,16.765),new V(i,a+c,16.765),.074,t[(o+n)%3])}}return o}function Qv(e,t){let n=new U;return n.name=`GardenPerimeter`,n.add(qv(),Jv(e),Xv(e,t),Zv(t)),n}var $v={west:-105,east:105,north:-108,south:65},ey=[...nm,Zf,Kf,Jf,{west:Af.x-Af.width/2,east:Af.x+Af.width/2,north:Af.z-Af.depth/2,south:Af.z+Af.depth/2}],ty=[[-35,-47,16,13,.74],[-19,-52,17,11,1.03],[-4,-52,14,10,1.18],[7,-57,12,12,.78],[23,-52,16,12,.96],[34,-45,12,19,1.12],[37,-21,10,16,.78],[36,1,15,12,.69],[-44,-23,15,17,1.05],[-41,1,16,16,.82],[-30,16,16,10,.59],[-18,10,5.5,6,.42],[5.6,9,3,6,.43],[-54,-69,28,14,1.12],[-24,-71,21,15,.91],[35,-67,27,19,1.2]];function ny(e,t,n){return Math.hypot(Math.max(0,e.west-t,t-e.east),Math.max(0,e.north-n,n-e.south))}function ry(e,t){let n=0;for(let[r,i,a,o,s]of ty){let c=Math.hypot((e-r)/a,(t-i)/o);n=Math.max(n,s*(1-z.smoothstep(c,0,1)))}if(n>0){let r=6;for(let n of ey)r=Math.min(r,ny(n,e,t));n*=z.smoothstep(r,1.65,5)}return-.022+n}function iy(e,t){let n=Math.ceil((e.east-e.west)/1.15),r=Math.ceil((e.south-e.north)/1.15),i=[],a=[];for(let t=0;t<=r;t++)for(let o=0;o<=n;o++){let s=z.lerp(e.west,e.east,o/n),c=z.lerp(e.north,e.south,t/r);if(i.push(s,ry(s,c),c),o<n&&t<r){let e=t*(n+1)+o,r=e+n+1;a.push(e,r,e+1,e+1,r,r+1)}}let o=new Yr;o.setAttribute(`position`,new G(i,3)),o.setIndex(a),o.computeVertexNormals();let s=new K(o,t?Xm:Ym);return s.receiveShadow=!0,s}var ay=[[-36,-37,5.3,1.8],[-39,-39,6.3,2.1],[-34,-41,5,1.9],[-25,-51,5.8,2.4],[-21,-49,7,2.4],[-17,-50,6,2.3],[-14,-51,7.4,2.5],[-9,-53,8,2.7],[-4,-54,6.5,2.1],[0,-52,7.8,2.7],[4,-50,5.4,1.8],[17,-49,4.8,1.75],[19,-54,5.6,1.85],[23,-56,6.8,2.3],[29,-54,7.4,2.5],[34,-51,8,2.37],[37,-46,6.65,2.3],[35,-40,5.8,2.1],[33.8,-29.6,5.6,1.8],[36,-27,6.85,2.23],[36.2,-20,5.1,1.75],[-38,-26,6.4,2.1],[-40,-29,5.5,1.9],[-37,-17,5.8,2.3],[-39,-5,5.2,1.65],[-41,-2,6.1,2.45],[-37,3,4.7,1.63],[-16.9,-14,4.3,1.45],[-18.5,-12.6,5.2,1.65],[-18.5,-6.8,4.4,1.55],[-16.9,5.1,4.2,1.35],[-13.4,7.4,4.7,1.5],[-15.4,7.15,5.65,1.65],[2.45,7.4,4.35,1.2],[4.84,7.05,5.3,1.4],[6.25,3.2,4.2,.78],[14.4,-29.7,4.3,.99],[15.42,-30.6,5,1.12],[33.2,-11.5,5.2,1.76],[35.08,-7.2,6.4,2.21],[33,-3.6,4.1,1.6],[-48,-57,6.2,2.4],[-39,-57,7.1,2.9],[1,-64,5.9,2.35],[22,-65,7.8,2.9]];function oy(e){let t=new H,n=new ua(new fs(1,1),Gm,ay.length*3),r=new ua(new Ga(.11,.2,1,6),$,ay.length);ay.forEach(([e,i,a,o],s)=>{let c=ry(e,i);t.makeScale(o,a*.65,o).setPosition(e,c+a*.325,i),r.setMatrixAt(s,t);for(let r=0;r<3;r++){let l=r*Math.PI*2/3+s*2.4,u=r===0?.19:.52;t.makeScale(o*(r===0?.86:.68),a*(r===0?.23:.19),o*.72).setPosition(e+Math.cos(l)*u*o,c+a*(r===0?.77:.67),i+Math.sin(l)*u*o),n.setMatrixAt(s*3+r,t);let d=.83+.15*(.5+.5*Math.sin(s*2.947+r*7.2));n.setColorAt(s*3+r,new W(d,d,.93*d))}}),n.castShadow=r.castShadow=!0,n.receiveShadow=!0,n.layers.enable(1),r.layers.enable(1),e.add(r,n)}function sy(){let e=new To;e.moveTo(-.045,0),e.quadraticCurveTo(0,.032,.055,.003),e.quadraticCurveTo(.013,-.031,-.045,0);let t=new q({color:9336660,roughness:1}),n=new ua(new gs(e),t,28),r=new qn,i=[[-36,-37],[-34,-41],[-37,3],[-34.27,-29.2]],a=0;for(let[e,t]of i)for(let i=0;i<7;i++){let o=i*2.399963,s=.16+.11*i,c={x:e+Math.cos(o)*s,z:t+Math.sin(o)*s};Bp(Wf,c)||nm.some(e=>Bp(e,c))||(r.position.set(c.x,ry(c.x,c.z)+.013,c.z),r.rotation.set(-Math.PI/2,0,o),r.updateMatrix(),n.setMatrixAt(a++,r.matrix))}return n.count=a,n}function cy(e=!1){let t=new U;t.name=`FrameworkGroundAndEdges`;let n=Vp($v,Uf).flatMap(e=>Vp(e,Wf)).map(t=>iy(t,e));t.add(...n,Qv(e,ry)),oy(t),t.add(sy());let r=ih(`GateReturnsAndCourtEdges`);for(let[e,t]of[[-15.2,-9.63],[-.39,5.18]]){let n=t-e,i=(t+e)/2;r.part(`box`,Bm,i,.18,7.43,n,.36,.94),r.part(`box`,Bm,i,1.14,7.43,n,1.85,.55),r.part(`box`,Hm,i,2.12,7.43,n+.14,.16,.72)}for(let[e,t,n]of[[-15.42,1,8.2],[5.42,1,8.2],[-16.42,-15.6,6],[6.37,-14.3,4.8]])r.part(`box`,Bm,e,.13,t,.66,.27,n),r.part(`box`,Vm,e,.28,t,.72,.1,n);for(let[e,t,n]of[[-20.1,-25.4,1.25],[15.45,-28.65,4]])r.part(`box`,Bm,e-.1,.1,t,.32,.22,n);return t.add(r.finish()),t.add(ly()),{root:t,surfaces:n}}function ly(){let e=new fs(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.13*Math.sin(n*15.9+i*8.7+r*5.1);t.setXYZ(e,n*a,Math.max(-.76,r*a),i*a)}e.computeVertexNormals();let n=[];for(let[e,t]of[-58,-52,-43,-35,-28.1,-17.4,-12.1,-5,3.6,11.2,18.6].entries())for(let r of[-1,1]){let i=r<0?Uf.west:Uf.east;n.push([i+r*.34,-.13,t,.35,.4,.84+.21*Math.cos(e)]),n.push([i+r*.53,0,t-.79,.3,.33,.71]),n.push([i+r*.33,-.18,t+.76,.26,.28,.53])}for(let[e,t]of[[1,Uf.west],[-1,Uf.east]])n.push([t+e*.38,-.28,Gf.north-1.16,.46,.32,.33],[t+e*.91,-.3,Gf.north-1.44,.3,.26,.26],[t+e*.46,-.25,Gf.south+1.08,.53,.35,.28],[t+e*.98,-.32,Gf.south+1.34,.31,.27,.38]);for(let[e,t]of[[-33.78,-29.2],[-33.77,-26.8],[-33.8,-24.1],[-32.6,-21.62],[-27.5,-21.62],[-25.23,-25.4]])n.push([e,-.16,t,.37,.35,.53],[e,-.185,t+.35,.27,.27,.3]);let r=new ua(e,Zm,n.length),i=new qn;for(let[e,[t,a,o,s,c,l]]of n.entries())i.position.set(t,Math.max(a,ry(t,o)-.15),o),i.scale.set(s,c,l),i.rotation.set(.13*Math.sin(e),.17*Math.sin(e*2.39),.13*Math.cos(e)),i.updateMatrix(),r.setMatrixAt(e,i.matrix);return r.castShadow=r.receiveShadow=!0,r}function uy(){let e=new U;e.name=`NorthBridgeMass`;let t=Gf.east-Gf.west,n=(Gf.west+Gf.east)/2;sh(e,Vm,n,-.22,(Gf.north+Gf.south)/2,t,.45,Gf.south-Gf.north+.92);let r=[];for(let i of[Gf.north-.38,Gf.south+.38]){r.push(sh(e,Vm,n,.2,i,t,.4,.29)),r.push(sh(e,Bm,n,.92,i,t,.2,.26));for(let t of[Gf.west+.21,n,Gf.east-.21])r.push(sh(e,Bm,t,.535,i,.37,1.07,.38));for(let[t,n]of[[Gf.west-.55,1.08],[Gf.east+.55,1.08]])r.push(sh(e,Bm,t,.41,i,n,.82,.62)),r.push(sh(e,Bm,t,.86,i,n+.1,.14,.72))}for(let t of[Gf.west-.64,Gf.east+.64])for(let n of[-1,1]){let i=(n<0?Gf.north:Gf.south)+n*.79;r.push(sh(e,Bm,t,.16,i,.92,.32,.7)),r.push(sh(e,Bm,t,.72,i,.64,.96,.55)),r.push(sh(e,Vm,t,1.25,i,.78,.14,.65))}return{root:e,rails:r}}function dy(){let e=new U;e.name=`RiverAndPondOutline`;for(let t of[Uf,Wf]){let n=-.02-Iv,r=Iv+n/2;for(let i of[t.west-.035,t.east+.035])sh(e,Vm,i,r,(t.north+t.south)/2,.07,n,t.south-t.north);for(let i of[t.north-.035,t.south+.035])sh(e,Vm,(t.west+t.east)/2,r,i,t.east-t.west,n,.07)}return e}var fy=`"Noto Serif CJK SC","Noto Serif CJK JP","Songti SC","Yu Mincho",serif`;function py(e,t,n,r=!1){let i=document.createElement(`canvas`);i.width=e,i.height=t;let a=i.getContext(`2d`),o=B1(e,t),s=a.createLinearGradient(0,0,0,t);s.addColorStop(0,`#443025`),s.addColorStop(.46,`#33231c`),s.addColorStop(1,`#271c17`),a.fillStyle=s,a.fillRect(0,0,e,t);for(let n=0;n<16;n++){let r=t*(n+.52)/16;a.strokeStyle=n%3==0?`#a77e511a`:`#1a120e50`,a.lineWidth=t*.006,a.beginPath(),a.moveTo(0,r),a.bezierCurveTo(e*.27,r+t*.035,e*.72,r-t*.03,e,r),a.stroke()}let c=t*.05;a.lineWidth=t*.015,a.strokeStyle=`#a28150`,a.strokeRect(c,c,e-2*c,t-2*c),a.lineWidth=t*.006,a.strokeStyle=`#6b4e35`,a.strokeRect(c*1.45,c*1.45,e-c*2.9,t-c*2.9);function l(i,a,o,s){i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=i.strokeStyle=a,i.lineJoin=`round`,i.lineCap=`round`,i.lineWidth=Math.max(1,t*.01+s);for(let{text:r,x:a=.5,y:s=.52,size:c=.59,width:l=.84}of n)i.font=`800 ${Math.round(t*c)}px ${fy}`,i.strokeText(r,a*e,s*t+o,l*e),i.fillText(r,a*e,s*t+o,l*e);if(r){let n=e*.257,r=e*.163,a=e*.108,c=t*.52+o;i.lineWidth=t*.058+s,i.beginPath(),i.moveTo(n,c),i.lineTo(a,c),i.lineTo(r,c-t*.13),i.moveTo(a,c),i.lineTo(r,c+t*.13),i.stroke()}}l(a,`#170e0a`,t*.012,t*.023),l(a,`#9d7c4e`,t*-.01,t*.01),l(a,`#f5dfad`,0,0),l(o.ctx,`#ffffff`,0,0);let u=new za(i);return u.colorSpace=ot,u.anisotropy=o.map.anisotropy=4,z1(new q({map:u,roughness:.96,side:2,emissive:0xe6c284,emissiveMap:o.map,emissiveIntensity:.21}),o.map,.39)}var my=Qm(6908237),hy=Qm(9007960),gy=(e,t,n)=>new V(e,t,n);function _y(){let e=new U;e.name=`MaintenanceAreas`;let t=py(768,254,[{text:a(`整備中`),y:.35,size:.44},{text:a(`敬请期待`),y:.75,size:.28}]);for(let{height:n,entries:r}of Pp)for(let{x:i,z:a,width:o,yaw:s}of r){let r=new U;r.position.set(i,n,a),r.rotation.y=s;let c=ih(`SingleHorizontalBamboo`),l=Math.ceil(o/2.6);for(let e=0;e<=l;e++){let t=-o/2+o*e/l;c.part(`column`,my,t,.375,0,.105,.75,.105),c.part(`column`,hy,t,.62,0,.115,.038,.115)}for(let e=0;e<l;e++){let t=-o/2+o*e/l,n=t+o/l;c.segment(`tile`,my,gy(t-.065,.62,0),gy(n+.065,.62,0),.057)}let u=-Math.min(o*.31,1.8);c.part(`box`,Hm,u,.5,-.23,.07,1,.068),c.part(`box`,$,u,.98,-.23,.77,.27,.065);let d=new K(new ms(.74,.245),t);d.position.set(u,.98,-.195),r.add(c.finish(),d),e.add(r)}let n=ih(`SekimoriStones`);for(let[e,t]of[[-24.74,-20.27],[30.35,-35.97]]){n.part(`footing`,Vm,e,.078,t,.19,.16,.2);for(let r of[-.038,.038])n.segment(`tile`,hy,gy(e+r,.058,t-.108),gy(e+r,.158,t-.045),.018),n.segment(`tile`,hy,gy(e+r,.158,t-.045),gy(e-r,.153,t+.072),.018)}return e.add(n.finish()),e}var vy=Jm(Bm.clone(),`memorial-aged-stone`,`
  vec2 mineral = vec2(p.x + p.y*.59,gardenPosition.y);
  float aggregate = gardenNoise(mineral*32.0) - .5;
  float weather = gardenNoise(mineral*5.6);
  float baseTinge = 1.0-smoothstep(.54,.95,gardenPosition.y + .09*weather);
  diffuseColor.rgb *= .94 + .12*weather + .14*aggregate;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(.78,.86,.67),baseTinge*.44);
`),yy=[a(`愿安息`),a(`一路走好`),a(`永远想念你`),a(`愿你安宁`),a(`常在心间`),a(`想念如初`)];function by(){let e=new U,t=[],n=new To;n.moveTo(-.34,.13),n.lineTo(.34,.13),n.lineTo(.34,1.01),n.lineTo(.23,1.14),n.lineTo(-.23,1.14),n.lineTo(-.34,1.01),n.closePath();let r=new ls(n,{depth:.19,bevelThickness:.033,bevelSize:.035,bevelSegments:2,steps:1});for(let n of[-34.5,-32,-29.5])for(let i of[20.5,23,25.5,28]){let a=new U;a.position.set(i,jp[0].height,n),e.add(a);let o=yy[t.length%yy.length],s=E0(a,r,vy,0,0,-.095);D0(a,Vm,0,.07,0,.89,.14,.47),O0(a,o,`#44352c`,.69,.185,.85,.13),t.push({hit:s,message:o,x:i,z:n})}return{root:e,entries:t}}var xy=`guideng-memorial-lamps`,Sy=`guideng-pet-memorial-lamps`,Cy=`guideng-memorial-dedications`;function wy(e){try{return JSON.parse(e()??`null`)}catch{return null}}function Ty(e){let t=new Set;for(let n of[wy(()=>localStorage.getItem(e)),wy(()=>sessionStorage.getItem(e))])if(Array.isArray(n))for(let e of n)typeof e==`string`&&t.add(e);return[...t]}function Ey(e,t){let n=JSON.stringify([...new Set([...Ty(e),...t])]);try{localStorage.setItem(e,n)}catch{try{sessionStorage.setItem(e,n)}catch{}}}var Dy=`guideng-memorial-dedication-dates`,Oy=/^(court-[0-2]-[0-3]|stone-(?:[0-9]|1[01]))$/,ky=/^paw-(?:[0-9]|1[0-5])$/,Ay=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},jy=e=>typeof e==`string`&&/^\d{4}-\d{2}-\d{2}T/.test(e)&&Number.isFinite(Date.parse(e)),My=(e,t)=>Object.fromEntries(Object.entries(Ay(e)).filter(e=>Oy.test(e[0])&&t(e[1]))),Ny=e=>My(e,e=>typeof e==`string`&&e.trim().length>0&&e.length<=64);function Py(e){let t=My(wy(()=>localStorage.getItem(Dy)),jy);localStorage.setItem(Dy,JSON.stringify({...t,[e]:new Date().toISOString()}))}function Fy(){return{version:1,exportedAt:new Date().toISOString(),memorial:{lamps:Ty(xy).filter(e=>Oy.test(e)),dedications:Ny(wy(()=>localStorage.getItem(Cy))),dates:My(wy(()=>localStorage.getItem(Dy)),jy)},pet:{lamps:Ty(Sy).filter(e=>ky.test(e))}}}function Iy(e){let t=Ay(e),n=Ay(t.memorial),r=Ay(t.pet);if(t.version!==1||!Array.isArray(n.lamps)||!Array.isArray(r.lamps)||!n.dedications||typeof n.dedications!=`object`||Array.isArray(n.dedications))throw Error(`Invalid memorial backup`);let i=Fy(),a=Ny(n.dedications),o=My(n.dates,jy);for(let e of Object.keys(a))o[e]||delete i.memorial.dates[e];let s=(e,t,n)=>[...new Set([...e,...t.filter(e=>typeof e==`string`&&n.test(e))])],c=[[xy,s(i.memorial.lamps,n.lamps,Oy)],[Sy,s(i.pet.lamps,r.lamps,ky)],[Cy,{...i.memorial.dedications,...a}],[Dy,{...i.memorial.dates,...o}]],l=c.map(([e])=>localStorage.getItem(e)),u=0;try{for(let[e,t]of c)localStorage.setItem(e,JSON.stringify(t)),u++}catch(e){for(let e=u-1;e>=0;e--){let t=c[e][0],n=l[e];n===null?localStorage.removeItem(t):localStorage.setItem(t,n)}throw e}}function Ly(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(n),3e4)}function Ry(e){let t=document.createElement(`button`);return t.type=`button`,t.textContent=a(e),t}function zy(){let e=Ry(`设置`);e.id=`memorial-settings`,e.setAttribute(`aria-label`,e.textContent),e.title=e.textContent,e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16m-16 6h16M8 4v4m7 2v4m-5 2v4"/></svg>`;let t=document.createElement(`dialog`);t.className=`new-year-dialog`;let n=document.createElement(`h2`);n.id=`memorial-settings-title`,n.textContent=a(`设置`),t.setAttribute(`aria-labelledby`,n.id);let r=document.createElement(`details`),i=document.createElement(`summary`);i.textContent=a(`纪念记录备份与恢复`);let o=Ry(`导出纪念记录`);o.addEventListener(`click`,()=>{let e=Fy();Ly(new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),`guideng-memorial-${e.exportedAt.slice(0,10)}.json`)});let s=Ry(`导入纪念记录`),c=document.createElement(`input`);c.type=`file`,c.accept=`.json,application/json`,c.hidden=!0;let l=document.createElement(`p`);l.role=`status`,s.addEventListener(`click`,()=>c.click()),c.addEventListener(`change`,async()=>{let e=c.files?.[0];if(e)try{if(e.size>262144)throw Error(`Invalid memorial backup`);Iy(JSON.parse(await e.text())),window.location.reload()}catch{l.textContent=a(`未能恢复纪念记录，请检查备份文件或浏览器的存储设置。`),c.value=``}});let u=Ry(`关闭`);u.addEventListener(`click`,()=>t.close()),e.addEventListener(`click`,()=>t.showModal());let d=document.createElement(`small`);d.id=`memorial-retention`,d.textContent=a(`纪念记录没有保存期限，存于此浏览器。换设备或清除数据前，请导出备份。`),r.append(i,d,o,s,c,l),t.append(n,r,u),document.querySelector(`#garden-toolbar`).append(e),document.body.append(t)}function By(e,t=`guideng-memorial-lamps`,n=1){let r=new U,i=new Set(e.map(e=>e.id)),a=new Set(Ty(t).filter(e=>i.has(e)));a.size&&Ey(t,a);let o=document.createElement(`canvas`);o.width=o.height=64;let s=o.getContext(`2d`),c=s.createRadialGradient(32,32,2,32,32,32);c.addColorStop(0,`#dfac76a0`),c.addColorStop(.55,`#d8a77638`),c.addColorStop(1,`#d8a77600`),s.fillStyle=c,s.fillRect(0,0,64,64);let l=new za(o);l.colorSpace=ot;let u=new Di({map:l,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),d=0,p=e.map(({id:e,x:i,y:o,z:s,alwaysLit:c})=>{let l=new U;l.position.set(i,o,s),l.scale.setScalar(n),r.add(l),D0(l,Vm,0,.042,0,.29,.084,.29);let p=T0(9009247);D0(l,p,0,.195,0,.177,.224,.177);for(let e of[-1,1])for(let t of[-1,1])D0(l,Vm,e*.103,.193,t*.103,.038,.23,.038);let m=E0(l,new Ga(.067,.212,.125,4),Um,0,.357,0);m.rotation.y=Math.PI/4,D0(l,Um,0,.435,0,.073,.05,.073);let h=-1/0,g=1,_=E0(l,new ms(.95,.95),u.clone(),0,.004,0,!1);_.rotation.x=-Math.PI/2;function v(){let t=c||a.has(e);_.visible=t,p.emissive.setHex(Rm.lamp),p.emissiveIntensity=(t?.68*g:0)+d*1.55,_.material.opacity=g}return v(),{id:e,refresh:v,anchor:new V(i,o+.46*n,s),hits:l.children.filter(e=>e instanceof K).filter(e=>e!==_),light(){a.has(e)||(a.add(e),t===`guideng-memorial-lamps`&&(h=performance.now(),g=0),v(),Ey(t,a),t===`guideng-memorial-lamps`&&!c&&f(`memorial_lamp_lit`))},update(e){g>=1||(g=z.smoothstep(e-h,0,1160),v())}}});return{root:r,entries:p,count:()=>a.size,update(e){for(let t of p)t.update(e)},pools:e.map(({x:e,y:t,z:r})=>({x:e,y:t,z:r,radius:.78*n})),setWarmth(e){d=e;for(let e of p)e.refresh()}}}var Vy=`guideng-memorial-dedications`;function Hy(){let e=document.createElement(`dialog`);e.id=`memorial-dedication`,e.className=`new-year-dialog`;let t=document.createElement(`form`),n=document.createElement(`h2`);n.id=`memorial-dedication-title`,n.textContent=a(`为想念的人点一盏灯`),e.setAttribute(`aria-labelledby`,n.id);let r=document.createElement(`label`);r.textContent=a(`写下名字或一句想说的话`);let i=document.createElement(`input`);i.type=`text`,i.required=!0,i.maxLength=64,r.append(i);let o=document.createElement(`p`);o.textContent=a(`一盏灯，重在心意。`);let s=document.createElement(`button`);s.textContent=a(`点亮纪念灯`);let c=document.createElement(`button`);c.type=`button`,c.textContent=a(`关闭`),c.addEventListener(`click`,()=>e.close()),t.append(n,r,o,s,c),e.append(t),document.body.append(e);let l={};try{let e=JSON.parse(localStorage.getItem(Vy)??`{}`);e&&typeof e==`object`&&!Array.isArray(e)&&(l=Object.fromEntries(Object.entries(e).filter(([,e])=>typeof e==`string`)))}catch{}let u;return t.addEventListener(`submit`,t=>{t.preventDefault();let n=i.value.trim();if(u&&n){l[u.id]=n;try{localStorage.setItem(Vy,JSON.stringify(l)),Py(u.id)}catch{}u.accept(n),e.close()}}),i.addEventListener(`input`,()=>i.setCustomValidity(i.value.trim()?``:a(`写下名字或一句想说的话`))),e.addEventListener(`close`,()=>{u=void 0}),(t,n)=>{e.open||(u={id:t,accept:n},i.value=l[t]??``,i.setCustomValidity(``),e.showModal(),i.focus())}}function Uy(e,t,n,r,i){let o=document.querySelector(`#${e}-panel`),s=document.querySelector(`#${e}-message`),c=document.querySelector(`#${e}-count`),l=new Map,u=!1,d,f=[],p=document.createElement(`button`);p.type=`button`,p.dataset.tributeAction=e,p.textContent=a(`点亮纪念灯`),p.hidden=!0,p.addEventListener(`click`,()=>d?.activate());let m=r.add(p,()=>d?.anchor);function h(){c.textContent=a(`已点亮 {n} 盏`,n.count())}h();for(let{hit:e,message:n}of t)l.set(e,()=>{s.textContent=n,s.hidden=o.hidden=!1});for(let{id:e,hits:t,light:r,anchor:a}of n.entries){function n(){let t=e=>{r(),h(),u=!0,c.hidden=o.hidden=!1,e&&(s.textContent=e,s.hidden=!1)};i?i(e,t):t()}for(let e of t)l.set(e,n);f.push({anchor:a,activate:n})}return{blockers:[...t.map(({hit:e})=>e),...n.entries.flatMap(({hits:e})=>e)],pick(e){let t=l.get(e);return t?(t(),!0):!1},update(e,t,n){d=void 0;let r=1.85;if(e&&n)for(let e of f){let n=Math.hypot(t.x-e.anchor.x,t.z-e.anchor.z);n<r&&(r=n,d=e)}p.hidden=!d,m(r),c.hidden=!(e||u),o.hidden=c.hidden&&s.hidden},clearSelection(){s.hidden=!0,u=!1}}}function Wy(e,t,n,i){let o=new U;o.name=`MemorialGarden`;let s=document.querySelector(`#memorial-panel`);zy(),e.add(o);let c=[],l=.025;for(let[e,t]of jp.entries()){let n=e===0?t.height:l,r=D0(o,e===0?Bm:Ym,(t.west+t.east)/2,n/2,(t.north+t.south)/2,t.east-t.west,n,t.south-t.north);o.add(T_([t],n+.003)),r.castShadow=e===0,c.push(r)}let[u,d,f]=jp,p=by(),m=Array.from({length:3},(e,t)=>Array.from({length:4},(e,n)=>({id:`court-${t}-${n}`,alwaysLit:t===1&&n===1,x:d.west+.75+n*1.16,y:l,z:d.north+.8+t*1.2}))).flat(),h=By([...p.entries.map(({x:e,z:t},n)=>({id:`stone-${n}`,x:e-.36,y:u.height,z:t+.47})),...m]),g=f.west+.59,_=(f.north+f.south)/2,v=U0(g,l,_,`silver`),y=M0(`silver`),b={x:g-1.12,z:_};o.add(p.root,h.root,v.root),v.root.traverse(e=>{e instanceof K&&e.castShadow&&c.push(e)});let x=new U;x.position.set(Kf.west+.66,0,-24.76),x.rotation.y=-Math.PI/4,c.push(D0(x,$,0,.43,0,.083,.86,.083)),c.push(D0(x,$,0,.95,0,.88,.25,.061)),E0(x,new ms(.82,.22),py(768,206,[{text:`给想念的人`,size:.59}]),0,.956,.032,!1),o.add(x);let S=Uy(`memorial`,p.entries,h,i,Hy());c.push(...S.blockers);let C=document.querySelector(`#memorial-offer`);C.textContent=a(`银纸追思`);let w=document.createElement(`small`);w.textContent=a(`写下心意，再把信交给火。`),w.hidden=!0,r===`ko`&&s.append(w);let T=i.add(C,new V(g,.875,_)),E=!1;return C.addEventListener(`click`,()=>{E&&t()&&!C.disabled&&y.open(()=>n(b,()=>{let e=performance.now();v.offer(e),y.start(e)}))}),{nightLanterns:h,blockers:c,pick:S.pick,update(e,n,r){h.update(e),E=Bp(Kf,n)&&Math.hypot(n.x-g,n.z-_)<=2.85;let i=v.update(e);C.hidden=!E,w.hidden=!E,C.disabled=i||!t(),E&&T(Math.hypot(n.x-g,n.z-_)),S.update(r||Bp(Kf,n),n,t()),i&&E&&(s.hidden=!0);let a=y.update(e);return a&&Math.hypot(n.x-b.x,n.z-b.z)<.55?{paperReach:a.reach,facing:{x:g,z:_}}:void 0},clearSelection:S.clearSelection}}var Gy=Qm(7039324),Ky=Qm(5332307),qy=[Qm(5594949),Qm(7173974),Qm(7897696)],Jy=new fs(1,0),Yy=new vs(1,12,9),Xy=new q({color:0xd3b084,emissive:Rm.lamp,emissiveIntensity:0,roughness:.77});function Zy(){let e=new U;e.name=`PetMemorialEntranceSign`,e.position.set(Sp.x,0,Sp.z),e.rotation.y=Sp.yaw,e.scale.y=Sp.height/1.83;for(let t of[-1,1]){D0(e,Vm,t*1.25,.11,0,.31,.22,.31),D0(e,Hm,t*1.25,.905,0,.16,1.73,.17),D0(e,Ky,t*1.25,1.8,0,.195,.06,.2);for(let n of[1.02,1.59])D0(e,Ky,t*1.32,n,.091,.069,.069,.027)}D0(e,$,0,1.31,.025,2.97,.83,.13);for(let t of[.894,1.73])D0(e,Hm,0,t,.04,Sp.width,.058,.17);for(let t of[-.048,.094])D0(e,Hm,0,1.154,t,2.83,.016,.008);let t=new ms(2.8,.764),n=py(1024,280,[{text:Of.name,y:.35,size:.51},{text:Of.dedication,y:.78,size:.28}]);return E0(e,t,n,0,1.31,.102,!1),E0(e,t,n,0,1.31,-.057,!1).rotation.y=Math.PI,e}function Qy(e,t,n,r,i,a,o,s=Bm){let c=E0(e,Yy,s,t,n,r);return c.scale.set(i,a,o),c}function $y(e,t,n,r){let i=new U;if(i.name=`PetStoneFigure-${e}`,i.position.set(t,0,n),i.rotation.y=r,D0(i,Vm,0,.073,0,.83,.139,.67),e===`turtle`){Qy(i,0,.31,-.08,.28,.175,.3),Qy(i,0,.24,.242,.111,.095,.132,Vm);for(let e of[-1,1])for(let t of[-.2,.08])Qy(i,e*.23,.18,t,.132,.06,.109,Vm);let e=new Co,t=Array.from({length:9},(e,t)=>{let n=t*Math.PI/4;return new V(Math.cos(n)*.14,.455,-.08+Math.sin(n)*.148)});for(let n=0;n<t.length-1;n++)e.add(new vo(t[n],t[n+1]));return E0(i,new bs(e,16,.007,4,!1),Gy,0,0,0),i}let a=e===`cat`,o=a?Bm:Vm;Qy(i,0,.405,-.067,.18,.261,.193,o),Qy(i,0,.7,.027,.174,.168,.16,o);for(let e of[-1,1]){if(Qy(i,e*.084,.206,.088,.065,.068,.125,o),Qy(i,e*.147,.266,-.093,.078,.13,.138,o),a){let t=E0(i,new Ka(.079,.174,4),o,e*.104,.849,.017);t.rotation.z=-e*.24}else{let t=Qy(i,e*.142,.66,.034,.066,.15,.083,o);t.rotation.z=e*.22}Qy(i,e*.062,.722,.163,.021,.016,.015,Gy)}return Qy(i,0,.66,.16,a?.069:.107,.058,.067,o),Qy(i,0,.685,.215,.026,.018,.016,Gy),E0(i,new bs(new ro([new V(.04,.32,-.22),new V(.2,.23,-.31),new V(.28,.18,-.15),new V(.22,.17,.08)]),12,a?.039:.054,5,!1),o,0,0,0),i}function e2(e,t,n,r,i){for(let a=0;a<6;a++){let o=a*2.399+i,s=new V(n+Math.cos(o)*.2,0,r+Math.sin(o)*.19),c=s.clone().add(new V(Math.cos(o)*.37,1.1+a*.29,Math.sin(o)*.29));t.segment(`tile`,qy[a%3],s,c,.045);for(let n=1;n<5;n++){let r=s.clone().lerp(c,n*.18);if(t.part(`column`,qy[0],r.x,r.y,r.z,.061,.032,.061),!(n<2))for(let t of[-1,1]){let i=E0(e,Jy,qy[(a+n)%3],r.x+t*.13,r.y+.075,r.z+t*.08);i.scale.set(.23,.021,.066),i.rotation.set(0,o+t*.38,t*.4)}}}}function t2(e,t,n=.016,r=Dp){let i=new ro(e.map(({x:e,z:t})=>new V(e,n,t)),t),a=Math.ceil(i.getLength()/.22),o=[],s=[];for(let e=0;e<=a;e++){let t=i.getPointAt(e/a),n=i.getTangentAt(e/a),c=n.z*r/2,l=-n.x*r/2;if(o.push(t.x+c,t.y,t.z+l,t.x-c,t.y,t.z-l),e>0){let t=(e-1)*2;s.push(t,t+1,t+2,t+1,t+3,t+2)}}let c=new Yr;c.setAttribute(`position`,new G(o,3)),c.setIndex(s),c.computeVertexNormals();let l=new K(c,w_);return l.name=t?`PetMemorialLoopPath`:`PetMemorialEntryPath`,l.receiveShadow=!0,l}function n2(){let e=new U,t=new U,n=ih(`PetGardenPavingAndLanterns`);e.add(T_(Ap,.013,!0),t2(kp,!1),t2(Op,!0));let r=t2([{x:17.02,z:-22.32},{x:17.77,z:-21.53},{x:18.38,z:-20.45},{x:18.63,z:-19.14},kp[0]],!1,.042,1.29);r.name=`PetMemorialApproachFork`,e.add(r);for(let[e,t]of[[18.46,-22.16],[19.12,-20.78],[19.44,-19.15]])n.part(`footing`,Bm,e,.12,t,.27,.24,.28),n.part(`box`,Vm,e,.275,t,.21,.15,.21),n.part(`box`,Xy,e,.365,t,.14,.13,.14),n.part(`footing`,Bm,e,.46,t,.31,.095,.31,Math.PI/4);for(let e of[17.71,19.56])n.part(`footing`,Bm,e,.12,-18.04,.41,.24,.39,Math.PI/8);let{x:i,north:a,south:o,height:s}=Cp,c=o-a;for(let e of[a,(a+o)/2,o])n.part(`footing`,Vm,i,.07,e,.28,.14,.28),n.part(`box`,Hm,i,(s+.09)/2,e,.15,s-.09,.15),n.part(`footing`,Ky,i,s-.045,e,.2,.09,.2);for(let e of[.26,s-.12])n.part(`box`,$,i,e,(a+o)/2,.115,.11,c);for(let e=1;e<10;e++)n.part(`box`,Hm,i,(s+.14)/2,a+e*c/10,.071,s-.38,.071);let l=[[16.42,-14.25],[27.82,-13.26],[22.87,-10.03]];for(let[e,t]of l){n.part(`footing`,Vm,e,.115,t,.42,.22,.42),n.part(`column`,$,e,.55,t,.095,.8,.095),n.part(`box`,Hm,e,1,t,.32,.087,.32),n.part(`box`,Xy,e,1.15,t,.225,.226,.225);for(let r of[-1,1])for(let i of[-1,1])n.part(`box`,Ky,e+r*.125,1.15,t+i*.125,.046,.24,.046);n.part(`footing`,Hm,e,1.319,t,.39,.132,.39,Math.PI/4)}for(let[e,r,i]of[[30.85,-12.84,3],[30.75,-9.04,8]])e2(t,n,e,r,i);for(let[e,n,r,i,a]of[[23.13,-7.29,2.75,1.07,.2],[30.68,-9.44,2.21,.88,2.42]]){let o=z_(`pine`,r,i,a);o.position.set(e,0,n),t.add(o)}for(let e=0;e<8;e++){let r=e/7,i=Math.sin(e*2.3997),a=20.44+r*5.52,o=1.58+i*.17+Math.sin(r*9)*.1;n.part(`footing`,Gm,a,.05,o,.29+.1*i,.14,.46,i),E0(t,Jy,qy[e%3],a,.15,o).scale.set(.29,.2,.24)}return t.add(Zy(),...Ep.map(({kind:e,x:t,z:n,yaw:r})=>$y(e,t,n,r))),_g(t,7),e.add(t,n.finish()),{root:e,pools:l.map(([e,t])=>({x:e,z:t,y:0,radius:1.25})),setWarmth:e=>{Xy.emissiveIntensity=.62*e}}}var r2=[`豆豆`,`小满`,`可可`,`球球`,`栗子`,`团团`,`小白`,`阿福`,`米粒`,`布丁`,`点点`,`小桃`,`雪球`,`糖糖`,`木木`,`悠悠`],i2=[a(`谢谢你把平常的日子过成了礼物。`),a(`愿你有一片永远晒得到太阳的地方。`),a(`你的小脚印，还在我心里。`),a(`草香、微风和自由，都留给你。`),a(`愿那边的每一条小路都走得轻松。`),a(`那声轻轻的呼噜，我一直记得。`),a(`一起慢慢走过的日子，我会好好收着。`),a(`小小的一生，给了我很大的爱。`),...Df.addedInscriptions];function a2(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=(e,n)=>{t.save(),t.translate(0,e),t.fillStyle=n;for(let[e,n,r,i,a]of[[32,50,11,15,-.42],[52,32,11,17,-.14],[78,32,11,17,.14],[98,50,11,15,.42]])t.beginPath(),t.ellipse(e,n,r,i,a,0,Math.PI*2),t.fill();t.beginPath(),t.moveTo(65,60),t.bezierCurveTo(51,58,47,72,35,83),t.bezierCurveTo(23,108,50,114,65,101),t.bezierCurveTo(81,114,108,108,95,83),t.bezierCurveTo(84,72,78,58,65,60),t.fill(),t.restore()};n(3,`#a49d8f`),n(0,`#585b51`);let r=new za(e);return r.colorSpace=ot,new Di({map:r,transparent:!0,alphaTest:.08,depthWrite:!1})}function o2(){let e=new U;e.name=`PetPawMemorialStones`;let t=a2(),n=new ms(.32,.32),r=new To;r.moveTo(-.237,.106),r.lineTo(.237,.106),r.quadraticCurveTo(.275,.13,.267,.26),r.lineTo(.258,.487),r.bezierCurveTo(.258,.68,.123,.741,0,.743),r.bezierCurveTo(-.123,.741,-.258,.68,-.258,.487),r.lineTo(-.269,.24),r.quadraticCurveTo(-.275,.13,-.237,.106);let i=new ls(r,{depth:.14,bevelEnabled:!0,bevelSegments:2,bevelThickness:.029,bevelSize:.033,steps:1,curveSegments:9}),a=[1.01,1.08,.98,1.12,1.06,.96,1.11,1.03];return{root:e,entries:wp.map(({x:r,z:o,yaw:s},c)=>{let l=new U;l.position.set(r,0,o),l.rotation.y=s;let u=(a[c%a.length]-.112)/.67;D0(l,Vm,0,.056,0,.69,.112,.49);let d=E0(l,i,Bm,0,.112-.073*u,-.07);d.scale.y=u,E0(l,n,t,0,d.position.y+.577*u,.103,!1).scale.setScalar(.73);let f=2008+c%9;return O0(l,r2[c],`#4c514b`,.35,.11,d.position.y+.358*u,.103),O0(l,`${f}–${f+8+c%4}`,`#575b53`,.32,.085,d.position.y+.249*u,.103),e.add(l),{hit:d,message:i2[c],x:r,z:o,yaw:s}})}}function s2(e,t){let n=new U;n.name=`PetMemorialCorner`;let r=o2(),i=n2(),o=By(r.entries.map((e,t)=>({id:`paw-${t}`,...Tp(e),y:0})),Sy,.82);n.add(i.root,r.root,o.root),e.add(n);let s=Uy(`pet-memorial`,r.entries,o,t),c=document.createElement(`small`);return c.textContent=a(`这里是给宠物的纪念之地`),c.hidden=!0,document.querySelector(`#pet-memorial-panel`).prepend(c),{nightLanterns:{pools:[...o.pools,...i.pools],setWarmth:e=>{o.setWarmth(e),i.setWarmth(e)}},...s,update(e,t){let n=t||Bp(Jf,e);c.hidden=!n,s.update(n,e,!0)}}}function c2(){let[e,,,,t]=hp,n=Q.offering.x+.76,r=e.east,i=t.north,a=e.south,o=e=>(r-e).toFixed(2),s=(e.north+e.south)/2,c=Jm(new q({color:Rm.paving,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-3}),`shrine-approach`,`
      float westward = ${r.toFixed(2)}-p.x;
      float turning = smoothstep(${o(gp.east)},${o(gp.west)},westward);
      float center = mix(${s.toFixed(2)},${Q.offering.z.toFixed(2)},turning);
      float terrace = smoothstep(${(r-t.east).toFixed(2)},${(r-t.east+1.2).toFixed(2)},westward);
      float flare = smoothstep(${o(up.eastTaperStart)},${o(up.east)},westward)
        * (1.0-smoothstep(${o(up.west)},${o(up.westTaperEnd)},westward));
      float width = mix(mix(.68,.96,terrace),${(up.width/2).toFixed(2)},flare);
      float across = p.y-center;
      float edge = abs(across)-width;

      // Long staggered joints run from the torii toward the court.
      float lane = floor((across+width)/.48);
      vec2 tiles = vec2(westward/1.37+mod(lane,2.0)*.5,(across+width)/.48);
      vec2 aa = max(fwidth(vec2(westward/1.37,(across+width)/.48)),vec2(.001));
      vec2 seam = abs(fract(tiles+.5)-.5);
      float joints = min(smoothstep(.014,.022+aa.x,seam.x),smoothstep(.019,.035+aa.y,seam.y));
      joints = mix(joints,1.0,smoothstep(.14,.42,max(aa.x,aa.y)));
      float shades = .92+gardenHash(floor(tiles))*.12+gardenNoise(p*7.0)*.06;
      vec3 slabs = diffuseColor.rgb*shades*mix(.66,1.0,joints);

      // The darker, flush stone border carries through the north fork.
      float border = smoothstep(-.145,-.121,edge);
      float borderJoint = smoothstep(.016,.030+aa.x,abs(fract(westward/.73+.5)-.5));
      vec3 edging = diffuseColor.rgb*(.62+borderJoint*.10+gardenNoise(p*9.0)*.045);
      if (edge > 0.0) discard;
      diffuseColor.rgb = mix(slabs,edging,border);
    `),l=new K(new ms(r-n,a-i),c);return l.name=`ShrineWestboundStonePaving`,l.rotation.x=-Math.PI/2,l.position.set((n+r)/2,.012,(i+a)/2),l.receiveShadow=!0,l}function l2(e,t){let n=new U,r=new q({color:Rm.lamp,emissive:0xbb874b,emissiveIntensity:0,roughness:1}),i=new Ua(.2,.18,.2),a=r.clone(),o=new Ua(.17,.126,.17);for(let{x:t,y:s,z:c,scale:l=1,low:u=!1}of e){let e=u?V_():B_(.66);e.name=u?`ShrineApproachLowStoneLantern`:`ShrineApproachStoneLantern`,e.position.set(t,s,c),e.scale.setScalar(l);let d=u?new K(o,a):new K(i,r);d.position.y=u?.234:.975,e.add(d),n.add(e)}return{root:n,pools:e,setWarmth:e=>{r.emissiveIntensity=t*e,a.emissiveIntensity=t*e*.8}}}function u2(e,t,n){let r=new _r().setFromObject(e).max.y-e.position.y;if(n===void 0){e.scale.y*=t/r;return}let i=.975,a=i*e.scale.y,o=n/a,s=(t-n)/(r-a);for(let t of e.children){let e=t.position.y;t.scale.y*=e<=i?o:s,t.position.y=e<=i?e*o:i*o+(e-i)*s}}function d2(){let e=ih(`ShrineWaymarker`);e.part(`box`,Hm,0,.52,0,.105,1.04,.075),e.part(`box`,$,0,.98,0,.91,.33,.085),e.part(`box`,Hm,0,1.16,0,.96,.044,.12);let t=e.finish();t.scale.y=1.65/1.182;let n=py(768,264,[{text:a(`此处有光`),y:.36,size:.37},{text:`神社・初詣`,y:.72,size:.2}]),r=new K(new ms(.87,.299),n);return r.position.set(0,.98,.043),r.receiveShadow=!0,t.add(r),t.name=`HatsumodeWaymarker`,t.position.set(Nf.x-3.85,0,Nf.z+1.38),t.rotation.y=2.12,t}function f2(){let e=new U;e.name=`ShrineWayfinding`;let t=l2([-1,1].map(e=>({x:Q.gate.x+1.15,y:0,z:Q.gate.z+e*2.95,radius:1.8})),1.6);for(let e of t.root.children)u2(e,1.7);return e.add(t.root),{...t,root:e}}var p2=$.clone();p2.color.lerp(Bm.color,.37);var m2=$.clone();m2.color.lerp(Bm.color,.18);var h2=Qm(Rm.gravel),g2=Qm(Rm.paving);g2.color.lerp(new W(0xffffff),.18);var _2=new q({color:Rm.water,roughness:.37}),v2=new q({color:Rm.bronze,roughness:.62}),y2=Jm(new q({color:Rm.tile,roughness:.89,side:2}),`shrine-roof-tiles`,`
  float rows = p.y/.152;
  float overlap = p.x/.25;
  float ridge = smoothstep(.16,.83,cos(fract(rows)*6.283185)*.5+.5);
  float seam = smoothstep(.01,.09,abs(fract(overlap+.5)-.5));
  float clearDetail = 1.0-smoothstep(.24,.8,fwidth(rows));
  float relief = .89+ridge*.31+seam*.045;
  diffuseColor.rgb *= mix(1.0,relief,clearDetail)*(.95+gardenNoise(p*4.1)*.15);
`);function b2(e,t,n,r=0,i=0,a=0){let o=new K(t,n);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,e.add(o),o}function x2(e,t,n){return b2(e,new bs(new ro(t),18,n,7,!1),h2)}function S2(){let e=new U;e.name=`ShrineTorii`,e.position.set(Q.gate.x,0,Q.gate.z);let t=ih(`ToriiTimbers`),{scale:n}=Q.gate,r=Q.gate.postSpacing/n,i=Q.gate.footing/n;e.scale.setScalar(n);for(let e of[-1,1]){let n=e*r/2;t.part(`box`,Vm,0,.09,n,i,.18,i),t.segment(`tile`,p2,new V(0,.12,n),new V(0,3.07,n*.92),.31),t.part(`column`,Hm,0,.25,n,.35,.22,.35),t.part(`box`,Hm,0,2.52,e*1.43,.26,.17,.24)}t.part(`box`,p2,0,2.53,0,.23,.19,3.03),t.part(`box`,Hm,.03,2.78,0,.25,.45,.28);let a=[-1.83,-1.38,-.72,0,.72,1.38,1.83].map(e=>new V(0,3.04+.22*(Math.abs(e)/1.83)**2.8,e));for(let e=1;e<a.length;e++){let n=a[e-1],r=a[e],i=n.clone().lerp(r,-.02),o=n.clone().lerp(r,1.02);t.segment(`box`,p2,i,o,.4,.25),i.y+=.143,o.y+=.143,t.segment(`box`,Hm,i,o,.47,.1)}let o=x2(e,[new V(.19,2.32,-1.15),new V(.25,2.15,0),new V(.19,2.32,1.15)],.041),s=ih(`ToriiPaperSlips`);for(let e of[-.63,0,.63]){let t=2.14+.055*Math.abs(e);s.segment(`box`,g2,new V(.24,t,e),new V(.265,t-.12,e+.08),.019,.082),s.segment(`box`,g2,new V(.265,t-.11,e+.08),new V(.28,t-.24,e+.035),.019,.073)}let c=s.finish();return e.add(t.finish(),c),{root:e,sway:e=>{let t=.013*Math.sin(e*1.4)+.009*Math.sin(e*.61);o.position.x=t,c.position.x=t*1.6}}}function C2(e,t,n){let r=[];for(let e=1;e<t.length;e++){let[i,a]=t[e-1],[o,s]=t[e];r.push(i,a,-n,i,a,n,o,s,n,i,a,-n,o,s,n,o,s,-n)}let i=new Yr;i.setAttribute(`position`,new G(r,3)),i.computeVertexNormals(),b2(e,i,y2);let a=ih(`ShrineRoofFascia`);for(let e of[-n,n])for(let n=1;n<t.length;n++){let[r,i]=t[n-1],[o,s]=t[n];a.segment(`box`,Hm,new V(r,i,e),new V(o,s,e),.13,.13)}for(let[e,r]of[t[0],t[t.length-1]])a.part(`box`,Hm,e,r-.045,0,.1,.14,n*2+.1);let[o,s]=t.reduce((e,t)=>t[1]>e[1]?t:e);a.part(`box`,Wm,o,s+.047,0,.15,.13,n*2+.15),e.add(a.finish())}function w2(){let e=new U;e.name=`SmallShrineHall`,e.position.set(Q.hall.x,0,Q.hall.z);let{scale:t}=Q.hall,n=Q.hall.width/t,r=Q.hall.depth/t;e.scale.setScalar(t);let i=ih(`ShrineHallFrame`);i.part(`box`,Vm,0,.16,0,3.16,.32,n+.16),i.part(`box`,$,-.02,.365,0,3.1,.14,n),i.part(`box`,m2,-.28,1.44,0,r-.48,2,n-.37),i.part(`box`,Hm,.82,1.33,0,.1,1.75,1.34);for(let e of[-.47,-.23,0,.23,.47])i.part(`box`,$,.885,1.54,e,.055,1.09,.085);i.part(`box`,$,.914,1.27,0,.065,.08,1.35);for(let e of[-1.58,1.58]){for(let t of[-1.12,.84,1.43])i.part(`box`,Hm,t,.47,e,.23,.2,.23),i.part(`box`,$,t,1.43,e,.17,2.1,.17),i.part(`box`,Hm,t,2.43,e,.28,.19,.27);i.part(`box`,Hm,.08,2.43,e,2.83,.18,.18)}i.part(`box`,Hm,1.48,2.45,0,.24,.21,3.43),i.part(`box`,$,1.62,2.43,0,.1,.27,.71),i.part(`box`,m2,1.685,2.43,0,.045,.19,.59),e.add(i.finish()),C2(e,[[-1.77,2.58],[-1.32,2.73],[-.26,3.55],[.66,2.99],[1.42,2.62],[2.02,2.54]],1.89);let a=new ps([[.05,0],[.109,.032],[.128,.1],[.111,.178],[.041,.226],[.025,.22]].map(([e,t])=>new B(e,t)),14),o=new U;o.name=`ShrineBellAndRope`,o.position.set(1.66,2.45,0),b2(o,a,v2,0,2.04-2.45,0);let s=(Q.offering.x+Q.offering.depth/2+.06-Q.hall.x)/t-1.66;return x2(o,[new V,new V(0,2.15-2.45,0),new V(s*.62,1.66-2.45,-.025),new V(s,1.47/t-2.45,.015)],.034),e.add(o),{root:e,bellSwing:o}}function T2(){let{east:e,north:t,south:n,height:r,apronLength:i}=ip,a=e-i/2,o=(t+n)/2,s=n-t,c=new U;c.name=`ShrineFrontPlatformExtension`,b2(c,new Ua(i,r,s),Vm,a,r/2,o);let l=b2(c,new ms(i,s),w_,a,r+.002,o);return l.rotation.x=-Math.PI/2,l.castShadow=!1,c}function E2(){let e=new U;e.name=`StaticOfferingBox`,e.position.set(Q.offering.x,Q.offering.base,Q.offering.z);let{width:t,depth:n,height:r}=Q.offering,i=ih(`OfferingBoxSlats`);for(let e of[-n/2+.078,n/2-.078])for(let n of[-t/2+.078,t/2-.078])i.part(`box`,$,e,.151,n,.095,.302,.095);i.part(`box`,$,0,.453,0,n-.06,.302,t-.06);for(let e of[-1,1])i.part(`box`,Hm,e*(n/2-.043),.675,0,.086,.15,t),i.part(`box`,Hm,0,.675,e*(t/2-.065),n-.172,.15,.13);for(let e=-2;e<=2;e++)i.part(`box`,m2,e*.107,r-.022,0,.053,.044,t-.13);let a=new qn;return a.name=`ShrineCoinSlot`,a.position.set(.0535,r-.08,0),e.add(i.finish(),a),{root:e,coinSlot:a}}function D2(){let e=new U;e.name=`ShrinePurificationShelter`,e.position.set(Q.basin.x,0,Q.basin.z),e.scale.setScalar(Q.basin.scale);let t=ih(`PurificationBasinAndPosts`);t.part(`box`,Bm,0,.065,0,2.18,.13,1.66);for(let e of[-.86,.86])for(let n of[-.59,.59])t.part(`box`,Vm,e,.21,n,.19,.27,.19),t.part(`box`,$,e,1.14,n,.115,1.8,.115);for(let e of[-.86,.86])t.part(`box`,Hm,e,2.02,0,.14,.14,1.43);let n=Q.basin.rimHeight/Q.basin.scale,r=.13,i=n-.105-r;t.part(`box`,Vm,0,r+i/2,0,1.18,i,.69),t.part(`box`,_2,0,n-.095,0,1.03,.016,.55);for(let e of[-.34,.34])t.part(`box`,Bm,0,n-.065,e,1.28,.13,.15);for(let e of[-.57,.57])t.part(`box`,Bm,e,n-.065,0,.15,.13,.58);let a=ih(`ShrineLadle`);a.part(`box`,$,0,0,0,.045,.029,.61),a.part(`bowl`,$,0,.02,-.265,.14,.075,.14);let o=a.finish();return o.position.set(-.23,n+.025,.035),e.add(t.finish(),o),C2(e,[[-1.18,2.08],[0,2.52],[1.18,2.08]],.9),{root:e,scoop:o}}function O2(){let e=new U;e.name=`ShrineGrove`;let t=ih(`GroveTrunks`),n=[],r=yp,i=new ua(new fs(1,1),Gm,r.length*3),a=new H;return r.forEach(([e,r,o,s],c)=>{t.part(`column`,$,e,o*.34,r,.24,o*.68,.24),n.push(new _r(new V(e-.12,0,r-.12),new V(e+.12,o*.68,r+.12)));for(let t=0;t<3;t++){let l=c*1.6+t*Math.PI*2/3;a.makeScale(s*(t?.72:.85),o*.21,s*.68).setPosition(e+Math.cos(l)*s*.45,o*(t?.65:.8),r+Math.sin(l)*s*.42),i.setMatrixAt(c*3+t,a);let u=new V().setFromMatrixPosition(a);n.push(new _r().setFromCenterAndSize(u,new V(s*(t?1.2:1.4),o*.37,s*1.16)));let d=.83+.15*(.5+.5*Math.sin(c*2.947+t*7.2));i.setColorAt(c*3+t,new W(d,d,.93*d))}}),i.castShadow=i.receiveShadow=!0,e.add(t.finish(),i),{root:e,cameraObstacles:n}}function k2(){let e=new U;e.name=`SouthwestShrinePrecinct`;let t=new U,n=w2(),r=E2(),i=D2(),a=S2();t.add(a.root,n.root,T2(),r.root,i.root);let o=[];t.traverse(e=>{e instanceof K&&o.push(e)});let s=O2(),c=f2();return e.add(t,s.root,T_([...hp,xp,...pp],.012,!1,!0),c2(),c.root),{root:e,sway:a.sway,blockers:o,nightLanterns:c,cameraObstacles:s.cameraObstacles,bell:n.bellSwing,offering:r.root,coinSlot:r.coinSlot,basin:i.root,ladle:i.scoop}}var A2=(e,t,n)=>new V(e,t,n),j2=[[-35,13,1.1],[-32,15,.8],[-27,14,.9],[-38,8,1.18],[-38,-3,.94],[-23.6,3.6,.7],[-26,2.5,1.03],[-34,-13,1.26],[-38,-18,1.17],[-38,-34,.92],[-26,-38,.93],[-23,-34,.81],[-22,-13,.83],[-19,-17,.76],[-21,-5,.83],[1.9,-48,1.06],[5.6,-43,.8],[5.7,-34,.71],[5.75,-20,.69],[5.9,-12,.63],[17.6,-48,.9],[21,-45,1.09],[28,-46,.86],[32,-49,1.22],[36,-38,1.1],[35,-30,.97],[34,-26,.81],[35,-18,.78],[35,-13,.92],[34.4,-2,.93],[32.8,2.4,.74],[26,4.9,.75],[23,5.8,.87],[15.1,-5,.57]],M2=[[-15.8,.3,1.2],[-17.9,-2.1,1],[-16.9,-8.8,1.1],[-17.8,-14,1.2],[-20.2,-17,1.1],[-22,-32,1.1],[-25.8,-34,1.3],[-36.1,-30.3,1.3],[-36,-21.2,1.1],[-31.8,-19,1.1],[-23.8,-17.7,.8],[-23.5,5,.9],[-32.8,4.5,.9],[-34.2,11.3,1.1],[-24.9,12.6,.96],[-18.2,12.3,.8],[6,1.9,.85],[5.9,-4,.84],[6.3,-13,1.1],[5.7,-33.4,.97],[31.9,-37.9,1.2],[34.3,-31.9,1.2],[34.4,-23.1,1.2],[31.3,-17,1.1],[33,-10,1.1],[32,-2,1.15],[29.9,3.3,1],[24,3.1,1],[15.2,-3,.8]],N2=[[-29.8,13.5,.78],[-33.8,16.4,1.09],[-37,14.9,.84],[-34.1,19.1,.98],[-29.3,19.6,.69],[-38.2,19.2,1.12],[-27.5,16.7,.78],[-31.1,22.1,1.01]],P2=[[-29.8,12.55,1.05],[-32.1,13.1,.74],[-34,14.1,1.18],[-33.25,16.9,.58],[-35.3,15.5,.46],[-30.3,16.1,1.07],[-31.8,17.8,.42],[-28.5,15.3,.58],[-34.7,18.5,.85],[-38.1,15.8,1.02],[-28.7,18.4,.62],[-33,20.6,1.03]],F2=[[18.6,-46.2,.72],[25,-47,.82],[32.2,3.4,1.06],[28.2,6.1,.66]],I2=new Set([8,14,22,28]),L2=new Set([4,5,7,9,20,21,22,23]),R2=[[-33.8,-28,.56],[-31.9,-21.5,.42],[-27,-21.46,.38],[-25.25,-27,.42],[6.7,-19,.43],[6.6,-35,.5],[13.4,-27,.42],[13.31,-16,.38],[13.32,-10,.38],[13.27,-3,.49],[32.15,-18,.44],[-19.2,5.6,.36]],z2=new q({color:0xffffff,roughness:1,side:2}),B2=new q({color:0xffffff,roughness:1,side:2}),V2=[5464644,7435349,6449995,3954753,8487015].map(e=>new W(e)),H2=[9596744,8218173,0xa18557,7627843,6714189].map(e=>new W(e));function U2(e){let t=dh(e);return e.forEach(e=>e.dispose()),t}function W2(e,t,n,r){let i=e.clone().addScaledVector(t,n),a=e.clone().lerp(i,.44),o=A2(-t.z,0,t.x).normalize().multiplyScalar(r),s=a.clone().add(o),c=a.clone().sub(o),l=a.clone().add(A2(0,r*.4,0)),u=new Yr;return u.setAttribute(`position`,new G([e,s,i,c,l].flatMap(e=>e.toArray()),3)),u.setAttribute(`uv`,new G([.5,0,0,.5,.5,1,1,.5,.5,.5],2)),u.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]),u.computeVertexNormals(),u}function G2(e,t){let n=[],r=[],i=(e,t,r,i)=>{let a=new ro([e,t,r]);n.push(new bs(a,5,i,4,!1))};i(A2(0,0,0),A2(.15,1.45,-.12),A2(-.04,3.6,.13),.096);let a=t?7:11;for(let n=0;n<a;n++){let o=n*2.39996,s=1.62+1.78*n/(a-1),c=e*(1.15-.052*n),l=A2(Math.cos(o),0,Math.sin(o)),u=A2(.07,s,0),d=u.clone().addScaledVector(l,c*.56).add(A2(0,.15,0)),f=u.clone().addScaledVector(l,c).add(A2(0,.43,0));i(u,d,f,.055-n*.0034);for(let e=0;e<(t?3:4);e++){let a=d.clone().lerp(f,e*.27),s=o+(e%2?-.8:.8),c=(1-e*.14)*.55,l=a.clone().add(A2(Math.cos(s)*c,.25,Math.sin(s)*c));i(a,a.clone().lerp(l,.58),l,.026);for(let e=0;e<(t?5:8);e++){let t=s+e*2.39996,i=a.clone().lerp(l,.23+.11*e).add(A2(Math.sin(e*2.1)*.16,Math.sin(e*3.4)*.1,Math.cos(e*2.1)*.16));r.push(W2(i,A2(Math.cos(t),.43*Math.sin(e+n),Math.sin(t)),.48+e%3*.06,.18))}}}return{stems:U2(n),blades:U2(r)}}function K2(e){let t=[],n=e?27:48;for(let e=0;e<n;e++){let r=e*2.39996,i=.44*Math.sqrt(e/n);t.push(W2(A2(Math.cos(r)*i,.12+e%9*.035,Math.sin(r)*i),A2(Math.cos(r),.27+Math.sin(e)*.51,Math.sin(r)),.26+e%5*.035,.085+e%4*.011))}return U2(t)}function q2(){let e=new fs(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.18*Math.sin(n*8+i*13+r*5);t.setXYZ(e,n*a,Math.max(-.61,r*a),i*a)}return e.computeVertexNormals(),e}function J2(e){let t=new U;t.name=`AtmospherePlanting`;let n=new qn;function r(e,r,i,a){let o=new ua(e,r,i);for(let e=0;e<i;e++){n.position.set(0,0,0),n.rotation.set(0,0,0),n.scale.setScalar(1);let t=a(e);n.updateMatrix(),o.setMatrixAt(e,n.matrix),t&&o.setColorAt(e,t)}return o.computeBoundingSphere(),o.receiveShadow=!0,t.add(o),o}let i=e?[...j2.filter((e,t)=>t%2==0&&!I2.has(t)),...N2.filter((e,t)=>t%2==0)]:[...j2,...N2];for(let t=0;t<2;t++){let a=G2(t?1.55:1.13,e),o=i.filter((e,n)=>n%2===t),s=e=>{let[r,i,a]=o[e];n.position.set(r,ry(r,i),i),n.rotation.y=e*2.39996,n.scale.set(a,a*(t?.96:1.16),a)};r(a.stems,$,o.length,e=>{s(e)}),r(a.blades,z2,o.length,e=>(s(e),V2[(e+t)%V2.length]))}let a=e?1:3,o=e?[...M2.filter((e,t)=>!L2.has(t)),...P2.filter((e,t)=>t%2==0),F2[0],F2[2]]:[...M2,...P2,...F2];r(K2(e),z2,o.length*a,e=>{let[t,r,i]=o[Math.floor(e/a)],s=e*2.39996,c=t+Math.sin(s)*i*.68,l=r+Math.cos(s)*i*.61;return n.position.set(c,ry(c,l)+.012,l),n.rotation.y=s,n.scale.setScalar(i*(.72+e%5*.105)),V2[e%V2.length]}),r(q2(),Zm,R2.length*3,e=>{let[t,r,i]=R2[Math.floor(e/3)],a=e%3,o=t+Math.cos(e*2.39)*a*.22,s=r+Math.sin(e*2.39)*a*.33;n.position.set(o,ry(o,s)+i*.24,s),n.rotation.set(.12*Math.sin(e),e*2.39996,.14*Math.cos(e)),n.scale.set(i*(1-.14*a),i*.42,i*.67)});let s=[...i,...o],c=e?4:15,l=s.flatMap(([e,t,n],r)=>Array.from({length:c},(i,a)=>{let o=r*c+a,s=o*2.39996,l=n*(.14+.83*Math.sqrt(a/c));return{x:e+Math.cos(s)*l,z:t+Math.sin(s)*l,a:s,index:o}})).filter(e=>!Bp(Wf,e)&&!Bp(Uf,e)&&!nm.some(t=>Bp(t,e)));return r(W2(A2(0,0,0),A2(1,.08,0),.15,.045),B2,l.length,e=>{let{x:t,z:r,a:i,index:a}=l[e];return n.position.set(t,ry(t,r)+.031,r),n.rotation.y=i*2.23,n.scale.setScalar(.68+a%7*.12),H2[a%H2.length]}),t}var Y2=(e,t,n)=>new V(e,t,n);function X2(){let e=Qm(7960907),t=Qm(0x9b8855),n=Qm(7104836),r=Qm(7821621),i=[Qm(8483653),Qm(9798479),Qm(0xa08d58)],a=ih(`BambooBroomHandle`),o=[.36,.58,.89,1.17,1.52];for(let r=1;r<o.length;r++){let i=o[r-1],s=o[r];a.part(`column`,r%2?e:t,0,(i+s)/2,0,.036-(r-1)*.002,s-i,.036-(r-1)*.002),r<o.length-1&&a.part(`column`,n,0,s,0,.039-(r-1)*.002,.018,.039-(r-1)*.002)}let s=a.finish(),c=ih(`BambooBroomFan`);for(let e=-1;e<=1;e++)for(let t=0;t<13;t++){let n=(t-6)/6,r=e*.021,a=.014*Math.cos(t*2.17+e),o=Y2(n*.016,.42,r*.48),s=Y2(n*.027,.3,r*.75),l=Y2(n*.11+a*.35,.145,r),u=Y2(n*(e===0?.188:.175)+a*.45,.01+.027*Math.abs(n)**3+.008*Math.abs(e),r+a),d=i[(t+e+4)%i.length];c.segment(`tile`,d,o,s,.011),c.segment(`tile`,d,s,l,.01),c.segment(`tile`,d,l,u,.007)}for(let[e,t,n]of[[.387,.075,.053],[.344,.083,.059]])c.part(`column`,r,0,e,0,t,.028,n);let l=c.finish();l.matrixAutoUpdate=!1;let u=new V,d=Y2(1,0,0),f=Y2(0,0,1),p=new U;return p.name=`BambooBroom`,p.add(s,l),{root:p,hold(e,t,n){s.rotation.set(t,0,n),u.set(0,1,0).applyQuaternion(s.quaternion),s.position.copy(e).addScaledVector(u,-(e.y-.013)/u.y),l.matrix.makeBasis(d,u,f).setPosition(s.position),l.matrixWorldNeedsUpdate=!0}}}var Z2=new URL(`animal_cat-C8ymgY3v.glb`,import.meta.url).href;function Q2(){let e=new U;e.name=`CourtyardCat`;let t,n=0;return new gh().loadAsync(Z2).then(({scene:r,animations:i})=>{let a=ic.findByName(i,`sleep`);if(!a)throw Error(`Missing sleep animation`);r.getObjectByName(`cat_LOD1`)?.removeFromParent();let o=new ol(r);o.clipAction(a).play(),o.update(0),r.updateMatrixWorld(!0);let s=new _r().setFromObject(r,!0),c=.52/(s.max.z-s.min.z);r.scale.setScalar(c),r.position.set(-(s.min.x+s.max.x)*c/2,-s.min.y*c,-(s.min.z+s.max.z)*c/2);let l=r.getObjectByName(`cat_LOD0`);if(l instanceof K){l.receiveShadow=!0;let e=l.material;e instanceof q&&(e.color.setRGB(.58,.66,.76),e.roughness=1,e.metalness=0)}e.add(r),n=a.duration,t=o}).catch(e=>console.warn(`Could not load the courtyard cat`,e)),{root:e,animate(e){t&&t.setTime(e%n)}}}var $2=[[[-14.2,2.7],[-14,-4.3],[-13.5,-8.4,2],[-14.2,-4.4]],[[-12.5,-15],[-11.4,-19.7,5,Math.PI,!0],[-13.3,-20.6],[-13,-17.1]],[[-.05,-14.3],[-.48,-20.2],[-2.1,-23.6,6,Math.PI,!0],[-1.14,-19.6]]],e4=z.smoothstep;function t4(e,t,n){let r=F1(t%2?`taupe`:`warmGray`),i=e.map(([t,n,r=0],i)=>{let a=e[(i+1)%e.length];return r+Math.hypot(a[0]-t,a[1]-n)/.57}),a=i.reduce((e,t)=>e+t,0);return{root:r.root,update(o,s){let c=(o*.001+t*4.6)%a,l=0;for(;c>=i[l];)c-=i[l++];let[u,d,f=0,p,m]=e[l],h=e[(l+1)%e.length],g=c>=f,_=e4(c,f,i[l]),v=z.lerp(u,h[0],_),y=z.lerp(d,h[1],_);if(r.root.position.set(v,im({x:v,z:y}),y),r.root.visible=s.distanceToSquared(r.root.position)<n**2,!r.root.visible)return;r.root.rotation.y=g||p===void 0?Math.atan2(h[0]-u,h[1]-d):p;let b=m&&!g?e4(c,.1,.7)*(1-e4(c,f-.6,f)):0;r.pose(o*.63,g,b,b*.31*Math.sin(Math.PI*c/Math.max(1,f))**4)}}}function n4(){let{root:e,animate:t}=Q2(),n=[[29.29,-4.22],[29.24,-5.89]];return{root:e,update(r){let i=r*.001%84,a=i<42?0:1,o=1-a,s=e4(i%42,36,41),c=z.lerp(n[a][0],n[o][0],s),l=z.lerp(n[a][1],n[o][1],s);e.position.set(c,.018,l),e.rotation.y=(s===0?a:o)*Math.PI+.12*Math.sin(i*.6),t(i)}}}function r4(){let e=F1(`taupe`);e.root.name=`Groundskeeper`,e.root.rotation.y=-.92;let t=X2();e.root.add(t.root);let n=new V;return{root:e.root,update(r){let i=r*.001,a=Math.sin(i*2.35);e.root.position.set(-11.8+.38*Math.sin(i*.17),0,-16.7+.25*Math.cos(i*.17)),e.pose(r,!1,.38,.16+.05*a),e.root.worldToLocal(e.rightHand.getWorldPosition(n)),t.hold(n,-.26,.24+a*.29)}}}function i4(){let e=new To;return e.moveTo(-.65,.13),e.quadraticCurveTo(-.39,-.17,-.09,-.1),e.lineTo(0,-.24),e.lineTo(.09,-.1),e.quadraticCurveTo(.38,-.17,.65,.13),e.quadraticCurveTo(.26,-.04,.08,.035),e.lineTo(.055,.18),e.lineTo(-.055,.18),e.lineTo(-.08,.035),e.quadraticCurveTo(-.25,-.04,-.65,.13),new K(new gs(e),new Di({color:3488307,transparent:!0,opacity:.16,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}))}function a4(e){let t=new To;t.moveTo(0,.4),t.bezierCurveTo(.15,.2,.09,-.2,.023,-.3),t.lineTo(.082,-.43),t.lineTo(0,-.39),t.lineTo(-.082,-.43),t.lineTo(-.023,-.3),t.bezierCurveTo(-.09,-.2,-.15,.2,0,.4);let n=new gs(t),r=new U,i=Array.from({length:e?3:5},(e,t)=>{let i=new K(n,new Di({color:t%2?5066563:6642760,transparent:!0,opacity:.37,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=Iv+.006+t*.001,i.scale.setScalar(.6+t*.11),i.renderOrder=4,r.add(i),i});return{root:r,update(e){i.forEach((t,n)=>{let r=e*33e-5*(1+n*.075)+n*1.98,i=1+n*.43;t.position.x=-29.5+Math.cos(r)*i,t.position.z=-26.1+Math.sin(r)*(2.1-n*.12),t.rotation.z=Math.atan2(i*Math.sin(r),(2.1-n*.12)*Math.cos(r))+.12*Math.sin(r*8)})}}}function o4(e){let t=new U;t.name=`AmbientGardenLife`;let n=(e?$2.slice(0,2):$2).map((t,n)=>t4(t,n===2?3:n,e?19:80)),r=n4(),i=r4(),a=a4(e),o=Array.from({length:e?2:3},i4),s=e?[r,a]:[r,i,a];return t.add(...n.map(e=>e.root),...s.map(e=>e.root),...o),{root:t,update(e,t,r){n.forEach(n=>n.update(e,t)),s.forEach(t=>t.update(e)),o.forEach((n,i)=>{let a=(e*.001+3)%41-i*.38;n.visible=r&&a>0&&a<4.1&&t.y<36,n.visible&&(n.position.set(-14+a*4.1,.025,-3.2-a*2.1+i*.78),n.rotation.set(-Math.PI/2,0,-1.13),n.scale.set(.7+.18*Math.sin(a*9+i),.83,1))})}}}var s4=Qm(0x9c885f),c4=Qm(0xc9bca3),l4=Qm(7438426),u4=Qm(0xb2a181);function d4(e){let t=new K(new bs(new ro([new V(Y-2.73,3.86,6.24),new V(Y,3.49,6.27),new V(Y+2.73,3.86,6.24)]),30,.044,7,!1),s4);t.castShadow=t.receiveShadow=!0,e.add(t);let n=ih(`GateRopePaper`);for(let e of[-1.64,-.78,.78,1.64]){let t=Y+e,r=3.45+e*e*.054,i=new V(t+.1,r-.15,6.3);n.segment(`box`,c4,new V(t,r,6.29),i,.105,.025),n.segment(`box`,c4,i,new V(t+.025,r-.28,6.33),.096,.025)}let r=n.finish();return e.add(r),e=>{let n=.015*Math.sin(e*1.13)+.007*Math.sin(e*.63);t.position.z=n,r.position.z=n*1.7}}function f4(e){let t=ih(`ToriiShimenawaTassels`);for(let e of[-.88,.88]){let n=.225,r=e;t.part(`footing`,s4,n,2.25,r,.095,.08,.095);for(let e of[-.032,0,.032])t.segment(`tile`,s4,new V(n,2.25,r+e*.4),new V(.243,2.07+Math.abs(e),r+e),.027)}for(let e of[-1.06,1.06]){let n=new V(.27,2.175,e+.07);t.segment(`box`,c4,new V(.23,2.28,e),n,.021,.072),t.segment(`box`,c4,n,new V(.29,2.0599999999999996,e+.02),.021,.071)}let n=t.finish();n.position.set(Q.gate.x,0,Q.gate.z),n.scale.setScalar(Q.gate.scale),e.add(n)}function p4(e){let t=6.85,n=ih(`Kadomatsu`);n.part(`footing`,$,e,.13,t,.59,.27,.59),n.part(`column`,s4,e,.17,t,.61,.055,.61);for(let[r,i,a]of[[-.12,.06,.75],[.02,-.07,1.11],[.13,.04,.9]]){let o=e+r,s=.19+a;n.part(`column`,l4,o,(s+.17)/2,t+i,.116,s-.17,.116),n.part(`column`,u4,o,s,t+i,.111,.014,.111),n.part(`column`,Hm,o,s+.008,t+i,.063,.008,.063),n.part(`column`,u4,o,s-.24,t+i,.119,.019,.119)}for(let r=0;r<7;r++){let i=r*Math.PI*2/7,a=Math.cos(i),o=Math.sin(i);n.part(`footing`,Gm,e+a*.2,.33+r%2*.105,t+o*.2,.25,.31,.25),n.segment(`tile`,Gm,new V(e+a*.13,.26,t+o*.13),new V(e+a*.35,.46+r%2*.08,t+o*.35),.11)}return n.finish()}function m4(){let e=(e,t,n=1.85)=>({x:e,y:Math.max(0,ry(e,t)),z:t,radius:n}),t=[[-9.72,13.37,.42],[-12.12,13.29,.5],[-14.74,12.74,.56]].map(([t,n,r])=>e(t,n,1.85*r)),n=[[mp.east-.6,11.58],[-18.75,11.55],[-22.42,11.64],[-24.65,11.59],...vp.map(({x:e,z:t})=>[e,t])].map(([t,n])=>e(t,n)),r={...e(-27.62,5.66,.92),low:!0,strength:.74},i=l2([...n,r],1.45);i.root.name=`HatsumodeRouteLanterns`;for(let e of i.root.children)e.name!==`ShrineApproachLowStoneLantern`&&u2(e,1.35,1.02);return{...i,pools:[...t,...i.pools]}}function h4(){let e=new U;e.name=`HatsumodeDecorations`;let t=d4(e);f4(e);let n=m4();return e.add(p4(Y-2.58),p4(Y+2.58),n.root),{...n,root:e,sway:t}}var g4={zh:{entry:`初詣`,west:`西侧 · 沿暖灯去神社`,approach:`沿石板路去社殿`,close:`关闭`,fiction:`虚构园区 · 初詣体验`,card:`挂绘马`,goshuin:`保存御朱印`,launched:`绘马已挂上`,forWhom:`为谁留这份参拜纪念？`,people:[`自己`,`家人`,`朋友`],localError:`本次绘马无法保存到浏览器。`,choose:`选一份心愿`,save:`保存图片`,retry:`图片生成失败，请重试。`,footer:`初詣纪念 · 虚构场景`,categories:[`健康`,`平安`,`学业`,`工作`,`结缘`,`家人`]},en:{entry:`New Year visit`,west:`West · Follow the lanterns to the shrine`,approach:`Follow the stone path to the shrine`,close:`Close`,fiction:`A New Year visit in a fictional garden`,card:`Hang an ema`,goshuin:`Save goshuin`,launched:`Ema hung`,forWhom:`Who is this visit memento for?`,people:[`Self`,`Family`,`Friend`],localError:`This ema could not be saved in the browser.`,choose:`Choose a wish`,save:`Save image`,retry:`Could not create the image. Please try again.`,footer:`New Year visit · Fictional garden`,categories:[`Health`,`Peace`,`Studies`,`Work`,`Connections`,`Family`]},ja:{entry:`初詣`,west:`灯籠に沿って神社へ`,approach:`石畳に沿って社殿へ`,close:`閉じる`,fiction:`架空の庭での初詣体験`,card:`絵馬を掛ける`,goshuin:`参拝の記念を保存`,launched:`絵馬を掛けました`,forWhom:`この参拝の記念をどなたに残しますか？`,people:[`自分`,`家族`,`友人`],localError:`絵馬をブラウザに保存できませんでした。`,choose:`願いを選ぶ`,save:`画像を保存`,retry:`画像を作れませんでした。もう一度お試しください。`,footer:`初詣の記念 · 架空の庭`,categories:[`無病息災`,`家内安全`,`合格祈願`,`仕事運`,`縁結び`,`安産祈願`]}},{people:_4,categories:v4,...y4}=g4.zh,b4=r===`zh`||r===`ja`||r===`en`?g4[r]:{...o(y4),...r===`ko`?{forWhom:a(`为谁留这份参拜纪念？`)}:{},people:_4.map(e=>a(e)),categories:v4.map(e=>a(e))},x4={self:[`健やかに過ごせますように`,`穏やかな日々を願って`,`学びが実を結びますように`,`仕事が順調に進みますように`,`良いご縁に恵まれますように`,`お産が無事に進みますように`],family:[`家族の健康を願って`,`家族の平安を願って`,`家族の学業成就を願って`,`家族の仕事が順調に進みますように`,`家族に良いご縁がありますように`,`家族の安産を願って`],friend:[`友人の健康を願って`,`友人の平安を願って`,`友人の学業成就を願って`,`友人の仕事が順調に進みますように`,`友人に良いご縁がありますように`,`友人の安産を願って`]},S4={self:[`Wishing myself good health`,`Wishing for peaceful days`,`May my studies go well`,`May my work go well`,`Wishing for good connections`,`Wishing my family well`],family:[`Wishing my family good health`,`Wishing my family peace`,`May my family’s studies go well`,`May my family’s work go well`,`Wishing my family good connections`,`May my family find joy together`],friend:[`Wishing you good health`,`Wishing you peaceful days`,`May your studies go well`,`May your work go well`,`Wishing you good connections`,`Wishing your family well`]},C4={self:[`건강하게 지내기를`,`평온한 날들이 이어지기를`,`배움이 결실을 맺기를`,`하는 일이 순조롭기를`,`좋은 인연을 만나기를`,`우리 가족이 평온하기를`],family:[`가족의 건강을 빌며`,`가족의 평안을 빌며`,`가족의 학업에 좋은 결실이 있기를`,`가족의 일이 순조롭기를`,`가족에게 좋은 인연이 찾아오기를`,`가족의 웃음이 이어지기를`],friend:[`친구의 건강을 빌며`,`친구의 평안을 빌며`,`친구의 학업에 좋은 결실이 있기를`,`친구의 일이 순조롭기를`,`친구에게 좋은 인연이 찾아오기를`,`친구 가족의 평안을 빌며`]},w4={self:[`願自己身體健康`,`願日子平安順遂`,`願自己學業順利`,`願工作順心`,`願遇見好緣分`,`願一家人平安和樂`],family:[`願家人身體健康`,`願家人平安順遂`,`願家人學業順利`,`願家人工作順心`,`願家人遇見好緣分`,`願家人平安和樂`],friend:[`願朋友身體健康`,`願朋友平安順遂`,`願朋友學業順利`,`願朋友工作順心`,`願朋友遇見好緣分`,`願朋友一家平安和樂`]};function T4(e,t){return r===`ja`?x4[t][e]:r===`en`?S4[t][e]:r===`ko`?C4[t][e]:r===`zh-Hant`?w4[t][e]:`愿${{self:`自己`,family:`家人`,friend:`朋友`}[t]}${[`身体健康`,`平安顺遂`,`学业顺利`,`工作顺利`,`结下好缘`,`阖家安宁`][e]}`}var E4=[`健康`,`平安`,`学業`,`仕事`,`縁結び`,`家族`],D4=`guideng-ema`,O4=new Intl.DateTimeFormat(`en-CA`,{timeZone:kf,calendar:`gregory`,numberingSystem:`latn`,year:`numeric`,month:`2-digit`,day:`2-digit`});function k4(e=new Date){let t=Object.fromEntries(O4.formatToParts(e).map(({type:e,value:t})=>[e,t]));return`${t.year}-${t.month}-${t.day}`}var A4=0;function j4(){try{if(typeof globalThis.crypto?.randomUUID==`function`)return globalThis.crypto.randomUUID()}catch{}try{if(typeof globalThis.crypto?.getRandomValues==`function`)return Array.from(globalThis.crypto.getRandomValues(new Uint32Array(4)),e=>e.toString(16).padStart(8,`0`)).join(``)}catch{}return`visit-${Date.now().toString(36)}-${++A4}`}function M4(e){let t=new Map;for(let n of e)t.delete(n.wish),t.set(n.wish,n);return[...t.values()].slice(-12)}function N4(e){try{let t=JSON.parse(e().getItem(D4)??`[]`);return Array.isArray(t)?t.filter(e=>e&&typeof e.id==`string`&&Number.isInteger(e.wish)&&e.wish>=0&&e.wish<E4.length&&typeof e.day==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e.day)):[]}catch{return[]}}function P4(){return M4([...N4(()=>localStorage),...N4(()=>sessionStorage)])}function F4(e,t){let n=M4([...P4(),...t]),r=n.find(t=>t.wish===e),i={id:r?.id??j4(),wish:e,day:k4()},a=r?n.map(e=>e.id===r.id?i:e):[...n,i].slice(-12),o=JSON.stringify(a);try{localStorage.setItem(D4,o);try{sessionStorage.removeItem(D4)}catch{}return{item:i,entries:a,storage:`local`}}catch{try{return sessionStorage.setItem(D4,o),{item:i,entries:a,storage:`tab`}}catch{return{item:i,entries:a,storage:`visit`}}}}function I4(e){window.addEventListener(`storage`,t=>{(t.key===D4||t.key===null)&&e()})}var L4=[-.52,.52,-.26,.26,-.78,.78],R4=1.34,z4=1.12,B4=.095,V4=.119,H4=[[0,1,5,4],[1,4,0]],U4=new To;U4.moveTo(-.104,-.071),U4.lineTo(.104,-.071),U4.lineTo(.104,.037),U4.lineTo(0,.088),U4.lineTo(-.104,.037),U4.closePath();var W4=new ls(U4,{depth:.014,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:1,steps:1}),G4=new gs(U4),K4=G4.attributes.uv,q4=G4.attributes.position;for(let e=0;e<K4.count;e++)K4.setXY(e,(q4.getX(e)+.104)/.208,(q4.getY(e)+.071)/.159);var J4=new q({color:0xc7aa76,roughness:.87}),Y4=new q({color:7419960,roughness:.95});function X4(e,t){let n=[-1,1].map(n=>{let r=[];for(let i=0;i<=24;i++){let a=i/24,o=i*.94+n*Math.PI/2;r.push(new V(n*.005*Math.sin(a*Math.PI)+Math.sin(o)*.0028,-a*e,t*z.smoothstep(a,0,.75)+Math.cos(o)*.0028))}return new bs(new ro(r),24,.0031,4,!1)}),r=dh(n);for(let e of n)e.dispose();return r}var Z4={sample:[X4(B4,.048),X4(V4,.048)],personal:[X4(B4,.088),X4(V4,.088)]};function Q4(e,t){e.width=512,e.height=392;let n=e.getContext(`2d`),r=n.createLinearGradient(0,0,530,420);r.addColorStop(0,t.day?`#f2d9a7`:`#e3c28b`),r.addColorStop(.44,t.day?`#f3e0b9`:`#e9d2a5`),r.addColorStop(1,t.day?`#d5b588`:`#c7a56e`),n.fillStyle=r,n.fillRect(0,0,512,392);for(let e=0;e<140;e++){let t=e*83.92%392,r=e*147.31%605-95;n.strokeStyle=e%3?`#8a63341d`:`#fff4d632`,n.lineWidth=.3+e%4*.43,n.beginPath(),n.moveTo(r,t),n.bezierCurveTo(r+45,t-2,r+130,t+4,r+150+e%7*27,t-1),n.stroke()}let i=n.createRadialGradient(132,224,3,132,224,99);i.addColorStop(0,`#56635e64`),i.addColorStop(1,`#716c5000`),n.fillStyle=i,n.fillRect(29,140,219,182),n.strokeStyle=`#44382cd9`,n.lineWidth=7,n.lineCap=`round`,n.beginPath(),n.moveTo(53,195),n.quadraticCurveTo(131,213,212,185),n.moveTo(68,217),n.lineTo(196,209),n.moveTo(89,197),n.lineTo(85,278),n.moveTo(173,193),n.lineTo(182,272),n.stroke(),n.fillStyle=`#583b26b8`,n.beginPath(),n.ellipse(256,51,12,9,0,0,Math.PI*2),n.fill(),t.day&&(n.fillStyle=`#864c42`,n.fillRect(396,257,29,28)),$4(n,t,`#382d27`)}function $4(e,t,n){e.fillStyle=n,e.textAlign=`center`,e.font=`93px EmaBrush, serif`,e.fillText((r===`ja`?b4.categories:E4)[t.wish],359,233,245),e.font=`31px EmaBrush, serif`,e.fillText(`${a(`此处有光`)} 初詣`,256,322,383),e.font=`23px EmaBrush, serif`,t.day&&e.fillText(t.day.replaceAll(`-`,`.`),256,358)}function e3(e){let t=new U;t.name=`DecorativeEmaRack`;let n=ih(`EmaRackTimbers`),{scale:r,postOffset:i,footing:a}=dp;for(let e of[-i,i])n.part(`box`,Vm,e,.075,0,a.width,.15,a.depth),n.part(`box`,$,e,.73,0,.105,1.38,.103);n.part(`box`,Hm,0,1.46,0,1.94,.115,dp.roofDepth),n.part(`box`,$,0,R4,0,1.64,.058,.061),n.part(`box`,$,0,z4,0,1.64,.044,.061);let o=n.finish(),s=dp.racks.map(({x:e,z:n,yaw:i},a)=>{let s=new U;s.name=a===0?`EmaRackLeft`:`EmaRackRight`,s.position.set(e,0,n),s.rotation.y=i,s.scale.set(r.x,r.y,r.z);let c=new U;return s.add(a===0?o:o.clone(),c),t.add(s),c}),c=new Map,l=[],u=document.fonts.load(`32px EmaBrush`).catch(()=>[]);function d(e,t,n,r,i){let a=r?V4:B4,o=!!e.day,s=new K(Z4[o?`personal`:`sample`][Number(r)],Y4);s.position.z=.031;let c=new K(W4,J4);c.position.set(0,-a-.067,o?.112:.071),c.receiveShadow=!0;let l=document.createElement(`canvas`);Q4(l,e);let u=new za(l);u.colorSpace=ot;let d=B1(512,392);$4(d.ctx,e,`#fff`);let f=z1(new q({map:u,roughness:.87}),d.map,.34),p=new K(G4,f);p.position.z=.0174,p.receiveShadow=!0,c.add(p);let m=o?new K(G4,f):void 0;m&&(m.position.z=-.0034,m.rotation.y=Math.PI,m.receiveShadow=!0,c.add(m));let h=new U;return h.position.set(t,n,0),h.add(c,s),i.add(h),{board:c,print:p,reverse:m,canvas:l,texture:u,mask:d,material:f,item:e,pivot:h}}let f=H4.flatMap((e,t)=>{let n=s[t].parent;return e.map((t,r)=>{let i=d({wish:t,day:``},(r-(e.length-1)/2)*.34,z4,r%2==1,n);return i.board.name=`SampleEma`,i})});function p(e){for(let e of l)e.texture.dispose(),e.mask.map.dispose(),e.material.dispose();l.length=0,c.clear();for(let e of s)e.clear();e.forEach((e,t)=>{let n=Math.floor(t/s.length),r=d(e,L4[n],R4,n%2==1,s[t%s.length]);r.board.name=`PersonalEma`,r.board.rotation.y=(n%2?-1:1)*.16,r.board.userData.emaId=e.id,c.set(r.board,e),c.set(r.print,e),r.reverse&&c.set(r.reverse,e),l.push(r)})}p(e),u.then(()=>[...l,...f].forEach(({canvas:e,texture:t,item:n,mask:r})=>{Q4(e,n),t.needsUpdate=!0,r.ctx.fillStyle=`#000`,r.ctx.fillRect(0,0,512,392),$4(r.ctx,n,`#fff`),r.map.needsUpdate=!0}));function m(e,t){e.rotation.x=.045*Math.sin(t),e.rotation.z=.023*Math.sin(t*.81+.8)}function h(e){let t=e*1.48;for(let[e,n]of s.entries())n.children.forEach((n,r)=>m(n,t+e*1.82+r*.61));f.forEach(({pivot:e},n)=>m(e,t+n*.91))}return{root:t,render:p,targets:c,sway:h}}var t3=[`self`,`family`,`friend`],n3=`EmaBrush, "Yu Mincho", "Noto Serif CJK JP", serif`,r3={hatsumode:`gemini-card-a.jpg`,daily:`gemini-b-retouched.png`},i3=new Map;function a3(e){let t=i3.get(e);if(t)return t;let n=new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`Goshuin original background`)),r.src=`./new-year/`+r3[e]}).catch(t=>{throw i3.delete(e),t});return i3.set(e,n),n}function o3(e,t,n,r,i,a,o){e.font=`${i}px ${n3}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=o,Array.from(t).forEach((t,o)=>{e.save(),e.translate(n+Math.sin(o*2.7)*i*.017,r+o*a),e.rotate(Math.sin(o*4.7)*.028),e.fillText(t,0,0),e.restore()})}function s3(e){let[t,n,r]=e.split(`-`),i=`〇一二三四五六七八九`;function a(e){return e<10?i[e]:(e>=20?i[Math.floor(e/10)]:``)+`十`+(e%10?i[e%10]:``)}return`${t.replace(/\d/g,e=>i[Number(e)])}年${a(Number(n))}月${a(Number(r))}日`}function c3(e,t){let n=document.createElement(`canvas`);n.width=96,n.height=684;let r=n.getContext(`2d`);r.imageSmoothingQuality=`high`;for(let e of[0,1])for(let i of[0,1])r.save(),r.translate(i?n.width:0,e?n.height:0),r.scale(i?-2:2,e?-2:2),r.drawImage(t,1118,126,24,171,0,0,24,171),r.restore();e.fillStyle=e.createPattern(n,`repeat`),e.fillRect(0,0,e.canvas.width,e.canvas.height)}async function l3(e,t,n,i,o){let[s]=await Promise.all([a3(i),document.fonts.load(`80px EmaBrush`)]),l=r===`en`||r===`ko`,u=a(`此处有光`),d=l?c(o):s3(o),f=T4(t,n);e.width=1536,e.height=2304;let p=e.getContext(`2d`);if(p.imageSmoothingQuality=`high`,i===`hatsumode`){let n=s.height*e.width/e.height;p.drawImage(s,(s.width-n)/2,0,n,s.height,0,0,e.width,e.height),p.textAlign=`center`,p.textBaseline=`middle`;let r=p.createLinearGradient(0,315,0,474);r.addColorStop(0,`#262e54`),r.addColorStop(1,`#1e294b`),p.fillStyle=r,p.fillRect(514,315,508,159),p.strokeStyle=`#aa925b`,p.lineWidth=2,p.strokeRect(523,324,490,141),p.fillStyle=`#f2deb1`,p.font=`${l?61:71}px ${n3}`,p.fillText(u,768,395,450),p.fillStyle=`#302e31`,p.font=`74px ${n3}`,p.fillText(b4.categories[t],768,91,1320),p.font=`43px ${n3}`,p.fillText(a(`令和九年 · 丁未`),768,171,1320),p.font=`51px ${n3}`,p.fillText(f,768,2145,1250),p.font=`38px ${n3}`,p.fillText(d,768,2229,1250)}else{c3(p,s);let e=1.6;if(p.save(),p.translate((1536-879*e)/2,(2304-617*e)/2),p.scale(e,e),p.translate(-264,-76),p.drawImage(s,264,76,879,617,264,76,879,617),p.globalCompositeOperation=`multiply`,l){let e=u.split(` `);p.textAlign=`center`,p.textBaseline=`middle`,p.fillStyle=`#514032`,p.font=`36px ${n3}`,e.forEach((e,t)=>p.fillText(e,1002,185+t*41,160)),p.fillStyle=`#40322b`,p.font=`53px ${n3}`,p.fillText(b4.categories[t],446,190,202),p.font=`25px ${n3}`;let n=[],r=``;for(let e of f.split(` `)){let t=r?r+` `+e:e;r&&p.measureText(t).width>196?(n.push(r),r=e):r=t}r&&n.push(r),n.forEach((e,t)=>p.fillText(e,446,244+t*30,196)),p.font=`21px ${n3}`,p.fillText(d,446,367,196)}else o3(p,u,1002,181,r===`ja`?49:59,r===`ja`?58:74,`#514032`),o3(p,d,358,174,28,34,`#5f5144`),o3(p,f,415,172,34,43,`#57483c`),o3(p,b4.categories[t],496,209,70,85,`#40322b`);p.restore()}return`goshuin-${k4()}.png`}var u3=[[[-22.14,9.24],[-23.8,9.16],[-24.92,8.15],[-25.42,7.61],[-25.82,7.42],[-27.15,7],[-28.78,6.97],[-28.87,6.28],[-27.54,6.51],[-26.77,6.73],[-25.07,7.67],[-23.86,8.55],[-22.16,8.64]],[[-22.14,10.84],[-24.04,10.89],[-24.71,10.54],[-25.39,10.08],[-26.23,10.37],[-26.96,9.71],[-27.66,9.6],[-28.86,9.81],[-28.94,10.72],[-27.34,10.64],[-26.12,11.22],[-25.26,12.35],[-22.8,12.43],[-21.66,12.26],[-21.65,10.85]]],d3=.57,f3=1.48,p3=1.95,m3=4;function h3(e){let t=e===0?-1:1,n=F1(e===0?`warmGray`:`taupe`);n.root.name=e===0?`ShrinePathSideVisitor`:`ShrineSouthPatrolVisitor`;let r=new Co,i=u3[e].map(([e,t])=>new B(e,t));i.forEach((e,t)=>r.add(new _o(e,i[(t+1)%i.length])));let a=r.getLength(),o=e*.46,s=!1,c=0,l=0,u,d=r.getPoint(o);n.root.position.set(d.x,.014,d.y);function f(e,t){let n=1/0,i=0,o=0,s=new B(e,t),c=new B;for(let e of r.curves){let{v1:t,v2:r}=e;c.subVectors(r,t);let l=z.clamp(s.clone().sub(t).dot(c)/c.lengthSq(),0,1),u=c.multiplyScalar(l).add(t).distanceToSquared(s);u<n&&(n=u,o=(i+l*e.getLength())/a),i+=e.getLength()}return o%1}return{root:n.root,update(e,i,p){let m=Math.min(.25,Math.max(0,(e-(u??e))*.001));u=e;let h=n.root.position,g=r.getPoint((o+d3*.8/a)%1),_=r.getPoint(o),v=Math.min(Math.hypot(i.x-_.x,i.z-_.y),Math.hypot(i.x-g.x,i.z-g.y));s=p&&v<(s?p3:f3);let y=s?.22:0,b=z.clamp(y-c,-m*.55,m*.55);c+=b,s||Math.hypot(d.x-h.x,d.y-h.z)>.04?(l=0,d.set(h.x,h.z)):l+=m,l>=m3?(o=f(h.x,h.z),l=0):s||(o=(o+d3*m/a)%1);let x=r.getPoint(o);h.set(x.x,.014,x.y+t*c);let S=r.getPoint((o+.24/a)%1),C=(s?t<0?Math.PI:0:Math.atan2(S.x-x.x,S.y-x.y))-n.root.rotation.y;n.root.rotation.y+=Math.atan2(Math.sin(C),Math.cos(C))*(1-Math.exp(-m*8)),n.pose(e*.7,!s||Math.abs(b)>.001,0,0)}}}function g3(){let e=new U,t=u3.map((e,t)=>h3(t));return e.add(...t.map(e=>e.root)),{root:e,update(e,n,r){for(let i of t)i.update(e,n,r)}}}function _3(){let e,t,n,r;function i(){let i=bv();if(i)try{if(!e){e=i.context,n=i.effects,t=e.createGain(),t.gain.value=.54,t.connect(i.effects),r=e.createBuffer(1,Math.ceil(e.sampleRate*.65),e.sampleRate);let a=r.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1}}catch{}}function a(n,i=0){if(!e||!t||!r||!bv())return;let a=e,o=t,s=r,c=a.currentTime+i;function l(e,t,n,r=c){let i=a.createGain();return i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(e,r+n),i.gain.exponentialRampToValueAtTime(1e-4,r+t),i.connect(o),i}function u(e,t,n,r=c){let i=a.createOscillator();i.frequency.value=e,i.connect(l(t,n,.009,r)),i.start(r),i.stop(r+n)}function d(e,t,n,r,i=e){let o=a.createBufferSource();o.buffer=s;let u=a.createBiquadFilter();u.type=`bandpass`,u.Q.value=.72,u.frequency.setValueAtTime(e,c),u.frequency.exponentialRampToValueAtTime(i,c+n),o.connect(u),u.connect(l(t,n,r)),o.start(c),o.stop(c+n)}n===`bell`?(u(702,.145,1.25),u(1119,.057,.66),u(1830,.031,.4),u(705,.052,.78,c+.29)):n===`coin`?(u(1870,.072,.17),u(3020,.036,.09),u(312,.047,.15),u(2135,.03,.15,c+.082)):n===`clap`?(d(1330,.3,.13,.003,860),u(181,.034,.064)):n===`water`?(d(760,.23,.48,.046,2100),u(482,.023,.12,c+.11),u(761,.016,.11,c+.21)):(u(702,.061,1.36),u(1119,.02,.86))}function o(){if(!e||!t||!n)return;let r=t,i=e.currentTime;r.gain.setTargetAtTime(0,i,.015),setTimeout(()=>r.disconnect(),100),t=e.createGain(),t.gain.value=.54,t.connect(n)}return{unlock:i,play:a,cancel:o}}function v3(e,t,n){if(r!==`ko`)return(e,t)=>{};let i=document.createElement(`section`);i.id=`shrine-reflection`,i.hidden=!0;let o=document.createElement(`p`);o.id=`shrine-reflection-copy`,o.setAttribute(`role`,`status`);let s=a(`这是日本神社的礼法。也可以按自己的方式静静停留。`),c=a(`在这里静静停一会儿，也可以。`);o.textContent=s;let l=document.createElement(`button`);l.type=`button`,l.dataset.shrineAction=`pause`,l.textContent=a(`静静停留（跳过参拜）`);let u=-1/0;return l.addEventListener(`click`,()=>{i.hidden||(u=performance.now()+5500)}),l.hidden=!0,t.add(l,n,{priority:2})(0),i.append(o),e.append(i),(e,t)=>{i.hidden=l.hidden=!e,e||(u=-1/0);let n=t<u?c:s;o.textContent!==n&&(o.textContent=n)}}var y3=s({zh:{worship:`参拜`,bell:`摇铃`,offering:`纳赛钱`,bows:`二礼二拍手一礼`,water:`舀水`,quiet:`请静静默念。`,done:`参拜完成`},en:{worship:`Worship`,bell:`Ring bell`,offering:`Offer a coin`,bows:`Bow and clap`,water:`Scoop water`,quiet:`Hold your wish in silence.`,done:`Worship complete`},ja:{worship:`参拝`,bell:`鈴を鳴らす`,offering:`お賽銭を納める`,bows:`二拝二拍手一拝`,water:`水をすくう`,quiet:`静かに願いを込めてください。`,done:`参拝を終えました`}}),b3={intro:.82,offering:.93,bell:1.45,bows:4.96,quiet:3.3,exit:.85,done:1.6},x3=[2.68,3.23],S3={x:Q.basin.x,z:Q.basin.z+1.72*Q.basin.scale},C3=({x:e,z:t})=>e>=ip.east&&e<=rp.x+1.85&&Math.abs(t-rp.z)<=1.25,w3=({x:e,z:t})=>Math.hypot(e-S3.x,t-S3.z)<1.12,T3=z.smoothstep,E3=e=>z.clamp(e,0,1);function D3(e){function t(t,n){return T3(e,t,t+.32)*(1-T3(e,n-.35,n))}let n=Math.max(...x3.map(t=>1-T3(Math.abs(e-t),.025,.205)));return{facing:Q.offering,bow:.61*(t(.05,1.04)+t(1.16,2.14))+.47*t(3.77,4.94),palms:T3(e,2.15,2.48)*(1-T3(e,3.4,3.73)),spread:1-n}}function O3(e,t){for(let n=e;n;n=n.parent)if(n===t)return!0;return!1}function k3(e,t,n,r){let i=_3(),o=g3();e.root.add(o.root);let s=new K(new Ga(.037,.037,.009,16),new q({color:0xb29a6f,roughness:.42,metalness:.36}));s.name=`ShrineOfferingCoin`,s.visible=!1,e.root.add(s);let c=new V,l=e.ladle.position.y,u=document.createElement(`p`);u.id=`shrine-feedback`,u.setAttribute(`role`,`status`),u.hidden=!0;let d=document.querySelector(`.control-dock`);d.prepend(u);let f=e.coinSlot.getWorldPosition(new V).add(new V(0,.45,0)),p=v3(d,r,f),m={x:0,z:0},h,g,_,v=!1,y=-1/0,b=``,x=!1,S=!1,C={worship:f,offering:f,bell:()=>e.bell.getWorldPosition(c),bows:f,water:new V(Q.basin.x,Q.basin.rimHeight,Q.basin.z)},w=new Map;for(let e of[`worship`,`bell`,`offering`,`bows`,`water`]){let t=document.createElement(`button`);t.type=`button`,t.dataset.shrineAction=e,t.textContent=y3[e],t.addEventListener(`click`,()=>k(e)),t.hidden=!0;let n=e===`worship`?-2:-1;w.set(e,{button:t,distance:r.add(t,C[e],{priority:n})})}function T(e,t){if(g={step:e,since:t},e===`bell`)for(let e of[.32,.92])i.play(`bell`,e);if(e===`done`&&i.play(`finish`),e===`offering`&&i.play(`coin`,.77),e===`bows`)for(let e of x3)i.play(`clap`,e)}function E(){return e.root.worldToLocal(e.coinSlot.getWorldPosition(c))}function D(){e.bell.rotation.set(0,0,0),s.visible=!1}function O(){(g||_)&&i.cancel(),g=void 0,_=void 0,h=void 0,v=!1,D()}function k(e){if(!x||S)return;if(e===`water`){i.unlock(),w3(m)?A():t(S3,A);return}if(g||!C3(m))return;let n=_??`offering`;if(e!==n&&(e!==`worship`||_))return;i.unlock();let r=()=>{x&&C3(m)&&(v=e===`worship`,h??={...m},_=void 0,T(n===`offering`?`intro`:n,performance.now()))};!h&&Math.hypot(m.x-rp.x,m.z-rp.z)>.01?t(rp,r):r()}function A(){performance.now()-y<950||(y=performance.now(),i.play(`water`,.18))}function j(t){if(!x)return!1;if(O3(t,e.basin))k(`water`);else if(O3(t,e.bell))k(`bell`);else if(O3(t,e.offering))k(_??`worship`);else return!1;return!0}function M(t,r,i,d){m=r,o.update(t,r,d),S=i,x=d;let f=d&&C3(r);h&&(!f||S||Math.hypot(h.x-r.x,h.z-r.z)>.18)&&O(),p(f&&!S&&!g&&!_,t);let C=(t-y)/950,k=Math.sin(Math.PI*E3(C))**2;if((C<=1||e.ladle.rotation.x!==0)&&(e.ladle.rotation.x=k*.37,e.ladle.position.y=l+k*.17),g&&t-g.since>=b3[g.step]*1e3){let e=g.step;if(g=void 0,D(),e===`intro`)T(`offering`,t);else if(e===`offering`||e===`bell`){let n=e===`offering`?`bell`:`bows`;v?T(n,t):_=n}else e===`bows`?T(`quiet`,t):e===`quiet`?T(`exit`,t):e===`exit`?(T(`done`,t),n()):h=void 0}let A=g?.step,j=g?Math.max(0,t-g.since)/1e3:0;if(A===`bell`){let t=Math.sin(E3(j/1.12)*Math.PI*4)*Math.sin(Math.PI*E3(j/1.12))**2;e.bell.rotation.x=t*.033,e.bell.rotation.z=t*.085}if(A===`offering`){let e=E3(j/.8);s.visible=e<1,E();let t=T3(e,0,.82),n=T3(e,.8,1);s.position.set(z.lerp(r.x-.19,c.x,t),z.lerp(c.y+.11,c.y,n),z.lerp(r.z,c.z,t)),s.rotation.set(0,0,z.lerp(Math.PI/2,0,n))}let M=A||S||!d?[]:f?_?[_]:[`worship`,`offering`]:w3(r)?[`water`]:[],ee=d&&r.x<-20.2&&r.x>-28.3&&r.z>6.6&&r.z<11.2,te=A===`quiet`?`quiet`:A===`done`?`done`:d&&w3(r)&&t-y<11500?`waterGuide`:!A&&ee?`approach`:``,ne=`${M.join(`,`)}:${A??``}:${te}`;if(ne!==b){b=ne;for(let[e,{button:t}]of w)t.hidden=!M.includes(e);document.body.toggleAttribute(`data-shrine-quiet`,te===`quiet`),u.hidden=!te,u.textContent=te===`waterGuide`?a(`手水六步：洗左手 → 洗右手 → 掌心漱口 → 再洗左手 → 立勺洗柄 → 放回勺子`):te===`approach`?a(`参拜前可先手水。参道正中是神明的通道，请靠边走。`):te?y3[te]:``,A?u.dataset.stage=A:delete u.dataset.stage}for(let e of M){let t=e===`water`?S3:rp;w.get(e)?.distance(Math.hypot(r.x-t.x,r.z-t.z))}if(A===`bows`)return D3(j);if(A===`intro`||A===`exit`)return{facing:Q.offering,bow:.26*Math.sin(Math.PI*E3(j/b3[A]))**2,palms:0,spread:0};if(g||_)return{facing:Q.offering,bow:0,palms:0,spread:0}}return{update:M,pick:j,isAnimating:()=>!!g}}var A3=1.49;function j3(e,t){let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,t&&(n.id=t),n}function M3(e,t){let n=document.createElement(`dialog`);n.id=t,n.className=`new-year-dialog`,n.setAttribute(`aria-labelledby`,t+`-title`);let r=document.createElement(`h2`);r.id=t+`-title`,r.textContent=e;let i=j3(`×`);return i.setAttribute(`aria-label`,b4.close),i.className=`new-year-close`,i.addEventListener(`click`,()=>n.close()),n.append(r,i),document.body.append(n),n}function N3(e){let t=document.createElement(`div`);return t.className=`new-year-choices`,t.setAttribute(`role`,`group`),t.setAttribute(`aria-label`,e),t}function P3(){let e=M3(b4.goshuin,`goshuin-dialog`),t=document.createElement(`p`);t.textContent=b4.forWhom;let n=N3(b4.forWhom),r=document.createElement(`canvas`);r.hidden=!0;let i=document.createElement(`div`);i.className=`new-year-card-footer`;let a=document.createElement(`a`);a.id=`hatsumode-save`,a.textContent=b4.save,a.hidden=!0;let o=document.createElement(`p`);o.setAttribute(`role`,`status`),o.hidden=!0,i.append(a,o),e.append(t,n,r,i);let s,c,l=0;function u(){c&&URL.revokeObjectURL(c),c=void 0,a.removeAttribute(`href`)}async function d(e){if(!s)return;let t=++l;a.hidden=o.hidden=!0;for(let[t,n]of p.entries())n.setAttribute(`aria-pressed`,String(t3[t]===e));try{let n=document.createElement(`canvas`),i=await l3(n,s.ema.wish,e,s.variant,s.ema.day);if(t!==l)return;r.width=n.width,r.height=n.height,r.getContext(`2d`).drawImage(n,0,0),r.setAttribute(`aria-label`,b4.goshuin),r.hidden=!1,r.toBlob(e=>{t===l&&(e?(u(),c=URL.createObjectURL(e),a.href=c,a.download=i,a.hidden=!1,f(`blessing_card_generated`)):o.hidden=!1)},`image/png`)}catch{t===l&&(o.hidden=!1)}}o.textContent=b4.retry;let p=t3.map((e,t)=>{let n=j3(b4.people[t]);return n.dataset.goshuinRecipient=e,n.addEventListener(`click`,()=>void d(e)),n});return n.append(...p),e.addEventListener(`close`,()=>{l++,r.hidden=a.hidden=o.hidden=!0,s=void 0}),(t,n)=>{e.open||(s={ema:t,variant:n},e.showModal(),d(`self`))}}function F3(e,t){let n=P4(),r=e3(n),i=document.createElement(`section`);i.className=`new-year-panel`,i.setAttribute(`aria-label`,b4.entry),i.hidden=!0;let o=j3(b4.entry,`hatsumode-entry`),s=document.createElement(`small`);s.textContent=b4.fiction;let l=document.createElement(`div`);l.className=`new-year-guide`,l.hidden=!0;let u=document.createElement(`span`),d=document.createElement(`span`);d.textContent=`↑`,d.className=`new-year-arrow`,d.setAttribute(`aria-hidden`,`true`),u.id=`hatsumode-direction`,u.setAttribute(`role`,`status`);let m=j3(`×`);m.setAttribute(`aria-label`,b4.close),l.append(d,u,m);let h=j3(b4.card,`hatsumode-ema`),g=j3(b4.goshuin,`hatsumode-goshuin`);h.hidden=g.hidden=!0;let _=document.createElement(`p`);_.className=`new-year-feedback`,_.id=`ema-feedback`,_.setAttribute(`role`,`status`),_.hidden=!0,i.append(o,s,l,_),document.querySelector(`.control-dock`).prepend(i);let v=M3(b4.card,`ema-dialog`),y=N3(b4.choose);v.append(y);let b=P3(),x=!1,S=!1,C=!1,w=!1,T=!1,E,D=!1,O=dp.racks.map(({x:e,z:t})=>new V(e,1.74,t)),k=O[0],A=()=>k,j=t.add(h,A),M=t.add(g,A,{priority:1});function ee(){return h.hidden||document.querySelector(`dialog[open]`)?!1:(v.showModal(),!0)}function te(e,t){E=e;let n=c(e.day);_.textContent=[t,b4.categories[e.wish],n].filter(Boolean).join(` · `)}o.addEventListener(`click`,()=>{e()&&(x=!0,S=!1,C=!0,p(`hatsumode`))}),m.addEventListener(`click`,()=>{x=!1}),h.addEventListener(`click`,ee),g.addEventListener(`click`,()=>{E&&b(E,T?`hatsumode`:`daily`)});for(let[e,t]of b4.categories.entries()){let i=j3(t);i.dataset.wishCategory=String(e),i.addEventListener(`click`,()=>{let t=F4(e,n);n=t.entries,r.render(n),f(`ema_hung`),te(t.item,t.storage===`local`?b4.launched:t.storage===`tab`?a(`绘马已挂上，仅在此标签页保留。`):a(`绘马已挂上，仅在当前页面保留。`)),v.close()}),y.append(i)}I4(()=>{n=P4(),r.render(n),E&&!n.some(e=>e.id===E?.id)&&(E=void 0)});function ne(e,t,n){let r=t&&Bp(Z.entry,e),a=C3(e),c=t&&(pp.some(t=>Bp(t,e))||e.x>=up.west&&e.x<=up.east&&Math.abs(e.z-Q.offering.z)<=up.width/2);D=t&&(c||a),e.x<Q.gate.x-.55&&Math.abs(e.z-Q.gate.z)<1.35&&(S=!0),a&&(x=!1),o.hidden=s.hidden=!r||x,l.hidden=!t||!x;let f=S?b4.approach:b4.west;if(!l.hidden&&!S){let t=Q.gate.x-e.x,r=Q.gate.z-e.z,i=Math.atan2(n.z*t-n.x*r,n.x*t+n.z*r);d.hidden=Math.abs(i)<.22,d.hidden||(d.style.transform=`rotate(${-i}rad)`)}else d.hidden=!0;u.textContent!==f&&(u.textContent=f),k=e.z>=Q.offering.z?O[0]:O[1];let p=Math.hypot(e.x-k.x,e.z-k.z);j(p),M(p),h.hidden=!D||!c&&!w,_.hidden=!D||!E,g.hidden=_.hidden||!w,i.hidden=o.hidden&&l.hidden&&_.hidden}function re(e){let t=r.targets.get(e);return!t||!D?!1:(te(t),!0)}return{update:ne,pick:re,rack:r.root,pickTargets:r.targets,sway:r.sway,offerEma:()=>{w=!0,T||=C,f(`shrine_worship_completed`)}}}var I3=[`auto`,`day`,`dusk`,`night`],L3=`guideng-daylight`,R3=2e3,z3={zh:{title:`昼夜`,auto:`跟随本地时间`,day:`白天`,dusk:`黄昏`,night:`夜晚`},en:{title:`Day and night`,auto:`Local time`,day:`Day`,dusk:`Dusk`,night:`Night`},ja:{title:`昼夜`,auto:`現地時刻に従う`,day:`昼`,dusk:`夕暮れ`,night:`夜`}},B3=e=>new W(e),V3=(e,t,n)=>new V(e,t,n),H3={day:{horizon:Nv,upper:Pv,haze:B3(0xf7f0e4),sky:B3(0xe2ebfa),ground:B3(0xb9ab9a),sun:B3(0xffe2c2),deep:B3(Rm.water),shallow:B3(Rm.shallows),lightPosition:V3(-38,Math.hypot(38,21)*Math.tan(z.degToRad(34)),2),ambient:1.62,direct:2.52,warmth:0,night:0,daylight:1,mirror:1},dusk:{horizon:B3(0xe9ab81),upper:B3(7503264),haze:B3(0xf3af7f),sky:B3(0xd4c0d3),ground:B3(0xa28870),sun:B3(0xffbd76),deep:B3(5399155),shallow:B3(7567481),lightPosition:V3(-47,11,8),ambient:1.3,direct:1.88,warmth:.55,night:0,daylight:0,mirror:.88},night:{horizon:B3(3755632),upper:B3(1384258),haze:B3(6980261),sky:B3(0xc0d6ff),ground:B3(7635884),sun:B3(0xc4d8ff),deep:B3(2373973),shallow:B3(3427429),lightPosition:V3(-19,31,-52),ambient:.72,direct:.7,warmth:1,night:1,daylight:0,mirror:.67}},U3=[`horizon`,`upper`,`haze`,`sky`,`ground`,`sun`,`deep`,`shallow`];function W3(e){let t=e.getHours();return t>=6&&t<16?`day`:t>=16&&t<19?`dusk`:`night`}function G3(){try{let e=localStorage.getItem(L3);return I3.find(t=>t===e)??`auto`}catch{return`auto`}}function K3(e,t){let n=s(z3),{scene:r,fog:i,skyDome:a,hemisphere:o,directional:c,water:l,accents:u}=t,d=a.material.uniforms,f=new W;r.background=f;let p=G3(),m=p===`auto`?W3(new Date):p,h=-1/0,g=-1/0,_=0,v=!1,y=H3[m],b=y;function x(){e.dataset.mode=p,e.dataset.phase=m,e.setAttribute(`aria-pressed`,String(p!==`auto`));let t=p===`auto`?`${n.auto} · ${n[m]}`:n[m];e.title=`${n.title} · ${t}`,e.setAttribute(`aria-label`,e.title)}function S(e,t){m!==e&&(y=b,m=e,_=t,v=!0),x()}function C(e){f.copy(e.horizon),i.color.copy(e.horizon),d.horizon.value.copy(e.horizon),d.upperSky.value.copy(e.upper),d.haze.value.copy(e.haze),d.night.value=e.night,d.daylight.value=e.daylight,o.color.copy(e.sky),o.groundColor.copy(e.ground),o.intensity=e.ambient,c.position.copy(e.lightPosition),c.color.copy(e.sun),c.intensity=e.direct,l.setLighting(e.deep,e.shallow,e.horizon,e.upper,e.mirror),u.set(e.warmth,e.night),R1(e.night)}return e.addEventListener(`click`,()=>{p=I3[(I3.indexOf(p)+1)%I3.length];try{localStorage.setItem(L3,p)}catch{}S(p===`auto`?W3(new Date):p,performance.now())}),document.addEventListener(`visibilitychange`,()=>{h=-1/0}),addEventListener(`focus`,()=>{h=-1/0}),x(),C(b),t.refreshShadow(),e=>{if(p===`auto`&&e-h>=1e3){h=e;let t=W3(new Date);t!==m&&S(t,e)}if(v){let n=H3[m],r=z.smoothstep(e-_,0,R3),i=(e,t)=>z.lerp(e,t,r);b={...Object.fromEntries(U3.map(e=>[e,y[e].clone().lerp(n[e],r)])),lightPosition:y.lightPosition.clone().lerp(n.lightPosition,r),ambient:i(y.ambient,n.ambient),direct:i(y.direct,n.direct),warmth:i(y.warmth,n.warmth),night:i(y.night,n.night),daylight:i(y.daylight,n.daylight),mirror:i(y.mirror,n.mirror)},C(b),(r===1||e-g>=125)&&(g=e,t.refreshShadow()),v=r<1}u.frame(e)}}function q3(){let e=new U;e.name=`PlazaSideLanterns`;let t=new q({color:0xa28b65,emissive:0xffbc72,emissiveIntensity:0,roughness:.83}),n=[];for(let[r,i]of[[-15.48,-6.1],[5.48,-6.1],[-16.47,-14.15],[6.43,-14.15]]){let a=ry(r,i),o=B_(.83);o.position.set(r,a,i);let s=new K(new Ua(.23,.21,.23),t);s.position.y=.975,o.add(s),e.add(o),n.push({x:r,y:a,z:i,radius:2.25})}return{root:e,pools:n,setWarmth:e=>{t.emissiveIntensity=1.68*e}}}function J3(e){let t=new ks({uniforms:{strength:{value:0},amber:{value:new W(0xffb86c)}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 poolUV;
      varying float poolStrength;
      attribute float siteStrength;
      void main() {
        poolUV = uv * 2.0 - 1.0;
        poolStrength = siteStrength;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.0);
      }
    `,fragmentShader:`
      varying vec2 poolUV;
      varying float poolStrength;
      uniform vec3 amber;
      uniform float strength;
      void main() {
        float r = length(poolUV);
        float fade = 1.0 - smoothstep(0.02, 1.0, r);
        gl_FragColor = vec4(amber,strength * poolStrength * fade * fade * .29);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),n=new ms(2,2).rotateX(-Math.PI/2);n.setAttribute(`siteStrength`,new na(Float32Array.from(e,e=>e.strength??1),1));let r=new ua(n,t,e.length);r.name=`LanternGroundPools`;let i=new H;return e.forEach(({x:e,y:t,z:n,radius:a},o)=>{i.makeScale(a,1,a).setPosition(e,t+.031,n),r.setMatrixAt(o,i)}),r.computeBoundingSphere(),{pools:r,glow:t}}function Y3(e){let t=e?28:52,n=[],r=[];for(let e=0;e<t;e++){let t=e*.61803398875%1,i=e*.41421356237%1,a=.25+e*.754877666%1*1.18;e%3==0?n.push(Wf.west+.38+(Wf.east-Wf.west-.76)*t,a,Wf.south+.28+2.1*i):e%3==1?n.push(Uf.east+.27+1.8*t,a,-35+26*i):n.push(-23+9.5*t,a,-7+12*i),r.push(e*2.39996)}let i=new Yr;i.setAttribute(`position`,new G(n,3)),i.setAttribute(`seed`,new G(r,1));let a=new ks({uniforms:{time:{value:0},night:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute float seed;
      uniform float time;
      varying float glow;
      void main() {
        float drift = time*.51+seed;
        vec3 p = position+vec3(sin(drift)*.55,cos(drift*.72+seed)*.27,sin(drift*.85+2.0)*.45);
        vec4 eye = modelViewMatrix * vec4(p,1.0);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = clamp(31.0 / max(1.0,-eye.z),2.4,6.0);
        glow = .25+.75*pow(.5+.5*sin(time*1.8+seed),3.0);
      }
    `,fragmentShader:`
      uniform float night;
      varying float glow;
      void main() {
        float r = length(gl_PointCoord - .5);
        float fade = 1.0-smoothstep(.04,.49,r);
        gl_FragColor = vec4(.78,1.0,.42,fade*fade*glow*night);
        #include <colorspace_fragment>
      }
    `}),o=new Ia(i,a);return o.name=`Fireflies`,o.frustumCulled=!1,{fireflies:o,material:a}}function X3(e,t,n){let{pools:r,glow:i}=J3(n.flatMap(e=>e.pools)),{fireflies:a,material:o}=Y3(t);e.add(r,a);let s=[[-7,2.6,-8.5,17],[-28.1,1.95,8.9,10],[25.6,1.6,-24,8]].slice(0,t?1:3).map(([t,n,r,i])=>{let a=new Pc(0xffbc78,0,9,2);return a.position.set(t,n,r),e.add(a),{lamp:a,level:i}});return{set(e,t){r.visible=e>.002,i.uniforms.strength.value=e;for(let t of n)t.setWarmth(e);for(let{lamp:t,level:n}of s)t.visible=r.visible,t.intensity=n*e;a.visible=t>.002,o.uniforms.night.value=t},frame(e){a.visible&&(o.uniforms.time.value=e*.001)}}}function Z3(){let e=new U;e.name=`ListeningPavilionOutline`;let t=[],n=Np.east-Np.west,r=Np.south-Np.north,i=(Np.west+Np.east)/2,a=(Np.north+Np.south)/2,{columnBay:o,eavesHeight:s,ridgeHeight:c,seatHeight:l}=Fp,u=.75,d=s-.16;sh(e,Bm,i,-.095,a,n,.19,r);for(let t of Lp){let n=(t.west+t.east)/2,r=(t.north+t.south)/2;sh(e,Bm,n,.12,r,.4,.24,.4),sh(e,$,n,d/2+.1,r,.33,d-.2,.33)}for(let n of[-1,1]){sh(e,$,i,d,a+n*o/2,o+.28,.22,.2),sh(e,$,i+n*o/2,d,a,.2,.22,o+.28);let r=i+n*1.14,s=a+o/2;t.push(sh(e,$,r,.66,s,.79,.18,.13));for(let n of[-.35,.35])t.push(sh(e,Hm,r+n,u/2,s,.13,u,.14))}let f=new U;f.name=`ListeningPavilionSeating`;for(let e of Rp){let t=(e.west+e.east)/2,n=(e.north+e.south)/2;sh(f,Bm,t,l-.045,n,e.east-e.west,.09,e.south-e.north);for(let e of[-.3,.3])sh(f,Bm,t,.16,n+e,.26,.32,.18)}e.add(f);let p=oh([{width:n/2,depth:r/2,y:s,lift:.19},{width:n*.42,depth:r*.34,y:2.64,lift:.06},{width:n*.31,depth:0,y:c}]);p.name=`ListeningPavilionRoof`;let m=new _r().setFromObject(p).max.y,h=(c-s)/(m-s);p.scale.y=h,p.position.set(i,s*(1-h),a),e.add(p);let g=(zp.west+zp.east)/2,_=zp.east-zp.west;sh(e,Bm,g,-.075,(zp.north+zp.south)/2,_,.15,zp.south-zp.north),t.push(sh(e,$,g,.66,zp.north+.15,_,.18,.25));for(let n of[-_/2+.12,0,_/2-.12])t.push(sh(e,Hm,g+n,u/2,zp.north+.15,.18,u,.25));return{root:e,rails:t}}var Q3=7;function $3(e,t){let n=new Map,r=new dl,i,a=!1,o=0,s=0,c=1;function l(){let[e,t]=n.values();return e&&t?Math.hypot(t.x-e.x,t.y-e.y):0}e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`mouse`&&t.button!==0)return;e.setPointerCapture(t.pointerId);let r={x:t.clientX,y:t.clientY};n.size?a=!0:(i=r,a=!1),n.set(t.pointerId,r)}),e.addEventListener(`pointermove`,e=>{let t=n.get(e.pointerId);if(!t)return;let r=l(),u={x:e.clientX,y:e.clientY};if(n.set(e.pointerId,u),n.size>1){let e=l();r>5&&e>5&&(c=z.clamp(c*r/e,.53,1.8));return}if(!a&&i&&Math.hypot(u.x-i.x,u.y-i.y)<=Q3)return;let d=!a&&i?i:t;a=!0,o-=(u.x-d.x)*.008,s=z.clamp(s-(u.y-d.y)*.005,-1.32,1.05)}),e.addEventListener(`pointerup`,r=>{if(n.delete(r.pointerId)&&!n.size&&!a&&i&&Math.hypot(r.clientX-i.x,r.clientY-i.y)<=Q3){let n=e.getBoundingClientRect();r.clientX>=n.left&&r.clientX<n.right&&r.clientY>=n.top&&r.clientY<n.bottom&&t(r.clientX,r.clientY)}});function u(e){n.delete(e.pointerId)&&(a=!0)}return e.addEventListener(`pointercancel`,u),e.addEventListener(`lostpointercapture`,u),{angles:()=>({yaw:o,pitch:s,zoom:c}),reset:()=>{o=s=0,c=1},rotate:e=>(r.setFromVector3(e),r.theta+=o,r.phi=z.clamp(r.phi+s,.12,2.24),r.radius*=c,e.setFromSpherical(r))}}function e6(e,t=.1){return new V((e.west+e.east)/2,t,(e.north+e.south)/2)}function t6(){let e=document.createElement(`div`);e.id=`overview-labels`,e.setAttribute(`aria-hidden`,`true`),e.hidden=!0,document.body.append(e);let t=[{name:a(`山门`),origin:new V(Y,.15,7.5)},{name:a(`广场·钟炉`),origin:new V(Y,.15,-7.5)},{name:a(`大雄宝殿`),origin:new V(Af.x,Af.ridge+.5,Af.z)},{name:a(`北桥`),origin:e6(Gf,.16)},{name:a(`纪念园`),origin:e6(Kf)},{name:a(`听水亭·水边`),origin:e6(qf)},...[Jf,...Qf].map(e=>({name:e.name,origin:e6(e)}))].map(({name:t,origin:n})=>{let r=document.createElement(`span`);return r.className=`overview-label`,r.textContent=t,e.append(r),{tag:r,origin:n}}),n=new V;return(r,i,a)=>{if(e.hidden=!r,!r)return;let o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e of[-.48,.48])for(let t of[0,1.82])for(let r of[-.48,.48]){n.set(a.x+e,a.y+t,a.z+r).project(i);let u=(n.x+1)*innerWidth/2,d=(1-n.y)*innerHeight/2;o=Math.min(o,u),s=Math.max(s,u),c=Math.min(c,d),l=Math.max(l,d)}for(let{tag:e,origin:r}of t){if(n.copy(r).project(i),e.hidden=Math.abs(n.x)>.97||Math.abs(n.y)>.97||n.z>1,e.hidden)continue;let t=(1-n.y)*innerHeight/2,u=(n.x+1)*innerWidth/2,d=e.offsetWidth/2,f=e.offsetHeight/2,p=((e,t)=>e+d>o-9&&e-d<s+9&&t+f>c-9&&t-f<l+9)(u,t),m=Math.hypot(r.x-a.x,r.z-a.z)<4.5;if(e.toggleAttribute(`data-near-viewer`,m||p),p){let n=[[o-9-d,t],[s+9+d,t],[u,c-9-f],[u,l+9+f]],r=1/0,i;for(let[e,a]of n){if(e-d<4||e+d>innerWidth-4||a-f<4||a+f>innerHeight-4)continue;let n=Math.hypot(e-u,a-t);n<r&&(r=n,i=[e,a])}if(!i){e.hidden=!0;continue}u=i[0],t=i[1]}e.style.left=`${u}px`,e.style.top=`${t}px`}}}var{clamp:n6,damp:r6,euclideanModulo:i6,lerp:a6,smoothstep:o6}=z,s6=2*Math.PI,c6=Array.from({length:37},(e,t)=>Math.ceil(t/2)*Math.PI/18*(t%2?1:-1)),l6=1.15,u6=[0,.25,.5,.8,l6].flatMap(e=>c6.map(t=>({turn:t,lift:e}))).sort((e,t)=>Math.abs(e.turn)*.65+e.lift-Math.abs(t.turn)*.65-t.lift),d6=[[0,.12],[-.22,.52],[.22,.52],[-.31,1.1],[.31,1.1],[0,1.68]],f6=(e,t)=>i6(t-e+Math.PI,s6)-Math.PI;function p6(e){let t=e.map(e=>({eye:e.clone().expandByScalar(.17),hard:e.clone().expandByScalar(.035),lead:e.clone().expandByScalar(.5)})),n=[],r=new Ei,i=new V,a=new V,o=new V,s=new V,c=!1,l={yaw:0,height:0},u={yaw:0,height:0},d=0,f=0;function p(e,t,o,s,c){let l=Math.sin(t),u=Math.cos(t);a.set(e.x+l*o,e.y+s,e.z+u*o);for(let t of n){let n=t[c];if(t.eye.containsPoint(a)||n.containsPoint(a))return!1;for(let[o,s]of d6){if(r.origin.set(e.x+u*o,e.y+s,e.z-l*o),t.hard.containsPoint(r.origin))continue;let c=n.containsPoint(r.origin)?t.hard:n,d=r.direction.subVectors(a,r.origin).length();if(r.direction.divideScalar(d),r.intersectBox(c,i)&&i.distanceToSquared(r.origin)<d*d)return!1}}return!0}function m(e,t,n,r,i,a,o=r+l6){let c=d<0?-1:1;for(let l of u6){let u=t+l.turn*c,d=Math.min(o,r+l.lift);if(p(e,u,n,d,i)&&(i===`hard`||p(s,u,n,d,i)))return a.yaw=u,a.height=d,!0}return!1}function h(e,r,i){let a=e.x-r.x,h=e.z-r.z,g=Math.atan2(a,h),_=Math.hypot(a,h),v=e.y-r.y;c||o.copy(r),s.subVectors(r,o),s.y=0,s.multiplyScalar(.14/Math.max(i,1/120)).clampLength(0,.6).add(r),o.copy(r),c=!0,n.length=0;for(let e of t)e.lead.distanceToPoint(r)<=_+1.25&&n.push(e);if(!n.length){d=f=0;return}let y=Q.gate,b=(1-o6(Math.abs(r.x-y.x),3.9,5.5))*(1-o6(Math.abs(r.z-y.z),.9,1.3))*o6(Math.abs(a)/_,.55,.9),x=(1-o6(Math.abs(r.x-y.x),.65,1.85))*o6(Math.abs(r.z-y.z),.4,.86),S=g+f6(g,Math.atan2(a,(y.z-r.z)*(.9+2.4*x)))*b;if(!m(r,S,_,v,`lead`,l)&&!m(r,S,_,v,`hard`,l))return;let C=f6(g+d,l.yaw)*(1-Math.exp(-9*i));d+=n6(C,-2.5*i,2.5*i),f=r6(f,l.height-v,9,i);let w=g+d,T=v+f;if(!p(r,w,_,T,`hard`)){if(!m(r,w,_,T,`hard`,u,v+l6))return;let e=0,t=1,n=f6(w,u.yaw);for(let i=0;i<5;i++){let i=(e+t)/2;p(r,w+n*i,_,a6(T,u.height,i),`hard`)?t=i:e=i}w+=n*t,T=a6(T,u.height,t),d=f6(g,w),f=T-v}e.set(r.x+_*Math.sin(w),r.y+T,r.z+_*Math.cos(w))}function g(){c=!1,d=f=0}return{adjust:h,reset:g}}var{clamp:m6,lerp:h6,smoothstep:g6}=z,_6=new V(0,1,0),v6=1.65,y6=3.65,b6=1.7,x6=[.22,-.22,.45,-.45,.7,-.7,1,-1,1.35,-1.35,1.75,-1.75,2.25,-2.25,Math.PI];function S6(e,t){let n=p6(t),r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V,d=new V,f=new Ei,p=new H,m=new Xt,h=!1,g=0,_=!1;function v(t,n,r){f.origin.copy(a),f.direction.set(t.x*n,r,t.z*n).normalize();let i=n;for(let t of e)t.containsPoint(a)||f.intersectBox(t,d)&&(i=Math.min(i,Math.hypot(d.x-a.x,d.z-a.z)-.035));return i}function y(e,t,n,r){o.set(Math.sin(e),0,Math.cos(e));let i=v(o,t,n);if(i>=v6)return r.copy(o).multiplyScalar(i);for(let i of x6){o.set(Math.sin(e+i),0,Math.cos(e+i));let a=v(o,t,n);if(a>=v6)return r.copy(o).multiplyScalar(a)}return r.set(Math.sin(e),0,Math.cos(e)).multiplyScalar(v6)}function b(t,o,d,f,v){h||r.copy(o),r.lerp(o,1-Math.exp(-14*f)),i.subVectors(r,o).clampLength(0,.24),a.set(o.x,o.y+1.32,o.z);let b=g6(-o.x,13,19)*g6(o.z,4.4,7.4)*(1-g6(o.z,12,15)),x=h6(1.8,1.48,b),S=y6*m6(d.zoom,.83,1.24);y(d.yaw,S,x-1.32,s),h||c.copy(s),c.lerp(s,1-Math.exp(-9*f)),y(c.lengthSq()>.05?Math.atan2(c.x,c.z):d.yaw,Math.max(1.89,c.length()),x-1.32,c),l.set(o.x+c.x,o.y+x,o.z+c.z),Math.abs(c.length()-S)<.03&&!e.some(e=>e.distanceToPoint(l)<.32)&&l.add(i),Math.hypot(l.x-o.x,l.z-o.z)<v6&&(l.x=o.x+c.x,l.z=o.z+c.z),n.adjust(l,o,f);let C=Math.atan2(l.x-o.x,l.z-o.z),w=m6(h6(1.21,.99,b)+.35*d.pitch,.68,1.66);u.set(o.x-1.12*Math.sin(C),o.y+w,o.z-1.12*Math.cos(C)),t.position.copy(l),t.lookAt(u),Math.hypot(o.x-Nf.x,o.z-Nf.z)>.08&&(_=!0),_&&(g=Math.min(b6,g+f));let T=1-g6(g,0,b6),E=1-g6(t.aspect,.44,1.22);if(T>0){l.set(2.6,9.7+4*E,18+18*E).multiplyScalar(d.zoom).applyAxisAngle(_6,d.yaw).add(o);let e=h6(.31,.2,E)+d.yaw;u.set(l.x-Math.sin(e)*36,l.y-Math.max(3,8.3-16*d.pitch),l.z-Math.cos(e)*36),m.setFromRotationMatrix(p.lookAt(l,u,_6)),t.position.lerp(l,T),t.quaternion.slerp(m,T),Math.hypot(t.position.x-o.x,t.position.z-o.z)<v6&&(t.position.x=o.x+c.x,t.position.z=o.z+c.z,t.lookAt(a))}let D=v+E*12*T;t.fov!==D&&(t.fov=D,t.updateProjectionMatrix()),h=!0}function x(){h=!1,n.reset(),g=b6}return{frame:b,leave:x}}function C6(e){e.updateWorldMatrix(!0,!0);let t=new _r().setFromObject(e).expandByScalar(.22),n=t.getCenter(new V),r=t.getSize(new V).multiplyScalar(.5),i=new V;return e=>{if(!t.containsPoint(e))return;i.subVectors(e,n);let a=Math.max(Math.abs(i.x)/r.x,Math.abs(i.y)/r.y,Math.abs(i.z)/r.z);a>1e-5?e.copy(n).addScaledVector(i,1/a):e.y=t.max.y}}Sv(document.querySelector(`#garden-audio-controls`));var w6=new nr;w6.background=Nv;var T6=new tr(Nv,76,155);w6.fog=T6;var E6=Fv();E6.layers.enable(1),w6.add(E6);var D6=matchMedia(`(pointer: coarse)`).matches,O6=D6||matchMedia(`(max-width: 600px)`).matches,k6=new Ac(46,1,.1,D6?680:440),A6=new Tf({antialias:!D6});A6.shadowMap.enabled=!0,A6.shadowMap.type=1,A6.shadowMap.autoUpdate=!1;var j6=O6?Ov(devicePixelRatio,e=>A6.setPixelRatio(e)):void 0;j6||A6.setPixelRatio(Math.min(devicePixelRatio,1.5)),j6&&document.addEventListener(`visibilitychange`,j6.reset);var M6=document.querySelector(`#scene`);M6.append(A6.domElement);var N6=new vc(0xe2ebfa,0xb9ab9a,2.12);N6.layers.enable(1),w6.add(N6);var P6=new Lc(0xffe6c8,2.18);P6.layers.enable(1),P6.position.set(-38,Math.hypot(38,21)*Math.tan(z.degToRad(34)),2),P6.target.position.set(0,0,-19),P6.castShadow=!0,P6.shadow.mapSize.setScalar(O6?512:2048),Object.assign(P6.shadow.camera,{left:-49,right:51,top:43,bottom:-41,far:137}),P6.shadow.normalBias=.06,w6.add(P6.target),w6.add(P6);var F6=[],I6=[];function L6(e,t,n,r,i=w6,a=!1){let o=new K(new Ua(e.east-e.west,n,e.south-e.north),r);return o.position.set((e.west+e.east)/2,t+n/2,(e.north+e.south)/2),o.castShadow=n>.32&&t>=0,o.receiveShadow=!0,i.add(o),a&&F6.push(o),o}var R6=new Di({visible:!1,side:2}),z6=cy(O6),B6=Vv(O6);w6.add(z6.root,dy(),B6.surface,J2(O6),_y());var V6=o4(O6);w6.add(V6.root);var H6=k2(),U6=h4(),W6=q3();w6.add(H6.root,U6.root,W6.root),F6.push(...z6.surfaces,...H6.blockers);for(let e of[Uf,Wf])L6(e,-.82,Iv+.82,R6,w6,!0);for(let e of nm){let t=rm(e,e.south)+.015,n=rm(e,e.north)+.015,r=new Yr;r.setAttribute(`position`,new G([e.west,t,e.south,e.east,t,e.south,e.west,n,e.north,e.east,n,e.north],3)),r.setIndex([0,1,3,0,3,2]),r.computeVertexNormals();let i=new K(r,e===zp||e===Z.stairs||qp.includes(e)||Qf.some(t=>t===e)||Xp.includes(e)||tm.includes(e)||rm(e,e.south)===1.2&&e.north<jf-.45?R6:e===Gf?S_:x_);i.receiveShadow=!0,w6.add(i),I6.push(i)}for(let e=0;e<6;e++){let t=(-25-Mf)/6;L6({...Z.stairs,south:-25-e*t,north:-25-(e+1)*t},0,X*(e+1)/6,Bm)}L6({...h_,south:Mf},0,X,Bm);var G6=__(),K6=y_();w6.add(G6,K6);var q6=[],J6=[...H6.cameraObstacles];function Y6(e,t,n){return new _r(new V(e.west,t,e.north),new V(e.east,t+n,e.south))}function X6(e,t,n){q6.push(Y6(e,t,n).expandByScalar(.24))}X6(h_,7,Af.ridge-7),X6({...h_,south:Mf},0,X);var Z6=g_(.55),Q6={...Z6,north:jf-.45,south:jf-.15},$6=new U;w6.add($6);for(let[e,t,n,r]of[[{...Z6,east:Z6.west+.3,south:Q6.north},X,6,w6],[{...Z6,west:Z6.east-.3,south:Q6.north},X,6,w6],[{...Z6,south:Z6.north+.25},X,6,w6],[{...Q6,east:Z.threshold.west-.3},X,6,$6],[{...Q6,west:Z.threshold.east+.3},X,6,$6],[{...Q6,west:Z.threshold.west-.3,east:Z.threshold.east+.3},X+3.5,2.5,$6]]){let i=L6(e,t,n,Bm,r,!0);O6||i.layers.enable(1),X6(e,t,n)}$6.add(v_());function eb(e,t,n,r,i=e){e.position.set(t,n,r),e.traverse(e=>{e instanceof K&&(e.castShadow=!0,e.receiveShadow=!0)}),i.traverse(e=>{e instanceof K&&F6.push(e)}),w6.add(e)}var tb=ch();_g(tb.canopy),eb(tb.model,Y,0,7.5,tb.posts);var nb=C6(tb.canopy),rb=Q.hall;J6.push(Y6({west:rb.x-1.6,east:rb.x+1.58,north:rb.z-rb.width/2,south:rb.z+rb.width/2},0,2.53));var ib=Q.gate;for(let e of[-1,1]){let t=ib.z+e*ib.postSpacing/2;J6.push(Y6({west:ib.x-.16,east:ib.x+.16,north:t-.16,south:t+.16},0,3.1))}J6.push(new _r().setFromObject(H6.offering));var ab=Q.basin;for(let e of[ab.x-.86,ab.x+.86])for(let t of[ab.z-.59,ab.z+.59])J6.push(Y6({west:e-.07,east:e+.07,north:t-.07,south:t+.07},0,2.1));J6.push(Y6({west:ab.x-.65,east:ab.x+.65,north:ab.z-.42,south:ab.z+.42},0,.88)),tb.posts.updateWorldMatrix(!0,!0);for(let e of tb.posts.children)e instanceof K&&q6.push(new _r().setFromObject(e).expandByScalar(.16));for(let e of Lp)J6.push(Y6(e,0,2.82));var{bell:ob,censer:sb}=Ff,cb=.08;L6({west:ob.x-1.24,east:Z.plazaAxis.west,north:ob.z-.61,south:ob.z+.61},0,cb,Bm).name=`PlazaBellFooting`;for(let e of[ob.x-.92,ob.x+.92])L6({west:e-.14,east:e+.14,north:ob.z-.18,south:ob.z+.18},cb,2.82,$,w6,!0);var lb=lh+cb;L6({west:ob.x-1.15,east:ob.x+1.15,north:ob.z-.2,south:ob.z+.2},lb,.3,$),eb(uh(),ob.x,lb,ob.z),L6({west:Z.plazaAxis.east,east:sb.x+.46,north:sb.z-.46,south:sb.z+.46},0,cb,Bm).name=`PlazaCenserFooting`;var ub=E_();eb(ub,sb.x,cb,sb.z);var db=ub.getObjectByName(`SmokePoint`).getWorldPosition(new V),fb=X_();w6.add(fb.root),eb(fb.ding,Pf.ding.x,0,Pf.ding.z),eb(fb.incense,Pf.incense.x,0,Pf.incense.z);var pb=fb.smoke.getWorldPosition(new V),mb=m_();w6.add(mb.group),$6.add(mb.frontLining),mb.texturesReady.then(()=>{A6.domElement.dataset.hallTextures=`ready`}).catch(e=>{let t=document.createElement(`p`);t.setAttribute(`role`,`alert`),t.textContent=`殿内贴图加载失败`,document.querySelector(`header`).append(t),console.error(e)}),F6.push(...mb.blockers);var hb=mb.blockers.length;mb.ready.then(()=>{F6.push(...mb.blockers.slice(hb)),A6.domElement.dataset.statue=`ready`}).catch(e=>{let t=document.createElement(`p`);t.setAttribute(`role`,`alert`),t.textContent=`主尊模型加载失败`,document.querySelector(`header`).append(t),console.error(e)});var gb=uy(),_b=Z3();w6.add(gb.root,_b.root);for(let e of _b.rails)J6.push(new _r().setFromObject(e));if(!O6)for(let e of[gb.root,_b.root,G6,K6])e.traverse(e=>e.layers.enable(1));F6.push(...gb.rails);for(let e of Lp)L6(e,0,2.82,R6,w6,!0);var vb=F1(`blueGray`);vb.root.rotation.y=Math.PI;var yb=new K(new hs(.25,.38,32),new Di({color:3954005,side:2}));yb.rotation.x=-Math.PI/2,yb.visible=!1,w6.add(vb.root,yb);var bb=F1(`warmGray`).root;bb.name=`FrameworkHumanScale`;var xb=new _r().setFromObject(bb,!0);bb.scale.setScalar(Pm/(xb.max.y-xb.min.y)),bb.visible=!1,w6.add(bb);var Sb=new V(Nf.x,0,Nf.z),Cb=new cl,wb=new B,Tb=document.querySelector(`#position`),Eb=document.querySelector(`#overview`),Db=document.querySelector(`#view-picker`),Ob=document.querySelector(`#view`),kb={...Nm,...Lm};Em(Ob,{...wm,...kb});var Ab=!1,jb=Cm(),Mb=jb.steps,Nb=performance.now(),Pb=``,Fb;function Ib(e,t,n=!1){let r=jb.start(Sb,e,n);return r?(Fb=t,yb.position.set(r.x,im(r)+.05,r.z),!0):!1}var Lb=Av(M6),Rb=F3(r8,Lb);w6.add(Rb.rack,d2());var zb=k3(H6,Ib,Rb.offerEma,Lb),Bb=Dv(w6,db,pb,Ib,Lb,O6),Vb=D6?jv(k6,M6):void 0,Hb=Wy(w6,Bb.mayWalk,Ib,Lb),Ub=s2(w6,Lb),Wb=X3(w6,O6,[U6,H6.nightLanterns,W6,Hb.nightLanterns,Ub.nightLanterns]),Gb=document.querySelector(`#garden-daylight`),Kb=K3(Gb,{scene:w6,fog:T6,skyDome:E6,hemisphere:N6,directional:P6,water:B6,accents:Wb,refreshShadow:()=>{A6.shadowMap.needsUpdate=!0}});F6.push(...Hb.blockers,...Ub.blockers);function qb(){Hb.clearSelection(),Ub.clearSelection()}var Jb=$3(A6.domElement,o8),Yb=S6(q6,J6),Xb=t6();Ob.addEventListener(`change`,()=>{Jb.reset(),qb()});var Zb=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`]),Qb=new Set;addEventListener(`keydown`,e=>{e.target?.closest(`input, textarea, select, dialog, [contenteditable]`)||e.ctrlKey||e.metaKey||e.altKey||(Zb.has(e.code)?(e.preventDefault(),e.repeat||(Qb.add(e.code),Bb.mayWalk()&&(jb.cancel(),Fb=void 0))):e.code===`KeyE`&&!e.repeat&&(e.preventDefault(),Qb.clear(),Lb.triggerNearest()))}),addEventListener(`keyup`,e=>Qb.delete(e.code)),addEventListener(`blur`,()=>Qb.clear()),document.addEventListener(`visibilitychange`,()=>Qb.clear());var $b=new V,e8=0,t8=new V;function n8(e){qb(),Ab=e,Yb.leave(),Jb.reset(),e&&(e8=0,Bb.clearTossView()),Db.hidden=!e,Eb.title=e?`切换到实走`:`切换到总览`,Eb.setAttribute(`aria-pressed`,String(e))}function r8(){return Bb.mayWalk()?(Qb.clear(),jb.cancel(),Fb=void 0,Bb.cancelApproach(),Bb.clearTossView(),Sb.set(Nf.x,0,Nf.z),vb.root.rotation.y=Math.PI,n8(!1),e8=A3,!0):!1}Eb.addEventListener(`click`,()=>{Ab||(Ob.value=`garden`),n8(!Ab)});var i8=new ri(new V(0,1,0),0),a8=new V;function o8(e,t){if(!Bb.mayWalk())return;let n=A6.domElement.getBoundingClientRect();wb.set((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),Cb.setFromCamera(wb,k6);let r=Cb.intersectObjects([...I6,...Rb.pickTargets.keys(),...F6.filter(e=>e.visible&&e.parent?.visible)])[0];if(r){if(Rb.pick(r.object)||zb.pick(r.object))return;if(Hb.pick(r.object)){Ub.clearSelection();return}if(Ub.pick(r.object)){Hb.clearSelection();return}}let i=r&&I6.includes(r.object)?void 0:Cb.ray.intersectPlane(i8,a8),a=r&&!i&&I6.includes(r.object)?r.point:i?gm(i):void 0;a&&Ib(a,void 0,!0)&&(qb(),Bb.cancelApproach())}function s8(){let e=M6.clientWidth,t=M6.clientHeight;A6.setSize(e,t,!1),k6.aspect=e/Math.max(1,t),k6.updateProjectionMatrix()}new ResizeObserver(s8).observe(M6),s8(),A6.shadowMap.needsUpdate=!0,A6.domElement.addEventListener(`webglcontextrestored`,()=>{A6.shadowMap.needsUpdate=!0});var c8=new V,l8=new V,u8=!1,d8=!0;A6.setAnimationLoop(e=>{let t=Math.min((e-Nb)/1e3,.2),n=t*5;Nb=e;let i=Number(Qb.has(`KeyW`))-Number(Qb.has(`KeyS`)),a=Number(Qb.has(`KeyD`))-Number(Qb.has(`KeyA`)),o=!1;if((i||a)&&n>0&&Bb.mayWalk()){qb(),jb.cancel(),Fb=void 0,Bb.cancelApproach(),k6.getWorldDirection($b),$b.y=0,$b.normalize();let e=n/Math.hypot(i,a),t=Sb.x,r=Sb.z;lm(Sb,($b.x*i-$b.z*a)*e,($b.z*i+$b.x*a)*e),o=Sb.x!==t||Sb.z!==r,o&&(vb.root.rotation.y=Math.atan2(Sb.x-t,Sb.z-r))}Mb.length&&(vb.root.rotation.y=jb.advance(Sb,t,e,vb.root.rotation.y));let s=im(Sb);if(vb.root.position.set(Sb.x,s,Sb.z),jb.failed()&&(Fb=void 0,Bb.cancelApproach(),jb.cancel()),!Mb.length&&Fb){let e=Fb;Fb=void 0,e()}yb.visible=Mb.length>0;let c=Bb.useTossView();c&&Ab&&n8(!1);let l=wm[Ob.value],u=Ab?kb[Ob.value]:void 0,d=!Ab&&!c,f=D6&&k6.aspect<1?54:46;if(k6.up.set(0,+!u?.northUp,u?.northUp?-1:0),bb.visible=!!u,u){let[e,t]=u.scaleAt;bb.position.set(e,im({x:e,z:t})-xb.min.y*bb.scale.y,t)}if(d){let e=Jb.angles();e.yaw+=e8,Yb.frame(k6,vb.root.position,e,t,f)}else{Yb.leave();let e=u?.fov??f;if(k6.fov!==e&&(k6.fov=e,k6.updateProjectionMatrix()),c){c8.set(Y,1.96,-34.22);let t=k6.aspect*Math.tan(z.degToRad(e/2));l8.set(2.65,1.83,1.85).multiplyScalar(Math.max(1,.49/t))}else u?(c8.fromArray(u.target),l8.fromArray(u.eye).sub(c8)):(c8.fromArray(l.target),l8.fromArray(l.offset).multiplyScalar(l.interior?1:Math.max(1,1.14/k6.aspect)),l.fixedEyeHeight&&(l8.y=l.offset[1]),Jb.rotate(l8));k6.position.copy(c8).add(l8),nb(k6.position),k6.lookAt(c8)}k6.updateMatrixWorld(),Rb.update(Sb,d,k6.getWorldDirection(t8));let h=om(Sb);h!==Pb&&(Tb.textContent=h,Pb=h);let g=Hb.update(e,Sb,Ab&&Ob.value.startsWith(`memorial`));Ub.update(Sb,Ab&&Ob.value.startsWith(`pet`));let _=Bb.update(e,Sb),v=Mb.length>0||o,y=zb.update(e,Sb,v,d),b=y?.facing??g?.facing??_.facing;Vb?.frame(Bb.isExpanded()&&!c&&!u&&vb.root.visible,vb.root.position),Lb.frame(k6,d&&!zb.isAnimating()),Xb(Ab&&Ob.value===`garden`,k6,vb.root.position),!Mb.length&&b&&(vb.root.rotation.y=Math.atan2(b.x-Sb.x,b.z-Sb.z));let x=v||y||_.incense?0:g?.paperReach??_.paperReach;vb.pose(e,v,y?.palms??_.palms,y?.bow??_.bow,y?.spread,_.incense,x),document.hidden||j6?.frame(e);let S=k6.position.y>40;T6.near=S?480:99,T6.far=S?560:190,Tv(Sb,e),Kb(e),V6.update(e,k6.position,Gb.dataset.phase===`day`),H6.sway(e*.001),U6.sway(e*.001),Rb.sway(e*.001),B6.update(e*.001),A6.render(w6,k6),d8&&(d8=!1,m(r)),!u8&&Math.hypot(Sb.x-Nf.x,Sb.z-Nf.z)>.35&&(u8=!0,p(`normal`))});