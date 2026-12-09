// SCYVIA X4 - Global Settings
// 7 Languages - 7 Voice Profiles

const SCYVIA_DEFAULT_SETTINGS = {
    appLanguage: 'en',
    voiceLanguage: 'en',
    syncLanguage: true,
    voiceName: '',
    voiceSpeed: 0.8,
    voiceVolume: 100,
    soundAlert: false,
    voiceAlert: false,
    warningAnimation: true,
    displayMode: 'auto',
    themePreset: 'brilliant-spectrum',
    farmName: '',
    ownerName: ''
};

const SCYVIA_VOICE_NAMES = {
    en: 'English Voice',
    ms: 'Malay Voice',
    zh: 'Mandarin Voice',
    hi: 'Hindi Voice',
    ja: 'Japanese Voice',
    ko: 'Korean Voice',
    yue: 'Cantonese Voice'
};

// ============================================
// 1. LANGUAGE RECOVERY
// ============================================

function normalizeScyviaLanguage(value) {
    const aliases = {
        'en-GB': 'en',
        'en-US': 'en',
        'ms-MY': 'ms',
        'zh-CN': 'zh',
        'hi-IN': 'hi',
        'ja-JP': 'ja',
        'ko-KR': 'ko',
        'zh-HK': 'yue',
        'yue-HK': 'yue'
    };

    const key = Object.hasOwn(aliases, value)
        ? aliases[value]
        : value;

    return Object.hasOwn(SCYVIA_LANGUAGES, key)
        ? key
        : 'en';
}

function normalizeScyviaSettings(value) {
    const s = {
        ...SCYVIA_DEFAULT_SETTINGS,
        ...value
    };

    s.appLanguage =
        normalizeScyviaLanguage(s.appLanguage);

    s.voiceLanguage =
        normalizeScyviaLanguage(s.voiceLanguage);

    if (s.syncLanguage) {
        s.voiceLanguage = s.appLanguage;
    }

    return s;
}

// ============================================
// 2. LOAD AND SAVE SETTINGS
// ============================================

function loadScyviaSettings() {
    try {
        return normalizeScyviaSettings(
            JSON.parse(
                localStorage.getItem(
                    'scyviaGlobalSettings'
                ) || '{}'
            )
        );
    } catch (error) {
        return {
            ...SCYVIA_DEFAULT_SETTINGS
        };
    }
}

let scyviaSettings = loadScyviaSettings();

let settingsDraft = {
    ...scyviaSettings
};

function saveScyviaSettings() {
    try {
        localStorage.setItem(
            'scyviaGlobalSettings',
            JSON.stringify(scyviaSettings)
        );

        return true;

    } catch (error) {
        console.warn(
            'Settings storage unavailable.',
            error
        );

        return false;
    }
}

// ============================================
// 3. TRANSLATION HELPERS
// ============================================

function settingsText(key) {
    return scyviaTranslate(
        key,
        settingsDraft.appLanguage
    );
}

function currentAppText(key) {
    return scyviaTranslate(
        key,
        scyviaSettings.appLanguage
    );
}

function settingsEscape(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getLanguageOptions(selected) {
    const active =
        normalizeScyviaLanguage(selected);

    return Object.entries(
        SCYVIA_LANGUAGES
    ).map(([key, l]) => `

        <option
            value="${key}"
            ${active === key ? 'selected' : ''}
        >
            ${l.flag} ${settingsEscape(l.name)}
        </option>

    `).join('');
}

// ============================================
// 4. ONE LANGUAGE - ONE VOICE
// ============================================

function getAvailableScyviaVoices(language) {

    if (!('speechSynthesis' in window)) {
        return [];
    }

    const key =
        normalizeScyviaLanguage(language);

    const locale = key === 'ms'
        ? 'id-ID'
        : SCYVIA_LANGUAGES[key].locale;

    const voices =
        window.speechSynthesis.getVoices()
        .filter(v =>
            v.lang.toLowerCase() ===
            locale.toLowerCase()
        );

    const selected =
        voices.find(v => /Google/i.test(v.name))
        || voices[0];

    return selected ? [selected] : [];
}

function getBestScyviaVoice(
    language,
    preferredName
) {
    return getAvailableScyviaVoices(language)[0]
        || null;
}

function stopScyviaVoice() {

    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
}

// ============================================
// 5. MULTILINGUAL VOICE ALERT
// ============================================

function speakGlobalScyviaNative(
    type,
    containerID,
    preferences = scyviaSettings
) {

    const language =
        normalizeScyviaLanguage(
            preferences.voiceLanguage
        );

    const voice =
        getBestScyviaVoice(language);

    if (!voice) return false;

    const speech =
        new SpeechSynthesisUtterance(
            scyviaVoiceMessage(
                type,
                containerID,
                language
            )
        );

    speech.voice = voice;
    speech.lang = voice.lang;

    speech.rate =
        Number(preferences.voiceSpeed);

    speech.pitch = 1;

    speech.volume =
        Number(preferences.voiceVolume) / 100;

    speech.onerror = e =>
        console.warn(
            'Voice playback failed:',
            e.error
        );

    stopScyviaVoice();

    window.speechSynthesis.speak(speech);

    return true;
}

function speakGlobalScyvia(
    type,
    id,
    prefs = scyviaSettings
) {
    return speakGlobalScyviaNative(
        type,
        id,
        prefs
    );
}

// ============================================
// 6. OPEN SETTINGS WINDOW
// ============================================

function openGlobalSettings() {

    settingsDraft =
        normalizeScyviaSettings(scyviaSettings);

    let dialog =
        document.getElementById(
            'global-settings-dialog'
        );

    if (!dialog) {

        dialog =
            document.createElement('dialog');

        dialog.id =
            'global-settings-dialog';

        document.body.appendChild(dialog);
    }

    renderGlobalSettings();

    if (!dialog.open) {
        dialog.showModal();
    }
}

function settingsToggle(key, label) {

    return `

        <label class="global-setting-row">

            <span>${settingsText(label)}</span>

            <input
                type="checkbox"
                class="global-switch"
                data-setting="${key}"
                ${settingsDraft[key] ? 'checked' : ''}
            >

        </label>

    `;
}

// ============================================
// 7. FIVE PREMIUM THEMES
// ============================================

const SCYVIA_THEMES = [

    {
        id: 'brilliant-spectrum',
        name: 'Brilliant Spectrum',
        colors: [
            '#141422',
            '#242438',
            '#2056ed',
            '#6038de',
            '#a72bb7',
            '#bda2ff'
        ]
    },

    {
        id: 'dark-tropic-glow',
        name: 'Dark Tropic Glow',
        colors: [
            '#0b1c25',
            '#17333d',
            '#087f83',
            '#1260a8',
            '#5444b5',
            '#68e5dd'
        ]
    },

    {
        id: 'emerald-social',
        name: 'Emerald Social',
        colors: [
            '#10241f',
            '#203c32',
            '#087950',
            '#14946f',
            '#278b99',
            '#a6f18c'
        ]
    },

    {
        id: 'aurora-candy',
        name: 'Aurora Candy',
        colors: [
            '#20162f',
            '#352747',
            '#6136c9',
            '#ac3d9d',
            '#d65f84',
            '#f4b9fa'
        ]
    },

    {
        id: 'sunset-coral-luxe',
        name: 'Sunset Coral Luxe',
        colors: [
            '#25191f',
            '#402b37',
            '#a83d60',
            '#d05b46',
            '#b85586',
            '#ffd19b'
        ]
    }

];

function scyviaTheme(id) {
    return SCYVIA_THEMES.find(
        t => t.id === id
    ) || SCYVIA_THEMES[0];
}

function applyScyviaTheme(id) {

    const t = scyviaTheme(id);

    document.documentElement.dataset.theme =
        t.id;

    document.querySelector(
        'meta[name="theme-color"]'
    )?.setAttribute(
        'content',
        t.colors[0]
    );
}

function themeChooser() {

    const labels = {
        en: [
            'App theme',
            'Choose a theme · Save to keep'
        ],
        ms: [
            'Tema aplikasi',
            'Pilih tema · Simpan untuk kekalkan'
        ],
        zh: [
            '应用主题',
            '选择主题 · 保存'
        ],
        hi: [
            'ऐप थीम',
            'थीम चुनें · सहेजें'
        ],
        ja: [
            'アプリテーマ',
            'テーマを選択 · 保存'
        ],
        ko: [
            '앱 테마',
            '테마 선택 · 저장'
        ],
        yue: [
            '應用程式主題',
            '揀選主題 · 儲存'
        ]
    };

    const l =
        labels[settingsDraft.appLanguage]
        || labels.en;

    return `

        <div class="theme-chooser">

            <strong>${l[0]}</strong>

            <p>${l[1]}</p>

            <div
                class="theme-options"
                role="group"
                aria-label="${l[0]}"
            >

                ${SCYVIA_THEMES.map(t => `

                    <button
                        type="button"
                        class="theme-choice"
                        data-theme-choice="${t.id}"
                        aria-pressed="${scyviaTheme(settingsDraft.themePreset).id === t.id}"
                        style="
                            --preview-bg:${t.colors[0]};
                            --preview-panel:${t.colors[1]};
                            --preview-gradient:linear-gradient(
                                120deg,
                                ${t.colors.slice(2,5).join(',')}
                            )
                        "
                    >

                        <span class="theme-mini">
                            <i></i><i></i><i></i>
                        </span>

                        <span class="theme-choice-name">
                            ${t.name}
                        </span>

                        <span class="theme-swatches">

                            ${t.colors.map(c => `
                                <i style="background:${c}"></i>
                            `).join('')}

                        </span>

                    </button>

                `).join('')}

            </div>

        </div>

    `;
}

// ============================================
// 8. GLOBAL SETTINGS CONTROL CENTER
// ============================================

function renderGlobalSettings() {

    const dialog =
        document.getElementById(
            'global-settings-dialog'
        );

    if (!dialog) return;

    settingsDraft =
        normalizeScyviaSettings(settingsDraft);

    const t = settingsText;

    const pwaLabels = {
        en: [
            'App & Installation',
            'Install app'
        ],
        ms: [
            'Aplikasi & Pemasangan',
            'Pasang aplikasi'
        ],
        zh: [
            '应用与安装',
            '安装应用'
        ],
        hi: [
            'ऐप और स्थापना',
            'ऐप इंस्टॉल करें'
        ],
        ja: [
            'アプリとインストール',
            'アプリをインストール'
        ],
        ko: [
            '앱 및 설치',
            '앱 설치'
        ],
        yue: [
            '應用程式同安裝',
            '安裝應用程式'
        ]
    }[settingsDraft.appLanguage];

    dialog.innerHTML = `

        <header class="global-settings-header">

            <div class="settings-brand-icon">
                ⚙
            </div>

            <div>

                <h2>${t('settings')}</h2>

                <p>
                    SCYVIA X4 V9.9.4
                    · Global Control Center
                </p>

            </div>

            <button id="close-global-settings">
                ✕
            </button>

        </header>

        <div class="global-settings-grid">

            <!-- LANGUAGE AND REGION -->

            <section class="global-settings-card">

                <h3>🌐 ${t('languageRegion')}</h3>

                <label>${t('appLanguage')}</label>

                <select id="global-app-language">

                    ${getLanguageOptions(
                        settingsDraft.appLanguage
                    )}

                </select>

                ${settingsToggle(
                    'syncLanguage',
                    'syncLanguage'
                )}

                <label>${t('voiceLanguage')}</label>

                <select
                    id="global-voice-language"
                    ${settingsDraft.syncLanguage
                        ? 'disabled' : ''}
                >

                    ${getLanguageOptions(
                        settingsDraft.voiceLanguage
                    )}

                </select>

                <div class="settings-language-preview">

                    <span>🌐</span>

                    <strong>

                        ${settingsEscape(
                            SCYVIA_LANGUAGES[
                                settingsDraft.appLanguage
                            ].name
                        )}

                    </strong>

                    <p>
                        ${t('overview')}
                        ·
                        ${t('health')}
                        ·
                        ${t('feeding')}
                    </p>

                </div>

            </section>

            <!-- VOICE AND AUDIO -->

            <section class="global-settings-card">

                <h3>🔊 ${t('voiceAudio')}</h3>

                <label>${t('selectVoice')}</label>

                <select id="global-voice-name">
                </select>

                <p
                    id="voice-availability"
                    class="settings-voice-status"
                ></p>

                <div class="setting-range-header">

                    <label>${t('voiceSpeed')}</label>

                    <strong id="global-speed-value">
                        ${settingsDraft.voiceSpeed}x
                    </strong>

                </div>

                <input
                    type="range"
                    id="global-voice-speed"
                    min="0.6"
                    max="1.2"
                    step="0.1"
                    value="${settingsDraft.voiceSpeed}"
                >

                <div class="setting-range-header">

                    <label>${t('voiceVolume')}</label>

                    <strong id="global-volume-value">
                        ${settingsDraft.voiceVolume}%
                    </strong>

                </div>

                <input
                    type="range"
                    id="global-voice-volume"
                    min="0"
                    max="100"
                    step="5"
                    value="${settingsDraft.voiceVolume}"
                >

                <button
                    id="global-test-voice"
                    class="settings-primary-btn"
                >
                    ▶ ${t('testVoice')}
                </button>

                <div class="settings-test-grid">

                    <button
                        class="settings-test-yellow"
                        data-test-alert="attention"
                    >
                        ${t('attention')}
                    </button>

                    <button
                        class="settings-test-red"
                        data-test-alert="danger"
                    >
                        ${t('highRisk')}
                    </button>

                    <button
                        class="settings-test-molting"
                        data-test-alert="molting"
                    >
                        ${t('molting')}
                    </button>

                </div>

            </section>

            <!-- NOTIFICATIONS -->

            <section class="global-settings-card">

                <h3>🔔 ${t('notifications')}</h3>

                ${settingsToggle(
                    'soundAlert',
                    'soundAlert'
                )}

                ${settingsToggle(
                    'voiceAlert',
                    'voiceAlert'
                )}

                ${settingsToggle(
                    'warningAnimation',
                    'warningAnimation'
                )}

                <div class="settings-info">

                    ${t('highRisk')}
                    &amp;
                    ${t('molting')}
                    —
                    ${t('automaticPopup')}

                </div>

            </section>

            <!-- DISPLAY AND APPEARANCE -->

            <section class="global-settings-card">

                <h3>🖥️ ${t('displayAppearance')}</h3>

                <label>${t('displayMode')}</label>

                <select id="global-display-mode">

                    ${[
                        ['auto', 'automatic'],
                        ['desktop', 'desktop'],
                        ['mobile', 'mobile'],
                        ['robot', 'robot']
                    ].map(([v, k]) => `

                        <option
                            value="${v}"
                            ${settingsDraft.displayMode === v
                                ? 'selected' : ''}
                        >
                            ${t(k)}
                        </option>

                    `).join('')}

                </select>

                ${themeChooser()}

            </section>

            <!-- PWA INSTALLATION -->

            <section
                class="global-settings-card"
                id="pwa-tools"
                data-no-translate
            >

                <h3>📲 ${pwaLabels[0]}</h3>

                <p
                    id="pwa-state"
                    role="status"
                ></p>

                <button
                    type="button"
                    id="pwa-install"
                    class="settings-primary-btn"
                >
                    ${pwaLabels[1]}
                </button>

                <p id="pwa-help" hidden></p>

            </section>

            <!-- FARM PROFILE -->

            <section class="global-settings-card">

                <h3>🦀 ${t('farmSettings')}</h3>

                <label>${t('farmName')}</label>

                <input
                    type="text"
                    id="global-farm-name"
                    maxlength="100"
                    value="${settingsEscape(
                        settingsDraft.farmName
                    )}"
                >

                <label>${t('ownerName')}</label>

                <input
                    type="text"
                    id="global-owner-name"
                    maxlength="100"
                    value="${settingsEscape(
                        settingsDraft.ownerName
                    )}"
                >

            </section>

            <!-- DATA AND SYSTEM -->

            <section class="global-settings-card">

                <h3>💾 ${t('dataSystem')}</h3>

                <div class="global-system-row">
                    <span>Version</span>
                    <strong>9.9.4</strong>
                </div>

                <div class="global-system-row">
                    <span>Operating Mode</span>
                    <strong>${t('simulation')}</strong>
                </div>

                <div class="global-system-row">
                    <span>Gemini AI</span>
                    <strong>${t('notConnected')}</strong>
                </div>

                <div class="global-system-row">
                    <span>Cloud Database</span>
                    <strong>${t('notConnected')}</strong>
                </div>

                <div class="global-system-row">

                    <span>Supported Languages</span>

                    <strong>

                        ${Object.keys(
                            SCYVIA_LANGUAGES
                        ).length}

                    </strong>

                </div>

            </section>

        </div>

        <footer class="global-settings-footer">

            <p
                id="global-settings-status"
                role="status"
            ></p>

            <button
                id="restore-global-settings"
                class="settings-secondary-btn"
            >
                ↻ ${t('restoreDefault')}
            </button>

            <button
                id="save-global-settings"
                class="settings-primary-btn"
            >
                ✓ ${t('saveSettings')}
            </button>

        </footer>

    `;

    setupGlobalSettingsEvents();

    updateGlobalVoiceOptions();
}

// ============================================
// 9. AUTOMATIC SINGLE VOICE SELECTION
// ============================================

function updateGlobalVoiceOptionsNative() {

    const selector =
        document.getElementById(
            'global-voice-name'
        );

    const status =
        document.getElementById(
            'voice-availability'
        );

    if (!selector || !status) return;

    const language =
        normalizeScyviaLanguage(
            settingsDraft.voiceLanguage
        );

    const voice =
        getBestScyviaVoice(language);

    const option =
        document.createElement('option');

    option.textContent =
        SCYVIA_VOICE_NAMES[language];

    option.value =
        voice ? voice.voiceURI : '';

    selector.replaceChildren(option);

    selector.disabled = !voice;

    settingsDraft.voiceName = option.value;

    status.textContent = voice

        ? '1 compatible voice(s) available.'

        : 'No matching voice installed on this device.';
}

function updateGlobalVoiceOptions() {
    updateGlobalVoiceOptionsNative();
}

// ============================================
// 10. SETTINGS BUTTON EVENTS
// ============================================

function setupGlobalSettingsEvents() {

    const find = id =>
        document.getElementById(id);

    const dialog =
        find('global-settings-dialog');

    find('close-global-settings').onclick =
        () => dialog.close();

    // Application language

    find('global-app-language').onchange = e => {

        settingsDraft.appLanguage =
            normalizeScyviaLanguage(
                e.target.value
            );

        if (settingsDraft.syncLanguage) {

            settingsDraft.voiceLanguage =
                settingsDraft.appLanguage;

            settingsDraft.voiceName = '';
        }

        renderGlobalSettings();
    };

    // Voice language

    find('global-voice-language').onchange = e => {

        settingsDraft.voiceLanguage =
            normalizeScyviaLanguage(
                e.target.value
            );

        settingsDraft.voiceName = '';

        updateGlobalVoiceOptions();
    };

    find('global-voice-name').onchange = e =>
        settingsDraft.voiceName = e.target.value;

    // Voice speed

    find('global-voice-speed').oninput = e => {

        settingsDraft.voiceSpeed =
            Number(e.target.value);

        find('global-speed-value').textContent =
            settingsDraft.voiceSpeed + 'x';
    };

    // Voice volume

    find('global-voice-volume').oninput = e => {

        settingsDraft.voiceVolume =
            Number(e.target.value);

        find('global-volume-value').textContent =
            settingsDraft.voiceVolume + '%';
    };

    // Toggle switches

    dialog.querySelectorAll(
        '[data-setting]'
    ).forEach(input => {

        input.onchange = e => {

            const key =
                e.target.dataset.setting;

            settingsDraft[key] =
                e.target.checked;

            if (key === 'syncLanguage') {

                renderGlobalSettings();
            }
        };
    });

    // Premium theme selection

    dialog.querySelectorAll(
        '[data-theme-choice]'
    ).forEach(button => {

        button.onclick = () => {

            settingsDraft.themePreset =
                button.dataset.themeChoice;

            applyScyviaTheme(
                settingsDraft.themePreset
            );

            dialog.querySelectorAll(
                '[data-theme-choice]'
            ).forEach(b =>

                b.setAttribute(
                    'aria-pressed',
                    String(b === button)
                )
            );
        };
    });

    dialog.onclose = () =>
        applyScyviaTheme(
            scyviaSettings.themePreset
        );

    // Display mode

    find('global-display-mode').onchange = e =>
        settingsDraft.displayMode =
            e.target.value;

    // Farm profile

    find('global-farm-name').oninput = e =>
        settingsDraft.farmName =
            e.target.value;

    find('global-owner-name').oninput = e =>
        settingsDraft.ownerName =
            e.target.value;

    // Voice testing

    function testVoice(type, id) {

        const success =
            speakGlobalScyvia(
                type,
                id,
                settingsDraft
            );

        find('global-settings-status').textContent =

            success
                ? ''
                : 'Compatible voice unavailable. Please install a matching voice.';
    }

    find('global-test-voice').onclick =
        () => testVoice('test', 1);

    dialog.querySelectorAll(
        '[data-test-alert]'
    ).forEach(button => {

        button.onclick = () => {

            const type =
                button.dataset.testAlert;

            testVoice(
                type,
                type === 'danger' ? 4 :
                type === 'molting' ? 6 : 3
            );
        };
    });

    // Restore default settings

    find('restore-global-settings').onclick = () => {

        settingsDraft = {
            ...SCYVIA_DEFAULT_SETTINGS
        };

        applyScyviaTheme(
            settingsDraft.themePreset
        );

        renderGlobalSettings();
    };

    // Save settings

    find('save-global-settings').onclick = async () => {

        scyviaSettings =
            normalizeScyviaSettings(settingsDraft);

        if (
            scyviaSettings.soundAlert &&
            typeof enableAlertAudio === 'function'
        ) {

            scyviaSettings.soundAlert =
                await enableAlertAudio();
        }

        const saved =
            saveScyviaSettings();

        applyGlobalSettings();

        if (saved) {

            dialog.close();

        } else {

            find('global-settings-status').textContent =
                'Settings applied, but permanent storage is unavailable.';
        }
    };
}

// ============================================
// 11. APPLY GLOBAL SETTINGS
// ============================================

function applyGlobalSettings() {

    scyviaSettings =
        normalizeScyviaSettings(scyviaSettings);

    applyScyviaTheme(
        scyviaSettings.themePreset
    );

    document.documentElement.lang =
        SCYVIA_LANGUAGES[
            scyviaSettings.appLanguage
        ].locale;

    document.body.classList.toggle(
        'scyvia-reduced-motion',
        !scyviaSettings.warningAnimation
    );

    if (typeof alertVoiceEnabled !== 'undefined') {

        alertVoiceEnabled =
            scyviaSettings.voiceAlert;
    }

    if (typeof alertAudioEnabled !== 'undefined') {

        alertAudioEnabled =
            scyviaSettings.soundAlert;
    }

    if (typeof displayPreference !== 'undefined') {

        displayPreference =
            scyviaSettings.displayMode;

        if (
            typeof applyDisplayMode === 'function'
        ) {

            applyDisplayMode();
        }
    }

    const display =
        document.getElementById('display-mode');

    if (display) {

        display.value =
            scyviaSettings.displayMode;
    }

    // Translate all navigation tabs

    document.querySelectorAll(
        '.nav-item[data-page]'
    ).forEach(button => {

        const key =
            button.dataset.page;

        const label =
            button.querySelector('span');

        if (label) {

            label.textContent =
                currentAppText(key);

        } else {

            Array.from(button.childNodes)

                .filter(n =>
                    n.nodeType === 3 &&
                    n.textContent.trim()
                )

                .forEach(n =>
                    n.textContent =
                        currentAppText(key)
                );
        }
    });

    // Connect Smart Alert Voice

    if (typeof speakSmartAlert === 'function') {

        speakSmartAlert = function(crab) {

            if (
                !alertVoiceEnabled ||
                crab.status === 'normal'
            ) return;

            if (
                !speakGlobalScyvia(
                    crab.status,
                    crab.id
                )
            ) {

                console.warn(
                    'Selected voice unavailable.'
                );
            }
        };
    }

    if (
        typeof renderSmartAlertStrip === 'function'
    ) {

        renderSmartAlertStrip();
    }

    const button =
        document.getElementById(
            'global-settings-btn'
        );

    if (button) {

        button.title =
            currentAppText('settings');

        button.setAttribute(
            'aria-label',
            currentAppText('settings')
        );
    }

    if (!scyviaSettings.voiceAlert) {

        stopScyviaVoice();
    }

    if (
        typeof scyviaLocalize === 'function'
    ) {

        scyviaLocalize();
    }
}

// ============================================
// 12. SETTINGS BUTTON
// ============================================

function setupGlobalSettingsButton() {

    const header =
        document.querySelector('.app-header');

    if (
        !header ||
        document.getElementById(
            'global-settings-btn'
        )
    ) return;

    const button =
        document.createElement('button');

    button.id =
        'global-settings-btn';

    button.className =
        'global-settings-button';

    button.innerHTML = `

        <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
        >

            <circle cx="12" cy="12" r="3"/>

            <path d="
                M12 2v4
                M12 18v4
                M2 12h4
                M18 12h4
                M4.9 4.9l2.8 2.8
                M16.3 16.3l2.8 2.8
                M4.9 19.1l2.8-2.8
                M16.3 7.7l2.8-2.8
            "/>

            <circle cx="12" cy="12" r="7"/>

        </svg>

    `;

    button.onclick =
        openGlobalSettings;

    header.appendChild(button);
}

// ============================================
// 13. INITIALIZE SCYVIA X4 SETTINGS
// ============================================

document.addEventListener(
    'DOMContentLoaded',
    () => {

        setupGlobalSettingsButton();

        applyGlobalSettings();

        if ('speechSynthesis' in window) {

            window.speechSynthesis.addEventListener(
                'voiceschanged',
                updateGlobalVoiceOptions
            );
        }

        const display =
            document.getElementById(
                'display-mode'
            );

        display?.addEventListener(
            'change',
            () => {

                scyviaSettings.displayMode =
                    display.value;

                saveScyviaSettings();
            }
        );

        document.addEventListener(
            'pointerdown',
            () => {

                if (
                    scyviaSettings.soundAlert &&
                    typeof enableAlertAudio === 'function'
                ) {

                    enableAlertAudio();
                }
            },
            { once: true }
        );

        console.log(
            'SCYVIA X4 V9.9.4 Settings Ready.'
        );
    }
);