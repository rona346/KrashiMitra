import { useState, useRef, useEffect } from "react";
import "./App.css";

// -------------------------------------------------------------------
// SVG Icons (Zero external dependencies)
// -------------------------------------------------------------------

function IconLeaf({ size = 20, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6" />
    </svg>
  );
}

function IconUpload({ size = 24, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

function IconCamera({ size = 20, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

function IconDroplet({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  );
}

function IconSun({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function IconCloudRain({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="16" y1="13" x2="16" y2="21" />
      <line x1="8" y1="13" x2="8" y2="21" />
      <line x1="12" y1="15" x2="12" y2="23" />
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" />
    </svg>
  );
}

function IconSatellite({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 7 9 3 5 7l4 4" />
      <path d="m17 11 4 4-4 4-4-4" />
      <path d="m8 12 4 4 6-6-4-4Z" />
      <path d="m16 8 3-3" />
      <path d="M9 21a6 6 0 0 0-6-6" />
    </svg>
  );
}

function IconShield({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function IconAlertTriangle({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function IconSparkles({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  );
}

function IconSend({ size = 16, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function IconPin({ size = 14, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconLocate({ size = 15, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="2" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="22" y2="12" />
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

function IconWaterTap({ size = 18, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 2h6v3H9z" />
      <path d="M12 5v5" />
      <path d="M4 14h16a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2z" />
      <path d="M12 19v2" />
    </svg>
  );
}

function IconMic({ size = 16, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  );
}

function IconVolume({ size = 16, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function IconSquare({ size = 14, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
    </svg>
  );
}

// -------------------------------------------------------------------
// Centralized UI Localization Dictionary (Step 1 + Step 2)
// -------------------------------------------------------------------

const UI_STRINGS = {
  hinglish: {
    hero: {
      title: "KrishiMitra AI",
      badge: "आपका स्मार्ट कृषि साथी",
      subtitle: "एआई-संचालित फसल रोग पहचान, मिट्टी विश्लेषण और कृषि सलाह",
    },
    diagnostics: {
      title: "फसल रोग निदान एवं खेत टेलीमेट्री",
      subtitle: "स्पष्ट पत्ती की तस्वीर अपलोड करें और खेत के पैरामीटर दर्ज कर सटीक एआई सलाह पाएं।",
      readyBadge: (name, sizeKb) => `✓ तैयार (${name} • ${sizeKb} KB)`,
      dropzoneTitle: "पत्ती की तस्वीर चुनें या यहाँ खींचकर छोड़ें",
      dropzoneDesc: "सटीक रोग पहचान के लिए स्वस्थ या रोगग्रस्त पत्ती की फोटो अपलोड करें",
      dropzoneSpecs: "समर्थित प्रारूप: JPG, JPEG, PNG, WEBP • न्यूनतम आकार: 128×128px या अधिक",
      previewLoaded: "पत्ती की तस्वीर लोड हो गई",
      previewImgAlt: "चुनी गई फसल पत्ती का पूर्वावलोकन",
      changePhoto: "फोटो बदलें",
      previewEmptyTitle: "कोई तस्वीर नहीं चुनी गई",
      previewEmptyDesc: "विश्लेषण शुरू करने के लिए पत्ती की फोटो अपलोड करें",
      demoLocation: "डिफ़ॉल्ट डेमो स्थान:",
      demoLocationDetails: "उदयपुर, राजस्थान (24.5854°N, 73.7125°E) • आधारभूत नमी: 62%",
      soilMoistureLabel: "मृदा नमी (%)",
      soilMoisturePlaceholder: "उदा. 62",
      latitudeLabel: "अक्षांश (Latitude)",
      latitudePlaceholder: "उदा. 24.5854",
      longitudeLabel: "देशांतर (Longitude)",
      longitudePlaceholder: "उदा. 73.7125",
      useCurrentLocationBtn: "मेरा वर्तमान स्थान उपयोग करें",
      locatingBtn: "स्थान प्राप्त किया जा रहा है...",
      locationHelperHint: "या नीचे अक्षांश और देशांतर मैन्युअल रूप से दर्ज करें",
      locationSuccessMsg: "वर्तमान खेत का स्थान भर दिया गया है। आवश्यकता होने पर आप नीचे मान बदल सकते हैं।",
      locationUnsupportedMsg: "आपका ब्राउज़र स्थान (GPS) सुविधा का समर्थन नहीं करता। कृपया नीचे अक्षांश और देशांतर मैन्युअल रूप से दर्ज करें।",
      locationPermissionDeniedMsg: "स्थान की अनुमति अस्वीकृत है। कृपया ब्राउज़र सेटिंग्स में लोकेशन की अनुमति दें या नीचे अक्षांश और देशांतर मैन्युअल रूप से दर्ज करें।",
      locationUnavailableMsg: "वर्तमान स्थान उपलब्ध नहीं हो सका। कृपया डिवाइस GPS/इंटरनेट जांचें या नीचे अक्षांश और देशांतर मैन्युअल रूप से दर्ज करें।",
      locationTimeoutMsg: "स्थान प्राप्त करने में समय समाप्त हो गया। कृपया दोबारा प्रयास करें या नीचे अक्षांश और देशांतर मैन्युअल रूप से दर्ज करें।",
      locationUnknownErrorMsg: "स्थान प्राप्त करने में समस्या आई। कृपया दोबारा प्रयास करें या नीचे अक्षांश और देशांतर मैन्युअल रूप से दर्ज करें।",
      analyzeBtn: "फसल का विश्लेषण करें",
      analyzingBtn: "फसल का विश्लेषण हो रहा है...",
      msgInvalidImage: "कृपया मान्य छवि फ़ाइल (PNG, JPG, JPEG, WEBP) अपलोड करें।",
      msgImageSelected: (name) => `"${name}" चुनी गई। विश्लेषण के लिए "फसल का विश्लेषण करें" पर क्लिक करें।`,
      msgSelectImagePrompt: "कृपया पहले किसी फसल की पत्ती की तस्वीर चुनें या अपलोड करें।",
      msgAnalyzing: "रोग निदान AI, मौसम टेलीमेट्री और Sentinel-2 विश्लेषण जारी है...",
      msgNetworkError: "सर्वर से कनेक्ट करने में असमर्थ। कृपया बैकएंड सर्वर की स्थिति जांचें।",
      msgAnalysisComplete: (disease, conf) => `विश्लेषण पूर्ण: ${disease} | विश्वास: ${conf}%`,
    },
    chat: {
      title: "किसान एआई चैट",
      subtitle: "हिंदी या अंग्रेजी में खेती से जुड़े सवाल पूछें (रोग के लक्षण, सावधानियां, उर्वरक सलाह)",
      activeBadge: "सक्रिय: हिंदी / Hinglish",
      chips: [
        "टमाटर में पत्ती धब्बा रोग के क्या लक्षण हैं?",
        "ड्रिप सिंचाई में कितनी खाद देनी चाहिए?",
        "मिट्टी में नाइट्रोजन की कमी कैसे पूरी करें?",
      ],
      placeholderListening: "आपकी आवाज़ सुन रहे हैं... कृपया बोलें",
      placeholderDefault: "अपनी फसल के बारे में पूछें (उदा. टमाटर की फसल में क्या सावधानियाँ रखें?)...",
      micTitleListening: "आवाज़ सुनना बंद करें",
      micTitleDefault: "बोलकर पूछें",
      micLabelListening: "रोकें",
      micLabelDefault: "बोलें",
      askAi: "AI से पूछें",
      thinking: "सोच रहे हैं...",
      listeningIndicator: "सुन रहे हैं... कृपया अपना सवाल बोलें।",
      assistantTitle: "कृषि मित्र सहायक",
      ttsListen: "सुनें",
      ttsStop: "रोकें",
      ttsTitleListen: "उत्तर बोलकर सुनें",
      ttsTitleStop: "आवाज़ रोकें",
      emptyQuestionError: "कृपया अपना सवाल दर्ज करें।",
      chatNetworkError: "कृषि मित्र AI से कनेक्शन नहीं हो पा रहा है। कृपया दोबारा प्रयास करें।",
      voiceNotSupported:
        "आपके ब्राउज़र में आवाज़ पहचान समर्थित नहीं है। कृपया Google Chrome या Microsoft Edge का उपयोग करें।",
      micPermissionDenied:
        "माइक्रोफ़ोन की अनुमति अस्वीकृत है। कृपया ब्राउज़र सेटिंग्स में माइक्रोफ़ोन की अनुमति दें।",
      noSpeechDetected:
        "कोई आवाज़ नहीं सुनाई दी। कृपया माइक्रोफ़ोन के पास साफ़ आवाज़ में बोलें।",
      voiceRecognitionError: (err) =>
        `आवाज़ पहचान में समस्या आई (${err})। कृपया दोबारा प्रयास करें।`,
      voiceStartFailed:
        "आवाज़ पहचान शुरू नहीं हो सकी। कृपया दोबारा प्रयास करें।",
      ttsNotSupported:
        "इस ब्राउज़र में बोलकर सुनाने की सुविधा समर्थित नहीं है।",
    },
    telemetry: {
      sectionTitle: "एकीकृत टेलीमेट्री और निदान विवरण",
      sectionSubtitle:
        "कंप्यूटर विज़न, स्थानीय मृदा रिकॉर्ड, मौसम पूर्वानुमान और Sentinel-2 सैटेलाइट अवलोकन से एकीकृत बहुआयामी बुद्धिमत्ता।",
      badgeLive: "लाइव टेलीमेट्री लोड हो गई",
      badgeAwaiting: "विश्लेषण इनपुट की प्रतीक्षा है",
      awaitingAnalysis: "विश्लेषण की प्रतीक्षा है",
      cropConditionLabel: "पहचानी गई फसल की स्थिति",
      classBadge: (idx) => `श्रेणी #${idx}`,
      noConditionDetected: "कोई रोग नहीं पहचाना गया",
      modelConfidence: (conf) => `Harimitra मॉडल विश्वास: ${conf}%`,
      cropConditionPrompt:
        "Harimitra AI से निदान प्राप्त करने के लिए फसल की पत्ती की तस्वीर अपलोड करें।",
      overallRiskLabel: "खेत का समग्र जोखिम",
      riskLevels: {
        HIGH: "उच्च (HIGH)",
        MEDIUM: "मध्यम (MEDIUM)",
        LOW: "कम (LOW)",
      },
      riskBreakdown: (disease, water, weather) =>
        `रोग: ${disease} • नमी: ${water} • मौसम: ${weather}`,
      riskPrompt:
        "रोग गंभीरता, मृदा नमी और मौसम टेलीमेट्री से आकलित।",
      soilMoistureLabel: "मृदा नमी",
      soilMoistureSubResult: "रूट-ज़ोन कैलिब्रेटेड",
      irrigationLabel: "सिंचाई सलाह",
      irrigationSubResult: "स्वचालित थ्रेशोल्ड आधारित",
      irrigationLevels: {
        "Irrigation Required": "सिंचाई आवश्यक है",
        "Irrigation Not Required": "सिंचाई की आवश्यकता नहीं है",
        "Irrigation Not Required - Soil Moisture High":
          "सिंचाई की आवश्यकता नहीं है - नमी पर्याप्त है",
      },
      weatherLabel: "मौसम एवं तापमान",
      humiditySub: (hum) => `आर्द्रता: ${hum}% (Open-Meteo)`,
      rainForecastLabel: "वर्षा का पूर्वानुमान",
      precipitationProbSub: "वर्षा की संभावना",
      satelliteNdviLabel: "सैटेलाइट NDVI",
      satelliteBadge: "Sentinel-2",
      unavailable: "अनुपलब्ध",
      meanVegetationIndex: "औसत वनस्पति सूचकांक",
      observationLabel: "अवलोकन तारीख:",
      cloudLabel: "बादल:",
      sourceLabel: "डेटा स्रोत:",
      defaultSource: "Sentinel-2 / Google Earth Engine",
    },
    advisory: {
      sectionTitle: "एआई कृषि सलाह",
      sectionSubtitle:
        "Harimitra रोग चेतावनी, मृदा स्वास्थ्य कार्ड और मौसम टेलीमेट्री से उत्पन्न कृषि सलाह",
      providerBadge: "Gemini प्राथमिक • OpenRouter बैकअप",
      emptyAdvisory: "एआई कृषि सलाह वर्तमान में उपलब्ध नहीं है।",
    },
    actions: {
      sectionTitle: "प्राथमिकता-आधारित खेत कार्रवाइयां",
      sectionSubtitle:
        "सभी डायग्नोस्टिक और टेलीमेट्री डेटा से तैयार की गई प्राथमिकता-आधारित खेत कार्रवाइयां।",
      badgeReady: () => "कार्रवाइयां तैयार",
      labelAction: "कार्रवाई:",
      labelRationale: "कारण:",
      labelEvidence: "साक्ष्य:",
      labelDataSource: "डेटा स्रोत:",
      emptyActions:
        "वर्तमान परिस्थितियों के आधार पर किसी तत्काल कार्रवाई की आवश्यकता नहीं है।",
    },
    crops: {
      sectionTitle: "वैकल्पिक फसल सिफारिशें",
      currentCropLabel: "वर्तमान खेत की फसल:",
      rankedSubtitle: "• कृषि उपयुक्तता के आधार पर रैंक किया गया",
      completenessBadge: (comp) => {
        const localizedComp =
          comp === "GOOD"
            ? "उत्कृष्ट (GOOD)"
            : comp === "PARTIAL"
              ? "आंशिक (PARTIAL)"
              : comp === "INSUFFICIENT"
                ? "अपर्याप्त (INSUFFICIENT)"
                : comp;
        return `डेटा पूर्णता: ${localizedComp}`;
      },
      suitabilityLabels: {
        HIGH: "उच्च उपयुक्तता (HIGH)",
        MODERATE: "मध्यम उपयुक्तता (MODERATE)",
        LOW: "कम उपयुक्तता (LOW)",
      },
      matchScoreLabel: "मैच स्कोर:",
      rationaleHeading: "सिफारिश के कृषि संबंधी कारण:",
      emptyRecommendations:
        "वर्तमान परिस्थितियों के लिए कोई वैकल्पिक फसल सिफारिश उपलब्ध नहीं है।",
      limitationsHeading: "डेटा संबंधी सीमाएं:",
    },
    soil: {
      sectionTitle: "मृदा स्वास्थ्य कार्ड (12 पैरामीटर)",
      sectionSubtitle:
        "राष्ट्रीय मृदा स्वास्थ्य कार्ड योजना बेंचमार्क डेटा • उदयपुर ज़िला, राजस्थान",
      badgeLoaded: "12 पैरामीटर लोड हुए",
      primaryMacronutrients: "प्रमुख पोषक तत्व",
      secondaryMicronutrients: "द्वितीयक एवं सूक्ष्म पोषक तत्व",
      physicalChemical: "भौतिक एवं रासायनिक गुण",
      dataSource:
        "डेटा स्रोत: मृदा स्वास्थ्य कार्ड पोर्टल रिकॉर्ड, राजस्थान राज्य, उदयपुर ज़िला।",
    },
    agristack: {
      sectionTitle: "खेत का विवरण (AgriStack प्रारूप)",
      sectionSubtitle:
        "कृषि हेतु डिजिटल सार्वजनिक अवसंरचना • किसान एवं भूखंड विवरण",
      badgeDemo: "डेमो / सिंथेटिक डेटा",
      labels: {
        farmerId: "किसान पहचान संख्या (ID)",
        farmerName: "किसान का नाम",
        location: "स्थान",
        registeredCrop: "पंजीकृत फसल",
        plotArea: "भूखंड का क्षेत्रफल",
        season: "फसल मौसम",
        irrigation: "सिंचाई पद्धति",
        soilTexture: "मिट्टी का प्रकार",
      },
      acresUnit: "एकड़",
      disclaimer:
        "डेमो / सिंथेटिक डेटा — यह आधिकारिक लाइव AgriStack रिकॉर्ड नहीं है।",
    },
    footer: {
      title:
        "कृषिमित्र AI • स्मार्ट फसल निदान एवं कृषि इंटेलिजेंस • Google Build with Gemini • Local Impact",
      disclaimer:
        "एआई सलाह केवल निर्णय समर्थन हेतु है। रासायनिक उपचार से पहले हमेशा स्थानीय कृषि विज्ञान केंद्र (KVK) से पुष्टि करें।",
    },
  },
  english: {
    hero: {
      title: "KrishiMitra AI",
      badge: "Your Smart Farming Companion",
      subtitle: "AI-powered crop disease detection, soil insights & farm advisory",
    },
    diagnostics: {
      title: "Crop Disease Diagnostics & Field Telemetry",
      subtitle: "Upload a clear leaf photo and provide farm parameters to get AI-powered insights.",
      readyBadge: (name, sizeKb) => `✓ Ready (${name} • ${sizeKb} KB)`,
      dropzoneTitle: "Click or Drag & Drop a Leaf Photo",
      dropzoneDesc: "Upload healthy or diseased leaf images for pathology diagnosis",
      dropzoneSpecs: "Supported: JPG, JPEG, PNG, WEBP • Target: 128×128px or higher",
      previewLoaded: "Leaf Image Loaded",
      previewImgAlt: "Selected crop leaf preview",
      changePhoto: "Change Photo",
      previewEmptyTitle: "No image selected",
      previewEmptyDesc: "Upload a leaf image to begin analysis",
      demoLocation: "Default Demo Location:",
      demoLocationDetails: "Udaipur, Rajasthan (24.5854°N, 73.7125°E) • Baseline Moisture: 62%",
      soilMoistureLabel: "Soil Moisture (%)",
      soilMoisturePlaceholder: "e.g. 62",
      latitudeLabel: "Latitude",
      latitudePlaceholder: "e.g. 24.5854",
      longitudeLabel: "Longitude",
      longitudePlaceholder: "e.g. 73.7125",
      useCurrentLocationBtn: "Use My Current Location",
      locatingBtn: "Getting Location...",
      locationHelperHint: "Or enter latitude and longitude manually below",
      locationSuccessMsg: "Current location filled. You can still edit the coordinates below if needed.",
      locationUnsupportedMsg: "Geolocation is not supported by your browser. Please enter latitude and longitude manually below.",
      locationPermissionDeniedMsg: "Location permission was denied. Please allow location access in your browser settings or enter latitude and longitude manually below.",
      locationUnavailableMsg: "Unable to determine your location right now. Please check GPS/network or enter latitude and longitude manually below.",
      locationTimeoutMsg: "Location request timed out. Please try again or enter latitude and longitude manually below.",
      locationUnknownErrorMsg: "Could not retrieve your location. Please try again or enter latitude and longitude manually below.",
      analyzeBtn: "Analyze Crop",
      analyzingBtn: "Analyzing Crop...",
      msgInvalidImage: "Please upload an image file (PNG, JPG, JPEG, WEBP).",
      msgImageSelected: (name) => `Selected "${name}". Click "Analyze Crop" to evaluate.`,
      msgSelectImagePrompt: "Please select or upload a crop leaf image first.",
      msgAnalyzing: "Running Harimitra Disease AI, weather telemetry & Sentinel-2 analysis...",
      msgNetworkError: "Unable to connect to backend server. Please verify backend status.",
      msgAnalysisComplete: (disease, conf) => `Analysis complete: ${disease} | Confidence: ${conf}%`,
    },
    chat: {
      title: "Farmer AI Chat",
      subtitle: "Ask agricultural questions in Hindi or English (Symptoms, precautions, fertilizer advice)",
      activeBadge: "Active: English",
      chips: [
        "What precautions to take for tomato target spot?",
        "How often should I run drip irrigation?",
        "How to treat nitrogen deficiency in soil?",
      ],
      placeholderListening: "Listening to your voice... Speak now",
      placeholderDefault: "Ask a farming question (e.g., What precautions should I take for tomato crop?)...",
      micTitleListening: "Stop listening",
      micTitleDefault: "Voice Input (Speak in English)",
      micLabelListening: "Stop",
      micLabelDefault: "Speak",
      askAi: "Ask AI",
      thinking: "Thinking...",
      listeningIndicator: "Listening... Speak your question now.",
      assistantTitle: "KrishiMitra Assistant",
      ttsListen: "Listen",
      ttsStop: "Stop",
      ttsTitleListen: "Listen to response",
      ttsTitleStop: "Stop audio",
      emptyQuestionError: "Please enter a question.",
      chatNetworkError: "Unable to connect to KrishiMitra AI assistant. Please try again.",
      voiceNotSupported:
        "Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.",
      micPermissionDenied:
        "Microphone access denied. Please allow microphone access in browser permissions.",
      noSpeechDetected:
        "No speech detected. Please speak clearly into your microphone.",
      voiceRecognitionError: (err) =>
        `Voice recognition error (${err}). Please try again.`,
      voiceStartFailed:
        "Unable to start speech recognition. Please try again.",
      ttsNotSupported:
        "Text-to-speech is not supported in this browser.",
    },
    telemetry: {
      sectionTitle: "Unified Telemetry & Diagnostics Overview",
      sectionSubtitle:
        "Integrated multi-modal intelligence across computer vision, in-situ soil records, meteorological forecasts & Sentinel-2 satellite observation.",
      badgeLive: "Live Telemetry Loaded",
      badgeAwaiting: "Awaiting Analysis Input",
      awaitingAnalysis: "Awaiting analysis",
      cropConditionLabel: "Detected Crop Condition",
      classBadge: (idx) => `Class #${idx}`,
      noConditionDetected: "No condition detected",
      modelConfidence: (conf) => `Harimitra Model Confidence: ${conf}%`,
      cropConditionPrompt:
        "Upload a crop leaf photo to run Harimitra AI inference.",
      overallRiskLabel: "Overall Farm Risk",
      riskLevels: {
        HIGH: "HIGH",
        MEDIUM: "MEDIUM",
        LOW: "LOW",
      },
      riskBreakdown: (disease, water, weather) =>
        `Disease: ${disease} • Moisture: ${water} • Weather: ${weather}`,
      riskPrompt:
        "Computed from disease severity, moisture & forecast telemetry.",
      soilMoistureLabel: "Soil Moisture",
      soilMoistureSubResult: "Root-zone calibrated",
      irrigationLabel: "Irrigation Advice",
      irrigationSubResult: "Automated threshold",
      irrigationLevels: {
        "Irrigation Required": "Irrigation Required",
        "Irrigation Not Required": "Irrigation Not Required",
        "Irrigation Not Required - Soil Moisture High":
          "Irrigation Not Required - Soil Moisture High",
      },
      weatherLabel: "Weather & Temperature",
      humiditySub: (hum) => `Humidity: ${hum}% (Open-Meteo)`,
      rainForecastLabel: "Rain Forecast",
      precipitationProbSub: "Precipitation probability",
      satelliteNdviLabel: "Satellite NDVI",
      satelliteBadge: "Sentinel-2",
      unavailable: "Unavailable",
      meanVegetationIndex: "Mean vegetation index",
      observationLabel: "Observation:",
      cloudLabel: "Cloud:",
      sourceLabel: "Source:",
      defaultSource: "Sentinel-2 / Google Earth Engine",
    },
    advisory: {
      sectionTitle: "AI Agricultural Advisory",
      sectionSubtitle:
        "Agronomic recommendations generated from Harimitra disease alert, soil health card & weather telemetry",
      providerBadge: "Gemini Primary • OpenRouter Fallback",
      emptyAdvisory: "AI advisory is currently unavailable.",
    },
    actions: {
      sectionTitle: "Prioritized Farm Actions",
      sectionSubtitle:
        "Field-grounded, prioritized actions synthesized across all diagnostic and telemetry streams.",
      badgeReady: (count) => (count === 1 ? "Action Ready" : "Actions Ready"),
      labelAction: "Action:",
      labelRationale: "Rationale:",
      labelEvidence: "Evidence:",
      labelDataSource: "Data Source:",
      emptyActions:
        "No immediate field actions required based on current telemetry.",
    },
    crops: {
      sectionTitle: "Alternative Crop Recommendations",
      currentCropLabel: "Current Farm Crop:",
      rankedSubtitle: "• Ranked by deterministic agronomic suitability",
      completenessBadge: (comp) => `Completeness: ${comp}`,
      suitabilityLabels: {
        HIGH: "HIGH SUITABILITY",
        MODERATE: "MODERATE SUITABILITY",
        LOW: "LOW SUITABILITY",
      },
      matchScoreLabel: "Match Score:",
      rationaleHeading: "Agronomic Rationale:",
      emptyRecommendations:
        "No alternative crop recommendations available for current telemetry.",
      limitationsHeading: "Data Limitations:",
    },
    soil: {
      sectionTitle: "Soil Health Card (12 Parameters)",
      sectionSubtitle:
        "National Soil Health Card Scheme benchmark data • Udaipur District, Rajasthan",
      badgeLoaded: "12 Parameters Loaded",
      primaryMacronutrients: "Primary Macronutrients",
      secondaryMicronutrients: "Secondary & Micronutrients",
      physicalChemical: "Physical & Chemical",
      dataSource:
        "Data source: Soil Health Card portal records for Rajasthan state, Udaipur district.",
    },
    agristack: {
      sectionTitle: "Farm Context (AgriStack Format)",
      sectionSubtitle:
        "Digital Public Infrastructure for Agriculture • Farmer & Plot Schema",
      badgeDemo: "Demo / Synthetic Data",
      labels: {
        farmerId: "Farmer ID",
        farmerName: "Farmer Name",
        location: "Location",
        registeredCrop: "Registered Crop",
        plotArea: "Plot Area",
        season: "Season",
        irrigation: "Irrigation",
        soilTexture: "Soil Texture",
      },
      acresUnit: "acres",
      disclaimer:
        "Demo / Synthetic Data — not an official live AgriStack record.",
    },
    footer: {
      title:
        "KrishiMitra AI • Smart Crop Diagnostics & Agricultural Intelligence • Google Build with Gemini • Local Impact",
      disclaimer:
        "AI advisory is decision-support only. Always verify with local agricultural experts (KVK) before applying chemical treatments.",
    },
  },
};

// -------------------------------------------------------------------
// Main Component
// -------------------------------------------------------------------

function App() {
  const [analysis, setAnalysis] = useState("");
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");
  const [chatReply, setChatReply] = useState("");
  const [isChatting, setIsChatting] = useState(false);
  const [chatError, setChatError] = useState("");
  const [language, setLanguage] = useState("hinglish");
  const strings = UI_STRINGS[language] || UI_STRINGS.hinglish;
  const [soilMoisture, setSoilMoisture] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Voice Assistant State
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceError, setVoiceError] = useState("");

  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const languageRef = useRef(language);
  const isMountedRef = useRef(true);
  const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
  console.log("Current API_URL:", API_URL);

  // Keep languageRef synchronized
  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  // Cleanup speech synthesis and recognition on unmount
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onresult = null;
          recognitionRef.current.onerror = null;
          recognitionRef.current.onend = null;
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  // Safe language switcher that stops any active voice sessions and clears input
  const handleLanguageChange = (newLang) => {
    if (newLang === language) return;
    const nextStrings = UI_STRINGS[newLang] || UI_STRINGS.hinglish;

    // 1. Immediately clear the chat message input, including any existing voice transcript
    setMessage("");
    setChatError("");

    // 2. Stop any active speech synthesis
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setIsSpeaking(false);

    // 3. Stop any active speech recognition
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
    setVoiceError("");

    // 4. Update status banner if an image or analysis is active
    if (selectedFile && !result) {
      setAnalysis(nextStrings.diagnostics.msgImageSelected(selectedFile.name));
    } else if (result) {
      const diseaseLabel = result.analysis?.replaceAll("___", " ") || "Processed";
      const confPct = (result.confidence * 100).toFixed(1);
      setAnalysis(nextStrings.diagnostics.msgAnalysisComplete(diseaseLabel, confPct));
    }

    // 5. Update language ref & state so the next microphone session uses the new language (hi-IN or en-IN)
    languageRef.current = newLang;
    setLanguage(newLang);
  };

  // Handle image selection
  const handleFile = (file) => {
    const s = UI_STRINGS[languageRef.current || language] || UI_STRINGS.hinglish;
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setAnalysis(s.diagnostics.msgInvalidImage);
      return;
    }
    setSelectedFile(file);
    setImagePreview(URL.createObjectURL(file));
    setAnalysis(s.diagnostics.msgImageSelected(file.name));
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  // Reset image
  const handleResetImage = (e) => {
    if (e) e.stopPropagation();
    setSelectedFile(null);
    setImagePreview("");
    setAnalysis("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Use browser Geolocation API to fill farm latitude & longitude
  const handleUseCurrentLocation = () => {
    if (isLocating) return;

    if (
      typeof navigator === "undefined" ||
      !navigator.geolocation ||
      typeof navigator.geolocation.getCurrentPosition !== "function"
    ) {
      setLocationStatus({ type: "error", reason: "unsupported" });
      return;
    }

    setIsLocating(true);
    setLocationStatus(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (!isMountedRef.current) return;
        const { latitude: lat, longitude: lon } = position.coords || {};
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
          setLocationStatus({ type: "error", reason: "unavailable" });
          setIsLocating(false);
          return;
        }
        setLatitude(lat.toFixed(6));
        setLongitude(lon.toFixed(6));
        setLocationStatus({ type: "success" });
        setIsLocating(false);
      },
      (error) => {
        if (!isMountedRef.current) return;
        let reason = "unknown";
        if (error) {
          if (error.code === error.PERMISSION_DENIED || error.code === 1) {
            reason = "permission_denied";
          } else if (
            error.code === error.POSITION_UNAVAILABLE ||
            error.code === 2
          ) {
            reason = "unavailable";
          } else if (error.code === error.TIMEOUT || error.code === 3) {
            reason = "timeout";
          }
        }
        setLocationStatus({ type: "error", reason });
        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    );
  };

  const getLocationErrorMessage = (reason) => {
    switch (reason) {
      case "unsupported":
        return strings.diagnostics.locationUnsupportedMsg;
      case "permission_denied":
        return strings.diagnostics.locationPermissionDeniedMsg;
      case "unavailable":
        return strings.diagnostics.locationUnavailableMsg;
      case "timeout":
        return strings.diagnostics.locationTimeoutMsg;
      default:
        return strings.diagnostics.locationUnknownErrorMsg;
    }
  };

  const handleLatitudeChange = (e) => {
    setLatitude(e.target.value);
    if (locationStatus) setLocationStatus(null);
  };

  const handleLongitudeChange = (e) => {
    setLongitude(e.target.value);
    if (locationStatus) setLocationStatus(null);
  };

  // POST /analyze
  const handleAnalyze = async () => {
    const s = UI_STRINGS[languageRef.current || language] || UI_STRINGS.hinglish;
    if (!selectedFile) {
      setAnalysis(s.diagnostics.msgSelectImagePrompt);
      return;
    }

    setAnalysis(s.diagnostics.msgAnalyzing);
    setIsAnalyzing(true);

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append(
      "soil_moisture",
      soilMoisture !== "" ? soilMoisture : "62.0",
    );
    formData.append("latitude", latitude !== "" ? latitude : "24.5854");
    formData.append("longitude", longitude !== "" ? longitude : "73.7125");
    formData.append("language", language);

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Analysis failed: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
      const diseaseLabel = data.analysis?.replaceAll("___", " ") || "Processed";
      const confPct = (data.confidence * 100).toFixed(1);
      setAnalysis(s.diagnostics.msgAnalysisComplete(diseaseLabel, confPct));
    } catch (error) {
      console.error("Analyze error:", error);
      setAnalysis(s.diagnostics.msgNetworkError);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // POST /chat
  const handleChat = async (customQuestion) => {
    const s = UI_STRINGS[languageRef.current || language] || UI_STRINGS.hinglish;
    if (isChatting) return;
    const questionText = (
      typeof customQuestion === "string" ? customQuestion : message
    ).trim();
    if (!questionText) {
      setChatError(s.chat.emptyQuestionError);
      return;
    }

    // Stop listening if active
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsListening(false);

    // Stop speech synthesis if active
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setIsSpeaking(false);

    setChatError("");
    setVoiceError("");
    setChatReply(s.chat.thinking);
    setIsChatting(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: questionText,
          language: language,
        }),
      });

      if (!response.ok) {
        throw new Error(`Chat failed: ${response.status}`);
      }

      const data = await response.json();
      setChatReply(data.reply);
    } catch (error) {
      console.error("Chat error:", error);
      setChatReply(s.chat.chatNetworkError);
    } finally {
      setIsChatting(false);
    }
  };

  // Voice Input (STT) Toggle
  const handleToggleListening = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
      setIsSpeaking(false);
    }

    const currentLang = languageRef.current || language;
    const currentStrings = UI_STRINGS[currentLang] || UI_STRINGS.hinglish;
    const SpeechRecognition =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      setVoiceError(currentStrings.chat.voiceNotSupported);
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsListening(false);
      return;
    }

    setVoiceError("");
    if (chatError) setChatError("");

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onresult = null;
          recognitionRef.current.onerror = null;
          recognitionRef.current.onend = null;
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = currentLang === "english" ? "en-IN" : "hi-IN";
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        if (event.results && event.results[0] && event.results[0][0]) {
          const transcript = event.results[0][0].transcript;
          setMessage(transcript);
        }
      };

      recognition.onerror = (event) => {
        console.warn("Speech recognition error:", event.error);
        setIsListening(false);
        recognitionRef.current = null;
        const errLang = languageRef.current || language;
        const errStrings = UI_STRINGS[errLang] || UI_STRINGS.hinglish;
        if (
          event.error === "not-allowed" ||
          event.error === "permission-denied"
        ) {
          setVoiceError(errStrings.chat.micPermissionDenied);
        } else if (event.error === "no-speech") {
          setVoiceError(errStrings.chat.noSpeechDetected);
        } else if (event.error !== "aborted") {
          setVoiceError(errStrings.chat.voiceRecognitionError(event.error));
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error("Speech recognition start failed:", err);
      setIsListening(false);
      recognitionRef.current = null;
      const errLang = languageRef.current || language;
      const errStrings = UI_STRINGS[errLang] || UI_STRINGS.hinglish;
      setVoiceError(errStrings.chat.voiceStartFailed);
    }
  };

  // Voice Output (TTS) Toggle
  const handleToggleSpeak = (rawText) => {
    const activeLang = languageRef.current || language;
    const activeStrings = UI_STRINGS[activeLang] || UI_STRINGS.hinglish;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceError(activeStrings.chat.ttsNotSupported);
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const cleanText = (rawText || "")
      .replace(/[*#_`~]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanText) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const targetLang = activeLang === "english" ? "en-IN" : "hi-IN";
    utterance.lang = targetLang;

    try {
      const voices = window.speechSynthesis.getVoices() || [];
      const prefix = activeLang === "english" ? "en" : "hi";
      const matched = voices.find(
        (v) => v.lang && v.lang.toLowerCase().startsWith(prefix),
      );
      if (matched) {
        utterance.voice = matched;
      }
    } catch {
      // ignore
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = (e) => {
      if (e.error !== "canceled" && e.error !== "interrupted") {
        console.warn("Speech synthesis error:", e);
      }
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Rain probability resolver from Open-Meteo
  const rainProbability =
    result?.weather?.rain_probability != null
      ? result.weather.rain_probability
      : result?.weather?.forecast?.precipitation_probability_max?.[0] != null
        ? result.weather.forecast.precipitation_probability_max[0]
        : null;

  return (
    <div className="km-dashboard">
      {/* ===================================================================
          1. HEADER / HERO
          =================================================================== */}
      <header className="km-hero-card">
        <div className="km-hero-inner">
          <div className="km-hero-brand">
            <div className="km-logo-icon">
              <IconLeaf size={28} color="#ffffff" />
            </div>
            <div className="km-hero-title-group">
              <div className="km-hero-title-row">
                <h1 className="km-hero-title">{strings.hero.title}</h1>
                <span className="km-hero-badge">
                  {strings.hero.badge}
                </span>
              </div>
              <p className="km-hero-subtitle">
                {strings.hero.subtitle}
              </p>
            </div>
          </div>

          {/* Bilingual Switcher */}
          <div className="km-lang-switcher">
            <button
              type="button"
              className={`km-lang-btn ${language === "hinglish" ? "active" : ""}`}
              onClick={() => handleLanguageChange("hinglish")}
            >
              हिंदी / Hinglish
            </button>
            <button
              type="button"
              className={`km-lang-btn ${language === "english" ? "active" : ""}`}
              onClick={() => handleLanguageChange("english")}
            >
              English
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================
          2. DIAGNOSTICS SECTION (3-column layout)
          =================================================================== */}
      <section className="km-card km-diagnostics-card">
        <div className="km-section-header">
          <div>
            <h2 className="km-section-title">
              <IconCamera size={20} color="#15803d" />
              {strings.diagnostics.title}
            </h2>
            <p className="km-section-subtitle">
              {strings.diagnostics.subtitle}
            </p>
          </div>
          {selectedFile && (
            <span className="km-badge km-badge-green">
              {strings.diagnostics.readyBadge(
                selectedFile.name,
                (selectedFile.size / 1024).toFixed(1),
              )}
            </span>
          )}
        </div>

        <div className="km-diagnostics-grid">
          {/* LEFT COLUMN: Large drag-and-drop leaf image upload zone */}
          <div
            className={`km-dropzone ${isDragOver ? "drag-active" : ""}`}
            onDragOver={handleDragOver}
            onDragEnter={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFile(e.target.files[0]);
                }
              }}
            />
            <div className="km-dropzone-icon-wrap">
              <IconUpload size={26} color="#15803d" />
            </div>
            <div className="km-dropzone-title">
              {strings.diagnostics.dropzoneTitle}
            </div>
            <div className="km-dropzone-desc">
              {strings.diagnostics.dropzoneDesc}
            </div>
            <div className="km-dropzone-specs">
              {strings.diagnostics.dropzoneSpecs}
            </div>
          </div>

          {/* CENTER COLUMN: Image preview panel */}
          <div className="km-preview-panel">
            {imagePreview ? (
              <div className="km-preview-content">
                <img
                  src={imagePreview}
                  alt={strings.diagnostics.previewImgAlt}
                  className="km-preview-img"
                />
                <div className="km-preview-meta">
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: "700",
                      color: "#14532d",
                    }}
                  >
                    {strings.diagnostics.previewLoaded}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#64748b",
                      marginTop: "2px",
                    }}
                  >
                    {selectedFile?.name} (
                    {(selectedFile?.size / 1024).toFixed(1)} KB)
                  </div>
                  <button
                    type="button"
                    onClick={handleResetImage}
                    style={{
                      marginTop: "8px",
                      background: "transparent",
                      color: "#dc2626",
                      border: "1px solid #fca5a5",
                      borderRadius: "6px",
                      padding: "4px 10px",
                      fontSize: "12px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    {strings.diagnostics.changePhoto}
                  </button>
                </div>
              </div>
            ) : (
              <div className="km-preview-empty">
                <div className="km-preview-empty-icon">
                  <IconCamera size={26} color="#94a3b8" />
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: "700",
                    color: "#475569",
                  }}
                >
                  {strings.diagnostics.previewEmptyTitle}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    marginTop: "4px",
                    maxWidth: "200px",
                  }}
                >
                  {strings.diagnostics.previewEmptyDesc}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Parameters & Analyze button */}
          <div className="km-params-panel km-diagnostics-col-params">
            <div>
              {/* 3. Small Informational Badge */}
              <div className="km-location-badge">
                <span className="km-location-badge-icon">
                  <IconPin size={15} color="#059669" />
                </span>
                <div>
                  <strong>{strings.diagnostics.demoLocation}</strong>{" "}
                  {strings.diagnostics.demoLocationDetails}
                </div>
              </div>

              <div className="km-form-group">
                <label className="km-form-label">
                  <IconDroplet size={14} color="#0284c7" />
                  {strings.diagnostics.soilMoistureLabel}
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className="km-input"
                  value={soilMoisture}
                  onChange={(e) => setSoilMoisture(e.target.value)}
                  placeholder={strings.diagnostics.soilMoisturePlaceholder}
                />
              </div>

              <div className="km-location-actions">
                <button
                  type="button"
                  onClick={handleUseCurrentLocation}
                  disabled={isLocating}
                  className="km-btn-location"
                >
                  {isLocating ? (
                    <>
                      <span className="km-spinner km-spinner-dark" />
                      <span>{strings.diagnostics.locatingBtn}</span>
                    </>
                  ) : (
                    <>
                      <IconLocate size={15} color="#15803d" />
                      <span>{strings.diagnostics.useCurrentLocationBtn}</span>
                    </>
                  )}
                </button>

                {locationStatus?.type === "success" && (
                  <div
                    className="km-location-feedback km-location-feedback-success"
                    role="status"
                  >
                    <span>✓</span>
                    <span>{strings.diagnostics.locationSuccessMsg}</span>
                  </div>
                )}

                {locationStatus?.type === "error" && (
                  <div
                    className="km-location-feedback km-location-feedback-error"
                    role="alert"
                  >
                    <span>⚠</span>
                    <span>
                      {getLocationErrorMessage(locationStatus.reason)}
                    </span>
                  </div>
                )}

                {!locationStatus && (
                  <div className="km-location-hint">
                    {strings.diagnostics.locationHelperHint}
                  </div>
                )}
              </div>

              <div className="km-form-group">
                <label className="km-form-label" htmlFor="km-latitude-input">
                  <IconPin size={14} color="#16a34a" />
                  {strings.diagnostics.latitudeLabel}
                </label>
                <input
                  id="km-latitude-input"
                  type="number"
                  step="any"
                  className="km-input"
                  value={latitude}
                  onChange={handleLatitudeChange}
                  placeholder={strings.diagnostics.latitudePlaceholder}
                />
              </div>

              <div className="km-form-group">
                <label className="km-form-label" htmlFor="km-longitude-input">
                  <IconPin size={14} color="#16a34a" />
                  {strings.diagnostics.longitudeLabel}
                </label>
                <input
                  id="km-longitude-input"
                  type="number"
                  step="any"
                  className="km-input"
                  value={longitude}
                  onChange={handleLongitudeChange}
                  placeholder={strings.diagnostics.longitudePlaceholder}
                />
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="km-btn-primary"
              >
                {isAnalyzing ? (
                  <>
                    <span className="km-spinner" />
                    <span>{strings.diagnostics.analyzingBtn}</span>
                  </>
                ) : (
                  <>
                    <IconSparkles size={16} color="#ffffff" />
                    <span>{strings.diagnostics.analyzeBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Status / Alert Bar */}
        {analysis && (
          <div
            style={{
              marginTop: "16px",
              padding: "10px 14px",
              borderRadius: "8px",
              background: result ? "#ecfdf5" : "#f0fdf4",
              border: `1px solid ${result ? "#a7f3d0" : "#bbf7d0"}`,
              color: "#166534",
              fontSize: "13px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>{result ? "✓" : "ℹ"}</span>
            <span>{analysis}</span>
          </div>
        )}
      </section>

      {/* ===================================================================
          4. UNIFIED TELEMETRY & DIAGNOSTICS OVERVIEW
          =================================================================== */}
      <section className="km-telemetry-section">
        <div className="km-section-header">
          <div>
            <h2 className="km-section-title">
              <IconShield size={20} color="#15803d" />
              {strings.telemetry.sectionTitle}
            </h2>
            <p className="km-section-subtitle">
              {strings.telemetry.sectionSubtitle}
            </p>
          </div>
          <span className="km-badge km-badge-gray">
            {result
              ? strings.telemetry.badgeLive
              : strings.telemetry.badgeAwaiting}
          </span>
        </div>

        {/* FIRST ROW: Detected Crop Condition & Overall Farm Risk */}
        <div className="km-telemetry-row-1">
          {/* Card 1: Detected Crop Condition */}
          <div
            className="km-metric-card"
            style={{
              borderLeft: "5px solid #16a34a",
              background: "#ffffff",
            }}
          >
            <div className="km-metric-header">
              <span className="km-metric-label">
                <IconLeaf size={16} color="#16a34a" />
                {strings.telemetry.cropConditionLabel}
              </span>
              {result && (
                <span className="km-badge km-badge-green">
                  {strings.telemetry.classBadge(result.class_index)}
                </span>
              )}
            </div>

            <div style={{ margin: "6px 0 4px" }}>
              {result ? (
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: "800",
                    color: "#14532d",
                    lineHeight: "1.25",
                    wordBreak: "break-word",
                  }}
                >
                  {result.analysis?.replaceAll("___", " ") ||
                    strings.telemetry.noConditionDetected}
                </div>
              ) : (
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#94a3b8",
                  }}
                >
                  {strings.telemetry.awaitingAnalysis}
                </div>
              )}
            </div>

            <div className="km-metric-sub">
              {result
                ? strings.telemetry.modelConfidence(
                    (result.confidence * 100).toFixed(2),
                  )
                : strings.telemetry.cropConditionPrompt}
            </div>
          </div>

          {/* Card 2: Overall Farm Risk */}
          <div
            className="km-metric-card"
            style={{
              borderLeft: `5px solid ${getRiskColor(result?.risk?.overall_risk)}`,
              background: "#ffffff",
            }}
          >
            <div className="km-metric-header">
              <span className="km-metric-label">
                <IconAlertTriangle
                  size={16}
                  color={getRiskColor(result?.risk?.overall_risk)}
                />
                {strings.telemetry.overallRiskLabel}
              </span>
              {result?.risk?.overall_risk && (
                <span
                  className="km-badge"
                  style={{
                    background: getRiskBg(result.risk.overall_risk),
                    color: getRiskColor(result.risk.overall_risk),
                    border: `1px solid ${getRiskColor(result.risk.overall_risk)}33`,
                  }}
                >
                  {strings.telemetry.riskLevels[result.risk.overall_risk] ||
                    result.risk.overall_risk}
                </span>
              )}
            </div>

            <div style={{ margin: "6px 0 4px" }}>
              {result ? (
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: "800",
                    color: getRiskColor(result.risk.overall_risk),
                    lineHeight: "1.25",
                  }}
                >
                  {strings.telemetry.riskLevels[result.risk.overall_risk] ||
                    result.risk.overall_risk}
                </div>
              ) : (
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#94a3b8",
                  }}
                >
                  {strings.telemetry.awaitingAnalysis}
                </div>
              )}
            </div>

            <div className="km-metric-sub">
              {result?.risk
                ? strings.telemetry.riskBreakdown(
                    strings.telemetry.riskLevels[result.risk.disease_risk] ||
                      result.risk.disease_risk,
                    strings.telemetry.riskLevels[result.risk.water_risk] ||
                      result.risk.water_risk,
                    strings.telemetry.riskLevels[result.risk.weather_risk] ||
                      result.risk.weather_risk,
                  )
                : strings.telemetry.riskPrompt}
            </div>
          </div>
        </div>

        {/* SECOND ROW: 5 Metric Cards */}
        <div className="km-telemetry-row-2">
          {/* 1. Soil Moisture */}
          <div className="km-metric-card">
            <div className="km-metric-header">
              <span className="km-metric-label">
                <IconDroplet size={15} color="#0284c7" />
                {strings.telemetry.soilMoistureLabel}
              </span>
            </div>
            <div className="km-metric-value" style={{ color: "#0284c7" }}>
              {result ? `${result.soil_moisture}%` : "—"}
            </div>
            <p className="km-metric-sub">
              {result
                ? strings.telemetry.soilMoistureSubResult
                : strings.telemetry.awaitingAnalysis}
            </p>
          </div>

          {/* 2. Irrigation Advice */}
          <div className="km-metric-card">
            <div className="km-metric-header">
              <span className="km-metric-label">
                <IconWaterTap size={15} color="#059669" />
                {strings.telemetry.irrigationLabel}
              </span>
            </div>
            <div
              style={{
                fontSize: "15px",
                fontWeight: "700",
                color: result?.irrigation?.includes("Not Required")
                  ? "#15803d"
                  : result?.irrigation
                    ? "#d97706"
                    : "#0f172a",
                lineHeight: "1.3",
                margin: "6px 0 4px",
              }}
            >
              {result
                ? strings.telemetry.irrigationLevels[result.irrigation] ||
                  result.irrigation
                : "—"}
            </div>
            <p className="km-metric-sub">
              {result
                ? strings.telemetry.irrigationSubResult
                : strings.telemetry.awaitingAnalysis}
            </p>
          </div>

          {/* 3. Weather & Temperature */}
          <div className="km-metric-card">
            <div className="km-metric-header">
              <span className="km-metric-label">
                <IconSun size={15} color="#ea580c" />
                {strings.telemetry.weatherLabel}
              </span>
            </div>
            <div className="km-metric-value" style={{ color: "#ea580c" }}>
              {result?.weather?.temperature != null
                ? `${result.weather.temperature}°C`
                : "—"}
            </div>
            <p className="km-metric-sub">
              {result?.weather?.humidity != null
                ? strings.telemetry.humiditySub(result.weather.humidity)
                : strings.telemetry.awaitingAnalysis}
            </p>
          </div>

          {/* 4. Rain Forecast */}
          <div className="km-metric-card">
            <div className="km-metric-header">
              <span className="km-metric-label">
                <IconCloudRain size={15} color="#2563eb" />
                {strings.telemetry.rainForecastLabel}
              </span>
            </div>
            <div className="km-metric-value" style={{ color: "#2563eb" }}>
              {rainProbability != null ? `${rainProbability}%` : "—"}
            </div>
            <p className="km-metric-sub">
              {result
                ? strings.telemetry.precipitationProbSub
                : strings.telemetry.awaitingAnalysis}
            </p>
          </div>

          {/* 5. SATELLITE NDVI (Sentinel-2 / Google Earth Engine) */}
          <div
            className="km-metric-card"
            style={{
              borderTop: "3px solid #059669",
              background: "#ffffff",
            }}
          >
            <div className="km-metric-header">
              <span className="km-metric-label">
                <IconSatellite size={15} color="#059669" />
                {strings.telemetry.satelliteNdviLabel}
              </span>
              <span
                className="km-badge km-badge-green"
                style={{ fontSize: "10px", padding: "1px 6px" }}
              >
                {strings.telemetry.satelliteBadge}
              </span>
            </div>

            <div>
              <div
                style={{
                  fontSize: "22px",
                  fontWeight: "800",
                  color: "#059669",
                  lineHeight: "1.2",
                  margin: "4px 0 2px",
                }}
              >
                {result?.satellite?.available &&
                typeof result.satellite.ndvi_mean === "number"
                  ? result.satellite.ndvi_mean.toFixed(2)
                  : result
                    ? strings.telemetry.unavailable
                    : "—"}
              </div>
              <div style={{ fontSize: "11px", color: "#64748b" }}>
                {strings.telemetry.meanVegetationIndex}
              </div>
            </div>

            <div
              style={{
                borderTop: "1px solid #f1f5f9",
                paddingTop: "6px",
                marginTop: "6px",
                fontSize: "11px",
                color: "#475569",
                lineHeight: "1.4",
              }}
            >
              {result?.satellite?.observation_date && (
                <div>
                  <strong>{strings.telemetry.observationLabel}</strong>{" "}
                  {formatObservationDate(
                    result.satellite.observation_date,
                    language,
                  )}
                </div>
              )}
              {result?.satellite?.cloud_percentage != null && (
                <div>
                  <strong>{strings.telemetry.cloudLabel}</strong>{" "}
                  {result.satellite.cloud_percentage.toFixed(1)}%
                </div>
              )}
              <div style={{ color: "#64748b", marginTop: "2px" }}>
                <strong>{strings.telemetry.sourceLabel}</strong>{" "}
                {result?.satellite?.source ||
                  strings.telemetry.defaultSource}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          DEEP INTELLIGENCE PANELS (Conditional on result)
          =================================================================== */}
      {result && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            marginBottom: "24px",
          }}
        >
          {/* 7. AI AGRICULTURAL ADVISORY */}
          <section className="km-card km-advisory-card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "14px",
                borderBottom: "1px solid #e2e8f0",
                paddingBottom: "10px",
              }}
            >
              <div>
                <h2
                  style={{
                    margin: 0,
                    color: "#14532d",
                    fontSize: "19px",
                    fontWeight: "800",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <IconSparkles size={20} color="#15803d" />
                  {strings.advisory.sectionTitle}
                </h2>
                <p
                  style={{
                    margin: "3px 0 0",
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  {strings.advisory.sectionSubtitle}
                </p>
              </div>
              <span className="km-badge km-badge-green">
                {strings.advisory.providerBadge}
              </span>
            </div>

            <div className="km-advisory-container">
              {renderFormattedAdvisory(
                language === "hinglish"
                  ? result.advisory_hi || result.advisory
                  : result.advisory_en || result.advisory,
                language,
              )}
            </div>
          </section>

          {/* PRIORITIZED FARM ACTIONS */}
          <section className="km-card km-actions-card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "16px",
                borderBottom: "1px solid #e2e8f0",
                paddingBottom: "10px",
              }}
            >
              <div>
                <h2
                  style={{
                    margin: 0,
                    color: "#14532d",
                    fontSize: "19px",
                    fontWeight: "800",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <IconShield size={20} color="#15803d" />
                  {strings.actions.sectionTitle}
                </h2>
                <p
                  style={{
                    margin: "3px 0 0",
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  {strings.actions.sectionSubtitle}
                </p>
              </div>
              {Array.isArray(result?.farm_actions) && result.farm_actions.length > 0 && (
                <span className="km-badge km-badge-green">
                  {result.farm_actions.length}{" "}
                  {strings.actions.badgeReady(result.farm_actions.length)}
                </span>
              )}
            </div>

            {Array.isArray(result?.farm_actions) && result.farm_actions.length > 0 ? (
              <div className="km-actions-grid">
                {result.farm_actions.map((act, index) => {
                  const localized = getLocalizedFarmAction(act, language);
                  return (
                    <div
                      key={act?.id || index}
                      className={`km-action-item ${act?.priority === 1 ? "km-action-priority-1" : ""}`}
                    >
                      <div className="km-action-badges">
                        <span className={`km-badge ${getActionPriorityBadge(act?.priority)}`}>
                          {localized.priorityLabel}
                        </span>
                        {localized.timeframe && (
                          <span className="km-badge km-badge-blue">
                            {localized.timeframe}
                          </span>
                        )}
                        {localized.category && (
                          <span className="km-badge km-badge-gray">
                            {localized.category}
                          </span>
                        )}
                      </div>

                      <h3 className="km-action-title">{localized.title}</h3>

                      <div className="km-action-content">
                        <p className="km-action-text">
                          <strong style={{ color: "#14532d" }}>
                            {strings.actions.labelAction}
                          </strong>{" "}
                          {localized.action}
                        </p>
                        {localized.rationale && (
                          <p className="km-action-rationale">
                            <strong style={{ color: "#334155" }}>
                              {strings.actions.labelRationale}
                            </strong>{" "}
                            {localized.rationale}
                          </p>
                        )}
                        <div className="km-action-meta-row">
                          {localized.evidence && (
                            <span className="km-action-evidence">
                              <strong>
                                {strings.actions.labelEvidence}
                              </strong>{" "}
                              {localized.evidence}
                            </span>
                          )}
                          {localized.data_source && (
                            <span className="km-action-source">
                              <strong>
                                {strings.actions.labelDataSource}
                              </strong>{" "}
                              {localized.data_source}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="km-actions-empty">
                <p style={{ margin: 0 }}>
                  {strings.actions.emptyActions}
                </p>
              </div>
            )}
          </section>

          {/* 8. ALTERNATIVE CROP RECOMMENDATIONS */}
          <section className="km-card" style={{ padding: "22px 24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "14px",
              }}
            >
              <div>
                <h2
                  style={{
                    margin: 0,
                    color: "#166534",
                    fontSize: "19px",
                    fontWeight: "800",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <IconLeaf size={20} color="#166534" />
                  {strings.crops.sectionTitle}
                </h2>
                <p
                  style={{
                    margin: "3px 0 0",
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  {strings.crops.currentCropLabel}{" "}
                  <strong style={{ color: "#166534" }}>
                    {result.crop_recommendations?.current_crop || "Tomato"}
                  </strong>{" "}
                  {strings.crops.rankedSubtitle}
                </p>
              </div>
              {result.crop_recommendations?.data_completeness && (
                <span className="km-badge km-badge-green">
                  {strings.crops.completenessBadge(
                    result.crop_recommendations.data_completeness,
                  )}
                </span>
              )}
            </div>

            {result.crop_recommendations?.recommendations?.length > 0 ? (
              <div className="km-crops-grid">
                {result.crop_recommendations.recommendations.map(
                  (crop, index) => (
                    <div key={index} className="km-crop-card">
                      <div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "8px",
                          }}
                        >
                          <h3
                            style={{
                              margin: 0,
                              color: "#14532d",
                              fontSize: "17px",
                              fontWeight: "700",
                            }}
                          >
                            {crop.crop}
                          </h3>
                          <span
                            className={`km-badge ${
                              crop.suitability === "HIGH"
                                ? "km-badge-green"
                                : crop.suitability === "MODERATE"
                                  ? "km-badge-amber"
                                  : "km-badge-red"
                            }`}
                          >
                            {strings.crops.suitabilityLabels[crop.suitability] ||
                              crop.suitability}
                          </span>
                        </div>

                        <div
                          style={{
                            fontSize: "13px",
                            color: "#475569",
                            marginBottom: "10px",
                          }}
                        >
                          {strings.crops.matchScoreLabel}{" "}
                          <strong
                            style={{ color: "#166534", fontSize: "15px" }}
                          >
                            {crop.score}/100
                          </strong>
                        </div>

                        {crop.reasons?.length > 0 && (
                          <div>
                            <strong
                              style={{ fontSize: "12px", color: "#334155" }}
                            >
                              {strings.crops.rationaleHeading}
                            </strong>
                            <ul
                              style={{
                                margin: "4px 0 0",
                                paddingLeft: "16px",
                                fontSize: "12px",
                                color: "#4b5563",
                                lineHeight: "1.5",
                              }}
                            >
                              {crop.reasons.map((reason, rIdx) => (
                                <li key={rIdx}>
                                  {formatCropReason(
                                    reason,
                                    language,
                                    crop.crop,
                                    result?.soil_moisture,
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  ),
                )}
              </div>
            ) : (
              <p style={{ margin: 0, color: "#64748b", fontSize: "14px" }}>
                {strings.crops.emptyRecommendations}
              </p>
            )}

            {result.crop_recommendations?.limitations?.length > 0 && (
              <div
                style={{
                  marginTop: "16px",
                  padding: "10px 14px",
                  background: "#fffbeb",
                  borderRadius: "8px",
                  border: "1px solid #fde68a",
                  color: "#92400e",
                  fontSize: "12px",
                }}
              >
                <strong>{strings.crops.limitationsHeading}</strong>
                <ul style={{ margin: "4px 0 0", paddingLeft: "16px" }}>
                  {result.crop_recommendations.limitations.map((lim, lIdx) => (
                    <li key={lIdx}>{formatCropLimitation(lim, language)}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* 8. SOIL HEALTH CARD (12 Parameters Grouped) */}
          <section className="km-card" style={{ padding: "22px 24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "18px",
                borderBottom: "1px solid #e2e8f0",
                paddingBottom: "10px",
              }}
            >
              <div>
                <h2
                  style={{
                    margin: 0,
                    color: "#166534",
                    fontSize: "19px",
                    fontWeight: "800",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <IconDroplet size={20} color="#166534" />
                  {strings.soil.sectionTitle}
                </h2>
                <p
                  style={{
                    margin: "3px 0 0",
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  {strings.soil.sectionSubtitle}
                </p>
              </div>
              <span className="km-badge km-badge-green">
                {strings.soil.badgeLoaded}
              </span>
            </div>

            {/* Primary Macronutrients */}
            <div className="km-soil-group">
              <div className="km-soil-group-title">
                <span>🌱</span> {strings.soil.primaryMacronutrients}
              </div>
              <div className="km-soil-grid-3">
                {[
                  ["Nitrogen (N)", "nitrogen"],
                  ["Phosphorus (P)", "phosphorus"],
                  ["Potassium (K)", "potassium"],
                ].map(([label, key]) => renderSoilCard(label, key, result))}
              </div>
            </div>

            {/* Secondary & Micronutrients */}
            <div className="km-soil-group">
              <div className="km-soil-group-title">
                <span>🔬</span> {strings.soil.secondaryMicronutrients}
              </div>
              <div className="km-soil-grid-6">
                {[
                  ["Sulphur (S)", "sulfur"],
                  ["Zinc (Zn)", "zinc"],
                  ["Iron (Fe)", "iron"],
                  ["Copper (Cu)", "copper"],
                  ["Manganese (Mn)", "manganese"],
                  ["Boron (B)", "boron"],
                ].map(([label, key]) => renderSoilCard(label, key, result))}
              </div>
            </div>

            {/* Physical & Chemical */}
            <div className="km-soil-group">
              <div className="km-soil-group-title">
                <span>🧪</span> {strings.soil.physicalChemical}
              </div>
              <div className="km-soil-grid-3">
                {[
                  ["Soil pH", "ph"],
                  ["Electrical Conductivity", "electrical_conductivity"],
                  ["Organic Carbon", "organic_carbon"],
                ].map(([label, key]) => renderSoilCard(label, key, result))}
              </div>
            </div>

            <p
              style={{
                margin: "14px 0 0",
                fontSize: "11.5px",
                color: "#64748b",
              }}
            >
              {strings.soil.dataSource}
            </p>
          </section>

          {/* 9. AGRISTACK CARD */}
          <section className="km-card km-agristack-card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "14px",
              }}
            >
              <div>
                <h2
                  style={{
                    margin: 0,
                    color: "#1e3a8a",
                    fontSize: "19px",
                    fontWeight: "800",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span>🏛️</span>
                  {strings.agristack.sectionTitle}
                </h2>
                <p
                  style={{
                    margin: "3px 0 0",
                    color: "#475569",
                    fontSize: "13px",
                  }}
                >
                  {strings.agristack.sectionSubtitle}
                </p>
              </div>
              <span className="km-badge km-badge-amber">
                {strings.agristack.badgeDemo}
              </span>
            </div>

            <div className="km-agristack-grid">
              {[
                [
                  strings.agristack.labels.farmerId,
                  result.agristack?.farmer_id || "KM-FARMER-001",
                ],
                [strings.agristack.labels.farmerName, result.agristack?.name],
                [
                  strings.agristack.labels.location,
                  result.agristack?.district && result.agristack?.state
                    ? `${result.agristack.district}, ${result.agristack.state}`
                    : null,
                ],
                [
                  strings.agristack.labels.registeredCrop,
                  result.agristack?.farm?.crop,
                ],
                [
                  strings.agristack.labels.plotArea,
                  result.agristack?.farm?.area_acres != null
                    ? `${result.agristack.farm.area_acres} ${strings.agristack.acresUnit}`
                    : null,
                ],
                [
                  strings.agristack.labels.season,
                  result.agristack?.farm?.season,
                ],
                [
                  strings.agristack.labels.irrigation,
                  result.agristack?.farm?.irrigation,
                ],
                [
                  strings.agristack.labels.soilTexture,
                  result.agristack?.farm?.soil_type,
                ],
              ].map(([label, value]) => (
                <div key={label} className="km-agristack-item">
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#64748b",
                      fontWeight: "600",
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      marginTop: "3px",
                      fontSize: "14px",
                      fontWeight: "700",
                      color: "#1e3a8a",
                    }}
                  >
                    {value ?? "—"}
                  </div>
                </div>
              ))}
            </div>

            <p
              style={{
                margin: "14px 0 0",
                fontSize: "12px",
                color: "#1e40af",
                background: "#dbeafe",
                padding: "8px 12px",
                borderRadius: "8px",
                display: "inline-block",
              }}
            >
              {strings.agristack.disclaimer}
            </p>
          </section>
        </div>
      )}

      {/* ===================================================================
          10. FARMER AI CHAT
          =================================================================== */}
      <section className="km-card km-chat-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "8px",
            marginBottom: "14px",
            borderBottom: "1px solid #e2e8f0",
            paddingBottom: "10px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "#dcfce7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#15803d",
              }}
            >
              <IconSparkles size={20} color="#15803d" />
            </div>
            <div>
              <h2
                style={{
                  margin: 0,
                  color: "#166534",
                  fontSize: "19px",
                  fontWeight: "800",
                }}
              >
                {strings.chat.title}
              </h2>
              <p
                style={{
                  margin: "2px 0 0",
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                {strings.chat.subtitle}
              </p>
            </div>
          </div>
          <span className="km-badge km-badge-green">
            {strings.chat.activeBadge}
          </span>
        </div>

        {/* Suggested Quick Questions */}
        <div className="km-chat-chips">
          {strings.chat.chips.map((chipText, idx) => (
            <button
              key={idx}
              type="button"
              className="km-chat-chip"
              onClick={() => {
                setMessage(chipText);
                if (chatError) setChatError("");
                if (voiceError) setVoiceError("");
              }}
            >
              {chipText}
            </button>
          ))}
        </div>

        {/* Message Input & Button Bar */}
        <div className="km-chat-bar">
          <input
            type="text"
            className="km-chat-input"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (chatError) setChatError("");
              if (voiceError) setVoiceError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (!isChatting) {
                  handleChat();
                }
              }
            }}
            placeholder={
              isListening
                ? strings.chat.placeholderListening
                : strings.chat.placeholderDefault
            }
          />
          <button
            type="button"
            onClick={handleToggleListening}
            disabled={isChatting}
            className={`km-mic-btn ${isListening ? "listening" : ""}`}
            title={
              isListening
                ? strings.chat.micTitleListening
                : strings.chat.micTitleDefault
            }
          >
            <IconMic
              size={17}
              color={isListening ? "#dc2626" : "currentColor"}
            />
            <span className="km-mic-btn-label">
              {isListening
                ? strings.chat.micLabelListening
                : strings.chat.micLabelDefault}
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleChat()}
            disabled={isChatting}
            className="km-chat-btn"
          >
            {isChatting ? (
              <>
                <span className="km-spinner" />
                <span>{strings.chat.thinking}</span>
              </>
            ) : (
              <>
                <span>{strings.chat.askAi}</span>
                <IconSend size={15} color="#ffffff" />
              </>
            )}
          </button>
        </div>

        {/* Listening Indicator */}
        {isListening && (
          <div className="km-voice-listening-indicator">
            <span className="km-voice-pulse" />
            <span>{strings.chat.listeningIndicator}</span>
          </div>
        )}

        {/* Voice Error Display */}
        {voiceError && <p className="km-voice-error">{voiceError}</p>}

        {chatError && (
          <p
            className="km-chat-error"
            style={{
              margin: "6px 0 0",
              color: "#dc2626",
              fontSize: "13px",
              fontWeight: "500",
            }}
          >
            {chatError}
          </p>
        )}

        {/* Assistant Response Bubble */}
        {chatReply && (
          <div className="km-chat-bubble">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "8px",
                fontWeight: "700",
                fontSize: "13px",
                color: "#166534",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <IconSparkles size={16} color="#16a34a" />
                <span>{strings.chat.assistantTitle}</span>
              </div>
              {!isChatting && chatReply !== "Thinking..." && chatReply !== strings.chat.thinking && (
                <button
                  type="button"
                  className={`km-tts-btn ${isSpeaking ? "playing" : ""}`}
                  onClick={() => handleToggleSpeak(chatReply)}
                  title={
                    isSpeaking
                      ? strings.chat.ttsTitleStop
                      : strings.chat.ttsTitleListen
                  }
                >
                  {isSpeaking ? (
                    <>
                      <IconSquare size={13} color="currentColor" />
                      <span>{strings.chat.ttsStop}</span>
                    </>
                  ) : (
                    <>
                      <IconVolume size={15} color="currentColor" />
                      <span>{strings.chat.ttsListen}</span>
                    </>
                  )}
                </button>
              )}
            </div>
            <div
              style={{
                color: "#1e293b",
                lineHeight: "1.6",
                fontSize: "14px",
              }}
            >
              {isChatting && (chatReply === "Thinking..." || chatReply === strings.chat.thinking) ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#15803d",
                  }}
                >
                  <span className="km-spinner" />
                  <span>{strings.chat.thinking}</span>
                </div>
              ) : (
                renderFormattedChatReply(chatReply)
              )}
            </div>
          </div>
        )}
      </section>

      {/* ===================================================================
          11. FOOTER
          =================================================================== */}
      <footer
        className="km-footer"
        style={{
          textAlign: "center",
          padding: "24px 16px 12px",
          borderTop: "1px solid #e2e8f0",
          marginTop: "24px",
          color: "#64748b",
          fontSize: "12px",
        }}
      >
        <p style={{ margin: 0, fontWeight: "600", color: "#475569" }}>
          {strings.footer.title}
        </p>
        <p style={{ margin: "6px 0 0", fontSize: "11.5px", color: "#94a3b8" }}>
          {strings.footer.disclaimer}
        </p>
      </footer>
    </div>
  );
}

// -------------------------------------------------------------------
// Helper Functions & Micro-Components
// -------------------------------------------------------------------

function renderSoilCard(label, key, result) {
  const item = result.soil_profile?.[key];
  const level = typeof item === "object" ? item?.level : item;
  const value = typeof item === "object" ? item?.value : null;

  const badgeClass = getSoilBadgeClass(level);

  return (
    <div key={key} className="km-soil-item">
      <div style={{ fontSize: "12px", color: "#475569", fontWeight: "600" }}>
        {label}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "6px",
        }}
      >
        <span className={`km-badge ${badgeClass}`}>{level ?? "—"}</span>
        {value != null && value !== "" && (
          <span
            style={{ fontSize: "11px", color: "#64748b", fontWeight: "500" }}
          >
            Val: {value}
          </span>
        )}
      </div>
    </div>
  );
}

function getSoilBadgeClass(level) {
  if (!level || level === "—" || level === "--") {
    return "km-badge-gray";
  }
  const l = String(level).trim().toLowerCase();
  // Sufficient / Neutral / High / Optimal -> green
  if (
    l.includes("sufficient") ||
    l.includes("neutral") ||
    l.includes("high") ||
    l.includes("optimal")
  ) {
    return "km-badge-green";
  }
  // Medium / Moderate -> amber
  if (l.includes("medium") || l.includes("moderate")) {
    return "km-badge-amber";
  }
  // Deficient / Low / Saline / Acidic / Alkaline -> red
  if (
    l.includes("deficient") ||
    l.includes("low") ||
    l.includes("saline") ||
    l.includes("alkaline") ||
    l.includes("acidic")
  ) {
    return "km-badge-red";
  }
  return "km-badge-gray";
}

function getRiskColor(risk) {
  if (!risk) return "#64748b";
  const r = String(risk).toUpperCase();
  if (r === "HIGH") return "#dc2626";
  if (r === "MEDIUM") return "#d97706";
  if (r === "LOW") return "#16a34a";
  return "#64748b";
}

function getRiskBg(risk) {
  if (!risk) return "#f1f5f9";
  const r = String(risk).toUpperCase();
  if (r === "HIGH") return "#fee2e2";
  if (r === "MEDIUM") return "#fef3c7";
  if (r === "LOW") return "#dcfce7";
  return "#f1f5f9";
}

function getActionPriorityBadge(priority) {
  if (priority === 1) return "km-badge-red";
  if (priority === 2) return "km-badge-amber";
  return "km-badge-green";
}

function getLocalizedFarmAction(act, language = "hinglish") {
  if (!act) {
    return {
      priorityLabel: "Priority",
      title: "",
      action: "",
      rationale: "",
      timeframe: "",
      category: "",
      evidence: "",
      data_source: "",
    };
  }

  const priorityLabel =
    language === "english"
      ? `Priority ${act.priority || ""}`.trim()
      : `प्राथमिकता ${act.priority || ""}`.trim();

  // If English selected, preserve exact English strings
  if (language === "english") {
    return {
      priorityLabel,
      title: act.title || "",
      action: act.action || "",
      rationale: act.rationale || "",
      timeframe: act.timeframe ? act.timeframe.replace(/_/g, " ") : "",
      category: act.category ? act.category.replace(/_/g, " ") : "",
      evidence: act.evidence || "",
      data_source: act.data_source || "",
    };
  }

  // Hindi / Hinglish localization maps (Clean labels without English in parentheses)
  const timeframeMap = {
    NEXT_FIELD_VISIT: "अगली खेत-जाँच",
    BEFORE_APPLICATION: "छिड़काव से पहले",
    THIS_SEASON: "इस फसल सत्र",
  };

  const categoryMap = {
    PATHOLOGY_VERIFICATION: "रोग-जाँच",
    WEATHER_PRECAUTION: "मौसम सावधानी",
    WATER_OBSERVATION: "नमी निगरानी",
    SOIL_BENCHMARK: "मृदा संदर्भ",
    SATELLITE_CONTEXT: "सैटेलाइट संदर्भ",
  };

  const timeframe =
    timeframeMap[act.timeframe] ||
    (act.timeframe ? act.timeframe.replace(/_/g, " ") : "");
  const category =
    categoryMap[act.category] ||
    (act.category ? act.category.replace(/_/g, " ") : "");

  let title = act.title || "";
  let action = act.action || "";
  let rationale = act.rationale || "";
  let evidence = act.evidence || "";
  let data_source = act.data_source || "";

  switch (act.id) {
    case "ACTION_FOLIAR_HEALTHY_OBSERVATION":
      title = "पत्तियों की नियमित निगरानी जारी रखें";
      action =
        "पत्ती की इमेज जांच से फसल स्वस्थ दिखाई दे रही है। किसी भी कीट या रोग के शुरुआती लक्षणों की समय पर पहचान के लिए खेत का नियमित मुआयना जारी रखें।";
      rationale =
        "जांचे गए पत्ती के नमूने में रोग के कोई लक्षण नहीं पाए गए हैं। नियमित निगरानी से फसल स्वस्थ बनी रहती है।";
      evidence = "पत्ती रोग स्क्रीनिंग: स्वस्थ पौधा";
      data_source = "Harimitra Disease AI";
      break;

    case "ACTION_PATHOLOGY_FIELD_VERIFICATION": {
      const diseaseName = act.title
        ? act.title.replace(/^Physically Verify Suspected\s*/i, "").trim()
        : "संदिग्ध रोग";
      const confMatch =
        (act.action || "").match(/confidence:\s*([0-9.]+%?)/i) ||
        (act.evidence || "").match(/([0-9.]+%?)\s*confidence/i);
      const confStr = confMatch ? confMatch[1] : "";

      title = `खेत में ${diseaseName} के लक्षणों की पुष्टि करें`;
      action = `एआई स्क्रीनिंग में संदिग्ध ${diseaseName}${confStr ? ` (विश्वास: ${confStr})` : ""} की पहचान हुई है। खेत में जाकर कई पौधों का भौतिक मुआयना करें और पत्तियों की निचली सतह की जांच करें कि क्या लक्षण इस स्थिति से मेल खाते हैं। कोई भी रासायनिक या कीटनाशक छिड़काव करने से पहले सटीक पहचान के लिए अपने स्थानीय कृषि विज्ञान केंद्र (KVK) या कृषि विशेषज्ञ से परामर्श अवश्य लें।`;
      rationale =
        "एक पत्ती की कंप्यूटर विज़न स्क्रीनिंग केवल प्रारंभिक जांच है, पक्का निदान नहीं। कई पौधों की खेत में पुष्टि करने से अनावश्यक रासायनिक छिड़काव और गलत निदान से बचा जा सकता है।";
      evidence = `स्क्रीनिंग पहचान: ${diseaseName}${confStr ? ` (${confStr} विश्वास)` : ""}`;
      data_source = "Harimitra Disease AI";
      break;
    }

    case "ACTION_WEATHER_RAINFAST_CHECK": {
      const rainMatch =
        (act.action || "").match(/probability of\s*([0-9]+)%/i) ||
        (act.evidence || "").match(/([0-9]+)%/);
      const rainStr = rainMatch ? `${rainMatch[1]}%` : "";

      title = "दवा लेबल पर रेनफास्ट अवधि की जांच करें";
      action = `मौसम पूर्वानुमान में ${rainStr ? `${rainStr} ` : ""}वर्षा की अधिक संभावना दिखाई गई है। यदि आप किसी दवा या टॉनिक के छिड़काव की योजना बना रहे हैं, तो उत्पाद के कंटेनर लेबल पर प्रमाणित रेनफास्ट अवधि अवश्य जांचें और छिड़काव से पहले स्थानीय मौसम पर नजर रखें।`;
      rationale =
        "दवा की प्रमाणित रेनफास्ट अवधि पूरी होने से पहले बारिश होने पर दवा के असरदार तत्व धुल सकते हैं, जिससे छिड़काव व्यर्थ हो सकता है।";
      evidence = `पूर्वानुमानित वर्षा की संभावना: ${rainStr || "60%+"}`;
      data_source = "Open-Meteo";
      break;
    }

    case "ACTION_SOIL_MOISTURE_IN_SITU_CHECK": {
      const moistMatch =
        (act.evidence || "").match(/([0-9.]+)%/) ||
        (act.action || "").match(/([0-9.]+)%/);
      const moistStr = moistMatch ? `${moistMatch[1]}%` : "";

      title = "जड़ क्षेत्र में मिट्टी की नमी की जांच करें";
      action = `मिट्टी में ${moistStr ? `${moistStr} ` : ""}नमी दर्ज की गई है। फसल की अवस्था, मिट्टी के प्रकार और मौसम के अनुसार पानी की आवश्यकता बदलती है, इसलिए सिंचाई में कोई भी बदलाव करने से पहले खेत में जाकर जड़ क्षेत्र की भौतिक नमी की जांच जरूर करें।`;
      rationale =
        "केवल प्रपत्र में दर्ज सतह की नमी से पानी की सही आवश्यकता तय नहीं हो सकती। जड़ क्षेत्र की सीधी जांच से फसल को अधिक सिंचाई या नमी की कमी के तनाव से बचाया जा सकता है।";
      evidence = `दर्ज की गई मिट्टी की नमी: ${moistStr || ""}`;
      data_source = "खेत में दर्ज नमी (किसान इनपुट)";
      break;
    }

    case "ACTION_WEATHER_HUMIDITY_SCOUTING": {
      const humMatch = (act.evidence || "").match(/humidity:\s*([0-9.]+%?)/i);
      const humStr = humMatch ? humMatch[1] : "";
      const tempMatch = (act.evidence || "").match(/temperature:\s*([0-9.]+(?:°C)?)/i);
      const tempStr = tempMatch ? tempMatch[1] : "";

      title = "घनी पत्तियों और निचली शाखाओं का मुआयना करें";
      action = `खेत में ${humStr ? `${humStr} ` : ""}उच्च सापेक्ष आर्द्रता दर्ज की गई है। हालांकि पौधे के अंदर का सूक्ष्म मौसम अलग हो सकता है, फिर भी अधिक नमी में नियमित रूप से पौधों की निचली पत्तियों और घने हिस्सों की दृश्य जांच करते रहें।`;
      rationale =
        "लगातार उच्च आर्द्रता से पत्तियों पर नमी अधिक समय तक बनी रह सकती है। नियमित निगरानी से बीमारी के किसी भी लक्षण का समय रहते पता लगाया जा सकता है।";
      evidence = `वातावरण नमी: ${humStr || ""}${tempStr ? `, तापमान: ${tempStr}` : ""}`;
      data_source = "Open-Meteo";
      break;
    }

    case "ACTION_SOIL_SHC_BENCHMARK_REVIEW": {
      const nutrientName = act.title
        ? act.title.replace(/^Review Soil Health Card Benchmark for\s*/i, "").trim()
        : "पोषक तत्व";
      const levelMatch = (act.evidence || "").match(/is\s+([a-zA-Z]+)/i);
      const nutrientLevel = levelMatch ? levelMatch[1] : "";

      title = `मृदा स्वास्थ्य कार्ड में ${nutrientName} स्तर की समीक्षा करें`;
      action = `मृदा स्वास्थ्य कार्ड संदर्भ डेटा के अनुसार ${nutrientName} का स्तर ${nutrientLevel ? `'${nutrientLevel}' ` : ""}श्रेणी में है। अपने खेत के आधिकारिक मृदा स्वास्थ्य कार्ड या कृषि विस्तार अधिकारी की सलाह के अनुसार ही संतुलित खाद का उपयोग करें (अपुष्ट मात्रा में उर्वरक न डालें)।`;
      rationale =
        "मृदा स्वास्थ्य कार्ड क्षेत्रीय पोषण कमियों को उजागर करता है। आधिकारिक दिशानिर्देशों का पालन संतुलित खाद प्रबंधन सुनिश्चित करता है।";
      evidence = `मृदा स्वास्थ्य कार्ड संदर्भ रेटिंग: ${nutrientName} (${nutrientLevel})`;
      data_source = "National Soil Health Card Portal";
      break;
    }

    case "ACTION_SATELLITE_REGIONAL_CONTEXT": {
      const ndviMatch = (act.action || "").match(/mean NDVI of\s*([0-9.]+)/i);
      const ndviVal = ndviMatch ? ndviMatch[1] : "";
      const dateMatch = (act.evidence || "").match(/observed:\s*([^,)]+)/i);
      const cloudMatch = (act.evidence || "").match(/cloud:\s*([^)]+)/i);
      const dateStr = dateMatch ? dateMatch[1] : "";
      const cloudStr = cloudMatch ? cloudMatch[1] : "";

      title = "Sentinel-2 सैटेलाइट से क्षेत्रीय वनस्पति घनत्व की समीक्षा करें";
      action = `Sentinel-2 सैटेलाइट अवलोकन में 500 मीटर आसपास के क्षेत्र का औसत NDVI ${ndviVal ? `${ndviVal} ` : ""}दर्ज किया गया है। ध्यान दें कि सैटेलाइट NDVI व्यापक क्षेत्र का कैनोपी घनत्व दर्शाता है, यह किसी एक पौधे का वास्तविक समय का रोग निदान नहीं है; खेत में फसल की स्थिति व्यक्तिगत रूप से अवश्य देखें।`;
      rationale =
        "500 मीटर के दायरे में रिमोट सेंसिंग पूरे परिदृश्य की हरियाली को दर्ज करती है, किसी एक पौधे की नहीं। खेत में जाकर फसल देखना आवश्यक है।";
      evidence = `Sentinel-2 औसत NDVI: ${ndviVal || ""}${dateStr ? ` (तारीख: ${dateStr}` : ""}${cloudStr ? `, बादल: ${cloudStr})` : dateStr ? ")" : ""}`;
      data_source = "Sentinel-2 / Google Earth Engine";
      break;
    }

    default:
      break;
  }

  return {
    priorityLabel,
    title,
    action,
    rationale,
    timeframe,
    category,
    evidence,
    data_source,
  };
}

function formatObservationDate(dateStr, language = "english") {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const locale = language === "hinglish" ? "hi-IN" : "en-GB";
    return d.toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

// Inline Markdown Bold & Text formatter
function formatInlineText(text) {
  if (!text) return "";
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} style={{ color: "#14532d", fontWeight: "700" }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

const CROP_MOISTURE_PROFILES = {
  Mustard: { min: 30, max: 60, range: "30–60%", nameHi: "सरसों" },
  Wheat: { min: 40, max: 70, range: "40–70%", nameHi: "गेहूं" },
  Rice: { min: 60, max: 90, range: "60–90%", nameHi: "धान" },
  Maize: { min: 45, max: 70, range: "45–70%", nameHi: "मक्का" },
  Chickpea: { min: 30, max: 60, range: "30–60%", nameHi: "चना" },
  Cotton: { min: 40, max: 75, range: "40–75%", nameHi: "कपास" },
};

function formatCropReason(reason, language, cropName, soilMoisture) {
  if (!reason) return reason;

  const r = reason.trim();
  const profile = CROP_MOISTURE_PROFILES[cropName];

  // Crop-specific moisture statement in both English & Hindi
  if (profile && r.includes("soil moisture")) {
    const m =
      soilMoisture != null && soilMoisture !== ""
        ? Math.round(Number(soilMoisture))
        : 62;

    if (
      r === "Current soil moisture is within the crop's broad suitable range."
    ) {
      if (language === "english") {
        return `Current soil moisture (${m}%) is within ${cropName}'s suitable range (${profile.range}).`;
      }
      return `वर्तमान मिट्टी की नमी (${m}%) ${profile.nameHi} के अनुकूल दायरे (${profile.range}) में है।`;
    }

    if (
      r ===
      "Current soil moisture is slightly outside the broad suitable range."
    ) {
      const isAbove = m > profile.max;
      if (language === "english") {
        return `Current soil moisture (${m}%) is slightly ${isAbove ? "above" : "below"} ${cropName}'s ideal range (${profile.range}).`;
      }
      return `वर्तमान मिट्टी की नमी (${m}%) ${profile.nameHi} के आदर्श दायरे (${profile.range}) से थोड़ी ${isAbove ? "अधिक" : "कम"} है।`;
    }

    if (r === "Current soil moisture is outside the broad suitable range.") {
      if (language === "english") {
        return `Current soil moisture (${m}%) is outside ${cropName}'s suitable range (${profile.range}).`;
      }
      return `वर्तमान मिट्टी की नमी (${m}%) ${profile.nameHi} के उपयुक्त दायरे (${profile.range}) से बाहर है।`;
    }
  }

  if (!reason || language === "english") return reason;

  // Soil pH
  if (r === "Soil pH is reported as neutral.") {
    return "मिट्टी का pH सामान्य (neutral) स्तर पर है।";
  }
  if (r === "Soil pH is reported as alkaline.") {
    return "मिट्टी का pH क्षारीय (alkaline) स्तर पर है।";
  }

  // Generic soil moisture fallback
  if (
    r === "Current soil moisture is within the crop's broad suitable range."
  ) {
    return "वर्तमान मिट्टी की नमी फसल के उपयुक्त दायरे में है।";
  }
  if (
    r === "Current soil moisture is slightly outside the broad suitable range."
  ) {
    return "वर्तमान मिट्टी की नमी उपयुक्त दायरे से थोड़ी बाहर है।";
  }
  if (r === "Current soil moisture is outside the broad suitable range.") {
    return "वर्तमान मिट्टी की नमी उपयुक्त दायरे से बाहर है।";
  }

  // Rainfall
  const rainMatch = r.match(
    /Available rainfall probability data was considered \((\d+)%\)\./,
  );
  if (rainMatch) {
    return `उपलब्ध वर्षा संभावना डेटा (${rainMatch[1]}%) को ध्यान में रखा गया।`;
  }

  // NPK
  if (r === "Available soil NPK values were considered for crop suitability.") {
    return "फसल उपयुक्तता के लिए उपलब्ध मिट्टी NPK मानों को ध्यान में रखा गया।";
  }

  return reason;
}

function formatCropLimitation(limitation, language) {
  if (!limitation || language === "english") return limitation;

  const l = limitation.trim();

  const phUnmappedMatch = l.match(/Soil pH category '(.*?)' is not mapped\./);
  if (phUnmappedMatch) {
    return `मिट्टी pH श्रेणी '${phUnmappedMatch[1]}' मैप नहीं है।`;
  }
  if (
    l === "Soil pH category is unavailable." ||
    l === "Soil pH is unavailable."
  ) {
    return "मिट्टी का pH उपलब्ध नहीं है।";
  }
  if (l === "Current soil moisture is unavailable.") {
    return "वर्तमान मिट्टी की नमी उपलब्ध नहीं है।";
  }
  if (l === "Weather data is unavailable.") {
    return "मौसम डेटा उपलब्ध नहीं है।";
  }
  if (l === "Soil NPK values are unavailable.") {
    return "मिट्टी NPK मान उपलब्ध नहीं हैं।";
  }

  return limitation;
}

function formatAdvisoryHeader(title, language) {
  if (!title) return title;
  const t = title.trim().toLowerCase();
  if (language === "hinglish") {
    if (
      t.includes("main risk") ||
      t.includes("agricultural risk") ||
      t.includes("identified risk")
    ) {
      return "मुख्य जोखिम:";
    }
    if (
      t.includes("why the risk matters") ||
      t.includes("why the risk is higher") ||
      t.includes("risk factor") ||
      t.includes("important factor")
    ) {
      return "यह जोखिम क्यों महत्वपूर्ण है:";
    }
    if (
      t.includes("what to do now") ||
      t.includes("practical action") ||
      t.includes("action step") ||
      t.includes("recommended action")
    ) {
      return "अभी क्या कदम उठाएं:";
    }
    if (
      t.includes("more information needed") ||
      t.includes("additional information") ||
      t.includes("more info")
    ) {
      return "अतिरिक्त आवश्यक जानकारी:";
    }
  } else if (language === "english") {
    if (t.includes("मुख्य जोखिम")) {
      return "Main Agricultural Risk:";
    }
    if (
      t.includes("जोखिम क्यों महत्वपूर्ण है") ||
      t.includes("जोखिम के कारण")
    ) {
      return "Why the Risk Matters:";
    }
    if (t.includes("अभी क्या करें") || t.includes("व्यावहारिक कदम")) {
      return "What to Do Now (Practical Actions):";
    }
    if (t.includes("अतिरिक्त जानकारी")) {
      return "More Information Needed:";
    }
  }
  return title;
}

// Custom Markdown parser for AI Advisory without raw symbols
function renderFormattedAdvisory(text, language = "hinglish") {
  const emptyMsg =
    language === "english"
      ? "AI advisory is currently unavailable."
      : "एआई कृषि सलाह वर्तमान में उपलब्ध नहीं है।";
  if (!text) return <p>{emptyMsg}</p>;

  let normalizedText = text;
  if (language === "hinglish") {
    normalizedText = normalizedText
      .replace(
        /उपलब्ध\s+contexto\s+में\s+वर्तमान\s+फसल\s+विकास\s+चरण\s+निर्दिष्ट\s+नहीं\s+है।?/gi,
        "उपलब्ध जानकारी में फसल का वर्तमान विकास चरण निर्दिष्ट नहीं है।"
      )
      .replace(
        /उपलब्ध\s+contexto\s+में/gi,
        "उपलब्ध जानकारी में"
      )
      .replace(
        /ऑन-साइट\s+soil\s+and\s+weather\s+data\s+(?:की|का)\s+(?:सत्यापन|पुष्टि)\s+करें।?/gi,
        "खेत पर मिट्टी और मौसम के डेटा की पुष्टि करें।"
      );
  }

  const rawLines = normalizedText.split("\n");
  const lines = rawLines.map((line) => {
    if (
      language === "hinglish" &&
      /specific\s+soil\s+moisture\s+and\s+nutrient\s+sufficiency\s+thresholds/i.test(
        line
      )
    ) {
      const trimmed = line.trim();
      let prefix = "";
      if (trimmed.startsWith("- ")) prefix = "- ";
      else if (trimmed.startsWith("* ")) prefix = "* ";
      else if (/^\d+\.\s*/.test(trimmed)) {
        prefix = trimmed.match(/^\d+\.\s*/)[0];
      }
      if (/सत्यापन|पुष्टि|जांच|verify|check/i.test(line)) {
        return `${prefix}खेत पर मिट्टी की उपयुक्त नमी और पोषक तत्वों के आवश्यक मानक स्तर की पुष्टि करें।`;
      }
      return `${prefix}फसल के लिए मिट्टी की उपयुक्त नमी और पोषक तत्वों के आवश्यक मानक स्तर की जानकारी उपलब्ध नहीं है।`;
    }
    return line;
  });

  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={idx} style={{ height: "6px" }} />;
    }

    // Markdown headers (### or ## or #)
    if (trimmed.startsWith("#")) {
      const cleanHeader = trimmed.replace(/^#+\s*/, "").replace(/\*\*/g, "");
      return (
        <h4 key={idx} className="km-advisory-section-heading">
          <span>🌿</span>
          <span>{formatAdvisoryHeader(cleanHeader, language)}</span>
        </h4>
      );
    }

    // Bold section titles like **Main risk:** or **Practical actions:**
    const isSectionHeader =
      (trimmed.startsWith("**") &&
        (trimmed.endsWith("**") ||
          trimmed.endsWith(":**") ||
          trimmed.endsWith("**:"))) ||
      (trimmed.endsWith(":") &&
        !trimmed.startsWith("-") &&
        !trimmed.startsWith("*") &&
        !/^\d+\./.test(trimmed) &&
        trimmed.length < 60);

    if (isSectionHeader) {
      const cleanTitle = trimmed.replace(/\*\*/g, "");
      return (
        <h4 key={idx} className="km-advisory-section-heading">
          <span>📌</span>
          <span>{formatAdvisoryHeader(cleanTitle, language)}</span>
        </h4>
      );
    }

    // Bullet items
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const content = trimmed.slice(2);
      return (
        <div key={idx} className="km-advisory-bullet">
          <span
            style={{ color: "#16a34a", fontWeight: "800", minWidth: "12px" }}
          >
            •
          </span>
          <span>{formatInlineText(content)}</span>
        </div>
      );
    }

    // Numbered items
    const numMatch = trimmed.match(/^(\d+)\.\s*(.*)/);
    if (numMatch) {
      const num = numMatch[1];
      const content = numMatch[2];
      return (
        <div key={idx} className="km-advisory-num-step">
          <span className="km-advisory-num-badge">{num}</span>
          <span>{formatInlineText(content)}</span>
        </div>
      );
    }

    // Regular paragraphs with inline bold parsed
    return (
      <p
        key={idx}
        style={{
          margin: "4px 0",
          fontSize: "13.5px",
          lineHeight: "1.55",
          color: "#334155",
        }}
      >
        {formatInlineText(trimmed)}
      </p>
    );
  });
}

// Formatted Chat Reply
function renderFormattedChatReply(text) {
  if (!text) return null;
  const lines = text.split("\n");

  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={idx} style={{ height: "6px" }} />;
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      return (
        <div
          key={idx}
          style={{
            display: "flex",
            gap: "6px",
            margin: "3px 0",
            paddingLeft: "4px",
          }}
        >
          <span style={{ color: "#16a34a", fontWeight: "700" }}>•</span>
          <span>{formatInlineText(trimmed.slice(2))}</span>
        </div>
      );
    }

    const numMatch = trimmed.match(/^(\d+)\.\s*(.*)/);
    if (numMatch) {
      return (
        <div
          key={idx}
          style={{
            display: "flex",
            gap: "6px",
            margin: "3px 0",
            paddingLeft: "4px",
          }}
        >
          <span
            style={{ color: "#16a34a", fontWeight: "700", minWidth: "16px" }}
          >
            {numMatch[1]}.
          </span>
          <span>{formatInlineText(numMatch[2])}</span>
        </div>
      );
    }

    return (
      <p key={idx} style={{ margin: "4px 0", lineHeight: "1.55" }}>
        {formatInlineText(trimmed)}
      </p>
    );
  });
}

export default App;
