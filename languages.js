// ============================================
// SCYVIA X4 V9.9.4
// GLOBAL LANGUAGE ENGINE
// One Robot. One AI. Seven Languages.
// One Language. One Voice.
// ============================================

const SCYVIA_LANGUAGES = {
    en: {
        name: "United Kingdom — English",
        flag: "GB",
        locale: "en-GB"
    },
    ms: {
        name: "Malaysia — Bahasa Melayu",
        flag: "MY",
        locale: "ms-MY"
    },
    zh: {
        name: "China — 简体中文",
        flag: "CN",
        locale: "zh-CN"
    },
    hi: {
        name: "India — हिन्दी",
        flag: "IN",
        locale: "hi-IN"
    },
    ja: {
        name: "Japan — 日本語",
        flag: "JP",
        locale: "ja-JP"
    },
    ko: {
        name: "South Korea — 한국어",
        flag: "KR",
        locale: "ko-KR"
    },
    yue: {
        name: "Hong Kong — 廣東話",
        flag: "HK",
        locale: "zh-HK"
    }
};

// ============================================
// APPLICATION TRANSLATION DATABASE
// ============================================

const SCYVIA_TRANSLATIONS = {

    // ENGLISH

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
        harvestMonitoring: "Harvest Monitoring",
        timeMachine: "Time Machine",
        scanHistory: "Scan History",
        compare: "Compare",
        replay: "Replay",
        weightHistory: "Weight History"
    },

    // BAHASA MELAYU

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
        harvestMonitoring: "Pemantauan Penuaian",
        timeMachine: "Mesin Masa",
        scanHistory: "Sejarah Imbasan",
        compare: "Bandingkan",
        replay: "Main Semula",
        weightHistory: "Sejarah Berat"
    },

    // MANDARIN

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
        harvestMonitoring: "收获监测",
        timeMachine: "时间机器",
        scanHistory: "扫描历史",
        compare: "比较",
        replay: "重播",
        weightHistory: "体重历史"
    },

    // HINDI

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
        harvestMonitoring: "कटाई की निगरानी",
        timeMachine: "समय मशीन",
        scanHistory: "स्कैन इतिहास",
        compare: "तुलना करें",
        replay: "फिर चलाएँ",
        weightHistory: "वजन का इतिहास"
    },

    // JAPANESE

    ja: {
        settings: "設定",
        overview: "概要",
        health: "健康",
        container: "飼育容器",
        feeding: "給餌",
        harvest: "収穫",
        farmOverview: "養殖場の概要",
        totalCrabs: "カニの総数",
        normal: "正常",
        attention: "要注意",
        highRisk: "高リスク",
        molting: "脱皮の可能性",
        waiting: "待機中",
        languageRegion: "言語と地域",
        appLanguage: "アプリの言語",
        voiceLanguage: "音声の言語",
        syncLanguage: "音声とアプリの言語を同期",
        voiceAudio: "音声とオーディオ",
        voiceSpeed: "読み上げ速度",
        voiceVolume: "音量",
        selectVoice: "音声を選択",
        testVoice: "音声テスト",
        notifications: "通知",
        soundAlert: "警報音",
        voiceAlert: "音声警報",
        automaticPopup: "警報の自動ポップアップ",
        warningAnimation: "警報アニメーション",
        displayAppearance: "表示と外観",
        displayMode: "表示モード",
        automatic: "自動",
        desktop: "デスクトップ管制センター",
        mobile: "モバイル監視",
        robot: "Raspberry Pi 端末",
        fullscreen: "全画面",
        farmSettings: "養殖場の設定",
        farmName: "養殖場名",
        ownerName: "所有者名",
        dataSystem: "データとシステム",
        simulation: "シミュレーションモード",
        notConnected: "未接続",
        saveSettings: "設定を保存",
        restoreDefault: "初期設定に戻す",
        close: "閉じる",
        alertCenter: "スマート警報センター",
        recommendedAction: "推奨対応",
        correctiveAction: "是正措置の記録",
        acknowledge: "警報を確認",
        unresolved: "未解決の警報",
        startInspection: "点検開始",
        nextInspection: "次の点検",
        inspectionCompleted: "点検完了",
        populationHealth: "群全体の健康状態",
        activeContainer: "現在の飼育容器",
        aiIntelligence: "AI分析",
        systemConnectivity: "システム接続",
        crabIdentification: "カニの識別",
        growthMonitoring: "成長監視",
        diseaseDetection: "疾病検出",
        moltingDetection: "脱皮検出",
        feedingAnalysis: "給餌分析",
        physicalCondition: "身体状態",
        containerMonitoring: "飼育容器の監視",
        harvestMonitoring: "収穫監視",
        timeMachine: "タイムマシン",
        scanHistory: "スキャン履歴",
        compare: "比較",
        replay: "再生",
        weightHistory: "体重履歴"
    },

    // KOREAN

    ko: {
        settings: "설정",
        overview: "개요",
        health: "건강",
        container: "사육 용기",
        feeding: "급이",
        harvest: "수확",
        farmOverview: "양식장 개요",
        totalCrabs: "전체 게 수",
        normal: "정상",
        attention: "주의 필요",
        highRisk: "고위험",
        molting: "탈피 가능성",
        waiting: "대기 중",
        languageRegion: "언어 및 지역",
        appLanguage: "앱 언어",
        voiceLanguage: "음성 언어",
        syncLanguage: "음성과 앱 언어 동기화",
        voiceAudio: "음성 및 오디오",
        voiceSpeed: "음성 속도",
        voiceVolume: "음량",
        selectVoice: "음성 선택",
        testVoice: "음성 테스트",
        notifications: "알림",
        soundAlert: "경보음",
        voiceAlert: "음성 경보",
        automaticPopup: "자동 경보 팝업",
        warningAnimation: "경보 애니메이션",
        displayAppearance: "화면 및 외관",
        displayMode: "화면 모드",
        automatic: "자동",
        desktop: "데스크톱 관제 센터",
        mobile: "모바일 모니터링",
        robot: "Raspberry Pi 터미널",
        fullscreen: "전체 화면",
        farmSettings: "양식장 설정",
        farmName: "양식장 이름",
        ownerName: "소유자 이름",
        dataSystem: "데이터 및 시스템",
        simulation: "시뮬레이션 모드",
        notConnected: "연결되지 않음",
        saveSettings: "설정 저장",
        restoreDefault: "기본 설정 복원",
        close: "닫기",
        alertCenter: "스마트 경보 센터",
        recommendedAction: "권장 조치",
        correctiveAction: "시정 조치 기록",
        acknowledge: "경보 확인",
        unresolved: "미해결 경보",
        startInspection: "점검 시작",
        nextInspection: "다음 점검",
        inspectionCompleted: "점검 완료",
        populationHealth: "개체군 건강 상태",
        activeContainer: "현재 사육 용기",
        aiIntelligence: "AI 분석",
        systemConnectivity: "시스템 연결",
        crabIdentification: "게 식별",
        growthMonitoring: "성장 모니터링",
        diseaseDetection: "질병 감지",
        moltingDetection: "탈피 감지",
        feedingAnalysis: "급이 분석",
        physicalCondition: "신체 상태",
        containerMonitoring: "사육 용기 모니터링",
        harvestMonitoring: "수확 모니터링",
        timeMachine: "타임머신",
        scanHistory: "스캔 기록",
        compare: "비교",
        replay: "다시 재생",
        weightHistory: "체중 기록"
    },

    // CANTONESE — HONG KONG

    yue: {
        settings: "設定",
        overview: "概覽",
        health: "健康",
        container: "養殖箱",
        feeding: "餵飼",
        harvest: "收成",
        farmOverview: "養殖場概覽",
        totalCrabs: "蟹隻總數",
        normal: "正常",
        attention: "需要留意",
        highRisk: "高風險",
        molting: "可能甩殼",
        waiting: "等候中",
        languageRegion: "語言同地區",
        appLanguage: "應用程式語言",
        voiceLanguage: "語音語言",
        syncLanguage: "語音同應用程式語言同步",
        voiceAudio: "語音同音訊",
        voiceSpeed: "語音速度",
        voiceVolume: "音量",
        selectVoice: "揀選語音",
        testVoice: "測試語音",
        notifications: "通知",
        soundAlert: "警報聲",
        voiceAlert: "語音警報",
        automaticPopup: "自動彈出警報",
        warningAnimation: "警報動畫",
        displayAppearance: "顯示同外觀",
        displayMode: "顯示模式",
        automatic: "自動",
        desktop: "電腦控制中心",
        mobile: "手機監察",
        robot: "Raspberry Pi 終端",
        fullscreen: "全螢幕",
        farmSettings: "養殖場設定",
        farmName: "養殖場名稱",
        ownerName: "場主姓名",
        dataSystem: "數據同系統",
        simulation: "模擬模式",
        notConnected: "未連接",
        saveSettings: "儲存設定",
        restoreDefault: "還原預設設定",
        close: "關閉",
        alertCenter: "智能警報中心",
        recommendedAction: "建議行動",
        correctiveAction: "改善措施記錄",
        acknowledge: "確認警報",
        unresolved: "未處理警報",
        startInspection: "開始檢查",
        nextInspection: "下一次檢查",
        inspectionCompleted: "檢查完成",
        populationHealth: "蟹群健康",
        activeContainer: "目前養殖箱",
        aiIntelligence: "AI分析",
        systemConnectivity: "系統連接",
        crabIdentification: "蟹隻識別",
        growthMonitoring: "生長監察",
        diseaseDetection: "疾病偵測",
        moltingDetection: "甩殼偵測",
        feedingAnalysis: "餵飼分析",
        physicalCondition: "身體狀況",
        containerMonitoring: "養殖箱監察",
        harvestMonitoring: "收成監察",
        timeMachine: "時光機",
        scanHistory: "掃描記錄",
        compare: "比較",
        replay: "重播",
        weightHistory: "體重記錄"
    }
};

// ============================================
// MULTILINGUAL VOICE ALERT MESSAGES
// ============================================

const SCYVIA_VOICE_MESSAGES = {

    en: {
        test: "Voice alert system activated. Your crab monitoring system is ready.",
        attention: "Attention. Crab container number {number}. A possible abnormal condition has been detected. Please check the crab.",
        danger: "Warning. Crab container number {number}. High risk condition detected. Please inspect immediately.",
        molting: "Harvest alert. Crab container number {number}. Possible molting detected. Suspend feeding and check the crab."
    },

    ms: {
        test: "Sistem amaran suara telah diaktifkan. Sistem pemantauan ketam anda sedia digunakan.",
        attention: "Perhatian. Bekas ketam nombor {number}. Kemungkinan keadaan tidak normal dikesan. Sila periksa ketam tersebut.",
        danger: "Amaran. Bekas ketam nombor {number}. Keadaan berisiko tinggi dikesan. Sila lakukan pemeriksaan segera.",
        molting: "Amaran penuaian. Bekas ketam nombor {number}. Kemungkinan proses salin kulit dikesan. Hentikan pemberian makanan sementara dan periksa ketam."
    },

    zh: {
        test: "语音警报系统已启动。螃蟹监测系统已准备就绪。",
        attention: "请注意。{number}号养殖箱的螃蟹可能出现异常。请进行检查。",
        danger: "警告。{number}号养殖箱检测到高风险状况。请立即检查。",
        molting: "收获提醒。{number}号养殖箱的螃蟹可能正在蜕壳。请暂停投喂并检查。"
    },

    hi: {
        test: "आवाज़ चेतावनी प्रणाली सक्रिय है। केकड़ा निगरानी प्रणाली तैयार है।",
        attention: "ध्यान दें। कंटेनर नंबर {number} में केकड़े की स्थिति असामान्य हो सकती है। कृपया जांच करें।",
        danger: "चेतावनी। कंटेनर नंबर {number} में उच्च जोखिम की स्थिति पाई गई है। कृपया तुरंत जांच करें।",
        molting: "कटाई की सूचना। कंटेनर नंबर {number} में केकड़ा संभवतः अपना कवच बदल रहा है। भोजन देना अस्थायी रूप से रोकें और जांच करें।"
    },

    ja: {
        test: "音声警報システムが起動しました。カニの監視システムは準備完了です。",
        attention: "注意。{number}番の飼育容器で異常の可能性が検出されました。カニを確認してください。",
        danger: "警告。{number}番の飼育容器で高リスクの状態が検出されました。直ちに点検してください。",
        molting: "収穫警報。{number}番の飼育容器で脱皮の可能性が検出されました。給餌を一時停止し、カニを確認してください。"
    },

    ko: {
        test: "음성 경보 시스템이 활성화되었습니다. 게 모니터링 시스템이 준비되었습니다.",
        attention: "주의. {number}번 사육 용기에서 이상 상태의 가능성이 감지되었습니다. 게를 확인해 주세요.",
        danger: "경고. {number}번 사육 용기에서 고위험 상태가 감지되었습니다. 즉시 점검해 주세요.",
        molting: "수확 알림. {number}번 사육 용기에서 탈피 가능성이 감지되었습니다. 급이를 잠시 중단하고 게를 확인해 주세요."
    },

    yue: {
        test: "語音警報系統已經啟動。蟹隻監察系統準備就緒。",
        attention: "請留意。{number}號養殖箱嘅蟹隻可能出現異常。請檢查蟹隻。",
        danger: "警告。{number}號養殖箱偵測到高風險狀況。請即刻檢查。",
        molting: "收成提示。{number}號養殖箱嘅蟹隻可能正在甩殼。請暫停餵飼並檢查蟹隻。"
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

    zh: [
        "", "一", "二", "三", "四",
        "五", "六", "七", "八"
    ],

    hi: [
        "", "एक", "दो", "तीन", "चार",
        "पाँच", "छह", "सात", "आठ"
    ],

    ja: [
        "", "いち", "に", "さん", "よん",
        "ご", "ろく", "なな", "はち"
    ],

    ko: [
        "", "일", "이", "삼", "사",
        "오", "육", "칠", "팔"
    ],

    yue: [
        "", "一", "二", "三", "四",
        "五", "六", "七", "八"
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

// ============================================
// SYSTEM READY
// ============================================

console.log(
    "SCYVIA X4 V9.9.4: Global Language Engine loaded."
);