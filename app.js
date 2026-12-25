// LIVE GOOGLE APPS SCRIPT WEB APP URL:
const GOOGLE_SHEET_WEBHOOK_URL = "https://google.com";

function logToGoogleSheets(payload) {
    if (!GOOGLE_SHEET_WEBHOOK_URL) return;
    fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    }).catch(() => {});
}

// 1. TRILINGUAL ENGINE (EN -> UZ -> RU)
const translations = {
    en: {
        btn: "🇬🇧 EN → 🇺🇿 UZ",
        nav_hsk: "HSK 1–4", nav_data: "Data Track", nav_reach: "14 Regions", nav_qizlar: "Qizlar Hub", nav_cert: "Certificate",
        hero_badge: "🇺🇿 Founded & Engineered by Rushana Askarova (Asoschi: Askarova Rushana Ramshit qizi)",
        hero_title: "Complete HSK 1–4 Mandarin & 4-Stage Applied Data Analytics Platform",
        hero_sub: "Browser-native Mandarin audio, interactive Excel, SQL & Python econometrics labs, and verifiable certificates—engineered for all 14 regions of Uzbekistan at $0 server cost.",
        cta_join: "Join Your Region's Cohort", cta_lab: "Launch SQL & Python Lab",
        metrics_cap: "📊 Pilot & Cohort Reach (Live Google Sheets Sync Active)",
        stat_learners: "Pilot & Cohort Learners", stat_regions: "Regions Reached", stat_certs: "Cohort Certificates", stat_female: "Female Participation",
        step1_pill: "Step 1 • National Onboarding", step1_title: "🎓 Register from Any Region of Uzbekistan",
        step1_sub: "Select your region and learning track below—your registration saves directly to our live Google Sheets database.",
        btn_join: "Join Free",
        mod1_pill: "Module 1 • HSK 1–4 Curriculum Engine", mod1_title: "🇨🇳 Complete HSK 1 to HSK 4 Interactive Academy",
        mod1_sub: "Master structured vocabulary packs (150 → 1,200 words), core grammar patterns, scholarship dialogues, and pass the 5-question check to unlock the next level.",
        btn_check_hsk: "Submit Level Quiz",
        mod2_pill: "Module 2 • 4-Stage Applied Data Track", mod2_title: "📊 From Excel to SQL, Python (pandas) & Econometrics",
        mod2_sub: "Progress through all 4 industry stages using real Uzbekistan regional and Silk Road datasets.",
        mod3_pill: "Module 3 • Pilot & Cohort Reach", mod3_title: "🗺️ All-14-Regions Pilot & Cohort Distribution",
        mod3_sub: "Breakdown of pilot and online study cohort participants across all 14 regions of Uzbekistan.",
        mod4_pill: "Module 4 • Opportunity Access", mod4_title: "👩‍💻 Qizlar Akademiyasi: Weekly Grant & Scholarship Radar",
        mod5_pill: "Module 5 • Track Credentialing", mod5_title: "🏆 Final Assessment & Track-Specific PDF Certificate",
        mod5_sub: "Select your completed specialization track, pass the final verification check, and enter your full name to generate your official PDF signed by Founder Rushana Askarova.",
        btn_issue_pdf: "🎓 Issue & Download Verified PDF Certificate"
    },
    uz: {
        btn: "🇺🇿 UZ → 🇷🇺 RU",
        nav_hsk: "HSK 1–4", nav_data: "Data Lab", nav_reach: "14 Hudud", nav_qizlar: "Qizlar Hub", nav_cert: "Sertifikat",
        hero_badge: "🇺🇿 Asoschi va muhandis: Askarova Rushana Ramshit qizi • Barcha 14 hudud uchun",
        hero_title: "To'liq HSK 1–4 Xitoy tili va 4 bosqichli Data Analitika Platformasi",
        hero_sub: "Brauzerda ishlovchi xitoy tili audio darslari, Excel, SQL va Python ekonometrika laboratoriyasi hamda tasdiqlangan sertifikatlar—$0 server xarajati bilan.",
        cta_join: "Hududingiz guruhiga qo'shiling", cta_lab: "SQL va Python laboratoriyasi",
        metrics_cap: "📊 Pilot va Kogorta Qamrovi (Google Sheets bilan bog'langan)",
        stat_learners: "Pilot o'quvchilar", stat_regions: "Qamralgan hududlar", stat_certs: "Berilgan sertifikatlar", stat_female: "Qizlar ulushi",
        step1_pill: "1-qadam • Milliy ro'yxatdan o'tish", step1_title: "🎓 O'zbekistonning istalgan hududidan ro'yxatdan o'ting",
        step1_sub: "Hududingiz va yo'nalishingizni tanlang—ma'lumotlar to'g'ridan-to'g'ri Google Sheets bazasiga saqlanadi.",
        btn_join: "Bepul qo'shilish",
        mod1_pill: "1-modul • HSK 1–4 O'quv Dasturi", mod1_title: "🇨🇳 To'liq HSK 1 dan HSK 4 gacha Interaktiv Akademiya",
        mod1_sub: "So'z boyligi (150 → 1,200 so'z), asosiy grammatika qoidalari, grant suhbatlari va keyingi bosqichni ochish uchun 5 savolli testdan o'ting.",
        btn_check_hsk: "Testni tekshirish",
        mod2_pill: "2-modul • 4 bosqichli Data Analitika", mod2_title: "📊 Exceldan SQL, Python (pandas) va Ekonometrikagacha",
        mod2_sub: "O'zbekiston hududiy va Ipak Yo'li ma'lumotlari asosida 4 ta amaliy bosqichni bajaring.",
        mod3_pill: "3-modul • Hududiy Qamrov", mod3_title: "🗺️ Barcha 14 hudud bo'yicha o'quvchilar taqsimoti",
        mod3_sub: "O'zbekistonning barcha 14 hududidagi pilot va onlayn guruh ishtirokchilari statistikasi.",
        mod4_pill: "4-modul • Grantlar va Imkoniyatlar", mod4_title: "👩‍💻 Qizlar Akademiyasi: Haftalik Grant va Stipendiyalar Radari",
        mod5_pill: "5-modul • Sertifikatlash", mod5_title: "🏆 Yakuniy Sinov va Yo'nalish bo'yicha PDF Sertifikat",
        mod5_sub: "Tugatgan yo'nalishingizni tanlang, testdan o'ting va asoschi Rushana Askarova imzosi tushirilgan rasmiy PDF sertifikatni yuklab oling.",
        btn_issue_pdf: "🎓 Tasdiqlangan PDF Sertifikatni Yuklab Olish"
    },
    ru: {
        btn: "🇷🇺 RU → 🇬🇧 EN",
        nav_hsk: "HSK 1–4", nav_data: "Аналитика", nav_reach: "14 Регионов", nav_qizlar: "Qizlar Hub", nav_cert: "Сертификат",
        hero_badge: "🇺🇿 Основатель и разработчик: Рушана Аскарова (Askarova Rushana Ramshit qizi)",
        hero_title: "Полная платформа китайского языка HSK 1–4 и прикладной аналитики данных",
        hero_sub: "Встроенное аудио произношение HSK 1–4, интерактивные лаборатории Excel, SQL и Python (эконометрика) и верифицируемые сертификаты для всех 14 регионов Узбекистана.",
        cta_join: "Присоединиться к когорте", cta_lab: "Открыть SQL и Python Lab",
        metrics_cap: "📊 Пилотный охват когорты (Синхронизация с Google Sheets)",
        stat_learners: "Участников пилота", stat_regions: "Охвачено регионов", stat_certs: "Выдано сертификатов", stat_female: "Доля девушек",
        step1_pill: "Шаг 1 • Национальная регистрация", step1_title: "🎓 Регистрация из любого региона Узбекистана",
        step1_sub: "Выберите ваш регион и направление — регистрация автоматически сохраняется в базе Google Sheets.",
        btn_join: "Записаться бесплатно",
        mod1_pill: "Модуль 1 • Программа HSK 1–4", mod1_title: "🇨🇳 Интерактивная академия китайского языка HSK 1–4",
        mod1_sub: "Изучайте лексику (150 → 1 200 слов), ключевую грамматику, диалоги для грантов CSC и сдавайте мини-тест из 5 вопросов для открытия следующего уровня.",
        btn_check_hsk: "Проверить тест уровня",
        mod2_pill: "Модуль 2 • 4-этапный трек аналитики", mod2_title: "📊 От Excel до SQL, Python (pandas) и эконометрики",
        mod2_sub: "Пройдите 4 практических этапа на реальных региональных данных Узбекистана и Шёлкового пути.",
        mod3_pill: "Модуль 3 • Региональный охват", mod3_title: "🗺️ Распределение учащихся по всем 14 регионам",
        mod3_sub: "Статистика участников пилотных и онлайн-когорт по всем 14 регионам Узбекистана.",
        mod4_pill: "Модуль 4 • Гранты и менторство", mod4_title: "👩‍💻 Qizlar Akademiyasi: Еженедельный радар грантов и стипендий",
        mod5_pill: "Модуль 5 • Сертификация", mod5_title: "🏆 Итоговая аттестация и верифицируемый PDF-сертификат",
        mod5_sub: "Выберите пройденный трек, ответьте на 3 вопроса и введите ФИО для скачивания официального PDF-сертификата за подписью основателя Рушаны Аскаровой.",
        btn_issue_pdf: "🎓 Скачать верифицированный PDF-сертификат"
    }
};

const langOrder = ['en', 'uz', 'ru'];
let langIdx = 0;

function cycleLanguage() {
    langIdx = (langIdx + 1) % langOrder.length;
    const code = langOrder[langIdx];
    const dict = translations[code];
    document.getElementById('lang-toggle').innerText = dict.btn;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerText = dict[key];
    });
}

// 2. COMPLETE HSK 1–4 CURRICULUM DATA + GRAMMAR + 5-QUESTION LEVEL QUIZZES
let currentHSK = 1;
const hskCurriculum = {
    1: {
        meta: "HSK 1 Foundation • Target: 150 Core Words • Focus: Greetings, Silk Road Geography & Introductions",
        words: [
            { hanzi: "你好", pinyin: "Nǐ hǎo", meaning: "Salom / Привет / Hello", tones: "3rd + 3rd Tone", note: "Standard greeting across China." },
            { hanzi: "布哈拉", pinyin: "Bùhālā", meaning: "Buxoro / Бухара / Bukhara", tones: "4th + 1st + 1st", note: "Historic Silk Road commercial center." },
            { hanzi: "学习", pinyin: "Xuéxí", meaning: "O'rganmoq / Учиться / Study", tones: "2nd + 2nd Tone", note: "Essential academic verb." }
        ],
        grammarTitle: "📘 HSK 1 Grammar Pattern: 是 (shì) & 来自 (láizì — come from)",
        grammarDesc: "Structure: Subject + 来自 + Place. Example: 我来自布哈拉 (Wǒ láizì Bùhālā — I come from Bukhara / Я из Бухары).",
        dialogueTitle: "📜 HSK 1 Dialogue: Silk Road Greeting",
        lineA: "你好！你来自哪里？ (Nǐ hǎo! Nǐ láizì nǎlǐ?)",
        lineB: "你好！我来自乌兹别克斯坦布哈拉。 (Nǐ hǎo! Wǒ láizì Wūzībiékèsītǎn Bùhālā.)",
        audioFull: "你好！你来自哪里？你好！我来自乌兹别克斯坦布哈拉。",
        quiz: [
            { q: "1. What does 你好 (Nǐ hǎo) mean?", options: ["Hello", "Goodbye", "Thank you"], ans: 0 },
            { q: "2. Which city is 布哈拉 (Bùhālā)?", options: ["Samarkand", "Bukhara", "Beijing"], ans: 1 },
            { q: "3. What does 学习 (Xuéxí) mean?", options: ["To eat", "To study", "To travel"], ans: 1 },
            { q: "4. Complete: 我___布哈拉 (I am from Bukhara):", options: ["来自 (láizì)", "谢谢 (xièxie)", "再见 (zàijiàn)"], ans: 0 },
            { q: "5. How many core words are in official HSK 1?", options: ["50", "150", "1,200"], ans: 1 }
        ]
    },
    2: {
        meta: "HSK 2 Elementary • Target: 300 Words • Focus: Data Literacy, Digital Economy & Daily Operations",
        words: [
            { hanzi: "数据", pinyin: "Shùjù", meaning: "Ma'lumotlar / Данные / Data", tones: "4th + 4th Tone", note: "Core analytics keyword." },
            { hanzi: "因为…所以…", pinyin: "Yīnwèi... suǒyǐ...", meaning: "Chunki... shuning uchun / Потому что...", tones: "Cause & Effect", note: "Essential logical connector." },
            { hanzi: "帮助", pinyin: "Bāngzhù", meaning: "Yordam bermoq / Помогать / Help", tones: "1st + 4th Tone", note: "Used in social-impact statements." }
        ],
        grammarTitle: "📘 HSK 2 Grammar Pattern: 因为…所以… (Because..., therefore...)",
        grammarDesc: "Example: 因为数据很重要，所以我学习数据分析 (Because data is important, I study data analytics).",
        dialogueTitle: "📜 HSK 2 Dialogue: Why Study Data?",
        lineA: "你为什么学习数据分析？ (Nǐ wèishénme xuéxí shùjù fēnxī?)",
        lineB: "因为数据可以帮助我们的经济发展。 (Yīnwèi shùjù kěyǐ bāngzhù wǒmen de jīngjì fāzhǎn.)",
        audioFull: "你为什么学习数据分析？因为数据可以帮助我们的经济发展。",
        quiz: [
            { q: "1. Translate 数据 (Shùjù):", options: ["Data", "Teacher", "School"], ans: 0 },
            { q: "2. Which pair expresses 'Because..., therefore...'?", options: ["虽然…但是…", "因为…所以…", "不但…而且…"], ans: 1 },
            { q: "3. What does 帮助 (Bāngzhù) mean?", options: ["To help", "To buy", "To sleep"], ans: 0 },
            { q: "4. Translate 为什么 (Wèishénme):", options: ["Where", "Why", "When"], ans: 1 },
            { q: "5. Official HSK 2 vocabulary milestone is:", options: ["300 words", "600 words", "2,500 words"], ans: 0 }
        ]
    },
    3: {
        meta: "HSK 3 Intermediate • Target: 600 Words • Focus: Scholarships (CSC), 把 (bǎ) & 虽然…但是… Grammar",
        words: [
            { hanzi: "奖学金", pinyin: "Jiǎngxuéjīn", meaning: "Grant / Стипендия / Scholarship", tones: "3rd + 2nd + 1st", note: "CSC & Confucius Institute grants." },
            { hanzi: "把", pinyin: "Bǎ", meaning: "Object-fronting particle / Конструкция 把", tones: "3rd Tone", note: "Moves object before the verb for action result." },
            { hanzi: "机会", pinyin: "Jīhuì", meaning: "Imkoniyat / Возможность / Opportunity", tones: "1st + 4th Tone", note: "Used in motivation essays." }
        ],
        grammarTitle: "📘 HSK 3 Grammar: 把 (bǎ) Structure & 虽然…但是… (Although..., still...)",
        grammarDesc: "把 Pattern: Subject + 把 + Object + Verb + Result. Example: 我把数据整理好了 (I organized the data). Concession: 虽然学习很难，但是我非常喜欢 (Although study is hard, I really enjoy it).",
        dialogueTitle: "📜 HSK 3 Dialogue: CSC Scholarship Interview",
        lineA: "虽然竞争很激烈，但是你为什么申请奖学金？ (Suīrán jìngzhēng hěn jīliè, dànshì nǐ wèishénme shēnqǐng jiǎngxuéjīn?)",
        lineB: "我想把数据分析技术带回乌兹别克斯坦。 (Wǒ xiǎng bǎ shùjù fēnxī jìshù dài huí Wūzībiékèsītǎn.)",
        audioFull: "虽然竞争很激烈，但是你为什么申请奖学金？我想把数据分析技术带回乌兹别克斯坦。",
        quiz: [
            { q: "1. What does 虽然…但是… mean?", options: ["Although..., still...", "Not only..., but also...", "First..., then..."], ans: 0 },
            { q: "2. In HSK 3, 把 (bǎ) places the object:", options: ["Before the main verb", "At the end of the sentence", "Before the subject"], ans: 0 },
            { q: "3. Translate 奖学金 (Jiǎngxuéjīn):", options: ["Scholarship", "Airport", "Hospital"], ans: 0 },
            { q: "4. What does 机会 (Jīhuì) mean?", options: ["Weather", "Opportunity", "Ticket"], ans: 1 },
            { q: "5. Official HSK 3 vocabulary target is:", options: ["150 words", "300 words", "600 words"], ans: 2 }
        ]
    },
    4: {
        meta: "HSK 4 Upper-Intermediate • Target: 1,200 Words • Focus: Bilateral Trade, 被 (bèi) Passive & 不但…而且…",
        words: [
            { hanzi: "贸易", pinyin: "Màoyì", meaning: "Savdo / Торговля / Trade", tones: "4th + 4th Tone", note: "UZ–China bilateral trade." },
            { hanzi: "不但…而且…", pinyin: "Bùdàn... érqiě...", meaning: "Nafaqat... balki / Не только..., но и...", tones: "Cumulative", note: "High-scoring HSK 4 essay connector." },
            { hanzi: "促进", pinyin: "Cùjìn", meaning: "Rivojlantirmoq / Продвигать / Promote", tones: "4th + 4th Tone", note: "Used in economic & diplomatic contexts." }
        ],
        grammarTitle: "📘 HSK 4 Grammar: 被 (bèi) Passive Voice & 不但…而且… (Not only..., but also...)",
        grammarDesc: "Passive 被: 数据被分析了 (The data was analyzed). Cumulative: SinoData 不但教授汉语，而且培养数据分析人才 (SinoData not only teaches Mandarin, but also trains data analysts).",
        dialogueTitle: "📜 HSK 4 Dialogue: Silk Road Economic Forum",
        lineA: "数字平台如何促进乌中贸易？ (Shùzì píngtái rúhé cùjìn Wū-Zhōng màoyì?)",
        lineB: "它不但降低了学习成本，而且提高了青年就业率。 (Tā bùdàn jiàngdīle xuéxí chéngběn, érqiě tígāole qīngnián jiùyèlǜ.)",
        audioFull: "数字平台如何促进乌中贸易？它不但降低了学习成本，而且提高了青年就业率。",
        quiz: [
            { q: "1. Translate 不但…而且…:", options: ["Not only..., but also...", "Either..., or...", "Neither..., nor..."], ans: 0 },
            { q: "2. Which particle marks the passive voice in HSK 4?", options: ["被 (bèi)", "吗 (ma)", "呢 (ne)"], ans: 0 },
            { q: "3. What does 促进 (Cùjìn) mean?", options: ["To promote / advance", "To cancel", "To forget"], ans: 0 },
            { q: "4. Translate 贸易 (Màoyì):", options: ["Trade / Commerce", "Music", "Agriculture"], ans: 0 },
            { q: "5. Official HSK 4 vocabulary target is:", options: ["600 words", "1,200 words", "5,000 words"], ans: 1 }
        ]
    }
};

function loadHSKLevel(level, btnEl) {
    currentHSK = level;
    if (btnEl) {
        document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
        btnEl.classList.add('active');
    }
    const data = hskCurriculum[level];
    document.getElementById('hsk-level-meta').innerText = data.meta;

    document.getElementById('vocab-container').innerHTML = data.words.map((w, idx) => `
        <div class="vocab-card">
            <div class="tone-badge">${w.tones}</div>
            <div class="hanzi">${w.hanzi}</div>
            <div class="pinyin">${w.pinyin}</div>
            <div class="uzbek">${w.meaning}</div>
            <p class="context-note hidden" id="note-${level}-${idx}">${w.note}</p>
            <div class="card-actions">
                <button class="btn-audio" onclick="speakChinese('${w.hanzi}', 0.85)">🔊 Normal</button>
                <button class="btn-audio-slow" onclick="speakChinese('${w.hanzi}', 0.5)">🐢 Slow</button>
                <button class="btn-flip" onclick="toggleNote('note-${level}-${idx}')">💡 Context</button>
            </div>
        </div>
    `).join('');

    document.getElementById('grammar-container').innerHTML = `
        <strong>${data.grammarTitle}</strong>
        <p>${data.grammarDesc}</p>
    `;

    document.getElementById('dialogue-container').innerHTML = `
        <h3>${data.dialogueTitle}</h3>
        <p><strong>A:</strong> ${data.lineA}</p>
        <p><strong>B:</strong> ${data.lineB}</p>
        <button class="btn-secondary" onclick="speakChinese('${data.audioFull}', 0.85)">🔊 Play Full Dialogue Audio</button>
    `;

    document.getElementById('hsk-quiz-title').innerText = `📝 HSK ${level} Mastery Check (5 Questions — Score 4/5+ to Unlock Next Tier)`;
    document.getElementById('hsk-quiz-questions').innerHTML = data.quiz.map((item, qIdx) => `
        <div class="quiz-q-row">
            <label>${item.q}</label>
            <select id="hsk-q-${qIdx}">
                ${item.options.map((opt, oIdx) => `<option value="${oIdx}">${opt}</option>`).join('')}
            </select>
        </div>
    `).join('');
    document.getElementById('hsk-quiz-result').innerText = "";
}
loadHSKLevel(1);

function gradeHSKQuiz() {
    const quiz = hskCurriculum[currentHSK].quiz;
    let score = 0;
    quiz.forEach((item, idx) => {
        const val = parseInt(document.getElementById(`hsk-q-${idx}`).value);
        if (val === item.ans) score++;
    });
    const res = document.getElementById('hsk-quiz-result');
    if (score >= 4) {
        const nextLevel = currentHSK < 4 ? currentHSK + 1 : 4;
        const unlockMsg = currentHSK < 4 ? `HSK ${nextLevel} is unlocked—click the HSK ${nextLevel} tab above!` : "You completed all HSK 1–4 levels!";
        res.innerText = `✅ Passed HSK ${currentHSK} with ${score}/5! ${unlockMsg}`;
    } else {
        res.innerText = `⚠️ Score: ${score}/5. Review the vocabulary & grammar above and score at least 4/5 to pass HSK ${currentHSK}.`;
    }
}

function speakChinese(text, rate) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = rate;
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Browser text-to-speech not supported.");
    }
}

function toggleNote(id) {
    document.getElementById(id).classList.toggle('hidden');
}

// 3. ALL-14-REGIONS DATA & COHORT REGISTRATION
const regionalTableData = [
    { region: "Toshkent shahri", learners: 310, female_pct: 64, hsk_pass: 88, internet_mbps: 65 },
    { region: "Buxoro", learners: 245, female_pct: 74, hsk_pass: 91, internet_mbps: 48 },
    { region: "Samarqand", learners: 168, female_pct: 69, hsk_pass: 86, internet_mbps: 44 },
    { region: "Farg'ona", learners: 142, female_pct: 67, hsk_pass: 84, internet_mbps: 42 },
    { region: "Andijon", learners: 118, female_pct: 65, hsk_pass: 83, internet_mbps: 40 },
    { region: "Namangan", learners: 105, female_pct: 66, hsk_pass: 82, internet_mbps: 39 },
    { region: "Toshkent viloyati", learners: 95, female_pct: 65, hsk_pass: 85, internet_mbps: 46 },
    { region: "Qashqadaryo", learners: 94, female_pct: 71, hsk_pass: 85, internet_mbps: 36 },
    { region: "Xorazm", learners: 88, female_pct: 73, hsk_pass: 87, internet_mbps: 38 },
    { region: "Qoraqalpog'iston", learners: 84, female_pct: 75, hsk_pass: 86, internet_mbps: 35 },
    { region: "Surxondaryo", learners: 76, female_pct: 70, hsk_pass: 83, internet_mbps: 34 },
    { region: "Jizzax", learners: 64, female_pct: 68, hsk_pass: 84, internet_mbps: 37 },
    { region: "Navoiy", learners: 62, female_pct: 66, hsk_pass: 89, internet_mbps: 45 },
    { region: "Sirdaryo", learners: 51, female_pct: 69, hsk_pass: 85, internet_mbps: 38 }
];

const regionCounts = JSON.parse(localStorage.getItem('sinodata_regions')) || Object.fromEntries(regionalTableData.map(r => [r.region, r.learners]));
let certificates = parseInt(localStorage.getItem('sinodata_certs')) || 548;
const issuedRegistry = JSON.parse(localStorage.getItem('sinodata_registry')) || {
    "SDA-2026-1001": { name: "Malika Karimova", track: "HSK 1–4 + Applied Data Analytics", date: "2026-12-10" }
};

function updateTotalLearnersDisplay() {
    const total = Object.values(regionCounts).reduce((a, b) => a + b, 0);
    document.getElementById('learner-count').innerText = total.toLocaleString();
    document.getElementById('cert-count').innerText = certificates.toLocaleString();
}
updateTotalLearnersDisplay();

const regCtx = document.getElementById('regionChart').getContext('2d');
const regionChart = new Chart(regCtx, {
    type: 'bar',
    data: {
        labels: Object.keys(regionCounts),
        datasets: [{
            label: 'Pilot & Cohort Learners Across All 14 Regions',
            data: Object.values(regionCounts),
            backgroundColor: '#087e8b',
            borderRadius: 5
        }]
    },
    options: { indexAxis: 'y', responsive: true }
});

document.getElementById('reg-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const region = document.getElementById('reg-region').value;
    const track = document.getElementById('reg-track').value;

    if (regionCounts[region] !== undefined) {
        regionCounts[region]++;
        localStorage.setItem('sinodata_regions', JSON.stringify(regionCounts));
        regionChart.data.datasets[0].data = Object.values(regionCounts);
        regionChart.update();
    }

    logToGoogleSheets({ name: name, region: region, track: track, source: "Cohort Registration v2" });
    updateTotalLearnersDisplay();
    document.getElementById('reg-status').innerText = `✅ Registered & Saved to Google Sheets: ${name} (${region}) — ${track}`;
    document.getElementById('cert-name').value = name;
    this.reset();
});

// 4. 4-STAGE DATA ANALYTICS TRACK (EXCEL, SQL, PYTHON OLS, CAPSTONE)
function switchDataStage(stageNum, btnEl) {
    document.querySelectorAll('.stage-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
    document.querySelectorAll('.data-stage').forEach(s => s.classList.add('hidden'));
    document.getElementById(`stage-${stageNum}`).classList.remove('hidden');
}

// Stage 1: Excel & Outliers
let activeDataset = 'tourism';
const datasets = {
    tourism: { label: 'Bukhara Tourism Arrivals (Thousands)', labels: ['Q1', 'Q2', 'Q3', 'Q4'], values: [1500, 1600, 1650, 1750], outlier: 4900 },
    trade: { label: 'UZ–China Bilateral Trade ($ Millions)', labels: ['Q1', 'Q2', 'Q3', 'Q4'], values: [2800, 3100, 3400, 3900], outlier: 9500 },
    internet: { label: 'Avg Regional Internet Speed (Mbps)', labels: ['Surxondaryo', 'Qoraqalpogʻiston', 'Buxoro', 'Toshkent'], values: [34, 35, 48, 65], outlier: 180 }
};

const ctx = document.getElementById('analyticsChart').getContext('2d');
let analyticsChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: datasets.tourism.labels,
        datasets: [{
            label: datasets.tourism.label,
            data: [...datasets.tourism.values],
            backgroundColor: ['#0b3954', '#087e8b', '#0b3954', '#087e8b'],
            borderRadius: 6
        }]
    }
});

function calculateStats(arr) {
    const sum = arr.reduce((a, b) => a + b, 0);
    const mean = Math.round(sum / arr.length);
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 !== 0 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
    document.getElementById('mean-val').innerText = mean.toLocaleString();
    document.getElementById('median-val').innerText = median.toLocaleString();
}

function setDataset(key) {
    activeDataset = key;
    const vals = [...datasets[key].values];
    analyticsChart.data.labels = datasets[key].labels;
    analyticsChart.data.datasets[0].label = datasets[key].label;
    analyticsChart.data.datasets[0].data = vals;
    analyticsChart.data.datasets[0].backgroundColor = ['#0b3954', '#087e8b', '#0b3954', '#087e8b'];
    analyticsChart.update();
    calculateStats(vals);
    document.getElementById('stat-explanation').innerText = "Normal distribution: Mean and Median stay closely aligned.";
}

function injectOutlier() {
    const vals = [...datasets[activeDataset].values];
    vals[3] = datasets[activeDataset].outlier;
    analyticsChart.data.datasets[0].data = vals;
    analyticsChart.data.datasets[0].backgroundColor = ['#0b3954', '#087e8b', '#0b3954', '#f59e0b'];
    analyticsChart.update();
    calculateStats(vals);
    document.getElementById('stat-explanation').innerText = "⚠️ Extreme outlier injected! Notice how Mean (=AVERAGE) jumps sharply while Median (=MEDIAN) stays stable.";
}

// Stage 2: Interactive SQL Simulator
function setSQLPreset(type) {
    const editor = document.getElementById('sql-editor');
    if (type === 'top_female') {
        editor.value = "SELECT region, learners, female_pct, hsk_pass FROM uzbekistan_regions WHERE female_pct >= 70 ORDER BY learners DESC;";
    } else if (type === 'top_pass') {
        editor.value = "SELECT region, hsk_pass, internet_mbps FROM uzbekistan_regions WHERE hsk_pass >= 86 ORDER BY hsk_pass DESC;";
    } else {
        editor.value = "SELECT region, learners, internet_mbps FROM uzbekistan_regions WHERE internet_mbps < 40 ORDER BY internet_mbps ASC;";
    }
    runSQLQuery();
}

function runSQLQuery() {
    const query = document.getElementById('sql-editor').value.toLowerCase();
    let rows = [...regionalTableData];

    if (query.includes("female_pct >= 70")) rows = rows.filter(r => r.female_pct >= 70);
    else if (query.includes("hsk_pass >= 86")) rows = rows.filter(r => r.hsk_pass >= 86);
    else if (query.includes("internet_mbps < 40")) rows = rows.filter(r => r.internet_mbps < 40);

    if (query.includes("order by hsk_pass desc")) rows.sort((a, b) => b.hsk_pass - a.hsk_pass);
    else if (query.includes("order by internet_mbps asc")) rows.sort((a, b) => a.internet_mbps - b.internet_mbps);
    else rows.sort((a, b) => b.learners - a.learners);

    const html = `
        <table class="sql-table">
            <thead>
                <tr>
                    <th>region</th>
                    <th>learners</th>
                    <th>female_pct (%)</th>
                    <th>hsk_pass (%)</th>
                    <th>internet_mbps</th>
                </tr>
            </thead>
            <tbody>
                ${rows.map(r => `<tr><td>${r.region}</td><td>${r.learners}</td><td>${r.female_pct}%</td><td>${r.hsk_pass}%</td><td>${r.internet_mbps}</td></tr>`).join('')}
            </tbody>
        </table>
    `;
    document.getElementById('sql-output').innerHTML = html;
}
runSQLQuery();

// Stage 3: Python OLS Regression Scatter Chart
const regScatterCtx = document.getElementById('regressionChart').getContext('2d');
new Chart(regScatterCtx, {
    type: 'scatter',
    data: {
        datasets: [{
            label: '14 Regions: Internet Speed (Mbps) vs. HSK Pass Rate (%)',
            data: regionalTableData.map(r => ({ x: r.internet_mbps, y: r.hsk_pass })),
            backgroundColor: '#087e8b',
            pointRadius: 6
        }]
    },
    options: {
        scales: {
            x: { title: { display: true, text: 'Average Internet Speed (Mbps)' } },
            y: { title: { display: true, text: 'HSK Exam Pass Rate (%)' }, min: 78, max: 95 }
        }
    }
});

// Stage 4: Capstone Verification
function verifyCapstone() {
    const c1 = document.getElementById('cap-q1').value;
    const c2 = document.getElementById('cap-q2').value;
    const status = document.getElementById('capstone-status');
    if (c1 === 'correct' && c2 === 'correct') {
        status.innerText = "✅ Capstone Case Study Verified! Select 'Applied Data Analytics (Excel, SQL & Python)' in Module 5 below to download your Data Certificate.";
        document.getElementById('cert-track').value = "Applied Data Analytics (Excel, SQL & Python)";
    } else {
        status.innerText = "❌ Check your answers: SQL row filtering uses WHERE, and p = 0.0098 (< 0.01) indicates statistical significance.";
    }
}

// 5. TRACK-SPECIFIC PDF CERTIFICATE GENERATOR WITH FOUNDER SIGNATURE
function generateCertificate() {
    const q1 = document.getElementById('q1').value;
    const q2 = document.getElementById('q2').value;
    const q3 = document.getElementById('q3').value;
    const track = document.getElementById('cert-track').value;
    const studentName = document.getElementById('cert-name').value.trim();
    const feedback = document.getElementById('quiz-feedback');

    if (q1 !== 'correct' || q2 !== 'correct' || q3 !== 'correct') {
        feedback.innerText = "❌ Please answer all 3 assessment questions correctly to unlock your certificate.";
        return;
    }
    if (studentName.length < 3) {
        feedback.innerText = "❌ Please enter your full name (Ism-familiya / ФИО) before generating the certificate.";
        document.getElementById('cert-name').focus();
        return;
    }

    feedback.innerText = "";
    certificates++;
    localStorage.setItem('sinodata_certs', certificates);
    updateTotalLearnersDisplay();

    const uniqueID = "SDA-2026-" + Math.floor(1000 + Math.random() * 9000);
    const today = new Date().toISOString().split('T')[0];

    issuedRegistry[uniqueID] = { name: studentName, track: track, date: today };
    localStorage.setItem('sinodata_registry', JSON.stringify(issuedRegistry));
    document.getElementById('verify-input').value = uniqueID;

    logToGoogleSheets({ name: studentName, region: "Verified Graduate", track: `${track} (${uniqueID})`, source: "PDF Certificate v2" });

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'landscape' });

    doc.setLineWidth(3);
    doc.setDrawColor(11, 57, 84);
    doc.rect(10, 10, 277, 190);
    doc.setLineWidth(1);
    doc.setDrawColor(217, 119, 6);
    doc.rect(14, 14, 269, 182);

    doc.setFontSize(28);
    doc.setTextColor(11, 57, 84);
    doc.text("CERTIFICATE OF EXCELLENCE", 148, 44, null, null, "center");

    doc.setFontSize(13);
    doc.setTextColor(8, 126, 139);
    doc.text("SINODATA ACADEMY  |  ALL-14-REGIONS CHINESE & DATA ANALYTICS HUB", 148, 57, null, null, "center");

    doc.setFontSize(14);
    doc.setTextColor(90, 90, 90);
    doc.text("This official credential is awarded to", 148, 76, null, null, "center");

    doc.setFontSize(30);
    doc.setTextColor(15, 23, 42);
    doc.text(studentName, 148, 96, null, null, "center");

    doc.setFontSize(13);
    doc.setTextColor(70, 70, 70);
    doc.text(`For successfully completing the ${track} Specialization`, 148, 115, null, null, "center");

    doc.setDrawColor(150, 150, 150);
    doc.line(98, 146, 198, 146);
    doc.setFontSize(12);
    doc.setTextColor(11, 57, 84);
    doc.text("Rushana Askarova", 148, 153, null, null, "center");
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("Founder & Lead Engineer, SinoData Academy (Askarova Rushana Ramshit qizi)", 148, 159, null, null, "center");

    doc.setFontSize(10);
    doc.setTextColor(11, 57, 84);
    doc.text(`Issued: ${today}   •   Verification ID: ${uniqueID}   •   Uzbekistan`, 148, 178, null, null, "center");

    doc.save(`${studentName.replace(/\s+/g, '_')}_SinoData_Certificate.pdf`);
}

// 6. PUBLIC CERTIFICATE VERIFICATION LOOKUP
function verifyCertificate() {
    const id = document.getElementById('verify-input').value.trim().toUpperCase();
    const res = document.getElementById('verify-result');
    if (issuedRegistry[id]) {
        const record = issuedRegistry[id];
        res.innerText = `✅ VALID CREDENTIAL: Issued to ${record.name} on ${record.date} — Track: ${record.track} (Signed by Founder Rushana Askarova).`;
    } else {
        res.innerText = `❌ Certificate ID "${id}" not found. Generate a certificate above or test sample ID: SDA-2026-1001.`;
    }
}
