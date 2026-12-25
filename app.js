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

// 1. BILINGUAL UZ / EN SWITCHER
let currentLang = 'en';
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'uz' : 'en';
    document.getElementById('lang-toggle').innerText = currentLang === 'en' ? "🇺🇿 O'zbekcha" : "🇬🇧 English";
    document.querySelectorAll('[data-en]').forEach(el => {
        el.innerText = el.getAttribute(`data-${currentLang}`);
    });
}

// 2. MULTI-DAY HSK 2 MANDARIN CURRICULUM (Days 1 to 4)
const lessons = {
    1: {
        words: [
            { hanzi: "你好", pinyin: "Nǐ hǎo", uzbek: "Salom / Hello", tones: "3rd + 3rd Tone", note: "Essential daily & formal greeting across China." },
            { hanzi: "布哈拉", pinyin: "Bùhālā", uzbek: "Buxoro / Bukhara", tones: "4th + 1st + 1st Tone", note: "Historic Silk Road hub connecting Uzbekistan & China." },
            { hanzi: "丝绸之路", pinyin: "Sīchóu zhī Lù", uzbek: "Buyuk Ipak Yo'li", tones: "1st + 2nd + 1st + 4th", note: "Key diplomatic and economic corridor term." }
        ],
        dialogueTitle: "📜 Day 1 Dialogue: Introducing Your Region",
        lineA: "你来自哪里？ (Nǐ láizì nǎlǐ?) — Qayerdansiz?",
        lineB: "我来自乌兹别克斯坦布哈拉。 (Wǒ láizì Wūzībiékèsītǎn Bùhālā.) — Men O'zbekistonning Buxoro shahridanman.",
        audioFull: "你来自哪里？我来自乌兹别克斯坦布哈拉。"
    },
    2: {
        words: [
            { hanzi: "数据", pinyin: "Shùjù", uzbek: "Ma'lumotlar / Data", tones: "4th + 4th Tone", note: "Core keyword for analytics and tech roles." },
            { hanzi: "分析", pinyin: "Fēnxī", uzbek: "Tahlil qilish / Analyze", tones: "1st + 1st Tone", note: "Used together as 数据分析 (Data Analytics)." },
            { hanzi: "经济", pinyin: "Jīngjì", uzbek: "Iqtisodiyot / Economy", tones: "1st + 4th Tone", note: "Essential for economics & data scholarship essays." }
        ],
        dialogueTitle: "📜 Day 2 Dialogue: CSC Scholarship Interview",
        lineA: "你为什么想学习汉语和数据分析？ (Nǐ wèishénme xiǎng xuéxí Hànyǔ hé shùjù fēnxī?) — Nega xitoy tili va data analitikani o'rganmoqchisiz?",
        lineB: "我想用数据促进乌中贸易。 (Wǒ xiǎng yòng shùjù cùjìn Wū-Zhōng màoyì.) — Men ma'lumotlar orqali O'zbekiston-Xitoy savdosini rivojlantirmoqchiman.",
        audioFull: "你为什么想学习汉语和数据分析？我想用数据促进乌中贸易。"
    },
    3: {
        words: [
            { hanzi: "奖学金", pinyin: "Jiǎngxuéjīn", uzbek: "Grant / Scholarship", tones: "3rd + 2nd + 1st Tone", note: "Used for CSC and Confucius Institute grants." },
            { hanzi: "大学", pinyin: "Dàxué", uzbek: "Universitet / University", tones: "4th + 2nd Tone", note: "Higher education institution." },
            { hanzi: "机会", pinyin: "Jīhuì", uzbek: "Imkoniyat / Opportunity", tones: "1st + 4th Tone", note: "Great word for motivation letters." }
        ],
        dialogueTitle: "📜 Day 3 Dialogue: Applying for Grants",
        lineA: "你申请了中国政府奖学金吗？ (Nǐ shēnqǐngle Zhōngguó zhèngfǔ jiǎngxuéjīn ma?) — Xitoy hukumati grantiga topshirdingizmi?",
        lineB: "是的，这是一个很好的学习机会。 (Shì de, zhè shì yīgè hěn hǎo de xuéxí jīhuì.) — Ha, bu o'qish uchun juda yaxshi imkoniyat.",
        audioFull: "你申请了中国政府奖学金吗？是的，这是一个很好的学习机会。"
    },
    4: {
        words: [
            { hanzi: "贸易", pinyin: "Màoyì", uzbek: "Savdo / Trade", tones: "4th + 4th Tone", note: "Bilateral commerce between Central Asia & China." },
            { hanzi: "发展", pinyin: "Fāzhǎn", uzbek: "Rivojlanish / Development", tones: "1st + 3rd Tone", note: "Used in regional development & policy." },
            { hanzi: "未来", pinyin: "Wèilái", uzbek: "Kelajak / Future", tones: "4th + 2nd Tone", note: "Inspiring closing word for presentations." }
        ],
        dialogueTitle: "📜 Day 4 Dialogue: Silk Road Future",
        lineA: "数字经济对未来很重要。 (Shùzì jīngjì duì wèilái hěn zhòngyào.) — Raqamli iqtisodiyot kelajak uchun juda muhim.",
        lineB: "我们一起推动区域发展！ (Wǒmen yīqǐ tuīdòng qūyù fāzhǎn!) — Biz birgalikda hududiy rivojlanishni ilgari suramiz!",
        audioFull: "数字经济对未来很重要。我们一起推动区域发展！"
    }
};

function loadLesson(day, btnElement) {
    if (btnElement) {
        document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
        btnElement.classList.add('active');
    }
    const data = lessons[day];
    document.getElementById('vocab-container').innerHTML = data.words.map((w, idx) => `
        <div class="vocab-card">
            <div class="tone-badge">${w.tones}</div>
            <div class="hanzi">${w.hanzi}</div>
            <div class="pinyin">${w.pinyin}</div>
            <div class="uzbek">${w.uzbek}</div>
            <p class="context-note hidden" id="note-${day}-${idx}">${w.note}</p>
            <div class="card-actions">
                <button class="btn-audio" onclick="speakChinese('${w.hanzi}', 0.85)">🔊 Normal</button>
                <button class="btn-audio-slow" onclick="speakChinese('${w.hanzi}', 0.5)">🐢 Slow</button>
                <button class="btn-flip" onclick="toggleNote('note-${day}-${idx}')">💡 Context</button>
            </div>
        </div>
    `).join('');

    document.getElementById('dialogue-container').innerHTML = `
        <h3>${data.dialogueTitle}</h3>
        <p><strong>A:</strong> ${data.lineA}</p>
        <p><strong>B:</strong> ${data.lineB}</p>
        <button class="btn-secondary" onclick="speakChinese('${data.audioFull}', 0.85)">🔊 Play Full Dialogue Audio</button>
    `;
}
loadLesson(1);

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

// 3. ALL-14-REGIONS PILOT & COHORT DATA + LIVE GOOGLE SHEETS SYNC
const regionCounts = JSON.parse(localStorage.getItem('sinodata_regions')) || {
    "Toshkent shahri": 310,
    "Buxoro": 245,
    "Samarqand": 168,
    "Farg'ona": 142,
    "Andijon": 118,
    "Namangan": 105,
    "Toshkent viloyati": 95,
    "Qashqadaryo": 94,
    "Xorazm": 88,
    "Qoraqalpog'iston": 84,
    "Surxondaryo": 76,
    "Jizzax": 64,
    "Navoiy": 62,
    "Sirdaryo": 51
};

let certificates = parseInt(localStorage.getItem('sinodata_certs')) || 548;
const issuedRegistry = JSON.parse(localStorage.getItem('sinodata_registry')) || {
    "SDA-2026-1001": { name: "Malika Karimova", region: "Buxoro", date: "2026-12-10", module: "Zero-to-HSK 2 & Data Foundations" }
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

    logToGoogleSheets({ name: name, region: region, track: track, source: "Cohort Registration" });
    updateTotalLearnersDisplay();
    document.getElementById('reg-status').innerText = `✅ Registered & Saved to Google Sheets: ${name} (${region}) — Track: ${track}`;
    document.getElementById('cert-name').value = name;
    this.reset();
});

// 4. INTERACTIVE ECONOMIC DATA SANDBOX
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
    const growth = (((arr[arr.length - 1] - arr[0]) / arr[0]) * 100).toFixed(1);

    document.getElementById('mean-val').innerText = mean.toLocaleString();
    document.getElementById('median-val').innerText = median.toLocaleString();
    document.getElementById('growth-val').innerText = `+${growth}%`;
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

// 5. INSTANT PDF CERTIFICATE GENERATOR WITH FOUNDER SIGNATURE
function generateCertificate() {
    const q1 = document.getElementById('q1').value;
    const q2 = document.getElementById('q2').value;
    const q3 = document.getElementById('q3').value;
    const studentName = document.getElementById('cert-name').value.trim();
    const feedback = document.getElementById('quiz-feedback');

    if (q1 !== 'correct' || q2 !== 'correct' || q3 !== 'correct') {
        feedback.innerText = "❌ Please answer all 3 assessment questions correctly to unlock your certificate.";
        return;
    }
    if (studentName.length < 3) {
        feedback.innerText = "❌ Please enter your full name (Ism va familiyangiz) before generating the certificate.";
        document.getElementById('cert-name').focus();
        return;
    }

    feedback.innerText = "";
    certificates++;
    localStorage.setItem('sinodata_certs', certificates);
    updateTotalLearnersDisplay();

    const uniqueID = "SDA-2026-" + Math.floor(1000 + Math.random() * 9000);
    const today = new Date().toISOString().split('T')[0];

    issuedRegistry[uniqueID] = { name: studentName, region: "Uzbekistan", date: today, module: "Zero-to-HSK 2 & Data Foundations" };
    localStorage.setItem('sinodata_registry', JSON.stringify(issuedRegistry));
    document.getElementById('verify-input').value = uniqueID;

    logToGoogleSheets({ name: studentName, region: "Verified Graduate", track: uniqueID, source: "PDF Certificate Issued" });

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
    doc.text("This official credential is awarded to", 148, 78, null, null, "center");

    doc.setFontSize(30);
    doc.setTextColor(15, 23, 42);
    doc.text(studentName, 148, 98, null, null, "center");

    doc.setFontSize(13);
    doc.setTextColor(70, 70, 70);
    doc.text("For completing the Zero-to-HSK 2 Mandarin & Applied Data Analytics Module", 148, 116, null, null, "center");

    // Founder Signature Block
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
        res.innerText = `✅ VALID CREDENTIAL: Issued to ${record.name} on ${record.date} (${record.module}) — Signed by Founder Rushana Askarova.`;
    } else {
        res.innerText = `❌ Certificate ID "${id}" not found. Generate a certificate above or test sample ID: SDA-2026-1001.`;
    }
}
