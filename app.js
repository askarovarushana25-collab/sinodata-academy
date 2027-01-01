/* SinoData Academy v3.0 — Core Interactive Engine
   Author & Founder: Rushana Askarova (Askarova Rushana Ramshit qizi) */

(function () {
    "use strict";

    var GOOGLE_SCRIPT_URL = ""; // Optional: paste your Google Apps Script Web App URL here

    function loadSavedList(key) {
        try {
            var raw = window.localStorage.getItem(key);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    function saveList(key, list) {
        try {
            window.localStorage.setItem(key, JSON.stringify(list));
        } catch (e) {
            // Ignore storage quota restrictions
        }
    }

    var state = {
        lang: "en",
        videoTrack: "english",
        hskLevel: "1",
        wordsShown: 15,
        passedVideos: loadSavedList("sda_passed_videos"),
        masteredWords: loadSavedList("sda_mastered_words"),
        clearedMocks: loadSavedList("sda_cleared_mocks"),
        activeVideo: null,
        mockInterval: null
    };

    var translations = {
        en: {
            heroTitle: "Master Mandarin (HSK 1–4), English & Applied Data Analytics — 100% Free",
            heroSub: "Interactive video lessons with post-video quizzes, HSK 1–4 audio flashcards, timed mock exams, real Uzbekistan data labs, and verified PDF certificates.",
            dashTitle: "📊 My Learning Readiness Dashboard",
            offlineBtn: "📥 Download Offline Study Pack",
            statVideosLbl: "Videos & Quizzes Passed",
            statWordsLbl: "HSK Words Mastered",
            statMocksLbl: "Timed Mocks Cleared",
            statStreakLbl: "Active Study Streak"
        },
        uz: {
            heroTitle: "Xitoy tili (HSK 1–4), Ingliz tili va Data Analitikani 100% BEPUL o‘rganing",
            heroSub: "Video darslar va testlar, 2 250 ta ovozli HSK kartochkalari, vaqtli mock imtihonlar va rasmiy tasdiqlanadigan PDF sertifikatlar.",
            dashTitle: "📊 Mening o‘quv ko‘rsatkichlarim paneli",
            offlineBtn: "📥 Oflayn qo‘llanmani yuklab olish",
            statVideosLbl: "Topshirilgan video va testlar",
            statWordsLbl: "O‘zlashtirilgan HSK so‘zlar",
            statMocksLbl: "Yakunlangan mock imtihonlar",
            statStreakLbl: "Faol o‘qish davomiyligi"
        },
        ru: {
            heroTitle: "Изучайте китайский (HSK 1–4), английский и Data Analytics — 100% БЕСПЛАТНО",
            heroSub: "Интерактивные видеоуроки с тестами, озвученные карточки HSK 1–4, пробные экзамены на время и верифицируемые PDF-сертификаты.",
            dashTitle: "📊 Панель моей готовности и прогресса",
            offlineBtn: "📥 Скачать офлайн-конспект",
            statVideosLbl: "Пройдено видео и тестов",
            statWordsLbl: "Освоено слов HSK",
            statMocksLbl: "Сдано пробных экзаменов",
            statStreakLbl: "Серия обучения"
        }
    };

    function updateDashboard() {
        var elVideos = document.getElementById("statVideos");
        var elWords = document.getElementById("statWords");
        var elMocks = document.getElementById("statMocks");

        if (elVideos) elVideos.textContent = state.passedVideos.length + " / 130";
        if (elWords) elWords.textContent = state.masteredWords.length + " / 2,250";
        if (elMocks) elMocks.textContent = state.clearedMocks.length + " / 12";
    }

    // 1. Language Switcher
    var langButtons = document.querySelectorAll(".lang-btn");
    langButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            langButtons.forEach(function (b) {
                b.classList.remove("active");
            });
            btn.classList.add("active");
            state.lang = btn.getAttribute("data-lang") || "en";
            var dict = translations[state.lang] || translations.en;
            document.querySelectorAll("[data-i18n]").forEach(function (el) {
                var key = el.getAttribute("data-i18n");
                if (dict[key]) {
                    el.textContent = dict[key];
                }
            });
        });
    });

    // 2. Render Video Studio
    function renderVideos() {
        var grid = document.getElementById("videoGrid");
        if (!grid) return;

        var curriculum = window.VIDEO_CURRICULUM || {};
        var list = curriculum[state.videoTrack] || [];
        grid.innerHTML = "";

        list.forEach(function (item) {
            var isPassed = state.passedVideos.indexOf(item.id) !== -1;
            var card = document.createElement("div");
            card.className = isPassed ? "video-card passed" : "video-card";

            var topRow = document.createElement("div");
            topRow.innerHTML =
                '<div class="pill-row">' +
                '<span class="badge-type">' + item.type + "</span>" +
                '<span class="badge-pass">' + (isPassed ? "✅ Passed" : "📝 Quiz Ready") + "</span>" +
                "</div>" +
                '<h4 style="margin:8px 0 6px;font-size:15px;">' + item.title + "</h4>" +
                '<p class="muted" style="margin-bottom:0;">' + item.subUz + "</p>";

            var watchBtn = document.createElement("button");
            watchBtn.className = "btn-primary";
            watchBtn.type = "button";
            watchBtn.textContent = "▶ Watch & Take Quiz";
            watchBtn.addEventListener("click", function () {
                openVideoModal(item);
            });

            card.appendChild(topRow);
            card.appendChild(watchBtn);
            grid.appendChild(card);
        });
    }

    var videoTabs = document.querySelectorAll("#videoTrackTabs .tab-btn");
    videoTabs.forEach(function (btn) {
        btn.addEventListener("click", function () {
            videoTabs.forEach(function (b) {
                b.classList.remove("active");
            });
            btn.classList.add("active");
            state.videoTrack = btn.getAttribute("data-track") || "english";
            renderVideos();
        });
    });

    // 3. Video & Post-Video Quiz Modal
    function openVideoModal(item) {
        state.activeVideo = item;
        document.getElementById("modalVideoTitle").textContent = item.title;
        var frameWrap = document.querySelector(".video-frame-wrap");
        if (item.youtubeId && item.youtubeId !== "dQw4w9WgXcQ") {
            frameWrap.style.display = "block";
            document.getElementById("modalIframe").src = "https://youtube.com" + item.youtubeId;
        } else {
            frameWrap.style.display = "none";
            document.getElementById("modalIframe").src = "";
        }

        document.getElementById("modalSubUz").textContent = item.subUz;
        document.getElementById("modalSubRu").textContent = item.subRu;

        var fb = document.getElementById("modalQuizFeedback");
        fb.textContent = "";

        var qContainer = document.getElementById("modalQuizContainer");
        qContainer.innerHTML = "";

        (item.quiz || []).forEach(function (qObj, idx) {
            var div = document.createElement("div");
            div.className = "q-item";

            var p = document.createElement("p");
            p.textContent = (idx + 1) + ". " + qObj.q;
            div.appendChild(p);

            qObj.options.forEach(function (opt, oIdx) {
                var label = document.createElement("label");
                var radio = document.createElement("input");
                radio.type = "radio";
                radio.name = "vq_" + idx;
                radio.value = String(oIdx);
                label.appendChild(radio);
                label.appendChild(document.createTextNode(" " + opt));
                div.appendChild(label);
            });

            qContainer.appendChild(div);
        });

        document.getElementById("videoModal").classList.remove("hidden");
    }

    var closeModalBtn = document.getElementById("closeModalBtn");
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", function () {
            document.getElementById("modalIframe").src = "";
            document.getElementById("videoModal").classList.add("hidden");
        });
    }

    var submitVideoQuizBtn = document.getElementById("submitVideoQuizBtn");
    if (submitVideoQuizBtn) {
        submitVideoQuizBtn.addEventListener("click", function () {
            var item = state.activeVideo;
            if (!item || !item.quiz || item.quiz.length === 0) return;

            var correct = 0;
            item.quiz.forEach(function (qObj, idx) {
                var chosen = document.querySelector('input[name="vq_' + idx + '"]:checked');
                if (chosen && Number(chosen.value) === qObj.answer) {
                    correct++;
                }
            });

            var pct = Math.round((correct / item.quiz.length) * 100);
            var fb = document.getElementById("modalQuizFeedback");

            if (pct >= 80) {
                fb.style.color = "#059669";
                fb.textContent = "🎉 Passed (" + correct + "/" + item.quiz.length + " — " + pct + "%)! Lesson badge unlocked.";
                if (state.passedVideos.indexOf(item.id) === -1) {
                    state.passedVideos.push(item.id);
                    saveList("sda_passed_videos", state.passedVideos);
                    updateDashboard();
                    renderVideos();
                }
            } else {
                fb.style.color = "#dc2626";
                fb.textContent = "You scored " + correct + "/" + item.quiz.length + " (" + pct + "%). Review the notes and try again!";
            }
        });
    }

    // 4. Mandarin Speech Pronunciation
    function speakMandarin(text) {
        if (!("speechSynthesis" in window)) return;
        window.speechSynthesis.cancel();
        var utter = new SpeechSynthesisUtterance(text);
        utter.lang = "zh-CN";
        utter.rate = 0.88;
        window.speechSynthesis.speak(utter);
    }

    // 5. HSK 1-4 Dictionary Renderer
    function renderDictionary() {
        var grid = document.getElementById("wordGrid");
        if (!grid) return;

        var dictData = window.HSK_DICTIONARY || {};
        var raw = dictData[state.hskLevel] || [];
        var searchEl = document.getElementById("hskSearchInput");
        var toggleEl = document.getElementById("masteredOnlyToggle");

        var query = searchEl ? searchEl.value.trim().toLowerCase() : "";
        var masteredOnly = toggleEl ? toggleEl.checked : false;

        var filtered = raw.filter(function (w) {
            var key = state.hskLevel + "_" + w.hanzi;
            if (masteredOnly && state.masteredWords.indexOf(key) === -1) return false;
            if (!query) return true;
            return (
                w.hanzi.indexOf(query) !== -1 ||
                w.pinyin.toLowerCase().indexOf(query) !== -1 ||
                w.en.toLowerCase().indexOf(query) !== -1 ||
                w.uz.toLowerCase().indexOf(query) !== -1 ||
                w.ru.toLowerCase().indexOf(query) !== -1
            );
        });

        var slice = filtered.slice(0, state.wordsShown);
        grid.innerHTML = "";

        slice.forEach(function (w) {
            var key = state.hskLevel + "_" + w.hanzi;
            var isStarred = state.masteredWords.indexOf(key) !== -1;

            var card = document.createElement("div");
            card.className = "word-card";

            var top = document.createElement("div");
            top.className = "word-top";

            var hanziSpan = document.createElement("span");
            hanziSpan.className = "hanzi";
            hanziSpan.textContent = w.hanzi;

            var btnGroup = document.createElement("div");

            var speakBtn = document.createElement("button");
            speakBtn.className = "icon-btn";
            speakBtn.type = "button";
            speakBtn.title = "Listen";
            speakBtn.textContent = "🔊";
            speakBtn.addEventListener("click", function () {
                speakMandarin(w.hanzi);
            });

            var starBtn = document.createElement("button");
            starBtn.className = isStarred ? "icon-btn starred" : "icon-btn";
            starBtn.type = "button";
            starBtn.title = "Mark Mastered";
            starBtn.textContent = "⭐";
            starBtn.addEventListener("click", function () {
                var idx = state.masteredWords.indexOf(key);
                if (idx !== -1) {
                    state.masteredWords.splice(idx, 1);
                } else {
                    state.masteredWords.push(key);
                }
                saveList("sda_mastered_words", state.masteredWords);
                updateDashboard();
                renderDictionary();
            });

            btnGroup.appendChild(speakBtn);
            btnGroup.appendChild(starBtn);
            top.appendChild(hanziSpan);
            top.appendChild(btnGroup);

            var pinyinDiv = document.createElement("div");
            pinyinDiv.className = "pinyin";
            pinyinDiv.textContent = w.pinyin;

            var meaningDiv = document.createElement("div");
            meaningDiv.className = "meaning";
            meaningDiv.innerHTML = "🇺🇿 " + w.uz + "<br/>🇬🇧 " + w.en + " • 🇷🇺 " + w.ru;

            card.appendChild(top);
            card.appendChild(pinyinDiv);
            card.appendChild(meaningDiv);
            grid.appendChild(card);
        });

        var infoEl = document.getElementById("wordCountInfo");
        if (infoEl) {
            infoEl.textContent = "Showing " + slice.length + " of " + filtered.length + " matching words";
        }
    }

    var hskTabs = document.querySelectorAll("#hskLevelTabs .tab-btn");
    hskTabs.forEach(function (btn) {
        btn.addEventListener("click", function () {
            hskTabs.forEach(function (b) {
                b.classList.remove("active");
            });
            btn.classList.add("active");
            state.hskLevel = btn.getAttribute("data-level") || "1";
            state.wordsShown = 15;
            renderDictionary();
        });
    });

    var searchInput = document.getElementById("hskSearchInput");
    if (searchInput) {
        searchInput.addEventListener("input", renderDictionary);
    }

    var masteredToggle = document.getElementById("masteredOnlyToggle");
    if (masteredToggle) {
        masteredToggle.addEventListener("change", renderDictionary);
    }

    var loadMoreBtn = document.getElementById("loadMoreWordsBtn");
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener("click", function () {
            state.wordsShown += 30;
            renderDictionary();
        });
    }

    // 6. Timed Mock Exam Engine
    var startMockBtn = document.getElementById("startMockBtn");
    if (startMockBtn) {
        startMockBtn.addEventListener("click", function () {
            var lvl = document.getElementById("mockLevelSelect").value;
            var paper = document.getElementById("mockPaperSelect").value;
            var examKey = lvl + "_" + paper;
            var mocks = window.MOCK_EXAMS || {};
            var exam = mocks[examKey] || mocks[lvl + "_1"];
            if (!exam) return;

            document.getElementById("mockTitleDisplay").textContent = "HSK Level " + lvl + " — Mock Exam #" + paper;
            document.getElementById("mockResultBox").classList.add("hidden");
            document.getElementById("mockExamArena").classList.remove("hidden");

            var qBox = document.getElementById("mockQuestionsContainer");
            qBox.innerHTML = "";

            exam.questions.forEach(function (qObj, idx) {
                var itemDiv = document.createElement("div");
                itemDiv.className = "q-item";

                var p = document.createElement("p");
                p.textContent = qObj.q;
                itemDiv.appendChild(p);

                qObj.options.forEach(function (opt, oIdx) {
                    var label = document.createElement("label");
                    var radio = document.createElement("input");
                    radio.type = "radio";
                    radio.name = "mq_" + idx;
                    radio.value = String(oIdx);
                    label.appendChild(radio);
                    label.appendChild(document.createTextNode(" " + opt));
                    itemDiv.appendChild(label);
                });

                qBox.appendChild(itemDiv);
            });

            if (state.mockInterval) {
                clearInterval(state.mockInterval);
            }

            var seconds = exam.minutes * 60;
            var timerEl = document.getElementById("mockTimer");
            timerEl.textContent = String(exam.minutes).padStart(2, "0") + ":00";

            state.mockInterval = setInterval(function () {
                seconds--;
                var m = String(Math.floor(seconds / 60)).padStart(2, "0");
                var s = String(seconds % 60).padStart(2, "0");
                timerEl.textContent = m + ":" + s;
                if (seconds <= 0) {
                    clearInterval(state.mockInterval);
                    document.getElementById("submitMockBtn").click();
                }
            }, 1000);

            document.getElementById("submitMockBtn").onclick = function () {
                clearInterval(state.mockInterval);
                var score = 0;
                exam.questions.forEach(function (qObj, idx) {
                    var chosen = document.querySelector('input[name="mq_' + idx + '"]:checked');
                    if (chosen && Number(chosen.value) === qObj.answer) {
                        score++;
                    }
                });

                var pct = Math.round((score / exam.questions.length) * 100);
                var resBox = document.getElementById("mockResultBox");
                resBox.classList.remove("hidden");

                if (pct >= 60) {
                    resBox.style.background = "#ecfdf5";
                    resBox.style.color = "#065f46";
                    resBox.textContent = "✅ Mock Exam Cleared! Score: " + score + "/" + exam.questions.length + " (" + pct + "%). Recorded on your dashboard.";
                    if (state.clearedMocks.indexOf(examKey) === -1) {
                        state.clearedMocks.push(examKey);
                        saveList("sda_cleared_mocks", state.clearedMocks);
                        updateDashboard();
                    }
                } else {
                    resBox.style.background = "#fef2f2";
                    resBox.style.color = "#991b1b";
                    resBox.textContent = "Score: " + score + "/" + exam.questions.length + " (" + pct + "%). 60%+ required to pass — review the HSK vocabulary bank and retry!";
                }
            };
        });
    }

    // 7. Render English Sector
    function renderEnglishSector() {
        var grid = document.getElementById("englishRulesGrid");
        if (!grid) return;

        var cards = window.ENGLISH_SECTOR_CARDS || [];
        grid.innerHTML = "";
        cards.forEach(function (c) {
            var box = document.createElement("div");
            box.className = "sub-box";
            box.innerHTML =
                "<h4>" + c.title + "</h4>" +
                '<p style="font-size:13px;margin-bottom:6px;">🇺🇿 ' + c.uz + "</p>" +
                '<p style="font-size:13px;color:#475569;">🇷🇺 ' + c.ru + "</p>";
            grid.appendChild(box);
        });
    }

    // 8. Offline Study Pack Download
    var cheatBtn = document.getElementById("downloadCheatSheetBtn");
    if (cheatBtn) {
        cheatBtn.addEventListener("click", function () {
            var dictData = window.HSK_DICTIONARY || {};
            var words = dictData[state.hskLevel] || [];
            var lines = [
                "SINODATA ACADEMY v3.0 — OFFLINE STUDY & FORMULA CHEAT SHEET",
                "Founded & Engineered by Rushana Askarova (Asoschi: Askarova Rushana Ramshit qizi)",
                "======================================================================",
                "1. HSK LEVEL " + state.hskLevel + " VOCABULARY PACK:"
            ];

            words.forEach(function (w) {
                lines.push(w.hanzi + " (" + w.pinyin + ") — UZ: " + w.uz + " | EN: " + w.en + " | RU: " + w.ru);
            });

            lines.push("");
            lines.push("2. DATA ANALYTICS CORE FORMULAS:");
            lines.push("- Excel: =AVERAGE(range), =MEDIAN(range), =XLOOKUP(lookup, array, return), =SUMIFS(sum_range, criteria_range, criteria)");
            lines.push("- SQL: SELECT category, SUM(price*quantity) AS revenue FROM Sales WHERE status='Доставлен' GROUP BY category;");
            lines.push("- Econometrics: Y = b0 + b1*X + u (Evaluate R-squared and p-value < 0.05)");

            var blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
            var url = URL.createObjectURL(blob);
            var a = document.createElement("a");
            a.href = url;
            a.download = "SinoData_Academy_HSK" + state.hskLevel + "_Offline_Pack.txt";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }

    // 9. Cohort Registration
    var regForm = document.getElementById("registerForm");
    if (regForm) {
        regForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var fullName = document.getElementById("regName").value.trim();
            var region = document.getElementById("regRegion").value;
            var track = document.getElementById("regTrack").value;
            var statusEl = document.getElementById("regStatus");

            document.getElementById("certFullName").value = fullName;
            statusEl.textContent = "⏳ Registering learner...";

            if (GOOGLE_SCRIPT_URL) {
                fetch(GOOGLE_SCRIPT_URL, {
                    method: "POST",
                    mode: "no-cors",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        fullName: fullName,
                        region: region,
                        track: track,
                        source: "SinoData v3.0"
                    })
                }).catch(function () {});
            }

            statusEl.textContent = "✅ Welcome, " + fullName + " (" + region + ")! You are registered in the " + track + " cohort.";
        });
    }

    // 10. Verified PDF Certificate Generator (Zero External Dependencies)
    var issueCertBtn = document.getElementById("issueCertBtn");
    if (issueCertBtn) {
        issueCertBtn.addEventListener("click", function () {
            var name = document.getElementById("certFullName").value.trim();
            var track = document.getElementById("certTrackSelect").value;
            var certStatus = document.getElementById("certStatus");

            if (!name) {
                certStatus.style.color = "#dc2626";
                certStatus.textContent = "Please enter your Full Name above before generating your certificate.";
                return;
            }

            var certId = "SDA-2027-" + Math.floor(100000 + Math.random() * 900000);
            var issueDate = new Date().toLocaleDateString();

            var certWindow = window.open("", "_blank", "width=1050,height=740");
            if (!certWindow) {
                certStatus.style.color = "#dc2626";
                certStatus.textContent = "Please allow pop-ups in your browser to view & save your PDF certificate.";
                return;
            }

            certWindow.document.write(
                "<!DOCTYPE html><html><head><title>" + name + " - SinoData Certificate</title>" +
                "<style>" +
                "@page { size: landscape; margin: 12mm; }" +
                "body { font-family: Georgia, serif; background: #f8fafc; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }" +
                ".cert { width: 920px; background: #fff; border: 10px double #1d4ed8; padding: 48px 56px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.08); }" +
                ".org { font-family: sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 2px; color: #1d4ed8; margin-bottom: 12px; }" +
                "h1 { font-size: 38px; color: #0f172a; margin: 10px 0 18px; letter-spacing: 1px; }" +
                ".sub { font-size: 16px; color: #475569; margin: 8px 0; }" +
                ".name { font-size: 36px; font-weight: 800; color: #1d4ed8; border-bottom: 2px solid #cbd5e1; display: inline-block; padding: 6px 32px; margin: 14px 0 18px; }" +
                ".track { font-family: sans-serif; font-size: 20px; font-weight: 700; color: #0f172a; margin: 10px 0 28px; }" +
                ".meta { font-family: sans-serif; font-size: 13px; color: #475569; display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 18px; margin-top: 24px; }" +
                "@media print { body { background: #fff; } .cert { box-shadow: none; width: 100%; } }" +
                "</style></head><body>" +
                '<div class="cert">' +
                '<svg viewBox="0 0 512 512" width="84" height="84" style="margin-bottom:8px;">' +
                '<circle cx="256" cy="256" r="246" fill="#091124" stroke="#f59e0b" stroke-width="12"/>' +
                '<circle cx="256" cy="256" r="226" fill="none" stroke="#fbbf24" stroke-opacity="0.6" stroke-width="3"/>' +
                '<polygon points="256,36 476,256 256,476 36,256" fill="none" stroke="#fbbf24" stroke-opacity="0.25" stroke-width="2.5"/>' +
                '<rect x="86" y="86" width="340" height="340" fill="none" stroke="#38bdf8" stroke-opacity="0.2" stroke-width="2.5"/>' +
                '<rect x="154" y="222" width="36" height="82" rx="8" fill="#38bdf8"/>' +
                '<rect x="206" y="182" width="36" height="122" rx="8" fill="#10b981"/>' +
                '<rect x="258" y="144" width="36" height="160" rx="8" fill="#60a5fa"/>' +
                '<rect x="310" y="108" width="36" height="196" rx="8" fill="#fbbf24"/>' +
                '<path d="M 118 286 Q 256 172 394 256" fill="none" stroke="#fbbf24" stroke-width="12" stroke-linecap="round"/>' +
                '<circle cx="394" cy="256" r="9" fill="#fde68a"/>' +
                '<polygon points="150,132 155,147 171,147 158,156 163,171 150,162 137,171 142,156 129,147 145,147" fill="#fde68a"/>' +
                '<text x="256" y="364" text-anchor="middle" font-family="Arial,sans-serif" font-size="38" font-weight="800" letter-spacing="3" fill="#ffffff">SINODATA</text>' +
                '<text x="256" y="398" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="6" fill="#fbbf24">ACADEMY</text>' +
                '</svg>' +

                '<div class="org">🇺🇿 SINODATA ACADEMY • REPUBLIC OF UZBEKISTAN</div>' +
                "<h1>CERTIFICATE OF ACHIEVEMENT</h1>" +
                '<div class="sub">This officially certifies that</div>' +
                '<div class="name">' + name.toUpperCase() + "</div>" +
                '<div class="sub">has successfully completed coursework &amp; mastery assessments in</div>' +
                '<div class="track">' + track + "</div>" +
                '<div class="meta" style="width:100%;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;">' +
                '<span style="text-align:left;"><strong>Certificate ID:</strong> ' + certId + "</span>" +
                '<span style="text-align:center;"><strong>Issued:</strong> ' + issueDate + "</span>" +
                '<span style="text-align:right;">' +
                '<canvas id="sigCanvas" style="height:82px;display:block;margin:0 0 2px auto;"></canvas>' +
                "<strong>Founder &amp; Author:</strong> Rushana Askarova" +
                "</span>" +
                "</div></div>" +
                "<script>" +
                "window.onload = function() {" +
                "var img = new Image();" +
                "img.crossOrigin = 'anonymous';" +
                "img.onload = function() {" +
                "var c = document.getElementById('sigCanvas');" +
                "c.width = img.width; c.height = img.height;" +
                "var ctx = c.getContext('2d');" +
                "ctx.drawImage(img, 0, 0);" +
                "var d = ctx.getImageData(0, 0, c.width, c.height);" +
                "var p = d.data;" +
                "for (var y = 0; y < c.height; y++) {" +
                "for (var x = 0; x < c.width; x++) {" +
                "var i = (y * c.width + x) * 4;" +
                "var lum = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];" +
                "var isEdge = x < c.width * 0.08 || x > c.width * 0.92 || y < c.height * 0.08 || y > c.height * 0.92;" +
                "if (lum > 95 || isEdge) { p[i + 3] = 0; }" +
                "else { p[i] = 30; p[i + 1] = 58; p[i + 2] = 138; p[i + 3] = 255; }" +
                "}" +
                "}" +
                "ctx.putImageData(d, 0, 0);" +
                "setTimeout(function() { window.print(); }, 250);" +
                "};" +
                "img.onerror = function() { window.print(); };" +
                "img.src = 'signature.png';" +
                "};" +
                "<\/script>" +
                "</body></html>"


            );
            certWindow.document.close();

            certStatus.style.color = "#059669";
            certStatus.textContent = "🎓 Certificate " + certId + " opened! Choose 'Save as PDF' in the print window.";
        });
    }
    // 11. Mandatory Registration Gate & Merit-Based Certificate Lock
    var gateModal = document.getElementById("authGateModal");
    var gateForm = document.getElementById("gateRegisterForm");
    var savedUser = null;
    try {
        savedUser = JSON.parse(window.localStorage.getItem("sda_registered_user") || "null");
    } catch (e) {
        savedUser = null;
    }

    function applyUserLockState(user) {
        if (user && user.fullName) {
            if (gateModal) gateModal.classList.add("hidden");
            var certNameEl = document.getElementById("certFullName");
            if (certNameEl) {
                certNameEl.value = user.fullName;
                certNameEl.readOnly = true;
            }
        } else if (gateModal) {
            gateModal.classList.remove("hidden");
        }
    }

    if (gateForm) {
        gateForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var fullName = document.getElementById("gateName").value.trim();
            var region = document.getElementById("gateRegion").value;
            var track = document.getElementById("gateTrack").value;
            if (!fullName || !region) return;

            var userObj = { fullName: fullName, region: region, track: track, date: new Date().toISOString() };
            try {
                window.localStorage.setItem("sda_registered_user", JSON.stringify(userObj));
            } catch (err) {}

            if (GOOGLE_SCRIPT_URL) {
                fetch(GOOGLE_SCRIPT_URL, {
                    method: "POST",
                    mode: "no-cors",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(userObj)
                }).catch(function () {});
            }

            applyUserLockState(userObj);
        });
    }

    // Require passing >= 1 Timed Mock Exam OR >= 3 Video Quizzes to issue certificate
    var origCertBtn = document.getElementById("issueCertBtn");
    if (origCertBtn) {
        origCertBtn.addEventListener("click", function (e) {
            var qualified = state.clearedMocks.length >= 1 || state.passedVideos.length >= 3;
            if (!qualified) {
                e.stopImmediatePropagation();
                var certStatus = document.getElementById("certStatus");
                certStatus.style.color = "#dc2626";
                certStatus.textContent = "🔒 Locked: Pass at least 1 Timed Mock Exam (60%+) or 3 Video Mastery Quizzes first to unlock your verified certificate!";
            }
        }, true);
    }

    applyUserLockState(savedUser);


})();
