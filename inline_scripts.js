
        document.addEventListener('DOMContentLoaded', () => {
            // --- DOM ELEMENTS ---
            const body = document.body;
            const paraGrid = document.getElementById('para-grid');
            const audioPlayer = document.getElementById('audio-player');
            const nowPlaying = document.getElementById('now-playing');
            const playPauseBtn = document.getElementById('play-pause-btn');
            const playPauseIcon = playPauseBtn.querySelector('i');
            const stopBtn = document.getElementById('stop-btn');
            const progressContainer = document.getElementById('progress-container');
            const progressBar = document.getElementById('progress-bar');
            const volumeSlider = document.getElementById('volume-slider');
            const themeSwitcher = document.getElementById('theme-switcher');
            const themeIcon = themeSwitcher.querySelector('i');
            const langSwitcher = document.getElementById('lang-switcher');
            let currentActiveButton = null;

            // --- DATA ---
            const paraData = [
                { num: 1, name_en: "Para 1", name_ur: "پارہ ۱", url: "http://bit.ly/2qpLHGY" },
                { num: 2, name_en: "Para 2", name_ur: "پارہ ۲", url: "http://bit.ly/2qnS2Ha" },
                { num: 3, name_en: "Para 3", name_ur: "پارہ ۳", url: "http://bit.ly/2sbSqoq" },
                { num: 4, name_en: "Para 4", name_ur: "پارہ ۴", url: "http://bit.ly/2r6TOeq" },
                { num: 5, name_en: "Para 5", name_ur: "پارہ ۵", url: "http://bit.ly/2qzzsYk" },
                { num: 6, name_en: "Para 6", name_ur: "پارہ ۶", url: "http://bit.ly/2qI4EE2" },
                { num: 7, name_en: "Para 7", name_ur: "پارہ ۷", url: "http://bit.ly/2rW88HS" },
                { num: 8, name_en: "Para 8", name_ur: "پارہ ۸", url: "http://bit.ly/2qK0aO4" },
                { num: 9, name_en: "Para 9", name_ur: "پارہ ۹", url: "http://bit.ly/2rBqzB0" },
                { num: 10, name_en: "Para 10", name_ur: "پارہ ۱۰", url: "http://bit.ly/2s3dkdd" },
                { num: 11, name_en: "Para 11", name_ur: "پارہ ۱۱", url: "http://bit.ly/2so5po5" },
                { num: 12, name_en: "Para 12", name_ur: "پارہ ۱۲", url: "http://bit.ly/2rzgVP9" },
                { num: 13, name_en: "Para 13", name_ur: "پارہ ۱۳", url: "http://bit.ly/2rSIJ1l" },
                { num: 14, name_en: "Para 14", name_ur: "پارہ ۱۴", url: "http://bit.ly/2sk5Lid" },
                { num: 15, name_en: "Para 15", name_ur: "پارہ ۱۵", url: "http://bit.ly/2rKJHw3" },
                { num: 16, name_en: "Para 16", name_ur: "پارہ ۱۶", url: "http://bit.ly/2sMTr7y" },
                { num: 17, name_en: "Para 17", name_ur: "پارہ ۱۷", url: "http://bit.ly/2r9opp2" },
                { num: 18, name_en: "Para 18", name_ur: "پارہ ۱۸", url: "http://bit.ly/2rpK4c8" },
                { num: 19, name_en: "Para 19", name_ur: "پارہ ۱۹", url: "http://bit.ly/2rpq1iW" },
                { num: 20, name_en: "Para 20", name_ur: "پارہ ۲۰", url: "http://bit.ly/2rAX4Mc" },
                { num: 21, name_en: "Para 21", name_ur: "پارہ ۲۱", url: "http://bit.ly/2rBv2Aa" },
                { num: 22, name_en: "Para 22", name_ur: "پارہ ۲۲", url: "http://bit.ly/2sbmkft" },
                { num: 23, name_en: "Para 23", name_ur: "پارہ ۲۳", url: "http://bit.ly/2rtPXpH" },
                { num: 24, name_en: "Para 24", name_ur: "پارہ ۲۴", url: "http://bit.ly/2sfUCOE" },
                { num: 25, name_en: "Para 25", name_ur: "پارہ ۲۵", url: "http://bit.ly/2smfZxF" },
                { num: 26, name_en: "Para 26", name_ur: "پارہ ۲۶", url: "http://bit.ly/2tLUEvC" },
                { num: 27, name_en: "Para 27", name_ur: "پارہ ۲۷", url: "http://bit.ly/2tru5wz" },
                { num: 28, name_en: "Para 28", name_ur: "پارہ ۲۸", url: "http://bit.ly/2rXeW98" },
                { num: 29, name_en: "Para 29", name_ur: "پارہ ۲۹", url: "http://bit.ly/2s5NLEk" },
                { num: 30, name_en: "Para 30", name_ur: "پارہ ۳۰", url: "http://bit.ly/2s1BBB4" }
            ];

            const translations = {
                en: {
                    title: "Quran Recitation",
                    subtitle: "Click on any Para to start the recitation with translation",
                    selectPara: "Please select a Para",
                    nowPlaying: "Now Playing:",
                    recitationComplete: "Recitation Complete",
                    madeBy: "Made with ❤️ by",
                    share: "One share from you can let millions listen to the recitation.",
                    langBtn: "اردو",
                    langTitle: "Translate to Urdu",
                    joinWhatsApp: "Join on WhatsApp"
                },
                ur: {
                    title: "قرآن کی تلاوت",
                    subtitle: "کسی بھی پارے پر کلک کریں تلاوت مع ترجمہ سننے کے لیے",
                    selectPara: "براہ کرم کوئی پارہ منتخب کریں",
                    nowPlaying: "اب چل رہا ہے:",
                    recitationComplete: "تلاوت مکمل ہوگئی",
                    madeBy: "کی طرف سے بنایا گیا ❤️",
                    share: "آپ کے صرف ایک شیئر سے لاکھوں لوگ تلاوت سن سکتے ہیں۔",
                    langBtn: "EN",
                    langTitle: "Translate to English",
                    joinWhatsApp: "واٹس ایپ پر شامل ہوں"
                }
            };
            let currentLanguage = 'en';

            // --- FUNCTIONS ---
            function translateUI(lang) {
                currentLanguage = lang;
                const dir = lang === 'ur' ? 'rtl' : 'ltr';
                body.setAttribute('dir', dir);
                body.setAttribute('lang', lang);
                
                document.querySelectorAll('[data-key]').forEach(elem => {
                    const key = elem.dataset.key;
                    if (translations[lang][key]) {
                        elem.textContent = translations[lang][key];
                    }
                });

                langSwitcher.textContent = translations[lang].langBtn;
                langSwitcher.title = translations[lang].langTitle;
                renderParaButtons();
            }

            function renderParaButtons() {
                paraGrid.innerHTML = '';
                const nameKey = currentLanguage === 'ur' ? 'name_ur' : 'name_en';
                paraData.forEach(para => {
                    const button = document.createElement('button');
                    button.className = 'para-button';
                    button.dataset.url = para.url;
                    button.dataset.name_en = para.name_en;
                    button.dataset.name_ur = para.name_ur;

                    const span = document.createElement('span');
                    span.lang = currentLanguage;
                    span.textContent = para[nameKey];
                    button.appendChild(span);

                    paraGrid.appendChild(button);
                });
            }

            function playPara(button) {
                if (currentActiveButton) {
                    currentActiveButton.classList.remove('active');
                }
                button.classList.add('active');
                currentActiveButton = button;

                audioPlayer.src = button.dataset.url;
                audioPlayer.play();
                updateNowPlaying();
            }

            function updateNowPlaying() {
                if (!currentActiveButton) {
                    nowPlaying.innerHTML = `<span data-key="selectPara">${translations[currentLanguage].selectPara}</span>`;
                    return;
                }
                const paraName = currentActiveButton.dataset[`name_${currentLanguage}`];
                nowPlaying.innerHTML = `<span lang="${currentLanguage}">${translations[currentLanguage].nowPlaying} ${paraName}</span>`;
            }

            function updatePlayPauseIcon() {
                if (audioPlayer.paused) {
                    playPauseIcon.classList.remove('fa-pause');
                    playPauseIcon.classList.add('fa-play');
                } else {
                    playPauseIcon.classList.remove('fa-play');
                    playPauseIcon.classList.add('fa-pause');
                }
            }
            
            function stopPlayback() {
                audioPlayer.pause();
                audioPlayer.currentTime = 0;
                if (currentActiveButton) {
                    currentActiveButton.classList.remove('active');
                    currentActiveButton = null;
                }
                updateNowPlaying();
                updatePlayPauseIcon();
            }

            // --- THEME SWITCHER ---
            function setInitialTheme() {
                const savedTheme = localStorage.getItem('theme') || 'dark'; // Default to dark
                body.classList.toggle('dark-theme', savedTheme === 'dark');
                themeIcon.classList.toggle('fa-sun', savedTheme === 'dark');
                themeIcon.classList.toggle('fa-moon', savedTheme === 'light');
            }

            themeSwitcher.addEventListener('click', () => {
                body.classList.toggle('dark-theme');
                const isDark = body.classList.contains('dark-theme');
                themeIcon.classList.toggle('fa-sun', isDark);
                themeIcon.classList.toggle('fa-moon', !isDark);
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
            });

            // --- EVENT LISTENERS ---
            langSwitcher.addEventListener('click', () => {
                const newLang = currentLanguage === 'en' ? 'ur' : 'en';
                translateUI(newLang);
                updateNowPlaying();
            });

            paraGrid.addEventListener('click', (e) => {
                const button = e.target.closest('.para-button');
                if (button) playPara(button);
            });

            playPauseBtn.addEventListener('click', () => {
                if (!audioPlayer.src) return;
                audioPlayer.paused ? audioPlayer.play() : audioPlayer.pause();
            });

            stopBtn.addEventListener('click', stopPlayback);

            audioPlayer.addEventListener('play', updatePlayPauseIcon);
            audioPlayer.addEventListener('pause', updatePlayPauseIcon);

            audioPlayer.addEventListener('ended', () => {
                nowPlaying.innerHTML = `<span data-key="recitationComplete">${translations[currentLanguage].recitationComplete}</span>`;
                if (currentActiveButton) {
                    currentActiveButton.classList.remove('active');
                    currentActiveButton = null;
                }
                updatePlayPauseIcon();
            });

            audioPlayer.addEventListener('timeupdate', () => {
                if (!audioPlayer.duration) return;
                const { duration, currentTime } = audioPlayer;
                const progressPercent = (currentTime / duration) * 100;
                progressBar.style.width = `${progressPercent}%`;
            });

            progressContainer.addEventListener('click', (e) => {
                if (!audioPlayer.duration) return;
                const width = progressContainer.clientWidth;
                const clickX = e.offsetX;
                audioPlayer.currentTime = (clickX / width) * audioPlayer.duration;
            });

            volumeSlider.addEventListener('input', (e) => {
                audioPlayer.volume = e.target.value;
            });

            // --- INITIALIZATION ---
            setInitialTheme();
            translateUI('en'); // Start with English
        });
    