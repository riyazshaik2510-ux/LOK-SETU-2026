const translations = {
    "en": {
        // General
        "brand_name": "LOK-SETU",
        "brand_subtitle": "Citizen Services Portal | Govt. of India",
        "back_to_dashboard": "Back to Dashboard",
        "home": "Home",
        "logout": "Logout",
        "mobile_number": "Mobile Number",
        "enter_10_digits": "Enter 10 Digits",
        "get_secure_otp": "Get Secure OTP",
        "track_complaint_status": "Track Complaint Status",
        "footer_text": "© 2026 Lok-Setu Portal. Ministry of Electronics & IT. All Rights Reserved.",

        // index.html
        "login_title": "Citizen Login",
        "login_subtitle": "Secure Access via Aadhaar-Linked Mobile",

        // dashboard.html
        "announcement": "📢 ANNOUNCEMENT: Power Grid maintenance scheduled for Sunday (2 AM - 4 AM). | ✅ NEW: Track your complaint status instantly using your Mobile Number. | 🇮🇳 Jai Hind: Committed to Digital Empowerment.",
        "select_department": "Select Department",
        "choose_service": "Choose a service to register or track a complaint",
        "electricity": "Electricity",
        "elec_desc": "Report Power Cuts, Meter Faults & Bill Issues",
        "select_service": "Select Service",
        "municipality": "Municipality",
        "muni_desc": "Garbage, Water Supply & Road Repairs",
        "lpg_gas": "LPG Gas",
        "lpg_desc": "New Booking & Leakage Reporting",

        // complaint.html
        "elec_portal_title": "Electricity Complaint Portal",
        "elec_portal_sub": "Select the nature of your electrical issue to generate a Ticket ID",
        "select_issue_type": "Select Issue Type",
        "elec_opt_power_cut": "Power Cut (No Electricity)",
        "elec_opt_meter": "Meter Fault / Reading Issue",
        "elec_opt_billing": "Billing & Payment Discrepancy",
        "elec_opt_new": "New Connection / Phase Change Request",
        "elec_opt_safety": "Safety Hazard (Sparking / Loose Wires)",
        "elec_opt_voltage": "Voltage Fluctuation / Low Voltage",
        "elec_opt_street": "Street Light Non-Functional",
        "detailed_description": "Detailed Description",
        "elec_desc_pl": "Enter area, time of power cut, or bill number...",
        "submit_report": "Submit Report",

        // lpg.html
        "lpg_portal_title": "LPG Gas Service Portal",
        "lpg_portal_sub": "Manage bookings and report distribution issues",
        "consumer_id": "Consumer ID",
        "lpg_id_pl": "17-digit ID Number",
        "select_facility": "Select Facility / Request Type",
        "lpg_opt_refill": "Refill Booking Request",
        "lpg_opt_delay": "Cylinder Delivery Delay",
        "lpg_opt_leak": "⚠️ Gas Leakage Reporting (High Priority)",
        "lpg_opt_new": "New Connection / KYC Update",
        "lpg_opt_subsidy": "Subsidy / Payment Related Issue",
        "lpg_opt_agency": "Agency Overcharging / Behavior",
        "lpg_desc_pl": "Mention agency name and specific problem...",
        "submit_request": "Submit Request",

        // municipality.html
        "muni_portal_title": "Municipality Grievance Portal",
        "muni_portal_sub": "Report local area issues to your Ward Office",
        "ward_number": "Ward Number / Area",
        "ward_pl": "e.g. Ward 12, Hitech City",
        "muni_opt_garbage": "Garbage Collection / Area Cleaning",
        "muni_opt_water": "Water Supply Disruption / Leakage",
        "muni_opt_road": "Potholes & Road Maintenance",
        "muni_opt_drain": "Drainage Overflow / Sewage Issue",
        "muni_opt_health": "Public Health & Sanitation",
        "muni_desc_pl": "Describe the location and problem clearly...",
        "submit_complaint": "Submit Complaint",

        // track.html
        "track_title": "Track Application Status",
        "track_sub": "Enter your Complaint ID (e.g. ELEC-9321)",
        "track_input_pl": "Enter Complaint ID",
        "search": "Search",
        "searching": "Searching...",
        "id_not_found": "ID Not Found",

        // app.js / auth.js Alerts
        "alert_auth_success": "✅ Authenticated Successfully!",
        "alert_auth_fail": "❌ Invalid OTP. Please try again.",
        "alert_phone_invalid": "Please enter a valid 10-digit mobile number.",
        "alert_enter_otp": "Enter the 6-digit OTP sent to your phone (Use 123456 for test number):",
        "alert_complaint_reg": "✅ {dept} Complaint Registered!\nTicket ID: {id}",
        "alert_fail_submit": "❌ Failed to submit. Error: {error}",

        // Tracking Card
        "ticket": "Ticket",
        "current_status": "Current Status",
        "submission_date": "Submission Date",
        "issue_type": "Issue Type",
        "details": "Details",
    },
    "hi": {
        "brand_name": "LOK-SETU (लोक-सेतु)",
        "brand_subtitle": "नागरिक सेवा पोर्टल | भारत सरकार",
        "back_to_dashboard": "डैशबोर्ड पर वापस जाएं",
        "home": "होम",
        "logout": "लॉग आउट",
        "mobile_number": "मोबाइल नंबर",
        "enter_10_digits": "10 अंक दर्ज करें",
        "get_secure_otp": "सुरक्षित OTP प्राप्त करें",
        "track_complaint_status": "शिकायत की स्थिति ट्रैक करें",
        "footer_text": "© 2026 लोक-सेतु पोर्टल। इलेक्ट्रॉनिक्स और आईटी मंत्रालय। सर्वाधिकार सुरक्षित।",

        "login_title": "नागरिक लॉगिन",
        "login_subtitle": "आधार-लिंक्ड मोबाइल के माध्यम से सुरक्षित पहुँच",

        "announcement": "📢 घोषणा: रविवार (सुबह 2 बजे - 4 बजे) के लिए पावर ग्रिड रखरखाव निर्धारित है। | ✅ नया: अपने मोबाइल नंबर का उपयोग करके अपनी शिकायत स्थिति को तुरंत ट्रैक करें। | 🇮🇳 जय हिंद: डिजिटल सशक्तिकरण के लिए प्रतिबद्ध।",
        "select_department": "विभाग चुनें",
        "choose_service": "शिकायत दर्ज करने या ट्रैक करने के लिए एक सेवा चुनें",
        "electricity": "बिजली",
        "elec_desc": "बिजली कटौती, मीटर दोष और बिल समस्याओं की रिपोर्ट करें",
        "select_service": "सेवा चुनें",
        "municipality": "नगर पालिका",
        "muni_desc": "कचरा, जल आपूर्ति और सड़क की मरम्मत",
        "lpg_gas": "एलपीजी गैस",
        "lpg_desc": "नयी बुकिंग और रिसाव की रिपोर्टिंग",

        "elec_portal_title": "बिजली शिकायत पोर्टल",
        "elec_portal_sub": "टिकट आईडी उत्पन्न करने के लिए अपनी बिजली समस्या की प्रकृति का चयन करें",
        "select_issue_type": "समस्या प्रकार चुनें",
        "elec_opt_power_cut": "बिजली कटौती (बिजली नहीं)",
        "elec_opt_meter": "मीटर दोष / रीडिंग समस्या",
        "elec_opt_billing": "बिलिंग और भुगतान विसंगति",
        "elec_opt_new": "नया कनेक्शन / चरण परिवर्तन अनुरोध",
        "elec_opt_safety": "सुरक्षा खतरा (स्पार्किंग / ढीले तार)",
        "elec_opt_voltage": "वोल्टेज में उतार-चढ़ाव / कम वोल्टेज",
        "elec_opt_street": "स्ट्रीट लाइट काम नहीं कर रही है",
        "detailed_description": "विस्तृत विवरण",
        "elec_desc_pl": "बिजली कटौती का क्षेत्र, समय या बिल नंबर दर्ज करें...",
        "submit_report": "रिपोर्ट जमा करें",

        "lpg_portal_title": "एलपीजी गैस सेवा पोर्टल",
        "lpg_portal_sub": "बुकिंग प्रबंधित करें और वितरण समस्याओं की रिपोर्ट करें",
        "consumer_id": "उपभोक्ता आईडी",
        "lpg_id_pl": "17-अंकीय आईडी नंबर",
        "select_facility": "सुविधा / अनुरोध प्रकार चुनें",
        "lpg_opt_refill": "रिफिल बुकिंग अनुरोध",
        "lpg_opt_delay": "सिलेंडर वितरण में देरी",
        "lpg_opt_leak": "⚠️ गैस रिसाव रिपोर्टिंग (उच्च प्राथमिकता)",
        "lpg_opt_new": "नया कनेक्शन / केवाईसी अपडेट",
        "lpg_opt_subsidy": "सब्सिडी / भुगतान संबंधी समस्या",
        "lpg_opt_agency": "एजेंसी ओवरचार्जिंग / व्यवहार",
        "lpg_desc_pl": "एजेंसी का नाम और विशिष्ट समस्या का उल्लेख करें...",
        "submit_request": "अनुरोध जमा करें",

        "muni_portal_title": "नगर पालिका शिकायत पोर्टल",
        "muni_portal_sub": "अपने वार्ड कार्यालय को स्थानीय क्षेत्र की समस्याओं की रिपोर्ट करें",
        "ward_number": "वार्ड नंबर / क्षेत्र",
        "ward_pl": "उदा. वार्ड 12, हाईटेक सिटी",
        "muni_opt_garbage": "कचरा संग्रहण / क्षेत्र की सफाई",
        "muni_opt_water": "जल आपूर्ति में व्यवधान / रिसाव",
        "muni_opt_road": "गड्ढे और सड़क का रखरखाव",
        "muni_opt_drain": "जल निकासी अतिप्रवाह / सीवेज समस्या",
        "muni_opt_health": "सार्वजनिक स्वास्थ्य और स्वच्छता",
        "muni_desc_pl": "स्थान और समस्या का स्पष्ट वर्णन करें...",
        "submit_complaint": "शिकायत दर्ज करें",

        "track_title": "आवेदन की स्थिति ट्रैक करें",
        "track_sub": "अपनी शिकायत आईडी दर्ज करें (उदा. ELEC-9321)",
        "track_input_pl": "शिकायत आईडी दर्ज करें",
        "search": "खोज",
        "searching": "खोज रहा है...",
        "id_not_found": "आईडी नहीं मिली",

        "alert_auth_success": "✅ सफलतापूर्वक प्रमाणित!",
        "alert_auth_fail": "❌ अमान्य OTP. कृपया पुनः प्रयास करें।",
        "alert_phone_invalid": "कृपया 10 अंकों का वैध मोबाइल नंबर दर्ज करें।",
        "alert_enter_otp": "आपके फोन पर भेजे गए 6-अंकीय OTP को दर्ज करें (परीक्षण नंबर के लिए 123456 का उपयोग करें):",
        "alert_complaint_reg": "✅ {dept} शिकायत दर्ज की गई!\nटिकट आईडी: {id}",
        "alert_fail_submit": "❌ जमा करने में विफल। त्रुटि: {error}",

        "ticket": "टिकट",
        "current_status": "वर्तमान स्थिति",
        "submission_date": "प्रस्तुत करने की तिथि",
        "issue_type": "समस्या का प्रकार",
        "details": "विवरण",
    },
    "te": {
        "brand_name": "LOK-SETU (లోక్-సేతు)",
        "brand_subtitle": "సిటిజన్ సర్వీసెస్ పోర్టల్ | భారత ప్రభుత్వం",
        "back_to_dashboard": "డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి",
        "home": "హోమ్",
        "logout": "లాగ్ అవుట్",
        "mobile_number": "మొబైల్ నంబర్",
        "enter_10_digits": "10 అంకెలను నమోదు చేయండి",
        "get_secure_otp": "సురక్షిత OTP పొందండి",
        "track_complaint_status": "ఫిర్యాదు స్థితిని ట్రాక్ చేయండి",
        "footer_text": "© 2026 లోక్-సేతు పోర్టల్. ఎలక్ట్రానిక్స్ & ఐటీ మంత్రిత్వ శాఖ. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.",

        "login_title": "సిటిజన్ లాగిన్",
        "login_subtitle": "ఆధార్-లింక్డ్ మొబైల్ ద్వారా సురక్షిత యాక్సెస్",

        "announcement": "📢 ప్రకటన: పవర్ గ్రిడ్ నిర్వహణ ఆదివారం (ఉదయం 2 - 4 గంటలు) షెడ్యూల్ చేయబడింది. | ✅ కొత్తది: మీ మొబైల్ నంబర్‌ను ఉపయోగించి మీ ఫిర్యాదు స్థితిని తక్షణమే ట్రాక్ చేయండి. | 🇮🇳 జై హింద్: డిజిటల్ సాధికారతకు కట్టుబడి ఉన్నాం.",
        "select_department": "విభాగాన్ని ఎంచుకోండి",
        "choose_service": "ఫిర్యాదును నమోదు చేయడానికి లేదా ట్రాక్ చేయడానికి సేవను ఎంచుకోండి",
        "electricity": "విద్యుత్",
        "elec_desc": "విద్యుత్ కోతలు, మీటర్ లోపాలు & బిల్ సమస్యలను నివేదించండి",
        "select_service": "సేవను ఎంచుకోండి",
        "municipality": "మున్సిపాలిటీ",
        "muni_desc": "చెత్త, నీటి సరఫరా & రోడ్ మరమ్మతులు",
        "lpg_gas": "LPG గ్యాస్",
        "lpg_desc": "కొత్త బుకింగ్ & లీకేజీ రిపోర్టింగ్",

        "elec_portal_title": "విద్యుత్ ఫిర్యాదుల పోర్టల్",
        "elec_portal_sub": "టికెట్ IDని రూపొందించడానికి మీ విద్యుత్ సమస్య స్వభావాన్ని ఎంచుకోండి",
        "select_issue_type": "సమస్య రకాన్ని ఎంచుకోండి",
        "elec_opt_power_cut": "విద్యుత్ కోత (విద్యుత్ లేదు)",
        "elec_opt_meter": "మీటర్ లోపం / రీడింగ్ సమస్య",
        "elec_opt_billing": "బిల్లింగ్ మరియు చెల్లింపు వ్యత్యాసం",
        "elec_opt_new": "కొత్త కనెక్షన్ / ఫేజ్ మార్పు అభ్యర్థన",
        "elec_opt_safety": "భద్రతా ప్రమాదం (స్పార్కింగ్ / వదులైన వైర్లు)",
        "elec_opt_voltage": "వోల్టేజ్ ஏற்றతగ్గులు / తక్కువ వోల్టేజ్",
        "elec_opt_street": "వీధి దీపం పనిచేయడం లేదు",
        "detailed_description": "వివరణాత్మక వివరణ",
        "elec_desc_pl": "ప్రాంతం, విద్యుత్ కోత సమయం లేదా బిల్ నంబర్‌ను నమోదు చేయండి...",
        "submit_report": "నివేదికను పంపండి",

        "lpg_portal_title": "LPG గ్యాస్ సర్వీస్ పోర్టల్",
        "lpg_portal_sub": "బుకింగ్‌లను నిర్వహించండి మరియు పంపిణీ సమస్యలను నివేదించండి",
        "consumer_id": "వినియోగదారు ID",
        "lpg_id_pl": "17-అంకెల ID సంఖ్య",
        "select_facility": "సౌకర్యం / అభ్యర్థన రకాన్ని ఎంచుకోండి",
        "lpg_opt_refill": "రీఫిల్ బుకింగ్ అభ్యర్థన",
        "lpg_opt_delay": "సిలిండర్ పంపిణీలో ఆలస్యం",
        "lpg_opt_leak": "⚠️ గ్యాస్ లీకేజీ రిపోర్టింగ్ (అత్యధిక ప్రాధాన్యత)",
        "lpg_opt_new": "కొత్త కనెక్షన్ / KYC అప్‌డేట్",
        "lpg_opt_subsidy": "సబ్సిడీ / చెల్లింపు సంబంధిత సమస్య",
        "lpg_opt_agency": "ఏజెన్సీ అదనపు ఛార్జీలు / ప్రవర్తన",
        "lpg_desc_pl": "ఏజెన్సీ పేరు మరియు నిర్దిష్ట సమస్యను పేర్కొనండి...",
        "submit_request": "అభ్యర్థనను పంపండి",

        "muni_portal_title": "మున్సిపాలిటీ ఫిర్యాదుల పోర్టల్",
        "muni_portal_sub": "స్థానిక ప్రాంత సమస్యలను మీ వార్డ్ కార్యాలయానికి నివేదించండి",
        "ward_number": "వార్డ్ సంఖ్య / ప్రాంతం",
        "ward_pl": "ఉదా. వార్డ్ 12, హైటెక్ సిటీ",
        "muni_opt_garbage": "చెత్త సేకరణ / ప్రాంతం శుభ్రపరచడం",
        "muni_opt_water": "నీటి సరఫరా అంతరాయం / లీకేజీ",
        "muni_opt_road": "గుంతలు మరియు రహదారి నిర్వహణ",
        "muni_opt_drain": "నీటి పారుదల ఓవర్‌ఫ్లో / మురుగునీటి సమస్య",
        "muni_opt_health": "ప్రజారోగ్యం & పారిశుద్ధ్యం",
        "muni_desc_pl": "ప్రదేశం మరియు సమస్యను స్పష్టంగా వివరించండి...",
        "submit_complaint": "ఫిర్యాదును పంపండి",

        "track_title": "దరఖాస్తు స్థితిని ట్రాక్ చేయండి",
        "track_sub": "మీ ఫిర్యాదు IDని నమోదు చేయండి (ఉదా. ELEC-9321)",
        "track_input_pl": "ఫిర్యాదు IDని నమోదు చేయండి",
        "search": "వెతుకు",
        "searching": "వెతుకుతోంది...",
        "id_not_found": "ID కనుగొనబడలేదు",

        "alert_auth_success": "✅ విజయవంతంగా ధృవీకరించబడింది!",
        "alert_auth_fail": "❌ చెల్లని OTP. దయచేసి మళ్లీ ప్రయత్నించండి.",
        "alert_phone_invalid": "దయచేసి చెల్లుబాటు అయ్యే 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి.",
        "alert_enter_otp": "మీ ఫోన్‌కు పంపిన 6-అంకెల OTPని నమోదు చేయండి (పరీక్ష సంఖ్య కోసం 123456ని ఉపయోగించండి):",
        "alert_complaint_reg": "✅ {dept} ఫిర్యాదు నమోదు చేయబడింది!\nటికెట్ ID: {id}",
        "alert_fail_submit": "❌ పంపడం విఫలమైంది. లోపం: {error}",

        "ticket": "టికెట్",
        "current_status": "ప్రస్తుత స్థితి",
        "submission_date": "సమర్పణ తేదీ",
        "issue_type": "సమస్య రకం",
        "details": "వివరాలు",
    }
};

let currentLang = localStorage.getItem('loksetu_lang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('loksetu_lang', lang);
    applyTranslations();
}

function getTranslation(key) {
    return translations[currentLang][key] || translations['en'][key] || key;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.innerHTML = getTranslation(key); // Use innerHTML to allow custom HTML formatting within translations
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.setAttribute('placeholder', getTranslation(key));
    });

    // Update the language picker's select value if one exists
    const picker = document.getElementById('langPicker');
    if (picker) {
        picker.value = currentLang;
    }
}

// On Page Load
document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
});
