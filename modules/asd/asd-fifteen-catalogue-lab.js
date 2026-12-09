/* ASD 十五項結構化練習：固定八題、清楚線索、可重試；不追蹤眼神或生物資料。 */
(function () {
  'use strict';
  const rotate = (items, index) => items.slice(index % items.length).concat(items.slice(0, index % items.length));
  const shuffle = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const sceneBanks = {
    faceMatch: ['收到好消息', '玩具不見了', '輪到自己分享', '禮物突然出現', '聽到陌生聲音', '安靜坐窗邊', '作品未如預期', '完成挑戰'],
    gazeClue: ['頭部轉向紅色物品', '面向閱讀材料', '視線落在水樽', '望向門邊雨具', '身體轉向入口', '看著地上小狗', '抬頭望時間提示', '面向牆上作品'],
    emotionZone: ['身體放鬆且安靜', '手心出汗聲音快', '拳頭握緊', '眼皮重想休息', '專心完成小步', '期待活動開始', '想起失敗經驗', '知道下一步'],
    voiceVolume: ['圖書館有人閱讀', '戶外需要互相聽見', '突然聲音太多', '走到安靜角落', '不方便說話', '聽不清最後一句', '耳朵很敏感', '需要暫停'],
    storyOrder: ['準備加入小組', '遇到熟悉的人', '大家正在排隊', '想借物品', '對方作出回應', '對方願意幫忙', '活動快結束', '準備離開'],
    wholePicture: ['綠地、長椅和玩耍的人', '黑板、課本和學生', '站牌、車輛和等候的人', '煮食工具和食材', '蛋糕、禮物和人群', '書架、座位和翻書的人', '雨具、濕地和出門的人', '球具、場地和運動的人'],
    changeCard: ['戶外活動遇上大雨', '活動次序重新安排', '房間暫時不能使用', '由一個活動轉換', '物品暫時找不到', '時間表出現新符號', '不清楚應找誰', '需要轉換時間'],
    turnTaking: ['同伴使用共同物品', '顯示下一位提示', '前一位仍在完成', '等候三秒', '準備接手步驟', '交物品給下一位', '隊伍前移一格', '輪流分享想法'],
    spaceShield: ['對方走得太近', '想碰物品前', '走廊遇到熟人', '身邊空間太窄', '需要說出不舒服', '對方伸手靠近', '未能處理界線', '等對方回答'],
    toneClue: ['柔和表情和語氣', '說話速度加快', '聲音較大眉頭皺起', '分享好消息', '語速平穩', '說話者不安', '收到幫助後', '需要較多距離'],
    sensoryFilter: ['環境很多聲音', '燈光太亮', '桌面物品太多', '身體疲累', '需要喝水', '座位人流多', '旁邊聲音分心', '想離開刺激'],
    bodyModel: ['角色舉手', '角色打招呼', '聽到指示', '原地等待', '示意桌上物品', '坐下聆聽', '面向說話者', '身體表示注意'],
    switchLight: ['出現紅色提示', '出現綠色提示', '換上規則卡', '新舊規則不同', '按形狀', '按顏色', '不清楚規則', '慢慢轉換'],
    calmTools: ['心跳加快', '事情太多', '口渴發熱', '需要安心物', '聲音難放鬆', '想看流程', '需要成人支持', '需要不被催促'],
    buildTogether: ['同伴放第一塊', '輪到自己接續', '開始前通知大家', '不知同伴需要甚麼', '材料共同使用', '同伴說明下一步', '有人完成小步', '一起觀看作品'],
    falseBelief: ['小明把鉛筆盒放在左邊抽屜後離開', '小華只看見桌面上的紅色文件夾', '小明離開後，小華把鉛筆盒移到書包旁邊', '小明回來前，老師問他最後看見鉛筆盒在哪裏', '小明回到課室，先望向自己記得的位置', '小華知道物品移動，但小明沒有看見', '兩位同學各自只知道一部分資料', '先比較角色的視線、記憶和物品現在的位置'],
    hiddenMeaning: ['同學扭不開水樽，望着你慢慢說「可唔可以幫我？」', '小息時同學笑着講一個誇張的校園笑話', '同學知道自己未入選，低頭細聲說「都好嘅」', '小組聲音太多，同學指着休息卡並摀住耳朵', '同學收到參觀活動通知，笑着把通告遞給你', '同學答錯後面紅低頭，說「唔好意思」', '同學舉手望着你，準備說一件困難的事', '活動完結後同學收拾物品，揮手說「下次見」'],
    conflictRx: ['小息時兩人同時伸手拿同一盒彩筆', '兩人開始搶着說自己的理由', '已經輪流說話，但仍然不能同意做法', '第一個輪流方法令其中一人仍然不舒服', '你想讓同學知道自己也有感受', '同學先說出一小句自己的想法', '大家想減少下一次爭同一件物品', '聲音越來越大，身體也開始繃緊'],
    topicRelay: ['同學分享自己喜歡港鐵模型', '同學提到他參加過足球活動，你也有相關經驗', '同學說明天要上台而感到緊張', '同學說「我午餐時看見……」但還未講完', '你想用一句短句接着同學的興趣話題', '小組正在討論學校攤位的安排', '你不肯定同學剛才說的是時間還是地點', '大家談完功課，你想轉到週末活動'],
    humorClue: ['老師說「功課多到成座山咁」，桌上其實只有一疊工作紙', '同學指住芒果說「今日好芒，因為功課好忙」', '同學說自己等了「一萬年」，其實只等了五分鐘', '大家以為落雨不能做活動，最後改到禮堂玩遊戲', '老師說帶兩本簿，小明以為一定要帶兩本全新的簿', '同學說「我要去銀行」，有人以為提款，原來他要去交學費', '打開以為是玩具的禮物盒，裏面原來是一張活動通知', '想講笑話前，先避開別人的外貌、能力和私隱'],
    emotionForecast: ['戶外旅行因為大雨取消，同學已經準備好背包', '同學收到校隊入選通知，立即笑着向朋友揮手', '新同學第一次走進陌生課室，緊握着時間表', '朋友坐在小息角落，低頭而且沒有加入遊戲', '朋友說「我想靜一陣，未準備好講」', '朋友輕聲問「你可以坐近我一陣嗎？」', '朋友說「我已經練習，但仍然做不到」', '網上收到令人不安的訊息，不知道應否回覆'],
    intentGaze: ['同學望着水樽並伸手，但水樽在桌子另一邊', '放學鐘還未響，同學反覆望向課室時鐘', '課室聲音變大，同學背着袋並幾次望向出口', '同學舉手並望向老師，手上拿着問題卡', '同學望向空出的座位，再看看自己的書包', '同學翻開圖書，手指沿着一行文字移動', '同學走近安靜角落，慢慢放低肩膀', '同學望向正在玩的桌遊，手上拿着一張遊戲卡'],
    ruleGear: ['老師示範紅色放左、藍色放右，現在仍按顏色分類', '規則卡轉為比較物品的大和小', '規則卡轉為比較圓形和三角形', '開始前桌上放着一張新的規則卡', '發現上一輪規則不適用，手停在半空', '環境太嘈，未聽清老師的新規則', '手上仍拿着上一輪按顏色分類的物品', '老師示範一次新規則後輪到你'],
    viewpoint: ['小明坐在桌左邊，對面桌上放着一個球', '小華站在窗戶旁，窗邊有一本書', '阿明站在門口附近，另一件物品在房間較遠處', '小美站在椅子右邊，左邊有一把椅子', '小明站在畫作左邊，右側牆上掛着一幅畫', '小華站在地上盒子旁，盒子就在腳邊', '桌面遮住後方的書包，只露出一小角', '角色面向前方的燈，燈下放着一張提示卡'],
    socialScript: ['第一次參加校內興趣小組，手上有活動通告', '在新課室遇到一位想認識的新同學', '小組活動人多聲音大，想預先知道休息位置', '要到陌生場地參加半日活動，想帶一件熟悉小物', '工作坊時間較長，想知道還有多久才轉下一環節', '活動中途感到累，想有禮貌地先離開', '第一次使用新器材，不肯定應該怎樣開始', '老師交來一份步驟較多的課堂任務'],
    sensoryAlert: ['午會開始後，禮堂聲音逐漸變大並令耳朵不舒服', '投影機畫面太亮，眼睛開始瞇起來', '完成幾項課堂工作後，身體變得很疲累', '身體開始繃緊，想讓同工知道需要休息', '體育課後喉嚨乾，水樽就在袋內', '需要離開嘈雜活動室，想先知道安全出口', '已試過幾個方法仍然不舒服，不知道下一步', '說話很困難，想用圖卡表達感官需要'],
    teamClue: ['尋寶活動中，你在圖書館門口看到一張紅色線索卡', '同伴手上有地圖另一半，你想知道上面畫了甚麼', '你們找到兩張看似不同的線索卡，答案未必一樣', '四人小組要輪流報告各自找到的資料', '方向很難用文字說清楚，但桌上有圖卡', '同伴正在說明下一個尋寶步驟', '大家把線索放在一起，對照任務目標海報', '小組完成任務並一起看到答案'],
    toneContext: ['同伴幫你拾起跌下的文具，你微笑並用柔和聲音說「多謝」', '同學後退一步，低聲說「我想自己靜一陣」', '火警演習集合鐘響，老師用較快速度說「請快啲到集合點」', '圖書館內大家坐下，用平穩而較慢的聲音閱讀', '老師解釋新步驟後，你皺眉、停一停並望向指示卡', '朋友低下頭，用細聲說「我今日有啲唔開心」', '同學微笑說「而家未方便借俾你，多謝你問」', '老師的指示聽不清楚，你皺眉並說「我未聽明」'],
    brake: ['桌上遊戲亮起紅色停止牌，手正準備按按鈕', '電子遊戲畫面顯示「請等候」，下一步尚未出現', '排隊時身體開始繃緊，手很想立即伸出去', '老師說要等三秒才可以拿下一張卡', '同伴尚未完成，自己的手已靠近操作按鈕', '活動卡被翻到下一頁，但你不清楚第一步', '第一次接觸新的科學材料，還未知道是否可以觸摸', '終於輪到自己，但任務需要慢慢完成'],
    praise: ['同伴完成一個困難小步', '同伴提出一個新想法', '同伴主動幫忙', '同伴仔細完成工作', '同伴持續練習', '同伴完成清楚的作品', '同伴耐心等候自己', '同伴在等待中保持耐心'],
    hiddenRules: ['輔導室門關上，想進去找老師', '同學手機上顯示私人訊息', '小食部前面已經有人排隊', '社團群組剛發出活動通知和群組規則', '圖書館小組桌上有人正在閱讀', '攝影社正在進行小組活動，你想參加', '同學表示今天不想借出耳機', '美術社活動結束，桌上仍有共用材料'],
    peerPressure: ['同學邀請你在課室惡作劇並破壞公物', '朋友叫你一起走進未開放的施工範圍', '群組有人要求你轉發同學的私人照片', '同學叫你參加令你不舒服的整蠱遊戲', '朋友約你翹掉原定活動，你想提出安全選擇', '考試前同學要求你一起交換答案', '網上有人以不回覆就取笑你來施壓', '你看見朋友被迫參加不安全挑戰，不知道怎樣幫忙'],
    roomRead: ['小組討論時兩位同學正在說話，另一位舉手等候', '自修室小組討論越來越大聲，旁邊同學開始掩耳', '群組訊息中有人被玩笑弄得沉默和低頭', '午膳時同學坐在一旁，望着人群但沒有加入', '網上小組有人提出問題，幾位同學仍未回覆', '小組對活動做法有不同意見，但大家仍在聆聽', '群組對球賽的討論開始互相指責，氣氛變得緊張', '小息時爭論聲持續變大，你感到身體很繃緊'],
    bullyRadar: ['同學連續幾日取笑另一位同學的外貌，對方開始不想返學', '網上群組不停出現針對同一位同學的留言', '同學已經說「我不喜歡」，但旁人仍繼續取笑', '走廊上幾位同學圍着一人，令他無法離開', '你看見同學被取笑，想在安全情況下給他支持', '群組有人貼出傷人的改圖，叫大家一起轉發', '匿名帳戶不斷傳來令人不安的訊息', '網上出現可能威脅同學安全的內容'],
    multiTalk: ['小組報告前，老師正在向全組說明下一步', '三位同學同時討論校內活動的時間和地點', '朋友正在分享一件令他緊張的事情，句子還未說完', '網上會議的聲音斷斷續續，部分指示聽不清楚', '小組決定分工時，大家輪流提出一個想法', '兩位同學對活動做法有分歧，對話開始變快', '群組訊息快速向上捲動，畫面上有一張主題卡', '討論聲令你開始疲累，但你仍想稍後參與'],
    empathy: ['同學剛完成匯報但表現未如預期，低頭收拾講稿', '朋友在上台前握緊時間表，說自己很緊張', '同學說和朋友鬧不開心，停下來似乎想繼續講', '午膳時朋友趴在桌上，說今天想安靜一會', '同學未被選入校隊，坐在場邊說自己很失望', '朋友連續被網上留言取笑，已經不敢自己處理', '同學把一件困難的家事告訴你，然後看着你等待回應', '朋友在輔導室門外等候，表示想有人陪一陣'],
    planB: ['原定的校隊練習因大雨取消，大家仍想在日後參加', '電腦室臨時維修，原本的資訊課活動不能進行', '戶外體育活動遇上酷熱天氣，需要改變場地', '小組約好的討論室突然被安排作其他用途', '前往社區中心的港鐵路線發生延誤，集合時間將受影響', '美術活動忘記帶一件材料，需要在開始前準備替代品', '小組任務卡住，大家不知道下一步應該怎樣做', '行程突然改變令你很緊張，身體需要先慢下來'],
    relationshipMap: ['回家後感到學校生活有壓力，想和家人說明自己的需要', '小組做校內專題時，需要和同學討論活動安排', '在港鐵站找不到集合地點，想向穿着制服的職員求助', '網上遊戲的陌生玩家要求你的全名和住址', '熟悉的朋友想給你一個擁抱，但你未確定自己是否舒服', '巴士站人很多，有人不斷走近你而令你不舒服', '同學追問你不想公開的家庭事情', '不熟悉的網上成人說可以幫你處理困難，你不知道是否可信'],
    implicature: ['同學看着卡住的功課和你說「你得閒可唔可以睇下？」', '談話完結時同學望向時鐘並開始收拾書包', '你向老師提問時，老師正在協助另一位同學並說「等我一陣」', '圖書館內同學指向耳朵和安靜標誌，然後望向周圍聲音', '長時間活動後朋友放低肩膀，說「我想坐一陣先」', '同學把自己的物品移近身邊並說「我想自己處理」', '老師說明集合安排，但你未能分清時間和地點', '小組嘗試一個方法不成功，有人說「不如換個方法？」'],
  };
  const promptBanks = {
    falseBelief: [
      '小明回來後，較可能先到哪裏找鉛筆盒？',
      '小華只看見桌面上的資料，回答時應先依靠哪一項線索？',
      '小明沒有看見鉛筆盒移動，他可能不知道哪一件事？',
      '老師想幫小明回想，可以先問哪一個時間點？',
      '小明按自己的記憶找東西，這表示他正在跟隨哪一種線索？',
      '小華知道物品已移動，但小明不知道，兩人的資料有甚麼不同？',
      '兩人答案不同時，可以怎樣避免以為對方故意說錯？',
      '不肯定角色會怎樣想時，最尊重的下一步是甚麼？'
    ],
    hiddenMeaning: [
      '同學慢慢問「可唔可以幫我？」時，較接近哪一個意思？',
      '同學笑着講誇張笑話時，較可能是在做甚麼？',
      '同學說「都好嘅」但低頭細聲說話，可能感到甚麼？',
      '同學指休息卡又摀耳朵，可能想表達甚麼需要？',
      '同學笑着遞上活動通告，較可能想分享甚麼？',
      '同學答錯後面紅並說「唔好意思」，可能覺得怎樣？',
      '同學舉手望着你，可能希望你先怎樣做？',
      '同學收拾物品並說「下次見」，較可能想怎樣？'
    ],
    hiddenRules: [
      '門關上時，想進輔導室前可以先怎樣做？',
      '看見同學手機上的私人訊息時，應該怎樣處理？',
      '小食部前面已有人排隊，自己應該先怎樣做？',
      '加入社團群組後，發言前可以先看甚麼？',
      '圖書館有人安靜閱讀時，可以怎樣減少打擾？',
      '想加入攝影社活動時，可以先怎樣表示尊重？',
      '同學說今天不想借耳機時，可以怎樣回應？',
      '美術社完結後，共用材料應該怎樣處理？'
    ],
    peerPressure: [
      '同學要求你破壞公物時，可以怎樣清楚拒絕？',
      '朋友叫你進入未開放範圍時，可以怎樣先保護自己？',
      '有人要求轉發私人照片時，可以找誰一起處理？',
      '被邀請參加不舒服的整蠱遊戲時，可以怎樣說明自己的感受？',
      '不想翹掉原定活動時，可以提出哪一個安全選擇？',
      '同學要求交換考試答案時，可以怎樣表示不參與？',
      '網上有人用取笑來施壓時，可以怎樣找家人支援？',
      '看見朋友被迫參加不安全挑戰時，可以怎樣尋求即時幫助？'
    ],
    roomRead: [
      '小組討論時有人仍未講完，這時可以先怎樣做？',
      '自修室聲音太大而影響別人，可以怎樣調節？',
      '發現玩笑令同學不舒服時，可以怎樣回應？',
      '同學沒有加入午膳談話時，可以怎樣溫和地關心？',
      '小組有人未回覆訊息時，可以怎樣尊重對方節奏？',
      '大家意見不同但仍在聆聽時，可以怎樣保持互動？',
      '網上討論開始互相指責時，可以怎樣降低衝突？',
      '爭論聲令自己很繃緊時，可以怎樣先照顧自己？'
    ],
    bullyRadar: [
      '同學被連續取笑而感到害怕時，可以先找誰支援？',
      '網上群組重複出現針對性留言時，可以先怎樣保留資料？',
      '對方已經表示不喜歡但取笑仍然繼續，可以怎樣表明界線？',
      '走廊有人被圍着而不能離開時，可以怎樣先保護自己？',
      '看見同學被取笑時，可以怎樣在安全情況下支持他？',
      '收到傷人改圖並被要求轉發時，可以怎樣處理？',
      '匿名帳戶不斷傳來令人不安的訊息時，可以先怎樣阻止接觸？',
      '看見可能威脅安全的網上內容時，應該怎樣處理？'
    ],
    multiTalk: [
      '老師正在說明下一步時，可以先把注意放在哪裏？',
      '同學同時談時間和地點時，可以記住哪一種線索？',
      '朋友仍未說完自己的感受時，可以先怎樣做？',
      '網上會議的指示聽不清楚時，可以怎樣取得清楚資料？',
      '小組輪流提出想法時，可以用哪一種短回應加入？',
      '兩位同學說話很快而且有分歧時，可以先聽多久？',
      '網上訊息很快而主題卡在畫面上時，可以先看哪一項？',
      '感到疲累但稍後想參與時，可以怎樣安排自己？'
    ],
    empathy: [
      '同學覺得匯報不順利時，可以怎樣先回應他的感受？',
      '朋友上台前很緊張時，可以怎樣讓他知道你在身邊？',
      '同學仍然想分享鬧不開心的事時，可以先怎樣邀請他？',
      '朋友表示想安靜一會時，可以怎樣尊重他的需要？',
      '同學未被選入校隊而失望時，可以怎樣表示你明白？',
      '朋友持續受到網上取笑而難以處理時，可以找誰一起幫忙？',
      '同學分享困難的家事後，可以怎樣回應並尊重他的信任？',
      '朋友在輔導室門外等待時，可以怎樣陪伴而不催促？'
    ],
    planB: [
      '校隊練習因大雨取消時，可以先怎樣保留之後參加的安排？',
      '電腦室不能使用時，可以選擇哪一個備用做法？',
      '天氣太熱而不適合戶外活動時，可以先找哪一個地方？',
      '討論室不能使用時，可以先讓小組知道甚麼？',
      '港鐵路線延誤而趕不到集合時間時，可以怎樣處理？',
      '忘記帶活動材料時，可以先準備哪一種替代方法？',
      '小組任務卡住而不知下一步時，可以找誰一起想？',
      '行程突然改變令自己很緊張時，可以先怎樣照顧自己？'
    ],
    relationshipMap: [
      '感到學校生活有壓力時，可以和家人談甚麼？',
      '小組做專題時，可以和同學分享哪一類資料？',
      '在車站找不到集合地點時，可以向誰求助？',
      '網上陌生人要求全名和住址時，可以怎樣保護私隱？',
      '朋友想擁抱你之前，可以先做甚麼？',
      '人多而有人走得太近時，可以怎樣保護自己的空間？',
      '不想公開家庭事情時，可以怎樣表達界線？',
      '不熟悉的網上成人提出幫忙時，可以先找誰核對？'
    ],
    implicature: [
      '同學說有空可否看看功課，較可能是想得到甚麼？',
      '同學望時鐘並收拾書包，較可能想怎樣？',
      '老師說等一陣時，你可以先理解為甚麼？',
      '同學指向耳朵和安靜標誌，可能覺得環境怎樣？',
      '朋友說想坐一陣，可能需要甚麼安排？',
      '同學把物品移近並說想自己處理，可能希望得到甚麼？',
      '未能分清集合資料時，可以先怎樣處理？',
      '小組方法不成功而提出轉換時，可以怎樣回應？'
    ],
    conflictRx: [
      '兩人同時想用同一盒彩筆，開始前可以先怎樣保護大家的安全？',
      '兩人搶着說理由時，可以怎樣讓對話重新有次序？',
      '輪流說過仍未能同意時，可以找誰一起協助？',
      '第一個方法令一人仍然不舒服，可以提出甚麼？',
      '想讓同學知道你的感受，可以用哪一種說法？',
      '同學只說了一小句時，可以先怎樣回應？',
      '想減少下次再爭同一件物品，可以和同學一起做甚麼？',
      '聲音和身體反應都升高時，較安全的下一步是甚麼？'
    ],
    topicRelay: [
      '同學分享港鐵模型時，可以問哪一條相關問題？',
      '你也參加過足球活動，可以怎樣分享而不搶走話題？',
      '同學說明天上台令他緊張，可以怎樣回應他的感受？',
      '同學的句子還未完成時，最先應該怎樣做？',
      '想用一句短句接續同一個興趣話題，可以怎樣開始？',
      '討論學校攤位時，可以怎樣確認大家仍在談同一主題？',
      '不肯定同學說的是時間還是地點，可以怎樣問清楚？',
      '想由功課轉到週末活動，可以怎樣有禮貌地轉換？'
    ],
    humorClue: [
      '「成座山咁」和桌上的工作紙不完全一樣，這種說法有甚麼特點？',
      '「芒」和「忙」讀音相近，這個笑點用了哪一種線索？',
      '等五分鐘卻說等了一萬年，這是把事情怎樣說？',
      '原本以為活動取消，最後在禮堂照樣進行，笑點來自甚麼？',
      '小明把「兩本簿」理解成「兩本全新簿」，這較像哪一種情況？',
      '「銀行」在這裏有不同理解，這個笑點用了甚麼？',
      '禮物盒打開後不是玩具，笑點來自哪一個結果？',
      '想講一個安全玩笑前，最重要先留意甚麼？'
    ],
    emotionForecast: [
      '戶外旅行取消而同學已準備好背包，他可能較接近哪種感受？',
      '同學收到入選通知並笑着揮手，他可能較接近哪種感受？',
      '新同學緊握時間表走入陌生課室，他可能較需要甚麼？',
      '看見朋友低頭獨坐而沒有加入遊戲，可以先怎樣做？',
      '朋友說未準備好講，較尊重的支持方法是甚麼？',
      '朋友請你坐近一陣，可以怎樣回應他的需要？',
      '朋友覺得自己已努力但仍做不到，可以怎樣表示理解？',
      '收到令人不安的網上訊息而不知怎樣處理，可以找誰幫忙？'
    ],
    intentGaze: [
      '望着水樽並伸手，最可能想做甚麼？',
      '反覆望向課室時鐘，最可能想留意哪一項資料？',
      '背着袋又望向出口，可能想往哪裏走？',
      '舉手、望向老師並拿着問題卡，最可能想做甚麼？',
      '望向空座位再看看書包，可能正在找哪一個位置？',
      '手指沿着書本文字移動，最可能想做甚麼？',
      '走到安靜角落並放低肩膀，可能想得到哪一種空間？',
      '望向桌遊並拿着遊戲卡，可能想怎樣參與？'
    ],
    ruleGear: [
      '紅色放左、藍色放右，現在這一輪應該按哪一項線索？',
      '規則卡要求比較大和小，現在應該跟哪一項規則？',
      '規則卡要求比較圓形和三角形，現在應該看哪一項？',
      '開始分類前，最適合先看哪一項資料？',
      '發現舊規則不適用時，可以先做哪一個動作？',
      '未聽清老師的新規則時，可以怎樣取得幫助？',
      '仍然拿着上一輪的物品時，可以怎樣準備轉換？',
      '看過老師示範後，輪到自己時可以怎樣做？'
    ],
    viewpoint: [
      '小明坐在桌左邊，對面桌上放着甚麼物品最接近他的視線？',
      '小華站在窗戶旁，哪一件物品就在他附近的視野？',
      '阿明距離門口最近，哪一個位置對他來說較近？',
      '小美站在椅子左邊，應先在自己的哪一邊找椅子？',
      '小明站在畫作右邊，哪一件物品在他的右側？',
      '小華站在盒子旁，哪一件物品就在他的近處？',
      '桌面遮住書包，只露出一角，哪一件物品可能在桌後？',
      '角色面向前方的燈，哪一件物品在燈的前方或附近？'
    ],
    socialScript: [
      '第一次參加興趣小組，可以先看通告上的哪一項資料？',
      '想和新同學打招呼，可以先準備哪一句短句？',
      '擔心聲音太多時，可以先找好哪一個位置？',
      '帶熟悉的小物到陌生場地，可以怎樣幫助自己？',
      '想知道工作坊還有多久，可以先問哪一項資料？',
      '感到累而想離開一會，可以先準備哪一句說話？',
      '不肯定新器材怎樣用，可以先找誰支援？',
      '任務步驟太多時，可以怎樣把它拆成較小部分？'
    ],
    sensoryAlert: [
      '禮堂聲音令耳朵不舒服時，可以先用哪一件工具？',
      '投影機太亮而眼睛瞇起來時，可以先怎樣調節？',
      '身體開始疲累時，可以先到哪一個較安靜的位置？',
      '身體繃緊而想休息時，可以怎樣讓同工知道？',
      '體育課後喉嚨乾，可以先照顧哪一個身體需要？',
      '需要離開嘈雜活動室時，可以先看哪一項資料？',
      '已試過方法仍然不舒服時，可以向誰求助？',
      '說話很困難時，可以使用哪一項工具表達需要？'
    ],
    teamClue: [
      '你只看到紅色線索卡時，可以先怎樣讓隊友知道？',
      '想知道地圖另一半的內容，可以怎樣問同伴？',
      '兩張線索卡看似不同，可以怎樣先確認資料？',
      '四人都要分享資料時，可以怎樣安排次序？',
      '方向很難用文字說明時，可以用甚麼幫助表達？',
      '同伴說明下一步時，可以先怎樣回應才不會漏聽？',
      '想把線索和任務要求比較，可以一起看甚麼？',
      '小組完成任務後，可以怎樣回應一起合作的同伴？'
    ],
    toneContext: [
      '同伴幫忙後微笑並柔和地說「多謝」，這較符合哪種回應？',
      '同學後退並說想靜一陣，這較可能表示甚麼需要？',
      '集合鐘響而老師加快語速，這時語氣較可能表示甚麼？',
      '圖書館內用平穩慢速說話，這較接近哪一種狀態？',
      '聽完步驟後皺眉、停一停並望指示卡，可能需要怎樣回應？',
      '朋友低聲說自己不開心，可能希望得到哪一種回應？',
      '同學說未方便借物品但仍然有禮貌，這是甚麼回應？',
      '聽不清老師指示時，可以請對方怎樣做？'
    ],
    brake: [
      '看到紅色停止牌而手正要按下時，第一個安全動作是甚麼？',
      '畫面顯示「請等候」時，可以怎樣跟隨提示？',
      '排隊時身體繃緊，可以用甚麼方法先放慢？',
      '要等三秒才拿卡時，可以怎樣幫助自己等待？',
      '同伴未完成而手已靠近按鈕，可以怎樣做？',
      '不清楚活動卡的第一步時，可以先看甚麼？',
      '接觸新科學材料前，可以先怎樣確認安全？',
      '輪到自己但任務要慢慢做，可以怎樣保持安全速度？'
    ],
    praise: [
      '同伴完成一個困難小步，可以怎樣具體回應？',
      '同伴提出新想法時，可以怎樣表示欣賞？',
      '同伴主動幫忙後，可以怎樣表達謝意？',
      '同伴仔細完成工作，可以怎樣指出他的努力？',
      '同伴持續練習後，可以怎樣給予具體回饋？',
      '同伴完成清楚的作品，可以怎樣描述你看到的地方？',
      '同伴耐心等候自己，可以怎樣回應？',
      '同伴在等待中保持耐心，可以怎樣表示欣賞？'
    ]
  };
  const makeActivity = (id, icon, title, focus, description, answers, alternatives, hintLead = '先看目前場景') => ({
    id, icon, title, focus, description,
    rounds: answers.map((answer, index) => ({
      scene: `${icon} 情境 ${index + 1}：${sceneBanks[id]?.[index] || '先觀察人物、環境和正在發生的事。'}`,
      prompt: promptBanks[id]?.[index] || `${description}。哪一項最符合現在的情境？`,
      answer,
      choices: rotate([answer, ...rotate(alternatives, index).slice(0, 3)], index % 4),
      hint: `${hintLead}；先比較四張回應卡的意思，再選最安全、最尊重或最適合的一張。`
    }))
  });
  const prepareActivity = (activity) => ({
    ...activity,
    rounds: shuffle(activity.rounds.map((round) => ({ ...round, choices: shuffle(round.choices) })))
  });
  const lower = [
    makeActivity('faceMatch','🙂','微表情對對碰','表情線索','看表情圖示和短詞，找出最接近的感受',['😀 開心','😢 傷心','😠 生氣','😮 驚訝','😟 擔心','😌 平靜','😞 失望','🤩 興奮'],['🙈 不用看表情','🎭 一定是假裝','❓ 隨便猜'],'先看眼睛、眉毛和嘴巴；圖示只是線索，也可以按朗讀'),
    makeActivity('gazeClue','👀','眼神線索尋寶','共同注意','看角色頭部、方向箭頭和物品圖示，找出角色可能在看哪一件物品',['🔴 紅色球','📖 書本','💧 水樽','☂️ 雨傘','🚪 門口','🐶 小狗','🕒 時鐘','🖼️ 畫板'],['🌌 畫面外','🙈 不需要看線索','❓ 任意物品'],'這是螢幕圖示線索練習，不需要看真人眼睛；先看箭頭再找物品'),
    makeActivity('emotionZone','🎨','情緒顏色小屋','情緒覺察','看身體感覺、顏色和情境，選一個最接近的情緒小屋',['🟢 綠色平靜','🟡 黃色緊張','🔴 紅色很生氣','🔵 藍色很累','🟢 綠色專心','🟡 黃色興奮','🔵 藍色難過','🟢 綠色準備好'],['🚫 只有一種對錯','🙈 不理身體感覺','⬇️ 一定要壓下感受'],'感受可以不同，先選最接近的一種；顏色是提示，不是標籤'),
    makeActivity('voiceVolume','🔉','小聲大聲調節器','情境音量','看場所和音量圖示，選較合適的說話或調節方法',['🤫 小小聲','🗣️ 一般音量','🔇 先安靜','🌿 到安靜角落','📝 用文字卡','🔁 請人再說一次','🎧 戴耳罩','⏸️ 先休息'],['📣 大叫','❓ 不用理場合','🔊 把聲音開最大'],'先看場所和自己是否舒服；音量可以按情境調整'),
    makeActivity('storyOrder','🧩','社交故事分鏡卡','社交流程','看步驟圖示，把日常互動拆成可預期的一個小步',['👀 先看一看','👋 說你好','⏳ 等輪到我','🙋 提出請求','👂 聽回應','🙏 說唔該','🧺 收好物品','👋 說再見'],['⏭️ 跳過別人','🏃 搶先做完','❌ 不需要等候'],'社交故事可按自己的節奏逐步做；先看圖示，再做下一步'),
    makeActivity('wholePicture','🖼️','圖畫大輪廓','整體視覺','看背景、人物和動作圖示，選出較符合整張圖的意思',['🌳 公園活動','🏫 課室學習','🚌 巴士站等候','🍳 廚房準備','🎂 生日聚會','📚 圖書館閱讀','☔ 雨天出門','⚽ 運動時間'],['🔍 只看一個小細節','🙈 不用看全圖','❓ 隨便選'],'先看背景，再看人物和正在做的事；圖示是線索，不是唯一答案'),
    makeActivity('changeCard','🔁','行程轉變應變卡','認知彈性','看新舊安排和替代方案圖示，選一個安全的下一步',['🗓️ 看新的安排','🙋 問老師下一步','☔➡️🏠 帶雨傘改室內活動','⏸️ 先休息再轉換','🔄 選備用活動','🕒 看時間表更新','🧑‍🏫 找可信任成人','💬 說出我需要時間'],['🔒 一定照舊','🚪 立刻離開','🗑️ 把東西丟掉'],'改變不容易時，先看新安排，再選一個替代方案或休息方法'),
    makeActivity('turnTaking','🔄','輪流等候遊戲','輪流與等待','看輪流提示圖示，選擇輪到自己、等一等或交接的安全做法',['🙋 輪到我才按','⏳ 等候提示','👀 看同伴完成','🔢 數三下等待','💬 說我準備好','🤲 把物品交下一位','🚶 慢慢排隊','🔁 輪流分享'],['🚨 一直搶按','🗣️ 打斷別人','🙈 不等提示'],'先看「輪到誰」的圖示；未輪到自己時，可以等一等或數三下'),
    makeActivity('spaceShield','↔️','個人空間防護罩','人際界線','看距離和界線圖示，選尊重自己和別人空間的做法',['↔️ 保持一隻手距離','🙋 先問可不可以','👋 揮手問候','↩️ 退後一步','🛑 說我需要空間','🚫 不碰別人身體','🧑‍🏫 找成人協助','⏳ 等待對方回答'],['📍 貼得太近','✋ 強迫接觸','🚶 跟著別人走'],'每個人對距離的需要可以不同；先看界線，再用說話或退後保護自己'),
    makeActivity('toneClue','🎵','聽語氣猜心情','語氣線索','看表情、場景和可選音訊圖示，選較符合的語氣線索',['🌿 溫柔','🏃 急忙','😠 生氣','😀 開心','😌 平靜','😟 擔心','🙏 感謝','🛑 需要空間'],['🔤 只看一個字','🎭 一定只有一種意思','🙈 忽略情境'],'可先看表情和情境，再按🔊播放音訊；聲音只是可選提示，不是唯一答案'),
    makeActivity('sensoryFilter','🎧','感官過濾挑戰','感官調節','看聲音、亮度和環境圖示，選一個幫助自己專心或舒服的方法',['🎧 戴耳罩','🤫 到安靜角落','🎯 看一個目標','🌙 降低亮度','💧 先喝水','🚪 坐近出口','🔉 請人調小聲','⏸️ 短暫休息'],['🤐 忍住不說','💪 強迫自己','👀 不停看全部刺激'],'先觀察自己覺得嘈、亮或累，再選一個適合自己的調節方法'),
    makeActivity('bodyModel','🧍','身體語言模仿秀','動作線索','看角色姿勢和方向圖示，選最接近的動作或尊重回應',['👋 揮揮手','🙂 點頭','👐 雙手放下','🧍 站穩等待','👉 指向物品','🪑 坐好聽','🙋 舉手發言','↪️ 轉向說話者'],['🙈 模仿不舒服動作','🔁 一定要做一樣','❓ 不看示範'],'可用按鈕選動作，不需要模仿真人；每個人可以選舒服的回應方式'),
    makeActivity('switchLight','🚦','轉變紅綠燈','規則切換','看顏色、形狀和新舊規則圖示，再選現在應做的動作',['🔴 選紅色','🟢 選綠色','⏸️ 先停一停','🆕 看新規則','🔺 按形狀','🎨 按顏色','👀 請再示範','🐢 慢慢換規則'],['🔁 沿用舊規則','🔂 亂按很多次','🙈 不看提示'],'規則改變時，先停一停、看新圖示，再按一個答案；慢慢轉換也可以'),
    makeActivity('calmTools','🧰','冷靜工具箱','自我安撫','感到緊張或不舒服時，看工具圖示，選一個安全的小方法',['🌬️ 慢慢呼吸','🔢 數到十','💧 喝水','🧸 抱抱枕','🎧 聽安靜聲音','🗓️ 看視覺日程','🧑‍🏫 找成人','⏸️ 先休息'],['✋ 打人','⚠️ 逃到危險地方','💭 責怪自己'],'選工具是照顧自己，不是做錯了；可以先選一件最容易做到的事'),
    makeActivity('buildTogether','🧱','合作築塔','共同目標','看合作分工圖示，選一個有助大家完成任務的小步',['⏳ 等同伴放好','🙋 輪到我放一塊','💬 說我準備好','🙋‍♀️ 問需要甚麼','🤲 分享材料','👂 聽下一步','🙏 說唔該','🏆 一起看成果'],['✋ 搶走積木','💥 推倒作品','🚨 不等同伴'],'每個人做一小步，就能一起完成；可以輪流、分享或請人幫忙')
  ];
  const upper = [
    makeActivity('falseBelief','🕵️','心智解讀偵探','他人信念','看角色、視線和物品位置圖示，選他可能會先去找哪裏',['📦 原來的箱子','👀 他看見的地方','🙋 先問別人','🧠 看自己的記憶','🗄️ 櫃子旁邊','🪑 桌面','🎒 書包內','🔎 先看線索'],['🧩 一定知道全部','✅ 只看現在真相','🚶 隨便走'],'不同人看到和知道的資料可以不同；先看角色視角，再找線索'),
    makeActivity('hiddenMeaning','💬','說話背後的意思','非字面語言','看文字、語氣、表情和情境圖示，選較接近的意思',['🆘 需要幫忙','😄 正在開玩笑','😞 感到失望','⏸️ 想暫停','🎉 想分享好消息','😳 覺得尷尬','👂 想被聽見','🚪 想先離開'],['🔤 只照字面回答','😈 一定是惡意','🙈 不看情境'],'先把文字、語氣、表情和情境放在一起看；不確定時可以問一句'),
    makeActivity('conflictRx','🤝','社交衝突處方簽','問題解決','朋友意見不同時，選一個較安全而尊重的下一步',['先冷靜','輪流說話','找老師','提出替代方案','說我的感受','聽對方一句','一起定規則','暫停後再談'],['大聲罵人','搶走物品','一定要贏'],'雙方安全和被聽見比贏輸重要'),
    makeActivity('topicRelay','🏓','主題續航對話接力','話題維持','對方正在說一個話題時，選一個相關短句',['問一個相關問題','分享一個相關經驗','說我也喜歡','回應對方感受','等對方說完','用短句接力','確認主題','禮貌轉換話題'],['突然講別的','一直只說自己','打斷對方'],'可以用一句短句留在同一主題'),
    makeActivity('humorClue','😄','幽默線索解密','語言彈性','看簡單笑話或雙關提示，選笑點可能在哪裏',['字面和意思不同','同音字','誇張說法','情境反差','角色誤會','一詞多義','意外結果','安全玩笑'],['笑別人的特質','一定要明白','取笑他人'],'先找笑點線索；不針對別人的外貌、能力或私隱'),
    makeActivity('emotionForecast','🌤️','情緒氣象預報','認知同理','看事件前因，選一種可能的情緒或支持方法',['可能失望','可能開心','可能擔心','可以先問候','可以給時間','可以陪伴','可以說我明白','可以找成人'],['一定只有一種感受','責怪對方','不用理會'],'同一事件每個人感受可以不同'),
    makeActivity('intentGaze','🔎','眼神與意圖推測','意圖線索','看圖中手勢、箭頭和目標物，選角色可能想做的事',['想拿水樽','想看時鐘','想去門口','想問問題','想找座位','想看書本','想休息','想加入活動'],['讀到對方心裡','一定要猜中','不用看線索'],'這是圖示線索推測，不是讀心測試'),
    makeActivity('ruleGear','⚙️','靈活規則變速箱','認知彈性','規則轉換後，選現在要跟隨的新規則',['按顏色','按大小','按形狀','先看規則卡','停一停再做','問可否再說一次','把舊規則放下','跟新示範'],['永遠照舊','亂按','責怪自己'],'改規則時先看清新規則卡'),
    makeActivity('viewpoint','🪟','不同位置視野轉換','觀點取向','看不同位置的角色，選對方較可能看到的東西',['對面桌上的球','窗邊的書','近處的門','左邊的椅子','右邊的畫','地上的盒子','桌後的包','前面的燈'],['我看到就人人看到','不用看位置','隨便猜'],'先想想對方坐在哪個位置'),
    makeActivity('socialScript','📝','社交腳本 DIY','預先規劃','面對新場合，選一個能幫助預先準備的短句或步驟',['先看流程','準備一句你好','想好休息位置','帶一件安心物','問活動時間','準備離開短句','找可信任成人','寫下三個步驟'],['一定要完美','不準備就去','強迫自己留下'],'先準備一個小步，不需要完美；預先準備可令未知情境更可預期'),
    makeActivity('sensoryAlert','⚠️','感官警報預警','自我監控','發現環境開始太嘈、太亮或身體疲累時，選一個及早做法',['戴耳罩','調低亮度','到安靜位置','說我需要休息','喝水','看離開路線','找成人','用提示卡'],['等到很辛苦才說','強迫自己忍住','跑到危險處'],'及早選一個工具是照顧自己'),
    makeActivity('teamClue','🧩','團隊任務連線','資訊分享','自己只看到部分資料時，選一個合作方法',['說我看到的線索','問同伴看到甚麼','重複確認','輪流分享','用圖卡說明','聽完再回答','一起看目標','說唔該'],['假裝全知道','搶話','不分享資料'],'每人分享一點，會更容易完成'),
    makeActivity('toneContext','🎙️','語氣情境剖析','副語言與脈絡','看同一句話的場景，選較符合的語氣或回應',['真誠感謝','需要空間','很著急','正在放鬆','覺得困惑','想被聽見','禮貌拒絕','請再說一次'],['只看文字','一定是生氣','不看場景'],'語氣要和場景一起理解'),
    makeActivity('brake','🛑','衝動煞車系統','反應抑制','看見停止、等待或需要慢一點的線索時，選一個安全做法',['停手','等提示','深呼吸','數三下','把手放下','看下一步','先問','慢慢再做'],['立刻搶按','一直點擊','不看標誌'],'停一停也是一種成功策略；慢慢做也算成功'),
    makeActivity('praise','🌟','真誠讚美語句','親社會溝通','看同伴完成的事，選一個具體又尊重的讚美',['你很努力','我喜歡你的想法','謝謝你幫忙','你做得很細心','我看到你有練習','你的作品很清楚','多謝你等我','我欣賞你的耐心'],['取笑對方','比較誰最好','逼人接受讚美'],'真誠讚美可以短而具體')
  ];
  const junior = [
    makeActivity('hiddenRules','🔐','隱性社交規則解密','隱性規則','在學校或社團情境，選一個尊重他人的做法',['先敲門','不追問私隱','排隊等候','看群組規則','關掉聲音','先問可否加入','尊重拒絕','收好自己物品'],['一直追問','搶話','不看場合'],'不確定時可問可信任成人'),
    makeActivity('peerPressure','🛡️','同儕壓力防禦塔','拒絕技巧','面對不安全邀請，選一個堅定又不必衝突的回應',['我不會做','我先走開','我會找老師','我不舒服','我可以做別的','不要把我算進去','我會找家人','我需要幫忙'],['跟著做危險事','取笑別人','保守危險秘密'],'拒絕不安全的事是保護自己'),
    makeActivity('roomRead','🌡️','群組氣氛氣壓計','群組脈絡','看多人對話的圖示和文字，選較符合氣氛的做法',['先聽一聽','小聲說話','暫停玩笑','問是否需要幫忙','等合適時機','保持尊重','換到安靜話題','先離開冷靜'],['大聲搶話','取笑尷尬的人','不看氣氛'],'先看大家的表情和正在發生的事'),
    makeActivity('bullyRadar','📡','玩笑或霸凌雷達','自我保護','看同伴互動，選一個保護自己或他人的做法',['找可信任成人','保留證據','說我不喜歡','離開現場','支持被欺負的人','不要轉發','封鎖帳戶','報告危險內容'],['一起取笑','保持沉默到底','轉發傷人內容'],'感到不舒服或不安全時要找成人'),
    makeActivity('multiTalk','🗣️','多人對話焦點切換','注意轉換','群組談話時，選一個幫助自己跟上對話的策略',['看說話者','記一個關鍵詞','等別人說完','請人重複','用短句回應','先聽兩句','看話題卡','暫停後再加入'],['同時回很多人','只顧自己說','不用聽別人'],'多人對話可以慢慢跟，不用一次做完'),
    makeActivity('empathy','💛','同理心回應卡牌','情感支持','朋友說出困難時，選一個尊重感受的回應',['聽起來很辛苦','我在這裡','你想說多一點嗎？','要不要先休息？','我明白你很失望','可以找老師幫忙','謝謝你告訴我','我陪你等一等'],['你不要想太多','你應該怎樣怎樣','比較誰更慘'],'先回應感受，再問對方需要甚麼'),
    makeActivity('planB','🅱️','B 計畫生成器','問題解決','原計劃不能做時，選一個安全可行的備用步驟',['問替代時間','選另一個活動','找室內地方','先通知同伴','看其他路線','準備備用物品','請人幫忙想','先休息再決定'],['一定要照原計劃','放棄所有事','責怪自己'],'B 計畫是多一個選擇，不是失敗'),
    makeActivity('relationshipMap','🗺️','人際距離動態圖','人際界線','看不同關係，選合適的分享或互動界線',['和家人談需要','和同學談活動','向職員求助','不給陌生人私隱','先問可否擁抱','保持安全距離','拒絕不舒服話題','找成人核對'],['把私隱全說出','跟陌生人走','強迫親近'],'不同關係可以分享不同程度的資料'),
    makeActivity('implicature','🗝️','言外之意密碼','高階語用','看對話和情境，選一個較可能的隱含意思',['需要幫忙','想結束話題','希望你等候','覺得太嘈','想先休息','想被尊重','需要澄清','想換方法'],['一定照字面','讀到心裡全部','不看情境'],'言外之意要和情境一起猜，不能保證唯一'),
    makeActivity('sensoryAdvocate','🎧','感官調節自我倡導','需要表達','感官不舒服時，選一個清楚的求助短句',['我需要安靜一會','我可以用耳塞嗎？','我想坐近出口','請調小一點聲','我需要喝水','我想先休息','可否給我文字指示','我需要老師幫忙'],['我甚麼也不說','我直接跑走','我責怪別人'],'說出需要是保護自己'),
    makeActivity('firstImpression','👔','第一印象準備卡','自我表徵','見新同學或老師前，選一個讓自己更安心的準備',['穿舒服整潔衣服','準備一句你好','帶需要的物品','先看地點','準時到達','看流程卡','準備休息方法','問問題'],['強迫看人眼睛','假裝不是自己','不需要準備'],'第一印象不是考試，先做令自己安心的準備'),
    makeActivity('reverseView','🔃','觀點反轉大對決','去中心化','看不同立場，選一個能理解另一方的問題',['對方重視方便','對方擔心安全','對方需要安靜','對方想有選擇','對方怕時間不夠','對方重視公平','對方想被聽見','對方有不同經驗'],['對方一定錯','只有我對','不用聽原因'],'理解不代表一定同意'),
    makeActivity('negotiate','⚖️','協商與折衷天平','談判技巧','分工或資源不夠時，選一個較公平的折衷做法',['輪流使用','一起分工','先說需要','提出兩個選擇','找老師協助','定一個時間','彼此讓一步','寫下共識'],['一定要全部拿','不給別人選擇','大聲威脅'],'折衷是讓大家都有可以接受的部分'),
    makeActivity('anxietyMap','🧭','焦慮觸發點地圖','自我覺察','感到焦慮時，選一個幫助自己了解和調節的做法',['記下觸發情境','慢慢呼吸','找成人談談','看安全計劃','先休息','用安心物','把事情分小步','選一個下一步'],['責怪自己','逼自己忍住','做危險行為'],'焦慮需要支持時可以找成人或專業人士'),
    makeActivity('faceThought','💭','表情與心裡話','表情與脈絡','看固定表情和對話，選一個尊重而不過度推論的可能性',['可能需要休息','可能覺得困惑','可能很開心','可能想被聽','可以先問一問','可以給時間','可以保持距離','可以找成人'],['我一定知道他想甚麼','一定是討厭我','不用問對方'],'表情只是一個線索，最可靠是尊重地問')
  ];
  const senior = [
    makeActivity('workRules','🏢','職場潛規則大闖關','職場語用','在實習或工作情境，選一個清楚而尊重的做法',['準時到達','看工作指示','不打斷會議','完成後回報','保護同事私隱','問清楚任務','使用合適語氣','記下重點'],['亂轉發資料','不問就離開','打斷別人'],'不確定規則時可以問主管'),
    makeActivity('accommodation','🪪','合理便利申請器','自我倡導','需要環境支持時，選一個清楚、具體而尊重的表達',['我需要文字指示','我可否坐安靜位置','我需要短暫休息','可否提早知道流程','我可用耳罩嗎？','請給我清單','可否再說一次','我想討論支持方法'],['我甚麼都不說','要求別人猜','放棄工作'],'可說明需要和可行的支持方法'),
    makeActivity('smallTalk','☕','雙向破冰閒聊','社交互惠','社交聚會時，選一個短而安全的互動步驟',['你好，我是…','你喜歡甚麼？','我也喜歡這個','你今天怎樣？','謝謝分享','我先去拿水','可以再說一次嗎？','很高興認識你'],['問私隱問題','一直只說自己','強迫聊天'],'小聊可以短，也可以禮貌離開'),
    makeActivity('consent','🫶','情感邊界與同意','尊重與安全','任何親密或身體互動前，選一個尊重同意的做法',['先問可不可以','接受對方拒絕','保持距離','用清楚語言','停止不舒服互動','找可信任成人','不傳私密資料','尊重界線'],['強迫對方','忽略拒絕','把私密資料公開'],'同意要清楚、自由，而且可以隨時改變'),
    makeActivity('feedback','🛠️','建設性批評接受器','調節與改進','收到建議時，選一個有助理解和改進的回應',['請說一個例子','我會記下來','我可以怎樣改？','謝謝提醒','我需要一點時間','我會先試一小步','可否再示範','我想確認要求'],['立刻反擊','責怪自己','完全不聽'],'批評不等於否定你這個人'),
    makeActivity('priority','📊','多工處理優先級矩陣','任務規劃','同時有多項任務時，選一個幫助安排的做法',['先看截止時間','先做安全事項','把任務寫下','問主管優先次序','分成小步','完成一項再下一項','預留休息','回報進度'],['同時亂做全部','不看期限','不問清楚'],'先排次序，不必一下子完成所有事'),
    makeActivity('multiSignal','🧩','複合非言語訊號整合','多線索理解','看姿勢、文字、環境圖示，選一個較謹慎的理解或回應',['可能很忙','可能需要空間','可以先問一問','可以稍後再說','可能很開心','可能覺得困惑','可以保持尊重','可以給時間'],['只看一個線索','一定知道答案','強迫對話'],'多個線索可幫助理解，但可以先問而非假設'),
    makeActivity('winWin','🤝','雙贏談判與衝突化解','協商','團隊有分歧時，選一個能讓大家繼續合作的做法',['先說共同目標','提出替代方案','輪流說需要','定小試行','請主持人幫忙','確認共識','安排下一步','感謝對方意見'],['一定要贏','人身攻擊','拒絕溝通'],'共同目標可以令討論更安全'),
    makeActivity('workSensory','🪑','職場感官自我管理','環境調適','工作環境太嘈或太亮時，選一個可行調適方法',['使用耳罩','調整座位','短暫休息','用工作清單','調低螢幕亮度','找安靜位置','請主管協助','安排工作節奏'],['硬撐到底','不說需要','突然離開不通知'],'調適能幫助工作，不是特別待遇'),
    makeActivity('socialEnergy','🔋','社交能量管理','節奏與休息','一週有很多社交活動時，選一個照顧能量的安排',['活動後休息','安排安靜時間','先看行程','留一個退出方法','帶安心物','少量參與','和人說需要','調整下一天安排'],['排滿所有時間','不休息','逼自己出席'],'社交能量不同，安排休息是合理的'),
    makeActivity('jobInterview','💼','模擬職場面試官','結構表達','面試問題出現時，選一個有結構的回答步驟',['先說優點','說一個例子','慢慢回答','請重複問題','說我需要時間','重申重點','說謝謝','準備一個問題'],['一定要直視','背長稿','假裝明白'],'面試可用自己的方式清楚表達，不錄音也不評分眼神'),
    makeActivity('deepEmpathy','💛','深層同理與慰問','情感支持','朋友面對重大挫折時，選一個尊重和陪伴的短句',['我很抱歉聽到','我在這裡','你想說說嗎？','我可以陪你','你不用立刻好起來','要不要找人幫忙？','謝謝你告訴我','我尊重你的感受'],['你要快樂','不要哭','比較誰更難'],'陪伴和尊重比急著解決更重要'),
    makeActivity('disagreement','🗨️','團隊意見分歧處理','外交式溝通','不同意小組意見時，選一個可保留關係的回應',['我理解你的想法','我有另一個建議','我們可否比較兩個方法','我擔心的是…','先找共同點','輪流說話','試一小部分','謝謝你的意見'],['你完全錯','我不跟你做','大聲否定'],'不同意可以清楚又尊重'),
    makeActivity('decisionTree','🌳','社交決策樹','後果思考','要作社交選擇時，選一個可以先想後果的步驟',['停一停想後果','找安全選項','問可信任成人','選可修復做法','先說需要','看是否尊重界線','想下一步','需要時離開'],['立刻衝動做','不理後果','做危險挑戰'],'想一想後果可以保護關係和安全'),
    makeActivity('livingCrisis','🆘','獨立生活應變','求助與安全','面對家居或網上突發情況，選一個安全步驟',['先確保安全','關掉危險來源','找管理員或成人','不給個人資料','打官方求助電話','離開危險位置','告訴家人','慢慢說情況'],['自己冒險修理','給詐騙者資料','隱瞞危險'],'危險或不確定時先找可信任的人')
  ];
  const STAGES = { lower, upper, junior, senior }; const labels = { lower:'初小 · P1–P3', upper:'高小 · P4–P6', junior:'初中 · S1–S3', senior:'高中 · S4–S6' };
  const lowerPatterns = [
    [2,0,1,2,1,0,1,0], [1,2,0,1,0,2,1,0], [0,2,1,0,1,2,0,2],
    [2,1,0,2,0,1,2,0], [1,0,2,1,2,0,1,0], [0,1,2,0,2,1,0,2],
    [2,0,1,2,0,1,0,1], [1,2,0,1,0,2,1,0], [0,2,1,0,1,2,0,2],
    [2,1,0,2,0,1,2,0], [1,0,2,1,2,0,1,0], [0,1,2,0,2,1,0,2],
    [2,0,1,2,0,1,0,1], [1,2,0,1,0,2,1,0], [0,2,1,0,1,2,0,2]
  ];
  lower.forEach((activity, index) => {
    activity.answerPositionStrategy = 'irregular-balanced';
    activity.answerPositionPattern = lowerPatterns[index];
  });
  const upperPatterns = [
    [1,0,2,1,2,0,1,0], [0,2,1,0,1,2,0,2], [2,1,0,2,0,1,2,0],
    [1,0,2,1,2,0,1,0], [0,1,2,0,2,1,0,2], [2,0,1,2,0,1,0,1],
    [1,2,0,1,0,2,1,0], [0,2,1,0,1,2,0,2], [2,1,0,2,0,1,2,0],
    [1,0,2,1,2,0,1,0], [0,1,2,0,2,1,0,2], [2,0,1,2,0,1,0,1],
    [1,2,0,1,0,2,1,0], [0,2,1,0,1,2,0,2], [2,1,0,2,0,1,2,0]
  ];
  upper.forEach((activity, index) => {
    activity.answerPositionStrategy = 'irregular-balanced';
    activity.answerPositionPattern = upperPatterns[index];
  });
  const juniorPatterns = [
    [0,2,1,0,1,2,0,2], [2,1,0,2,0,1,2,0], [1,0,2,1,2,0,1,0],
    [0,1,2,0,2,1,0,2], [2,0,1,2,0,1,0,1], [1,2,0,1,0,2,1,0],
    [0,2,1,0,1,2,0,2], [2,1,0,2,0,1,2,0], [1,0,2,1,2,0,1,0],
    [0,1,2,0,2,1,0,2], [2,0,1,2,0,1,0,1], [1,2,0,1,0,2,1,0],
    [0,2,1,0,1,2,0,2], [2,1,0,2,0,1,2,0], [1,0,2,1,2,0,1,0]
  ];
  junior.forEach((activity, index) => {
    activity.answerPositionStrategy = 'irregular-balanced';
    activity.answerPositionPattern = juniorPatterns[index];
  });
  const seniorPatterns = [
    [2,1,0,2,0,1,2,0], [0,1,2,0,2,1,0,2], [1,2,0,1,0,2,1,0],
    [0,2,1,0,1,2,0,2], [2,0,1,2,0,1,0,1], [1,0,2,1,2,0,1,0],
    [0,1,2,0,2,1,0,2], [2,1,0,2,0,1,2,0], [1,2,0,1,0,2,1,0],
    [0,2,1,0,1,2,0,2], [2,0,1,2,0,1,0,1], [1,0,2,1,2,0,1,0],
    [0,1,2,0,2,1,0,2], [2,1,0,2,0,1,2,0], [1,2,0,1,0,2,1,0]
  ];
  senior.forEach((activity, index) => {
    activity.answerPositionStrategy = 'irregular-balanced';
    activity.answerPositionPattern = seniorPatterns[index];
  });
  let host=null, options={}, active=null, roundIndex=0, answerLocked=false, paused=false, speechOn=true, motionOn=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, returnFocus=null;
  const q=(s)=>host?.querySelector(s), qa=(s)=>host?[...host.querySelectorAll(s)]:[];
  const speak=(text)=>{if(!speechOn||!window.speechSynthesis)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='zh-HK';u.rate=.74;window.speechSynthesis.speak(u)};
  const focusSoon=(s)=>window.setTimeout(()=>q(s)?.focus(),30);
  function close(){window.speechSynthesis?.cancel();document.removeEventListener('keydown',onKey);host?.remove();host=null;if(returnFocus?.isConnected)returnFocus.focus();returnFocus=null}
  function shell(content){host.innerHTML=`<div class="asd15-backdrop"><section class="asd15-lab" role="dialog" aria-modal="true" aria-labelledby="asd15Title"><button class="asd15-close" type="button" aria-label="關閉 ASD 十五項結構化練習">×</button>${content}</section></div>`;host.classList.toggle('asd15-motion-off',!motionOn);q('.asd15-close')?.addEventListener('click',close)}
  function menu(){window.speechSynthesis?.cancel();active=null;roundIndex=0;answerLocked=false;paused=false;const stage=options.stage||'lower';const cards=STAGES[stage].map(a=>`<button class="asd15-card" type="button" data-asd15-activity="${a.id}"><span>${a.icon}</span><strong>${a.title}</strong><small>${a.focus}</small><em>8 題練習</em></button>`).join('');shell(`<header class="asd15-head"><span>${labels[stage]} · ASD</span><h2 id="asd15Title">十五項結構化社交與調節練習</h2><p>每次選一項、只做一題。可以看提示、朗讀、先停一停或換練習。</p></header><div class="asd15-grid">${cards}</div><aside class="asd15-note">不比較速度；多種安全而尊重的回應都值得討論。</aside>`);qa('[data-asd15-activity]').forEach(b=>b.addEventListener('click',()=>{active=prepareActivity(STAGES[stage].find(a=>a.id===b.dataset.asd15Activity));ready()}));focusSoon('[data-asd15-activity]')}
  function ready(){const stage=options.stage||'lower';shell(`<header class="asd15-head"><span>${labels[stage]} · ${active.focus}</span><h2 id="asd15Title">${active.icon} ${active.title}</h2><p>${active.description}</p></header><section class="asd15-ready"><b>先一起讀三步</b><ol><li>看一個圖示和短句。</li><li>選較符合目前線索的選項。</li><li>不確定可按提示、暫停或請教師一起看。</li></ol></section><div class="asd15-actions"><button id="asd15Back">← 換一項</button><button id="asd15Start" class="primary">✓ 我準備好了</button></div><p class="asd15-status" role="status">現在是準備時間，還未開始作答。</p>`);q('#asd15Back')?.addEventListener('click',menu);q('#asd15Start')?.addEventListener('click',()=>{roundIndex=0;render()});focusSoon('#asd15Start')}
  function progress(){const steps=active.rounds.map((_,index)=>`<li class="${index<roundIndex?'done':index===roundIndex?'current':''}"><span>${index<roundIndex?'✓':index+1}</span></li>`).join('');return `<div class="asd15-progress" role="progressbar" aria-label="練習進度" aria-valuemin="1" aria-valuemax="${active.rounds.length}" aria-valuenow="${roundIndex+1}" aria-valuetext="第 ${roundIndex+1} / ${active.rounds.length} 題"><b>第 ${roundIndex+1} / ${active.rounds.length} 題</b><i aria-hidden="true"><em style="width:${((roundIndex+1)/active.rounds.length)*100}%"></em></i></div><ol class="asd15-journey" aria-hidden="true">${steps}</ol>`}
  function render(){answerLocked=false;paused=false;const r=active.rounds[roundIndex];shell(`<header class="asd15-head compact"><span>${active.focus}</span><h2 id="asd15Title">${active.icon} ${active.title}</h2><p>${active.description}</p></header>${progress()}<article class="asd15-scene"><span aria-hidden="true">${active.icon}</span><p>${r.scene}</p></article><p class="asd15-prompt">${r.prompt}</p><section class="asd15-mission" aria-label="線索任務板"><div class="asd15-dock" data-asd15-dock role="button" tabindex="0" aria-label="線索任務盒。可把最符合場景的回應卡放進來，或直接點選回應卡。"><span aria-hidden="true">🧭</span><div><b>線索任務盒</b><small>把最符合現在線索的回應卡送進來</small></div></div><p>可拖放回應卡；不想拖放時，直接點選亦可。</p></section><div class="asd15-options">${r.choices.map((c,i)=>`<button type="button" draggable="true" data-asd15-answer="${c}" aria-label="選項 ${i+1}：${c}"><b>${i+1}</b><span>${c}</span></button>`).join('')}</div><div class="asd15-tools"><button id="asd15Read">🔊 朗讀本題</button><button id="asd15Speech" aria-pressed="${speechOn}">${speechOn?'🔊 聲音提示：開':'🔇 聲音提示：關'}</button><button id="asd15Hint">💡 看提示</button><button id="asd15Next" hidden>➡️ 下一題</button><button id="asd15Break" aria-pressed="false">⏸ 先停一停</button><button id="asd15Motion" aria-pressed="${motionOn}">${motionOn?'✦ 安靜動畫：開':'○ 安靜動畫：關'}</button><button id="asd15Back">← 換一項</button></div><p id="asd15Status" class="asd15-status" role="status" aria-live="polite">慢慢看一看；不確定時可以按提示。</p>`);const cards=qa('[data-asd15-answer]');cards.forEach(b=>{b.addEventListener('click',()=>answer(b.dataset.asd15Answer,r));b.addEventListener('dragstart',e=>{e.dataTransfer?.setData('text/plain',b.dataset.asd15Answer||'');q('[data-asd15-dock]')?.classList.add('dragging')});b.addEventListener('dragend',()=>q('[data-asd15-dock]')?.classList.remove('dragging'))});const dock=q('[data-asd15-dock]');dock?.addEventListener('dragover',e=>{if(paused)return;e.preventDefault();dock.classList.add('dragging')});dock?.addEventListener('dragleave',()=>dock.classList.remove('dragging'));dock?.addEventListener('drop',e=>{if(paused)return;e.preventDefault();dock.classList.remove('dragging');const choice=e.dataTransfer?.getData('text/plain');if(choice)answer(choice,r)});dock?.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();status(paused?'已暫停；按「繼續」後才可選擇回應。':'先選一張回應卡；也可以直接點選，不必拖放。',paused?'pause':'hint')}});q('#asd15Read')?.addEventListener('click',()=>{if(paused){status('已暫停；按「繼續」後才可朗讀本題。','pause');return}if(!speechOn){status('聲音提示已關閉；先按「聲音提示：關」開啟，再手動朗讀。','hint');return}const choices=r.choices.map((choice,index)=>`選項${index+1}，${choice}`).join('；');speak(`${active.title}。${r.scene}。${r.prompt}。${choices}`)});q('#asd15Speech')?.addEventListener('click',()=>{speechOn=!speechOn;if(!speechOn)window.speechSynthesis?.cancel();q('#asd15Speech').setAttribute('aria-pressed',String(speechOn));q('#asd15Speech').textContent=speechOn?'🔊 聲音提示：開':'🔇 聲音提示：關';status(speechOn?'聲音提示已開啟；需要時再按「朗讀本題」。':'聲音提示已關閉；不會自動播放。','hint')});q('#asd15Hint')?.addEventListener('click',()=>status(`💡 ${r.hint}`,'hint'));q('#asd15Next')?.addEventListener('click',nextRound);q('#asd15Break')?.addEventListener('click',()=>{paused=!paused;window.speechSynthesis?.cancel();q('[data-asd15-dock]')?.setAttribute('aria-disabled',String(paused));q('[data-asd15-dock]')?.setAttribute('tabindex',paused?'-1':'0');qa('[data-asd15-answer]').forEach(b=>{b.disabled=paused});q('#asd15Break').setAttribute('aria-pressed',String(paused));q('#asd15Break').textContent=paused?'▶️ 繼續':'⏸ 先停一停';status(paused?'已暫停；四張選項暫時鎖定，準備好後按「繼續」。':'已繼續；可以慢慢選一張回應卡。','pause')});q('#asd15Motion')?.addEventListener('click',()=>{motionOn=!motionOn;host.classList.toggle('asd15-motion-off',!motionOn);q('#asd15Motion').setAttribute('aria-pressed',String(motionOn));q('#asd15Motion').textContent=motionOn?'✦ 安靜動畫：開':'○ 安靜動畫：關';status(motionOn?'安靜動畫已開啟；只會輕輕提示下一步。':'安靜動畫已關閉；所有內容和操作保持不變。','hint')});q('#asd15Back')?.addEventListener('click',menu);focusSoon('[data-asd15-answer]')}
  function status(text,kind=''){const n=q('#asd15Status');if(n){n.textContent=text;n.className=`asd15-status ${kind}`}}
  function answer(choice,r){if(answerLocked||paused)return;if(choice!==r.answer){status(`↗ ${r.hint} 可以再試一次。`,'try');return}answerLocked=true;status(`✓ 「${choice}」很符合現在的線索。請按「下一題」繼續。`,'ok');host.classList.add('asd15-success');qa('[data-asd15-answer]').forEach(b=>{b.disabled=true;if(b.dataset.asd15Answer===choice)b.classList.add('correct')});const next=q('#asd15Next');if(next){next.hidden=false;focusSoon('#asd15Next')}}
  function nextRound(){if(!answerLocked||paused)return;window.speechSynthesis?.cancel();host?.classList.remove('asd15-success');roundIndex+=1;roundIndex<active.rounds.length?render():finish()}
  function finish(){window.speechSynthesis?.cancel();options.onComplete?.({label:`${active.title} · ${labels[options.stage||'lower']}`,mode:`asd15-${active.id}`,total:active.rounds.length,completedAt:new Date().toLocaleString('zh-HK')});shell(`<header class="asd15-head"><span>${labels[options.stage||'lower']}</span><h2 id="asd15Title">${active.icon} 完成八題小練習</h2><p>你已逐題完成這項結構化練習。這是本節回顧，不比較社交能力。</p></header><section class="asd15-finish"><b>今日策略回顧</b><p>你可記下一個對自己有用的小步，下一次再按自己的節奏練習。</p></section><div class="asd15-actions"><button id="asd15Replay">↺ 再玩這一項</button><button id="asd15Menu" class="primary">選另一項</button></div>`);q('#asd15Replay')?.addEventListener('click',()=>{window.speechSynthesis?.cancel();active=prepareActivity(active);ready()});q('#asd15Menu')?.addEventListener('click',menu);focusSoon('#asd15Menu')}
  function onKey(e){if(!host)return;if(e.key==='Escape'){e.preventDefault();close();return}if(/^[1-4]$/.test(e.key)&&active){if(paused){e.preventDefault();status('已暫停；按「繼續」後才可選擇回應。','pause');return}const c=active.rounds[roundIndex]?.choices?.[Number(e.key)-1];if(c){e.preventDefault();answer(c,active.rounds[roundIndex])}}}
  function styles(){if(document.getElementById('asd15-style'))return;const s=document.createElement('style');s.id='asd15-style';s.textContent=`.asd15-backdrop{position:fixed;inset:0;z-index:1170;display:grid;place-items:center;padding:16px;background:rgba(23,30,61,.77);backdrop-filter:blur(5px)}.asd15-lab{position:relative;width:min(980px,100%);max-height:94vh;overflow:auto;padding:clamp(18px,3vw,30px);border:2px solid #fff;border-radius:28px;background:#fbfbff;color:#34476b;box-shadow:0 25px 72px rgba(5,12,38,.47)}.asd15-close{position:absolute;top:14px;right:15px;width:48px;height:48px;border:0;border-radius:50%;background:#eaecfb;color:#3d4b72;font-size:28px;font-weight:900}.asd15-head{padding-right:52px}.asd15-head>span{color:#6755aa;font-size:13px;font-weight:950;letter-spacing:.08em}.asd15-head h2{margin:5px 0;color:#374b7d;font-size:clamp(26px,4vw,38px);line-height:1.15}.asd15-head p{max-width:720px;margin:0;color:#63738f;font-size:15px;line-height:1.6}.asd15-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:22px}.asd15-card{min-height:164px;padding:15px;border:3px solid #d6d7f1;border-radius:20px;background:#fff;color:#354968;text-align:left}.asd15-card:hover{border-color:#7869c6;background:#f7f6ff}.asd15-card>span{display:block;font-size:35px}.asd15-card strong{display:block;margin-top:7px;font-size:18px}.asd15-card small{display:block;margin-top:5px;color:#685aae;font-weight:900}.asd15-card em{display:inline-block;margin-top:10px;padding:4px 8px;border-radius:999px;background:#f0effc;color:#65708b;font-style:normal;font-size:12px;font-weight:900}.asd15-note,.asd15-ready,.asd15-finish{margin-top:18px;padding:15px 17px;border-left:5px solid #8676cd;border-radius:15px;background:#f3f2ff;color:#4d4678;font-weight:800;line-height:1.55}.asd15-ready ol{display:grid;gap:6px;margin:8px 0 0;padding-left:23px}.asd15-actions{display:flex;justify-content:center;gap:11px;margin-top:18px}.asd15-actions button,.asd15-tools button{min-height:46px;padding:0 14px;border:2px solid #cac9e8;border-radius:13px;background:#fff;color:#465577;font-size:15px;font-weight:900}.asd15-actions .primary{border-color:#6956b6;background:#6956b6;color:#fff}.asd15-progress{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;margin-top:19px;color:#574b97;font-weight:950}.asd15-progress i{height:12px;overflow:hidden;border-radius:999px;background:#e7e5f8}.asd15-progress em{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#7664c4,#69a9d7)}.asd15-scene{display:grid;grid-template-columns:auto 1fr;gap:15px;align-items:center;margin-top:18px;padding:17px;border:2px solid #e1e0f2;border-radius:20px;background:#fff}.asd15-scene span{font-size:54px}.asd15-scene p{margin:0;color:#455775;font-size:18px;font-weight:900;line-height:1.45}.asd15-prompt{margin:18px 0 0;color:#354b70;font-size:18px;font-weight:900;line-height:1.55}.asd15-mission{margin-top:16px;padding:14px;border-radius:18px;background:#f3fbf8;border:2px solid #b7dacf}.asd15-dock{display:flex;gap:12px;align-items:center;min-height:72px;padding:12px 14px;border:3px dashed #4d9a84;border-radius:15px;background:#fff;color:#315f56;cursor:copy}.asd15-dock.dragging{border-style:solid;border-color:#2c806d;background:#e5f5ef}.asd15-dock>span{font-size:30px}.asd15-dock b,.asd15-dock small{display:block}.asd15-dock small{margin-top:3px;color:#58776e;font-weight:800}.asd15-mission>p{margin:10px 0 0;color:#526d67;font-size:14px;font-weight:800}.asd15-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}.asd15-options button{min-height:78px;padding:11px;border:3px solid #d3d8ee;border-radius:18px;background:#fff;color:#3d516f;text-align:left;font-size:16px;font-weight:900}.asd15-options button[draggable="true"]{cursor:grab}.asd15-options button:active{cursor:grabbing}.asd15-options button b{display:inline-grid;place-items:center;width:31px;height:31px;margin-right:8px;border-radius:50%;background:#e9e7fb;color:#5d4fa5}.asd15-options button.correct{border-color:#6baf91;background:#effbf4}.asd15-options button:disabled{opacity:.85}.asd15-tools{display:flex;flex-wrap:wrap;gap:9px;margin-top:17px}.asd15-status{min-height:30px;margin:14px 0 0;color:#64738d;font-size:15px;font-weight:850;line-height:1.5}.asd15-status.ok{color:#287752}.asd15-status.try{color:#a94c5b}.asd15-status.hint{color:#526c9e}.asd15-status.pause{color:#7b6440}.asd15-lab button:focus-visible,.asd15-dock:focus-visible{outline:4px solid #125f9b;outline-offset:3px}.asd15-lab button:active{transform:scale(.97)}@media(max-width:720px){.asd15-lab{padding:18px}.asd15-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.asd15-card{min-height:154px}.asd15-options{grid-template-columns:1fr}.asd15-actions{flex-direction:column}.asd15-actions button{width:100%}}@media(max-width:420px){.asd15-grid{grid-template-columns:1fr}.asd15-card{min-height:124px}.asd15-options button{min-height:70px}.asd15-tools button{min-height:44px}}@media(prefers-reduced-motion:reduce){.asd15-lab button{transition:none}}`;document.head.appendChild(s)}
  window.ASD_FIFTEEN_CATALOGUE_LAB={open(next={}){close();options=next;motionOn=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;returnFocus=next.trigger||(document.activeElement instanceof HTMLElement?document.activeElement:null);styles();host=document.createElement('div');host.id='asdFifteenCatalogueHost';document.body.appendChild(host);document.addEventListener('keydown',onKey);menu()},activityCards(stage='lower'){return STAGES[stage].map(a=>({id:`asd15-${stage}-${a.id}`,...a}))}};
})();
