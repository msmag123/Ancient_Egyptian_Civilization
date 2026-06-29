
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

    // تحديث الاختبار بلغة الواجهة الجديدة
    initQuiz();
    updateScore();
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
        { q: "الهرم بتاع مين في الجيزة؟", options: ["خوفو", "دجدفرع", "سقارة", "بني الحسن"], correct: 0 },
        { q: "من فكّ رموز الهيروغليفية؟", options: ["شامبليون", "كارتر", "نابليون", "هيرودوت"], correct: 0 },
        { q: "من اكتشف مقبرة توت عنخ آمون؟", options: ["هوارد كارتر", "شامبليون", "ماسبيرو", "بلزوني"], correct: 0 },
        { q: "أول فرعون امرأة؟", options: ["حتشبسوت", "نفرتيتي", "كليوباترا", "نفرتاري"], correct: 0 },
        { q: "إله التحنيط؟", options: ["أنوبيس", "رع", "تحوت", "بتاح"], correct: 0 },
        { q: "كم يوماً استغرق التحنيط؟", options: ["70 يوماً", "7 أيام", "30 يوماً", "100 يوم"], correct: 0 },
        { q: "من بنى الهرم المدرج بسقارة؟", options: ["زوسر", "خوفو", "سنفرو", "خفرع"], correct: 0 },
        { q: "النبات الذي صُنع منه الورق؟", options: ["البردي", "القطن", "الكتان", "القمح"], correct: 0 }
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
        { q: "Which pyramid in Giza?", options: ["Khufu", "Djedefre", "Saqqara", "Beni Hasan"], correct: 0 },
        { q: "Who deciphered hieroglyphs?", options: ["Champollion", "Carter", "Napoleon", "Herodotus"], correct: 0 },
        { q: "Who discovered Tutankhamun's tomb?", options: ["Howard Carter", "Champollion", "Maspero", "Belzoni"], correct: 0 },
        { q: "First female pharaoh?", options: ["Hatshepsut", "Nefertiti", "Cleopatra", "Nefertari"], correct: 0 },
        { q: "God of mummification?", options: ["Anubis", "Ra", "Thoth", "Ptah"], correct: 0 },
        { q: "How long did mummification take?", options: ["70 days", "7 days", "30 days", "100 days"], correct: 0 },
        { q: "Who built the Step Pyramid at Saqqara?", options: ["Djoser", "Khufu", "Sneferu", "Khafre"], correct: 0 },
        { q: "Which plant was paper made from?", options: ["Papyrus", "Cotton", "Flax", "Wheat"], correct: 0 }
    ]
};

function initQuiz() {
    const questions = quizData[currentLang];
    const quiz = questions[currentQuiz % questions.length];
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
        const questions = quizData[currentLang];
        const correctIndex = questions[currentQuiz % questions.length].correct;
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
    currentQuiz = (currentQuiz + 1) % quizData[currentLang].length;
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
            "أهلاً وسهلاً. تفضلوا بالسؤال عن الأهرامات أو الفراعنة أو المعابد أو الآلهة أو التحنيط.",
            "مساء الخير. يسعدني تقديم المعلومات عن مصر القديمة."
        ],
        pyramids: [
            "هرم خوفو الأكبر بني 2580-2560 ق.م، ارتفاعه الأصلي 146.6م، يضم 2.3 مليون كتلة حجرية وزنها 6 ملايين طن.",
            "هرم خفرع أمامه أبو الهول (73م طول × 20م ارتفاع)، منحوت من صخرة واحدة وزنها 1000 طن.",
            "بني هرم خوفو بـ100,000 عامل موسمي لمدة 20 سنة باستخدام 800 مليون قدم مربع من الحجر الجيري.",
            "هرم زوسر المدرج في سقارة هو أقدم بناء حجري ضخم في العالم، صممه المهندس إيمحوتب نحو 2670 ق.م.",
            "الهرم المنحني في دهشور يظهر تغيّر زاوية البناء من 54 إلى 43 درجة، مرحلة انتقالية نحو الأهرامات الكاملة."
        ],
        pharaohs: {
            "خوفو": "خوفو هو الفرعون الثاني من الأسرة الرابعة، بنى الهرم الأكبر في الجيزة 2580 ق.م. ذُكر في بردية وينديده كملك عادل.",
            "خفرع": "خفرع بنى الهرم الثاني في الجيزة وتمثال أبو الهول. حكم حوالي 2570 ق.م من الأسرة الرابعة.",
            "منقرع": "منقرع آخر ملوك الأسرة الرابعة، بنى الهرم الثالث في الجيزة ارتفاعه 65م مغطى بالجرانيت الأحمر.",
            "رمسيس": "رمسيس الثاني حكم 66 سنة (1279-1213 ق.م)، أنجب 111 ابن و52 بنت، بنى أبو سمبل ومعركة قادش.",
            "توت": "توت عنخ آمون توفي في سن 19 عاماً 1323 ق.م. مقبرته KV62 اكتُشفت سليمة 1922 تحتوي 5396 قطعة.",
            "حتشبسوت": "حتشبسوت أول فرعون امرأة حكمت 22 سنة (1479-1458 ق.م)، بنت معبد الدير البحري وبعثة بونت.",
            "اخناتون": "إخناتون (أمنحتب الرابع) أحدث ثورة دينية بعبادة إله واحد هو آتون، ونقل العاصمة إلى أخيتاتون (تل العمارنة).",
            "نفرتيتي": "نفرتيتي زوجة إخناتون وأشهر ملكات مصر جمالاً، تمثالها النصفي في برلين من أيقونات الفن المصري.",
            "تحتمس": "تحتمس الثالث أعظم قادة مصر العسكريين، خاض 17 حملة وأسس أكبر إمبراطورية في تاريخ مصر القديمة.",
            "كليوباترا": "كليوباترا السابعة آخر حكام البطالمة (51-30 ق.م)، تحالفت مع يوليوس قيصر ومارك أنطونيو، وبموتها انتهت مصر الفرعونية المستقلة.",
            "زوسر": "زوسر من الأسرة الثالثة، بنى له المهندس إيمحوتب الهرم المدرج في سقارة، أول هرم في التاريخ."
        },
        gods: [
            "رع إله الشمس الأعظم يُصور برأس صقر ودائرة شمس، يسافر بالقارب الشمسي كل يوم.",
            "أوزوريس إله العالم السفلي والحياة الأبدية، قُتل على يد ست وأُحييَ بإيزيس.",
            "حورس إله السماء برأس صقر، ابن أوزوريس وإيزيس، رمز الحماية الملكية.",
            "إيزيس إلهة الأمومة والسحر، أعادت زوجها أوزوريس للحياة ورمز للوفاء والحماية.",
            "أنوبيس إله التحنيط والموتى برأس ابن آوى، يوزن قلب المتوفى أمام ريشة الحق.",
            "تحوت إله الحكمة والكتابة برأس طائر أبو منجل، اخترع الهيروغليفية وحفظ علوم الآلهة.",
            "باستت إلهة الحماية والفرح برأس قطة، كان مركز عبادتها مدينة بوباستيس."
        ],
        temples: [
            "معبد الكرنك أكبر مجمع ديني في العالم، بُني عبر 2000 سنة، وتغطي قاعة الأعمدة الكبرى 5000م² بـ134 عموداً ضخماً.",
            "معبد أبو سمبل بناه رمسيس الثاني، وتتعامد الشمس على وجه تمثاله مرتين سنوياً (22 أكتوبر و22 فبراير).",
            "معبد الأقصر يرتبط بالكرنك عبر طريق الكباش، وكان مركز احتفالات عيد الأوبت السنوي.",
            "معبد حتشبسوت في الدير البحري تحفة معمارية بثلاث شُرفات منحوتة في جبل طيبة."
        ],
        mummification: [
            "استغرق التحنيط 70 يوماً: إزالة الأعضاء، التجفيف بملح النطرون، ثم اللف بالكتان والراتنج.",
            "حُفظت الأعضاء في أربعة أوانٍ كانوبية يحرسها أبناء حورس الأربعة، بينما تُرك القلب في الجسد لأنه مركز الفكر.",
            "آمن المصريون أن الجسد المحنّط ضروري لبقاء الروح (الكا والبا) في الحياة الأخرى."
        ],
        hieroglyphs: [
            "الهيروغليفية نظام كتابة من أكثر من 700 رمز يجمع بين الصور والأصوات، استُخدم نحو 3000 سنة.",
            "حجر رشيد المكتشف 1799 حمل النص نفسه بثلاث كتابات، ومكّن شامبليون من فك رموز الهيروغليفية عام 1822.",
            "كُتبت الهيروغليفية على المعابد وأوراق البردي، وكان الكَتَبة طبقة محترمة في المجتمع المصري."
        ],
        dailyLife: [
            "اعتمد المصريون على نهر النيل في الزراعة، وقسّموا السنة إلى ثلاثة فصول: الفيضان والبذر والحصاد.",
            "لعب المصريون لعبة 'السنت' اللوحية، واستخدموا الكُحل لحماية العيون وصنعوا الورق من نبات البردي.",
            "كان الخبز والجعة (البيرة) أساس الغذاء اليومي، وارتدى الناس الكتان الخفيف لملاءمة المناخ الحار."
        ]
    },
    en: {
        greetings: [
            "Welcome. I am your guide to Ancient Egyptian Civilization. How may I assist you?",
            "Hello. Please ask about pyramids, pharaohs, temples, gods, or mummification.",
            "Good evening. Happy to provide information about Ancient Egypt."
        ],
        pyramids: [
            "Great Pyramid of Khufu built 2580-2560 BC, original height 146.6m, 2.3 million stone blocks weighing 6 million tons.",
            "Khafre Pyramid features Sphinx (73m long × 20m high), carved from single 1000-ton rock.",
            "Khufu Pyramid built by 100,000 seasonal workers over 20 years using 800 million sq ft limestone.",
            "Djoser's Step Pyramid at Saqqara is the world's oldest large stone building, designed by Imhotep around 2670 BC.",
            "The Bent Pyramid at Dahshur changes angle from 54° to 43°, a transitional step toward true pyramids."
        ],
        pharaohs: {
            "khufu": "Khufu 2nd king of 4th Dynasty, built Great Pyramid of Giza 2580 BC. Mentioned in Weni papyrus as just king.",
            "khafre": "Khafre built 2nd Giza pyramid and Great Sphinx. Ruled c.2570 BC, 4th Dynasty.",
            "menkaure": "Menkaure last king of 4th Dynasty, built 3rd Giza pyramid 65m high covered in red granite.",
            "ramses": "Ramses II ruled 66 years (1279-1213 BC), fathered 111 sons/52 daughters, built Abu Simbel.",
            "tut": "Tutankhamun died age 19 in 1323 BC. Tomb KV62 discovered intact 1922 with 5396 artifacts.",
            "hatshepsut": "Hatshepsut first female pharaoh ruled 22 years (1479-1458 BC), built Deir el-Bahri temple.",
            "akhenaten": "Akhenaten (Amenhotep IV) launched a religious revolution worshipping one god, Aten, and moved the capital to Akhetaten (Amarna).",
            "nefertiti": "Nefertiti, wife of Akhenaten, is famed for her beauty; her painted bust in Berlin is an icon of Egyptian art.",
            "thutmose": "Thutmose III, Egypt's greatest military leader, fought 17 campaigns and built the largest empire in ancient Egypt.",
            "cleopatra": "Cleopatra VII, last Ptolemaic ruler (51-30 BC), allied with Julius Caesar and Mark Antony; her death ended independent pharaonic Egypt.",
            "djoser": "Djoser of the 3rd Dynasty; his architect Imhotep built the Step Pyramid at Saqqara, the first pyramid in history."
        },
        gods: [
            "Ra, the supreme sun god, depicted with a falcon head and sun disk, sails across the sky in his solar barque each day.",
            "Osiris, god of the underworld and eternal life, was killed by Set and revived by Isis.",
            "Horus, the sky god with a falcon head, son of Osiris and Isis, symbol of royal protection.",
            "Isis, goddess of motherhood and magic, resurrected her husband Osiris and symbolizes loyalty and protection.",
            "Anubis, jackal-headed god of mummification, weighs the deceased's heart against the feather of truth.",
            "Thoth, ibis-headed god of wisdom and writing, invented hieroglyphs and preserved the knowledge of the gods.",
            "Bastet, cat-headed goddess of protection and joy, was worshipped chiefly in the city of Bubastis."
        ],
        temples: [
            "Karnak is the largest religious complex on Earth, built over 2000 years; its Great Hypostyle Hall covers 5000m² with 134 giant columns.",
            "Abu Simbel, built by Ramses II, is aligned so the sun lights his statue's face twice a year (Oct 22 and Feb 22).",
            "Luxor Temple links to Karnak via the Avenue of Sphinxes and hosted the annual Opet Festival.",
            "Hatshepsut's temple at Deir el-Bahri is an architectural masterpiece of three terraces carved into the Theban cliffs."
        ],
        mummification: [
            "Mummification took 70 days: removing organs, drying with natron salt, then wrapping in linen and resin.",
            "Organs were stored in four canopic jars guarded by the Four Sons of Horus, while the heart was left in the body as the seat of thought.",
            "Egyptians believed a preserved body was essential for the soul (Ka and Ba) to survive in the afterlife."
        ],
        hieroglyphs: [
            "Hieroglyphs are a writing system of over 700 signs combining pictures and sounds, used for about 3000 years.",
            "The Rosetta Stone (found 1799) carried the same text in three scripts, letting Champollion decipher hieroglyphs in 1822.",
            "Hieroglyphs were written on temples and papyrus; scribes were a respected class in Egyptian society."
        ],
        dailyLife: [
            "Egyptians relied on the Nile for farming and split the year into three seasons: flood, planting, and harvest.",
            "They played the board game 'Senet', used kohl to protect their eyes, and made paper from the papyrus plant.",
            "Bread and beer were daily staples, and people wore light linen suited to the hot climate."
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

    // أسماء الفراعنة (تعمل مع أو بدون "من هو")
    const nameMatch = msg.match(/(خوفو|خفرع|منقرع|رمسيس|توت|حتشبسوت|اخناتون|نفرتيتي|تحتمس|كليوباترا|زوسر|khufu|khafre|menkaure|ramses|tut|hatshepsut|akhenaten|nefertiti|thutmose|cleopatra|djoser)/i);
    if (nameMatch && data.pharaohs[nameMatch[1].toLowerCase()]) {
        return data.pharaohs[nameMatch[1].toLowerCase()];
    }

    // الأهرامات
    if (/هرم|اهرام|أهرام|pyramid|جيزة|جيزه|سقارة|دهشور|أبو الهول|ابو الهول|sphinx|giza|saqqara/.test(msg)) {
        return randomPick(data.pyramids);
    }

    // المعابد
    if (/معبد|معابد|temple|كرنك|karnak|الاقصر|الأقصر|luxor|ابو سمبل|أبو سمبل|abu simbel|الدير البحري|deir/.test(msg)) {
        return randomPick(data.temples);
    }

    // التحنيط والمومياوات
    if (/تحنيط|محنط|موميا|موميا|mummif|mummy|mummies|canopic|كانوب|العالم الاخر|العالم الآخر|afterlife/.test(msg)) {
        return randomPick(data.mummification);
    }

    // الهيروغليفية والكتابة
    if (/هيروغليف|كتابة|رشيد|شامبليون|hieroglyph|rosetta|champollion|scribe|كاتب|بردي|papyrus/.test(msg)) {
        return randomPick(data.hieroglyphs);
    }

    // الحياة اليومية
    if (/حياة يومية|الحياة اليومية|daily life|نيل|nile|زراعة|farming|طعام|food|لعبة|سنت|senet|beer|جعة/.test(msg)) {
        return randomPick(data.dailyLife);
    }

    // الآلهة
    if (/إله|اله|الهة|آلهة|god|goddess|رع|حورس|أوزوريس|اوزوريس|إيزيس|ايزيس|انوبيس|أنوبيس|تحوت|باستت|isis|osiris|horus|anubis|thoth|bastet|ra/.test(msg)) {
        return randomPick(data.gods);
    }

    // الفراعنة بشكل عام
    if (/فرعون|فراعنة|ملك|ملوك|pharaoh|king|queen|ملكة/.test(msg)) {
        const list = Object.values(data.pharaohs);
        return randomPick(list);
    }

    // ردود افتراضية ذكية
    const defaults = currentChatLang === 'ar' ?
        ["الحضارة المصرية امتدت 3000 سنة. اسألني عن: الأهرامات، الفراعنة، الآلهة، المعابد، التحنيط، الهيروغليفية، أو الحياة اليومية.","عذرًا، لم أفهم تماماً. جرب 'من هو رمسيس' أو 'معبد الكرنك' أو 'التحنيط'.", "جرب: 'اهلا'، 'من هو توت'، 'الأهرامات'، 'الآلهة'، 'الهيروغليفية'."] :
        ["Ancient Egypt lasted 3000 years. Ask me about: pyramids, pharaohs, gods, temples, mummification, hieroglyphs, or daily life.","Sorry, I didn't quite get that. Try 'Who is Ramses', 'Karnak temple', or 'mummification'.", "Examples: 'Hello', 'Who is Tut', 'Pyramids', 'Gods', 'Hieroglyphs'."];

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
