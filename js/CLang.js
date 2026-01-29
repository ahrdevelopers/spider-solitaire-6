var TEXT_PRELOADER_CONTINUE = "ИГРАТЬ";
var TEXT_GAMEOVER  = "ПОБЕДА";
var TEXT_SCORE     = "СЧЕТ";
var TEXT_MOVES     = "ХОДЫ";
var TEXT_ARE_YOU_SURE = "УВЕРЕНЫ?";

var TEXT_HELP1     = "СКЛАДЫВАЙТЕ КАРТЫ ПО УБЫВАНИЮ РАНГА";
var TEXT_HELP2     = "ВЫ МОЖЕТЕ БРАТЬ И ПЕРЕМЕЩАТЬ ТОЛЬКО КАРТЫ ОДНОЙ МАСТИ";
var TEXT_HELP3     = "ЦЕЛЬ ИГРЫ — УБРАТЬ ВСЕ КАРТЫ С ПОЛЯ, СОБРАВ ПОЛНЫЕ КОЛОДЫ КАРТ ОДНОЙ МАСТИ ОТ КОРОЛЯ ДО ТУЗА";

var TEXT_HINT1     = "НЕЛЬЗЯ ДОБАВЛЯТЬ КАРТЫ ИЗ КОЛОДЫ, ЕСЛИ ЕСТЬ ПУСТЫЕ КОЛОНКИ!!";
var TEXT_HINT2     = "ХОДОВ БОЛЬШЕ НЕТ, НАЖМИТЕ КНОПКУ «ЗАНОВО»!";

var TEXT_HELP1_PAGE2 = "СИСТЕМА ОЧКОВ";
var TEXT_HELP2_PAGE2 = "Заработайте %s"; 

var TEXT_WIN_PAGE2 =  "  оч., собрав колоду целиком";

var TEXT_LOSE1_PAGE2 = "Лучше меньше, да лучше %s"; 
var TEXT_LOSE2_PAGE2 = " оч. за каждый ход";


var TEXT_MODE_1 = "1 МАСТЬ";
var TEXT_MODE_2 = "2 МАСТИ";
var TEXT_MODE_3 = "4 МАСТИ";
var TEXT_EASY = "ЛЕГКО";
var TEXT_NORMAL = "СРЕДНЕ";
var TEXT_HARD = "СЛОЖНО";
var TEXT_TOP_MODE = "ВЫБЕРИТЕ РЕЖИМ";

var TEXT_DEVELOPED = "РАЗРАБОТЧИК";
var TEXT_PLAY = "PLAY";
var TEXT_MORE_GAMES = "MORE SOLITAIRES";
var TEXT_CREDITS_URL = "www.codethislab.com";


function refreshLanguage(){
	if(s_iCurLang === LANG_AR){
        s_oCanvas.setAttribute('dir','rtl');
    }else{
        s_oCanvas.setAttribute('dir','ltr');
    }
	
	switch(s_iCurLang){
         case LANG_EN:{
			TEXT_PRELOADER_CONTINUE = "START";
			TEXT_GAMEOVER  = "YOU WIN";
			TEXT_SCORE     = "SCORE";
			TEXT_MOVES     = "MOVES";
			TEXT_ARE_YOU_SURE = "ARE YOU SURE?";

			TEXT_HELP1     = "CARDS CAN BE BUILT IN RANK DESCENDING ORDER";
			TEXT_HELP2     = "YOU CAN PICK AND DRAG ONLY CARDS OF THE SAME SUIT";
			TEXT_HELP3     = "THE PURPOSE IS TO REMOVE ALL CARDS FROM THE GAME BOARD BY SCORING ROYAL FLUSHES (OF THE SAME SUIT), FROM KING TO ACE";

			TEXT_HINT1     = "DECK CARDS CAN'T BE DISTRIBUTED IF THERE ARE EMPTY COLUMNS!!";
			TEXT_HINT2     = "NO MORE MOVES AVAILABLE, CLICK RESTART BUTTON!";

			TEXT_HELP1_PAGE2 = "SCORE SYSTEM";
			TEXT_HELP2_PAGE2 = "You can earn %s"; 

			TEXT_WIN_PAGE2 =  " Points by scoring a royal flush";

			TEXT_LOSE1_PAGE2 = "Don't use too many moves. You lose %s"; 
			TEXT_LOSE2_PAGE2 = " Point every move";

			TEXT_MODE_1 = "1 SUIT";
			TEXT_MODE_2 = "2 SUITS";
			TEXT_MODE_3 = "4 SUITS";
			TEXT_EASY = "EASY";
			TEXT_NORMAL = "MEDIUM";
			TEXT_HARD = "HARD";
			TEXT_TOP_MODE = "CHOSE GAME MODE";

			TEXT_DEVELOPED = "developed by";
			TEXT_PLAY = "PLAY";
			TEXT_MORE_GAMES = "MORE SOLITAIRES";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "Spider Solitaire";
			break;
		 }
		 case LANG_RU:{
			TEXT_PRELOADER_CONTINUE = "ИГРАТЬ";
			TEXT_GAMEOVER  = "ПОБЕДА";
			TEXT_SCORE     = "СЧЕТ";
			TEXT_MOVES     = "ХОДЫ";
			TEXT_ARE_YOU_SURE = "УВЕРЕНЫ?";

			TEXT_HELP1     = "СКЛАДЫВАЙТЕ КАРТЫ ПО УБЫВАНИЮ РАНГА";
			TEXT_HELP2     = "ВЫ МОЖЕТЕ БРАТЬ И ПЕРЕМЕЩАТЬ ТОЛЬКО КАРТЫ ОДНОЙ МАСТИ";
			TEXT_HELP3     = "ЦЕЛЬ ИГРЫ — УБРАТЬ ВСЕ КАРТЫ С ПОЛЯ, СОБРАВ ПОЛНЫЕ КОЛОДЫ КАРТ ОДНОЙ МАСТИ ОТ КОРОЛЯ ДО ТУЗА";

			TEXT_HINT1     = "НЕЛЬЗЯ ДОБАВЛЯТЬ КАРТЫ ИЗ КОЛОДЫ, ЕСЛИ ЕСТЬ ПУСТЫЕ КОЛОНКИ!!";
			TEXT_HINT2     = "ХОДОВ БОЛЬШЕ НЕТ, НАЖМИТЕ КНОПКУ «ЗАНОВО»!";

			TEXT_HELP1_PAGE2 = "СИСТЕМА ОЧКОВ";
			TEXT_HELP2_PAGE2 = "Заработайте %s"; 

			TEXT_WIN_PAGE2 =  "  оч., собрав колоду целиком";

			TEXT_LOSE1_PAGE2 = "Лучше меньше, да лучше %s"; 
			TEXT_LOSE2_PAGE2 = " оч. за каждый ход";


			TEXT_MODE_1 = "1 МАСТЬ";
			TEXT_MODE_2 = "2 МАСТИ";
			TEXT_MODE_3 = "4 МАСТИ";
			TEXT_EASY = "ЛЕГКО";
			TEXT_NORMAL = "СРЕДНЕ";
			TEXT_HARD = "СЛОЖНО";
			TEXT_TOP_MODE = "ВЫБЕРИТЕ РЕЖИМ";

			TEXT_DEVELOPED = "РАЗРАБОТЧИК";
			TEXT_PLAY = "ИГРАТЬ";
			TEXT_MORE_GAMES = "БОЛЬШЕ ПАСЬЯНСОВ";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "Пасьянс Паук";
			break;
		 }
		 case LANG_AR:{
			TEXT_PRELOADER_CONTINUE = "ابدأ";
			TEXT_GAMEOVER  = "لقد فزت";
			TEXT_SCORE     = "النتيجة";
			TEXT_MOVES     = "حركات";
			TEXT_ARE_YOU_SURE = "هل أنت متأكد؟";

			TEXT_HELP1     = "يمكن دمج البطاقات بترتيب تنازلي";
			TEXT_HELP2     = "يمكنك اختيار الأوراق وسحبها من نفس المجموعة فقط";
			TEXT_HELP3     = "والغرض من ذلك هو التخلص من كل الأوراق من لوحة اللعبة عن طريق الحصول على أوراق رويال فلاش (من نفس المجموعة) بداية من ورق الشايب وحتى ورق آص";

			TEXT_HINT1     = "لا يمكن توزيع أوراق رزمة الكوتشينة إذا كانت هناك أعمدة فارغة!!";
			TEXT_HINT2     = "لا توجد حركات أخرى انقر فوق زر إعادة بدء!";

			TEXT_HELP1_PAGE2 = "نظام النتيجة";
			TEXT_HELP2_PAGE2 = "%s :بإمكانك الحصول على"; 

			TEXT_WIN_PAGE2 =  "يمكن الحصول على نقاط بجمع أوراق رويال فلاش ";

			TEXT_LOSE1_PAGE2 = "%s :لا تستخدم المزيد من الحركات. لقد خسرت"; 
			TEXT_LOSE2_PAGE2 = "تحصل على نقطة مع كل حركة ";

			TEXT_MODE_1 = "1 مجموعة";
			TEXT_MODE_2 = "2 مجموعة";
			TEXT_MODE_3 = "4 مجموعات";
			TEXT_EASY = "سهل";
			TEXT_NORMAL = "متوسط";
			TEXT_HARD = "صعب";
			TEXT_TOP_MODE = "حدد وضع لعبة";

			TEXT_DEVELOPED = "تم تطويرها من قِبل";
			TEXT_PLAY = "العب";	
			TEXT_MORE_GAMES = "المزيد من ألعاب السوليتير";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "سوليتير العنكبوت";
			break;
		 }
		 case LANG_ZH:{
			TEXT_PRELOADER_CONTINUE = "开始";
			TEXT_GAMEOVER  = "你赢了";
			TEXT_SCORE     = "分数";
			TEXT_MOVES     = "步数";
			TEXT_ARE_YOU_SURE = "您确定吗？";

			TEXT_HELP1     = "纸牌可以按降序排列。";
			TEXT_HELP2     = "你只可以选择和拖动花色相同的牌。";
			TEXT_HELP3     = "游戏的目的是通过排列皇家同花顺 （花色相同，从K到A） 来从桌面上移除所有牌，";

			TEXT_HINT1     = "如果有空余的牌堆，则无法发牌！！";
			TEXT_HINT2     = "没有可拖动的牌， 请点击重新开始按钮！";

			TEXT_HELP1_PAGE2 = "得分系统";
			TEXT_HELP2_PAGE2 = "每一个皇家同花顺可以获得 %s"; 

			TEXT_WIN_PAGE2 =  " 分";

			TEXT_LOSE1_PAGE2 = "不要使用太多步数。每一步消耗 %s"; 
			TEXT_LOSE2_PAGE2 = " 分";

			TEXT_MODE_1 = "1种花色";
			TEXT_MODE_2 = "2种花色";
			TEXT_MODE_3 = "4种花色";
			TEXT_EASY = "简单";
			TEXT_NORMAL = "中等";
			TEXT_HARD = "困难";
			TEXT_TOP_MODE = "选择游戏模式";

			TEXT_DEVELOPED = "开发团队";
			TEXT_PLAY = "开始";	
			TEXT_MORE_GAMES = "更多纸牌游戏";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "蜘蛛纸牌";
			break;
		 }
		 case LANG_FR:{
			TEXT_PRELOADER_CONTINUE = "DÉMARRER";
			TEXT_GAMEOVER  = "VOUS AVEZ GAGNÉ";
			TEXT_SCORE     = "SCORE";
			TEXT_MOVES     = "DÉPLACEMENTS";
			TEXT_ARE_YOU_SURE = "ÊTES-VOUS SÛR(E) ?";

			TEXT_HELP1     = "LES CARTES PEUVENT ÊTRE CONSTRUITES PAR ORDRE DÉCROISSANT DE LEUR RANG";
			TEXT_HELP2     = "VOUS POUVEZ PRENDRE ET DÉPLACER UNIQUEMENT LES CARTES DE LA MÊME COULEUR";
			TEXT_HELP3     = "LE BUT EST DE RETIRER TOUTES LES CARTES DU PLATEAU DE JEU EN MARQUANT DES QUINTES ROYALES (DE LA MÊME COULEUR), DU ROI À L’AS";

			TEXT_HINT1     = "LES CARTES DU DECK NE PEUVENT PAS ÊTRE DISTRIBUÉES S’IL Y A DES COLONNES VIDES !";
			TEXT_HINT2     = "PLUS AUCUN DÉPLACEMENT DISPONIBLE, CLIQUEZ SUR LE BOUTON REDÉMARRER !";

			TEXT_HELP1_PAGE2 = "SYSTÈME DE SCORE";
			TEXT_HELP2_PAGE2 = "Vous pouvez gagner %s"; 

			TEXT_WIN_PAGE2 =  " Points en obtenant une quinte flush royale";

			TEXT_LOSE1_PAGE2 = "N’utilisez pas trop de déplacements. Vous avez perdu %s"; 
			TEXT_LOSE2_PAGE2 = " Point par déplacement";

			TEXT_MODE_1 = "1 COULEUR";
			TEXT_MODE_2 = "2 COULEURS";
			TEXT_MODE_3 = "4 COULEURS";
			TEXT_EASY = "FACILE";
			TEXT_NORMAL = "MOYEN";
			TEXT_HARD = "DIFFICILE";
			TEXT_TOP_MODE = "CHOISISSEZ UN MODE DE JEU";

			TEXT_DEVELOPED = "développé par";
			TEXT_PLAY = "JOUER";	
			TEXT_MORE_GAMES = "PLUS DE SOLITAIRES";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "Solitaire Spider";
			break;
		 }
		 case LANG_DE:{
			TEXT_PRELOADER_CONTINUE = "START";
			TEXT_GAMEOVER  = "GEWONNEN";
			TEXT_SCORE     = "PUNKTE";
			TEXT_MOVES     = "ZÜGE";
			TEXT_ARE_YOU_SURE = "BIST DU SICHER?";

			TEXT_HELP1     = "KARTEN KÖNNEN IN ABSTEIGENDER FOLGE SORTIERT WERDEN.";
			TEXT_HELP2     = "DU KANNST NUR KARTEN DERSELBEN KARTENSPIELFARBE WÄHLEN UND ZIEHEN.";
			TEXT_HELP3     = "DAS ZIEL IST ES, ALLE KARTEN VOM SPIELFELD ZU ENTFERNEN, INDEM DU ROYAL FLUSHES BILDEST (MIT KARTEN DERSELBEN FARBE), VON KÖNIG BIS ASS";

			TEXT_HINT1     = "KARTEN VOM STAPEL KÖNNEN NICHT GELEGT WERDEN, WENN ES LEERE SPALTEN GIBT!";
			TEXT_HINT2     = "KEINE ZÜGE MEHR VERFÜGBAR, KLICKE AUF NEUSTART!";

			TEXT_HELP1_PAGE2 = "PUNKTESYSTEM";
			TEXT_HELP2_PAGE2 = "Du kannst dies verdienen %s"; 

			TEXT_WIN_PAGE2 =  " Punkte für einen Royal Flush";

			TEXT_LOSE1_PAGE2 = "Nutze nicht zu viele Züge. Verloren %s"; 
			TEXT_LOSE2_PAGE2 = " Punkt für jeden Zug";

			TEXT_MODE_1 = "1 KARTENSPIELFARBE";
			TEXT_MODE_2 = "2 KARTENSPIELFARBEN";
			TEXT_MODE_3 = "4 KARTENSPIELFARBEN";
			TEXT_EASY = "EINFACH";
			TEXT_NORMAL = "MITTEL";
			TEXT_HARD = "SCHWER";
			TEXT_TOP_MODE = "SPIELMODUS WÄHLEN";

			TEXT_DEVELOPED = "entwickelt von";
			TEXT_PLAY = "SPIELEN";		
			TEXT_MORE_GAMES = "MEHR SOLITÄRSPIELE";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "Spider-Solitär";
			break;
		 }
		 case LANG_HI:{
			TEXT_PRELOADER_CONTINUE = "शुरू करें";
			TEXT_GAMEOVER  = "आप जीते";
			TEXT_SCORE     = "स्कोर";
			TEXT_MOVES     = "चालें";
			TEXT_ARE_YOU_SURE = "क्या आप वाकई ऐसा करना चाहते हैं?";

			TEXT_HELP1     = "कार्ड्स को घटते हुए रैंक के क्रम में बनाया जा सकता है";
			TEXT_HELP2     = "आप केवल एक ही सूट का कार्ड चुन और खींच सकते हैं";
			TEXT_HELP3     = "इसका उद्देश्य गेम बोर्ड से रॉयल फ्लश (उसी सूट का) स्कोर करके किंग से इक्का तक सभी कार्ड को हटाना है";

			TEXT_HINT1     = "डेक कार्ड वितरित नहीं किए जा सकते जब तक कॉलम खाली न हो!!";
			TEXT_HINT2     = "कोई चाल उपलब्ध नहीं है, रीस्टार्ट बटन पर क्लिक करें!";

			TEXT_HELP1_PAGE2 = "स्कोर सिस्टम";
			TEXT_HELP2_PAGE2 = "आप जीत सकते हैं %s"; 

			TEXT_WIN_PAGE2 =  "  रॉयल फ्लश से स्कोर करके पॉइंट्स";

			TEXT_LOSE1_PAGE2 = "ज़्यादा चालों का इस्तेमाल न करें. आप हार गए %s"; 
			TEXT_LOSE2_PAGE2 = "  हर चाल पर पॉइंट";

			TEXT_MODE_1 = "1 सूट";
			TEXT_MODE_2 = "2 सूट";
			TEXT_MODE_3 = "4 सूट";
			TEXT_EASY = "आसान";
			TEXT_NORMAL = "मध्यम";
			TEXT_HARD = "मुश्किल";
			TEXT_TOP_MODE = "गेम का मोड चुनें";

			TEXT_DEVELOPED = "इनके द्वारा बनाया गया";
			TEXT_PLAY = "खेलें";	
			TEXT_MORE_GAMES = "अधिक सॉलिटेयर";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "स्पाइडर सॉलिटेयर";
			break;
		 }
		 case LANG_ID:{
			TEXT_PRELOADER_CONTINUE = "MULAI";
			TEXT_GAMEOVER  = "KAMU MENANG";
			TEXT_SCORE     = "SKOR";
			TEXT_MOVES     = "LANGKAH";
			TEXT_ARE_YOU_SURE = "YAKIN?";

			TEXT_HELP1     = "KARTU BISA DISUSUN MENURUN BERDASARKAN PERINGKAT";
			TEXT_HELP2     = "KAMU HANYA BISA MEMILIH DAN MENYERET KARTU DENGAN SIMBOL YANG SAMA";
			TEXT_HELP3     = "TUJUANNYA ADALAH MENYINGKIRKAN SEMUA KARTU DARI PAPAN PERMAINAN DENGAN MENYUSUN ROYAL FLUSH (DENGAN SIMBOL YANG SAMA) DARI KING HINGGA AS";

			TEXT_HINT1     = "TUMPUKAN KARTU TIDAK BISA DIBAGIKAN JIKA ADA KOLOM YANG KOSONG!!";
			TEXT_HINT2     = "LANGKAH SUDAH HABIS, KLIK TOMBOL MULAI ULANG!";

			TEXT_HELP1_PAGE2 = "SISTEM SKOR";
			TEXT_HELP2_PAGE2 = "Kamu bisa mendapatkan %s"; 

			TEXT_WIN_PAGE2 =  " Poin jika berhasil menyusun satu royal flush";

			TEXT_LOSE1_PAGE2 = "Jangan menggunakan terlalu banyak langkah. Kamu kehilangan %s"; 
			TEXT_LOSE2_PAGE2 = " Poin setiap melangkah";

			TEXT_MODE_1 = "1 SIMBOL";
			TEXT_MODE_2 = "2 SIMBOL";
			TEXT_MODE_3 = "4 SIMBOL";
			TEXT_EASY = "MUDAH";
			TEXT_NORMAL = "SEDANG";
			TEXT_HARD = "SULIT";
			TEXT_TOP_MODE = "PILIH MODE GAME";

			TEXT_DEVELOPED = "dikembangkan oleh";
			TEXT_PLAY = "MAIN";	
			TEXT_MORE_GAMES = "LEBIH BANYAK SOLITAIRE";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "Solitaire Laba-laba";
			break;
		 }
		 
		 case LANG_JA:{
			TEXT_PRELOADER_CONTINUE = "スタート";
			TEXT_GAMEOVER  = "勝利";
			TEXT_SCORE     = "スコア";
			TEXT_MOVES     = "ムーブ";
			TEXT_ARE_YOU_SURE = "本当によろしいですか？";

			TEXT_HELP1     = "カードは降順に並べることができます";
			TEXT_HELP2     = "同じスートのカードのみ選んでドラッグできます";
			TEXT_HELP3     = "ロイヤルフラッシュ（同じスート）をキングから A  までスコアすることでゲームボードからカー ドを全て取り除くゲームです";

			TEXT_HINT1     = "デッキのカードは空の列があると配置できません！！";
			TEXT_HINT2     = "手詰まりになりました。「リスタ ート」ボタンをクリックしてください！";

			TEXT_HELP1_PAGE2 = "スコアシステム";
			TEXT_HELP2_PAGE2 = "獲得可能： %s"; 

			TEXT_WIN_PAGE2 =  " ロイヤルフラッシュによるポイント";

			TEXT_LOSE1_PAGE2 = "ムーブを使い過ぎないようにしましょう。敗北 %s"; 
			TEXT_LOSE2_PAGE2 = " 各ムーブのポイント";

			TEXT_MODE_1 = "1 つのスート";
			TEXT_MODE_2 = "2 つのスート";
			TEXT_MODE_3 = "4 つのスート";
			TEXT_EASY = "イージー";
			TEXT_NORMAL = "ミディアム";
			TEXT_HARD = "ハード";
			TEXT_TOP_MODE = "ゲームモードを選ぶ";

			TEXT_DEVELOPED = "開発者：";
			TEXT_PLAY = "プレイ";	
			TEXT_MORE_GAMES = "他のソリティア";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "スパイダー・ソリティア";
			break;
		 }
		 case LANG_PT:{
			TEXT_PRELOADER_CONTINUE = "COMEÇAR";
			TEXT_GAMEOVER  = "GANHASTE";
			TEXT_SCORE     = "PONTUAÇÃO";
			TEXT_MOVES     = "MOVIMENTOS";
			TEXT_ARE_YOU_SURE = "TENS A CERTEZA?";

			TEXT_HELP1     = "AS CARTAS PODEM-SE COLOCAR EM ORDEM DECRESCENTE DE CLASSIFICAÇÃO";
			TEXT_HELP2     = "SÓ PODES ESCOLHER E ARRASTAR CARTAS DO MESMO NAIPE";
			TEXT_HELP3     = "O OBJECTIVO É REMOVER TODAS AS CARTAS DO TABULEIRO DE JOGO MARCANDO 'SEQUÊNCIAS REAIS' (DO MESMO NAIPE), DE REI PARA ÁS";

			TEXT_HINT1     = "AS CARTAS DO BARALHO NÃO PODEM SER DISTRIBUÍDAS SE HOUVER COLUNAS VAZIAS!";
			TEXT_HINT2     = "NÃO HÁ MAIS MOVIMENTOS DISPONÍVEIS, CLICA NO BOTÃO REINICIAR!";

			TEXT_HELP1_PAGE2 = "SISTEMA DE PONTUAÇÃO";
			TEXT_HELP2_PAGE2 = "Podes ganhar %s"; 

			TEXT_WIN_PAGE2 =  " Pontos ao marcar uma sequência real";

			TEXT_LOSE1_PAGE2 = "Não uses muitos movimentos. Perdes %s"; 
			TEXT_LOSE2_PAGE2 = " Ponto em cada movimento";

			TEXT_MODE_1 = "1 NAIPE";
			TEXT_MODE_2 = "2 NAIPES";
			TEXT_MODE_3 = "4 NAIPES";
			TEXT_EASY = "FÁCIL";
			TEXT_NORMAL = "NORMAL";
			TEXT_HARD = "DIFÍCIL";
			TEXT_TOP_MODE = "ESCOLHE O MODO DE JOGO";

			TEXT_DEVELOPED = "desenvolvido por";
			TEXT_PLAY = "JOGAR";
			TEXT_MORE_GAMES = "MAIS PACIÊNCIAS";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "Paciência Spider";
			break;
		 }
		 case LANG_ES:{
			TEXT_PRELOADER_CONTINUE = "EMPEZAR";
			TEXT_GAMEOVER  = "HAS GANADO";
			TEXT_SCORE     = "PUNTUACIÓN";
			TEXT_MOVES     = "MOVIMIENTOS";
			TEXT_ARE_YOU_SURE = "¿ESTÁS SEGURO?";

			TEXT_HELP1     = "LAS CARTAS SE PUEDEN MONTAR EN ORDEN DESCENDENTE DE RANGO";
			TEXT_HELP2     = "PUEDES COGER Y ARRASTRAR SOLO CARTAS DEL MISMO PALO";
			TEXT_HELP3     = "EL OBJETIVO ES ELIMINAR TODAS LAS CARTAS DEL TABLERO DE JUEGO ANOTANDO ESCALERAS REALES (DEL MISMO PALO), DE REY A AS";

			TEXT_HINT1     = "¡LAS CARTAS DE LA BARAJA NO SE PUEDEN DISTRIBUIR SI HAY COLUMNAS VACÍAS!";
			TEXT_HINT2     = "NO HAY MÁS MOVIMIENTOS DISPONIBLES, ¡PULSA EL BOTÓN DE REINICIO!";

			TEXT_HELP1_PAGE2 = "SISTEMA DE PUNTUACIÓN";
			TEXT_HELP2_PAGE2 = "Puedes ganar %s"; 

			TEXT_WIN_PAGE2 =  " Puntos por conseguir una escalera real";

			TEXT_LOSE1_PAGE2 = "No uses demasiados movimientos. Pierdes %s"; 
			TEXT_LOSE2_PAGE2 = " Punto en cada movimiento";

			TEXT_MODE_1 = "1 PALO";
			TEXT_MODE_2 = "2 PALOS";
			TEXT_MODE_3 = "4 PALOS";
			TEXT_EASY = "FÁCIL";
			TEXT_NORMAL = "NORMAl";
			TEXT_HARD = "DIFÍCIL";
			TEXT_TOP_MODE = "ELIGE EL MODO DE JUEGO";

			TEXT_DEVELOPED = "desarrollado por";
			TEXT_PLAY = "JUGAR";	
			TEXT_MORE_GAMES = "MÁS SOLITARIOS";
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "Solitario Spider";
			break;
		 }
		 case LANG_IT:{
			TEXT_PRELOADER_CONTINUE = "INIZIA";
			TEXT_GAMEOVER  = "HAI VINTO";
			TEXT_SCORE     = "PUNTEGGIO";
			TEXT_MOVES     = "MOSSE";
			TEXT_ARE_YOU_SURE = "SICURO?";

			TEXT_HELP1     = "LE CARTE POSSONO ESSERE ORDINATE IN ORDINE DECRESCENTE DI RANGO";
			TEXT_HELP2     = "È POSSIBILE SCEGLIERE E TRASCINARE SOLO LE CARTE DELLO STESSO SEME";
			TEXT_HELP3     = "LO SCOPO È QUELLO DI RIMUOVERE TUTTE LE CARTE DAL TABELLONE SEGNANDO SCALE REALI (DELLO STESSO SEME), DAL RE ALL'ASSO";

			TEXT_HINT1     = "LE CARTE DEL MAZZO NON POSSONO ESSERE DISTRIBUITE SE CI SONO COLONNE VUOTE!!";
			TEXT_HINT2     = "MOSSE DISPONIBILI ESAURITE, FAI CLIC SUL PULSANTE RIAVVIA!";

			TEXT_HELP1_PAGE2 = "SISTEMA DI PUNTEGGIO";
			TEXT_HELP2_PAGE2 = "Puoi guadagnare %s"; 

			TEXT_WIN_PAGE2 =  " Punti segnando una scala reale";

			TEXT_LOSE1_PAGE2 = "Non usare troppe mosse. Hai perso %s"; 
			TEXT_LOSE2_PAGE2 = " Punto per ogni mossa";

			TEXT_MODE_1 = "1 SEME";
			TEXT_MODE_2 = "2 SEMI";
			TEXT_MODE_3 = "4 SEMI";
			TEXT_EASY = "FACILE";
			TEXT_NORMAL = "MEDIO";
			TEXT_HARD = "DIFFICILE";
			TEXT_TOP_MODE = "SCEGLI LA MODALITÀ DI GIOCO";

			TEXT_DEVELOPED = "sviluppato da";
			TEXT_PLAY = "GIOCA";		
			TEXT_MORE_GAMES = "ALTRI SOLITARI";
			TEXT_CREDITS_URL = "www.codethislab.it";
			document.querySelector('title').textContent = "Solitario Spider";
			break;
		 }
		 case LANG_TR:{
			TEXT_PRELOADER_CONTINUE = "BAŞLA";
			TEXT_GAMEOVER  = "KAZANDIN";
			TEXT_SCORE     = "SKOR";
			TEXT_MOVES     = "HAMLE";
			TEXT_ARE_YOU_SURE = "EMİN MİSİN?";

			TEXT_HELP1     = "KARTLAR BÜYÜKTEN KÜÇÜĞE SIRALANABİLİR";
			TEXT_HELP2     = "SADECE AYNI TAKIMDAN KARTLARI SEÇİP TAŞIYABİLİRSİN";
			TEXT_HELP3     = "AMAÇ, AYNI TAKIMA AİT KARTLARI PAPAZDAN ASA KADAR SIRALAYARAK OYUN ALANINDAN ÇIKARMAKTIR";

			TEXT_HINT1     = "BOŞ SÜTUN VARSA DESTEDEKİ KARTLAR DAĞITILAMAZ!";
			TEXT_HINT2     = "YAPACAK HİÇBİR HAMLEN KALMAZSA YENİDEN BAŞLAT BUTONUNA TIKLA!";

			TEXT_HELP1_PAGE2 = "PUANLAMA SİSTEMİ";
			TEXT_HELP2_PAGE2 = "Bir takımı kaldırarak %s"; 

			TEXT_WIN_PAGE2 =  " puan kazanabilirsin";

			TEXT_LOSE1_PAGE2 = "Gereksiz hamle yapmaktan kaçın. Her hamle %s"; 
			TEXT_LOSE2_PAGE2 = " puan kaybettirir";

			TEXT_MODE_1 = "1 TAKIM";
			TEXT_MODE_2 = "2 TAKIM";
			TEXT_MODE_3 = "4 TAKIM";
			TEXT_EASY = "KOLAY";
			TEXT_NORMAL = "ORTA";
			TEXT_HARD = "ZOR";
			TEXT_TOP_MODE = "OYUN MODU SEÇ";

			TEXT_DEVELOPED = "geliştirici";
			TEXT_PLAY = "OYNA";	
			TEXT_MORE_GAMES = "DAHA FAZLA SOLİTAİRE";	
			TEXT_CREDITS_URL = "www.codethislab.com";
			document.querySelector('title').textContent = "Örümcek Solitaire";
			break;
		 }
	}
}