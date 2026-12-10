/* SLI 十五項語言支架練習：四學段各十五項、每項八題、可選朗讀和低壓提示。 */
(function () {
  'use strict';
  const rotate = (items, index) => items.slice(index % items.length).concat(items.slice(0, index % items.length));
  const make = (id, icon, title, focus, prompt, answers, others, hint) => ({ id, icon, title, focus, prompt, rounds: answers.map((answer, index) => ({ scene: [`${icon} 線索卡 ${index + 1}：先看${focus}的圖示或短句。`, `${icon} 觀察窗 ${index + 1}：把注意力放在${focus}的一個小步。`, `${icon} 任務桌 ${index + 1}：可先指一指與${focus}有關的線索。`][index % 3], prompt, answer, choices: rotate([answer, ...rotate(others, index).slice(0, 2)], index % 3), hint: `${hint}；可以先用圖示、手指或朗讀找一個線索，再作選擇。` })) });
  const lower = [
    make('semantic-web','🕸️','詞彙特徵蛛網','語意特徵','看圖像與特徵，找最符合的詞彙線索。',['紅色','水果','圓形','甜的','可以吃','有皮','有籽','放在果盤'],['跳過線索','隨便選','只看一個字'],'可分別看顏色、類別、外形和用途'),
    make('classifier','🔢','量詞對對碰','量詞運用','看名詞圖片，選合適的量詞。',['一張紙','一本書','一隻貓','一條魚','一把雨傘','一杯水','一輛巴士','一朵花'],['一個全部','不用量詞','亂配'],'先看物件是平面、動物、容器或交通工具'),
    make('sound-order','👾','音節順序樂園','語音工作記憶','聽教師或朗讀後，選出順序一致的音節卡。',['ba-ta','ko-mi','la-pu','sa-no','fu-ki','da-lo','mi-ta','go-pu'],['跳過順序','所有一起選','不需要重聽'],'可以請教師慢讀，或用手指逐格記住'),
    make('svO','⚖️','句子天平','主謂賓語序','看人物、動作和物件，選出清楚的句子順序。',['小明吃西瓜','小美畫圖畫','哥哥踢足球','妹妹喝牛奶','爸爸看報紙','媽媽洗碗碟','小狗追皮球','老師讀故事'],['西瓜吃小明','隨便換位置','只說一個詞'],'可以先找「誰」，再找「做甚麼」和「甚麼東西」'),
    make('aspect','⏱️','助詞小掃除','着、了、過','看動作圖示，選出較合適的助詞線索。',['正在穿着外套','吃完了早餐','去過海洋公園','拿着雨傘','看了圖書','做過實驗','寫着名字','完成了功課'],['不看動作','全部用同一個','跳過句子'],'先看動作是正在、已完成，還是曾經發生'),
    make('story-part','🏰','故事元素拼圖','故事文法','看短故事線索，找出一個故事元素。',['主角','地點','起因','想做的事','嘗試方法','結果','感受','結尾'],['不看故事','只選角色','隨便排'],'故事可由誰、在哪裏、發生甚麼和最後怎樣組成'),
    make('wh-question','❓','疑問詞解密','疑問句理解','根據問題線索，選出對應的答案類型。',['誰','在哪裏','做甚麼','甚麼時候','為甚麼','哪一個','怎樣做','和誰一起'],['不看問題詞','所有都一樣','只猜圖片'],'先找題目中的「誰、哪裏、甚麼」等問題詞'),
    make('word-rescue','🔎','詞語檢索小幫手','詞彙提取','根據用途和類別，選一個可幫助想起詞語的線索。',['用來剪紙','用來寫字','可以開門','用來裝水','可以照亮','用來量長度','可以保溫','用來清潔'],['一定要立刻說','不用線索','隨便猜'],'想不到詞語時可先說類別、用途或外形'),
    make('connector','🌉','連詞搭橋','因果和順序','看兩個事件，選一個可以連接意思的短語。',['因為…所以…','先…然後…','如果…就…','雖然…但是…','一邊…一邊…','不但…而且…','當…的時候','於是'],['不用連接','全都放句尾','亂選連詞'],'先看是原因、先後、條件還是轉折'),
    make('two-step','🧭','兩步指令接龍','聽覺指令','看兩個小步，選出第一個要做的行動。',['先拿紅筆','先打開盒子','先寫姓名','先放好圖書','先圈關鍵詞','先看圖卡','先坐好','先問清楚'],['只做最後一步','不看先後','同時做所有'],'先找「先」字，完成第一步再看下一步'),
    make('word-class','🚂','詞性分類樂園','後設語言','看詞語功能，選出它較像哪一類。',['名詞','動詞','形容詞','人名','地方','動作','感覺詞','物件名'],['全部是名詞','不用分類','亂放輸送帶'],'可問自己：它是人事物、動作，還是描述的詞'),
    make('opposite','📡','相對詞雷達','語意關係','看目標詞，選出相對或相近的意思。',['高—矮','大—小','快—慢','熱—冷','開—關','早—晚','多—少','乾—濕'],['只選一樣字','不想意思','隨便按'],'可想一想這個詞的相反一邊是甚麼'),
    make('inference','🕵️','語意推論小偵探','推論理解','看圖像線索，選出最合理的事情。',['剛剛下雨了','他準備去睡覺','她正在等巴士','大家要慶祝','天氣可能很冷','他忘了帶雨傘','有人剛煮完飯','需要小心地面'],['只讀一個線索','一定照字面','不看圖片'],'把兩個或以上線索合起來想'),
    make('sound-change','🔤','音素去留小遊戲','語音覺識','看音節卡，選出移走或保留聲音後的線索。',['去掉第一個聲音','保留最後一個聲音','聽開頭音','聽尾音','比較兩個音','慢慢分拍','請再讀一次','用手勢數拍'],['一次猜完','不聽聲音','只看字形'],'可以請教師一拍一拍讀，不需要快'),
    make('chunking','✂️','說話節奏分句','意群切分','看較長短句，選一個能幫助慢讀的做法。',['在意思完結處停','先讀主角','再讀動作','用斜線分小段','先看標點','一小句一小句讀','用手指跟讀','需要時重聽'],['一口氣讀完','不能停頓','跳過所有字'],'可把一句話切成幾個有意思的小段')
  ];
  const upper = [
    make('complex-sentence','✂️','複句拆解與重組','複合句構','看長句線索，選一個可以令意思更清楚的做法。',['先拆成兩句','找轉折詞','找原因句','找結果句','再放連詞','先讀主句','核對次序','慢慢重組'],['一口氣背完','不看連詞','把字全刪掉'],'先找出每句的小意思，再看怎樣連起來'),
    make('morpheme','🌱','語素字根大冒險','語素意識','看一組詞，選出共通的核心語意線索。',['車：交通工具','海：和海有關','學：學習活動','手：手部或人手','電：電力或電器','書：書寫閱讀','光：光線','食：食物'],['所有字都不同','不看共通部分','只背整個詞'],'先找重覆部分，再想它在不同詞中的共同意思'),
    make('active-passive','🔄','主被動句轉換','非典型語序','看兩張事件卡，選出句子中的動作方向。',['貓追老鼠','老鼠被貓追','球被小明踢','小明踢球','雨傘被風吹走','風吹走雨傘','蛋糕被姐姐吃掉','姐姐吃掉蛋糕'],['不看誰做動作','全部照原序','隨便換角色'],'先找做動作的人，再找接受動作的人'),
    make('story-mind','🎭','故事心理反應','敘事巨觀結構','看故事事件，選出人物可能的想法、行動或結果。',['感到擔心','嘗試找方法','請人幫忙','事情解決了','感到高興','決定再試','學到一個方法','和朋友分享'],['只看最後一句','不理人物','亂猜感受'],'可看發生的事，再想人物可能怎樣回應'),
    make('multiple-meaning','🔑','一詞多義解密','詞義彈性','根據句子情境，選出較合適的詞義方向。',['意思是趣味','意思是心意','意思是方法','意思是內容','意思是面向','意思是打開','意思是結果','意思是次序'],['每次只有一個意思','只看字面','不讀情境'],'同一個詞在不同句子可有不同意思'),
    make('reference','🧶','代詞指稱追蹤','文本銜接','看前後句，選出「他、她、這件事」所指的對象。',['前面的同學','剛才的活動','那本圖書','這個建議','上一句的事件','提到的地方','小組計劃','老師的提示'],['只選最近一字','不看上一句','猜一個人'],'可以回看前一句，找正在談論的人或事情'),
    make('metaphor','🔭','比喻破譯','非字面語言','看比喻和情境，選出它想突出的一項特徵。',['明亮','溫暖','很快','很穩定','很安靜','很堅強','很有方向','很多'],['真的變成物件','只讀字面','不看情境'],'比喻通常用一個熟悉物件突出某個特徵'),
    make('long-instruction','🧩','長句指令矩陣','言語工作記憶','看多個條件，選一個可幫助記住指令的策略。',['先找顏色','再找位置','最後看數量','用手指指住','分兩次做','重讀條件','先完成第一步','核對圖卡'],['一次記全部','不看條件','立刻亂選'],'長指令可以把顏色、位置和數量分開看'),
    make('sentence-clinic','🩺','病句診所','語法校對','看句子，選一個能令句子更完整的修訂方向。',['補上主語','調整語序','補上動詞','刪除重覆','配對量詞','補上結果','換清楚代詞','讀一次核對'],['所有字加長','不看句子','只改一個字'],'先找句子少了甚麼，或哪裏前後不配合'),
    make('cause-chain','⛓️','因果邏輯鏈','文本銜接','看事件卡，選一個能接上因果鏈的步驟。',['先發生的事','造成的結果','下一個行動','原因線索','結果線索','用因為連接','用所以連接','最後核對'],['不理先後','全放一起','跳過原因'],'問一問「為甚麼」和「後來怎樣」'),
    make('abstract-noun','💡','抽象名詞視覺化','抽象詞彙','看情境事件，選出最相關的抽象概念。',['勇氣','友情','責任','尊重','合作','公平','耐心','誠實'],['只選物件名','不用看情境','隨便猜'],'抽象詞常可從人物的行動和選擇看出來'),
    make('fact-opinion','⚖️','事實觀點辨析','批判理解','看句子，選出它是可核對資料還是個人看法。',['客觀事實','主觀觀點','有數據支持','表達喜好','可以查證','屬於建議','描述事件','包含感受'],['所有句都一樣','不看用詞','只選較長句'],'看看句子有沒有可核對資料，或是否表達「我覺得」'),
    make('inner-talk','💭','角色內心對話','角色推論','看人物說話和行動，選出較合理的內心想法。',['我有點緊張','我想幫忙','我需要想一想','我很期待','我想確認資料','我可以再試','我想休息','我感到驚喜'],['一定知道真相','不看行動','替人判斷人格'],'只根據故事線索推測，不用把它當成唯一答案'),
    make('summary','📝','主題摘要提取','摘要','看段落線索，選出可放進主旨的一個重點。',['文章主要談環保','重點是安全方法','主題是合作','作者比較兩個做法','介紹一個現象','提出一個建議','說明一個原因','總結一個結果'],['抄所有細節','只選例子','不看標題'],'可先找重覆出現的主題和作者最想說的事'),
    make('circumlocution','🛟','迂迴檢索解密','詞彙補償','想不起一個詞時，選一項可用的描述線索。',['屬於甚麼類別','有甚麼用途','外形怎樣','在哪裏會見到','由甚麼做成','可以怎樣使用','和甚麼有關','有甚麼部分'],['一定要立刻想起','不可以描述','只說不知道'],'忘記詞語時可以先說類別、用途或外形')
  ];
  const junior = [
    make('academic-verb','📘','學術動詞拆解','學術語言','看題目指令詞，選出較合適的答題動作。',['分析原因','比較異同','歸納重點','解釋意思','舉出例子','提出立場','描述過程','評估證據'],['只抄題目','不看動詞','全部寫一樣'],'先圈出題目要求你「做甚麼」的動詞'),
    make('nested-sentence','🏗️','長句層級剖析','複雜句法','看長句，選一個降低理解負荷的步驟。',['找主句','圈子句','找主語','找動詞','分顏色標記','一句一句讀','先看連詞','畫出關係'],['一次背全句','不看標點','把句子跳過'],'先找最主要的一句，再看補充資料'),
    make('classical-particle','🏮','文言虛詞密碼','文言語法','看文言短句，選出虛詞可能提供的線索。',['代替人或物','表示「的」','表示去到','表示語氣','連接前後','提示原因','提示轉折','幫助停頓'],['每個都同一意思','不看句子','只背字表'],'虛詞的意思要看它前後的句子'),
    make('polite-tone','🗣️','委婉語氣選擇','語用','根據對象和情境，選一個清楚而尊重的句子方向。',['可以請你再說一次嗎？','我想確認一下','請問可以幫忙嗎？','我有不同想法','我需要多一點時間','謝謝你的說明','我明白你的意思','我們可以一起看嗎？'],['一定要很強硬','不用考慮對象','只用命令'],'可同時說清楚需要和保留對方回應空間'),
    make('concept-metaphor','🗺️','概念隱喻解密','抽象語言','看抽象說法，選出它在情境中的概念方向。',['時間很珍貴','人生有挑戰','想法可以成長','關係需要經營','壓力像負擔','學習是一段路','希望帶來方向','意見可以碰撞'],['全部是真實物件','不看情境','只選字面'],'概念隱喻會用熟悉經驗幫助說明抽象想法'),
    make('lecture-note','🎧','聽課筆記支架','聽覺資訊轉碼','聽教師或朗讀後，選一個可放進筆記的欄目。',['主題','重點資料','例子','問題','結論','新詞','原因','下一步'],['抄下每一個字','不作筆記','只寫日期'],'筆記可只記關鍵詞，不需要逐字抄寫'),
    make('nominalize','🔤','詞性轉換工房','名詞化','看句子，選一個可把動作或特徵變成學術名詞的方向。',['污染程度','美感','重要性','可能性','變化','改善','觀察','比較'],['加很多形容詞','不改句子','所有詞都同一類'],'可由動作或形容詞找出較正式的概念詞'),
    make('implicature','🫧','言外之意解碼','語用推論','看對話和情境，選出較合乎線索的含意。',['他可能需要幫忙','她想先考慮','對方未必有時間','需要確認安排','可能想婉轉拒絕','正在表達擔心','希望改變做法','想得到更多資料'],['一定只有一個原因','不看語氣','直接責怪對方'],'先看說話內容和情境，保留不同可能性'),
    make('argument','🧱','立論語句組裝','論說表達','看討論題，選一個有助建立觀點的句子部分。',['我的立場是…','原因是…','例如…','然而…','因此…','不可忽略的是…','另一個角度是…','總括而言…'],['只重複題目','不需要理由','一次說完全部'],'可先說立場，再加一個理由或例子'),
    make('dedensify','📄','資訊降維整理','資訊解構','看密集段落，選一個令內容較容易理解的方法。',['圈三個重點','改成短句','畫表格','先看標題','分段閱讀','用箭頭連接','寫關鍵詞','遮住其他段落'],['一次讀到尾','不分段','背全部資料'],'先把資料變成少量短句、圖示或表格'),
    make('cross-text','🔎','跨文本觀點對比','多文本理解','看兩篇短文，選一個對比資料的方向。',['共同主題','不同立場','用詞語氣','支持證據','作者目的','相同資料','不同建議','各自結論'],['只讀一篇','不看立場','全部當相同'],'可以先找兩篇都談甚麼，再看哪裏不同'),
    make('presentation','🎤','簡報連接詞','口語篇章','看簡報段落，選一個幫助連接意思的詞。',['首先','換言之','例如','然而','因此','總括而言','另一方面','接著'],['所有句都用然後','不用連接','跳過過渡'],'連接詞能讓聽的人知道你現在說到哪一部分'),
    make('context-clue','🔦','語境生字推斷','語境詞義','看前後文，選出一種可用的詞義線索。',['對比關係','重述說明','舉例','因果','定義','同義詞','反義詞','圖片提示'],['只查一個字','不看前後句','隨便猜詞義'],'不懂詞語時可看它前後有沒有解釋或例子'),
    make('auditory-logic','🎲','聽覺邏輯推演','工作記憶與推理','聽或看多條線索後，選一個有助整理的方法。',['先排第一條','畫排序線','標記比較詞','寫 A、B、C','重讀一條','排除不可能','慢慢核對','說出下一步'],['一次記全部','不看比較詞','亂排順序'],'可把每條比較線索畫成簡單排序'),
    make('polish','✨','表達修訂工作台','後設語言','看口語句，選一個令表達更清楚的修訂做法。',['刪除重覆','補充關鍵詞','換成清楚動詞','加上連接詞','調整語序','分成短句','加入例子','再讀一次'],['把句子拉很長','不看聽眾','保留所有口頭禪'],'修訂是讓意思更清楚，不是要求說話完美')
  ];
  const senior = [
    make('translate-data','🔁','資料轉譯與語態','多模態轉譯','看圖表或口語資料，選一個轉成正式句子的策略。',['先找數據','寫正式主語','用報告語氣','標明來源','比較變化','說明趨勢','核對用詞','寫出結論'],['直接照抄口語','不看資料','用很多感嘆號'],'先找資料重點，再用清楚正式的句子表達'),
    make('nuance','🎚️','語氣細節標籤','語意細節','比較相近詞語，選出較合適的語氣方向。',['較溫和','較直接','表達關切','提出質疑','作出建議','提出要求','保留彈性','顯示肯定'],['所有詞完全一樣','不看情境','只選較長詞'],'相近詞語在語氣和關係上可有細微差別'),
    make('cohesion','🧶','篇章銜接與指稱網','篇章理解','看段落，選一個有助連結前後意思的線索。',['重覆關鍵詞','代詞指向','連接詞','平行結構','段首句','因果關係','轉折語','總結句'],['每句獨立看','不看前段','只數字數'],'可看看哪些詞重覆，代詞又指回哪一個概念'),
    make('advanced-nominal','📐','複雜名詞化改寫','正式語體','看多個短句，選一個壓縮成正式概念的方向。',['交通改善','居民便利性','政策成效','資源分配','環境影響','學習成效','服務需要','社區參與'],['把句子變更長','不看主題','全部換成難字'],'名詞化可把一連串事件濃縮為一個清楚概念'),
    make('classical-inversion','🏯','文言倒裝與省略','文言理解','看文言短句，選一個可幫助還原意思的步驟。',['補回主語','找賓語','調整語序','看介詞結構','圈動詞','分短句讀','用白話重說','核對上下文'],['照字面亂讀','不補資料','跳過句子'],'可先找誰做甚麼，再看是否有省略或倒裝'),
    make('logic-link','🔗','邏輯連詞細分','論證語言','看兩個論點，選一個表達關係的連詞方向。',['遞進','轉折','讓步','因果','補充','對比','總結','條件'],['所有都用所以','不看關係','亂放連詞'],'先看後一句是加強、轉向、條件還是總結'),
    make('negotiation','🤝','協商語句工房','高階語用','看協商情境，選一個尊重而具體的句子方向。',['我建議…','可否考慮…','我理解你的擔心','我們可否折衷','我需要更多資料','能否確認期限','我同意其中一點','我想補充…'],['一定要贏','不聽對方','只用命令'],'可同時表達需要、理解對方和提出下一步'),
    make('logic-edit','🛠️','邏輯修訂診所','論證檢查','看論述句，選一個可核對的邏輯問題。',['是否有證據','是否強加因果','概念是否一致','是否過度概括','有沒有反例','結論是否相符','用詞是否精確','資料是否足夠'],['不需要證據','所有推論都對','只改錯字'],'可問：這個結論有沒有足夠資料支持'),
    make('stance','🎧','立場與態度解碼','聽覺理解','聽教師或朗讀後，選一項可幫助理解說話者立場的線索。',['重音','用詞','支持理由','保留語句','情境','比較對象','結論','提問方式'],['只看一個詞','不聽整句','猜人格'],'可同時看說了甚麼、怎樣說和提供甚麼理由'),
    make('word-rescue-advanced','🛟','詞彙補償大師','詞彙提取','想不起精確詞時，選一種保持溝通的方法。',['先說類別','說明用途','描述外形','舉例','說相反詞','用較熟悉詞','請對方等一下','看提示卡'],['立刻停止說話','一定要想起原詞','責怪自己'],'想不起詞語時可描述它的類別、用途或例子'),
    make('cross-subject','🧠','跨學科名詞網','語意網絡','看概念詞，選一個可建立關係的連線。',['同義關係','因果關係','上下位關係','例子關係','比較關係','時間關係','部分整體','問題方法'],['所有概念獨立','不看關係','只背定義'],'概念網可用同義、因果、類別或例子連起來'),
    make('fallacy','🕳️','論證漏洞獵人','批判閱讀','看有說服力的句子，選一個可檢查的漏洞。',['偷換概念','強加因果','以偏概全','循環論證','忽略反例','沒有來源','情緒代替證據','比較不公平'],['說得有力就對','不看證據','只改標點'],'可以問：這個說法有沒有跳過重要證據或比較'),
    make('genre','📨','實用文格式切換','體裁意識','看同一事件，選一種較合適的文體重點。',['演講辭開場','建議書目的','新聞稿事實','電郵稱呼','公告重點','會議紀錄','申請信理由','報告結論'],['所有文體一樣','不用看讀者','只改標題'],'先想讀者是誰、目的甚麼，再選適合格式'),
    make('listening-summary','🧾','聽讀摘要整理','綜合理解','聽或讀一段資料後，選一個可放進摘要的重點。',['主題','主要論點','支持資料','例子','作者立場','相反觀點','結論','下一步'],['抄所有句子','只寫感受','不分重點'],'摘要可保留主題、主要論點和最重要資料'),
    make('interview','💼','面試表達支架','轉銜表達','看面試題，選一個能幫助組織回答的小步。',['先說優勢','給一個例子','說明學到甚麼','確認問題','請求思考時間','用 STAR 結構','總結回應','提出問題'],['一定要完美','不能停頓','只說一個字'],'可先準備一個重點和一個真實例子，不需要追求完美')
  ];
  const STAGES={lower,upper,junior,senior};const LABELS={lower:'初小 · P1–P3',upper:'高小 · P4–P6',junior:'初中 · S1–S3',senior:'高中 · S4–S6'};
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
    [2,1,0,2,0,1,2,0], [1,0,2,1,2,0,1,0], [0,1,2,0,2,1,0,2],
    [2,0,1,2,0,1,0,1], [1,2,0,1,0,2,1,0], [0,2,1,0,1,2,0,2],
    [2,1,0,2,0,1,2,0], [1,0,2,1,2,0,1,0], [0,1,2,0,2,1,0,2],
    [2,0,1,2,0,1,0,1], [1,2,0,1,0,2,1,0], [0,2,1,0,1,2,0,2],
    [2,1,0,2,0,1,2,0], [1,0,2,1,2,0,1,0], [0,1,2,0,2,1,0,2]
  ];
  senior.forEach((activity, index) => {
    activity.answerPositionStrategy = 'irregular-balanced';
    activity.answerPositionPattern = seniorPatterns[index];
  });
  let host=null,settings={},active=null,index=0,correct=0,retry=0,speechOn=true,returnFocus=null,dragging='';
  const q=s=>host?.querySelector(s),qa=s=>host?[...host.querySelectorAll(s)]:[];
  const orderedChoices=(round)=>{const choices=[...round.choices],pattern=active?.answerPositionPattern,position=pattern?.[index%pattern.length];if(!Number.isInteger(position)||position<0||position>=choices.length||!choices.includes(round.answer))return choices;const others=choices.filter(choice=>choice!==round.answer),shown=[];for(let choiceIndex=0;choiceIndex<choices.length;choiceIndex+=1)shown[choiceIndex]=choiceIndex===position?round.answer:others.shift();return shown};
  const speak=t=>{if(!speechOn||!window.speechSynthesis)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='zh-HK';u.rate=.72;window.speechSynthesis.speak(u)};
  const focusSoon=s=>window.setTimeout(()=>q(s)?.focus(),30);
  function close(){window.speechSynthesis?.cancel();document.removeEventListener('keydown',onKey);host?.remove();host=null;if(returnFocus?.isConnected)returnFocus.focus();returnFocus=null}
  function shell(body){host.innerHTML=`<div class="sli15-backdrop"><section class="sli15-lab" role="dialog" aria-modal="true" aria-labelledby="sli15Title"><button class="sli15-close" type="button" aria-label="關閉 SLI 十五項語言支架練習">×</button>${body}</section></div>`;q('.sli15-close')?.addEventListener('click',close)}
  function menu(){active=null;index=0;const stage=settings.stage||'lower';const cards=STAGES[stage].map(a=>`<button class="sli15-card" type="button" data-sli15-activity="${a.id}"><span>${a.icon}</span><strong>${a.title}</strong><small>${a.focus}</small><em>8 題練習</em></button>`).join('');shell(`<header class="sli15-head"><span>${LABELS[stage]} · SLI</span><h2 id="sli15Title">十五項語言支架練習</h2><p>每次選一項，透過圖示、短句與選項逐步練習。可以朗讀、看提示、先停一停或換練習。</p></header><div class="sli15-grid">${cards}</div><aside class="sli15-note">活動不要求口說、錄音或快速完成；可由學生、教師或照顧者按需要一起閱讀。</aside>`);qa('[data-sli15-activity]').forEach(b=>b.addEventListener('click',()=>{active=STAGES[stage].find(a=>a.id===b.dataset.sli15Activity);ready()}));focusSoon('[data-sli15-activity]')}
  function ready(){const stage=settings.stage||'lower';shell(`<header class="sli15-head"><span>${LABELS[stage]} · ${active.focus}</span><h2 id="sli15Title">${active.icon} ${active.title}</h2><p>${active.prompt}</p></header><section class="sli15-ready"><b>先一起讀三步</b><ol><li>先看一張線索卡和短句。</li><li>每次只選一個語言小步。</li><li>不確定可按提示、暫停、請人讀一讀或換一項。</li></ol></section><div class="sli15-actions"><button id="sli15Back">← 換一項</button><button id="sli15Start" class="primary">✓ 我準備好了</button></div><p class="sli15-status" role="status">現在是準備時間，還未開始作答。</p>`);q('#sli15Back')?.addEventListener('click',menu);q('#sli15Start')?.addEventListener('click',()=>{index=0;correct=0;retry=0;render()});focusSoon('#sli15Start')}
  function progress(){return `<div class="sli15-progress" role="progressbar" aria-label="練習進度" aria-valuemin="1" aria-valuemax="${active.rounds.length}" aria-valuenow="${index+1}" aria-valuetext="第 ${index+1} / ${active.rounds.length} 題"><b>第 ${index+1} / ${active.rounds.length} 題</b><i aria-hidden="true"><em style="width:${((index+1)/active.rounds.length)*100}%"></em></i></div>`}
  function render(){const r=active.rounds[index],shownChoices=orderedChoices(r);shell(`<header class="sli15-head compact"><span>${active.focus}</span><h2 id="sli15Title">${active.icon} ${active.title}</h2><p>每一題可慢慢看或朗讀，不用追求速度。</p></header>${progress()}<article class="sli15-scene"><span aria-hidden="true">${active.icon}</span><p>${r.scene}</p></article><p class="sli15-prompt">${r.prompt}</p><section class="sli15-mission-dock" data-sli15-dock aria-label="語言任務格。可把最符合線索的回應卡放進來，或直接點選回應卡。"><strong>🧩 語言任務格</strong><span>把最符合現在線索的語言卡放進來</span><small>可拖放回應卡；不想拖放時，直接點選亦可。</small></section><div class="sli15-options">${shownChoices.map((c,i)=>`<button type="button" draggable="true" class="sli15-choice-card" data-sli15-answer="${c}" aria-label="選項 ${i+1}：${c}"><b>${i+1}</b><span>${c}</span></button>`).join('')}</div><div class="sli15-tools"><button id="sli15Read" aria-pressed="${speechOn}">${speechOn?'🔊 朗讀：開':'🔇 朗讀：關'}</button><button id="sli15Hint">💡 看提示</button><button id="sli15Break">⏸ 先停一停</button><button id="sli15Back">← 換一項</button></div><p id="sli15Status" class="sli15-status" role="status" aria-live="polite">慢慢看一看；每次只選一個可行的語言小步。</p>`);qa('[data-sli15-answer]').forEach(b=>{b.addEventListener('click',()=>answer(b.dataset.sli15Answer,r));b.addEventListener('dragstart',e=>{dragging=b.dataset.sli15Answer;e.dataTransfer?.setData('text/plain',dragging);e.dataTransfer.effectAllowed='move';b.classList.add('dragging')});b.addEventListener('dragend',()=>{dragging='';b.classList.remove('dragging');q('[data-sli15-dock]')?.classList.remove('drop-target')})});const dock=q('[data-sli15-dock]');dock?.addEventListener('dragover',e=>{e.preventDefault();dock.classList.add('drop-target')});dock?.addEventListener('dragleave',()=>dock.classList.remove('drop-target'));dock?.addEventListener('drop',e=>{e.preventDefault();dock.classList.remove('drop-target');const choice=e.dataTransfer?.getData('text/plain')||dragging;if(choice)answer(choice,r)});q('#sli15Read')?.addEventListener('click',()=>{speechOn=!speechOn;q('#sli15Read').setAttribute('aria-pressed',String(speechOn));q('#sli15Read').textContent=speechOn?'🔊 朗讀：開':'🔇 朗讀：關';if(speechOn)speak(`${active.title}。${r.prompt}。${r.choices.join('。')}`)});q('#sli15Hint')?.addEventListener('click',()=>status(`💡 ${r.hint}`,'hint'));q('#sli15Break')?.addEventListener('click',()=>{window.speechSynthesis?.cancel();status('可以先停一停，不會扣分。準備好後再選，或換另一項。','pause')});q('#sli15Back')?.addEventListener('click',menu);focusSoon('[data-sli15-answer]')}
  function status(text,tone=''){const n=q('#sli15Status');if(n){n.textContent=text;n.className=`sli15-status ${tone}`}}
  function answer(choice,r){if(choice!==r.answer){retry+=1;status(`↗ ${r.hint}`,'try');speak(r.hint);return}correct+=1;status(`✓ 「${choice}」是這一題可用的語言線索。`,'ok');speak(`做得好。${choice}是可用的語言線索。`);qa('[data-sli15-answer]').forEach(b=>{b.disabled=true;if(b.dataset.sli15Answer===choice)b.classList.add('correct')});window.setTimeout(()=>{index+=1;index<active.rounds.length?render():finish()},720)}
  function finish(){settings.onComplete?.({label:`${active.title} · ${LABELS[settings.stage||'lower']}`,mode:`sli15-${active.id}`,total:active.rounds.length,correct,incorrect:retry,completedAt:new Date().toLocaleString('zh-HK')});shell(`<header class="sli15-head"><span>${LABELS[settings.stage||'lower']}</span><h2 id="sli15Title">${active.icon} 完成八題小練習</h2><p>你已按自己的節奏完成這項語言支架練習；這不是對說話、朗讀或能力的評定。</p></header><section class="sli15-finish"><b>今日語言策略回顧</b><p>可記住一個有用的線索，例如先看問題詞、把長句分段，或用類別和用途協助想起詞語。</p></section><div class="sli15-actions"><button id="sli15Replay">↺ 再玩這一項</button><button id="sli15Menu" class="primary">選另一項</button></div>`);q('#sli15Replay')?.addEventListener('click',ready);q('#sli15Menu')?.addEventListener('click',menu);focusSoon('#sli15Menu')}
  function onKey(e){if(!host)return;if(e.key==='Escape'){e.preventDefault();close();return}if(/^[1-3]$/.test(e.key)&&active){const c=active.rounds[index]?.choices?.[Number(e.key)-1];if(c){e.preventDefault();answer(c,active.rounds[index])}}}
  function styles(){if(document.getElementById('sli15-style'))return;const s=document.createElement('style');s.id='sli15-style';s.textContent=`.sli15-backdrop{position:fixed;inset:0;z-index:1172;display:grid;place-items:center;padding:16px;background:rgba(27,34,69,.78);backdrop-filter:blur(5px)}.sli15-lab{position:relative;width:min(980px,100%);max-height:94vh;overflow:auto;padding:clamp(18px,3vw,30px);border:2px solid #fff;border-radius:28px;background:#fffefd;color:#33425d;box-shadow:0 25px 72px rgba(20,12,38,.47)}.sli15-close{position:absolute;top:14px;right:15px;width:48px;height:48px;border:0;border-radius:50%;background:#edf1f7;color:#425370;font-size:28px;font-weight:900}.sli15-head{padding-right:52px}.sli15-head>span{color:#9b4b7a;font-size:13px;font-weight:950;letter-spacing:.08em}.sli15-head h2{margin:5px 0;color:#33425d;font-size:clamp(26px,4vw,38px);line-height:1.15}.sli15-head p{max-width:720px;margin:0;color:#60728d;font-size:15px;line-height:1.6}.sli15-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:22px}.sli15-card{min-height:164px;padding:15px;border:3px solid #d9dcef;border-radius:20px;background:#fff;color:#34425d;text-align:left}.sli15-card:hover{border-color:#ba5587;background:#fff8fc}.sli15-card>span{display:block;font-size:35px}.sli15-card strong{display:block;margin-top:7px;font-size:18px}.sli15-card small{display:block;margin-top:5px;color:#9a4777;font-weight:900}.sli15-card em{display:inline-block;margin-top:10px;padding:4px 8px;border-radius:999px;background:#f3f0fb;color:#596d89;font-style:normal;font-size:12px;font-weight:900}.sli15-note,.sli15-ready,.sli15-finish{margin-top:18px;padding:15px 17px;border-left:5px solid #bd5c8d;border-radius:15px;background:#fff4f8;color:#75445e;font-weight:800;line-height:1.55}.sli15-ready ol{display:grid;gap:6px;margin:8px 0 0;padding-left:23px}.sli15-actions{display:flex;justify-content:center;gap:11px;margin-top:18px}.sli15-actions button,.sli15-tools button{min-height:46px;padding:0 14px;border:2px solid #d6d8e9;border-radius:13px;background:#fff;color:#42536e;font-size:15px;font-weight:900}.sli15-actions .primary{border-color:#a84f7e;background:#a84f7e;color:#fff}.sli15-progress{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;margin-top:19px;color:#8b4270;font-weight:950}.sli15-progress i{height:12px;overflow:hidden;border-radius:999px;background:#eeeaf8}.sli15-progress em{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#b55084,#6976c2)}.sli15-scene{display:grid;grid-template-columns:auto 1fr;gap:15px;align-items:center;margin-top:18px;padding:17px;border:2px solid #dce1ef;border-radius:20px;background:#fff}.sli15-scene span{font-size:54px}.sli15-scene p{margin:0;color:#455572;font-size:18px;font-weight:900;line-height:1.45}.sli15-prompt{margin:18px 0 0;color:#34425d;font-size:18px;font-weight:900;line-height:1.55}.sli15-mission-dock{display:grid;gap:4px;margin-top:16px;padding:14px 16px;border:3px dashed #bd5c8d;border-radius:18px;background:#fff8fc;color:#75445e;transition:border-color .16s ease,background .16s ease,transform .16s ease}.sli15-mission-dock strong{font-size:16px}.sli15-mission-dock span{font-weight:900}.sli15-mission-dock small{color:#7a718a;font-weight:750}.sli15-mission-dock.drop-target{border-color:#4f9a78;background:#effbf4;transform:scale(1.01)}.sli15-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}.sli15-options button{min-height:78px;padding:11px;border:3px solid #d9dcef;border-radius:18px;background:#fff;color:#374762;text-align:left;font-size:16px;font-weight:900}.sli15-options button[draggable="true"]{cursor:grab}.sli15-options button.dragging{opacity:.6;transform:scale(.98)}.sli15-options button b{display:inline-grid;place-items:center;width:31px;height:31px;margin-right:8px;border-radius:50%;background:#f9e7f0;color:#98456f}.sli15-options button.correct{border-color:#63a17e;background:#effbf4}.sli15-options button:disabled{opacity:.85}.sli15-tools{display:flex;flex-wrap:wrap;gap:9px;margin-top:17px}.sli15-status{min-height:30px;margin:14px 0 0;color:#62728b;font-size:15px;font-weight:850;line-height:1.5}.sli15-status.ok{color:#287752}.sli15-status.try{color:#a44d64}.sli15-status.hint{color:#675b9b}.sli15-status.pause{color:#715e43}.sli15-lab button:focus-visible{outline:4px solid #125f9b;outline-offset:3px}.sli15-lab button:active{transform:scale(.97)}@media(max-width:720px){.sli15-lab{padding:18px}.sli15-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sli15-card{min-height:154px}.sli15-options{grid-template-columns:1fr}.sli15-actions{flex-direction:column}.sli15-actions button{width:100%}}@media(max-width:420px){.sli15-grid{grid-template-columns:1fr}.sli15-card{min-height:124px}.sli15-options button{min-height:70px}.sli15-tools button{min-height:44px}}@media(prefers-reduced-motion:reduce){.sli15-lab button,.sli15-mission-dock{transition:none}}`;document.head.appendChild(s)}
  window.SLI_FIFTEEN_CATALOGUE_LAB={open(next={}){close();settings=next;returnFocus=next.trigger||(document.activeElement instanceof HTMLElement?document.activeElement:null);styles();host=document.createElement('div');host.id='sliFifteenCatalogueHost';document.body.appendChild(host);document.addEventListener('keydown',onKey);menu()},activityCards(stage='lower'){return STAGES[stage].map(a=>({id:`sli15-${stage}-${a.id}`,...a}))}};
})();
