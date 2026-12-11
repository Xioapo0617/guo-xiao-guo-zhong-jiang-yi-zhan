window.UNIT_DATA8 = window.UNIT_DATA8 || {};
window.UNIT_DATA8.math = [
  {
    t: "乘法公式（和平方、差平方、平方差）",
    code: "A-8-1",
    lec: "<div class='concept'><h3>觀念一：分配律與和的平方公式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把兩個括號相乘展開，靠的是乘法對加法的分配律：<span class='math' data-tex='(a+b)(c+d)=ac+ad+bc+bd'></span>。當兩個括號都是 <span class='math' data-tex='(a+b)'></span> 時，就得到<b>和的平方公式</b>：<span class='math' data-tex='(a+b)^2 = a^2 + 2ab + b^2'></span>。從幾何面積來看，邊長為 <span class='math' data-tex='a+b'></span> 的大正方形，剛好可以切成一塊 <span class='math' data-tex='a^2'></span>、一塊 <span class='math' data-tex='b^2'></span> 以及兩塊長方形 <span class='math' data-tex='ab'></span>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>心算 <span class='math' data-tex='103^2'></span> 不用列直式硬乘！把 <span class='math' data-tex='103'></span> 看成 <span class='math' data-tex='(100+3)'></span>，利用公式：<span class='math' data-tex='100^2 + 2\\times 100\\times 3 + 3^2 = 10000 + 600 + 9 = 10609'></span>，三秒就算出來！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：展開 <span class='math' data-tex='(2x + 3)^2'></span>。</p><p><b>詳解：</b>把 <span class='math' data-tex='2x'></span> 當作 <span class='math' data-tex='a'></span>、<span class='math' data-tex='3'></span> 當作 <span class='math' data-tex='b'></span>，套入和平方公式：<span class='math' data-tex='(2x)^2 + 2(2x)(3) + 3^2 = 4x^2 + 12x + 9'></span>。</p><div class='formula-box'><span class='math' data-tex='(a+b)^2 = a^2 + 2ab + b^2'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 直接寫成 <span class='math' data-tex='(a+b)^2 = a^2 + b^2'></span>，漏掉中間的 <span class='math' data-tex='2ab'></span>；2. 展開 <span class='math' data-tex='(2x)^2'></span> 時忘記把係數 <span class='math' data-tex='2'></span> 也平方，誤寫成 <span class='math' data-tex='2x^2'></span>（正解為 <span class='math' data-tex='4x^2'></span>）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>和平方：頭平方＋兩倍頭尾積＋尾平方，千萬別漏掉 <span class='math' data-tex='2ab'></span>！</p></div></div>"
      + "<div class='concept'><h3>觀念二：差的平方公式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把和平方公式中的 <span class='math' data-tex='b'></span> 換成 <span class='math' data-tex='-b'></span>，就得到<b>差的平方公式</b>：<span class='math' data-tex='(a-b)^2 = a^2 - 2ab + b^2'></span>。特別注意最後一項是 <span class='math' data-tex='+b^2'></span>（負負得正），只有中間項 <span class='math' data-tex='-2ab'></span> 是減號！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>計算 <span class='math' data-tex='99^2'></span> 時，看成 <span class='math' data-tex='(100-1)^2 = 10000 - 200 + 1 = 9801'></span>；計算 <span class='math' data-tex='19.8^2 = (20-0.2)^2 = 400 - 8 + 0.04 = 392.04'></span>。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：展開 <span class='math' data-tex='(3x - 5)^2'></span>。</p><p><b>詳解：</b><span class='math' data-tex='(3x)^2 - 2(3x)(5) + 5^2 = 9x^2 - 30x + 25'></span>。</p><div class='formula-box'><span class='math' data-tex='(a-b)^2 = a^2 - 2ab + b^2'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把最後一項寫成 <span class='math' data-tex='-b^2'></span>（如錯寫 <span class='math' data-tex='(3x-5)^2 = 9x^2 - 30x - 25'></span>），其實任何實數平方後都是正數，所以尾巴永遠是 <span class='math' data-tex='+b^2'></span>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>差平方：中間減 <span class='math' data-tex='2ab'></span>，尾巴加 <span class='math' data-tex='b^2'></span>。</p></div></div>"
      + "<div class='concept'><h3>觀念三：平方差公式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>一加乘一減：<span class='math' data-tex='(a+b)(a-b) = a^2 - b^2'></span>，稱為<b>平方差公式</b>。因為展開時 <span class='math' data-tex='-ab'></span> 和 <span class='math' data-tex='+ab'></span> 剛好抵銷，所以只剩下兩項相減！這個公式既可以順著用來心算兩數相乘，也能反過來用來化簡 <span class='math' data-tex='a^2 - b^2'></span>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>心算 <span class='math' data-tex='102 \\times 98'></span>：看成 <span class='math' data-tex='(100+2)(100-2) = 100^2 - 2^2 = 10000 - 4 = 9996'></span>；又如 <span class='math' data-tex='999^2 - 1^2 = (999+1)(999-1) = 1000 \\times 998 = 998000'></span>。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：計算 <span class='math' data-tex='305^2 - 295^2'></span> 的值。</p><p><b>詳解：</b>利用平方差公式 <span class='math' data-tex='a^2-b^2=(a+b)(a-b)'></span>，得 <span class='math' data-tex='(305+295)(305-295) = 600 \\times 10 = 6000'></span>。</p><div class='formula-box'><span class='math' data-tex='(a+b)(a-b) = a^2 - b^2'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='a^2 + b^2'></span> 誤以為也能拆成 <span class='math' data-tex='(a+b)(a-b)'></span>！只有「平方相<b>減</b>」（平方差）才能這樣分解。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>平方差：一加乘一減 ＝ 前平方減後平方；<span class='math' data-tex='a^2 - b^2 = (a+b)(a-b)'></span>。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：A-8-1 二次式的乘法公式（和平方、差平方、平方差）。</p></div></div>",
    P: [
      ["利用乘法公式計算 104² 的值為多少？", ["10816", "10016", "10416", "10804"], 0, "104² = (100 + 4)² = 10000 + 2×100×4 + 16 = 10816。"],
      ["展開 (x - 6)² 的結果為何？", ["x² - 36", "x² - 6x + 36", "x² - 12x + 36", "x² - 12x - 36"], 2, "(x - 6)² = x² - 2·x·6 + 6² = x² - 12x + 36。"],
      ["計算 97 × 103 的值為何？", ["9991", "9999", "10009", "9909"], 0, "97 × 103 = (100 - 3)(100 + 3) = 100² - 3² = 10000 - 9 = 9991。"],
      ["展開 (3x + 2)² 的結果為何？", ["3x² + 12x + 4", "9x² + 4", "9x² + 6x + 4", "9x² + 12x + 4"], 3, "(3x)² + 2(3x)(2) + 2² = 9x² + 12x + 4。"],
      ["利用乘法公式計算 65² - 35² 的結果為何？", ["30", "300", "3000", "900"], 2, "65² - 35² = (65 + 35)(65 - 35) = 100 × 30 = 3000。"],
      ["下列哪一個等式是「正確」的？", ["(a + b)² = a² + b²", "(a - b)² = a² - b²", "(a + b)(a - b) = a² - b²", "(a - b)² = a² - 2ab - b²"], 2, "只有平方差公式 (a + b)(a - b) = a² - b² 正確；其餘皆漏掉 2ab 或符號錯誤。"]
    ],
    Q: [
      ["若 (x + 5)² = x² + ax + b，則 a + b 的值為何？", ["30", "35", "25", "15"], 1, "(x + 5)² = x² + 10x + 25，故 a = 10、b = 25，a + b = 35。"],
      ["計算 (2x - 5)(2x + 5) 的結果為何？", ["2x² - 25", "4x² - 25", "4x² - 20x + 25", "4x² + 25"], 1, "套用平方差公式：(2x)² - 5² = 4x² - 25。"],
      ["利用乘法公式計算 998²，最簡便的算式應寫成？", ["(1000 - 2)² = 1000000 - 4000 + 4 = 996004", "(900 + 98)²", "1000² - 2²", "(1000 - 2)(1000 + 2)"], 0, "998² = (1000 - 2)² = 1000000 - 4000 + 4 = 996004。"],
      ["已知 a + b = 10，ab = 21，求 a² + b² 的值為多少？", ["58", "79", "100", "142"], 0, "a² + b² = (a + b)² - 2ab = 10² - 2(21) = 100 - 42 = 58。"],
      ["已知 a - b = 6，ab = 7，求 (a + b)² 的值為多少？", ["36", "50", "64", "22"], 2, "(a + b)² = (a - b)² + 4ab = 6² + 4(7) = 36 + 28 = 64。"],
      ["計算 199.5² - 0.5² 的值為何？", ["39800", "3980", "40000", "39900"], 0, "(199.5 + 0.5)(199.5 - 0.5) = 200 × 199 = 39800。"],
      ["展開 (x - 2)(x + 3) 的結果為何？", ["x² + x - 6", "x² - x - 6", "x² + 5x - 6", "x² - 6"], 0, "分配律展開：x² + 3x - 2x - 6 = x² + x - 6。"],
      ["若 (3x - k)² = 9x² - 24x + 16，且 k > 0，則 k 的值為多少？", ["3", "4", "8", "16"], 1, "由常數項 k² = 16 且 2(3)(k) = 24，得 k = 4。"]
    ]
  },
  {
    t: "多項式的加減與乘除",
    code: "A-8-2、A-8-3",
    lec: "<div class='concept'><h3>觀念一：多項式的定義與降冪排列</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>由數字和文字符號 <span class='math' data-tex='x'></span> 經過「加、減、乘」運算構成的代數式稱為<b>多項式</b>（例如 <span class='math' data-tex='3x^2 - 5x + 2'></span>）。注意：<span class='math' data-tex='x'></span> <b>不能出現在分母</b>（如 <span class='math' data-tex='\\frac{1}{x}'></span> 不是多項式）、<b>不能在絕對值內</b>（<span class='math' data-tex='|x|'></span> 不是）、<b>不能在根號內</b>（<span class='math' data-tex='\\sqrt{x}'></span> 不是）。多項式中最高次方的次數稱為該多項式的「次數」；把項依照次方由大到小排列稱為<b>降冪排列</b>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>整理書架時把最高大的書放最左邊、最矮的放最右邊，就是「降冪排列」（如 <span class='math' data-tex='4x^3 + 0x^2 - 2x + 7'></span>），缺項補 <span class='math' data-tex='0'></span> 在做長除法時尤其重要！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：多項式 <span class='math' data-tex='5 - 3x^2 + 4x'></span> 為幾次多項式？其 <span class='math' data-tex='x'></span> 項係數與常數項分別為何？</p><p><b>詳解：</b>改寫為降冪排列：<span class='math' data-tex='-3x^2 + 4x + 5'></span>。最高次為 <span class='math' data-tex='2'></span> 次，故為「二次多項式」；<span class='math' data-tex='x'></span> 項係數為 <span class='math' data-tex='4'></span>，常數項為 <span class='math' data-tex='5'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>說係數時漏掉前面的負號（例如 <span class='math' data-tex='-3x^2'></span> 的係數是 <span class='math' data-tex='-3'></span>，不是 <span class='math' data-tex='3'></span>），或誤以為 <span class='math' data-tex='\\frac{2}{x}+1'></span> 是多項式。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='x'></span> 不可在分母、絕對值、根號內；係數要連同正負號一起看。</p></div></div>"
      + "<div class='concept'><h3>觀念二：多項式的加減與乘法（同類項合併）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>做多項式加減時，只有文字符號和次方完全相同的<b>同類項</b>才能把係數相加減（如 <span class='math' data-tex='3x^2 + 2x^2 = 5x^2'></span>，但 <span class='math' data-tex='3x^2 + 2x'></span> 不能合併！）。減去一個多項式時，去括號要記得「每一項都變號」。做多項式乘法時，利用分配律「係數乘係數，指數相加」（<span class='math' data-tex='2x^2 \\cdot 3x = 6x^3'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>同類項合併就像算零錢：50 元硬幣只能跟 50 元硬幣加起來，10 元硬幣只能跟 10 元加，不能混在一起加總！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：化簡 <span class='math' data-tex='(4x^2 - 3x + 1) - (2x^2 - 5x + 4)'></span>。</p><p><b>詳解：</b>去括號變號：<span class='math' data-tex='4x^2 - 3x + 1 - 2x^2 + 5x - 4 = 2x^2 + 2x - 3'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>去括號減法時只變第一項的符號，忘了後面的 <span class='math' data-tex='-5x'></span> 也要變成 <span class='math' data-tex='+5x'></span>、<span class='math' data-tex='+4'></span> 要變成 <span class='math' data-tex='-4'></span>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>加減法：去括號變號、同類項合併；乘法：係數相乘、次方相加。</p></div></div>"
      + "<div class='concept'><h3>觀念三：多項式的除法與「被除式＝除式×商式＋餘式」</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>多項式除以多項式可用<b>長除法</b>或<b>分離係數法</b>：步驟一，先將被除式與除式按<b>降冪排列</b>，<b>缺項一定要補 0</b>；步驟二，從最高次項開始消去，直到<b>餘式的次數嚴格小於除式的次數</b>（或餘式為 0）就停止！除法關係式：<span class='math' data-tex='\\text{被除式} = \\text{除式} \\times \\text{商式} + \\text{餘式}'></span>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>就像整數除法「<span class='math' data-tex='17 \\div 5 = 3 \\text{ 餘 } 2'></span>」中餘數 <span class='math' data-tex='2'></span> 必須小於除數 <span class='math' data-tex='5'></span>；多項式除以一次式時，餘式的次數必小於 <span class='math' data-tex='1'></span>（也就是常數）。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：求 <span class='math' data-tex='(2x^2 + 5x - 3) \\div (x + 3)'></span> 的商式與餘式。</p><p><b>詳解：</b>長除法：先放 <span class='math' data-tex='2x'></span>，得 <span class='math' data-tex='2x^2 + 6x'></span>；相減剩 <span class='math' data-tex='-x - 3'></span>；再放 <span class='math' data-tex='-1'></span>，得 <span class='math' data-tex='-x - 3'></span>，相減餘 <span class='math' data-tex='0'></span>。故商式為 <span class='math' data-tex='2x - 1'></span>，餘式為 <span class='math' data-tex='0'></span>。</p><div class='formula-box'><span class='math' data-tex='A = B \\times Q + R'></span>（餘式 <span class='math' data-tex='R'></span> 次數 <span class='math' data-tex='<'></span> 除式 <span class='math' data-tex='B'></span> 次數）</div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>做 <span class='math' data-tex='(x^3 - 1) \\div (x - 1)'></span> 時忘記補 <span class='math' data-tex='+0x^2 + 0x'></span>，導致直式對齊錯位而算錯！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>多項式除法口訣：降冪排列、缺項補零、餘式次數小於除式次數。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：A-8-2 多項式的意義與加減；A-8-3 多項式的乘除運算。</p></div></div>",
    P: [
      ["下列哪一個式子「不是」x 的多項式？", ["3x² - 2x + 1", "5", "2/x + 3", "0.5x - 7"], 2, "多項式的未知數 x 不能出現在分母，2/x + 3 不是多項式。"],
      ["關於多項式 -4x³ + 2x - 9，下列敘述何者正確？", ["x² 項係數為 2", "x 項係數為 2，常數項為 9", "這是一個三次多項式，x³ 項係數為 -4", "這是一個二次多項式"], 2, "最高次為 x³（三次），x³ 係數為 -4，x² 項係數為 0，常數項為 -9。"],
      ["計算 (5x² - 2x + 3) + (2x² + 6x - 8) 的結果為何？", ["7x² + 4x - 5", "7x² - 8x - 5", "3x² + 4x - 5", "7x² + 4x + 11"], 0, "同類項合併：(5+2)x² + (-2+6)x + (3-8) = 7x² + 4x - 5。"],
      ["計算 (3x² + 4x - 1) - (x² - 2x + 5) 的結果為何？", ["2x² + 2x + 4", "2x² + 6x - 6", "2x² + 2x - 6", "4x² + 6x - 6"], 1, "去括號變號：3x² + 4x - 1 - x² + 2x - 5 = 2x² + 6x - 6。"],
      ["計算 (2x - 3)(3x + 1) 的展開結果為何？", ["6x² - 7x - 3", "6x² + 7x - 3", "6x² - 3", "5x² - 7x - 3"], 0, "2x(3x+1) - 3(3x+1) = 6x² + 2x - 9x - 3 = 6x² - 7x - 3。"],
      ["已知多項式 A 除以 (x - 2) 的商式為 (3x + 1)，餘式為 5，則多項式 A 為何？", ["3x² - 5x + 3", "3x² - 5x - 2", "3x² + 5x + 3", "3x² - 7x + 3"], 0, "A = (x - 2)(3x + 1) + 5 = 3x² - 5x - 2 + 5 = 3x² - 5x + 3。"]
    ],
    Q: [
      ["若多項式 (a - 3)x² + bx + 5 為「一次多項式」，則下列條件何者必定成立？", ["a = 3 且 b ≠ 0", "a ≠ 3 且 b = 0", "a = 0 且 b = 0", "a = 3 且 b = 0"], 0, "要成為一次多項式，x² 項係數必須為 0（a - 3 = 0 → a = 3），且 x 項係數 b 不能為 0。"],
      ["計算 (x² - 9) ÷ (x + 3) 的商式與餘式分別為何？", ["商式 x - 3，餘式 0", "商式 x + 3，餘式 0", "商式 x - 3，餘式 6", "商式 x，餘式 -9"], 0, "x² - 9 = (x + 3)(x - 3)，故商式為 x - 3，餘式為 0。"],
      ["計算 (4x² + 1) ÷ (2x - 1) 的商式與餘式分別為何？", ["商式 2x + 1，餘式 2", "商式 2x - 1，餘式 0", "商式 2x + 1，餘式 0", "商式 2x，餘式 1"], 0, "被除式缺 x 項補 0x：(4x² + 0x + 1) ÷ (2x - 1) 得商式 2x + 1，餘式 2。"],
      ["若 A = 2x² - 3x + 4，B = -x² + 5x - 2，則 2A - B 的結果為何？", ["5x² - 11x + 10", "3x² + 2x + 2", "5x² - x + 6", "3x² - 11x + 10"], 0, "2A = 4x² - 6x + 8，減去 B(-x² + 5x - 2) = 4x² - 6x + 8 + x² - 5x + 2 = 5x² - 11x + 10。"],
      ["若多項式 2x² + 7x + k 可被 (x + 3) 整除，則 k 的值為何？", ["3", "6", "-3", "9"], 0, "設商式為 2x + m，(x + 3)(2x + m) = 2x² + (m+6)x + 3m，由 m+6=7 得 m=1，故 k = 3(1) = 3。"],
      ["某長方形的面積為 6x² + 11x - 10，若已知其長為 3x - 2，則寬為多少？", ["2x + 5", "2x - 5", "3x + 5", "2x + 2"], 0, "寬 = (6x² + 11x - 10) ÷ (3x - 2) = 2x + 5。"],
      ["展開 (x + 1)(x² - x + 1) 的結果為何？", ["x³ + 1", "x³ - 1", "x³ + 2x² + 1", "x³ - 2x + 1"], 0, "x(x² - x + 1) + 1(x² - x + 1) = x³ - x² + x + x² - x + 1 = x³ + 1。"],
      ["一個「五次多項式」除以一個「二次多項式」，其商式與餘式的最高可能次數分別為何？", ["商式三次、餘式最高一次", "商式三次、餘式二次", "商式二次、餘式一次", "商式五次、餘式零次"], 0, "商式次數 = 5 - 2 = 3 次；餘式次數必須嚴格小於除式次數（2 次），故最高為 1 次。"]
    ]
  },
  {
    t: "平方根與近似值",
    code: "N-8-1、N-8-2",
    lec: "<div class='concept'><h3>觀念一：平方根的定義——正負兩個別搞混</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>如果一個數 <span class='math' data-tex='x'></span> 的平方等於 <span class='math' data-tex='a'></span>（即 <span class='math' data-tex='x^2 = a'></span>），我們就稱 <span class='math' data-tex='x'></span> 是 <span class='math' data-tex='a'></span> 的<b>平方根</b>。任何<b>正數 <span class='math' data-tex='a'></span> 都有兩個平方根</b>：<span class='math' data-tex='\\sqrt{a}'></span>（正平方根，讀作根號 <span class='math' data-tex='a'></span>）和 <span class='math' data-tex='-\\sqrt{a}'></span>（負平方根），兩者互為相反數！特別注意：<span class='math' data-tex='0'></span> 的平方根只有一個就是 <span class='math' data-tex='0'></span>；<b>負數沒有平方根</b>（國中實數範圍內，沒有任何數平方會是負的）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>面積是 <span class='math' data-tex='25'></span> 平方公尺的正方形花圃，邊長是多少？因為 <span class='math' data-tex='5^2=25'></span>（雖然 <span class='math' data-tex='(-5)^2=25'></span>，但邊長為正），所以邊長是 <span class='math' data-tex='5'></span> 公尺；但若純問「<span class='math' data-tex='25'></span> 的平方根」，答案就有 <span class='math' data-tex='5'></span> 和 <span class='math' data-tex='-5'></span> 兩個！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：求 <span class='math' data-tex='81'></span> 的平方根，以及 <span class='math' data-tex='\\sqrt{81}'></span> 的值各是多少？</p><p><b>詳解：</b>「<span class='math' data-tex='81'></span> 的平方根」有正負兩個：<span class='math' data-tex='\\pm 9'></span>；而符號 <span class='math' data-tex='\\sqrt{81}'></span> 專指「正平方根」，所以 <span class='math' data-tex='\\sqrt{81} = 9'></span>（不可加負號！）。</p><div class='formula-box'><span class='math' data-tex='a > 0'></span> 時，<span class='math' data-tex='a'></span> 的平方根為 <span class='math' data-tex='\\pm\\sqrt{a}'></span>；<span class='math' data-tex='\\sqrt{a^2} = |a|'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 寫出 <span class='math' data-tex='\\sqrt{16} = \\pm 4'></span>（錯！根號本身沒有負號就是正值，等於 <span class='math' data-tex='4'></span>）；2. 算 <span class='math' data-tex='\\sqrt{(-5)^2}'></span> 時直接消掉寫成 <span class='math' data-tex='-5'></span>（錯！<span class='math' data-tex='\\sqrt{(-5)^2} = \\sqrt{25} = 5 = |-5|'></span>）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>「某正數的平方根」有 <span class='math' data-tex='\\pm'></span> 兩個；「<span class='math' data-tex='\\sqrt{a}'></span>」只取正的；<span class='math' data-tex='\\sqrt{a^2}=|a|'></span>。</p></div></div>"
      + "<div class='concept'><h3>觀念二：十分逼近法求平方根近似值</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>像 <span class='math' data-tex='\\sqrt{2}'></span>、<span class='math' data-tex='\\sqrt{5}'></span> 這種開不盡的數（無理數），怎麼知道它大約是多少？可以使用<b>十分逼近法</b>：先找它夾在哪兩個連續整數之間（如 <span class='math' data-tex='1^2=1 < 2 < 2^2=4'></span>，故 <span class='math' data-tex='1 < \\sqrt{2} < 2'></span>）；接著再試一位小數（<span class='math' data-tex='1.4^2=1.96'></span>，<span class='math' data-tex='1.5^2=2.25'></span>，故 <span class='math' data-tex='1.4 < \\sqrt{2} < 1.5'></span>）；繼續逼近兩位小數得 <span class='math' data-tex='\\sqrt{2} \\approx 1.414'></span>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>記住三個最常用的近似值，生活與考題都超好用：<span class='math' data-tex='\\sqrt{2} \\approx 1.414'></span>、<span class='math' data-tex='\\sqrt{3} \\approx 1.732'></span>、<span class='math' data-tex='\\sqrt{5} \\approx 2.236'></span>。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：已知 <span class='math' data-tex='\\sqrt{29}'></span> 介於哪兩個連續整數之間？</p><p><b>詳解：</b>因為 <span class='math' data-tex='5^2 = 25 < 29 < 36 = 6^2'></span>，所以 <span class='math' data-tex='5 < \\sqrt{29} < 6'></span>，介於 <span class='math' data-tex='5'></span> 與 <span class='math' data-tex='6'></span> 之間。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>計算四捨五入到小數第一位時，沒有算到 <span class='math' data-tex='1.45^2'></span> 之類的中間點就亂猜，例如 <span class='math' data-tex='\\sqrt{3}'></span> 在 <span class='math' data-tex='1.7'></span> 和 <span class='math' data-tex='1.8'></span> 之間，要檢查 <span class='math' data-tex='1.75^2 = 3.0625 > 3'></span>，才知道 <span class='math' data-tex='\\sqrt{3} < 1.75'></span>，四捨五入後為 <span class='math' data-tex='1.7'></span>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>十分逼近法：找兩邊平方夾擊；四捨五入到小數第 1 位要看與 <span class='math' data-tex='x.x5^2'></span> 的大小。</p></div></div>"
      + "<div class='concept'><h3>觀念三：平方根比大小與完全平方數</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>比較兩個正根式的大小，只要<b>同時平方</b>（正數越大，平方後也越大），例如比較 <span class='math' data-tex='\\sqrt{10}'></span> 與 <span class='math' data-tex='3'></span>，因為 <span class='math' data-tex='(\\sqrt{10})^2 = 10 > 3^2 = 9'></span>，所以 <span class='math' data-tex='\\sqrt{10} > 3'></span>。若要讓 <span class='math' data-tex='\\sqrt{N}'></span> 變成整數，<span class='math' data-tex='N'></span> 必須是<b>完全平方數</b>（做質因數分解後，每個質因數的次方都是偶數！）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>熟記 <span class='math' data-tex='11^2=121'></span> 到 <span class='math' data-tex='20^2=400'></span> 的完全平方數，遇到 <span class='math' data-tex='\\sqrt{169}'></span> 或 <span class='math' data-tex='\\sqrt{225}'></span> 就能一秒反應出 <span class='math' data-tex='13'></span> 和 <span class='math' data-tex='15'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：若 <span class='math' data-tex='a'></span> 為正整數，要使 <span class='math' data-tex='\\sqrt{24a}'></span> 為正整數，<span class='math' data-tex='a'></span> 的最小值為何？</p><p><b>詳解：</b>把 <span class='math' data-tex='24'></span> 質因數分解：<span class='math' data-tex='24 = 2^3 \\times 3^1'></span>。要湊成每個質因數次方都是偶數，至少還缺一個 <span class='math' data-tex='2'></span> 和一個 <span class='math' data-tex='3'></span>，所以 <span class='math' data-tex='a'></span> 最小為 <span class='math' data-tex='2 \\times 3 = 6'></span>（此時 <span class='math' data-tex='\\sqrt{24\\times 6}=\\sqrt{144}=12'></span>）。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>忘記負數比大小方向相反（如 <span class='math' data-tex='-\\sqrt{10} < -3'></span>）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>正數比大小可同時平方；完全平方數＝質因數次方全為偶數。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：N-8-1 二次方根的意義與近似值；N-8-2 根式與完全平方數。</p></div></div>",
    P: [
      ["49 的平方根為多少？", ["7", "-7", "±7", "2401"], 2, "正數 49 有兩個平方根，分別為 7 與 -7（即 ±7）。"],
      ["√64 的值為多少？", ["±8", "8", "-8", "32"], 1, "√64 專指 64 的正平方根，因此等於 8（不加負號）。"],
      ["下列哪一個數「沒有」平方根（在實數範圍內）？", ["0", "0.09", "-16", "121"], 2, "任何實數的平方皆大於或等於 0，故負數 -16 沒有平方根。"],
      ["計算 √((-9)²) 的值為何？", ["-9", "9", "±9", "81"], 1, "√((-9)²) = √81 = 9（即 |-9| = 9）。"],
      ["√52 的值介於哪兩個連續整數之間？", ["6 與 7", "7 與 8", "8 與 9", "25 與 27"], 1, "7² = 49 < 52 < 64 = 8²，故介於 7 與 8 之間。"],
      ["比較 5、√26、2√6 三個數的大小，由大到小排列為何？", ["√26 > 5 > 2√6", "5 > √26 > 2√6", "2√6 > √26 > 5", "√26 > 2√6 > 5"], 0, "同時平方比較：5² = 25、(√26)² = 26、(2√6)² = 24，故 √26 > 5 > 2√6。"]
    ],
    Q: [
      ["若 3x - 1 的平方根是 ±4，則 x 的值為何？", ["5", "17/3", "15", "3"], 1, "3x - 1 = (±4)² = 16，故 3x = 17，x = 17/3。"],
      ["計算 √0.04 + √(9/25) 的值為何？", ["0.8", "0.62", "1.2", "0.08"], 0, "√0.04 = 0.2，√(9/25) = 3/5 = 0.6，相加得 0.2 + 0.6 = 0.8。"],
      ["已知 √19 ≒ 4.359，若要找出小於 √19 的最大整數與大於 √19 的最小整數之和，結果為何？", ["7", "8", "9", "10"], 2, "4 < √19 < 5，故小於它的最大整數為 4，大於它的最小整數為 5，4 + 5 = 9。"],
      ["若 a 為正整數，且 √(18a) 也是正整數，則 a 的最小值為何？", ["2", "3", "6", "9"], 0, "18 = 2 × 3²，只需再乘以 2 即可成為完全平方數 36，故 a 最小為 2。"],
      ["已知 a = √15 - 3，試判斷 a 的正負與範圍為何？", ["a < 0", "0 < a < 1", "1 < a < 2", "a > 2"], 1, "3 < √15 < 4，減 3 後得 0 < √15 - 3 < 1。"],
      ["下列哪一個數最接近 6？", ["√35", "√38", "√30", "√40"], 0, "6² = 36，35 距離 36 只差 1，故 √35 最接近 6。"],
      ["若 √(2x + 3) = 5，則 x 的值為何？", ["1", "11", "14", "22"], 1, "兩邊平方得 2x + 3 = 25，2x = 22，x = 11。"],
      ["一個正方形的面積為 144 平方公分，若將其邊長增加 3 公分，則新正方形面積為多少平方公分？", ["147", "169", "225", "196"], 2, "原邊長為 √144 = 12 公分，增加 3 公分變 15 公分，新面積為 15² = 225 平方公分。"]
    ]
  },
  {
    t: "根式的運算與分母有理化",
    code: "N-8-1、N-8-2",
    lec: "<div class='concept'><h3>觀念一：最簡根式與根式的乘除法</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當 <span class='math' data-tex='a \\ge 0, b \\ge 0'></span> 時，根式乘除可直接合併或拆開：<span class='math' data-tex='\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}'></span>、<span class='math' data-tex='\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}'></span>（<span class='math' data-tex='b > 0'></span>）。計算結果必須化簡為<b>最簡根式</b>，條件有三：1. 根號內沒有「完全平方數因數」（例如 <span class='math' data-tex='\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}'></span>）；2. 根號內沒有分數或小數；3. 分母沒有根號。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>把 <span class='math' data-tex='\\sqrt{50}'></span> 化簡，就像把散落的銅板湊成大鈔：<span class='math' data-tex='50 = 25 \\times 2'></span>，<span class='math' data-tex='25'></span> 開根號變成 <span class='math' data-tex='5'></span> 走出門外，留下 <span class='math' data-tex='\\sqrt{2}'></span>，答案就是 <span class='math' data-tex='5\\sqrt{2}'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：化簡 <span class='math' data-tex='\\sqrt{18} \\times \\sqrt{6}'></span>。</p><p><b>詳解：</b>先化簡或先相乘再拆：<span class='math' data-tex='\\sqrt{18 \\times 6} = \\sqrt{(9\\times 2)\\times(2\\times 3)} = \\sqrt{9 \\times 4 \\times 3} = 3 \\times 2 \\times \\sqrt{3} = 6\\sqrt{3}'></span>。</p><div class='formula-box'><span class='math' data-tex='\\sqrt{a^2 b} = a\\sqrt{b}'></span>（<span class='math' data-tex='a \\ge 0, b \\ge 0'></span>）</div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>忘記「化簡到底」，寫出 <span class='math' data-tex='\\sqrt{108}'></span> 當最終答案；或者做根式乘法時忘了將根號外的整數與根號內的數分開相乘。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>乘除可進出合併；最簡根式三不：內無平方因數、內無分數、分母無根號。</p></div></div>"
      + "<div class='concept'><h3>觀念二：分母有理化</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把分母的根號消去，稱為<b>分母有理化</b>：1. <b>單項分母</b>（如 <span class='math' data-tex='\\frac{6}{\\sqrt{3}}'></span>）：分子分母同乘 <span class='math' data-tex='\\sqrt{3}'></span>，得 <span class='math' data-tex='\\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}'></span>；2. <b>雙項加減分母</b>（如 <span class='math' data-tex='\\frac{2}{\\sqrt{5}-\\sqrt{3}}'></span>）：利用<b>平方差公式</b>，分子分母同乘分母的「共軛根式」<span class='math' data-tex='(\\sqrt{5}+\\sqrt{3})'></span>，分母變成 <span class='math' data-tex='5-3=2'></span>，與分子約分後得 <span class='math' data-tex='\\sqrt{5}+\\sqrt{3}'></span>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>分母有 <span class='math' data-tex='\\sqrt{2}'></span> 就像分數裡有小數一樣不方便計算近似值，有理化之後分母變整數，估算大小超容易！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：有理化 <span class='math' data-tex='\\frac{4}{\\sqrt{7}+\\sqrt{3}}'></span>。</p><p><b>詳解：</b>分子分母同乘 <span class='math' data-tex='(\\sqrt{7}-\\sqrt{3})'></span>：<span class='math' data-tex='\\frac{4(\\sqrt{7}-\\sqrt{3})}{(\\sqrt{7})^2 - (\\sqrt{3})^2} = \\frac{4(\\sqrt{7}-\\sqrt{3})}{7-3} = \\sqrt{7}-\\sqrt{3}'></span>。</p><div class='formula-box'><span class='math' data-tex='\\frac{1}{\\sqrt{a}+\\sqrt{b}} = \\frac{\\sqrt{a}-\\sqrt{b}}{a-b}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>做 <span class='math' data-tex='\\frac{1}{\\sqrt{5}-2}'></span> 時，分子分母只乘 <span class='math' data-tex='\\sqrt{5}'></span>（結果分母變成 <span class='math' data-tex='5-2\\sqrt{5}'></span> 還是有根號！），必須乘上 <span class='math' data-tex='(\\sqrt{5}+2)'></span> 才能把根號消掉。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>單項乘自己；兩項加減乘「相反符號」湊平方差。</p></div></div>"
      + "<div class='concept'><h3>觀念三：根式的加減（同類方根合併）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>根式相加減<b>絕對不能直接把根號裡面的數字相加</b>（<span class='math' data-tex='\\sqrt{2}+\\sqrt{3} \\ne \\sqrt{5}'></span>）！必須先將每個根式化為<b>最簡根式</b>，只有根號內數字完全相同的<b>同類方根</b>才能把前面的係數相加減（例如 <span class='math' data-tex='3\\sqrt{2} + 5\\sqrt{2} = 8\\sqrt{2}'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>就像多項式同類項合併：<span class='math' data-tex='\\sqrt{12} + \\sqrt{27}'></span> 看起來不同，化簡後變成 <span class='math' data-tex='2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}'></span>，馬上就能合併！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：化簡 <span class='math' data-tex='\\sqrt{48} - \\sqrt{12} + \\sqrt{\\frac{1}{3}}'></span>。</p><p><b>詳解：</b>逐一化簡：<span class='math' data-tex='\\sqrt{48}=4\\sqrt{3}'></span>、<span class='math' data-tex='\\sqrt{12}=2\\sqrt{3}'></span>、<span class='math' data-tex='\\sqrt{\\frac{1}{3}}=\\frac{\\sqrt{3}}{3}'></span>。合併得 <span class='math' data-tex='(4 - 2 + \\frac{1}{3})\\sqrt{3} = \\frac{7}{3}\\sqrt{3}'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>直接寫出 <span class='math' data-tex='\\sqrt{9+16} = \\sqrt{9} + \\sqrt{16} = 3+4 = 7'></span>（錯！<span class='math' data-tex='\\sqrt{9+16} = \\sqrt{25} = 5'></span>！）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>根式加減先化簡，同類方根才能合；<span class='math' data-tex='\\sqrt{a}+\\sqrt{b} \\ne \\sqrt{a+b}'></span>。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：N-8-1、N-8-2 二次方根的四則運算、最簡根式與分母有理化。</p></div></div>",
    P: [
      ["下列哪一個根式已經是「最簡根式」？", ["√18", "√(3/4)", "3/√2", "2√15"], 3, "15 = 3 × 5 沒有平方因數，且無分數與分母根號，故 2√15 為最簡根式。"],
      ["化簡 √75 的結果為何？", ["3√5", "5√3", "15√5", "25√3"], 1, "√75 = √(25 × 3) = 5√3。"],
      ["計算 √24 ÷ √3 的結果為何？", ["2√2", "4√2", "8", "3√2"], 0, "√24 ÷ √3 = √(24÷3) = √8 = 2√2。"],
      ["將 10 / √5 分母有理化後為何？", ["5√5", "2√5", "√5 / 2", "10√5"], 1, "分子分母同乘 √5：(10√5) / 5 = 2√5。"],
      ["計算 √20 + √45 的結果為何？", ["√65", "5√5", "6√5", "13√5"], 1, "√20 = 2√5，√45 = 3√5，相加為 5√5。"],
      ["下列哪一個算式是「正確」的？", ["√2 + √3 = √5", "√12 - √3 = √9 = 3", "√2 × √8 = 4", "√(9 + 16) = 3 + 4"], 2, "√2 × √8 = √16 = 4 正確；加減不可直接把根號內數字相加減。"]
    ],
    Q: [
      ["計算 (2√3 + √2)(2√3 - √2) 的值為何？", ["10", "14", "4", "2√6"], 0, "套用平方差公式：(2√3)² - (√2)² = 12 - 2 = 10。"],
      ["將 6 / (√5 - √2) 分母有理化後為何？", ["2(√5 + √2)", "3(√5 + √2)", "√5 + √2", "2(√5 - √2)"], 0, "分子分母同乘 (√5 + √2)，分母變 5 - 2 = 3，約分得 2(√5 + √2)。"],
      ["計算 √50 - √18 + √8 的結果為何？", ["4√2", "2√2", "3√2", "6√2"], 0, "5√2 - 3√2 + 2√2 = 4√2。"],
      ["展開 (√5 - √3)² 的結果為何？", ["2", "8 - 2√15", "8 + 2√15", "2 - 2√15"], 1, "套用差平方公式：(√5)² - 2(√5)(√3) + (√3)² = 5 - 2√15 + 3 = 8 - 2√15。"],
      ["已知 x = 1 / (√3 + √2)，y = 1 / (√3 - √2)，則 x + y 的值為何？", ["2√3", "2√2", "0", "2"], 0, "有理化得 x = √3 - √2，y = √3 + √2，故 x + y = 2√3。"],
      ["化簡 √(12/25) + √(27/4) 的結果為何？", ["(19/10)√3", "(7/10)√3", "(5/7)√3", "2√3"], 0, "√(12/25) = (2/5)√3，√(27/4) = (3/2)√3，相加得 (4/10 + 15/10)√3 = (19/10)√3。"],
      ["計算 (3√6 × 2√2) ÷ √3 的結果為何？", ["12", "6√2", "12√2", "6"], 0, "6√12 ÷ √3 = 6√4 = 6 × 2 = 12。"],
      ["某長方形的長為 (√7 + 2) 公分，寬為 (√7 - 2) 公分，則此長方形的面積與周長分別為何？", ["面積 3 平方公分、周長 4√7 公分", "面積 5 平方公分、周長 2√7 公分", "面積 3 平方公分、周長 2√7 公分", "面積 11 平方公分、周長 4√7 公分"], 0, "面積 = (√7)² - 2² = 7 - 4 = 3；周長 = 2[(√7 + 2) + (√7 - 2)] = 2(2√7) = 4√7。"]
    ]
  },
  {
    t: "畢氏定理與直角坐標距離",
    code: "S-8-6",
    lec: "<div class='concept'><h3>觀念一：畢氏定理（商高定理）與常見直角三角形邊長比</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>在任何一個<b>直角三角形</b>中，兩股長的平方和等於斜邊長的平方：若兩股為 <span class='math' data-tex='a, b'></span>，斜邊（直角對面最長的邊）為 <span class='math' data-tex='c'></span>，則 <b><span class='math' data-tex='a^2 + b^2 = c^2'></span></b>，這稱為<b>畢氏定理</b>（商高定理）。國中必背四組整數畢氏數：<span class='math' data-tex='3:4:5'></span>、<span class='math' data-tex='5:12:13'></span>、<span class='math' data-tex='7:24:25'></span>、<span class='math' data-tex='8:15:17'></span>（以及它們的整數倍，如 <span class='math' data-tex='6:8:10'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>把一根 <span class='math' data-tex='5'></span> 公尺長的梯子斜靠在垂直牆壁上，梯腳離牆 <span class='math' data-tex='3'></span> 公尺，梯頂高度立刻知道是 <span class='math' data-tex='4'></span> 公尺（<span class='math' data-tex='3^2 + 4^2 = 5^2'></span>）！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一直角三角形的兩邊長分別為 <span class='math' data-tex='6'></span> 與 <span class='math' data-tex='10'></span>，請問第三邊長可能是多少？</p><p><b>詳解：</b>題目沒說 <span class='math' data-tex='10'></span> 是不是斜邊！狀況一：若 <span class='math' data-tex='10'></span> 為斜邊，第三邊為股 <span class='math' data-tex='\\sqrt{10^2 - 6^2} = \\sqrt{64} = 8'></span>；狀況二：若 <span class='math' data-tex='6'></span> 和 <span class='math' data-tex='10'></span> 都是股，第三邊為斜邊 <span class='math' data-tex='\\sqrt{6^2 + 10^2} = \\sqrt{136} = 2\\sqrt{34}'></span>。兩解都可能！</p><div class='formula-box'><span class='math' data-tex='a^2 + b^2 = c^2'></span>（<span class='math' data-tex='c'></span> 為斜邊）</div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>沒看清題目給的兩邊是「兩股」還是「一股一斜邊」，看到 <span class='math' data-tex='3'></span> 和 <span class='math' data-tex='5'></span> 就反射填 <span class='math' data-tex='4'></span>，或直接把兩邊平方相加！一定要先確認哪一條是最長的斜邊。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>直角三角形：<span class='math' data-tex='\\text{股}^2+\\text{股}^2=\\text{斜邊}^2'></span>；必背：(3,4,5)、(5,12,13)、(7,24,25)、(8,15,17)。</p></div></div>"
      + "<div class='concept'><h3>觀念二：直角三角形斜邊上的高</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>利用「同一個三角形用兩種方式算面積會相等」，可以秒殺直角三角形<b>斜邊上的高 <span class='math' data-tex='h'></span></b>：<span class='math' data-tex='\\text{面積} = \\frac{1}{2} \\times a \\times b = \\frac{1}{2} \\times c \\times h'></span>，因此 <b><span class='math' data-tex='h = \\frac{a \\times b}{c}'></span></b>（兩股乘積 ÷ 斜邊）！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>在 <span class='math' data-tex='6, 8, 10'></span> 的直角三角形中，斜邊上的高 <span class='math' data-tex='h = \\frac{6 \\times 8}{10} = 4.8'></span>，不用畫輔助線就能三秒算出！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：直角三角形兩股長為 <span class='math' data-tex='5'></span> 與 <span class='math' data-tex='12'></span>，求斜邊上的高。</p><p><b>詳解：</b>先求斜邊 <span class='math' data-tex='\\sqrt{5^2+12^2} = 13'></span>，再利用面積相等：<span class='math' data-tex='h = \\frac{5 \\times 12}{13} = \\frac{60}{13}'></span>。</p><div class='formula-box'><span class='math' data-tex='h = \\frac{\\text{兩股乘積}}{\\text{斜邊}}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算面積時忘記兩邊都要乘 <span class='math' data-tex='\\frac{1}{2}'></span> 或一邊漏掉除以 <span class='math' data-tex='2'></span>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>斜邊上的高 ＝ 兩股相乘 ÷ 斜邊。</p></div></div>"
      + "<div class='concept'><h3>觀念三：直角坐標平面上兩點的距離公式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>在坐標平面上求 <span class='math' data-tex='A(x_1, y_1)'></span> 與 <span class='math' data-tex='B(x_2, y_2)'></span> 兩點的距離 <span class='math' data-tex='\\overline{AB}'></span>，只要把它想成直角三角形的斜邊：水平距離（<span class='math' data-tex='|x_1-x_2|'></span>）和垂直距離（<span class='math' data-tex='|y_1-y_2|'></span>）就是兩股！因此距離公式為：<b><span class='math' data-tex='\\overline{AB} = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}'></span></b>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>無人機從點 <span class='math' data-tex='(1, 2)'></span> 直線飛到點 <span class='math' data-tex='(4, 6)'></span>，往東飛了 <span class='math' data-tex='4-1=3'></span> 格，往北飛了 <span class='math' data-tex='6-2=4'></span> 格，直線距離就是 <span class='math' data-tex='\\sqrt{3^2+4^2} = 5'></span> 單位！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：求坐標平面上 <span class='math' data-tex='A(-2, 3)'></span> 與 <span class='math' data-tex='B(4, -5)'></span> 兩點的距離。</p><p><b>詳解：</b><span class='math' data-tex='x'></span> 差 <span class='math' data-tex='= 4 - (-2) = 6'></span>，<span class='math' data-tex='y'></span> 差 <span class='math' data-tex='= -5 - 3 = -8'></span>。距離 <span class='math' data-tex='= \\sqrt{6^2 + (-8)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10'></span>。</p><div class='formula-box'><span class='math' data-tex='\\overline{AB} = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>坐標相減時把負號減錯（如 <span class='math' data-tex='4 - (-2)'></span> 誤算成 <span class='math' data-tex='2'></span>），或忘記把平方和再開根號。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>兩點距離＝根號(x 差平方＋y 差平方)；點到原點距離＝<span class='math' data-tex='\\sqrt{x^2+y^2}'></span>。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：S-8-6 畢氏定理的意義、應用與坐標平面兩點距離公式。</p></div></div>",
    P: [
      ["一直角三角形的兩股長分別為 8 公分與 15 公分，則斜邊長為多少公分？", ["17 公分", "23 公分", "13 公分", "√161 公分"], 0, "斜邊 = √(8² + 15²) = √(64 + 225) = √289 = 17 公分。"],
      ["已知直角三角形的斜邊長為 25，其中一股為 7，則另一股長為何？", ["18", "24", "20", "15"], 1, "另一股 = √(25² - 7²) = √(625 - 49) = √576 = 24。"],
      ["直角三角形兩股為 6 與 8，求斜邊上的高為多少？", ["4.8", "5", "2.4", "10"], 0, "斜邊為 10，斜邊上的高 = (6 × 8) ÷ 10 = 4.8。"],
      ["坐標平面上，點 P(-3, 4) 到原點 (0, 0) 的距離為何？", ["7", "5", "1", "√7"], 1, "距離 = √((-3)² + 4²) = √25 = 5。"],
      ["坐標平面上 A(1, -2) 與 B(6, 10) 兩點之間的距離為何？", ["11", "12", "13", "15"], 2, "x 差 = 5，y 差 = 12，距離 = √(5² + 12²) = 13。"],
      ["下列哪一組數「無法」構成一個直角三角形的三邊長？", ["3, 4, 5", "5, 12, 13", "6, 8, 10", "4, 5, 6"], 3, "4² + 5² = 16 + 25 = 41 ≠ 6²(36)，故 4, 5, 6 無法構成直角三角形。"]
    ],
    Q: [
      ["一根長 13 公尺的竹竿斜靠在垂直牆面上，竿底距離牆角 5 公尺。若竿頂下滑 2 公尺，竿底會向外滑動多少公尺？", ["2 公尺", "√69 - 5 公尺", "3 公尺", "4 公尺"], 1, "原本竿頂高度為 √(13² - 5²) = 12 公尺；下滑 2 公尺變 10 公尺，此時竿底距牆為 √(13² - 10²) = √69 公尺，故向外滑動 (√69 - 5) 公尺。"],
      ["一個等腰三角形的腰長為 10，底邊長為 12，則此等腰三角形的面積為多少？", ["48", "60", "96", "30"], 0, "作底邊上的高平分底邊成 6 與 6，高 = √(10² - 6²) = 8，面積 = 12 × 8 ÷ 2 = 48。"],
      ["已知一直角三角形的兩邊長為 3 與 4，則第三邊長可能是多少？", ["只有 5", "只有 √7", "5 或 √7", "3 或 4"], 2, "若 3、4 為兩股則斜邊為 5；若 4 為斜邊則另一股為 √(4² - 3²) = √7。"],
      ["坐標平面上有一點 A(2, -1)，下列哪一點與 A 的距離為 5？", ["(5, 3)", "(6, 1)", "(7, 4)", "(4, 3)"], 0, "檢驗 (5, 3)：√((5-2)² + (3-(-1))²) = √(3² + 4²) = 5；其餘各點距離分別為 √20、√50、√20。"],
      ["邊長為 10 公分的正方形，其對角線長度為多少公分？", ["10", "10√2", "20", "5√2"], 1, "對角線 = √(10² + 10²) = √200 = 10√2 公分。"],
      ["正三角形的邊長為 6 公分，則此正三角形的高與面積分別為何？", ["高 3√3 公分，面積 9√3 平方公分", "高 3 公分，面積 9 平方公分", "高 6√3 公分，面積 18√3 平方公分", "高 3√2 公分，面積 9√2 平方公分"], 0, "高將底邊平分為 3，高 = √(6² - 3²) = √27 = 3√3，面積 = 6 × 3√3 ÷ 2 = 9√3。"],
      ["若一個長方體盒子的長、寬、高分別為 3、4、12 公分，則盒子內部兩最遠頂點的直線距離（空間對角線）為何？", ["13 公分", "15 公分", "19 公分", "5 公分"], 0, "底面矩形對角線 = √(3² + 4²) = 5，再與高 12 構成直角三角形，空間對角線 = √(5² + 12²) = 13 公分。"],
      ["利用畢氏定理檢驗，若三角形三邊長為 1、√3、2，則此三角形為何種三角形？", ["銳角三角形", "直角三角形", "鈍角三角形", "無法構成三角形"], 1, "1² + (√3)² = 1 + 3 = 4 = 2²，滿足畢氏定理，故為直角三角形。"]
    ]
  },
  {
    t: "因式分解：提公因式與乘法公式法",
    code: "A-8-4、A-8-5",
    lec: "<div class='concept'><h3>觀念一：因式與倍式、提公因式法</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把一個多項式寫成幾個多項式乘積的過程（和整數質因數分解很像），稱為<b>因式分解</b>。最基本的第一招是<b>提公因式法</b>：找出每一項共同擁有的數字最大公因數與最低次方的共同文字符號（公因式），提到括號外面！有時需要先<b>分組</b>再提公因式（如 <span class='math' data-tex='ax+ay+bx+by = a(x+y)+b(x+y) = (x+y)(a+b)'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>算 <span class='math' data-tex='37 \\times 18 + 37 \\times 82'></span> 時，把共同的「公因數 <span class='math' data-tex='37'></span>」提出來變成 <span class='math' data-tex='37 \\times (18+82) = 3700'></span>，這就是提公因式！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：因式分解 <span class='math' data-tex='6x^2y - 9xy^2'></span>。</p><p><b>詳解：</b>數字 <span class='math' data-tex='6'></span> 與 <span class='math' data-tex='9'></span> 的最大公因數是 <span class='math' data-tex='3'></span>，共同字母最低次是 <span class='math' data-tex='xy'></span>，故公因式為 <span class='math' data-tex='3xy'></span>。提出後得 <span class='math' data-tex='3xy(2x - 3y)'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把整項都提出來後忘記留 <span class='math' data-tex='1'></span>！例如 <span class='math' data-tex='3x^2 + 3x = 3x(x + 1)'></span>，常有人漏寫 <span class='math' data-tex='+ 1'></span> 而寫成 <span class='math' data-tex='3x(x)'></span>！記得隨時乘回去驗算。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>先看有沒有公因式可提；整項提光要留 <span class='math' data-tex='1'></span>；四項多採「分組提公因式」。</p></div></div>"
      + "<div class='concept'><h3>觀念二：變號技巧與分組提公因式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>有時括號裡長得很像但順序相反（例如 <span class='math' data-tex='(x-y)'></span> 與 <span class='math' data-tex='(y-x)'></span>），只要多提出一個負號：<span class='math' data-tex='(y-x) = -(x-y)'></span>，就能讓公因式現身！另外，平方時互為相反數直接相等：<span class='math' data-tex='(y-x)^2 = (x-y)^2'></span>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>看到 <span class='math' data-tex='a(x-2) + b(2-x)'></span>，把 <span class='math' data-tex='(2-x)'></span> 變號成 <span class='math' data-tex='-(x-2)'></span>，立刻變成 <span class='math' data-tex='a(x-2) - b(x-2) = (x-2)(a-b)'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：因式分解 <span class='math' data-tex='x(x-3) + 5(3-x)'></span>。</p><p><b>詳解：</b>將 <span class='math' data-tex='(3-x)'></span> 改寫為 <span class='math' data-tex='-(x-3)'></span>，原式 <span class='math' data-tex='= x(x-3) - 5(x-3) = (x-3)(x-5)'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='(3-x)'></span> 變號卻忘記前面原本的加號要跟著變減號。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='(b-a) = -(a-b)'></span>；<span class='math' data-tex='(b-a)^2 = (a-b)^2'></span>。</p></div></div>"
      + "<div class='concept'><h3>觀念三：利用乘法公式作因式分解</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把前面學的三個乘法公式「倒過來寫」就是超強的因式分解工具：1. <b>平方差</b>：<span class='math' data-tex='a^2 - b^2 = (a+b)(a-b)'></span>；2. <b>和平方</b>：<span class='math' data-tex='a^2 + 2ab + b^2 = (a+b)^2'></span>；3. <b>差平方</b>：<span class='math' data-tex='a^2 - 2ab + b^2 = (a-b)^2'></span>。注意順序：<b>「先提公因式，再套公式」</b>，而且要分解到「不能再分」為止！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>分解 <span class='math' data-tex='2x^2 - 18'></span> 時，先提公因式 <span class='math' data-tex='2'></span> 得 <span class='math' data-tex='2(x^2 - 9)'></span>，再套平方差公式得 <span class='math' data-tex='2(x+3)(x-3)'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：因式分解 <span class='math' data-tex='16x^4 - 1'></span>。</p><p><b>詳解：</b>第一次平方差：<span class='math' data-tex='(4x^2 + 1)(4x^2 - 1)'></span>。發現後面的 <span class='math' data-tex='4x^2 - 1'></span> 還可以再用一次平方差！最後完整答案為 <span class='math' data-tex='(4x^2 + 1)(2x + 1)(2x - 1)'></span>。</p><div class='formula-box'>分解順序：提公因式 → 套乘法公式 → 檢查是否還能再分</div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>做到 <span class='math' data-tex='(4x^2+1)(4x^2-1)'></span> 就停下來了，沒發現 <span class='math' data-tex='4x^2-1'></span> 還能繼續分解！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>先提公因式，再看平方差／完全平方式，分解徹底不半途而廢。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：A-8-4 因式分解的意義；A-8-5 提公因式法與乘法公式因式分解。</p></div></div>",
    P: [
      ["因式分解 8x² - 12x 的結果為何？", ["4x(2x - 3)", "4(2x² - 3x)", "x(8x - 12)", "4x(2x + 3)"], 0, "提出最大公因式 4x，得 4x(2x - 3)。"],
      ["因式分解 5x² + 5x 的結果為何？", ["5x(x)", "5x(x + 1)", "5(x² + 1)", "x(5x + 1)"], 1, "提出公因式 5x 後，原項 5x 除以 5x 需留 1，故為 5x(x + 1)。"],
      ["因式分解 x(x - 4) + 3(4 - x) 的結果為何？", ["(x - 4)(x + 3)", "(x - 4)(x - 3)", "(4 - x)(x - 3)", "(x - 4)(3 - x)"], 1, "將 (4 - x) 變號為 -(x - 4)，提出公因式 (x - 4) 得 (x - 4)(x - 3)。"],
      ["因式分解 25x² - 49 的結果為何？", ["(5x - 7)²", "(5x + 7)(5x - 7)", "(25x + 7)(25x - 7)", "(5x + 49)(5x - 49)"], 1, "套用平方差公式：(5x)² - 7² = (5x + 7)(5x - 7)。"],
      ["因式分解 9x² + 24x + 16 的結果為何？", ["(3x + 4)²", "(3x - 4)²", "(9x + 4)²", "(3x + 8)²"], 0, "9x² = (3x)²，16 = 4²，中間項 2(3x)(4) = 24x，故為 (3x + 4)²。"],
      ["因式分解 3x² - 27 的完整結果為何？", ["3(x² - 9)", "(3x + 9)(x - 3)", "3(x + 3)(x - 3)", "3(x - 3)²"], 2, "先提公因式 3 得 3(x² - 9)，再用平方差分解為 3(x + 3)(x - 3)。"]
    ],
    Q: [
      ["下列哪一個式子「是」多項式 x² - 4 的因式？", ["x + 4", "x - 2", "x² + 2", "2x - 1"], 1, "x² - 4 = (x + 2)(x - 2)，故 x - 2 為其因式。"],
      ["因式分解 ax - ay - bx + by 的結果為何？", ["(x - y)(a - b)", "(x + y)(a - b)", "(x - y)(a + b)", "(a + b)(x + y)"], 0, "分組提公因式：a(x - y) - b(x - y) = (x - y)(a - b)。"],
      ["因式分解 (2x + 1)² - (x - 3)² 的結果為何？", ["(3x - 2)(x + 4)", "(3x + 4)(x - 2)", "(x - 2)(x + 4)", "(3x - 2)(x - 2)"], 0, "視作 A² - B² = [(2x+1)+(x-3)][(2x+1)-(x-3)] = (3x - 2)(x + 4)。"],
      ["若 4x² + kx + 25 可因式分解成完全平方式，則 k 的可能值為何？", ["只有 20", "只有 10", "±20", "±10"], 2, "(2x ± 5)² = 4x² ± 20x + 25，故 k 可為 20 或 -20（即 ±20）。"],
      ["因式分解 x⁴ - 16 的完整結果為何？", ["(x² + 4)(x² - 4)", "(x² + 4)(x + 2)(x - 2)", "(x + 2)²(x - 2)²", "(x - 2)⁴"], 1, "x⁴ - 16 = (x² + 4)(x² - 4) = (x² + 4)(x + 2)(x - 2)。"],
      ["因式分解 (x - 5)² - 2(5 - x) 的結果為何？", ["(x - 5)(x - 3)", "(x - 5)(x - 7)", "(x - 5)(x + 2)", "(x - 5)(5 - x)"], 0, "將 -2(5 - x) 改寫為 +2(x - 5)，提公因式 (x - 5) 得 (x - 5)(x - 5 + 2) = (x - 5)(x - 3)。"],
      ["已知 x - y = 5，xy = 6，則 x²y - xy² 的值為何？", ["11", "30", "1", "25"], 1, "x²y - xy² = xy(x - y) = 6 × 5 = 30。"],
      ["因式分解 12x³y - 3xy³ 的完整結果為何？", ["3xy(4x² - y²)", "3xy(2x + y)(2x - y)", "xy(12x² - 3y²)", "3(2x + y)(2x - y)"], 1, "先提公因式 3xy 得 3xy(4x² - y²)，再用平方差分解為 3xy(2x + y)(2x - y)。"]
    ]
  },
  {
    t: "因式分解：十字交乘法",
    code: "A-8-5",
    lec: "<div class='concept'><h3>觀念一：x² + bx + c 型的十字交乘法</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>對於 <span class='math' data-tex='x^2 + bx + c'></span> 型二次三項式，如果剛好能分解成 <span class='math' data-tex='(x+p)(x+q)'></span>，展開會等於 <span class='math' data-tex='x^2 + (p+q)x + pq'></span>。所以訣竅就是找兩個整數 <span class='math' data-tex='p'></span> 和 <span class='math' data-tex='q'></span>，使得<b>「兩數相乘等於常數項 <span class='math' data-tex='c'></span>，兩數相加等於一次項係數 <span class='math' data-tex='b'></span>」</b>！正負號口訣：常數項為正時，兩數<b>同號</b>（跟一次項同正負）；常數項為負時，兩數<b>異號</b>（一正一負，數字大的跟一次項同號）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>分解 <span class='math' data-tex='x^2 - 5x + 6'></span>：想哪兩個數乘起來是 <span class='math' data-tex='+6'></span>、加起來是 <span class='math' data-tex='-5'></span>？同負的 <span class='math' data-tex='-2'></span> 和 <span class='math' data-tex='-3'></span>！立刻寫出 <span class='math' data-tex='(x-2)(x-3)'></span>。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：因式分解 <span class='math' data-tex='x^2 + 2x - 15'></span>。</p><p><b>詳解：</b>常數項 <span class='math' data-tex='-15'></span> 為負（一正一負），相加要等於 <span class='math' data-tex='+2'></span>，試分解 <span class='math' data-tex='15 = 5 \\times 3'></span>，大數取正得 <span class='math' data-tex='+5'></span> 與 <span class='math' data-tex='-3'></span>（<span class='math' data-tex='5+(-3)=2'></span>）。故答案為 <span class='math' data-tex='(x+5)(x-3)'></span>。</p><div class='formula-box'><span class='math' data-tex='x^2 + (p+q)x + pq = (x+p)(x+q)'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='x^2 - 5x - 6'></span> 和 <span class='math' data-tex='x^2 - 5x + 6'></span> 搞混！前者常數項是負的，必須用 <span class='math' data-tex='(x-6)(x+1)'></span>（<span class='math' data-tex='-6+1=-5'></span>）；後者常數項是正的，才是 <span class='math' data-tex='(x-2)(x-3)'></span>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>尾正＝同號；尾負＝異號（大數跟中間項同號）；交叉相乘驗中間。</p></div></div>"
      + "<div class='concept'><h3>觀念二：ax² + bx + c 型（首項係數不為 1）的十字交乘法</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當 <span class='math' data-tex='x^2'></span> 前面有係數 <span class='math' data-tex='a'></span>（如 <span class='math' data-tex='2x^2 + 7x + 3'></span>），必須同時把頭（<span class='math' data-tex='2x^2'></span> 拆成 <span class='math' data-tex='2x'></span> 與 <span class='math' data-tex='x'></span>）和尾（<span class='math' data-tex='3'></span> 拆成 <span class='math' data-tex='1'></span> 與 <span class='math' data-tex='3'></span>）上下排列，<b>交叉相乘後相加</b>必須等於中間項 <span class='math' data-tex='+7x'></span>；驗算正確後，<b>「橫著寫出兩個括號」</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>就像配對鎖匙一樣：交叉相乘只是用來「驗算中間項」對不對，真正寫答案時千萬要「橫著讀」括號裡的兩組數！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：因式分解 <span class='math' data-tex='6x^2 - 11x - 10'></span>。</p><p><b>詳解：</b>把 <span class='math' data-tex='6x^2'></span> 拆成 <span class='math' data-tex='2x'></span> 與 <span class='math' data-tex='3x'></span>，<span class='math' data-tex='-10'></span> 拆成 <span class='math' data-tex='-5'></span> 與 <span class='math' data-tex='+2'></span>：交叉相乘得 <span class='math' data-tex='(2x)(+2) + (3x)(-5) = 4x - 15x = -11x'></span>（符合中間項！）。橫著寫出：<span class='math' data-tex='(2x - 5)(3x + 2)'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 交叉相乘驗對了，寫答案時卻也「交叉著寫」括號（錯！要橫著寫）；2. 遇到負首項（如 <span class='math' data-tex='-x^2 + 5x - 6'></span>）直接硬拆容易錯，建議<b>先把負號「<span class='math' data-tex='-'></span>」提出來</b>變成 <span class='math' data-tex='-(x^2 - 5x + 6)'></span> 再分解！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>頭拆左、尾拆右；交叉相乘驗中間；橫著寫括號；負首項先提負號。</p></div></div>"
      + "<div class='concept'><h3>觀念三：綜合應用——先提公因式或換元法</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>遇到看似複雜的四次式或含有大括號的式子（如 <span class='math' data-tex='(x+1)^2 - 5(x+1) + 6'></span>），可以先把重複出現的 <span class='math' data-tex='(x+1)'></span> 當成一個大文字 <span class='math' data-tex='A'></span>（<b>換元法</b>），分解成 <span class='math' data-tex='(A-2)(A-3)'></span> 後，再把 <span class='math' data-tex='A = x+1'></span> 代回化簡成 <span class='math' data-tex='(x-1)(x-2)'></span>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>把複雜的括號打包成一個「代號箱子 <span class='math' data-tex='A'></span>」，處理完再拆箱子，能大幅降低計算失誤率。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：因式分解 <span class='math' data-tex='2x^2 - 14x + 24'></span>。</p><p><b>詳解：</b>先提公因式 <span class='math' data-tex='2'></span>：<span class='math' data-tex='2(x^2 - 7x + 12)'></span>，再十字交乘得 <span class='math' data-tex='2(x - 3)(x - 4)'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>忘了先提公因式 <span class='math' data-tex='2'></span>，直接分解成 <span class='math' data-tex='(2x-6)(x-4)'></span>，結果括號裡還有公因數 <span class='math' data-tex='2'></span> 沒提出來。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>永遠先提公因式；重複括號用換元法（代號 A）。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：A-8-5 十字交乘法與綜合因式分解。</p></div></div>",
    P: [
      ["因式分解 x² + 7x + 12 的結果為何？", ["(x + 3)(x + 4)", "(x + 2)(x + 6)", "(x - 3)(x - 4)", "(x + 1)(x + 12)"], 0, "3 × 4 = 12 且 3 + 4 = 7，故為 (x + 3)(x + 4)。"],
      ["因式分解 x² - 5x - 6 的結果為何？", ["(x - 2)(x - 3)", "(x - 6)(x + 1)", "(x + 6)(x - 1)", "(x - 5)(x - 1)"], 1, "-6 × 1 = -6 且 -6 + 1 = -5，故為 (x - 6)(x + 1)。"],
      ["因式分解 2x² + 5x + 3 的結果為何？", ["(2x + 1)(x + 3)", "(2x + 3)(x + 1)", "(2x - 3)(x - 1)", "(x + 3)(x + 2)"], 1, "交叉相乘：2x·1 + x·3 = 5x，橫著寫為 (2x + 3)(x + 1)。"],
      ["因式分解 3x² - 10x + 8 的結果為何？", ["(3x - 4)(x - 2)", "(3x - 2)(x - 4)", "(3x + 4)(x - 2)", "(3x - 8)(x - 1)"], 0, "交叉相乘：3x(-2) + x(-4) = -10x，故為 (3x - 4)(x - 2)。"],
      ["因式分解 -x² + 4x + 5 的結果為何？", ["-(x - 5)(x + 1)", "-(x + 5)(x - 1)", "(x - 5)(x + 1)", "-(x - 5)(x - 1)"], 0, "先提負號：-(x² - 4x - 5) = -(x - 5)(x + 1)。"],
      ["因式分解 3x² + 15x + 18 的完整結果為何？", ["(3x + 6)(x + 3)", "3(x + 2)(x + 3)", "3(x + 1)(x + 6)", "(x + 2)(3x + 9)"], 1, "先提公因式 3 得 3(x² + 5x + 6) = 3(x + 2)(x + 3)。"]
    ],
    Q: [
      ["若 x² + ax - 18 可因式分解為 (x + 9)(x - b)，則 a + b 的值為何？", ["7", "9", "5", "11"], 1, "由常數項 9(-b) = -18 得 b = 2；展開 (x + 9)(x - 2) = x² + 7x - 18，故 a = 7，a + b = 9。"],
      ["因式分解 6x² + x - 12 的結果為何？", ["(2x + 3)(3x - 4)", "(2x - 3)(3x + 4)", "(6x - 4)(x + 3)", "(2x + 4)(3x - 3)"], 0, "交叉相乘：2x(-4) + 3x(3) = -8x + 9x = x，橫著寫為 (2x + 3)(3x - 4)。"],
      ["因式分解 (x + 2)² - 7(x + 2) + 10 的結果為何？", ["(x - 3)(x + 2)", "x(x - 3)", "(x - 5)(x - 2)", "(x + 7)(x + 4)"], 1, "令 A = x + 2，原式 = A² - 7A + 10 = (A - 5)(A - 2) = (x + 2 - 5)(x + 2 - 2) = x(x - 3)。"],
      ["下列哪一個二次三項式「無法」在整數係數下進行因式分解？", ["x² + 3x + 2", "x² - 3x + 2", "x² + 3x - 4", "x² + 2x + 3"], 3, "x² + 2x + 3 找不出兩整數積為 3 且和為 2（其判別式 4 - 12 < 0），無法分解。"],
      ["已知 x² - 8x + k 可以因式分解成 (x - 3)(x - m)，則 k 的值為何？", ["15", "24", "-15", "5"], 0, "由一次項 -3 - m = -8 得 m = 5，故 k = (-3)(-5) = 15。"],
      ["因式分解 4x² - 4x - 15 的結果為何？", ["(2x - 5)(2x + 3)", "(2x + 5)(2x - 3)", "(4x - 5)(x + 3)", "(4x + 3)(x - 5)"], 0, "交叉相乘：2x(3) + 2x(-5) = 6x - 10x = -4x，故為 (2x - 5)(2x + 3)。"],
      ["因式分解 x⁴ - 5x² + 4 的完整結果為何？", ["(x² - 4)(x² - 1)", "(x + 2)(x - 2)(x + 1)(x - 1)", "(x² + 4)(x² + 1)", "(x - 2)²(x - 1)²"], 1, "先視為 x² 的十字交乘得 (x² - 4)(x² - 1)，兩者皆可用平方差繼續分解為 (x+2)(x-2)(x+1)(x-1)。"],
      ["某長方形面積為 2x² + 5x - 3（其中 x > 1），若長與寬皆為一次式，則此長方形的周長為多少？", ["6x + 4", "3x + 2", "6x - 4", "4x + 6"], 0, "2x² + 5x - 3 = (2x - 1)(x + 3)，長與寬為 2x - 1 與 x + 3，周長 = 2[(2x - 1) + (x + 3)] = 2(3x + 2) = 6x + 4。"]
    ]
  },
  {
    t: "一元二次方程式：因式分解與配方法",
    code: "A-8-6、A-8-7",
    lec: "<div class='concept'><h3>觀念一：一元二次方程式與因式分解法求解</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>只含一個未知數且最高次為 <span class='math' data-tex='2'></span> 的等式（標準式 <span class='math' data-tex='ax^2 + bx + c = 0'></span>，且 <span class='math' data-tex='a \\ne 0'></span>）稱為<b>一元二次方程式</b>。求解核心原理：若 <span class='math' data-tex='A \\times B = 0'></span>，則 <b><span class='math' data-tex='A = 0'></span> 或 <span class='math' data-tex='B = 0'></span></b>。因此只要先把右邊整理成 <span class='math' data-tex='0'></span>，左邊做因式分解，就能立刻求得兩個解（或重根）！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>解 <span class='math' data-tex='(x-3)(x+5) = 0'></span>，就像兩個數相乘是 <span class='math' data-tex='0'></span>，必定其中至少一個是 <span class='math' data-tex='0'></span>，所以 <span class='math' data-tex='x = 3'></span> 或 <span class='math' data-tex='x = -5'></span>。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：解一元二次方程式 <span class='math' data-tex='x^2 = 5x'></span>。</p><p><b>詳解：</b><b>千萬不能兩邊同除以 <span class='math' data-tex='x'></span>！</b>必須移項得 <span class='math' data-tex='x^2 - 5x = 0'></span>，提出公因式得 <span class='math' data-tex='x(x - 5) = 0'></span>，故 <span class='math' data-tex='x = 0'></span> 或 <span class='math' data-tex='x = 5'></span>。</p><div class='formula-box'><span class='math' data-tex='A \\cdot B = 0 \\implies A=0 \\text{ 或 } B=0'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 兩邊同時約掉未知數 <span class='math' data-tex='x'></span>，導致漏掉 <span class='math' data-tex='x = 0'></span> 的解；2. 右邊不是 <span class='math' data-tex='0'></span> 就直接亂拆（例如看到 <span class='math' data-tex='(x-1)(x-2)=6'></span> 就寫 <span class='math' data-tex='x-1=6'></span>，大錯特錯！必須先展開移項讓右邊變 <span class='math' data-tex='0'></span>）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>解方程式右邊要先歸零；絕對不可兩邊同除未知數 <span class='math' data-tex='x'></span>。</p></div></div>"
      + "<div class='concept'><h3>觀念二：直接開平方法與配方法</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>如果方程式長成 <span class='math' data-tex='(x - h)^2 = k'></span>（<span class='math' data-tex='k \\ge 0'></span>），就可以直接兩邊開根號得 <span class='math' data-tex='x - h = \\pm\\sqrt{k}'></span>，即 <span class='math' data-tex='x = h \\pm \\sqrt{k}'></span>。若無法直接因式分解，就把左邊湊成完全平方式，叫做<b>配方法</b>，四步驟：1. <b>把 <span class='math' data-tex='x^2'></span> 係數化為 1</b>（同除以 <span class='math' data-tex='a'></span>）；2. <b>常數項移到等號右邊</b>；3. <b>兩邊同加上「<span class='math' data-tex='x'></span> 項係數一半的平方」</b>；4. <b>左邊寫成完全平方式後開根號求解</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>配 <span class='math' data-tex='x^2 + 6x'></span> 成完全平方式：<span class='math' data-tex='6'></span> 的一半是 <span class='math' data-tex='3'></span>，平方是 <span class='math' data-tex='9'></span>，加上 <span class='math' data-tex='9'></span> 就變成 <span class='math' data-tex='(x+3)^2'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：用配方法解 <span class='math' data-tex='x^2 - 8x + 3 = 0'></span>。</p><p><b>詳解：</b>移項：<span class='math' data-tex='x^2 - 8x = -3'></span>。兩邊同加 <span class='math' data-tex='(-4)^2 = 16'></span>：<span class='math' data-tex='x^2 - 8x + 16 = -3 + 16'></span>，即 <span class='math' data-tex='(x - 4)^2 = 13'></span>。開根號得 <span class='math' data-tex='x - 4 = \\pm\\sqrt{13}'></span>，故 <span class='math' data-tex='x = 4 \\pm \\sqrt{13}'></span>。</p><div class='formula-box'>配方關鍵：兩邊同加 <span class='math' data-tex='(\\frac{b}{2})^2'></span>（在首項係數為 <span class='math' data-tex='1'></span> 時）</div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 忘了把 <span class='math' data-tex='x^2'></span> 的係數先化成 <span class='math' data-tex='1'></span> 就直接加「一半的平方」；2. 兩邊開根號時漏掉「<span class='math' data-tex='\\pm'></span>」號，只算出一個解。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>配方四步：首項化 1、常數右移、同加一半平方、開根號記得 <span class='math' data-tex='\\pm'></span>。</p></div></div>"
      + "<div class='concept'><h3>觀念三：重根的意義</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當一元二次方程式配成 <span class='math' data-tex='(x - h)^2 = 0'></span> 時，開根號後 <span class='math' data-tex='\\pm 0'></span> 還是 <span class='math' data-tex='0'></span>，兩個解都等於 <span class='math' data-tex='h'></span>，這稱為<b>重根</b>（兩個相等的實根）。例如 <span class='math' data-tex='x^2 - 6x + 9 = 0'></span> 的解為 <span class='math' data-tex='x = 3'></span>（重根）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>兩個相同的根就像雙胞胎合併在一起，在圖形上代表拋物線剛好「切」過 <span class='math' data-tex='x'></span> 軸一點。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：若方程式 <span class='math' data-tex='x^2 + 10x + k = 0'></span> 有重根，則 <span class='math' data-tex='k'></span> 的值為何？</p><p><b>詳解：</b>有重根代表左邊是完全平方式，故 <span class='math' data-tex='k = (\\frac{10}{2})^2 = 25'></span>（此時 <span class='math' data-tex='(x+5)^2=0'></span>，解為 <span class='math' data-tex='-5'></span> 重根）。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>忘記「重根」的條件就是完全平方式，或算出重根時沒標註。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>重根 <span class='math' data-tex='\\iff'></span> 完全平方式 <span class='math' data-tex='(x-h)^2 = 0'></span>。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：A-8-6 一元二次方程式的意義與因式分解解法；A-8-7 配方法。</p></div></div>",
    P: [
      ["解一元二次方程式 x² - 9x + 20 = 0，兩根為何？", ["4 或 5", "-4 或 -5", "2 或 10", "1 或 20"], 0, "因式分解得 (x - 4)(x - 5) = 0，故 x = 4 或 5。"],
      ["解方程式 3x² = 12x，下列何者為正確的解？", ["只有 x = 4", "x = 0 或 x = 4", "x = 0 或 x = -4", "x = 2 或 -2"], 1, "移項提公因式：3x(x - 4) = 0，故 x = 0 或 4（不可兩邊同除 x）。"],
      ["解方程式 (x - 3)² = 7，其解為何？", ["3 ± √7", "-3 ± √7", "10 或 -4", "√7"], 0, "兩邊開平方得 x - 3 = ±√7，故 x = 3 ± √7。"],
      ["將 x² + 12x 配成完全平方式，必須加上哪一個數？", ["6", "12", "36", "144"], 2, "加上一次項係數一半的平方：(12 ÷ 2)² = 6² = 36。"],
      ["利用配方法將 x² - 6x + 2 = 0 整理成 (x - a)² = b 的形式，則 a + b 的值為何？", ["10", "7", "12", "4"], 0, "x² - 6x + 9 = -2 + 9 → (x - 3)² = 7，故 a = 3、b = 7，a + b = 10。"],
      ["若方程式 x² - 14x + c = 0 有重根，則 c 的值為何？", ["7", "14", "49", "-49"], 2, "有重根表示左式為完全平方式，c = (-14 ÷ 2)² = 49。"]
    ],
    Q: [
      ["解方程式 (x + 2)(x - 3) = 6，其解為何？", ["x = -2 或 3", "x = 4 或 -3", "x = 4 或 3", "x = 8 或 9"], 1, "必須先展開移項讓右邊歸零：x² - x - 6 = 6 → x² - x - 12 = 0 → (x - 4)(x + 3) = 0，故 x = 4 或 -3。"],
      ["用配方法解 2x² - 4x - 6 = 0 時，第一步兩邊同除以 2 後，常數項移至右邊並配方，可得下列何式？", ["(x - 1)² = 4", "(x - 2)² = 7", "(x - 1)² = 2", "(x + 1)² = 4"], 0, "同除 2 得 x² - 2x = 3，兩邊加 1² 得 (x - 1)² = 4。"],
      ["已知 x = 2 是一元二次方程式 x² + ax - 6 = 0 的一個解，則另一個解為何？", ["-3", "3", "-2", "1"], 0, "代入 x = 2 得 4 + 2a - 6 = 0 → a = 1；原式為 x² + x - 6 = (x + 3)(x - 2) = 0，另一解為 -3。"],
      ["解方程式 (2x - 1)² = 25，兩根為何？", ["3 或 -2", "3 或 2", "13 或 -12", "6 或 -4"], 0, "2x - 1 = ±5，若 2x - 1 = 5 得 x = 3；若 2x - 1 = -5 得 x = -2。"],
      ["解方程式 6x² + 5x - 6 = 0，兩根為何？", ["2/3 或 -3/2", "-2/3 或 3/2", "3 或 -2", "1/2 或 -2"], 0, "十字交乘得 (3x - 2)(2x + 3) = 0，故 x = 2/3 或 -3/2。"],
      ["若方程式 4x² + 12x + k = 0 兩根相等（重根），則 k 的值為何？", ["9", "36", "3", "18"], 0, "4x² + 12x + k = (2x + 3)²，展開常數項得 k = 3² = 9。"],
      ["已知 x² - 10x + 21 = 0 的兩根為 a, b，且 a > b，則 a - b 的值為何？", ["4", "10", "3", "7"], 0, "(x - 3)(x - 7) = 0，故 a = 7、b = 3，a - b = 4。"],
      ["利用配方法解 x² + 5x + 1 = 0，可得 x 的解為何？", ["(-5 ± √21) / 2", "(5 ± √21) / 2", "(-5 ± √29) / 2", "(-5 ± √21) / 4"], 0, "x² + 5x + (5/2)² = -1 + 25/4 = 21/4，開方得 x + 5/2 = ±√21 / 2，故 x = (-5 ± √21)/2。"]
    ]
  },
  {
    t: "一元二次方程式：公式解、判別式與應用問題",
    code: "A-8-7",
    lec: "<div class='concept'><h3>觀念一：公式解與判別式 D = b² - 4ac</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把任何標準式 <span class='math' data-tex='ax^2 + bx + c = 0'></span>（<span class='math' data-tex='a \\ne 0'></span>）用配方法推導，就能得到萬能的<b>公式解</b>：<span class='math' data-tex='x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'></span>。根號裡面的 <b><span class='math' data-tex='D = b^2 - 4ac'></span></b> 稱為<b>判別式</b>，它決定了解的個數：1. <span class='math' data-tex='D > 0'></span>：<b>兩個相異實根</b>；2. <span class='math' data-tex='D = 0'></span>：<b>兩個相等實根（重根）</b>；3. <span class='math' data-tex='D < 0'></span>：<b>無實數解</b>（國中稱無解，因為負數不能開根號）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>遇到不能十字交乘的方程式（如 <span class='math' data-tex='2x^2 - 3x - 1 = 0'></span>），套用公式解不用想破頭，直接代 <span class='math' data-tex='a=2, b=-3, c=-1'></span> 就能秒出答案！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：不解方程式，判斷 <span class='math' data-tex='3x^2 - 4x + 2 = 0'></span> 有幾個解？</p><p><b>詳解：</b>計算判別式 <span class='math' data-tex='D = b^2 - 4ac = (-4)^2 - 4(3)(2) = 16 - 24 = -8 < 0'></span>。因為 <span class='math' data-tex='D < 0'></span>，所以<b>無實數解（0 個解）</b>。</p><div class='formula-box'><span class='math' data-tex='x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'></span>，<span class='math' data-tex='D = b^2 - 4ac'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 套用公式解時，分子分母的 <span class='math' data-tex='2a'></span> 分數線沒畫到底（只有 <span class='math' data-tex='\\sqrt{D}'></span> 除以 <span class='math' data-tex='2a'></span>，忘了 <span class='math' data-tex='-b'></span> 也要除以 <span class='math' data-tex='2a'></span>）；2. 沒先把常數項移回左邊就錯抓 <span class='math' data-tex='c'></span> 的正負號！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='D>0'></span> 兩相異根、<span class='math' data-tex='D=0'></span> 重根、<span class='math' data-tex='D<0'></span> 無解；套公式前右邊必先歸零。</p></div></div>"
      + "<div class='concept'><h3>觀念二：應用問題四步驟與「驗算合理性」</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>用一元二次方程式解應用題的步驟：<b>設未知數 → 列方程式 → 求解 → 檢查合理性</b>。最後一步「檢查合理性」超級重要！因為一元二次方程式常算出兩個解，例如一個正數、一個負數，或一個比紙張還大的數，這時長度、人數、年齡等<b>不合理的解必須捨去</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>在長 <span class='math' data-tex='20'></span> 公尺、寬 <span class='math' data-tex='12'></span> 公尺的長方形草地開闢等寬十字步道，算出來步道寬 <span class='math' data-tex='x = 2'></span> 或 <span class='math' data-tex='30'></span>——步道寬不可能大於草地寬度 <span class='math' data-tex='12'></span>，所以 <span class='math' data-tex='x=30'></span> 一定不合要捨去！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：兩個連續正奇數的乘積為 <span class='math' data-tex='143'></span>，求這兩個數的和。</p><p><b>詳解：</b>設較小正奇數為 <span class='math' data-tex='x'></span>，較大為 <span class='math' data-tex='x+2'></span>。<span class='math' data-tex='x(x+2)=143 \\implies x^2+2x-143=0 \\implies (x+13)(x-11)=0'></span>，得 <span class='math' data-tex='x=11'></span> 或 <span class='math' data-tex='-13'></span>（負數不合）。兩數為 <span class='math' data-tex='11'></span> 與 <span class='math' data-tex='13'></span>，和為 <span class='math' data-tex='24'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>忘記檢驗答案是否符合題意限制（正整數、邊長大於零、小於總寬度），把不合的負根或超大根也寫進答案。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>應用題算出兩根後，一定要檢查「正負」與「大小範圍」是否合理！</p></div></div>"
      + "<div class='concept'><h3>觀念三：面積與商業定價應用題型</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>段考兩大經典應用題：1. <b>十字／外框步道面積</b>：把垂直與水平步道「平移靠邊」，剩下的草地剛好拼成一個完整長方形，面積直接寫成 <b><span class='math' data-tex='(\\text{原長}-x)(\\text{原寬}-x)'></span></b>，比扣來扣去快十倍！2. <b>商業漲跌價問題</b>：每降價 <span class='math' data-tex='1'></span> 元可多賣幾份，總收入 ＝ <b>單價 × 銷售量</b>，列出二次式求解。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>夜市老闆賣雞排，原本賣 <span class='math' data-tex='80'></span> 元一天賣 <span class='math' data-tex='100'></span> 份；每降 <span class='math' data-tex='5'></span> 元多賣 <span class='math' data-tex='20'></span> 份。設降了 <span class='math' data-tex='x'></span> 個 <span class='math' data-tex='5'></span> 元，總收入就是 <span class='math' data-tex='(80-5x)(100+20x)'></span>。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一塊長 <span class='math' data-tex='16'></span> 公尺、寬 <span class='math' data-tex='10'></span> 公尺的矩形花園，內部開闢兩條等寬且互相垂直的十字步道（寬皆為 <span class='math' data-tex='x'></span> 公尺），剩下花圃面積為 <span class='math' data-tex='112'></span> 平方公尺，求步道寬 <span class='math' data-tex='x'></span>。</p><p><b>詳解：</b>平移拼合得 <span class='math' data-tex='(16-x)(10-x)=112'></span>，展開 <span class='math' data-tex='x^2-26x+160=112 \\implies x^2-26x+48=0 \\implies (x-2)(x-24)=0'></span>。<span class='math' data-tex='24 > 10'></span> 不合，故步道寬 <span class='math' data-tex='x = 2'></span> 公尺。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>計算十字步道面積時直接寫 <span class='math' data-tex='16x + 10x'></span> 卻忘了減掉中間重複重疊的小正方形 <span class='math' data-tex='x^2'></span>，用「平移靠邊法」就完全不會忘！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>十字步道平移拼合法：<span class='math' data-tex='(\\text{長}-x)(\\text{寬}-x) = \\text{剩餘面積}'></span>。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：A-8-7 一元二次方程式的公式解、判別式與生活情境應用。</p></div></div>",
    P: [
      ["利用公式解求方程式 x² - 3x - 2 = 0 的解為何？", ["(3 ± √17) / 2", "(-3 ± √17) / 2", "(3 ± √1) / 2", "(3 ± √17) / 4"], 0, "a=1, b=-3, c=-2，D = (-3)² - 4(1)(-2) = 17，故 x = (3 ± √17)/2。"],
      ["一元二次方程式 2x² - 5x + 4 = 0 的根的性質為何？", ["有兩相異實根", "有重根（兩相等實根）", "無實數解", "只有一個負根"], 2, "判別式 D = (-5)² - 4(2)(4) = 25 - 32 = -7 < 0，故無實數解。"],
      ["若一元二次方程式 x² - 6x + k = 0 有「兩個相異實根」，則 k 的範圍為何？", ["k < 9", "k > 9", "k = 9", "k < 36"], 0, "D = (-6)² - 4(1)(k) > 0 → 36 - 4k > 0 → k < 9。"],
      ["兩個連續正整數的平方和為 61，則這兩個正整數的和為多少？", ["9", "11", "13", "15"], 1, "設兩數為 x 與 x+1，x² + (x+1)² = 61 → 2x² + 2x - 60 = 0 → x² + x - 30 = 0 → (x+6)(x-5) = 0，取 x = 5，兩數為 5 與 6，和為 11。"],
      ["一塊長 12 公尺、寬 8 公尺的長方形草地，內部闢有兩條等寬的垂直十字步道，剩餘草地面積為 60 平方公尺，則步道寬為多少公尺？", ["2 公尺", "18 公尺", "3 公尺", "1 公尺"], 0, "(12 - x)(8 - x) = 60 → x² - 20x + 36 = 0 → (x - 2)(x - 18) = 0，18 不合，故為 2 公尺。"],
      ["某數的平方比它的 5 倍多 14，若此數為正數，則此數為何？", ["2", "7", "14", "5"], 1, "x² = 5x + 14 → x² - 5x - 14 = 0 → (x - 7)(x + 2) = 0，正數取 7。"]
    ],
    Q: [
      ["若方程式 ax² + 4x + 1 = 0 無實數解，則 a 的條件為何？", ["a > 4", "a < 4", "a = 4", "a < 0"], 0, "D = 4² - 4(a)(1) < 0 → 16 - 4a < 0 → a > 4。"],
      ["利用公式解求 3x² + 2x - 2 = 0 的解為何？", ["(-1 ± √7) / 3", "(-2 ± √28) / 3", "(1 ± √7) / 3", "(-1 ± √7) / 6"], 0, "x = (-2 ± √(4 - 4·3·(-2))) / 6 = (-2 ± √28) / 6 = (-2 ± 2√7) / 6 = (-1 ± √7) / 3。"],
      ["已知一個直角三角形的斜邊比其中一股長 2 公分，另一股長為 8 公分，則斜邊長為多少公分？", ["15 公分", "17 公分", "10 公分", "13 公分"], 1, "設較短股為 x，斜邊為 x+2，由畢氏定理 x² + 8² = (x+2)² → x² + 64 = x² + 4x + 4 → 4x = 60 → x = 15，故斜邊為 17 公分。"],
      ["一張長方形厚紙板長 24 公分、寬 18 公分，在四個角各剪去一個邊長為 x 公分的小正方形後折成一個無蓋長方體盒子。若盒子的底面積為 160 平方公分，則 x 為多少？", ["4", "17", "2", "6"], 0, "底面長 (24 - 2x)、寬 (18 - 2x)，(24-2x)(18-2x) = 160 → (12-x)(9-x) = 40 → x² - 21x + 68 = 0 → (x - 4)(x - 17) = 0，17 不合，故 x = 4。"],
      ["某果園原本種 40 棵橘子樹，每棵年產 500 顆；若每多載種 1 棵樹，每棵平均產量就會減少 10 顆。若想讓總產量達到 20250 顆，應多栽種幾棵樹？", ["5 棵", "10 棵", "2 棵", "15 棵"], 0, "(40 + x)(500 - 10x) = 20250 → (40 + x)(50 - x) = 2025 → 2000 + 10x - x² = 2025 → x² - 10x + 25 = 0 → (x - 5)² = 0，故 x = 5 棵。"],
      ["若方程式 2x² - 4x + (k - 1) = 0 有重根，則 k 的值為何？", ["3", "2", "4", "1"], 0, "D = (-4)² - 4(2)(k - 1) = 0 → 16 - 8(k - 1) = 0 → k - 1 = 2 → k = 3。"],
      ["小華今年比妹妹大 4 歲，兩年後兩人年齡的乘積剛好為 96，請問小華今年幾歲？", ["10 歲", "6 歲", "12 歲", "8 歲"], 0, "設小華今年 x 歲，妹妹 x - 4 歲；兩年後：(x + 2)(x - 2) = 96 → x² - 4 = 96 → x² = 100，取正數 x = 10 歲。"],
      ["下列哪一個一元二次方程式「有兩個相異實根」？", ["x² + 4x + 5 = 0", "x² - 6x + 9 = 0", "2x² - 5x + 1 = 0", "3x² + x + 2 = 0"], 2, "2x² - 5x + 1 = 0 的 D = (-5)² - 4(2)(1) = 17 > 0，故有兩相異實根；其餘三式判別式分別為 -4、0、-23。"]
    ]
  },
  {
    t: "數列與等差級數",
    code: "N-8-3、N-8-4、N-8-5",
    lec: "<div class='concept'><h3>觀念一：等差數列與第 n 項公式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把數字依序排成一列稱為<b>數列</b>，若相鄰兩項「後項減前項」永遠是一個固定常數 <span class='math' data-tex='d'></span>（稱為<b>公差</b>），就叫做<b>等差數列</b>。第 1 項稱為首項 <span class='math' data-tex='a_1'></span>，第 <span class='math' data-tex='n'></span> 項 <span class='math' data-tex='a_n'></span> 的公式為：<b><span class='math' data-tex='a_n = a_1 + (n-1)d'></span></b>。若三個數 <span class='math' data-tex='a, b, c'></span> 成等差，中間的 <span class='math' data-tex='b'></span> 稱為等差中項，滿足 <b><span class='math' data-tex='b = \\frac{a+c}{2}'></span></b>（兩邊平均數）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>電影院第一排有 <span class='math' data-tex='16'></span> 個座位，之後每一排都比前一排多 <span class='math' data-tex='2'></span> 個座位（公差 <span class='math' data-tex='d=2'></span>），第 <span class='math' data-tex='10'></span> 排有幾個座位？從第 1 排到第 10 排只需要加 <span class='math' data-tex='9'></span> 個公差：<span class='math' data-tex='16 + 9\\times 2 = 34'></span> 個！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：等差數列 <span class='math' data-tex='100, 93, 86, \\dots'></span> 從第幾項開始變成負數？</p><p><b>詳解：</b>首項 <span class='math' data-tex='a_1 = 100'></span>，公差 <span class='math' data-tex='d = 93 - 100 = -7'></span>。列不等式 <span class='math' data-tex='a_n = 100 + (n-1)(-7) < 0 \\implies 107 - 7n < 0 \\implies n > 15.28'></span>，故從第 <span class='math' data-tex='16'></span> 項開始為負數！</p><div class='formula-box'><span class='math' data-tex='a_n = a_1 + (n-1)d'></span>，等差中項 <span class='math' data-tex='b = \\frac{a+c}{2}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>求公差時寫成「前項減後項」（應該是<b>後項減前項</b>！遞減數列的公差是負的），或是算第 <span class='math' data-tex='n'></span> 項時錯加 <span class='math' data-tex='n'></span> 個公差（應該加 <span class='math' data-tex='n-1'></span> 個）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='a_n = a_1 + (n-1)d'></span>；公差＝後－前；等差中項＝前後平均。</p></div></div>"
      + "<div class='concept'><h3>觀念二：等差級數與前 n 項和公式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把等差數列的所有項用加號連起來，稱為<b>等差級數</b>，其和 <span class='math' data-tex='S_n'></span> 就像算梯形面積一樣有兩個超好用公式：1. 知道首項與末項時：<b><span class='math' data-tex='S_n = \\frac{n(a_1 + a_n)}{2}'></span></b>（上底加下底乘高除二）；2. 不知道末項但知道公差時：<b><span class='math' data-tex='S_n = \\frac{n[2a_1 + (n-1)d]}{2}'></span></b>；此外，如果項數 <span class='math' data-tex='n'></span> 是奇數，總和就直接等於<b>「中間項 × 項數」</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>數學王子高斯小時候算 <span class='math' data-tex='1+2+3+\\dots+100'></span>，就是利用 <span class='math' data-tex='\\frac{100 \\times (1+100)}{2} = 5050'></span>，十秒秒殺！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：計算等差級數 <span class='math' data-tex='5 + 9 + 13 + \\dots + 41'></span> 的總和。</p><p><b>詳解：</b>先求項數 <span class='math' data-tex='n'></span>：<span class='math' data-tex='41 = 5 + (n-1)\\times 4 \\implies 36 = 4(n-1) \\implies n = 10'></span>。再求總和：<span class='math' data-tex='S_{10} = \\frac{10(5+41)}{2} = 230'></span>。</p><div class='formula-box'><span class='math' data-tex='S_n = \\frac{n(a_1 + a_n)}{2} = \\frac{n[2a_1 + (n-1)d]}{2}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>還沒算出共有幾項（<span class='math' data-tex='n'></span>），就把末項 <span class='math' data-tex='41'></span> 直接當成項數代進公式！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>級數和先找「項數 <span class='math' data-tex='n'></span>」，再套梯形公式；奇數項總和＝中間項×項數。</p></div></div>"
      + "<div class='concept'><h3>觀念三：幾何圖形規律與等比數列概念</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>生活與考題中也常出現用火柴棒排正方形、三角形或座位表的規律問題，只要列出前 3 項觀察「每次增加幾個」（就是公差 <span class='math' data-tex='d'></span>），就能用等差數列解決！另外若相鄰兩項「後項除以前項」為固定倍數 <span class='math' data-tex='r'></span>（如 <span class='math' data-tex='2, 6, 18, 54'></span>），則稱為<b>等比數列</b>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>用火柴棒連排正方形：第 1 個要 <span class='math' data-tex='4'></span> 根，每多連 1 個只需再加 <span class='math' data-tex='3'></span> 根（<span class='math' data-tex='4, 7, 10, 13\\dots'></span>），排 <span class='math' data-tex='20'></span> 個就要 <span class='math' data-tex='4 + 19\\times 3 = 61'></span> 根！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：等比數列 <span class='math' data-tex='3, -6, 12, -24, \\dots'></span> 的第 6 項為何？</p><p><b>詳解：</b>公比 <span class='math' data-tex='r = -6 \\div 3 = -2'></span>，第 5 項為 <span class='math' data-tex='(-24)\\times(-2) = 48'></span>，第 6 項為 <span class='math' data-tex='48\\times(-2) = -96'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>沒看清題目給的是「等差」還是「等比」（或費氏數列 <span class='math' data-tex='1, 1, 2, 3, 5, 8\\dots'></span>），至少要檢查前 3～4 項再下判斷。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>圖形規律列前三項找公差；等比數列看後項除以前項（公比 <span class='math' data-tex='r'></span>）。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：N-8-3 認識數列；N-8-4 等差數列；N-8-5 等差級數求和與等比概念。</p></div></div>",
    P: [
      ["已知一等差數列為 3, 7, 11, 15, ...，請問此數列的第 20 項為何？", ["79", "83", "75", "80"], 0, "首項 a₁ = 3，公差 d = 4，a₂₀ = 3 + (20 - 1) × 4 = 3 + 76 = 79。"],
      ["若 12, x, 28 三數成等差數列，則 x 的值為何？", ["18", "20", "22", "16"], 1, "等差中項 x = (12 + 28) ÷ 2 = 20。"],
      ["等差數列中，已知第 5 項為 18，第 12 項為 46，則公差為多少？", ["3", "4", "5", "6"], 1, "46 - 18 = (12 - 5)d → 28 = 7d → d = 4。"],
      ["計算等差級數 2 + 5 + 8 + ... + 29 的總和為多少？", ["155", "145", "160", "150"], 0, "公差 3，項數 n = (29 - 2)/3 + 1 = 10；總和 = 10 × (2 + 29) / 2 = 155。"],
      ["已知一等差級數共有 9 項，且正中間的第 5 項為 25，則此等差級數的總和為何？", ["200", "225", "250", "175"], 1, "奇數項等差級數總和 ＝ 中間項 × 項數 ＝ 25 × 9 ＝ 225。"],
      ["某表演廳第一排有 20 個座位，後面每一排都比前一排多 3 個座位，共 10 排，請問總共有幾個座位？", ["335 個", "345 個", "350 個", "320 個"], 0, "a₁=20, d=3, n=10，S₁₀ = 10[2(20) + 9(3)] / 2 = 5 × 67 = 335 個。"]
    ],
    Q: [
      ["等差數列 50, 46, 42, ... 中，前幾項的和會達到「最大值」？", ["第 12 項", "第 13 項", "第 14 項", "第 15 項"], 1, "公差 d = -4，a₁₃ = 50 + 12(-4) = 2 > 0，a₁₄ = -2 < 0，故加到第 13 項總和最大。"],
      ["已知等差數列的前 n 項和為 Sₙ，若 S₅ = 45，S₁₀ = 140，則此數列的第 6 項到第 10 項之和為何？", ["95", "185", "45", "100"], 0, "a₆ + ... + a₁₀ = S₁₀ - S₅ = 140 - 45 = 95。"],
      ["若 (2x - 1), (x + 5), (4x - 13) 三數依序成等差數列，則 x 的值為何？", ["5", "6", "4", "7"], 1, "2(x + 5) = (2x - 1) + (4x - 13) → 2x + 10 = 6x - 14 → 4x = 24 → x = 6。"],
      ["用牙籤排正三角形：第 1 個圖形用 3 根排 1 個正三角形，第 2 個圖形用 5 根排 2 個並排正三角形，第 3 個圖形用 7 根……依此規律，排第 30 個圖形需要幾根牙籤？", ["59 根", "61 根", "63 根", "90 根"], 1, "a₁ = 3, d = 2，a₃₀ = 3 + 29 × 2 = 61 根。"],
      ["若一等比數列的首項為 2，第 4 項為 54，則此等比數列的公比為何？", ["2", "3", "4", "-3"], 1, "a₄ = a₁ × r³ → 54 = 2 × r³ → r³ = 27 → r = 3。"],
      ["1 到 100 的正整數中，所有 3 的倍數之總和為何？", ["1683", "1650", "1716", "1584"], 0, "首項 3，末項 99，項數 33 項；總和 = 33 × (3 + 99) / 2 = 33 × 51 = 1683。"],
      ["已知一等差級數首項為 -15，第 10 項為 12，則此級數前 10 項的和為何？", ["-15", "15", "-30", "0"], 0, "S₁₀ = 10 × (-15 + 12) / 2 = 5 × (-3) = -15。"],
      ["下列哪一個數列「既不是等差數列，也不是等比數列」？", ["5, 5, 5, 5", "1, 4, 9, 16", "2, 4, 8, 16", "10, 7, 4, 1"], 1, "1, 4, 9, 16 是完全平方數列，差分別為 3, 5, 7（不固定），比也不固定，兩者皆非。"]
    ]
  },
  {
    t: "函數與線型函數圖形、統計資料處理",
    code: "F-8-1、F-8-2、D-8-1",
    lec: "<div class='concept'><h3>觀念一：函數的定義——「一對一」或「多對一」</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>對於每一個輸入的 <span class='math' data-tex='x'></span> 值，如果都<b>「恰有唯一一個」</b>對應的 <span class='math' data-tex='y'></span> 值，我們就稱 <span class='math' data-tex='y'></span> 是 <span class='math' data-tex='x'></span> 的<b>函數</b>，記作 <span class='math' data-tex='y = f(x)'></span>。允許「一對一」或「多對一」（如不同人同一天生日），但<b>絕對禁止「一對多」</b>（一個 <span class='math' data-tex='x'></span> 對應到兩個以上的 <span class='math' data-tex='y'></span>）或「一對無」！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>自動販賣機按一個按鈕（<span class='math' data-tex='x'></span>），掉出一瓶對應的飲料（<span class='math' data-tex='y'></span>）：不同按鈕可以賣同款綠茶（多對一，合理），但按一個按鈕同時掉出可樂又掉出奶茶（一對多）就壞掉了（不是函數）！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：設函數 <span class='math' data-tex='f(x) = 3x - 5'></span>，求 <span class='math' data-tex='f(4) + f(-1)'></span> 的值。</p><p><b>詳解：</b><span class='math' data-tex='f(4) = 3(4) - 5 = 7'></span>；<span class='math' data-tex='f(-1) = 3(-1) - 5 = -8'></span>。故 <span class='math' data-tex='f(4) + f(-1) = 7 + (-8) = -1'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>在圖形上不會判斷是否為函數！祕訣：用垂直線（鉛垂線）掃過圖形，只要任何一條鉛垂線跟圖形交於「兩點以上」，就代表一對多，<b>不是</b>函數圖形（例如圓形、開口向右的拋物線都不是 <span class='math' data-tex='y'></span> 對 <span class='math' data-tex='x'></span> 的函數）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>函數允許「一對一、多對一」，禁止「一對多、一對無」；鉛垂線檢驗最多交 1 點。</p></div></div>"
      + "<div class='concept'><h3>觀念二：線型函數（一次函數與常數函數）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>圖形為一直線的函數稱為<b>線型函數</b>：<span class='math' data-tex='y = ax + b'></span>。1. 當 <span class='math' data-tex='a \\ne 0'></span> 時為<b>一次函數</b>（斜直線：<span class='math' data-tex='a > 0'></span> 由左下往右上遞增；<span class='math' data-tex='a < 0'></span> 由左上往右下遞減）；2. 當 <span class='math' data-tex='a = 0'></span> 時為<b>常數函數</b>（<span class='math' data-tex='y = b'></span>，一條平行 <span class='math' data-tex='x'></span> 軸的水平線）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>搭計程車起跳價 <span class='math' data-tex='85'></span> 元，超過後每公里加 <span class='math' data-tex='20'></span> 元，車資 <span class='math' data-tex='y = 20x + 85'></span>（一次函數）；「吃到飽」餐廳不管吃幾盤都收 <span class='math' data-tex='499'></span> 元，<span class='math' data-tex='y = 499'></span>（常數函數）。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：線型函數 <span class='math' data-tex='f(x) = ax + b'></span> 的圖形通過 <span class='math' data-tex='(0, 3)'></span> 與 <span class='math' data-tex='(2, -1)'></span>，求此函數。</p><p><b>詳解：</b>代入 <span class='math' data-tex='(0, 3)'></span> 得 <span class='math' data-tex='b = 3'></span>；再代入 <span class='math' data-tex='(2, -1)'></span> 得 <span class='math' data-tex='2a + 3 = -1 \\implies a = -2'></span>，故函數為 <span class='math' data-tex='f(x) = -2x + 3'></span>。</p><div class='formula-box'>線型函數 <span class='math' data-tex='y=ax+b'></span>：<span class='math' data-tex='a\\ne 0'></span> 斜直線；<span class='math' data-tex='a=0'></span> 水平線</div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把垂直 <span class='math' data-tex='x'></span> 軸的直線（如 <span class='math' data-tex='x = 3'></span>）也當成線型函數！鉛垂線是一對無限多，根本不是函數。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>線型函數＝一次函數（斜線）＋常數函數（水平線）；鉛垂線不是函數。</p></div></div>"
      + "<div class='concept'><h3>觀念三：統計資料整理——次數分配、累積與折線圖</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>整理大量數據時，常將資料分組製成<b>次數分配表</b>、<b>直方圖</b>或<b>折線圖</b>。進階指標包括：<b>相對次數（百分比）</b>＝該組次數 ÷ 總次數 × 100%；<b>累積次數</b>（由低分組累加到該組的總人數）；<b>累積相對次數</b>（最後一組必達 100%）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>段考成績單上說「全班有 75% 的同學在 80 分以下」，這就是看「80 分這一組的累積相對次數」一目了然！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：某班 40 人數學小考，60～70 分這一組的相對次數為 25%，請問這一組共有幾人？</p><p><b>詳解：</b>人數 ＝ 總人數 × 相對次數 ＝ <span class='math' data-tex='40 \\times 25\\% = 10'></span> 人。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看「累積次數折線圖」時，把某組的累積次數直接當成「該組單獨的人數」，忘了要用「後一組減前一組」才能得到單組人數。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>單組人數＝累積次數相減；相對次數總和＝100%。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：F-8-1 一次函數；F-8-2 一次函數圖形；D-8-1 統計資料整理與累積相對次數。</p></div></div>",
    P: [
      ["下列哪一種對應關係「不是」y 為 x 的函數？", ["y = 2x + 1", "y = 5（常數函數）", "x² + y² = 9（圓形方程式）", "y = x²"], 2, "圓形方程式中一個 x 值會對應到正負兩個 y 值（一對多），故不是函數。"],
      ["已知函數 f(x) = -2x + 7，則 f(-3) 的值為何？", ["1", "13", "-13", "-1"], 1, "f(-3) = -2(-3) + 7 = 6 + 7 = 13。"],
      ["已知常數函數 g(x) = 8，則 g(2026) + g(-5) 的值為何？", ["2021", "16", "8", "0"], 1, "常數函數不論 x 代入何值，函數值皆為 8，故 8 + 8 = 16。"],
      ["一次函數 y = -3x + 6 的圖形「不通過」哪一個象限？", ["第一象限", "第二象限", "第三象限", "第四象限"], 2, "代 x=0 得 y=6（交 y 軸正半軸），代 y=0 得 x=2（交 x 軸正半軸），故通過第一、二、四象限，不通過第三象限。"],
      ["某班共有 50 位學生，統計身高後「160～170 公分」這組有 15 人，則該組的相對次數為多少？", ["15%", "25%", "30%", "35%"], 2, "相對次數 = 15 ÷ 50 × 100% = 30%。"],
      ["在累積相對次數分配折線圖中，最後一個最高組別的累積相對次數必為多少？", ["50%", "90%", "100%", "視總人數而定"], 2, "所有資料累加至最後一組必包含全部資料，故為 100%。"]
    ],
    Q: [
      ["若線型函數 f(x) = ax + b 的圖形與 x 軸平行（水平線），且通過 (3, -4)，則 f(10) 的值為何？", ["-4", "3", "-12", "0"], 0, "水平線為常數函數，f(x) 恆等於 -4，故 f(10) = -4。"],
      ["已知一次函數 f(x) = ax + b 的圖形通過 (-1, 5) 與 (2, -4)，則 a + b 的值為何？", ["-1", "1", "5", "-5"], 0, "代入得 -a + b = 5 且 2a + b = -4，兩式相減得 3a = -9 → a = -3，代回得 b = 2，故 a + b = -1。"],
      ["函數 f(x) = 2x - 6 的圖形與 x 軸、y 軸所圍成的三角形面積為多少平方單位？", ["9", "18", "6", "12"], 0, "與 x 軸交於 (3, 0)，與 y 軸交於 (0, -6)，面積 = 3 × 6 ÷ 2 = 9。"],
      ["已知兩線型函數 f(x) = 2x - 1 與 g(x) = -x + 8 的圖形交於一點 P，則 P 點的坐標為何？", ["(3, 5)", "(5, 3)", "(2, 3)", "(4, 7)"], 0, "2x - 1 = -x + 8 → 3x = 9 → x = 3，代入得 y = 5，故交點為 (3, 5)。"],
      ["某校八年級 200 名學生的體重累積次數分配表中，「50 公斤以下」累積 60 人，「60 公斤以下」累積 130 人，請問體重在「50～60 公斤」這一組共有多少人？", ["130 人", "70 人", "60 人", "190 人"], 1, "單組人數 = 130 - 60 = 70 人。"],
      ["一條彈簧原長 10 公分，在彈性限度內每掛 1 公斤重物伸長 0.5 公分。若掛上 x 公斤重物時彈簧總長為 y 公分，則 y 與 x 的函數關係式為何？", ["y = 10 + 0.5x", "y = 10x + 0.5", "y = 0.5x", "y = 10 - 0.5x"], 0, "總長 ＝ 原長 ＋ 伸長量 ＝ 10 + 0.5x。"],
      ["下列哪一個日常情境中，「y 是 x 的函數」？", ["x 表示身分證字號，y 表示該人的姓名", "x 表示體重，y 表示身高", "x 表示月份，y 表示當月出生的人名", "x 表示年齡，y 表示姓名"], 0, "每個身分證字號只對應唯一一位國民的姓名，符合「一對一」；其餘皆可能一對多。"],
      ["若一次函數 y = (k - 2)x + 5 的函數值 y 隨著 x 的增大而「減小」，則 k 的範圍為何？", ["k < 2", "k > 2", "k = 2", "k < 5"], 0, "圖形由左上往右下遞減，代表一次項係數必須小於 0，即 k - 2 < 0 → k < 2。"]
    ]
  },
  {
    t: "三角形基本性質、全等與平行四邊形",
    code: "S-8-1、S-8-5、S-8-8、S-8-9",
    lec: "<div class='concept'><h3>觀念一：三角形內角和、外角定理與三邊關係</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>三角形三大幾何性質：1. <b>內角和 <span class='math' data-tex='180^\\circ'></span></b>，<b>外角和 <span class='math' data-tex='360^\\circ'></span></b>（任何凸 <span class='math' data-tex='n'></span> 邊形內角和 <span class='math' data-tex='(n-2)\\times 180^\\circ'></span>，外角和永遠是 <span class='math' data-tex='360^\\circ'></span>！）；2. <b>外角定理</b>：三角形的任一外角等於「不相鄰的兩個內角之和」；3. <b>三邊關係</b>：任意<b>兩邊之和大於第三邊</b>、任意<b>兩邊之差小於第三邊</b>（大邊對大角、小邊對小角）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>用三根長度 <span class='math' data-tex='3, 4, 8'></span> 公分的吸管拼三角形，因為 <span class='math' data-tex='3 + 4 = 7 < 8'></span>，兩根短的拉到最直也接不起來，絕對拼不出三角形！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：若三角形三邊長為 <span class='math' data-tex='5, 9, x'></span>，則 <span class='math' data-tex='x'></span> 的範圍為何？</p><p><b>詳解：</b>第三邊必須「大於兩邊差、小於兩邊和」：<span class='math' data-tex='9 - 5 < x < 9 + 5'></span>，即 <span class='math' data-tex='4 < x < 14'></span>。</p><div class='formula-box'>兩邊差 <span class='math' data-tex='<'></span> 第三邊 <span class='math' data-tex='<'></span> 兩邊和</div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算 <span class='math' data-tex='x'></span> 範圍時寫成「<span class='math' data-tex='\\le'></span>」（等於也不行！兩邊和等於第三邊只會疊成一條直線段）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>內角和 <span class='math' data-tex='(n-2)180^\\circ'></span>、外角和恆 <span class='math' data-tex='360^\\circ'></span>；外角＝兩內對角和；兩邊差＜第三邊＜兩邊和。</p></div></div>"
      + "<div class='concept'><h3>觀念二：三角形五大全等性質</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>兩個三角形形狀與大小完全一模一樣稱為<b>全等</b>（記作 <span class='math' data-tex='\\triangle ABC \\cong \\triangle DEF'></span>）。只要滿足以下五種條件之一就必全等：<b>SSS</b>（三邊相等）、<b>SAS</b>（兩邊及其<b>夾角</b>相等）、<b>ASA</b>（兩角及其<b>夾邊</b>相等）、<b>AAS</b>（兩角與其中一角的對邊相等）、<b>RHS</b>（直角三角形中，直角 R、斜邊 H 與一股 S 相等）。注意：<b>AAA（三角相等）與 SSA（兩邊及非夾角）不一定全等！</b></p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>去買兩塊一模一樣的三角形木板，不用測量六個數據（三邊三角），只要量出「三邊（SSS）」或「兩邊加夾角（SAS）」，就能保證兩塊木板完全疊合！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：在 <span class='math' data-tex='\\triangle ABC'></span> 與 <span class='math' data-tex='\\triangle DEF'></span> 中，若 <span class='math' data-tex='\\overline{AB}=\\overline{DE}'></span>、<span class='math' data-tex='\\overline{AC}=\\overline{DF}'></span> 且 <span class='math' data-tex='\\angle B=\\angle E=60^\\circ'></span>，能否保證兩三角形全等？</p><p><b>詳解：</b><span class='math' data-tex='\\angle B'></span> 並不是 <span class='math' data-tex='\\overline{AB}'></span> 與 <span class='math' data-tex='\\overline{AC}'></span> 的夾角（夾角是 <span class='math' data-tex='\\angle A'></span>），這是 SSA 條件（非直角 <span class='math' data-tex='90^\\circ'></span>），因此<b>不一定全等</b>！</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看到兩邊一角就立刻選 SAS，沒檢查那個角是不是真的「夾在兩邊中間」！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>全等五性質：SSS, SAS, ASA, AAS, RHS；AAA 與 SSA 不保證全等。</p></div></div>"
      + "<div class='concept'><h3>觀念三：平行線截角與四邊形性質</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>兩平行線被一直線所截：<b>同位角相等、內錯角相等、同旁內角互補（相加 <span class='math' data-tex='180^\\circ'></span>）</b>。特殊四邊形重點：<b>平行四邊形</b>（兩組對邊平行且相等、對角相等、鄰角互補、對角線<b>互相平分</b>）；<b>矩形（長方形）</b>（四角 <span class='math' data-tex='90^\\circ'></span>、對角線等長且平分）；<b>菱形</b>（四邊等長、對角線<b>互相垂直平分</b>）；<b>正方形</b>（兼具矩形與菱形所有性質）；<b>等腰梯形</b>（一組對邊平行、兩腰等長、兩底角相等、對角線等長）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>菱形風箏的兩根竹骨架（對角線）互相垂直平分，面積可以直接用「兩條對角線乘積 ÷ 2」來算！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：菱形 <span class='math' data-tex='ABCD'></span> 的兩條對角線長分別為 <span class='math' data-tex='12'></span> 與 <span class='math' data-tex='16'></span>，求此菱形的周長與面積。</p><p><b>詳解：</b>對角線互相垂直平分，一半分別為 <span class='math' data-tex='6'></span> 與 <span class='math' data-tex='8'></span>，由畢氏定理得邊長 <span class='math' data-tex='= \\sqrt{6^2+8^2} = 10'></span>，故周長 <span class='math' data-tex='= 40'></span>；面積 <span class='math' data-tex='= \\frac{12 \\times 16}{2} = 96'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為「平行四邊形」的對角線也相等或垂直（其實一般平行四邊形對角線只互相平分，不相等也不垂直）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>平行四邊形對角線平分；矩形等長平分；菱形垂直平分；平行線：同位相等、內錯相等、同旁互補。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：S-8-1 多邊形內外角；S-8-5 三角形全等；S-8-8 平行線性質；S-8-9 平行四邊形與特殊四邊形。</p></div></div>",
    P: [
      ["一個正八邊形的每一個「外角」與每一個「內角」分別為多少度？", ["外角 45°、內角 135°", "外角 135°、內角 45°", "外角 60°、內角 120°", "外角 40°、內角 140°"], 0, "外角 = 360° ÷ 8 = 45°，內角 = 180° - 45° = 135°。"],
      ["已知三角形兩邊長為 6 公分與 10 公分，若第三邊長為整數，則第三邊「最大」與「最小」可能各為多少公分？", ["最大 15 公分、最小 5 公分", "最大 16 公分、最小 4 公分", "最大 15 公分、最小 4 公分", "最大 17 公分、最小 5 公分"], 0, "10 - 6 < x < 10 + 6 → 4 < x < 16，故整數最大為 15、最小為 5。"],
      ["△ABC 中，若 ∠A = 50°、∠B = 70°，則 ∠C 的「外角」為多少度？", ["60°", "120°", "130°", "110°"], 1, "依外角定理，∠C 的外角 = ∠A + ∠B = 50° + 70° = 120°。"],
      ["下列哪一種條件「無法」保證兩個三角形一定全等？", ["SSS", "SAS", "RHS", "SSA"], 3, "SSA（兩邊及非夾角）不一定全等；AAA 亦僅能保證相似而不一定全等。"],
      ["兩條平行線被一直線所截，若其中一組「同旁內角」的其中一個角為 65°，則另一個角為多少度？", ["65°", "115°", "25°", "180°"], 1, "平行線截角中，同旁內角互補（相加 180°），故另一個角 = 180° - 65° = 115°。"],
      ["關於「菱形」的對角線性質，下列敘述何者正確？", ["對角線等長且互相垂直", "對角線互相垂直且平分", "對角線互相平分但不垂直", "對角線不平分也不等長"], 1, "菱形四邊等長，兩條對角線互相垂直平分（但不一定等長）。"]
    ],
    Q: [
      ["已知 △ABC ≅ △DEF（頂點依序對應），若 ∠A = 45°、∠E = 65°，則 ∠C 為多少度？", ["70°", "65°", "45°", "110°"], 0, "對應角相等故 ∠B = ∠E = 65°，因此 ∠C = 180° - 45° - 65° = 70°。"],
      ["在 △ABC 中，已知 ∠A > ∠B > ∠C，則三邊長的大小關係為何？", ["BC > AC > AB", "AB > BC > AC", "AC > AB > BC", "BC > AB > AC"], 0, "大角對大邊：∠A 對 BC、∠B 對 AC、∠C 對 AB，故 BC > AC > AB。"],
      ["下列哪一種四邊形的對角線「一定等長且互相平分」？", ["一般平行四邊形", "菱形", "矩形（長方形）", "箏形"], 2, "矩形對角線等長且互相平分；菱形與箏形對角線不一定等長。"],
      ["一個 n 邊形的內角和為 1080°，則此多邊形共有幾條邊？", ["6 邊", "7 邊", "8 邊", "9 邊"], 2, "(n - 2) × 180° = 1080° → n - 2 = 6 → n = 8（八邊形）。"],
      ["平行四邊形 ABCD 中，若 ∠A = (3x + 10)° 且 ∠B = (2x + 20)°，則 ∠C 為多少度？", ["100°", "80°", "110°", "70°"], 0, "平行四邊形鄰角互補：(3x + 10) + (2x + 20) = 180 → 5x = 150 → x = 30，故 ∠A = 100°；對角相等，所以 ∠C = ∠A = 100°。"],
      ["等腰梯形 ABCD 中，兩腰長皆為 10 公分，上底 8 公分、下底 20 公分，則此梯形的面積為多少平方公分？", ["112 平方公分", "140 平方公分", "84 平方公分", "96 平方公分"], 0, "從上底兩端作高下來，下底兩側各多出 (20 - 8)/2 = 6 公分，高 = √(10² - 6²) = 8，面積 = (8 + 20) × 8 ÷ 2 = 112。"],
      ["在等腰 △ABC 中，頂角 ∠A = 40°，則兩個底角各為多少度？", ["40°", "70°", "140°", "50°"], 1, "底角 = (180° - 40°) ÷ 2 = 70°。"],
      ["關於「正方形」的敘述，下列何者「錯誤」？", ["它是一種特殊的平行四邊形", "它是一種特殊的矩形", "它是一種特殊的菱形", "它的對角線不互相垂直"], 3, "正方形兼具矩形與菱形性質，其對角線等長且互相垂直平分。"]
    ]
  }
];


window.VISUALS = window.VISUALS || {};

window.VISUALS['g8-math:0'] = {
  title: '點點看：乘法公式面積幾何圖解',
  def: 'sumsq',
  spots: {
    sumsq: ['和的平方：(a ＋ b)² ＝ a² ＋ 2ab ＋ b²', '邊長 (a＋b) 的大正方形可切成 4 塊：a²（藍）、兩個 ab（綠）與 b²（黃）。千萬別漏掉中間的 2ab！'],
    diffsq: ['差的平方：(a － b)² ＝ a² － 2ab ＋ b²', '從邊長 a 的正方形扣掉兩條 ab 後，右下角 b² 被多扣了一次，所以最後要「＋ b²」補回來！'],
    sqdiff: ['平方差：(a ＋ b)(a － b) ＝ a² － b²', '大正方形 a² 挖掉一角 b² 後，把剩餘的長條切開拼成長方形，長為 (a＋b)、寬為 (a－b)。']
  },
  svg: '<svg viewBox="0 0 340 205" role="img" aria-label="乘法公式面積圖解">' +
    '<g class="vh" data-spot="sumsq">' +
      '<rect x="18" y="20" width="90" height="90" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="63" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#20509e">a²</text>' +
      '<rect x="108" y="20" width="42" height="90" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="129" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">ab</text>' +
      '<rect x="18" y="110" width="90" height="42" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="63" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">ab</text>' +
      '<rect x="108" y="110" width="42" height="42" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="129" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">b²</text>' +
      '<text x="84" y="172" text-anchor="middle" font-size="11.5" font-weight="800" fill="#20509e">(a＋b)² 面積切割</text>' +
      '<circle class="vh-dot" cx="144" cy="26" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="144" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="diffsq">' +
      '<rect x="176" y="20" width="152" height="72" rx="10" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="252" y="44" text-anchor="middle" font-size="12.5" font-weight="800" fill="#a32418">差的平方公式</text>' +
      '<text x="252" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">(a－b)² ＝ a² － 2ab ＋ b²</text>' +
      '<text x="252" y="82" text-anchor="middle" font-size="10.5" fill="#5a6a8a">重疊多扣的 b² 要加回</text>' +
      '<circle class="vh-dot" cx="318" cy="28" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="32" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="sqdiff">' +
      '<rect x="176" y="104" width="152" height="82" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
      '<text x="252" y="128" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">平方差公式</text>' +
      '<text x="252" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">a² － b² ＝ (a＋b)(a－b)</text>' +
      '<text x="252" y="170" text-anchor="middle" font-size="10.5" fill="#5a6a8a">挖掉 b² 重拼長方形</text>' +
      '<circle class="vh-dot" cx="318" cy="112" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="116" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:1'] = {
  title: '點點看：多項式加減對齊與除法定理',
  def: 'add',
  spots: {
    add: ['加減法：降冪排列＋同類項對齊（缺項補 0）', '只有「未知數與次方完全相同」的同類項才能合併係數。直式運算先按次方由高到低排列，缺項要補 0 對齊。'],
    mul: ['乘法：分配律展開，指數相加', '單項式乘多項式時，係數相乘、同底數的次方相加（x² · x³ ＝ x⁵）。展開後記得合併同類項。'],
    div: ['除法定理：被除式 ＝ 除式 × 商式 ＋ 餘式', '長除法每一步都要消去最高次項，直到「餘式的次方 ＜ 除式的次方」（或餘式為 0）才停止。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="多項式加減乘除圖解">' +
    '<g class="vh" data-spot="add">' +
      '<rect x="12" y="14" width="152" height="96" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">加減：同類項對齊</text>' +
      '<text x="88" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d" font-family="monospace">  3x² ＋ 0x － 5</text>' +
      '<text x="88" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d" font-family="monospace">＋ 2x² ＋ 4x ＋ 1</text>' +
      '<line x1="28" y1="80" x2="148" y2="80" stroke="#20509e" stroke-width="1.5"/>' +
      '<text x="88" y="98" text-anchor="middle" font-size="11.5" font-weight="800" fill="#20509e" font-family="monospace">  5x² ＋ 4x － 4</text>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="mul">' +
      '<rect x="176" y="14" width="152" height="96" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d5c42">乘法：分配律展開</text>' +
      '<text x="252" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">2x(3x － 4)</text>' +
      '<text x="252" y="78" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d5c42">＝ 6x² － 8x</text>' +
      '<text x="252" y="98" text-anchor="middle" font-size="10.5" fill="#5a6a8a">係數相乘・次方相加</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="div">' +
      '<rect x="12" y="122" width="316" height="64" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="170" y="144" text-anchor="middle" font-size="12.5" font-weight="800" fill="#8a4d00">多項式除法定理：被除式 ＝ 除式 × 商式 ＋ 餘式</text>' +
      '<text x="170" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">停止條件：餘式次數 ＜ 除式次數（或餘式 ＝ 0）</text>' +
      '<circle class="vh-dot" cx="318" cy="130" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="134" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:2'] = {
  title: '點點看：平方根意義、正負根與數線定位',
  def: 'geo',
  spots: {
    geo: ['幾何意義：正方形面積 2 → 邊長 √2 ≈ 1.414', '若正方形面積為 a（a＞0），則邊長為 √a。√2 介於 1 與 2 之間（因為 1² ＝ 1 ＜ 2 ＜ 4 ＝ 2²），可用十分逼近法求近似值。'],
    sign: ['必考區別：9 的平方根（±3）vs √9（＝ 3）', '文字問「a 的平方根」有正負兩個（±√a）；符號「√a」本身只代表正的那一個（算術平方根），所以 √9 ＝ 3，不可寫 ±3！'],
    abs: ['根號去平方：√(a²) ＝ |a|（記得加絕對值）', '平方再開根號結果必為非負數！例如 √((-5)²) ＝ |-5| ＝ 5，而不是 -5。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="平方根與數線近似值圖解">' +
    '<g class="vh" data-spot="geo">' +
      '<rect x="18" y="18" width="66" height="66" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="51" y="55" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">面積＝2</text>' +
      '<text x="51" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="#20509e">邊長 √2</text>' +
      '<line x1="108" y1="74" x2="320" y2="74" stroke="#64748b" stroke-width="2"/>' +
      '<circle cx="130" cy="74" r="4" fill="#22304d"/><text x="130" y="94" text-anchor="middle" font-size="11" fill="#22304d">1</text>' +
      '<circle cx="204" cy="74" r="5.5" fill="#d6455b"/><text x="204" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#a32418">√2 ≈ 1.414</text>' +
      '<circle cx="295" cy="74" r="4" fill="#22304d"/><text x="295" y="94" text-anchor="middle" font-size="11" fill="#22304d">2</text>' +
      '<circle class="vh-dot" cx="96" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="96" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="sign">' +
      '<rect x="12" y="114" width="152" height="72" rx="10" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="88" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#a32418">平方根 vs 根號值</text>' +
      '<text x="88" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">9 的平方根 ＝ ±3</text>' +
      '<text x="88" y="174" text-anchor="middle" font-size="11" font-weight="800" fill="#a32418">√9 ＝ 3（非 ±3）</text>' +
      '<circle class="vh-dot" cx="154" cy="122" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="126" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="abs">' +
      '<rect x="176" y="114" width="152" height="72" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">平方開根號</text>' +
      '<text x="252" y="156" text-anchor="middle" font-size="11.5" font-weight="800" fill="#22304d">√(a²) ＝ |a|</text>' +
      '<text x="252" y="174" text-anchor="middle" font-size="10.5" fill="#5a6a8a">例：√((-5)²) ＝ 5</text>' +
      '<circle class="vh-dot" cx="318" cy="122" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="126" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:3'] = {
  title: '點點看：最簡根式化簡與分母有理化',
  def: 'simp',
  spots: {
    simp: ['化為最簡根式：成對質因數移出根號外', '先把根號內的數質因數分解，每「2 個相同質因數」就可移出根號外變 1 個。例：√12 ＝ √(2²×3) ＝ 2√3。'],
    add: ['根式加減：只能合併「同類方根」', '乘除可以直接把根號內數字相乘除；但加減必須化簡成同類方根才能合併係數（如 2√3 ＋ 5√3 ＝ 7√3，√2＋√3 不可相加）。'],
    rat: ['分母有理化：單項乘自己，兩項乘共軛', '分母是 √a，上下同乘 √a；分母是 (√a － √b)，上下同乘 (√a ＋ √b)，利用平方差公式 (a－b) 把分母根號消掉！']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="根式化簡與分母有理化圖解">' +
    '<g class="vh" data-spot="simp">' +
      '<rect x="12" y="14" width="152" height="86" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">最簡根式化簡</text>' +
      '<text x="88" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#22304d">√12 ＝ √(2² × 3)</text>' +
      '<text x="88" y="80" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">＝ 2√3</text>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="add">' +
      '<rect x="176" y="14" width="152" height="86" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d5c42">同類方根才能加減</text>' +
      '<text x="252" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">2√3 ＋ 5√3 ＝ 7√3</text>' +
      '<text x="252" y="80" text-anchor="middle" font-size="11" fill="#a32418">√2 ＋ √3 ≠ √5（禁！）</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="rat">' +
      '<rect x="12" y="112" width="316" height="74" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="170" y="134" text-anchor="middle" font-size="12.5" font-weight="800" fill="#8a4d00">分母有理化（利用平方差消去分母根號）</text>' +
      '<text x="170" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">1 / (√3－√2) × (√3＋√2) / (√3＋√2) ＝ √3＋√2</text>' +
      '<circle class="vh-dot" cx="318" cy="120" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="124" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:4'] = {
  title: '點點看：畢氏定理直角三角形與兩點距離',
  def: 'pyth',
  spots: {
    pyth: ['畢氏定理：兩股平方和 ＝ 斜邊平方（a² ＋ b² ＝ c²）', '直角三角形最長的邊是「斜邊 c」，夾直角的兩邊是「股 a、b」。以三邊往外作正方形，兩股面積和等於斜邊面積！'],
    tri: ['必背畢氏數組：3-4-5、5-12-13、7-24-25、8-15-17', '記熟這四組常見整數邊長與其倍數（如 6-8-10），計算速度立刻翻倍！特別注意題目給的兩邊是否包含斜邊。'],
    dist: ['坐標平面兩點距離：d ＝ √((x₁－x₂)² ＋ (y₁－y₂)²)', '把兩點連線當作直角三角形的斜邊，水平差 Δx 與鉛直差 Δy 當作兩股，直接套用畢氏定理求出距離！']
  },
  svg: '<svg viewBox="0 0 340 205" role="img" aria-label="畢氏定理與坐標距離圖解">' +
    '<g class="vh" data-spot="pyth">' +
      '<rect x="26" y="42" width="42" height="68" fill="#dbeafe" stroke="#2d7ff9" stroke-width="1.5"/>' +
      '<text x="47" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#20509e">a²</text>' +
      '<rect x="68" y="110" width="90" height="40" fill="#d1fae5" stroke="#159a6c" stroke-width="1.5"/>' +
      '<text x="113" y="135" text-anchor="middle" font-size="11" font-weight="800" fill="#0d5c42">b²</text>' +
      '<polygon points="68,42 68,110 158,110" fill="#fff3d6" stroke="#b97e00" stroke-width="2.5"/>' +
      '<rect x="68" y="98" width="12" height="12" fill="none" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="126" y="68" font-size="12" font-weight="800" fill="#a32418">c（斜邊）</text>' +
      '<text x="95" y="176" text-anchor="middle" font-size="12" font-weight="800" fill="#22304d">a² ＋ b² ＝ c²</text>' +
      '<circle class="vh-dot" cx="152" cy="36" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="152" y="40" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="tri">' +
      '<rect x="184" y="16" width="144" height="78" rx="10" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="256" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#a32418">常見畢氏數組</text>' +
      '<text x="256" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">3-4-5 ｜ 5-12-13</text>' +
      '<text x="256" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">7-24-25 ｜ 8-15-17</text>' +
      '<circle class="vh-dot" cx="318" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="dist">' +
      '<rect x="184" y="106" width="144" height="82" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="256" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">坐標兩點距離</text>' +
      '<text x="256" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">d ＝ √(Δx² ＋ Δy²)</text>' +
      '<text x="256" y="170" text-anchor="middle" font-size="10.5" fill="#5a6a8a">橫差與直差當兩股</text>' +
      '<circle class="vh-dot" cx="318" cy="114" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="118" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:5'] = {
  title: '點點看：因式分解第一招——提公因式與公式法',
  def: 'gcf',
  spots: {
    gcf: ['第一步永遠先「提公因式」', '把每一項共有的數字或字母因式（含符號）提出到括號外。若兩項只差一個負號，如 (b－a) ＝ -(a－b)，先變號再提！'],
    group: ['四項式：分組提公因式', '當四項沒有共同因式時，試著「兩兩分組」或「三一分組（湊完全平方再平方差）」，分組後就會出現新的公因式。'],
    form: ['逆用乘法公式：平方差與完全平方式', '兩項相減且皆為平方 → 用平方差 a²－b² ＝ (a＋b)(a－b)；三項頭尾為平方且中間是 ±2ab → 用完全平方式 (a±b)²。']
  },
  svg: '<svg viewBox="0 0 340 195" role="img" aria-label="提公因式與公式法因式分解圖解">' +
    '<g class="vh" data-spot="gcf">' +
      '<rect x="12" y="14" width="316" height="58" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="170" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">Step 1：先提公因式（注意 (b－a) ＝ -(a－b) 變號）</text>' +
      '<text x="170" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">x(a－b) ＋ y(b－a) ＝ (a－b)(x－y)</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="group">' +
      '<rect x="12" y="84" width="152" height="96" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="88" y="106" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d5c42">四項分組分解</text>' +
      '<text x="88" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">ab＋ac ＋ bd＋cd</text>' +
      '<text x="88" y="150" text-anchor="middle" font-size="11" font-weight="800" fill="#0d5c42">＝ (a＋d)(b＋c)</text>' +
      '<text x="88" y="168" text-anchor="middle" font-size="10" fill="#5a6a8a">二二分組或三一分組</text>' +
      '<circle class="vh-dot" cx="154" cy="92" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="96" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="form">' +
      '<rect x="176" y="84" width="152" height="96" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="252" y="106" text-anchor="middle" font-size="12.5" font-weight="800" fill="#8a4d00">逆用乘法公式</text>' +
      '<text x="252" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">a²－b² ＝ (a＋b)(a－b)</text>' +
      '<text x="252" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">a²±2ab＋b² ＝ (a±b)²</text>' +
      '<text x="252" y="168" text-anchor="middle" font-size="10" fill="#5a6a8a">記得分解到不能再分</text>' +
      '<circle class="vh-dot" cx="318" cy="92" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="96" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:6'] = {
  title: '點點看：十字交乘法分解 x² － 5x ＋ 6',
  def: 'cross',
  spots: {
    split: ['拆頭拆尾：左欄乘出二次項，右欄乘出常數項', '二次項係數拆成直排（x × x ＝ x²），常數項拆成直排（(-2) × (-3) ＝ +6）。注意常數為正時，兩數「同正或同負」！'],
    cross: ['交叉相乘再相加 ＝ 中間一次項', '斜對角相乘：(-3x) ＋ (-2x) ＝ -5x，剛好等於中間的一次項！若不等於，就換另一組因數或交換上下位置再試。'],
    write: ['橫著寫出答案：(x － 2)(x － 3)', '驗算成功後，記住口訣「交叉相乘、橫著寫」！上排橫寫 (x－2)，下排橫寫 (x－3)。']
  },
  svg: '<svg viewBox="0 0 340 200" role="img" aria-label="十字交乘法圖解">' +
    '<text x="170" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#22304d">分解：x² － 5x ＋ 6</text>' +
    '<g class="vh" data-spot="split">' +
      '<rect x="52" y="42" width="46" height="90" rx="8" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="75" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="#20509e">x</text>' +
      '<text x="75" y="114" text-anchor="middle" font-size="16" font-weight="800" fill="#20509e">x</text>' +
      '<rect x="172" y="42" width="54" height="90" rx="8" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="199" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="#0d5c42">－2</text>' +
      '<text x="199" y="114" text-anchor="middle" font-size="16" font-weight="800" fill="#0d5c42">－3</text>' +
      '<circle class="vh-dot" cx="56" cy="46" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="56" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="cross">' +
      '<line x1="98" y1="66" x2="172" y2="108" stroke="#d6455b" stroke-width="2.5"/>' +
      '<line x1="98" y1="108" x2="172" y2="66" stroke="#d6455b" stroke-width="2.5"/>' +
      '<rect x="240" y="54" width="88" height="66" rx="8" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="284" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a32418">(-3x)+(-2x)</text>' +
      '<text x="284" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#a32418">＝ －5x ✓</text>' +
      '<circle class="vh-dot" cx="320" cy="60" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="320" y="64" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="write">' +
      '<rect x="42" y="146" width="256" height="40" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="170" y="171" text-anchor="middle" font-size="13" font-weight="800" fill="#8a4d00">橫著寫結果：(x － 2)(x － 3)</text>' +
      '<circle class="vh-dot" cx="290" cy="152" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="290" y="156" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:7'] = {
  title: '點點看：解一元二次方程式（因式分解與配方法）',
  def: 'comp',
  spots: {
    zero: ['因式分解法：先移項使右邊為 0（A · B ＝ 0）', '兩數相乘為 0，則至少有一數為 0（A ＝ 0 或 B ＝ 0）。千萬不可兩邊同時約掉含有 x 的因式，否則會漏掉根！'],
    comp: ['配方法幾何意義：補上「一次項係數一半的平方」', '把 x² ＋ 6x 分成 x² 與兩個 3x 的長條，右下角缺一塊 3×3 ＝ 9！左右同加 (6/2)² ＝ 9，就能配成 (x＋3)²。'],
    root: ['開平方法：(x ＋ p)² ＝ k → x ＋ p ＝ ±√k', '配成完全平方後，等號兩邊開平方根，記得右邊要加上「±」兩個正負根！若 k ＜ 0 則無實數解。']
  },
  svg: '<svg viewBox="0 0 340 202" role="img" aria-label="配方法幾何拼補與因式分解圖解">' +
    '<g class="vh" data-spot="comp">' +
      '<rect x="18" y="20" width="76" height="76" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="56" y="63" text-anchor="middle" font-size="14" font-weight="800" fill="#20509e">x²</text>' +
      '<rect x="94" y="20" width="38" height="76" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="113" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">3x</text>' +
      '<rect x="18" y="96" width="76" height="38" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="56" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">3x</text>' +
      '<rect x="94" y="96" width="38" height="38" fill="#fff3d6" stroke="#e08a00" stroke-width="2" stroke-dasharray="4 2"/>' +
      '<text x="113" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">＋9</text>' +
      '<text x="75" y="156" text-anchor="middle" font-size="11.5" font-weight="800" fill="#8a4d00">補 (6÷2)² ＝ 9</text>' +
      '<circle class="vh-dot" cx="128" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="128" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="zero">' +
      '<rect x="164" y="18" width="164" height="78" rx="10" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="246" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#a32418">因式分解法</text>' +
      '<text x="246" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">A · B ＝ 0 → A=0 或 B=0</text>' +
      '<text x="246" y="82" text-anchor="middle" font-size="10.5" fill="#5a6a8a">禁隨意消去含 x 因式</text>' +
      '<circle class="vh-dot" cx="318" cy="26" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="root">' +
      '<rect x="164" y="108" width="164" height="78" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="246" y="130" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d5c42">開平方求兩根</text>' +
      '<text x="246" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">(x＋3)² ＝ 16</text>' +
      '<text x="246" y="172" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d5c42">x＋3 ＝ ±4 → x＝1,-7</text>' +
      '<circle class="vh-dot" cx="318" cy="116" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="120" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:8'] = {
  title: '點點看：公式解與判別式 b² － 4ac 三種解',
  def: 'form',
  spots: {
    form: ['萬用公式解：x ＝ (-b ± √(b² － 4ac)) / 2a', '將方程式整理成 ax² ＋ bx ＋ c ＝ 0（a ≠ 0）後直接代入係數 a、b、c，任何一元二次方程式都能解！'],
    disc: ['判別式 D ＝ b² － 4ac 決定根的個數', 'D ＞ 0：兩相異實根；D ＝ 0：兩相等實根（重根，x ＝ -b/2a）；D ＜ 0：無實數解（根號內為負）。'],
    app: ['應用問題：算出答案後一定要檢驗「合理性」', '長度、人數、年齡不能為負數；圍牆或道路寬度不能大於原本總長！不合題意的根必須捨去。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="一元二次公式解與判別式圖解">' +
    '<g class="vh" data-spot="form">' +
      '<rect x="12" y="14" width="316" height="64" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="170" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">一元二次方程式公式解（ax²＋bx＋c ＝ 0）</text>' +
      '<text x="170" y="58" text-anchor="middle" font-size="13.5" font-weight="800" fill="#22304d">x ＝ [ －b ± √(b² － 4ac) ] / 2a</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="disc">' +
      '<rect x="12" y="88" width="316" height="58" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="170" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">判別式 D ＝ b² － 4ac</text>' +
      '<text x="64" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">D＞0：兩相異根</text>' +
      '<text x="170" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#8a4d00">D＝0：重根</text>' +
      '<text x="276" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#a32418">D＜0：無實解</text>' +
      '<circle class="vh-dot" cx="318" cy="96" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="100" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="app">' +
      '<rect x="12" y="156" width="316" height="32" rx="8" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="170" y="177" text-anchor="middle" font-size="11.5" font-weight="800" fill="#a32418">應用題必做：驗算合理性（邊長／人數不可為負）</text>' +
      '<circle class="vh-dot" cx="318" cy="162" r="8" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="166" text-anchor="middle" font-size="10.5" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:9'] = {
  title: '點點看：等差數列階梯與等差級數梯形公式',
  def: 'seq',
  spots: {
    seq: ['等差數列：aₙ ＝ a₁ ＋ (n － 1)d', '每往後一項就固定加上公差 d（d 可正可負可為 0）。從第 1 項走到第 n 項，總共跨了 (n － 1) 步！'],
    mid: ['等差中項：若 a, b, c 成等差，則 b ＝ (a ＋ c) / 2', '中間項等於前後兩項的平均數！利用等差中項，對稱相加的兩項和都相等（如 a₁＋aₙ ＝ a₂＋aₙ₋₁）。'],
    sum: ['等差級數和：Sₙ ＝ n(a₁ ＋ aₙ) / 2', '把階梯倒過來拼成一個長方形（或想成梯形面積）：上底 a₁、下底 aₙ、高 n，乘起來除以 2！']
  },
  svg: '<svg viewBox="0 0 340 202" role="img" aria-label="等差數列與等差級數圖解">' +
    '<g class="vh" data-spot="seq">' +
      '<rect x="20" y="96" width="34" height="22" fill="#dbeafe" stroke="#2d7ff9" stroke-width="1.5"/>' +
      '<rect x="58" y="76" width="34" height="42" fill="#dbeafe" stroke="#2d7ff9" stroke-width="1.5"/>' +
      '<rect x="96" y="56" width="34" height="62" fill="#dbeafe" stroke="#2d7ff9" stroke-width="1.5"/>' +
      '<rect x="134" y="36" width="34" height="82" fill="#dbeafe" stroke="#2d7ff9" stroke-width="1.5"/>' +
      '<text x="37" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">a₁</text>' +
      '<text x="75" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">a₂</text>' +
      '<text x="113" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">a₃</text>' +
      '<text x="151" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">a₄</text>' +
      '<text x="94" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">每階固定 ＋d</text>' +
      '<circle class="vh-dot" cx="158" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="158" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="mid">' +
      '<rect x="184" y="16" width="144" height="72" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="256" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">等差中項</text>' +
      '<text x="256" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">b ＝ (a ＋ c) / 2</text>' +
      '<text x="256" y="78" text-anchor="middle" font-size="10.5" fill="#5a6a8a">頭尾對稱和相等</text>' +
      '<circle class="vh-dot" cx="318" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="sum">' +
      '<rect x="184" y="98" width="144" height="88" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="256" y="120" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">等差級數和</text>' +
      '<text x="256" y="142" text-anchor="middle" font-size="11.5" font-weight="800" fill="#22304d">Sₙ ＝ n(a₁＋aₙ) / 2</text>' +
      '<text x="256" y="164" text-anchor="middle" font-size="10.5" fill="#5a6a8a">＝ n × 中間項(奇數項)</text>' +
      '<circle class="vh-dot" cx="318" cy="106" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="110" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:10'] = {
  title: '點點看：線型函數 y ＝ ax ＋ b 與斜率方向',
  def: 'pos',
  spots: {
    pos: ['a ＞ 0：直線由左下往右上爬升', 'x 每增加 1，y 就增加 a。b 是與 y 軸的交點 (0, b)；若 b ＝ 0，直線通過原點 (0, 0)。'],
    neg: ['a ＜ 0：直線由左上往右下下降', 'a 為負數時，x 越大、y 反而越小（遞減）。將兩組已知點代入 y ＝ ax ＋ b 解聯立，即可求直線方程式。'],
    constf: ['a ＝ 0：常數函數 y ＝ b（水平線）', '不論 x 是多少，y 永遠等於 b，圖形是一條平行 x 軸的水平線。']
  },
  svg: '<svg viewBox="0 0 340 200" role="img" aria-label="線型函數圖形斜率方向圖解">' +
    '<line x1="28" y1="100" x2="176" y2="100" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<line x1="102" y1="20" x2="102" y2="180" stroke="#94a3b8" stroke-width="1.5"/>' +
    '<text x="172" y="114" font-size="11" fill="#64748b">x</text><text x="108" y="28" font-size="11" fill="#64748b">y</text>' +
    '<g class="vh" data-spot="pos">' +
      '<line x1="42" y1="158" x2="162" y2="38" stroke="#2d7ff9" stroke-width="3"/>' +
      '<rect x="190" y="16" width="138" height="50" rx="8" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="259" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">a ＞ 0（右上斜）</text>' +
      '<text x="259" y="55" text-anchor="middle" font-size="10.5" fill="#22304d">x 增 y 增・交 y 軸 (0,b)</text>' +
      '<circle class="vh-dot" cx="318" cy="24" r="8" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="28" text-anchor="middle" font-size="10.5" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="neg">' +
      '<line x1="42" y1="42" x2="162" y2="162" stroke="#d6455b" stroke-width="3"/>' +
      '<rect x="190" y="76" width="138" height="50" rx="8" fill="#ffe4e6" stroke="#d6455b" stroke-width="2"/>' +
      '<text x="259" y="97" text-anchor="middle" font-size="12" font-weight="800" fill="#a32418">a ＜ 0（右下斜）</text>' +
      '<text x="259" y="115" text-anchor="middle" font-size="10.5" fill="#22304d">x 增 y 減・兩點定一直線</text>' +
      '<circle class="vh-dot" cx="318" cy="84" r="8" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="88" text-anchor="middle" font-size="10.5" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="constf">' +
      '<line x1="36" y1="68" x2="168" y2="68" stroke="#159a6c" stroke-width="2.5" stroke-dasharray="6 3"/>' +
      '<rect x="190" y="136" width="138" height="50" rx="8" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="259" y="157" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">a ＝ 0（水平線）</text>' +
      '<text x="259" y="175" text-anchor="middle" font-size="10.5" fill="#22304d">常數函數 y ＝ b</text>' +
      '<circle class="vh-dot" cx="318" cy="144" r="8" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="148" text-anchor="middle" font-size="10.5" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g8-math:11'] = {
  title: '點點看：三角形全等性質與平行四邊形',
  def: 'cong',
  spots: {
    cong: ['五大三角形全等性質：SSS、SAS、ASA、AAS、RHS', '注意：「SSA」與「AAA」不能保證全等！RHS 專指直角三角形的「斜邊(H)與一股(S)相等」。'],
    ineq: ['三角形邊角關係：兩邊和大於第三邊・大邊對大角', '任意兩邊長之和必大於第三邊（|a－b| ＜ c ＜ a＋b）；同一三角形內，較大的邊對著較大的角。'],
    para: ['平行四邊形四大性質：對邊、對角、對角線', '對邊平行且等長；對角相等、鄰角互補；兩條對角線「互相平分」（但不一定相等或垂直！）。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="三角形全等與平行四邊形圖解">' +
    '<g class="vh" data-spot="cong">' +
      '<polygon points="30,86 78,24 126,86" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="78" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#20509e">全等</text>' +
      '<text x="78" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#20509e">SSS/SAS/ASA/AAS/RHS</text>' +
      '<text x="78" y="120" text-anchor="middle" font-size="10" fill="#a32418">禁 SSA・AAA</text>' +
      '<circle class="vh-dot" cx="122" cy="28" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="122" y="32" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="ineq">' +
      '<rect x="12" y="132" width="152" height="54" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="88" y="153" text-anchor="middle" font-size="11.5" font-weight="800" fill="#8a4d00">邊角關係</text>' +
      '<text x="88" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#22304d">兩邊和＞第三邊・大邊對大角</text>' +
      '<circle class="vh-dot" cx="154" cy="140" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="144" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="para">' +
      '<rect x="176" y="16" width="152" height="170" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<polygon points="212,48 308,48 290,98 194,98" fill="#fff" stroke="#159a6c" stroke-width="2"/>' +
      '<line x1="212" y1="48" x2="290" y2="98" stroke="#159a6c" stroke-width="1.2" stroke-dasharray="4 2"/>' +
      '<line x1="308" y1="48" x2="194" y2="98" stroke="#159a6c" stroke-width="1.2" stroke-dasharray="4 2"/>' +
      '<text x="252" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">平行四邊形</text>' +
      '<text x="252" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#22304d">對邊等長平行・對角相等</text>' +
      '<text x="252" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d5c42">對角線互相平分</text>' +
      '<circle class="vh-dot" cx="318" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};
