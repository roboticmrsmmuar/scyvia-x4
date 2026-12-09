(() => {
'use strict';

// ============================================
// SCYVIA X4 V9.9.4
// SMART INSTALLATION SYSTEM
// MRSM MUAR | CITEC 2027
// 7 LANGUAGES
// ============================================

// 1. SPLASH SCREEN

const splash = document.getElementById('pwa-splash');

if (
    splash &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    splash.hidden = false;

    setTimeout(() => {
        splash.hidden = true;
    }, 850);
}

let promptEvent = null;
let offlineReady = false;
let installDialog = null;
let installGuideMode = false;
let installDismissed = false;
let installAccepted = false;
let installTimer = null;

// ============================================
// 2. SEVEN LANGUAGE DATABASE
// ============================================

const translations = {

    // ENGLISH

    en: {
        online: "Online",
        offline: "Offline",
        secure: "Secure context",
        insecure: "HTTPS required for offline support",
        installed: "Installed mode",
        browser: "Browser mode",
        ready: "Offline support ready",
        title: "Install SCYVIA X4",
        subtitle: "SMART AQUACULTURE",
        tagline: "Smarter Monitoring. Healthier Crabs.",
        feature1: "Quick Home Screen Access",
        feature2: "Standalone App Experience",
        feature3: "7 International Languages",
        feature4: "Intelligent Voice Alerts",
        feature5: "Inspection History",
        feature6: "Offline Dashboard Support",
        install: "Install Now",
        later: "Maybe Later",
        guide: "Installation Guide",
        ios1: "Open this website in Safari.",
        ios2: "Tap the Share button.",
        ios3: "Select Add to Home Screen.",
        ios4: "Tap Add to confirm.",
        android1: "Open this website in Chrome.",
        android2: "Tap the three-dot menu.",
        android3: "Select Install app or Add to Home screen.",
        android4: "Confirm installation.",
        desktop: "Use your browser's installation menu or the install icon in the address bar, if available.",
        close: "Close",
        already: "SCYVIA X4 is running in app mode.",
        help: "Installation requires confirmation on your device."
    },

    // BAHASA MELAYU

    ms: {
        online: "Dalam Talian",
        offline: "Luar Talian",
        secure: "Konteks Selamat",
        insecure: "HTTPS diperlukan untuk sokongan luar talian",
        installed: "Mod Aplikasi",
        browser: "Mod Pelayar",
        ready: "Sokongan luar talian sedia",
        title: "Pasang SCYVIA X4",
        subtitle: "AKUAKULTUR PINTAR",
        tagline: "Pemantauan Lebih Pintar. Ketam Lebih Sihat.",
        feature1: "Akses Pantas Skrin Utama",
        feature2: "Pengalaman Aplikasi Kendiri",
        feature3: "7 Bahasa Antarabangsa",
        feature4: "Amaran Suara Pintar",
        feature5: "Sejarah Pemeriksaan",
        feature6: "Sokongan Dashboard Luar Talian",
        install: "Pasang Sekarang",
        later: "Mungkin Nanti",
        guide: "Panduan Pemasangan",
        ios1: "Buka laman ini menggunakan Safari.",
        ios2: "Tekan butang Kongsi.",
        ios3: "Pilih Tambah ke Skrin Utama.",
        ios4: "Tekan Tambah untuk mengesahkan.",
        android1: "Buka laman ini menggunakan Chrome.",
        android2: "Tekan menu tiga titik.",
        android3: "Pilih Pasang aplikasi atau Tambah ke Skrin Utama.",
        android4: "Sahkan pemasangan.",
        desktop: "Gunakan menu pemasangan pelayar atau ikon pemasangan pada bar alamat, jika tersedia.",
        close: "Tutup",
        already: "SCYVIA X4 sedang berjalan dalam mod aplikasi.",
        help: "Pemasangan memerlukan pengesahan pada peranti anda."
    },

    // MANDARIN

    zh: {
        online: "在线",
        offline: "离线",
        secure: "安全上下文",
        insecure: "离线支持需要 HTTPS",
        installed: "已安装模式",
        browser: "浏览器模式",
        ready: "离线支持已就绪",
        title: "安装 SCYVIA X4",
        subtitle: "智能水产养殖",
        tagline: "更智能的监测，更健康的螃蟹。",
        feature1: "主屏幕快速访问",
        feature2: "独立应用体验",
        feature3: "7种国际语言",
        feature4: "智能语音警报",
        feature5: "检查历史",
        feature6: "离线仪表板支持",
        install: "立即安装",
        later: "稍后再说",
        guide: "安装指南",
        ios1: "使用 Safari 打开此网站。",
        ios2: "点击分享按钮。",
        ios3: "选择添加到主屏幕。",
        ios4: "点击添加以确认。",
        android1: "使用 Chrome 打开此网站。",
        android2: "点击三点菜单。",
        android3: "选择安装应用或添加到主屏幕。",
        android4: "确认安装。",
        desktop: "请使用浏览器安装菜单或地址栏中的安装图标（如有）。",
        close: "关闭",
        already: "SCYVIA X4 正在应用模式下运行。",
        help: "安装需要在您的设备上确认。"
    },

    // HINDI

    hi: {
        online: "ऑनलाइन",
        offline: "ऑफ़लाइन",
        secure: "सुरक्षित संदर्भ",
        insecure: "ऑफ़लाइन समर्थन के लिए HTTPS आवश्यक है",
        installed: "इंस्टॉल किया गया मोड",
        browser: "ब्राउज़र मोड",
        ready: "ऑफ़लाइन समर्थन तैयार है",
        title: "SCYVIA X4 इंस्टॉल करें",
        subtitle: "स्मार्ट जलीय कृषि",
        tagline: "स्मार्ट निगरानी, स्वस्थ केकड़े।",
        feature1: "होम स्क्रीन से त्वरित पहुंच",
        feature2: "स्वतंत्र ऐप अनुभव",
        feature3: "7 अंतरराष्ट्रीय भाषाएं",
        feature4: "स्मार्ट वॉयस अलर्ट",
        feature5: "निरीक्षण का इतिहास",
        feature6: "ऑफ़लाइन डैशबोर्ड समर्थन",
        install: "अभी इंस्टॉल करें",
        later: "बाद में",
        guide: "इंस्टॉलेशन गाइड",
        ios1: "Safari में यह वेबसाइट खोलें।",
        ios2: "शेयर बटन दबाएं।",
        ios3: "होम स्क्रीन पर जोड़ें चुनें।",
        ios4: "पुष्टि करने के लिए जोड़ें दबाएं।",
        android1: "Chrome में वेबसाइट खोलें।",
        android2: "तीन बिंदुओं वाला मेनू खोलें।",
        android3: "ऐप इंस्टॉल करें या होम स्क्रीन पर जोड़ें चुनें।",
        android4: "इंस्टॉलेशन की पुष्टि करें।",
        desktop: "यदि उपलब्ध हो तो ब्राउज़र के इंस्टॉलेशन मेनू या एड्रेस बार के इंस्टॉल आइकन का उपयोग करें।",
        close: "बंद करें",
        already: "SCYVIA X4 ऐप मोड में चल रहा है।",
        help: "इंस्टॉलेशन के लिए आपके डिवाइस पर पुष्टि आवश्यक है।"
    },

    // JAPANESE

    ja: {
        online: "オンライン",
        offline: "オフライン",
        secure: "安全なコンテキスト",
        insecure: "オフライン対応にはHTTPSが必要です",
        installed: "インストール済みモード",
        browser: "ブラウザモード",
        ready: "オフライン対応準備完了",
        title: "SCYVIA X4 をインストール",
        subtitle: "スマート養殖",
        tagline: "よりスマートな監視、より健康なカニ。",
        feature1: "ホーム画面からすぐにアクセス",
        feature2: "独立したアプリ体験",
        feature3: "7つの国際言語",
        feature4: "インテリジェント音声警報",
        feature5: "点検履歴",
        feature6: "オフラインダッシュボード対応",
        install: "今すぐインストール",
        later: "後で",
        guide: "インストールガイド",
        ios1: "Safariでこのウェブサイトを開きます。",
        ios2: "共有ボタンをタップします。",
        ios3: "ホーム画面に追加を選択します。",
        ios4: "追加をタップして確認します。",
        android1: "Chromeでこのサイトを開きます。",
        android2: "三点メニューを開きます。",
        android3: "アプリをインストール、またはホーム画面に追加を選択します。",
        android4: "インストールを確認します。",
        desktop: "利用可能な場合は、ブラウザのインストールメニューまたはアドレスバーのアイコンを使用してください。",
        close: "閉じる",
        already: "SCYVIA X4 はアプリモードで実行されています。",
        help: "インストールには端末での確認が必要です。"
    },

    // KOREAN

    ko: {
        online: "온라인",
        offline: "오프라인",
        secure: "보안 컨텍스트",
        insecure: "오프라인 지원에는 HTTPS가 필요합니다",
        installed: "설치된 앱 모드",
        browser: "브라우저 모드",
        ready: "오프라인 지원 준비 완료",
        title: "SCYVIA X4 설치",
        subtitle: "스마트 양식",
        tagline: "더 스마트한 모니터링, 더 건강한 게.",
        feature1: "홈 화면 빠른 접근",
        feature2: "독립형 앱 경험",
        feature3: "7개 국제 언어",
        feature4: "지능형 음성 경보",
        feature5: "점검 기록",
        feature6: "오프라인 대시보드 지원",
        install: "지금 설치",
        later: "나중에",
        guide: "설치 안내",
        ios1: "Safari에서 이 웹사이트를 엽니다.",
        ios2: "공유 버튼을 누릅니다.",
        ios3: "홈 화면에 추가를 선택합니다.",
        ios4: "추가를 눌러 확인합니다.",
        android1: "Chrome에서 웹사이트를 엽니다.",
        android2: "점 세 개 메뉴를 누릅니다.",
        android3: "앱 설치 또는 홈 화면에 추가를 선택합니다.",
        android4: "설치를 확인합니다.",
        desktop: "사용 가능한 경우 브라우저 설치 메뉴 또는 주소 표시줄의 설치 아이콘을 사용하세요.",
        close: "닫기",
        already: "SCYVIA X4가 앱 모드에서 실행 중입니다.",
        help: "설치하려면 기기에서 확인해야 합니다."
    },

    // CANTONESE

    yue: {
        online: "在線",
        offline: "離線",
        secure: "安全環境",
        insecure: "離線支援需要 HTTPS",
        installed: "已安裝應用程式模式",
        browser: "瀏覽器模式",
        ready: "離線支援準備就緒",
        title: "安裝 SCYVIA X4",
        subtitle: "智能水產養殖",
        tagline: "更智能監測，更健康嘅蟹隻。",
        feature1: "主畫面快速存取",
        feature2: "獨立應用程式體驗",
        feature3: "7種國際語言",
        feature4: "智能語音警報",
        feature5: "檢查記錄",
        feature6: "離線控制台支援",
        install: "立即安裝",
        later: "遲啲先",
        guide: "安裝指南",
        ios1: "用 Safari 開啟呢個網站。",
        ios2: "撳分享掣。",
        ios3: "揀加入主畫面。",
        ios4: "撳加入確認。",
        android1: "用 Chrome 開啟網站。",
        android2: "撳三點選單。",
        android3: "揀安裝應用程式或者加入主畫面。",
        android4: "確認安裝。",
        desktop: "如果可用，請使用瀏覽器安裝選單或者網址列嘅安裝圖示。",
        close: "關閉",
        already: "SCYVIA X4 正以應用程式模式運行。",
        help: "安裝需要喺你嘅裝置上確認。"
    }
};

// ============================================
// 3. LANGUAGE DETECTION
// ============================================

function getLanguage() {

    const aliases = {

        'en-gb': 'en',
        'en-us': 'en',
        'ms-my': 'ms',
        'zh-cn': 'zh',
        'hi-in': 'hi',
        'ja-jp': 'ja',
        'ko-kr': 'ko',
        'zh-hk': 'yue',
        'yue-hk': 'yue'

    };

    const settingsOpen =
        document.getElementById(
            'global-settings-dialog'
        )?.open;

    let selected;

    if (
        settingsOpen &&
        typeof settingsDraft !== 'undefined'
    ) {

        selected = settingsDraft.appLanguage;

    } else if (
        typeof scyviaSettings !== 'undefined'
    ) {

        selected = scyviaSettings.appLanguage;

    } else {

        selected = document.documentElement.lang;
    }

    selected = String(
        selected || 'en'
    ).toLowerCase();

    const key = aliases[selected] || selected;

    return Object.prototype.hasOwnProperty.call(
        translations, key
    ) ? key : 'en';
}

function tr(key) {

    return translations[getLanguage()][key]
        || translations.en[key]
        || key;
}

// ============================================
// 4. DEVICE DETECTION
// ============================================

function detectDevice() {

    const ua = navigator.userAgent || '';

    const ios =
        /iPhone|iPad|iPod/i.test(ua) ||
        (
            navigator.platform === 'MacIntel' &&
            navigator.maxTouchPoints > 1
        );

    if (ios) return 'ios';

    if (/Android/i.test(ua)) {
        return 'android';
    }

    return 'desktop';
}

function isInstalled() {

    return matchMedia(
        '(display-mode: standalone)'
    ).matches ||

    navigator.standalone === true;
}

// ============================================
// 5. SESSION MANAGEMENT
// ============================================

try {

    installDismissed =
        sessionStorage.getItem(
            'scyvia-install-dismissed'
        ) === 'yes';

} catch (error) {

    installDismissed = false;
}

function dismissInstallation() {

    installDismissed = true;

    clearTimeout(installTimer);

    try {

        sessionStorage.setItem(
            'scyvia-install-dismissed',
            'yes'
        );

    } catch (error) {
        // Continue without session storage.
    }

    if (installDialog?.open) {

        installDialog.close();
    }
}

// ============================================
// 6. PREMIUM INSTALLATION DESIGN
// ============================================

const style = document.createElement('style');

style.textContent = `

#scyvia-install-dialog {

    position: fixed;
    inset: 0;
    margin: auto;

    width: min(420px, calc(100% - 28px));

    max-height: 88vh;
    max-height: 88dvh;

    overflow-y: auto;

    box-sizing: border-box;

    padding: 24px;

    border: 1px solid #7463aa;
    border-radius: 26px;

    background: #181828;
    color: white;

    box-shadow:
        0 20px 80px rgba(0,0,0,.6);

    font-family: inherit;
}

#scyvia-install-dialog::backdrop {

    background: rgba(5,8,20,.72);

    backdrop-filter: blur(7px);
}

.scyvia-install-header {

    text-align: center;
}

.scyvia-install-icon {

    display: block;

    width: 86px;
    height: 86px;

    border-radius: 24px;

    object-fit: contain;

    margin: 8px auto 14px;
}

.scyvia-install-title {

    font-size: 25px;

    font-weight: 800;

    margin: 8px 0;
}

.scyvia-install-subtitle {

    font-size: 12px;

    letter-spacing: 2px;

    color: #bda2ff;
}

.scyvia-install-tagline {

    color: #bdb9d5;

    font-size: 13px;

    line-height: 1.6;

    margin: 12px 0 22px;
}

.scyvia-install-features {

    background: #242438;

    border-radius: 18px;

    padding: 14px;

    margin: 15px 0;
}

.scyvia-install-feature {

    display: flex;

    align-items: center;

    gap: 12px;

    padding: 10px 2px;

    font-size: 14px;
}

.scyvia-install-feature span {

    font-size: 20px;
}

.scyvia-install-primary {

    width: 100%;

    border: none;

    border-radius: 15px;

    padding: 15px;

    background: linear-gradient(
        110deg,
        #2056ed,
        #6038de,
        #a72bb7
    );

    color: white;

    font-size: 15px;

    font-weight: 700;

    cursor: pointer;
}

.scyvia-install-secondary {

    display: block;

    width: 100%;

    background: #292b42;

    color: #ffffff;

    border: 1.5px solid #8177ae;

    border-radius: 15px;

    padding: 15px;

    margin-top: 8px;

    font-size: 15px;

    font-weight: 700;

    text-align: center;

    cursor: pointer;

    transition: all 0.2s ease;
}

.scyvia-install-secondary:hover {

    background: #3b3658;

    border-color: #bda2ff;

    box-shadow: 0 0 15px rgba(189,162,255,.2);
}

.scyvia-install-secondary:active {

    transform: scale(0.98);
}

    width: 100%;

    background: transparent;

    color: #bdb9d5;

    border: none;

    padding: 14px;

    font-size: 13px;

    cursor: pointer;
}

.scyvia-install-guide {

    background: #29293f;

    padding: 18px;

    border-radius: 16px;

    font-size: 14px;

    line-height: 1.8;

    margin: 16px 0;
}

.scyvia-install-step {

    display: flex;

    align-items: flex-start;

    gap: 12px;

    margin: 16px 0;
}

.scyvia-step-number {

    display: grid;

    place-items: center;

    flex-shrink: 0;

    width: 30px;

    height: 30px;

    background: #514478;

    color: white;

    border-radius: 10px;

    font-weight: 700;
}

.scyvia-install-footer {

    text-align: center;

    color: #9894ad;

    font-size: 10px;

    letter-spacing: 1px;

    margin-top: 10px;
}

.scyvia-install-help {

    text-align: center;

    color: #aaa5c2;

    font-size: 11px;

    line-height: 1.5;

    margin: 12px 0;
}

`;

document.head.appendChild(style);

// ============================================
// 7. INSTALLATION GUIDE
// ============================================

function installationGuide() {

    const device = detectDevice();

    let steps = [];

    if (device === 'ios') {

        steps = [
            tr('ios1'),
            tr('ios2'),
            tr('ios3'),
            tr('ios4')
        ];

    } else if (device === 'android') {

        steps = [
            tr('android1'),
            tr('android2'),
            tr('android3'),
            tr('android4')
        ];

    } else {

        steps = [
            tr('desktop')
        ];
    }

    return `

        <div class="scyvia-install-guide">

            <strong>
                ${tr('guide')}
            </strong>

            ${steps.map((step, index) => `

                <div class="scyvia-install-step">

                    <span class="scyvia-step-number">

                        ${index + 1}

                    </span>

                    <div>${step}</div>

                </div>

            `).join('')}

        </div>

    `;
}

// ============================================
// 8. INSTALLATION POPUP
// ============================================

function renderInstallPopup() {

    if (!installDialog) return;

    const features = [

        ['📱', tr('feature1')],
        ['🖥️', tr('feature2')],
        ['🌐', tr('feature3')],
        ['🔊', tr('feature4')],
        ['🕘', tr('feature5')]

    ];

    if (offlineReady) {

        features.push([
            '📂',
            tr('feature6')
        ]);
    }

    installDialog.innerHTML = `

        <div class="scyvia-install-header">

            <img
                src="./icons/icon-192.png"
                class="scyvia-install-icon"
                alt="SCYVIA X4"
            >

            <div class="scyvia-install-title">

                ${tr('title')}

            </div>

            <div class="scyvia-install-subtitle">

                ${tr('subtitle')}

            </div>

            <div class="scyvia-install-tagline">

                ${tr('tagline')}

            </div>

        </div>

        ${installGuideMode ? `

            ${installationGuide()}

            <button

                type="button"

                id="scyvia-install-later"

                class="scyvia-install-primary"

            >

                ${tr('close')}

            </button>

        ` : `

            <div class="scyvia-install-features">

                ${features.map(([icon, label]) => `

                    <div class="scyvia-install-feature">

                        <span>${icon}</span>

                        ${label}

                    </div>

                `).join('')}

            </div>

            <button

                type="button"

                id="scyvia-install-now"

                class="scyvia-install-primary"

            >

                ↓ ${tr('install')}

            </button>

            <p class="scyvia-install-help">

                ${tr('help')}

            </p>

            <button

                type="button"

                id="scyvia-install-later"

                class="scyvia-install-secondary"

            >

                ${tr('later')}

            </button>

        `}

        <div class="scyvia-install-footer">

            MRSM MUAR · CITEC 2027

        </div>

    `;

    const later =
        installDialog.querySelector(
            '#scyvia-install-later'
        );

    if (later) {

        later.onclick =
            dismissInstallation;
    }

    const now =
        installDialog.querySelector(
            '#scyvia-install-now'
        );

    if (now) {

        now.onclick =
            performInstallation;
    }
}

// ============================================
// 9. SHOW SMART INSTALLATION
// ============================================

function showInstallPopup(manual = false) {

    if (isInstalled() || installAccepted) {

        if (manual) {

            showHelpMessage(
                tr('already')
            );
        }

        return;
    }

    if (!manual && installDismissed) return;

    if (
        !manual &&
        document.querySelector('dialog[open]')
    ) {

        scheduleInstallPopup(2000);

        return;
    }

    if (!installDialog) {

        installDialog =
            document.createElement('dialog');

        installDialog.id =
            'scyvia-install-dialog';

        installDialog.setAttribute(
            'data-no-translate',
            ''
        );

        installDialog.setAttribute(
            'aria-label',
            tr('title')
        );

        document.body.appendChild(
            installDialog
        );

        installDialog.addEventListener(
            'cancel',
            event => {

                event.preventDefault();

                dismissInstallation();
            }
        );
    }

    if (installDialog.open) return;

    installGuideMode = false;

    renderInstallPopup();

    installDialog.showModal();
}

// ============================================
// 10. INSTALL NOW
// ============================================

async function performInstallation() {

    if (isInstalled()) {

        dismissInstallation();

        return;
    }

    if (promptEvent) {

        const event = promptEvent;

        promptEvent = null;

        try {

            await event.prompt();

            const result =
                await event.userChoice;

            if (
                result &&
                result.outcome === 'accepted'
            ) {

                installAccepted = true;
            }

            dismissInstallation();

        } catch (error) {

            installGuideMode = true;

            renderInstallPopup();
        }

    } else {

        // iPhone or browser manual installation.

        installGuideMode = true;

        renderInstallPopup();
    }

    update();
}

// ============================================
// 11. AUTOMATIC POPUP SCHEDULING
// ============================================

function scheduleInstallPopup(delay = 2500) {

    clearTimeout(installTimer);

    if (
        installDismissed ||
        installAccepted ||
        isInstalled()
    ) return;

    installTimer = setTimeout(() => {

        if (
            !document.body ||
            document.hidden
        ) return;

        const device = detectDevice();

        if (
            promptEvent ||
            device === 'ios' ||
            device === 'android'
        ) {

            showInstallPopup();
        }

    }, delay);
}

// ============================================
// 12. BROWSER INSTALLATION EVENTS
// ============================================

window.addEventListener(
    'beforeinstallprompt',
    event => {

        event.preventDefault();

        promptEvent = event;

        update();

        scheduleInstallPopup();
    }
);

window.addEventListener(
    'appinstalled',
    () => {

        promptEvent = null;

        installAccepted = true;

        clearTimeout(installTimer);

        if (installDialog?.open) {

            installDialog.close();
        }

        update();
    }
);

document.addEventListener(
    'visibilitychange',
    () => {

        if (!document.hidden) {

            update();

            scheduleInstallPopup();
        }
    }
);

// ============================================
// 13. UPDATE PWA STATUS
// ============================================

function update() {

    const state =
        document.getElementById('pwa-state');

    if (!state) return;

    const message = [

        navigator.onLine
            ? tr('online')
            : tr('offline'),

        window.isSecureContext
            ? tr('secure')
            : tr('insecure'),

        isInstalled()
            ? tr('installed')
            : tr('browser'),

        offlineReady
            ? tr('ready')
            : ''

    ].filter(Boolean).join(' · ');

    if (state.textContent !== message) {

        state.textContent = message;
    }

    const help =
        document.getElementById('pwa-help');

    if (
        help &&
        !help.hidden &&
        help.dataset.alreadyInstalled === 'yes'
    ) {

        const message = tr('already');

        if (help.textContent !== message) {

            help.textContent = message;
        }
    }
}

function showHelpMessage(message) {

    const help =
        document.getElementById('pwa-help');

    if (!help) return;

    help.textContent = message;

    help.dataset.alreadyInstalled = 'yes';

    help.hidden = false;
}

// ============================================
// 14. SETTINGS INSTALL BUTTON
// ============================================

document.addEventListener(
    'click',
    event => {

        if (
            !(event.target instanceof Element) ||
            !event.target.closest('#pwa-install')
        ) return;

        event.preventDefault();

        event.stopImmediatePropagation();

        showInstallPopup(true);

    },
    true
);

// ============================================
// 15. AUTOMATIC LANGUAGE UPDATE
// ============================================

let previousLanguage = '';

const observer = new MutationObserver(() => {

    update();

    const currentLanguage = getLanguage();

    if (previousLanguage !== currentLanguage) {

        previousLanguage = currentLanguage;

        if (installDialog?.open) {

            installDialog.setAttribute(
                'aria-label',
                tr('title')
            );

            renderInstallPopup();
        }
    }
});

function startObserver() {

    if (!document.body) return;

    previousLanguage = getLanguage();

    observer.observe(
        document.body,
        {
            childList: true,
            subtree: true
        }
    );

    observer.observe(
        document.documentElement,
        {
            attributes: true,
            attributeFilter: ['lang']
        }
    );

    update();
}

// ============================================
// 16. CONNECTION STATUS
// ============================================

window.addEventListener('online', update);

window.addEventListener('offline', update);

// ============================================
// 17. SERVICE WORKER
// ============================================

if (
    'serviceWorker' in navigator &&
    window.isSecureContext
) {

    navigator.serviceWorker

        .register('./sw.js')

        .then(() =>
            navigator.serviceWorker.ready
        )

        .then(() => {

            offlineReady = true;

            update();
        })

        .catch(error => {

            offlineReady = false;

            console.warn(
                'SCYVIA PWA:',
                error
            );

            update();
        });
}

// ============================================
// 18. INITIALIZE SMART INSTALLATION
// ============================================

function initialize() {

    startObserver();

    scheduleInstallPopup();

    console.log(
        'SCYVIA X4 V9.9.4: Seven Language PWA Ready.'
    );

    console.log(
        'SCYVIA X4: Smart Installation System Ready.'
    );

    console.log(
        'Detected device:',
        detectDevice()
    );
}

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initialize,
        { once: true }
    );

} else {

    initialize();
}

})();