(function () {
  // 初小 SpLD 畫面層答案位置原則：每項八關保持左 3／中 3／右 2，但不用左→中→右的可預測循環。
  const ANSWER_POSITION_PATTERNS = {
    spotting: [2, 0, 1, 2, 1, 0, 1, 0],
    rhyme: [1, 2, 0, 1, 0, 2, 0, 1],
    triple: [0, 2, 1, 2, 0, 1, 0, 1],
    radical: [1, 0, 2, 1, 0, 2, 0, 1],
    train: [2, 1, 0, 2, 0, 1, 0, 1],
    semantic: [1, 2, 0, 1, 0, 2, 1, 0],
    numberline: [0, 2, 1, 2, 0, 1, 0, 1],
    sentenceTrain: [2, 0, 1, 0, 2, 1, 0, 1]
  };
  // 部件拼盤是雙部件任務，以下順序表示每一關「部件列」顯示原資料的哪一項。
  // 它避免兩個正確部件總是佔據最左兩格，並保持每關可重現。
  const ASSEMBLY_PART_ORDERS = [
    [0, 2, 1], [2, 0, 1], [0, 1, 2], [2, 0, 1],
    [0, 2, 1], [0, 1, 2], [2, 0, 1], [0, 2, 1]
  ];

  const STROKE_LIBRARY = [
    { target: '一', steps: ['橫'], hint: '留意線條由左向右的方向，完成後看看是否平直。', meaning: '✍️ 先看方向，再按一筆' },
    { target: '二', steps: ['橫', '橫'], hint: '比較上下兩條線的長短和位置，每次只按一筆。', meaning: '✍️ 上短下長，逐筆完成' },
    { target: '三', steps: ['橫', '橫', '橫'], hint: '觀察多條平行線的上下位置，按示範逐格完成。', meaning: '✍️ 由上到下逐筆完成' },
    { target: '小', steps: ['豎鉤', '撇', '點'], hint: '先留意中央位置，再觀察兩邊向外的線條。', meaning: '✍️ 先中間，再左右' },
    { target: '中', steps: ['豎', '橫折', '橫', '豎'], hint: '先看外框的轉角，再檢查字內線條如何穿過字形。', meaning: '✍️ 先外框，再看中間' },
    { target: '天', steps: ['橫', '橫', '撇', '捺'], hint: '先觀察上方的平衡，再看兩側向外伸展的方向。', meaning: '✍️ 先上面兩橫，再向左右伸展' },
    { target: '王', steps: ['橫', '橫', '豎', '橫'], hint: '比較幾條橫線的間距，再找出貫穿的直線。', meaning: '✍️ 三橫一豎，逐格完成' },
    { target: '火', steps: ['點', '撇', '撇', '捺'], hint: '先找上方小記號的位置，再觀察線條向兩邊散開。', meaning: '✍️ 像火花向兩邊散開', structure: '獨體' },
    { target: '休', steps: ['撇', '豎', '橫', '豎', '撇', '捺'], hint: '看清左右兩組形狀，再按由左至右的結構完成。', meaning: '✍️ 左右結構：人＋木', structure: '左右結構' },
    { target: '林', steps: ['橫', '豎', '撇', '捺', '橫', '豎', '撇', '捺'], hint: '左右兩組形狀相近；先觀察位置，再逐組完成。', meaning: '✍️ 左右結構：木＋木', structure: '左右結構' },
    { target: '好', steps: ['撇點', '撇', '橫折鉤', '橫', '豎', '橫'], hint: '先辨認左右兩邊，再留意兩組線條的起落方向。', meaning: '✍️ 左右結構：女＋子', structure: '左右結構' },
    { target: '花', steps: ['橫', '豎', '豎', '撇', '豎', '撇', '捺'], hint: '先觀察上方與下方的分區，再逐區按筆。', meaning: '✍️ 上下結構：艹＋化', structure: '上下結構' },
    { target: '字', steps: ['點', '點', '橫撇', '橫鉤', '豎鉤', '撇', '點'], hint: '留意上方覆蓋形狀與下方主體的距離，逐筆完成。', meaning: '✍️ 上下結構：宀＋子', structure: '上下結構' },
    { target: '包', steps: ['撇', '橫折鉤', '撇', '豎彎鉤'], hint: '觀察外圍圍住內部的方向，先按外圍線索再完成內部。', meaning: '✍️ 半包圍結構：外框包住內部', structure: '半包圍結構' },
    { target: '回', steps: ['豎', '橫折', '豎', '橫折', '橫'], hint: '先分辨外框和內框，再留意最後如何收口。', meaning: '✍️ 全包圍結構：外框包住內框', structure: '全包圍結構' },
    { target: '明', steps: ['豎', '橫折', '橫', '橫', '撇', '橫折鉤', '橫', '橫'], hint: '先觀察左右兩組形狀，再按位置逐組完成。', meaning: '✍️ 左右結構：日＋月', structure: '左右結構' },
    { target: '河', steps: ['點', '點', '提', '橫', '豎', '橫折', '橫', '豎鉤'], hint: '左邊線索較細密，右邊有框形；先辨認兩側位置。', meaning: '✍️ 左右結構：氵＋可', structure: '左右結構' },
    { target: '苗', steps: ['橫', '豎', '豎', '豎', '橫折', '橫', '豎', '橫'], hint: '先看上方覆蓋與下方框形的分區，再逐區完成。', meaning: '✍️ 上下結構：艹＋田', structure: '上下結構' },
    { target: '早', steps: ['豎', '橫折', '橫', '橫', '豎'], hint: '先觀察上方框形，再找下方延伸的線條。', meaning: '✍️ 上下結構：日＋十', structure: '上下結構' },
    { target: '問', steps: ['點', '豎', '橫折鉤', '豎', '橫折', '橫', '豎', '橫折', '橫', '橫', '豎'], hint: '留意外圍和內部兩個層次，先外後內逐筆檢查。', meaning: '✍️ 半包圍結構：門＋口', structure: '半包圍結構' },
    { target: '近', steps: ['撇', '撇', '撇', '橫', '豎', '點', '橫折折撇'], hint: '先看內部形狀，再觀察左下方延伸的線條方向。', meaning: '✍️ 半包圍結構：斤＋辶', structure: '半包圍結構' },
    { target: '田', steps: ['豎', '橫折', '橫', '豎', '橫'], hint: '先分辨外框和內部交會，再按每一格的提示。', meaning: '✍️ 全包圍結構：外框包住內部', structure: '全包圍結構' },
    { target: '國', steps: ['豎', '橫折', '橫', '撇', '捺', '橫', '豎', '橫折', '橫', '點', '橫'], hint: '先看外圍框形，再處理內部，最後檢查是否收口。', meaning: '✍️ 全包圍結構：囗包住或', structure: '全包圍結構' },
  ];

  const CUSTOM_STROKE_LIBRARY = [
    { target: '五', steps: ['橫', '豎', '橫折', '橫'], hint: '比較上下線條的距離，再留意中間轉折位置。', meaning: '✍️ 先上後下，逐筆完成' },
    { target: '六', steps: ['點', '橫', '撇', '點'], hint: '先觀察上方小記號，再看兩側伸展的方向。', meaning: '✍️ 先看上方，再向左右伸展' },
    { target: '田', steps: ['豎', '橫折', '橫', '豎', '橫'], hint: '先看外框和內部分格，再逐筆按提示。', meaning: '✍️ 外框完成後再分格' },
    { target: '白', steps: ['撇', '豎', '橫折', '橫', '橫'], hint: '先觀察外形，再檢查框內線條的距離。', meaning: '✍️ 先外形，再補裡面' },
    { target: '生', steps: ['撇', '橫', '橫', '豎', '橫'], hint: '先看上方起筆位置，再由上到下逐筆完成。', meaning: '✍️ 由上到下逐筆完成' },
    { target: '字', steps: ['點', '點', '橫撇', '橫鉤', '豎鉤', '撇', '點'], hint: '先觀察上部覆蓋形狀，再處理下方主體。', meaning: '✍️ 先上部件，再下部件' },
    { target: '早', steps: ['豎', '橫折', '橫', '橫', '豎'], hint: '先看上方框形，再找下方延伸的線條。', meaning: '✍️ 上下結構，逐筆完成' },
    { target: '同', steps: ['豎', '橫折鉤', '橫', '豎', '橫折', '橫'], hint: '先分辨外圍和內部兩層，再逐筆完成框形。', meaning: '✍️ 半包圍結構：冂＋一＋口', structure: '半包圍結構' },
  ];

  const savedStrokeTargets = (() => {
    try { return JSON.parse(localStorage.getItem('sen-spld-p1-custom-strokes') || '[]'); } catch (_) { return []; }
  })();
  const savedCustomRounds = savedStrokeTargets.map((target) => CUSTOM_STROKE_LIBRARY.find((item) => item.target === target)).filter(Boolean).map((item) => ({ ...item, prompt: `請按「${item.target}」字的正確筆順選筆劃。`, success: `你完成了「${item.target}」字的筆順。` }));

  const activities = {
    assembly: {
      icon: '🧩',
      title: '部件拼盤',
      description: '把左邊和右邊的部件放好，砌出目標漢字。',
      focus: '字形結構',
      accent: 'violet',
      rounds: [
        { target: '河', guide: '左 + 右', prompt: '從三個部件中，找出兩個部件來拼成「河」。', parts: ['氵', '可', '木'], answer: ['氵', '可'], meaning: '🌊 看字形結構與日常意思', hint: '想一想：圖像提示的是流動液體；再比較左、右兩個位置。' },
        { target: '晴', guide: '左 + 右', prompt: '從三個部件中，找出兩個部件來拼成「晴」。', parts: ['日', '青', '月'], answer: ['日', '青'], meaning: '☀️ 看字形結構與日常意思', hint: '想一想：天氣圖像提供方向；找出一左一右、意思相配的兩塊。' },
        { target: '媽', guide: '左 + 右', prompt: '從三個部件中，找出兩個部件來拼成「媽」。', parts: ['女', '馬', '木'], answer: ['女', '馬'], meaning: '👩 看字形結構與日常意思', hint: '想一想：先看人物圖像，再比較左右兩塊哪一組合適。' },
        { target: '拍', guide: '左 + 右', prompt: '從三個部件中，找出兩個部件來拼成「拍」。', parts: ['扌', '白', '氵'], answer: ['扌', '白'], meaning: '👏 看字形結構與日常意思', hint: '想一想：圖像是手部動作；左邊部件要和這個意思相配。' },
        { target: '花', guide: '上 + 下', prompt: '從三個部件中，找出兩個部件來拼成「花」。', parts: ['艹', '化', '女'], answer: ['艹', '化'], meaning: '🌼 看字形結構與日常意思', hint: '想一想：先看植物圖像，再留意上、下兩個位置。' },
        { target: '請', guide: '左 + 右', prompt: '從三個部件中，找出兩個部件來拼成「請」。', parts: ['訁', '青', '日'], answer: ['訁', '青'], meaning: '💬 看字形結構與日常意思', hint: '想一想：情境和說話有關；比較左右部件的意思及形狀。' },
        { target: '狗', guide: '左 + 右', prompt: '從三個部件中，找出兩個部件來拼成「狗」。', parts: ['犭', '句', '口'], answer: ['犭', '句'], meaning: '🐶 看字形結構與日常意思', hint: '想一想：先看動物圖像，再找與動物線索相配的左側部件。' },
        { target: '姐', guide: '左 + 右', prompt: '從三個部件中，找出兩個部件來拼成「姐」。', parts: ['女', '且', '目'], answer: ['女', '且'], meaning: '👧 看字形結構與日常意思', hint: '想一想：先看人物圖像，再比較左右位置和整體意思。' }
      ]
    },
    spotting: {
      icon: '🔎',
      title: '形近字捉迷藏',
      description: '看句子和意思提示，找出藏起來的正確字。',
      focus: '視覺細節辨析',
      accent: 'amber',
      rounds: [
        { sentence: '天氣很好，今天是＿＿天。', target: '晴', choices: ['晴', '情', '請'], hint: '先看句子說的是天氣，再比較三個字左邊的部件。', meaning: '☀️ 有太陽的天氣' },
        { sentence: '小明口渴，想＿＿水。', target: '喝', choices: ['喝', '渴', '竭'], hint: '想一想這是身體做的動作；再留意和嘴巴有關的部件。', meaning: '🥤 用嘴巴喝水' },
        { sentence: '星期六和星期日是週＿＿。', target: '末', choices: ['未', '末', '朱'], hint: '句子說的是一星期的最後兩天；再放大比較上、下兩橫的位置。', meaning: '📅 一星期最後的日子' },
        { sentence: '我每天都會和＿＿媽說早晨。', target: '媽', choices: ['媽', '馬', '嗎'], hint: '先找稱呼家人的詞，再比較左邊部件和右邊部件。', meaning: '👩 女性家人' },
        { sentence: '小朋友在＿＿邊看見很多水。', target: '河', choices: ['河', '何', '可'], hint: '先看句子中的地方和水的線索，再比較左邊部件。', meaning: '🌊 有水流過的地方' },
        { sentence: '花園裡有一朵紅色的＿＿。', target: '花', choices: ['花', '化', '華'], hint: '句子說的是植物；再比較字頂部的部件和下面的字形。', meaning: '🌼 植物開出的花朵' },
        { sentence: '音樂一開始，大家一起＿＿手。', target: '拍', choices: ['拍', '怕', '伯'], hint: '先看「手」提示的動作，再比較三個字左邊的部件。', meaning: '👏 用手發出聲音' },
        { sentence: '下雨時，記得帶＿＿出門。', target: '傘', choices: ['傘', '散', '山'], hint: '先看下雨時的用途，再比較三個字的部件和字形。', meaning: '☂️ 下雨時的用品' }
      ]
    },
    rhyme: {
      icon: '🔊', title: '聲韻密碼鎖', description: '聽一聽，找出第一個聲音相同的字。', focus: '聲韻覺識', accent: 'teal',
      rounds: [
        { listen: '花', prompt: '聽「花」，找第一個聲音一樣的字。', target: '火', choices: ['火', '馬', '書'], hint: '按朗讀後，先比較每個選項開頭的聲音；可以慢讀第一下再重聽。', meaning: '👂 先聽第一個聲音', success: '「花」和「火」的第一個聲音一樣。' },
        { listen: '高', prompt: '聽「高」，找第一個聲音一樣的字。', target: '歌', choices: ['歌', '花', '書'], hint: '不要急着看字形；逐個聽選項的開頭，再找聲音家族。', meaning: '👂 先聽第一個聲音', success: '「高」和「歌」的第一個聲音一樣。' },
        { listen: '米', prompt: '聽「米」，找第一個聲音一樣的字。', target: '馬', choices: ['馬', '花', '書'], hint: '把參考字和每個選項都慢慢讀，留意第一下聲音是否相同。', meaning: '👂 先聽第一個聲音', success: '「米」和「馬」的第一個聲音一樣。' },
        { listen: '書', prompt: '聽「書」，找第一個聲音一樣的字。', target: '水', choices: ['水', '馬', '花'], hint: '先聽參考字，再逐張字卡比較開頭聲音；不必比較意思。', meaning: '👂 先聽第一個聲音', success: '「書」和「水」的第一個聲音一樣。' },
        { listen: '東', prompt: '聽「東」，找第一個聲音一樣的字。', target: '多', choices: ['多', '花', '書'], hint: '慢讀每個選項的第一下，找與參考字開頭相近的一張。', meaning: '👂 先聽第一個聲音', success: '「東」和「多」的第一個聲音一樣。' },
        { listen: '風', prompt: '聽「風」，找第一個聲音一樣的字。', target: '飛', choices: ['飛', '馬', '書'], hint: '可重聽參考字兩次，再用耳朵比較三張字卡的開頭。', meaning: '👂 先聽第一個聲音', success: '「風」和「飛」的第一個聲音一樣。' },
        { listen: '手', prompt: '聽「手」，找第一個聲音一樣的字。', target: '山', choices: ['山', '花', '馬'], hint: '先遮住字義，專心聽開頭聲音；需要時按朗讀再試。', meaning: '👂 先聽第一個聲音', success: '「手」和「山」的第一個聲音一樣。' },
        { listen: '口', prompt: '聽「口」，找第一個聲音一樣的字。', target: '海', choices: ['海', '花', '書'], hint: '逐個選項慢讀，找第一下聲音與參考字相同的一張。', meaning: '👂 先聽第一個聲音', success: '「口」和「海」的第一個聲音一樣。' }
      ]
    },
    stroke: {
      icon: '✍️', title: '筆劃拼圖', description: '按正確筆順點選筆劃，讓字形慢慢出現。', focus: '筆順與動覺連結', accent: 'blue',
      rounds: [
        { target: '人', prompt: '請按「人」字的正確筆順選筆劃。', steps: ['撇', '捺'], hint: '想像兩條線由上向下分開；先觀察左右方向，每次只選一筆。', meaning: '✍️ 每次只按一筆', success: '你完成了「人」字的筆順。' },
        { target: '口', prompt: '請按「口」字的正確筆順選筆劃。', steps: ['豎', '橫折', '橫'], hint: '先看外框的起點和轉角，完成一圈後再檢查底部有沒有封好。', meaning: '✍️ 每次只按一筆', success: '你完成了「口」字的筆順。' },
        { target: '木', prompt: '請按「木」字的正確筆順選筆劃。', steps: ['橫', '豎', '撇', '捺'], hint: '先留意中央交叉位置，再觀察左右伸展的兩條線。', meaning: '✍️ 每次只按一筆', success: '你完成了「木」字的筆順。' },
        { target: '大', prompt: '請按「大」字的正確筆順選筆劃。', steps: ['橫', '撇', '捺'], hint: '先找字形的主幹，再觀察兩邊向外伸展的方向。', meaning: '✍️ 每次只按一筆', success: '你完成了「大」字的筆順。' },
        { target: '日', prompt: '請按「日」字的正確筆順選筆劃。', steps: ['豎', '橫折', '橫', '橫'], hint: '先觀察外框的走向，再完成框內的短線；每次只按一筆。', meaning: '✍️ 每次只按一筆', success: '你完成了「日」字的筆順。' },
        { target: '土', prompt: '請按「土」字的正確筆順選筆劃。', steps: ['橫', '豎', '橫'], hint: '比較上下兩條線的長短，再找出中間交會的位置。', meaning: '✍️ 每次只按一筆', success: '你完成了「土」字的筆順。' },
        { target: '山', prompt: '請按「山」字的正確筆順選筆劃。', steps: ['豎', '豎折', '豎'], hint: '先辨認中間較高的位置，再觀察兩側線條的方向。', meaning: '✍️ 每次只按一筆', success: '你完成了「山」字的筆順。' },
        { target: '十', prompt: '請按「十」字的正確筆順選筆劃。', steps: ['橫', '豎'], hint: '先找兩條線的交會點，按示範逐筆完成，不要一次按兩筆。', meaning: '✍️ 每次只按一筆', success: '你完成了「十」字的筆順。' },
        ...STROKE_LIBRARY.map((item) => ({ ...item, prompt: `請按「${item.target}」字的正確筆順選筆劃。`, success: `你完成了「${item.target}」字的筆順。` })),
        ...savedCustomRounds
      ]
    },
    triple: {
      icon: '🖼️', title: '圖文音三連配對', description: '看圖、聽語音，再選正確的正體字詞。', focus: '形音意多感官連結', accent: 'pink',
      rounds: [
        { picture: '🍎', pictureLabel: '紅色水果', visualClue: '可以切開來吃，放在水果籃。', audio: '蘋果', prompt: '水果圖卡出現了；看顏色、聽粵語，再找字詞。', target: '蘋果', choices: ['蘋果', '平果', '評果'], hint: '先看顏色和用途，再用粵語聲音核對字形。', meaning: '🍎 紅色水果 · 蘋果' },
        { picture: '📚', pictureLabel: '一疊書', visualClue: '可以翻開來閱讀，放在書架。', audio: '圖書', prompt: '書架上的物品要配字；先想用途，再聽粵語詞語。', target: '圖書', choices: ['圖書', '途書', '圖輸'], hint: '看圖中物品的用途，再留意聽到的聲音。', meaning: '📚 閱讀用品 · 圖書' },
        { picture: '☂️', pictureLabel: '雨傘', visualClue: '下雨時打開，放在門口。', audio: '雨傘', prompt: '雨天用品要找對字；看用途，再比較聲音和字形。', target: '雨傘', choices: ['雨傘', '雨散', '雨山'], hint: '先看天氣和用品用途，再比較聽到的聲音與字形。', meaning: '☂️ 下雨用品 · 雨傘' },
        { picture: '🐶', pictureLabel: '小狗', visualClue: '有四隻腳，會汪汪叫。', audio: '小狗', prompt: '聽一聽叫聲，再用圖像和字形找出動物名稱。', target: '小狗', choices: ['小狗', '小句', '小勾'], hint: '先用叫聲和外形確認動物，再用粵語聲音核對字形。', meaning: '🐶 小動物 · 小狗' },
        { picture: '☀️', pictureLabel: '太陽', visualClue: '白天在天空發光，帶來光和暖。', audio: '太陽', prompt: '天空線索很明顯；看光和暖，再核對粵語字音。', target: '太陽', choices: ['太陽', '大陽', '太樣'], hint: '先看天空中的光和暖，再用粵語聲音比較相近字形。', meaning: '☀️ 天空景物 · 太陽' },
        { picture: '🚌', pictureLabel: '巴士', visualClue: '有車輪，可以載人上學或出門。', audio: '巴士', prompt: '交通工具圖卡要配字；留意車輪、用途和粵語讀音。', target: '巴士', choices: ['巴士', '把士', '巴示'], hint: '先看車輪和載人用途，再用粵語聲音比較字形。', meaning: '🚌 交通工具 · 巴士' },
        { picture: '🧸', pictureLabel: '玩具熊', visualClue: '可以拿來玩，不是上課用的文具。', audio: '玩具', prompt: '這件物品是用來做甚麼？想清楚後，再聽聲音選字。', target: '玩具', choices: ['玩具', '完具', '玩句'], hint: '先看物品用途，排除上課文具，再用聲音核對字形。', meaning: '🧸 玩樂物品 · 玩具' },
        { picture: '🥛', pictureLabel: '一杯牛奶', visualClue: '白色飲品，可以倒進杯子飲用。', audio: '牛奶', prompt: '飲品圖卡要找正字；看顏色和用途，再核對聲音。', target: '牛奶', choices: ['牛奶', '午奶', '牛乃'], hint: '先看飲品顏色和用途，再用粵語聲音比較字形。', meaning: '🥛 飲品 · 牛奶' }
      ]
    },
    radical: {
      icon: '🧺', title: '部首歸類大作戰', description: '看意思與部件提示，把漢字放進合適的部首籃子。', focus: '部首規律與字義連結', accent: 'green',
      rounds: [
        { character: '拍', picture: '👏', prompt: '「拍」字和手部動作有關，送到哪個部首籃子？', target: '扌', choices: ['扌', '氵', '艹'], hint: '先看動作和圖像，再比較字的左邊部件與三個籃子。', meaning: '✋ 手部動作字', success: '答對了！「拍」有提手旁，和手部動作有關。' },
        { character: '河', picture: '🌊', prompt: '「河」字和水有關，送到哪個部首籃子？', target: '氵', choices: ['氵', '扌', '艹'], hint: '先找和流動液體有關的線索，再觀察字的左側形狀。', meaning: '💧 水相關字', success: '答對了！「河」有三點水，和水有關。' },
        { character: '花', picture: '🌼', prompt: '「花」字和植物有關，送到哪個部首籃子？', target: '艹', choices: ['艹', '扌', '氵'], hint: '先看圖和字義，再比較字頂部像不像植物相關部件。', meaning: '🌱 植物相關字', success: '答對了！「花」有草字頭，和植物有關。' },
        { character: '晴', picture: '☀️', prompt: '「晴」字和太陽有關，送到哪個部首籃子？', target: '日', choices: ['日', '氵', '扌'], hint: '先由天氣圖像找方向，再觀察字左邊的部件與字義是否相配。', meaning: '☀️ 太陽相關字', success: '答對了！「晴」有日字旁，和太陽有關。' },
        { character: '林', picture: '🌲', prompt: '「林」字和樹木有關，送到哪個部首籃子？', target: '木', choices: ['木', '艹', '女'], hint: '先想像字義中的樹，再看看字內有沒有重複的相關部件。', meaning: '🌳 樹木相關字', success: '答對了！「林」有木字，和樹木有關。' },
        { character: '媽', picture: '👩', prompt: '「媽」字和女性家人有關，送到哪個部首籃子？', target: '女', choices: ['女', '扌', '口'], hint: '先由人物圖像和字義作判斷，再比較字左邊三個部件的形狀。', meaning: '👩 女性家人字', success: '答對了！「媽」有女字旁。' },
        { character: '喝', picture: '🥤', prompt: '「喝」字和嘴巴動作有關，送到哪個部首籃子？', target: '口', choices: ['口', '氵', '日'], hint: '先看這個動作要用身體哪個位置，再找相應的字形線索。', meaning: '👄 嘴巴動作字', success: '答對了！「喝」有口字旁。' },
        { character: '狗', picture: '🐶', prompt: '「狗」字和動物有關，送到哪個部首籃子？', target: '犭', choices: ['犭', '艹', '扌'], hint: '先看動物圖像，再比較字左邊哪個部件帶有動物線索。', meaning: '🐾 動物相關字', success: '答對了！「狗」有反犬旁，和動物有關。' }
      ]
    },
    train: {
      icon: '🚂', title: '詞語接龍列車', description: '看尾字和意思，選出可以接上車廂的詞語。', focus: '詞彙提取與工作記憶', accent: 'violet',
      rounds: [
        { sentence: '「雨＿＿」後面最適合接哪個字，組成和天氣有關的詞？', target: '傘', choices: ['傘', '筆', '床'], hint: '想一想：天氣轉壞時，哪件用品可以遮住上面的雨？', meaning: '🌧️ 雨＋傘＝雨傘', success: '答對了！雨傘已經接上列車。' },
        { sentence: '「書＿＿」後面最適合接哪個字，組成放課本的詞？', target: '包', choices: ['包', '花', '山'], hint: '想一想：上課時，課本通常放在哪種攜帶用品裏？', meaning: '🎒 書＋包＝書包', success: '答對了！書包已經接上列車。' },
        { sentence: '「校＿＿」後面最適合接哪個字，組成上課的地方？', target: '園', choices: ['園', '車', '水'], hint: '想一想：同學每天回到哪個地方上課和活動？', meaning: '🏫 校＋園＝校園', success: '答對了！校園已經接上列車。' },
        { sentence: '「手＿＿」後面最適合接哪個字，組成保暖用品？', target: '套', choices: ['套', '紙', '口'], hint: '想一想：天冷時，甚麼用品可以包住雙手保暖？', meaning: '🧤 手＋套＝手套', success: '答對了！手套已經接上列車。' },
        { sentence: '「火＿＿」後面最適合接哪個字，組成交通工具？', target: '車', choices: ['車', '山', '花'], hint: '想一想：哪種交通工具可以載人到不同地方？', meaning: '🚆 火＋車＝火車', success: '答對了！火車已經接上列車。' },
        { sentence: '「圖＿＿」後面最適合接哪個字，組成可以閱讀的物品？', target: '書', choices: ['書', '雨', '手'], hint: '想一想：可以翻開來閱讀、也可放在架上的物品是甚麼？', meaning: '📚 圖＋書＝圖書', success: '答對了！圖書已經接上列車。' },
        { sentence: '「花＿＿」後面最適合接哪個字，組成開滿植物的地方？', target: '園', choices: ['園', '筆', '車'], hint: '想一想：有很多植物和花朵的戶外地方可以怎樣稱呼？', meaning: '🌷 花＋園＝花園', success: '答對了！花園已經接上列車。' },
        { sentence: '「水＿＿」後面最適合接哪個字，組成用來喝水的物品？', target: '杯', choices: ['杯', '袋', '門'], hint: '想一想：喝水時，哪種容器可以盛住飲品？', meaning: '🥤 水＋杯＝水杯', success: '答對了！水杯已經接上列車。' }
      ]
    },
    semantic: {
      icon: '🏝️', title: '語意分類島', description: '看詞語意思，把它送到合適的分類小島。', focus: '語意網絡與詞彙組織', accent: 'green',
      rounds: [
        { sentence: '「蘋果」應該送到哪一個分類小島？', target: '水果', choices: ['水果', '動物', '文具'], hint: '想一想：它可以吃，通常由樹上摘下來。', meaning: '🍎 看意思分類', success: '答對了！蘋果來到水果島。' },
        { sentence: '「小狗」應該送到哪一個分類小島？', target: '動物', choices: ['動物', '交通工具', '衣服'], hint: '想一想：它有四隻腳，會走動和發出叫聲。', meaning: '🐶 看意思分類', success: '答對了！小狗來到動物島。' },
        { sentence: '「鉛筆」應該送到哪一個分類小島？', target: '文具', choices: ['文具', '水果', '家具'], hint: '想一想：上課時可以用它寫字和畫畫。', meaning: '✏️ 看意思分類', success: '答對了！鉛筆來到文具島。' },
        { sentence: '「巴士」應該送到哪一個分類小島？', target: '交通工具', choices: ['交通工具', '植物', '食物'], hint: '想一想：它有車輪，可以載人到不同地方。', meaning: '🚌 看意思分類', success: '答對了！巴士來到交通工具島。' },
        { sentence: '「雨傘」應該送到哪一個分類小島？', target: '日用品', choices: ['日用品', '動物', '水果'], hint: '想一想：天氣下雨時，人們會帶着它遮雨。', meaning: '☂️ 看意思分類', success: '答對了！雨傘來到日用品島。' },
        { sentence: '「玫瑰」應該送到哪一個分類小島？', target: '植物', choices: ['植物', '文具', '交通工具'], hint: '想一想：它會生根、長葉，還會開出花朵。', meaning: '🌹 看意思分類', success: '答對了！玫瑰來到植物島。' },
        { sentence: '「牛奶」應該送到哪一個分類小島？', target: '飲品', choices: ['飲品', '家具', '衣服'], hint: '想一想：它是可以倒進杯裏飲用的白色液體。', meaning: '🥛 看意思分類', success: '答對了！牛奶來到飲品島。' },
        { sentence: '「外套」應該送到哪一個分類小島？', target: '衣服', choices: ['衣服', '食物', '動物'], hint: '想一想：天氣寒冷時，可以穿在身上保暖。', meaning: '🧥 看意思分類', success: '答對了！外套來到衣服島。' }
      ]
    },
    numberline: {
      icon: '🔢', title: '數字跳格子', description: '在清楚數線上慢慢向前或向後跳，找出答案。', focus: '數感與心理數線', accent: 'blue',
      rounds: [
        { sentence: '從 2 向前跳 3 格，會到哪個數字？', target: '5', choices: ['5', '3', '6'], hint: '由起點向右逐格跳三次，每跳一格就讀一次數線。', meaning: '2 ＋ 3', success: '答對了！你跳到 5。' },
        { sentence: '從 7 向後跳 2 格，會到哪個數字？', target: '5', choices: ['5', '6', '9'], hint: '由起點向左逐格跳兩次，不要把起點當成第一格。', meaning: '7 － 2', success: '答對了！你跳到 5。' },
        { sentence: '從 4 向前跳 4 格，會到哪個數字？', target: '8', choices: ['8', '7', '9'], hint: '向右移動四格；每完成一格，手指便跟着數線前進。', meaning: '4 ＋ 4', success: '答對了！你跳到 8。' },
        { sentence: '從 9 向後跳 3 格，會到哪個數字？', target: '6', choices: ['6', '7', '12'], hint: '向左移動三格；先指出起點，再逐格向後數。', meaning: '9 － 3', success: '答對了！你跳到 6。' },
        { sentence: '從 1 向前跳 6 格，會到哪個數字？', target: '7', choices: ['7', '6', '8'], hint: '向右逐格移動六次，可以用手指或小棋子記住走過的格數。', meaning: '1 ＋ 6', success: '答對了！你跳到 7。' },
        { sentence: '從 10 向後跳 4 格，會到哪個數字？', target: '6', choices: ['6', '5', '14'], hint: '向左逐格移動四次，完成後再讀停留位置。', meaning: '10 － 4', success: '答對了！你跳到 6。' },
        { sentence: '從 3 向前跳 5 格，會到哪個數字？', target: '8', choices: ['8', '7', '9'], hint: '向右跳五次；可以每完成一跳便輕按一下數線。', meaning: '3 ＋ 5', success: '答對了！你跳到 8。' },
        { sentence: '從 8 向後跳 5 格，會到哪個數字？', target: '3', choices: ['3', '4', '13'], hint: '向左跳五次；數清楚步數後，才選停留的數字。', meaning: '8 － 5', success: '答對了！你跳到 3。' }
      ]
    },
    sentenceTrain: {
      icon: '📝', title: '句子重組小火車', description: '比較三個短句，選出詞序清楚的一句。', focus: '句法意識與句子理解', accent: 'amber',
      rounds: [
        { sentence: '把「小明、操場、跑步」排成最清楚的句子。', target: '小明在操場跑步。', choices: ['小明在操場跑步。', '操場小明跑步在。', '跑步小明在操場。'], hint: '先找誰：小明；再找在哪裏：操場；最後是做甚麼：跑步。', meaning: '🚂 誰＋在哪裏＋做甚麼', success: '答對了！句子列車排得很清楚。' },
        { sentence: '姐姐在哪裏做甚麼？選一列意思清楚的車廂。', target: '姐姐在房間看書。', choices: ['姐姐在房間看書。', '房間姐姐看書在。', '看書姐姐房間在。'], hint: '姐姐是誰，房間是地點，看書是動作。', meaning: '🚂 誰＋在哪裏＋做甚麼', success: '答對了！句子列車排得很清楚。' },
        { sentence: '找出能清楚說明爸爸煮飯地點的一句。', target: '爸爸在廚房煮飯。', choices: ['爸爸在廚房煮飯。', '煮飯爸爸廚房在。', '廚房煮飯在爸爸。'], hint: '爸爸做煮飯這個動作，地點在廚房。', meaning: '🚂 誰＋在哪裏＋做甚麼', success: '答對了！句子列車排得很清楚。' },
        { sentence: '小美上學前帶了甚麼？選排列正確的句子。', target: '小美帶雨傘上學。', choices: ['小美帶雨傘上學。', '雨傘小美上學帶。', '上學帶小美雨傘。'], hint: '先找小美，再找她帶甚麼和要去哪裏。', meaning: '🚂 誰＋帶甚麼＋做甚麼', success: '答對了！句子列車排得很清楚。' },
        { sentence: '老師向同學提出了哪個清楚要求？', target: '老師請同學安靜排隊。', choices: ['老師請同學安靜排隊。', '同學老師排隊安靜請。', '安靜老師請排隊同學。'], hint: '老師是提出要求的人，同學是要做事的人。', meaning: '🚂 誰＋請誰＋做甚麼', success: '答對了！句子列車排得很清楚。' },
        { sentence: '把一起做的課堂工作排成一句順暢的話。', target: '我們一起整理課本。', choices: ['我們一起整理課本。', '課本一起我們整理。', '整理我們課本一起。'], hint: '我們是做事的人，整理是動作，課本是物品。', meaning: '🚂 誰＋做甚麼＋甚麼', success: '答對了！句子列車排得很清楚。' },
        { sentence: '弟弟最喜歡的食物是甚麼？選詞序正確的一句。', target: '弟弟喜歡吃蘋果。', choices: ['弟弟喜歡吃蘋果。', '蘋果弟弟吃喜歡。', '喜歡蘋果弟弟吃。'], hint: '弟弟是人物，吃是動作，蘋果是食物。', meaning: '🚂 誰＋做甚麼＋甚麼', success: '答對了！句子列車排得很清楚。' },
        { sentence: '媽媽正在協助我找甚麼？選最清楚的句子。', target: '媽媽幫我找水樽。', choices: ['媽媽幫我找水樽。', '水樽媽媽我找幫。', '幫水樽媽媽找我。'], hint: '媽媽是幫忙的人，水樽是要找的物品。', meaning: '🚂 誰＋幫誰＋做甚麼', success: '答對了！句子列車排得很清楚。' }
      ]
    }
  };

  let active = null;
  let roundIndex = 0;
  let selectedParts = ['', ''];
  let draggedPart = null;
  let selectedStrokes = [];
  let strokeOptions = [];
  let result = { correct: 0, retries: 0, hints: 0 };
  let completed = false;
  let speechRun = 0;

  function speak(text) {
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== 'function') return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace(/[「」＿＿]/g, ''));
    utterance.lang = 'zh-HK';
    utterance.rate = 0.72;
    const voices = window.speechSynthesis.getVoices?.() || [];
    utterance.voice = voices.find((voice) => voice.lang?.toLowerCase() === 'zh-hk') || voices.find((voice) => voice.lang?.toLowerCase().startsWith('zh')) || null;
    window.speechSynthesis.speak(utterance);
  }

  function speakTriple(round, button) {
    const status = document.querySelector('.spld-triple-status');
    const run = ++speechRun;
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== 'function') {
      if (status) status.textContent = '裝置未提供語音；可以照看圖和字形作答。';
      button?.classList.remove('is-speaking');
      return;
    }
    button.disabled = true;
    button.classList.add('is-speaking');
    if (status) status.textContent = '正在朗讀「' + round.audio + '」⋯⋯';
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(round.audio);
    utterance.lang = 'zh-HK';
    utterance.rate = 0.72;
    const voices = window.speechSynthesis.getVoices?.() || [];
    utterance.voice = voices.find((voice) => voice.lang?.toLowerCase() === 'zh-hk') || voices.find((voice) => voice.lang?.toLowerCase().startsWith('zh')) || null;
    const finish = (message) => {
      if (run !== speechRun) return;
      button.disabled = false;
      button.classList.remove('is-speaking');
      if (status) status.textContent = message;
    };
    utterance.onstart = () => { if (run === speechRun && status) status.textContent = '正在朗讀「' + round.audio + '」⋯⋯'; };
    utterance.onend = () => finish('已讀完；可以再聽一次或按字詞。');
    utterance.onerror = () => finish('語音未能播放；可以照看圖和字形作答。');
    window.speechSynthesis.speak(utterance);
  }

  // 筆順卡不使用隨機洗牌：同一關每次開啟都應顯示相同的非正確順序，
  // 既方便課堂重試與畫面稽核，也不會把正確筆順直接排出來。
  const STROKE_OPTION_ORDERS = [
    [1, 0, 2, 3], [2, 0, 1, 3], [1, 3, 0, 2], [2, 1, 0, 3],
    [3, 0, 2, 1], [1, 2, 0, 3], [2, 0, 1, 3], [1, 0, 3, 2]
  ];

  function makeStrokeOptions(steps) {
    const order = STROKE_OPTION_ORDERS[roundIndex] || [1, 0, 2, 3];
    const indices = [...new Set([...order, ...steps.map((_, index) => index)])].filter((index) => index < steps.length);
    return indices
      .map((index) => ({ id: `${steps[index]}-${index + 1}`, label: steps[index] }));
  }

  function closeLab() {
    window.speechSynthesis?.cancel();
    document.querySelector('.spld-p1-lab-backdrop')?.remove();
  }

  function currentRound() {
    return active.rounds[roundIndex];
  }

  function displayedChoices(round) {
    const choices = [...(round.choices || [])];
    const pattern = ANSWER_POSITION_PATTERNS[active && Object.keys(activities).find((key) => activities[key] === active)];
    const targetPosition = pattern?.[roundIndex];
    const targetIndex = choices.indexOf(round.target);
    if (targetPosition === undefined || targetIndex < 0 || targetPosition >= choices.length) return choices;
    const ordered = Array(choices.length);
    ordered[targetPosition] = round.target;
    let sourceIndex = 0;
    for (let index = 0; index < ordered.length; index += 1) {
      if (index === targetPosition) continue;
      while (sourceIndex === targetIndex) sourceIndex += 1;
      ordered[index] = choices[sourceIndex];
      sourceIndex += 1;
    }
    return ordered;
  }

  function spottingVisual(choice) {
    const icons = {
      '晴':'☀️', '情':'❤️', '請':'💬', '喝':'🥤', '渴':'💧', '竭':'🏜️',
      '未':'❓', '末':'📍', '朱':'🎨', '媽':'👩', '馬':'🐎', '嗎':'❓',
      '河':'🌊', '何':'🤔', '可':'✅', '花':'🌼', '化':'✨', '華':'🎊',
      '拍':'👏', '怕':'😨', '伯':'👨', '傘':'☂️', '散':'🌀', '山':'⛰️'
    };
    return `<span class="spld-spotting-icon" aria-hidden="true">${icons[String(choice)] || '🔤'}</span>`;
  }

  function trainPrefix(round) {
    return round.sentence.match(/「([^＿＿]+)＿＿/)?.[1] || '';
  }

  function semanticVisual(choice) {
    const icons = { '水果': '🍎', '動物': '🐾', '文具': '✏️', '家具': '🪑', '交通工具': '🚌', '植物': '🌱', '食物': '🍱', '日用品': '🧺', '飲品': '🥛', '衣服': '🧥' };
    return icons[String(choice)] || '🏝️';
  }

  function numberlineVisual(round) {
    const match = round.sentence.match(/從 (\d+) 向(前|後)跳 (\d+) 格/);
    if (!match) return '';
    const [, start, direction, jumps] = match;
    const startNumber = Number(start);
    const cells = Array.from({ length: 13 }, (_, value) => `<span class="spld-number-cell ${value === startNumber ? 'start' : ''}">${value}</span>`).join('');
    return `<div class="spld-numberline-wrap" role="img" aria-label="數線 0 至 12，起點 ${start}，向${direction}跳 ${jumps} 格"><div class="spld-numberline-axis">${cells}</div><div class="spld-numberline-direction"><strong>${direction === '前' ? '→ 向前' : '← 向後'}</strong><span>由 ${start} 開始 · ${jumps} 格</span></div></div>`;
  }

  function strokeVisual(label) {
    const marks = { '橫': '一', '豎': '丨', '撇': '丿', '捺': '㇏', '橫折': '㇕', '豎折': '㇑', '撇點': '丿丶', '橫折鉤': '㇆', '豎彎鉤': '乚', '橫撇': '㇇', '橫鉤': '乛' };
    const arrows = { '橫': '→', '豎': '↓', '撇': '↙', '捺': '↘', '橫折': '↘', '豎折': '↘', '撇點': '↙↘', '橫折鉤': '↘↷', '豎彎鉤': '↓↷', '橫撇': '→↙', '橫鉤': '→↷' };
    const extraMarks = { '豎鉤': '亅', '點': '丶' };
    const extraArrows = { '豎鉤': '↓↷', '點': '↘' };
    return `<span class="spld-stroke-glyph" aria-hidden="true"><b>${marks[String(label)] || extraMarks[String(label)] || '✦'}</b><i>${arrows[String(label)] || extraArrows[String(label)] || '·'}</i></span>`;
  }

  function rhymeVisual(choice) {
    const starts = { '火':'f', '花':'f', '歌':'g', '高':'g', '馬':'m', '米':'m', '書':'s', '水':'s', '多':'d', '東':'d', '飛':'f', '風':'f', '山':'s', '手':'s', '海':'h', '口':'h' };
    const start = starts[String(choice)] || '?';
    return `<span class="spld-rhyme-card" aria-label="聲音家族 ${start}"><i>${start}</i><b>${choice}</b></span>`;
  }

  function displayedAssemblyParts(round) {
    const order = ASSEMBLY_PART_ORDERS[roundIndex] || [0, 1, 2];
    return order.map((index) => round.parts[index]);
  }

  function labShell(content) {
    return `<div class="spld-p1-lab-backdrop" role="presentation"><section class="spld-p1-lab" role="dialog" aria-modal="true" aria-label="初小讀寫實驗室"><button class="spld-lab-close" type="button" aria-label="關閉初小讀寫實驗室">×</button>${content}</section></div>`;
  }

  function menuMarkup() {
    return labShell(`<div class="spld-lab-heading"><span class="spld-lab-kicker">初小 P.1–P.3 · SpLD</span><h2>初小讀寫實驗室</h2><p>先選一項短練習。可以慢慢做、重聽規則、看提示或隨時離開。</p></div><div class="spld-lab-choice-row">${Object.entries(activities).map(([key, activity]) => `<button class="spld-lab-activity-card ${activity.accent}" type="button" data-activity="${key}"><span class="spld-lab-icon">${activity.icon}</span><strong>${activity.title}</strong><small>${activity.description}</small><em>約 2–3 分鐘</em></button>`).join('')}</div><aside class="spld-lab-low-pressure"><strong>可以這樣參與：</strong><span>👀 先看示範</span><span>👆 點選答案</span><span>🔊 重聽規則</span><span>💡 使用提示</span></aside>`);
  }

  function openMenu() {
    closeLab();
    document.body.insertAdjacentHTML('beforeend', menuMarkup());
    document.querySelector('.spld-lab-close')?.addEventListener('click', closeLab);
    document.querySelectorAll('[data-activity]').forEach((button) => button.addEventListener('click', () => startActivity(button.dataset.activity)));
  }

  function feedback(message, type = '') {
    const panel = document.querySelector('#spldLabFeedback');
    if (!panel) return;
    panel.className = `spld-lab-feedback ${type}`;
    panel.textContent = message;
  }

  function renderRound() {
    window.speechSynthesis?.cancel();
    speechRun += 1;
    const round = currentRound();
    const total = active.rounds.length;
    const progress = `<div class="spld-lab-progress"><span>第 ${roundIndex + 1} / ${total} 關</span><div><i style="width:${((roundIndex + 1) / total) * 100}%"></i></div></div>`;
    const tools = `<div class="spld-lab-tools"><button type="button" id="spldLabRead">🔊 朗讀規則</button><button type="button" id="spldLabHint">💡 看提示</button>${active === activities.stroke ? '<button type="button" id="spldStrokeLibrary">🗂️ 自訂字庫</button>' : ''}<button type="button" id="spldLabBack">← 換一項練習</button></div>`;
    let activityMarkup = '';
    const radicalBaskets = { '扌': ['✋', '手部動作'], '氵': ['💧', '水相關'], '艹': ['🌱', '植物相關'], '日': ['☀️', '太陽相關'], '木': ['🌳', '樹木相關'], '女': ['👩', '女性家人'], '口': ['👄', '嘴巴動作'], '犭': ['🐾', '動物相關'] };

    if (active === activities.assembly) {
      const slotLabels = round.guide.includes('上') ? ['上面', '下面'] : ['左邊', '右邊'];
      const placementInstruction = round.guide.includes('上') ? '把部件拖到上面或下面的位置；或先按一個部件，系統會放到合適的位置。' : '把部件拖到左右位置；或先按一個部件，系統會放到合適的位置。';
      activityMarkup = `<div class="spld-assembly-guide"><span>目標字</span><strong>${round.target}</strong><small>${round.guide} 結構</small></div><p class="spld-lab-prompt">${round.prompt}</p><p class="spld-lab-meaning">${round.meaning}</p><div class="spld-assembly-slots" aria-label="部件拼盤"><button type="button" class="spld-part-slot" data-slot="0" data-sen-drop-zone="part"><span>${slotLabels[0]}</span><strong>${selectedParts[0] || '？'}</strong></button><span class="spld-plus">＋</span><button type="button" class="spld-part-slot" data-slot="1" data-sen-drop-zone="part"><span>${slotLabels[1]}</span><strong>${selectedParts[1] || '？'}</strong></button></div><p class="spld-lab-instruction">${placementInstruction}</p><div class="spld-part-bank">${displayedAssemblyParts(round).map((part) => `<button type="button" class="spld-part-piece ${selectedParts.includes(part) ? 'used' : ''}" data-part="${part}" draggable="${!selectedParts.includes(part)}" data-sen-drag-source ${selectedParts.includes(part) ? 'disabled' : ''}>${part}</button>`).join('')}</div>`;
    } else if (active === activities.stroke) {
      activityMarkup = `<div class="spld-stroke-target"><span>目標字</span><strong>${round.target}</strong><small>${round.steps.length} 筆 · ${round.structure || (roundIndex < 8 ? '基礎字庫' : '預設字庫')}</small></div><p class="spld-lab-prompt">${round.prompt}</p><p class="spld-lab-meaning">${round.meaning}</p><div class="spld-stroke-slots">${round.steps.map((_, index) => `<div class="spld-stroke-slot ${selectedStrokes[index] ? 'filled' : ''}"><b>${index + 1}</b>${selectedStrokes[index] ? strokeVisual(selectedStrokes[index].label) : '<span class="spld-stroke-empty">？</span>'}<strong>${selectedStrokes[index]?.label || '等待一筆'}</strong></div>`).join('')}</div><div class="spld-stroke-path" aria-label="已完成的筆劃路線">${round.steps.map((_, index) => selectedStrokes[index] ? `<span class="on">${strokeVisual(selectedStrokes[index].label)}</span>` : '<span>○</span>').join('')}</div><p class="spld-stroke-clue">👆 每按一筆，字形路線會亮起；先看方向，再按下一筆。</p><div class="spld-stroke-options">${strokeOptions.map((step) => { const used = selectedStrokes.some((selected) => selected.id === step.id); return `<button type="button" class="spld-stroke-option ${used ? 'used' : ''}" data-stroke="${step.id}" ${used ? 'disabled' : ''} aria-label="選擇第 ${step.id.split('-').at(-1)} 個「${step.label}」筆劃">${strokeVisual(step.label)}<strong>${step.label}</strong></button>`; }).join('')}</div>`;
    } else if (active === activities.triple) {
      activityMarkup = `<div class="spld-triple-scene"><div class="spld-triple-picture-card"><span class="spld-triple-picture" role="img" aria-label="${round.pictureLabel || '圖片提示'}">${round.picture}</span><div><b>看圖：${round.pictureLabel || '生活物件'}</b><small>${round.visualClue || round.meaning}</small></div></div><button type="button" class="spld-triple-listen" id="spldTripleListen" aria-live="polite">🔊 聽粵語詞語</button><small class="spld-triple-status" aria-live="polite">圖像線索＋粵語聲音＋正體字詞</small></div><p class="spld-lab-prompt">${round.prompt}</p><div class="spld-spotting-choices">${displayedChoices(round).map((choice, index) => `<button type="button" class="spld-spotting-choice" data-choice="${choice}"><span>${index + 1}</span><strong>${choice}</strong><small>按字形和聲音再核對</small></button>`).join('')}</div>`;
    } else if (active === activities.rhyme) {
      activityMarkup = `<div class="spld-sound-scene"><span>🎧</span><strong>聽一聽：「${round.listen}」</strong><button type="button" id="spldRhymeListen">🔊 再聽一次</button><small>${round.meaning}</small><em class="spld-rhyme-clue">先聽開頭聲音，再看字形；圖卡只作提示</em></div><p class="spld-lab-prompt">${round.prompt}</p><div class="spld-spotting-choices">${displayedChoices(round).map((choice, index) => `<button type="button" class="spld-spotting-choice spld-rhyme-choice" data-choice="${choice}"><span>${index + 1}</span>${rhymeVisual(choice)}</button>`).join('')}</div>`;
    } else if (active === activities.radical) {
      activityMarkup = `<div class="spld-radical-target"><span>${round.picture}</span><strong>${round.character}</strong><small>${round.meaning}</small></div><p class="spld-lab-prompt">${round.prompt}</p><div class="spld-radical-baskets">${displayedChoices(round).map((choice) => `<button type="button" class="spld-radical-basket" data-choice="${choice}"><span>${radicalBaskets[choice][0]}</span><strong>${choice}</strong><small>${radicalBaskets[choice][1]}籃子</small></button>`).join('')}</div>`;
    } else if (active === activities.sentenceTrain) {
      activityMarkup = `<div class="spld-spotting-scene spld-sentence-scene"><span class="spld-sentence-icon" aria-hidden="true">🚂</span><p>${round.sentence}</p><small>${round.meaning}</small><div class="spld-spotting-clue">👀 先找人物，再找動作、地點或物品。</div></div><p class="spld-lab-prompt">選出詞序最清楚的一列車廂。</p><div class="spld-spotting-choices">${displayedChoices(round).map((choice, index) => `<button type="button" class="spld-spotting-choice spld-sentence-choice" data-choice="${choice}"><span>第 ${index + 1} 列</span><strong>${choice}</strong></button>`).join('')}</div>`;
    } else if (active === activities.train) {
      activityMarkup = `<div class="spld-spotting-scene spld-train-scene"><span class="spld-sentence-icon" aria-hidden="true">🚂</span><p>${round.sentence.replace('＿＿', '<strong class="spld-blank">？</strong>')}</p><small>${round.meaning}</small><div class="spld-spotting-clue">👀 先讀前半詞，再想完整詞語的意思。</div></div><p class="spld-lab-prompt">選出可以接上的車廂字。</p><div class="spld-spotting-choices">${displayedChoices(round).map((choice, index) => `<button type="button" class="spld-spotting-choice spld-train-choice" data-choice="${choice}"><span>第 ${index + 1} 節</span><strong>${trainPrefix(round)}${choice}</strong></button>`).join('')}</div>`;
    } else if (active === activities.semantic) {
      activityMarkup = `<div class="spld-spotting-scene"><span class="spld-sentence-icon" aria-hidden="true">🏝️</span><p>${round.sentence}</p><small>${round.meaning}</small><div class="spld-spotting-clue">👀 先想用途或特徵，再揀分類小島。</div></div><p class="spld-lab-prompt">選出最合適的分類小島。</p><div class="spld-spotting-choices">${displayedChoices(round).map((choice, index) => `<button type="button" class="spld-spotting-choice spld-semantic-choice" data-choice="${choice}"><span>小島 ${index + 1}</span><i class="spld-semantic-island" aria-hidden="true">${semanticVisual(choice)}</i><strong>${choice}</strong></button>`).join('')}</div>`;
    } else if (active === activities.numberline) {
      activityMarkup = `<div class="spld-spotting-scene spld-numberline-scene"><span class="spld-sentence-icon" aria-hidden="true">🔢</span><p>${round.sentence}</p>${numberlineVisual(round)}<small>${round.meaning}</small><div class="spld-spotting-clue">👆 先找起點，再按方向逐格數。</div></div><p class="spld-lab-prompt">選出停留的數字。</p><div class="spld-spotting-choices">${displayedChoices(round).map((choice, index) => `<button type="button" class="spld-spotting-choice spld-number-choice" data-choice="${choice}"><span>數字 ${index + 1}</span><strong>${choice}</strong></button>`).join('')}</div>`;
    } else {
      activityMarkup = `<div class="spld-spotting-scene"><p>${round.sentence.replace('＿＿', '<strong class="spld-blank">？</strong>')}</p><small>${round.meaning}</small><div class="spld-spotting-clue">👀 先看句子，再看字形和圖像線索</div></div><p class="spld-lab-prompt">找出最適合放進空格的字。</p><div class="spld-spotting-choices">${displayedChoices(round).map((choice, index) => `<button type="button" class="spld-spotting-choice" data-choice="${choice}"><span>${index + 1}</span>${spottingVisual(choice)}<strong>${choice}</strong></button>`).join('')}</div>`;
    }

    const inner = `<div class="spld-lab-heading compact"><span class="spld-lab-kicker">${active.title} · ${active.focus}</span><h2>${active.icon} ${active.title}</h2><p>${active.description}</p></div>${progress}<div class="spld-lab-play-area">${activityMarkup}</div><div class="spld-lab-feedback" id="spldLabFeedback">慢慢看一看；需要時按提示。</div>${tools}`;
    const dialog = document.querySelector('.spld-p1-lab');
    dialog.innerHTML = `<button class="spld-lab-close" type="button" aria-label="關閉初小讀寫實驗室">×</button>${inner}`;
    bindRound(round);
  }

  function bindRound(round) {
    document.querySelectorAll('.spld-p1-lab button').forEach((button) => {
      button.addEventListener('pointerdown', () => button.classList.add('is-pressing'));
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((eventName) => button.addEventListener(eventName, () => button.classList.remove('is-pressing')));
    });
    document.querySelector('.spld-lab-close')?.addEventListener('click', closeLab);
    document.querySelector('#spldLabRead')?.addEventListener('click', () => speak(`${active.title}。${round.prompt}`));
    document.querySelector('#spldLabHint')?.addEventListener('click', () => { result.hints += 1; feedback(`💡 ${round.hint}`, 'hint'); speak(round.hint); });
    document.querySelector('#spldLabBack')?.addEventListener('click', openMenu);
    if (active === activities.assembly) {
      document.querySelectorAll('.spld-part-piece').forEach((button) => {
        button.addEventListener('click', () => choosePart(button.dataset.part));
        button.addEventListener('dragstart', (event) => { draggedPart = button.dataset.part; try { event.dataTransfer?.setData('text/plain', draggedPart); } catch {} });
        button.addEventListener('dragend', () => { draggedPart = null; });
      });
      document.querySelectorAll('.spld-part-slot').forEach((slot) => {
        slot.addEventListener('dragover', (event) => event.preventDefault());
        slot.addEventListener('drop', (event) => { event.preventDefault(); const part = event.dataTransfer?.getData('text/plain') || draggedPart; if (part) choosePart(part, Number(slot.dataset.slot)); draggedPart = null; });
      });
      document.querySelectorAll('.spld-part-slot').forEach((button) => button.addEventListener('click', () => clearSlot(Number(button.dataset.slot))));
    } else if (active === activities.stroke) {
      document.querySelectorAll('.spld-stroke-option').forEach((button) => button.addEventListener('click', () => chooseStroke(button.dataset.stroke)));
      document.querySelector('#spldStrokeLibrary')?.addEventListener('click', openStrokeLibrary);
    } else {
      document.querySelectorAll('.spld-spotting-choice, .spld-radical-basket').forEach((button) => button.addEventListener('click', () => checkChoice(button, round)));
      document.querySelector('#spldRhymeListen')?.addEventListener('click', () => speak(round.listen));
      document.querySelector('#spldTripleListen')?.addEventListener('click', (event) => speakTriple(round, event.currentTarget));
    }
  }

  function choosePart(part, preferredSlot = null) {
    if (selectedParts.includes(part)) return;
    const correctSlot = currentRound().answer.indexOf(part);
    const slot = Number.isInteger(preferredSlot) && !selectedParts[preferredSlot]
      ? preferredSlot
      : correctSlot !== -1 && !selectedParts[correctSlot]
        ? correctSlot
        : selectedParts.findIndex((value) => !value);
    if (slot === -1) return;
    selectedParts[slot] = part;
    if (selectedParts.length === 2 && selectedParts.every(Boolean)) {
      if (selectedParts.every((value, index) => value === currentRound().answer[index])) {
        result.correct += 1;
        feedback(`✓ 砌好了！${currentRound().meaning}`, 'success');
        speak(`答對了。${currentRound().target}。${currentRound().meaning}`);
        setTimeout(nextRound, 1150);
      } else {
        result.retries += 1;
        feedback('先看看部件的位置，再試一次。', 'try');
        speak('先看看部件的位置，再試一次。');
        setTimeout(() => { selectedParts = ['', '']; renderRound(); }, 820);
      }
    } else {
      renderRound();
    }
  }

  function clearSlot(slot) {
    if (!selectedParts[slot]) return;
    selectedParts[slot] = '';
    renderRound();
  }

  function applyStrokeLibraryItems(items) {
    const selected = items.filter(Boolean);
    const saved = selected.filter((item) => CUSTOM_STROKE_LIBRARY.some((custom) => custom.target === item.target)).map((item) => item.target);
    localStorage.setItem('sen-spld-p1-custom-strokes', JSON.stringify(saved));
    activities.stroke.rounds = [...activities.stroke.rounds.slice(0, 8), ...selected.map((item) => ({ ...item, prompt: `請按「${item.target}」字的正確筆順選筆劃。`, success: `你完成了「${item.target}」字的筆順。` }))];
    roundIndex = 0; selectedStrokes = []; strokeOptions = makeStrokeOptions(activities.stroke.rounds[0].steps);
  }

  function openStrokeLibrary() {
    const dialog = document.querySelector('.spld-p1-lab');
    if (!dialog || document.querySelector('.spld-stroke-library')) return;
    const allLibrary = [...STROKE_LIBRARY, ...CUSTOM_STROKE_LIBRARY];
    const currentTargets = new Set(active.rounds.slice(8).map((round) => round.target));
    dialog.insertAdjacentHTML('beforeend', `<div class="spld-stroke-library" role="dialog" aria-label="自訂筆劃字庫"><div><strong>自訂筆劃字庫</strong><button type="button" id="spldStrokeLibraryClose" aria-label="關閉字庫">×</button></div><p>選擇想加入的常用字。套用後會接在基礎 8 關之後，選擇會保存在這部裝置。</p><div class="spld-stroke-library-grid">${allLibrary.map((item) => `<label><input type="checkbox" value="${item.target}" ${currentTargets.has(item.target) ? 'checked' : ''}><strong>${item.target}</strong><small>${item.steps.length} 筆</small></label>`).join('')}</div><div class="spld-stroke-library-actions"><button type="button" id="spldStrokeLibraryExport">⇩ 匯出字庫</button><button type="button" id="spldStrokeLibraryImport">⇧ 匯入 JSON</button><input id="spldStrokeLibraryFile" type="file" accept="application/json,.json" hidden></div><button type="button" class="spld-stroke-library-apply" id="spldStrokeLibraryApply">✓ 套用並保存字庫</button></div>`);
    document.querySelector('#spldStrokeLibraryClose')?.addEventListener('click', () => document.querySelector('.spld-stroke-library')?.remove());
    document.querySelector('#spldStrokeLibraryExport')?.addEventListener('click', () => {
      const payload = { version: 1, type: 'sen-spld-p1-stroke-library', targets: [...active.rounds.slice(8).map((round) => round.target)] };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'sen-p1-stroke-library.json'; link.click(); URL.revokeObjectURL(link.href);
    });
    document.querySelector('#spldStrokeLibraryImport')?.addEventListener('click', () => document.querySelector('#spldStrokeLibraryFile')?.click());
    document.querySelector('#spldStrokeLibraryFile')?.addEventListener('change', (event) => {
      const file = event.target.files?.[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          if (data?.type !== 'sen-spld-p1-stroke-library' || data.version !== 1 || !Array.isArray(data.targets)) throw new Error('格式不正確');
          const imported = [...new Set(data.targets)].map((target) => allLibrary.find((item) => item.target === target)).filter(Boolean);
          if (!imported.length) throw new Error('沒有可用漢字');
          applyStrokeLibraryItems(imported); document.querySelector('.spld-stroke-library')?.remove(); renderRound();
        } catch (_) { feedback('匯入失敗：請選擇由本活動匯出的 JSON 字庫。', 'try'); }
      };
      reader.readAsText(file);
    });
    document.querySelector('#spldStrokeLibraryApply')?.addEventListener('click', () => {
      const selected = [...document.querySelectorAll('.spld-stroke-library input:checked')].map((input) => allLibrary.find((item) => item.target === input.value)).filter(Boolean);
      applyStrokeLibraryItems(selected);
      document.querySelector('.spld-stroke-library')?.remove(); renderRound();
    });
  }

  function choiceRetryHint() {
    if (active === activities.rhyme) return '先再聽一次開頭聲音，再看看聲音家族圖卡。';
    if (active === activities.train) return '先讀前半個詞，再想哪個字可以組成日常會用的完整詞語。';
    if (active === activities.semantic) return '先想一想這個詞語的用途或特徵，再比較三個分類小島。';
    if (active === activities.numberline) return '先指出起點，按題目的方向逐格數，再試一次。';
    if (active === activities.sentenceTrain) return '先找人物，再找動作，最後核對地點或物品的位置。';
    if (active === activities.spotting) return '先再讀句子意思，再比較字形的關鍵位置，例如上下筆畫或部件。';
    return '先看看意思提示和字的左邊部件，再試一次。';
  }

  function checkChoice(button, round) {
    const choice = button.dataset.choice;
    if (choice === round.target) {
      result.correct += 1;
      button.classList.add('correct');
      feedback(`✓ ${round.success || `找到了「${round.target}」！${round.meaning}`}`, 'success');
      speak(`答對了。${round.success || round.target}`);
      setTimeout(nextRound, 1150);
    } else {
      result.retries += 1;
      button.classList.add('wrong');
      const retryHint = choiceRetryHint(round);
      feedback(retryHint, 'try');
      speak(retryHint);
      setTimeout(() => button.classList.remove('wrong'), 650);
    }
  }

  function chooseStroke(strokeId) {
    const stroke = strokeOptions.find((option) => option.id === strokeId);
    if (!stroke || selectedStrokes.some((selected) => selected.id === stroke.id)) return;
    selectedStrokes.push(stroke);
    const round = currentRound();
    if (selectedStrokes.length === round.steps.length) {
      if (selectedStrokes.every((step, index) => step.label === round.steps[index])) {
        result.correct += 1;
        feedback(`✓ ${round.success}`, 'success');
        speak(`答對了。${round.success}`);
        setTimeout(nextRound, 1150);
      } else {
        result.retries += 1;
        feedback('先看一看每一筆的先後，再試一次。', 'try');
        speak('先看一看每一筆的先後，再試一次。');
        setTimeout(() => { selectedStrokes = []; renderRound(); }, 820);
      }
    } else {
      renderRound();
    }
  }

  function nextRound() {
    if (roundIndex < active.rounds.length - 1) {
      roundIndex += 1;
      selectedParts = ['', ''];
      selectedStrokes = [];
      strokeOptions = active === activities.stroke ? makeStrokeOptions(currentRound().steps) : [];
      renderRound();
    } else {
      finish();
    }
  }

  function finish() {
    if (completed) return;
    completed = true;
    document.dispatchEvent(new CustomEvent('spld-p1-lab-complete', { detail: { ...result, activity: active.title } }));
    const dialog = document.querySelector('.spld-p1-lab');
    dialog.innerHTML = `<button class="spld-lab-close" type="button" aria-label="關閉初小讀寫實驗室">×</button><div class="spld-lab-result"><span class="spld-lab-kicker">本次讀寫回顧</span><h2>完成 ${active.title}</h2><p>你可以休息、重玩另一項練習，或回到一般 SpLD 關卡。</p><div class="spld-result-grid"><div><strong>${result.correct} / ${active.rounds.length}</strong><span>完成回合</span></div><div><strong>${result.retries}</strong><span>溫和重試</span></div><div><strong>${result.hints}</strong><span>使用提示</span></div></div><aside>這些數字只記錄本次練習；它們用來幫助教師調整下一步，不作比較。</aside><div class="spld-lab-result-actions"><button type="button" id="spldLabTryAgain">↺ 選另一項練習</button><button type="button" id="spldLabExit">回到 SpLD 關卡</button></div></div>`;
    dialog.querySelector('.spld-lab-close')?.addEventListener('click', closeLab);
    dialog.querySelector('#spldLabTryAgain')?.addEventListener('click', openMenu);
    dialog.querySelector('#spldLabExit')?.addEventListener('click', closeLab);
  }

  function startActivity(key) {
    active = activities[key];
    roundIndex = 0;
    selectedParts = ['', ''];
    selectedStrokes = [];
    strokeOptions = active === activities.stroke ? makeStrokeOptions(active.rounds[0].steps) : [];
    result = { correct: 0, retries: 0, hints: 0 };
    completed = false;
    renderRound();
  }

  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .spld-primary-lab-launch{margin:18px 0;padding:16px;border:1px solid rgba(108,88,202,.22);border-radius:18px;background:linear-gradient(135deg,#f2edff,#fff);display:flex;gap:14px;align-items:center;justify-content:space-between}.spld-primary-lab-launch strong{display:block;color:#4d3b9e;font-size:17px}.spld-primary-lab-launch small{display:block;color:#625c75;margin-top:4px;line-height:1.5}.spld-primary-lab-launch button{border:0;border-radius:12px;padding:12px 15px;background:#624fc2;color:#fff;font-weight:800;cursor:pointer;white-space:nowrap}.spld-p1-lab-backdrop{position:fixed;inset:0;z-index:90;background:rgba(22,27,55,.66);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}.spld-p1-lab{position:relative;width:min(720px,100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:26px;background:#fff;padding:31px;box-shadow:0 28px 70px rgba(16,18,47,.32);color:#2e2a3d}.spld-lab-close{position:absolute;top:13px;right:15px;border:0;border-radius:50%;width:37px;height:37px;background:#f3f1f9;color:#574e74;font-size:27px;line-height:1;cursor:pointer}.spld-lab-heading{padding-right:36px}.spld-lab-heading h2{margin:5px 0 6px;font-size:28px;color:#3e326d}.spld-lab-heading p{margin:0;color:#625d71;line-height:1.55}.spld-lab-kicker{display:block;color:#725bd2;font-size:13px;font-weight:850;letter-spacing:.05em}.spld-lab-choice-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:22px 0}.spld-lab-activity-card{min-height:190px;text-align:left;border:2px solid #e2ddf4;border-radius:20px;padding:18px;background:#fff;cursor:pointer;display:flex;flex-direction:column;gap:7px;transition:transform .16s ease,box-shadow .16s ease}.spld-lab-activity-card:hover{transform:translateY(-3px);box-shadow:0 13px 26px rgba(88,68,160,.14)}.spld-lab-activity-card.amber{border-color:#f4dfae;background:#fffaf0}.spld-lab-icon{font-size:36px}.spld-lab-activity-card strong{font-size:20px;color:#3e326d}.spld-lab-activity-card small{line-height:1.5;color:#5d576e}.spld-lab-activity-card em{font-style:normal;font-weight:750;color:#735dd0;margin-top:auto}.spld-lab-low-pressure{display:flex;flex-wrap:wrap;gap:8px;align-items:center;border-radius:14px;background:#edf8f5;padding:12px 14px;color:#365a52;font-size:14px}.spld-lab-low-pressure span{border-radius:999px;background:#fff;padding:5px 8px}.spld-lab-progress{display:flex;align-items:center;gap:12px;margin:20px 0 14px;font-size:14px;font-weight:800;color:#62567e}.spld-lab-progress>div{height:8px;flex:1;border-radius:999px;background:#e8e4f3;overflow:hidden}.spld-lab-progress i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#725bd2,#9b85ee)}.spld-lab-play-area{border:1px solid #e4ddf4;border-radius:20px;padding:20px;background:linear-gradient(145deg,#fcfbff,#f5f1ff)}.spld-assembly-guide{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:#fff;box-shadow:0 5px 14px rgba(78,54,147,.08)}.spld-assembly-guide span{font-weight:750;color:#6d6385}.spld-assembly-guide strong{font-size:42px;color:#4b399f}.spld-assembly-guide small{margin-left:auto;color:#7c709e}.spld-lab-prompt{font-size:20px;font-weight:850;line-height:1.45;color:#372c5d;margin:20px 0 5px}.spld-lab-meaning{margin:0 0 16px;color:#655e77}.spld-assembly-slots{display:flex;align-items:center;justify-content:center;gap:10px;margin:16px 0}.spld-part-slot{width:130px;min-height:118px;border:2px dashed #a895e1;border-radius:18px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer}.spld-part-slot span{font-size:13px;color:#70648d;font-weight:750}.spld-part-slot strong{font-size:54px;color:#493599}.spld-plus{font-size:28px;color:#806bd5;font-weight:900}.spld-lab-instruction{font-size:14px;text-align:center;color:#6e6681;margin:4px 0 12px}.spld-part-bank{display:flex;justify-content:center;gap:11px;flex-wrap:wrap}.spld-part-piece{width:80px;min-height:74px;border:2px solid #b7a9e5;border-radius:14px;background:#fff;color:#483495;font-size:34px;font-weight:850;cursor:pointer}.spld-part-piece.used{opacity:.45}.spld-spotting-scene{border-radius:17px;background:#fff;padding:20px;text-align:center}.spld-spotting-scene p{font-size:23px;font-weight:850;line-height:1.7;margin:0;color:#393149}.spld-spotting-scene small{display:inline-block;margin-top:10px;padding:5px 9px;background:#f1effa;border-radius:99px;color:#605773}.spld-blank{display:inline-block;min-width:36px;color:#b37519;border-bottom:3px solid #e2ab42}.spld-spotting-choices{display:grid;grid-template-columns:repeat(3,1fr);gap:11px}.spld-spotting-icon{display:inline-grid;place-items:center;width:48px;height:40px;border-radius:12px;background:#fff1c9;border:2px solid #edc56a;font-size:25px}.spld-spotting-clue{margin-top:10px;color:#6d5a2c;font-size:14px;font-weight:800}.spld-spotting-choice{min-height:90px;border:2px solid #e4c97e;border-radius:15px;background:#fff9e9;color:#7b5816;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}.spld-spotting-choice span{font-size:12px;font-weight:800}.spld-spotting-choice strong{font-size:35px}.spld-spotting-choice.correct,.spld-part-piece.correct{border-color:#49a56e;background:#ebf9ef;color:#257246}.spld-spotting-choice.wrong{border-color:#d27b7b;background:#fff0f0;color:#9d4545}.spld-lab-feedback{min-height:24px;margin:14px 0;color:#625c73;line-height:1.45}.spld-lab-feedback.success{color:#26704a;font-weight:800}.spld-lab-feedback.try{color:#a14d4d;font-weight:800}.spld-lab-feedback.hint{color:#895e10;font-weight:800}.spld-lab-tools{display:flex;flex-wrap:wrap;gap:9px}.spld-lab-tools button,.spld-lab-result-actions button{border:1px solid #d8d0eb;border-radius:11px;background:#fff;color:#4c3b95;padding:10px 12px;font-weight:800;cursor:pointer}.spld-lab-tools button:first-child,.spld-lab-result-actions button:first-child{background:#5d48b9;color:#fff;border-color:#5d48b9}.spld-lab-result{text-align:center;padding-top:15px}.spld-lab-result h2{font-size:28px;color:#3e326d;margin:7px 0}.spld-lab-result>p{color:#625d71;line-height:1.55}.spld-result-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:11px;margin:22px 0}.spld-result-grid div{border-radius:16px;background:#f5f2fd;padding:14px}.spld-result-grid strong{display:block;font-size:25px;color:#47359a}.spld-result-grid span{font-size:13px;color:#645c79}.spld-lab-result aside{border-radius:13px;background:#eef8f4;padding:12px;color:#3c6457;font-size:14px;line-height:1.5}.spld-lab-result-actions{display:flex;justify-content:center;gap:10px;margin-top:18px}@media (max-width:620px){.spld-p1-lab{padding:24px 16px;border-radius:21px}.spld-lab-choice-row{grid-template-columns:1fr}.spld-lab-activity-card{min-height:145px}.spld-lab-heading h2{font-size:24px}.spld-lab-prompt{font-size:18px}.spld-spotting-scene p{font-size:20px}.spld-part-slot{width:110px;min-height:105px}.spld-result-grid{gap:7px}.spld-result-grid strong{font-size:21px}.spld-lab-tools button{flex:1}.spld-primary-lab-launch{align-items:flex-start;flex-direction:column}.spld-primary-lab-launch button{width:100%}}
    `;
    document.head.appendChild(style);
  }

  window.SPLD_P1_LAB = {
    activityCards(stage = 'lower') {
      if (stage !== 'lower') return [];
      return Object.entries(activities).map(([key, activity]) => ({
        id: `spld-p1-${key}`,
        activityKey: key,
        category: 'cognition',
        categoryName: '初小 · SpLD 多感官讀寫',
        tone: ({ assembly: 'purple', spotting: 'orange', rhyme: 'teal', stroke: 'blue', triple: 'pink', radical: 'yellow', train: 'purple', semantic: 'green', numberline: 'blue', sentenceTrain: 'orange' })[key] || 'purple',
        icon: activity.icon,
        title: activity.title,
        description: activity.description,
        tag: `P1–P3 · ${activity.focus}`,
        supports: ['1'],
        answerPositionStrategy: ANSWER_POSITION_PATTERNS[key] ? 'irregular-balanced' : null,
        answerPositionPattern: ANSWER_POSITION_PATTERNS[key] || null,
        rounds: activity.rounds
      }));
    },
    openActivity(key) {
      if (!activities[key]) return;
      closeLab();
      document.body.insertAdjacentHTML('beforeend', labShell(''));
      startActivity(key);
    },
    launcherMarkup() {
      return '<section class="spld-primary-lab-launch" aria-label="初小讀寫實驗室"><div><strong>🧩 初小讀寫實驗室</strong><small>部件拼盤與形近字捉迷藏：每項只需約 2–3 分鐘，可慢讀、看提示或隨時休息。</small></div><button type="button" class="spld-p1-lab-open">開啟初小練習</button></section>';
    },
    bindLauncher() {
      document.querySelector('.spld-p1-lab-open')?.addEventListener('click', openMenu);
    }
  };

  injectStyles();
  const advancedStyle = document.createElement('style');
  advancedStyle.textContent = `.spld-sound-scene,.spld-triple-scene{display:flex;flex-direction:column;align-items:center;gap:9px;border-radius:17px;background:#fff;padding:19px;text-align:center}.spld-sound-scene>span{font-size:42px}.spld-sound-scene strong{font-size:23px;color:#3c3261}.spld-sound-scene button,.spld-triple-listen{border:0;border-radius:11px;background:#4f9f91;color:#fff;padding:10px 14px;font-weight:850;cursor:pointer}.spld-sound-scene small,.spld-triple-scene small{padding:5px 9px;border-radius:99px;background:#edf8f5;color:#3e685f}.spld-rhyme-clue{display:block;color:#55736d;font-size:13px;font-style:normal;font-weight:800}.spld-rhyme-choice{gap:7px}.spld-rhyme-card{display:flex;align-items:center;gap:8px}.spld-rhyme-card i{display:inline-grid;place-items:center;width:34px;height:28px;border-radius:9px;background:#e7f5f0;color:#287768;font-size:16px;font-style:normal;font-weight:900;text-transform:uppercase}.spld-rhyme-card b{font-size:35px}.spld-triple-picture-card{display:flex;align-items:center;gap:14px;width:min(460px,100%);padding:12px;border:2px solid #edc2dd;border-radius:16px;background:#fff8fc;text-align:left}.spld-triple-picture{font-size:64px;line-height:1}.spld-triple-picture-card div{display:grid;gap:5px}.spld-triple-picture-card b{color:#82436d;font-size:18px}.spld-triple-picture-card small{padding:0;background:none;color:#6f5969;line-height:1.45}.spld-triple-listen{background:#b06694}.spld-triple-status{font-size:13px}.spld-spotting-choice small{color:#866e7e;font-size:12px;font-weight:750}.spld-stroke-target{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:#fff;box-shadow:0 5px 14px rgba(78,54,147,.08)}.spld-stroke-target span{font-weight:750;color:#6d6385}.spld-stroke-target strong{font-size:42px;color:#3279a3}.spld-stroke-target small{margin-left:auto;color:#5d7c94}.spld-stroke-slots{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:17px 0}.spld-stroke-slot{width:92px;min-height:76px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:2px dashed #8bbfd6;border-radius:14px;background:#fff;color:#4a7890}.spld-stroke-slot b{font-size:12px}.spld-stroke-slot strong{font-size:24px}.spld-stroke-slot.filled{border-style:solid;background:#edf9fe}.spld-stroke-options{display:flex;justify-content:center;gap:9px;flex-wrap:wrap}.spld-stroke-glyph{display:inline-flex;align-items:center;justify-content:center;gap:3px;min-width:37px;height:36px;border-radius:10px;background:#eef9fe;color:#2f7799}.spld-stroke-glyph b{font-size:25px;line-height:1}.spld-stroke-glyph i{font-size:12px;font-style:normal;color:#6e9bb0}.spld-stroke-path{display:flex;justify-content:center;gap:8px;margin:10px 0}.spld-stroke-path>span{display:inline-grid;place-items:center;width:42px;height:34px;border-radius:10px;background:#e8e4f3;color:#a49bbd;font-size:19px}.spld-stroke-path>span.on{background:#dff5ed;color:#257b68}.spld-stroke-clue{text-align:center;margin:8px 0 12px;color:#55736d;font-size:14px;font-weight:800}.spld-stroke-option{min-width:92px;min-height:68px;border:2px solid #a9d1e2;border-radius:12px;background:#fff;color:#2f7799;font-size:17px;font-weight:850;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;flex-direction:column}.spld-stroke-option.used{opacity:.42}.spld-stroke-library{position:absolute;inset:16px;padding:22px;border:3px solid #b9a5ef;border-radius:22px;background:#fff;color:#2e2a3d;box-shadow:0 18px 50px rgba(28,20,70,.28);z-index:3;overflow:auto}.spld-stroke-library>div{display:flex;justify-content:space-between;align-items:center}.spld-stroke-library>div strong{font-size:22px;color:#3e326d}.spld-stroke-library>div button{width:44px;height:44px;border:0;border-radius:50%;background:#f2effa;color:#574e74;font-size:25px}.spld-stroke-library p{color:#625d71;line-height:1.5}.spld-stroke-library-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.spld-stroke-library-grid label{display:grid;place-items:center;gap:3px;min-height:86px;border:2px solid #d7cdef;border-radius:13px;background:#faf8ff;color:#493599}.spld-stroke-library-grid input{width:20px;height:20px}.spld-stroke-library-grid strong{font-size:30px}.spld-stroke-library-grid small{color:#70648d}.spld-stroke-library-actions{display:flex;gap:9px;margin-top:14px}.spld-stroke-library-actions button{flex:1;min-height:46px;border:2px solid #b9a5ef;border-radius:12px;background:#faf8ff;color:#493599;font-weight:900}.spld-stroke-library-apply{width:100%;min-height:48px;margin-top:10px;border:0;border-radius:12px;background:#5d48b9;color:#fff;font-weight:900}@media (max-width:620px){.spld-stroke-slot{width:68px;min-height:67px}.spld-stroke-option{min-width:72px;min-height:64px}.spld-stroke-glyph{min-width:32px;height:30px}.spld-stroke-glyph b{font-size:22px}.spld-sound-scene strong{font-size:20px}.spld-triple-picture{font-size:52px}.spld-triple-picture-card{align-items:flex-start}.spld-stroke-library{inset:8px;padding:16px}.spld-stroke-library-grid{grid-template-columns:repeat(2,1fr)}.spld-stroke-library-actions{display:grid;grid-template-columns:1fr}}`;
  document.head.appendChild(advancedStyle);
  const sentenceStyle = document.createElement('style');
  sentenceStyle.textContent = `.spld-sentence-icon{display:block;font-size:42px;line-height:1;margin-bottom:8px}.spld-sentence-choice,.spld-train-choice,.spld-semantic-choice,.spld-number-choice{min-height:104px;padding:12px 10px}.spld-sentence-choice strong{font-size:clamp(17px,2.2vw,23px);line-height:1.45}.spld-train-choice strong{font-size:clamp(23px,3vw,32px);line-height:1.35}.spld-sentence-choice span,.spld-train-choice span,.spld-semantic-choice span,.spld-number-choice span{color:#826b1e}.spld-semantic-island{font-style:normal;font-size:30px;line-height:1}.spld-semantic-choice strong{font-size:clamp(17px,2.2vw,23px)}.spld-numberline-wrap{width:min(620px,100%);margin:15px auto 5px;padding:12px 8px;border-radius:15px;background:#f7fbff;border:2px solid #c9dfef}.spld-numberline-axis{display:grid;grid-template-columns:repeat(13,minmax(20px,1fr));gap:3px;align-items:end;border-bottom:3px solid #6ea7c2;padding-bottom:7px}.spld-number-cell{position:relative;display:grid;place-items:center;min-height:32px;border-radius:8px;color:#426579;font-weight:850;font-size:14px}.spld-number-cell::after{content:'';position:absolute;bottom:-10px;width:2px;height:8px;background:#6ea7c2}.spld-number-cell.start{color:#fff;background:#4f9f91;box-shadow:0 0 0 4px rgba(79,159,145,.18)}.spld-numberline-direction{display:flex;justify-content:space-between;gap:8px;margin-top:15px;color:#3d7188;font-size:13px}.spld-numberline-direction strong{font-size:15px}.spld-number-choice strong{font-size:clamp(24px,3vw,34px)}@media (max-width:620px){.spld-sentence-choice,.spld-train-choice,.spld-semantic-choice,.spld-number-choice{min-height:96px;padding:10px 8px}.spld-sentence-choice strong{font-size:16px}.spld-train-choice strong{font-size:23px}.spld-semantic-island{font-size:26px}.spld-semantic-choice strong{font-size:17px}.spld-numberline-wrap{padding:10px 3px}.spld-numberline-axis{gap:1px}.spld-number-cell{font-size:12px;min-height:29px}.spld-numberline-direction{font-size:12px}.spld-number-choice strong{font-size:27px}}`;
  document.head.appendChild(sentenceStyle);
  const touchTargetStyle = document.createElement('style');
  touchTargetStyle.textContent = `.spld-p1-lab .spld-lab-close{width:44px;height:44px}.spld-p1-lab .spld-lab-heading{padding-right:52px}.spld-p1-lab button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}.spld-p1-lab button.is-pressing,.spld-p1-lab button:active{transform:scale(.97);filter:brightness(.96)}.spld-p1-lab .spld-lab-tools button,.spld-p1-lab .spld-lab-result-actions button,.spld-p1-lab .spld-sound-scene button,.spld-p1-lab .spld-triple-listen{min-width:40px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}.spld-p1-lab .spld-spotting-choice,.spld-p1-lab .spld-radical-basket,.spld-p1-lab .spld-stroke-option{min-height:64px}.spld-p1-lab .spld-triple-listen.is-speaking{background:#7d5caa;box-shadow:0 0 0 4px rgba(176,102,148,.18);cursor:wait}.spld-p1-lab .spld-triple-listen:disabled{opacity:1}`;
  document.head.appendChild(touchTargetStyle);
  const radicalStyle = document.createElement('style');
  radicalStyle.textContent = `.spld-radical-target{display:flex;align-items:center;justify-content:center;gap:12px;padding:16px;border-radius:17px;background:#fff}.spld-radical-target>span{font-size:45px}.spld-radical-target strong{font-size:46px;color:#438654}.spld-radical-target small{padding:6px 9px;border-radius:99px;background:#eef8ee;color:#39734a}.spld-radical-baskets{display:grid;grid-template-columns:repeat(3,1fr);gap:11px}.spld-radical-basket{min-height:128px;border:2px solid #abd5ae;border-radius:17px;background:#f7fff6;color:#2d7041;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}.spld-radical-basket>span{font-size:28px}.spld-radical-basket strong{font-size:34px}.spld-radical-basket small{font-size:12px;font-weight:750}@media (max-width:620px){.spld-radical-baskets{grid-template-columns:1fr}.spld-radical-basket{min-height:86px;flex-direction:row}.spld-radical-target{gap:8px}.spld-radical-target strong{font-size:39px}}`;
  document.head.appendChild(radicalStyle);
})();
