
// ============================================
// SCYVIA X4 V8
// GLOBAL LANGUAGE ENGINE
// One Robot. One AI. Six Languages.
// ============================================

const SCYVIA_LANGUAGES = {

    en: {
        name: "English",
        flag: "🇬🇧",
        locale: "en-GB"
    },

    ms: {
        name: "Bahasa Melayu",
        flag: "🇲🇾",
        locale: "ms-MY"
    },

    th: {
        name: "ภาษาไทย",
        flag: "🇹🇭",
        locale: "th-TH"
    },

    zh: {
        name: "简体中文",
        flag: "🇨🇳",
        locale: "zh-CN"
    },

    id: {
        name: "Bahasa Indonesia",
        flag: "🇮🇩",
        locale: "id-ID"
    },

    hi: {
        name: "हिन्दी",
        flag: "🇮🇳",
        locale: "hi-IN"
    }

};

// ============================================
// APPLICATION TRANSLATION DATABASE
// ============================================

const SCYVIA_TRANSLATIONS = {

    // ========================================
    // ENGLISH
    // ========================================

    en: {

        settings: "Settings",
        overview: "Overview",
        health: "Health",
        container: "Container",
        feeding: "Feeding",
        harvest: "Harvest",

        farmOverview: "Farm Overview",
        totalCrabs: "Total Crabs",
        normal: "Normal",
        attention: "Attention Required",
        highRisk: "High Risk",
        molting: "Possible Molting",
        waiting: "Waiting",

        languageRegion: "Language & Region",
        appLanguage: "App Language",
        voiceLanguage: "Voice Language",
        syncLanguage: "Sync voice with app language",

        voiceAudio: "Voice & Audio",
        voiceSpeed: "Voice Speed",
        voiceVolume: "Voice Volume",
        selectVoice: "Select Voice",
        testVoice: "Test Voice",

        notifications: "Notifications",
        soundAlert: "Sound Alert",
        voiceAlert: "Voice Alert",
        automaticPopup: "Automatic Alert Pop-up",
        warningAnimation: "Warning Animation",

        displayAppearance: "Display & Appearance",
        displayMode: "Display Mode",
        automatic: "Automatic",
        desktop: "Desktop Command Center",
        mobile: "Mobile Monitoring",
        robot: "Raspberry Pi Terminal",
        fullscreen: "Fullscreen",

        farmSettings: "Farm Settings",
        farmName: "Farm Name",
        ownerName: "Owner Name",

        dataSystem: "Data & System",
        simulation: "Simulation Mode",
        notConnected: "Not Connected",

        saveSettings: "Save Settings",
        restoreDefault: "Restore Default Settings",
        close: "Close",

        alertCenter: "Smart Alert Center",
        recommendedAction: "Recommended Action",
        correctiveAction: "Corrective Action Record",
        acknowledge: "Acknowledge Alert",
        unresolved: "Unresolved Alerts",

        startInspection: "Start Inspection",
        nextInspection: "Next Inspection",
        inspectionCompleted: "Inspection Completed",
        populationHealth: "Population Health",
        activeContainer: "Active Container",
        aiIntelligence: "AI Intelligence",
        systemConnectivity: "System Connectivity",

        crabIdentification: "Crab Identification",
        growthMonitoring: "Growth Monitoring",
        diseaseDetection: "Disease Detection",
        moltingDetection: "Molting Detection",
        feedingAnalysis: "Feeding Analysis",
        physicalCondition: "Physical Condition",
        containerMonitoring: "Container Monitoring",
        harvestMonitoring: "Harvest Monitoring"

    },

    // ========================================
    // BAHASA MELAYU
    // ========================================

    ms: {

        settings: "Tetapan",
        overview: "Ringkasan",
        health: "Kesihatan",
        container: "Bekas",
        feeding: "Pemakanan",
        harvest: "Penuaian",

        farmOverview: "Ringkasan Ladang",
        totalCrabs: "Jumlah Ketam",
        normal: "Normal",
        attention: "Perhatian Diperlukan",
        highRisk: "Risiko Tinggi",
        molting: "Kemungkinan Bersalin Kulit",
        waiting: "Menunggu",

        languageRegion: "Bahasa dan Wilayah",
        appLanguage: "Bahasa Aplikasi",
        voiceLanguage: "Bahasa Suara",
        syncLanguage: "Selaraskan suara dengan bahasa aplikasi",

        voiceAudio: "Suara dan Audio",
        voiceSpeed: "Kelajuan Suara",
        voiceVolume: "Kelantangan Suara",
        selectVoice: "Pilih Suara",
        testVoice: "Uji Suara",

        notifications: "Notifikasi",
        soundAlert: "Bunyi Amaran",
        voiceAlert: "Amaran Suara",
        automaticPopup: "Tetingkap Amaran Automatik",
        warningAnimation: "Animasi Amaran",

        displayAppearance: "Paparan dan Penampilan",
        displayMode: "Mod Paparan",
        automatic: "Automatik",
        desktop: "Pusat Kawalan Komputer",
        mobile: "Pemantauan Telefon",
        robot: "Terminal Raspberry Pi",
        fullscreen: "Skrin Penuh",

        farmSettings: "Tetapan Ladang",
        farmName: "Nama Ladang",
        ownerName: "Nama Pemilik",

        dataSystem: "Data dan Sistem",
        simulation: "Mod Simulasi",
        notConnected: "Tidak Bersambung",

        saveSettings: "Simpan Tetapan",
        restoreDefault: "Pulihkan Tetapan Asal",
        close: "Tutup",

        alertCenter: "Pusat Amaran Pintar",
        recommendedAction: "Cadangan Tindakan",
        correctiveAction: "Rekod Tindakan Pembetulan",
        acknowledge: "Sahkan Penerimaan Amaran",
        unresolved: "Amaran Belum Selesai",

        startInspection: "Mulakan Pemeriksaan",
        nextInspection: "Pemeriksaan Seterusnya",
        inspectionCompleted: "Pemeriksaan Selesai",
        populationHealth: "Kesihatan Populasi",
        activeContainer: "Bekas Aktif",
        aiIntelligence: "Analisis AI",
        systemConnectivity: "Sambungan Sistem",

        crabIdentification: "Pengenalpastian Ketam",
        growthMonitoring: "Pemantauan Pertumbuhan",
        diseaseDetection: "Pengesanan Penyakit",
        moltingDetection: "Pengesanan Salin Kulit",
        feedingAnalysis: "Analisis Pemakanan",
        physicalCondition: "Keadaan Fizikal",
        containerMonitoring: "Pemantauan Bekas",
        harvestMonitoring: "Pemantauan Penuaian"

    },

    // ========================================
    // THAI
    // ========================================

    th: {

        settings: "การตั้งค่า",
        overview: "ภาพรวม",
        health: "สุขภาพ",
        container: "กล่องเลี้ยง",
        feeding: "ให้อาหาร",
        harvest: "เก็บเกี่ยว",

        farmOverview: "ภาพรวมฟาร์ม",
        totalCrabs: "จำนวนปูทั้งหมด",
        normal: "ปกติ",
        attention: "ต้องเฝ้าระวัง",
        highRisk: "ความเสี่ยงสูง",
        molting: "อาจกำลังลอกคราบ",
        waiting: "กำลังรอ",

        languageRegion: "ภาษาและภูมิภาค",
        appLanguage: "ภาษาแอป",
        voiceLanguage: "ภาษาเสียง",
        syncLanguage: "ใช้ภาษาเสียงเดียวกับแอป",

        voiceAudio: "เสียงและระบบเสียง",
        voiceSpeed: "ความเร็วเสียง",
        voiceVolume: "ระดับเสียง",
        selectVoice: "เลือกเสียง",
        testVoice: "ทดสอบเสียง",

        notifications: "การแจ้งเตือน",
        soundAlert: "เสียงเตือน",
        voiceAlert: "เสียงพูดแจ้งเตือน",
        automaticPopup: "หน้าต่างแจ้งเตือนอัตโนมัติ",
        warningAnimation: "ภาพเคลื่อนไหวเตือนภัย",

        displayAppearance: "การแสดงผล",
        displayMode: "โหมดการแสดงผล",
        automatic: "อัตโนมัติ",
        desktop: "โหมดคอมพิวเตอร์",
        mobile: "โหมดมือถือ",
        robot: "เทอร์มินัล Raspberry Pi",
        fullscreen: "เต็มหน้าจอ",

        farmSettings: "การตั้งค่าฟาร์ม",
        farmName: "ชื่อฟาร์ม",
        ownerName: "ชื่อเจ้าของ",

        dataSystem: "ข้อมูลและระบบ",
        simulation: "โหมดจำลอง",
        notConnected: "ไม่ได้เชื่อมต่อ",

        saveSettings: "บันทึกการตั้งค่า",
        restoreDefault: "คืนค่าเริ่มต้น",
        close: "ปิด",

        alertCenter: "ศูนย์แจ้งเตือนอัจฉริยะ",
        recommendedAction: "คำแนะนำในการดำเนินการ",
        correctiveAction: "บันทึกการแก้ไข",
        acknowledge: "รับทราบการแจ้งเตือน",
        unresolved: "การแจ้งเตือนที่ยังไม่แก้ไข",

        startInspection: "เริ่มตรวจสอบ",
        nextInspection: "ตรวจสอบถัดไป",
        inspectionCompleted: "ตรวจสอบเสร็จสิ้น",
        populationHealth: "สุขภาพของประชากรปู",
        activeContainer: "กล่องที่กำลังตรวจสอบ",
        aiIntelligence: "การวิเคราะห์ AI",
        systemConnectivity: "การเชื่อมต่อระบบ",

        crabIdentification: "การระบุชนิดปู",
        growthMonitoring: "ติดตามการเจริญเติบโต",
        diseaseDetection: "ตรวจหาโรค",
        moltingDetection: "ตรวจหาการลอกคราบ",
        feedingAnalysis: "วิเคราะห์การให้อาหาร",
        physicalCondition: "สภาพร่างกาย",
        containerMonitoring: "ตรวจสอบกล่องเลี้ยง",
        harvestMonitoring: "ติดตามการเก็บเกี่ยว"

    },

    // ========================================
    // MANDARIN — SIMPLIFIED CHINESE
    // ========================================

    zh: {

        settings: "设置",
        overview: "概览",
        health: "健康",
        container: "养殖箱",
        feeding: "投喂",
        harvest: "收获",

        farmOverview: "养殖场概览",
        totalCrabs: "螃蟹总数",
        normal: "正常",
        attention: "需要关注",
        highRisk: "高风险",
        molting: "可能正在蜕壳",
        waiting: "等待中",

        languageRegion: "语言和地区",
        appLanguage: "应用语言",
        voiceLanguage: "语音语言",
        syncLanguage: "语音与应用语言同步",

        voiceAudio: "语音和音频",
        voiceSpeed: "语音速度",
        voiceVolume: "语音音量",
        selectVoice: "选择语音",
        testVoice: "测试语音",

        notifications: "通知",
        soundAlert: "声音警报",
        voiceAlert: "语音警报",
        automaticPopup: "自动弹出警报",
        warningAnimation: "警报动画",

        displayAppearance: "显示与外观",
        displayMode: "显示模式",
        automatic: "自动",
        desktop: "电脑控制中心",
        mobile: "手机监控",
        robot: "Raspberry Pi 终端",
        fullscreen: "全屏",

        farmSettings: "养殖场设置",
        farmName: "养殖场名称",
        ownerName: "业主姓名",

        dataSystem: "数据和系统",
        simulation: "模拟模式",
        notConnected: "未连接",

        saveSettings: "保存设置",
        restoreDefault: "恢复默认设置",
        close: "关闭",

        alertCenter: "智能警报中心",
        recommendedAction: "建议措施",
        correctiveAction: "处理措施记录",
        acknowledge: "确认收到警报",
        unresolved: "未处理警报",

        startInspection: "开始检查",
        nextInspection: "下一次检查",
        inspectionCompleted: "检查完成",
        populationHealth: "群体健康",
        activeContainer: "当前养殖箱",
        aiIntelligence: "人工智能分析",
        systemConnectivity: "系统连接",

        crabIdentification: "螃蟹识别",
        growthMonitoring: "生长监测",
        diseaseDetection: "疾病检测",
        moltingDetection: "蜕壳检测",
        feedingAnalysis: "投喂分析",
        physicalCondition: "身体状况",
        containerMonitoring: "养殖箱监测",
        harvestMonitoring: "收获监测"

    },

    // ========================================
    // BAHASA INDONESIA
    // ========================================

    id: {

        settings: "Pengaturan",
        overview: "Ringkasan",
        health: "Kesehatan",
        container: "Wadah",
        feeding: "Pakan",
        harvest: "Panen",

        farmOverview: "Ringkasan Budidaya",
        totalCrabs: "Jumlah Kepiting",
        normal: "Normal",
        attention: "Perlu Perhatian",
        highRisk: "Risiko Tinggi",
        molting: "Kemungkinan Ganti Kulit",
        waiting: "Menunggu",

        languageRegion: "Bahasa dan Wilayah",
        appLanguage: "Bahasa Aplikasi",
        voiceLanguage: "Bahasa Suara",
        syncLanguage: "Samakan suara dengan bahasa aplikasi",

        voiceAudio: "Suara dan Audio",
        voiceSpeed: "Kecepatan Suara",
        voiceVolume: "Volume Suara",
        selectVoice: "Pilih Suara",
        testVoice: "Uji Suara",

        notifications: "Notifikasi",
        soundAlert: "Bunyi Peringatan",
        voiceAlert: "Peringatan Suara",
        automaticPopup: "Peringatan Pop-up Otomatis",
        warningAnimation: "Animasi Peringatan",

        displayAppearance: "Tampilan",
        displayMode: "Mode Tampilan",
        automatic: "Otomatis",
        desktop: "Pusat Kontrol Komputer",
        mobile: "Pemantauan Ponsel",
        robot: "Terminal Raspberry Pi",
        fullscreen: "Layar Penuh",

        farmSettings: "Pengaturan Budidaya",
        farmName: "Nama Usaha Budidaya",
        ownerName: "Nama Pemilik",

        dataSystem: "Data dan Sistem",
        simulation: "Mode Simulasi",
        notConnected: "Tidak Terhubung",

        saveSettings: "Simpan Pengaturan",
        restoreDefault: "Pulihkan Pengaturan Awal",
        close: "Tutup",

        alertCenter: "Pusat Peringatan Pintar",
        recommendedAction: "Tindakan yang Disarankan",
        correctiveAction: "Catatan Tindakan Perbaikan",
        acknowledge: "Konfirmasi Peringatan",
        unresolved: "Peringatan Belum Selesai",

        startInspection: "Mulai Pemeriksaan",
        nextInspection: "Pemeriksaan Berikutnya",
        inspectionCompleted: "Pemeriksaan Selesai",
        populationHealth: "Kesehatan Populasi",
        activeContainer: "Wadah Aktif",
        aiIntelligence: "Analisis AI",
        systemConnectivity: "Koneksi Sistem",

        crabIdentification: "Identifikasi Kepiting",
        growthMonitoring: "Pemantauan Pertumbuhan",
        diseaseDetection: "Deteksi Penyakit",
        moltingDetection: "Deteksi Ganti Kulit",
        feedingAnalysis: "Analisis Pakan",
        physicalCondition: "Kondisi Fisik",
        containerMonitoring: "Pemantauan Wadah",
        harvestMonitoring: "Pemantauan Panen"

    },

    // ========================================
    // HINDI — INDIA
    // ========================================

    hi: {

        settings: "सेटिंग्स",
        overview: "अवलोकन",
        health: "स्वास्थ्य",
        container: "कंटेनर",
        feeding: "आहार",
        harvest: "कटाई",

        farmOverview: "फार्म का अवलोकन",
        totalCrabs: "कुल केकड़े",
        normal: "सामान्य",
        attention: "ध्यान आवश्यक",
        highRisk: "उच्च जोखिम",
        molting: "संभावित कवच परिवर्तन",
        waiting: "प्रतीक्षा",

        languageRegion: "भाषा और क्षेत्र",
        appLanguage: "ऐप की भाषा",
        voiceLanguage: "आवाज़ की भाषा",
        syncLanguage: "आवाज़ और ऐप की भाषा समान रखें",

        voiceAudio: "आवाज़ और ऑडियो",
        voiceSpeed: "आवाज़ की गति",
        voiceVolume: "आवाज़ का स्तर",
        selectVoice: "आवाज़ चुनें",
        testVoice: "आवाज़ का परीक्षण",

        notifications: "सूचनाएँ",
        soundAlert: "ध्वनि चेतावनी",
        voiceAlert: "आवाज़ चेतावनी",
        automaticPopup: "स्वचालित चेतावनी",
        warningAnimation: "चेतावनी एनीमेशन",

        displayAppearance: "प्रदर्शन और स्वरूप",
        displayMode: "प्रदर्शन मोड",
        automatic: "स्वचालित",
        desktop: "कंप्यूटर नियंत्रण केंद्र",
        mobile: "मोबाइल निगरानी",
        robot: "Raspberry Pi टर्मिनल",
        fullscreen: "पूर्ण स्क्रीन",

        farmSettings: "फार्म सेटिंग्स",
        farmName: "फार्म का नाम",
        ownerName: "मालिक का नाम",

        dataSystem: "डेटा और सिस्टम",
        simulation: "सिमुलेशन मोड",
        notConnected: "कनेक्ट नहीं है",

        saveSettings: "सेटिंग्स सहेजें",
        restoreDefault: "डिफ़ॉल्ट सेटिंग्स बहाल करें",
        close: "बंद करें",

        alertCenter: "स्मार्ट चेतावनी केंद्र",
        recommendedAction: "अनुशंसित कार्रवाई",
        correctiveAction: "सुधारात्मक कार्रवाई का रिकॉर्ड",
        acknowledge: "चेतावनी स्वीकार करें",
        unresolved: "अनसुलझी चेतावनियाँ",

        startInspection: "निरीक्षण शुरू करें",
        nextInspection: "अगला निरीक्षण",
        inspectionCompleted: "निरीक्षण पूरा हुआ",
        populationHealth: "समूह का स्वास्थ्य",
        activeContainer: "सक्रिय कंटेनर",
        aiIntelligence: "AI विश्लेषण",
        systemConnectivity: "सिस्टम कनेक्टिविटी",

        crabIdentification: "केकड़े की पहचान",
        growthMonitoring: "विकास की निगरानी",
        diseaseDetection: "रोग का पता लगाना",
        moltingDetection: "कवच परिवर्तन का पता लगाना",
        feedingAnalysis: "आहार विश्लेषण",
        physicalCondition: "शारीरिक स्थिति",
        containerMonitoring: "कंटेनर की निगरानी",
        harvestMonitoring: "कटाई की निगरानी"

    }

};

// ============================================
// MULTILINGUAL VOICE ALERT MESSAGES
// ============================================

const SCYVIA_VOICE_MESSAGES = {

    en: {

        test:
            "Voice alert system activated. Your crab monitoring system is ready.",

        attention:
            "Attention. Crab container number {number}. A possible abnormal condition has been detected. Please check the crab.",

        danger:
            "Warning. Crab container number {number}. High risk condition detected. Please inspect immediately.",

        molting:
            "Harvest alert. Crab container number {number}. Possible molting detected. Suspend feeding and check the crab."

    },

    ms: {

        test:
            "Sistem amaran suara telah diaktifkan. Sistem pemantauan ketam anda sedia digunakan.",

        attention:
            "Perhatian. Bekas ketam nombor {number}. Kemungkinan keadaan tidak normal dikesan. Sila periksa ketam tersebut.",

        danger:
            "Amaran. Bekas ketam nombor {number}. Keadaan berisiko tinggi dikesan. Sila lakukan pemeriksaan segera.",

        molting:
            "Amaran penuaian. Bekas ketam nombor {number}. Kemungkinan proses salin kulit dikesan. Hentikan pemberian makanan sementara dan periksa ketam."

    },

    th: {

        test:
            "เปิดใช้งานระบบแจ้งเตือนด้วยเสียงแล้ว ระบบตรวจสอบปูพร้อมใช้งาน",

        attention:
            "โปรดทราบ ปูในกล่องหมายเลข {number} อาจมีความผิดปกติ กรุณาตรวจสอบ",

        danger:
            "คำเตือน ปูในกล่องหมายเลข {number} มีความเสี่ยงสูง กรุณาตรวจสอบทันที",

        molting:
            "แจ้งเตือนการเก็บเกี่ยว ปูในกล่องหมายเลข {number} อาจกำลังลอกคราบ กรุณาหยุดให้อาหารชั่วคราวและตรวจสอบ"

    },

    zh: {

        test:
            "语音警报系统已启动。螃蟹监测系统已准备就绪。",

        attention:
            "请注意。{number}号养殖箱的螃蟹可能出现异常。请进行检查。",

        danger:
            "警告。{number}号养殖箱检测到高风险状况。请立即检查。",

        molting:
            "收获提醒。{number}号养殖箱的螃蟹可能正在蜕壳。请暂停投喂并检查。"

    },

    id: {

        test:
            "Sistem peringatan suara telah diaktifkan. Sistem pemantauan kepiting siap digunakan.",

        attention:
            "Perhatian. Wadah kepiting nomor {number}. Terdeteksi kemungkinan kondisi abnormal. Silakan periksa kepiting.",

        danger:
            "Peringatan. Wadah kepiting nomor {number}. Terdeteksi kondisi berisiko tinggi. Segera lakukan pemeriksaan.",

        molting:
            "Peringatan panen. Wadah kepiting nomor {number}. Kemungkinan ganti kulit terdeteksi. Hentikan pemberian pakan sementara dan periksa kepiting."

    },

    hi: {

        test:
            "आवाज़ चेतावनी प्रणाली सक्रिय है। केकड़ा निगरानी प्रणाली तैयार है।",

        attention:
            "ध्यान दें। कंटेनर नंबर {number} में केकड़े की स्थिति असामान्य हो सकती है। कृपया जांच करें।",

        danger:
            "चेतावनी। कंटेनर नंबर {number} में उच्च जोखिम की स्थिति पाई गई है। कृपया तुरंत जांच करें।",

        molting:
            "कटाई की सूचना। कंटेनर नंबर {number} में केकड़ा संभवतः अपना कवच बदल रहा है। भोजन देना अस्थायी रूप से रोकें और जांच करें।"

    }

};

// ============================================
// NUMBER PRONUNCIATION DATABASE
// ============================================

const SCYVIA_SPOKEN_NUMBERS = {

    en: [
        "", "one", "two", "three", "four",
        "five", "six", "seven", "eight"
    ],

    ms: [
        "", "satu", "dua", "tiga", "empat",
        "lima", "enam", "tujuh", "lapan"
    ],

    th: [
        "", "หนึ่ง", "สอง", "สาม", "สี่",
        "ห้า", "หก", "เจ็ด", "แปด"
    ],

    zh: [
        "", "一", "二", "三", "四",
        "五", "六", "七", "八"
    ],

    id: [
        "", "satu", "dua", "tiga", "empat",
        "lima", "enam", "tujuh", "delapan"
    ],

    hi: [
        "", "एक", "दो", "तीन", "चार",
        "पाँच", "छह", "सात", "आठ"
    ]

};

// ============================================
// TRANSLATION ENGINE
// ============================================

function scyviaTranslate(key, language = "en") {

    const dictionary =
        SCYVIA_TRANSLATIONS[language] ||
        SCYVIA_TRANSLATIONS.en;

    return dictionary[key] ||
           SCYVIA_TRANSLATIONS.en[key] ||
           key;
}

// ============================================
// VOICE MESSAGE ENGINE
// ============================================

function scyviaVoiceMessage(
    type,
    containerID,
    language = "en"
) {

    const dictionary =
        SCYVIA_VOICE_MESSAGES[language] ||
        SCYVIA_VOICE_MESSAGES.en;

    const numbers =
        SCYVIA_SPOKEN_NUMBERS[language] ||
        SCYVIA_SPOKEN_NUMBERS.en;

    const number =
        numbers[containerID] ||
        String(containerID);

    const message =
        dictionary[type] ||
        dictionary.attention;

    return message.replace(
        "{number}",
        number
    );
}

console.log(
    "SCYVIA X4: Global Language Engine loaded."
);
