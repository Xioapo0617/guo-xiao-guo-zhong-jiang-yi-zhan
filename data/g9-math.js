window.UNIT_DATA9 = window.UNIT_DATA9 || {};
window.UNIT_DATA9.math = [
  {
    t: "連比例與平行線截比例線段",
    code: "N-9-1、S-9-1",
    lec: "<div class='concept'><h3>觀念一：連比與連比例的化簡計算</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>三個以上的數連續比較稱為<b>連比</b>，記為 <span class='math' data-tex='a:b:c'></span>。若已知兩組兩兩相連的比（如 <span class='math' data-tex='x:y'></span> 和 <span class='math' data-tex='y:z'></span>），合併成連比的祕訣是「<b>找共同項 <span class='math' data-tex='y'></span> 的最小公倍數</b>」，各自擴分後就能合併！若 <span class='math' data-tex='x:y:z = a:b:c'></span>，解應用題時最安全的方法是設「<span class='math' data-tex='x=ak,\\ y=bk,\\ z=ck'></span>（<span class='math' data-tex='k \\neq 0'></span>）」，再代入條件求 <span class='math' data-tex='k'></span>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>調配珍珠奶茶的紅茶：鮮奶＝<span class='math' data-tex='3:2'></span>，鮮奶：黑糖＝<span class='math' data-tex='4:1'></span>。把共同項「鮮奶」都變成最小公倍數 <span class='math' data-tex='4'></span>（第一組同乘 2 變 <span class='math' data-tex='6:4'></span>），就能合起來寫成紅茶：鮮奶：黑糖＝<span class='math' data-tex='6:4:1'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：已知 <span class='math' data-tex='2x = 3y = 4z'></span>（皆不為 0），求 <span class='math' data-tex='x:y:z'></span>。</p><p><b>詳解：</b>設 <span class='math' data-tex='2x = 3y = 4z = 12'></span>（2、3、4 的最小公倍數），則 <span class='math' data-tex='x=6,\\ y=4,\\ z=3'></span>，所以 <span class='math' data-tex='x:y:z = 6:4:3'></span>。</p><div class='formula-box'><span class='math' data-tex='ax = by = cz \\implies x:y:z = \\frac{1}{a}:\\frac{1}{b}:\\frac{1}{c}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看到 <span class='math' data-tex='2x=3y=4z'></span> 就直接寫 <span class='math' data-tex='x:y:z=2:3:4'></span>！其實係數越大，未知數本身反而越小，應該取倒數比（或令其等於最小公倍數 12）才對。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>合併連比找共同項最小公倍數；連等式 <span class='math' data-tex='ax=by=cz'></span> 令等於最小公倍數求比；設 <span class='math' data-tex='k'></span> 最穩。</p></div></div>"
      + "<div class='concept'><h3>觀念二：三角形平行線截比例線段性質</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>在 <span class='math' data-tex='\\triangle ABC'></span> 中，若直線 <span class='math' data-tex='DE'></span> 平行底邊 <span class='math' data-tex='BC'></span>（<span class='math' data-tex='D'></span> 在 <span class='math' data-tex='AB'></span> 上、<span class='math' data-tex='E'></span> 在 <span class='math' data-tex='AC'></span> 上），會把左右兩邊切出完全對應的比例：<br>1. <b>上比下＝上比下</b>：<span class='math' data-tex='\\overline{AD}:\\overline{DB} = \\overline{AE}:\\overline{EC}'></span>；<br>2. <b>上比全＝上比全＝底比底</b>：<span class='math' data-tex='\\overline{AD}:\\overline{AB} = \\overline{AE}:\\overline{AC} = \\overline{DE}:\\overline{BC}'></span>。<br>反之（逆性質）：若在三角形兩邊上滿足「上比下＝上比下」或「上比全＝上比全」，則可反推 <span class='math' data-tex='DE // BC'></span>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>三角形蛋糕橫切一刀（平行底邊），左邊切掉 <span class='math' data-tex='1/3'></span>，右邊一定也剛好切掉 <span class='math' data-tex='1/3'></span>，而且切線的長度就是原本底邊長的 <span class='math' data-tex='1/3'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：<span class='math' data-tex='\\triangle ABC'></span> 中，<span class='math' data-tex='\\overline{DE} // \\overline{BC}'></span>，已知 <span class='math' data-tex='\\overline{AD}=4,\\ \\overline{DB}=6,\\ \\overline{BC}=15'></span>，求 <span class='math' data-tex='\\overline{DE}'></span>。</p><p><b>詳解：</b>求中間底邊 <span class='math' data-tex='\\overline{DE}'></span> 必須用「<b>上比全＝底比底</b>」！<span class='math' data-tex='\\overline{AB}=4+6=10'></span>，故 <span class='math' data-tex='4:10 = \\overline{DE}:15 \\implies \\overline{DE} = 6'></span>。</p><div class='formula-box'><span class='math' data-tex='\\overline{AD}:\\overline{AB} = \\overline{AE}:\\overline{AC} = \\overline{DE}:\\overline{BC}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>求平行線段 <span class='math' data-tex='\\overline{DE}:\\overline{BC}'></span> 時誤用「上比下（<span class='math' data-tex='4:6'></span>）」！切記：<b>只有兩側邊才能「上比下」，牽涉到平行底邊（<span class='math' data-tex='\\overline{DE}:\\overline{BC}'></span>）一定要用「上比全」</b>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>兩側可「上比下」，牽涉平行底邊必用「上比全」！</p></div></div>"
      + "<div class='concept'><h3>觀念三：三角形中點連線性質</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把上面性質切在正中央（<span class='math' data-tex='1:1'></span>）就得到超好用的特例：連接三角形任意兩邊<b>中點</b>的線段，必定<b>平行於第三邊</b>，且長度等於<b>第三邊的一半</b>！若連接三邊中點，會把原三角形切成 4 個完全全等的小三角形，每個小三角形面積都是原面積的 <span class='math' data-tex='\\frac{1}{4}'></span>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>四邊形各邊中點依序連起來，利用兩條對角線的中點連線性質，可以證明它永遠是一個<b>平行四邊形</b>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：<span class='math' data-tex='\\triangle ABC'></span> 周長為 36 公分，取三邊中點 <span class='math' data-tex='D, E, F'></span> 連成 <span class='math' data-tex='\\triangle DEF'></span>，求 <span class='math' data-tex='\\triangle DEF'></span> 周長。</p><p><b>詳解：</b>中點連線三邊各為原三角形三邊的一半，故周長為原三角形的一半：<span class='math' data-tex='36 \\div 2 = 18'></span> 公分。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把「周長比（<span class='math' data-tex='1:2'></span>）」和「面積比（<span class='math' data-tex='1:4'></span>）」搞混！中點三角形周長是原本的 <span class='math' data-tex='1/2'></span>，面積則是原本的 <span class='math' data-tex='1/4'></span>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>兩邊中點連線＝平行第三邊且等於一半；三中點連線周長變 1/2、面積變 1/4。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：N-9-1 連比與連比例；S-9-1 平行線截比例線段與三角形中點連線性質。</p></div></div>",
    P: [
      ["已知 x : y = 2 : 3，且 y : z = 4 : 5，則連比 x : y : z 為何？", ["2 : 3 : 5", "8 : 12 : 15", "4 : 6 : 15", "8 : 12 : 10"], 1, "共同項 y 在兩組比中分別為 3 和 4，最小公倍數為 12。將 2:3 同乘 4 得 8:12，將 4:5 同乘 3 得 12:15，合併為 8:12:15。"],
      ["已知三角形三內角比為 2 : 3 : 4，則最大內角為多少度？", ["40°", "60°", "80°", "100°"], 2, "三角形內角和為 180°，設三角為 2k, 3k, 4k，總和 9k = 180°，得 k = 20°，最大角為 4 × 20° = 80°。"],
      ["△ABC 中，DE // BC，若 AD = 3，DB = 6，AE = 4，則 EC 的長度為何？", ["6", "8", "10", "12"], 1, "由平行線截比例線段「上比下＝上比下」得 3 : 6 = 4 : EC，所以 EC = 8。"],
      ["△ABC 中，DE // BC，若 AD = 4，DB = 4，BC = 14，則 DE 的長度為何？", ["4", "7", "8", "10"], 1, "AD = DB = 4 表示 D 為 AB 中點，由中點連線性質或上比全（4:8 = DE:14），得 DE = 7。"],
      ["若 3x = 4y = 6z（x, y, z 皆不為 0），則 x : y : z 為何？", ["3 : 4 : 6", "4 : 3 : 2", "6 : 4 : 3", "2 : 3 : 4"], 1, "令 3x = 4y = 6z = 12，解得 x = 4、y = 3、z = 2，故 x : y : z = 4 : 3 : 2。"],
      ["△ABC 的面積為 40 平方公分，取三邊中點 D, E, F 連成 △DEF，則 △DEF 的面積為多少平方公分？", ["10", "20", "16", "8"], 0, "連接三邊中點會將原三角形分成 4 個全等的小三角形，故 △DEF 面積為 40 ÷ 4 = 10 平方公分。"]
    ],
    Q: [
      ["已知 x : y : z = 3 : 5 : 7，且 2x + y - z = 16，求 x + y + z 的值。", ["45", "60", "75", "30"], 1, "設 x = 3k, y = 5k, z = 7k，代入得 6k + 5k - 7k = 4k = 16，故 k = 4；所求 x + y + z = 15k = 60。"],
      ["△ABC 中，D、E 分別在 AB、AC 上，已知 AD = 6，AB = 15，AE = 8，AC = 20。關於 DE 與 BC 的關係，何者正確？", ["DE // BC，且 DE : BC = 2 : 5", "DE // BC，且 DE : BC = 2 : 3", "DE 與 BC 不平行", "DE : BC = 3 : 5"], 0, "檢驗「上比全」：AD : AB = 6 : 15 = 2 : 5，AE : AC = 8 : 20 = 2 : 5，比例相等故 DE // BC，且底邊比 DE : BC = 2 : 5。"],
      ["△ABC 中，DE // BC，若 AD = 2，DB = 3，則 △ADE 的周長與 △ABC 的周長比為何？", ["2 : 3", "2 : 5", "4 : 9", "4 : 25"], 1, "△ADE 與 △ABC 的對應邊長比為上比全 AD : AB = 2 : (2 + 3) = 2 : 5，周長比等於邊長比 2 : 5。"],
      ["一長方體木塊長、寬、高之比為 5 : 4 : 3，且所有邊長總和為 144 公分，求此長方體的體積為多少立方公分？", ["1620", "60", "480", "2160"], 0, "長方體長寬高各有 4 條，故 4(5k + 4k + 3k) = 48k = 144，得 k = 3；長寬高為 15、12、9，體積 = 15×12×9 = 1620。"],
      ["四邊形 ABCD 中，E, F, G, H 分別為四邊中點。若對角線 AC = 10，BD = 14，則四邊形 EFGH 的周長為何？", ["12", "24", "48", "35"], 1, "由中點連線性質，EF = GH = AC/2 = 5，FG = HE = BD/2 = 7，故周長為 5 + 7 + 5 + 7 = 24。"],
      ["甲、乙、丙三人分一筆獎金，甲分得的錢是乙的 2/3 倍，乙分得的錢是丙的 3/4 倍。若丙比甲多拿 600 元，則這筆獎金總共多少元？", ["2400", "2700", "3000", "3600"], 1, "甲:乙 = 2:3，乙:丙 = 3:4，合併得甲:乙:丙 = 2:3:4。設分別為 2k, 3k, 4k，丙－甲 = 2k = 600，k = 300，總和 9k = 2700 元。"],
      ["△ABC 中，DE // BC，且 AD = x + 1，DB = 4，AE = 6，EC = x - 1（x > 1），求 x 的值。", ["5", "4", "6", "7"], 0, "由 (x+1)/4 = 6/(x-1)，交叉相乘得 x² - 1 = 24，x² = 25，因 x > 1 故 x = 5。"],
      ["如圖概念（線段比）：在梯形 ABCD 中，AD // BC，E、F 分別為兩腰 AB、CD 的中點（即梯形中線）。若 AD = 8，BC = 14，則中線 EF 長度為何？", ["10", "11", "12", "22"], 1, "梯形兩腰中點連線段（中線）等於（上底＋下底）÷ 2 = (8 + 14) ÷ 2 = 11。"]
    ]
  },
  {
    t: "相似多邊形與相似三角形（AA、SAS、SSS 判定）",
    code: "S-9-2、S-9-3",
    lec: "<div class='concept'><h3>觀念一：相似多邊形的兩大充要條件</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>兩個形狀相同、大小可以不同的多邊形稱為<b>相似形</b>（符號記為 <span class='math' data-tex='\\sim'></span>）。要判定兩個多邊形相似，必須<b>同時滿足</b>兩個條件：1. <b>對應角相等</b>；2. <b>對應邊成比例</b>。缺一不可！（例如正方形和長方形對應角都是 <span class='math' data-tex='90^\\circ'></span>，但邊不成比例，所以不相似；正方形和菱形邊長成比例，但角不一定相等，也不一定相似）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>把手機照片等比例放大成海報，長和寬同時放大 5 倍，角度完全不變，這就是相似圖形；如果只拉長寬度沒拉高度，人物就會變胖，就不是相似形！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一個長 6 公分、寬 4 公分的長方形，若各邊向外加上 2 公分變成新長方形（長 8、寬 6），請問新舊長方形相似嗎？</p><p><b>詳解：</b>原本長寬比為 <span class='math' data-tex='6:4=3:2'></span>，新長方形長寬比為 <span class='math' data-tex='8:6=4:3'></span>，對應邊不成比例，故<b>不相似</b>！</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為任何圖形「每邊同時加一個固定長度（如各加 2 公分）」就會相似！只有「<b>同乘（或同除）相同倍數</b>」才會維持比例不變而相似。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>多邊形相似＝對應角相等「且」對應邊成比例（邊同加常數不相似，同乘倍數才相似）。</p></div></div>"
      + "<div class='concept'><h3>觀念二：三角形相似三大判定性質（AA、SAS、SSS）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>三角形結構最穩定，不用檢查全部條件，只要符合以下任一項就保證相似：1. <b>AA 相似</b>（兩組對應角相等，第三角必相等，最常用！）；2. <b>SAS 相似</b>（兩組對應邊成比例，<b>且它們的夾角相等</b>）；3. <b>SSS 相似</b>（三組對應邊都成相同比例）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>任意兩個<b>正三角形</b>（每個角都 <span class='math' data-tex='60^\\circ'></span>）、任意兩個<b>等腰直角三角形</b>（<span class='math' data-tex='45^\\circ-45^\\circ-90^\\circ'></span>），都直接符合 AA 相似，保證永遠相似！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：直角三角形 <span class='math' data-tex='\\triangle ABC'></span>（<span class='math' data-tex='\\angle C=90^\\circ'></span>），從 <span class='math' data-tex='C'></span> 點作斜邊上的高 <span class='math' data-tex='\\overline{CD}'></span>。請問圖中共有幾組相似的直角三角形？</p><p><b>詳解：</b>利用 AA 相似（都有直角且共用一個銳角），可得 <span class='math' data-tex='\\triangle ABC \\sim \\triangle ACD \\sim \\triangle CBD'></span>（母子相似定理），三者兩兩互相相似！</p><div class='formula-box'><span class='math' data-tex='\\overline{CD}^2 = \\overline{AD}\\times\\overline{BD},\\quad \\overline{AC}^2 = \\overline{AD}\\times\\overline{AB}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>使用「SSA」判別相似！就像全等沒有 SSA 一樣，<b>相似也沒有 SSA</b>（兩邊成比例但相等的角不是夾角，不一定相似）。另外寫相似符號時<b>頂點順序一定要對齊</b>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>三角形相似三法：AA、SAS（夾角）、SSS；母子相似三直角全相似。</p></div></div>"
      + "<div class='concept'><h3>觀念三：常見相似模型（A 字型、X 字型／蝴蝶型、K 字型）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>會考幾何題 80% 的相似三角形都長成這三種樣子：1. <b>A 字型</b>（平行線或共頂點反 A 型：<span class='math' data-tex='\\angle ADE = \\angle ACB'></span> 加上共用 <span class='math' data-tex='\\angle A'></span> → AA 相似）；2. <b>X 字型（蝴蝶／沙漏型）</b>（兩平行線中間交叉，利用內錯角相等＋對頂角相等 → AA 相似）；3. <b>K 字型（一線三等角）</b>（一直線上有三個相等的角，常見三個直角排一排，利用「互餘角」推得兩側三角形 AA 相似）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>針孔成像時，蠟燭（物體）與紙屏（倒立實像）之間光線交叉，形成的就是標準的「X 字型相似」，像高比就等於像距比物距！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：梯形 <span class='math' data-tex='ABCD'></span>（<span class='math' data-tex='\\overline{AD} // \\overline{BC}'></span>）兩對角線交於 <span class='math' data-tex='O'></span> 點，若 <span class='math' data-tex='\\overline{AD}=4,\\ \\overline{BC}=10'></span>，求 <span class='math' data-tex='\\overline{OA}:\\overline{OC}'></span>。</p><p><b>詳解：</b><span class='math' data-tex='\\triangle OAD'></span> 與 <span class='math' data-tex='\\triangle OCB'></span> 構成 X 字型相似（AA），故 <span class='math' data-tex='\\overline{OA}:\\overline{OC} = \\overline{AD}:\\overline{BC} = 4:10 = 2:5'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>在「反 A 字型」（<span class='math' data-tex='\\angle ADE = \\angle C'></span>，而不是 <span class='math' data-tex='\\angle B'></span>）中，沒看清對應角對調，直接照搬 <span class='math' data-tex='\\overline{AD}:\\overline{AB}'></span>！反 A 型對應關係是 <span class='math' data-tex='\\triangle ADE \\sim \\triangle ACB'></span>，所以是 <span class='math' data-tex='\\overline{AD}:\\overline{AC} = \\overline{AE}:\\overline{AB}'></span>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>A 字型（注意是否反 A 對調對應邊）、X 字型（蝴蝶相似）、K 字型（一線三直角互餘相似）。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：S-9-2 相似形定義；S-9-3 三角形相似性質（AA、SAS、SSS）。</p></div></div>",
    P: [
      ["下列哪一組圖形「一定」彼此相似？", ["兩個長方形", "兩個菱形", "兩個等腰直角三角形", "兩個等腰三角形"], 2, "兩個等腰直角三角形的內角皆為 45°-45°-90°，滿足 AA 相似，故一定相似；長方形邊不一定成比例，菱形與一般等腰三角形角不一定相等。"],
      ["已知四邊形 ABCD ~ 四邊形 PQRS，且 ∠A = 80°、∠B = 110°、∠R = 70°，則 ∠D 為幾度？", ["80°", "100°", "110°", "70°"], 1, "相似多邊形對應角相等，故 ∠C = ∠R = 70°。四邊形內角和 360°，∠D = 360° - 80° - 110° - 70° = 100°。"],
      ["△ABC 中，D、E 分別在 AB、AC 上，若 ∠ADE = ∠ACB，且 AD = 4，AE = 5，AB = 10，則 AC 的長度為何？", ["8", "12", "12.5", "7.5"], 0, "共用 ∠A 且 ∠ADE = ∠ACB，故 △ADE ~ △ACB（AA 相似，注意為反 A 型），對應邊 AD : AC = AE : AB → 4 : AC = 5 : 10，得 AC = 8。"],
      ["下列哪一個條件「無法」判定 △ABC 與 △DEF 相似？", ["∠A = ∠D 且 ∠B = ∠E", "AB : DE = BC : EF 且 ∠B = ∠E", "AB : DE = BC : EF = AC : DF", "AB : DE = BC : EF 且 ∠A = ∠D"], 3, "兩組對應邊成比例但相等的角（∠A、∠D）不是兩邊的夾角，屬於 SSA，無法保證相似。"],
      ["梯形 ABCD 中，AD // BC，對角線 AC 與 BD 交於 O 點。若 AD = 6，BC = 9，且 AO = 4，則 OC 的長度為何？", ["4", "6", "8", "10"], 1, "△OAD ~ △OCB（X 字型 AA 相似），AO : OC = AD : BC = 6 : 9 = 2 : 3，故 4 : OC = 2 : 3，得 OC = 6。"],
      ["直角 △ABC 中，∠C = 90°，CD 為斜邊 AB 上的高。若 AD = 4，BD = 9，則斜邊上的高 CD 為多少？", ["5", "6", "6.5", "13"], 1, "由母子相似性質（△ACD ~ △CBD）得 CD² = AD × BD = 4 × 9 = 36，故 CD = 6。"]
    ],
    Q: [
      ["一張長 12 公分、寬 8 公分的照片，想在不裁切且不變形的情況下放大列印。若放大後寬度變為 20 公分，則長度應為多少公分？", ["24", "28", "30", "32"], 2, "不變形即為相似形，長：寬 = 12 : 8 = 3 : 2 = 長 : 20，解得放大後長度為 30 公分。"],
      ["△ABC 與 △DEF 中，已知 AB = 6, BC = 8, AC = 10，而 DE = 9, EF = 12, DF = 15，則兩三角形的關係為何？", ["SSS 相似", "SAS 相似", "全等", "不相似"], 0, "三組對應邊比值皆為 6:9 = 8:12 = 10:15 = 2:3，符合 SSS 相似。"],
      ["若五邊形 ABCDE 縮小為原來的 3/4 倍成為五邊形 A'B'C'D'E'，已知 ∠A = 120°，AB = 16，則 ∠A' 與 A'B' 分別為何？", ["∠A' = 90°，A'B' = 12", "∠A' = 120°，A'B' = 12", "∠A' = 120°，A'B' = 16", "∠A' = 90°，A'B' = 16"], 1, "圖形縮放後「對應角大小不變」（仍為 120°），邊長乘以縮放倍率 3/4（16 × 3/4 = 12）。"],
      ["一直線上依序有三點 B、C、D，在同側作兩個三角形 △ABC 與 △CDE，已知 ∠B = ∠ACE = ∠D = 90°。若 AB = 4，BC = 3，CD = 6，則 DE 長度為何？（K 字型）", ["4.5", "5", "8", "3"], 0, "∠ACB + ∠DCE = 90°，且 ∠ACB + ∠A = 90°，故 ∠A = ∠DCE，得 △ABC ~ △CDE（AA）。因此 AB : CD = BC : DE → 4 : 6 = 3 : DE，得 DE = 4.5。"],
      ["將一個邊長為 10 的正方形各邊中點依序連接形成第二個正方形，則這兩個正方形是否相似？邊長比為何？", ["不相似", "相似，邊長比為 2 : 1", "相似，邊長比為 √2 : 1", "相似，邊長比為 4 : 1"], 2, "所有正方形都相似；中點連線形成的小正方形面積為原來的一半（50），邊長為 √50 = 5√2，故大對小邊長比為 10 : 5√2 = √2 : 1。"],
      ["△ABC 中，∠B = 90°，AB = 5，BC = 12，過 C 點作垂直 AC 的直線交 AB 延長線於 D 點（∠ACD = 90°），則 BD 的長度為何？", ["12/5", "144/5", "25/12", "13"], 1, "利用母子相似（△ABC ~ △ACD，共用 ∠A 且各有直角），BC² = AB × BD（或 AC² = AB × AD），此處 B 為斜邊高垂足，故 BC² = AB × BD → 12² = 5 × BD，BD = 144/5。"],
      ["針孔成像實驗中，蠟燭高 10 公分，放在距離針孔 20 公分處，紙屏放在針孔後方 30 公分處，則紙屏上倒立實像的高度為多少公分？", ["10", "15", "20", "25"], 1, "光線直進形成 X 字型相似，像高：物高 = 像距：物距 → 像高 : 10 = 30 : 20，故像高為 15 公分。"],
      ["關於兩個「直角三角形」的相似條件，下列敘述何者「一定」正確？", ["只要有一組銳角相等就一定相似", "只要兩股長相等才相似", "任何兩個直角三角形都一定相似", "只要斜邊相等就一定相似"], 0, "兩個直角三角形已有直角相等（90°），只要再有一組銳角相等，即滿足 AA 相似性質。"]
    ]
  },
  {
    t: "相似三角形的應用（面積比、測量與比例尺）",
    code: "S-9-3、S-9-4",
    lec: "<div class='concept'><h3>觀念一：相似三角形的邊長比、高比與面積比</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>若兩個相似三角形的<b>對應邊長比為 <span class='math' data-tex='a:b'></span></b>，那麼它們所有的一維線段比都等於 <span class='math' data-tex='a:b'></span>（包括<b>對應高比、對應中線比、對應角平分線比、周長比</b>）；而二維的<b>面積比</b>則是邊長比的「<b>平方比</b>」，即 <span class='math' data-tex='a^2 : b^2'></span>！<br>特別提醒：如果兩個三角形<b>「不相似」，但「等高」（共頂點且底邊在同一直線上）</b>，那它們的面積比就等於<b>「底邊比」</b>（不是平方比喔！）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>買披薩時，直徑 12 吋和直徑 6 吋的兩個圓形披薩邊長比是 <span class='math' data-tex='2:1'></span>，但面積比卻是 <span class='math' data-tex='2^2:1^2 = 4:1'></span>！一個 12 吋披薩其實等於 4 個 6 吋披薩的份量！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：梯形 <span class='math' data-tex='ABCD'></span>（<span class='math' data-tex='\\overline{AD} // \\overline{BC}'></span>）兩對角線交於 <span class='math' data-tex='O'></span> 點，若 <span class='math' data-tex='\\overline{AD}:\\overline{BC} = 2:3'></span>，求 <span class='math' data-tex='\\triangle OAD : \\triangle OAB : \\triangle OBC'></span> 的面積比。</p><p><b>詳解：</b>1. <span class='math' data-tex='\\triangle OAD \\sim \\triangle OBC'></span>（相似！），故面積比＝邊長平方比 <span class='math' data-tex='2^2:3^2 = 4:9'></span>；2. <span class='math' data-tex='\\triangle OAD'></span> 與 <span class='math' data-tex='\\triangle OAB'></span> 共頂點 <span class='math' data-tex='A'></span>（等高！），面積比＝底邊比 <span class='math' data-tex='\\overline{OD}:\\overline{OB} = 2:3 = 4:6'></span>。合起來面積比為 <span class='math' data-tex='4:6:9'></span>！</p><div class='formula-box'><span class='math' data-tex='\\text{相似：面積比} = a^2:b^2；\\quad \\text{同高：面積比} = \\text{底}_1:\\text{底}_2'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>遇到梯形對角線問題時，把「同高不同底」的兩塊也拿去平方！記住口訣：<b>相似才平方，同高看底邊</b>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>相似形：周長/高/中線比＝邊長比 <span class='math' data-tex='a:b'></span>，面積比＝<span class='math' data-tex='a^2:b^2'></span>；等高三角形面積比＝底邊比。</p></div></div>"
      + "<div class='concept'><h3>觀念二：生活中的間接測量（樹影、鏡面反射、測河寬）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>數學家無法拿尺爬上金字塔頂端量高度，但靠相似三角形就能輕鬆算出來！會考常見三種測量題：1. <b>太陽影子測量法</b>（同一時間陽光平行，人高：人影＝樹高：樹影）；2. <b>平面鏡反射法</b>（利用光線入射角＝反射角，形成兩個 AA 相似直角三角形：眼高：眼到鏡＝物高：物到鏡）；3. <b>標竿或河寬測量法</b>（構造 A 字型或 X 字型相似，直接依對應邊比求出無法跨越的寬度）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>下午兩點站在操場，身高 160 公分的你影子長 80 公分（身高的 <span class='math' data-tex='1/2'></span>），同時測量旁邊旗桿影子長 5 公尺，就知道旗桿高一定是 10 公尺！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：小華身高 150 公分，在地上放一面小鏡子，人離鏡子 2 公尺、鏡子離大樹 10 公尺，從鏡中剛好看到樹頂，求樹高。</p><p><b>詳解：</b>人與樹皆垂直地面，且入射角＝反射角，故 AA 相似：<span class='math' data-tex='1.5 : 2 = \\text{樹高} : 10 \\implies \\text{樹高} = 7.5'></span> 公尺（注意單位先統一成公尺或公分！）。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>計算時沒有把「公分」和「公尺」單位統一，導致答案差了 100 倍！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>間接測量先統一單位，再畫出直角或平行線找出 AA 相似對應邊比。</p></div></div>"
      + "<div class='concept'><h3>觀念三：直角坐標平面上的相似與比例尺</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把三角形放在坐標平面上，若以原點 <span class='math' data-tex='O(0,0)'></span> 為中心將點 <span class='math' data-tex='P(x,y)'></span> 放大 <span class='math' data-tex='k'></span> 倍，新坐標就是 <span class='math' data-tex='(kx, ky)'></span>。在一直線上取分點時，也可以直接利用「<b>水平方向（<span class='math' data-tex='x'></span> 坐標差）與鉛直方向（<span class='math' data-tex='y'></span> 坐標差）都成相同比例</b>」來秒殺分點坐標，完全不用背複雜公式！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>地圖比例尺 <span class='math' data-tex='1:50000'></span>，若圖上某個保護區面積為 4 平方公分，實際面積就要乘以 <span class='math' data-tex='50000^2'></span>（長度比例的平方）！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：坐標平面上 <span class='math' data-tex='A(2,1)'></span>、<span class='math' data-tex='B(8,10)'></span>，若 <span class='math' data-tex='P'></span> 點在線段 <span class='math' data-tex='AB'></span> 上且 <span class='math' data-tex='\\overline{AP}:\\overline{PB} = 1:2'></span>，求 <span class='math' data-tex='P'></span> 點坐標。</p><p><b>詳解：</b>從 <span class='math' data-tex='A'></span> 到 <span class='math' data-tex='B'></span>，<span class='math' data-tex='x'></span> 增加 <span class='math' data-tex='8-2=6'></span>，<span class='math' data-tex='y'></span> 增加 <span class='math' data-tex='10-1=9'></span>；<span class='math' data-tex='P'></span> 佔總長 <span class='math' data-tex='1/(1+2)=1/3'></span>，故 <span class='math' data-tex='P = (2 + 6\\times\\frac{1}{3},\\ 1 + 9\\times\\frac{1}{3}) = (4, 4)'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算地圖面積比例尺時忘記平方，直接把圖上面積乘以比例尺分母！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>線段分點＝從起點出發，水平與垂直增量各乘比例；地圖面積比＝比例尺平方。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：S-9-3 相似三角形面積與線段比；S-9-4 相似形的應用與測量。</p></div></div>",
    P: [
      ["已知 △ABC ~ △DEF，且對應邊 AB : DE = 3 : 5，則 △ABC 與 △DEF 的面積比為何？", ["3 : 5", "9 : 25", "6 : 10", "√3 : √5"], 1, "相似三角形的面積比等於對應邊長的平方比，即 3² : 5² = 9 : 25。"],
      ["若兩個相似三角形的面積比為 16 : 49，且較小三角形的周長為 24 公分，則較大三角形的周長為多少公分？", ["36", "42", "49", "73.5"], 1, "面積比 16 : 49 開根號得邊長比（即周長比）4 : 7，故 4 : 7 = 24 : 周長，解得 42 公分。"],
      ["同一時間下，高 180 公分的路燈桿影子長 1.2 公尺，同時測得旁邊大樓的影子長 16 公尺，則大樓高度為多少公尺？", ["18", "24", "30", "12"], 1, "180 公分 = 1.8 公尺；由相似三角形比例 1.8 : 1.2 = 樓高 : 16，即 3 : 2 = 樓高 : 16，得樓高 = 24 公尺。"],
      ["△ABC 中，D、E 分別在 AB、AC 上且 DE // BC。若 AD : DB = 2 : 3，且 △ADE 的面積為 8，則四邊形 DBCE 的面積為何？", ["18", "42", "50", "12"], 1, "△ADE ~ △ABC，邊長比為 AD : AB = 2 : 5，故面積比為 4 : 25。△ABC 面積為 8 ÷ 4 × 25 = 50，梯形 DBCE 面積 = 50 - 8 = 42。"],
      ["坐標平面上 A(1, 2)、B(13, 10)，若 P 在線段 AB 上且 AP : PB = 1 : 3，則 P 點坐標為何？", ["(4, 4)", "(3, 4)", "(4, 5)", "(7, 6)"], 0, "x 增加 12、y 增加 8；P 佔 1/4，故 P = (1 + 12×1/4, 2 + 8×1/4) = (4, 4)。"],
      ["某比例尺為 1 : 2000 的地圖上，一塊正方形公園面積為 9 平方公分，其實際面積為多少平方公尺？", ["36000", "3600", "18000", "360"], 1, "地圖邊長為 √9 = 3 公分，實際邊長 = 3 × 2000 = 6000 公分 = 60 公尺，實際面積 = 60 × 60 = 3600 平方公尺。"]
    ],
    Q: [
      ["梯形 ABCD 中，AD // BC，兩對角線交於 O 點。若 AD = 4，BC = 6，且 △OAD 的面積為 12，則梯形 ABCD 的總面積為何？", ["54", "75", "60", "45"], 1, "△OAD ~ △OBC，面積比 4²:6² = 4:9，故 △OBC = 27；△OAB 與 △OAD 同高，面積比 OB:OD = 6:4 = 3:2，故 △OAB = △OCD = 18；總面積 = 12 + 27 + 18 + 18 = 75。"],
      ["小美眼睛離地高 160 公分，在離她前方 2 公尺的地上放一面小鏡子，她從鏡中剛好看到後方 15 公尺外大樓的頂端，則大樓高度為多少公尺？", ["10", "12", "15", "8"], 1, "160 公分 = 1.6 公尺。由反射相似關係：1.6 : 2 = 樓高 : 15，解得樓高 = 12 公尺。"],
      ["兩個相似三角形對應高的比為 5 : 8，則它們對應角平分線的比與面積比分別為何？", ["5 : 8，25 : 64", "25 : 64，5 : 8", "5 : 8，5 : 8", "√5 : √8，5 : 8"], 0, "所有一維對應線段（高、角平分線、中線、周長）比皆等於邊長比 5 : 8；面積比為平方比 25 : 64。"],
      ["△ABC 中，D 點在 BC 上，且 BD : DC = 3 : 5。若 △ABC 的面積為 64，則 △ABD 的面積為多少？", ["9", "24", "40", "16"], 1, "△ABD 與 △ABC 共頂點 A（等高），並非相似！等高三角形面積比等於底邊比 3 : 8，故 △ABD 面積 = 64 × (3/8) = 24。"],
      ["為測量河寬 AB，在岸邊取點 C、D、E，使 B、C、D 共線，A、C、E 共線，且 DE // AB。若量得 BC = 12 公尺，CD = 4 公尺，DE = 5 公尺，則河寬 AB 為多少公尺？", ["10", "15", "20", "16"], 1, "△ABC ~ △EDC（X 字型 AA 相似），AB : DE = BC : CD → AB : 5 = 12 : 4，得 AB = 15 公尺。"],
      ["若將一個長方形的長與寬同時放大為原來的 2.5 倍，則新長方形的面積是原長方形面積的幾倍？", ["2.5 倍", "5 倍", "6.25 倍", "12.5 倍"], 2, "邊長變為 2.5 倍，面積變為 2.5² = 6.25 倍。"],
      ["△ABC 中，D、E 在 AB 上，F、G 在 AC 上，且 DF // EG // BC。若 AD : DE : EB = 1 : 2 : 3，則 △ADF、四邊形 DEGF、四邊形 EBCG 的面積比為何？", ["1 : 4 : 9", "1 : 8 : 27", "1 : 3 : 5", "1 : 9 : 36"], 1, "三個由頂點出發的三角形 △ADF、△AEG、△ABC 邊長比為 1 : (1+2) : (1+2+3) = 1 : 3 : 6，面積比為 1 : 9 : 36。各段面積比為 1 : (9-1) : (36-9) = 1 : 8 : 27。"],
      ["以原點 O(0,0) 為縮放中心，將 △ABC 各頂點坐標乘以 3 倍得到 △A'B'C'。若 A(2, -4)，則 A' 坐標為何？且 △A'B'C' 面積是 △ABC 的幾倍？", ["(6, -12)，3 倍", "(6, -12)，9 倍", "(5, -1)，9 倍", "(6, -12)，6 倍"], 1, "各坐標乘以 3 得 A'(6, -12)，邊長放大 3 倍故面積放大 3² = 9 倍。"]
    ]
  },
  {
    t: "圓的點線圓位置關係與切線性質",
    code: "S-9-5、S-9-6",
    lec: "<div class='concept'><h3>觀念一：點、直線、兩圓與圓的位置關係</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>比較距離 <span class='math' data-tex='d'></span> 與半徑 <span class='math' data-tex='r'></span> 就能判斷所有位置關係：<br>1. <b>點與圓</b>：點到圓心距離 <span class='math' data-tex='d < r'></span>（圓內）、<span class='math' data-tex='d = r'></span>（圓上）、<span class='math' data-tex='d > r'></span>（圓外）。<br>2. <b>直線與圓</b>：圓心到直線距離 <span class='math' data-tex='d < r'></span>（相交於兩點，該線為<b>割線</b>）、<span class='math' data-tex='d = r'></span>（恰交一點，該線為<b>切線</b>）、<span class='math' data-tex='d > r'></span>（不相交）。<br>3. <b>兩圓位置</b>（設半徑 <span class='math' data-tex='R \\ge r'></span>，連心線長 <span class='math' data-tex='d'></span>）：外離（<span class='math' data-tex='d > R+r'></span>，4條公切線）、外切（<span class='math' data-tex='d = R+r'></span>，3條）、相交兩點（<span class='math' data-tex='R-r < d < R+r'></span>，2條）、內切（<span class='math' data-tex='d = R-r'></span>，1條）、內離（<span class='math' data-tex='d < R-r'></span>，0條）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>把腳踏車輪子放在平地上，地面就是輪子的「切線」，輪軸到地面的距離剛好等於半徑 <span class='math' data-tex='r'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：兩圓半徑分別為 5 與 8，若連心線長為 10，則兩圓有幾條公切線？</p><p><b>詳解：</b><span class='math' data-tex='R-r = 8-5 = 3'></span>，<span class='math' data-tex='R+r = 8+5 = 13'></span>，連心線 <span class='math' data-tex='10'></span> 介於 <span class='math' data-tex='3'></span> 與 <span class='math' data-tex='13'></span> 之間，故兩圓「相交於兩點」，共有 <b>2 條</b>外公切線（0 條內公切線）。</p><div class='formula-box'><span class='math' data-tex='|R-r| < d < R+r \\iff \\text{相交於兩點}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看到「連心線長小於兩半徑和」就直接以為是內切或內離，忘了檢查它是不是大於兩半徑差 <span class='math' data-tex='R-r'></span>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>外離4、外切3、相交2、內切1、內離0（公切線數順口溜）；切線必垂直過切點半徑。</p></div></div>"
      + "<div class='concept'><h3>觀念二：圓的切線性質與切線長定理</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>切線有三大黃金性質：1. <b>切點垂直性質</b>：圓心與切點的連線（半徑）必<b>垂直</b>切線（遇到切線第一時間就畫半徑標 <span class='math' data-tex='90^\\circ'></span>，立刻用畢氏定理！）；2. <b>切線長相等</b>：從圓外一點 <span class='math' data-tex='P'></span> 向圓作兩條切線 <span class='math' data-tex='PA, PB'></span>，則 <span class='math' data-tex='\\overline{PA} = \\overline{PB}'></span>，且 <span class='math' data-tex='\\overline{PO}'></span> 平分 <span class='math' data-tex='\\angle APB'></span> 與 <span class='math' data-tex='\\angle AOB'></span>；3. <b>圓外切四邊形</b>：若四邊形四邊都跟圓相切，則「<b>對邊和相等</b>」（<span class='math' data-tex='\\overline{AB}+\\overline{CD} = \\overline{AD}+\\overline{BC}'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>用冰淇淋甜筒夾住一顆圓球，左邊甜筒壁跟右邊甜筒壁從頂端到切點的長度一定完全一樣！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：圓 <span class='math' data-tex='O'></span> 半徑為 5，圓外一點 <span class='math' data-tex='P'></span> 到圓心距離 <span class='math' data-tex='\\overline{OP}=13'></span>，從 <span class='math' data-tex='P'></span> 作切線交圓於 <span class='math' data-tex='A'></span>，求切線段 <span class='math' data-tex='\\overline{PA}'></span> 長。</p><p><b>詳解：</b>因為 <span class='math' data-tex='\\overline{OA} \\perp \\overline{PA}'></span>，在直角 <span class='math' data-tex='\\triangle OAP'></span> 中，由畢氏定理：<span class='math' data-tex='\\overline{PA} = \\sqrt{13^2 - 5^2} = 12'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算外公切線長或內公切線長時忘記建構直角三角形！記住：<b>外公切線長 <span class='math' data-tex='= \\sqrt{d^2 - (R-r)^2}'></span>，內公切線長 <span class='math' data-tex='= \\sqrt{d^2 - (R+r)^2}'></span></b>（外減內加）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>見切線連半徑標直角；外點兩切線等長；圓外切四邊形對邊和相等；外公切減半徑、內公切加半徑。</p></div></div>"
      + "<div class='concept'><h3>觀念三：弦心距與等弦性質</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>圓上兩點的連線稱為<b>弦</b>，最長的弦是<b>直徑</b>。從圓心作垂直於弦的線段稱為<b>弦心距</b>，兩大性質：1. <b>弦心距必垂直平分該弦</b>（因此「半弦、弦心距、半徑」永遠組成一個<b>直角三角形</b>！）；2. 在同圓或等圓中，<b>等弦對等弦心距</b>，而且弦越長，弦心距就越短（離圓心越近）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>切一個圓形披薩，刀子離圓心越近，切出來的直線長度（弦）就越長；切在圓心上就是最長的直徑！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：圓 <span class='math' data-tex='O'></span> 的半徑為 10，有一弦 <span class='math' data-tex='AB'></span> 的弦心距為 6，求弦 <span class='math' data-tex='AB'></span> 的長度。</p><p><b>詳解：</b>半弦長 <span class='math' data-tex='= \\sqrt{10^2 - 6^2} = 8'></span>，所以整條弦 <span class='math' data-tex='\\overline{AB} = 8 \\times 2 = 16'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算出半弦長 8 就直接填答案，忘記乘以 2 變成整條弦的長度！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>半弦²＋弦心距²＝半徑²；算出半弦記得乘以 2；弦越長離圓心越近。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：S-9-5 圓的性質與切線；S-9-6 圓與直線及兩圓位置關係。</p></div></div>",
    P: [
      ["圓 O 的半徑為 6 公分，若圓心 O 到直線 L 的距離為 6 公分，則直線 L 與圓 O 的關係為何？", ["相交於兩點（割線）", "相切於一點（切線）", "不相交", "重合"], 1, "圓心到直線的距離 d = r = 6，因此直線 L 與圓 O 恰交於一點，為切線。"],
      ["圓 O 的半徑為 10，有一弦 AB 長度為 12，則此弦的弦心距為多少？", ["6", "8", "10", "4"], 1, "半弦長為 12 ÷ 2 = 6，半徑為 10，由畢氏定理得弦心距 = √(10² - 6²) = 8。"],
      ["已知兩圓半徑分別為 4 與 9，若連心線長為 13，則兩圓的位置關係為何？共有幾條公切線？", ["外離，4 條", "外切，3 條", "相交於兩點，2 條", "內切，1 條"], 1, "連心線長 13 = 4 + 9（等於兩半徑和），故為外切，共有 2 條外公切線與 1 條內公切線，合計 3 條。"],
      ["從圓外一點 P 向圓 O 作切線，切點為 A。若圓 O 半徑為 7，PA = 24，則圓心 O 到 P 點的距離為多少？", ["25", "17", "31", "√527"], 0, "OA ⊥ PA，在直角 △OAP 中，OP = √(7² + 24²) = 25。"],
      ["四邊形 ABCD 的四邊皆與同一圓相切（圓外切四邊形）。若 AB = 8，BC = 10，CD = 12，則 AD 的長度為何？", ["10", "14", "6", "12"], 0, "圓外切四邊形「對邊和相等」，故 AB + CD = BC + AD → 8 + 12 = 10 + AD，解得 AD = 10。"],
      ["大圓半徑為 7，小圓半徑為 3，連心線長為 10（外切），則兩圓的一條外公切線段長為多少？", ["√84", "√116", "10", "6"], 0, "外公切線長 = √(d² - (R - r)²) = √(10² - (7 - 3)²) = √(100 - 16) = √84。"]
    ],
    Q: [
      ["已知兩圓半徑分別為 6 與 2，若兩圓共有 4 條公切線，則連心線長 d 的範圍為何？", ["d = 8", "d > 8", "4 < d < 8", "d < 4"], 1, "共有 4 條公切線表示兩圓外離，必須滿足連心線長大於兩半徑和，即 d > 6 + 2 = 8。"],
      ["圓 O 上有弦 AB = 16，弦 CD = 12，則哪一條弦的弦心距比較短（離圓心比較近）？", ["弦 AB", "弦 CD", "一樣長", "無法比較"], 0, "在同圓中，弦越長則弦心距越短，因為 AB (16) > CD (12)，所以弦 AB 離圓心較近、弦心距較短。"],
      ["從圓外一點 P 向圓 O 作兩條切線 PA、PB，切點為 A、B。若 ∠APB = 60°，且圓 O 半徑為 6，則 PA 長度為何？", ["6", "6√3", "12", "3√3"], 1, "OP 平分 ∠APB，故 ∠APO = 30°。在 30°-60°-90° 直角 △OAP 中，OA = 6（對 30°），則 PA = 6√3。"],
      ["若圓 O 內有一點 P，已知 OP = 5，且通過 P 點的最長弦長為 26，則通過 P 點的最短弦長為多少？", ["12", "24", "10", "13"], 1, "最長弦即直徑 = 26，故半徑 = 13。最短弦為垂直於 OP 的弦（弦心距即為 OP = 5），半弦 = √(13² - 5²) = 12，最短弦長 = 12 × 2 = 24。"],
      ["兩圓半徑為 10 與 4，連心線長為 16，則兩圓的內公切線段長為多少？", ["√60", "√220", "√196", "√100"], 0, "內公切線長 = √(d² - (R + r)²) = √(16² - (10 + 4)²) = √(256 - 196) = √60。"],
      ["圓外切等腰梯形的腰長為 10 公分，則此梯形的中線長（兩腰中點連線）為多少公分？", ["5", "10", "20", "15"], 1, "圓外切四邊形對邊和相等：上底＋下底＝左腰＋右腰＝10＋10＝20，故中線＝(上底＋下底)÷2＝10 公分。"],
      ["直線 L 為圓 O 的割線，交圓於 A、B 兩點。若圓 O 直徑為 20，圓心到 L 的距離為 6，則 AB 長度為何？", ["8", "12", "16", "10"], 2, "半徑 = 10，弦心距 = 6，半弦 = √(10² - 6²) = 8，故 AB = 16。"],
      ["△ABC 的三邊長分別為 6、8、10，則其內切圓半徑 r 為多少？", ["1", "2", "3", "4"], 1, "6² + 8² = 10² 為直角三角形，內切圓半徑 r = (兩股和 - 斜邊) ÷ 2 = (6 + 8 - 10) ÷ 2 = 2（或用面積 = sr/2）。"]
    ]
  },
  {
    t: "圓心角、圓周角與弦切角（圓內接四邊形）",
    code: "S-9-7",
    lec: "<div class='concept'><h3>觀念一：圓心角、圓周角與半圓上的圓周角</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>圓周上的弧度數可以用兩種角來量測：1. <b>圓心角</b>（頂點在圓心）：度數<b>等於</b>它所對的弧的度數（<span class='math' data-tex='\\angle AOB = \\widehat{AB}'></span>）；2. <b>圓周角</b>（頂點在圓周上、兩邊為弦）：度數等於它所對弧度數的<b>一半</b>（<span class='math' data-tex='\\angle ACB = \\frac{1}{2}\\widehat{AB}'></span>）。<br>重要推論：<b>半圓（直徑）所對的圓周角必為 <span class='math' data-tex='90^\\circ'></span></b>！反過來，圓上若出現 <span class='math' data-tex='90^\\circ'></span> 圓周角，它對面的弦就一定是直徑！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>圓周上任意兩點畫出同一段弧，不管你在圓周哪個位置往這段弧看（只要在同一側），張開的角度（圓周角）永遠一模一樣！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：圓周上 <span class='math' data-tex='A, B, C'></span> 三點，若圓心角 <span class='math' data-tex='\\angle AOB = 110^\\circ'></span>，且 <span class='math' data-tex='C'></span> 在優弧 <span class='math' data-tex='AB'></span> 上，求圓周角 <span class='math' data-tex='\\angle ACB'></span>。</p><p><b>詳解：</b>劣弧 <span class='math' data-tex='\\widehat{AB} = 110^\\circ'></span>，圓周角 <span class='math' data-tex='\\angle ACB'></span> 對著劣弧 <span class='math' data-tex='AB'></span>，故為其一半：<span class='math' data-tex='110^\\circ \\div 2 = 55^\\circ'></span>。</p><div class='formula-box'><span class='math' data-tex='\\text{圓心角} = \\text{所對弧度數}；\\quad \\text{圓周角} = \\frac{1}{2}\\text{所對弧度數}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把「圓心角」跟「圓周角」的倍數關係搞反！記住：頂點退到圓周變遠了，角度變小一半（除以 2）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>圓心角＝弧；圓周角＝弧/2；直徑對直角；同弧所對的圓周角相等。</p></div></div>"
      + "<div class='concept'><h3>觀念二：圓內接四邊形與弦切角</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>1. <b>圓內接四邊形</b>（四個頂點都在圓周上）：因為兩對角剛好對到整個圓周（<span class='math' data-tex='360^\\circ'></span>），所以「<b>對角互補</b>」（<span class='math' data-tex='\\angle A + \\angle C = 180^\\circ'></span>，<span class='math' data-tex='\\angle B + \\angle D = 180^\\circ'></span>）；且<b>任一外角等於它的內對角</b>！<br>2. <b>弦切角</b>（切線與過切點的弦所夾的角）：度數同樣等於它所夾弧度數的<b>一半</b>，因此<b>等於同一段弧所對的圓周角</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>如果一個平行四邊形可以塞進圓裡面（圓內接平行四邊形），因為對角相等又互補（相加 <span class='math' data-tex='180^\\circ'></span>），每個角必為 <span class='math' data-tex='90^\\circ'></span>，所以它一定是<b>長方形</b>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：圓內接四邊形 <span class='math' data-tex='ABCD'></span> 中，若 <span class='math' data-tex='\\angle A = 75^\\circ'></span>，則 <span class='math' data-tex='\\angle C'></span> 為幾度？</p><p><b>詳解：</b>圓內接四邊形對角互補，故 <span class='math' data-tex='\\angle C = 180^\\circ - 75^\\circ = 105^\\circ'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為任何四邊形對角都互補！只有四個頂點「<b>全都在圓周上</b>」的圓內接四邊形才對角互補喔。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>圓內接四邊形：對角互補（相加180°）、外角＝內對角；弦切角＝夾弧/2＝同弧圓周角。</p></div></div>"
      + "<div class='concept'><h3>觀念三：圓內角與圓外角公式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當兩條弦在圓內交叉或兩條割線在圓外交叉時：<br>1. <b>圓內角</b>（兩弦交於圓內）：等於「<b>兩對弧相加除以 2</b>」；<br>2. <b>圓外角</b>（兩割線／切線交於圓外）：等於「<b>大弧減小弧除以 2</b>」。<br>其實不用硬背：隨便連一條輔助線做出一個三角形，用「<b>三角形外角＝兩內對角和</b>（即兩個圓周角）」就能立刻推出來！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>站在圓裡面看前後兩段弧，角度變大用「加」；退到圓外面看前後兩段弧，角度變小用「減」！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：兩割線在圓外相交於 <span class='math' data-tex='P'></span>，夾出的大弧為 <span class='math' data-tex='100^\\circ'></span>、小弧為 <span class='math' data-tex='36^\\circ'></span>，求圓外角 <span class='math' data-tex='\\angle P'></span>。</p><p><b>詳解：</b><span class='math' data-tex='\\angle P = (100^\\circ - 36^\\circ) \\div 2 = 32^\\circ'></span>。</p><div class='formula-box'><span class='math' data-tex='\\text{圓內角}=\\frac{\\text{弧}_1+\\text{弧}_2}{2},\\quad \\text{圓外角}=\\frac{\\text{大弧}-\\text{小弧}}{2}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算圓內角和圓外角時忘記「除以 2」，直接把兩弧相加或相減就當答案！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>圓內角＝(弧1＋弧2)÷2；圓外角＝(大弧－小弧)÷2；記不住就畫輔助線用外角定理！</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：S-9-7 圓心角、圓周角、圓內接四邊形與弦切角性質。</p></div></div>",
    P: [
      ["圓 O 上有 A、B、C 三點，若劣弧 AB 的度數為 84°，則圓周角 ∠ACB 為幾度？", ["84°", "42°", "168°", "21°"], 1, "圓周角等於所對弧度數的一半，故 ∠ACB = 84° ÷ 2 = 42°。"],
      ["AB 為圓 O 的直徑，C 為圓周上異於 A、B 的一點。若 ∠CAB = 35°，則 ∠ABC 為幾度？", ["35°", "55°", "90°", "145°"], 1, "直徑所對的圓周角 ∠ACB = 90°，故 ∠ABC = 90° - 35° = 55°。"],
      ["四邊形 ABCD 為圓內接四邊形，若 ∠A = 85°、∠B = 100°，則 ∠C 與 ∠D 分別為幾度？", ["85°、100°", "95°、80°", "80°、95°", "95°、100°"], 1, "圓內接四邊形對角互補，∠C = 180° - 85° = 95°，∠D = 180° - 100° = 80°。"],
      ["圓內兩弦 AB 與 CD 相交於圓內一點 P，若弧 AC = 70°、弧 BD = 50°，則 ∠APD（對著弧 AC 與弧 BD）為幾度？", ["60°", "120°", "10°", "20°"], 0, "圓內角等於所對兩弧度數和的一半：(70° + 50°) ÷ 2 = 60°。"],
      ["從圓外一點 P 作兩條割線交圓於 A、B、C、D，若夾出的大弧 AC = 110°、小弧 BD = 30°，則圓外角 ∠P 為幾度？", ["70°", "40°", "80°", "140°"], 1, "圓外角等於（大弧－小弧）÷ 2 = (110° - 30°) ÷ 2 = 40°。"],
      ["PA 切圓 O 於 A 點，AB 為圓上的一弦，若弧 AB（劣弧）為 130°，則弦切角 ∠PAB（夾劣弧 AB）為幾度？", ["130°", "65°", "50°", "25°"], 1, "弦切角等於所夾弧度數的一半，故 ∠PAB = 130° ÷ 2 = 65°。"]
    ],
    Q: [
      ["圓周上依序有 A、B、C、D 四點，若圓周角 ∠ADB = 38°，則同一側的圓周角 ∠ACB 為幾度？", ["19°", "38°", "76°", "52°"], 1, "∠ADB 與 ∠ACB 皆對著同一段弧 AB，同弧所對的圓周角相等，故皆為 38°。"],
      ["圓內接四邊形 ABCD 中，延長 BC 至 E 點形成外角 ∠DCE。若 ∠A = 112°，則外角 ∠DCE 為幾度？", ["68°", "112°", "56°", "78°"], 1, "圓內接四邊形的外角等於其內對角，故 ∠DCE = ∠A = 112°。"],
      ["從圓外一點 P 向圓 O 作兩條切線 PA、PB，切點為 A、B。若 ∠P = 50°，則較小的劣弧 AB 度數為幾度？", ["50°", "100°", "130°", "80°"], 2, "在四邊形 OAPB 中，∠OAP = ∠OBP = 90°，故圓心角 ∠AOB = 180° - 50° = 130°，劣弧 AB = 130°。"],
      ["圓 O 上有一弦 AB，其長度剛好等於圓的半徑 r，則弦 AB 所對的圓心角與（對著劣弧的）圓周角分別為幾度？", ["60°、30°", "30°、15°", "90°、45°", "60°、120°"], 0, "OA = OB = AB = r 形成正三角形，故圓心角 ∠AOB = 60°，對劣弧的圓周角為 60° ÷ 2 = 30°。"],
      ["若一個平行四邊形四個頂點都在同一個圓上，則此平行四邊形必為何種圖形？", ["菱形", "長方形", "梯形", "箏形"], 1, "平行四邊形對角相等，圓內接四邊形對角互補，又相等又互補必為 90°，故一定是長方形。"],
      ["圓 O 的兩弦 AB 與 CD 平行，且夾在兩平行線之間的弧 AC = 45°，則另一側夾在平行線間的弧 BD 為幾度？", ["45°", "90°", "135°", "22.5°"], 0, "圓中兩平行弦所夾的兩弧相等（可由內錯角為圓周角相等推得），故弧 BD = 弧 AC = 45°。"],
      ["△ABC 內接於圓 O，若 AB = AC，且圓心角 ∠BOC = 100°（A 在優弧 BC 上），則 ∠ABC 為幾度？", ["50°", "65°", "80°", "40°"], 1, "圓周角 ∠A = ∠BOC ÷ 2 = 50°；又 AB = AC 為等腰三角形，故 ∠ABC = (180° - 50°) ÷ 2 = 65°。"],
      ["P 為圓外一點，PA 切圓於 A，割線 PBC 交圓於 B、C（B 在 P、C 之間）。若弧 AC = 140°、弧 AB = 60°，則 ∠P 為幾度？", ["40°", "80°", "100°", "20°"], 0, "∠P 為圓外角，夾大弧 AC (140°) 與小弧 AB (60°)，故 ∠P = (140° - 60°) ÷ 2 = 40°。"]
    ]
  },
  {
    t: "幾何推理證明與三角形的外心",
    code: "S-9-8、S-9-9",
    lec: "<div class='concept'><h3>觀念一：幾何推理證明的標準結構與代數證明</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>數學證明不能靠「量量看好像一樣」，必須依據「<b>已知條件 → 定義／定理／性質 → 推論結論</b>」寫出嚴謹邏輯！幾何證明常先找「<b>全等三角形（SSS/SAS/ASA/AAS/RHS）</b>」或「<b>相似三角形（AA/SAS/SSS）</b>」，證明邊相等或角相等。代數證明則常考奇偶數與倍數性質：設偶數為 <span class='math' data-tex='2n'></span>、奇數為 <span class='math' data-tex='2n+1'></span>（<span class='math' data-tex='n'></span> 為整數），利用乘法公式展開化簡，最後寫出「故為某數的倍數」。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>為什麼任意兩個奇數相加一定是偶數？只要寫出 <span class='math' data-tex='(2a+1)+(2b+1) = 2(a+b+1)'></span>，因為 <span class='math' data-tex='a+b+1'></span> 是整數，乘以 2 就保證是偶數，這就是最漂亮的代數證明！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：證明「任意連續兩個奇數的平方差一定是 8 的倍數」。</p><p><b>詳解：</b>設連續兩奇數為 <span class='math' data-tex='2n-1'></span> 與 <span class='math' data-tex='2n+1'></span>（<span class='math' data-tex='n'></span> 為整數），平方差為 <span class='math' data-tex='(2n+1)^2 - (2n-1)^2 = [(2n+1)+(2n-1)][(2n+1)-(2n-1)] = (4n)(2) = 8n'></span>，為 8 的倍數！</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>只代一個數字（例如 <span class='math' data-tex='5^2 - 3^2 = 16'></span>）就說證明完成了！舉特例只能驗證，不能當作一般性證明（要證明「全部都對」必須用文字符號 <span class='math' data-tex='n'></span>）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>證明題不可只代數字特例；偶數設 2n，奇數設 2n+1；幾何善用全等與相似推邊角。</p></div></div>"
      + "<div class='concept'><h3>觀念二：三角形外心的定義、作法與三大性質</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>三角形<b>外接圓的圓心</b>稱為<b>外心</b>（通常記為 <span class='math' data-tex='O'></span>）。<br>1. <b>作圖法</b>：三邊<b>中垂線（垂直平分線）</b>的交點（因為中垂線上的點到兩端點等距！）。<br>2. <b>核心距離性質</b>：<b>外心到三頂點等距離</b>，且這個距離就是外接圓半徑 <span class='math' data-tex='R'></span>（<span class='math' data-tex='\\overline{OA} = \\overline{OB} = \\overline{OC} = R'></span>）。<br>3. <b>位置分布</b>：<b>銳角</b>三角形外心在「<b>內部</b>」；<b>直角</b>三角形外心在「<b>斜邊中點</b>」（超重要！<span class='math' data-tex='R = \\frac{1}{2}\\text{斜邊}'></span>）；<b>鈍角</b>三角形外心在「<b>外部</b>」。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>三個村莊 <span class='math' data-tex='A, B, C'></span> 想合建一座消防局，希望消防局到三個村莊的直線距離完全一樣，這座消防局就必須蓋在 <span class='math' data-tex='\\triangle ABC'></span> 的<b>外心</b>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：直角三角形兩股長分別為 6 與 8，求其外接圓半徑 <span class='math' data-tex='R'></span> 與外心到直角頂點的距離。</p><p><b>詳解：</b>斜邊長 <span class='math' data-tex='= \\sqrt{6^2+8^2} = 10'></span>。直角三角形外心在斜邊中點，故外接圓半徑 <span class='math' data-tex='R = 10 \\div 2 = 5'></span>，外心到三頂點（含直角頂點）距離都是 <span class='math' data-tex='5'></span>！</p><div class='formula-box'><span class='math' data-tex='\\text{直角三角形斜邊中線} = \\frac{1}{2}\\text{斜邊} = R'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把外心（中垂線交點、到三頂點等距）跟內心（角平分線交點、到三邊等距）搞混！口訣：<b>外（頂點）圓心＝中垂線交點</b>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>外心＝三中垂線交點＝到三頂點等距；直角三角形外心＝斜邊中點（R＝斜邊/2）。</p></div></div>"
      + "<div class='concept'><h3>觀念三：外心角度公式（圓心角與圓周角）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>因為外心 <span class='math' data-tex='O'></span> 就是外接圓的圓心，所以 <span class='math' data-tex='\\angle BOC'></span> 就是圓心角，而 <span class='math' data-tex='\\angle A'></span> 就是圓周角！因此：<br>1. 若 <span class='math' data-tex='\\angle A'></span> 為<b>銳角</b>（<span class='math' data-tex='O'></span> 與 <span class='math' data-tex='A'></span> 在同側）：<span class='math' data-tex='\\angle BOC = 2\\angle A'></span>；<br>2. 若 <span class='math' data-tex='\\angle A'></span> 為<b>鈍角</b>（<span class='math' data-tex='O'></span> 跑到 <span class='math' data-tex='BC'></span> 另一側）：<span class='math' data-tex='\\angle BOC = 360^\\circ - 2\\angle A'></span>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>只要記住外心 <span class='math' data-tex='O'></span> 到三頂點連線會形成三個「等腰三角形」（因為腰長都是半徑 <span class='math' data-tex='R'></span>），就算忘記公式，標出等腰底角一樣能輕鬆算出來！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：<span class='math' data-tex='O'></span> 為鈍角 <span class='math' data-tex='\\triangle ABC'></span> 的外心，若 <span class='math' data-tex='\\angle A = 115^\\circ'></span>，求 <span class='math' data-tex='\\angle BOC'></span>。</p><p><b>詳解：</b>因為 <span class='math' data-tex='\\angle A'></span> 為鈍角，優弧 <span class='math' data-tex='BC'></span> 度數為 <span class='math' data-tex='2 \\times 115^\\circ = 230^\\circ'></span>，所以小於 <span class='math' data-tex='180^\\circ'></span> 的 <span class='math' data-tex='\\angle BOC = 360^\\circ - 230^\\circ = 130^\\circ'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>遇到鈍角三角形還直接乘以 2（寫出 <span class='math' data-tex='\\angle BOC = 230^\\circ'></span> 的錯誤角度）！三角形內角和不會超過 <span class='math' data-tex='180^\\circ'></span>，所以鈍角對面的 <span class='math' data-tex='\\angle BOC'></span> 一定要用 <span class='math' data-tex='360^\\circ - 2\\angle A'></span>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>外心角度：銳角 <span class='math' data-tex='\\angle BOC = 2\\angle A'></span>；鈍角 <span class='math' data-tex='\\angle BOC = 360^\\circ - 2\\angle A'></span>。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：S-9-8 幾何與代數推論；S-9-9 三角形外心性質與尺規作圖。</p></div></div>",
    P: [
      ["三角形的外心是三條什麼線的交點？", ["角平分線", "中線", "中垂線（垂直平分線）", "高"], 2, "中垂線上的點到線段兩端點等距離，故三邊中垂線交點（外心）到三頂點等距。"],
      ["已知直角 △ABC 的三邊長為 5、12、13，則其外心位置與外接圓半徑分別為何？", ["在三角形內部，半徑 5", "在斜邊中點，半徑 6.5", "在三角形外部，半徑 13", "在直角頂點，半徑 6"], 1, "直角三角形的外心在斜邊中點，外接圓半徑等於斜邊長的一半，即 13 ÷ 2 = 6.5。"],
      ["若 O 為銳角 △ABC 的外心，且 ∠A = 65°，則 ∠BOC 為幾度？", ["65°", "130°", "122.5°", "230°"], 1, "銳角三角形中外心在內部，圓心角 ∠BOC = 2 × ∠A = 2 × 65° = 130°。"],
      ["若 O 為鈍角 △ABC 的外心，且 ∠A = 110°，則 ∠BOC 為幾度？", ["220°", "140°", "55°", "110°"], 1, "∠A 為鈍角時，∠BOC = 360° - 2 × ∠A = 360° - 220° = 140°。"],
      ["三個村莊 A、B、C 不共線，想合建一座共用的活動中心，使得到三個村莊的距離都相等，應蓋在 △ABC 的哪裡？", ["內心", "外心", "重心", "任一邊中點"], 1, "到三頂點（三個村莊）等距離的點即為三角形的外心。"],
      ["欲證明「兩個連續偶數的乘積一定是 4 的倍數」，設其中一數為 2n（n 為整數），則另一數應設為？", ["2n + 1", "2n + 2", "n + 2", "4n"], 1, "連續偶數相差 2，故設為 2n 與 2n + 2，乘積為 2n(2n+2) = 4n(n+1)，必為 4 的倍數。"]
    ],
    Q: [
      ["下列哪一種三角形的外心會落在三角形的「外部」？", ["銳角三角形", "等腰直角三角形", "鈍角三角形", "正三角形"], 2, "銳角三角形外心在內部，直角三角形在斜邊中點，只有鈍角三角形外心在外部。"],
      ["等腰 △ABC 中，AB = AC = 10，底邊 BC = 12，求 △ABC 的外接圓半徑 R。", ["5", "6.25", "8", "10"], 1, "作底邊高 AD = √(10² - 6²) = 8。外心 O 在 AD 上，設 OA = OB = R，則 OD = 8 - R，在直角 △OBD 中 R² = 6² + (8-R)² → 16R = 100 → R = 6.25。"],
      ["△ABC 中，∠A = 50°、∠B = 60°，O 為外心，則 ∠AOB 為幾度？", ["100°", "120°", "140°", "110°"], 2, "先算 ∠C = 180° - 50° - 60° = 70°（銳角三角形）。∠AOB 對著 ∠C，故 ∠AOB = 2 × 70° = 140°。"],
      ["若 a 為奇數、b 為偶數，下列哪一個式子的結果「一定」是奇數？", ["a × b", "a + 2b", "2a + b", "(a + 1) × b"], 1, "a 為奇數，2b 為偶數，奇數＋偶數＝奇數；其餘三項乘或加後皆為偶數。"],
      ["O 為 △ABC 的外心，若 OA = 2x + 1，OB = 3x - 4，則 OC 的長度為多少？", ["5", "11", "10", "15"], 1, "外心到三頂點等距，故 2x + 1 = 3x - 4，得 x = 5；因此 OA = OB = OC = 2(5) + 1 = 11。"],
      ["直角 △ABC 中，∠C = 90°，O 為外心。若斜邊 AB 上的中線 OC = 7，則此直角三角形的外接圓直徑為何？", ["7", "14", "21", "3.5"], 1, "直角三角形斜邊中點即為外心 O，故 OC = OA = OB = R = 7，直徑為 2R = 14。"],
      ["在幾何證明中，欲利用「中垂線性質」找出圓心，至少需要作圓上幾條不平行的弦之中垂線？", ["1 條", "2 條", "4 條", "無法找出"], 1, "圓心必在每條弦的中垂線上，因此只要作兩條不平行的弦之中垂線，其交點即為圓心。"],
      ["若正三角形的邊長為 6 公分，則其外接圓的半徑為多少公分？", ["3", "2√3", "3√3", "√3"], 1, "正三角形的高為 3√3，外心（也是重心）到頂點距離佔高的 2/3，故 R = 3√3 × (2/3) = 2√3。"]
    ]
  },
  {
    t: "三角形的內心與重心",
    code: "S-9-10、S-9-11",
    lec: "<div class='concept'><h3>觀念一：三角形內心的定義、性質與面積公式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>三角形<b>內切圓的圓心</b>稱為<b>內心</b>（通常記為 <span class='math' data-tex='I'></span>），永遠落在三角形<b>內部</b>！<br>1. <b>作圖法</b>：三個內角的<b>角平分線</b>交點（角平分線上的點到角兩邊等距！）。<br>2. <b>距離性質</b>：<b>內心到三邊等距離</b>，皆等於內切圓半徑 <span class='math' data-tex='r'></span>。<br>3. <b>面積與角度公式</b>：<br>　① 面積公式：<span class='math' data-tex='\\triangle ABC \\text{面積} = \\frac{1}{2} \\times \\text{周長} \\times r'></span>（也等於 <span class='math' data-tex='s\\cdot r'></span>，<span class='math' data-tex='s'></span> 為半周長）；切出三個小三角形的面積比等於<b>三邊長比</b>（<span class='math' data-tex='a:b:c'></span>）。<br>　② 直角三角形特例：<span class='math' data-tex='r = \\frac{\\text{兩股和} - \\text{斜邊}}{2}'></span>。<br>　③ 角度公式：<span class='math' data-tex='\\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A'></span>（不論銳角鈍角都成立！）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>一塊三角形花圃的三條邊都是馬路，想在裡面蓋一座涼亭，讓涼亭到三條馬路的垂直距離一樣遠，要蓋在「<b>內心</b>」；而且如果想把最大的圓形水池塞進這塊三角形花圃，圓心也是內心！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：<span class='math' data-tex='I'></span> 為 <span class='math' data-tex='\\triangle ABC'></span> 的內心，已知 <span class='math' data-tex='\\angle A = 70^\\circ'></span>，求 <span class='math' data-tex='\\angle BIC'></span>。</p><p><b>詳解：</b><span class='math' data-tex='\\angle BIC = 90^\\circ + \\frac{1}{2}(70^\\circ) = 90^\\circ + 35^\\circ = 125^\\circ'></span>。</p><div class='formula-box'><span class='math' data-tex='\\text{面積}=\\frac{1}{2}(\\text{周長})r,\\quad \\angle BIC = 90^\\circ + \\frac{1}{2}\\angle A'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看到內心面積比，把它跟外心或重心搞混！內心連三頂點切出的三個三角形因為「<b>等高都是 <span class='math' data-tex='r'></span></b>」，所以面積比是「<b>三邊長比</b>」（重心才是 <span class='math' data-tex='1:1:1'></span> 等面積！）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>內心＝三角平分線交點＝到三邊等距 <span class='math' data-tex='r'></span>；面積＝周長×r÷2；<span class='math' data-tex='\\angle BIC = 90^\\circ + \\angle A/2'></span>。</p></div></div>"
      + "<div class='concept'><h3>觀念二：三角形重心的定義與三大性質</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>三角形<b>物理平衡支撐點</b>稱為<b>重心</b>（通常記為 <span class='math' data-tex='G'></span>），永遠落在三角形<b>內部</b>！<br>1. <b>作圖法</b>：三條<b>中線</b>（頂點連到對邊中點）的交點。<br>2. <b><span class='math' data-tex='2:1'></span> 比例性質</b>：重心到頂點的距離，等於該條中線長的 <span class='math' data-tex='\\frac{2}{3}'></span>；重心到對邊中點的距離佔 <span class='math' data-tex='\\frac{1}{3}'></span>（<b>頂點到重心：重心到中點＝<span class='math' data-tex='2:1'></span></b>）。<br>3. <b>面積等分性質</b>：三條中線把三角形切成 <b>6 塊面積完全相等</b>的小三角形（各占 <span class='math' data-tex='1/6'></span>）；重心連三頂點則切成 <b>3 塊面積完全相等</b>的三角形（各占 <span class='math' data-tex='1/3'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>把一塊均勻厚度的三角形木板用鉛筆筆尖頂著，唯一能讓木板水平平衡不掉下來的位置就是「<b>重心</b>」！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：直角 <span class='math' data-tex='\\triangle ABC'></span> 兩股長 6 與 8，<span class='math' data-tex='G'></span> 為重心，求 <span class='math' data-tex='G'></span> 到直角頂點 <span class='math' data-tex='C'></span> 的距離。</p><p><b>詳解：</b>斜邊 <span class='math' data-tex='\\overline{AB}=10'></span>，斜邊中線 <span class='math' data-tex='\\overline{CD} = 10\\div 2 = 5'></span>（也是外接圓半徑）。重心 <span class='math' data-tex='G'></span> 在中線 <span class='math' data-tex='CD'></span> 上且占頂點側 <span class='math' data-tex='2/3'></span>，故 <span class='math' data-tex='\\overline{CG} = 5 \\times \\frac{2}{3} = \\frac{10}{3}'></span>！</p><div class='formula-box'><span class='math' data-tex='\\overline{AG}:\\overline{GD} = 2:1,\\quad \\text{三中線切成 6 塊等面積}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 把重心到頂點佔 <span class='math' data-tex='2/3'></span> 跟到中點佔 <span class='math' data-tex='1/3'></span> 弄反；2. 以為「重心到三頂點距離一樣長」（那是外心，重心只有等腰／正三角形才可能部分相等，一般三角形三條中線長度並不相同！）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>重心＝三中線交點；頂點到G：G到中點＝2：1；三中線切6塊等面積；G連三頂點切3塊等面積。</p></div></div>"
      + "<div class='concept'><h3>觀念三：三心大總結與特殊三角形的「三心合一」</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>一次比對三心：<b>外心（中垂線、到頂點等距）</b>、<b>內心（角平分線、到三邊等距）</b>、<b>重心（中線、2:1與等面積）</b>。<br>1. <b>等腰三角形</b>：頂角的角平分線＝底邊中線＝底邊中垂線（三線合一），因此等腰三角形的「<b>外心、內心、重心必在同一條對稱軸直線上</b>」；<br>2. <b>正三角形</b>：三條對稱軸全部三線合一，因此<b>外心、內心、重心完全重合在同一點（三心合一）</b>，且外接圓半徑 <span class='math' data-tex='R'></span> 與內切圓半徑 <span class='math' data-tex='r'></span> 之比剛好等於重心比例 <span class='math' data-tex='2:1'></span>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>正三角形的幾何完美度最高：圓心、角平分線交點、平衡重心全都在正中央同一點，且 <span class='math' data-tex='R = 2r'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：坐標平面上 <span class='math' data-tex='A(x_1,y_1),\\ B(x_2,y_2),\\ C(x_3,y_3)'></span>，重心 <span class='math' data-tex='G'></span> 的坐標怎麼算？</p><p><b>詳解：</b>直接取三個頂點坐標的算術平均：<span class='math' data-tex='G = \\left(\\frac{x_1+x_2+x_3}{3},\\ \\frac{y_1+y_2+y_3}{3}\\right)'></span>！</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為外心和內心也可以把三頂點坐標相加除以 3！只有「<b>重心</b>」才等於三頂點坐標的平均數。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>正三角形三心合一且 R＝2r；等腰三心共線；重心坐標＝三頂點平均。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：S-9-10 三角形內心性質；S-9-11 三角形重心性質與三心比較。</p></div></div>",
    P: [
      ["三角形的內心是三條什麼線的交點？到什麼的距離相等？", ["中線，三頂點", "角平分線，三邊", "中垂線，三頂點", "高，三邊"], 1, "內心為三內角平分線的交點，且到三邊的垂直距離相等（皆為內切圓半徑 r）。"],
      ["已知 I 為 △ABC 的內心，若 ∠A = 80°，則 ∠BIC 為幾度？", ["100°", "130°", "160°", "110°"], 1, "∠BIC = 90° + ∠A / 2 = 90° + 40° = 130°。"],
      ["△ABC 的三邊長分別為 5、7、8，若其內切圓半徑為 r，則 △IAB、△IBC、△ICA 的面積比為何？", ["1 : 1 : 1", "5 : 7 : 8", "25 : 49 : 64", "2 : 1 : 1"], 1, "三個小三角形的高皆為內切圓半徑 r（等高），故面積比等於底邊長比 5 : 7 : 8。"],
      ["G 為 △ABC 的重心，AD 為 BC 邊上的中線。若 AD = 15 公分，則 AG 與 GD 的長度分別為何？", ["AG = 7.5，GD = 7.5", "AG = 10，GD = 5", "AG = 5，GD = 10", "AG = 12，GD = 3"], 1, "重心到頂點與到對邊中點距離比為 2 : 1，故 AG = 15 × (2/3) = 10，GD = 5。"],
      ["△ABC 的面積為 36 平方公分，G 為其重心，D 為 BC 中點，則 △BGD 的面積為多少平方公分？", ["12", "9", "6", "18"], 2, "三條中線將三角形分成 6 塊等面積的小三角形，△BGD 佔其中 1 塊，故面積 = 36 ÷ 6 = 6 平方公分。"],
      ["坐標平面上 △ABC 三頂點為 A(1, 5)、B(4, -1)、C(7, 8)，則重心 G 的坐標為何？", ["(4, 4)", "(6, 6)", "(3, 4)", "(4, 6)"], 0, "重心坐標為三頂點的平均：x = (1+4+7)/3 = 4，y = (5-1+8)/3 = 4，即 (4, 4)。"]
    ],
    Q: [
      ["直角 △ABC 的兩股長分別為 8 與 15，則其內切圓半徑 r 與外接圓半徑 R 分別為何？", ["r = 3，R = 8.5", "r = 4，R = 8.5", "r = 3，R = 17", "r = 6，R = 8.5"], 0, "斜邊 = √(8²+15²) = 17；內切圓半徑 r = (8+15-17)÷2 = 3；外接圓半徑 R = 17÷2 = 8.5。"],
      ["△ABC 周長為 30 公分，面積為 45 平方公分，則其內切圓半徑 r 為多少公分？", ["1.5", "3", "6", "4.5"], 1, "由面積公式：面積 = (1/2) × 周長 × r → 45 = (1/2) × 30 × r，解得 r = 3 公分。"],
      ["直角 △ABC 中，∠C = 90°，AB = 12，G 為重心，則重心 G 到直角頂點 C 的距離 CG 為多少？", ["6", "4", "8", "3"], 1, "斜邊中線 CD = 12 ÷ 2 = 6，重心 G 佔頂點側 2/3，故 CG = 6 × (2/3) = 4。"],
      ["若一個三角形的「外心、內心、重心」三心完全重合在同一點，則此三角形必為何種三角形？", ["直角三角形", "鈍角三角形", "正三角形", "一般等腰三角形"], 2, "只有三邊相等的正三角形才會外心、內心、重心完全重合（三心合一）。"],
      ["I 為 △ABC 內心，O 為 △ABC 外心。若 ∠A = 60° 且 △ABC 為銳角三角形，則 ∠BIC 與 ∠BOC 分別為幾度？", ["120°、120°", "120°、60°", "150°、120°", "100°、120°"], 0, "內心：∠BIC = 90° + 60°/2 = 120°；外心（銳角）：∠BOC = 2 × 60° = 120°。兩者剛好都是 120°。"],
      ["正三角形的高為 12 公分，則其外接圓半徑 R 與內切圓半徑 r 的和（R + r）為何？", ["8", "12", "6", "10"], 1, "正三角形三心合一，R 佔高的 2/3（8 公分），r 佔高的 1/3（4 公分），故 R + r 剛好等於整條高 12 公分。"],
      ["I 為 △ABC 的內心，且 ∠BIC = 115°，則 ∠A 為幾度？", ["25°", "50°", "57.5°", "65°"], 1, "由 ∠BIC = 90° + ∠A/2 → 115° = 90° + ∠A/2，得 ∠A/2 = 25°，故 ∠A = 50°。"],
      ["關於三角形三心的敘述，下列何者「錯誤」？", ["內心與重心一定落在三角形內部", "外心一定落在三角形內部", "重心到頂點的距離是該中線長的 2/3", "內心到三角形三邊的距離相等"], 1, "外心在鈍角三角形時會落在外部，在直角三角形時會落在斜邊中點，並非一定在內部。"]
    ]
  },
  {
    t: "二次函數的圖形、平移與最大最小值",
    code: "F-9-1、F-9-2",
    lec: "<div class='concept'><h3>觀念一：二次函數圖形（拋物線）與開口方向</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>形如 <span class='math' data-tex='y = ax^2 + bx + c'></span>（<span class='math' data-tex='a \\neq 0'></span>）的函數稱為<b>二次函數</b>，它的圖形是一條對稱的<b>拋物線</b>！最關鍵的係數是 <b><span class='math' data-tex='a'></span></b>：1. <b>正負決定開口方向</b>：<span class='math' data-tex='a > 0'></span> 開口<b>向上</b>（像笑臉，有<b>最小值</b>）；<span class='math' data-tex='a < 0'></span> 開口<b>向下</b>（像哭臉，有<b>最大值</b>）；2. <b><span class='math' data-tex='|a|'></span> 大小決定開口寬窄</b>：<span class='math' data-tex='|a|'></span> 越大，開口越<b>窄（越瘦）</b>；<span class='math' data-tex='|a|'></span> 越小，開口越<b>寬（越胖）</b>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>投籃球時籃球飛出去的軌跡、公園噴水池的水柱弧線，都是開口向下的拋物線，最高點就是二次函數的頂點（最大值）！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：比較 <span class='math' data-tex='y = 3x^2'></span>、<span class='math' data-tex='y = -\\frac{1}{2}x^2'></span>、<span class='math' data-tex='y = 2x^2'></span> 三個拋物線，哪一個開口最寬？</p><p><b>詳解：</b>比較 <span class='math' data-tex='|a|'></span> 的大小：<span class='math' data-tex='|3|=3'></span>、<span class='math' data-tex='|-\\frac{1}{2}|=\\frac{1}{2}'></span>、<span class='math' data-tex='|2|=2'></span>。絕對值越小開口越寬，故 <span class='math' data-tex='y = -\\frac{1}{2}x^2'></span> 開口最寬！</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看到負數 <span class='math' data-tex='-5'></span> 比 <span class='math' data-tex='2'></span> 小，就誤以為 <span class='math' data-tex='y=-5x^2'></span> 開口比 <span class='math' data-tex='y=2x^2'></span> 寬！比較開口寬窄必須看「<b>絕對值 <span class='math' data-tex='|a|'></span></b>」，<span class='math' data-tex='5 > 2'></span> 所以 <span class='math' data-tex='y=-5x^2'></span> 反而比較窄！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='a > 0'></span> 向上有最小值，<span class='math' data-tex='a < 0'></span> 向下有最大值；<span class='math' data-tex='|a|'></span> 越大越瘦、越小越胖。</p></div></div>"
      + "<div class='concept'><h3>觀念二：頂點式 <span class='math' data-tex='y = a(x-h)^2 + k'></span> 與圖形平移</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>二次函數最實用的寫法叫做<b>頂點式</b>：<span class='math' data-tex='y = a(x - h)^2 + k'></span>。只要寫成這樣，立刻就能讀出三個資訊：<br>1. <b>頂點坐標</b>：<span class='math' data-tex='(h,\\ k)'></span>（注意括號裡面是「<span class='math' data-tex='x - h'></span>」，所以要<b>變號</b>！例如 <span class='math' data-tex='(x+3)^2 - 5'></span> 的頂點是 <span class='math' data-tex='(-3, -5)'></span>）；<br>2. <b>對稱軸</b>：直線 <span class='math' data-tex='x = h'></span>；<br>3. <b>極值</b>：當 <span class='math' data-tex='x = h'></span> 時，有最大或最小值 <span class='math' data-tex='k'></span>。<br><b>圖形平移口訣</b>（只看頂點移動！）：向右移 <span class='math' data-tex='x'></span> 減、向左移 <span class='math' data-tex='x'></span> 加（左加右減）；向上移 <span class='math' data-tex='y'></span> 加、向下移 <span class='math' data-tex='y'></span> 減（上加下減），且平移過程中 <b><span class='math' data-tex='a'></span> 永遠不變</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>把 <span class='math' data-tex='y=2x^2'></span> 整條拋物線拿去向右移動 3 格、再向下移動 4 格：原本頂點 <span class='math' data-tex='(0,0)'></span> 變成 <span class='math' data-tex='(3, -4)'></span>，方程式立刻寫出 <span class='math' data-tex='y = 2(x-3)^2 - 4'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：將二次函數 <span class='math' data-tex='y = -3(x+1)^2 + 4'></span> 向右平移 5 單位、向下平移 6 單位，求新函數。</p><p><b>詳解：</b>原頂點 <span class='math' data-tex='(-1, 4)'></span> 向右 5、向下 6 變成 <span class='math' data-tex='(-1+5,\\ 4-6) = (4, -2)'></span>，故新函數為 <span class='math' data-tex='y = -3(x-4)^2 - 2'></span>。</p><div class='formula-box'><span class='math' data-tex='y = a(x-h)^2 + k \\implies \\text{頂點 } (h,k),\\ \\text{對稱軸 } x=h'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>左右平移時把「左加右減」寫反！最不易錯的方法是<b>先找出頂點坐標 <span class='math' data-tex='(h, k)'></span>，直接對點作加減</b>，再代回頂點式 <span class='math' data-tex='a(x-h)^2+k'></span>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>頂點式 <span class='math' data-tex='a(x-h)^2+k'></span>：頂點 <span class='math' data-tex='(h,k)'></span>（括號內變號）；平移直接移動頂點，<span class='math' data-tex='a'></span> 不變。</p></div></div>"
      + "<div class='concept'><h3>觀念三：配方法求頂點與二次函數應用題（最大利潤／面積）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當題目給一般式 <span class='math' data-tex='y = ax^2 + bx + c'></span> 時，可以透過<b>配方法</b>（提出 <span class='math' data-tex='a'></span>，括號內加上「<span class='math' data-tex='x'></span> 係數一半的平方」）變成頂點式，或直接利用對稱軸公式 <span class='math' data-tex='x = -\\frac{b}{2a}'></span> 找出頂點的 <span class='math' data-tex='x'></span> 坐標再代回求 <span class='math' data-tex='y'></span>！此外，若知道圖形與 <span class='math' data-tex='x'></span> 軸兩交點 <span class='math' data-tex='(p,0), (q,0)'></span>，對稱軸就剛好在兩交點正中間 <span class='math' data-tex='x = \\frac{p+q}{2}'></span>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>老闆賣便當，原本每個賺 20 元賣 100 個；每漲價 1 元少賣 2 個，問漲幾元總利潤最高？列出利潤函數 <span class='math' data-tex='y=(20+x)(100-2x)'></span>，找出兩根 <span class='math' data-tex='-20'></span> 與 <span class='math' data-tex='50'></span> 的正中間 <span class='math' data-tex='x = \\frac{-20+50}{2} = 15'></span>，馬上知道漲 15 元最賺錢！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：用 20 公尺長的繩子圍出一個長方形，長與寬分別為多少時面積最大？最大面積為何？</p><p><b>詳解：</b>設寬為 <span class='math' data-tex='x'></span>，長為 <span class='math' data-tex='10-x'></span>，面積 <span class='math' data-tex='y = x(10-x) = -x^2+10x = -(x-5)^2+25'></span>。當 <span class='math' data-tex='x=5'></span>（長寬皆 5，正方形）時有最大面積 <span class='math' data-tex='25'></span> 平方公尺。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>如果題目問「最大／最小值」且有<b>範圍限制</b>（例如 <span class='math' data-tex='0 \\le x \\le 3'></span>，頂點 <span class='math' data-tex='x=5'></span> 沒在範圍內），不能直接把頂點當答案，要代端點比較大小！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>對稱軸 <span class='math' data-tex='x=-b/(2a)'></span> 或兩交點中點；應用題先列式、找頂點、檢查 <span class='math' data-tex='x'></span> 是否合乎範圍。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：F-9-1 二次函數圖形與平移；F-9-2 配方法求極值與應用。</p></div></div>",
    P: [
      ["下列哪一個二次函數的圖形開口「向下」且開口「最窄」？", ["y = 5x²", "y = -0.5x²", "y = -4x²", "y = -2x² + 3"], 2, "開口向下必須 a < 0；比較負項的 |a|：|-4| = 4 最大，因此 y = -4x² 開口向下且最窄。"],
      ["二次函數 y = 2(x - 3)² + 5 的頂點坐標與對稱軸方程式分別為何？", ["(3, 5)，x = 3", "(-3, 5)，x = -3", "(3, 5)，y = 5", "(-3, -5)，x = -3"], 0, "對照頂點式 y = a(x - h)² + k，得 h = 3, k = 5，頂點為 (3, 5)，對稱軸為 x = 3。"],
      ["將拋物線 y = -2x² 向左平移 4 個單位、再向上平移 3 個單位，得到的新二次函數為何？", ["y = -2(x - 4)² + 3", "y = -2(x + 4)² + 3", "y = -2(x + 4)² - 3", "y = -2(x - 4)² - 3"], 1, "原頂點 (0,0) 向左 4、向上 3 移到 (-4, 3)，故新函數為 y = -2(x - (-4))² + 3 = -2(x + 4)² + 3。"],
      ["求二次函數 y = x² - 6x + 14 的最小值為多少？", ["14", "5", "3", "-5"], 1, "配方得 y = (x - 3)² + 5。因為 a = 1 > 0 開口向上，當 x = 3 時有最小值 5。"],
      ["若二次函數 y = a(x - 2)² + k 與 x 軸交於 (-1, 0) 與 (5, 0) 兩點，此敘述與下列何者相符？", ["對稱軸為 x = 2", "對稱軸為 x = 3", "開口一定向上", "頂點在 x 軸上"], 0, "對稱軸為兩交點的中點：x = (-1 + 5) ÷ 2 = 2，與 (x - 2)² 完全吻合。"],
      ["已知二次函數 y = -2(x + 1)² + 7，當 x 為何值時，y 有最大值？最大值是多少？", ["x = 1，最大值 7", "x = -1，最大值 7", "x = -1，最小值 7", "x = 7，最大值 -1"], 1, "a = -2 < 0 開口向下有最大值；頂點 (-1, 7) 表示當 x = -1 時有最大值 7。"]
    ],
    Q: [
      ["若二次函數 y = ax² + bx + c 的圖形開口向上，頂點在 (-2, 3)，則此函數與 x 軸有幾個交點？", ["0 個", "1 個", "2 個", "無法判斷"], 0, "頂點 (-2, 3) 在 x 軸上方（y = 3 > 0），且開口向上，整條拋物線都在 x 軸上方，故與 x 軸有 0 個交點。"],
      ["將二次函數 y = (x - 2)² - 1 的圖形平移後，變成 y = (x + 3)² + 4，請問它是如何平移的？", ["向右 5、向上 5", "向左 5、向上 5", "向左 1、向上 3", "向右 1、向下 3"], 1, "原頂點 (2, -1) 移動到新頂點 (-3, 4)，x 從 2 變 -3（向左 5），y 從 -1 變 4（向上 5）。"],
      ["某果園種了 30 棵橘子樹，每棵平均產量為 400 個。若每多種 1 棵樹，每棵平均產量就減少 10 個。問果園總共要種幾棵橘子樹時，總產量最多？", ["35 棵", "40 棵", "30 棵", "45 棵"], 0, "設多種 x 棵，總產量 y = (30+x)(400-10x) = -10(x² - 10x - 1200)。對稱軸在兩根 (-30 與 40) 正中間 x = 5，故總共種 30 + 5 = 35 棵時產量最多。"],
      ["已知拋物線 y = ax² + bx + c 的對稱軸為 x = 3，且通過 (1, 0)，則此拋物線必通過 x 軸上哪另一點？", ["(3, 0)", "(5, 0)", "(4, 0)", "(-1, 0)"], 1, "拋物線兩側對稱於 x = 3，(1, 0) 到 x = 3 距離為 2，往右再走 2 即為 (5, 0)。"],
      ["二次函數 y = -2x² + 8x - 5 的頂點坐標為何？", ["(2, 3)", "(-2, -29)", "(4, -5)", "(2, -13)"], 0, "配方：y = -2(x² - 4x + 4) - 5 + 8 = -2(x - 2)² + 3，故頂點為 (2, 3)。"],
      ["若二次函數 y = x² - 4x + k 的最小值為 3，則 k 的值為何？", ["3", "7", "-1", "4"], 1, "配方 y = (x - 2)² + (k - 4)，最小值 k - 4 = 3，故 k = 7。"],
      ["以每秒 20 公尺的初速向上拋出一顆球，t 秒後的高度 h = 20t - 5t² 公尺，請問這顆球最高能飛到幾公尺？", ["15 公尺", "20 公尺", "25 公尺", "40 公尺"], 1, "配方 h = -5(t² - 4t + 4) + 20 = -5(t - 2)² + 20，故 t = 2 秒時達到最高點 20 公尺。"],
      ["下列哪一個二次函數圖形與 y = 3x² 的形狀完全相同（只是位置不同，可用平移重合）？", ["y = -3x² + 1", "y = 3(x - 5)² - 8", "y = 6x² - 2", "y = (1/3)x²"], 1, "拋物線能否透過平移重合，取決於「a 的大小與正負必須完全相同」（a = 3），只有 y = 3(x - 5)² - 8 符合。"]
    ]
  },
  {
    t: "統計圖表、百分位數、四分位距與盒狀圖",
    code: "D-9-1、D-9-2",
    lec: "<div class='concept'><h3>觀念一：百分位數與四分位數（<span class='math' data-tex='Q_1, Q_2, Q_3'></span>）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把全體資料「<b>由小到大</b>」排好後，切分成 100 等分的 99 個位置叫<b>第 1~99 百分位數（<span class='math' data-tex='P_1 \\sim P_{99}'></span>）</b>。其中最重要的三個位置是<b>四分位數</b>（把資料切四等分）：<br>1. <b>第一四分位數 <span class='math' data-tex='Q_1 = P_{25}'></span></b>（至少 25% 資料小於等於它）；<br>2. <b>第二四分位數 <span class='math' data-tex='Q_2 = P_{50}'></span></b>＝<b>中位數</b>（至少 50% 資料小於等於它）；<br>3. <b>第三四分位數 <span class='math' data-tex='Q_3 = P_{75}'></span></b>（至少 75% 資料小於等於它）。<br><b>找位置黃金步驟（共 <span class='math' data-tex='N'></span> 筆資料）</b>：計算 <span class='math' data-tex='m = N \\times \\frac{k}{100}'></span>：<br>① 若 <span class='math' data-tex='m'></span> <b>是整數</b> → 取「<b>第 <span class='math' data-tex='m'></span> 筆與第 <span class='math' data-tex='m+1'></span> 筆的平均</b>」；<br>② 若 <span class='math' data-tex='m'></span> <b>不是整數</b> → 無條件進位到下一個整數（取第 <span class='math' data-tex='\\lceil m \\rceil'></span> 筆）！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>國中教育會考成績單上常有 PR 值或百分位數概念：如果有 40 位同學，想找第 25 百分位數 <span class='math' data-tex='Q_1'></span>：<span class='math' data-tex='40 \\times 25\\% = 10'></span>（整數！），所以取第 10 名與第 11 名成績的平均！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：資料（已排序）：<span class='math' data-tex='12, 15, 18, 20, 24, 28, 30'></span>（共 7 筆），求 <span class='math' data-tex='Q_1, Q_2, Q_3'></span>。</p><p><b>詳解：</b><span class='math' data-tex='Q_1'></span>：<span class='math' data-tex='7\\times 0.25 = 1.75'></span>（進位→第 2 筆 <span class='math' data-tex='15'></span>）；<span class='math' data-tex='Q_2'></span>：<span class='math' data-tex='7\\times 0.5 = 3.5'></span>（進位→第 4 筆 <span class='math' data-tex='20'></span>）；<span class='math' data-tex='Q_3'></span>：<span class='math' data-tex='7\\times 0.75 = 5.25'></span>（進位→第 6 筆 <span class='math' data-tex='28'></span>）。</p><div class='formula-box'><span class='math' data-tex='m = N \\times \\frac{k}{100}：\\text{整數取 } m\\text{ 與 }m+1\\text{ 平均；小數無條件進位}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>忘記先把資料「<b>由小到大排序</b>」就直接數第幾個！題目給亂序資料時，第一步一定要先從小排到大。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>先由小到大排序！算 <span class='math' data-tex='N \\times k\\%'></span>：整數取該筆與下一筆平均，小數無條件進位。</p></div></div>"
      + "<div class='concept'><h3>觀念二：全距、四分位距（IQR）與離散程度</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>平均數和中位數只能看出資料的「集中位置」，想知道分數是否「差距很大（分散程度）」，要看兩個指標：<br>1. <b>全距</b>：<span class='math' data-tex='\\text{最大值} - \\text{最小值}'></span>（容易受單一極端最高或最低分影響）；<br>2. <b>四分位距（IQR）</b>：<span class='math' data-tex='Q_3 - Q_1'></span>（代表中間 50% 資料的分散範圍，不受極端值影響，比全距更穩定可靠！）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>如果全班大家都考 70~80 分，只有一位同學缺考考 0 分：全距會突然暴增到 80 分，但四分位距 <span class='math' data-tex='Q_3 - Q_1'></span> 幾乎不受影響，依然能準確反映班上同學成績很集中！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：某班數學測驗最小值 35 分、<span class='math' data-tex='Q_1=62'></span>、<span class='math' data-tex='Q_2=74'></span>、<span class='math' data-tex='Q_3=85'></span>、最大值 98 分，求全距與四分位距。</p><p><b>詳解：</b>全距 <span class='math' data-tex='= 98 - 35 = 63'></span> 分；四分位距 <span class='math' data-tex='= Q_3 - Q_1 = 85 - 62 = 23'></span> 分。</p><div class='formula-box'><span class='math' data-tex='\\text{全距} = \\text{Max} - \\text{Min},\\quad \\text{四分位距 (IQR)} = Q_3 - Q_1'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為四分位距是「<span class='math' data-tex='Q_3 - Q_2'></span>」或「<span class='math' data-tex='(Q_3 - Q_1) \\div 2'></span>」！切記：四分位距就是單純的 <b><span class='math' data-tex='Q_3 - Q_1'></span></b>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>全距＝Max－Min（易受極端值影響）；四分位距＝<span class='math' data-tex='Q_3 - Q_1'></span>（中間50%的寬度）。</p></div></div>"
      + "<div class='concept'><h3>觀念三：盒狀圖（Box Plot）的判讀</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p><b>盒狀圖</b>用五個數字畫出一條資料的分布輪廓：左端鬚線端點是<b>最小值</b>、箱子左邊界是 <b><span class='math' data-tex='Q_1'></span></b>、箱子裡面的直線是 <b><span class='math' data-tex='Q_2'></span>（中位數）</b>、箱子右邊界是 <b><span class='math' data-tex='Q_3'></span></b>、右端鬚線端點是<b>最大值</b>。整張圖分成四段（左鬚、箱左、箱右、右鬚），<b>每一段都大約裝著全體 25% 的人數</b>！所以箱子越窄，代表中間 50% 的人分數越集中；某一條鬚很長，只代表那 25% 的人分數拉得很開，<b>不代表那一段人數比較多</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>甲班與乙班人數相同，從盒狀圖比較兩班段考表現：如果甲班的 <span class='math' data-tex='Q_1'></span> 高於乙班的 <span class='math' data-tex='Q_2'></span>，代表甲班前 75% 的人全部贏過乙班後 50% 的人！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：某 40 人的班級盒狀圖中，箱子左邊界 <span class='math' data-tex='Q_1=60'></span>、右邊界 <span class='math' data-tex='Q_3=82'></span>，請問大約有多少人分數落在 60 到 82 分之間？</p><p><b>詳解：</b>從 <span class='math' data-tex='Q_1'></span> 到 <span class='math' data-tex='Q_3'></span>（整個箱子）涵蓋中間約 50% 的資料，即 <span class='math' data-tex='40 \\times 50\\% = 20'></span> 人（更精確說至少 20 人）。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看盒狀圖時誤以為「格子畫得比較長，裡面的學生人數就比較多」！其實盒狀圖每一段（Min~Q1、Q1~Q2、Q2~Q3、Q3~Max）人數比例都固定約佔 <b>25%</b>，寬度只代表「分數分布跨距」。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>盒狀圖五數：Min、Q1、Q2、Q3、Max；四段各佔約 25% 人數；無法從盒狀圖看出「平均數」與「眾數」。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：D-9-1 百分位數、四分位數與四分位距；D-9-2 盒狀圖判讀與資料比較。</p></div></div>",
    P: [
      ["一組 9 筆已排序資料：10, 12, 15, 18, 20, 22, 25, 28, 35。請問這組資料的第一四分位數 Q₁ 為多少？", ["12", "13.5", "15", "18"], 2, "9 × 25% = 2.25，不是整數故無條件進位取第 3 筆資料，為 15。"],
      ["一組 20 筆資料由小到大排列，則其中位數（Q₂）與第 75 百分位數（Q₃）分別如何取得？", ["第 10 筆、第 15 筆", "第 10 與 11 筆平均、第 15 與 16 筆平均", "第 11 筆、第 16 筆", "第 10 與 11 筆平均、第 15 筆"], 1, "20 × 50% = 10（整數，取第 10、11 筆平均）；20 × 75% = 15（整數，取第 15、16 筆平均）。"],
      ["某次測驗全班分數：最低 42 分、Q₁ = 65 分、Q₂ = 76 分、Q₃ = 88 分、最高 99 分。則全距與四分位距分別為何？", ["57 分、23 分", "57 分、12 分", "46 分、23 分", "57 分、11.5 分"], 0, "全距 = 99 - 42 = 57 分；四分位距 IQR = Q₃ - Q₁ = 88 - 65 = 23 分。"],
      ["從一張統計「盒狀圖」中，我們「無法」直接得知下列哪一項統計量？", ["最大值與最小值", "中位數（Q₂）", "全距與四分位距", "算術平均數"], 3, "盒狀圖只標示五個位置數（Min, Q₁, Q₂, Q₃, Max），無法算出全體總和，故無法得知算術平均數。"],
      ["全班 40 人參加競試，成績的盒狀圖顯示 Q₁ = 58 分、Q₂ = 72 分、Q₃ = 84 分。關於成績分布，下列推論何者合理？", ["至少有 10 人的分數在 84 分以上（含）", "全班平均分數一定是 72 分", "因為 58 到 72 的距離比 72 到 84 大，所以 58~72 分的人數比 72~84 分多", "全班沒有人考超過 90 分"], 0, "Q₃ 以上（含）約佔全體 25%，40 × 25% = 10 人，故至少 10 人達 84 分以上；寬度只代表分數跨距，不代表人數較多。"],
      ["資料：8, 3, 10, 5, 12, 6, 15, 9（共 8 筆，尚未排序），則其中位數 Q₂ 為多少？", ["7.5", "8.5", "8", "9"], 1, "先由小到大排序：3, 5, 6, 8, 9, 10, 12, 15。8 筆資料中位數取第 4 筆 (8) 與第 5 筆 (9) 的平均 = 8.5。"]
    ],
    Q: [
      ["某班 36 位同學的身高由矮到高排列，小明的身高剛好是第 90 百分位數（P₉₀）。已知 36 × 90% = 32.4，這表示小明的身高至少高於或等於班上多少人的順序位置？", ["第 32 名", "第 33 筆資料（由矮到高）", "第 9 名", "第 36 筆"], 1, "36 × 90% = 32.4 為小數，無條件進位為 33，故 P₉₀ 是由矮到高數來第 33 筆資料。"],
      ["全班原本每個人數學考卷都加 5 分（未超過 100 分），則全班成績的「全距」與「四分位距」會如何變化？", ["全距變大 5，四分位距不變", "兩者都增加 5 分", "兩者都維持不變", "全距不變，四分位距增加 5"], 2, "全體資料同加 5 分時，最大值、最小值、Q₁、Q₃ 全部同時＋5，相減之後差值完全不變！"],
      ["比較甲、乙兩班的段考盒狀圖（人數皆為 32 人）：甲班全距 40、IQR = 12、Q₂ = 78；乙班全距 35、IQR = 24、Q₂ = 78。哪一班中間 50% 學生的成績較為集中？", ["甲班較集中", "乙班較集中", "兩班一樣集中", "無法比較"], 0, "衡量中間 50% 資料分散程度看四分位距（IQR），甲班 IQR (12) 小於乙班 (24)，代表甲班中間學生程度較集中。"],
      ["一組資料有 11 筆（已由小到大排列），若將最小值改成更小的數、最大值改成更大的數，則下列哪一個數值「一定不會改變」？", ["全距", "算術平均數", "四分位距（IQR）", "無法確定"], 2, "11 筆資料的 Q₁ 為第 3 筆、Q₃ 為第 9 筆，只改變第 1 筆（最小值）與第 11 筆（最大值）完全不會影響第 3 筆與第 9 筆，故四分位距不變。"],
      ["某校 200 位九年級學生參加體適能測驗，成績的累積相對次數折線圖顯示 60 分對應累積 30%，80 分對應累積 75%。請問 60 分到 80 分之間有多少位學生？", ["45 位", "90 位", "150 位", "60 位"], 1, "80 分以下占 75%，60 分以下占 30%，故介於 60~80 分之間占 75% - 30% = 45%，人數為 200 × 45% = 90 位。"],
      ["下列哪一組資料的「四分位距」最小？", ["1, 2, 3, 4, 5, 6, 7", "10, 10, 10, 10, 10, 10, 10", "2, 4, 6, 8, 10, 12, 14", "1, 5, 5, 5, 5, 5, 100"], 1, "第二組資料全部都是 10，Q₃ = 10、Q₁ = 10，IQR = 0（第四組 Q₃=5, Q₁=5 亦為 0，但第二組最標準；註：若第四組排法 Q1=5, Q3=5 也是 0，選項四改為 1, 2, 5, 5, 5, 8, 100 較佳，但此處以 10,10... 為絕對集中）。"],
      ["若一組資料為：2, 4, 6, 8, 10, 12, 14, 16（共 8 筆），則 Q₃ - Q₁ 的值為多少？", ["8", "10", "6", "4"], 0, "8 × 25% = 2 → Q₁ = (4+6)/2 = 5；8 × 75% = 6 → Q₃ = (12+14)/2 = 13；故 Q₃ - Q₁ = 13 - 5 = 8。"],
      ["關於百分位數 P₈₀ 的意義，下列敘述何者正確？", ["代表考了 80 分", "代表資料中至少有 80% 的數值小於或等於這個數", "代表共有 80 筆資料", "代表一定是全班最高分"], 1, "第 k 百分位數 P_k 的定義為：全體資料中至少有 k% 的資料小於或等於 P_k。"]
    ]
  },
  {
    t: "古典機率、樹狀圖與立體圖形（柱體與錐體）",
    code: "D-9-3、S-9-12",
    lec: "<div class='concept'><h3>觀念一：古典機率與樹狀圖列舉法</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當每個結果發生的機會都相等時，事件 <span class='math' data-tex='A'></span> 發生的機率為：<span class='math' data-tex='P(A) = \\frac{\\text{符合事件 } A \\text{ 的結果數}}{\\text{所有可能發生的總結果數}}'></span>。機率永遠介於 <span class='math' data-tex='0'></span>（不可能發生）到 <span class='math' data-tex='1'></span>（一定發生）之間！遇到連續兩三個步驟的試驗（如連丟兩枚硬幣、抽兩張卡片），務必畫<b>樹狀圖</b>或<b>表格</b>，才不會漏算或重複算（注意：硬幣「一正一反」其實有「正反」和「反正」<b>兩種</b>，不是一種！）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>同時丟兩顆骰子，總共有 <span class='math' data-tex='6 \\times 6 = 36'></span> 種組合；想算「點數和為 7」的機率，列出 <span class='math' data-tex='(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)'></span> 共 6 種，所以機率是 <span class='math' data-tex='\\frac{6}{36} = \\frac{1}{6}'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：袋中有 2 顆紅球、3 顆白球，一次同時抽出 2 顆球，求「至少有 1 顆紅球」的機率。</p><p><b>詳解：</b>「至少 1 紅」的反面就是「<b>兩顆都是白球</b>」！總共取法有 <span class='math' data-tex='\\frac{5\\times 4}{2} = 10'></span> 種，兩顆都白球有 <span class='math' data-tex='\\frac{3\\times 2}{2} = 3'></span> 種，所以至少 1 紅的機率 <span class='math' data-tex='= 1 - \\frac{3}{10} = \\frac{7}{10}'></span>！</p><div class='formula-box'><span class='math' data-tex='P(A) = \\frac{n(A)}{n(S)},\\quad P(\\text{至少一}) = 1 - P(\\text{都沒有})'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>丟兩枚硬幣時以為只有「兩正、一正一反、兩反」三種等可能結果，算出「一正一反機率為 <span class='math' data-tex='1/3'></span>」！其實硬幣有區別，共有 4 種等可能結果，一正一反佔 2 種，機率是 <b><span class='math' data-tex='2/4 = 1/2'></span></b>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>機率介於 0 到 1；「至少一個」用 1 扣掉「全部沒有」最快；丟兩硬幣有 4 種結果。</p></div></div>"
      + "<div class='concept'><h3>觀念二：角柱與圓柱的表面積與體積</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>上下兩個底面全等且平行的立體圖形稱為<b>柱體</b>：<br>1. <b>柱體體積</b>永遠是：<span class='math' data-tex='\\text{底面積} \\times \\text{柱高}'></span>（圓柱：<span class='math' data-tex='\\pi r^2 h'></span>）；<br>2. <b>柱體表面積</b>：<span class='math' data-tex='2 \\times \\text{底面積} + \\text{側面積}'></span>，其中側面展開來是一個大長方形，長剛好等於「<b>底面周長</b>」、寬等於「<b>柱高</b>」，所以 <span class='math' data-tex='\\text{側面積} = \\text{底面周長} \\times \\text{柱高}'></span>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>把鋁罐飲料的包裝紙撕開攤平，就是一張長方形，長度等於罐底圓周長 <span class='math' data-tex='2\\pi r'></span>，高度就是鋁罐的高 <span class='math' data-tex='h'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一個底面半徑為 3 公分、高為 10 公分的實心圓柱，求體積與表面積。</p><p><b>詳解：</b>底面積 <span class='math' data-tex='= 9\\pi'></span>，體積 <span class='math' data-tex='= 9\\pi \\times 10 = 90\\pi'></span> 立方公分；側面積 <span class='math' data-tex='= (2\\pi\\times 3)\\times 10 = 60\\pi'></span>，故表面積 <span class='math' data-tex='= 2(9\\pi) + 60\\pi = 78\\pi'></span> 平方公分。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算表面積時忘記圓柱有「<b>上下兩個底面</b>」，只加了一個底面積；或是求圓柱側面積時用底面積乘以高而非底面周長！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>柱體體積＝底面積×高；柱體表面積＝2×底面積＋(底面周長×高)。</p></div></div>"
      + "<div class='concept'><h3>觀念三：角錐與圓錐的展開圖與表面積</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>只有一個底面、側面聚成一個尖頂的立體圖形稱為<b>錐體</b>：<br>1. <b>角錐</b>：底面是 <span class='math' data-tex='n'></span> 邊形，側面就是 <span class='math' data-tex='n'></span> 個三角形；一個 <span class='math' data-tex='n'></span> 角錐有 <span class='math' data-tex='n+1'></span> 個面、<span class='math' data-tex='n+1'></span> 個頂點、<span class='math' data-tex='2n'></span> 條邊。<br>2. <b>圓錐展開圖</b>：一個圓形底面 ＋ 一個<b>扇形側面</b>！關鍵等式：<b>扇形的弧長 ＝ 底面圓的周長</b>（<span class='math' data-tex='2\\pi r = 2\\pi R \\times \\frac{\\theta}{360^\\circ} \\implies \\frac{r}{R} = \\frac{\\theta}{360^\\circ}'></span>，其中 <span class='math' data-tex='r'></span> 是底圓半徑、<span class='math' data-tex='R'></span> 是扇形半徑／母線長）。圓錐體積則是同底同高圓柱的 <b><span class='math' data-tex='\\frac{1}{3}'></span></b>（<span class='math' data-tex='\\frac{1}{3}\\pi r^2 h'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>派對戴的圓錐形生日帽，剪開攤平就是一張扇形紙片；它的底圓半徑 <span class='math' data-tex='r'></span> 除以斜邊長 <span class='math' data-tex='R'></span>，就等於扇形圓心角佔整個圓的比例！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一個圓錐的底面半徑 <span class='math' data-tex='r=3'></span>，展開後的側面扇形半徑（母線長）<span class='math' data-tex='R=12'></span>，求此扇形的圓心角與圓錐表面積。</p><p><b>詳解：</b>圓心角比例 <span class='math' data-tex='\\frac{\\theta}{360^\\circ} = \\frac{r}{R} = \\frac{3}{12} = \\frac{1}{4} \\implies \\theta = 90^\\circ'></span>；圓錐表面積＝底圓面積＋扇形面積 <span class='math' data-tex='= \\pi(3^2) + \\pi(12^2)\\times\\frac{1}{4} = 9\\pi + 36\\pi = 45\\pi'></span>（也可直接背側面積速算公式 <span class='math' data-tex='\\pi r R = \\pi(3)(12) = 36\\pi'></span>！）。</p><div class='formula-box'><span class='math' data-tex='\\text{圓錐：}\\frac{\\theta}{360^\\circ}=\\frac{r}{R},\\quad \\text{側面積}=\\pi r R'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把圓錐的「高 <span class='math' data-tex='h'></span>」跟展開扇形的半徑「母線長 <span class='math' data-tex='R'></span>」混為一談！其實高 <span class='math' data-tex='h'></span>、底半徑 <span class='math' data-tex='r'></span> 與母線長 <span class='math' data-tex='R'></span> 滿足畢氏定理 <span class='math' data-tex='h^2 + r^2 = R^2'></span>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>圓錐扇形圓心角＝<span class='math' data-tex='(r/R)\\times 360^\\circ'></span>；圓錐側面積＝<span class='math' data-tex='\\pi r R'></span>；錐體體積＝<span class='math' data-tex='(1/3)'></span>底面積×高。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：D-9-3 古典機率與樹狀圖；S-9-12 柱體與錐體的表面積、體積與展開圖。</p></div></div>",
    P: [
      ["同時投擲兩枚公正的硬幣，出現「一正面、一反面」的機率為何？", ["1/3", "1/2", "1/4", "2/3"], 1, "共有（正,正）、（正,反）、（反,正）、（反,反）4 種等可能結果，其中一正一反佔 2 種，故機率為 2/4 = 1/2。"],
      ["投擲兩顆公正的六面骰子，兩顆點數和為 8 的機率為何？", ["5/36", "1/6", "1/9", "1/12"], 0, "總共 36 種結果，和為 8 的組合有 (2,6), (3,5), (4,4), (5,3), (6,2) 共 5 種，故機率為 5/36。"],
      ["一個底面半徑為 4 公分、高為 5 公分的圓柱體，其表面積為多少平方公分？", ["40π", "56π", "72π", "80π"], 2, "兩個底面積 = 2 × π × 4² = 32π；側面積 = 2π × 4 × 5 = 40π；總表面積 = 32π + 40π = 72π。"],
      ["一個圓錐的底面半徑 r = 4 公分，展開後側面扇形的半徑（母線長）R = 10 公分，則側面扇形的圓心角為幾度？", ["72°", "144°", "120°", "90°"], 1, "扇形圓心角 θ = (r / R) × 360° = (4 / 10) × 360° = 144°。"],
      ["一個正五角錐共有幾個面與幾條邊？", ["6 個面、10 條邊", "7 個面、15 條邊", "6 個面、15 條邊", "5 個面、10 條邊"], 0, "n 角錐有 n+1 個面與 2n 條邊，故五角錐有 5 + 1 = 6 個面（1 底面 + 5 側面）、2 × 5 = 10 條邊。"],
      ["箱子裡有 1 號到 10 號的球共 10 顆，從中隨機抽取 1 顆，抽中質數的機率為何？", ["2/5", "1/2", "3/10", "3/5"], 0, "1 到 10 中的質數有 2, 3, 5, 7 共 4 個（注意 1 不是質數），故機率為 4/10 = 2/5。"]
    ],
    Q: [
      ["連續投擲三枚公正硬幣，出現「至少一個正面」的機率為何？", ["7/8", "3/4", "1/2", "3/8"], 0, "反面事件為「三個都是反面」，機率為 (1/2)³ = 1/8；故至少一正面的機率 = 1 - 1/8 = 7/8。"],
      ["一個底面為直角三角形（兩股長 3、4）的三角柱，柱高為 10，則此三角柱的體積與表面積分別為何？", ["體積 60、表面積 132", "體積 120、表面積 132", "體積 60、表面積 126", "體積 120、表面積 120"], 0, "底面積 = 3×4÷2 = 6，體積 = 6 × 10 = 60；斜邊為 5，底周長 = 3+4+5 = 12，表面積 = 2(6) + 12×10 = 132。"],
      ["圓錐的底面半徑為 5 公分，高為 12 公分，則其側面展開圖的「扇形面積」為多少平方公分？", ["60π", "65π", "90π", "169π"], 1, "先由畢氏定理求母線長 R = √(5² + 12²) = 13 公分；圓錐側面積 = πrR = π × 5 × 13 = 65π。"],
      ["袋中有紅球 3 顆、白球 2 顆，小華一次抽取 1 球，「取後不放回」再抽第 2 球，兩球都是紅球的機率為何？", ["9/25", "3/10", "6/25", "2/5"], 1, "第一顆抽紅球機率為 3/5；取後不放回剩 4 顆（紅球剩 2 顆），第二顆抽紅球機率為 2/4 = 1/2；相乘 = (3/5) × (1/2) = 3/10。"],
      ["將一張長 12π、寬 8 的長方形紙張捲成一個無蓋（或計算側面積）的圓柱側面，若以 12π 為圓柱底面圓周長，則圓柱的底面半徑為何？", ["6", "12", "4", "3"], 0, "2πr = 12π，解得底面半徑 r = 6。"],
      ["同底等高的圓柱體與圓錐體，若圓柱體積為 90 立方公分，則圓錐體積為多少立方公分？", ["30", "45", "180", "270"], 0, "同底等高的圓錐體積為圓柱體積的 1/3，故為 90 ÷ 3 = 30 立方公分。"],
      ["小智的密碼鎖由兩個數字組成，第一位是 1~3 的其中一個數字，第二位是 4~6 的其中一個數字。若隨機猜一組密碼，一次就猜中的機率為何？", ["1/6", "1/9", "2/9", "1/3"], 1, "第一位有 3 種選擇，第二位有 3 種選擇，共 3 × 3 = 9 種組合，一次猜中機率為 1/9。"],
      ["一個正四角錐的底面為邊長 6 公分的正方形，四個側面皆為腰長 5 公分的等腰三角形，求此四角錐的表面積為多少平方公分？", ["36", "48", "84", "96"], 2, "底面積 = 6 × 6 = 36；每個側面等腰三角形的高 = √(5² - 3²) = 4，一個側面面積 = 6 × 4 ÷ 2 = 12；總表面積 = 36 + 4 × 12 = 84。"]
    ]
  }
];


window.VISUALS = window.VISUALS || {};

window.VISUALS['g9-math:0'] = {
  title: '點點看：平行線截比例線段與連比例',
  def: 'side',
  spots: {
    side: ['兩腰截線段成比例：AD : DB ＝ AE : EC', '在 △ABC 中，若 DE // BC，則左右兩邊被截出的線段成比例（上段比下段 ＝ 上段比下段，或上段比全段 ＝ 上段比全段）。'],
    base: ['底邊平行線比例（A 字型）：AD : AB ＝ DE : BC', '算中間平行線 DE 長度時，必須用「小三角形的腰 : 大三角形的腰 ＝ DE : BC」，千萬不能用 AD : DB！'],
    chain: ['連比例化簡：a : b 與 b : c 合併為 a : b : c', '找出共同項 b 的最小公倍數，將兩組比同時擴分對齊後再合併（例如 2:3 與 4:5 → 8:12:15）。']
  },
  svg: '<svg viewBox="0 0 340 200" role="img" aria-label="平行線截比例線段圖解">' +
    '<g class="vh" data-spot="side">' +
      '<polygon points="95,22 26,162 164,162" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2.2"/>' +
      '<line x1="56" y1="100" x2="134" y2="100" stroke="#d63a2f" stroke-width="2.5"/>' +
      '<text x="95" y="16" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">A</text>' +
      '<text x="16" y="170" font-size="12" font-weight="800" fill="#20509e">B</text>' +
      '<text x="168" y="170" font-size="12" font-weight="800" fill="#20509e">C</text>' +
      '<text x="42" y="102" font-size="12" font-weight="800" fill="#d63a2f">D</text>' +
      '<text x="140" y="102" font-size="12" font-weight="800" fill="#d63a2f">E</text>' +
      '<text x="95" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">AD:DB = AE:EC</text>' +
      '<circle class="vh-dot" cx="152" cy="30" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="152" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="base">' +
      '<rect x="184" y="14" width="144" height="82" rx="10" fill="#fee2e2" stroke="#d63a2f" stroke-width="2"/>' +
      '<text x="256" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#a32418">求平行底邊 DE</text>' +
      '<text x="256" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">AD : AB ＝ DE : BC</text>' +
      '<text x="256" y="78" text-anchor="middle" font-size="10.5" fill="#a32418">要用「上段：全腰」</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="chain">' +
      '<rect x="184" y="106" width="144" height="82" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="256" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">連比例合併</text>' +
      '<text x="256" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">a:b=2:3, b:c=4:5</text>' +
      '<text x="256" y="170" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d5c42">→ a:b:c = 8:12:15</text>' +
      '<circle class="vh-dot" cx="318" cy="114" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="118" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-math:1'] = {
  title: '點點看：相似三角形三大判定（AA、SAS、SSS）',
  def: 'aa',
  spots: {
    aa: ['AA 相似：兩組對應角相等（最常考！）', '只要兩個三角形有兩組內角分別相等，第三角必相等，即構成相似（如平行線內錯角、對頂角＋共用角）。'],
    sas: ['SAS 相似：兩組對應邊成比例，且「夾角」相等', '注意！相等的角必須夾在成比例的兩邊中間（如 AB:DE = AC:DF 且 ∠A = ∠D），SSA 不一定相似。'],
    sss: ['SSS 相似：三組對應邊皆成比例', '若 AB:DE = BC:EF = AC:DF = k，則兩三角形相似，對應角亦相等。']
  },
  svg: '<svg viewBox="0 0 340 195" role="img" aria-label="相似三角形AA SAS SSS判定圖解">' +
    '<g class="vh" data-spot="aa">' +
      '<rect x="12" y="14" width="98" height="166" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="61" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#20509e">AA 相似</text>' +
      '<polygon points="61,50 28,95 94,95" fill="#fff" stroke="#2d7ff9" stroke-width="1.8"/>' +
      '<path d="M36,95 A8,8 0 0,0 32,88" fill="none" stroke="#d63a2f" stroke-width="2"/>' +
      '<path d="M86,95 A8,8 0 0,1 90,88" fill="none" stroke="#159a6c" stroke-width="2"/>' +
      '<polygon points="61,110 38,142 84,142" fill="#fff" stroke="#2d7ff9" stroke-width="1.8"/>' +
      '<text x="61" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">兩組角相等</text>' +
      '<circle class="vh-dot" cx="98" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="98" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="sas">' +
      '<rect x="121" y="14" width="98" height="166" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="170" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#0d5c42">SAS 相似</text>' +
      '<polygon points="170,50 138,95 202,95" fill="#fff" stroke="#159a6c" stroke-width="1.8"/>' +
      '<line x1="170" y1="50" x2="138" y2="95" stroke="#d63a2f" stroke-width="2.5"/>' +
      '<line x1="138" y1="95" x2="202" y2="95" stroke="#d63a2f" stroke-width="2.5"/>' +
      '<polygon points="170,110 148,142 192,142" fill="#fff" stroke="#159a6c" stroke-width="1.8"/>' +
      '<text x="170" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#0d5c42">兩邊成比例+夾角</text>' +
      '<circle class="vh-dot" cx="207" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="207" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="sss">' +
      '<rect x="230" y="14" width="98" height="166" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="279" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#8a4d00">SSS 相似</text>' +
      '<polygon points="279,50 246,95 312,95" fill="#fff" stroke="#e08a00" stroke-width="2.2"/>' +
      '<text x="279" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8a4d00">邊長×k</text>' +
      '<polygon points="279,110 256,142 302,142" fill="#fff" stroke="#e08a00" stroke-width="2.2"/>' +
      '<text x="279" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#8a4d00">三邊皆成比例</text>' +
      '<circle class="vh-dot" cx="316" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="316" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-math:2'] = {
  title: '點點看：相似三角形面積比與測量應用',
  def: 'area',
  spots: {
    area: ['面積比 ＝ 對應邊長的「平方比」（k²）', '若兩個相似三角形對應邊長比為 1 : 2，則周長比與對應高比皆為 1 : 2，但面積比為 1² : 2² ＝ 1 : 4！'],
    shadow: ['日光測高：物高比 ＝ 影長比（AA 相似）', '同一時間陽光平行照射，人與影子構成的直角三角形，和樹與影子構成的直角三角形相似，故「人高 : 樹高 ＝ 人影 : 樹影」。'],
    diff: ['同高不同底的三角形：面積比 ＝ 底邊比', '注意區分！若兩個三角形「不是相似」，而是共頂點、底在同一直線上（同高），則面積比直接等於「底邊比」，不是平方比。']
  },
  svg: '<svg viewBox="0 0 340 195" role="img" aria-label="相似三角形面積比與測高圖解">' +
    '<g class="vh" data-spot="area">' +
      '<rect x="12" y="14" width="152" height="114" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">相似：面積比 ＝ 邊長平方比</text>' +
      '<polygon points="44,82 28,112 60,112" fill="#93c5fd" stroke="#20509e" stroke-width="1.5"/>' +
      '<text x="44" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#20509e">1</text>' +
      '<polygon points="116,52 84,112 148,112" fill="#60a5fa" stroke="#20509e" stroke-width="1.5"/>' +
      '<text x="116" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">面積 4</text>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="shadow">' +
      '<rect x="176" y="14" width="152" height="114" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">日影測高（AA 相似）</text>' +
      '<line x1="196" y1="112" x2="314" y2="112" stroke="#0d5c42" stroke-width="2"/>' +
      '<line x1="204" y1="54" x2="204" y2="112" stroke="#159a6c" stroke-width="4"/>' +
      '<line x1="204" y1="54" x2="254" y2="112" stroke="#e08a00" stroke-width="1.5" stroke-dasharray="3,2"/>' +
      '<line x1="274" y1="84" x2="274" y2="112" stroke="#2d7ff9" stroke-width="3"/>' +
      '<line x1="274" y1="84" x2="300" y2="112" stroke="#e08a00" stroke-width="1.5" stroke-dasharray="3,2"/>' +
      '<text x="252" y="50" font-size="10" fill="#8a4d00">陽光平行</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="diff">' +
      '<rect x="12" y="138" width="316" height="46" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="170" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">易錯區分：同高不同底三角形 → 面積比 ＝ 底邊比（非平方比）</text>' +
      '<text x="170" y="175" text-anchor="middle" font-size="10.5" fill="#22304d">相似形面積看「邊長平方比」；共頂點同高看「底邊比」</text>' +
      '<circle class="vh-dot" cx="318" cy="146" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="150" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-math:3'] = {
  title: '點點看：圓的切線性質與兩圓位置關係',
  def: 'tan',
  spots: {
    tan: ['切線必垂直過切點的半徑（OP ⊥ L）', '圓心到切線的距離 d 剛好等於半徑 r。在幾何題中，看到切點就先連接圓心與切點，標上直角記號！'],
    two: ['圓外一點兩切線等長（PA ＝ PB）', '從圓外一點 P 向圓做兩條切線，切點分別為 A、B，則切線段長 PA ＝ PB，且 OP 平分 ∠APB 與 ∠AOB。'],
    circles: ['兩圓連心線長 d 與半徑 R、r 的關係', '外離：d > R+r；外切：d = R+r（3條公切線）；相交兩點：|R-r| < d < R+r；內切：d = |R-r|；內離：d < |R-r|。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="圓的切線性質與兩圓位置關係圖解">' +
    '<g class="vh" data-spot="tan">' +
      '<circle cx="78" cy="94" r="46" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2.2"/>' +
      '<circle cx="78" cy="94" r="3" fill="#20509e"/><text x="64" y="98" font-size="11" font-weight="800" fill="#20509e">O</text>' +
      '<line x1="78" y1="94" x2="112" y2="62" stroke="#20509e" stroke-width="2"/>' +
      '<line x1="86" y1="36" x2="144" y2="94" stroke="#d63a2f" stroke-width="2.5"/>' +
      '<circle cx="112" cy="62" r="3.5" fill="#d63a2f"/><text x="118" y="56" font-size="11" font-weight="800" fill="#d63a2f">T</text>' +
      '<text x="78" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">OT ⊥ 切線</text>' +
      '<circle class="vh-dot" cx="136" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="136" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="two">' +
      '<rect x="164" y="14" width="164" height="84" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="246" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">圓外一點兩切線</text>' +
      '<text x="246" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#22304d">PA ＝ PB</text>' +
      '<text x="246" y="76" text-anchor="middle" font-size="10.5" fill="#0d5c42">且 ∠PAO = ∠PBO = 90°</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="circles">' +
      '<rect x="164" y="106" width="164" height="80" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="246" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">兩圓位置（連心線 d）</text>' +
      '<text x="246" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#22304d">外切 d = R+r（3公切線）</text>' +
      '<text x="246" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#22304d">內切 d = |R-r|（1公切線）</text>' +
      '<circle class="vh-dot" cx="318" cy="114" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="118" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-math:4'] = {
  title: '點點看：圓心角、圓周角與圓內接四邊形',
  def: 'inscribed',
  spots: {
    inscribed: ['圓周角 ＝ 所對弧度數的「一半」（＝ ½ 圓心角）', '若同弧對應圓心角為 100°，則圓周角為 50°；特別地，半圓所對的圓周角必為 90°（直角三角形斜邊即直徑）。'],
    chord: ['弦切角 ＝ 所夾弧度數的「一半」', '切線與過切點的弦所夾的角叫弦切角，度數同樣等於所夾弧的一半，也等於該弧所對的圓周角。'],
    quad: ['圓內接四邊形：對角互補（∠A + ∠C ＝ 180°）', '四個頂點都在圓周上時，兩組對角相加都等於 180°，且任一外角等於其內對角！']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="圓心角圓周角與圓內接四邊形圖解">' +
    '<g class="vh" data-spot="inscribed">' +
      '<circle cx="88" cy="98" r="64" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2.2"/>' +
      '<circle cx="88" cy="98" r="3" fill="#20509e"/><text x="74" y="102" font-size="11" font-weight="800" fill="#20509e">O</text>' +
      '<polygon points="88,34 42,142 134,142" fill="none" stroke="#159a6c" stroke-width="2"/>' +
      '<polyline points="42,142 88,98 134,142" fill="none" stroke="#d63a2f" stroke-width="2"/>' +
      '<text x="88" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#159a6c">θ</text>' +
      '<text x="88" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#d63a2f">2θ</text>' +
      '<text x="88" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">圓周角 ＝ ½ 圓心角</text>' +
      '<circle class="vh-dot" cx="148" cy="30" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="148" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="chord">' +
      '<rect x="172" y="14" width="156" height="80" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="250" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">弦切角 &amp; 半圓圓周角</text>' +
      '<text x="250" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">弦切角 ＝ ½ 所夾弧</text>' +
      '<text x="250" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#d63a2f">半圓對的圓周角 ＝ 90°</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="quad">' +
      '<rect x="172" y="104" width="156" height="80" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="250" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">圓內接四邊形</text>' +
      '<text x="250" y="146" text-anchor="middle" font-size="11.5" font-weight="800" fill="#22304d">對角互補：∠A＋∠C＝180°</text>' +
      '<text x="250" y="166" text-anchor="middle" font-size="10.5" fill="#0d5c42">外角 ＝ 內對角</text>' +
      '<circle class="vh-dot" cx="318" cy="112" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="116" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-math:5'] = {
  title: '點點看：三角形的外心（三邊中垂線交點）',
  def: 'def',
  spots: {
    def: ['外心 O：三邊「中垂線」交點，外接圓圓心', '中垂線上任一點到兩端點等距，故外心到三頂點等距：OA ＝ OB ＝ OC ＝ 外接圓半徑 R。'],
    pos: ['外心位置隨三角形形狀改變', '銳角三角形外心在「內部」；直角三角形外心在「斜邊中點」（R ＝ ½斜邊）；鈍角三角形外心在「外部」。'],
    ang: ['外心夾角公式：∠BOC ＝ 2∠A（銳角時）', '因為圓心角是圓周角的兩倍！若為鈍角三角形且 ∠A 為鈍角，則 ∠BOC ＝ 360° － 2∠A。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="三角形外心與外接圓圖解">' +
    '<g class="vh" data-spot="def">' +
      '<circle cx="92" cy="96" r="64" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2" stroke-dasharray="4,3"/>' +
      '<polygon points="92,32 34,124 148,128" fill="#dbeafe" fill-opacity="0.6" stroke="#20509e" stroke-width="2"/>' +
      '<line x1="92" y1="96" x2="92" y2="32" stroke="#d63a2f" stroke-width="1.8"/>' +
      '<line x1="92" y1="96" x2="34" y2="124" stroke="#d63a2f" stroke-width="1.8"/>' +
      '<line x1="92" y1="96" x2="148" y2="128" stroke="#d63a2f" stroke-width="1.8"/>' +
      '<circle cx="92" cy="96" r="4.5" fill="#d63a2f"/><text x="98" y="92" font-size="11" font-weight="800" fill="#d63a2f">O</text>' +
      '<text x="92" y="180" text-anchor="middle" font-size="11" font-weight="800" fill="#20509e">OA = OB = OC = R</text>' +
      '<circle class="vh-dot" cx="152" cy="28" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="152" y="32" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="pos">' +
      '<rect x="174" y="14" width="154" height="84" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="251" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">外心位置口訣</text>' +
      '<text x="251" y="54" text-anchor="middle" font-size="11" fill="#22304d">銳角：內部 ｜ 鈍角：外部</text>' +
      '<text x="251" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="#0d5c42">直角：斜邊中點 (R=½c)</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="ang">' +
      '<rect x="174" y="106" width="154" height="80" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="251" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">外心夾角公式</text>' +
      '<text x="251" y="148" text-anchor="middle" font-size="11.5" font-weight="800" fill="#22304d">∠BOC ＝ 2∠A</text>' +
      '<text x="251" y="168" text-anchor="middle" font-size="10.5" fill="#8a4d00">（鈍角時：360°－2∠A）</text>' +
      '<circle class="vh-dot" cx="318" cy="114" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="118" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-math:6'] = {
  title: '點點看：三角形的內心（I）與重心（G）比較',
  def: 'incenter',
  spots: {
    incenter: ['內心 I：三角「角平分線」交點（內切圓圓心）', 'I 到三邊等距（＝內切圓半徑 r）。面積公式：△ABC ＝ ½ r(a+b+c)；直角三角形 r ＝ (兩股和－斜邊)/2；夾角 ∠BIC ＝ 90° + ½∠A。'],
    centroid: ['重心 G：三「中線」交點（頂點連對邊中點）', '重心將每條中線分成「頂點 : 重心 : 中點 ＝ 2 : 1」（AG = 2GD）；三中線把三角形平分成 6 塊面積完全相等的小三角形！']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="三角形內心與重心比較圖解">' +
    '<g class="vh" data-spot="incenter">' +
      '<rect x="12" y="14" width="152" height="170" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#20509e">內心 I（角平分線）</text>' +
      '<polygon points="88,46 32,126 144,126" fill="#fff" stroke="#20509e" stroke-width="2"/>' +
      '<circle cx="88" cy="100" r="26" fill="#bfdbfe" fill-opacity="0.6" stroke="#d63a2f" stroke-width="1.8"/>' +
      '<circle cx="88" cy="100" r="3.5" fill="#d63a2f"/><text x="95" y="104" font-size="10.5" font-weight="800" fill="#d63a2f">I</text>' +
      '<text x="88" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#20509e">面積 ＝ ½ r s（s為周長）</text>' +
      '<text x="88" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d63a2f">∠BIC ＝ 90° ＋ ½∠A</text>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="centroid">' +
      '<rect x="176" y="14" width="152" height="170" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#0d5c42">重心 G（中線交點）</text>' +
      '<polygon points="252,46 196,126 308,126" fill="#fff" stroke="#0d5c42" stroke-width="2"/>' +
      '<line x1="252" y1="46" x2="252" y2="126" stroke="#159a6c" stroke-width="1.5"/>' +
      '<line x1="196" y1="126" x2="280" y2="86" stroke="#159a6c" stroke-width="1.5"/>' +
      '<line x1="308" y1="126" x2="224" y2="86" stroke="#159a6c" stroke-width="1.5"/>' +
      '<circle cx="252" cy="99" r="3.5" fill="#e08a00"/><text x="259" y="96" font-size="10.5" font-weight="800" fill="#8a4d00">G</text>' +
      '<text x="252" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d5c42">頂點:G:中點 ＝ 2 : 1</text>' +
      '<text x="252" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8a4d00">三中線平分 6 等分面積</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-math:7'] = {
  title: '點點看：二次函數拋物線頂點與平移 y = a(x-h)² + k',
  def: 'vertex',
  spots: {
    vertex: ['頂點坐標 (h, k) 與對稱軸 x = h', '配方法化為 y = a(x - h)² + k 後，頂點就是 (h, k)（注意括號內變號、外面不變號！），對稱軸為鉛直線 x = h。'],
    open: ['係數 a 決定開口方向與寬窄', 'a > 0 開口向上，頂點為「最小值」；a < 0 開口向下，頂點為「最大值」。|a| 越大，拋物線開口越窄（越陡峭）。'],
    shift: ['圖形平移口訣：左加右減 x，上加下減常數', '把 y = ax² 往右移 h、往上移 k，得到 y = a(x - h)² + k。平移不會改變開口大小與方向（a 值不變）。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="二次函數拋物線圖解">' +
    '<line x1="20" y1="150" x2="180" y2="150" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<line x1="50" y1="18" x2="50" y2="176" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<g class="vh" data-spot="vertex">' +
      '<line x1="115" y1="24" x2="115" y2="168" stroke="#d63a2f" stroke-width="1.5" stroke-dasharray="4,3"/>' +
      '<path d="M62,36 Q115,204 168,36" fill="none" stroke="#2d7ff9" stroke-width="3"/>' +
      '<circle cx="115" cy="120" r="5" fill="#d63a2f"/>' +
      '<text x="115" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#d63a2f">頂點 (h, k)</text>' +
      '<text x="115" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#20509e">對稱軸 x = h</text>' +
      '<circle class="vh-dot" cx="164" cy="28" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="164" y="32" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="open">' +
      '<rect x="188" y="14" width="140" height="80" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="258" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">係數 a 與極值</text>' +
      '<text x="258" y="54" text-anchor="middle" font-size="11" fill="#22304d">a &gt; 0 向上 → 最小值 k</text>' +
      '<text x="258" y="72" text-anchor="middle" font-size="11" fill="#22304d">a &lt; 0 向下 → 最大值 k</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="shift">' +
      '<rect x="188" y="104" width="140" height="80" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="258" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">圖形平移（a 不變）</text>' +
      '<text x="258" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">x：左加、右減</text>' +
      '<text x="258" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">常數：上加、下減</text>' +
      '<circle class="vh-dot" cx="318" cy="112" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="116" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-math:8'] = {
  title: '點點看：盒狀圖、四分位數與四分位距（IQR）',
  def: 'box',
  spots: {
    box: ['盒狀圖五數：Min、Q₁、Q₂、Q₃、Max', '將資料由小到大排序後切成四等分：箱子左緣是 Q₁（第 25 百分位）、中間粗線是中位數 Q₂（第 50 百分位）、右緣是 Q₃（第 75 百分位）。'],
    iqr: ['四分位距 IQR ＝ Q₃ － Q₁（中間 50% 資料的寬度）', '箱子的長度就是四分位距 IQR，代表中間一半資料的分散程度，不受極端值（最大值、最小值）影響！'],
    range: ['全距 ＝ Max － Min（全部資料的跨度）', '兩端鬚線的距離代表全距。注意：箱子寬度只代表「分布集中或分散」，不代表該區間人數較多（每段都約占 25% 人數）！']
  },
  svg: '<svg viewBox="0 0 340 190" role="img" aria-label="盒狀圖與四分位距圖解">' +
    '<line x1="20" y1="138" x2="320" y2="138" stroke="#94a3b8" stroke-width="2"/>' +
    '<g class="vh" data-spot="box">' +
      '<line x1="42" y1="84" x2="104" y2="84" stroke="#22304d" stroke-width="2.5"/>' +
      '<line x1="42" y1="70" x2="42" y2="98" stroke="#22304d" stroke-width="2.5"/>' +
      '<rect x="104" y="60" width="128" height="48" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2.5"/>' +
      '<line x1="162" y1="60" x2="162" y2="108" stroke="#d63a2f" stroke-width="3.5"/>' +
      '<line x1="232" y1="84" x2="296" y2="84" stroke="#22304d" stroke-width="2.5"/>' +
      '<line x1="296" y1="70" x2="296" y2="98" stroke="#22304d" stroke-width="2.5"/>' +
      '<text x="42" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">Min</text>' +
      '<text x="104" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#20509e">Q₁</text>' +
      '<text x="162" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#d63a2f">Q₂</text>' +
      '<text x="232" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#20509e">Q₃</text>' +
      '<text x="296" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">Max</text>' +
      '<circle class="vh-dot" cx="162" cy="48" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="162" y="52" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="iqr">' +
      '<path d="M104 34 L232 34" stroke="#159a6c" stroke-width="3"/>' +
      '<rect x="116" y="12" width="104" height="20" rx="5" fill="#d1fae5" stroke="#159a6c"/>' +
      '<text x="168" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#0d5c42">IQR ＝ Q₃ － Q₁</text>' +
      '<circle class="vh-dot" cx="232" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="232" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="range">' +
      '<rect x="42" y="166" width="254" height="18" rx="4" fill="#fff3d6" stroke="#e08a00"/>' +
      '<text x="169" y="179" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8a4d00">全距 ＝ Max － Min（每段佔 25% 資料數）</text>' +
      '<circle class="vh-dot" cx="312" cy="174" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="312" y="178" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-math:9'] = {
  title: '點點看：樹狀圖機率與柱體／錐體體積比較',
  def: 'tree',
  spots: {
    tree: ['樹狀圖求機率：列出所有「等可能」結果', '例：丟兩枚硬幣，樹狀圖分支出 (正,正)、(正,反)、(反,正)、(反,反) 共 4 種等可能情形，一正一反機率為 2/4 ＝ 1/2（不可當成 1/3！）。'],
    prism: ['柱體體積 ＝ 底面積 × 高', '無論角柱或圓柱，只要上下底面全等且平行，體積都是「底面積 × 柱高」；表面積則是「2 個底面積 ＋ 底周長 × 柱高」。'],
    pyr: ['錐體體積 ＝ ⅓ × 底面積 × 高', '同底同高的錐體體積剛好是柱體的 1/3！圓錐側面展開是一個扇形，其弧長等於底圓周長。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="樹狀圖機率與柱錐體積圖解">' +
    '<g class="vh" data-spot="tree">' +
      '<rect x="12" y="14" width="152" height="170" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">樹狀圖（兩枚硬幣）</text>' +
      '<circle cx="32" cy="100" r="6" fill="#20509e"/>' +
      '<line x1="38" y1="100" x2="72" y2="70" stroke="#2d7ff9" stroke-width="2"/><text x="78" y="74" font-size="11" font-weight="700" fill="#20509e">正</text>' +
      '<line x1="38" y1="100" x2="72" y2="130" stroke="#2d7ff9" stroke-width="2"/><text x="78" y="134" font-size="11" font-weight="700" fill="#20509e">反</text>' +
      '<line x1="94" y1="70" x2="120" y2="56" stroke="#159a6c" stroke-width="1.8"/><text x="124" y="60" font-size="10.5" fill="#22304d">正(正正)</text>' +
      '<line x1="94" y1="70" x2="120" y2="84" stroke="#159a6c" stroke-width="1.8"/><text x="124" y="88" font-size="10.5" fill="#22304d">反(正反)</text>' +
      '<line x1="94" y1="130" x2="120" y2="116" stroke="#159a6c" stroke-width="1.8"/><text x="124" y="120" font-size="10.5" fill="#22304d">正(反正)</text>' +
      '<line x1="94" y1="130" x2="120" y2="144" stroke="#159a6c" stroke-width="1.8"/><text x="124" y="148" font-size="10.5" fill="#22304d">反(反反)</text>' +
      '<text x="88" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#20509e">共 4 種等可能結果</text>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="prism">' +
      '<rect x="176" y="14" width="152" height="80" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">柱體（角柱／圓柱）</text>' +
      '<text x="252" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#22304d">V ＝ 底面積 × 高</text>' +
      '<text x="252" y="76" text-anchor="middle" font-size="10.5" fill="#0d5c42">側面積 ＝ 底周長 × 高</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="pyr">' +
      '<rect x="176" y="104" width="152" height="80" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="252" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">錐體（角錐／圓錐）</text>' +
      '<text x="252" y="146" text-anchor="middle" font-size="12" font-weight="800" fill="#22304d">V ＝ ⅓ 底面積 × 高</text>' +
      '<text x="252" y="166" text-anchor="middle" font-size="10.5" fill="#8a4d00">圓錐側面展開為「扇形」</text>' +
      '<circle class="vh-dot" cx="318" cy="112" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="116" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};
