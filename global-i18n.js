const SCYVIA_EXTRA = [["SMART AQUACULTURE", "AKUAKULTUR PINTAR", "การเพาะเลี้ยงสัตว์น้ำอัจฉริยะ", "智能水产养殖", "AKUAKULTUR CERDAS", "स्मार्ट जलीय कृषि"], ["Smarter Monitoring. Healthier Crabs.", "Pemantauan Pintar. Ketam Lebih Sihat.", "ตรวจสอบอย่างชาญฉลาด ปูสุขภาพดีขึ้น", "智能监测，螃蟹更健康", "Pemantauan Cerdas. Kepiting Lebih Sehat.", "स्मार्ट निगरानी। स्वस्थ केकड़े।"], ["TOTAL MONITORED CRABS", "JUMLAH KETAM DIPANTAU", "จำนวนปูที่ติดตาม", "监测螃蟹总数", "JUMLAH KEPITING DIPANTAU", "निगरानी में कुल केकड़े"], ["Attention", "Perhatian", "เฝ้าระวัง", "需关注", "Perhatian", "ध्यान दें"], ["Molting", "Salin kulit", "ลอกคราบ", "蜕壳", "Ganti kulit", "कवच परिवर्तन"], ["No visible abnormalities", "Tiada keabnormalan yang kelihatan", "ไม่พบความผิดปกติที่มองเห็น", "未见明显异常", "Tidak terlihat kelainan", "कोई स्पष्ट असामान्यता नहीं"], ["Further inspection required", "Pemeriksaan lanjut diperlukan", "ต้องตรวจสอบเพิ่มเติม", "需要进一步检查", "Perlu pemeriksaan lanjutan", "अतिरिक्त निरीक्षण आवश्यक"], ["Priority assessment", "Penilaian keutamaan", "ต้องประเมินก่อน", "优先评估", "Penilaian prioritas", "प्राथमिक मूल्यांकन"], ["Potential soft-shell", "Kemungkinan kulit lembut", "อาจเป็นปูนิ่ม", "可能为软壳蟹", "Kemungkinan cangkang lunak", "संभावित नरम कवच"], ["Live ArUco Tracking", "Penjejakan ArUco Langsung", "ติดตาม ArUco แบบสด", "实时 ArUco 跟踪", "Pelacakan ArUco Langsung", "लाइव ArUco ट्रैकिंग"], ["Active Zone", "Zon Aktif", "โซนปัจจุบัน", "当前区域", "Zona Aktif", "सक्रिय क्षेत्र"], ["Actuator", "Penggerak", "ตัวขับเคลื่อน", "执行器", "Aktuator", "एक्चुएटर"], ["Standby", "Sedia", "พร้อมทำงาน", "待机", "Siaga", "स्टैंडबाय"], ["Pending", "Belum diperiksa", "รอตรวจสอบ", "待检查", "Menunggu", "लंबित"], ["Not inspected", "Belum diperiksa", "ยังไม่ได้ตรวจ", "尚未检查", "Belum diperiksa", "निरीक्षण नहीं हुआ"], ["Scanned", "Telah diimbas", "สแกนแล้ว", "已扫描", "Sudah dipindai", "स्कैन किया गया"], ["ArUco Detected", "ArUco Dikesan", "ตรวจพบ ArUco", "检测到 ArUco", "ArUco Terdeteksi", "ArUco का पता चला"], ["NEXT OPERATION", "OPERASI SETERUSNYA", "ขั้นตอนถัดไป", "下一步操作", "OPERASI BERIKUTNYA", "अगली प्रक्रिया"], ["Inspection Progress", "Kemajuan Pemeriksaan", "ความคืบหน้าการตรวจสอบ", "检查进度", "Progres Pemeriksaan", "निरीक्षण की प्रगति"], ["Scan Next Container", "Imbas Bekas Seterusnya", "สแกนกล่องถัดไป", "扫描下一个养殖箱", "Pindai Wadah Berikutnya", "अगला कंटेनर स्कैन करें"], ["Reset", "Tetapkan Semula", "รีเซ็ต", "重置", "Atur Ulang", "रीसेट"], ["Health Intelligence", "Analisis Kesihatan", "วิเคราะห์สุขภาพ", "健康分析", "Analisis Kesehatan", "स्वास्थ्य विश्लेषण"], ["Crab Homestay", "Bekas Ketam", "กล่องเลี้ยงปู", "螃蟹养殖箱", "Wadah Kepiting", "केकड़ा पालन कंटेनर"], ["Feeding Management", "Pengurusan Pemakanan", "จัดการการให้อาหาร", "投喂管理", "Manajemen Pakan", "आहार प्रबंधन"], ["Harvest Intelligence", "Analisis Penuaian", "วิเคราะห์การเก็บเกี่ยว", "收获分析", "Analisis Panen", "कटाई विश्लेषण"], ["Estimated Weight", "Anggaran Berat", "น้ำหนักโดยประมาณ", "估计重量", "Perkiraan Berat", "अनुमानित वजन"], ["Carapace Width", "Lebar Cangkerang", "ความกว้างกระดอง", "甲壳宽度", "Lebar Karapas", "कवच की चौड़ाई"], ["Carapace Length", "Panjang Cangkerang", "ความยาวกระดอง", "甲壳长度", "Panjang Karapas", "कवच की लंबाई"], ["Feeding Decision", "Keputusan Pemakanan", "การตัดสินใจให้อาหาร", "投喂决定", "Keputusan Pakan", "आहार निर्णय"], ["FEED", "BERI MAKANAN", "ให้อาหาร", "投喂", "BERI PAKAN", "भोजन दें"], ["REVIEW", "SEMAK", "ตรวจสอบก่อน", "待复核", "TINJAU", "समीक्षा करें"], ["SKIP", "LANGKAU", "งดให้อาหาร", "暂停投喂", "LEWATI", "भोजन रोकें"], ["Harvest Alert", "Amaran Penuaian", "แจ้งเตือนการเก็บเกี่ยว", "收获提醒", "Peringatan Panen", "कटाई सूचना"], ["Inspect Promptly", "Periksa Segera", "ตรวจสอบทันที", "尽快检查", "Segera Periksa", "शीघ्र निरीक्षण करें"], ["Monitor", "Pantau", "เฝ้าดู", "监测", "Pantau", "निगरानी करें"], ["Small", "Kecil", "เล็ก", "小", "Kecil", "छोटा"], ["Medium", "Sederhana", "กลาง", "中", "Sedang", "मध्यम"], ["Large", "Besar", "ใหญ่", "大", "Besar", "बड़ा"], ["Species", "Spesies", "ชนิด", "物种", "Spesies", "प्रजाति"], ["Crab Count", "Bilangan Ketam", "จำนวนปู", "螃蟹数量", "Jumlah Kepiting", "केकड़ों की संख्या"], ["Sex", "Jantina", "เพศ", "性别", "Jenis Kelamin", "लिंग"], ["Not verified", "Belum disahkan", "ยังไม่ยืนยัน", "未确认", "Belum diverifikasi", "पुष्टि नहीं हुई"], ["Size", "Saiz", "ขนาด", "大小", "Ukuran", "आकार"], ["Eyes", "Mata", "ตา", "眼睛", "Mata", "आँखें"], ["Posture", "Postur", "ท่าทาง", "姿态", "Postur", "मुद्रा"], ["Normal (demo)", "Normal (demo)", "ปกติ (จำลอง)", "正常（演示）", "Normal (demo)", "सामान्य (डेमो)"], ["Container ID", "ID Bekas", "รหัสกล่อง", "养殖箱编号", "ID Wadah", "कंटेनर आईडी"], ["Visible Object Count", "Bilangan Objek Kelihatan", "จำนวนวัตถุที่มองเห็น", "可见物体数量", "Jumlah Objek Terlihat", "दिखाई देने वाली वस्तुओं की संख्या"], ["Other Animals", "Haiwan Lain", "สัตว์อื่น", "其他动物", "Hewan Lain", "अन्य जीव"], ["Foreign Objects", "Objek Asing", "วัตถุแปลกปลอม", "异物", "Benda Asing", "बाहरी वस्तुएँ"], ["Food Leftover", "Sisa Makanan", "อาหารเหลือ", "剩余饲料", "Sisa Pakan", "बचा हुआ भोजन"], ["Visible Water Condition", "Keadaan Air Kelihatan", "สภาพน้ำที่มองเห็น", "可见水况", "Kondisi Air Terlihat", "दिखाई देने वाली जल स्थिति"], ["Dirt", "Kotoran", "สิ่งสกปรก", "污物", "Kotoran", "गंदगी"], ["Obstruction", "Halangan", "สิ่งกีดขวาง", "障碍物", "Hambatan", "अवरोध"], ["Flap Status", "Status Pintu Bekas", "สถานะฝาปิด", "箱门状态", "Status Pintu Wadah", "ढक्कन की स्थिति"], ["None detected", "Tiada dikesan", "ไม่พบ", "未检测到", "Tidak terdeteksi", "कुछ नहीं मिला"], ["Low", "Rendah", "ต่ำ", "低", "Rendah", "कम"], ["Clear (demo)", "Jernih (demo)", "ใส (จำลอง)", "清澈（演示）", "Jernih (demo)", "साफ़ (डेमो)"], ["Example Feed Amount", "Contoh Kuantiti Makanan", "ตัวอย่างปริมาณอาหาร", "示例投喂量", "Contoh Jumlah Pakan", "उदाहरण भोजन मात्रा"], ["Food Presence", "Kehadiran Makanan", "อาหารที่มีอยู่", "饲料存在情况", "Keberadaan Pakan", "भोजन की मौजूदगी"], ["Estimated Leftovers", "Anggaran Sisa", "อาหารเหลือโดยประมาณ", "估计剩余饲料", "Perkiraan Sisa Pakan", "अनुमानित बचा भोजन"], ["Feeder Rotations", "Putaran Pemberi Makanan", "รอบเครื่องให้อาหาร", "投喂器转数", "Putaran Pemberi Pakan", "फीडर के चक्कर"], ["Calibration required", "Penentukuran diperlukan", "ต้องสอบเทียบ", "需要校准", "Perlu kalibrasi", "कैलिब्रेशन आवश्यक"], ["Feeding Reason", "Sebab Pemakanan", "เหตุผลการให้อาหาร", "投喂原因", "Alasan Pakan", "आहार का कारण"], ["Dispensing Status", "Status Pengeluaran Makanan", "สถานะการจ่ายอาหาร", "出料状态", "Status Penyaluran Pakan", "भोजन वितरण की स्थिति"], ["Estimated Width", "Anggaran Lebar", "ความกว้างโดยประมาณ", "估计宽度", "Perkiraan Lebar", "अनुमानित चौड़ाई"], ["Estimated Length", "Anggaran Panjang", "ความยาวโดยประมาณ", "估计长度", "Perkiraan Panjang", "अनुमानित लंबाई"], ["Soft-shell Possibility", "Kemungkinan Kulit Lembut", "โอกาสเป็นปูนิ่ม", "软壳可能性", "Kemungkinan Cangkang Lunak", "नरम कवच की संभावना"], ["Harvest Recommendation", "Cadangan Penuaian", "คำแนะนำการเก็บเกี่ยว", "收获建议", "Saran Panen", "कटाई की सिफारिश"], ["Reason", "Sebab", "เหตุผล", "原因", "Alasan", "कारण"], ["Requires verification", "Perlu pengesahan", "ต้องยืนยัน", "需要确认", "Perlu verifikasi", "पुष्टि आवश्यक"], ["Not indicated", "Tiada petunjuk", "ไม่พบข้อบ่งชี้", "未见迹象", "Tidak terindikasi", "संकेत नहीं मिला"], ["Continue monitoring", "Teruskan pemantauan", "ติดตามต่อไป", "继续监测", "Lanjutkan pemantauan", "निगरानी जारी रखें"], ["Possible molting", "Kemungkinan salin kulit", "อาจลอกคราบ", "可能蜕壳", "Kemungkinan ganti kulit", "संभावित कवच परिवर्तन"], ["Possible post-molting condition", "Kemungkinan keadaan selepas salin kulit", "อาจเพิ่งลอกคราบ", "可能刚完成蜕壳", "Kemungkinan kondisi setelah ganti kulit", "संभवतः कवच बदल चुका है"], ["Possible white spots on shell", "Kemungkinan tompok putih pada cangkerang", "อาจมีจุดขาวบนกระดอง", "壳上可能有白斑", "Kemungkinan bercak putih pada cangkang", "कवच पर संभावित सफेद धब्बे"], ["Possible dark spots on shell", "Kemungkinan tompok gelap pada cangkerang", "อาจมีจุดดำบนกระดอง", "壳上可能有黑斑", "Kemungkinan bercak gelap pada cangkang", "कवच पर संभावित गहरे धब्बे"], ["Possible shell damage and injury", "Kemungkinan kerosakan cangkerang dan kecederaan", "กระดองอาจเสียหายและบาดเจ็บ", "可能存在壳损伤及受伤", "Kemungkinan kerusakan cangkang dan cedera", "कवच क्षति और संभावित चोट"], ["Possible injury and missing leg", "Kemungkinan kecederaan dan kaki hilang", "อาจบาดเจ็บและขาขาด", "可能受伤并缺腿", "Kemungkinan cedera dan kaki hilang", "संभावित चोट और पैर गायब"], ["Possible soft-shell condition", "Kemungkinan keadaan kulit lembut", "อาจเป็นปูนิ่ม", "可能为软壳状态", "Kemungkinan kondisi cangkang lunak", "संभावित नरम कवच स्थिति"], ["No major visible injury", "Tiada kecederaan besar yang kelihatan", "ไม่พบการบาดเจ็บรุนแรงที่มองเห็น", "未见明显严重损伤", "Tidak terlihat cedera besar", "कोई स्पष्ट गंभीर चोट नहीं"], ["No visible disease alert", "Tiada tanda penyakit yang kelihatan", "ไม่พบสัญญาณโรคที่มองเห็น", "未见明显疾病迹象", "Tidak terlihat tanda penyakit", "रोग का स्पष्ट संकेत नहीं"], ["No visible obstruction", "Tiada halangan yang kelihatan", "ไม่พบสิ่งกีดขวาง", "未见障碍物", "Tidak terlihat hambatan", "कोई स्पष्ट अवरोध नहीं"], ["Prompt manual inspection", "Pemeriksaan fizikal segera", "ตรวจสอบด้วยตนเองทันที", "尽快人工检查", "Segera periksa secara manual", "शीघ्र भौतिक निरीक्षण"], ["Potential soft-shell harvest window", "Kemungkinan waktu sesuai menuai ketam kulit lembut", "อาจเป็นช่วงเก็บเกี่ยวปูนิ่ม", "可能处于软壳蟹收获期", "Kemungkinan waktu panen kepiting lunak", "नरम कवच की संभावित कटाई अवधि"], ["No molting alert", "Tiada amaran salin kulit", "ไม่มีแจ้งเตือนการลอกคราบ", "无蜕壳提醒", "Tidak ada peringatan ganti kulit", "कवच परिवर्तन चेतावनी नहीं"], ["Inspection Timeline", "Garis Masa Pemeriksaan", "ประวัติการตรวจสอบ", "检查时间线", "Linimasa Pemeriksaan", "निरीक्षण समयरेखा"], ["Simulation", "Simulasi", "การจำลอง", "模拟", "Simulasi", "सिमुलेशन"], ["Pending review", "Menunggu semakan", "รอการตรวจสอบ", "待复核", "Menunggu tinjauan", "समीक्षा लंबित"], ["View Alerts", "Lihat Amaran", "ดูการแจ้งเตือน", "查看警报", "Lihat Peringatan", "चेतावनियाँ देखें"], ["Voice Settings", "Tetapan Suara", "ตั้งค่าเสียง", "语音设置", "Pengaturan Suara", "आवाज़ सेटिंग्स"], ["HIGH RISK DETECTED", "RISIKO TINGGI DIKESAN", "ตรวจพบความเสี่ยงสูง", "检测到高风险", "RISIKO TINGGI TERDETEKSI", "उच्च जोखिम का पता चला"], ["AI SCREENING FINDING", "DAPATAN SARINGAN AI", "ผลการคัดกรอง AI", "AI 筛查结果", "HASIL SKRINING AI", "AI स्क्रीनिंग परिणाम"], ["ALERT STATUS", "STATUS AMARAN", "สถานะการแจ้งเตือน", "警报状态", "STATUS PERINGATAN", "चेतावनी स्थिति"], ["INTELLIGENT RECOMMENDED ACTION", "CADANGAN TINDAKAN PINTAR", "คำแนะนำอัจฉริยะ", "智能建议措施", "SARAN TINDAKAN CERDAS", "स्मार्ट अनुशंसित कार्रवाई"], ["Quick Corrective Action", "Tindakan Pembetulan Pantas", "การแก้ไขด่วน", "快速处理措施", "Tindakan Perbaikan Cepat", "त्वरित सुधारात्मक कार्रवाई"], ["Additional Notes (Optional)", "Catatan Tambahan (Pilihan)", "หมายเหตุเพิ่มเติม (ไม่บังคับ)", "附加备注（可选）", "Catatan Tambahan (Opsional)", "अतिरिक्त टिप्पणी (वैकल्पिक)"], ["Save Action — Keep Alert Open", "Simpan Tindakan — Kekalkan Amaran", "บันทึกการดำเนินการและคงการแจ้งเตือน", "保存措施并保留警报", "Simpan Tindakan — Biarkan Peringatan Terbuka", "कार्रवाई सहेजें — चेतावनी खुली रखें"], ["Save Action & Resolve", "Simpan Tindakan dan Selesaikan", "บันทึกและปิดการแจ้งเตือน", "保存措施并解决警报", "Simpan Tindakan dan Selesaikan", "कार्रवाई सहेजें और हल करें"], ["View Container", "Lihat Bekas", "ดูกล่องเลี้ยง", "查看养殖箱", "Lihat Wadah", "कंटेनर देखें"], ["Back to Alert Center", "Kembali ke Pusat Amaran", "กลับสู่ศูนย์แจ้งเตือน", "返回警报中心", "Kembali ke Pusat Peringatan", "चेतावनी केंद्र पर लौटें"], ["Physical inspection completed", "Pemeriksaan fizikal selesai", "ตรวจสอบด้วยตนเองแล้ว", "已完成人工检查", "Pemeriksaan fisik selesai", "भौतिक निरीक्षण पूरा हुआ"], ["Feeding suspended", "Pemberian makanan ditangguhkan", "หยุดให้อาหารแล้ว", "已暂停投喂", "Pemberian pakan ditunda", "भोजन रोक दिया गया"], ["False AI detection", "Pengesanan AI tidak tepat", "AI ตรวจพบผิดพลาด", "AI 误检", "Deteksi AI keliru", "AI की गलत पहचान"], ["Other action", "Tindakan lain", "การดำเนินการอื่น", "其他措施", "Tindakan lain", "अन्य कार्रवाई"], ["ArUco Detection", "Pengesanan ArUco", "ตรวจจับ ArUco", "ArUco 检测", "Deteksi ArUco", "ArUco पहचान"], ["Container Access", "Akses Bekas", "เข้าถึงกล่อง", "养殖箱访问", "Akses Wadah", "कंटेनर तक पहुँच"], ["Image Capture", "Pengambilan Imej", "ถ่ายภาพ", "图像采集", "Pengambilan Gambar", "छवि लेना"], ["AI Processing", "Pemprosesan AI", "ประมวลผล AI", "AI 处理", "Pemrosesan AI", "AI प्रसंस्करण"], ["Data Recording", "Perekodan Data", "บันทึกข้อมูล", "数据记录", "Pencatatan Data", "डेटा रिकॉर्डिंग"], ["Intelligent Inspection", "Pemeriksaan Pintar", "ตรวจสอบอัจฉริยะ", "智能检查", "Pemeriksaan Cerdas", "स्मार्ट निरीक्षण"], ["Completed", "Selesai", "เสร็จสิ้น", "完成", "Selesai", "पूर्ण"], ["Processing", "Sedang diproses", "กำลังประมวลผล", "处理中", "Sedang diproses", "प्रसंस्करण जारी"], ["System ready for inspection", "Sistem sedia untuk pemeriksaan", "ระบบพร้อมตรวจสอบ", "系统已准备检查", "Sistem siap diperiksa", "प्रणाली निरीक्षण के लिए तैयार"], ["Inspection in Progress...", "Pemeriksaan Sedang Berjalan...", "กำลังตรวจสอบ...", "正在检查...", "Pemeriksaan Berlangsung...", "निरीक्षण जारी है..."], ["Version", "Versi", "เวอร์ชัน", "版本", "Versi", "संस्करण"], ["Operating Mode", "Mod Operasi", "โหมดการทำงาน", "运行模式", "Mode Operasi", "संचालन मोड"], ["Cloud Database", "Pangkalan Data Awan", "ฐานข้อมูลคลาวด์", "云数据库", "Basis Data Cloud", "क्लाउड डेटाबेस"], ["Supported Languages", "Bahasa Disokong", "ภาษาที่รองรับ", "支持的语言", "Bahasa Didukung", "समर्थित भाषाएँ"], ["Inspect the white spots on the shell.", "Periksa tompok putih pada cangkerang.", "ตรวจสอบจุดขาวบนกระดอง", "检查蟹壳上的白斑。", "Periksa bercak putih pada cangkang.", "कवच पर सफेद धब्बों की जांच करें।"], ["Check for visible shell damage.", "Periksa kerosakan cangkerang yang kelihatan.", "ตรวจสอบความเสียหายของกระดอง", "检查可见的壳损伤。", "Periksa kerusakan cangkang yang terlihat.", "कवच की दिखाई देने वाली क्षति जांचें।"], ["Check container cleanliness.", "Periksa kebersihan bekas.", "ตรวจสอบความสะอาดของกล่อง", "检查养殖箱清洁度。", "Periksa kebersihan wadah.", "कंटेनर की सफाई जांचें।"], ["Review feeding before continuing.", "Semak pemakanan sebelum meneruskannya.", "ทบทวนการให้อาหารก่อนดำเนินการต่อ", "继续投喂前进行评估。", "Tinjau pakan sebelum melanjutkan.", "भोजन जारी रखने से पहले समीक्षा करें।"], ["Seek further assessment if abnormalities persist.", "Dapatkan penilaian lanjut jika keabnormalan berterusan.", "ขอการประเมินเพิ่มเติมหากยังผิดปกติ", "异常持续时寻求进一步评估。", "Cari penilaian lanjutan jika kelainan berlanjut.", "असामान्यता बनी रहे तो आगे मूल्यांकन कराएं।"], ["Inspect the affected shell areas.", "Periksa bahagian cangkerang yang terjejas.", "ตรวจสอบบริเวณกระดองที่ผิดปกติ", "检查受影响的壳部位。", "Periksa bagian cangkang yang terdampak.", "प्रभावित कवच क्षेत्रों की जांच करें।"], ["Check for lesions or physical damage.", "Periksa luka atau kerosakan fizikal.", "ตรวจสอบแผลหรือความเสียหายทางกายภาพ", "检查病变或物理损伤。", "Periksa luka atau kerusakan fisik.", "घाव या शारीरिक क्षति जांचें।"], ["Review container cleanliness.", "Semak kebersihan bekas.", "ทบทวนความสะอาดของกล่อง", "复核养殖箱清洁情况。", "Tinjau kebersihan wadah.", "कंटेनर की सफाई की समीक्षा करें।"], ["Monitor changes during the next inspection.", "Pantau perubahan semasa pemeriksaan seterusnya.", "ติดตามการเปลี่ยนแปลงในการตรวจครั้งถัดไป", "下次检查时监测变化。", "Pantau perubahan saat pemeriksaan berikutnya.", "अगले निरीक्षण में बदलाव देखें।"], ["Seek further assessment if the condition worsens.", "Dapatkan penilaian lanjut jika keadaan bertambah buruk.", "ขอการประเมินเพิ่มเติมหากอาการแย่ลง", "状况恶化时寻求进一步评估。", "Cari penilaian lanjutan jika kondisi memburuk.", "स्थिति बिगड़ने पर आगे मूल्यांकन कराएं।"], ["Perform a prompt physical inspection.", "Lakukan pemeriksaan fizikal segera.", "ตรวจสอบด้วยตนเองโดยเร็ว", "尽快进行人工检查。", "Segera lakukan pemeriksaan fisik.", "शीघ्र भौतिक निरीक्षण करें।"], ["Check shell damage and missing limbs.", "Periksa kerosakan cangkerang dan anggota yang hilang.", "ตรวจสอบกระดองเสียหายและขาที่ขาด", "检查壳损伤和缺失的附肢。", "Periksa kerusakan cangkang dan anggota tubuh yang hilang.", "कवच की क्षति और गायब अंगों की जांच करें।"], ["Hold automatic feeding pending assessment.", "Tangguhkan pemberian makanan automatik sementara menunggu penilaian.", "หยุดให้อาหารอัตโนมัติจนกว่าจะประเมิน", "评估前暂停自动投喂。", "Tunda pemberian pakan otomatis hingga penilaian.", "मूल्यांकन तक स्वचालित भोजन रोकें।"], ["Review container safety and possible obstructions.", "Semak keselamatan bekas dan kemungkinan halangan.", "ตรวจสอบความปลอดภัยและสิ่งกีดขวางในกล่อง", "检查养殖箱安全及可能的障碍物。", "Tinjau keamanan wadah dan kemungkinan hambatan.", "कंटेनर की सुरक्षा और संभावित अवरोधों की समीक्षा करें।"], ["Seek further assessment if injury is serious.", "Dapatkan penilaian lanjut jika kecederaan serius.", "ขอการประเมินเพิ่มเติมหากบาดเจ็บรุนแรง", "伤势严重时寻求进一步评估。", "Cari penilaian lanjutan jika cedera serius.", "गंभीर चोट पर आगे मूल्यांकन कराएं।"], ["Temporarily suspend feeding.", "Tangguhkan pemberian makanan buat sementara.", "หยุดให้อาหารชั่วคราว", "暂时停止投喂。", "Hentikan pemberian pakan sementara.", "भोजन देना अस्थायी रूप से रोकें।"], ["Verify the molting and soft-shell condition.", "Sahkan keadaan salin kulit dan kulit lembut.", "ยืนยันการลอกคราบและสภาพกระดองนิ่ม", "确认蜕壳和软壳状态。", "Verifikasi kondisi ganti kulit dan cangkang lunak.", "कवच परिवर्तन और नरम कवच की पुष्टि करें।"], ["Minimise unnecessary handling.", "Kurangkan pengendalian yang tidak perlu.", "ลดการจับโดยไม่จำเป็น", "减少不必要的抓取。", "Minimalkan penanganan yang tidak perlu.", "अनावश्यक पकड़ कम करें।"], ["Assess harvest readiness.", "Nilai kesediaan untuk dituai.", "ประเมินความพร้อมเก็บเกี่ยว", "评估收获条件。", "Nilai kesiapan panen.", "कटाई की तैयारी का आकलन करें।"], ["Harvest only if suitability is confirmed.", "Tuai hanya jika kesesuaian disahkan.", "เก็บเกี่ยวเมื่อยืนยันว่าเหมาะสมเท่านั้น", "仅在确认适宜后收获。", "Panen hanya jika kesesuaian telah dipastikan.", "उपयुक्तता की पुष्टि पर ही कटाई करें।"], ["White Spot Detection", "Pengesanan Tompok Putih", "ตรวจพบจุดขาว", "白斑检测", "Deteksi Bercak Putih", "सफेद धब्बों की पहचान"], ["Dark Spot Detection", "Pengesanan Tompok Gelap", "ตรวจพบจุดดำ", "黑斑检测", "Deteksi Bercak Gelap", "गहरे धब्बों की पहचान"], ["Physical Injury Detection", "Pengesanan Kecederaan Fizikal", "ตรวจพบการบาดเจ็บ", "物理损伤检测", "Deteksi Cedera Fisik", "शारीरिक चोट की पहचान"], ["Possible Molting Detection", "Pengesanan Kemungkinan Salin Kulit", "ตรวจพบการลอกคราบที่เป็นไปได้", "可能蜕壳检测", "Deteksi Kemungkinan Ganti Kulit", "संभावित कवच परिवर्तन की पहचान"], ["White spots verified", "Tompok putih disahkan", "ยืนยันจุดขาวแล้ว", "已确认白斑", "Bercak putih diverifikasi", "सफेद धब्बों की पुष्टि हुई"], ["Dark spots verified", "Tompok gelap disahkan", "ยืนยันจุดดำแล้ว", "已确认黑斑", "Bercak gelap diverifikasi", "गहरे धब्बों की पुष्टि हुई"], ["Shell condition checked", "Keadaan cangkerang diperiksa", "ตรวจสอบกระดองแล้ว", "已检查壳状况", "Kondisi cangkang diperiksa", "कवच की जांच हुई"], ["Container cleaned", "Bekas dibersihkan", "ทำความสะอาดกล่องแล้ว", "已清洁养殖箱", "Wadah dibersihkan", "कंटेनर साफ किया गया"], ["Feeding reviewed", "Pemakanan disemak", "ทบทวนการให้อาหารแล้ว", "已复核投喂", "Pakan ditinjau", "भोजन की समीक्षा हुई"], ["Further assessment required", "Penilaian lanjut diperlukan", "ต้องประเมินเพิ่มเติม", "需要进一步评估", "Perlu penilaian lanjutan", "अतिरिक्त मूल्यांकन आवश्यक"], ["Shell damage verified", "Kerosakan cangkerang disahkan", "ยืนยันความเสียหายของกระดอง", "已确认壳损伤", "Kerusakan cangkang diverifikasi", "कवच क्षति की पुष्टि हुई"], ["Missing limb verified", "Anggota hilang disahkan", "ยืนยันขาที่ขาด", "已确认附肢缺失", "Anggota tubuh hilang diverifikasi", "गायब अंग की पुष्टि हुई"], ["Container safety checked", "Keselamatan bekas diperiksa", "ตรวจสอบความปลอดภัยของกล่องแล้ว", "已检查养殖箱安全", "Keamanan wadah diperiksa", "कंटेनर सुरक्षा जांची गई"], ["Crab isolated where appropriate", "Ketam diasingkan jika sesuai", "แยกปูเมื่อเหมาะสม", "适当时已隔离螃蟹", "Kepiting dipisahkan jika sesuai", "उपयुक्त होने पर केकड़ा अलग किया गया"], ["Molting condition confirmed", "Keadaan salin kulit disahkan", "ยืนยันการลอกคราบแล้ว", "已确认蜕壳", "Kondisi ganti kulit dikonfirmasi", "कवच परिवर्तन की पुष्टि हुई"], ["Soft-shell condition confirmed", "Keadaan kulit lembut disahkan", "ยืนยันสภาพกระดองนิ่มแล้ว", "已确认软壳状态", "Kondisi cangkang lunak dikonfirmasi", "नरम कवच की पुष्टि हुई"], ["Crab harvested", "Ketam dituai", "เก็บเกี่ยวปูแล้ว", "已收获螃蟹", "Kepiting dipanen", "केकड़े की कटाई हुई"], ["Resolved by owner", "Diselesaikan oleh pemilik", "เจ้าของแก้ไขแล้ว", "业主已处理", "Diselesaikan pemilik", "मालिक ने हल किया"], ["Acknowledged — action required", "Amaran diterima — tindakan diperlukan", "รับทราบแล้ว ต้องดำเนินการ", "已确认，仍需处理", "Dikonfirmasi — perlu tindakan", "स्वीकार किया — कार्रवाई आवश्यक"], ["Unread — action required", "Belum dibaca — tindakan diperlukan", "ยังไม่อ่าน ต้องดำเนินการ", "未读，需处理", "Belum dibaca — perlu tindakan", "अपठित — कार्रवाई आवश्यक"], ["Acknowledged. Inspection still required.", "Amaran diterima. Pemeriksaan masih diperlukan.", "รับทราบแล้ว ยังต้องตรวจสอบ", "已确认，仍需检查。", "Dikonfirmasi. Pemeriksaan masih diperlukan.", "स्वीकार किया। निरीक्षण अभी आवश्यक है।"], ["Awaiting owner acknowledgement.", "Menunggu pengesahan pemilik.", "รอเจ้าของรับทราบ", "等待业主确认。", "Menunggu konfirmasi pemilik.", "मालिक की पुष्टि की प्रतीक्षा है।"], ["Select only actions that have actually been completed.", "Pilih hanya tindakan yang benar-benar telah selesai.", "เลือกเฉพาะการดำเนินการที่เสร็จแล้ว", "仅选择实际完成的措施。", "Pilih hanya tindakan yang benar-benar telah selesai.", "केवल वास्तव में पूरी हुई कार्रवाइयाँ चुनें।"], ["I confirm that the crab has been physically inspected and this alert is ready to be resolved.", "Saya mengesahkan ketam telah diperiksa secara fizikal dan amaran ini sedia ditutup.", "ข้าพเจ้ายืนยันว่าตรวจสอบปูแล้วและสามารถปิดการแจ้งเตือนได้", "我确认已人工检查螃蟹，可以关闭此警报。", "Saya mengonfirmasi kepiting telah diperiksa secara fisik dan peringatan siap ditutup.", "मैं पुष्टि करता हूँ कि केकड़े का भौतिक निरीक्षण हो चुका है और चेतावनी बंद की जा सकती है।"], ["Simulation only. AI screening is not a confirmed diagnosis.", "Simulasi sahaja. Saringan AI bukan diagnosis yang disahkan.", "เป็นการจำลองเท่านั้น การคัดกรอง AI ไม่ใช่การวินิจฉัยที่ยืนยันแล้ว", "仅供模拟。AI 筛查不是确诊。", "Hanya simulasi. Skrining AI bukan diagnosis terkonfirmasi.", "केवल सिमुलेशन। AI स्क्रीनिंग पुष्ट निदान नहीं है।"], ["Only resolve this alert after checking the crab physically.", "Tutup amaran hanya selepas memeriksa ketam secara fizikal.", "ปิดการแจ้งเตือนหลังตรวจสอบปูด้วยตนเองเท่านั้น", "仅在人工检查螃蟹后关闭警报。", "Tutup peringatan hanya setelah memeriksa kepiting secara fisik.", "भौतिक निरीक्षण के बाद ही चेतावनी बंद करें।"], ["No alerts recorded.", "Tiada amaran direkodkan.", "ยังไม่มีการแจ้งเตือน", "尚无警报记录。", "Belum ada peringatan tercatat.", "कोई चेतावनी दर्ज नहीं है।"], ["Inspection alerts and owner action records.", "Amaran pemeriksaan dan rekod tindakan pemilik.", "การแจ้งเตือนและบันทึกการดำเนินการของเจ้าของ", "检查警报和业主处理记录。", "Peringatan pemeriksaan dan catatan tindakan pemilik.", "निरीक्षण चेतावनियाँ और मालिक की कार्रवाई के रिकॉर्ड।"], ["Add inspection findings or additional details...", "Tambah dapatan pemeriksaan atau maklumat tambahan...", "เพิ่มผลการตรวจสอบหรือรายละเอียด...", "添加检查结果或补充信息…", "Tambahkan hasil pemeriksaan atau detail tambahan...", "निरीक्षण परिणाम या अतिरिक्त विवरण जोड़ें..."], ["AI screening simulation. Measurements not calibrated.", "Simulasi saringan AI. Ukuran belum ditentukur.", "การจำลองการคัดกรอง AI ยังไม่ได้สอบเทียบการวัด", "AI 筛查模拟，测量尚未校准。", "Simulasi skrining AI. Pengukuran belum dikalibrasi.", "AI स्क्रीनिंग सिमुलेशन। माप कैलिब्रेट नहीं हैं।"], ["Example 5% ration for simulation only.", "Contoh kadar makanan 5% untuk simulasi sahaja.", "ตัวอย่างอาหาร 5% สำหรับการจำลองเท่านั้น", "5% 投喂量仅供模拟。", "Contoh ransum 5% hanya untuk simulasi.", "5% आहार का उदाहरण केवल सिमुलेशन के लिए।"], ["Possible molting. Temporarily suspend feeding.", "Kemungkinan salin kulit. Tangguhkan pemberian makanan sementara.", "อาจลอกคราบ หยุดให้อาหารชั่วคราว", "可能蜕壳，暂时停止投喂。", "Kemungkinan ganti kulit. Tunda pemberian pakan sementara.", "संभावित कवच परिवर्तन। भोजन अस्थायी रूप से रोकें।"], ["Physical inspection required.", "Pemeriksaan fizikal diperlukan.", "ต้องตรวจสอบด้วยตนเอง", "需要人工检查。", "Perlu pemeriksaan fisik.", "भौतिक निरीक्षण आवश्यक है।"], ["Example weight-based feeding recommendation.", "Contoh cadangan makanan berdasarkan berat.", "ตัวอย่างคำแนะนำให้อาหารตามน้ำหนัก", "按重量投喂的示例建议。", "Contoh saran pakan berdasarkan berat.", "वजन आधारित भोजन का उदाहरण।"], ["Eight intelligent analysis modules", "Lapan modul analisis pintar", "แปดโมดูลวิเคราะห์อัจฉริยะ", "八个智能分析模块", "Delapan modul analisis cerdas", "आठ स्मार्ट विश्लेषण मॉड्यूल"], ["Simulated population assessment", "Penilaian populasi simulasi", "การประเมินประชากรจำลอง", "模拟群体评估", "Penilaian populasi simulasi", "समूह का सिमुलेटेड मूल्यांकन"], ["Identifying container marker...", "Mengenal pasti penanda bekas...", "กำลังระบุเครื่องหมายกล่อง...", "正在识别养殖箱标记…", "Mengidentifikasi penanda wadah...", "कंटेनर मार्कर की पहचान जारी..."], ["Opening container flap...", "Membuka pintu bekas...", "กำลังเปิดฝากล่อง...", "正在打开箱门…", "Membuka pintu wadah...", "कंटेनर का ढक्कन खुल रहा है..."], ["Capturing crab snapshot...", "Mengambil gambar ketam...", "กำลังถ่ายภาพปู...", "正在拍摄螃蟹图像…", "Mengambil gambar kepiting...", "केकड़े की छवि ली जा रही है..."], ["Analysing crab condition...", "Menganalisis keadaan ketam...", "กำลังวิเคราะห์สภาพปู...", "正在分析螃蟹状况…", "Menganalisis kondisi kepiting...", "केकड़े की स्थिति का विश्लेषण..."], ["Calculating feeding requirements...", "Mengira keperluan makanan...", "กำลังคำนวณความต้องการอาหาร...", "正在计算投喂需求…", "Menghitung kebutuhan pakan...", "भोजन की आवश्यकता की गणना..."], ["Saving inspection report...", "Menyimpan laporan pemeriksaan...", "กำลังบันทึกรายงานการตรวจสอบ...", "正在保存检查报告…", "Menyimpan laporan pemeriksaan...", "निरीक्षण रिपोर्ट सहेजी जा रही है..."], ["Simulated analysis recorded.", "Analisis simulasi direkodkan.", "บันทึกผลการวิเคราะห์จำลองแล้ว", "已记录模拟分析。", "Analisis simulasi tercatat.", "सिमुलेटेड विश्लेषण दर्ज हुआ।"], ["Waiting for first ArUco detection.", "Menunggu pengesanan ArUco pertama.", "รอการตรวจพบ ArUco ครั้งแรก", "等待首次 ArUco 检测。", "Menunggu deteksi ArUco pertama.", "पहली ArUco पहचान की प्रतीक्षा।"], ["AUTOMATIC CONTAINER FOCUS", "FOKUS BEKAS AUTOMATIK", "โฟกัสกล่องอัตโนมัติ", "自动聚焦养殖箱", "FOKUS WADAH OTOMATIS", "स्वचालित कंटेनर फोकस"], ["CONTAINER PREVIEW", "PRATONTON BEKAS", "ตัวอย่างกล่อง", "养殖箱预览", "PRATINJAU WADAH", "कंटेनर पूर्वावलोकन"], ["AI Analysis Report", "Laporan Analisis AI", "รายงานการวิเคราะห์ AI", "AI 分析报告", "Laporan Analisis AI", "AI विश्लेषण रिपोर्ट"], ["Automatic Pop-up Enabled", "Pop-up automatik aktif", "เปิดหน้าต่างแจ้งเตือนอัตโนมัติ", "自动弹窗已启用", "Pop-up otomatis aktif", "स्वचालित पॉप-अप सक्रिय"], ["Level", "Tingkat", "ชั้น", "层", "Tingkat", "स्तर"], ["Zone", "Zon", "โซน", "区域", "Zona", "क्षेत्र"], ["Crab", "Ketam", "ปู", "螃蟹", "Kepiting", "केकड़ा"], ["Crabs", "Ketam", "ปู", "螃蟹", "Kepiting", "केकड़े"], ["DEMO SNAPSHOT", "GAMBAR SIMULASI", "ภาพจำลอง", "模拟快照", "GAMBAR SIMULASI", "डेमो छवि"], ["Inspection", "Pemeriksaan", "การตรวจสอบ", "检查", "Pemeriksaan", "निरीक्षण"], ["Detected", "Dikesan", "ตรวจพบ", "检测时间", "Terdeteksi", "पता चला"], ["Acknowledged", "Disahkan", "รับทราบ", "确认时间", "Dikonfirmasi", "स्वीकार किया"], ["Resolved", "Diselesaikan", "แก้ไขแล้ว", "解决时间", "Diselesaikan", "हल किया"], ["OWNER ACTION RECORD", "REKOD TINDAKAN PEMILIK", "บันทึกการดำเนินการของเจ้าของ", "业主处理记录", "CATATAN TINDAKAN PEMILIK", "मालिक की कार्रवाई का रिकॉर्ड"], ["Alerts", "Amaran", "การแจ้งเตือน", "警报", "Peringatan", "चेतावनियाँ"], ["Sound", "Bunyi", "เสียง", "声音", "Bunyi", "ध्वनि"], ["Voice", "Suara", "เสียงพูด", "语音", "Suara", "आवाज़"], ["ON", "HIDUP", "เปิด", "开启", "AKTIF", "चालू"], ["OFF", "MATI", "ปิด", "关闭", "NONAKTIF", "बंद"], ["Auto Display", "Paparan Automatik", "แสดงผลอัตโนมัติ", "自动显示", "Tampilan Otomatis", "स्वचालित प्रदर्शन"], ["Desktop", "Komputer", "คอมพิวเตอร์", "电脑", "Komputer", "कंप्यूटर"], ["Mobile", "Telefon", "มือถือ", "手机", "Ponsel", "मोबाइल"], ["Robot Terminal", "Terminal Robot", "เทอร์มินัลหุ่นยนต์", "机器人终端", "Terminal Robot", "रोबोट टर्मिनल"], ["Exit Fullscreen", "Keluar Skrin Penuh", "ออกจากเต็มหน้าจอ", "退出全屏", "Keluar Layar Penuh", "पूर्ण स्क्रीन से बाहर निकलें"], ["Compatible voice unavailable", "Suara serasi tidak tersedia", "ไม่มีเสียงที่เข้ากันได้", "无兼容语音", "Suara kompatibel tidak tersedia", "संगत आवाज़ उपलब्ध नहीं"], ["No matching voice installed on this device.", "Tiada suara sepadan pada peranti ini.", "ไม่มีเสียงที่ตรงกันในอุปกรณ์นี้", "此设备未安装匹配语音。", "Tidak ada suara yang cocok pada perangkat ini.", "इस डिवाइस पर मेल खाने वाली आवाज़ नहीं है।"], ["Malay built-in audio (synthetic)", "Audio Melayu terbina dalam (sintetik)", "เสียงมาเลย์ในตัว (สังเคราะห์)", "内置马来语音频（合成）", "Audio Melayu bawaan (sintetis)", "अंतर्निहित मलय ऑडियो (संश्लेषित)"], ["Built-in Malay audio available offline.", "Audio Melayu terbina dalam tersedia tanpa internet.", "เสียงมาเลย์ในตัวใช้งานแบบออฟไลน์ได้", "内置马来语音频可离线使用。", "Audio Melayu bawaan tersedia offline.", "अंतर्निहित मलय ऑडियो ऑफलाइन उपलब्ध है।"], ["Global Control Center", "Pusat Kawalan Global", "ศูนย์ควบคุมสากล", "全局控制中心", "Pusat Kontrol Global", "वैश्विक नियंत्रण केंद्र"], ["ArUco Vision", "Penglihatan ArUco", "ระบบภาพ ArUco", "ArUco 视觉", "Visi ArUco", "ArUco विज़न"], ["Automatic Feeder", "Pemberi Makanan Automatik", "เครื่องให้อาหารอัตโนมัติ", "自动投喂器", "Pemberi Pakan Otomatis", "स्वचालित फीडर"], ["Linear Actuator", "Penggerak Linear", "ตัวขับเคลื่อนเชิงเส้น", "线性执行器", "Aktuator Linear", "लीनियर एक्चुएटर"], ["Notification Center", "Pusat Notifikasi", "ศูนย์การแจ้งเตือน", "通知中心", "Pusat Notifikasi", "सूचना केंद्र"], ["Simulated health alerts", "Amaran kesihatan simulasi", "การแจ้งเตือนสุขภาพจำลอง", "模拟健康警报", "Peringatan kesehatan simulasi", "सिमुलेटेड स्वास्थ्य चेतावनियाँ"], ["SCYVIA X4 Vision System", "Sistem Penglihatan SCYVIA X4", "ระบบภาพ SCYVIA X4", "SCYVIA X4 视觉系统", "Sistem Visi SCYVIA X4", "SCYVIA X4 विज़न प्रणाली"], ["Audio unavailable. Check the audio folder and allow playback.", "Audio tidak tersedia. Semak folder audio dan benarkan main balik.", "ไม่สามารถเล่นเสียงได้ ตรวจสอบโฟลเดอร์เสียงและอนุญาตการเล่น", "音频不可用，请检查音频文件夹并允许播放。", "Audio tidak tersedia. Periksa folder audio dan izinkan pemutaran.", "ऑडियो उपलब्ध नहीं। फ़ोल्डर जांचें और प्लेबैक की अनुमति दें।"], ["Compatible voice unavailable. Please install a matching voice.", "Suara serasi tidak tersedia. Sila pasang suara yang sepadan.", "ไม่มีเสียงที่เข้ากันได้ โปรดติดตั้งเสียงที่ตรงกัน", "无兼容语音，请安装匹配语音。", "Suara kompatibel tidak tersedia. Pasang suara yang cocok.", "संगत आवाज़ उपलब्ध नहीं। मेल खाने वाली आवाज़ इंस्टॉल करें।"], ["Settings applied, but permanent storage is unavailable.", "Tetapan digunakan, tetapi storan kekal tidak tersedia.", "ใช้การตั้งค่าแล้ว แต่ไม่สามารถบันทึกถาวรได้", "设置已应用，但无法永久保存。", "Pengaturan diterapkan, tetapi penyimpanan permanen tidak tersedia.", "सेटिंग्स लागू हैं, लेकिन स्थायी संग्रहण उपलब्ध नहीं है।"], ["Select an action or enter inspection notes.", "Pilih tindakan atau masukkan catatan pemeriksaan.", "เลือกการดำเนินการหรือกรอกบันทึกการตรวจสอบ", "请选择措施或填写检查备注。", "Pilih tindakan atau masukkan catatan pemeriksaan.", "कार्रवाई चुनें या निरीक्षण टिप्पणी दर्ज करें।"], ["Describe the other action in Additional Notes.", "Terangkan tindakan lain dalam Catatan Tambahan.", "อธิบายการดำเนินการอื่นในหมายเหตุเพิ่มเติม", "请在附加备注中说明其他措施。", "Jelaskan tindakan lain dalam Catatan Tambahan.", "अन्य कार्रवाई का अतिरिक्त टिप्पणी में वर्णन करें।"], ["Please confirm physical inspection before resolving this alert.", "Sahkan pemeriksaan fizikal sebelum menutup amaran.", "โปรดยืนยันการตรวจสอบด้วยตนเองก่อนปิดการแจ้งเตือน", "关闭警报前请确认已人工检查。", "Konfirmasi pemeriksaan fisik sebelum menutup peringatan.", "चेतावनी बंद करने से पहले भौतिक निरीक्षण की पुष्टि करें।"], ["Further assessment is still required. Save the action and keep the alert open.", "Penilaian lanjut masih diperlukan. Simpan tindakan dan kekalkan amaran.", "ยังต้องประเมินเพิ่มเติม บันทึกการดำเนินการและคงการแจ้งเตือน", "仍需进一步评估，请保存措施并保留警报。", "Penilaian lanjutan masih diperlukan. Simpan tindakan dan biarkan peringatan terbuka.", "अतिरिक्त मूल्यांकन आवश्यक है। कार्रवाई सहेजें और चेतावनी खुली रखें।"], ["Inspection error. Please reset.", "Ralat pemeriksaan. Sila tetapkan semula.", "เกิดข้อผิดพลาดในการตรวจสอบ โปรดรีเซ็ต", "检查出错，请重置。", "Kesalahan pemeriksaan. Silakan atur ulang.", "निरीक्षण में त्रुटि। कृपया रीसेट करें।"]];

// UI-only localization: keep raw status codes, findings and owner input intact.
const scyviaColumns = ['en','ms','th','zh','id','hi'];
SCYVIA_EXTRA.push(...[["Inspection Details", "Butiran Pemeriksaan", "รายละเอียดการตรวจสอบ", "检查详情", "Detail Pemeriksaan", "निरीक्षण विवरण"], ["AI Decision Support", "Sokongan Keputusan AI", "สนับสนุนการตัดสินใจ AI", "AI 决策支持", "Dukungan Keputusan AI", "एआई निर्णय सहायता"], ["Last inspection", "Pemeriksaan terakhir", "ตรวจสอบล่าสุด", "上次检查", "Pemeriksaan terakhir", "पिछला निरीक्षण"], ["Awaiting inspection", "Menunggu pemeriksaan", "รอการตรวจสอบ", "等待检查", "Menunggu pemeriksaan", "निरीक्षण की प्रतीक्षा"], ["Marker verification", "Pengesahan penanda", "การยืนยันเครื่องหมาย", "标记验证", "Verifikasi penanda", "मार्कर सत्यापन"], ["Simulated detection", "Pengesanan simulasi", "การตรวจจับจำลอง", "模拟检测", "Deteksi simulasi", "सिम्युलेटेड पहचान"], ["Snapshot status", "Status gambar", "สถานะภาพ", "图像状态", "Status gambar", "चित्र स्थिति"], ["Demo snapshot processed", "Gambar demo diproses", "ประมวลผลภาพสาธิตแล้ว", "演示图像已处理", "Gambar demo diproses", "डेमो चित्र संसाधित"], ["Demo illustration only", "Ilustrasi demo sahaja", "ภาพสาธิตเท่านั้น", "仅演示插图", "Hanya ilustrasi demo", "केवल डेमो चित्र"], ["Record status", "Status rekod", "สถานะบันทึก", "记录状态", "Status catatan", "रिकॉर्ड स्थिति"], ["Recorded in session", "Direkod dalam sesi", "บันทึกในเซสชัน", "已在会话中记录", "Dicatat dalam sesi", "सत्र में दर्ज"], ["Not recorded", "Belum direkod", "ยังไม่บันทึก", "未记录", "Belum dicatat", "दर्ज नहीं"], ["Image clarity", "Kejelasan gambar", "ความชัดของภาพ", "图像清晰度", "Kejelasan gambar", "चित्र स्पष्टता"], ["Lighting condition", "Keadaan pencahayaan", "สภาพแสง", "光照条件", "Kondisi pencahayaan", "प्रकाश स्थिति"], ["Crab visibility", "Keterlihatan ketam", "การมองเห็นปู", "螃蟹可见度", "Visibilitas kepiting", "केकड़े की दृश्यता"], ["Not measured", "Belum diukur", "ยังไม่ได้วัด", "未测量", "Belum diukur", "मापा नहीं गया"], ["Feeding rationale", "Sebab pemakanan", "เหตุผลการให้อาหาร", "投喂依据", "Alasan pemberian pakan", "भोजन का आधार"], ["Recommended action", "Tindakan disyorkan", "การดำเนินการที่แนะนำ", "建议措施", "Tindakan disarankan", "अनुशंसित कार्रवाई"], ["Manual verification", "Pengesahan manual", "การตรวจสอบด้วยตนเอง", "人工验证", "Verifikasi manual", "मैनुअल सत्यापन"], ["Reinspection requirement", "Keperluan pemeriksaan semula", "ความจำเป็นในการตรวจซ้ำ", "复查要求", "Kebutuhan pemeriksaan ulang", "पुनः निरीक्षण आवश्यकता"], ["Required", "Diperlukan", "จำเป็น", "需要", "Diperlukan", "आवश्यक"]]);
SCYVIA_EXTRA.push(...[["Crab Profile", "Profil Ketam", "ข้อมูลปู", "螃蟹档案", "Profil Kepiting", "केकड़े की प्रोफ़ाइल"], ["Feeding Plan", "Pelan Pemakanan", "แผนการให้อาหาร", "喂食计划", "Rencana Pemberian Pakan", "आहार योजना"], ["Recommended Feed", "Makanan Disyorkan", "อาหารที่แนะนำ", "建议饲料", "Pakan yang Disarankan", "अनुशंसित आहार"], ["Feeder Rotation", "Putaran Feeder", "การหมุนเครื่องให้อาหาร", "喂食器转数", "Putaran Pengumpan", "फीडर के चक्कर"], ["Feeding Reason", "Sebab Pemakanan", "เหตุผลการให้อาหาร", "喂食原因", "Alasan Pemberian Pakan", "आहार का कारण"], ["Not calibrated", "Belum dikalibrasi", "ยังไม่ได้ปรับเทียบ", "未校准", "Belum dikalibrasi", "अंशांकन नहीं हुआ"], ["Simulation data", "Data simulasi", "ข้อมูลจำลอง", "模拟数据", "Data simulasi", "सिमुलेशन डेटा"], ["Simulation only: 5% example rate; calibration required.", "Simulasi sahaja: contoh kadar 5%; perlu kalibrasi.", "จำลองเท่านั้น: ตัวอย่างอัตรา 5% ต้องปรับเทียบ", "仅模拟：示例比例5%，需要校准。", "Simulasi saja: contoh kadar 5%; perlu kalibrasi.", "केवल सिमुलेशन: 5% उदाहरण दर; अंशांकन आवश्यक।"]]);

// ============================================
// SCYVIA X4 V9.9.4
// EXTENDED MULTILINGUAL DICTIONARY
// ============================================

const SCYVIA_FULL_TRANSLATIONS = [

    ["Auto Display",
    "Paparan Automatik",
    "自动显示",
    "स्वचालित प्रदर्शन",
    "自動表示",
    "자동 화면",
    "自動顯示"],

    ["Feeder Rotation",
    "Putaran Pemberi Makanan",
    "投喂器转数",
    "फीडर के चक्कर",
    "給餌器の回転数",
    "급이기 회전수",
    "餵飼器轉數"],

    ["Possible molting. Temporarily suspend feeding.",
    "Kemungkinan salin kulit. Tangguhkan pemberian makanan sementara.",
    "可能正在蜕壳。请暂停投喂。",
    "संभावित कवच परिवर्तन। भोजन देना अस्थायी रूप से रोकें।",
    "脱皮の可能性があります。給餌を一時停止してください。",
    "탈피 가능성이 있습니다. 급이를 일시 중단하세요.",
    "可能正在甩殼。請暫停餵飼。"],

    ["Simulation only: 5% example rate; calibration required.",
    "Simulasi sahaja: kadar contoh 5%; penentukuran diperlukan.",
    "仅供模拟：示例比例为5%；需要校准。",
    "केवल सिमुलेशन: 5% उदाहरण दर; अंशांकन आवश्यक है।",
    "シミュレーション専用：給餌率の例は5%。校正が必要です。",
    "시뮬레이션 전용: 예시 급이율 5%, 보정 필요.",
    "只供模擬：示例餵飼比例5%；需要校準。"],

    ["Simulated population assessment",
    "Penilaian populasi simulasi",
    "模拟群体评估",
    "सिमुलेटेड जनसंख्या आकलन",
    "個体群評価シミュレーション",
    "모의 개체군 평가",
    "模擬蟹群評估"],

    ["Simulated analysis recorded.",
    "Analisis simulasi telah direkodkan.",
    "模拟分析已记录。",
    "सिमुलेटेड विश्लेषण दर्ज किया गया।",
    "シミュレーション分析を記録しました。",
    "모의 분석이 기록되었습니다.",
    "已記錄模擬分析。"],

    ["Not verified",
    "Belum disahkan",
    "未确认",
    "पुष्टि नहीं हुई",
    "未確認",
    "미확인",
    "未確認"],

    ["No visible disease alert",
    "Tiada tanda penyakit yang kelihatan",
    "未见明显疾病迹象",
    "रोग के स्पष्ट संकेत नहीं",
    "目視で病気の兆候なし",
    "눈에 띄는 질병 징후 없음",
    "未見明顯疾病跡象"],

    ["Possible soft-shell condition",
    "Kemungkinan keadaan kulit lembut",
    "可能为软壳状态",
    "संभावित नरम कवच स्थिति",
    "軟甲状態の可能性",
    "연갑 상태 가능성",
    "可能處於軟殼狀態"],

    ["Normal (demo)",
    "Normal (simulasi)",
    "正常（演示）",
    "सामान्य (डेमो)",
    "正常（デモ）",
    "정상 (데모)",
    "正常（示範）"],

    ["Clear (demo)",
    "Jernih (simulasi)",
    "清澈（演示）",
    "स्वच्छ (डेमो)",
    "透明（デモ）",
    "맑음 (데모)",
    "清澈（示範）"],

    ["Example 5% ration for simulation only.",
    "Kadar makanan contoh 5% untuk simulasi sahaja.",
    "5%的示例投喂比例仅供模拟。",
    "5% उदाहरण आहार केवल सिमुलेशन के लिए है।",
    "5%の給餌率はシミュレーション専用です。",
    "5% 예시 급이량은 시뮬레이션 전용입니다.",
    "5%示例餵飼比例只供模擬。"],

    ["Prompt manual inspection",
    "Lakukan pemeriksaan manual segera",
    "尽快进行人工检查",
    "शीघ्र भौतिक निरीक्षण करें",
    "速やかに手動点検を実施",
    "신속한 수동 점검",
    "盡快進行人手檢查"],

    ["Potential soft-shell harvest window",
    "Kemungkinan tempoh penuaian ketam kulit lembut",
    "可能处于软壳蟹收获期",
    "नरम कवच केकड़े की संभावित कटाई अवधि",
    "ソフトシェルクラブの収穫適期の可能性",
    "연갑 게 수확 적기 가능성",
    "可能係軟殼蟹收成時機"],

    ["Pending review",
    "Menunggu semakan",
    "等待复核",
    "समीक्षा लंबित",
    "確認待ち",
    "검토 대기",
    "等候覆核"],

    ["Physical inspection required.",
    "Pemeriksaan fizikal diperlukan.",
    "需要进行现场检查。",
    "भौतिक निरीक्षण आवश्यक है।",
    "現物の点検が必要です。",
    "실물 점검이 필요합니다.",
    "需要進行實物檢查。"],

    ["Example weight-based feeding recommendation.",
    "Contoh cadangan pemberian makanan berdasarkan berat.",
    "基于体重的示例投喂建议。",
    "वजन आधारित आहार सुझाव का उदाहरण।",
    "体重に基づく給餌推奨の例。",
    "체중 기반 급이 권장 예시.",
    "按重量計算嘅示例餵飼建議。"],

    ["Not indicated",
    "Tiada petunjuk",
    "未显示迹象",
    "कोई संकेत नहीं",
    "兆候なし",
    "징후 없음",
    "未見跡象"],

    ["Possible injury and missing leg",
    "Kemungkinan kecederaan dan kehilangan kaki",
    "可能受伤并缺腿",
    "संभावित चोट और पैर गायब",
    "負傷と脚の欠損の可能性",
    "부상 및 다리 결손 가능성",
    "可能受傷同缺腳"],

    ["No major visible injury",
    "Tiada kecederaan besar yang kelihatan",
    "未见明显严重损伤",
    "कोई बड़ी दिखाई देने वाली चोट नहीं",
    "目視で大きな負傷なし",
    "눈에 띄는 큰 부상 없음",
    "未見明顯嚴重受傷"],

    ["No visible obstruction",
    "Tiada halangan yang kelihatan",
    "未见明显障碍物",
    "कोई दिखाई देने वाली बाधा नहीं",
    "目視で障害物なし",
    "눈에 띄는 장애물 없음",
    "未見明顯障礙物"],

    ["No molting alert",
    "Tiada amaran salin kulit",
    "无蜕壳警报",
    "कवच परिवर्तन की चेतावनी नहीं",
    "脱皮警報なし",
    "탈피 경보 없음",
    "未有甩殼警報"],

    ["Waiting for first ArUco detection.",
    "Menunggu pengesanan ArUco pertama.",
    "等待首次 ArUco 检测。",
    "पहली ArUco पहचान की प्रतीक्षा।",
    "最初のArUco検出を待っています。",
    "첫 ArUco 감지를 기다리는 중입니다.",
    "等候首次 ArUco 偵測。"],

    ["Simulated health alerts",
    "Amaran kesihatan simulasi",
    "模拟健康警报",
    "सिमुलेटेड स्वास्थ्य चेतावनियाँ",
    "模擬健康警報",
    "모의 건강 경보",
    "模擬健康警報"],

    ["Identifying container marker...",
    "Mengenal pasti penanda bekas...",
    "正在识别养殖箱标记...",
    "कंटेनर मार्कर की पहचान हो रही है...",
    "容器マーカーを識別中...",
    "용기 마커 식별 중...",
    "正在識別養殖箱標記..."],

    ["Opening container flap...",
    "Membuka pintu bekas...",
    "正在打开养殖箱门...",
    "कंटेनर का ढक्कन खोला जा रहा है...",
    "容器のフラップを開いています...",
    "사육 용기 덮개를 여는 중...",
    "正在打開養殖箱門..."],

    ["Capturing crab snapshot...",
    "Mengambil imej ketam...",
    "正在拍摄螃蟹图像...",
    "केकड़े की तस्वीर ली जा रही है...",
    "カニの画像を撮影中...",
    "게 이미지 촬영 중...",
    "正在擷取蟹隻影像..."],

    ["Analysing crab condition...",
    "Menganalisis keadaan ketam...",
    "正在分析螃蟹状况...",
    "केकड़े की स्थिति का विश्लेषण हो रहा है...",
    "カニの状態を分析中...",
    "게 상태 분석 중...",
    "正在分析蟹隻狀況..."],

    ["Calculating feeding requirements...",
    "Mengira keperluan makanan...",
    "正在计算投喂需求...",
    "आहार आवश्यकताओं की गणना हो रही है...",
    "必要な給餌量を計算中...",
    "급이 필요량 계산 중...",
    "正在計算餵飼需求..."],

    ["Saving inspection report...",
    "Menyimpan laporan pemeriksaan...",
    "正在保存检查报告...",
    "निरीक्षण रिपोर्ट सहेजी जा रही है...",
    "点検報告を保存中...",
    "점검 보고서 저장 중...",
    "正在儲存檢查報告..."],

    ["Inspection error. Please reset.",
    "Ralat pemeriksaan. Sila tetapkan semula.",
    "检查错误。请重置。",
    "निरीक्षण त्रुटि। कृपया रीसेट करें।",
    "点検エラー。リセットしてください。",
    "점검 오류. 초기화해 주세요.",
    "檢查出錯。請重設。"],

    ["Exit Fullscreen",
    "Keluar Skrin Penuh",
    "退出全屏",
    "पूर्ण स्क्रीन से बाहर निकलें",
    "全画面表示を終了",
    "전체 화면 종료",
    "離開全螢幕"],

    ["Fullscreen is unavailable. Try pressing F11.",
    "Skrin penuh tidak tersedia. Cuba tekan F11.",
    "无法进入全屏。请尝试按 F11。",
    "पूर्ण स्क्रीन उपलब्ध नहीं है। F11 दबाएँ।",
    "全画面表示は利用できません。F11を押してください。",
    "전체 화면을 사용할 수 없습니다. F11을 눌러 보세요.",
    "全螢幕不可用。請嘗試按 F11。"],

    ["Inspection alerts and owner action records.",
    "Amaran pemeriksaan dan rekod tindakan pemilik.",
    "检查警报和业主处理记录。",
    "निरीक्षण चेतावनियाँ और मालिक की कार्रवाई के रिकॉर्ड।",
    "点検警報と所有者の対応記録。",
    "점검 경보 및 소유자 조치 기록.",
    "檢查警報同場主行動記錄。"],

    ["No alerts recorded.",
    "Tiada amaran direkodkan.",
    "没有警报记录。",
    "कोई चेतावनी दर्ज नहीं है।",
    "警報記録はありません。",
    "기록된 경보 없음.",
    "未有警報記錄。"],

    ["Resolved by owner",
    "Diselesaikan oleh pemilik",
    "业主已处理",
    "मालिक द्वारा हल किया गया",
    "所有者による対応完了",
    "소유자가 해결함",
    "場主已處理"],

    ["Awaiting owner acknowledgement.",
    "Menunggu pengesahan penerimaan oleh pemilik.",
    "等待业主确认。",
    "मालिक की पुष्टि की प्रतीक्षा।",
    "所有者の確認待ち。",
    "소유자 확인 대기 중.",
    "等候場主確認。"],

    ["Acknowledged. Inspection still required.",
    "Amaran diterima. Pemeriksaan masih diperlukan.",
    "已确认，仍需检查。",
    "चेतावनी स्वीकार की गई। निरीक्षण अभी आवश्यक है।",
    "確認済み。点検は引き続き必要です。",
    "경보 확인됨. 추가 점검이 필요합니다.",
    "已確認警報，仍然需要檢查。"],

    ["Physical inspection completed",
    "Pemeriksaan fizikal selesai",
    "现场检查已完成",
    "भौतिक निरीक्षण पूरा हुआ",
    "現物の点検完了",
    "실물 점검 완료",
    "實物檢查完成"],

    ["Feeding suspended",
    "Pemberian makanan ditangguhkan",
    "已暂停投喂",
    "भोजन देना रोक दिया गया",
    "給餌を一時停止",
    "급이 중단됨",
    "已暫停餵飼"],

    ["Container cleaned",
    "Bekas telah dibersihkan",
    "养殖箱已清洁",
    "कंटेनर साफ किया गया",
    "容器の清掃完了",
    "사육 용기 청소 완료",
    "養殖箱已清潔"],

    ["Shell condition checked",
    "Keadaan cangkerang diperiksa",
    "蟹壳状况已检查",
    "कवच की स्थिति की जांच हुई",
    "甲殻の状態を確認済み",
    "갑각 상태 확인 완료",
    "已檢查蟹殼狀況"],

    ["Feeding reviewed",
    "Pemberian makanan disemak",
    "投喂情况已复核",
    "आहार की समीक्षा हुई",
    "給餌内容を確認済み",
    "급이 검토 완료",
    "已覆核餵飼情況"],

    ["Further assessment required",
    "Penilaian lanjut diperlukan",
    "需要进一步评估",
    "अतिरिक्त आकलन आवश्यक",
    "追加評価が必要",
    "추가 평가 필요",
    "需要進一步評估"],

    ["False AI detection",
    "Pengesanan AI yang salah",
    "AI错误检测",
    "गलत AI पहचान",
    "AIの誤検出",
    "AI 오탐지",
    "AI 錯誤偵測"],

    ["Other action",
    "Tindakan lain",
    "其他措施",
    "अन्य कार्रवाई",
    "その他の対応",
    "기타 조치",
    "其他行動"],

    ["actions selected",
    "tindakan dipilih",
    "项已选措施",
    "कार्रवाइयाँ चुनी गईं",
    "件の対応を選択済み",
    "개의 조치 선택됨",
    "項已選行動"],

    ["ArUco ID",
    "ID ArUco",
    "ArUco 编号",
    "ArUco आईडी",
    "ArUco ID",
    "ArUco ID",
    "ArUco 編號"],

    ["Possible white spots on shell",
    "Kemungkinan tompok putih pada cangkerang",
    "蟹壳上可能有白斑",
    "कवच पर संभावित सफेद धब्बे",
    "甲殻に白斑の可能性",
    "갑각에 흰 반점 가능성",
    "蟹殼可能有白斑"],

    ["Possible dark spots on shell",
    "Kemungkinan tompok gelap pada cangkerang",
    "蟹壳上可能有黑斑",
    "कवच पर संभावित गहरे धब्बे",
    "甲殻に黒斑の可能性",
    "갑각에 검은 반점 가능성",
    "蟹殼可能有黑斑"],

    ["Possible shell damage and injury",
    "Kemungkinan kerosakan cangkerang dan kecederaan",
    "可能存在蟹壳损伤及受伤",
    "संभावित कवच क्षति और चोट",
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

    ["No visible abnormalities",
    "Tiada keabnormalan yang kelihatan",
    "未见明显异常",
    "कोई स्पष्ट असामान्यता नहीं",
    "目視で異常なし",
    "눈에 띄는 이상 없음",
    "未見明顯異常"]

];


const SCYVIA_ASIA_EXTRA = [
  [
    "SMART AQUACULTURE",
    "スマート養殖",
    "스마트 양식",
    "智能水產養殖"
  ],
  [
    "Smarter Monitoring. Healthier Crabs.",
    "より賢い監視、より健康なカニ。",
    "더 스마트한 모니터링, 더 건강한 게.",
    "智能監測，蟹隻更健康。"
  ],
  [
    "TOTAL MONITORED CRABS",
    "監視対象のカニ総数",
    "총 모니터링 게 수",
    "監測蟹隻總數"
  ],
  [
    "Attention",
    "注意",
    "주의",
    "留意"
  ],
  [
    "Molting",
    "脱皮",
    "탈피",
    "甩殼"
  ],
  [
    "Further inspection required",
    "追加点検が必要",
    "추가 점검 필요",
    "需要進一步檢查"
  ],
  [
    "Priority assessment",
    "優先評価",
    "우선 평가",
    "優先評估"
  ],
  [
    "Potential soft-shell",
    "軟甲の可能性",
    "연갑 가능성",
    "可能軟殼"
  ],
  [
    "Live ArUco Tracking",
    "ArUco リアルタイム追跡",
    "실시간 ArUco 추적",
    "ArUco 即時追蹤"
  ],
  [
    "Active Zone",
    "現在のゾーン",
    "현재 구역",
    "目前區域"
  ],
  [
    "Actuator",
    "アクチュエータ",
    "액추에이터",
    "致動器"
  ],
  [
    "Standby",
    "待機",
    "대기",
    "待命"
  ],
  [
    "Pending",
    "保留中",
    "대기 중",
    "等候中"
  ],
  [
    "Not inspected",
    "未点検",
    "미점검",
    "未檢查"
  ],
  [
    "Scanned",
    "スキャン済み",
    "스캔 완료",
    "已掃描"
  ],
  [
    "ArUco Detected",
    "ArUco 検出済み",
    "ArUco 감지됨",
    "已偵測 ArUco"
  ],
  [
    "NEXT OPERATION",
    "次の操作",
    "다음 작업",
    "下一步操作"
  ],
  [
    "Inspection Progress",
    "点検進捗",
    "점검 진행률",
    "檢查進度"
  ],
  [
    "Scan Next Container",
    "次の容器をスキャン",
    "다음 용기 스캔",
    "掃描下一個養殖箱"
  ],
  [
    "Reset",
    "リセット",
    "초기화",
    "重設"
  ],
  [
    "Health Intelligence",
    "健康分析",
    "건강 분석",
    "健康分析"
  ],
  [
    "Crab Homestay",
    "カニ飼育施設",
    "게 사육 시설",
    "蟹隻養殖區"
  ],
  [
    "Feeding Management",
    "給餌管理",
    "급이 관리",
    "餵飼管理"
  ],
  [
    "Harvest Intelligence",
    "収穫分析",
    "수확 분석",
    "收成分析"
  ],
  [
    "Estimated Weight",
    "推定体重",
    "추정 체중",
    "估計重量"
  ],
  [
    "Carapace Width",
    "甲幅",
    "갑각 너비",
    "甲殼闊度"
  ],
  [
    "Carapace Length",
    "甲長",
    "갑각 길이",
    "甲殼長度"
  ],
  [
    "Feeding Decision",
    "給餌判断",
    "급이 결정",
    "餵飼決定"
  ],
  [
    "FEED",
    "給餌",
    "급이",
    "餵飼"
  ],
  [
    "REVIEW",
    "確認",
    "검토",
    "覆核"
  ],
  [
    "SKIP",
    "給餌停止",
    "급이 중단",
    "暫停餵飼"
  ],
  [
    "Harvest Alert",
    "収穫警報",
    "수확 경보",
    "收成提示"
  ],
  [
    "Inspect Promptly",
    "速やかに点検",
    "신속한 점검",
    "盡快檢查"
  ],
  [
    "Monitor",
    "監視継続",
    "모니터링",
    "繼續監測"
  ],
  [
    "Small",
    "小型",
    "소형",
    "細型"
  ],
  [
    "Medium",
    "中型",
    "중형",
    "中型"
  ],
  [
    "Large",
    "大型",
    "대형",
    "大型"
  ],
  [
    "Species",
    "種",
    "종",
    "品種"
  ],
  [
    "Crab Count",
    "カニの数",
    "게 수",
    "蟹隻數量"
  ],
  [
    "Sex",
    "性別",
    "성별",
    "性別"
  ],
  [
    "Size",
    "サイズ",
    "크기",
    "大小"
  ],
  [
    "Eyes",
    "眼",
    "눈",
    "眼睛"
  ],
  [
    "Posture",
    "姿勢",
    "자세",
    "姿勢"
  ],
  [
    "Container ID",
    "容器 ID",
    "용기 ID",
    "養殖箱編號"
  ],
  [
    "Visible Object Count",
    "目視物体数",
    "보이는 물체 수",
    "可見物件數量"
  ],
  [
    "Other Animals",
    "他の動物",
    "다른 동물",
    "其他動物"
  ],
  [
    "Foreign Objects",
    "異物",
    "이물질",
    "異物"
  ],
  [
    "Food Leftover",
    "残餌",
    "남은 먹이",
    "剩餘飼料"
  ],
  [
    "Visible Water Condition",
    "目視水質",
    "육안으로 확인한 물 상태",
    "目測水況"
  ],
  [
    "Dirt",
    "汚れ",
    "오염물",
    "污物"
  ],
  [
    "Obstruction",
    "障害物",
    "장애물",
    "障礙物"
  ],
  [
    "Flap Status",
    "フラップ状態",
    "덮개 상태",
    "箱門狀態"
  ],
  [
    "None detected",
    "検出なし",
    "감지되지 않음",
    "未偵測到"
  ],
  [
    "Low",
    "少ない",
    "낮음",
    "低"
  ],
  [
    "Example Feed Amount",
    "給餌量の例",
    "예시 급이량",
    "示例餵飼量"
  ],
  [
    "Food Presence",
    "餌の有無",
    "먹이 유무",
    "飼料狀況"
  ],
  [
    "Estimated Leftovers",
    "推定残餌量",
    "추정 잔여 먹이",
    "估計剩餘飼料"
  ],
  [
    "Feeder Rotations",
    "給餌器の回転数",
    "급이기 회전수",
    "餵飼器轉數"
  ],
  [
    "Calibration required",
    "校正が必要",
    "보정 필요",
    "需要校準"
  ],
  [
    "Feeding Reason",
    "給餌理由",
    "급이 이유",
    "餵飼原因"
  ],
  [
    "Dispensing Status",
    "給餌器の排出状態",
    "먹이 배출 상태",
    "飼料投放狀態"
  ],
  [
    "Estimated Width",
    "推定幅",
    "추정 너비",
    "估計闊度"
  ],
  [
    "Estimated Length",
    "推定長さ",
    "추정 길이",
    "估計長度"
  ],
  [
    "Soft-shell Possibility",
    "軟甲の可能性",
    "연갑 가능성",
    "軟殼可能性"
  ],
  [
    "Harvest Recommendation",
    "収穫の推奨",
    "수확 권장 사항",
    "收成建議"
  ],
  [
    "Reason",
    "理由",
    "이유",
    "原因"
  ],
  [
    "Requires verification",
    "確認が必要",
    "확인 필요",
    "需要確認"
  ],
  [
    "Continue monitoring",
    "監視継続",
    "모니터링 계속",
    "繼續監測"
  ],
  [
    "Possible molting",
    "脱皮の可能性",
    "탈피 가능성",
    "可能甩殼"
  ],
  [
    "Inspection Timeline",
    "点検履歴",
    "점검 타임라인",
    "檢查時間線"
  ],
  [
    "Simulation",
    "シミュレーション",
    "시뮬레이션",
    "模擬"
  ],
  [
    "View Alerts",
    "警報を表示",
    "경보 보기",
    "查看警報"
  ],
  [
    "Desktop",
    "デスクトップ",
    "데스크톱",
    "桌面"
  ],
  [
    "Mobile",
    "モバイル",
    "모바일",
    "流動裝置"
  ],
  [
    "Robot Terminal",
    "ロボット端末",
    "로봇 터미널",
    "機械人終端"
  ],
  [
    "ArUco Vision",
    "ArUco ビジョン",
    "ArUco 비전",
    "ArUco 視覺"
  ],
  [
    "Automatic Feeder",
    "自動給餌器",
    "자동 급이기",
    "自動餵飼器"
  ],
  [
    "Linear Actuator",
    "リニアアクチュエータ",
    "리니어 액추에이터",
    "線性致動器"
  ],
  [
    "Cloud Database",
    "クラウドデータベース",
    "클라우드 데이터베이스",
    "雲端資料庫"
  ],
  [
    "Intelligent Inspection",
    "スマート点検",
    "스마트 점검",
    "智能檢查"
  ],
  [
    "SCYVIA X4 Vision System",
    "SCYVIA X4 ビジョンシステム",
    "SCYVIA X4 비전 시스템",
    "SCYVIA X4 視覺系統"
  ],
  [
    "Crab Profile",
    "カニのプロフィール",
    "게 프로필",
    "蟹隻檔案"
  ],
  [
    "Feeding Plan",
    "給餌計画",
    "급이 계획",
    "餵飼計劃"
  ],
  [
    "Recommended Feed",
    "推奨給餌量",
    "권장 급이량",
    "建議餵飼量"
  ],
  [
    "Last inspection",
    "最終点検",
    "최근 점검",
    "上次檢查"
  ],
  [
    "Not calibrated",
    "未校正",
    "미보정",
    "未校準"
  ],
  [
    "Simulation data",
    "模擬データ",
    "시뮬레이션 데이터",
    "模擬數據"
  ],
  [
    "Level",
    "段",
    "층",
    "層"
  ],
  [
    "Zone",
    "ゾーン",
    "구역",
    "區域"
  ],
  [
    "Crab",
    "カニ",
    "게",
    "蟹"
  ],
  [
    "Crabs",
    "カニ",
    "게",
    "蟹隻"
  ],
  [
    "DEMO SNAPSHOT",
    "デモ画像",
    "데모 이미지",
    "示範影像"
  ],
  [
    "Inspection",
    "点検",
    "점검",
    "檢查"
  ],
  [
    "Detected",
    "検出",
    "감지",
    "偵測"
  ],
  [
    "Acknowledged",
    "確認済み",
    "확인됨",
    "已確認"
  ],
  [
    "Resolved",
    "解決済み",
    "해결됨",
    "已處理"
  ],
  [
    "ArUco Detection",
    "ArUco 検出",
    "ArUco 감지",
    "ArUco 偵測"
  ],
  [
    "Container Access",
    "容器アクセス",
    "용기 접근",
    "養殖箱存取"
  ],
  [
    "Image Capture",
    "画像撮影",
    "이미지 촬영",
    "影像擷取"
  ],
  [
    "AI Processing",
    "AI 処理",
    "AI 처리",
    "AI 處理"
  ],
  [
    "Data Recording",
    "データ記録",
    "데이터 기록",
    "數據記錄"
  ],
  [
    "Completed",
    "完了",
    "완료",
    "已完成"
  ],
  [
    "Processing",
    "処理中",
    "처리 중",
    "處理中"
  ],
  [
    "System ready for inspection",
    "点検準備完了",
    "점검 준비 완료",
    "檢查準備就緒"
  ],
  [
    "Inspection in Progress...",
    "点検中...",
    "점검 진행 중...",
    "正在檢查..."
  ],
  [
    "AUTOMATIC CONTAINER FOCUS",
    "容器自動フォーカス",
    "자동 용기 선택",
    "自動聚焦養殖箱"
  ],
  [
    "CONTAINER PREVIEW",
    "容器プレビュー",
    "용기 미리보기",
    "養殖箱預覽"
  ],
  [
    "AI Analysis Report",
    "AI 分析レポート",
    "AI 분석 보고서",
    "AI 分析報告"
  ],
  [
    "Eight intelligent analysis modules",
    "8つのスマート分析モジュール",
    "8개 지능형 분석 모듈",
    "八個智能分析模組"
  ],
  [
    "AI screening simulation. Measurements not calibrated.",
    "AI スクリーニングの模擬。測定値は未校正です。",
    "AI 선별 검사 시뮬레이션. 측정값은 보정되지 않았습니다.",
    "AI 篩查模擬，測量值未校準。"
  ],
  [
    "Version",
    "バージョン",
    "버전",
    "版本"
  ],
  [
    "Operating Mode",
    "動作モード",
    "작동 모드",
    "運作模式"
  ],
  [
    "Supported Languages",
    "対応言語",
    "지원 언어",
    "支援語言"
  ],
  [
    "Global Control Center",
    "グローバル制御センター",
    "글로벌 제어 센터",
    "全球控制中心"
  ],
  [
    "Automatic Pop-up Enabled",
    "自動ポップアップ有効",
    "자동 팝업 활성화",
    "自動彈窗已啟用"
  ],
  [
    "Alerts",
    "警報",
    "경보",
    "警報"
  ],
  [
    "Sound",
    "音",
    "소리",
    "聲音"
  ],
  [
    "Voice",
    "音声",
    "음성",
    "語音"
  ],
  [
    "ON",
    "オン",
    "켜짐",
    "開"
  ],
  [
    "OFF",
    "オフ",
    "꺼짐",
    "關"
  ],
  [
    "Notification Center",
    "通知センター",
    "알림 센터",
    "通知中心"
  ],
  [
    "Compatible voice unavailable",
    "対応音声なし",
    "호환 음성 없음",
    "未有相容語音"
  ],
  [
    "No matching voice installed on this device.",
    "この端末には対応音声がありません。",
    "이 기기에 호환 음성이 없습니다.",
    "呢部裝置未有相容語音。"
  ],
  [
    "Quick Corrective Action",
    "迅速な是正対応",
    "빠른 시정 조치",
    "快速糾正行動"
  ],
  [
    "Additional Notes (Optional)",
    "追加メモ（任意）",
    "추가 메모 (선택)",
    "補充備註（選填）"
  ],
  [
    "Save Action — Keep Alert Open",
    "対応を保存・警報を維持",
    "조치 저장 — 경보 유지",
    "儲存行動 — 保留警報"
  ],
  [
    "Save Action & Resolve",
    "対応を保存して解決",
    "조치 저장 및 해결",
    "儲存行動並處理"
  ],
  [
    "View Container",
    "容器を表示",
    "용기 보기",
    "查看養殖箱"
  ],
  [
    "Back to Alert Center",
    "警報センターに戻る",
    "경보 센터로 돌아가기",
    "返回警報中心"
  ],
  [
    "AI SCREENING FINDING",
    "AI スクリーニング結果",
    "AI 선별 검사 결과",
    "AI 篩查結果"
  ],
  [
    "ALERT STATUS",
    "警報状態",
    "경보 상태",
    "警報狀態"
  ],
  [
    "INTELLIGENT RECOMMENDED ACTION",
    "スマート推奨対応",
    "지능형 권장 조치",
    "智能建議行動"
  ],
  [
    "OWNER ACTION RECORD",
    "所有者対応記録",
    "소유자 조치 기록",
    "場主行動記錄"
  ],
  [
    "HIGH RISK DETECTED",
    "高リスク検出",
    "고위험 감지",
    "偵測到高風險"
  ],
  [
    "Acknowledged — action required",
    "確認済み — 対応が必要",
    "확인됨 — 조치 필요",
    "已確認 — 需要行動"
  ],
  [
    "Unread — action required",
    "未読 — 対応が必要",
    "읽지 않음 — 조치 필요",
    "未讀 — 需要行動"
  ],
  [
    "Add inspection findings or additional details...",
    "点検結果や詳細を追加...",
    "점검 결과 또는 추가 정보 입력...",
    "加入檢查結果或補充資料..."
  ]
];

const scyviaLexicon = new Map();
const scyviaNormalize = s => String(s ?? '').trim().replace(/\s+/g,' ').toLowerCase();
const scyviaCodes = ['en','ms','zh','hi','ja','ko','yue'];
function scyviaResolveLanguage(l) {
 const key=String(l||'en').toLowerCase();
 return ({'en-gb':'en','en-us':'en','ms-my':'ms','zh-cn':'zh','hi-in':'hi','ja-jp':'ja','ko-kr':'ko','zh-hk':'yue','yue-hk':'yue'})[key] || (scyviaCodes.includes(key)?key:'en');
}
function scyviaRegister(row){
 const key=scyviaNormalize(row.en);
 const old=scyviaLexicon.get(key)||{};
 for(const l of scyviaCodes) if(row[l]) old[l]=row[l];
 scyviaLexicon.set(key,old);
}
for(const row of SCYVIA_EXTRA){const [en,ms,th,zh,id,hi]=row;scyviaRegister({en,ms,zh,hi});}
for(const [k,en] of Object.entries(SCYVIA_TRANSLATIONS.en)){
 const row={en};for(const l of scyviaCodes)if(SCYVIA_TRANSLATIONS[l]?.[k])row[l]=SCYVIA_TRANSLATIONS[l][k];scyviaRegister(row);
}
for(const [en,ja,ko,yue] of SCYVIA_ASIA_EXTRA)scyviaRegister({en,ja,ko,yue});
for(const [en,ms,zh,hi,ja,ko,yue] of SCYVIA_FULL_TRANSLATIONS)scyviaRegister({en,ms,zh,hi,ja,ko,yue});

for(const [en,ms,zh,hi,ja,ko,yue] of [["Possible Molting Detection", "Pengesanan kemungkinan salin kulit", "可能蜕壳检测", "संभावित कवच परिवर्तन की पहचान", "脱皮の可能性を検出", "탈피 가능성 감지", "偵測到可能甩殼"], ["Temporarily suspend feeding.", "Tangguhkan pemberian makanan sementara.", "暂时停止投喂。", "भोजन अस्थायी रूप से रोकें।", "給餌を一時停止してください。", "급이를 일시 중단하세요.", "暫停餵飼。"], ["Verify the molting and soft-shell condition.", "Sahkan keadaan salin kulit dan kulit lembut.", "确认蜕壳及软壳状态。", "कवच परिवर्तन और नरम कवच की पुष्टि करें।", "脱皮と軟甲の状態を確認してください。", "탈피 및 연갑 상태를 확인하세요.", "確認甩殼同軟殼狀態。"], ["Minimise unnecessary handling.", "Kurangkan pengendalian yang tidak perlu.", "尽量减少不必要的操作。", "अनावश्यक पकड़ने से बचें।", "不要な取り扱いを最小限にしてください。", "불필요한 취급을 최소화하세요.", "盡量避免不必要嘅觸碰。"], ["Assess harvest readiness.", "Nilai kesediaan untuk dituai.", "评估收获准备情况。", "कटाई की तैयारी का आकलन करें।", "収穫の適否を評価してください。", "수확 준비 상태를 평가하세요.", "評估收成準備情況。"], ["Harvest only if suitability is confirmed.", "Tuai hanya jika kesesuaian disahkan.", "仅在确认适宜时收获。", "उपयुक्तता की पुष्टि होने पर ही कटाई करें।", "適切と確認された場合のみ収穫してください。", "적합성이 확인된 경우에만 수확하세요.", "確認適合先至收成。"], ["Molting condition confirmed", "Keadaan salin kulit disahkan", "已确认蜕壳状态", "कवच परिवर्तन की पुष्टि हुई", "脱皮状態を確認済み", "탈피 상태 확인 완료", "已確認甩殼狀態"], ["Soft-shell condition confirmed", "Keadaan kulit lembut disahkan", "已确认软壳状态", "नरम कवच की पुष्टि हुई", "軟甲状態を確認済み", "연갑 상태 확인 완료", "已確認軟殼狀態"], ["Crab harvested", "Ketam telah dituai", "螃蟹已收获", "केकड़े की कटाई हुई", "カニを収穫済み", "게 수확 완료", "蟹隻已收成"], ["White Spot Detection", "Pengesanan tompok putih", "白斑检测", "सफेद धब्बों की पहचान", "白斑の検出", "흰 반점 감지", "白斑偵測"], ["Inspect the white spots on the shell.", "Periksa tompok putih pada cangkerang.", "检查蟹壳上的白斑。", "कवच पर सफेद धब्बों की जांच करें।", "甲殻の白斑を確認してください。", "갑각의 흰 반점을 점검하세요.", "檢查蟹殼上嘅白斑。"], ["Check for visible shell damage.", "Periksa kerosakan cangkerang yang kelihatan.", "检查可见的蟹壳损伤。", "कवच की दिखाई देने वाली क्षति जांचें।", "目視で甲殻の損傷を確認してください。", "눈에 보이는 갑각 손상을 확인하세요.", "檢查可見嘅蟹殼損傷。"], ["Check container cleanliness.", "Periksa kebersihan bekas.", "检查养殖箱清洁度。", "कंटेनर की सफाई जांचें।", "容器の清潔さを確認してください。", "사육 용기의 청결 상태를 확인하세요.", "檢查養殖箱清潔情況。"], ["Review feeding before continuing.", "Semak pemberian makanan sebelum meneruskan.", "继续前复核投喂情况。", "जारी रखने से पहले आहार की समीक्षा करें।", "再開前に給餌内容を確認してください。", "계속하기 전에 급이를 검토하세요.", "繼續之前覆核餵飼情況。"], ["Seek further assessment if abnormalities persist.", "Dapatkan penilaian lanjut jika keabnormalan berterusan.", "若异常持续，请寻求进一步评估。", "असामान्यता बनी रहे तो अतिरिक्त आकलन कराएं।", "異常が続く場合は追加評価を受けてください。", "이상이 지속되면 추가 평가를 받으세요.", "如果異常持續，請尋求進一步評估。"], ["White spots verified", "Tompok putih disahkan", "已确认白斑", "सफेद धब्बों की पुष्टि हुई", "白斑を確認済み", "흰 반점 확인 완료", "已確認白斑"], ["Dark Spot Detection", "Pengesanan tompok gelap", "黑斑检测", "गहरे धब्बों की पहचान", "黒斑の検出", "검은 반점 감지", "黑斑偵測"], ["Inspect the affected shell areas.", "Periksa bahagian cangkerang terjejas.", "检查受影响的蟹壳部位。", "प्रभावित कवच क्षेत्रों की जांच करें।", "影響を受けた甲殻部分を点検してください。", "영향을 받은 갑각 부위를 점검하세요.", "檢查受影響嘅蟹殼部位。"], ["Check for lesions or physical damage.", "Periksa lesi atau kerosakan fizikal.", "检查病变或物理损伤。", "घाव या शारीरिक क्षति जांचें।", "病変や物理的損傷を確認してください。", "병변 또는 물리적 손상을 확인하세요.", "檢查病變或實際損傷。"], ["Review container cleanliness.", "Semak kebersihan bekas.", "复核养殖箱清洁度。", "कंटेनर की सफाई की समीक्षा करें।", "容器の清潔さを再確認してください。", "용기의 청결 상태를 검토하세요.", "覆核養殖箱清潔情況。"], ["Monitor changes during the next inspection.", "Pantau perubahan semasa pemeriksaan seterusnya.", "下次检查时监测变化。", "अगले निरीक्षण में बदलावों की निगरानी करें।", "次回の点検で変化を監視してください。", "다음 점검에서 변화를 관찰하세요.", "下次檢查時留意變化。"], ["Seek further assessment if the condition worsens.", "Dapatkan penilaian lanjut jika keadaan bertambah buruk.", "若状况恶化，请寻求进一步评估。", "स्थिति बिगड़ने पर अतिरिक्त आकलन कराएं।", "状態が悪化した場合は追加評価を受けてください。", "상태가 악화되면 추가 평가를 받으세요.", "如果情況惡化，請尋求進一步評估。"], ["Dark spots verified", "Tompok gelap disahkan", "已确认黑斑", "गहरे धब्बों की पुष्टि हुई", "黒斑を確認済み", "검은 반점 확인 완료", "已確認黑斑"], ["Physical Injury Detection", "Pengesanan kecederaan fizikal", "身体损伤检测", "शारीरिक चोट की पहचान", "外傷の検出", "신체 부상 감지", "身體受傷偵測"], ["Perform a prompt physical inspection.", "Lakukan pemeriksaan fizikal segera.", "尽快进行现场检查。", "शीघ्र भौतिक निरीक्षण करें।", "速やかに現物を点検してください。", "신속하게 실물 점검을 실시하세요.", "盡快進行實物檢查。"], ["Check shell damage and missing limbs.", "Periksa kerosakan cangkerang dan anggota yang hilang.", "检查蟹壳损伤及缺失肢体。", "कवच क्षति और गायब अंगों की जांच करें।", "甲殻の損傷や脚の欠損を確認してください。", "갑각 손상과 다리 결손을 확인하세요.", "檢查蟹殼損傷同缺失肢體。"], ["Hold automatic feeding pending assessment.", "Tangguhkan pemberian makanan automatik sehingga dinilai.", "评估前暂停自动投喂。", "आकलन तक स्वचालित आहार रोकें।", "評価まで自動給餌を停止してください。", "평가 전까지 자동 급이를 중단하세요.", "評估之前暫停自動餵飼。"], ["Review container safety and possible obstructions.", "Semak keselamatan bekas dan kemungkinan halangan.", "复核养殖箱安全及可能的障碍物。", "कंटेनर सुरक्षा और संभावित बाधाओं की समीक्षा करें।", "容器の安全性と障害物の可能性を確認してください。", "용기 안전과 장애물 가능성을 검토하세요.", "覆核養殖箱安全同可能嘅障礙物。"], ["Seek further assessment if injury is serious.", "Dapatkan penilaian lanjut jika kecederaan serius.", "若伤势严重，请寻求进一步评估。", "गंभीर चोट होने पर अतिरिक्त आकलन कराएं।", "重傷の場合は追加評価を受けてください。", "부상이 심하면 추가 평가를 받으세요.", "如果傷勢嚴重，請尋求進一步評估。"], ["Shell damage verified", "Kerosakan cangkerang disahkan", "已确认蟹壳损伤", "कवच क्षति की पुष्टि हुई", "甲殻の損傷を確認済み", "갑각 손상 확인 완료", "已確認蟹殼損傷"], ["Missing limb verified", "Kehilangan anggota disahkan", "已确认肢体缺失", "गायब अंग की पुष्टि हुई", "脚の欠損を確認済み", "다리 결손 확인 완료", "已確認肢體缺失"], ["Container safety checked", "Keselamatan bekas diperiksa", "已检查养殖箱安全", "कंटेनर सुरक्षा जांची गई", "容器の安全性を確認済み", "용기 안전 확인 완료", "已檢查養殖箱安全"], ["Crab isolated where appropriate", "Ketam diasingkan jika sesuai", "适当时已隔离螃蟹", "उपयुक्त होने पर केकड़ा अलग किया गया", "必要に応じてカニを隔離済み", "필요한 경우 게 격리 완료", "適當時已隔離蟹隻"], ["I confirm that the crab has been physically inspected and this alert is ready to be resolved.", "Saya mengesahkan ketam telah diperiksa secara fizikal dan amaran ini sedia diselesaikan.", "我确认已对螃蟹进行现场检查，此警报可以解除。", "मैं पुष्टि करता हूँ कि केकड़े का भौतिक निरीक्षण हो चुका है और चेतावनी का समाधान किया जा सकता है।", "カニの現物を点検済みで、この警報を解除できることを確認します。", "게를 실물 점검했으며 이 경보를 해제할 준비가 되었음을 확인합니다.", "我確認已實物檢查蟹隻，可以解除呢個警報。"], ["Brilliant Spectrum", "Spektrum Gemilang", "璀璨光谱", "चमकदार वर्णक्रम", "輝くスペクトル", "빛나는 스펙트럼", "璀璨光譜"], ["Dark Tropic Glow", "Sinar Tropika Gelap", "暗夜热带光辉", "गहरी उष्णकटिबंधीय चमक", "ダークトロピカルグロー", "어두운 열대의 빛", "暗夜熱帶光輝"], ["Emerald Social", "Sosial Zamrud", "翡翠社交", "पन्ना सामाजिक", "エメラルドソーシャル", "에메랄드 소셜", "翡翠社交"], ["Aurora Candy", "Aurora Manisan", "极光糖果", "ऑरोरा कैंडी", "オーロラキャンディ", "오로라 캔디", "極光糖果"], ["Sunset Coral Luxe", "Mewah Karang Senja", "奢华珊瑚日落", "सूर्यास्त मूंगा वैभव", "サンセットコーラルリュクス", "선셋 코럴 럭스", "奢華珊瑚日落"], ["Lower actuator. Move to next zone. Scan CRAB {id}", "Turunkan aktuator. Bergerak ke zon seterusnya. Imbas KETAM {id}", "降低执行器。移动到下一区域。扫描螃蟹 {id}", "एक्चुएटर नीचे करें। अगले क्षेत्र में जाएँ। केकड़ा {id} स्कैन करें", "アクチュエータを下げ、次のゾーンへ移動し、カニ {id} をスキャン", "액추에이터를 내리고 다음 구역으로 이동하여 게 {id} 스캔", "降低致動器，移到下一區，掃描蟹 {id}"], ["Raise actuator. Scan CRAB {id}", "Naikkan aktuator. Imbas KETAM {id}", "升高执行器。扫描螃蟹 {id}", "एक्चुएटर ऊपर करें। केकड़ा {id} स्कैन करें", "アクチュエータを上げ、カニ {id} をスキャン", "액추에이터를 올리고 게 {id} 스캔", "升高致動器，掃描蟹 {id}"], ["Inspection completed. Lower actuator.", "Pemeriksaan selesai. Turunkan aktuator.", "检查完成。降低执行器。", "निरीक्षण पूरा हुआ। एक्चुएटर नीचे करें।", "点検完了。アクチュエータを下げてください。", "점검 완료. 액추에이터를 내리세요.", "檢查完成。降低致動器。"]])scyviaRegister({en,ms,zh,hi,ja,ko,yue});
function scyviaUI(value,language){
 const raw=String(value??''),s=raw.trim().replace(/\s+/g,' '),l=scyviaResolveLanguage(language);
 if(l==='en'||!s)return raw;
 const exact=scyviaLexicon.get(scyviaNormalize(s))?.[l];if(exact)return exact;
 const tr=x=>scyviaUI(x,l);let m;
 if((m=s.match(/^(Lower actuator\. Move to next zone\. Scan CRAB|Raise actuator\. Scan CRAB) (\d+)$/i)))return tr(m[1]+' {id}').replace('{id}',m[2]);
 if((m=s.match(/^([!✓])\s*(.+)$/)))return m[1]+' '+tr(m[2]);
 if((m=s.match(/^(CRAB|Level|Zone)\s+(\d+)$/i)))return tr(m[1])+' '+m[2];
 if((m=s.match(/^(Sound|Voice|Inspection|Detected|Acknowledged|Resolved):\s*(.*)$/i)))return tr(m[1])+': '+tr(m[2]);
 if((m=s.match(/^(\d+) unresolved alerts$/i)))return m[1]+' '+tr('Unresolved Alerts');
 if((m=s.match(/^(\d+) actions? selected$/i)))return m[1]+' '+tr('actions selected');
 if((m=s.match(/^(\d+(?:\.\d+)? g) · (Small|Medium|Large)$/)))return m[1]+' · '+tr(m[2]);
 if(/^Scylla olivacea · 1 crab$/i.test(s))return 'Scylla olivacea · 1 '+tr('Crab');
 if((m=s.match(/^CRAB (\d+) successfully inspected\.$/i)))return tr('Crab')+' '+m[1]+' — '+tr('Inspection Completed');
 if((m=s.match(/^Start inspection at CRAB (\d+)$/i)))return tr('Start Inspection')+' · '+tr('Crab')+' '+m[1];
 if(s==='2 Levels · 4 Zones')return '2 '+tr('Level')+' · 4 '+tr('Zone');
 if(/ · | — | & /.test(s))return s.split(/( · | — | & )/).map(x=>/^\s*[·—&]\s*$/.test(x)?x:tr(x)).join('');
 return raw;
}
const scyviaOriginalText=new WeakMap();
function scyviaLocalize(){
 if(typeof scyviaSettings==='undefined'||!document.body)return;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=walker.nextNode())){
  const el=n.parentElement;
  if(!el||el.closest('script,style,svg,textarea,[data-no-translate],#global-app-language,#global-voice-language,#global-voice-name'))continue;
  const lang=el.closest('#global-settings-dialog')&&typeof settingsDraft!=='undefined'?settingsDraft.appLanguage:scyviaSettings.appLanguage;
  const last=scyviaOriginalText.get(n),source=last&&n.nodeValue===last.output?last.source:n.nodeValue;
  const translated=scyviaUI(source,lang);
  const output=translated===source?source:(source.match(/^\s*/)[0]+translated+source.match(/\s*$/)[0]);
  scyviaOriginalText.set(n,{source,output});if(n.nodeValue!==output)n.nodeValue=output;
 }
 const placeholder=document.getElementById('corrective-action');
 if(placeholder){const text=scyviaUI('Add inspection findings or additional details...',scyviaSettings.appLanguage);if(placeholder.placeholder!==text)placeholder.placeholder=text;}
}
const scyviaI18nObserver=new MutationObserver(()=>scyviaLocalize());
document.addEventListener('DOMContentLoaded',()=>{
 scyviaLocalize();scyviaI18nObserver.observe(document.body,{childList:true,subtree:true,characterData:true});
 scyviaI18nObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
});
console.log('SCYVIA X4: Seven Language Localization Restored.');