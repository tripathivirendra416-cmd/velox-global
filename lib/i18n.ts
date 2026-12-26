export interface Language {
  code: string
  name: string
  native: string
  voice: string
  rtl?: boolean
  group: 'India' | 'Global'
}

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', native: 'English', voice: 'en-IN', group: 'India' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी', voice: 'hi-IN', group: 'India' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', voice: 'mr-IN', group: 'India' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', voice: 'gu-IN', group: 'India' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', voice: 'bn-IN', group: 'India' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', voice: 'pa-IN', group: 'India' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', voice: 'ta-IN', group: 'India' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', voice: 'te-IN', group: 'India' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', voice: 'kn-IN', group: 'India' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', voice: 'ml-IN', group: 'India' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', voice: 'or-IN', group: 'India' },
  { code: 'ur', name: 'Urdu', native: 'اردو', voice: 'ur-IN', rtl: true, group: 'India' },
  { code: 'es', name: 'Spanish', native: 'Español', voice: 'es-ES', group: 'Global' },
  { code: 'fr', name: 'French', native: 'Français', voice: 'fr-FR', group: 'Global' },
  { code: 'de', name: 'German', native: 'Deutsch', voice: 'de-DE', group: 'Global' },
  { code: 'ar', name: 'Arabic', native: 'العربية', voice: 'ar-SA', rtl: true, group: 'Global' },
  { code: 'ru', name: 'Russian', native: 'Русский', voice: 'ru-RU', group: 'Global' },
  { code: 'pt', name: 'Portuguese', native: 'Português', voice: 'pt-BR', group: 'Global' },
  { code: 'ja', name: 'Japanese', native: '日本語', voice: 'ja-JP', group: 'Global' },
  { code: 'ko', name: 'Korean', native: '한국어', voice: 'ko-KR', group: 'Global' },
  { code: 'zh', name: 'Chinese', native: '中文', voice: 'zh-CN', group: 'Global' },
  { code: 'it', name: 'Italian', native: 'Italiano', voice: 'it-IT', group: 'Global' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', voice: 'tr-TR', group: 'Global' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', voice: 'id-ID', group: 'Global' },
  { code: 'th', name: 'Thai', native: 'ไทย', voice: 'th-TH', group: 'Global' },
]

const KEYS = [
  'live', 'analytics', 'studio', 'start', 'stop', 'test', 'distance', 'duration', 'topSpeed', 'avgPace',
  'elevation', 'steps', 'calories', 'history', 'empty', 'sessions', 'totalDistance', 'hours', 'peak',
  'split', 'started', 'saved', 'poster',
] as const

export type TKey = (typeof KEYS)[number]

const RAW: Record<string, string[]> = {
  en: ['Live', 'Analytics', 'Studio', 'Start GPS', 'Stop & Save', 'Test Speed', 'Distance', 'Duration', 'Top Speed', 'Avg Pace', 'Elev Gain', 'Steps', 'Calories', 'History', 'No sessions yet. Record your first one on the Live tab.', 'Sessions', 'Total Distance', 'Total Hours', 'Peak Speed', 'Split {n}, time {p}', 'Session started. Go beyond every limit.', 'Session saved.', 'Create Story Poster'],
  hi: ['लाइव', 'विश्लेषण', 'स्टूडियो', 'GPS शुरू करें', 'रोकें और सहेजें', 'स्पीड टेस्ट', 'दूरी', 'अवधि', 'टॉप स्पीड', 'औसत पेस', 'ऊंचाई वृद्धि', 'कदम', 'कैलोरी', 'इतिहास', 'अभी कोई सत्र नहीं। लाइव टैब पर पहला सत्र रिकॉर्ड करें।', 'सत्र', 'कुल दूरी', 'कुल घंटे', 'अधिकतम स्पीड', 'स्प्लिट {n}, समय {p}', 'सत्र शुरू हुआ। हर सीमा से आगे बढ़ें।', 'सत्र सहेजा गया।', 'स्टोरी पोस्टर बनाएं'],
  mr: ['लाइव', 'विश्लेषण', 'स्टुडिओ', 'GPS सुरू करा', 'थांबवा व जतन करा', 'स्पीड चाचणी', 'अंतर', 'कालावधी', 'टॉप स्पीड', 'सरासरी पेस', 'उंची वाढ', 'पावले', 'कॅलरी', 'इतिहास', 'अद्याप सत्र नाही. लाइव टॅबवर पहिले सत्र रेकॉर्ड करा.', 'सत्रे', 'एकूण अंतर', 'एकूण तास', 'सर्वोच्च वेग', 'स्प्लिट {n}, वेळ {p}', 'सत्र सुरू झाले.', 'सत्र जतन झाले.', 'स्टोरी पोस्टर तयार करा'],
  gu: ['લાઇવ', 'વિશ્લેષણ', 'સ્ટુડિયો', 'GPS શરૂ કરો', 'રોકો અને સાચવો', 'સ્પીડ ટેસ્ટ', 'અંતર', 'સમયગાળો', 'ટોપ સ્પીડ', 'સરેરાશ પેસ', 'ઊંચાઈ વધારો', 'પગલાં', 'કેલરી', 'ઇતિહાસ', 'હજી કોઈ સત્ર નથી.', 'સત્રો', 'કુલ અંતર', 'કુલ કલાક', 'મહત્તમ સ્પીડ', 'સ્પ્લિટ {n}, સમય {p}', 'સત્ર શરૂ થયું.', 'સત્ર સચવાયું.', 'સ્ટોરી પોસ્ટર બનાવો'],
  bn: ['লাইভ', 'বিশ্লেষণ', 'স্টুডিও', 'GPS শুরু', 'থামান ও সংরক্ষণ', 'স্পিড টেস্ট', 'দূরত্ব', 'সময়কাল', 'সর্বোচ্চ গতি', 'গড় পেস', 'উচ্চতা বৃদ্ধি', 'পদক্ষেপ', 'ক্যালোরি', 'ইতিহাস', 'এখনও কোনো সেশন নেই।', 'সেশন', 'মোট দূরত্ব', 'মোট ঘণ্টা', 'শীর্ষ গতি', 'স্প্লিট {n}, সময় {p}', 'সেশন শুরু হয়েছে।', 'সেশন সংরক্ষিত।', 'স্টোরি পোস্টার তৈরি করুন'],
  pa: ['ਲਾਈਵ', 'ਵਿਸ਼ਲੇਸ਼ਣ', 'ਸਟੂਡੀਓ', 'GPS ਸ਼ੁਰੂ ਕਰੋ', 'ਰੋਕੋ ਤੇ ਸੇਵ ਕਰੋ', 'ਸਪੀਡ ਟੈਸਟ', 'ਦੂਰੀ', 'ਸਮਾਂ', 'ਟਾਪ ਸਪੀਡ', 'ਔਸਤ ਪੇਸ', 'ਉਚਾਈ ਵਾਧਾ', 'ਕਦਮ', 'ਕੈਲੋਰੀ', 'ਇਤਿਹਾਸ', 'ਹਾਲੇ ਕੋਈ ਸੈਸ਼ਨ ਨਹੀਂ।', 'ਸੈਸ਼ਨ', 'ਕੁੱਲ ਦੂਰੀ', 'ਕੁੱਲ ਘੰਟੇ', 'ਸਿਖਰ ਸਪੀਡ', 'ਸਪਲਿਟ {n}, ਸਮਾਂ {p}', 'ਸੈਸ਼ਨ ਸ਼ੁਰੂ ਹੋਇਆ।', 'ਸੈਸ਼ਨ ਸੇਵ ਹੋਇਆ।', 'ਸਟੋਰੀ ਪੋਸਟਰ ਬਣਾਓ'],
  ta: ['நேரலை', 'பகுப்பாய்வு', 'ஸ்டுடியோ', 'GPS தொடங்கு', 'நிறுத்தி சேமி', 'வேக சோதனை', 'தூரம்', 'காலம்', 'அதிகபட்ச வேகம்', 'சராசரி வேகம்', 'உயர அதிகரிப்பு', 'அடிகள்', 'கலோரி', 'வரலாறு', 'இன்னும் அமர்வுகள் இல்லை.', 'அமர்வுகள்', 'மொத்த தூரம்', 'மொத்த மணி', 'உச்ச வேகம்', 'பிரிவு {n}, நேரம் {p}', 'அமர்வு தொடங்கியது.', 'அமர்வு சேமிக்கப்பட்டது.', 'ஸ்டோரி போஸ்டர் உருவாக்கு'],
  te: ['లైవ్', 'విశ్లేషణ', 'స్టూడియో', 'GPS ప్రారంభించు', 'ఆపి సేవ్ చేయి', 'స్పీడ్ టెస్ట్', 'దూరం', 'వ్యవధి', 'టాప్ స్పీడ్', 'సగటు పేస్', 'ఎత్తు పెరుగుదల', 'అడుగులు', 'కేలరీలు', 'చరిత్ర', 'ఇంకా సెషన్లు లేవు.', 'సెషన్లు', 'మొత్తం దూరం', 'మొత్తం గంటలు', 'గరిష్ఠ వేగం', 'స్ప్లిట్ {n}, సమయం {p}', 'సెషన్ ప్రారంభమైంది.', 'సెషన్ సేవ్ అయింది.', 'స్టోరీ పోస్టర్ సృష్టించు'],
  kn: ['ಲೈವ್', 'ವಿಶ್ಲೇಷಣೆ', 'ಸ್ಟುಡಿಯೋ', 'GPS ಪ್ರಾರಂಭಿಸಿ', 'ನಿಲ್ಲಿಸಿ ಉಳಿಸಿ', 'ವೇಗ ಪರೀಕ್ಷೆ', 'ದೂರ', 'ಅವಧಿ', 'ಗರಿಷ್ಠ ವೇಗ', 'ಸರಾಸರಿ ಪೇಸ್', 'ಎತ್ತರ ಏರಿಕೆ', 'ಹೆಜ್ಜೆಗಳು', 'ಕ್ಯಾಲೊರಿ', 'ಇತಿಹಾಸ', 'ಇನ್ನೂ ಯಾವುದೇ ಸೆಷನ್ ಇಲ್ಲ.', 'ಸೆಷನ್‌ಗಳು', 'ಒಟ್ಟು ದೂರ', 'ಒಟ್ಟು ಗಂಟೆಗಳು', 'ಉನ್ನತ ವೇಗ', 'ಸ್ಪ್ಲಿಟ್ {n}, ಸಮಯ {p}', 'ಸೆಷನ್ ಪ್ರಾರಂಭವಾಯಿತು.', 'ಸೆಷನ್ ಉಳಿಸಲಾಗಿದೆ.', 'ಸ್ಟೋರಿ ಪೋಸ್ಟರ್ ರಚಿಸಿ'],
  ml: ['ലൈവ്', 'വിശകലനം', 'സ്റ്റുഡിയോ', 'GPS ആരംഭിക്കുക', 'നിർത്തി സേവ് ചെയ്യുക', 'സ്പീഡ് ടെസ്റ്റ്', 'ദൂരം', 'ദൈർഘ്യം', 'ടോപ് സ്പീഡ്', 'ശരാശരി പേസ്', 'ഉയര വർദ്ധന', 'ചുവടുകൾ', 'കലോറി', 'ചരിത്രം', 'ഇതുവരെ സെഷനുകളില്ല.', 'സെഷനുകൾ', 'ആകെ ദൂരം', 'ആകെ മണിക്കൂർ', 'പരമാവധി വേഗം', 'സ്പ്ലിറ്റ് {n}, സമയം {p}', 'സെഷൻ ആരംഭിച്ചു.', 'സെഷൻ സേവ് ചെയ്തു.', 'സ്റ്റോറി പോസ്റ്റർ സൃഷ്ടിക്കുക'],
  or: ['ଲାଇଭ୍', 'ବିଶ୍ଳେଷଣ', 'ଷ୍ଟୁଡିଓ', 'GPS ଆରମ୍ଭ', 'ବନ୍ଦ କରି ସେଭ୍', 'ସ୍ପିଡ୍ ଟେଷ୍ଟ', 'ଦୂରତା', 'ଅବଧି', 'ସର୍ବାଧିକ ବେଗ', 'ହାରାହାରି ପେସ୍', 'ଉଚ୍ଚତା ବୃଦ୍ଧି', 'ପାଦ', 'କ୍ୟାଲୋରି', 'ଇତିହାସ', 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ସେସନ୍ ନାହିଁ।', 'ସେସନ୍', 'ମୋଟ ଦୂରତା', 'ମୋଟ ଘଣ୍ଟା', 'ଶିଖର ବେଗ', 'ସ୍ପ୍ଲିଟ୍ {n}, ସମୟ {p}', 'ସେସନ୍ ଆରମ୍ଭ ହେଲା।', 'ସେସନ୍ ସେଭ୍ ହେଲା।', 'ଷ୍ଟୋରି ପୋଷ୍ଟର ତିଆରି'],
  ur: ['لائیو', 'تجزیہ', 'اسٹوڈیو', 'GPS شروع کریں', 'روکیں اور محفوظ کریں', 'اسپیڈ ٹیسٹ', 'فاصلہ', 'دورانیہ', 'ٹاپ اسپیڈ', 'اوسط رفتار', 'بلندی میں اضافہ', 'قدم', 'کیلوریز', 'تاریخ', 'ابھی کوئی سیشن نہیں۔', 'سیشنز', 'کل فاصلہ', 'کل گھنٹے', 'زیادہ سے زیادہ رفتار', 'اسپلٹ {n}، وقت {p}', 'سیشن شروع ہو گیا۔', 'سیشن محفوظ ہو گیا۔', 'اسٹوری پوسٹر بنائیں'],
  es: ['En vivo', 'Análisis', 'Estudio', 'Iniciar GPS', 'Parar y guardar', 'Probar velocidad', 'Distancia', 'Duración', 'Velocidad máx.', 'Ritmo medio', 'Desnivel', 'Pasos', 'Calorías', 'Historial', 'Aún no hay sesiones.', 'Sesiones', 'Distancia total', 'Horas totales', 'Velocidad pico', 'Parcial {n}, tiempo {p}', 'Sesión iniciada.', 'Sesión guardada.', 'Crear póster'],
  fr: ['En direct', 'Analyse', 'Studio', 'Démarrer GPS', 'Arrêter et enregistrer', 'Test vitesse', 'Distance', 'Durée', 'Vitesse max', 'Allure moy.', 'Dénivelé', 'Pas', 'Calories', 'Historique', 'Aucune séance pour le moment.', 'Séances', 'Distance totale', 'Heures totales', 'Vitesse de pointe', 'Fraction {n}, temps {p}', 'Séance démarrée.', 'Séance enregistrée.', 'Créer une story'],
  de: ['Live', 'Analyse', 'Studio', 'GPS starten', 'Stoppen & speichern', 'Tempotest', 'Distanz', 'Dauer', 'Höchsttempo', 'Ø Pace', 'Höhenmeter', 'Schritte', 'Kalorien', 'Verlauf', 'Noch keine Einheiten.', 'Einheiten', 'Gesamtdistanz', 'Gesamtstunden', 'Spitzentempo', 'Abschnitt {n}, Zeit {p}', 'Einheit gestartet.', 'Einheit gespeichert.', 'Story-Poster erstellen'],
  ar: ['مباشر', 'تحليلات', 'الاستوديو', 'بدء GPS', 'إيقاف وحفظ', 'اختبار السرعة', 'المسافة', 'المدة', 'السرعة القصوى', 'متوسط الوتيرة', 'الارتفاع المكتسب', 'الخطوات', 'السعرات', 'السجل', 'لا توجد جلسات بعد.', 'الجلسات', 'إجمالي المسافة', 'إجمالي الساعات', 'أعلى سرعة', 'المقطع {n}، الوقت {p}', 'بدأت الجلسة.', 'تم حفظ الجلسة.', 'إنشاء ملصق قصة'],
  ru: ['Live', 'Аналитика', 'Студия', 'Старт GPS', 'Стоп и сохранить', 'Тест скорости', 'Дистанция', 'Время', 'Макс. скорость', 'Ср. темп', 'Набор высоты', 'Шаги', 'Калории', 'История', 'Пока нет тренировок.', 'Тренировки', 'Общая дистанция', 'Всего часов', 'Пиковая скорость', 'Отрезок {n}, время {p}', 'Тренировка началась.', 'Тренировка сохранена.', 'Создать постер'],
  pt: ['Ao vivo', 'Análise', 'Estúdio', 'Iniciar GPS', 'Parar e salvar', 'Testar velocidade', 'Distância', 'Duração', 'Vel. máxima', 'Ritmo médio', 'Ganho de elevação', 'Passos', 'Calorias', 'Histórico', 'Nenhuma sessão ainda.', 'Sessões', 'Distância total', 'Horas totais', 'Velocidade pico', 'Parcial {n}, tempo {p}', 'Sessão iniciada.', 'Sessão salva.', 'Criar pôster'],
  ja: ['ライブ', '分析', 'スタジオ', 'GPS開始', '停止して保存', '速度テスト', '距離', '時間', '最高速度', '平均ペース', '獲得標高', '歩数', 'カロリー', '履歴', 'まだセッションがありません。', 'セッション', '総距離', '総時間', 'ピーク速度', 'スプリット{n}、タイム{p}', 'セッション開始。', 'セッションを保存しました。', 'ストーリー作成'],
  ko: ['라이브', '분석', '스튜디오', 'GPS 시작', '정지 후 저장', '속도 테스트', '거리', '시간', '최고 속도', '평균 페이스', '상승 고도', '걸음 수', '칼로리', '기록', '아직 세션이 없습니다.', '세션', '총 거리', '총 시간', '피크 속도', '구간 {n}, 시간 {p}', '세션을 시작합니다.', '세션이 저장되었습니다.', '스토리 포스터 만들기'],
  zh: ['实时', '分析', '工作室', '开始GPS', '停止并保存', '速度测试', '距离', '时长', '最高速度', '平均配速', '累计爬升', '步数', '卡路里', '历史', '暂无记录。', '次数', '总距离', '总时长', '峰值速度', '第{n}段，用时{p}', '开始记录。', '已保存。', '生成海报'],
  it: ['Live', 'Analisi', 'Studio', 'Avvia GPS', 'Ferma e salva', 'Test velocità', 'Distanza', 'Durata', 'Velocità max', 'Passo medio', 'Dislivello', 'Passi', 'Calorie', 'Cronologia', 'Nessuna sessione.', 'Sessioni', 'Distanza totale', 'Ore totali', 'Velocità di picco', 'Parziale {n}, tempo {p}', 'Sessione avviata.', 'Sessione salvata.', 'Crea poster'],
  tr: ['Canlı', 'Analiz', 'Stüdyo', 'GPS Başlat', 'Durdur ve Kaydet', 'Hız Testi', 'Mesafe', 'Süre', 'Maks. Hız', 'Ort. Tempo', 'İrtifa Kazancı', 'Adım', 'Kalori', 'Geçmiş', 'Henüz seans yok.', 'Seanslar', 'Toplam Mesafe', 'Toplam Saat', 'Zirve Hız', 'Bölüm {n}, süre {p}', 'Seans başladı.', 'Seans kaydedildi.', 'Hikaye Afişi Oluştur'],
  id: ['Langsung', 'Analitik', 'Studio', 'Mulai GPS', 'Berhenti & Simpan', 'Uji Kecepatan', 'Jarak', 'Durasi', 'Kecepatan Maks', 'Rata-rata Pace', 'Kenaikan Elevasi', 'Langkah', 'Kalori', 'Riwayat', 'Belum ada sesi.', 'Sesi', 'Total Jarak', 'Total Jam', 'Kecepatan Puncak', 'Split {n}, waktu {p}', 'Sesi dimulai.', 'Sesi disimpan.', 'Buat Poster Story'],
  th: ['สด', 'วิเคราะห์', 'สตูดิโอ', 'เริ่ม GPS', 'หยุดและบันทึก', 'ทดสอบความเร็ว', 'ระยะทาง', 'ระยะเวลา', 'ความเร็วสูงสุด', 'เพซเฉลี่ย', 'ความสูงที่ไต่', 'ก้าว', 'แคลอรี่', 'ประวัติ', 'ยังไม่มีเซสชัน', 'เซสชัน', 'ระยะทางรวม', 'ชั่วโมงรวม', 'ความเร็วพีค', 'ช่วงที่ {n} เวลา {p}', 'เริ่มเซสชันแล้ว', 'บันทึกเซสชันแล้ว', 'สร้างโปสเตอร์'],
}

const DICTS: Record<string, Record<TKey, string>> = Object.fromEntries(
  Object.entries(RAW).map(([code, values]) => [
    code,
    Object.fromEntries(KEYS.map((k, i) => [k, values[i] ?? RAW.en[i]])) as Record<TKey, string>,
  ]),
)

export function translate(lang: string, key: TKey, vars?: Record<string, string>) {
  let s = (DICTS[lang] ?? DICTS.en)[key]
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v)
  return s
}

export function getLanguage(code: string) {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0]
}
