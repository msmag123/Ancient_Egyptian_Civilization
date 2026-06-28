
let currentLang = 'ar';
let quizScore = 0, quizTotal = 0, currentQuiz = 0;
let memoryMoves = 0, memoryGame = [], flippedCards = [];


function toggleLang() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;

    // إخفاء كل النصوص أولاً
    document.querySelectorAll('[id$="-ar"], [id$="-en"]').forEach(el => {
        el.classList.add('hidden');
    });

    // إظهار النصوص الصحيحة فقط
    if (currentLang === 'ar') {
        document.querySelectorAll('[id$="-ar"]').forEach(el => {
            el.classList.remove('hidden');
        });
    } else {
        document.querySelectorAll('[id$="-en"]').forEach(el => {
            el.classList.remove('hidden');
        });
    }

}

// 1. ضع quizData دي في أول الملف مع المتغيرات
const quizData = {
    ar: [
        { q: "من بنى الهرم الأكبر؟", options: ["خوفو", "رمسيس", "توت", "حتشبسوت"], correct: 0 },
        { q: "عاصمة مصر القديمة؟", options: ["منف", "طيبة", "أخميم", "سند"], correct: 0 },
        { q: "إله الشمس؟", options: ["رع", "أوزوريس", "ست", "حورس"], correct: 0 },
        { q: "مملكة الأهرامات؟", options: ["القديمة", "الوسطى", "الحديثة", "المتأخرة"], correct: 0 },
        { q: "أكبر معبد؟", options: ["الكرنك", "الفنتين", "حتشبسوت", "الأقصر"], correct: 0 },
        { q: "ملك الـ66 سنة؟", options: ["رمسيس الثاني", "تحتمس", "أمنحوتب", "توت"], correct: 0 },
        { q: "الإله ذو رأس الصقر؟", options: ["حورس", "أنوبيس", "ثوت", "باستت"], correct: 0 },
        { q: "نهر مصر؟", options: ["النيل", "الفرات", "دجلة", "الأردن"], correct: 0 },
        { q: "مدينة الموتى؟", options: ["طيبة", "منف", "سقارة", "أبيدوس"], correct: 2 },
        { q: "الهرم بتاع مين في الجيزة؟", options: ["خوفو", "دجدفرع", "سقارة", "بني الحسن"], correct: 0 }
    ],
    en: [
        { q: "Who built Great Pyramid?", options: ["Khufu", "Ramses", "Tut", "Hatshepsut"], correct: 0 },
        { q: "Capital of Ancient Egypt?", options: ["Memphis", "Thebes", "Akhmim", "Esna"], correct: 0 },
        { q: "Sun god?", options: ["Ra", "Osiris", "Set", "Horus"], correct: 0 },
        { q: "Pyramids kingdom?", options: ["Old", "Middle", "New", "Late"], correct: 0 },
        { q: "Largest temple?", options: ["Karnak", "Philae", "Hatshepsut", "Luxor"], correct: 0 },
        { q: "King of 66 years?", options: ["Ramses II", "Thutmose", "Amenhotep", "Tut"], correct: 0 },
        { q: "Falcon-headed god?", options: ["Horus", "Anubis", "Thoth", "Bastet"], correct: 0 },
        { q: "Egypt's river?", options: ["Nile", "Euphrates", "Tigris", "Jordan"], correct: 0 },
        { q: "City of the Dead?", options: ["Thebes", "Memphis", "Saqqara", "Abydos"], correct: 2 },
        { q: "Which pyramid in Giza?", options: ["Khufu", "Djedefre", "Saqqara", "Beni Hasan"], correct: 0 }
    ]
};

function initQuiz() {
    const quiz = quizData[currentLang][currentQuiz % 10];
    const questionEl = document.getElementById('quiz-question-' + currentLang);
    const optionsEl = document.getElementById('quiz-options');

    if (questionEl) questionEl.textContent = quiz.q;
    if (optionsEl) {
        optionsEl.innerHTML = '';
        quiz.options.forEach((opt, i) => {
            const div = document.createElement('div');
            div.className = 'quiz-option';
            div.textContent = opt;
            div.onclick = () => checkAnswer(i === quiz.correct);
            optionsEl.appendChild(div);
        });
    }
}

function checkAnswer(isCorrect) {
    quizTotal++; if (isCorrect) quizScore++;
    event.target.classList.add(isCorrect ? 'correct' : 'wrong');
    if (!isCorrect) {
        const correctIndex = quizData[currentLang][currentQuiz].correct;
        setTimeout(() => document.querySelectorAll('.quiz-option')[correctIndex].classList.add('correct'), 500);
    }
    updateScore();
    document.querySelectorAll('.quiz-option').forEach(opt => opt.style.pointerEvents = 'none');
    setTimeout(() => document.querySelectorAll('.quiz-option').forEach(opt => opt.style.pointerEvents = 'auto'), 2000);
}

function updateScore() {
    const scoreEl = document.getElementById('quiz-score-' + currentLang);
    if (scoreEl) {
        scoreEl.textContent = currentLang === 'ar' ?
            `النتيجة: ${quizScore}/${quizTotal}` :
            `Score: ${quizScore}/${quizTotal}`;
    }
}

function nextQuiz() {
    currentQuiz = (currentQuiz + 1) % 10;
    initQuiz();
}
initQuiz();
updateScore();

//لعبة الذاكره الهيروغليفية

function initMemory() {
    memoryGame = [0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 5, 6, 5, 6, 7, 8, 7, 8];
    memoryGame.sort(() => Math.random() - 0.5);

    const gameEl = document.getElementById('memory-game');
    gameEl.style.gridTemplateColumns = 'repeat(5, 1fr)';
    gameEl.innerHTML = '';

    memoryGame.forEach((sym, i) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.index = i;
        card.style.width = '90px';
        card.style.height = '90px';
        card.style.fontSize = '2rem';
        card.onclick = () => flipCard(i);
        gameEl.appendChild(card);
    });
}

function flipCard(index) {
    if (flippedCards.length < 2 && !flippedCards.includes(index)) {
        const card = document.querySelector(`[data-index="${index}"]`);
        card.classList.add('flipped');
        const symbols = ['👑', '🛡️', '⚔️', '📜', '🦅', '🐍', '🌙', '⭐', '💎', '🔥'];
        card.textContent = symbols[memoryGame[index]];
        flippedCards.push(index);

        if (flippedCards.length === 2) setTimeout(checkMatch, 1200);
    }
}

function checkMatch() {
    const [i1, i2] = flippedCards;
    const card1 = document.querySelector(`[data-index="${i1}"]`);
    const card2 = document.querySelector(`[data-index="${i2}"]`);

    if (memoryGame[i1] === memoryGame[i2]) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        card1.style.transform = 'rotateY(360deg)';
        card2.style.transform = 'rotateY(360deg)';
    } else {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        card1.textContent = '';
        card2.textContent = '';
    }

    flippedCards = [];
    memoryMoves++;
    const movesEl = document.getElementById('memory-moves-' + currentLang);
    movesEl.textContent = currentLang === 'ar' ? `الحركات: ${memoryMoves}` : `Moves: ${memoryMoves}`;
}

function resetMemory() {
    memoryMoves = 0;
    flippedCards = [];
    initMemory();
    const movesEl = document.getElementById('memory-moves-' + currentLang);
    movesEl.textContent = currentLang === 'ar' ? 'الحركات: 0' : 'Moves: 0';
}

//  إصلاح الأقسام المخصصة
document.addEventListener('DOMContentLoaded', function () {
    // ترجمة الأقسام المخصصة
    const customTranslations = {
        ar: {
            'priest Wah ty': 'جولة افتراضية في قبر الكاهن واح تي',
            'Abu Simbel temple': 'جولة افتراضية في معبد أبو سمبل',
            'Tutankhamuns': 'جولة افتراضية في مقبرة توت عنخ آمون'
        },
        en: {
            'priest Wah ty': 'Virtual tour of the tomb of the priest Wah ti',
            'Abu Simbel temple': 'Virtual tour of the Abu Simbel temple',
            'Tutankhamuns': 'Virtual tour of Tutankhamun\'s tomb'
        }
    };

    // تحديث أسماء الأقسام المخصصة
    document.querySelectorAll('nav button[onclick*="priest"], nav button[onclick*="Abu"], nav button[onclick*="Tutankhamuns"]').forEach(btn => {
        const sectionId = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
        const text = customTranslations[currentLang][sectionId];
        if (text) btn.textContent = text;
    });
    initQuiz();
    initMemory();
});
function showSection(sectionId) {
    // إخفاء كل الأقسام
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // إخفاء كل الأزرار active
    document.querySelectorAll('nav button').forEach(button => {
        button.classList.remove('active');
    });

    // إظهار القسم المطلوب
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        event.target.classList.add('active');
    } else {
        console.log('Section not found: ' + sectionId); // للتشخيص
    }
}
let isDark = false;

function toggleTheme() {
    isDark = !isDark;
    document.body.dataset.theme = isDark ? 'dark' : 'light';

    // تغيير الأيقونة
    const themeBtn = document.querySelector('.theme-toggle');
    if (themeBtn) {
        themeBtn.innerHTML = isDark ? '☀️' : '🌙';
        themeBtn.title = isDark ? 'الوضع النهاري' : 'الوضع الليلي';
    }

    // حفظ الاختيار
    localStorage.setItem('darkMode', isDark);
}

// تحميل المود المحفوظ
if (localStorage.getItem('darkMode') === 'true') {
    isDark = true;
    document.body.dataset.theme = 'dark';
    document.querySelector('.theme-toggle').innerHTML = '☀️';
}
const images = [
    'photos/1.jfif',
    'photos/2.jfif',
    'photos/3.jfif',
    'photos/4.jfif',
    'photos/5.jfif',
    'photos/6.jfif',
    'photos/7.jfif',
    'photos/4.jfif',
    'photos/5.jfif',
    'photos/6.jfif',
    'photos/2.jfif',
    'photos/3.jfif',
    'photos/4.jfif',
    'photos/1.jfif',
];

let currentImageIndex = 0;
const imageElement = document.getElementById('autoImage');

// تغيير الصورة كل 3 ثواني (3000 ميلي ثانية)
setInterval(() => {
    // إخفاء الصورة الحالية
    imageElement.classList.remove('fade-in');
    imageElement.classList.add('fade-out');

    // انتظار انتهاء التأثير ثم تغيير الصورة
    setTimeout(() => {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        imageElement.src = images[currentImageIndex];

        // إظهار الصورة الجديدة
        imageElement.classList.remove('fade-out');
        imageElement.classList.add('fade-in');
    }, 250); // نصف مدة الـ transition
}, 3000);
// خريطة الهيروغليفية
const glyphMap = {
    'a': '𓄿', 'b': '𓃀', 'c': '𓍿', 'd': '𓂧', 'e': '𓆑',
    'f': '𓆑', 'g': '𓊎', 'h': '𓎛', 'i': '𓇋', 'j': '𓆓',
    'k': '𓎡', 'l': '𓂋', 'm': '𓅓', 'n': '𓈖', 'o': '𓍯',
    'p': '𓊪', 'q': '𓊪', 'r': '𓂋', 's': '𓋴', 't': '𓏏',
    'u': '𓅱', 'v': '𓆑', 'w': '𓅱', 'x': '𓍿', 'y': '𓆓',
    'z': '𓊎'
};

function generateGlyph() {
    const input = document.getElementById('name-input');
    const display = document.getElementById('glyph-display');

    if (!input || !display) {
        return;
    }

    const name = input.value.toLowerCase().replace(/[^a-z]/g, '');

    let glyphs = name.split('').map(char => {
        return glyphMap[char] || '?';
    }).join(' ');

    display.textContent = glyphs;
}

// تهيئة الهيروغليفية
document.addEventListener('DOMContentLoaded', function () {
    const nameInput = document.getElementById('name-input');
    if (nameInput) {
        nameInput.addEventListener('input', generateGlyph);
        nameInput.addEventListener('keyup', generateGlyph);
        generateGlyph(); // تشغيل أول مرة
    }
});


// ========== 📚 الموسوعة المصرية الذكية المتكاملة ==========
const EgyptianEncyclopedia = {
    ar: {
        greetings: [
            "مرحباً بكم. أنا مرشدكم في الحضارة المصرية القديمة. كيف يمكنني مساعدتكم؟",
            "أهلاً وسهلاً. تفضلوا بالسؤال عن الأهرامات أو الفراعنة أو المعابد.",
            "مساء الخير. يسعدني تقديم المعلومات عن مصر القديمة."
        ],
        pyramids: [
            "هرم خوفو الأكبر بني 2580-2560 ق.م، ارتفاعه الأصلي 146.6م، يضم 2.3 مليون كتلة حجرية وزنها 6 ملايين طن.",
            "هرم خفرع أمامه أبو الهول (73م طول × 20م ارتفاع)، منحوت من صخرة واحدة وزنها 1000 طن.",
            "بني هرم خوفو بـ100,000 عامل موسمي لمدة 20 سنة باستخدام 800 مليون قدم مربع من الحجر الجيري."
        ],
        pharaohs: {
            "خوفو": "خوفو هو الفرعون الثاني من الأسرة الرابعة، بنى الهرم الأكبر في الجيزة 2580 ق.م. ذُكر في بردية وينديده كملك عادل.",
            "خفرع": "خفرع بنى الهرم الثاني في الجيزة وتمثال أبو الهول. حكم حوالي 2570 ق.م من الأسرة الرابعة.",
            "منقرع": "منقرع آخر ملوك الأسرة الرابعة، بنى الهرم الثالث في الجيزة ارتفاعه 65م مغطى بالجرانيت الأحمر.",
            "رمسيس": "رمسيس الثاني حكم 66 سنة (1279-1213 ق.م)، أنجب 111 ابن و52 بنت، بنى أبو سمبل ومعركة قادش.",
            "توت": "توت عنخ آمون توفي في سن 19 عاماً 1323 ق.م. مقبرته KV62 اكتُشفت سليمة 1922 تحتوي 5396 قطعة.",
            "حتشبسوت": "حتشبسوت أول فرعون امرأة حكمت 22 سنة (1479-1458 ق.م)، بنت معبد الدير البحري وبعثة بونت."
        },
        gods: [
            "رع إله الشمس الأعظم يُصور برأس صقر ودائرة شمس، يسافر بالقارب الشمسي كل يوم.",
            "أوزوريس إله العالم السفلي والحياة الأبدية، قُتل على يد ست وأُحييَ بإيزيس.",
            "حورس إله السماء برأس صقر، ابن أوزوريس وإيزيس، رمز الحماية الملكية."
        ]
    },
    en: {
        greetings: [
            "Welcome. I am your guide to Ancient Egyptian Civilization. How may I assist you?",
            "Hello. Please ask about pyramids, pharaohs, or temples.",
            "Good evening. Happy to provide information about Ancient Egypt."
        ],
        pyramids: [
            "Great Pyramid of Khufu built 2580-2560 BC, original height 146.6m, 2.3 million stone blocks weighing 6 million tons.",
            "Khafre Pyramid features Sphinx (73m long × 20m high), carved from single 1000-ton rock.",
            "Khufu Pyramid built by 100,000 seasonal workers over 20 years using 800 million sq ft limestone."
        ],
        pharaohs: {
            "khufu": "Khufu 2nd king of 4th Dynasty, built Great Pyramid of Giza 2580 BC. Mentioned in Weni papyrus as just king.",
            "khafre": "Khafre built 2nd Giza pyramid and Great Sphinx. Ruled c.2570 BC, 4th Dynasty.",
            "menkaure": "Menkaure last king of 4th Dynasty, built 3rd Giza pyramid 65m high covered in red granite.",
            "ramses": "Ramses II ruled 66 years (1279-1213 BC), fathered 111 sons/52 daughters, built Abu Simbel.",
            "tut": "Tutankhamun died age 19 in 1323 BC. Tomb KV62 discovered intact 1922 with 5396 artifacts.",
            "hatshepsut": "Hatshepsut first female pharaoh ruled 22 years (1479-1458 BC), built Deir el-Bahri temple."
        },
        gods: [
            "Ra, the supreme sun god, depicted with a falcon head and sun disk, sails across the sky in his solar barque each day.",
            "Osiris, god of the underworld and eternal life, was killed by Set and revived by Isis.",
            "Horus, the sky god with a falcon head, son of Osiris and Isis, symbol of royal protection."
        ]
    }
};

// الشات بوت الذكي المتقدم
let chatOpen = false;
let currentChatLang = 'ar';

function updateChatLanguage(lang) {
    currentChatLang = lang;
    const header = document.querySelector('#chatbot .chat-header strong');
    const welcome = document.getElementById('welcome-message');
    const placeholder = document.getElementById('chat-input');

    if (header) header.textContent = lang === 'ar' ? 'مرشد الحضارة المصرية القديمة' : 'Ancient Egyptian Guide';
    if (welcome) welcome.textContent = randomPick(EgyptianEncyclopedia[lang].greetings);
    if (placeholder) placeholder.placeholder = lang === 'ar' ? 'اسأل عن الأهرامات، الفراعنة...' : 'Ask about pyramids, pharaohs...';
}

function toggleChat() {
    const chatbot = document.getElementById('chatbot');
    const chatToggle = document.querySelector('.chat-toggle');

    chatOpen = !chatOpen;
    chatbot.classList.toggle('open');
    chatToggle.textContent = chatOpen ? '✕' : '𓀀';
}

function handleKeypress(event) {
    if (event.key === 'Enter') sendMessage();
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');
    const text = input.value.trim();

    if (!text) return;

    // رسالة المستخدم
    const userMsg = document.createElement('div');
    userMsg.className = 'message user';
    userMsg.textContent = text;
    messages.appendChild(userMsg);

    input.value = '';
    messages.scrollTop = messages.scrollHeight;

    // مؤشر الكتابة
    const typing = document.createElement('div');
    typing.className = 'message bot';
    typing.textContent = currentChatLang === 'ar' ? '⏳ من فضلك انتظر ثانية...' : '⏳ Please wait a second...';
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    // الرد الذكي
    setTimeout(() => {
        messages.removeChild(typing);
        const response = getSmartResponse(text);

        const botMsg = document.createElement('div');
        botMsg.className = 'message bot';
        botMsg.innerHTML = `<strong>📜</strong> ${response}`;
        messages.appendChild(botMsg);
        messages.scrollTop = messages.scrollHeight;
    }, 1500);
}

function getSmartResponse(message) {
    const msg = message.toLowerCase().replace(/[أإآ]/g, 'ا');
    const data = EgyptianEncyclopedia[currentChatLang];

    // التحيات
    if (/اهلا|أهلا|مرحبا|السلام عليكم|عامل اي؟|عامل أيه؟|عامل اي|عامل ايه|عامل ايه|hello|hi|hey/.test(msg)) {
        return randomPick(data.greetings);
    }

    // أسئلة مباشرة "من هو"
    if (/من هو|من هي|who is|who was/.test(msg)) {
        const name = msg.match(/(خوفو|خفرع|منقرع|رمسيس|توت|حتشبسوت|khufu|khafre|menkaure|ramses|tut|hatshepsut)/i);
        if (name) {
            const key = name[1].toLowerCase();
            return data.pharaohs[key] || "هذا الفرعون من أشهر ملوك مصر القديمة. تفضل بزيارة قسم الفراعنة.";
        }
    }

    // الأهرامات
    if (/هرم|pyramid|خوفو|khufu|خفرع|khafre|جيزة/.test(msg)) {
        return randomPick(data.pyramids);
    }

    // الآلهة
    if (/إله|god|رع|حورس|أوزوريس/.test(msg)) {
        return randomPick(data.gods);
    }

    // ردود افتراضية ذكية
    const defaults = currentChatLang === 'ar' ?
        ["الحضارة المصرية امتدت 3000 سنة. قل 'من هو رمسيس' أو 'من هو خوفو'.","عذرًا ماذا تقصد؟", "جرب: 'اهلا'، 'من هو توت'، 'الأهرامات'."] :
        ["Ancient Egypt lasted 3000 years. Try: 'Who is Ramses', 'Who is Khufu', 'Pyramids'.","Excuse me, what do you mean?", "Examples: 'Hello', 'Who is Tut', 'Pyramids'."];

    return randomPick(defaults);
}

function randomPick(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// ربط مع نظام اللغة + مراقبة التغييرات
document.addEventListener('DOMContentLoaded', () => {
    currentChatLang = document.body.dir === 'rtl' ? 'ar' : 'en';
    updateChatLanguage(currentChatLang);

    // مراقبة تغيير dir في body
    const observer = new MutationObserver(() => {
        const newLang = document.body.dir === 'rtl' ? 'ar' : 'en';
        if (newLang !== currentChatLang) {
            updateChatLanguage(newLang);
        }
    });

    observer.observe(document.body, { attributes: true });

    console.log(' شات بوت ذكي ثنائي اللغة جاهز');
});

// تعديل دالة toggleLang الأصلية
if (typeof toggleLang === 'function') {
    const originalToggleLang = toggleLang;
    window.toggleLang = function () {
        originalToggleLang();
        currentChatLang = document.body.dir === 'rtl' ? 'ar' : 'en';
        updateChatLanguage(currentChatLang);
    };
}
