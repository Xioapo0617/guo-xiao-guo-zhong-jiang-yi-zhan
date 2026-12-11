window.UNIT_DATA7 = window.UNIT_DATA7 || {};
window.UNIT_DATA7.math = [
{
  t: "負數與數線",
  code: "N-7-3、N-7-4",
  lec: "<div class='concept'><h3>觀念一：正數、負數與相反意義的量</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>生活中有些量有兩個相反的方向，例如賺錢與賠錢、零上與零下、海平面以上與以下。我們把基準點定為 <span class='math' data-tex='0'></span>，一個方向用「<span class='math' data-tex='+'></span>」（正數）表示，相反方向就用「<span class='math' data-tex='-'></span>」（負數）表示。<span class='math' data-tex='0'></span> 既不是正數，也不是負數。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>電梯按鍵上的 <span class='math' data-tex='3'></span> 樓記為 <span class='math' data-tex='+3'></span>，地下 <span class='math' data-tex='2'></span> 樓（B2）就記為 <span class='math' data-tex='-2'></span>；冰箱冷凍庫溫度在攝氏零下 <span class='math' data-tex='18'></span> 度，記為 <span class='math' data-tex='-18^\\circ\\text{C}'></span>。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：若以水位線為基準，水位上升 <span class='math' data-tex='15'></span> 公分記為 <span class='math' data-tex='+15'></span> 公分，則水位下降 <span class='math' data-tex='8'></span> 公分應記為何？</p><p><b>詳解：</b>上升記為正，相反的下降就記為負，所以記為 <span class='math' data-tex='-8'></span> 公分。</p><div class='formula-box'>正數 <span class='math' data-tex='> 0'></span>，負數 <span class='math' data-tex='< 0'></span>，<span class='math' data-tex='0'></span> 不是正數也不是負數</div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>誤以為 <span class='math' data-tex='0'></span> 是正數或最小的正整數。其實最小的正整數是 <span class='math' data-tex='1'></span>，<span class='math' data-tex='0'></span> 是正負數的分界點。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>相反方向一正一負；<span class='math' data-tex='0'></span> 是中性基準點，非正非負。</p></div></div>" +

    "<div class='concept'><h3>觀念二：數線三要素與比大小</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>數線是一條畫有原點（<span class='math' data-tex='0'></span>）、正向（通常向右的箭頭）和單位長（每一格固定長度）的直線。在數線上，越往右邊的數越大，越往左邊的數越小。因此正數都比 <span class='math' data-tex='0'></span> 大，負數都比 <span class='math' data-tex='0'></span> 小，負數中數字部分越大反而越靠左、值越小。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>寒流來襲時，合歡山 <span class='math' data-tex='-5^\\circ\\text{C}'></span> 比玉山 <span class='math' data-tex='-2^\\circ\\text{C}'></span> 更冷，所以 <span class='math' data-tex='-5 < -2'></span>。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：比較 <span class='math' data-tex='-3.5'></span>、<span class='math' data-tex='0'></span>、<span class='math' data-tex='-1'></span>、<span class='math' data-tex='2'></span> 的大小，由小到大排列。</p><p><b>詳解：</b>在數線上由左到右依序為 <span class='math' data-tex='-3.5'></span>、<span class='math' data-tex='-1'></span>、<span class='math' data-tex='0'></span>、<span class='math' data-tex='2'></span>，故 <span class='math' data-tex='-3.5 < -1 < 0 < 2'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看到 <span class='math' data-tex='5 > 2'></span> 就誤寫成 <span class='math' data-tex='-5 > -2'></span>。負數比大小時，方向與正數剛好相反。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>數線三要素：原點、正向、單位長；左小右大。</p></div></div>" +

    "<div class='concept'><h3>觀念三：相反數與絕對值</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>在數線上，位於原點兩側且與原點距離相等的兩個數互為「相反數」，例如 <span class='math' data-tex='5'></span> 與 <span class='math' data-tex='-5'></span>，<span class='math' data-tex='0'></span> 的相反數仍是 <span class='math' data-tex='0'></span>。一個數 <span class='math' data-tex='a'></span> 在數線上與原點的距離稱為 <span class='math' data-tex='a'></span> 的「絕對值」，記作 <span class='math' data-tex='|a|'></span>。因為距離不會是負的，所以任何數的絕對值都大於或等於 <span class='math' data-tex='0'></span>。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>從學校門口（原點）往東走 <span class='math' data-tex='300'></span> 公尺（<span class='math' data-tex='+300'></span>）和往西走 <span class='math' data-tex='300'></span> 公尺（<span class='math' data-tex='-300'></span>），雖然方向相反，但離校門口的距離都是 <span class='math' data-tex='300'></span> 公尺。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：求 <span class='math' data-tex='|-7| + |3| - |0|'></span> 的值，並寫出 <span class='math' data-tex='-7'></span> 的相反數。</p><p><b>詳解：</b><span class='math' data-tex='|-7|=7'></span>、<span class='math' data-tex='|3|=3'></span>、<span class='math' data-tex='|0|=0'></span>，所以原式 <span class='math' data-tex='= 7 + 3 - 0 = 10'></span>。<span class='math' data-tex='-7'></span> 的相反數為 <span class='math' data-tex='7'></span>。</p><div class='formula-box'><span class='math' data-tex='|a| \\ge 0'></span>，互為相反數的兩數和為 <span class='math' data-tex='0'></span></div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='|-7|'></span> 寫成 <span class='math' data-tex='-7'></span>，或以為「絕對值為 <span class='math' data-tex='5'></span> 的數只有 <span class='math' data-tex='5'></span>」，其實 <span class='math' data-tex='5'></span> 和 <span class='math' data-tex='-5'></span> 兩個都對。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>絕對值代表「到原點的距離」，一定 <span class='math' data-tex='\\ge 0'></span>；相反數之和必為 <span class='math' data-tex='0'></span>。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 N-7-3（負數與數的四則混合運算）、N-7-4（數的運算規律與數線、絕對值）。</div></div>",
  P: [
    ["若向東走 40 公尺記為 +40 公尺，則向西走 25 公尺應記為何？", ["+25 公尺", "-25 公尺", "+15 公尺", "-65 公尺"], 1, "向東為正，相反方向的向西就記為負，故為 -25 公尺。"],
    ["下列哪一個數既不是正數，也不是負數？", ["-1", "0", "0.1", "1"], 1, "0 是正數與負數的分界點，既不是正數也不是負數。"],
    ["關於數線上的點，下列敘述何者正確？", ["-8 在 -3 的右邊", "-2 比 -5 小", "越往右邊的數越大", "0 是最小的正數"], 2, "數線上越往右邊數值越大；-8 在 -3 左邊，-2 > -5，0 不是正數。"],
    ["數 -6 的相反數與絕對值分別是多少？", ["-6，6", "6，-6", "6，6", "-6，-6"], 2, "-6 的相反數是 6，|-6| = 6。"],
    ["絕對值小於 3 的整數共有幾個？", ["3 個", "4 個", "5 個", "6 個"], 2, "滿足 |x| < 3 的整數有 -2、-1、0、1、2，共 5 個。"],
    ["已知 |a| = 9，則 a 的值可能為何？", ["只有 9", "只有 -9", "9 或 -9", "0 或 9"], 2, "在數線上與原點距離為 9 的點有 9 和 -9 兩個。"]
  ],
  Q: [
    ["某日清晨氣溫為 -3°C，中午氣溫比清晨高 7°C，則中午氣溫為幾度？", ["4°C", "-4°C", "10°C", "-10°C"], 0, "從 -3 往右移動 7 格到達 +4，故中午氣溫為 4°C。"],
    ["將下列四個數由大到小排列：-1.5、-4、0、2.5，正確的順序為何？", ["2.5 > 0 > -4 > -1.5", "2.5 > 0 > -1.5 > -4", "-4 > -1.5 > 0 > 2.5", "0 > 2.5 > -1.5 > -4"], 1, "正數大於 0，0 大於負數，且 -1.5 > -4，故 2.5 > 0 > -1.5 > -4。"],
    ["若甲數與 -12 互為相反數，且乙數的絕對值是 5，則甲數 + 乙數的最大可能值為何？", ["17", "7", "-7", "-17"], 0, "甲數為 12；|乙| = 5 代表乙可為 5 或 -5，故甲 + 乙最大為 12 + 5 = 17。"],
    ["數線上 A 點表示 -4，B 點表示 7，則 A、B 兩點之間的距離為何？", ["3", "-11", "11", "4"], 2, "兩點距離為 |7 - (-4)| = 11。"],
    ["下列各數中，哪一個數的絕對值最大？", ["-12", "9", "0", "-3"], 0, "|-12| = 12，|9| = 9，|0| = 0，|-3| = 3，故 -12 的絕對值最大。"],
    ["已知 a 為負整數，且 |a| < 4，則 a 共有幾個可能的值？", ["3 個", "4 個", "6 個", "7 個"], 0, "負整數且絕對值小於 4 的有 -1、-2、-3，共 3 個。"],
    ["若 |x - 2| = 0，則 x 的值為何？", ["-2", "0", "2", "4"], 2, "只有 0 的絕對值為 0，故 x - 2 = 0，得 x = 2。"],
    ["以 100 公分為基準，身高 108 公分記為 +8 公分，若小華身高記為 -5 公分，則小華實際身高為多少公分？", ["105 公分", "95 公分", "92 公分", "103 公分"], 1, "100 - 5 = 95 公分。"]
  ]
},
{
  t: "整數的四則運算",
  code: "N-7-3、N-7-4",
  lec: "<div class='concept'><h3>觀念一：整數的加減法</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>同號數相加時，把數字部分加起來，保留原來的正負號（如 <span class='math' data-tex='(-3)+(-5)=-8'></span>）。異號數相加時，數字大的減數字小的，符號跟著數字大的走（如 <span class='math' data-tex='(-7)+4=-3'></span>）。遇到減法時，可以轉成「加上它的相反數」，例如 <span class='math' data-tex='a - (-b) = a + b'></span>。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>原本欠朋友 <span class='math' data-tex='50'></span> 元（<span class='math' data-tex='-50'></span>），又借了 <span class='math' data-tex='30'></span> 元（<span class='math' data-tex='-30'></span>），總共欠 <span class='math' data-tex='80'></span> 元（<span class='math' data-tex='-80'></span>）；如果還了 <span class='math' data-tex='60'></span> 元（<span class='math' data-tex='+60'></span>），就只欠 <span class='math' data-tex='20'></span> 元（<span class='math' data-tex='-20'></span>）。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：計算 <span class='math' data-tex='(-12) - (-5) + (-8)'></span>。</p><p><b>詳解：</b>減去 <span class='math' data-tex='-5'></span> 等於加上 <span class='math' data-tex='5'></span>，原式 <span class='math' data-tex='= (-12) + 5 + (-8) = -7 + (-8) = -15'></span>。</p><div class='formula-box'><span class='math' data-tex='a - b = a + (-b)'></span>，<span class='math' data-tex='a - (-b) = a + b'></span></div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>計算 <span class='math' data-tex='(-12) - (-5)'></span> 時忘記負負得正，誤算成 <span class='math' data-tex='-17'></span>。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>同號相加保原號，異號相減看大號；減負等於加正。</p></div></div>" +

    "<div class='concept'><h3>觀念二：整數的乘除法與符號法則</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>整數乘除先看正負號、再算數字：「同號得正、異號得負」。也就是說，兩個正數或兩個負數相乘除，結果是正的；一正一負相乘除，結果是負的。多個非零數連乘時，負數有偶數個結果為正，負數有奇數個結果為負。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>水庫水位每天下降 <span class='math' data-tex='3'></span> 公分（<span class='math' data-tex='-3'></span>），<span class='math' data-tex='4'></span> 天共變化 <span class='math' data-tex='(-3) \\times 4 = -12'></span> 公分（下降 <span class='math' data-tex='12'></span> 公分）。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：計算 <span class='math' data-tex='(-4) \\times (-5) \\times (-2) \\div 8'></span>。</p><p><b>詳解：</b>共有 3 個負號（奇數個），結果為負；數字部分 <span class='math' data-tex='4 \\times 5 \\times 2 \\div 8 = 40 \\div 8 = 5'></span>，故答案為 <span class='math' data-tex='-5'></span>。</p><div class='formula-box'>同號得正（<span class='math' data-tex='+\\times+, -\\times-'></span>），異號得負（<span class='math' data-tex='+\\times-, -\\times+'></span>）</div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把加法和乘法的負號規則搞混，例如誤以為 <span class='math' data-tex='(-3) + (-5) = +8'></span>（負負得正只用在乘除或連續兩個負號，不適用兩負數相加）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>乘除看負號個數：偶數個得正、奇數個得負；<span class='math' data-tex='0'></span> 不可作除數。</p></div></div>" +

    "<div class='concept'><h3>觀念三：四則混合運算與分配律</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>混合運算順序永遠是：先算括號內（小括號 → 中括號 → 大括號），再算乘除，最後算加減；同級運算由左而右。遇到有共同因數的加減算式時，可以善用分配律 <span class='math' data-tex='a \\times b + a \\times c = a \\times (b + c)'></span> 簡化計算。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>買 <span class='math' data-tex='99'></span> 個每份 <span class='math' data-tex='15'></span> 元的點心，用 <span class='math' data-tex='15 \\times (100 - 1) = 1500 - 15 = 1485'></span> 元，比直式快又不容易算錯。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：計算 <span class='math' data-tex='(-37) \\times 18 + (-37) \\times 82'></span>。</p><p><b>詳解：</b>提出公因數 <span class='math' data-tex='-37'></span>：<span class='math' data-tex='(-37) \\times (18 + 82) = (-37) \\times 100 = -3700'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>忽略先乘除後加減，例如把 <span class='math' data-tex='10 - 2 \\times (-3)'></span> 先算 <span class='math' data-tex='10 - 2 = 8'></span> 再乘 <span class='math' data-tex='-3'></span>。正確應先算 <span class='math' data-tex='2 \\times (-3) = -6'></span>，再算 <span class='math' data-tex='10 - (-6) = 16'></span>。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>先括號、再乘除、後加減；看到公因數先提再算。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 N-7-3（負數與數的四則混合運算）、N-7-4（數的運算規律：交換律、結合律、分配律）。</div></div>",
  P: [
    ["計算 (-15) + 9 的結果為何？", ["-24", "-6", "6", "24"], 1, "異號數相加，15 - 9 = 6，符號跟隨數字較大的 -15，故為 -6。"],
    ["計算 8 - (-12) 的結果為何？", ["-4", "4", "20", "-20"], 2, "減負等於加正，8 + 12 = 20。"],
    ["計算 (-6) × (-7) 的結果為何？", ["-42", "42", "-13", "13"], 1, "負負得正，6 × 7 = 42。"],
    ["計算 (-48) ÷ 6 × (-2) 的結果為何？", ["-16", "16", "-4", "4"], 1, "(-48) ÷ 6 = -8，(-8) × (-2) = 16。"],
    ["計算 5 - 3 × (-4) 的結果為何？", ["-8", "8", "17", "-7"], 2, "先乘除後加減：3 × (-4) = -12，5 - (-12) = 5 + 12 = 17。"],
    ["利用分配律計算 (-25) × 37 + (-25) × 63，結果為何？", ["-2500", "2500", "-250", "250"], 0, "提出 -25：(-25) × (37 + 63) = (-25) × 100 = -2500。"]
  ],
  Q: [
    ["計算 (-23) + (-17) - (-10) 的值為何？", ["-50", "-30", "-16", "4"], 1, "(-23) + (-17) = -40，-40 + 10 = -30。"],
    ["計算 |-18| + (-5) × 4 的值為何？", ["52", "-2", "2", "-38"], 1, "|-18| = 18，(-5) × 4 = -20，18 + (-20) = -2。"],
    ["計算 (-2) × 3 × (-5) × (-1) 的結果為何？", ["30", "-30", "10", "-10"], 1, "共有 3 個負數（奇數個）故為負，2 × 3 × 5 × 1 = 30，答案 -30。"],
    ["計算 24 ÷ (-4) - (-3) × 5 的結果為何？", ["-21", "9", "-9", "21"], 1, "24 ÷ (-4) = -6，(-3) × 5 = -15，-6 - (-15) = -6 + 15 = 9。"],
    ["計算 99 × (-46) 的結果為何？", ["-4554", "-4646", "4554", "-4546"], 0, "(100 - 1) × (-46) = -4600 + 46 = -4554。"],
    ["計算 16 - [4 - (-8)] ÷ 3 的值為何？", ["12", "20", "4", "8"], 0, "4 - (-8) = 12，12 ÷ 3 = 4，16 - 4 = 12。"],
    ["若甲 × (-15) = 90，則甲的值為何？", ["6", "-6", "75", "-75"], 1, "甲 = 90 ÷ (-15) = -6。"],
    ["某冷凍庫原本為 -4°C，啟動降溫後每小時下降 3°C，經過 5 小時後冷凍庫溫度為幾度？", ["-19°C", "11°C", "-15°C", "-11°C"], 0, "-4 + (-3) × 5 = -4 + (-15) = -19°C。"]
  ]
},
{
  t: "指數律與科學記號",
  code: "N-7-6、N-7-7、N-7-8",
  lec: "<div class='concept'><h3>觀念一：乘方的意義與負數底數</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把同一個數 <span class='math' data-tex='a'></span> 連乘 <span class='math' data-tex='n'></span> 次，可簡記為 <span class='math' data-tex='a^n'></span>，其中 <span class='math' data-tex='a'></span> 叫做底數，<span class='math' data-tex='n'></span> 叫做指數。特別注意括號的位置：<span class='math' data-tex='(-2)^4 = (-2)\\times(-2)\\times(-2)\\times(-2) = 16'></span>，但 <span class='math' data-tex='-2^4 = -(2\\times 2\\times 2\\times 2) = -16'></span>！</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>細胞分裂每 <span class='math' data-tex='20'></span> 分鐘一分為二，分裂 <span class='math' data-tex='5'></span> 次後數量變成 <span class='math' data-tex='2^5 = 32'></span> 個。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：比較 <span class='math' data-tex='(-3)^2'></span> 與 <span class='math' data-tex='-3^2'></span> 的值。</p><p><b>詳解：</b><span class='math' data-tex='(-3)^2 = (-3)\\times(-3) = 9'></span>；<span class='math' data-tex='-3^2 = -(3\\times 3) = -9'></span>，兩者相差 <span class='math' data-tex='18'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='2^3'></span> 算成 <span class='math' data-tex='2 \\times 3 = 6'></span>（正解是 <span class='math' data-tex='2 \\times 2 \\times 2 = 8'></span>），或忘記 <span class='math' data-tex='-3^2'></span> 負號不在括號內。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>有括號負號一起乘，沒括號負號放外面；<span class='math' data-tex='a^0 = 1'></span>（<span class='math' data-tex='a \\ne 0'></span>）。</p></div></div>" +

    "<div class='concept'><h3>觀念二：指數律</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>底數相同時，乘除可以化簡成指數的加減：<span class='math' data-tex='a^m \\times a^n = a^{m+n}'></span>、<span class='math' data-tex='a^m \\div a^n = a^{m-n}'></span>（<span class='math' data-tex='a \\ne 0'></span>）；次方再一次方要相乘：<span class='math' data-tex='(a^m)^n = a^{m \\times n}'></span>；不同底數同次方：<span class='math' data-tex='(a \\times b)^n = a^n \\times b^n'></span>。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>電腦容量 <span class='math' data-tex='1\\text{ KB} = 2^{10}\\text{ B}'></span>，<span class='math' data-tex='1\\text{ MB} = 2^{10}\\text{ KB} = 2^{10} \\times 2^{10} = 2^{20}\\text{ B}'></span>。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：化簡 <span class='math' data-tex='2^5 \\times 2^3 \\div 2^4'></span>，並以指數表示。</p><p><b>詳解：</b>指數先加後減：<span class='math' data-tex='2^{5+3-4} = 2^4 = 16'></span>。</p><div class='formula-box'><span class='math' data-tex='a^m \\times a^n = a^{m+n}'></span>，<span class='math' data-tex='a^m \\div a^n = a^{m-n}'></span>，<span class='math' data-tex='(a^m)^n = a^{mn}'></span></div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='2^3 \\times 2^4'></span> 誤寫成 <span class='math' data-tex='2^{12}'></span> 或 <span class='math' data-tex='4^7'></span>。底數不變、指數相加才對！</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>同底相乘指數加、相除指數減、次方再次方指數乘。</p></div></div>" +

    "<div class='concept'><h3>觀念三：科學記號</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>很大或很小的正數可以寫成 <span class='math' data-tex='a \\times 10^n'></span> 的形式，其中 <span class='math' data-tex='1 \\le a < 10'></span>，<span class='math' data-tex='n'></span> 是整數，這就是科學記號。比大小時先看 <span class='math' data-tex='10'></span> 的次方 <span class='math' data-tex='n'></span>，<span class='math' data-tex='n'></span> 越大數就越大；<span class='math' data-tex='n'></span> 相同才比前面的 <span class='math' data-tex='a'></span>。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>光速約每秒 <span class='math' data-tex='3 \\times 10^8'></span> 公尺，奈米晶片線寬 <span class='math' data-tex='3'></span> 奈米等於 <span class='math' data-tex='3 \\times 10^{-9}'></span> 公尺。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：將 <span class='math' data-tex='4500000'></span> 與 <span class='math' data-tex='0.00023'></span> 寫成科學記號。</p><p><b>詳解：</b><span class='math' data-tex='4500000 = 4.5 \\times 10^6'></span>；<span class='math' data-tex='0.00023 = 2.3 \\times 10^{-4}'></span>（小數點往右移 4 位，故次方為 <span class='math' data-tex='-4'></span>）。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>寫成 <span class='math' data-tex='45 \\times 10^5'></span> 或 <span class='math' data-tex='0.23 \\times 10^{-3}'></span>，忘了前面的 <span class='math' data-tex='a'></span> 必須符合 <span class='math' data-tex='1 \\le a < 10'></span>。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>科學記號 <span class='math' data-tex='a \\times 10^n'></span>：<span class='math' data-tex='1 \\le a < 10'></span>；比大小先看 <span class='math' data-tex='n'></span> 再看 <span class='math' data-tex='a'></span>。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 N-7-6（指數的意義）、N-7-7（指數律）、N-7-8（科學記號）。</div></div>",
  P: [
    ["計算 (-2)^3 的值為何？", ["8", "-8", "6", "-6"], 1, "(-2) × (-2) × (-2) = -8。"],
    ["計算 -4^2 + (-4)^2 的值為何？", ["0", "32", "-32", "16"], 0, "-4^2 = -16，(-4)^2 = 16，-16 + 16 = 0。"],
    ["化簡 3^4 × 3^5 ÷ 3^2 等于 3 的幾次方？", ["7", "11", "18", "10"], 0, "4 + 5 - 2 = 7，故為 3^7。"],
    ["化簡 (5^2)^3 的結果為何？", ["5^5", "5^6", "5^8", "25^3"], 1, "(5^2)^3 = 5^(2×3) = 5^6。"],
    ["將 680000 寫成科學記號應為何？", ["68 × 10^4", "6.8 × 10^5", "0.68 × 10^6", "6.8 × 10^4"], 1, "6.8 介於 1 與 10 之間，小數點往左移 5 位，故為 6.8 × 10^5。"],
    ["將 0.000072 寫成科學記號應為何？", ["7.2 × 10^-5", "7.2 × 10^-4", "72 × 10^-6", "7.2 × 10^5"], 0, "小數點往右移 5 位變成 7.2，故為 7.2 × 10^-5。"]
  ],
  Q: [
    ["計算 (-1)^2025 + (-1)^2026 的值為何？", ["0", "2", "-2", "1"], 0, "(-1) 的奇數次方為 -1，偶數次方為 1，-1 + 1 = 0。"],
    ["已知 2^a = 32，3^b = 81，則 a + b 的值為何？", ["7", "8", "9", "10"], 2, "32 = 2^5 得 a = 5；81 = 3^4 得 b = 4，故 a + b = 9。"],
    ["計算 (2 × 10^5) × (3 × 10^4) 的結果，並以科學記號表示為何？", ["6 × 10^20", "6 × 10^9", "5 × 10^9", "0.6 × 10^10"], 1, "(2 × 3) × 10^(5+4) = 6 × 10^9。"],
    ["比較甲 = 3.2 × 10^-5、乙 = 9.8 × 10^-6、丙 = 1.5 × 10^-5 的大小，何者最大？", ["甲", "乙", "丙", "一樣大"], 0, "10^-5 大於 10^-6，再比較 3.2 > 1.5，故甲最大。"],
    ["若 8^4 = 2^□，則 □ 應填入多少？", ["7", "12", "16", "32"], 1, "8 = 2^3，故 8^4 = (2^3)^4 = 2^12。"],
    ["計算 4^5 × 25^5 的結果有幾個 0（在尾數）？", ["5 個", "8 個", "10 個", "12 個"], 2, "4^5 × 25^5 = (4 × 25)^5 = 100^5 = (10^2)^5 = 10^10，尾數有 10 個 0。"],
    ["計算 7^0 + (-5)^0 - 3^1 的值為何？", ["-1", "1", "-2", "0"], 0, "7^0 = 1，(-5)^0 = 1，3^1 = 3，1 + 1 - 3 = -1。"],
    ["已知 1 微米 = 10^-6 公尺，某病毒直徑為 0.08 微米，相當於多少公尺（以科學記號表示）？", ["8 × 10^-8 公尺", "8 × 10^-7 公尺", "8 × 10^-6 公尺", "0.8 × 10^-7 公尺"], 0, "0.08 × 10^-6 = (8 × 10^-2) × 10^-6 = 8 × 10^-8 公尺。"]
  ]
},
{
  t: "因數分解與分數四則運算",
  code: "N-7-1、N-7-2、N-7-5",
  lec: "<div class='concept'><h3>觀念一：質數、合數與標準分解式</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>大於 <span class='math' data-tex='1'></span> 的整數中，除了 <span class='math' data-tex='1'></span> 和自己以外沒有其他正因數的數叫「質數」（如 <span class='math' data-tex='2, 3, 5, 7, 11'></span>），有其他正因數的叫「合數」，<span class='math' data-tex='1'></span> 既不是質數也不是合數。把一個合數寫成質因數由小到大連乘的指數形式，就是「標準分解式」。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p><span class='math' data-tex='2'></span> 是唯一的偶數質數，就像獨一無二的雙號門牌；密碼學中的 RSA 加密就是利用超大質數相乘來保護網路安全。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：寫出 <span class='math' data-tex='180'></span> 的標準分解式。</p><p><b>詳解：</b>用短除法依序除以 <span class='math' data-tex='2, 2, 3, 3, 5'></span>，得 <span class='math' data-tex='180 = 2^2 \\times 3^2 \\times 5'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='1'></span> 當成質數，或在標準分解式中出現合數（例如寫成 <span class='math' data-tex='4 \\times 9 \\times 5'></span>）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>最小質數是 <span class='math' data-tex='2'></span>；標準分解式底數全為質數且由小到大。</p></div></div>" +

    "<div class='concept'><h3>觀念二：最大公因數與最小公倍數</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>用標準分解式求最大公因數 <span class='math' data-tex='(a, b)'></span>：取「共同的質因數」中「次方較小」的相乘（若沒有共同質因數則互質，最大公因數為 <span class='math' data-tex='1'></span>）。求最小公倍數 <span class='math' data-tex='[a, b]'></span>：取「出現過的所有質因數」中「次方較大」的相乘。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>將長 <span class='math' data-tex='24'></span> 公分、寬 <span class='math' data-tex='18'></span> 公分的紙剪成最大的同樣正方形（無剩餘），邊長就是 <span class='math' data-tex='(24, 18) = 6'></span> 公分；兩班公車分別每 <span class='math' data-tex='12'></span> 分鐘和 <span class='math' data-tex='15'></span> 分鐘發車，下次同時發車要等 <span class='math' data-tex='[12, 15] = 60'></span> 分鐘。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：已知 <span class='math' data-tex='A = 2^3 \\times 3^2 \\times 5'></span>，<span class='math' data-tex='B = 2^2 \\times 3^3 \\times 7'></span>，求 <span class='math' data-tex='(A, B)'></span> 與 <span class='math' data-tex='[A, B]'></span>。</p><p><b>詳解：</b><span class='math' data-tex='(A, B) = 2^2 \\times 3^2 = 36'></span>；<span class='math' data-tex='[A, B] = 2^3 \\times 3^3 \\times 5 \\times 7'></span>。</p><div class='formula-box'>最大公因數取「共小」，最小公倍數取「全大」</div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>求最大公因數時取到次方大的，或把「平分／剪小塊」（公因數）和「排整齊／同時相遇」（公倍數）題型搞混。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>公因數「共小」、公倍數「全大」；互質兩數最大公因數為 <span class='math' data-tex='1'></span>。</p></div></div>" +

    "<div class='concept'><h3>觀念三：負分數的四則運算</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>負分數的加減先通分（找分母的最小公倍數），再做分子加減；乘除先將帶分數化為假分數，除以一個數等於乘以它的倒數，能約分先約分再乘。正負號規則與整數完全相同。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>一條繩子長 <span class='math' data-tex='3\\frac{1}{2}'></span> 公尺，每次剪掉 <span class='math' data-tex='\\frac{3}{4}'></span> 公尺，先化假分數再除法就知道能剪幾段。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：計算 <span class='math' data-tex='(-\\frac{2}{3}) + \\frac{5}{6} \\div (-\\frac{5}{4})'></span>。</p><p><b>詳解：</b>先算除法：<span class='math' data-tex='\\frac{5}{6} \\times (-\\frac{4}{5}) = -\\frac{2}{3}'></span>，再相加：<span class='math' data-tex='(-\\frac{2}{3}) + (-\\frac{2}{3}) = -\\frac{4}{3}'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把帶分數 <span class='math' data-tex='-2\\frac{1}{3}'></span> 拆成 <span class='math' data-tex='-2 + \\frac{1}{3}'></span>（正解是 <span class='math' data-tex='-2 - \\frac{1}{3} = -\\frac{7}{3}'></span>）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>負帶分數化假分數時，先不理負號轉假分數，再加回負號！</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 N-7-1（100 以內的質數、質因數分解）、N-7-2（最大公因數與最小公倍數）、N-7-5（分數的四則運算）。</div></div>",
  P: [
    ["下列哪一個數是質數？", ["1", "21", "37", "51"], 2, "1 非質非合，21 = 3×7，51 = 3×17，只有 37 是質數。"],
    ["120 的標準分解式為何？", ["2^2 × 3 × 5", "2^3 × 3 × 5", "2^3 × 15", "8 × 3 × 5"], 1, "120 = 8 × 15 = 2^3 × 3 × 5。"],
    ["下列哪一組數互質？", ["14 與 21", "15 與 25", "12 與 35", "18 與 24"], 2, "12 = 2^2 × 3，35 = 5 × 7，沒有共同質因數，故互質。"],
    ["已知 A = 2^2 × 3 × 5，B = 2 × 3^2 × 7，則 (A, B) 為何？", ["6", "12", "18", "42"], 0, "取共同質因數較小次方：2^1 × 3^1 = 6。"],
    ["將 -2 又 3/4 化為假分數應為何？", ["-5/4", "-11/4", "-7/4", "11/4"], 1, "先算 2 又 3/4 = 11/4，加上負號即為 -11/4。"],
    ["計算 (-3/4) ÷ (9/8) 的結果為何？", ["-2/3", "-27/32", "2/3", "-3/2"], 0, "(-3/4) × (8/9) = -2/3。"]
  ],
  Q: [
    ["在 1 到 20 的正整數中，共有幾個質數？", ["7 個", "8 個", "9 個", "10 個"], 1, "2, 3, 5, 7, 11, 13, 17, 19，共 8 個。"],
    ["若四位數 5□32 是 3 的倍數，則 □ 中不可能填入哪個數字？", ["2", "5", "8", "4"], 3, "5 + 3 + 2 = 10，10 + □ 需為 3 的倍數，□ 可為 2, 5, 8，不可為 4。"],
    ["把 36 顆糖果和 48 塊餅乾平分給若干位小朋友，每位分到的糖果和餅乾都一樣多且無剩餘，最多可分給幾位？", ["6 位", "12 位", "18 位", "24 位"], 1, "求 (36, 48) = 12，最多可分給 12 位。"],
    ["甲每 6 天到圖書館一次，乙每 8 天去一次，若兩人在星期日同時去，最少幾天後會再次同時去？", ["14 天", "24 天", "48 天", "12 天"], 1, "求 [6, 8] = 24 天。"],
    ["計算 (-5/6) + (1/4) - (-1/3) 的值為何？", ["-1/4", "-3/4", "1/4", "-5/12"], 0, "通分為分母 12：(-10 + 3 + 4)/12 = -3/12 = -1/4。"],
    ["計算 (-2/5) × (-10/3) + (-1/3) 的結果為何？", ["1", "5/3", "-1", "7/3"], 0, "(-2/5) × (-10/3) = 4/3，4/3 - 1/3 = 1。"],
    ["某數同時是 18 和 24 的公倍數，且介於 100 與 150 之間，此數為何？", ["120", "136", "144", "108"], 2, "[18, 24] = 72，72 的倍數中在 100~150 之間的是 144。"],
    ["若 a × (-3/4) = 1，則 a 的值為何？", ["4/3", "-4/3", "3/4", "-3/4"], 1, "互為倒數相乘為 1，-3/4 的倒數是 -4/3。"]
  ]
},
{
  t: "以符號代表數與一元一次式",
  code: "A-7-1",
  lec: "<div class='concept'><h3>觀念一：用文字符號列式與簡記</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當一個數量未知或會變動時，常用英文字母（如 <span class='math' data-tex='x'></span>、<span class='math' data-tex='y'></span>）代表它。列式時，數字與字母相乘要把乘號省略，且數字寫在字母前面（如 <span class='math' data-tex='3 \\times x = 3x'></span>）；<span class='math' data-tex='1 \\times x'></span> 簡記為 <span class='math' data-tex='x'></span>，<span class='math' data-tex='(-1) \\times x'></span> 簡記為 <span class='math' data-tex='-x'></span>；除法寫成分數形式。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>一顆蘋果 <span class='math' data-tex='x'></span> 元，買 <span class='math' data-tex='5'></span> 顆再加一個 <span class='math' data-tex='2'></span> 元塑膠袋，總花費就是 <span class='math' data-tex='5x + 2'></span> 元。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：當 <span class='math' data-tex='x = -3'></span> 時，求 <span class='math' data-tex='4x - 7'></span> 的值。</p><p><b>詳解：</b>代入 <span class='math' data-tex='x = -3'></span>，得 <span class='math' data-tex='4 \\times (-3) - 7 = -12 - 7 = -19'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='x + x'></span> 誤寫成 <span class='math' data-tex='x^2'></span>（正解是 <span class='math' data-tex='2x'></span>）；或代入負數時忘記加括號。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>數字在左、符號在右；<span class='math' data-tex='1'></span> 可省略；代入負數要括號。</p></div></div>" +

    "<div class='concept'><h3>觀念二：同類項合併與一次式加減</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>文字符號完全相同的項叫「同類項」，例如 <span class='math' data-tex='3x'></span> 和 <span class='math' data-tex='-5x'></span> 都是 <span class='math' data-tex='x'></span> 項，常數和常數也是同類項。加減化簡時，只有同類項才能合併（係數相加減）；不同類的項（如 <span class='math' data-tex='2x'></span> 與 <span class='math' data-tex='5'></span>）不能混在一起加。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p><span class='math' data-tex='3'></span> 支鉛筆加 <span class='math' data-tex='5'></span> 元硬幣，不能變成 <span class='math' data-tex='8'></span> 支鉛筆；鉛筆只能和鉛筆加減，硬幣只能和硬幣加減。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：化簡 <span class='math' data-tex='(5x - 3) - (2x - 7)'></span>。</p><p><b>詳解：</b>去括號時負號要分配給括號內每一項：<span class='math' data-tex='5x - 3 - 2x + 7 = (5 - 2)x + (-3 + 7) = 3x + 4'></span>。</p><div class='formula-box'><span class='math' data-tex='-(a - b) = -a + b'></span></div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>去括號時只把第一項變號，第二項忘記變號，例如把 <span class='math' data-tex='-(2x - 7)'></span> 錯寫成 <span class='math' data-tex='-2x - 7'></span>。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>括號前是負號，去括號內全變號；同類項才能合併。</p></div></div>" +

    "<div class='concept'><h3>觀念三：一次式的乘除與通分化簡</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>數字乘以一次式時，利用分配律把數字乘進括號內的每一項。遇到分數形式的一次式相加減，先找分母的最小公倍數通分，並把分子用括號包起來再合併，最後不可以隨便把分母消掉（因為這不是方程式！）。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>兩個盒子各裝 <span class='math' data-tex='(x + 3)'></span> 顆糖，總共有 <span class='math' data-tex='2(x + 3) = 2x + 6'></span> 顆糖。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：化簡 <span class='math' data-tex='\\frac{x+1}{2} - \\frac{x-2}{3}'></span>。</p><p><b>詳解：</b>通分為分母 <span class='math' data-tex='6'></span>：<span class='math' data-tex='\\frac{3(x+1) - 2(x-2)}{6} = \\frac{3x + 3 - 2x + 4}{6} = \\frac{x + 7}{6}'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>做一次式化簡時，誤把整個算式乘以 <span class='math' data-tex='6'></span> 把分母直接消掉！只有「等號兩邊同乘」的方程式才能去分母，化簡式子只能通分保留分母。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>化簡分式要「通分保分母」，不可擅自去分母。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 A-7-1（代數符號、一元一次式的意義與化簡）。</div></div>",
  P: [
    ["「比 x 的 3 倍少 5」用代數式應如何表示？", ["3x + 5", "3x - 5", "5 - 3x", "3(x - 5)"], 1, "x 的 3 倍是 3x，少 5 即減 5，故為 3x - 5。"],
    ["當 x = -2 時，代數式 5 - 3x 的值為何？", ["-1", "11", "1", "-11"], 1, "5 - 3 × (-2) = 5 + 6 = 11。"],
    ["化簡 7x - 4 - 2x + 9 的結果為何？", ["5x + 5", "9x + 5", "5x - 13", "5x + 13"], 0, "(7 - 2)x + (-4 + 9) = 5x + 5。"],
    ["化簡 3(2x - 1) - 2(x + 4) 的結果為何？", ["4x - 11", "4x + 5", "4x - 5", "8x - 11"], 0, "6x - 3 - 2x - 8 = 4x - 11。"],
    ["化簡 -(4x - 5) + 3x 的結果為何？", ["-x - 5", "-x + 5", "7x - 5", "-7x + 5"], 1, "-4x + 5 + 3x = -x + 5。"],
    ["化簡 (x/2) + (x/3) 的結果為何？", ["2x/5", "5x/6", "x/6", "5x"], 1, "通分：3x/6 + 2x/6 = 5x/6。"]
  ],
  Q: [
    ["小安有 x 元，買了 4 本每本 25 元的筆記本後，還剩下多少元？", ["x - 100", "100 - x", "4x - 25", "x + 100"], 0, "共花 4 × 25 = 100 元，剩下 (x - 100) 元。"],
    ["三個連續偶數中，若中間的數為 x，則最大的數與最小的數之和為何？", ["2x", "2x + 2", "2x - 2", "3x"], 0, "最小為 x - 2，最大為 x + 2，相加得 (x - 2) + (x + 2) = 2x。"],
    ["化簡 2[3x - (x - 4)] 的結果為何？", ["4x + 8", "4x - 8", "8x + 8", "4x + 4"], 0, "括號內 3x - x + 4 = 2x + 4，乘 2 得 4x + 8。"],
    ["化簡 (2x - 1)/3 - (x + 2)/2 的結果為何？", ["(x - 8)/6", "(x + 4)/6", "(7x - 8)/6", "x - 8"], 0, "通分：[2(2x-1) - 3(x+2)] / 6 = (4x - 2 - 3x - 6) / 6 = (x - 8) / 6。"],
    ["已知 A = 2x - 5，B = -x + 3，則 A - 2B 化簡後為何？", ["4x - 11", "4x + 1", "-11", "x - 2"], 0, "(2x - 5) - 2(-x + 3) = 2x - 5 + 2x - 6 = 4x - 11。"],
    ["當 x = 1/2 時，4x^2 - 2x + 1 的值為何？", ["1", "2", "0", "3"], 0, "4 × (1/4) - 2 × (1/2) + 1 = 1 - 1 + 1 = 1。"],
    ["長方形的長為 (3x + 2) 公分，寬為 (x - 1) 公分，則其周長為多少公分？", ["4x + 1", "8x + 2", "8x + 6", "4x + 2"], 1, "周長 = 2[(3x + 2) + (x - 1)] = 2(4x + 1) = 8x + 2 公分。"],
    ["下列哪一個式子的結果與 5x - 3 不相等？", ["2x + 3x - 3", "5(x - 1) + 2", "-(3 - 5x)", "5(x - 3)"], 3, "5(x - 3) = 5x - 15，與 5x - 3 不相等。"]
  ]
},
{
  t: "一元一次方程式與應用問題",
  code: "A-7-2、A-7-3",
  lec: "<div class='concept'><h3>觀念一：等量公理與移項法則</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>含有未知數 <span class='math' data-tex='x'></span> 且最高次數為 <span class='math' data-tex='1'></span> 的等式叫做「一元一次方程式」。解方程式就是把 <span class='math' data-tex='x'></span> 單獨留在等號一邊：利用等量公理（兩邊同加減乘除同一個非零數），移項時「加變減、減變加、乘變除、除變乘」。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>天平兩邊一樣重，左邊拿掉一個 <span class='math' data-tex='5'></span> 克砝碼，右邊也要拿掉 <span class='math' data-tex='5'></span> 克才會繼續平衡。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：解方程式 <span class='math' data-tex='5x - 7 = 2x + 8'></span>。</p><p><b>詳解：</b>把 <span class='math' data-tex='2x'></span> 移到左邊變 <span class='math' data-tex='-2x'></span>，<span class='math' data-tex='-7'></span> 移到右邊變 <span class='math' data-tex='+7'></span>：<span class='math' data-tex='5x - 2x = 8 + 7'></span> → <span class='math' data-tex='3x = 15'></span> → <span class='math' data-tex='x = 5'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>移項時忘記變號，或把係數移過去變成加減（如 <span class='math' data-tex='3x = 15'></span> 錯寫成 <span class='math' data-tex='x = 15 - 3'></span>）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>移項過等號要變號；未知數放一邊、常數放另一邊。</p></div></div>" +

    "<div class='concept'><h3>觀念二：含括號與分母的方程式</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>解含分母的方程式時，可把等號「兩邊每一項」同乘以所有分母的最小公倍數來去分母；解含括號的方程式時，先去括號再移項。解完後代回原式驗算，就能確保完全正確。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>全班一半的人加三分之一的人去打掃，共 <span class='math' data-tex='25'></span> 人，列出 <span class='math' data-tex='\\frac{x}{2} + \\frac{x}{3} = 25'></span>，兩邊同乘 <span class='math' data-tex='6'></span> 立刻變整數！</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：解方程式 <span class='math' data-tex='\\frac{x-1}{2} - \\frac{x+2}{3} = 1'></span>。</p><p><b>詳解：</b>兩邊同乘 <span class='math' data-tex='6'></span>：<span class='math' data-tex='3(x-1) - 2(x+2) = 6'></span> → <span class='math' data-tex='3x - 3 - 2x - 4 = 6'></span> → <span class='math' data-tex='x - 7 = 6'></span> → <span class='math' data-tex='x = 13'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>同乘最小公倍數時，右邊的整數常數 <span class='math' data-tex='1'></span> 忘記乘以 <span class='math' data-tex='6'></span>，寫成 <span class='math' data-tex='= 1'></span>。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>去分母要「每一項」都乘，分子記得加括號！</p></div></div>" +

    "<div class='concept'><h3>觀念三：一元一次方程式應用問題</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>解應用題四步驟：(1) 設未知數 <span class='math' data-tex='x'></span>（通常設所求或較小量）；(2) 依題意找等量關係列方程式；(3) 解方程式；(4) 檢驗答案是否符合生活常理（如人數、長度不能為負）。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>爸爸今年 <span class='math' data-tex='40'></span> 歲，小明今年 <span class='math' data-tex='10'></span> 歲，幾年（<span class='math' data-tex='x'></span>）後爸爸年齡是小明的 <span class='math' data-tex='3'></span> 倍？列式 <span class='math' data-tex='40 + x = 3(10 + x)'></span>。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：上述年齡問題，幾年後爸爸是小明的 <span class='math' data-tex='3'></span> 倍？</p><p><b>詳解：</b><span class='math' data-tex='40 + x = 30 + 3x'></span> → <span class='math' data-tex='10 = 2x'></span> → <span class='math' data-tex='x = 5'></span>（年後）。驗算：<span class='math' data-tex='45 = 3 \\times 15'></span>，正確！</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>年齡問題只加了其中一個人的歲數，忘了兩個人經過 <span class='math' data-tex='x'></span> 年都會一起長大 <span class='math' data-tex='x'></span> 歲。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>設、列、解、驗四步驟；答案要符合題意與單位。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 A-7-2（一元一次方程式的意義）、A-7-3（一元一次方程式的解法與應用）。</div></div>",
  P: [
    ["解方程式 4x + 5 = 21，則 x 的值為何？", ["4", "6.5", "-4", "16"], 0, "4x = 21 - 5 = 16，x = 4。"],
    ["若 x = -3 是方程式 2x + k = 5 的解，則 k 的值為何？", ["-1", "11", "1", "-11"], 1, "代入 x = -3：2(-3) + k = 5，-6 + k = 5，k = 11。"],
    ["解方程式 3(x - 2) = x + 6，則 x 為何？", ["6", "3", "4", "0"], 0, "3x - 6 = x + 6，2x = 12，x = 6。"],
    ["解方程式 (x/3) + 2 = 5，則 x 為何？", ["1", "9", "21", "3"], 1, "x/3 = 3，x = 9。"],
    ["三個連續整數的和為 48，則最大的整數為何？", ["15", "16", "17", "18"], 2, "設中間數為 x，(x-1) + x + (x+1) = 3x = 48，x = 16，最大為 17。"],
    ["一件衣服按成本加 2 成作為定價，若定價為 600 元，則成本為多少元？", ["480 元", "500 元", "520 元", "450 元"], 1, "設成本 x 元，1.2x = 600，x = 500 元。"]
  ],
  Q: [
    ["解方程式 7 - 2x = 3x + 22，則 x 的值為何？", ["-3", "3", "-5", "5"], 0, "7 - 22 = 3x + 2x，-15 = 5x，x = -3。"],
    ["解方程式 (2x + 1)/4 = (x - 1)/3，則 x 為何？", ["-7/2", "7/2", "-1/2", "1/2"], 0, "同乘 12：3(2x + 1) = 4(x - 1)，6x + 3 = 4x - 4，2x = -7，x = -7/2。"],
    ["已知方程式 2(x + a) = 4x - 6 的解為 x = 5，則 a 的值為何？", ["2", "4", "-2", "3"], 0, "代入 x = 5：2(5 + a) = 20 - 6 = 14，5 + a = 7，a = 2。"],
    ["哥哥有 500 元，弟弟有 200 元，哥哥給弟弟多少元後，兩人的錢數會相等？", ["150 元", "300 元", "100 元", "200 元"], 0, "500 - x = 200 + x，2x = 300，x = 150 元。"],
    ["某校七年級學生分組，若每組 6 人則多 4 人，若每組 8 人則少 6 人，則七年級共有多少人？", ["34 人", "38 人", "42 人", "46 人"], 0, "設共 x 組：6x + 4 = 8x - 6，2x = 10，x = 5 組，總人數 6×5 + 4 = 34 人。"],
    ["甲、乙兩人從相距 30 公里的兩地同時相向而行，甲時速 4 公里、乙時速 6 公里，幾小時後兩人相遇？", ["2 小時", "3 小時", "4 小時", "5 小時"], 1, "4x + 6x = 30，10x = 30，x = 3 小時。"],
    ["解方程式 0.2x + 0.5 = 0.7x - 1.5，則 x 為何？", ["2", "3", "4", "5"], 2, "同乘 10：2x + 5 = 7x - 15，5x = 20，x = 4。"],
    ["長方形的長比寬多 5 公分，若周長為 38 公分，則長方形的面積為多少平方公分？", ["84", "90", "76", "96"], 0, "設寬 x、長 x+5：2(x + x + 5) = 38，2x + 5 = 19，x = 7，長 = 12，面積 7×12 = 84。"]
  ]
},
{
  t: "二元一次聯立方程式",
  code: "A-7-4、A-7-5",
  lec: "<div class='concept'><h3>觀念一：二元一次方程式與聯立解</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>含有兩個未知數（如 <span class='math' data-tex='x, y'></span>）且每個未知數最高次方都是 <span class='math' data-tex='1'></span> 的方程式叫二元一次方程式，單獨一條通常有無限多組解。把兩條聯立起來，同時滿足兩條方程式的 <span class='math' data-tex='(x, y)'></span> 就是聯立方程式的解。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>雞兔同籠問題：知道「頭共 <span class='math' data-tex='10'></span> 個（<span class='math' data-tex='x+y=10'></span>）」和「腳共 <span class='math' data-tex='28'></span> 隻（<span class='math' data-tex='2x+4y=28'></span>）」，兩條條件一起看就能唯一確定雞和兔各幾隻！</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：檢驗 <span class='math' data-tex='x = 3, y = 2'></span> 是否為聯立方程式 <span class='math' data-tex='x + y = 5'></span> 與 <span class='math' data-tex='2x - y = 4'></span> 的解。</p><p><b>詳解：</b>代入第一式：<span class='math' data-tex='3 + 2 = 5'></span>（符合）；代入第二式：<span class='math' data-tex='2(3) - 2 = 4'></span>（符合），故為聯立解。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>只代入其中一條方程式符合就以為是聯立解，必須兩條都滿足才算！</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>聯立解必須「同時滿足」兩條方程式。</p></div></div>" +

    "<div class='concept'><h3>觀念二：代入消去法與加減消去法</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>解聯立的核心策略是「消去一個未知數，變成一元一次方程式」。當某條式子容易寫成 <span class='math' data-tex='y = \\dots'></span> 或 <span class='math' data-tex='x = \\dots'></span> 時，適合用「代入消去法」；當兩條式子中某個未知數的係數相等或互為相反數（或乘倍數後相等）時，適合用「加減消去法」。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>買 <span class='math' data-tex='2'></span> 杯紅茶加 <span class='math' data-tex='1'></span> 份三明治共 <span class='math' data-tex='85'></span> 元，<span class='math' data-tex='2'></span> 杯紅茶加 <span class='math' data-tex='3'></span> 份三明治共 <span class='math' data-tex='155'></span> 元，兩單相減消掉紅茶，立刻算出 <span class='math' data-tex='2'></span> 份三明治 <span class='math' data-tex='70'></span> 元！</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：解聯立 <span class='math' data-tex='3x + 2y = 12'></span> 與 <span class='math' data-tex='x - 2y = 4'></span>。</p><p><b>詳解：</b>兩式直接相加消去 <span class='math' data-tex='y'></span>：<span class='math' data-tex='4x = 16'></span> → <span class='math' data-tex='x = 4'></span>；代回第二式得 <span class='math' data-tex='4 - 2y = 4'></span> → <span class='math' data-tex='y = 0'></span>。</p><div class='formula-box'>同號相減、異號相加，消去一個未知數</div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>兩式相減時忘了後式每一項都要變號，或只乘了左邊係數卻忘了乘右邊的常數。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>有 <span class='math' data-tex='x='></span> 或 <span class='math' data-tex='y='></span> 用代入；係數湊相等用加減。</p></div></div>" +

    "<div class='concept'><h3>觀念三：二元一次聯立應用問題</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>用兩個未知數 <span class='math' data-tex='x, y'></span> 列式，通常比只設一個未知數更直覺。找出題目中的「兩組等量關係」，各列出一條方程式再聯立求解即可。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>電影院全票 <span class='math' data-tex='250'></span> 元、學生票 <span class='math' data-tex='200'></span> 元，共買 <span class='math' data-tex='8'></span> 張花 <span class='math' data-tex='1800'></span> 元，設全票 <span class='math' data-tex='x'></span> 張、學生票 <span class='math' data-tex='y'></span> 張，輕鬆列出兩式。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：上述電影票問題，全票與學生票各買幾張？</p><p><b>詳解：</b><span class='math' data-tex='x + y = 8'></span> 且 <span class='math' data-tex='250x + 200y = 1800'></span>。第二式同除以 <span class='math' data-tex='50'></span> 得 <span class='math' data-tex='5x + 4y = 36'></span>；第一式乘 <span class='math' data-tex='4'></span> 得 <span class='math' data-tex='4x + 4y = 32'></span>；相減得 <span class='math' data-tex='x = 4'></span>，故 <span class='math' data-tex='y = 4'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>兩條方程式都用到同一句話的資訊，導致變成同一條方程式而解不出來。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>兩未知數需要兩條獨立條件；記得檢查正整數合理性。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 A-7-4（二元一次聯立方程式的意義）、A-7-5（代入消去法、加減消去法與應用）。</div></div>",
  P: [
    ["下列哪一組 (x, y) 是 2x + y = 7 的解？", ["(1, 4)", "(2, 3)", "(3, 2)", "(4, 1)"], 1, "2(2) + 3 = 7，符合方程式。"],
    ["解聯立方程式 y = 2x 與 x + y = 9，則 x 的值為何？", ["2", "3", "4", "6"], 1, "代入消去法：x + 2x = 9，3x = 9，x = 3。"],
    ["解聯立方程式 x + y = 10 與 x - y = 4，則 (x, y) 為何？", ["(7, 3)", "(6, 4)", "(8, 2)", "(3, 7)"], 0, "兩式相加得 2x = 14，x = 7，y = 3。"],
    ["解聯立方程式 2x + 3y = 13 與 2x - y = 5，則 y 的值為何？", ["1", "2", "3", "4"], 1, "第一式減第二式：4y = 8，y = 2。"],
    ["雞與兔共 12 隻，共有 34 隻腳，請問兔子有幾隻？", ["5 隻", "6 隻", "7 隻", "4 隻"], 0, "設雞 x、兔 y：x + y = 12 且 2x + 4y = 34，解得 y = 5。"],
    ["若 3x + 2y = 11 且 x = 1，則 y 的值為何？", ["3", "4", "5", "2"], 1, "3(1) + 2y = 11，2y = 8，y = 4。"]
  ],
  Q: [
    ["解聯立方程式 3x + y = 11 與 2x - 3y = 11，則 x + y 的值為何？", ["3", "5", "6", "4"], 0, "第一式乘 3 得 9x + 3y = 33，與第二式相加得 11x = 44，x = 4，代回得 y = -1，故 x + y = 4 + (-1) = 3。"],
    ["已知 x = 2, y = -1 是 ax + by = 5 與 bx - ay = 5 的解，則 a + b 的值為何？", ["2", "3", "4", "5"], 2, "代入得 2a - b = 5 且 2b + a = 5；第一式乘 2 與第二式相加得 5a = 15，a = 3，b = 1，故 a + b = 4。"],
    ["兩數之和為 35，兩數之差為 9，則較大的數為何？", ["22", "13", "24", "26"], 0, "x + y = 35 且 x - y = 9，相加 2x = 44，x = 22。"],
    ["若 2x + 3y - 1 = 0，則 4x + 6y + 5 的值為何？", ["3", "7", "6", "4"], 1, "2x + 3y = 1，故 4x + 6y + 5 = 2(2x + 3y) + 5 = 2 + 5 = 7。"],
    ["買 3 顆蘋果和 2 顆梨子共 130 元，買 2 顆蘋果和 3 顆梨子共 120 元，則 1 顆蘋果和 1 顆梨子共多少元？", ["45 元", "50 元", "55 元", "60 元"], 1, "兩式相加：5(蘋果 + 梨子) = 250，故 1 顆蘋果 + 1 顆梨子 = 50 元。"],
    ["若 |x + y - 5| + |2x - y - 1| = 0，則 x 與 y 的值分別為何？", ["x = 2, y = 3", "x = 3, y = 2", "x = 1, y = 4", "x = 4, y = 1"], 0, "兩個絕對值皆為 0：x + y = 5 且 2x - y = 1，相加 3x = 6 得 x = 2, y = 3。"],
    ["某班共 32 人，男生人數的 2 倍比女生人數多 10 人，則女生有幾人？", ["14 人", "16 人", "18 人", "20 人"], 2, "x + y = 32 且 2x - y = 10，相加 3x = 42 得男生 x = 14，女生 y = 18 人。"],
    ["聯立方程式 x + 2y = 5 與 2x + 4y = 10 的解有多少組？", ["0 組", "1 組", "2 組", "無限多組"], 3, "第二式是第一式的 2 倍，兩式重合，故有無限多組解。"]
  ]
},
{
  t: "直角坐標平面與二元一次方程式圖形",
  code: "G-7-1、A-7-6",
  lec: "<div class='concept'><h3>觀念一：直角坐標平面與象限</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>水平的 <span class='math' data-tex='x'></span> 軸與鉛直的 <span class='math' data-tex='y'></span> 軸交於原點 <span class='math' data-tex='O(0, 0)'></span>，將平面分成四個象限（由右上角起逆時針依序為第一、二、三、四象限）。點 <span class='math' data-tex='P(a, b)'></span> 的 <span class='math' data-tex='x'></span> 坐標看左右、<span class='math' data-tex='y'></span> 坐標看上下；位於坐標軸上的點不屬於任何象限。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>教室座位「第 <span class='math' data-tex='3'></span> 排第 <span class='math' data-tex='4'></span> 個」和「第 <span class='math' data-tex='4'></span> 排第 <span class='math' data-tex='3'></span> 個」是不同位置，有序數對 <span class='math' data-tex='(3, 4)'></span> 與 <span class='math' data-tex='(4, 3)'></span> 順序不能對調！</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：判斷 <span class='math' data-tex='A(-3, 5)'></span>、<span class='math' data-tex='B(0, -4)'></span> 的位置。</p><p><b>詳解：</b><span class='math' data-tex='A'></span> 為 <span class='math' data-tex='(-, +)'></span>，在第二象限；<span class='math' data-tex='B'></span> 的 <span class='math' data-tex='x=0'></span>，在 <span class='math' data-tex='y'></span> 軸上（不屬任何象限）。</p><div class='formula-box'>I <span class='math' data-tex='(+,+)'></span>，II <span class='math' data-tex='(-,+)'></span>，III <span class='math' data-tex='(-,-)'></span>，IV <span class='math' data-tex='(+,-)'></span></div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把點 <span class='math' data-tex='(a, b)'></span> 到 <span class='math' data-tex='x'></span> 軸的距離看成 <span class='math' data-tex='|a|'></span>（正解是 <span class='math' data-tex='|b|'></span>，到 <span class='math' data-tex='y'></span> 軸距離才是 <span class='math' data-tex='|a|'></span>）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>先橫後直 <span class='math' data-tex='(x, y)'></span>；逆時針數一二三四象限。</p></div></div>" +

    "<div class='concept'><h3>觀念二：二元一次方程式的圖形</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>所有滿足 <span class='math' data-tex='ax + by = c'></span>（<span class='math' data-tex='a, b'></span> 不全為 <span class='math' data-tex='0'></span>）的解 <span class='math' data-tex='(x, y)'></span> 畫在直角坐標平面上，會連成一條直線。「兩點決定一直線」，通常找與 <span class='math' data-tex='x'></span> 軸交點（令 <span class='math' data-tex='y=0'></span>）和與 <span class='math' data-tex='y'></span> 軸交點（令 <span class='math' data-tex='x=0'></span>）來畫圖。特別的：<span class='math' data-tex='x = k'></span> 是鉛直線，<span class='math' data-tex='y = k'></span> 是水平線。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>計程車費率隨里程呈線性增加，把（里程，車資）畫在坐標平面上就是一條直線。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：求直線 <span class='math' data-tex='2x + 3y = 12'></span> 與兩坐標軸所圍成的三角形面積。</p><p><b>詳解：</b>令 <span class='math' data-tex='y=0'></span> 得 <span class='math' data-tex='x=6'></span>（交於 <span class='math' data-tex='(6,0)'></span>）；令 <span class='math' data-tex='x=0'></span> 得 <span class='math' data-tex='y=4'></span>（交於 <span class='math' data-tex='(0,4)'></span>）。面積 <span class='math' data-tex='= \\frac{1}{2} \\times 6 \\times 4 = 12'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='y = 3'></span> 畫成垂直線（其實 <span class='math' data-tex='y'></span> 永遠等於 <span class='math' data-tex='3'></span> 是水平線！）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>找兩軸交點最方便；<span class='math' data-tex='x=k'></span> 鉛直、<span class='math' data-tex='y=k'></span> 水平。</p></div></div>" +

    "<div class='concept'><h3>觀念三：兩直線的交點與聯立解</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>在坐標平面上，兩條直線的交點坐標 <span class='math' data-tex='(x, y)'></span> 同時在兩條直線上，因此交點坐標就是這兩條直線所對應的「二元一次聯立方程式的解」。若兩直線平行（無交點），則聯立無解；若重合，則無限多組解。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>兩條筆直的道路在地圖上的交叉路口，坐標同時屬於兩條道路。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：求直線 <span class='math' data-tex='x + y = 6'></span> 與 <span class='math' data-tex='x - y = 2'></span> 的交點坐標。</p><p><b>詳解：</b>解聯立得 <span class='math' data-tex='x = 4, y = 2'></span>，故交點坐標為 <span class='math' data-tex='(4, 2)'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把交點寫成「<span class='math' data-tex='x=4, y=2'></span>」卻沒寫成坐標括號形式 <span class='math' data-tex='(4, 2)'></span>。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>兩直線交點坐標 ＝ 聯立方程式的解。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 G-7-1（平面直角坐標系）、A-7-6（二元一次方程式的圖形與聯立解幾何意義）。</div></div>",
  P: [
    ["點 P(-4, -7) 位於直角坐標平面的第幾象限？", ["第一象限", "第二象限", "第三象限", "第四象限"], 2, "(-, -) 位於第三象限。"],
    ["點 A(3, -5) 到 x 軸的距離為多少單位？", ["3", "5", "-5", "8"], 1, "到 x 軸的距離為 |y 坐標| = |-5| = 5。"],
    ["下列哪一個點在 y 軸上？", ["(5, 0)", "(0, -3)", "(1, 1)", "(-2, 2)"], 1, "y 軸上的點 x 坐標必為 0，故為 (0, -3)。"],
    ["下列哪一點在直線 3x - y = 5 上？", ["(1, 2)", "(2, 1)", "(0, 5)", "(-1, 2)"], 1, "代入 (2, 1)：3(2) - 1 = 5，符合。"],
    ["直線 y = -4 是一條什麼樣的直線？", ["水平線", "鉛直線", "通過原點的斜線", "無法確定"], 0, "y = k 垂直於 y 軸，是水平線。"],
    ["直線 x + 2y = 6 與 x 軸的交點坐標為何？", ["(0, 3)", "(6, 0)", "(3, 0)", "(0, 6)"], 1, "令 y = 0 得 x = 6，故交點為 (6, 0)。"]
  ],
  Q: [
    ["若點 P(a, b) 在第四象限，則點 Q(-b, a) 在第幾象限？", ["第一象限", "第二象限", "第三象限", "第四象限"], 0, "P 在第四象限表示 a > 0, b < 0，故 -b > 0, a > 0，Q 為 (+, +) 在第一象限。"],
    ["從點 A(-2, 3) 出發，向右移動 5 單位、再向下移動 7 單位到達 B 點，則 B 點坐標為何？", ["(3, -4)", "(-7, 10)", "(3, 10)", "(-7, -4)"], 0, "(-2 + 5, 3 - 7) = (3, -4)。"],
    ["直線 3x + 4y = 24 與 x 軸、y 軸所圍成的三角形面積為何？", ["12", "24", "48", "14"], 1, "交兩軸於 (8, 0) 與 (0, 6)，面積 = 8 × 6 ÷ 2 = 24。"],
    ["通過點 (2, -5) 且平行於 y 軸的直線方程式為何？", ["x = 2", "y = -5", "x = -5", "y = 2"], 0, "平行於 y 軸為鉛直線 x = k，通過 x = 2 故為 x = 2。"],
    ["直線 x + y = 7 與 2x - y = 2 的交點坐標為何？", ["(3, 4)", "(4, 3)", "(2, 5)", "(5, 2)"], 0, "兩式相加得 3x = 9，x = 3，y = 4，交點 (3, 4)。"],
    ["若直線 y = ax + 3 通過點 (2, 11)，則 a 的值為何？", ["4", "7", "-4", "3"], 0, "11 = 2a + 3，2a = 8，a = 4。"],
    ["點 M(4, -3) 關於 x 軸的對稱點坐標為何？", ["(-4, -3)", "(4, 3)", "(-4, 3)", "(3, -4)"], 1, "關於 x 軸對稱：x 坐標不變、y 坐標變號，故為 (4, 3)。"],
    ["下列哪一條直線通過原點 (0, 0)？", ["2x - 3y = 1", "x + y = 0", "x = 2", "y = -1"], 1, "將 (0, 0) 代入 x + y = 0，0 + 0 = 0 成立。"]
  ]
},
{
  t: "比例與連比",
  code: "N-7-9",
  lec: "<div class='concept'><h3>觀念一：比、比值與比例式</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>兩個非零數 <span class='math' data-tex='a'></span> 與 <span class='math' data-tex='b'></span> 的比記作 <span class='math' data-tex='a : b'></span>，比值就是 <span class='math' data-tex='\\frac{a}{b}'></span>。把比的前後項化成互質的整數叫「最簡整數比」。若 <span class='math' data-tex='a : b = c : d'></span>，則必有「內項積＝外項積」，即 <span class='math' data-tex='a \\times d = b \\times c'></span>。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>泡濃縮果汁時，原汁與水的比是 <span class='math' data-tex='1 : 4'></span>；如果倒了 <span class='math' data-tex='50\\text{ mL}'></span> 原汁，就需要 <span class='math' data-tex='200\\text{ mL}'></span> 水。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：若 <span class='math' data-tex='(x + 1) : 4 = 9 : 6'></span>，求 <span class='math' data-tex='x'></span>。</p><p><b>詳解：</b>內項積＝外項積：<span class='math' data-tex='6(x + 1) = 4 \\times 9 = 36'></span> → <span class='math' data-tex='x + 1 = 6'></span> → <span class='math' data-tex='x = 5'></span>。</p><div class='formula-box'><span class='math' data-tex='a : b = c : d \\iff ad = bc'></span></div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>由 <span class='math' data-tex='2x = 3y'></span> 錯推成 <span class='math' data-tex='x : y = 2 : 3'></span>（正解是 <span class='math' data-tex='x : y = 3 : 2'></span>，係數要交叉對應！）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>內項乘內項＝外項乘外項；<span class='math' data-tex='ax = by'></span> 則 <span class='math' data-tex='x : y = b : a'></span>。</p></div></div>" +

    "<div class='concept'><h3>觀念二：連比與比例分配</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>三個數的比 <span class='math' data-tex='a : b : c'></span> 叫做連比。如果已知 <span class='math' data-tex='a : b'></span> 和 <span class='math' data-tex='b : c'></span>，只要把中間重複的 <span class='math' data-tex='b'></span> 變成兩者的「最小公倍數」，就能合併成連比 <span class='math' data-tex='a : b : c'></span>。設實際數值時可令 <span class='math' data-tex='a = kr, b = mr, c = nr'></span>（<span class='math' data-tex='r \\ne 0'></span>）。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>混凝土由水泥、砂、石子按 <span class='math' data-tex='1 : 2 : 3'></span> 混合，總重 <span class='math' data-tex='60'></span> 公斤時，各占 <span class='math' data-tex='10, 20, 30'></span> 公斤。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：若 <span class='math' data-tex='x : y = 2 : 3'></span>，<span class='math' data-tex='y : z = 4 : 5'></span>，求 <span class='math' data-tex='x : y : z'></span>。</p><p><b>詳解：</b><span class='math' data-tex='[3, 4] = 12'></span>。<span class='math' data-tex='x : y = 8 : 12'></span>，<span class='math' data-tex='y : z = 12 : 15'></span>，故 <span class='math' data-tex='x : y : z = 8 : 12 : 15'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>擴分 <span class='math' data-tex='x : y'></span> 時只放大了 <span class='math' data-tex='y'></span>，卻忘了 <span class='math' data-tex='x'></span> 也要乘以相同倍數。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>合併連比找共同項的最小公倍數，兩項同乘同倍數。</p></div></div>" +

    "<div class='concept'><h3>觀念三：正比與反比</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當 <span class='math' data-tex='y = kx'></span>（<span class='math' data-tex='k \\ne 0'></span> 為定值），即 <span class='math' data-tex='\\frac{y}{x} = k'></span> 固定不變時，稱 <span class='math' data-tex='y'></span> 與 <span class='math' data-tex='x'></span> 成「正比」（<span class='math' data-tex='x'></span> 變幾倍、<span class='math' data-tex='y'></span> 也變幾倍）。當 <span class='math' data-tex='xy = k'></span>（<span class='math' data-tex='k \\ne 0'></span> 為定值）時，稱 <span class='math' data-tex='y'></span> 與 <span class='math' data-tex='x'></span> 成「反比」（<span class='math' data-tex='x'></span> 變 <span class='math' data-tex='n'></span> 倍、<span class='math' data-tex='y'></span> 變為 <span class='math' data-tex='\\frac{1}{n}'></span> 倍）。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>單價固定時，總價與購買數量成正比；總距離固定時，行車速率與所需時間成反比。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：已知 <span class='math' data-tex='y'></span> 與 <span class='math' data-tex='x'></span> 成反比，當 <span class='math' data-tex='x = 4'></span> 時 <span class='math' data-tex='y = 6'></span>，求 <span class='math' data-tex='x = 8'></span> 時的 <span class='math' data-tex='y'></span>。</p><p><b>詳解：</b>因為 <span class='math' data-tex='xy = 4 \\times 6 = 24'></span> 固定，當 <span class='math' data-tex='x = 8'></span> 時，<span class='math' data-tex='8y = 24'></span> → <span class='math' data-tex='y = 3'></span>。</p><div class='formula-box'>正比：<span class='math' data-tex='y = kx'></span>；反比：<span class='math' data-tex='xy = k'></span>（<span class='math' data-tex='k \\ne 0'></span>）</div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為「<span class='math' data-tex='x'></span> 增加 <span class='math' data-tex='y'></span> 也增加」就是正比，例如 <span class='math' data-tex='y = x + 3'></span> 並不是正比，必須滿足 <span class='math' data-tex='y = kx'></span> 且通過原點才算！</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>正比「比值固定」<span class='math' data-tex='y=kx'></span>；反比「乘積固定」<span class='math' data-tex='xy=k'></span>。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 N-7-9（比與比例式、正比與反比、連比）。</div></div>",
  P: [
    ["將 1.5 : 2.5 化為最簡整數比為何？", ["15 : 25", "3 : 5", "5 : 3", "1 : 2"], 1, "同乘 10 得 15 : 25，再同除以 5 得 3 : 5。"],
    ["若 3 : 5 = x : 20，則 x 的值為何？", ["12", "15", "9", "4"], 0, "5x = 60，x = 12。"],
    ["已知 4a = 5b（a, b ≠ 0），則 a : b 為何？", ["4 : 5", "5 : 4", "1 : 20", "20 : 1"], 1, "由 4a = 5b 得 a : b = 5 : 4。"],
    ["若 a : b = 1 : 2，b : c = 3 : 4，則 a : b : c 為何？", ["1 : 2 : 4", "3 : 6 : 8", "3 : 2 : 8", "1 : 6 : 4"], 1, "[2, 3] = 6，a:b = 3:6，b:c = 6:8，故 3 : 6 : 8。"],
    ["下列哪一個關係式中，y 與 x 成正比？", ["y = 2x + 1", "xy = 10", "y = -3x", "x + y = 5"], 2, "正比關係式為 y = kx（k ≠ 0），故 y = -3x 成正比。"],
    ["已知 y 與 x 成反比，當 x = 3 時 y = 10，則當 x = 5 時 y 為何？", ["6", "15", "5", "8"], 0, "xy = 3 × 10 = 30，5y = 30 得 y = 6。"]
  ],
  Q: [
    ["某班男、女生人數比為 5 : 4，若全班共有 36 人，則男生比女生多幾人？", ["4 人", "5 人", "8 人", "16 人"], 0, "每份 36 ÷ (5 + 4) = 4 人，男比女多 5 - 4 = 1 份 = 4 人。"],
    ["若 (2x - 1) : (x + 2) = 3 : 2，則 x 的值為何？", ["8", "6", "4", "2"], 0, "2(2x - 1) = 3(x + 2)，4x - 2 = 3x + 6，x = 8。"],
    ["三角形的三內角度數比為 2 : 3 : 4，則此三角形最大角為幾度？", ["60°", "80°", "90°", "100°"], 1, "180° × 4 / (2 + 3 + 4) = 180° × 4/9 = 80°。"],
    ["已知 x : y : z = 2 : 3 : 5，且 x + y + z = 50，則 2z - x 的值為何？", ["40", "35", "30", "45"], 0, "設 x=2r, y=3r, z=5r，10r = 50 得 r = 5，故 x=10, z=25，2(25) - 10 = 40。"],
    ["地圖比例尺為 1 : 50000，若兩地在圖上距離為 4 公分，則實際距離為幾公里？", ["0.2 公里", "2 公里", "20 公里", "5 公里"], 1, "4 × 50000 = 200000 公分 = 2000 公尺 = 2 公里。"],
    ["若 y 與 x 成正比，且當 x = 4 時 y = 12，則當 x = 7 時 y 的值為何？", ["18", "21", "24", "15"], 1, "y = 3x，當 x = 7 時 y = 21。"],
    ["一件工程由 6 名工人合作需 12 天完成，若要提早於 8 天完成，則需增加幾名工人（每人效率相同）？", ["3 名", "9 名", "4 名", "2 名"], 0, "人數與天數成反比：6 × 12 = 8 × n，n = 9 名，需增加 9 - 6 = 3 名。"],
    ["若 x : y = 3 : 4，則 (2x + y) : (3x - y) 的比值為何？", ["2", "5", "1/2", "5/2"], 0, "設 x=3, y=4：(6 + 4) : (9 - 4) = 10 : 5 = 2 : 1，比值為 2。"]
  ]
},
{
  t: "一元一次不等式",
  code: "A-7-7、A-7-8",
  lec: "<div class='concept'><h3>觀念一：不等式符號與數線圖示</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>不等號有四種：<span class='math' data-tex='>'></span>（大於）、<span class='math' data-tex='<'></span>（小於）、<span class='math' data-tex='\\ge'></span>（大於或等於，即「不小於」、「至少」）、<span class='math' data-tex='\\le'></span>（小於或等於，即「不大於」、「至多」）。在數線上畫解時，有等號（<span class='math' data-tex='\\ge, \\le'></span>）畫「實心點 ●」，沒等號（<span class='math' data-tex='>, <'></span>）畫「空心圓 ○」。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>高速公路最高速限 <span class='math' data-tex='110'></span> 公里／小時，表示車速 <span class='math' data-tex='v \\le 110'></span>；遊樂設施身高限制「滿 <span class='math' data-tex='120'></span> 公分才可搭乘」，即 <span class='math' data-tex='h \\ge 120'></span>。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：用不等式表示「<span class='math' data-tex='x'></span> 的 <span class='math' data-tex='3'></span> 倍減 <span class='math' data-tex='4'></span> 不小於 <span class='math' data-tex='11'></span>」。</p><p><b>詳解：</b>「不小於」就是大於或等於，故記為 <span class='math' data-tex='3x - 4 \\ge 11'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把「不超過 <span class='math' data-tex='50'></span>」誤寫成 <span class='math' data-tex='< 50'></span>。不超過是「可以等於 <span class='math' data-tex='50'></span>」，應寫 <span class='math' data-tex='\\le 50'></span>！</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>有等號實心點、無等號空心圓；「不小於」<span class='math' data-tex='= \\ge'></span>，「不大於」<span class='math' data-tex='= \\le'></span>。</p></div></div>" +

    "<div class='concept'><h3>觀念二：解一元一次不等式（乘除負數要變向）</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>解不等式的加減移項跟方程式完全一樣，不等號方向不變；兩邊同乘或同除以「正數」時，方向也不變。但最重要的規則是：兩邊同乘或同除以「負數」時，不等號的方向一定要反轉！</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p><span class='math' data-tex='5 > 2'></span> 沒錯，但如果兩邊同乘 <span class='math' data-tex='-1'></span>，變成 <span class='math' data-tex='-5'></span> 和 <span class='math' data-tex='-2'></span>，大小就反過來變成 <span class='math' data-tex='-5 < -2'></span>。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：解不等式 <span class='math' data-tex='-3x + 5 \\le 17'></span>。</p><p><b>詳解：</b>移項得 <span class='math' data-tex='-3x \\le 12'></span>；兩邊同除以 <span class='math' data-tex='-3'></span>（負數要變向！），得 <span class='math' data-tex='x \\ge -4'></span>。</p><div class='formula-box'>同乘除「負數」，不等號必反轉（<span class='math' data-tex='\\le \\leftrightarrow \\ge'></span>，<span class='math' data-tex='< \\leftrightarrow >'></span>）</div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>除以負數時忘記把不等號反轉，寫成 <span class='math' data-tex='x \\le -4'></span>。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>加減不變向，乘除正數不變向，乘除負數必轉向！</p></div></div>" +

    "<div class='concept'><h3>觀念三：不等式應用問題</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>生活中有關「預算限制」、「至少需要多少」、「最高能買幾個」的問題，都需要用不等式列式。算出範圍後，若題目要求整數解（如人數、張數），再從範圍內挑出最大或最小的整數。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>帶 <span class='math' data-tex='200'></span> 元買每瓶 <span class='math' data-tex='28'></span> 元的飲料，最多買幾瓶？<span class='math' data-tex='28x \\le 200'></span> → <span class='math' data-tex='x \\le 7.14\\dots'></span>，故最多買 <span class='math' data-tex='7'></span> 瓶。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：小華前三次數學段考分別為 <span class='math' data-tex='76, 82, 85'></span> 分，第四次至少要考幾分，四次平均才會不低於 <span class='math' data-tex='83'></span> 分？</p><p><b>詳解：</b><span class='math' data-tex='\\frac{76 + 82 + 85 + x}{4} \\ge 83'></span> → <span class='math' data-tex='243 + x \\ge 332'></span> → <span class='math' data-tex='x \\ge 89'></span>，故至少要考 <span class='math' data-tex='89'></span> 分。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>求出 <span class='math' data-tex='x > 7'></span> 卻回答最小整數是 <span class='math' data-tex='7'></span>（沒有等號不包含 <span class='math' data-tex='7'></span>，最小整數應為 <span class='math' data-tex='8'></span>！）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>最後取整數解時，看清楚有沒有「等號」。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 A-7-7（一元一次不等式的意義）、A-7-8（一元一次不等式的解法與應用）。</div></div>",
  P: [
    ["「x 的 2 倍加 3 不超過 15」應記為何？", ["2x + 3 < 15", "2x + 3 ≤ 15", "2x + 3 > 15", "2x + 3 ≥ 15"], 1, "「不超過」即小於或等於（≤）。"],
    ["解不等式 3x - 4 > 11，其解為何？", ["x > 5", "x < 5", "x ≥ 5", "x > 7/3"], 0, "3x > 15，同除以 3 得 x > 5。"],
    ["解不等式 -2x ≥ 10，其解為何？", ["x ≥ -5", "x ≤ -5", "x ≥ 5", "x ≤ 5"], 1, "兩邊同除以 -2（負數），不等號反轉得 x ≤ -5。"],
    ["不等式 x < 4 的正整數解共有幾個？", ["2 個", "3 個", "4 個", "5 個"], 1, "正整數解有 1、2、3，共 3 個（不含 4）。"],
    ["若 a < b，則下列哪一個不等式一定成立？", ["a + 3 > b + 3", "-2a < -2b", "-2a > -2b", "2a > 2b"], 2, "a < b 兩邊同乘 -2 需反轉方向，得 -2a > -2b。"],
    ["一本筆記本 35 元，小美有 250 元，最多可買幾本？", ["6 本", "7 本", "8 本", "9 本"], 1, "35x ≤ 250，x ≤ 7.14...，最多買 7 本。"]
  ],
  Q: [
    ["解不等式 5 - 4x ≤ 21，其解為何？", ["x ≥ -4", "x ≤ -4", "x ≥ 4", "x ≤ 4"], 0, "-4x ≤ 16，同除以 -4 反轉得 x ≥ -4。"],
    ["滿足不等式 -3 < x ≤ 2 的整數 x 共有幾個？", ["4 個", "5 個", "6 個", "3 個"], 1, "整數有 -2、-1、0、1、2，共 5 個。"],
    ["解不等式 2(x - 3) > 5x + 6，其解為何？", ["x < -4", "x > -4", "x < 4", "x > 4"], 0, "2x - 6 > 5x + 6，-3x > 12，x < -4。"],
    ["某觀光船最多可載重 480 公斤，已知船夫重 65 公斤，若每位乘客平均 55 公斤，最多可載幾位乘客？", ["6 位", "7 位", "8 位", "9 位"], 1, "65 + 55x ≤ 480，55x ≤ 415，x ≤ 7.54...，最多載 7 位。"],
    ["已知 3x - 1 的值大於 x + 7 的值，則 x 的最小整數解為何？", ["4", "5", "3", "6"], 1, "3x - 1 > x + 7，2x > 8，x > 4，最小整數解為 5。"],
    ["解不等式 (x + 1)/2 ≥ (2x - 1)/3，其解為何？", ["x ≤ 5", "x ≥ 5", "x ≤ -5", "x ≥ 1"], 0, "同乘 6：3(x + 1) ≥ 2(2x - 1)，3x + 3 ≥ 4x - 2，5 ≥ x，即 x ≤ 5。"],
    ["某停車場計費為第一小時 40 元，之後每小時 30 元（未滿一小時以一小時算），若預算最多 150 元，最多可停幾小時？", ["3 小時", "4 小時", "5 小時", "6 小時"], 1, "40 + 30(x - 1) ≤ 150，30(x - 1) ≤ 110，x - 1 ≤ 3.66，x ≤ 4.66，最多停 4 小時。"],
    ["在數線上表示 x ≥ -2 的圖形，應為何種點與方向？", ["實心點，向右", "空心圓，向右", "實心點，向左", "空心圓，向左"], 0, "≥ 包含等號畫實心點，大於往右畫。"]
  ]
},
{
  t: "統計圖表與資料分析",
  code: "D-7-1、D-7-2",
  lec: "<div class='concept'><h3>觀念一：統計圖表的種類與判讀</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>整理大量數據時，先做成「次數分配表」，再畫成圖表：「直方圖」的長條相連，適合看連續數值（如身高、成績）的分布；「折線圖」適合看隨時間變化的趨勢；「長條圖」適合比較不同類別（如喜愛科目）的數量；「圓形圖」則看各部分占全體的百分率。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>氣象局用折線圖呈現一週氣溫變化，學校用直方圖呈現全校七年級數學段考各分數區間的人數分布。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：某班 40 位同學的身高次數分配表中，150～160 公分這組有 14 人，則該組的相對次數（百分率）為何？</p><p><b>詳解：</b><span class='math' data-tex='\\frac{14}{40} \\times 100\\% = 35\\%'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>在分組資料中，把「60～70 分」包含的邊界搞混，通常採「含下限、不含上限」（<span class='math' data-tex='60 \\le x < 70'></span>）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>直方圖看分組分布、折線圖看時間趨勢、圓形圖看比例。</p></div></div>" +

    "<div class='concept'><h3>觀念二：平均數、中位數與眾數</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>代表一組資料集中趨勢的三個指標：<br>1. <b>平均數</b>：所有資料總和除以總個數。<br>2. <b>中位數</b>：將資料「由小到大排列」後，最中間那一個數（若為偶數個資料，則是中間兩數的平均）。<br>3. <b>眾數</b>：出現次數最多的數。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>鞋店進貨看「眾數」（哪個尺碼賣最多）；看公司薪資水準常看「中位數」，以免被老闆的超高薪拉高平均數！</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：求資料 <span class='math' data-tex='4, 8, 2, 8, 5, 9'></span> 的平均數、中位數與眾數。</p><p><b>詳解：</b>先由小到大排：<span class='math' data-tex='2, 4, 5, 8, 8, 9'></span>。平均數 <span class='math' data-tex='= \\frac{2+4+5+8+8+9}{6} = 6'></span>；中位數為第 3 與第 4 個的平均 <span class='math' data-tex='= \\frac{5+8}{2} = 6.5'></span>；眾數為出現 2 次的 <span class='math' data-tex='8'></span>。</p><div class='formula-box'>求中位數前，務必先「由小到大排列」！</div></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>還沒把數字由小到大排序，就直接抓原始陣列中間的數字當作中位數！</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>平均看總和、中位先排序、眾數看最常出現；極端值最容易影響平均數。</p></div></div>" +

    "<div class='concept'><h3>觀念三：已分組資料與極端值的影響</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當資料中有極端大或極端小的數（離群值）時，「平均數」會被大幅拉高或拉低，但「中位數」和「眾數」通常不受極端值影響，因此更能反映一般多數人的狀況。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>5 位同學零用錢分別是 100、100、120、150、10000 元，平均數高達 2094 元，但中位數 120 元才真正代表大多數同學的水準。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：全班 25 人依成績由低到高排列，中位數是第幾名同學的分數？</p><p><b>詳解：</b><span class='math' data-tex='(25 + 1) \\div 2 = 13'></span>，故中位數是第 <span class='math' data-tex='13'></span> 名的分數。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>誤以為 <span class='math' data-tex='25 \\div 2 = 12.5'></span> 而算第 12 與第 13 名的平均；奇數個資料一定剛好落在正中間那一個！</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='n'></span> 筆資料：<span class='math' data-tex='n'></span> 為奇數看第 <span class='math' data-tex='\\frac{n+1}{2}'></span> 個；<span class='math' data-tex='n'></span> 為偶數看第 <span class='math' data-tex='\\frac{n}{2}'></span> 與第 <span class='math' data-tex='\\frac{n}{2}+1'></span> 個的平均。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 D-7-1（統計圖表與相對次數）、D-7-2（平均數、中位數與眾數）。</div></div>",
  P: [
    ["要觀察一年內每月降雨量的變化趨勢，最適合使用哪一種統計圖？", ["圓形圖", "長條圖", "折線圖", "直方圖"], 2, "折線圖最適合表現隨時間變化的趨勢。"],
    ["資料 3, 7, 5, 7, 8 的眾數為何？", ["3", "5", "7", "8"], 2, "7 出現 2 次最多，故眾數為 7。"],
    ["資料 10, 4, 8, 6, 12 的中位數為何？", ["8", "6", "10", "4"], 0, "排序後為 4, 6, 8, 10, 12，正中間為 8。"],
    ["某 5 人的體重平均為 52 公斤，其中 4 人分別為 48, 50, 55, 57 公斤，第 5 人的體重為何？", ["50 公斤", "52 公斤", "54 公斤", "49 公斤"], 0, "總重 52 × 5 = 260，260 - (48 + 50 + 55 + 57) = 260 - 210 = 50 公斤。"],
    ["資料 2, 4, 6, 8, 10, 12 的中位數為何？", ["6", "7", "8", "6.5"], 1, "共 6 個數，取第 3 個 (6) 與第 4 個 (8) 的平均：(6 + 8) ÷ 2 = 7。"],
    ["當資料中出現一個極大的離群值時，下列哪一個統計量最容易受影響？", ["中位數", "眾數", "平均數", "以上皆不受影響"], 2, "平均數包含所有數值總和，最容易受極端值影響。"]
  ],
  Q: [
    ["某班 50 位同學中，數學及格（60 分以上）的有 35 人，則及格人數的相對次數為何？", ["35%", "65%", "70%", "75%"], 2, "35 ÷ 50 × 100% = 70%。"],
    ["全班 30 位同學依身高由矮到高排列，中位數應為哪兩位同學身高的平均？", ["第 14 與第 15 位", "第 15 與第 16 位", "第 16 與第 17 位", "只有第 15 位"], 1, "30 ÷ 2 = 15，故取第 15 與第 16 位的平均。"],
    ["若資料 5, 8, x, 10, 12 的平均數是 9，則 x 的值為何？", ["8", "9", "10", "11"], 2, "總和 9 × 5 = 45，45 - (5 + 8 + 10 + 12) = 45 - 35 = 10。"],
    ["某組資料由小到大為 2, 5, 5, 7, 9, 10, 10, 12，下列何者正確？", ["眾數只有 5", "眾數有 5 與 10 兩個", "中位數是 7", "平均數是 7"], 1, "5 與 10 各出現 2 次，故眾數為 5 與 10。"],
    ["已知 6 個數的平均數為 15，若每個數都加上 4，則新的平均數為何？", ["15", "19", "24", "39"], 1, "每個數都加 4，平均數也跟著加 4，15 + 4 = 19。"],
    ["某圓形圖中，代表「搭公車上學」的扇形圓心角為 72°，則搭公車的同學占全班的百分之幾？", ["15%", "20%", "25%", "30%"], 1, "72° ÷ 360° × 100% = 20%。"],
    ["某次小考滿分 100 分，全班 20 人的成績中位數是 75 分，這代表什麼意義？", ["全班平均一定是 75 分", "至少有一半的同學在 75 分以上（含）", "全班最高分是 75 分", "考 75 分的人最多"], 1, "中位數代表有一半資料大於或等於該數值。"],
    ["已知 4 筆資料的平均數是 12，另 6 筆資料的平均數是 17，則這 10 筆資料合併後的總平均數為何？", ["14.5", "15", "15.5", "14"], 1, "(4 × 12 + 6 × 17) ÷ 10 = (48 + 102) ÷ 10 = 150 ÷ 10 = 15。"]
  ]
},
{
  t: "線對稱與三視圖",
  code: "S-7-1、S-7-2、S-7-3、S-7-4、S-7-5",
  lec: "<div class='concept'><h3>觀念一：垂直平分線與線對稱圖形</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>如果一個圖形沿著某條直線對摺後，兩邊能完全重合，這個圖形就叫「線對稱圖形」，這條摺線就是「對稱軸」。對應重合的點叫對稱點、邊叫對稱邊、角叫對稱角。對稱軸一定會「垂直平分」任一組對稱點的連線段。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>蝴蝶的翅膀、等腰三角形、正方形，以及許多國字如「中」、「王」、「申」都是線對稱圖形。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：正方形與長方形（非正方形）分別有幾條對稱軸？</p><p><b>詳解：</b>正方形有 <span class='math' data-tex='4'></span> 條對稱軸（兩條對角線與兩條對邊中點連線）；長方形只有 <span class='math' data-tex='2'></span> 條對稱軸（對角線摺過去不會重合！）。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>誤以為平行四邊形是線對稱圖形，或以為長方形的對角線也是對稱軸（實際拿長方形紙對摺就會發現不重合）。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>圓有無限多條對稱軸；平行四邊形（一般）<span class='math' data-tex='0'></span> 條；對稱軸垂直平分對稱點連線。</p></div></div>" +

    "<div class='concept'><h3>觀念二：立體圖形的三視圖</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>從三個互相垂直的方向觀察立體積木，會得到三個平面圖形，統稱「三視圖」：<br>1. <b>前視圖</b>：從正前方平視看到的形狀。<br>2. <b>右視圖</b>：從右邊平視看到的形狀。<br>3. <b>上視圖</b>：從正上方往下俯視看到的形狀。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>建築師與工程師畫房屋或零件設計圖時，都會用前視圖、側視圖、上視圖來完整表達立體結構。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一個底面為 <span class='math' data-tex='2 \\times 2'></span> 的正方形、高為 <span class='math' data-tex='3'></span> 層的長方體積木柱，從上面看與從前面看各是什麼形狀？</p><p><b>詳解：</b>上視圖是 <span class='math' data-tex='2 \\times 2'></span> 的正方形；前視圖是寬 <span class='math' data-tex='2'></span>、高 <span class='math' data-tex='3'></span> 的長方形。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>畫右視圖時把前後方向看反了，或把立體的透視斜邊畫進平面視圖裡。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>三視圖都是「平面正投影」，看每一排最高／最寬有幾格。</p></div></div>" +

    "<div class='concept'><h3>觀念三：幾何符號與等腰三角形對稱性</h3>" +
    "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>線段記為 <span class='math' data-tex='\\overline{AB}'></span>，射線記為 <span class='math' data-tex='\\overrightarrow{AB}'></span>，直線記為 <span class='math' data-tex='\\overleftrightarrow{AB}'></span>；垂直記為 <span class='math' data-tex='\\perp'></span>，平行記為 <span class='math' data-tex='\\parallel'></span>。等腰三角形沿著頂角平分線對摺時左右完全重合，這條對稱軸同時也是底邊的中垂線與底邊上的高。</p></div>" +
    "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>衣架的三角形結構就是等腰三角形，掛鉤正下方垂直平分底邊，讓衣服左右平衡。</p></div>" +
    "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：若直線 <span class='math' data-tex='L'></span> 是 <span class='math' data-tex='\\overline{AB}'></span> 的對稱軸，交 <span class='math' data-tex='\\overline{AB}'></span> 於 <span class='math' data-tex='M'></span> 點，且 <span class='math' data-tex='\\overline{AM} = 6'></span> 公分，求 <span class='math' data-tex='\\overline{AB}'></span> 長度與 <span class='math' data-tex='\\angle LMA'></span> 的度數。</p><p><b>詳解：</b>對稱軸垂直平分對稱點連線，故 <span class='math' data-tex='\\overline{AB} = 2 \\times 6 = 12'></span> 公分，<span class='math' data-tex='\\angle LMA = 90^\\circ'></span>。</p></div>" +
    "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把一般的三角形當成都有對稱軸，其實只有等腰（1 條）與正三角形（3 條）才有對稱軸。</p></div>" +
    "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>對稱軸必垂直且平分對稱點連線段。</p></div></div>" +
    "<div class='curr-box'><h4 class='curr-title'>課綱參考</h4><div class='curr-body'>108 課綱 S-7-1（簡單圖形與幾何符號）、S-7-2（三視圖）、S-7-3（垂直平分線）、S-7-4（線對稱圖形）、S-7-5（線對稱性質）。</div></div>",
  P: [
    ["下列哪一個圖形不是線對稱圖形？", ["等腰三角形", "長方形", "一般的平行四邊形", "正五邊形"], 2, "一般的平行四邊形沿任何直線對摺都不會完全重合。"],
    ["正六邊形共有幾條對稱軸？", ["3 條", "4 條", "6 條", "12 條"], 2, "正 n 邊形有 n 條對稱軸，故正六邊形有 6 條。"],
    ["下列哪一個國字是線對稱圖形？", ["田", "國", "明", "你"], 0, "「田」字上下左右皆對稱；其餘非線對稱圖形。"],
    ["圓形共有幾條對稱軸？", ["1 條", "2 條", "4 條", "無限多條"], 3, "通過圓心的每條直徑所在直線都是圓的對稱軸，故有無限多條。"],
    ["一個正方體的前視圖、右視圖、上視圖分別是什麼形狀？", ["都是正方形", "都是長方形", "兩個正方形一個長方形", "都是三角形"], 0, "正方體從六個方向正視看皆為正方形。"],
    ["若 A、B 兩點對稱於直線 L，且直線 L 交線段 AB 於 M，則下列何者錯誤？", ["AM = BM", "L 垂直 AB", "M 是 AB 的中點", "AM 長度一定等於 L 的長度"], 3, "對稱軸 L 是無限延伸的直線，沒有長度；其餘三項皆為中垂線性質。"]
  ],
  Q: [
    ["長方形（非正方形）共有幾條對稱軸？", ["1 條", "2 條", "4 條", "0 條"], 1, "長方形只有兩條對邊中點的連線是對稱軸，對角線不是。"],
    ["已知等邊三角形（正三角形）的一條對稱軸，必同時具備下列哪種性質？", ["垂直平分底邊", "只平分角不垂直底邊", "只垂直底邊不平分", "與三邊都不垂直"], 0, "正三角形的對稱軸同時是頂角平分線與底邊垂直平分線。"],
    ["下列哪一個英文字母（大寫印刷體）沒有對稱軸？", ["A", "H", "M", "F"], 3, "A、H、M 皆有對稱軸，F 沒有對稱軸。"],
    ["一個圓柱體直立放在桌面上，從正上方往下看（上視圖）與從正前方看（前視圖）分別為何？", ["圓形、長方形", "長方形、圓形", "都是圓形", "都是長方形"], 0, "直立圓柱上視圖是圓形，前視圖是長方形。"],
    ["用 4 個小正方體積木排成「L」形平放在桌上（底層 3 個排成一橫排，最左邊上方疊 1 個），其前視圖共有幾個正方形？", ["3 個", "4 個", "2 個", "5 個"], 1, "前視圖看到底層 3 格加上最左邊上方 1 格，共 4 個正方形。"],
    ["同上題的「L」形積木（底層橫排 3 個，最左上方疊 1 個），其上視圖看到幾個正方形？", ["2 個", "3 個", "4 個", "1 個"], 1, "從正上方往下看，最左邊疊了 2 層只看到 1 格，加上右邊 2 格，共 3 個正方形。"],
    ["在線對稱圖形中，若角 A 與角 B 是對稱角，且角 A = 65°，則角 B 為幾度？", ["25°", "65°", "115°", "130°"], 1, "線對稱圖形的對稱角相等，故角 B = 65°。"],
    ["菱形（非正方形）共有幾條對稱軸？", ["0 條", "2 條", "4 條", "1 條"], 1, "菱形的兩條對角線就是它的 2 條對稱軸。"]
  ]
}
];

window.VISUALS = window.VISUALS || {};

window.VISUALS['g7-math:0'] = {
  title: '點點看：數線三要素與絕對值',
  def: 'elem',
  spots: {
    elem: ['數線三要素：原點、正向、單位長', '原點 0 是正負數的分界；向右箭頭表示正向，越右邊越大；每一格的長度相等，稱為單位長。'],
    neg: ['負數在原點左邊：左小右大', '-3 在 -1 的左邊，所以 -3 < -1。負數的數字部分越大，離 0 越遠、值反而越小。'],
    abs: ['絕對值與相反數：到原點的距離', '|-3| = 3、|3| = 3，代表 -3 和 +3 到原點 0 的距離都是 3 個單位長；兩數分居原點兩側且距離相等，互為相反數。']
  },
  svg: '<svg viewBox="0 0 340 185" role="img" aria-label="數線與絕對值圖解">' +
    '<g class="vh" data-spot="abs">' +
      '<path d="M62 78 Q116 32 170 78" fill="none" stroke="#d6455b" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<path d="M170 78 Q224 32 278 78" fill="none" stroke="#d6455b" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<rect x="84" y="34" width="64" height="20" rx="6" fill="#ffe4e6" stroke="#d6455b" stroke-width="1.5"/>' +
      '<text x="116" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a32418">|-3| = 3</text>' +
      '<rect x="192" y="34" width="64" height="20" rx="6" fill="#ffe4e6" stroke="#d6455b" stroke-width="1.5"/>' +
      '<text x="224" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a32418">|3| = 3</text>' +
      '<circle class="vh-dot" cx="170" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="170" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
    '<g class="vh" data-spot="elem">' +
      '<line x1="24" y1="96" x2="316" y2="96" stroke="#22304d" stroke-width="2.5"/>' +
      '<polygon points="314,90 326,96 314,102" fill="#22304d"/>' +
      '<line x1="62" y1="88" x2="62" y2="104" stroke="#22304d" stroke-width="2"/>' +
      '<line x1="98" y1="90" x2="98" y2="102" stroke="#5a6a8a" stroke-width="1.8"/>' +
      '<line x1="134" y1="90" x2="134" y2="102" stroke="#5a6a8a" stroke-width="1.8"/>' +
      '<line x1="170" y1="86" x2="170" y2="106" stroke="#2d7ff9" stroke-width="3"/>' +
      '<line x1="206" y1="90" x2="206" y2="102" stroke="#5a6a8a" stroke-width="1.8"/>' +
      '<line x1="242" y1="90" x2="242" y2="102" stroke="#5a6a8a" stroke-width="1.8"/>' +
      '<line x1="278" y1="88" x2="278" y2="104" stroke="#22304d" stroke-width="2"/>' +
      '<circle cx="170" cy="96" r="5" fill="#2d7ff9"/>' +
      '<text x="170" y="122" text-anchor="middle" font-size="13" font-weight="800" fill="#2d7ff9">0 (原點)</text>' +
      '<text x="206" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">+1</text>' +
      '<text x="242" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">+2</text>' +
      '<text x="278" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#159a6c">+3</text>' +
      '<text x="316" y="82" text-anchor="end" font-size="11" font-weight="700" fill="#22304d">正向 →</text>' +
      '<circle class="vh-dot" cx="242" cy="155" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="242" y="159" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="neg">' +
      '<rect x="36" y="107" width="108" height="26" rx="6" fill="#dbeafe" opacity="0.7"/>' +
      '<circle cx="62" cy="96" r="4.5" fill="#d6455b"/>' +
      '<text x="62" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#a32418">-3</text>' +
      '<text x="98" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">-2</text>' +
      '<text x="134" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">-1</text>' +
      '<text x="90" y="159" text-anchor="middle" font-size="11.5" font-weight="700" fill="#20509e">越往左越小 (-3 &lt; -1)</text>' +
      '<circle class="vh-dot" cx="18" cy="155" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="18" y="159" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:1'] = {
  title: '點點看：整數四則運算與正負號規則',
  def: 'mul',
  spots: {
    mul: ['乘除正負口訣：同號得正、異號得負', '正×正=正、負×負=正；正×負=負、負×正=負。奇數個負號相乘結果為負，偶數個負號相乘結果為正。'],
    order: ['四則運算順序：括號 → 乘除 → 加減', '先算小括號，再算中括號；同一層先乘除、後加減，同級運算由左而右依序計算。'],
    dist: ['分配律簡化計算：a×(b+c) = a×b + a×c', '把共同因數提出來或展開分配，例如 99×(-17) = (100-1)×(-17) = -1700 + 17 = -1683。']
  },
  svg: '<svg viewBox="0 0 340 190" role="img" aria-label="整數四則運算圖解">' +
    '<g class="vh" data-spot="mul">' +
      '<rect x="12" y="16" width="152" height="96" rx="10" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">乘除符號規則</text>' +
      '<rect x="22" y="46" width="62" height="24" rx="6" fill="#d1fae5" stroke="#159a6c" stroke-width="1.5"/>' +
      '<text x="53" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0d5c42">(+)×(+) = +</text>' +
      '<rect x="92" y="46" width="62" height="24" rx="6" fill="#d1fae5" stroke="#159a6c" stroke-width="1.5"/>' +
      '<text x="123" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0d5c42">(-)×(-) = +</text>' +
      '<rect x="22" y="78" width="132" height="24" rx="6" fill="#ffe4e6" stroke="#d6455b" stroke-width="1.5"/>' +
      '<text x="88" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a32418">(+)×(-) 或 (-)×(+) = -</text>' +
      '<circle class="vh-dot" cx="156" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="156" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="order">' +
      '<rect x="176" y="16" width="152" height="96" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="252" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">運算優先順序</text>' +
      '<rect x="190" y="45" width="124" height="18" rx="5" fill="#ffc93c"/>' +
      '<text x="252" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#4a3200">1. 括號 ( ) [ ] 最先</text>' +
      '<rect x="190" y="67" width="124" height="18" rx="5" fill="#ffe1a8"/>' +
      '<text x="252" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">2. 先乘除（左→右）</text>' +
      '<rect x="190" y="89" width="124" height="18" rx="5" fill="#fff9ec"/>' +
      '<text x="252" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#5a6a8a">3. 後加減（左→右）</text>' +
      '<circle class="vh-dot" cx="320" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="320" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="dist">' +
      '<rect x="12" y="126" width="316" height="50" rx="10" fill="#ede9fe" stroke="#7c5cd6" stroke-width="2"/>' +
      '<text x="170" y="147" text-anchor="middle" font-size="12.5" font-weight="800" fill="#4b2f8a">分配律：a × (b + c) ＝ a × b ＋ a × c</text>' +
      '<text x="170" y="166" text-anchor="middle" font-size="11" fill="#5a6a8a">例：(-5)×18 + (-5)×82 ＝ (-5)×(18+82) ＝ -500</text>' +
      '<circle class="vh-dot" cx="320" cy="132" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="320" y="136" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:2'] = {
  title: '點點看：指數律與科學記號拆解',
  def: 'sci',
  spots: {
    law: ['指數律三大公式（底數 a ≠ 0）', '同底相乘指數相加：a^m × a^n = a^(m+n)；次方再乘方指數相乘：(a^m)^n = a^(m×n)；任何非零數的 0 次方都等於 1（a^0 = 1）。'],
    sci: ['科學記號格式：a × 10^n', '前面的 a 必須滿足 1 ≤ a < 10（小數點前只能有一位非零數字）；後面的 n 是整數，代表小數點移動的位數。'],
    shift: ['大數與小數的指數正負', '大於 10 的數，小數點向左移幾位，n 就是正幾（如 35000 = 3.5×10^4）；小於 1 的正小數，向右移幾位，n 就是負幾（如 0.0042 = 4.2×10^-3）。']
  },
  svg: '<svg viewBox="0 0 340 195" role="img" aria-label="指數律與科學記號圖解">' +
    '<g class="vh" data-spot="law">' +
      '<rect x="12" y="14" width="316" height="56" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="24" y="35" font-size="12" font-weight="800" fill="#20509e">指數律：</text>' +
      '<text x="82" y="35" font-size="12" font-weight="700" fill="#22304d">aᵐ × aⁿ = aᵐ⁺ⁿ</text>' +
      '<text x="205" y="35" font-size="12" font-weight="700" fill="#22304d">(aᵐ)ⁿ = aᵐˣⁿ</text>' +
      '<text x="82" y="57" font-size="11.5" font-weight="700" fill="#5a6a8a">aᵐ ÷ aⁿ = aᵐ⁻ⁿ</text>' +
      '<text x="205" y="57" font-size="11.5" font-weight="700" fill="#d6455b">a⁰ = 1 (a≠0)</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="sci">' +
      '<rect x="12" y="84" width="152" height="96" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="88" y="105" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">科學記號結構</text>' +
      '<text x="88" y="136" text-anchor="middle" font-size="22" font-weight="800" fill="#22304d">a × 10ⁿ</text>' +
      '<text x="46" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#d6455b">1 ≤ a &lt; 10</text>' +
      '<text x="126" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#2d7ff9">n 為整數</text>' +
      '<circle class="vh-dot" cx="154" cy="92" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="96" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="shift">' +
      '<rect x="174" y="84" width="154" height="96" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="251" y="105" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">小數點移動方向</text>' +
      '<text x="251" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">35000 → 3.5 × 10⁴</text>' +
      '<text x="251" y="144" text-anchor="middle" font-size="10.5" fill="#5a6a8a">往左移 4 位（大數 n&gt;0）</text>' +
      '<text x="251" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">0.0042 → 4.2 × 10⁻³</text>' +
      '<circle class="vh-dot" cx="318" cy="92" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="96" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:3'] = {
  title: '點點看：質因數分解與分數四則',
  def: 'tree',
  spots: {
    tree: ['質因數分解：標準分解式 36 = 2² × 3²', '把合數拆成質數的連乘積，由小到大寫成次方形式，方便求最大公因數（取共有最小次方）與最小公倍數（取全部最大次方）。'],
    add: ['分數加減：先通分，再加減分子', '異分母相加減時，先找分母的最小公倍數通分（如 1/2 + 1/3 = 3/6 + 2/6 = 5/6），負分數也要一起帶入符號。'],
    div: ['分數乘除：除以分數＝乘以倒數', '帶分數先化為假分數；除法改成「乘以除數的倒數」後，先交叉約分再分子乘分子、分母乘分母。']
  },
  svg: '<svg viewBox="0 0 340 190" role="img" aria-label="質因數分解與分數四則圖解">' +
    '<g class="vh" data-spot="tree">' +
      '<rect x="12" y="14" width="136" height="162" rx="10" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="80" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">質因數樹狀圖</text>' +
      '<circle cx="80" cy="54" r="13" fill="#2d7ff9"/><text x="80" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">36</text>' +
      '<line x1="70" y1="64" x2="50" y2="86" stroke="#5a6a8a" stroke-width="1.8"/>' +
      '<line x1="90" y1="64" x2="110" y2="86" stroke="#5a6a8a" stroke-width="1.8"/>' +
      '<circle cx="48" cy="96" r="11" fill="#159a6c"/><text x="48" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">2</text>' +
      '<circle cx="112" cy="96" r="12" fill="#fff" stroke="#2d7ff9" stroke-width="2"/><text x="112" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">18</text>' +
      '<line x1="104" y1="106" x2="86" y2="128" stroke="#5a6a8a" stroke-width="1.8"/>' +
      '<line x1="120" y1="106" x2="130" y2="128" stroke="#5a6a8a" stroke-width="1.8"/>' +
      '<circle cx="84" cy="136" r="10" fill="#159a6c"/><text x="84" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">2</text>' +
      '<circle cx="130" cy="136" r="10" fill="#e08a00"/><text x="130" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">3²</text>' +
      '<text x="80" y="166" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">36 = 2² × 3²</text>' +
      '<circle class="vh-dot" cx="138" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="138" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="add">' +
      '<rect x="158" y="14" width="170" height="76" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="243" y="35" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">分數加減：先通分</text>' +
      '<text x="243" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#22304d">1/2 + 1/3 ＝ 3/6 + 2/6</text>' +
      '<text x="243" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#a32418">＝ 5/6（分母不變）</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="div">' +
      '<rect x="158" y="100" width="170" height="76" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="243" y="121" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">分數除法：乘以倒數</text>' +
      '<text x="243" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#22304d">(-3/4) ÷ (9/8)</text>' +
      '<text x="243" y="164" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">＝ (-3/4) × (8/9) ＝ -2/3</text>' +
      '<circle class="vh-dot" cx="318" cy="108" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="112" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:4'] = {
  title: '點點看：代數式積木與同類項合併',
  def: 'tiles',
  spots: {
    tiles: ['符號代表數：x 積木與常數積木', '藍色長條代表未知數 x，黃色小方塊代表常數 1。3x + 2 就代表 3 條 x 加上 2 個 1，它們不同類不能直接相加成 5x！'],
    like: ['同類項合併：係數相加、文字符號不變', '(3x + 2) + (2x + 1) 中，3x 與 2x 合併成 5x，2 與 1 合併成 3，結果是 5x + 3。'],
    exp: ['去括號與分配律：2(x + 3) = 2x + 6', '括號外面有數字或負號時，每一項都要乘到或變號：-(x - 3) = -x + 3，千萬不能只變第一項。']
  },
  svg: '<svg viewBox="0 0 340 190" role="img" aria-label="一元一次式積木圖解">' +
    '<g class="vh" data-spot="tiles">' +
      '<rect x="12" y="14" width="316" height="52" rx="10" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2"/>' +
      '<rect x="24" y="26" width="46" height="26" rx="5" fill="#2d7ff9"/><text x="47" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">x</text>' +
      '<rect x="74" y="26" width="46" height="26" rx="5" fill="#2d7ff9"/><text x="97" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">x</text>' +
      '<rect x="124" y="26" width="46" height="26" rx="5" fill="#2d7ff9"/><text x="147" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">x</text>' +
      '<text x="182" y="45" font-size="16" font-weight="800" fill="#22304d">+</text>' +
      '<rect x="196" y="28" width="22" height="22" rx="4" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/><text x="207" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#4a3200">1</text>' +
      '<rect x="222" y="28" width="22" height="22" rx="4" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/><text x="233" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#4a3200">1</text>' +
      '<text x="276" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#20509e">= 3x + 2</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="like">' +
      '<rect x="12" y="78" width="154" height="98" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="89" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">同類項才能合併</text>' +
      '<text x="89" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22304d">3x + 2x ＝ 5x</text>' +
      '<text x="89" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22304d">2 + 1 ＝ 3</text>' +
      '<text x="89" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#a32418">5x + 3 不可再合！</text>' +
      '<circle class="vh-dot" cx="156" cy="86" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="156" y="90" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="exp">' +
      '<rect x="174" y="78" width="154" height="98" rx="10" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="251" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#a32418">去括號兩大陷阱</text>' +
      '<text x="251" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">2(x + 3) = 2x + 6</text>' +
      '<text x="251" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">-(x - 3) = -x + 3</text>' +
      '<text x="251" y="166" text-anchor="middle" font-size="11" fill="#5a6a8a">每一項都要乘或變號</text>' +
      '<circle class="vh-dot" cx="318" cy="86" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="90" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:5'] = {
  title: '點點看：等量公理天平與移項法則',
  def: 'scale',
  spots: {
    scale: ['天平平衡：等號兩邊做相同運算仍相等', '2x + 3 = 11 就像天平兩端一樣重。兩邊同時減 3，天平依然平衡，變成 2x = 8。'],
    move: ['移項法則：過等號要變號', '把 +3 從左邊移到右邊變成 -3（2x = 11 - 3 = 8）；把乘 2 移到右邊變成除以 2（x = 8 ÷ 2 = 4）。'],
    word: ['應用問題四步驟：設→列→解→驗', '先設未知數 x，依題意列出等式，解出 x 後一定要代回原題檢查是否合理（如人數不能是負數或小數）。']
  },
  svg: '<svg viewBox="0 0 340 190" role="img" aria-label="一元一次方程式天平圖解">' +
    '<g class="vh" data-spot="scale">' +
      '<polygon points="170,118 154,142 186,142" fill="#5a6a8a"/>' +
      '<line x1="46" y1="114" x2="294" y2="114" stroke="#22304d" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="48" y="68" width="96" height="42" rx="8" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="96" y="94" text-anchor="middle" font-size="15" font-weight="800" fill="#20509e">2x + 3</text>' +
      '<rect x="196" y="68" width="96" height="42" rx="8" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="244" y="94" text-anchor="middle" font-size="15" font-weight="800" fill="#8a4d00">11</text>' +
      '<text x="170" y="94" text-anchor="middle" font-size="18" font-weight="900" fill="#22304d">＝</text>' +
      '<circle class="vh-dot" cx="170" cy="54" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="170" y="58" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="move">' +
      '<path d="M114 64 Q170 22 226 64" fill="none" stroke="#d6455b" stroke-width="2.2" stroke-dasharray="4 3"/>' +
      '<polygon points="222,66 230,66 227,58" fill="#d6455b"/>' +
      '<rect x="108" y="14" width="124" height="24" rx="6" fill="#ffe4e6" stroke="#d6455b" stroke-width="1.5"/>' +
      '<text x="170" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#a32418">+3 移項變 -3 → x = 4</text>' +
      '<circle class="vh-dot" cx="244" cy="26" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="244" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="word">' +
      '<rect x="16" y="150" width="308" height="30" rx="8" fill="#d1fae5" stroke="#159a6c" stroke-width="1.8"/>' +
      '<text x="170" y="169" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">應用題：1.設 x → 2.列等式 → 3.解 x → 4.驗算合理性</text>' +
      '<circle class="vh-dot" cx="314" cy="165" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="314" y="169" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:6'] = {
  title: '點點看：二元一次聯立方程式兩大解法',
  def: 'elim',
  spots: {
    sub: ['代入消去法：把一個未知數換成另一個', '當某式已寫成 y = 2x + 1 的形式時，直接把 (2x + 1) 代入另一式的 y，消去 y 後就能先解出 x。'],
    elim: ['加減消去法：對齊係數相加或相減', '將兩式的 x、y 係數變成相同或相反數，例如 x + y = 7 與 x - y = 3，兩式相加立刻消去 y，得 2x = 10 → x = 5。'],
    sol: ['解的意義：同時滿足兩條方程式的 (x, y)', '聯立方程式通常有一組唯一解 (x, y)；若化簡後出現 0 = 5 則無解，出現 0 = 0 則有無限多組解。']
  },
  svg: '<svg viewBox="0 0 340 190" role="img" aria-label="聯立方程式解法圖解">' +
    '<g class="vh" data-spot="sub">' +
      '<rect x="12" y="14" width="152" height="114" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="35" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">① 代入消去法</text>' +
      '<text x="88" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">y = 2x + 1</text>' +
      '<text x="88" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">x + y = 7</text>' +
      '<path d="M88 62 L88 68" stroke="#d6455b" stroke-width="2"/>' +
      '<rect x="22" y="92" width="132" height="26" rx="6" fill="#fff"/>' +
      '<text x="88" y="109" text-anchor="middle" font-size="11" font-weight="800" fill="#d6455b">x + (2x+1) = 7</text>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="elim">' +
      '<rect x="176" y="14" width="152" height="114" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="35" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">② 加減消去法</text>' +
      '<text x="252" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">x + y = 7</text>' +
      '<text x="252" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">+) x - y = 3</text>' +
      '<line x1="200" y1="84" x2="304" y2="84" stroke="#22304d" stroke-width="1.8"/>' +
      '<text x="252" y="106" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d5c42">2x = 10 → x = 5</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="sol">' +
      '<rect x="12" y="140" width="316" height="38" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="170" y="163" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">解 (x, y) 必須同時代入兩式都成立！（記得驗算）</text>' +
      '<circle class="vh-dot" cx="318" cy="159" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="163" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:7'] = {
  title: '點點看：直角坐標平面與二元一次圖形',
  def: 'quad',
  spots: {
    quad: ['四個象限與坐標正負號', 'x 軸右正左負、y 軸上正下負。第一象限 (+,+)、第二象限 (-,+)、第三象限 (-,-)、第四象限 (+,-)；軸上的點不屬於任何象限。'],
    origin: ['原點 O(0, 0) 與坐標寫法 (x, y)', '先寫橫坐標 x（左右位置），再寫縱坐標 y（上下位置），兩者順序不可對調。'],
    line: ['二元一次方程式的圖形是一條直線', '例如 y = 2x - 2，只要找出與兩軸交點 (1, 0) 和 (0, -2) 兩點連線，就能畫出整條直線。']
  },
  svg: '<svg viewBox="0 0 340 205" role="img" aria-label="直角坐標平面圖解">' +
    '<g class="vh" data-spot="quad">' +
      '<rect x="170" y="14" width="130" height="82" fill="#dbeafe" opacity="0.45"/>' +
      '<rect x="40" y="14" width="130" height="82" fill="#fff3d6" opacity="0.45"/>' +
      '<rect x="40" y="96" width="130" height="82" fill="#ede9fe" opacity="0.45"/>' +
      '<rect x="170" y="96" width="130" height="82" fill="#d1fae5" opacity="0.45"/>' +
      '<text x="235" y="46" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">第一象限 (+, +)</text>' +
      '<text x="105" y="46" text-anchor="middle" font-size="12.5" font-weight="800" fill="#8a4d00">第二象限 (-, +)</text>' +
      '<text x="105" y="152" text-anchor="middle" font-size="12.5" font-weight="800" fill="#4b2f8a">第三象限 (-, -)</text>' +
      '<text x="235" y="152" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d5c42">第四象限 (+, -)</text>' +
      '<circle class="vh-dot" cx="292" cy="26" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="292" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<line x1="34" y1="96" x2="308" y2="96" stroke="#22304d" stroke-width="2"/>' +
    '<polygon points="306,91 316,96 306,101" fill="#22304d"/>' +
    '<text x="324" y="100" font-size="12" font-weight="800" fill="#22304d">x</text>' +
    '<line x1="170" y1="184" x2="170" y2="16" stroke="#22304d" stroke-width="2"/>' +
    '<polygon points="165,18 170,8 175,18" fill="#22304d"/>' +
    '<text x="178" y="16" font-size="12" font-weight="800" fill="#22304d">y</text>' +
    '<g class="vh" data-spot="origin">' +
      '<circle cx="170" cy="96" r="5.5" fill="#22304d"/>' +
      '<text x="154" y="88" text-anchor="end" font-size="11" font-weight="800" fill="#22304d">O(0,0)</text>' +
      '<circle class="vh-dot" cx="148" cy="108" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="148" y="112" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="line">' +
      '<line x1="140" y1="178" x2="240" y2="38" stroke="#d6455b" stroke-width="2.8"/>' +
      '<circle cx="198" cy="96" r="4.5" fill="#d6455b"/>' +
      '<circle cx="170" cy="136" r="4.5" fill="#d6455b"/>' +
      '<text x="246" y="68" font-size="11.5" font-weight="800" fill="#a32418">y = 2x - 2</text>' +
      '<text x="208" y="112" font-size="10.5" font-weight="700" fill="#a32418">(1, 0)</text>' +
      '<text x="176" y="138" font-size="10.5" font-weight="700" fill="#a32418">(0, -2)</text>' +
      '<circle class="vh-dot" cx="246" cy="84" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="246" y="88" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:8'] = {
  title: '點點看：比例式外項積與連比對齊',
  def: 'prop',
  spots: {
    prop: ['比例式：內項乘積 ＝ 外項乘積', '若 a : b = c : d，則 b × c = a × d。例如 2 : 3 = 6 : x，可得 2x = 18，解出 x = 9。'],
    chain: ['連比計算：把重複項換成最小公倍數', '已知 x : y = 2 : 3、y : z = 4 : 5，重複的是 y（3 和 4 的最小公倍數是 12），上下各乘 4 與 3，得連比 x : y : z = 8 : 12 : 15。'],
    dir: ['正比 vs 反比關係', '正比：y = kx（商固定，圖形為過原點的直線）；反比：xy = k（乘積固定，如距離固定時速率與時間成反比）。']
  },
  svg: '<svg viewBox="0 0 340 190" role="img" aria-label="比例與連比圖解">' +
    '<g class="vh" data-spot="prop">' +
      '<rect x="12" y="14" width="316" height="68" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="170" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">比例式：a : b ＝ c : d</text>' +
      '<text x="170" y="62" text-anchor="middle" font-size="16" font-weight="800" fill="#22304d">a  :  b  ＝  c  :  d</text>' +
      '<path d="M138 66 Q170 78 202 66" fill="none" stroke="#159a6c" stroke-width="2"/>' +
      '<path d="M98 66 Q170 86 242 66" fill="none" stroke="#d6455b" stroke-width="2"/>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="chain">' +
      '<rect x="12" y="92" width="178" height="86" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="101" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">連比對齊（LCM = 12）</text>' +
      '<text x="101" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">x : y = 2 : 3  (×4)</text>' +
      '<text x="101" y="149" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">y : z = 4 : 5  (×3)</text>' +
      '<text x="101" y="169" text-anchor="middle" font-size="12" font-weight="800" fill="#a32418">→ 8 : 12 : 15</text>' +
      '<circle class="vh-dot" cx="180" cy="100" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="180" y="104" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="dir">' +
      '<rect x="198" y="92" width="130" height="86" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="263" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">正比 vs 反比</text>' +
      '<text x="263" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">正比：y = kx</text>' +
      '<text x="263" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">反比：xy = k</text>' +
      '<text x="263" y="170" text-anchor="middle" font-size="10.5" fill="#5a6a8a">(k ≠ 0)</text>' +
      '<circle class="vh-dot" cx="318" cy="100" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="104" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:9'] = {
  title: '點點看：一元一次不等式與數線畫法',
  def: 'open',
  spots: {
    open: ['空心圈 ○：不包含端點（> 或 <）', 'x > -1 表示比 -1 大的所有數，不包含 -1 本身，所以在 -1 上方畫空心圈 ○，並向右畫出射線。'],
    closed: ['實心點 ●：包含端點（≥ 或 ≤）', 'x ≤ 3 表示小於或等於 3 的所有數，包含 3 本身，所以在 3 上方畫實心點 ●，並向左畫出射線。'],
    flip: ['關鍵陷阱：同乘或同除負數要變號！', '例如 -2x < 6，兩邊同時除以 -2 時，不等號方向必須反轉，變成 x > -3。']
  },
  svg: '<svg viewBox="0 0 340 190" role="img" aria-label="不等式數線圖解">' +
    '<g class="vh" data-spot="open">' +
      '<line x1="24" y1="50" x2="314" y2="50" stroke="#22304d" stroke-width="2"/>' +
      '<polygon points="312,45 322,50 312,55" fill="#22304d"/>' +
      '<line x1="110" y1="34" x2="290" y2="34" stroke="#2d7ff9" stroke-width="4"/>' +
      '<polygon points="288,28 298,34 288,40" fill="#2d7ff9"/>' +
      '<line x1="110" y1="34" x2="110" y2="50" stroke="#2d7ff9" stroke-width="2.5"/>' +
      '<circle cx="110" cy="34" r="5.5" fill="#fff" stroke="#2d7ff9" stroke-width="2.5"/>' +
      '<text x="110" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">-1</text>' +
      '<text x="210" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">x &gt; -1（空心不含 -1）</text>' +
      '<circle class="vh-dot" cx="24" cy="26" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="24" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="closed">' +
      '<line x1="24" y1="114" x2="314" y2="114" stroke="#22304d" stroke-width="2"/>' +
      '<polygon points="312,109 322,114 312,119" fill="#22304d"/>' +
      '<line x1="44" y1="98" x2="236" y2="98" stroke="#159a6c" stroke-width="4"/>' +
      '<polygon points="46,92 36,98 46,104" fill="#159a6c"/>' +
      '<line x1="236" y1="98" x2="236" y2="114" stroke="#159a6c" stroke-width="2.5"/>' +
      '<circle cx="236" cy="98" r="5.5" fill="#159a6c"/>' +
      '<text x="236" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">3</text>' +
      '<text x="138" y="89" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">x ≤ 3（實心包含 3）</text>' +
      '<circle class="vh-dot" cx="314" cy="90" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="314" y="94" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="flip">' +
      '<rect x="14" y="144" width="312" height="36" rx="9" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="170" y="166" text-anchor="middle" font-size="12" font-weight="800" fill="#a32418">注意：-2x &lt; 6 同除 (-2) → x &gt; -3（方向反轉！）</text>' +
      '<circle class="vh-dot" cx="316" cy="162" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="316" y="166" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:10'] = {
  title: '點點看：統計圖表與三大集中趨勢量數',
  def: 'stat',
  spots: {
    hist: ['長條圖 vs 直方圖：看資料是否連續', '長條圖用來比較不同類別，長條間有空隙；直方圖用來表示連續數值分組（如身高、成績），長條緊密相連。'],
    line: ['折線圖：看隨時間變化的趨勢', '把各時間點的數值用線段連起來，能一眼看出成長、下降或波動的幅度。'],
    stat: ['平均數、中位數、眾數的差別', '平均數 = 總和 ÷ 個數（易受極端值影響）；中位數 = 排好順序後正中間的數；眾數 = 出現次數最多的數。']
  },
  svg: '<svg viewBox="0 0 340 190" role="img" aria-label="統計圖表與資料分析圖解">' +
    '<g class="vh" data-spot="hist">' +
      '<rect x="12" y="14" width="152" height="104" rx="10" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="33" text-anchor="middle" font-size="11.5" font-weight="800" fill="#20509e">直方圖（緊密相連）</text>' +
      '<line x1="28" y1="102" x2="148" y2="102" stroke="#22304d" stroke-width="1.8"/>' +
      '<rect x="36" y="74" width="24" height="28" fill="#93c5fd" stroke="#2d7ff9" stroke-width="1.5"/>' +
      '<rect x="60" y="52" width="24" height="50" fill="#60a5fa" stroke="#2d7ff9" stroke-width="1.5"/>' +
      '<rect x="84" y="44" width="24" height="58" fill="#2d7ff9" stroke="#20509e" stroke-width="1.5"/>' +
      '<rect x="108" y="66" width="24" height="36" fill="#93c5fd" stroke="#2d7ff9" stroke-width="1.5"/>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="line">' +
      '<rect x="176" y="14" width="152" height="104" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="33" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d5c42">折線圖（看變化趨勢）</text>' +
      '<line x1="192" y1="102" x2="312" y2="102" stroke="#22304d" stroke-width="1.8"/>' +
      '<polyline points="198,90 226,70 254,80 282,48 308,56" fill="none" stroke="#159a6c" stroke-width="2.5"/>' +
      '<circle cx="198" cy="90" r="3.5" fill="#0d5c42"/>' +
      '<circle cx="226" cy="70" r="3.5" fill="#0d5c42"/>' +
      '<circle cx="254" cy="80" r="3.5" fill="#0d5c42"/>' +
      '<circle cx="282" cy="48" r="3.5" fill="#0d5c42"/>' +
      '<circle cx="308" cy="56" r="3.5" fill="#0d5c42"/>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="stat">' +
      '<rect x="12" y="128" width="316" height="50" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="170" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">資料：2, 4, 5, 5, 9  (總和25, 共5筆)</text>' +
      '<text x="170" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">平均數 = 5 ｜ 中位數 = 5 ｜ 眾數 = 5</text>' +
      '<circle class="vh-dot" cx="318" cy="136" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="140" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g7-math:11'] = {
  title: '點點看：線對稱圖形與立體三視圖',
  def: 'sym',
  spots: {
    sym: ['線對稱圖形：對稱軸垂直平分對稱點連線', '沿虛線對稱軸對折會完全重合。對稱點到對稱軸的距離相等，且對稱軸垂直平分兩對稱點的連線段（中垂線性質）。'],
    front: ['前視圖與右視圖：從正面與右側面水平看', '4 塊正方體堆成的 L 型積木，從前面看底層 2 格、左邊高 2 格（共 3 格）；從右邊看只看到高 2 格的 1 欄（共 2 格）。'],
    top: ['上視圖：從正上方往下俯視', '從正上方往下看底層占了左右 2 格，所以上視圖是橫排 2 個正方形。']
  },
  svg: '<svg viewBox="0 0 340 195" role="img" aria-label="線對稱與三視圖圖解">' +
    '<g class="vh" data-spot="sym">' +
      '<rect x="12" y="14" width="136" height="166" rx="10" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="80" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#a32418">線對稱性質</text>' +
      '<polygon points="80,48 34,136 126,136" fill="#fff" stroke="#d6455b" stroke-width="2.2"/>' +
      '<line x1="80" y1="42" x2="80" y2="148" stroke="#22304d" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<line x1="48" y1="110" x2="112" y2="110" stroke="#2d7ff9" stroke-width="1.8"/>' +
      '<circle cx="48" cy="110" r="3.5" fill="#2d7ff9"/><circle cx="112" cy="110" r="3.5" fill="#2d7ff9"/>' +
      '<text x="80" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">對稱軸＝中垂線</text>' +
      '<circle class="vh-dot" cx="138" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="138" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="front">' +
      '<rect x="158" y="14" width="170" height="86" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="243" y="33" text-anchor="middle" font-size="11.5" font-weight="800" fill="#20509e">前視圖 &amp; 右視圖（L型積木）</text>' +
      '<rect x="182" y="44" width="20" height="20" fill="#2d7ff9" stroke="#fff" stroke-width="1.5"/>' +
      '<rect x="182" y="64" width="20" height="20" fill="#2d7ff9" stroke="#fff" stroke-width="1.5"/>' +
      '<rect x="202" y="64" width="20" height="20" fill="#2d7ff9" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="202" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#20509e">前視</text>' +
      '<rect x="272" y="44" width="20" height="20" fill="#159a6c" stroke="#fff" stroke-width="1.5"/>' +
      '<rect x="272" y="64" width="20" height="20" fill="#159a6c" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="282" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d5c42">右視</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="top">' +
      '<rect x="158" y="108" width="170" height="72" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="243" y="128" text-anchor="middle" font-size="11.5" font-weight="800" fill="#8a4d00">上視圖（從正上方俯視）</text>' +
      '<rect x="223" y="138" width="20" height="20" fill="#e08a00" stroke="#fff" stroke-width="1.5"/>' +
      '<rect x="243" y="138" width="20" height="20" fill="#e08a00" stroke="#fff" stroke-width="1.5"/>' +
      '<circle class="vh-dot" cx="318" cy="116" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="120" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};
