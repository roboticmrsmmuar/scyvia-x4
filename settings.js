
// ============================================
// SCYVIA X4 V8.1
// GLOBAL SETTINGS CONTROL CENTER
// ============================================

const SCYVIA_DEFAULT_SETTINGS = {

    appLanguage: "en",
    voiceLanguage: "en",
    syncLanguage: true,

    voiceName: "",
    voiceSpeed: 0.8,
    voiceVolume: 100,

    soundAlert: false,
    voiceAlert: false,
    warningAnimation: true,

    displayMode: "auto",
    themePreset: "brilliant-spectrum",

    farmName: "",
    ownerName: ""

};

// ============================================
// 1. LOAD AND SAVE SETTINGS
// ============================================

function loadScyviaSettings() {

    try {

        const saved = JSON.parse(
            localStorage.getItem(
                "scyviaGlobalSettings"
            ) || "{}"
        );

        return {

            ...SCYVIA_DEFAULT_SETTINGS,
            ...saved

        };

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
            "scyviaGlobalSettings",
            JSON.stringify(scyviaSettings)
        );

        return true;

    } catch (error) {

        console.warn(
            "Settings storage unavailable.",
            error
        );

        return false;
    }
}

// ============================================
// 2. TRANSLATION HELPER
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

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// ============================================
// 3. LANGUAGE OPTIONS
// ============================================

function getLanguageOptions(selected) {

    return Object.entries(
        SCYVIA_LANGUAGES
    ).map(([key, language]) => `

        <option
            value="${key}"
            ${selected === key ? "selected" : ""}
        >

            ${language.flag}
            ${language.name}

        </option>

    `).join("");
}

// ============================================
// 4. MULTILINGUAL VOICE ENGINE
// ============================================

function getAvailableScyviaVoices(language) {

    if (!("speechSynthesis" in window)) {

        return [];
    }

    const locale =
        SCYVIA_LANGUAGES[language]?.locale ||
        "en-GB";

    const prefix =
        locale.split("-")[0].toLowerCase();

    return window.speechSynthesis
        .getVoices()
        .filter(voice =>

            voice.lang
                .toLowerCase()
                .split("-")[0] === prefix

        );
}

function getBestScyviaVoice(
    language,
    preferredName
) {

    const voices =
        getAvailableScyviaVoices(language);

    const locale =
        SCYVIA_LANGUAGES[language]?.locale;

    return (

        voices.find(voice =>
            voice.voiceURI === preferredName
        ) ||

        voices.find(voice =>

            voice.lang.toLowerCase() ===
            locale?.toLowerCase() &&

            /Natural|Neural|Premium|Enhanced/i
                .test(voice.name)
        ) ||

        voices.find(voice =>

            /Natural|Neural|Premium|Enhanced/i
                .test(voice.name)
        ) ||

        voices.find(voice =>

            voice.lang.toLowerCase() ===
            locale?.toLowerCase()
        ) ||

        voices[0] ||

        null
    );
}

// ============================================
// 5. SPEAK IN SELECTED LANGUAGE
// ============================================

function speakGlobalScyviaNative(
    type,
    containerID,
    preferences = scyviaSettings
) {

    if (!("speechSynthesis" in window)) {

        return false;
    }

    const language =
        preferences.voiceLanguage;

    const voice = getBestScyviaVoice(
        language,
        preferences.voiceName
    );

    if (!voice) {

        console.warn(
            "No compatible voice:",
            language
        );

        return false;
    }

    const message = scyviaVoiceMessage(

        type,
        containerID,
        language

    );

    const speech =
        new SpeechSynthesisUtterance(message);

    speech.voice = voice;

    speech.lang = voice.lang;

    speech.rate =
        Number(preferences.voiceSpeed);

    speech.pitch = 1;

    speech.volume =
        Number(preferences.voiceVolume) / 100;

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(speech);

    return true;
}

// ============================================
// 6. SETTINGS WINDOW
// ============================================

function openGlobalSettings() {

    settingsDraft = {

        ...scyviaSettings

    };

    let dialog =
        document.getElementById(
            "global-settings-dialog"
        );

    if (!dialog) {

        dialog =
            document.createElement("dialog");

        dialog.id =
            "global-settings-dialog";

        document.body.appendChild(dialog);
    }

    renderGlobalSettings();

    if (!dialog.open) {

        dialog.showModal();
    }
}

// ============================================
// 7. SETTINGS COMPONENTS
// ============================================

function settingsToggle(key, label) {

    return `

        <label class="global-setting-row">

            <span>
                ${settingsText(label)}
            </span>

            <input
                type="checkbox"
                class="global-switch"
                data-setting="${key}"
                ${settingsDraft[key]
                    ? "checked" : ""}
            >

        </label>

    `;
}

// ============================================
// 8. RENDER SETTINGS CONTROL CENTER
// ============================================

const SCYVIA_THEMES = [{"id": "brilliant-spectrum", "name": "Brilliant Spectrum", "colors": ["#141422", "#242438", "#2056ed", "#6038de", "#a72bb7", "#bda2ff"]}, {"id": "dark-tropic-glow", "name": "Dark Tropic Glow", "colors": ["#0b1c25", "#17333d", "#087f83", "#1260a8", "#5444b5", "#68e5dd"]}, {"id": "emerald-social", "name": "Emerald Social", "colors": ["#10241f", "#203c32", "#087950", "#14946f", "#278b99", "#a6f18c"]}, {"id": "aurora-candy", "name": "Aurora Candy", "colors": ["#20162f", "#352747", "#6136c9", "#ac3d9d", "#d65f84", "#f4b9fa"]}, {"id": "sunset-coral-luxe", "name": "Sunset Coral Luxe", "colors": ["#25191f", "#402b37", "#a83d60", "#d05b46", "#b85586", "#ffd19b"]}];
function scyviaTheme(id){return SCYVIA_THEMES.find(t=>t.id===id)||SCYVIA_THEMES[0];}
function applyScyviaTheme(id){const t=scyviaTheme(id);document.documentElement.dataset.theme=t.id;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',t.colors[0]);}
function themeChooser(){const labels={en:['App theme','Choose a theme · Save to keep'], 'ms-MY':['Tema aplikasi','Pilih tema · Simpan untuk kekalkan'],th:['ธีมแอป','เลือกธีม · บันทึก'], 'zh-CN':['应用主题','选择主题 · 保存'], 'id-ID':['Tema aplikasi','Pilih tema · Simpan'],hi:['ऐप थीम','थीम चुनें · सहेजें']};const l=labels[settingsDraft.appLanguage]||labels.en;return `<div class="theme-chooser"><strong>${l[0]}</strong><p>${l[1]}</p><div class="theme-options" role="group" aria-label="${l[0]}">${SCYVIA_THEMES.map(t=>`<button type="button" class="theme-choice" data-theme-choice="${t.id}" aria-pressed="${scyviaTheme(settingsDraft.themePreset).id===t.id}" style="--preview-bg:${t.colors[0]};--preview-panel:${t.colors[1]};--preview-gradient:linear-gradient(120deg,${t.colors.slice(2,5).join(',')})"><span class="theme-mini"><i></i><i></i><i></i></span><span class="theme-choice-name">${t.name}</span><span class="theme-swatches">${t.colors.map(c=>`<i style="background:${c}"></i>`).join('')}</span></button>`).join('')}</div></div>`;}

function renderGlobalSettings() {

    const dialog =
        document.getElementById(
            "global-settings-dialog"
        );

    if (!dialog) return;

    dialog.innerHTML = `

        <header class="global-settings-header">

            <div class="settings-brand-icon">
                ⚙
            </div>

            <div>

                <h2>
                    ${settingsText("settings")}
                </h2>

                <p>
                    SCYVIA X4 V9.8.1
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

                <h3>

                    🌐
                    ${settingsText("languageRegion")}

                </h3>

                <label>
                    ${settingsText("appLanguage")}
                </label>

                <select id="global-app-language">

                    ${getLanguageOptions(
                        settingsDraft.appLanguage
                    )}

                </select>

                ${settingsToggle(
                    "syncLanguage",
                    "syncLanguage"
                )}

                <label>
                    ${settingsText("voiceLanguage")}
                </label>

                <select
                    id="global-voice-language"
                    ${settingsDraft.syncLanguage
                        ? "disabled" : ""}
                >

                    ${getLanguageOptions(
                        settingsDraft.voiceLanguage
                    )}

                </select>

                <div class="settings-language-preview">

                    <span>🌐</span>

                    <strong>

                        ${SCYVIA_LANGUAGES[
                            settingsDraft.appLanguage
                        ].name}

                    </strong>

                    <p>

                        ${settingsText("overview")}
                        ·
                        ${settingsText("health")}
                        ·
                        ${settingsText("feeding")}

                    </p>

                </div>

            </section>

            <!-- VOICE AND AUDIO -->

            <section class="global-settings-card">

                <h3>

                    🔊
                    ${settingsText("voiceAudio")}

                </h3>

                <label>
                    ${settingsText("selectVoice")}
                </label>

                <select id="global-voice-name">
                </select>

                <p id="voice-availability"
                    class="settings-voice-status">
                </p>

                <div class="setting-range-header">

                    <label>
                        ${settingsText("voiceSpeed")}
                    </label>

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

                    <label>
                        ${settingsText("voiceVolume")}
                    </label>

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

                    ▶ ${settingsText("testVoice")}

                </button>

                <div class="settings-test-grid">

                    <button
                        class="settings-test-yellow"
                        data-test-alert="attention"
                    >

                        ${settingsText("attention")}

                    </button>

                    <button
                        class="settings-test-red"
                        data-test-alert="danger"
                    >

                        ${settingsText("highRisk")}

                    </button>

                    <button
                        class="settings-test-molting"
                        data-test-alert="molting"
                    >

                        ${settingsText("molting")}

                    </button>

                </div>

            </section>

            <!-- NOTIFICATIONS -->

            <section class="global-settings-card">

                <h3>

                    🔔
                    ${settingsText("notifications")}

                </h3>

                ${settingsToggle(
                    "soundAlert",
                    "soundAlert"
                )}

                ${settingsToggle(
                    "voiceAlert",
                    "voiceAlert"
                )}

                ${settingsToggle(
                    "warningAnimation",
                    "warningAnimation"
                )}

                <div class="settings-info">

                    ${settingsText("highRisk")}
                    &
                    ${settingsText("molting")}
                    — Automatic Pop-up Enabled

                </div>

            </section>

            <!-- DISPLAY -->

            <section class="global-settings-card">

                <h3>

                    🖥️
                    ${settingsText(
                        "displayAppearance"
                    )}

                </h3>

                <label>
                    ${settingsText("displayMode")}
                </label>

                <select id="global-display-mode">

                    ${[
                        ["auto", "automatic"],
                        ["desktop", "desktop"],
                        ["mobile", "mobile"],
                        ["robot", "robot"]
                    ].map(([value, key]) => `

                        <option
                            value="${value}"
                            ${
                                settingsDraft.displayMode
                                === value
                                ? "selected" : ""
                            }
                        >

                            ${settingsText(key)}

                        </option>

                    `).join("")}

                </select>

                ${themeChooser()}

            </section>

            <section class="global-settings-card" id="pwa-tools" data-no-translate>
                <h3>${settingsDraft.appLanguage === 'ms-MY' ? '📲 Aplikasi & Pemasangan' : '📲 App & Installation'}</h3>
                <p id="pwa-state" role="status"></p>
                <button type="button" id="pwa-install" class="settings-primary-btn">${settingsDraft.appLanguage === 'ms-MY' ? 'Pasang aplikasi' : 'Install app'}</button>
                <p id="pwa-help" hidden></p>
            </section>
            <!-- FARM PROFILE -->

            <section class="global-settings-card">

                <h3>

                    🦀
                    ${settingsText("farmSettings")}

                </h3>

                <label>
                    ${settingsText("farmName")}
                </label>

                <input
                    type="text"
                    id="global-farm-name"
                    maxlength="100"
                    value="${settingsEscape(
                        settingsDraft.farmName
                    )}"
                >

                <label>
                    ${settingsText("ownerName")}
                </label>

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

                <h3>

                    💾
                    ${settingsText("dataSystem")}

                </h3>

                <div class="global-system-row">

                    <span>Version</span>

                    <strong>9.8.1</strong>

                </div>

                <div class="global-system-row">

                    <span>Operating Mode</span>

                    <strong>

                        ${settingsText("simulation")}

                    </strong>

                </div>

                <div class="global-system-row">

                    <span>Gemini AI</span>

                    <strong>

                        ${settingsText("notConnected")}

                    </strong>

                </div>

                <div class="global-system-row">

                    <span>Cloud Database</span>

                    <strong>

                        ${settingsText("notConnected")}

                    </strong>

                </div>

                <div class="global-system-row">

                    <span>Supported Languages</span>

                    <strong>6</strong>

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

                ↻
                ${settingsText("restoreDefault")}

            </button>

            <button
                id="save-global-settings"
                class="settings-primary-btn"
            >

                ✓
                ${settingsText("saveSettings")}

            </button>

        </footer>
    `;

    setupGlobalSettingsEvents();

    updateGlobalVoiceOptions();
}

// ============================================
// 9. UPDATE AVAILABLE VOICES
// ============================================

function updateGlobalVoiceOptionsNative() {

    const selector =
        document.getElementById(
            "global-voice-name"
        );

    const status =
        document.getElementById(
            "voice-availability"
        );

    if (!selector || !status) return;

    const voices =
        getAvailableScyviaVoices(
            settingsDraft.voiceLanguage
        );

    selector.innerHTML = "";

    if (!voices.length) {

        const option =
            document.createElement("option");

        option.textContent =
            "Compatible voice unavailable";

        selector.appendChild(option);

        selector.disabled = true;

        status.textContent =
            "No matching voice installed on this device.";

        return;
    }

    selector.disabled = false;

    voices.forEach(voice => {

        const option =
            document.createElement("option");

        option.value = voice.voiceURI;

        option.textContent =
            voice.name +
            " (" + voice.lang + ")";

        selector.appendChild(option);
    });

    const best = getBestScyviaVoice(

        settingsDraft.voiceLanguage,
        settingsDraft.voiceName

    );

    if (best) {

        settingsDraft.voiceName =
            best.voiceURI;

        selector.value = best.voiceURI;
    }

    status.textContent =
        voices.length +
        " compatible voice(s) available.";
}

// ============================================
// 10. SETTINGS BUTTON EVENTS
// ============================================

function setupGlobalSettingsEvents() {

    const dialog =
        document.getElementById(
            "global-settings-dialog"
        );

    const find = id =>
        document.getElementById(id);

    find("close-global-settings")
        .onclick = () => dialog.close();

    find("global-app-language")
        .onchange = event => {

            settingsDraft.appLanguage =
                event.target.value;

            if (settingsDraft.syncLanguage) {

                settingsDraft.voiceLanguage =
                    event.target.value;

                settingsDraft.voiceName = "";
            }

            renderGlobalSettings();
        };

    find("global-voice-language")
        .onchange = event => {

            settingsDraft.voiceLanguage =
                event.target.value;

            settingsDraft.voiceName = "";

            updateGlobalVoiceOptions();
        };

    find("global-voice-name")
        .onchange = event => {

            settingsDraft.voiceName =
                event.target.value;
        };

    find("global-voice-speed")
        .oninput = event => {

            settingsDraft.voiceSpeed =
                Number(event.target.value);

            find("global-speed-value")
                .textContent =
                settingsDraft.voiceSpeed + "x";
        };

    find("global-voice-volume")
        .oninput = event => {

            settingsDraft.voiceVolume =
                Number(event.target.value);

            find("global-volume-value")
                .textContent =
                settingsDraft.voiceVolume + "%";
        };

    dialog.querySelectorAll("[data-setting]")
        .forEach(input => {

            input.onchange = event => {

                const key =
                    event.target.dataset.setting;

                settingsDraft[key] =
                    event.target.checked;

                if (key === "syncLanguage") {

                    if (settingsDraft.syncLanguage) {

                        settingsDraft.voiceLanguage =
                            settingsDraft.appLanguage;

                        settingsDraft.voiceName = "";
                    }

                    renderGlobalSettings();
                }
            };
        });

    dialog.querySelectorAll('[data-theme-choice]').forEach(button=>{
        button.onclick=()=>{settingsDraft.themePreset=button.dataset.themeChoice;applyScyviaTheme(settingsDraft.themePreset);dialog.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));};
    });
    dialog.onclose=()=>applyScyviaTheme(scyviaSettings.themePreset);
    find("global-display-mode")
        .onchange = event => {

            settingsDraft.displayMode =
                event.target.value;
        };

    find("global-farm-name")
        .oninput = event => {

            settingsDraft.farmName =
                event.target.value;
        };

    find("global-owner-name")
        .oninput = event => {

            settingsDraft.ownerName =
                event.target.value;
        };

    function testVoice(type, id) {

        const success =
            speakGlobalScyvia(
                type,
                id,
                settingsDraft
            );

        if (!success) {

            find("global-settings-status")
                .textContent =
                "Compatible voice unavailable. " +
                "Please install a matching voice.";

        } else {

            find("global-settings-status")
                .textContent = "";
        }
    }

    find("global-test-voice")
        .onclick = () => {

            testVoice("test", 1);
        };

    dialog.querySelectorAll("[data-test-alert]")
        .forEach(button => {

            button.onclick = () => {

                const type =
                    button.dataset.testAlert;

                const id =
                    type === "danger" ? 4 :
                    type === "molting" ? 6 : 3;

                testVoice(type, id);
            };
        });

    find("restore-global-settings")
        .onclick = () => {

            settingsDraft = {

                ...SCYVIA_DEFAULT_SETTINGS

            };
            applyScyviaTheme(settingsDraft.themePreset);
            renderGlobalSettings();
        };

    find("save-global-settings")
        .onclick = async () => {

            scyviaSettings = {

                ...settingsDraft

            };

            if (
                scyviaSettings.soundAlert &&
                typeof enableAlertAudio === "function"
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

                find("global-settings-status")
                    .textContent =
                    "Settings applied, but permanent " +
                    "storage is unavailable.";
            }
        };
}

// ============================================
// 11. APPLY GLOBAL SETTINGS
// ============================================

function applyGlobalSettings() {
    applyScyviaTheme(scyviaSettings.themePreset);

    document.documentElement.lang =
        SCYVIA_LANGUAGES[
            scyviaSettings.appLanguage
        ].locale;

    document.body.classList.toggle(

        "scyvia-reduced-motion",

        !scyviaSettings.warningAnimation

    );

    if (typeof alertVoiceEnabled !== "undefined") {

        alertVoiceEnabled =
            scyviaSettings.voiceAlert;
    }

    if (typeof alertAudioEnabled !== "undefined") {

        alertAudioEnabled =
            scyviaSettings.soundAlert;
    }

    if (typeof displayPreference !== "undefined") {

        displayPreference =
            scyviaSettings.displayMode;

        if (typeof applyDisplayMode === "function") {

            applyDisplayMode();
        }
    }

    const displaySelect =
        document.getElementById("display-mode");

    if (displaySelect) {

        displaySelect.value =
            scyviaSettings.displayMode;
    }

    // Translate navigation labels.
    // Preserve original icons.

    document.querySelectorAll(
        ".nav-item[data-page]"
    ).forEach(button => {

        const key = button.dataset.page;

        const label =
            button.querySelector("span");

        if (label) {

            label.textContent =
                currentAppText(key);

        } else {

            Array.from(button.childNodes)
                .filter(node =>
                    node.nodeType === 3 &&
                    node.textContent.trim()
                )
                .forEach(node => {

                    node.textContent =
                        currentAppText(key);
                });
        }
    });

    // Connect translated voice to alerts.

    if (typeof speakSmartAlert === "function") {

        speakSmartAlert = function (crab) {

            if (!alertVoiceEnabled) return;

            if (crab.status === "normal") return;

            const success = speakGlobalScyvia(

                crab.status,
                crab.id

            );

            if (!success) {

                console.warn(
                    "Selected voice unavailable."
                );
            }
        };
    }

    if (
        typeof renderSmartAlertStrip === "function"
    ) {

        renderSmartAlertStrip();
    }

    const settingsButton =
        document.getElementById(
            "global-settings-btn"
        );

    if (settingsButton) {

        settingsButton.title =
            currentAppText("settings");

        settingsButton.setAttribute(

            "aria-label",

            currentAppText("settings")

        );
    }
}

// ============================================
// 12. GLOBAL SETTINGS BUTTON
// ============================================

function setupGlobalSettingsButton() {

    const header =
        document.querySelector(".app-header");

    if (!header) return;

    if (
        document.getElementById(
            "global-settings-btn"
        )
    ) return;

    const button =
        document.createElement("button");

    button.id = "global-settings-btn";

    button.className =
        "global-settings-button";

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
                M19.1 4.9l-2.8 2.8
                M7.7 16.3l-2.8 2.8
            "/>

            <circle cx="12" cy="12" r="7"/>

        </svg>
    `;

    button.onclick = openGlobalSettings;

    header.appendChild(button);
}

// ============================================
// 13. INITIALIZE V8 GLOBAL SETTINGS
// ============================================

document.addEventListener(

    "DOMContentLoaded",

    () => {

        setupGlobalSettingsButton();

        applyGlobalSettings();

        if ("speechSynthesis" in window) {

            window.speechSynthesis
                .addEventListener(

                    "voiceschanged",

                    updateGlobalVoiceOptions

                );
        }

        console.log(

            "SCYVIA X4 V8.1 Global Settings Ready."

        );
    }
);

// V8.1: actual bundled Malay audio. Native voice remains available if installed.
const SCYVIA_MALAY_AUDIO = 'scyvia-ms-audio';
let scyviaCurrentAudio = null;
function stopScyviaVoice(){
    if(scyviaCurrentAudio){scyviaCurrentAudio.pause();scyviaCurrentAudio=null;}
    if('speechSynthesis' in window)window.speechSynthesis.cancel();
}
function speakGlobalScyvia(type,id,prefs=scyviaSettings){
    stopScyviaVoice();
    const useMalayAudio=prefs.voiceLanguage==='ms' && (prefs.voiceName===SCYVIA_MALAY_AUDIO || !getBestScyviaVoice('ms',prefs.voiceName));
    if(!useMalayAudio)return speakGlobalScyviaNative(type,id,prefs);
    const key=type==='test'?'test':`${type}-${Number(id)}`;
    if(!/^(test|(attention|danger|molting)-[1-8])$/.test(key))return false;
    const audio=new Audio(`audio/ms/${key}.mp3`);
    scyviaCurrentAudio=audio;
    audio.volume=Math.max(0,Math.min(1,Number(prefs.voiceVolume)/100));
    // Audio is generated at a moderate speed; 0.8 is its baseline.
    audio.playbackRate=Number(prefs.voiceSpeed)/0.8;
    audio.play().catch(error=>{
        const status=document.getElementById('global-settings-status');
        if(status)status.textContent='Audio unavailable. Check the audio folder and allow playback.';
        console.warn('Malay audio playback failed',error);
    });
    return true;
}
function updateGlobalVoiceOptions(){
    const previousChoice=settingsDraft.voiceName;
    updateGlobalVoiceOptionsNative();
    if(settingsDraft.voiceLanguage!=='ms')return;
    const select=document.getElementById('global-voice-name');
    const status=document.getElementById('voice-availability');
    if(!select||!status)return;
    const native=getAvailableScyviaVoices('ms');
    const requested=previousChoice;
    if(!native.length)select.innerHTML='';
    const option=document.createElement('option');
    option.value=SCYVIA_MALAY_AUDIO;
    option.textContent='Malay built-in audio (synthetic)';
    select.prepend(option);select.disabled=false;
    if(!native.length || !requested || requested===SCYVIA_MALAY_AUDIO){
        settingsDraft.voiceName=SCYVIA_MALAY_AUDIO;
    }
    select.value=settingsDraft.voiceName;
    status.textContent='Built-in Malay audio available offline.';
}
const scyviaApplyOriginal=applyGlobalSettings;
applyGlobalSettings=function(){
    scyviaApplyOriginal();
    if(!scyviaSettings.voiceAlert)stopScyviaVoice();
    if(typeof scyviaLocalize==='function')scyviaLocalize();
};
document.addEventListener('DOMContentLoaded',()=>{
    const display=document.getElementById('display-mode');
    display?.addEventListener('change',()=>{scyviaSettings.displayMode=display.value;saveScyviaSettings();});
    // Re-enable sound after a user gesture, when required by browser autoplay policy.
    document.addEventListener('pointerdown',()=>{if(scyviaSettings.soundAlert)enableAlertAudio();},{once:true});
});
