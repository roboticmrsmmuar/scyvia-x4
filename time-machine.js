(() => {
'use strict';

// ============================================
// SCYVIA X4 V9.9.4
// MULTILINGUAL TIME MACHINE
// 7 LANGUAGES
// ============================================

const KEY = 'scyvia-time-machine-v1';

let records = [];
let storage = true;
let panel;
let id = 1;
let a = 0;
let b = 1;
let playing = null;

// ============================================
// 1. LOAD INSPECTION RECORDS
// ============================================

try {

    const r = JSON.parse(
        localStorage.getItem(KEY) || '[]'
    );

    if (Array.isArray(r)) {

        records = r.filter(x =>
            x &&
            Number.isInteger(x.id) &&
            x.id >= 1 &&
            x.id <= 8 &&
            Number.isFinite(x.weight) &&
            Number.isFinite(x.width) &&
            Number.isFinite(x.length) &&
            Number.isFinite(x.date)
        ).slice(-200);
    }

} catch {

    storage = false;
}

// ============================================
// 2. SEVEN LANGUAGE DICTIONARY
// ============================================

const languages = [
    'en', 'ms', 'zh', 'hi', 'ja', 'ko', 'yue'
];

const translations = [

    ["SCYVIA Time Machine",
    "Mesin Masa SCYVIA",
    "SCYVIA 时间机器",
    "SCYVIA समय मशीन",
    "SCYVIA タイムマシン",
    "SCYVIA 타임머신",
    "SCYVIA 時光機"],

    ["Rewind · Compare · Discover",
    "Imbas Kembali · Bandingkan · Terokai",
    "回顾 · 比较 · 探索",
    "पुनरावलोकन · तुलना · खोज",
    "振り返る・比較する・発見する",
    "되돌아보기 · 비교 · 발견",
    "回顧 · 比較 · 探索"],

    ["CHRONO / INSPECTION ARCHIVE",
    "CHRONO / ARKIB PEMERIKSAAN",
    "时间档案 / 检查记录",
    "समय / निरीक्षण संग्रह",
    "時間記録 / 点検アーカイブ",
    "시간 / 점검 기록 보관소",
    "時間檔案 / 檢查記錄"],

    ["Every inspection tells a story.",
    "Setiap pemeriksaan merakam sebuah kisah.",
    "每一次检查都记录着一个故事。",
    "हर निरीक्षण एक कहानी बताता है।",
    "すべての点検に物語がある。",
    "모든 점검에는 이야기가 있습니다.",
    "每次檢查都記錄一個故事。"],

    ["Select container",
    "Pilih bekas",
    "选择养殖箱",
    "कंटेनर चुनें",
    "飼育容器を選択",
    "사육 용기 선택",
    "揀選養殖箱"],

    ["Earlier record",
    "Rekod terdahulu",
    "早期记录",
    "पहले का रिकॉर्ड",
    "過去の記録",
    "이전 기록",
    "較早記錄"],

    ["Comparison record",
    "Rekod perbandingan",
    "对比记录",
    "तुलना रिकॉर्ड",
    "比較記録",
    "비교 기록",
    "比較記錄"],

    ["Travel through time",
    "Jelajah garis masa",
    "穿越时间",
    "समय यात्रा",
    "時間をさかのぼる",
    "시간 여행",
    "穿越時光"],

    ["▶ Replay timeline",
    "▶ Main semula garis masa",
    "▶ 重播时间线",
    "▶ समयरेखा फिर चलाएँ",
    "▶ タイムラインを再生",
    "▶ 타임라인 재생",
    "▶ 重播時間線"],

    ["Ⅱ Pause replay",
    "Ⅱ Jeda main semula",
    "Ⅱ 暂停重播",
    "Ⅱ पुनः播放 रोकें",
    "Ⅱ 再生を一時停止",
    "Ⅱ 재생 일시 정지",
    "Ⅱ 暫停重播"],

    ["Weight history · g",
    "Sejarah berat · g",
    "体重历史 · g",
    "वजन का इतिहास · g",
    "体重履歴 · g",
    "체중 기록 · g",
    "體重記錄 · g"],

    ["Inspection timeline position",
    "Kedudukan garis masa pemeriksaan",
    "检查时间线位置",
    "निरीक्षण समयरेखा की स्थिति",
    "点検タイムラインの位置",
    "점검 타임라인 위치",
    "檢查時間線位置"],

    ["Demo illustration · not a camera photo",
    "Ilustrasi simulasi · bukan foto kamera",
    "演示插图 · 非相机照片",
    "डेमो चित्र · कैमरे की तस्वीर नहीं",
    "デモイラスト・カメラ写真ではありません",
    "데모 그림 · 카메라 사진 아님",
    "示範插圖 · 並非相機相片"],

    ["No saved inspection",
    "Tiada pemeriksaan disimpan",
    "没有已保存的检查记录",
    "कोई सहेजा गया निरीक्षण नहीं",
    "保存された点検記録なし",
    "저장된 점검 기록 없음",
    "未有已儲存嘅檢查記錄"],

    ["Local device archive · simulation only",
    "Arkib peranti ini · simulasi sahaja",
    "本地设备档案 · 仅供模拟",
    "स्थानीय डिवाइस संग्रह · केवल सिमुलेशन",
    "端末内アーカイブ・シミュレーション専用",
    "로컬 기기 기록 · 시뮬레이션 전용",
    "本機檔案 · 只供模擬"],

    ["Storage unavailable · session only",
    "Storan tidak tersedia · sesi ini sahaja",
    "存储不可用 · 仅限当前会话",
    "स्टोरेज उपलब्ध नहीं · केवल वर्तमान सत्र",
    "保存不可・現在のセッションのみ",
    "저장소 사용 불가 · 현재 세션만",
    "儲存空間不可用 · 只限目前工作階段"],

    ["Awaiting inspection",
    "Menunggu pemeriksaan",
    "等待检查",
    "निरीक्षण की प्रतीक्षा",
    "点検待ち",
    "점검 대기",
    "等候檢查"],

    ["THEN",
    "DAHULU",
    "过去",
    "पहले",
    "過去",
    "이전",
    "以前"],

    ["NOW",
    "KINI",
    "现在",
    "अब",
    "現在",
    "현재",
    "而家"],

    ["Weight",
    "Berat",
    "重量",
    "वजन",
    "体重",
    "체중",
    "重量"],

    ["Width",
    "Lebar",
    "宽度",
    "चौड़ाई",
    "幅",
    "너비",
    "闊度"],

    ["Length",
    "Panjang",
    "长度",
    "लंबाई",
    "長さ",
    "길이",
    "長度"],

    ["Complete two inspections of this container to unlock comparison.",
    "Lengkapkan dua pemeriksaan bekas ini untuk membuka perbandingan.",
    "完成此养殖箱的两次检查后即可进行比较。",
    "तुलना के लिए इस कंटेनर के दो निरीक्षण पूरे करें।",
    "比較するには、この容器の点検を2回完了してください。",
    "비교하려면 이 용기의 점검을 두 번 완료하세요.",
    "完成呢個養殖箱嘅兩次檢查，就可以比較。"],

    ["No recorded status change.",
    "Tiada perubahan status direkodkan.",
    "未记录到状态变化。",
    "स्थिति में कोई दर्ज परिवर्तन नहीं।",
    "記録された状態変化はありません。",
    "기록된 상태 변화가 없습니다.",
    "未有記錄到狀態變化。"],

    ["Recorded status changed.",
    "Perubahan status direkodkan.",
    "已记录状态变化。",
    "स्थिति में परिवर्तन दर्ज किया गया।",
    "状態の変化が記録されました。",
    "상태 변화가 기록되었습니다.",
    "已記錄狀態變化。"],

    ["Static demo values do not establish real growth or animal identity.",
    "Nilai simulasi tetap tidak membuktikan pertumbuhan sebenar atau identiti ketam.",
    "固定演示数值不能证明实际生长或动物身份。",
    "स्थिर डेमो मान वास्तविक वृद्धि या जीव की पहचान सिद्ध नहीं करते।",
    "固定されたデモ値は実際の成長や個体の識別を証明するものではありません。",
    "고정된 데모 값은 실제 성장이나 개체의 신원을 증명하지 않습니다.",
    "固定示範數值唔能夠證明實際生長或者蟹隻身份。"],

    ["Records are linked to a container, not a verified individual crab.",
    "Rekod dikaitkan dengan bekas, bukan identiti ketam yang disahkan.",
    "记录与养殖箱关联，而非已确认身份的个体螃蟹。",
    "रिकॉर्ड कंटेनर से जुड़े हैं, सत्यापित व्यक्तिगत केकड़े से नहीं।",
    "記録は容器に関連付けられており、確認済みの個体とは関連付けられていません。",
    "기록은 확인된 개별 게가 아닌 사육 용기에 연결됩니다.",
    "記錄同養殖箱相關，唔代表已確認個別蟹隻身份。"],

    ["Weight trend appears after inspection.",
    "Trend berat dipaparkan selepas pemeriksaan.",
    "检查后显示体重趋势。",
    "निरीक्षण के बाद वजन का रुझान दिखाई देगा।",
    "点検後に体重の推移が表示されます。",
    "점검 후 체중 추세가 표시됩니다.",
    "檢查後會顯示重量趨勢。"],

    ["Recorded simulated weight trend",
    "Trend berat simulasi yang direkodkan",
    "已记录的模拟体重趋势",
    "दर्ज किया गया सिमुलेटेड वजन रुझान",
    "記録されたシミュレーション体重の推移",
    "기록된 시뮬레이션 체중 추세",
    "已記錄嘅模擬重量趨勢"],

    ["Status",
    "Status",
    "状态",
    "स्थिति",
    "状態",
    "상태",
    "狀態"],

    ["Selected finding",
    "Dapatan terpilih",
    "所选检查结果",
    "चयनित निष्कर्ष",
    "選択した点検結果",
    "선택한 점검 결과",
    "所選檢查結果"],

    ["Feeding",
    "Pemakanan",
    "投喂",
    "आहार",
    "給餌",
    "급이",
    "餵飼"],

    ["CRAB",
    "KETAM",
    "螃蟹",
    "केकड़ा",
    "カニ",
    "게",
    "蟹"],

    ["Normal",
    "Normal",
    "正常",
    "सामान्य",
    "正常",
    "정상",
    "正常"],

    ["Attention",
    "Perhatian",
    "需关注",
    "ध्यान दें",
    "注意",
    "주의",
    "留意"],

    ["Attention Required",
    "Perhatian Diperlukan",
    "需要关注",
    "ध्यान आवश्यक",
    "要注意",
    "주의 필요",
    "需要留意"],

    ["High Risk",
    "Risiko Tinggi",
    "高风险",
    "उच्च जोखिम",
    "高リスク",
    "고위험",
    "高風險"],

    ["Molting",
    "Salin Kulit",
    "蜕壳",
    "कवच परिवर्तन",
    "脱皮",
    "탈피",
    "甩殼"],

    ["Possible Molting",
    "Kemungkinan Salin Kulit",
    "可能正在蜕壳",
    "संभावित कवच परिवर्तन",
    "脱皮の可能性",
    "탈피 가능성",
    "可能甩殼"],

    ["No visible abnormalities",
    "Tiada keabnormalan yang kelihatan",
    "未见明显异常",
    "कोई स्पष्ट असामान्यता नहीं",
    "目視で異常なし",
    "눈에 띄는 이상 없음",
    "未見明顯異常"],

    ["Possible white spots on shell",
    "Kemungkinan tompok putih pada cangkerang",
    "蟹壳上可能有白斑",
    "कवच पर संभावित सफेद धब्बे",
    "甲殻に白斑の可能性",
    "갑각에 흰 반점 가능성",
    "蟹殼可能有白斑"],

    ["Possible shell damage and injury",
    "Kemungkinan kerosakan cangkerang dan kecederaan",
    "可能存在蟹壳损伤及受伤",
    "कवच क्षति और संभावित चोट",
    "甲殻の損傷と負傷の可能性",
    "갑각 손상 및 부상 가능성",
    "可能有蟹殼損傷同受傷"],

    ["Possible post-molting condition",
    "Kemungkinan keadaan selepas salin kulit",
    "可能刚完成蜕壳",
    "संभवतः कवच बदल चुका है",
    "脱皮直後の可能性",
    "탈피 직후일 가능성",
    "可能啱啱甩完殼"],

    ["Possible dark spots on shell",
    "Kemungkinan tompok gelap pada cangkerang",
    "蟹壳上可能有黑斑",
    "कवच पर संभावित गहरे धब्बे",
    "甲殻に黒斑の可能性",
    "갑각에 검은 반점 가능성",
    "蟹殼可能有黑斑"],

    ["Possible injury and missing leg",
    "Kemungkinan kecederaan dan kaki hilang",
    "可能受伤并缺腿",
    "संभावित चोट और पैर गायब",
    "負傷と脚の欠損の可能性",
    "부상 및 다리 결손 가능성",
    "可能受傷同缺腳"],

    ["Possible soft-shell condition",
    "Kemungkinan keadaan kulit lembut",
    "可能为软壳状态",
    "संभावित नरम कवच स्थिति",
    "軟甲状態の可能性",
    "연갑 상태 가능성",
    "可能處於軟殼狀態"],

    ["FEED",
    "BERI MAKANAN",
    "投喂",
    "भोजन दें",
    "給餌",
    "급이",
    "餵飼"],

    ["REVIEW",
    "SEMAK",
    "待复核",
    "समीक्षा करें",
    "確認",
    "검토",
    "覆核"],

    ["SKIP",
    "LANGKAU",
    "暂停投喂",
    "भोजन रोकें",
    "給餌停止",
    "급이 중단",
    "暫停餵飼"],

    ["saved inspection",
    "pemeriksaan disimpan",
    "条已保存检查记录",
    "सहेजा गया निरीक्षण",
    "件の保存済み点検",
    "건의 저장된 점검",
    "項已儲存檢查"],

    ["saved inspections",
    "pemeriksaan disimpan",
    "条已保存检查记录",
    "सहेजे गए निरीक्षण",
    "件の保存済み点検",
    "건의 저장된 점검",
    "項已儲存檢查"],

    ["Illustration of mud crab",
    "Ilustrasi ketam nipah",
    "青蟹示意图",
    "मड क्रैब का चित्र",
    "ノコギリガザミのイラスト",
    "머드크랩 그림",
    "泥蟹示意圖"]

];

// ============================================
// 3. TRANSLATION ENGINE
// ============================================

const dictionary = new Map(
    translations.map(row => [row[0], row])
);

const locales = {
    en: 'en-GB',
    ms: 'ms-MY',
    zh: 'zh-CN',
    hi: 'hi-IN',
    ja: 'ja-JP',
    ko: 'ko-KR',
    yue: 'zh-HK'
};

const lang = () => {

    const selected =
        typeof scyviaSettings !== 'undefined'
        ? scyviaSettings.appLanguage
        : 'en';

    const aliases = {
        'en-GB': 'en',
        'en-US': 'en',
        'ms-MY': 'ms',
        'zh-CN': 'zh',
        'hi-IN': 'hi',
        'ja-JP': 'ja',
        'ko-KR': 'ko',
        'zh-HK': 'yue'
    };

    const key = aliases[selected] || selected;

    return languages.includes(key)
        ? key
        : 'en';
};

function tr(value) {

    const s = String(value ?? '');
    const selected = lang();

    const index =
        languages.indexOf(selected);

    const row = dictionary.get(s);

    if (row && row[index]) {
        return row[index];
    }

    if (typeof scyviaUI === 'function') {
        return scyviaUI(s, selected);
    }

    return s;
}

const esc = s => String(s ?? '').replace(
    /[&<>"']/g,
    c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c])
);

const q = s => panel.querySelector(s);

// ============================================
// 4. LOCAL DATE AND TIME FORMAT
// ============================================

const fmt = t => {

    return new Date(t).toLocaleString(
        locales[lang()] || 'en-GB',
        {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        }
    );
};

// ============================================
// 5. RECORD NEW INSPECTION
// ============================================

const original = scanNext;

scanNext = function (...args) {

    const before = scanIndex;

    const result =
        original.apply(this, args);

    if (scanIndex === before) {
        return result;
    }

    const c = getCrab(activeCrab);

    if (!c) return result;

    records.push({

        id: c.id,
        date: Date.now(),
        weight: c.weight,
        width: c.width,
        length: c.length,
        status: c.status,
        finding: c.finding,
        feeding: c.feeding

    });

    records = records.slice(-200);

    try {

        localStorage.setItem(
            KEY,
            JSON.stringify(records)
        );

    } catch {

        storage = false;
    }

    if (panel) {

        stop();

        id = c.id;

        q('#tm-crab').value = id;

        resetPair();

        render();
    }

    return result;
};

// ============================================
// 6. RECORD SELECTION
// ============================================

const series = () =>
    records.filter(r => r.id === id);

function resetPair() {

    const n = series().length;

    a = Math.max(0, n - 2);

    b = Math.max(0, n - 1);
}

function stop() {

    clearInterval(playing);

    playing = null;

    if (panel && q('#tm-play')) {

        q('#tm-play').textContent =
            tr("▶ Replay timeline");
    }
}

// ============================================
// 7. CRAB COMPARISON CARDS
// ============================================

function draw(r, tag) {

    if (!r) {

        return `
            <div class="tm-empty">
                ◷
                <small>
                    ${esc(tr("No saved inspection"))}
                </small>
            </div>
        `;
    }

    const illustration = crabSVG(r, true)
        .replace(
            /aria-label="Illustration of mud crab (\d+)"/,
            (_, n) =>
                `aria-label="${esc(tr("Illustration of mud crab"))} ${n}"`
        );

    return `

        <div class="tm-shot">

            <span class="tm-tag">
                ${esc(tag)}
            </span>

            ${illustration}

            <small>
                ${esc(tr("Demo illustration · not a camera photo"))}
            </small>

        </div>

        <strong>
            ${esc(r.weight)} g
        </strong>

        <span
            class="tm-status"
            style="--state:${statusColors[r.status] || '#999'}"
        >

            ${esc(tr(
                statusLabels[r.status] || r.status
            ))}

        </span>

        <small>
            ${esc(fmt(r.date))}
        </small>

    `;
}

// ============================================
// 8. RENDER TIME MACHINE
// ============================================

function render() {

    if (!panel) return;

    const s = series();

    const n = s.length;

    a = Math.min(a, Math.max(0, n - 1));

    b = Math.min(b, Math.max(0, n - 1));

    const x = s[a];

    const y = s[b];

    q('#tm-count').textContent =
        `${n} ${tr(n === 1
            ? "saved inspection"
            : "saved inspections")}`;

    q('#tm-store').textContent = storage

        ? tr("Local device archive · simulation only")

        : tr("Storage unavailable · session only");

    // Inspection record dropdowns

    for (const [sel, v] of [
        ['#tm-a', a],
        ['#tm-b', b]
    ]) {

        const el = q(sel);

        el.innerHTML = n

            ? s.map((r, i) => `

                <option value="${i}">
                    #${i + 1} · ${esc(fmt(r.date))}
                </option>

            `).join('')

            : `<option>
                ${esc(tr("Awaiting inspection"))}
               </option>`;

        el.value = String(v);

        el.disabled = !n;
    }

    // THEN and NOW

    q('#tm-before').innerHTML =
        draw(x, tr("THEN"));

    q('#tm-after').innerHTML =
        draw(y, tr("NOW"));

    const usable =
        n > 1 && a !== b;

    // Weight, width and length comparison

    q('#tm-delta').innerHTML = usable

        ? [

            [tr("Weight"),
            y.weight - x.weight, "g"],

            [tr("Width"),
            y.width - x.width, "cm"],

            [tr("Length"),
            y.length - x.length, "cm"]

        ].map(([k, v, u]) => `

            <div>

                <small>${esc(k)}</small>

                <b>
                    ${v > 0 ? '+' : ''}
                    ${Number(v.toFixed(1))} ${u}
                </b>

            </div>

        `).join('')

        : `<p>
            ${esc(tr(
                "Complete two inspections of this container to unlock comparison."
            ))}
           </p>`;

    // Inspection status comparison

    q('#tm-note').textContent = usable

        ? `${tr("Status")}: ${
            tr(statusLabels[x.status] || x.status)
        } → ${
            tr(statusLabels[y.status] || y.status)
        }. ${
            x.status === y.status

            ? tr("No recorded status change.")

            : tr("Recorded status changed.")

        } ${
            tr(
                "Static demo values do not establish real growth or animal identity."
            )
        }`

        : tr(
            "Records are linked to a container, not a verified individual crab."
        );

    q('#tm-finding').textContent = y

        ? `${tr("Selected finding")}: ${
            tr(y.finding)
        } · ${tr("Feeding")}: ${
            tr(y.feeding)
        }`

        : '';

    // Timeline slider

    const slider = q('#tm-range');

    slider.max = Math.max(0, n - 1);

    slider.value = b;

    slider.disabled = n < 2;

    q('#tm-play').disabled = n < 2;

    q('#tm-position').textContent = n

        ? `${b + 1} / ${n}`

        : '0 / 0';

    // Weight history graph

    const values =
        s.map(r => r.weight);

    const low =
        Math.min(...values) - 5;

    const high =
        Math.max(...values) + 5;

    const points = values.map((v, i) => [

        12 + i * 276 / Math.max(1, n - 1),

        72 - (v - low) / (high - low) * 55

    ]);

    q('#tm-chart').innerHTML = n

        ? `

            <svg
                viewBox="0 0 300 88"
                role="img"
                aria-label="${esc(tr("Recorded simulated weight trend"))}"
            >

                <path
                    d="M12 17H288M12 44H288M12 72H288"
                    stroke="currentColor"
                    opacity=".16"
                    stroke-dasharray="4 5"
                />

                <polyline

                    points="${points.map(
                        p => p.join(',')
                    ).join(' ')}"

                    fill="none"

                    stroke="var(--tm-accent)"

                    stroke-width="2.5"

                />

                ${points.map((p, i) => `

                    <circle

                        cx="${p[0]}"

                        cy="${p[1]}"

                        r="${i === b ? 5 : 2.5}"

                        fill="var(--tm-accent)"

                    />

                `).join('')}

            </svg>

        `

        : `<p>
            ${esc(tr("Weight trend appears after inspection."))}
           </p>`;
}

// ============================================
// 9. BUILD TIME MACHINE INTERFACE
// ============================================

function build() {

    const overview =
        document.getElementById('overview');

    if (!overview) return;

    const existed = !!panel;

    const wasOpen =
        panel?.open ?? true;

    if (existed) {

        stop();

    } else {

        panel =
            document.createElement('details');

        panel.id =
            'scyvia-time-machine';

        panel.setAttribute(
            'data-no-translate',
            ''
        );
    }

    panel.innerHTML = `

        <summary>

            <span class="tm-icon">◴</span>

            <span>

                <b>
                    ${esc(tr("SCYVIA Time Machine"))}
                </b>

                <small>
                    ${esc(tr("Rewind · Compare · Discover"))}
                </small>

            </span>

            <span class="tm-arrow">⌄</span>

        </summary>

        <div class="tm-body">

            <div class="tm-hero">

                <span>

                    ${esc(tr(
                        "CHRONO / INSPECTION ARCHIVE"
                    ))}

                </span>

                <h3>

                    ${esc(tr(
                        "Every inspection tells a story."
                    ))}

                </h3>

                <p id="tm-store"></p>

            </div>

            <label for="tm-crab">

                ${esc(tr("Select container"))}

            </label>

            <select id="tm-crab">

                ${[1,2,3,4,5,6,7,8].map(i => `

                    <option value="${i}">

                        ${esc(tr("CRAB"))}

                        ${esc(formatID(i))}

                    </option>

                `).join('')}

            </select>

            <div class="tm-pair">

                <div>

                    <label for="tm-a">

                        ${esc(tr("Earlier record"))}

                    </label>

                    <select id="tm-a"></select>

                    <div
                        id="tm-before"
                        class="tm-card"
                    ></div>

                </div>

                <div>

                    <label for="tm-b">

                        ${esc(tr("Comparison record"))}

                    </label>

                    <select id="tm-b"></select>

                    <div
                        id="tm-after"
                        class="tm-card"
                    ></div>

                </div>

            </div>

            <div class="tm-track">

                <div class="tm-row">

                    <b>

                        ${esc(tr("Travel through time"))}

                    </b>

                    <small id="tm-count"></small>

                </div>

                <input

                    id="tm-range"

                    type="range"

                    min="0"

                    max="0"

                    value="0"

                    aria-label="${esc(tr(
                        "Inspection timeline position"
                    ))}"

                >

                <div class="tm-controls">

                    <button
                        type="button"
                        id="tm-play"
                    >

                        ${esc(tr("▶ Replay timeline"))}

                    </button>

                    <span id="tm-position"></span>

                </div>

            </div>

            <div
                id="tm-delta"
                class="tm-delta"
            ></div>

            <div class="tm-trend">

                <b>

                    ${esc(tr("Weight history · g"))}

                </b>

                <div id="tm-chart"></div>

            </div>

            <p id="tm-note"></p>

            <p id="tm-finding"></p>

        </div>

    `;

    if (panel.parentElement !== overview) {

        overview.append(panel);
    }

    panel.open = wasOpen;

    q('#tm-crab').value = id;

    // Select crab container

    q('#tm-crab').onchange = e => {

        stop();

        id = Number(e.target.value);

        resetPair();

        render();
    };

    // Select earlier record

    q('#tm-a').onchange = e => {

        stop();

        a = Number(e.target.value);

        render();
    };

    // Select comparison record

    q('#tm-b').onchange =
    q('#tm-range').oninput = e => {

        stop();

        b = Number(e.target.value);

        render();
    };

    // Replay timeline

    q('#tm-play').onclick = () => {

        if (playing) {

            stop();

            return;
        }

        b = 0;

        render();

        q('#tm-play').textContent =
            tr("Ⅱ Pause replay");

        playing = setInterval(() => {

            if (b >= series().length - 1) {

                stop();

                return;
            }

            b++;

            render();

        }, 900);
    };

    panel.ontoggle = () => {

        if (!panel.open) {

            stop();
        }
    };

    if (!existed) {

        resetPair();
    }

    render();
}

// ============================================
// 10. AUTOMATIC LANGUAGE UPDATE
// ============================================

document.addEventListener(
    'DOMContentLoaded',
    () => {

        build();

        let previous = lang();

        const languageObserver =
            new MutationObserver(() => {

                const current = lang();

                if (previous !== current) {

                    previous = current;

                    build();
                }
            });

        languageObserver.observe(

            document.documentElement,

            {
                attributes: true,
                attributeFilter: ['lang']
            }
        );

        console.log(
            'SCYVIA X4: Multilingual Time Machine Ready.'
        );
    }
);

})();