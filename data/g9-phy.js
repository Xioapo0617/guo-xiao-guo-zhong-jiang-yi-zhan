window.UNIT_DATA9 = window.UNIT_DATA9 || {};
window.UNIT_DATA9.phy = [
  {
    t: "直線運動、速率速度與 x-t / v-t 圖形",
    code: "Ba-IV-1、Ja-IV-1",
    lec: "<div class='concept'><h3>觀念一：路徑長 vs 位移、速率 vs 速度</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>描述物體位置變化有兩組重要物理量：<br>1. <b>路徑長（純量，沒有方向）</b>：物體實際走過的總軌跡長度，永遠 <span class='math' data-tex='\\ge 0'></span>；<b>位移（向量，有方向）</b>：只看「<b>終點位置 − 起點位置</b>」（<span class='math' data-tex='\\Delta x = x_2 - x_1'></span>），有正負號代表方向，若繞一圈回到原點，位移就是 <b><span class='math' data-tex='0'></span></b>！<br>2. <b>平均速率</b> <span class='math' data-tex='= \\frac{\\text{路徑長}}{\\text{時間}}'></span>；<b>平均速度</b> <span class='math' data-tex='= \\frac{\\text{位移}}{\\text{時間}}'></span>（有方向！）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>在 400 公尺操場跑完一整圈回到起跑線，共花了 80 秒：你的路徑長是 400 公尺，平均速率 <span class='math' data-tex='= 400\\div 80 = 5\\ \\text{m/s}'></span>；但因為回到原點，位移為 <span class='math' data-tex='0'></span>，所以平均速度也是 <b><span class='math' data-tex='0'></span></b>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：小明先向東走 40 公尺，再向西走 10 公尺，共花 10 秒。求平均速率與平均速度。</p><p><b>詳解：</b>路徑長 <span class='math' data-tex='= 40 + 10 = 50'></span> 公尺，平均速率 <span class='math' data-tex='= 50 \\div 10 = 5\\ \\text{m/s}'></span>；位移 <span class='math' data-tex='= +40 - 10 = +30'></span> 公尺（向東），平均速度 <span class='math' data-tex='= 30 \\div 10 = 3\\ \\text{m/s}'></span>（向東）。</p><div class='formula-box'><span class='math' data-tex='\\text{平均速率}=\\frac{\\text{路徑長}}{\\Delta t},\\quad \\text{平均速度}=\\frac{\\text{位移}}{\\Delta t}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算「去回平均速率」時，直接把去程速率和回程速率相加除以 2！大錯特錯！例如去程 <span class='math' data-tex='60\\ \\text{km/h}'></span>、回程 <span class='math' data-tex='40\\ \\text{km/h}'></span>，因為兩趟花的時間不同，必須用「<b>總路徑長 ÷ 總時間</b>」算（調和平均為 <span class='math' data-tex='48\\ \\text{km/h}'></span>，不是 50！）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>路徑長不折返扣減，位移只看起點到終點；去回平均速率要用「總路徑長÷總時間」。</p></div></div>"
      + "<div class='concept'><h3>觀念二：位置－時間圖（<span class='math' data-tex='x-t'></span> 圖）的判讀</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>在 <span class='math' data-tex='x-t'></span> 圖（縱軸為位置 <span class='math' data-tex='x'></span>、橫軸為時間 <span class='math' data-tex='t'></span>）中，我們只看兩件事：<br>1. <b>圖形的傾斜程度（斜率）＝速度</b>：斜直線代表<b>等速度運動</b>；越陡速度越快；往右上斜表示向正方向移動，往右下斜表示折返向負方向移動；<b>水平線代表靜止不動</b>（速度為 0）！<br>2. <b>兩條線的交點</b>：代表兩物體在該時刻「<b>相遇（位置相同）</b>」，並不是速度相同！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>如果 <span class='math' data-tex='x-t'></span> 圖是一條從 <span class='math' data-tex='(0,0)'></span> 往上爬、到 <span class='math' data-tex='t=5'></span> 變成水平線、到 <span class='math' data-tex='t=8'></span> 又往下掉回 <span class='math' data-tex='x=0'></span>：代表你先離家出發、中途停下來休息 3 秒、最後折返回家！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：甲車的 <span class='math' data-tex='x-t'></span> 圖為通過 <span class='math' data-tex='(0, 10)'></span> 與 <span class='math' data-tex='(4, 30)'></span> 的斜直線，求甲車的速度。</p><p><b>詳解：</b>速度＝位置變化量÷時間變化量 <span class='math' data-tex='= \\frac{30 - 10}{4 - 0} = 5\\ \\text{m/s}'></span>（注意 <span class='math' data-tex='(0,10)'></span> 代表起點在 <span class='math' data-tex='x=10'></span>，不能直接用 <span class='math' data-tex='30\\div 4'></span>！）。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把 <span class='math' data-tex='x-t'></span> 圖的水平線當成「等速度運動」，其實 <span class='math' data-tex='x-t'></span> 圖的水平線表示位置沒變，是<b>靜止</b>！在 <span class='math' data-tex='v-t'></span> 圖裡水平線才是等速度！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='x-t'></span> 圖：斜率＝速度、水平線＝靜止、交點＝相遇、轉折向反方向＝折返。</p></div></div>"
      + "<div class='concept'><h3>觀念三：速度－時間圖（<span class='math' data-tex='v-t'></span> 圖）與打點計時器</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>在 <span class='math' data-tex='v-t'></span> 圖（縱軸為速度 <span class='math' data-tex='v'></span>、橫軸為時間 <span class='math' data-tex='t'></span>）中：<br>1. <b>水平線＝等速度運動</b>；斜直線＝等加速度運動；<br>2. <b>圖線與時間軸所圍成的「面積」＝位移</b>（時間軸上方為正位移，下方為負位移／折返！）；<br>3. <b>圖線穿越時間軸（<span class='math' data-tex='v=0'></span> 的瞬間）＝物體折返（速度改變方向）</b>！<br>實驗室的<b>打點計時器</b>每固定時間打一個點（如 60 Hz 代表每秒打 60 點，間隔 <span class='math' data-tex='1/60'></span> 秒）：點距相等＝等速度；點距越來越大＝加速；點距越來越小＝減速。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>汽車在 <span class='math' data-tex='10\\ \\text{m/s}'></span> 等速行駛 5 秒，在 <span class='math' data-tex='v-t'></span> 圖上就是一個高 10、寬 5 的長方形，面積 <span class='math' data-tex='10\\times 5 = 50'></span> 公尺，剛好就是車子開的距離！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：物體從靜止開始作等加速運動，4 秒後速度達到 <span class='math' data-tex='12\\ \\text{m/s}'></span>，求這 4 秒內的位移。</p><p><b>詳解：</b>在 <span class='math' data-tex='v-t'></span> 圖上是一個底 4、高 12 的直角三角形，面積（位移）<span class='math' data-tex='= \\frac{1}{2} \\times 4 \\times 12 = 24'></span> 公尺。</p><div class='formula-box'><span class='math' data-tex='v-t\\text{ 圖圍成面積} = \\text{位移}\\ \\Delta x'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>問「總路徑長」時，直接把時間軸上方正面積減掉下方負面積！記住：<b>位移＝上面積 − 下面積</b>；<b>路徑長＝上面積 ＋ 下面積的絕對值</b>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='v-t'></span> 圖：水平＝等速、面積＝位移（路徑長全取正相加）、穿過 <span class='math' data-tex='t'></span> 軸＝折返。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Ba-IV-1 位置、位移與速度；Ja-IV-1 運動圖形判讀與實驗分析。</p></div></div>",
    P: [
      ["小明在邊長 100 公尺的正方形操場沿邊緣跑了完整兩圈回到起點，共花了 100 秒。請問他的平均速率與平均速度分別為何？", ["平均速率 8 m/s，平均速度 8 m/s", "平均速率 8 m/s，平均速度 0 m/s", "平均速率 0 m/s，平均速度 8 m/s", "平均速率 4 m/s，平均速度 0 m/s"], 1, "路徑長 = 100×4×2 = 800 公尺，平均速率 = 800÷100 = 8 m/s；回到起點位移為 0，故平均速度為 0 m/s。"],
      ["一輛汽車從甲地開往乙地，去程速率為 60 km/h，沿原路折返回甲地時速率為 40 km/h。請問來回一趟的平均速率為多少 km/h？", ["50", "48", "45", "52"], 1, "設單程距離為 120 km，去程花 2 小時、回程花 3 小時；總路徑 240 km ÷ 總時間 5 小時 = 48 km/h。"],
      ["在位置－時間（x-t）圖中，一條「水平直線」代表物體正在做什麼運動？", ["等速度運動", "等加速度運動", "靜止不動", "向負方向折返"], 2, "x-t 圖的水平線表示無論時間怎麼經過，位置 x 都沒有改變，代表物體處於靜止狀態。"],
      ["在速度－時間（v-t）圖中，圖線與時間軸所圍成的面積代表什麼物理量？", ["平均速度", "加速度", "位移", "質量"], 2, "v-t 圖中，速度乘以時間（面積）即為物體的位移大小。"],
      ["某打點計時器的頻率為 50 Hz，若紙帶上相鄰兩點間的距離越來越小，代表拉動紙帶的滑車正在做什麼運動？", ["等速度運動", "加速運動", "減速運動", "靜止不動"], 2, "打點計時器相鄰兩點時間間隔固定（1/50 秒），點距越來越小表示相同時間內走的距離變短，即正在減速。"],
      ["在 x-t 圖中，甲、乙兩車的圖線交於 (5, 20) 這一點，這代表在 t = 5 秒時兩車發生什麼事？", ["兩車速度剛好相等", "兩車加速度相同", "兩車恰好相遇（在同一位置）", "兩車同時靜止"], 2, "x-t 圖的交點代表在同一時間 t = 5 秒時，兩車的位置坐標皆為 x = 20，即兩車相遇。"]
    ],
    Q: [
      ["螞蟻在數線上從 x = -4 公分處出發，先向右移動到 x = +10 公分處，再向左移動到 x = +2 公分處。請問螞蟻的位移與路徑長分別為何？", ["位移 +6 公分、路徑長 22 公分", "位移 -6 公分、路徑長 22 公分", "位移 +6 公分、路徑長 6 公分", "位移 +14 公分、路徑長 20 公分"], 0, "位移 = 終點 - 起點 = (+2) - (-4) = +6 公分；路徑長 = 14 + 8 = 22 公分。"],
      ["某物體沿直線運動，其 v-t 圖為：0~4 秒速度由 0 等加速增至 10 m/s；4~8 秒維持 10 m/s 等速；8~10 秒等減速至 0。請問這 10 秒內物體共移動了多少公尺？", ["60 公尺", "70 公尺", "80 公尺", "100 公尺"], 1, "計算梯形面積：上底（4~8秒）= 4，下底 = 10，高 = 10，面積 = (4 + 10) × 10 ÷ 2 = 70 公尺。"],
      ["承上類情境：若物體的 v-t 圖在 t = 6 秒時，圖線從正速度區向下穿過時間軸（v = 0）進入負速度區，這代表 t = 6 秒瞬間物體發生什麼事？", ["回到出發點", "達到最大速度", "開始折返向反方向運動", "瞬間靜止再也不動"], 2, "v 的正負代表運動方向，當 v-t 圖線穿越 t 軸（v=0）由正變負時，代表物體減速停下並立刻朝反方向折返。"],
      ["甲、乙兩車同時同地同向出發，甲車的 x-t 圖是斜率較大的直線，乙車是斜率較小的直線。5 秒後兩車相距 25 公尺，若乙車速度為 8 m/s，則甲車速度為何？", ["13 m/s", "3 m/s", "10 m/s", "5 m/s"], 0, "甲斜率較大代表速度較快；5 秒後甲比乙多走 25 公尺，即每秒多走 25 ÷ 5 = 5 公尺，故甲車速度 = 8 + 5 = 13 m/s。"],
      ["打點計時器頻率為 20 Hz（每秒打 20 點），紙帶上依序標出 A、B、C 三點，測得 AB = 3 公分、BC = 3 公分，則滑車在這段期間的平均速度為多少 cm/s？", ["60 cm/s", "30 cm/s", "120 cm/s", "15 cm/s"], 0, "20 Hz 代表每相鄰兩點間隔時間為 1/20 = 0.05 秒；AB 間距離 3 公分，速度 = 3 ÷ 0.05 = 60 cm/s。"],
      ["下列哪一種運動狀態，物體的「平均速度大小」一定等於「平均速率」？", ["沿著圓形操場跑半圈", "沿著直線始終朝同一方向前進（不折返）", "先向東走 5 公尺再向西走 5 公尺", "在房間裡來回踱步"], 1, "只有當物體沿直線且「完全不折返」時，位移大小才會等於路徑長，此時平均速度大小才等於平均速率。"],
      ["一物體在 v-t 圖中，0~4 秒圍出時間軸上方三角形面積為 16，4~6 秒圍出時間軸下方三角形面積為 4。請問 0~6 秒的「位移」與「路徑長」分別為何？", ["位移 12、路徑長 20", "位移 20、路徑長 12", "位移 12、路徑長 12", "位移 20、路徑長 20"], 0, "時間軸上方為正位移 (+16)，下方為負位移 (-4)，故位移 = 16 - 4 = 12，路徑長 = 16 + 4 = 20。"],
      ["在 x-t 圖中，一條通過原點且向上彎曲（越來越陡）的拋物線，代表該物體的速度變化為何？", ["等速度運動", "速度越來越快（加速運動）", "速度越來越慢（減速運動）", "速度維持為零"], 1, "x-t 圖的斜率代表速度，線條越來越陡表示斜率越來越大，即速度越來越快。"]
    ]
  },
  {
    t: "加速度運動與自由落體",
    code: "Ba-IV-1、Ja-IV-2",
    lec: "<div class='concept'><h3>觀念一：加速度的定義、單位與正負意義</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p><b>加速度（<span class='math' data-tex='a'></span>）</b>描述「速度變化得有多快」，公式為：<span class='math' data-tex='a = \\frac{v_2 - v_1}{\\Delta t}'></span>（末速度減初速度除以經過時間），單位是 <b><span class='math' data-tex='\\text{m/s}^2'></span></b>（讀作每秒平方公尺）。<br>重要判讀：<b>加速還是減速，不能只看 <span class='math' data-tex='a'></span> 的正負，要看「速度 <span class='math' data-tex='v'></span> 與加速度 <span class='math' data-tex='a'></span> 是否同方向（同號）」</b>！<span class='math' data-tex='v'></span> 與 <span class='math' data-tex='a'></span> 同號（同正或同負）→ 越來越快；<span class='math' data-tex='v'></span> 與 <span class='math' data-tex='a'></span> 異號（一正一負）→ 越來越慢（減速）！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>車子正在倒車（速度 <span class='math' data-tex='v = -10\\ \\text{m/s}'></span>，向負方向），這時你踩油門讓倒車速度變成 <span class='math' data-tex='-20\\ \\text{m/s}'></span>，加速度是負的，但車子卻是「越來越快」！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：跑車在 4 秒內速度由 <span class='math' data-tex='10\\ \\text{m/s}'></span> 均勻增加到 <span class='math' data-tex='30\\ \\text{m/s}'></span>，求平均加速度。</p><p><b>詳解：</b><span class='math' data-tex='a = \\frac{30 - 10}{4} = \\frac{20}{4} = 5\\ \\text{m/s}^2'></span>。</p><div class='formula-box'><span class='math' data-tex='a = \\frac{v - v_0}{t},\\quad v = v_0 + at'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為「速度為 0 的瞬間，加速度也一定是 0」！錯！把球垂直往上拋到最高點停住的瞬間，速度雖然是 <span class='math' data-tex='0'></span>，但重力依然往下拉，加速度仍然等於重力加速度 <span class='math' data-tex='g = 9.8\\ \\text{m/s}^2'></span>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='a = (v - v_0)/t'></span>；<span class='math' data-tex='v'></span> 與 <span class='math' data-tex='a'></span> 同號＝加速，異號＝減速；最高點 <span class='math' data-tex='v=0'></span> 但 <span class='math' data-tex='a \\neq 0'></span>。</p></div></div>"
      + "<div class='concept'><h3>觀念二：等加速度運動圖形與打點計時器求 <span class='math' data-tex='a'></span></h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>在 <span class='math' data-tex='v-t'></span> 圖中，<b>斜率＝加速度 <span class='math' data-tex='a'></span></b>！圖線越陡，加速度越大；水平線的斜率為 0，代表等速度運動（<span class='math' data-tex='a=0'></span>）。若要做等加速度運動計算，不需要死背一堆公式，只要畫出 <span class='math' data-tex='v-t'></span> 圖，用「斜率求 <span class='math' data-tex='a'></span>、梯形或三角形面積求位移 <span class='math' data-tex='\\Delta x'></span>」就能解決幾乎所有題目！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>打點計時器紙帶上每隔相同時間 <span class='math' data-tex='T'></span> 的距離分別是 <span class='math' data-tex='2\\text{ cm},\\ 5\\text{ cm},\\ 8\\text{ cm},\\ 11\\text{ cm}'></span>，每次都固定多 <span class='math' data-tex='3\\text{ cm}'></span>，這就是「等加速度運動」的鐵證（<span class='math' data-tex='\\Delta x = a T^2'></span>）！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：滑車作等加速度運動，相鄰兩段等時間間隔 <span class='math' data-tex='T=0.1'></span> 秒的位移分別為 <span class='math' data-tex='4\\text{ cm}'></span> 與 <span class='math' data-tex='7\\text{ cm}'></span>，求加速度 <span class='math' data-tex='a'></span>。</p><p><b>詳解：</b>兩段平均速度分別為 <span class='math' data-tex='4\\div 0.1 = 40\\text{ cm/s}'></span>（第 0.05 秒瞬時速度）與 <span class='math' data-tex='7\\div 0.1 = 70\\text{ cm/s}'></span>（第 0.15 秒瞬時速度），時間間隔 <span class='math' data-tex='0.1'></span> 秒，故 <span class='math' data-tex='a = \\frac{70-40}{0.1} = 300\\text{ cm/s}^2 = 3\\text{ m/s}^2'></span>！</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>直接拿「第 1 段的平均速度」當作第 0 秒初速度！切記：等加速度運動某段時間內的<b>平均速度</b>，剛好等於那段時間「<b>正中間時刻</b>」的瞬時速度！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='v-t'></span> 圖斜率＝<span class='math' data-tex='a'></span>；等加速度某段平均速度＝時間中點瞬時速度；<span class='math' data-tex='\\Delta x = aT^2'></span>。</p></div></div>"
      + "<div class='concept'><h3>觀念三：自由落體運動</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>物體只受地球重力作用、從靜止（<span class='math' data-tex='v_0=0'></span>）落下的運動稱為<b>自由落體</b>（忽略空氣阻力）。三大重點：<br>1. <b>重力加速度 <span class='math' data-tex='g \\approx 9.8\\ \\text{m/s}^2'></span></b>（考題常簡化為 <span class='math' data-tex='10\\ \\text{m/s}^2'></span>），方向永遠<b>鉛直向下</b>；<br>2. <b>落下快慢與物體質量無關</b>！在真空中，鐵球與羽毛同時從同一高度落下，會「<b>同時著地</b>」；<br>3. 第 <span class='math' data-tex='t'></span> 秒末速度 <span class='math' data-tex='v = gt'></span>，落下高度 <span class='math' data-tex='h = \\frac{1}{2}gt^2'></span>（因此第 1、2、3 秒落下的總距離比為 <span class='math' data-tex='1:4:9'></span>，每秒增加的距離比為 <span class='math' data-tex='1:3:5'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>在教室裡拿一張平放的紙和一塊橡皮擦一起放手，橡皮擦先著地不是因為它比較重，而是紙張受到較大的<b>空氣阻力</b>；如果把紙揉成小紙團減少空氣阻力，兩者就會幾乎同時著地！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：從高樓頂端靜止放下一顆石頭，忽略空氣阻力，經過 3 秒著地（設 <span class='math' data-tex='g=10\\ \\text{m/s}^2'></span>），求著地速度與樓高。</p><p><b>詳解：</b>著地速度 <span class='math' data-tex='v = 10 \\times 3 = 30\\ \\text{m/s}'></span>；樓高（<span class='math' data-tex='v-t'></span> 圖三角形面積）<span class='math' data-tex='= \\frac{1}{2} \\times 3 \\times 30 = 45'></span> 公尺。</p><div class='formula-box'><span class='math' data-tex='v = gt,\\quad h = \\frac{1}{2}gt^2'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為質量越重掉落越快！記住伽利略的比薩斜塔實驗：自由落體的加速度 <span class='math' data-tex='g'></span> 與物體質量大小完全無關。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>自由落體＝<span class='math' data-tex='v_0=0'></span>、等加速度 <span class='math' data-tex='g'></span> 向下；真空中輕重物同時著地；<span class='math' data-tex='h=\\frac{1}{2}gt^2'></span>。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Ba-IV-1 加速度與自由落體運動；Ja-IV-2 打點計時器分析。</p></div></div>",
    P: [
      ["一輛機車在 5 秒內速度由 4 m/s 均勻加速到 24 m/s，則此機車的平均加速度為多少 m/s²？", ["4", "5", "20", "2.8"], 0, "a = (v - v₀) / t = (24 - 4) / 5 = 20 / 5 = 4 m/s²。"],
      ["某汽車向正方向行駛（速度為 +20 m/s），煞車時產生 -4 m/s² 的加速度，請問經過幾秒後汽車會完全停下來？", ["4 秒", "5 秒", "10 秒", "80 秒"], 1, "停下來代表末速度 v = 0，由 0 = 20 + (-4)t，解得 t = 5 秒。"],
      ["將一顆棒球鉛直向上拋出，當球到達最高點停住的那一瞬間，關於球的速度與加速度，下列何者正確？", ["速度為 0，加速度為 0", "速度為 0，加速度為 9.8 m/s² 向下", "速度不為 0，加速度為 0", "速度向上，加速度向上"], 1, "最高點瞬間停止故速度為 0，但地球重力持續向下吸引，因此加速度仍為重力加速度 9.8 m/s² 向下。"],
      ["在沒有空氣阻力的真空管中，將一顆 10 公斤的鐵球與一片 1 公克的羽毛從同一高度同時靜止釋放，結果為何？", ["鐵球先著地", "羽毛先著地", "兩者同時著地，且著地速度相同", "鐵球加速度較大"], 2, "自由落體加速度 g 與物體質量無關，在無空氣阻力下，兩者同時釋放必同時著地。"],
      ["一物體從高處靜止自由落下（設 g = 10 m/s²），經過 4 秒後著地，則物體落下的高度為多少公尺？", ["20 公尺", "40 公尺", "80 公尺", "160 公尺"], 2, "h = (1/2)gt² = (1/2) × 10 × 4² = 80 公尺（或末速 v = 40，三角形面積 4×40÷2 = 80）。"],
      ["當物體的速度 v 為 -15 m/s，加速度 a 為 -3 m/s² 時，此物體的運動狀態為何？", ["朝負方向越來越慢", "朝負方向越來越快", "朝正方向越來越慢", "做等速度運動"], 1, "速度與加速度同為負號（同方向），表示負方向的速率正在不斷增加，即朝負方向越來越快。"]
    ],
    Q: [
      ["在 v-t 圖中，甲、乙兩車皆由靜止開始做等加速度運動，若甲車的圖線比乙車更陡峭，代表什麼意義？", ["甲車的質量較大", "甲車的加速度較大", "乙車跑得比較遠", "甲車一開始速度就比乙車快"], 1, "v-t 圖的斜率代表加速度，線條越陡峭代表斜率越大，即加速度越大。"],
      ["一靜止滑車做等加速度直線運動，第 1 秒內走了 3 公尺，請問第 2 秒內（t = 1s 到 t = 2s）會走幾公尺？", ["3 公尺", "6 公尺", "9 公尺", "12 公尺"], 2, "從靜止開始的等加速度運動，各連續相等時間內的位移比為 1 : 3 : 5 : ...。第 1 秒走 3 公尺，第 2 秒會走 3 × 3 = 9 公尺。"],
      ["某打點計時器打出的紙帶，每隔 0.1 秒取一段，測得連續三段距離分別為 4 cm、8 cm、12 cm，則此運動的加速度大小為多少 m/s²？", ["0.4 m/s²", "4 m/s²", "40 m/s²", "0.04 m/s²"], 1, "相鄰兩段距離差 Δx = 4 cm = 0.04 m，時間間隔 T = 0.1 s，由 Δx = aT² 得 0.04 = a(0.1)² → a = 4 m/s²。"],
      ["下列哪一個 v-t 圖的運動過程代表「先等加速前進，再等速前進，最後等減速停止」？", ["斜率正的直線 → 水平線 → 斜率負的直線直到 v=0", "斜率負的直線 → 水平線 → 斜率正的直線", "三段都是水平線", "三段都是同一條斜直線"], 0, "等加速為正斜率直線、等速為水平線、等減速停止為負斜率直線直到與時間軸相交（v=0）。"],
      ["一顆石頭自由落體落下（g = 9.8 m/s²），在落下過程中第 1 秒末與第 3 秒末的加速度大小比為何？", ["1 : 3", "1 : 9", "1 : 1", "3 : 1"], 2, "自由落體屬於「等加速度運動」，全程加速度都固定為 g = 9.8 m/s²，故比為 1 : 1。"],
      ["汽車在高速公路上以 30 m/s 行駛，發現前方路況緊急煞車，在 6 秒內等減速停下，則煞車期間汽車滑行了多少公尺？", ["180 公尺", "90 公尺", "45 公尺", "60 公尺"], 1, "畫出 v-t 圖為底 6、高 30 的直角三角形，位移面積 = 6 × 30 ÷ 2 = 90 公尺。"],
      ["關於「等速度運動」與「等加速度運動」的比較，下列敘述何者正確？", ["等速度運動的加速度為零；等加速度運動的速度固定不變", "等加速度運動的加速度大小與方向皆維持固定（且不為零）", "做等速度運動的物體一定會轉彎", "做等加速度運動的物體路徑一定會變成圓形"], 1, "等加速度運動的速度會隨時間均勻改變，但其「加速度的大小與方向」保持固定。"],
      ["從離地 20 公尺的陽台靜止放下一顆鐵球（設 g = 10 m/s²，不計空氣阻力），鐵球經過幾秒會撞到地面？", ["1 秒", "2 秒", "4 秒", "20 秒"], 1, "代入 h = (1/2)gt² → 20 = (1/2) × 10 × t² = 5t² → t² = 4，故 t = 2 秒。"]
    ]
  },
  {
    t: "牛頓三大運動定律與圓周運動／萬有引力",
    code: "Ba-IV-2、Ba-IV-3",
    lec: "<div class='concept'><h3>觀念一：牛頓第一運動定律（慣性定律）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p><b>牛頓第一運動定律（慣性定律）</b>：當物體所受<b>合力為零（<span class='math' data-tex='\\Sigma F = 0'></span>）</b>時，「<b>靜者恆靜，動者恆作等速度直線運動</b>」！物體維持原本運動狀態的性質稱為<b>慣性</b>。<b>慣性大小只與「質量」有關</b>（質量越大、慣性越大，越難推動也越難煞住），與速度無關！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>搭公車時司機突然緊急煞車，乘客身體會往前傾；公車突然往前加速，乘客會往後仰；拍打棉被把灰塵抖掉，全都是「慣性」在作祟！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一顆重量 50 牛頓的石頭在光滑無摩擦的水平冰面上，以 <span class='math' data-tex='10\\ \\text{m/s}'></span> 等速度直線滑行，請問維持它等速滑行需要多少牛頓的水平推力？</p><p><b>詳解：</b><b><span class='math' data-tex='0'></span> 牛頓</b>！因為在無摩擦情況下，不需要任何推力，物體靠慣性就會永遠作等速度直線運動！</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>直覺認為「物體在等速度運動，代表一定有一個往前的力推著它」！其實物體只要「合力為零」就能等速前進，有摩擦力時推力才需要等於摩擦力來抵銷。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>合力＝0 → 靜止或等速度直線運動；慣性只看質量（質量大慣性大）。</p></div></div>"
      + "<div class='concept'><h3>觀念二：牛頓第二與第三運動定律（<span class='math' data-tex='F=ma'></span> 與作用力反作用力）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>1. <b>牛頓第二運動定律</b>：<span class='math' data-tex='F_{\\text{合}} = m \\times a'></span>（<span class='math' data-tex='F'></span> 用牛頓 <span class='math' data-tex='\\text{N}'></span>，<span class='math' data-tex='m'></span> 必用<b>公斤 <span class='math' data-tex='\\text{kg}'></span></b>，<span class='math' data-tex='a'></span> 用 <span class='math' data-tex='\\text{m/s}^2'></span>）。<span class='math' data-tex='1\\ \\text{kgw} = 9.8\\ \\text{N}'></span>；重量 <span class='math' data-tex='W = mg'></span>。<br>2. <b>牛頓第三運動定律（作用力與反作用力）</b>：甲給乙一個力，乙同時給甲一個<b>大小相等、方向相反、在同一直線上</b>的反作用力。兩者<b>「同時發生、同時消失、作用在不同物體上，因此絕對不會互相抵銷」</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>火箭噴出高溫氣體向下推（作用力），氣體同時向上推火箭升空（反作用力）；划船時槳向後推水，水就向前推船！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：質量 2 公斤的木塊放在光滑水平面上，受 10 牛頓水平向右的力作用，求加速度；若改用 <span class='math' data-tex='20\\ \\text{N}'></span> 的力但地面有 <span class='math' data-tex='4\\ \\text{N}'></span> 摩擦力，加速度為何？</p><p><b>詳解：</b>光滑面：<span class='math' data-tex='a = 10 \\div 2 = 5\\ \\text{m/s}^2'></span>；有摩擦時先算合力 <span class='math' data-tex='20 - 4 = 16\\ \\text{N}'></span>，故 <span class='math' data-tex='a = 16 \\div 2 = 8\\ \\text{m/s}^2'></span>。</p><div class='formula-box'><span class='math' data-tex='F_{\\text{合}} = ma,\\quad W = mg,\\quad F_{A\\to B} = -F_{B\\to A}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 拿「兩力平衡」當成「作用力與反作用力」！分辨鐵則：<b>兩力平衡作用在「同一物體」上（如書本所受的重力與桌面支撐力）；作用力與反作用力作用在「兩個不同物體」上（如書壓桌面 vs 桌面頂書）</b>！<br>2. 代入 <span class='math' data-tex='F=ma'></span> 時質量忘了把公克換算成公斤！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='F_{\\text{合}}=ma'></span>（<span class='math' data-tex='m'></span> 用 kg）；作用力與反作用力作用于不同物體、永不抵銷；兩力平衡作用於同物體。</p></div></div>"
      + "<div class='concept'><h3>觀念三：等速率圓周運動與萬有引力</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>1. <b>等速率圓周運動</b>：物體繞圓周作等速率運動時，雖然「速率」不變，但「速度方向」每時每刻都在改變，所以<b>不是等速度運動，一定需要一個永遠指向圓心的「向心力」</b>（加速度方向也永遠指向圓心！）。一旦向心力突然消失（如繩子斷掉），物體會沿著當時的「<b>切線方向</b>」飛出去！<br>2. <b>萬有引力定律</b>：宇宙中任何兩個有質量的物體之間都有互相吸引的力：<span class='math' data-tex='F \\propto \\frac{M m}{r^2}'></span>，與<b>兩物體質量乘積成正比</b>，與<b>距離平方成反比</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>雨天撐傘快速旋轉時，傘緣的水滴離開傘面後是沿著「切線方向」飛出去；地球繞太陽公轉的向心力，就是太陽與地球之間的「萬有引力」提供的！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：原本兩星球距離為 <span class='math' data-tex='r'></span>，萬有引力為 <span class='math' data-tex='F'></span>。若兩星球距離增為原來的 3 倍，且其中一顆星球質量增為 2 倍，新的萬有引力為多少？</p><p><b>詳解：</b>質量乘積變 2 倍、距離平方變 <span class='math' data-tex='3^2=9'></span> 倍，故新引力 <span class='math' data-tex='= \\frac{2}{9}F'></span>。</p><div class='formula-box'><span class='math' data-tex='F = \\frac{GMm}{r^2}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為等速率圓周運動是「合力為零」的平衡狀態，或以為繩子斷掉時物體會沿半徑朝外飛出！切記：圓周運動永遠有向心加速度，斷線後是沿<b>切線方向</b>飛出。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>圓周運動需要向心力（指向圓心），斷線沿切線飛出；萬有引力與質量乘積成正比、距離平方成反比。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Ba-IV-2 牛頓三大運動定律；Ba-IV-3 圓周運動與萬有引力。</p></div></div>",
    P: [
      ["下列哪一種現象與「牛頓第一運動定律（慣性）」最沒有直接關係？", ["公車突然煞車時，乘客身體往前傾", "拍打棉被時，灰塵與棉被分離掉落", "在太空無重力環境下，火箭噴出氣體向前加速", "甩動雨傘時，傘上的水滴沿切線飛出"], 2, "火箭噴氣加速是利用「作用力與反作用力（牛頓第三定律）」；其餘三項皆為慣性現象。"],
      ["質量 4 公斤的物體放在水平桌面上，受 18 牛頓水平力推動，若地面給予 6 牛頓的摩擦力，則物體的加速度為多少 m/s²？", ["4.5", "3", "6", "1.5"], 1, "合力 F = 18 - 6 = 12 N，由 F = ma 得 12 = 4 × a，故 a = 3 m/s²。"],
      ["書本靜止平放在水平桌面上，請問「書本所受的地球重力」其反作用力是什麼？", ["桌面支撐書本的力", "書本向下壓桌面的力", "書本吸引地球的萬有引力", "桌子的重量"], 2, "「地球吸引書本」的反作用力是「書本吸引地球」（兩物體互換）；桌面支撐書本的力則與重力互為「兩力平衡」。"],
      ["手拿一條細繩綁著橡皮擦在水平面上做等速率圓周運動，若細繩突然在某瞬間斷裂，橡皮擦會朝哪個方向飛出？", ["沿著半徑直接向外飛出", "沿著斷裂瞬間的切線方向飛出", "直接掉向圓心", "立刻停在原地不動"], 1, "向心力突然消失時，物體依慣性維持該瞬間的速度方向，即沿著圓周的「切線方向」直線飛出。"],
      ["兩顆質量均為 M 的星球相距 r 時，彼此間萬有引力為 F。若兩星球距離縮短為原來的一半（r/2），則萬有引力變為多少？", ["2F", "4F", "F/2", "F/4"], 1, "萬有引力與距離的平方成反比，距離變為 1/2 倍，引力變為 1 / (1/2)² = 4 倍，即 4F。"],
      ["質量 50 公斤的太空人在地球表面上重量約為 490 牛頓（g = 9.8 m/s²）。當他飛到重力只有地球 1/6 的月球表面時，他的「質量」與「重量」大約各為何？", ["質量 50 公斤，重量約 81.7 牛頓", "質量約 8.3 公斤，重量 490 牛頓", "質量 50 公斤，重量 490 牛頓", "質量約 8.3 公斤，重量約 81.7 牛頓"], 0, "質量是物體含物質的量，不隨地點改變，仍為 50 公斤；重量隨當地重力加速度變為 1/6，約 490 ÷ 6 ≈ 81.7 牛頓。"]
    ],
    Q: [
      ["關於質量與慣性的敘述，下列何者正確？", ["速度越快的汽車慣性越大", "質量越大的物體慣性越大，越難改變其運動狀態", "靜止的物體沒有慣性", "外太空沒有重力，所以物體沒有慣性"], 1, "慣性是物體維持原運動狀態的本能，只與物體的「質量」成正比，與速度或地點無關。"],
      ["一艘在無阻力太空中以 100 m/s 等速度直線飛行的太空船，若此時關閉所有引擎，太空船接下來的運動會如何？", ["立刻停止不動", "速度慢慢減慢直到停下", "繼續以 100 m/s 等速度直線飛行", "開始繞圓圈旋轉"], 2, "不受外力（合力為零）時，動者恆作等速度直線運動，故維持 100 m/s 飛行。"],
      ["以 20 N 的定力作用於質量 5 kg 的靜止物體上（忽略摩擦力），經過 4 秒後，物體的速度變為多少 m/s？", ["4", "16", "20", "32"], 1, "先求加速度 a = F / m = 20 / 5 = 4 m/s²；4 秒後速度 v = 0 + 4 × 4 = 16 m/s。"],
      ["甲（質量 60 kg）與乙（質量 40 kg）兩位同學站在光滑冰面上互相推開，當甲對乙施力 120 牛頓時，甲自己獲得的加速度大小為多少 m/s²？", ["2", "3", "1.2", "5"], 0, "由牛頓第三定律，乙同時給甲 120 牛頓的反作用力，故甲的加速度 a = 120 ÷ 60 = 2 m/s²。"],
      ["地球繞太陽做近似等速率圓周運動，關於地球的運動狀態，下列何者正確？", ["地球所受合力為零", "地球做等速度運動", "地球所受向心力由太陽與地球間的萬有引力提供", "地球的加速度方向沿著切線方向"], 2, "圓周運動速度方向不斷改變，合力與向心加速度皆指向圓心（太陽），由萬有引力提供向心力。"],
      ["某物體的 v-t 圖為一條通過原點、4 秒時速度為 12 m/s 的斜直線。若該物體質量為 2 公斤，則推動該物體的合力大小為多少牛頓？", ["3 N", "6 N", "24 N", "12 N"], 1, "加速度 a = 12 ÷ 4 = 3 m/s²；合力 F = ma = 2 × 3 = 6 牛頓。"],
      ["大卡車與小轎車以相同速度在路上迎面相撞，關於兩車所受撞擊力大小與損壞程度的分析，下列物理原理何者正確？", ["大卡車給小轎車的撞擊力較大", "兩車互撞的作用力與反作用力大小完全相等，但小轎車質量小故加速度變化較劇烈", "小轎車給大卡車的力較大", "兩車都靜止所以沒有作用力"], 1, "互撞時作用力與反作用力永遠大小相等；但因 F = ma，質量較小的小轎車承受相同的力會產生更大的加速度變化。"],
      ["在無摩擦的水平桌面上，質量 3 公斤的木塊受 15 N 水平力作用，若將另一質量 2 公斤的木塊疊放在上面一起被 15 N 的力推動，則整體加速度變為多少 m/s²？", ["5", "3", "7.5", "2"], 1, "整體總質量 = 3 + 2 = 5 公斤，合力仍為 15 N，故加速度 a = 15 ÷ 5 = 3 m/s²。"]
    ]
  },
  {
    t: "功、功率與動能、位能、力學能守恆",
    code: "Bb-IV-1、Bb-IV-2",
    lec: "<div class='concept'><h3>觀念一：功（Work）與功率（Power）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>物理學的「<b>功（<span class='math' data-tex='W'></span>）</b>」定義為：<b>與位移方向平行的施力 × 位移</b>（<span class='math' data-tex='W = F \\times S'></span>，單位為<b>焦耳 <span class='math' data-tex='\\text{J}'></span></b>，<span class='math' data-tex='1\\text{ J} = 1\\text{ N}\\cdot\\text{m}'></span>）。<br><b>三大「作功為 0」的經典陷阱</b>：1. <b>推不動（<span class='math' data-tex='S=0'></span>）</b>；2. <b>沒有施力（<span class='math' data-tex='F=0'></span>）</b>；3. <b>施力與位移方向互相垂直（<span class='math' data-tex='90^\\circ'></span>）</b>（例如提著書包在水平地面走、圓周運動的向心力作功皆為 0！）。<br><b>功率（<span class='math' data-tex='P'></span>）</b>則是「<b>作功的快慢</b>」：<span class='math' data-tex='P = \\frac{W}{t}'></span>（單位為<b>瓦特 <span class='math' data-tex='\\text{W}'></span></b>，<span class='math' data-tex='1\\text{ W} = 1\\text{ J/s}'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>你提著 5 公斤的書包（施力向上）水平走 100 公尺進教室（位移向前），雖然手很痠，但物理上你對書包作功是 <b><span class='math' data-tex='0'></span> 焦耳</b>（因為力與位移垂直）！只有上樓梯時手才有對書包作正功！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：小明花 5 秒將一個重 <span class='math' data-tex='20\\text{ N}'></span> 的箱子等速抬高 3 公尺，請問他作功多少焦耳？功率為多少瓦特？</p><p><b>詳解：</b>作功 <span class='math' data-tex='W = 20 \\times 3 = 60\\text{ J}'></span>；功率 <span class='math' data-tex='P = 60 \\div 5 = 12\\text{ W}'></span>。</p><div class='formula-box'><span class='math' data-tex='W = F \\cdot S,\\quad P = \\frac{W}{t}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看到「推牆推得滿頭大汗」或「單擺擺動時的繩子張力」就以為有作功！只要沒有位移，或力跟位移垂直，作功一律是 <b>0</b>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>作功 <span class='math' data-tex='W=FS'></span>（力與位移平行才算）；垂直、靜止、無力作功為 0；功率 <span class='math' data-tex='P=W/t'></span>（瓦特）。</p></div></div>"
      + "<div class='concept'><h3>觀念二：動能（<span class='math' data-tex='K'></span>）與重力位能（<span class='math' data-tex='U'></span>）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>能量是作功的本領，單位也是焦耳（<span class='math' data-tex='\\text{J}'></span>），最常見兩種機械能：<br>1. <b>動能</b>（物體因運動而具有的能量）：<span class='math' data-tex='K = \\frac{1}{2}mv^2'></span>（與質量成正比，與<b>速度的平方</b>成正比！）；<br>2. <b>重力位能</b>（物體因處於高處而儲存的能量）：<span class='math' data-tex='U = mgh'></span>（與質量、重力場及高度成正比）；<br>3. <b>功能定理</b>：<b>合力對物體作的功 ＝ 物體動能的變化量</b>（<span class='math' data-tex='W_{\\text{合}} = \\Delta K'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>車速從 <span class='math' data-tex='30\\text{ km/h}'></span> 加倍到 <span class='math' data-tex='60\\text{ km/h}'></span>，動能會變成 <b><span class='math' data-tex='2^2 = 4'></span> 倍</b>，因此煞車所需的距離也會變成 4 倍，這就是為什麼超速非常危險！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：質量 2 公斤的球以 <span class='math' data-tex='6\\text{ m/s}'></span> 滾動，它的動能是多少焦耳？若被舉高到 5 公尺處（<span class='math' data-tex='g=10\\text{ m/s}^2'></span>），重力位能又是多少？</p><p><b>詳解：</b>動能 <span class='math' data-tex='K = \\frac{1}{2}(2)(6^2) = 36\\text{ J}'></span>；位能 <span class='math' data-tex='U = 2\\times 10\\times 5 = 100\\text{ J}'></span>。</p><div class='formula-box'><span class='math' data-tex='K = \\frac{1}{2}mv^2,\\quad U = mgh'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算動能時忘記把速度 <span class='math' data-tex='v'></span> 平方，或忘記前面要乘以 <span class='math' data-tex='1/2'></span>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>動能 <span class='math' data-tex='\\frac{1}{2}mv^2'></span>（速度變n倍，動能變n²倍）；位能 <span class='math' data-tex='mgh'></span>。</p></div></div>"
      + "<div class='concept'><h3>觀念三：力學能守恆定律</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>當物體只受重力或彈力作功（<b>沒有摩擦力或空氣阻力等消耗能量</b>）時，物體的「<b>動能 ＋ 位能 ＝ 總力學能</b>」在運動過程中永遠保持定值，稱為<b>力學能守恆</b>（<span class='math' data-tex='K_1 + U_1 = K_2 + U_2'></span>）。<br>例如雲霄飛車與單擺：在<b>最高點</b>時速度最慢（<span class='math' data-tex='K'></span> 最小、<span class='math' data-tex='U'></span> 最大）；盪到<b>最低點</b>時高度最低（<span class='math' data-tex='U'></span> 最小、<span class='math' data-tex='K'></span> 最大，速度最快）！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>溜滑梯時（假設表面光滑），從頂端靜止滑下，位能一點一點轉換成動能，滑到最底端時速度最快！如果表面粗糙有摩擦力，總力學能就會減少（轉成熱能）。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：雲霄飛車從高 20 公尺的軌道頂端靜止滑下（忽略摩擦，<span class='math' data-tex='g=10\\text{ m/s}^2'></span>），問滑到地面（<span class='math' data-tex='h=0'></span>）時的速度為多少？</p><p><b>詳解：</b>最高點全部是位能 <span class='math' data-tex='mgh'></span>，最低點全部轉為動能 <span class='math' data-tex='\\frac{1}{2}mv^2'></span>。兩邊質量 <span class='math' data-tex='m'></span> 消掉：<span class='math' data-tex='10\\times 20 = \\frac{1}{2}v^2 \\implies v^2 = 400 \\implies v = 20\\text{ m/s}'></span>！</p><div class='formula-box'><span class='math' data-tex='K_1 + U_1 = K_2 + U_2\\ (\\text{無摩擦阻力時})'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>看到「等速下降的雨滴或降落傘」也以為力學能守恆！其實雨滴等速下降時，動能沒變、位能卻不斷減少，代表有空氣阻力作負功，<b>總力學能減少（不守恆）</b>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>無摩擦＝力學能守恆（<span class='math' data-tex='K+U'></span> 定值）；最低點速率最大，最高點位能最大；等速下降會耗損力學能。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Bb-IV-1 功與功率；Bb-IV-2 動能、位能與力學能守恆。</p></div></div>",
    P: [
      ["下列哪一種情況，施力者對物體所作的功為「零」？", ["將書本從地面垂直舉高 1 公尺放到書桌上", "手提著 5 公斤的書包在水平走廊上等速走 20 公尺", "施力推車使車子向前移動 5 公尺", "吊車將貨物吊到三樓"], 1, "手提書包的施力方向鉛直向上，但人走路的位移方向水平向前，力與位移垂直（90°），故作功為 0。"],
      ["小明用 30 牛頓的水平力推動一個箱子在水平面上移動 8 公尺，共花了 4 秒，則小明作功多少焦耳？功率為多少瓦特？", ["240 焦耳，60 瓦特", "240 焦耳，960 瓦特", "120 焦耳，30 瓦特", "32 焦耳，8 瓦特"], 0, "作功 W = F × S = 30 × 8 = 240 焦耳；功率 P = W / t = 240 ÷ 4 = 60 瓦特。"],
      ["質量 4 公斤的足球以 5 m/s 的速度飛行，其動能為多少焦耳？", ["10 焦耳", "20 焦耳", "50 焦耳", "100 焦耳"], 2, "動能 K = (1/2)mv² = (1/2) × 4 × 5² = 2 × 25 = 50 焦耳。"],
      ["若汽車的質量不變，行駛速率增為原來的 3 倍，則汽車的動能變為原來的幾倍？", ["3 倍", "6 倍", "9 倍", "1.5 倍"], 2, "動能與速度的平方成正比，速率變為 3 倍，動能變為 3² = 9 倍。"],
      ["將一顆球從地面以某初速垂直向上拋出（忽略空氣阻力），在球上升的過程中，其動能、重力位能與總力學能的變化為何？", ["動能增加、位能減少、總力學能不變", "動能減少、位能增加、總力學能不變", "動能與位能皆增加", "動能減少、位能增加、總力學能減少"], 1, "上升時速度變慢故動能減少，高度升高故位能增加；因無空氣阻力，總力學能守恆維持不變。"],
      ["在光滑無摩擦的單擺擺動過程中，擺錘擺到哪一個位置時速率最快？", ["左側最高點", "右側最高點", "正中央最低點", "任何位置速率都一樣"], 2, "最低點時重力位能最小，轉換成的動能最大，因此速率最快。"]
    ],
    Q: [
      ["甲、乙兩部起重機將相同質量的貨物吊到同一高度，甲花費 10 秒、乙花費 20 秒。關於甲、乙兩機所作的功與功率比較，何者正確？", ["甲作功較多，功率也較大", "兩者作功相同，甲的功率是乙的 2 倍", "兩者作功相同，乙的功率是甲的 2 倍", "甲作功是乙的 2 倍，功率相同"], 1, "相同質量與相同高度代表作功 W 相同；甲花的時間只有乙的一半，故甲的功率 P = W/t 是乙的 2 倍。"],
      ["將質量 2 公斤的物體置於離地 10 公尺的高處（設 g = 10 m/s²），由靜止自由落下。當它落到離地 4 公尺高處時，其動能為多少焦耳？", ["80 焦耳", "120 焦耳", "200 焦耳", "40 焦耳"], 1, "最高點總力學能 = 2 × 10 × 10 = 200 J；在 4 公尺高處位能 = 2 × 10 × 4 = 80 J，故動能 = 200 - 80 = 120 焦耳。"],
      ["降落傘張開後以「等速度」鉛直緩慢下降，在下降過程中，關於降落傘的動能、位能與總力學能變化，何者正確？", ["動能不變、位能減少、總力學能減少", "動能增加、位能減少、總力學能不變", "動能不變、位能不變、總力學能不變", "動能減少、位能減少、總力學能減少"], 0, "等速下降故動能不變，高度降低故位能減少，兩者相加（總力學能）減少，因空氣阻力作負功轉為熱能。"],
      ["一顆質量 2 公斤的木塊原本靜止在光滑水平面上，受一水平定力推動 10 公尺後速度變為 4 m/s，請問這股水平推力對木塊作了多少功？", ["8 焦耳", "16 焦耳", "40 焦耳", "80 焦耳"], 1, "由功能定理：合力作功等於動能變化量 = (1/2) × 2 × 4² - 0 = 16 焦耳。"],
      ["一顆球沿著光滑軌道從 A 點（高度 45 公尺）由靜止滑下（設 g = 10 m/s²），當它滑到軌道最低點 B（高度 0 公尺）時，速度為多少 m/s？", ["15 m/s", "20 m/s", "30 m/s", "45 m/s"], 2, "由 mgh = (1/2)mv² 得 10 × 45 = (1/2)v² → v² = 900 → v = 30 m/s。"],
      ["一物體在水平面上作等速率圓周運動，請問向心力在物體繞完一整圈的過程中，對物體作了多少功？", ["向心力 × 圓周長", "向心力 × 直徑", "0 焦耳", "視速率大小而定"], 2, "圓周運動中，向心力永遠指向圓心，與物體瞬間移動的切線方向永遠垂直，因此作功永遠為 0。"],
      ["一台標示功率為 1000 瓦特的抽水馬達，連續運轉 1 分鐘可對水作多少焦耳的功？", ["1000 焦耳", "6000 焦耳", "60000 焦耳", "10000 焦耳"], 2, "1 分鐘 = 60 秒，W = P × t = 1000 × 60 = 60000 焦耳。"],
      ["甲車質量 1000 kg、速率 20 m/s；乙車質量 2000 kg、速率 10 m/s。兩車的動能大小比較為何？", ["甲車較大", "乙車較大", "兩車相等", "無法比較"], 0, "甲車動能 = (1/2)×1000×20² = 200000 J；乙車動能 = (1/2)×2000×10² = 100000 J，故甲車動能為乙車的 2 倍。"]
    ]
  },
  {
    t: "槓桿原理、力矩平衡與簡單機械",
    code: "Ba-IV-4、Ja-IV-3",
    lec: "<div class='concept'><h3>觀念一：力矩（Torque）與轉動平衡條件</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>力不僅能推動東西，還能讓東西「轉動」！讓物體轉動的物理量叫<b>力矩（<span class='math' data-tex='\\tau'></span>）</b>：<span class='math' data-tex='\\tau = F \\times d_\\perp'></span>（施力大小 × <b>力臂</b>）。<b>力臂 <span class='math' data-tex='d_\\perp'></span></b> 是從「<b>支點</b>」到「<b>力的作用線</b>」的<b>垂直距離</b>！如果施力方向直接通過支點（力臂 <span class='math' data-tex='=0'></span>），力矩就是 <span class='math' data-tex='0'></span>，門根本轉不動！<br>物體要達到<b>靜力平衡（不移動也不轉動）</b>，必須同時滿足：1. <b>合力為零</b>；2. <b>合力矩為零</b>（順時針總力矩 ＝ 逆時針總力矩）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>推門時手推在門把（離門軸最遠，力臂最大），輕輕一推就開了；如果推在靠門軸的位置（力臂超小），就算用吃奶的力氣也很難推開！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：翹翹板支點在正中央，左邊距離支點 2 公尺處坐著 30 公斤重的小明，右邊距離支點 1.5 公尺處要坐幾公斤重的小華才會水平平衡？</p><p><b>詳解：</b>逆時針力矩＝順時針力矩：<span class='math' data-tex='30 \\times 2 = W \\times 1.5 \\implies W = 40'></span> 公斤重。</p><div class='formula-box'><span class='math' data-tex='\\tau = F \\cdot d_\\perp,\\quad \\Sigma\\tau_{\\text{順}} = \\Sigma\\tau_{\\text{逆}}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>斜著拉槓桿時，直接拿「桿子長度」當力臂！記住：力臂一定是支點到施力延長線的「<b>垂直距離</b>」，斜拉時有效力臂會變短。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>力矩＝力×垂直力臂；靜力平衡＝合力為0 且 順時針力矩＝逆時針力矩。</p></div></div>"
      + "<div class='concept'><h3>觀念二：槓桿的三大分類（省力、費力、不省力也不費力）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>比較「施力臂」與「抗力臂」就能立刻分出槓桿種類：<br>1. <b>施力臂 ＞ 抗力臂 → 省力費時</b>（如開瓶器、裁紙刀、手推車、核桃夾）；<br>2. <b>施力臂 ＜ 抗力臂 → 費力省時（方便操作）</b>（如筷子、麵包夾、掃把、釣魚竿、人的手臂前臂）；<br>3. <b>施力臂 ＝ 抗力臂 → 不省力也不費力（可改變施力方向）</b>（如天平、翹翹板）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>剪鐵絲用的「老虎鉗」把手做得很長、刀口很短（施力臂＞抗力臂），所以省力；理髮師用的「剪刀」刀刃長、把手短（施力臂＜抗力臂），雖然費力但一刀可以剪很長！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：使用筷子夾菜時，支點、施力點、抗力點依序在哪裡？屬於省力還是費力槓桿？</p><p><b>詳解：</b>支點在筷子尾端（虎口處）、施力點在中間（食指中指）、抗力點在最前端（食物）。因為施力臂短於抗力臂，屬於<b>費力槓桿</b>（但夾取距離大、操作靈活）。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為所有機械工具的目的都是「省力」！其實筷子、麵包夾、釣魚竿都是故意設計成「費力」，換取「移動距離放大／操作靈活」。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>所有簡單機械都不省功！省力必費距離（費時），費力必省距離（省時）。</p></div></div>"
      + "<div class='concept'><h3>觀念三：滑輪、輪軸與斜面</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>所有簡單機械都是槓桿的變形，遵守「<b>不省功原則</b>」：<br>1. <b>定滑輪</b>：支點在輪軸中心，施力臂＝抗力臂＝<span class='math' data-tex='r'></span>，<b>不省力也不費力</b>，只改變施力方向；<br>2. <b>動滑輪</b>：支點在邊緣，施力臂＝<span class='math' data-tex='2r'></span>、抗力臂＝<span class='math' data-tex='r'></span>，<b>省力一半（<span class='math' data-tex='F = W/2'></span>），但繩子要多拉 2 倍距離</b>（若滑輪本身有重量也要加進去算！）；<br>3. <b>輪軸</b>：手握<b>輪</b>（大圈）轉軸→省力（如方向盤、螺絲起子）；手轉<b>軸</b>（小圈）帶輪→費力（如電風扇）；<br>4. <b>光滑斜面</b>：斜面長 <span class='math' data-tex='L'></span>、高度 <span class='math' data-tex='h'></span>，沿斜面推重物只需 <span class='math' data-tex='F = W \\times \\frac{h}{L}'></span>，必省力（<span class='math' data-tex='h < L'></span>），坡度越平緩越省力，但作功依然等於 <span class='math' data-tex='Wh'></span>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>汽車上高山的「盤山公路」修得彎彎曲曲繞很多圈，就是把斜面的長度 <span class='math' data-tex='L'></span> 拉長、坡度放緩，讓汽車引擎不用那麼費力就能爬上同樣的高度！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：用一個光滑斜面把重 <span class='math' data-tex='100\\text{ N}'></span> 的箱子推上 2 公尺高的卡車，斜面長度為 5 公尺，求所需推力與總作功。</p><p><b>詳解：</b>由作功相等：<span class='math' data-tex='F \\times 5 = 100 \\times 2 \\implies F = 40\\text{ N}'></span>，總作功為 <span class='math' data-tex='200\\text{ J}'></span>。</p><div class='formula-box'><span class='math' data-tex='F \\cdot L = W \\cdot h\\ (\\text{光滑斜面})'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>使用動滑輪或斜面後，誤以為「因為省力了一半，所以作的功也減半」！切記：<b>任何機械（即使光滑無摩擦）最多只能做到作功相等，絕不可能省功</b>（有摩擦時作功還會更多！）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>定滑輪改方向；動滑輪省力一半、拉2倍長；光滑斜面省力、作功仍等於 Wh。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Ba-IV-4 力矩、槓桿平衡與簡單機械應用；Ja-IV-3 簡單機械實驗。</p></div></div>",
    P: [
      ["關於「力矩」與靜力平衡的敘述，下列何者正確？", ["只要物體所受合力為零，就一定不會轉動", "力的作用線若直接通過支點，產生的力矩為零", "力臂是支點到施力點的直線距離，不須垂直", "簡單機械可以幫我們省力，也可以幫我們省功"], 1, "力臂是支點到力作用線的「垂直距離」；若力通過支點，力臂為 0，故力矩為 0。機械可以省力但絕不省功。"],
      ["下列哪一種日常工具的設計屬於「省力」槓桿（施力臂大於抗力臂）？", ["筷子", "麵包夾", "開瓶器", "釣魚竿"], 2, "開瓶器、核桃夾、手推車的施力臂都大於抗力臂，屬於省力槓桿；筷子、麵包夾、釣魚竿皆為費力槓桿。"],
      ["一輕質木棒在支點左側 40 cm 處掛 300 gw 砝碼，則在支點右側 60 cm 處應掛多少 gw 的砝碼才能水平平衡？", ["150 gw", "200 gw", "450 gw", "300 gw"], 1, "由順逆力矩相等：300 × 40 = W × 60，解得 W = 200 gw。"],
      ["使用一個理想（不計重量與摩擦）的「動滑輪」將 80 牛頓的重物等速拉高 3 公尺，則施力大小與繩子拉動的長度分別為何？", ["80 牛頓，3 公尺", "40 牛頓，6 公尺", "40 牛頓，1.5 公尺", "160 牛頓，1.5 公尺"], 1, "動滑輪可省力一半（80 ÷ 2 = 40 牛頓），但繩子必須拉動 2 倍的距離（3 × 2 = 6 公尺），作功同為 240 焦耳。"],
      ["有一個輪軸，輪半徑為 20 公分、軸半徑為 5 公分。若在軸上掛著 40 公斤重的物體，則在「輪」上至少要施多少公斤重的力才能將物體拉起？", ["10 公斤重", "160 公斤重", "20 公斤重", "5 公斤重"], 0, "輪軸平衡公式：施力 × 輪半徑 = 物重 × 軸半徑 → F × 20 = 40 × 5，解得 F = 10 公斤重。"],
      ["沿著長 10 公尺、高 2 公尺的光滑斜面，將一個重 500 牛頓的貨箱等速推上頂端，至少需要施多少牛頓的推力？", ["500 牛頓", "250 牛頓", "100 牛頓", "50 牛頓"], 2, "由 F × L = W × h 得 F × 10 = 500 × 2，解得 F = 100 牛頓。"]
    ],
    Q: [
      ["在學校升旗時，旗桿頂端通常會安裝一個滑輪方便把國旗升上去。這個滑輪屬於哪一種，主要功能為何？", ["動滑輪，可省力一半", "定滑輪，可改變施力方向", "動滑輪，可改變施力方向", "定滑輪，可省功一半"], 1, "旗桿頂端安裝的是固定不動的「定滑輪」，不省力但能讓人在地面向下拉繩就把國旗升上去（改變施力方向）。"],
      ["若一個「動滑輪」本身的重量為 10 牛頓，用它來等速拉起一個 50 牛頓的重物（不計摩擦），則拉繩端至少需要施多少牛頓的力？", ["25 牛頓", "30 牛頓", "60 牛頓", "35 牛頓"], 1, "動滑輪會連同「滑輪本身的重量」一起被往上拉，總重量 = 50 + 10 = 60 N，由兩條繩子分擔，故施力 = 60 ÷ 2 = 30 牛頓。"],
      ["下列各組簡單機械與其物理原理的配對，何者「錯誤」？", ["螺絲起子的粗握把——輪軸省力", "盤山公路繞山腰興建——斜面省力", "汽車方向盤——輪軸省力", "定滑輪——省力不省功"], 3, "定滑輪不省力也不費力，其功能僅為改變施力方向。"],
      ["有一根均勻木尺長 100 公分、重量 200 gw，支點放在 40 公分刻度處。若想讓木尺水平平衡，應在 0 公分刻度處掛上多少 gw 的砝碼？", ["50 gw", "100 gw", "200 gw", "400 gw"], 0, "均勻木尺的重心在正中央（50 公分刻度處），距離支點 50 - 40 = 10 cm；0 公分處距離支點 40 cm。故 W × 40 = 200 × 10 → W = 50 gw。"],
      ["把兩根相同長度的斜坡甲（長 4 m、高 2 m）和乙（長 6 m、高 2 m）放在一起比較（皆光滑無摩擦）。推同一箱子到達頂端，下列何者正確？", ["用甲比較省力，作功一樣多", "用乙比較省力，作功一樣多", "用乙比較省力，而且作功比較少", "兩者施力一樣大"], 1, "乙斜面較長且平緩（h/L 較小），因此推力較省力；但兩者都是光滑斜面且提升相同高度，因此作功完全相等（Wh）。"],
      ["修車師傅鎖緊輪胎螺絲時，為了更省力，他在原本的扳手握把上再套入一根長鐵管延長力臂。這利用了什麼原理？", ["增加摩擦力", "增加施力臂，以較小的力產生相同的力矩", "減少輪胎重量", "利用動滑輪原理"], 1, "鎖螺絲需要固定大小的力矩（τ = F × d），把扳手加長就是增加施力臂 d，藉此大幅減小所需的施力 F。"],
      ["關於人體手臂舉起啞鈴時的槓桿模型（手肘關節為支點，二頭肌收縮向上拉前臂骨，手掌拿著啞鈴），屬於哪一類槓桿？", ["省力槓桿", "費力但可快速大範圍移動的槓桿", "定滑輪", "等臂槓桿"], 1, "肌肉施力點非常靠近手肘支點，而啞鈴在手掌遠端，施力臂遠小於抗力臂，屬於費力槓桿，換取手掌能快速大幅度擺動。"],
      ["若一個機械的作功效率只有 80%（因摩擦力損耗 20% 能量），當我們利用它把重物抬高增加 400 焦耳的位能時，我們至少必須輸入多少焦耳的功？", ["320 焦耳", "400 焦耳", "500 焦耳", "480 焦耳"], 2, "輸入功 × 80% = 400 焦耳，故輸入功 = 400 ÷ 0.8 = 500 焦耳。"]
    ]
  },
  {
    t: "靜電現象與電流、電壓基本電路",
    code: "Bb-IV-3、Ja-IV-4",
    lec: "<div class='concept'><h3>觀念一：摩擦起電、感應起電與接觸起電</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>原子由帶正電的質子（在原子核內，<b>不會移動</b>）與帶負電的電子（可自由移動）組成。同性電相斥、異性電相吸。使物體帶電的三種方法：<br>1. <b>摩擦起電（適用絕緣體）</b>：兩種不同絕緣體摩擦時，<b>電子轉移</b>，得到電子者帶負電，失去電子者帶正電，兩者電量相等、電性相反（如絲絹摩擦玻璃棒→玻璃棒帶正電；毛皮摩擦塑膠尺→塑膠尺帶負電）；<br>2. <b>靜電感應與感應起電（適用導體）</b>：帶電體靠近中性金屬導體，使導體內電子移動，近端感應出「異性電」、遠端「同性電」；若此時<b>接地</b>再移開接地線與帶電體，導體就會永久帶「<b>與原帶電體相反的電性</b>」；<br>3. <b>接觸起電</b>：直接碰觸使電子流動，最後兩者帶<b>同性電</b>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>冬天脫毛衣聽到啪啪聲、用塑膠尺摩擦頭髮後能吸起小紙片（因為塑膠尺先使小紙片發生靜電感應，近端吸住異性電！）。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：將帶負電的塑膠尺靠近不帶電的金屬球（絕緣架支撐），先用手觸摸金屬球一下再放開，最後移開塑膠尺。請問金屬球最後帶什麼電？</p><p><b>詳解：</b>帶負電的塑膠尺把金屬球上的電子排斥到遠端；用手觸摸（接地）時電子會順著人體流走；移開手與塑膠尺後，金屬球缺少電子，最後帶<b>正電</b>（與原帶電體異性電）！</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 誤以為「帶正電」是因為得到了質子！記住：<b>任何電現象移動的永遠只有「帶負電的電子」</b>，質子絕不移動！<br>2. 感應起電時「先把帶電體拿走，才把接地線拿開」，這樣電子又會順著接地線跑回來，金屬球就變回不帶電了！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>只有電子會移動；摩擦起電異性等量；感應起電＝異性電（先撤接地、再撤帶電體）；接觸＝同性電。</p></div></div>"
      + "<div class='concept'><h3>觀念二：電流（<span class='math' data-tex='I'></span>）與電子流的方向及計算</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>1. <b>電流方向 vs 電子流方向</b>：早期科學家誤以為正電荷在流動，定出<b>電流</b>方向是由電池「<b>正極 → 導線 → 負極</b>」；後來才發現真正流動的是電子，所以<b>電子流</b>方向是由「<b>負極 → 導線 → 正極</b>」，兩者方向恰好相反！<br>2. <b>電流強度（<span class='math' data-tex='I'></span>）</b>：每秒通過導線截面的電量：<span class='math' data-tex='I = \\frac{Q}{t}'></span>（<span class='math' data-tex='Q'></span> 單位為<b>庫侖 <span class='math' data-tex='\\text{C}'></span></b>，<span class='math' data-tex='t'></span> 必用<b>秒 <span class='math' data-tex='\\text{s}'></span></b>，<span class='math' data-tex='I'></span> 單位為<b>安培 <span class='math' data-tex='\\text{A}'></span></b>）。1 莫耳電子約帶 <span class='math' data-tex='96500\\text{ C}'></span>，1 個電子帶電量為 <span class='math' data-tex='1.6\\times 10^{-19}\\text{ C}'></span>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>電路中的電流就像水管的水流：安培（<span class='math' data-tex='\\text{A}'></span>）就是每秒鐘流過水管的水量；電流表要「<b>串聯</b>」接進水管裡測量流量，且<b>絕不能直接跨接電池正負極</b>（會短路燒壞！）。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：某導線截面積在 2 分鐘內通過了 <span class='math' data-tex='360'></span> 庫侖的電量，求導線上的電流大小。</p><p><b>詳解：</b>先把時間換算成秒：<span class='math' data-tex='2\\text{ 分鐘} = 120\\text{ 秒}'></span>，故 <span class='math' data-tex='I = \\frac{360}{120} = 3\\text{ A}'></span>。</p><div class='formula-box'><span class='math' data-tex='I = \\frac{Q}{t}\\ (\\text{安培}=\\frac{\\text{庫侖}}{\\text{秒}})'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算 <span class='math' data-tex='I = Q/t'></span> 時直接把「分鐘」代進去，忘記乘以 60 換成秒！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>電流：正→負；電子流：負→正；<span class='math' data-tex='Q = I \\cdot t'></span>（<span class='math' data-tex='t'></span> 用秒）；安培計串聯使用。</p></div></div>"
      + "<div class='concept'><h3>觀念三：電壓（<span class='math' data-tex='V'></span>）與安培計／伏特計接法</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p><b>電壓（電位差，<span class='math' data-tex='V'></span>）</b>就像是推動電子流動的「水壓／抽水幫浦高度差」，單位為<b>伏特（<span class='math' data-tex='\\text{V}'></span>）</b>。電池串聯時總電壓相加（提供更大推力），並聯時總電壓不變（但可使用較久）。<br><b>電表使用鐵律</b>：1. 使用前先「歸零」，測量時先選「<b>最大檔位</b>」再往下調；2. <b>正端子接電池正極端，負端子接負極端</b>；3. <b>安培計（測電流）必「串聯」</b>；<b>伏特計（測電壓）必「並聯」</b>（可直接跨接電池測量總電壓）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>測量你家門口的兩端水壓差，要把壓力計的兩根管子「並聯」跨接在進水端與出水端兩側（伏特計並聯）；測水量則要切斷水管把水表「串聯」接在管路中間（安培計串聯）！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：用 3 顆 1.5 V 的乾電池串聯，總電壓為多少？若改為並聯，總電壓又為多少？</p><p><b>詳解：</b>串聯時正負相接推力相加：<span class='math' data-tex='1.5\\times 3 = 4.5\\text{ V}'></span>；並聯時正極接正極、負極接負極，電壓不變仍為 <span class='math' data-tex='1.5\\text{ V}'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把安培計拿去「並聯」跨接在電池或燈泡兩端！因為安培計內部電阻極小，並聯上去會瞬間造成「<b>短路</b>」，燒毀電表！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>安培計串聯（禁單獨接電池）；伏特計並聯；電池串聯電壓相加、並聯電壓不變。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Bb-IV-3 靜電與基本電學；Ja-IV-4 電表操作與電路量測。</p></div></div>",
    P: [
      ["用乾燥的絲絹摩擦玻璃棒後，玻璃棒帶正電、絲絹帶負電。請問這個現象的微觀原因是什麼？", ["絲絹上的質子轉移到玻璃棒上", "玻璃棒上的電子轉移到絲絹上", "玻璃棒上的質子被摩擦破壞了", "空氣中的正電荷附著在玻璃棒上"], 1, "摩擦起電時只有「帶負電的電子」會移動；玻璃棒失去電子故帶正電，絲絹得到等量電子故帶負電。"],
      ["欲利用「感應起電」使一個原本中性的金屬球帶負電，應拿帶有什麼電性的帶電體靠近它，再進行接地等步驟？", ["帶正電的物體", "帶負電的物體", "不帶電的木棒", "正負電皆可"], 0, "感應起電會使金屬球最終帶「與原帶電體相反」的電性。想讓它帶負電，應拿帶正電的物體靠近以吸引電子進入金屬球。"],
      ["導線中每分鐘通過 180 庫侖的電量，請問這條導線上的電流大小為多少安培？", ["180 A", "3 A", "0.3 A", "10800 A"], 1, "1 分鐘 = 60 秒，I = Q / t = 180 / 60 = 3 安培。"],
      ["在金屬導線連接電池形成通路時，導線中「電流方向」與「電子流方向」分別為何？", ["電流由正極到負極，電子流由負極到正極", "兩者皆由正極到負極", "電流由負極到正極，電子流由正極到負極", "兩者皆由負極到正極"], 0, "習慣上定義電流方向由電池正極流出回到負極；實際上電子是從負極流出經導線回到正極。"],
      ["使用安培計與伏特計測量電路時，下列哪一項操作「絕對禁止」（容易燒毀儀器）？", ["使用前先用歸零鈕歸零", "測量未知大小的電流時，先接在最大刻度檔位", "將安培計直接與電池正負極並聯", "將伏特計與燈泡並聯"], 2, "安培計內電阻極小，必須「串聯」使用；若直接並聯電池會形成短路，造成電流暴增燒毀安培計與電池。"],
      ["將兩顆 1.5 V 的乾電池「串聯」起來，再接上一個燈泡，此時電池組提供的總電壓為多少伏特？", ["0.75 V", "1.5 V", "3.0 V", "4.5 V"], 2, "電池串聯時總電壓為各電池電壓相加，即 1.5 + 1.5 = 3.0 V。"]
    ],
    Q: [
      ["帶正電的玻璃棒靠近一個用絕緣細線懸吊的中性輕質保麗龍球，結果發現保麗龍球被玻璃棒「吸引」過來，最主要的原因為何？", ["萬有引力大於靜電力", "保麗龍球發生靜電感應，靠近玻璃棒的一側感應出負電而相吸", "保麗龍球原本就帶負電", "玻璃棒把空氣吸走了"], 1, "帶電體靠近中性物體時會使中性物體內部電荷重新分布（近端感應出異性電），故任何帶電體都能吸引輕小中性物體。"],
      ["三個相同的金屬球甲、乙、丙放在絕緣架上，甲帶 +6 庫侖電量、乙帶 -2 庫侖電量、丙不帶電。先讓甲乙接觸後分開，再讓乙丙接觸後分開，最後丙球帶有多少庫侖的電量？", ["+2 庫侖", "+1 庫侖", "+4 庫侖", "0 庫侖"], 1, "甲乙接觸後總電量 +6 + (-2) = +4，平分後甲、乙各帶 +2；再讓乙 (+2) 與丙 (0) 接觸平分，乙、丙各帶 +1 庫侖。"],
      ["已知 1 個電子的電量約為 1.6 × 10⁻¹⁹ 庫侖。若導線中電流為 1.6 安培，則每秒鐘通過導線截面的電子大約有多少個？", ["10¹⁹ 個", "10⁻¹⁹ 個", "6.25 × 10¹⁸ 個", "1.6 × 10¹⁹ 個"], 0, "每秒通過電量 Q = I × t = 1.6 × 1 = 1.6 庫侖；電子數 = 1.6 ÷ (1.6 × 10⁻¹⁹) = 10¹⁹ 個。"],
      ["將兩個完全相同的燈泡並聯後接到 3 V 的電池上，測得流過電池總電流為 0.6 A，流過其中一個燈泡的電流為 0.3 A，則另一個燈泡的電流與兩端電壓各為何？", ["0.3 A，3 V", "0.6 A，1.5 V", "0.3 A，1.5 V", "0.6 A，3 V"], 0, "並聯電路各支路電壓相等（皆為 3 V），且總電流等於各支路電流之和（0.6 - 0.3 = 0.3 A）。"],
      ["用伏特計測量一顆電池電壓時，發現指針竟然「向左偏轉（反向偏轉）」，這代表接線出了什麼問題？", ["電池沒電了", "伏特計應該改用串聯", "正負端子接反了", "選用了太大的刻度檔位"], 2, "電表指針反向偏轉，代表電流從負端子流進、正端子流出，即正負極接反，應立即斷電對調接線。"],
      ["有四個燈泡接成「串聯」電路，若其中一顆燈泡不小心燈絲燒斷了，其他三顆燈泡會如何？", ["亮度變亮", "亮度變暗", "全部同時熄滅", "完全不受影響"], 2, "串聯電路只有一條單一電流路徑，只要其中一處斷路，整條電路變成斷路，全部燈泡同時熄滅。"],
      ["關於家庭中的電器插座接法，所有電器（如電冰箱、冷氣、電視）彼此之間是採用哪一種接法？原因為何？", ["串聯，以節省電線", "並聯，使各電器都能獲得 110V 電壓且互不影響開關", "串聯，確保電流相同", "並聯，以降低總電流"], 1, "家庭插座採用並聯，讓每個電器兩端都維持相同的額定電壓（如 110 V），且關掉一台電視不會影響冰箱運作。"],
      ["某金屬導線與電池接通形成電流，若將流經導線的「電子流方向」畫成向東，則導線中的「電流方向」應為向哪一方？", ["向東", "向西", "向南", "向北"], 1, "電流方向與電子流方向永遠相反，電子向東流，故電流方向為向西。"]
    ]
  },
  {
    t: "歐姆定律與電阻串聯、並聯計算",
    code: "Bb-IV-3、Ja-IV-4",
    lec: "<div class='concept'><h3>觀念一：電阻（<span class='math' data-tex='R'></span>）與歐姆定律（<span class='math' data-tex='V = IR'></span>）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>電子在導線裡移動時會跟原子碰撞受到阻礙，這個阻礙程度稱為<b>電阻（<span class='math' data-tex='R'></span>）</b>，單位是<b>歐姆（<span class='math' data-tex='\\Omega'></span>）</b>。影響導體電阻大小的三大因素：<br>1. <b>材質</b>（銅、銀電阻小，鎳鉻絲電阻大）；<br>2. <b>長度 <span class='math' data-tex='L'></span></b>：越長電阻越<b>大</b>（成正比）；<br>3. <b>截面積 <span class='math' data-tex='A'></span></b>：越粗電阻越<b>小</b>（成反比），即 <span class='math' data-tex='R \\propto \\frac{L}{A}'></span>。<br><b>歐姆定律</b>：對遵守歐姆定律的導體而言，溫度固定時，電阻 <span class='math' data-tex='R = \\frac{V}{I}'></span> 是定值（<span class='math' data-tex='V'></span> 與 <span class='math' data-tex='I'></span> 成正比），即 <b><span class='math' data-tex='V = I \\times R'></span></b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>電器延長線如果線太細（截面積小）、線太長（長度大），電阻就會變大，電流通過時容易發熱，所以大功率電器要用粗一點、短一點的電線才安全！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一個 <span class='math' data-tex='6\\ \\Omega'></span> 的電阻器兩端加上 <span class='math' data-tex='12\\text{ V}'></span> 的電壓，流過它的電流為多少？若電壓改為 <span class='math' data-tex='18\\text{ V}'></span>，電阻變為多少？</p><p><b>詳解：</b>電流 <span class='math' data-tex='I = \\frac{V}{R} = \\frac{12}{6} = 2\\text{ A}'></span>；電壓改為 <span class='math' data-tex='18\\text{ V}'></span> 時，電流變為 <span class='math' data-tex='3\\text{ A}'></span>，但<b>電阻器本身的電阻依然是 <span class='math' data-tex='6\\ \\Omega'></span>（不隨電壓改變）</b>！</p><div class='formula-box'><span class='math' data-tex='V = I \\cdot R,\\quad R \\propto \\frac{L}{A}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>誤以為「電壓變 2 倍，電阻就變 2 倍」！記住：對歐姆導體而言，<b>電阻 <span class='math' data-tex='R'></span> 是材料本身的性質（長短粗細材質決定）</b>，不會因為你換了幾顆電池就改變！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='V=IR'></span>；電阻越長越大、越粗越小（<span class='math' data-tex='R \\propto L/A'></span>）；電阻不隨電壓電流改變。</p></div></div>"
      + "<div class='concept'><h3>觀念二：電阻串聯的「電流、電壓與總電阻」規律</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把電阻一個接一個頭尾相接（<b>串聯</b>）：<br>1. <b>電流處處相等</b>：<span class='math' data-tex='I_{\\text{總}} = I_1 = I_2'></span>（只有一條路，水流完全一樣）；<br>2. <b>總電壓等於分電壓之和</b>：<span class='math' data-tex='V_{\\text{總}} = V_1 + V_2'></span>（電阻越大的分到越大的電壓：<span class='math' data-tex='V_1:V_2 = R_1:R_2'></span>）；<br>3. <b>總電阻越串越大</b>：<span class='math' data-tex='R_{\\text{總}} = R_1 + R_2'></span>。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>兩段窄水管「串聯」接成更長的水管，水流更難通過，總阻力（總電阻）當然是兩段直接相加！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：將 <span class='math' data-tex='2\\ \\Omega'></span> 與 <span class='math' data-tex='4\\ \\Omega'></span> 兩個電阻串聯後，接到 <span class='math' data-tex='12\\text{ V}'></span> 電池上，求總電流與 <span class='math' data-tex='4\\ \\Omega'></span> 電阻兩端的電壓。</p><p><b>詳解：</b>總電阻 <span class='math' data-tex='R_{\\text{總}} = 2 + 4 = 6\\ \\Omega'></span>，總電流 <span class='math' data-tex='I = 12 \\div 6 = 2\\text{ A}'></span>；<span class='math' data-tex='4\\ \\Omega'></span> 電阻兩端電壓 <span class='math' data-tex='V = I \\times R = 2 \\times 4 = 8\\text{ V}'></span>。</p><div class='formula-box'><span class='math' data-tex='\\text{串聯：}I_{\\text{總}}=I_1=I_2,\\quad V_{\\text{總}}=V_1+V_2,\\quad R_{\\text{總}}=R_1+R_2'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算串聯電路單一電阻電壓時，直接把電池總電壓 <span class='math' data-tex='12\\text{ V}'></span> 代進去，忘了串聯會「分壓」！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>串聯：電流相同、電壓相加（按電阻比例分壓）、總電阻直接相加。</p></div></div>"
      + "<div class='concept'><h3>觀念三：電阻並聯的「電流、電壓與總電阻」規律</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>把電阻頭接頭、尾接尾（<b>並聯</b>）：<br>1. <b>各支路電壓相等</b>：<span class='math' data-tex='V_{\\text{總}} = V_1 = V_2'></span>（與電池電壓相同！）；<br>2. <b>總電流等於各支路之和</b>：<span class='math' data-tex='I_{\\text{總}} = I_1 + I_2'></span>（電阻越小的路越多電子走：<span class='math' data-tex='I_1:I_2 = \\frac{1}{R_1}:\\frac{1}{R_2}'></span>）；<br>3. <b>總電阻越並越小</b>（比原本最小的電阻還要小！）：<span class='math' data-tex='\\frac{1}{R_{\\text{總}}} = \\frac{1}{R_1} + \\frac{1}{R_2}'></span>（兩電阻速算：<span class='math' data-tex='R_{\\text{總}} = \\frac{R_1 \\times R_2}{R_1 + R_2}'></span>）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>高速公路收費站多開幾條車道（並聯），車流變順暢、總阻力反而變小了！所以家裡每多插一個並聯電器，總電阻就變小、總電流就變大（過載危險！）。</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：將 <span class='math' data-tex='3\\ \\Omega'></span> 與 <span class='math' data-tex='6\\ \\Omega'></span> 兩個電阻並聯後接到 <span class='math' data-tex='6\\text{ V}'></span> 電池上，求總電阻與總電流。</p><p><b>詳解：</b>並聯總電阻 <span class='math' data-tex='R_{\\text{總}} = \\frac{3\\times 6}{3+6} = 2\\ \\Omega'></span>（比 3 還小！）；總電流 <span class='math' data-tex='I_{\\text{總}} = 6 \\div 2 = 3\\text{ A}'></span>（也可個別算支路 <span class='math' data-tex='6/3 + 6/6 = 2 + 1 = 3\\text{ A}'></span>）。</p><div class='formula-box'><span class='math' data-tex='\\text{並聯：}V_{\\text{總}}=V_1=V_2,\\quad I_{\\text{總}}=I_1+I_2,\\quad \\frac{1}{R_{\\text{總}}}=\\frac{1}{R_1}+\\frac{1}{R_2}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>算並聯總電阻時算出 <span class='math' data-tex='\\frac{1}{R} = \\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}'></span>，就忘了取倒數而直接寫總電阻是 <span class='math' data-tex='1/2'></span>！（正確應取倒數變成 <span class='math' data-tex='2\\ \\Omega'></span>）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>並聯：電壓相同、電流相加、總電阻倒數相加（越並越小）。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Bb-IV-3 歐姆定律與電阻串並聯；Ja-IV-4 V-I 關係實驗。</p></div></div>",
    P: [
      ["同材質、相同截面積的兩條銅線，甲長 2 公尺、乙長 6 公尺，則兩者電阻大小比 R甲 : R乙 為何？", ["1 : 3", "3 : 1", "1 : 9", "1 : 1"], 0, "同材質與同截面積時，電阻與長度成正比，故 R甲 : R乙 = 2 : 6 = 1 : 3。"],
      ["一電阻器兩端加上 9 V 電壓時，測得通過電流為 3 A，則此電阻器的電阻為多少歐姆？", ["27 Ω", "3 Ω", "1/3 Ω", "12 Ω"], 1, "由歐姆定律 R = V / I = 9 / 3 = 3 Ω。"],
      ["承上題，若將該電阻器改接到 18 V 的電池上（溫度不變），則流過它的電流與電阻分別變為多少？", ["6 A，3 Ω", "6 A，6 Ω", "3 A，6 Ω", "1.5 A，3 Ω"], 0, "對歐姆導體而言，電阻不隨電壓改變，仍為 3 Ω；電流則增為 I = 18 / 3 = 6 A。"],
      ["將 4 Ω 與 8 Ω 兩個電阻「串聯」後接到 24 V 電池上，則流經整個電路的總電流為多少安培？", ["2 A", "3 A", "6 A", "9 A"], 0, "串聯總電阻 = 4 + 8 = 12 Ω；總電流 I = 24 ÷ 12 = 2 A。"],
      ["將 4 Ω 與 12 Ω 兩個電阻「並聯」，其等效總電阻為多少歐姆？", ["16 Ω", "8 Ω", "3 Ω", "4 Ω"], 2, "並聯總電阻 R = (4 × 12) / (4 + 12) = 48 / 16 = 3 Ω（比最小電阻 4 Ω 還小）。"],
      ["將 2 Ω 與 6 Ω 兩個電阻「並聯」後接到 12 V 電源上，則兩電阻上的電流比 I₂Ω : I₆Ω 為何？", ["1 : 3", "3 : 1", "1 : 1", "2 : 1"], 1, "並聯時兩端電壓相同，電流與電阻成反比：I₂Ω = 12/2 = 6 A，I₆Ω = 12/6 = 2 A，故比為 6 : 2 = 3 : 1。"]
    ],
    Q: [
      ["有一條均勻金屬線電阻為 4 Ω，若將它均勻拉長成原來的 2 倍長（總體積不變，故截面積變為原來的 1/2），則拉長後的電阻變為多少歐姆？", ["4 Ω", "8 Ω", "16 Ω", "2 Ω"], 2, "由 R ∝ L / A，長度變 2 倍且截面積變 1/2 倍，電阻變為 2 ÷ (1/2) = 4 倍，故 4 × 4 = 16 Ω。"],
      ["在 V-I 關係實驗中，甲導體畫出的斜直線比乙導體更靠近 V 軸（相同電流下甲所需電壓較大），則哪一個導體電阻較大？", ["甲", "乙", "一樣大", "無法比較"], 0, "由 R = V / I 可知，相同電流下電壓越大代表電阻越大，因此甲的電阻大於乙。"],
      ["將 5 Ω、10 Ω、15 Ω 三個電阻串聯後接到 60 V 電池上，請問 10 Ω 電阻兩端所分到的電壓為多少伏特？", ["10 V", "20 V", "30 V", "60 V"], 1, "總電阻 = 5+10+15 = 30 Ω，總電流 = 60 ÷ 30 = 2 A；10 Ω 電阻兩端電壓 = 2 × 10 = 20 V。"],
      ["家裡廚房的插座上同時並聯插了電鍋、微波爐與烤箱，每多插上一台電器打開使用，廚房總電路的「總電阻」與「總電流」會如何變化？", ["總電阻變大、總電流變小", "總電阻變小、總電流變大", "兩者皆不變", "總電阻變小、總電流變小"], 1, "電器彼此並聯，越並聯總電阻越小，在固定 110 V 電壓下總電流會越來越大（容易造成電線過載走火）。"],
      ["三個完全相同的電阻 R 並聯後的總電阻為 4 Ω，若改將這三個電阻「串聯」，則總電阻會變為多少歐姆？", ["12 Ω", "36 Ω", "4/3 Ω", "24 Ω"], 1, "三個相同電阻 R 並聯，總電阻為 R/3 = 4 Ω → 單一電阻 R = 12 Ω；改為串聯後總電阻 = 12 × 3 = 36 Ω。"],
      ["兩個燈泡 L₁ 與 L₂ 串聯接在電池上，結果發現 L₁ 比 L₂ 亮很多（已知兩燈泡符合歐姆定律且電流相同）。則兩燈泡的電阻大小關係為何？", ["L₁ 電阻較大", "L₂ 電阻較大", "兩者電阻相同", "流過 L₁ 電流較大"], 0, "串聯電流 I 相同，L₁ 較亮代表消耗功率較大（P = I²R），亦即分到較大電壓，故 L₁ 電阻較大。"],
      ["某電路將一個 6 Ω 電阻與另一個未知電阻 R 並聯後接到 12 V 電池，測得電池總電流為 5 A，則未知電阻 R 為多少歐姆？", ["2 Ω", "4 Ω", "6 Ω", "3 Ω"], 1, "6 Ω 支路電流 = 12 ÷ 6 = 2 A；因總電流為 5 A，故 R 支路電流 = 5 - 2 = 3 A；因此 R = 12 ÷ 3 = 4 Ω。"],
      ["下列哪一種元件「不遵守」歐姆定律（V 與 I 圖線不是過原點的直線）？", ["室溫固定下的定值電阻器", "工作時溫度劇烈上升的白熾燈絲與二極體", "定溫下的銅導線", "定溫下的碳膜電阻"], 1, "發光二極體（LED）與溫度會劇烈改變的鎢絲燈泡，其電阻會隨電壓或溫度變化，不遵守歐姆定律。"]
    ]
  },
  {
    t: "電能、電功率、電流熱效應與用電安全",
    code: "Bb-IV-4、Ja-IV-5",
    lec: "<div class='concept'><h3>觀念一：電能（<span class='math' data-tex='E'></span>）與電功率（<span class='math' data-tex='P'></span>）公式</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>電流通過電器時會將電能轉換成熱能、光能或動能。每秒鐘消耗的電能稱為<b>電功率（<span class='math' data-tex='P'></span>）</b>，單位是<b>瓦特（<span class='math' data-tex='\\text{W}'></span>）</b>；電能（<span class='math' data-tex='E'></span>）單位是<b>焦耳（<span class='math' data-tex='\\text{J}'></span>）</b>。<br>搭配歐姆定律 <span class='math' data-tex='V=IR'></span>，電功率有三個超好用變形公式：<br>1. <b><span class='math' data-tex='P = I \\times V'></span></b>（最通用！）；<br>2. <b><span class='math' data-tex='P = I^2 \\times R'></span></b>（適合<b>串聯</b>比較：電流 <span class='math' data-tex='I'></span> 相同，電阻越大越亮！）；<br>3. <b><span class='math' data-tex='P = \\frac{V^2}{R}'></span></b>（適合<b>並聯</b>比較：電壓 <span class='math' data-tex='V'></span> 相同，電阻越小越亮！）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>吹風機標示「110 V, 1100 W」，代表接在 110 V 插座上時，每秒消耗 1100 焦耳電能，且通過的電流是 <span class='math' data-tex='I = P / V = 1100 / 110 = 10\\text{ A}'></span>！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：甲燈泡電阻 <span class='math' data-tex='2\\ \\Omega'></span>、乙燈泡電阻 <span class='math' data-tex='4\\ \\Omega'></span>，若將兩者「並聯」接到電池上，哪一顆比較亮？若改為「串聯」呢？</p><p><b>詳解：</b>並聯看 <span class='math' data-tex='P = V^2/R'></span>（電壓同），電阻小的<b>甲</b>比較亮；串聯看 <span class='math' data-tex='P = I^2R'></span>（電流同），電阻大的<b>乙</b>比較亮！</p><div class='formula-box'><span class='math' data-tex='P = IV = I^2R = \\frac{V^2}{R},\\quad E = P \\cdot t'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把電器標示的瓦特數直接當成任何電壓下都固定消耗的瓦特數！例如「110 V, 100 W」的燈泡如果接到 <b>55 V（一半電壓）</b>的電源，因為電阻固定，由 <span class='math' data-tex='P=V^2/R'></span> 可知實際功率會變成 <b><span class='math' data-tex='(1/2)^2 = 1/4'></span></b>，也就是只有 <b>25 W</b>！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p><span class='math' data-tex='P=IV'></span>；串聯比 <span class='math' data-tex='I^2R'></span>（R大亮）；並聯比 <span class='math' data-tex='V^2/R'></span>（R小亮）；電壓減半功率變 1/4。</p></div></div>"
      + "<div class='concept'><h3>觀念二：電費計算與「度（kWh）」</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>焦耳太小了，台電計算電費用的單位是「<b>度</b>」，也就是「<b>千瓦·小時（<span class='math' data-tex='\\text{kW}\\cdot\\text{h}'></span>）</b>」！<br>計算公式：<b>電能（度）＝ 功率（<span class='math' data-tex='\\text{kW}'></span>）× 時間（<span class='math' data-tex='\\text{小時}'></span>）</b>。<br>換算成焦耳：<span class='math' data-tex='1\\text{ 度} = 1000\\text{ W} \\times 3600\\text{ s} = 3.6 \\times 10^6\\text{ 焦耳}'></span>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>一台 1500 W（＝1.5 kW）的冷氣連續開 4 小時，耗電 <span class='math' data-tex='1.5 \\times 4 = 6'></span> 度電；如果每度電 3 元，就花掉 18 元電費！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一盞 500 W 的電暖器每天使用 6 小時，30 天共耗電幾度？</p><p><b>詳解：</b>先將 500 W 換成 <span class='math' data-tex='0.5\\text{ kW}'></span>；總時間 <span class='math' data-tex='= 6 \\times 30 = 180\\text{ 小時}'></span>；總度數 <span class='math' data-tex='= 0.5 \\times 180 = 90'></span> 度。</p><div class='formula-box'><span class='math' data-tex='1\\text{ 度} = 1\\text{ kWh} = 3.6\\times 10^6\\text{ J}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>忘記把瓦特（W）除以 1000 換成千瓦（kW），直接拿 500 W 乘以小時！記住「<b>度</b>」一定是用 <b>千瓦 × 小時</b>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>度數＝千瓦(kW)×小時(h)；「度」是電能單位（不是功率單位）。</p></div></div>"
      + "<div class='concept'><h3>觀念三：電流熱效應、保險絲與無熔絲開關</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>電流通過電阻產生熱能的現象稱為<b>電流的熱效應</b>（如電鍋、電熱水瓶、吹風機、烤麵包機）。為了防止電線走火，電路中必須安裝保護裝置：<br>1. <b>保險絲</b>：利用「<b>低熔點、高電阻</b>」的合金製成，<b>串聯</b>在總電路（火線）上，當電流超過安全上限時會因電流熱效應熔斷，切斷電源；<br>2. <b>無熔絲開關（斷路器）</b>：超過額定電流會自動跳脫斷電，可重複扳回使用；<br>3. <b>三孔插座第三孔（接地線）</b>：連接電器金屬外殼到大地，防止漏電觸電！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>一條安全電流上限為 15 A 的延長線（110 V，最高耐受 <span class='math' data-tex='110\\times 15 = 1650\\text{ W}'></span>），同時插了 1200 W 吹風機和 1000 W 電鍋（合計 2200 W），總電流達 20 A，就會跳電！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：家庭 110 V 電源線上串聯了一個 20 A 的保險絲。現在同時開啟 1100 W 電鍋與 880 W 微波爐，請問還能再插一個幾瓦特的檯燈而不會燒斷保險絲？</p><p><b>詳解：</b>保險絲最大承受總功率 <span class='math' data-tex='= 110 \\times 20 = 2200\\text{ W}'></span>；目前已用 <span class='math' data-tex='1100 + 880 = 1980\\text{ W}'></span>，剩餘安全功率為 <span class='math' data-tex='2200 - 1980 = 220\\text{ W}'></span>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>保險絲燒斷了拿銅線或鐵絲去代替！銅的熔點高、電阻低，電流過載時不會熔斷，反而會讓牆壁裡的電線燒起來引起火災！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>保險絲：低熔點、高電阻、串聯於火線；接地線防觸電；總功率不可超過 V×安全電流。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Bb-IV-4 電能、電功率與電流熱效應；Ja-IV-5 居家用電安全。</p></div></div>",
    P: [
      ["「度」是生活中計算電費的單位，請問 1 度電代表的物理意義為何？", ["1 瓦特的電器使用 1 小時所消耗的電能", "1000 瓦特的電器使用 1 小時所消耗的電能", "1000 瓦特的電器使用 1 秒鐘所消耗的電能", "1 伏特的電池流過 1 安培電流"], 1, "1 度 = 1 千瓦·小時（kWh）= 1000 W × 1 小時 = 3.6 × 10⁶ 焦耳，為電能的單位。"],
      ["某電熱水瓶標示「110 V，880 W」，在正常使用時，流過電熱水瓶的電流為多少安培？", ["8 A", "0.125 A", "10 A", "12 A"], 0, "由 P = I × V 得 I = 880 ÷ 110 = 8 A。"],
      ["一盞標示「110 V，100 W」的傳統鎢絲燈泡，若誤接到 55 V 的電源上（假設電阻不變），則燈泡實際消耗的電功率變為多少瓦特？", ["50 W", "25 W", "200 W", "100 W"], 1, "電阻固定時，P = V² / R，電壓變為原來的 1/2 倍，功率變為 (1/2)² = 1/4 倍，即 100 ÷ 4 = 25 W。"],
      ["一台 1200 W 的吹風機每天使用 20 分鐘，連續使用 30 天共消耗幾度電？", ["12 度", "24 度", "36 度", "720 度"], 0, "1200 W = 1.2 kW；每天 20 分鐘 = 1/3 小時，30 天總時間 = 30 × (1/3) = 10 小時；耗電 = 1.2 × 10 = 12 度。"],
      ["關於家庭用電安全與保險絲的敘述，下列何者正確？", ["保險絲必須「並聯」在電器兩端", "保險絲應選用熔點高、電阻小的銅線製作", "保險絲是利用電流的熱效應原理，超過額定電流時自動熔斷保護電路", "若保險絲一直燒斷，換上更粗的鐵絲即可解決"], 2, "保險絲須「串聯」在火線上，並選用低熔點、高電阻合金，電流過大時因熱效應熔斷以保護電路。"],
      ["將 3 Ω 與 6 Ω 兩個電阻「串聯」後接上電池，則這兩個電阻消耗的電功率比 P₃Ω : P₆Ω 為何？", ["1 : 2", "2 : 1", "1 : 4", "1 : 1"], 0, "串聯時流經兩電阻的電流 I 相同，由 P = I²R 可知功率與電阻成正比，故比為 3 : 6 = 1 : 2。"]
    ],
    Q: [
      ["某家庭 110 V 電路裝有額定電流 15 A 的無熔絲開關。下列哪一組電器「同時插在該電路上並開啟」會導致跳電？", ["600 W 電鍋 + 800 W 烤箱", "1000 W 吹風機 + 800 W 微波爐", "1200 W 吸塵器 + 300 W 電視", "100 W 電風扇 + 50 W 檯燈"], 1, "110 V × 15 A = 1650 W 為最大安全功率。1000 + 800 = 1800 W > 1650 W，會造成過載跳電。"],
      ["把 3 Ω 與 6 Ω 兩個電阻改為「並聯」接上同一電池，請問這兩個電阻消耗的電功率比 P₃Ω : P₆Ω 為何？", ["1 : 2", "2 : 1", "1 : 4", "4 : 1"], 1, "並聯時兩電阻兩端電壓 V 相同，由 P = V² / R 可知功率與電阻成反比，故比為 1/3 : 1/6 = 2 : 1。"],
      ["三用電表或電度表（台電電表）用來測量家中「消耗了多少度電」，請問電度表測量的物理量是什麼？", ["電壓", "電流", "電功率", "電能"], 3, "「度（kWh）」是電功率乘以時間，屬於「電能」的單位。"],
      ["兩杯相同質量且初溫皆為 20°C 的水，分別放入電阻 5 Ω 與 10 Ω 的電熱絲（皆串聯在同一個直流電源上通電 5 分鐘，熱量無散失），哪一杯水溫度上升較高？", ["放入 5 Ω 電熱絲的水", "放入 10 Ω 電熱絲的水", "兩杯上升溫度一樣高", "無法判斷"], 1, "兩電熱絲串聯（電流 I 相同），由發熱量 H = I²Rt 可知電阻越大發熱越多，故 10 Ω 電熱絲放熱較多、水溫上升較高。"],
      ["承上題，若將這兩條 5 Ω 與 10 Ω 的電熱絲改為「並聯」接到同一個電源上加熱兩杯相同的水，哪一杯水溫度上升較高？", ["放入 5 Ω 電熱絲的水", "放入 10 Ω 電熱絲的水", "兩杯上升溫度一樣高", "無法判斷"], 0, "並聯時兩端電壓 V 相同，由 H = (V²/R)t 可知電阻越小發熱越多，故 5 Ω 電熱絲放熱較多。"],
      ["一個標示「110 V，600 W」的電鍋煮飯 30 分鐘，共消耗了多少焦耳的電能？", ["18000 焦耳", "1080000 焦耳", "300 焦耳", "600 焦耳"], 1, "30 分鐘 = 1800 秒，E = P × t = 600 × 1800 = 1080000 焦耳（1.08 × 10⁶ J）。"],
      ["三孔插頭中，除了火線與中性線的兩個扁平插腳外，多出來的第三根圓柱插腳（接地線）主要功能為何？", ["增加電器功率", "若電器漏電時將電流導向大地，防止使用者觸電", "讓電器比較省電", "用來固定插頭不掉落"], 1, "接地線連接電器金屬外殼與大地，萬一內部漏電，電流會經接地線導入大地，保障人體安全。"],
      ["下列哪一種電器「主要不是」利用電流的熱效應來運作？", ["電熨斗", "電烤箱", "電風扇", "電熱水器"], 2, "電風扇主要是利用「電流的磁效應」帶動馬達轉動（電能轉動能）；電熨斗、烤箱、熱水器皆主要利用熱效應。"]
    ]
  },
  {
    t: "伏打電池、鋅銅電池與電解、電鍍",
    code: "Jc-IV-1、Jc-IV-2",
    lec: "<div class='concept'><h3>觀念一：鋅銅電池的原理與電子流向</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>化學電池是將「<b>化學能轉換成電能</b>」的裝置（必為自發性氧化還原反應）。以最經典的<b>鋅銅電池</b>（鋅片插在硫酸鋅中、銅片插在硫酸銅中，中間用<b>鹽橋</b>連通）為例：<br>1. <b>負極（鋅片，活性大）</b>：鋅原子失去電子變成鋅離子溶入水中（<span class='math' data-tex='\\text{Zn} \\to \\text{Zn}^{2+} + 2e^-'></span>，發生<b>氧化反應</b>），故<b>鋅片質量減輕</b>；<br>2. <b>電子流向</b>：電子從負極（鋅片）經由外部導線與檢流計流向正極（銅片）；<br>3. <b>正極（銅片，活性小）</b>：水溶液中的銅離子接收電子析出銅附著在銅片上（<span class='math' data-tex='\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}'></span>，發生<b>還原反應</b>），故<b>銅片質量增加</b>，且原本藍色的硫酸銅溶液顏色會<b>變淡</b>！<br>4. <b>鹽橋功能</b>：溝通兩杯電路並維持<b>電中性</b>（陰離子游向負極杯、陽離子游向正極杯）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>用檸檬或馬鈴薯插上銅片跟鋅片就能讓電子錶亮起來，就是把果酸當作電解液的簡易伏打電池（活性大的鋅作負極、銅作正極）！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：鋅銅電池放電一段時間後，兩電極質量與硫酸銅溶液顏色有何變化？</p><p><b>詳解：</b>負極鋅片溶解變輕；正極銅片析出銅變重；正極燒杯中的 <span class='math' data-tex='\\text{Cu}^{2+}'></span> 濃度下降，故溶液藍色變淡。</p><div class='formula-box'><span class='math' data-tex='\\text{電池：活性大作負極（失電子氧化），活性小作正極（得電子還原）}'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 以為電子會跑進鹽橋裡面游過去！記住：<b>導線裡流動的是「電子」，水溶液與鹽橋裡流動的是「陰陽離子」</b>；<br>2. 把「正極」寫成銅原子變銅離子！其實正極燒杯裡是「溶液裡的銅離子」搶電子變銅，銅片本身並沒有參與反應（換成碳棒一樣可以當正極！）。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>電池看活性：大負小正（負極氧化變輕、正極還原變重）；電子走外線、離子走鹽橋。</p></div></div>"
      + "<div class='concept'><h3>觀念二：電解水與電解硫酸銅（碳棒電極）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p><b>電解</b>是電池的反過程：接上外加直流電源，把「<b>電能轉換成化學能</b>」！關鍵規則永遠是：<b>接電池正極的電極（陽極）發生氧化；接電池負極的電極（陰極）發生還原</b>！<br>1. <b>電解水</b>（加少量氫氧化鈉或硫酸幫助導電）：<br>　① <b>負極產生氫氣（<span class='math' data-tex='\\text{H}_2'></span>）</b>（有爆鳴聲、可燃）；<br>　② <b>正極產生氧氣（<span class='math' data-tex='\\text{O}_2'></span>）</b>（助燃、使線香復燃）；<br>　③ 體積比 <b><span class='math' data-tex='\\text{H}_2 : \\text{O}_2 = 2 : 1'></span></b>（口訣：<b>負氫正氧、二比一</b>）！<br>2. <b>碳棒電極電解硫酸銅</b>：負極（陰極）析出紅棕色<b>銅</b>（變重）；正極（陽極）產生<b>氧氣</b>，溶液藍色變淡。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>太空站把廢水通電電解，就能製造出供太空人呼吸的氧氣（正極）與作為燃料的氫氣（負極）！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：電解水實驗中，若正極收集到 12 mL 的氣體，請問該氣體是什麼？負極收集到的氣體體積為多少？</p><p><b>詳解：</b>「負氫正氧」，正極收集到的是<b>氧氣</b>；體積比 <span class='math' data-tex='\\text{H}_2:\\text{O}_2=2:1'></span>，故負極的氫氣體積為 <span class='math' data-tex='12 \\times 2 = 24\\text{ mL}'></span>。</p><div class='formula-box'><span class='math' data-tex='2\\text{H}_2\\text{O} \\xrightarrow{\\text{通電}} 2\\text{H}_2\\uparrow(\\text{負極}) + \\text{O}_2\\uparrow(\\text{正極})'></span></div></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把電解水的正負極氣體搞反！記住：氫離子帶正電（<span class='math' data-tex='\\text{H}^+'></span>），異性相吸所以會被吸去「<b>負極</b>」得到電子變成氫氣！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>電解：電能→化學能；電解水「負氫正氧」，氣體體積比 2 : 1。</p></div></div>"
      + "<div class='concept'><h3>觀念三：電鍍的原理與接法</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>想在鐵湯匙表面鍍上一層漂亮的銅或銀（防鏽又美觀），這叫做<b>電鍍</b>！三大黃金接法（例如「鐵湯匙鍍銅」）：<br>1. <b>被鍍物（鐵湯匙）接「負極」</b>（因為金屬離子帶正電，要讓它跑到負極還原析出附著在湯匙上！）；<br>2. <b>欲鍍金屬（純銅片）接「正極」</b>（銅片不斷溶解補充銅離子）；<br>3. <b>電鍍液含有欲鍍金屬的離子</b>（如硫酸銅溶液）。<br>電鍍過程中，正極銅片變輕、負極鐵湯匙變重（兩者變化量相等），且電鍍液中的銅離子濃度與藍色<b>保持不變</b>！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>水龍頭鍍鉻、紀念幣鍍金、鐵門鍍鋅防鏽，全部都要把要被鍍的物品接在電源「<b>負極</b>」！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：要在銅製鑰匙表面鍍上一層銀，請問電源正極、負極與電鍍液分別應如何配置？</p><p><b>詳解：</b>被鍍物（銅鑰匙）接<b>負極</b>；欲鍍金屬（純銀片）接<b>正極</b>；電鍍液選用含銀離子的溶液（如硝酸銀 <span class='math' data-tex='\\text{AgNO}_3'></span> 水溶液）。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>電鍍時誤用「交流電」（正負極一直來回切換），這樣剛鍍上去的金屬下一秒又溶回水裡了！電鍍與電解<b>一律使用直流電（DC）</b>。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>電鍍口訣：被鍍物接負極、欲鍍金屬接正極、電解液含欲鍍金屬離子（濃度不變）、用直流電。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Jc-IV-1 化學電池與能源轉換；Jc-IV-2 電解與電鍍實驗原理。</p></div></div>",
    P: [
      ["在「鋅銅電池」放電的過程中，電子是從哪裡經由導線流向哪裡？", ["從銅片經導線流向鋅片", "從鋅片經導線流向銅片", "從鹽橋流向銅片", "從硫酸銅溶液流向鋅片"], 1, "鋅的活性大於銅，故鋅片作負極失去電子，電子由負極（鋅片）經外部導線流向正極（銅片）。"],
      ["承上題，鋅銅電池放電一段時間後，下列哪一項觀察結果是「正確」的？", ["鋅片質量增加，銅片質量減輕", "硫酸銅溶液的藍色越來越深", "鋅片質量減輕，銅片質量增加，硫酸銅溶液藍色變淡", "鹽橋中的電子大量移向正極"], 2, "負極鋅片溶解成 Zn²⁺ 變輕；正極溶液中的 Cu²⁺ 得電子析出銅附著在銅片上使銅片變重、藍色變淡；鹽橋中移動的是離子而非電子。"],
      ["做「電解水」實驗時，通常會在水中加入少許氫氧化鈉或稀硫酸，其主要目的為何？", ["當作反應物產生更多氧氣", "幫助導電，加快電解反應速率", "中和水的酸鹼值", "讓氫氣帶有香味"], 1, "純水幾乎不導電，加入強電解質（如氫氧化鈉）可大幅增加水中的離子濃度以幫助導電。"],
      ["電解水實驗中，接在電源「負極」與「正極」的試管所收集到的氣體種類與體積比（負極 : 正極）為何？", ["氫氣 : 氧氣 = 2 : 1", "氧氣 : 氫氣 = 2 : 1", "氫氣 : 氧氣 = 1 : 2", "氫氣 : 氯氣 = 1 : 1"], 0, "口訣「負氫正氧、2：1」，負極產生氫氣，正極產生氧氣，體積比為 2 : 1。"],
      ["如果想在「鐵製獎牌」表面電鍍一層「銅」，應該如何連接直流電源與選用電鍍液？", ["鐵獎牌接正極，銅片接負極，使用硫酸銅溶液", "鐵獎牌接負極，銅片接正極，使用硫酸銅溶液", "鐵獎牌接負極，銅片接正極，使用硫酸鐵溶液", "兩極都用碳棒，使用硫酸銅溶液"], 1, "被鍍物（鐵獎牌）接負極，欲鍍金屬（銅片）接正極，電鍍液含欲鍍金屬離子（硫酸銅溶液）。"],
      ["承上題，電鍍銅的過程中，電鍍液（硫酸銅溶液）的藍色深淺會如何變化？", ["越來越深", "越來越淡", "幾乎保持不變", "變成紅色"], 2, "正極銅片每溶解 1 個銅離子，負極鐵獎牌就同時析出 1 個銅原子，溶液中 Cu²⁺ 濃度幾乎不變，故藍色不變。"]
    ],
    Q: [
      ["在一個簡易水果電池中，將「鎂帶」與「銅片」同時插進檸檬裡，並用導線連接檢流計。已知活性：鎂 > 銅，請問何者為電池的負極？", ["銅片", "鎂帶", "檸檬汁", "檢流計"], 1, "金屬活性較大者容易失去電子發生氧化反應，在電池中一律擔任負極，故鎂帶為負極。"],
      ["鋅銅電池中，連結兩個燒杯的 U 形管「鹽橋」內部裝有硝酸鉀（KNO₃）水溶液。放電時，鹽橋中的鉀離子（K⁺）與硝酸根離子（NO₃⁻）各會游向哪一個燒杯？", ["K⁺ 游向正極杯（銅杯），NO₃⁻ 游向負極杯（鋅杯）", "K⁺ 游向負極杯，NO₃⁻ 游向正極杯", "兩種離子都游向正極杯", "兩種離子都留在鹽橋內不動"], 0, "負極鋅杯不斷產生 Zn²⁺ 正電荷，故鹽橋中的負離子（NO₃⁻）游向負極杯中和；正極銅杯不斷消耗 Cu²⁺，故正離子（K⁺）游向正極杯補充，以維持電中性。"],
      ["以「碳棒」為電極進行「電解硫酸銅水溶液」實驗時，請問正極與負極各有什麼現象？", ["負極析出銅，正極產生氧氣", "正極析出銅，負極產生氫氣", "負極析出銅，正極產生氫氣", "正極與負極都產生氣體"], 0, "負極吸引 Cu²⁺ 還原析出紅棕色的銅；正極為惰性碳棒不溶解，改由水分子氧化產生氧氣（O₂）。"],
      ["電池與電解槽的比較，下列敘述何者「錯誤」？", ["電池是將化學能轉為電能；電解是將電能轉為化學能", "電池與電解的過程都屬於氧化還原反應", "兩者都必須使用直流電操作或輸出", "電池的負極發生還原反應，正極發生氧化反應"], 3, "不論電池或電解，失電子「氧化」反應都在陽極（電池的負極、電解的正極）；得電子「還原」反應都在陰極（電池的正極、電解的負極）。"],
      ["市面上常見的「乾電池（碳鋅電池）」與「鹼性電池」，用完後不能隨意丟棄在一般垃圾中，主要原因為何？", ["裡面含有大量氧氣容易爆炸", "內部含有重金屬（如鋅、錳、汞等）與強鹼電解質，會汙染土壤與水源", "電池外殼會自動溶解產生酸雨", "為了收集裡面的純水"], 1, "廢乾電池含重金屬與腐蝕性化學物質，須交由資源回收管道妥善處理。"],
      ["小華進行電解水實驗，發現甲試管收集到的氣體點火後會發出「爆鳴聲」並燃燒，乙試管收集到的氣體可使餘燼復燃。則甲試管接在電源的哪一極？", ["正極", "負極", "無法判斷", "同時接正負極"], 1, "可燃且有爆鳴聲的是氫氣，在電解水實驗中由電源的「負極」產生。"],
      ["某生將硫酸銅水溶液改為「酒精水溶液」插進電鍍槽中，結果燈泡不亮且無法電鍍，最主要原因為何？", ["酒精是分子化合物，溶於水不解離出離子，無法導電", "酒精會跟銅片爆炸", "酒精太貴", "銅在酒精裡會變成金"], 0, "電解與電鍍液必須是能解離出自由移動陰陽離子的「電解質」，酒精是非電解質，無法導電。"],
      ["鉛蓄電池（汽機車電瓶）充電時，電源的正極應連接鉛蓄電池的哪一極？", ["負極", "正極", "哪一極都可以", "只能接外殼"], 1, "二次電池充電時必須「正接正、負接負」，才能迫使原本放電的化學反應逆向進行回復原本物質。"]
    ]
  },
  {
    t: "磁場、電流磁效應與電磁感應",
    code: "Bb-IV-5、Ja-IV-6",
    lec: "<div class='concept'><h3>觀念一：磁場、磁力線與地磁</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>磁鐵周圍存在磁場，我們用假想的<b>磁力線</b>來描述它：在磁鐵<b>外部，磁力線由 N 極出發回到 S 極</b>（內部由 S 到 N，形成封閉曲線，永不相交）；<b>磁力線越密集的地方磁場越強</b>（如兩極端點）。小磁針的 <b>N 極所指的方向，就是該點的磁場方向</b>！<br>地球本身是一顆大磁鐵，地理北極附近其實是「<b>地磁 S 極</b>」（所以才能吸引磁針 N 極指向北方！）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>把一根條形磁鐵摔斷成兩截，每一截都還是同時擁有 N 極和 S 極（磁單極不存在），不會出現只有 N 極的半截磁鐵！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：將一小磁針放在條形磁鐵 N 極正右側的桌面上，磁針的 N 極會指向哪個方向？</p><p><b>詳解：</b>磁鐵外部磁力線由 N 極出發，在 N 極正右側的磁場方向向右（背離 N 極），故磁針 N 極指向<b>右方</b>。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>以為磁力線在磁鐵內部也是從 N 到 S！記住：磁力線是<b>封閉迴圈</b>，外部 N→S，內部 S→N。</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>磁鐵外部 N→S（內部 S→N）；磁力線不相交、越密越強；地理北極＝地磁 S 極。</p></div></div>"
      + "<div class='concept'><h3>觀念二：電流磁效應（安培右手定則）與電磁鐵</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>丹麥科學家厄斯特發現：<b>只要導線通有電流，周圍就會產生磁場（電生磁）</b>，稱為電流磁效應！判斷方向全靠<b>安培右手定則（一律用右手！）</b>：<br>1. <b>長直導線</b>：右手大拇指指向<b>電流（<span class='math' data-tex='I'></span>）方向</b>，四指彎曲握住的方向就是<b>磁場方向</b>（同心圓）；<br>2. <b>螺線管（線圈）</b>：四指彎曲順著線圈上的<b>電流方向</b>握住，大拇指伸直指向的就是線圈的 <b>N 極</b>！<br>在螺線管內放入<b>軟鐵棒</b>就成為「<b>電磁鐵</b>」：<b>電流越大、線圈匝數越多</b>，磁力越強；改變電流方向或線圈繞向，N/S 極會對調！</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>廢鐵回收場的大吊車吸盤、家裡的門鈴與電風扇馬達，核心都是通電才產生磁性的「電磁鐵」；斷電後磁性立刻消失，鐵塊就掉下來了！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：一條東西向的水平長直導線放在小磁針正上方，當導線通以「由東向西」的電流時，下方磁針的 N 極會向哪個方向偏轉？</p><p><b>詳解：</b>伸出右手大拇指指向「西」（電流方向），四指在導線「下方」指向「<b>南</b>」，故磁針 N 極會向<b>南</b>偏轉（若不計地磁影響則指向正南，計入地磁則向西南偏轉）。</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>1. 考試緊張伸出「左手」比！一定要檢查自己是伸出<b>右手</b>！<br>2. 看螺線管正負極繞線時沒看清導線是「從前面繞上去」還是「從後面繞下來」！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>電生磁＝電流磁效應（右手定則：直導線大拇指＝I，螺線管四指＝I、大拇指＝N極）。</p></div></div>"
      + "<div class='concept'><h3>觀念三：載流導線在磁場中受力（馬達）與電磁感應（發電機）</h3>"
      + "<div class='cb cb-plain'><span class='cb-tag'>白話說明</span><p>1. <b>載流導線在磁場中受力（右手開掌定則）</b>：把通電導線放進磁鐵的磁場中，會受到磁力作用（<b>電能 → 力學能</b>，應用於<b>電動機／馬達</b>）。右手伸平：大拇指＝電流 <span class='math' data-tex='I'></span>、四指＝磁場 <span class='math' data-tex='B'></span>（N→S）、掌心推出方向＝受力方向（電流平行磁場時受力為 0！）。<br>2. <b>電磁感應（磁生電，法拉第發現）</b>：當穿過線圈的「<b>磁場發生變化</b>」時（磁鐵插進或拔出線圈），線圈就會產生<b>感應電流</b>（應用於<b>發電機、變壓器</b>）。若磁鐵靜止不動地停在線圈裡面，<b>沒有磁場變化，就不會產生感應電流</b>！感應電流的強度與「<b>磁場變化快慢（移動速度）</b>」及「<b>線圈匝數</b>」成正比，方向遵守冷次定律（永遠抵抗磁場的變化）。</p></div>"
      + "<div class='cb cb-life'><span class='cb-tag'>生活例子</span><p>發電機轉得越快（如狂風吹動風力發電機葉片），磁場變化越快，發出來的電就越多！把磁鐵塞進線圈後停著不動，檢流計指針立刻歸零不發電！</p></div>"
      + "<div class='cb cb-ex'><span class='cb-tag'>例題詳解</span><p class='exq'>例題：將磁鐵的 N 極快速插入一個連接檢流計的封閉線圈中，檢流計指針向右偏轉。若改為把 N 極「快速拔出」線圈，指針會如何偏轉？</p><p><b>詳解：</b>磁通量變化方向相反（從增加變減少），故產生的感應電流方向也相反，檢流計指針會向<b>左</b>偏轉！</p></div>"
      + "<div class='cb cb-err'><span class='cb-tag'>常見錯誤</span><p>把「電動機（馬達：通電轉動，靠電流受力）」和「發電機（轉動發電，靠電磁感應）」搞混！</p></div>"
      + "<div class='cb cb-memo'><span class='cb-tag'>記憶重點</span><p>馬達＝通電受力轉動（右手開掌）；發電機＝電磁感應（磁場有「變化」才生電，不動沒電）。</p></div></div>"
      + "<div class='curr-box'><p class='curr-title'>108 課綱參考</p><div class='curr-body'><p>學習內容代碼：Bb-IV-5 電流磁效應、磁力與電磁感應；Ja-IV-6 電磁實驗探究。</p></div></div>",
    P: [
      ["關於磁鐵與磁力線的敘述，下列何者「錯誤」？", ["在磁鐵外部，磁力線由 N 極出發回到 S 極", "磁力線越密集的地方，代表該處磁場越強", "兩條磁力線在磁場極強處會互相交叉", "小磁針靜止時 N 極所指的方向即為該處的磁場方向"], 2, "磁力線代表該點唯一的磁場方向，因此任意兩條磁力線絕對不會相交。"],
      ["最先發現「通有電流的導線周圍會產生磁場（電流磁效應）」的科學家是誰？", ["法拉第", "厄斯特", "牛頓", "歐姆"], 1, "1820 年丹麥科學家厄斯特發現通電導線能使磁針偏轉，揭開電磁學序幕；法拉第則發現電磁感應。"],
      ["想增強一個「電磁鐵」的磁力強度，下列哪一種做法無效？", ["增加電池串聯數目以增大電流", "增加線圈纏繞的匝數", "在線圈中央放入一根軟鐵棒", "把線圈中央的軟鐵棒抽出來換成木棒"], 3, "木棒不是磁性物質無法被磁化集中磁力線，把軟鐵棒換成木棒反而會使磁力大幅減弱。"],
      ["將一根南北向的水平長直導線放在小磁針正上方（小磁針原本 N 極指向北方），當導線通以「由南向北」的強大電流時，下方磁針的 N 極會往哪個方向偏轉？", ["向東偏轉", "向西偏轉", "向南偏轉", "完全不偏轉"], 1, "右手大拇指指向北方（電流方向），四指在導線「下方」指向西方，故磁針 N 極會向西偏轉。"],
      ["關於「電磁感應（磁生電）」現象，下列哪一種操作「無法」讓線圈產生感應電流？", ["將磁鐵 N 極快速插進線圈", "將磁鐵 N 極快速從線圈中拔出", "讓磁鐵靜止不動地停留在線圈正中央", "磁鐵不動，將線圈快速套進或抽離磁鐵"], 2, "電磁感應的必要條件是穿過線圈的「磁場必須發生變化」，磁鐵與線圈相對靜止時不會產生感應電流。"],
      ["下列哪一種電器主要是利用「電流在磁場中受力轉動（電動機原理）」來運作的？", ["電鍋", "電風扇", "吹風機的電熱絲", "台電發電機"], 1, "電風扇馬達是將電能轉為動能的電動機；電鍋與電熱絲靠電流熱效應，發電機靠電磁感應。"]
    ],
    Q: [
      ["在地球表面拿著指南針，指南針的 N 極會指向地理北極方向，其物理原因為何？", ["地理北極附近是地磁的 N 極", "地理北極附近是地磁的 S 極，異名極相吸", "地球北半球只有 N 極沒有 S 極", "大氣層風向將磁針吹向北方"], 1, "異名磁極相吸，磁針的 N 極被吸引指向北方，代表地球地理北極附近其實是「地磁 S 極」。"],
      ["將一個鋁製空心圓環用細線吊起來，若將條形磁鐵的 N 極「快速靠近」鋁環，根據冷次定律（抵抗變化），鋁環會如何反應？", ["被吸引靠近磁鐵", "被排斥而向遠離磁鐵的方向擺動", "完全靜止不動", "立刻融化"], 1, "N 極靠近使磁通量增加，鋁環會產生感應電流形成 N 極對著磁鐵來「抵抗靠近」，因此會被排斥擺開。"],
      ["在一條垂直紙面、「電流垂直射出紙面（朝向你）」的長直導線周圍，其磁力線的方向為何？", ["順時針方向的同心圓", "逆時針方向的同心圓", "由左向右的平行直線", "輻射狀向外發散"], 1, "右手大拇指垂直紙面朝向自己（射出紙面），四指彎曲的方向即為「逆時針方向」的同心圓。"],
      ["把兩根相同的長直導線平行放置，分別通入「相同方向」的電流，兩條導線之間會發生什麼現象？（提示：用安培右手定則＋右手開掌定則）", ["互相排斥分開", "互相吸引靠近", "上下錯開", "完全沒有作用力"], 1, "兩條平行導線通以「同向電流」會互相吸引；通以「反向電流」則會互相排斥。"],
      ["將一載流導線放入 U 形磁鐵的磁場中，發現導線受到向上的磁力。如果想要讓導線改為受到「向下」的磁力，可以採取哪一種做法？", ["同時將電流反向，且將磁鐵 N、S 極對調", "只將電流方向對調（或只將磁鐵 N、S 極對調）", "增大電池電壓", "將導線轉成與磁場平行的方向"], 1, "只改變電流或磁場其中「一項」的方向，受力方向就會反轉；若兩者同時對調，負負得正受力方向不變。"],
      ["關於「變壓器」的運作原理與使用限制，下列敘述何者正確？", ["利用電流熱效應，可使用直流電", "利用電磁感應，必須使用「交流電」才能不斷改變磁場以升降電壓", "只能用來把電壓變大，不能把電壓變小", "可以直接把 1.5 V 乾電池升壓成 110 V"], 1, "變壓器靠初級線圈磁場不斷變化來感應次級線圈電壓，因此只能使用方向與大小隨時間變化的「交流電」。"],
      ["若想使一個「電動機（直流馬達）」轉動得更快，下列哪種做法「無效」？", ["增加電池電壓以增大電流", "改用磁力更強的永久磁鐵", "增加線圈的匝數", "把永久磁鐵的 N、S 極對調"], 3, "N、S 極對調只會改變馬達的「轉動方向（正轉變反轉）」，不會讓馬達轉得更快。"],
      ["手持磁鐵靠近靜止的線圈時，線圈產生的感應電流大小，與下列哪一項因素「無關」？", ["磁鐵移動的速度快慢", "磁鐵本身的磁場強度", "線圈纏繞的匝數", "線圈外面塗的絕緣漆顏色"], 3, "感應電流大小取決於磁場變化速率（移動快慢、磁鐵強弱）與線圈匝數，與絕緣漆顏色無關。"]
    ]
  }
];


window.VISUALS = window.VISUALS || {};

window.VISUALS['g9-phy:0'] = {
  title: '點點看：x-t 圖與 v-t 圖的斜率與面積意義',
  def: 'xt',
  spots: {
    xt: ['x-t 圖（位置-時間）：斜率 ＝ 速度 v', '斜直線表示等速度運動；水平線表示靜止；若線往下斜（斜率負）代表往反方向運動；兩線交點代表「相遇」。'],
    vt: ['v-t 圖（速度-時間）：斜率 ＝ 加速度，面積 ＝ 位移', '水平線代表等速度（加速度為 0）；圖線與時間軸夾的「面積」就是位移（時間軸上方為正位移、下方為負位移）。'],
    avg: ['平均速率 vs 平均速度：路徑長 vs 位移', '平均速率 ＝ 總路徑長 ÷ 總時間；平均速度 ＝ 位移（起點到終點直線距離）÷ 總時間。繞操場一圈回原點，平均速度為 0！']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="x-t與v-t運動圖形圖解">' +
    '<g class="vh" data-spot="xt">' +
      '<rect x="12" y="14" width="152" height="122" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">x-t 圖（位置-時間）</text>' +
      '<line x1="34" y1="114" x2="146" y2="114" stroke="#22304d" stroke-width="1.8"/><text x="148" y="118" font-size="10" fill="#22304d">t</text>' +
      '<line x1="34" y1="42" x2="34" y2="114" stroke="#22304d" stroke-width="1.8"/><text x="26" y="48" font-size="10" fill="#22304d">x</text>' +
      '<line x1="34" y1="108" x2="90" y2="62" stroke="#2d7ff9" stroke-width="2.5"/>' +
      '<line x1="90" y1="62" x2="140" y2="62" stroke="#d63a2f" stroke-width="2.5"/>' +
      '<text x="60" y="76" font-size="10" font-weight="700" fill="#20509e">等速</text>' +
      '<text x="115" y="56" font-size="10" font-weight="700" fill="#d63a2f">靜止</text>' +
      '<text x="88" y="129" text-anchor="middle" font-size="10" font-weight="700" fill="#20509e">斜率 ＝ 速度 v</text>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="vt">' +
      '<rect x="176" y="14" width="152" height="122" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">v-t 圖（速度-時間）</text>' +
      '<line x1="198" y1="114" x2="310" y2="114" stroke="#22304d" stroke-width="1.8"/><text x="312" y="118" font-size="10" fill="#22304d">t</text>' +
      '<line x1="198" y1="42" x2="198" y2="114" stroke="#22304d" stroke-width="1.8"/><text x="190" y="48" font-size="10" fill="#22304d">v</text>' +
      '<rect x="198" y="68" width="96" height="46" fill="#a7f3d0" opacity="0.8"/>' +
      '<line x1="198" y1="68" x2="294" y2="68" stroke="#159a6c" stroke-width="2.5"/>' +
      '<text x="246" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#0d5c42">面積 ＝ 位移</text>' +
      '<text x="252" y="129" text-anchor="middle" font-size="10" font-weight="700" fill="#0d5c42">水平線 ＝ 等速度</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="avg">' +
      '<rect x="12" y="144" width="316" height="42" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="170" y="162" text-anchor="middle" font-size="11.5" font-weight="800" fill="#8a4d00">平均速率 ＝ 路徑長 ÷ 時間 ｜ 平均速度 ＝ 位移 ÷ 時間</text>' +
      '<text x="170" y="178" text-anchor="middle" font-size="10.5" fill="#22304d">只有「同方向直線運動」時，路徑長才會等於位移大小</text>' +
      '<circle class="vh-dot" cx="318" cy="152" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="156" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-phy:1'] = {
  title: '點點看：等加速度運動與自由落體',
  def: 'acc',
  spots: {
    acc: ['等加速度公式與 v-t 斜直線', 'a ＝ (v₂ - v₁) / Δt，在 v-t 圖上是一條斜直線（斜率即加速度 a），圖線下面積（梯形或三角形）就是位移 Δx ＝ v₀t + ½at²。'],
    free: ['自由落體：g ＝ 9.8 m/s² 向下（與質量無關！）', '忽略空氣阻力時，重球與輕球同時同高落下會「同時著地」。每秒速度向下增加 9.8 m/s，打點計時器點距越來越寬且相鄰間距差相等（ΔS = aT²）。'],
    up: ['鉛直上拋：最高點速度 v ＝ 0，但加速度仍是 g！', '常考陷阱！球拋到最高點瞬間「速度為 0」，但地球重力仍在，所以加速度依然是 9.8 m/s² 向下，不是 0！']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="等加速度與自由落體圖解">' +
    '<g class="vh" data-spot="acc">' +
      '<rect x="12" y="14" width="152" height="118" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">等加速度 v-t 圖</text>' +
      '<line x1="34" y1="112" x2="146" y2="112" stroke="#22304d" stroke-width="1.8"/>' +
      '<line x1="34" y1="42" x2="34" y2="112" stroke="#22304d" stroke-width="1.8"/>' +
      '<polygon points="34,96 134,50 134,112 34,112" fill="#bfdbfe" opacity="0.7"/>' +
      '<line x1="34" y1="96" x2="134" y2="50" stroke="#2d7ff9" stroke-width="3"/>' +
      '<text x="96" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#20509e">面積=Δx</text>' +
      '<text x="88" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#20509e">斜率 a ＝ Δv / Δt</text>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="free">' +
      '<rect x="176" y="14" width="152" height="118" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">自由落體 (g=9.8)</text>' +
      '<circle cx="222" cy="48" r="5" fill="#159a6c"/>' +
      '<circle cx="222" cy="60" r="5" fill="#159a6c"/>' +
      '<circle cx="222" cy="78" r="5" fill="#159a6c"/>' +
      '<circle cx="222" cy="102" r="5" fill="#159a6c"/>' +
      '<text x="275" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d5c42">點距漸增</text>' +
      '<text x="275" y="84" text-anchor="middle" font-size="10.5" fill="#22304d">與質量無關</text>' +
      '<text x="275" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d5c42">同時著地</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="up">' +
      '<rect x="12" y="140" width="316" height="46" rx="10" fill="#fee2e2" stroke="#d63a2f" stroke-width="2"/>' +
      '<text x="170" y="160" text-anchor="middle" font-size="11.5" font-weight="800" fill="#a32418">鉛直上拋最高點：瞬時速度 v ＝ 0，但加速度仍是 g 向下！</text>' +
      '<text x="170" y="177" text-anchor="middle" font-size="10.5" fill="#22304d">上升時間 ＝ 落下時間；回到原高度時速率相等</text>' +
      '<circle class="vh-dot" cx="318" cy="148" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="152" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-phy:2'] = {
  title: '點點看：牛頓三大運動定律與圓周向心力',
  def: 'n1',
  spots: {
    n1: ['第一定律（慣性）：合力 F＝0 → 靜者恆靜、動者等速直線', '質量越大，慣性越大（越難改變運動狀態）。公車突然煞車人往前傾、拍打棉被灰塵掉落都是慣性。'],
    n2: ['第二定律（F ＝ m × a）：合力與加速度同方向', '1 牛頓 (N) ＝ 使 1 kg 物體產生 1 m/s² 加速度的力。注意 F 必須是「合力」（如拉力減摩擦力）。'],
    n3: ['第三定律（作用與反作用）：大小相等、方向相反、作用在「不同物體」', '兩力同時產生與消失，因為作用在「不同物體」上，所以「絕對不能互相抵銷」！'],
    cent: ['等速率圓周運動：向心力恆指向圓心', '速度方向沿切線一直改變，故屬於「加速度運動」；萬有引力公式 F ＝ GMm / r²（距離變 2 倍，引力變 1/4）。']
  },
  svg: '<svg viewBox="0 0 340 200" role="img" aria-label="牛頓三大定律與圓周運動圖解">' +
    '<g class="vh" data-spot="n1">' +
      '<rect x="12" y="12" width="152" height="82" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">第一定律：慣性</text>' +
      '<text x="88" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">F合 ＝ 0 → a ＝ 0</text>' +
      '<text x="88" y="76" text-anchor="middle" font-size="10.5" fill="#20509e">靜恆靜、動者等速直線</text>' +
      '<circle class="vh-dot" cx="154" cy="20" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="24" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="n2">' +
      '<rect x="176" y="12" width="152" height="82" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d5c42">第二定律：F ＝ ma</text>' +
      '<text x="252" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">a 與合力成正比</text>' +
      '<text x="252" y="76" text-anchor="middle" font-size="10.5" fill="#0d5c42">a 與質量成反比</text>' +
      '<circle class="vh-dot" cx="318" cy="20" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="24" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="n3">' +
      '<rect x="12" y="104" width="152" height="84" rx="10" fill="#fee2e2" stroke="#d63a2f" stroke-width="2"/>' +
      '<text x="88" y="124" text-anchor="middle" font-size="12.5" font-weight="800" fill="#a32418">第三定律：作用力</text>' +
      '<text x="88" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">大小相等・方向相反</text>' +
      '<text x="88" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#a32418">不同物體 → 不可抵銷</text>' +
      '<circle class="vh-dot" cx="154" cy="112" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="116" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
    '<g class="vh" data-spot="cent">' +
      '<rect x="176" y="104" width="152" height="84" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="252" y="124" text-anchor="middle" font-size="12.5" font-weight="800" fill="#8a4d00">圓周與萬有引力</text>' +
      '<text x="252" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">向心力指向圓心</text>' +
      '<text x="252" y="168" text-anchor="middle" font-size="10.5" fill="#8a4d00">F ＝ GMm / r²</text>' +
      '<circle class="vh-dot" cx="318" cy="112" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="116" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">4</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-phy:3'] = {
  title: '點點看：功（W＝F·S）、功率與力學能守恆',
  def: 'work',
  spots: {
    work: ['作功三條件：W ＝ F × S（力與位移需平行）', '若「位移為 0」（推牆推不動）或「力與位移垂直」（提書包水平走、圓周運動的向心力），作功皆為 0！'],
    power: ['功率 P ＝ W / t（單位：瓦特 W ＝ 焦耳/秒）', '功率衡量「作功的快慢」。馬達功率越大，把相同重物吊到相同高度所需的時間越短。'],
    cons: ['力學能守恆：動能 K（½mv²）＋ 重力位能 U（mgh）＝ 定值', '在無摩擦力的滑軌或單擺中，最高點位能最大（動能=0）；最低點位能最小、動能最大（速率最快），總和維持不變。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="功功率與力學能守恆圖解">' +
    '<g class="vh" data-spot="cons">' +
      '<rect x="12" y="14" width="186" height="122" rx="10" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="105" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">力學能守恆（K ＋ U ＝ 定值）</text>' +
      '<path d="M28,50 Q105,134 182,50" fill="none" stroke="#20509e" stroke-width="2.5"/>' +
      '<circle cx="38" cy="60" r="6" fill="#d63a2f"/><text x="38" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#d63a2f">U最大</text>' +
      '<circle cx="105" cy="92" r="6" fill="#159a6c"/><text x="105" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#0d5c42">最低點 K最大</text>' +
      '<circle cx="172" cy="60" r="6" fill="#d63a2f"/><text x="172" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#d63a2f">U最大</text>' +
      '<circle class="vh-dot" cx="188" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="188" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="work">' +
      '<rect x="206" y="14" width="122" height="122" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="267" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#8a4d00">作功 W ＝ F·S</text>' +
      '<text x="267" y="58" text-anchor="middle" font-size="10.5" fill="#22304d">F ⊥ S → W ＝ 0</text>' +
      '<text x="267" y="78" text-anchor="middle" font-size="10.5" fill="#22304d">S ＝ 0 → W ＝ 0</text>' +
      '<text x="267" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d63a2f">水平提物不作功</text>' +
      '<text x="267" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8a4d00">單位：焦耳 (J)</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="power">' +
      '<rect x="12" y="144" width="316" height="42" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="170" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">功率 P ＝ W / t（瓦特 W ＝ J/s）</text>' +
      '<text x="170" y="178" text-anchor="middle" font-size="10.5" fill="#22304d">動能 K ＝ ½mv² ｜ 重力位能 U ＝ mgh（g=9.8）</text>' +
      '<circle class="vh-dot" cx="318" cy="152" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="156" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-phy:4'] = {
  title: '點點看：槓桿力矩平衡與定滑輪／動滑輪',
  def: 'lever',
  spots: {
    lever: ['槓桿平衡：順時針力矩 ＝ 逆時針力矩（F₁d₁ ＝ F₂d₂）', '力臂 d 是支點到「作用力延伸線」的「垂直距離」。施力臂越長越省力，但必費時（移動距離較長），絕不能省功！'],
    fixed: ['定滑輪：不省力也不費力（只改變施力方向）', '本質是「等臂槓桿」（施力臂＝抗力臂＝半徑 r）。拉繩 1 公尺，重物上升 1 公尺。'],
    move: ['動滑輪：省一半力（F ＝ ½ W），但拉繩距離變 2 倍', '本質是「施力臂＝2倍抗力臂」的槓桿。拉力只需物重的一半，但重物上升 h，手要拉 2h 的繩子，總作功仍然相同（W 不變）。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="槓桿力矩與滑輪圖解">' +
    '<g class="vh" data-spot="lever">' +
      '<rect x="12" y="14" width="156" height="170" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="90" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#8a4d00">槓桿力矩平衡</text>' +
      '<line x1="26" y1="88" x2="154" y2="88" stroke="#22304d" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="90,90 80,110 100,110" fill="#e08a00"/>' +
      '<rect x="34" y="68" width="22" height="18" fill="#d63a2f"/><text x="45" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#d63a2f">F₁</text>' +
      '<line x1="142" y1="88" x2="142" y2="118" stroke="#2d7ff9" stroke-width="2.5"/><text x="142" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#20509e">F₂</text>' +
      '<text x="90" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#22304d">F₁ × d₁ ＝ F₂ × d₂</text>' +
      '<text x="90" y="170" text-anchor="middle" font-size="10.5" fill="#8a4d00">省力必費距離（不省功）</text>' +
      '<circle class="vh-dot" cx="158" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="158" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="fixed">' +
      '<rect x="176" y="14" width="152" height="80" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="252" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">定滑輪（等臂槓桿）</text>' +
      '<text x="252" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">F ＝ W（不省力）</text>' +
      '<text x="252" y="76" text-anchor="middle" font-size="10.5" fill="#20509e">優點：只改變施力方向</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="move">' +
      '<rect x="176" y="104" width="152" height="80" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">動滑輪（省力機械）</text>' +
      '<text x="252" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">F ＝ ½ W（省一半力）</text>' +
      '<text x="252" y="166" text-anchor="middle" font-size="10.5" fill="#0d5c42">缺點：拉繩距離變 2 倍</text>' +
      '<circle class="vh-dot" cx="318" cy="112" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="116" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-phy:5'] = {
  title: '點點看：靜電感應與安培計／伏特計接法',
  def: 'stat',
  spots: {
    stat: ['靜電與電荷移動：只有「電子」能移動，質子不動', '帶電體靠近導體會發生「靜電感應」（近端異性電、遠端同性電）；接地時，電子會流向大地或從大地流入中和遠端電荷。'],
    amp: ['安培計（A）：測電流，必須與待測電器「串聯」', '安培計內電阻極小，若不小心「並聯」或直接接在電池兩極，會造成短路燒毀！正極接電池正極端。'],
    volt: ['伏特計（V）：測電壓，必須與待測電器「並聯」', '伏特計內電阻極大，可跨接在電器兩端測電位差，也可直接並聯在電池兩端測總電壓。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="靜電與電流電壓計接法圖解">' +
    '<g class="vh" data-spot="stat">' +
      '<rect x="12" y="14" width="316" height="52" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
      '<text x="26" y="34" font-size="12" font-weight="800" fill="#5b21b6">靜電感應與摩擦起電</text>' +
      '<text x="26" y="54" font-size="11" fill="#22304d">同性相斥、異性相吸；只有<tspan font-weight="800" fill="#d63a2f">負電荷（電子）</tspan>可自由移動</text>' +
      '<circle class="vh-dot" cx="316" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="316" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="amp">' +
      '<rect x="12" y="76" width="152" height="108" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">安培計 (A) 串聯</text>' +
      '<line x1="28" y1="126" x2="148" y2="126" stroke="#22304d" stroke-width="2.5"/>' +
      '<circle cx="62" cy="126" r="14" fill="#fff" stroke="#2d7ff9" stroke-width="2"/><text x="62" y="131" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">A</text>' +
      '<rect x="102" y="116" width="28" height="20" rx="3" fill="#fde68a" stroke="#e08a00" stroke-width="1.5"/><text x="116" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#8a4d00">R</text>' +
      '<text x="88" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d63a2f">不可直接接電池（會短路）</text>' +
      '<circle class="vh-dot" cx="154" cy="84" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="88" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="volt">' +
      '<rect x="176" y="76" width="152" height="108" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d5c42">伏特計 (V) 並聯</text>' +
      '<line x1="192" y1="138" x2="312" y2="138" stroke="#22304d" stroke-width="2.5"/>' +
      '<rect x="236" y="128" width="32" height="20" rx="3" fill="#fde68a" stroke="#e08a00" stroke-width="1.5"/><text x="252" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#8a4d00">R</text>' +
      '<polyline points="222,138 222,112 282,112 282,138" fill="none" stroke="#159a6c" stroke-width="2"/>' +
      '<circle cx="252" cy="112" r="12" fill="#fff" stroke="#159a6c" stroke-width="2"/><text x="252" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#0d5c42">V</text>' +
      '<text x="252" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d5c42">跨接兩端測電位差</text>' +
      '<circle class="vh-dot" cx="318" cy="84" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="88" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-phy:6'] = {
  title: '點點看：歐姆定律與電阻串聯／並聯計算',
  def: 'ohm',
  spots: {
    ohm: ['歐姆定律：V ＝ I × R（電阻 R 與 V、I 無關！）', '同一條歐姆導體在定溫下，V 與 I 成正比，比值 V/I ＝ R 為定值。電阻只與材料、長度（正比）和截面積（反比）有關。'],
    series: ['電阻串聯：電流處處相等，總電阻越串越大', 'I總 ＝ I₁ ＝ I₂；V總 ＝ V₁ ＋ V₂（電壓按電阻比例分配）；R總 ＝ R₁ ＋ R₂。'],
    para: ['電阻並聯：各分支電壓相等，總電阻越並越小', 'V總 ＝ V₁ ＝ V₂；I總 ＝ I₁ ＋ I₂（電阻越小，分到電流越大）；1/R總 ＝ 1/R₁ ＋ 1/R₂。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="歐姆定律與串並聯圖解">' +
    '<g class="vh" data-spot="ohm">' +
      '<rect x="12" y="14" width="316" height="54" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="28" y="36" font-size="13" font-weight="800" fill="#8a4d00">歐姆定律：V ＝ I × R</text>' +
      '<text x="28" y="56" font-size="11" fill="#22304d">電阻 R ∝ 長度 L ÷ 截面積 A（與電壓電流大小無關）</text>' +
      '<circle class="vh-dot" cx="316" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="316" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="series">' +
      '<rect x="12" y="78" width="152" height="106" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="98" text-anchor="middle" font-size="12.5" font-weight="800" fill="#20509e">串聯電路</text>' +
      '<line x1="26" y1="118" x2="150" y2="118" stroke="#22304d" stroke-width="2"/>' +
      '<rect x="44" y="109" width="30" height="18" fill="#fff" stroke="#20509e" stroke-width="1.5"/><text x="59" y="122" text-anchor="middle" font-size="10" font-weight="700">R₁</text>' +
      '<rect x="100" y="109" width="30" height="18" fill="#fff" stroke="#20509e" stroke-width="1.5"/><text x="115" y="122" text-anchor="middle" font-size="10" font-weight="700">R₂</text>' +
      '<text x="88" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#20509e">I₁ ＝ I₂（電流同）</text>' +
      '<text x="88" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">R總 ＝ R₁ ＋ R₂</text>' +
      '<circle class="vh-dot" cx="154" cy="86" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="90" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="para">' +
      '<rect x="176" y="78" width="152" height="106" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="98" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d5c42">並聯電路</text>' +
      '<rect x="218" y="108" width="68" height="28" fill="none" stroke="#22304d" stroke-width="1.8"/>' +
      '<rect x="237" y="101" width="30" height="14" fill="#fff" stroke="#0d5c42" stroke-width="1.5"/><text x="252" y="112" text-anchor="middle" font-size="9.5" font-weight="700">R₁</text>' +
      '<rect x="237" y="129" width="30" height="14" fill="#fff" stroke="#0d5c42" stroke-width="1.5"/><text x="252" y="140" text-anchor="middle" font-size="9.5" font-weight="700">R₂</text>' +
      '<text x="252" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#0d5c42">V₁ ＝ V₂（電壓同）</text>' +
      '<text x="252" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#22304d">1/R總 ＝ 1/R₁＋1/R₂</text>' +
      '<circle class="vh-dot" cx="318" cy="86" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="90" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-phy:7'] = {
  title: '點點看：電功率公式與居家用電安全',
  def: 'pow',
  spots: {
    pow: ['電功率三公式：P ＝ I·V ＝ I²R ＝ V²/R', '串聯比熱效應（I 相同）用 P ＝ I²R（電阻大較亮／較熱）；並聯比熱效應（V 相同）用 P ＝ V²/R（電阻小較亮／較熱）！'],
    kwh: ['電能計費單位：1 度 ＝ 1 千瓦·小時（kWh）＝ 3.6×10⁶ J', '電費度數 ＝ 功率(kW) × 時間(小時)。例如 1000W 電暖器吹 2 小時，耗電 1 × 2 ＝ 2 度。'],
    safe: ['居家電路採「並聯」，保險絲與開關「串聯」在火線', '並聯過多高功率電器會使總電流暴增（超過負荷），保險絲（低熔點合金）或無熔絲開關會在電流過大時自動切斷保護。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="電功率與居家用電安全圖解">' +
    '<g class="vh" data-spot="pow">' +
      '<rect x="12" y="14" width="316" height="58" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="170" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#20509e">P ＝ I·V ＝ I²R ＝ V²/R（單位：瓦特 W）</text>' +
      '<text x="170" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">串聯 I 同看 I²R（R大熱）；並聯 V 同看 V²/R（R小熱）</text>' +
      '<circle class="vh-dot" cx="316" cy="24" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="316" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="kwh">' +
      '<rect x="12" y="82" width="152" height="102" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="88" y="104" text-anchor="middle" font-size="12.5" font-weight="800" fill="#8a4d00">電能與電費計算</text>' +
      '<text x="88" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22304d">E ＝ P × t</text>' +
      '<text x="88" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#8a4d00">1 度 ＝ 1 kW × 1 hr</text>' +
      '<text x="88" y="170" text-anchor="middle" font-size="10.5" fill="#5a6a8a">＝ 3.6 × 10⁶ 焦耳</text>' +
      '<circle class="vh-dot" cx="154" cy="90" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="94" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="safe">' +
      '<rect x="176" y="82" width="152" height="102" rx="10" fill="#fee2e2" stroke="#d63a2f" stroke-width="2"/>' +
      '<text x="252" y="104" text-anchor="middle" font-size="12.5" font-weight="800" fill="#a32418">用電安全原則</text>' +
      '<text x="252" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#22304d">電器彼此「並聯」</text>' +
      '<text x="252" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#a32418">保險絲「串聯」於火線</text>' +
      '<text x="252" y="168" text-anchor="middle" font-size="10.5" fill="#5a6a8a">過載時電流大、熔斷保護</text>' +
      '<circle class="vh-dot" cx="318" cy="90" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="94" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-phy:8'] = {
  title: '點點看：鋅銅電池構造與電子／電流方向',
  def: 'zn',
  spots: {
    zn: ['負極（鋅板 Zn）：活性大，失去電子、質量減輕', 'Zn → Zn²⁺ ＋ 2e⁻（氧化反應）。電子從鋅板經外電路導線流向銅板；電流方向則相反（銅 → 鋅）。'],
    cu: ['正極（銅板 Cu）：溶液中的 Cu²⁺ 獲得電子、質量增加', 'Cu²⁺ ＋ 2e⁻ → Cu（還原反應）。隨著硫酸銅溶液中的銅離子減少，藍色溶液會逐漸變淡！'],
    bridge: ['鹽橋（KNO₃）：維持電中性與構成通路', '鹽橋中的陽離子（K⁺）移向正極（CuSO₄ 燒杯），陰離子（NO₃⁻）移向負極（ZnSO₄ 燒杯），絕對不是電子通過鹽橋！']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="鋅銅電池構造圖解">' +
    '<g class="vh" data-spot="zn">' +
      '<rect x="16" y="72" width="110" height="104" rx="6" fill="#eef4fd" stroke="#2d7ff9" stroke-width="2"/>' +
      '<rect x="44" y="42" width="18" height="106" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>' +
      '<text x="53" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#20509e">Zn (-)</text>' +
      '<text x="71" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#20509e">ZnSO₄・質量變輕</text>' +
      '<circle class="vh-dot" cx="26" cy="82" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="26" y="86" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="cu">' +
      '<rect x="214" y="72" width="110" height="104" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<rect x="278" y="42" width="18" height="106" fill="#ea580c" stroke="#9a3412" stroke-width="1.5"/>' +
      '<text x="287" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">Cu (+)</text>' +
      '<text x="269" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">CuSO₄・質量變重</text>' +
      '<circle class="vh-dot" cx="314" cy="82" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="314" y="86" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<polyline points="53,42 53,16 287,16 287,42" fill="none" stroke="#22304d" stroke-width="2"/>' +
    '<text x="170" y="12" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d63a2f">e⁻ 電子流向 ➔（導線）</text>' +
    '<g class="vh" data-spot="bridge">' +
      '<path d="M96,114 L96,64 L244,64 L244,114" fill="none" stroke="#159a6c" stroke-width="12" stroke-linejoin="round"/>' +
      '<path d="M96,114 L96,64 L244,64 L244,114" fill="none" stroke="#d1fae5" stroke-width="7" stroke-linejoin="round"/>' +
      '<text x="170" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0d5c42">鹽橋（離子移動）</text>' +
      '<circle class="vh-dot" cx="170" cy="48" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="170" y="52" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};

window.VISUALS['g9-phy:9'] = {
  title: '點點看：安培右手定則與法拉第電磁感應',
  def: 'wire',
  spots: {
    wire: ['長直導線右手定則：大拇指＝電流 I，四指＝磁場 B', '導線周圍會產生同心圓磁場。注意題目給的是「電流方向（＋→－）」還是「電子流方向（－→＋）」，右手只能比電流！'],
    coil: ['螺線管右手定則：四指順電流繞向，大拇指指向 N 極', '插入軟鐵棒（電磁鐵）、增加線圈匝數或增大電流，都可以增強磁力。'],
    ind: ['電磁感應（冷次定律）：磁場有「變化」才會生電流', '磁鐵靜止在線圈中不會生電！只有磁鐵靠近或遠離（磁通量改變）時，線圈才會產生「抵抗該變化」的感應電流（發電機原理）。']
  },
  svg: '<svg viewBox="0 0 340 198" role="img" aria-label="右手定則與電磁感應圖解">' +
    '<g class="vh" data-spot="wire">' +
      '<rect x="12" y="14" width="152" height="96" rx="10" fill="#dbeafe" stroke="#2d7ff9" stroke-width="2"/>' +
      '<text x="88" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#20509e">長直導線磁場</text>' +
      '<line x1="88" y1="42" x2="88" y2="96" stroke="#d63a2f" stroke-width="3"/>' +
      '<ellipse cx="88" cy="70" rx="34" ry="12" fill="none" stroke="#20509e" stroke-width="2" stroke-dasharray="4,2"/>' +
      '<text x="88" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#20509e">拇指 I ｜ 四指 B</text>' +
      '<circle class="vh-dot" cx="154" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="154" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">1</text>' +
    '</g>' +
    '<g class="vh" data-spot="coil">' +
      '<rect x="176" y="14" width="152" height="96" rx="10" fill="#d1fae5" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="252" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#0d5c42">螺線管／電磁鐵</text>' +
      '<rect x="206" y="54" width="92" height="24" rx="4" fill="#fff" stroke="#159a6c" stroke-width="2"/>' +
      '<text x="218" y="70" font-size="11" font-weight="800" fill="#22304d">S</text>' +
      '<text x="282" y="70" font-size="11" font-weight="800" fill="#d63a2f">N</text>' +
      '<text x="252" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d5c42">四指 I ｜ 拇指 N 極</text>' +
      '<circle class="vh-dot" cx="318" cy="22" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">2</text>' +
    '</g>' +
    '<g class="vh" data-spot="ind">' +
      '<rect x="12" y="118" width="316" height="66" rx="10" fill="#fff3d6" stroke="#e08a00" stroke-width="2"/>' +
      '<text x="170" y="138" text-anchor="middle" font-size="12.5" font-weight="800" fill="#8a4d00">電磁感應（發電機）＆ 冷次定律</text>' +
      '<text x="170" y="157" text-anchor="middle" font-size="11" fill="#22304d">線圈內磁場「發生變化」才生電（靜止不動則 I＝0）</text>' +
      '<text x="170" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d63a2f">冷次定律：N極靠近就生N極排斥；N極遠離就生S極挽留</text>' +
      '<circle class="vh-dot" cx="318" cy="126" r="8.5" fill="#ffc93c" stroke="#b97e00" stroke-width="1.5"/>' +
      '<text x="318" y="130" text-anchor="middle" font-size="11" font-weight="900" fill="#4a3200">3</text>' +
    '</g>' +
  '</svg>'
};
