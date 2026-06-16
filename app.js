/*
 * Smart Sprouts - AI-Powered Smart Irrigation System Prototype Logic
 * Includes:
 * 1. Mobile App Screen Router & Navigation
 * 2. Complete Dual Language Support (English / Kannada)
 * 3. Centralized App State & IoT Environmental Simulation Loop
 * 4. Interactive Presenter Controls (Rain, Drought, Tank Leak, Network Offline)
 * 5. Dynamic SVG-based Analytics Graph Rendering
 * 6. Simulated Gemini AI Farm Assistant with Preset Query Engine & Voice Typing
 */

// ==========================================
// 1. STATE & INITIAL DATA
// ==========================================
const state = {
  theme: 'light',
  lang: 'en',
  currentScreen: 'splash',
  isLoggedIn: false,
  hasProfile: false,
  profile: {
    name: 'Rajesh Gowda',
    farm: 'Sprout Fields',
    location: 'Mandya, Karnataka',
    crop: 'Tomato',
    size: 2.5,
    photo: 'assets/farmer_profile.png'
  },
  
  // IoT Sensor Telemetry
  pumpState: false,
  pumpRuntime: 0, // seconds
  autoIrrigation: false,
  moisture: 32, // percentage
  tankLevel: 75, // percentage
  temp: 31, // °C
  humidity: 78,
  rainProb: 10,
  weatherCondition: 'sunny', // sunny, rainy, drought
  internetOnline: true,
  tankLeakSim: false,
  timeMultiplier: 1, // Speed scale

  // Threshold Settings
  autoMoistureThreshold: 35, // percentage

  // Analytics Logs & Values
  waterSaved: 1240, // Liters
  todayUsage: 4500, // Liters
  weeklyUsage: 32400, // Liters
  totalRuntime: 3.2, // Hours

  // Message Lists
  notifications: [
    { id: 1, type: 'info', time: '14:10', title_en: 'System Online', title_kn: 'ಸಿಸ್ಟಮ್ ಆನ್‌ಲೈನ್', desc_en: 'Gateway controller connected successfully.', desc_kn: 'ಗೇಟ್‌ವೇ ನಿಯಂತ್ರಕ ಯಶಸ್ವಿಯಾಗಿ ಸಂಪರ್ಕಗೊಂಡಿದೆ.' },
    { id: 2, type: 'success', time: '08:00', title_en: 'Irrigation Completed', title_kn: 'ನೀರಾವರಿ ಪೂರ್ಣಗೊಂಡಿದೆ', desc_en: 'Watered Tomato crops for 20 mins. Used 4,000L.', desc_kn: 'ಟೊಮ್ಯಾಟೋ ಬೆಳೆಗೆ 20 ನಿಮಿಷ ನೀರು ಹಾಯಿಸಲಾಗಿದೆ. 4,000L ಬಳಸಲಾಗಿದೆ.' },
    { id: 3, type: 'alert', time: 'Yesterday', title_en: 'Moisture Alert', title_kn: 'ಕಡಿಮೆ ತೇವಾಂಶದ ಎಚ್ಚರಿಕೆ', desc_en: 'Soil moisture dropped below 35% trigger threshold.', desc_kn: 'ಮಣ್ಣಿನ ತೇವಾಂಶವು 35% ಕ್ಕಿಂತ ಕಡಿಮೆಯಾಗಿದೆ.' }
  ],

  chatHistory: [
    { sender: 'ai', msg_en: "Hello! I am your Smart Sprouts farming assistant. How can I help you irrigate your Tomato crop today?", msg_kn: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಸ್ಪ್ರೌಟ್ಸ್ ಕೃಷಿ ಸಹಾಯಕ. ಇವತ್ತು ನಿಮ್ಮ ಟೊಮ್ಯಾಟೋ ಬೆಳೆಗೆ ನೀರು ಹಾಯಿಸಲು ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?" }
  ]
};

// ==========================================
// 2. KANNADA & ENGLISH DICTIONARY
// ==========================================
const i18n = {
  en: {
    tagline: "Smart Farming Made Simple",
    skip: "Get Started",
    login_title: "Welcome to Smart Sprouts",
    login_subtitle: "Enter your mobile number to get started",
    mobile_label: "Mobile Number",
    btn_otp: "Send OTP",
    otp_label: "Enter 4-Digit OTP",
    otp_info: "OTP sent to mobile number +91 99009 12345",
    btn_verify: "Verify & Proceed",
    btn_back: "Back",
    setup_profile: "Setup Farmer Profile",
    change_photo: "Change Profile Picture",
    lbl_farmer_name: "Farmer Name",
    lbl_farm_name: "Farm Name",
    lbl_village: "Village / Location",
    lbl_crop_type: "Active Crop",
    lbl_farm_area: "Farm Area (Acres)",
    btn_save: "Save Profile & Enter",
    welcome_back: "Welcome Back,",
    card_moisture: "Soil Moisture",
    status_low: "Dry / Low",
    status_medium: "Optimal",
    status_high: "Wet / High",
    card_pump: "Water Pump",
    pump_off: "Pump is OFF",
    pump_on: "Pump is ON",
    card_auto: "Auto Irrigation Mode",
    card_tank: "Water Tank Level",
    card_weather: "Weather Forecast",
    humidity: "Humidity",
    rain_prob: "Rain Prob",
    ai_reco_title: "AI Recommendation",
    reco_tomato_dry: "Soil moisture is low (32%). It is recommended to water your Tomato crop today at 6:00 PM for 25 minutes.",
    card_stats: "Quick Statistics",
    stat_saved: "Water Saved",
    stat_today: "Today's Usage",
    stat_weekly: "Weekly Usage",
    stat_runtime: "Pump Runtime",
    nav_home: "Home",
    nav_analytics: "Analytics",
    nav_ai: "AI Assistant",
    nav_notifications: "Alerts",
    nav_profile: "Profile",
    nav_settings: "Settings",
    tab_daily: "Daily",
    tab_weekly: "Weekly",
    tab_monthly: "Monthly",
    chart_moisture_lbl: "Moisture Level (%)",
    chart_usage_lbl: "Water Usage (Liters)",
    history_title: "Irrigation Logs",
    ai_greeting: "Hello! I am your Smart Sprouts farming assistant. How can I help you irrigate your Tomato crop today?",
    acres: "Acres",
    device_ver: "Controller Model",
    total_water_saved: "Total Water Saved",
    connected_devices: "Connected Devices",
    btn_edit_profile: "Edit Farm Profile",
    status_online: "Online",
    status_offline: "Offline",
    set_sec_general: "General Settings",
    set_lang: "App Language",
    set_dark_mode: "Dark Mode",
    set_push: "Moisture Alerts",
    set_tank_alerts: "Tank Warnings",
    set_sec_irrigation: "Irrigation Thresholds",
    set_moisture_th: "Trigger Moisture Level",
    set_moisture_desc: "The pump will turn on automatically when moisture drops below this value."
  },
  kn: {
    tagline: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸರಳವಾಗಿದೆ",
    skip: "ಪ್ರಾರಂಭಿಸಿ",
    login_title: "ಸ್ಮಾರ್ಟ್ ಸ್ಪ್ರೌಟ್ಸ್‌ಗೆ ಸ್ವಾಗತ",
    login_subtitle: "ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
    mobile_label: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    btn_otp: "OTP ಕಳುಹಿಸಿ",
    otp_label: "4-ಅಂಕಿಯ OTP ನಮೂದಿಸಿ",
    otp_info: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ +91 99009 12345 ಕ್ಕೆ OTP ಕಳುಹಿಸಲಾಗಿದೆ",
    btn_verify: "ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಲಾಗಿನ್ ಆಗಿ",
    btn_back: "ಹಿಂದೆ",
    setup_profile: "ರೈತರ ಪ್ರೊಫೈಲ್ ಹೊಂದಿಸಿ",
    change_photo: "ಪ್ರೊಫೈಲ್ ಚಿತ್ರ ಬದಲಾಯಿಸಿ",
    lbl_farmer_name: "ರೈತರ ಹೆಸರು",
    lbl_farm_name: "ಹೊಲದ ಹೆಸರು",
    lbl_village: "ಗ್ರಾಮ / ಸ್ಥಳ",
    lbl_crop_type: "ಬೆಳೆಯ ಪ್ರಕಾರ",
    lbl_farm_area: "ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)",
    btn_save: "ಉಳಿಸಿ ಮತ್ತು ಮುಂದುವರಿಯಿರಿ",
    welcome_back: "ಮರಳಿ ಸ್ವಾಗತ,",
    card_moisture: "ಮಣ್ಣಿನ ತೇವಾಂಶ",
    status_low: "ಒಣಗಿದೆ / ಕಡಿಮೆ",
    status_medium: "ಸೂಕ್ತವಾಗಿದೆ",
    status_high: "ಹೆಚ್ಚು ತೇವಾಂಶ",
    card_pump: "ನೀರಿನ ಪಂಪ್",
    pump_off: "ಪಂಪ್ ಆಫ್ ಆಗಿದೆ",
    pump_on: "ಪಂಪ್ ಆನ್ ಆಗಿದೆ",
    card_auto: "ಸ್ವಯಂಚಾಲಿತ ನೀರಾವರಿ",
    card_tank: "ನೀರಿನ ಟ್ಯಾಂಕ್ ಮಟ್ಟ",
    card_weather: "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
    humidity: "ಆರ್ದ್ರತೆ",
    rain_prob: "ಮಳೆಯ ಸಾಧ್ಯತೆ",
    ai_reco_title: "Gemini AI ಶಿಫಾರಸು",
    reco_tomato_dry: "ಮಣ್ಣಿನ ತೇವಾಂಶ ಕಡಿಮೆ ಇದೆ (32%). ಇಂದು ಸಂಜೆ 6:00 ಗಂಟೆಗೆ 25 ನಿಮಿಷಗಳ ಕಾಲ ಟೊಮ್ಯಾಟೋ ಬೆಳೆಗೆ ನೀರು ಹಾಯಿಸಲು ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ.",
    card_stats: "ತ್ವರಿತ ಅಂಕಿಅಂಶಗಳು",
    stat_saved: "ಉಳಿಸಿದ ನೀರು",
    stat_today: "ಇಂದಿನ ಬಳಕೆ",
    stat_weekly: "ವಾರದ ಬಳಕೆ",
    stat_runtime: "ಪಂಪ್ ರನ್ ಸಮಯ",
    nav_home: "ಮುಖಪುಟ",
    nav_analytics: "ವಿಶ್ಲೇಷಣೆ",
    nav_ai: "AI ಸಹಾಯಕ",
    nav_notifications: "ಎಚ್ಚರಿಕೆಗಳು",
    nav_profile: "ಪ್ರೊಫೈಲ್",
    nav_settings: "ಸೆಟ್ಟಿಂಗ್ಸ್",
    tab_daily: "ದಿನ",
    tab_weekly: "ವಾರ",
    tab_monthly: "ತಿಂಗಳು",
    chart_moisture_lbl: "ತೇವಾಂಶದ ಮಟ್ಟ (%)",
    chart_usage_lbl: "ನೀರಿನ ಬಳಕೆ (ಲೀಟರ್)",
    history_title: "ನೀರಾವರಿ ಲಾಗ್ ಹಿಸ್ಟರಿ",
    ai_greeting: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಸ್ಪ್ರೌಟ್ಸ್ ಕೃಷಿ ಸಹಾಯಕ. ಇವತ್ತು ನಿಮ್ಮ ಟೊಮ್ಯಾಟೋ ಬೆಳೆಗೆ ನೀರು ಹಾಯಿಸಲು ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    acres: "ಎಕರೆಗಳು",
    device_ver: "ನಿಯಂತ್ರಕ ಮಾದರಿ",
    total_water_saved: "ಒಟ್ಟು ಉಳಿಸಿದ ನೀರು",
    connected_devices: "ಸಂಪರ್ಕಿತ ಸಾಧನಗಳು",
    btn_edit_profile: "ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ",
    status_online: "ಆನ್‌ಲೈನ್",
    status_offline: "ಆಫ್‌ಲೈನ್",
    set_sec_general: "ಸಾಮಾನ್ಯ ಸೆಟ್ಟಿಂಗ್ಸ್",
    set_lang: "ಅಪ್ಲಿಕೇಶನ್ ಭಾಷೆ",
    set_dark_mode: "ಡಾರ್ಕ್ ಮೋಡ್",
    set_push: "ತೇವಾಂಶದ ಎಚ್ಚರಿಕೆಗಳು",
    set_tank_alerts: "ಟ್ಯಾಂಕ್ ಮಟ್ಟದ ಎಚ್ಚರಿಕೆಗಳು",
    set_sec_irrigation: "ನೀರಾವರಿ ಮಿತಿಗಳು",
    set_moisture_th: "ನೀರಾವರಿ ತೇವಾಂಶ ಮಿತಿ",
    set_moisture_desc: "ತೇವಾಂಶವು ಈ ಮಟ್ಟಕ್ಕಿಂತ ಕಡಿಮೆಯಾದಾಗ ಪಂಪ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಆನ್ ಆಗುತ್ತದೆ."
  }
};

const suggestedQs = {
  en: [
    "I have 2.5 acres of tomato crop. Moisture is 32%.",
    "Suggest a watering schedule for Paddy in loam soil.",
    "Best watering time for Sugarcane in summer?",
    "Water-saving tips for Cotton crop."
  ],
  kn: [
    "ನನ್ನ ಬಳಿ 2.5 ಎಕರೆ ಟೊಮ್ಯಾಟೋ ಬೆಳೆ ಇದೆ. ತೇವಾಂಶ 32% ಆಗಿದೆ.",
    "ಭತ್ತದ ಬೆಳೆಗೆ ನೀರು ಹಾಯಿಸುವ ವೇಳಾಪಟ್ಟಿಯನ್ನು ತಿಳಿಸಿ.",
    "ಬೇಸಿಗೆಯಲ್ಲಿ ಕಬ್ಬಿನ ಬೆಳೆಗೆ ನೀರು ಹಾಯಿಸಲು ಸೂಕ್ತ ಸಮಯ ಯಾವುದು?",
    "ಹತ್ತಿ ಬೆಳೆಯಲ್ಲಿ ನೀರನ್ನು ಉಳಿಸಲು ಸಲಹೆಗಳು."
  ]
};

// Simulated AI responses lookup
const aiResponses = {
  en: {
    "default": "Based on weather conditions, moisture levels are within bounds. Keep monitoring sensors.",
    "tomato": "Your Tomato crop has a low moisture level of 32%. Tomato plants require optimal moisture between 35% and 55%. Irrigation is highly recommended today at 6:00 PM. Estimated water requirement: 5,000 Liters. Ensure drip emitters are not clogged.",
    "paddy": "Paddy/Rice cultivation requires constant saturation (standing water). For loam soil, maintain moisture levels above 60%. It is recommended to run the pump for 45 minutes today to increase moisture from 32% to 65%. Suggested watering: Early morning (6 AM) to avoid evaporation losses.",
    "sugarcane": "Sugarcane is a long-duration, heavy-water crop. Recommended soil moisture is 40-50%. Best watering time in summer is between 6 PM and 8 PM to minimize evaporation. Suggested duration: 1.5 hours of slow drip irrigation. Fertilizer tip: Apply nitrogenous fertilizer along with tomorrow's watering cycle.",
    "cotton": "Cotton crops are highly sensitive to waterlogging. Maintain moisture between 30% and 40%. To save water: Use alternate furrow irrigation or drip systems. Water every 5 to 7 days depending on temperature. Avoid watering if rain probability is above 60%."
  },
  kn: {
    "default": "ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗಳ ಆಧಾರದ ಮೇಲೆ ಮಣ್ಣಿನ ತೇವಾಂಶ ಸರಿಯಾಗಿದೆ. ಸೆನ್ಸಾರ್‌ಗಳನ್ನು ಗಮನಿಸುತ್ತಿರಿ.",
    "tomato": "ನಿಮ್ಮ ಟೊಮ್ಯಾಟೋ ಬೆಳೆಯಲ್ಲಿ ತೇವಾಂಶವು 32% ರಷ್ಟು ಕಡಿಮೆ ಇದೆ. ಟೊಮ್ಯಾಟೋ ಗಿಡಗಳಿಗೆ 35% ರಿಂದ 55% ರಷ್ಟು ತೇವಾಂಶದ ಅವಶ್ಯಕತೆ ಇದೆ. ಇಂದು ಸಂಜೆ 6:00 ಗಂಟೆಗೆ ನೀರು ಹಾಯಿಸಲು ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. ಅಂದಾಜು ನೀರಿನ ಅವಶ್ಯಕತೆ: 5,000 ಲೀಟರ್. ಡ್ರಿಪ್ ಪೈಪ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    "paddy": "ಭತ್ತದ ಬೆಳೆಗೆ ಹೆಚ್ಚಿನ ನೀರಿನ ಅವಶ್ಯಕತೆ ಇರುತ್ತದೆ. ಜೇಡಿ ಮಣ್ಣಿನಲ್ಲಿ ತೇವಾಂಶವನ್ನು 60% ಕ್ಕಿಂತ ಹೆಚ್ಚು ಕಾಪಾಡಿಕೊಳ್ಳಿ. ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು 65% ಕ್ಕೆ ಹೆಚ್ಚಿಸಲು ಇಂದು 45 ನಿಮಿಷಗಳ ಕಾಲ ಪಂಪ್ ಚಾಲನೆ ಮಾಡಿ. ಬೆಳಿಗ್ಗೆ 6 ಗಂಟೆಗೆ ನೀರು ಹಾಯಿಸುವುದು ಸೂಕ್ತ.",
    "sugarcane": "ಕಬ್ಬು ದೀರ್ಘಾವಧಿಯ ಮತ್ತು ಹೆಚ್ಚಿನ ನೀರು ಬೇಡುವ ಬೆಳೆಯಾಗಿದೆ. ಶಿಫಾರಸು ಮಾಡಿದ ತೇವಾಂಶ 40-50%. ಬೇಸಿಗೆಯಲ್ಲಿ ಸಂಜೆ 6 ರಿಂದ 8 ರ ನಡುವೆ ನೀರು ಹಾಯಿಸುವುದು ಉತ್ತಮ. ಹನಿ ನೀರಾವರಿ ಮೂಲಕ 1.5 ಗಂಟೆ ಕಾಲ ನೀರು ಹಾಯಿಸಿ. ಸಲಹೆ: ನಾಳೆಯ ನೀರಾವರಿ ಸಮಯದಲ್ಲಿ ಸಾರಜನಕ ಗೊಬ್ಬರವನ್ನು ನೀಡಿ.",
    "cotton": "ಹತ್ತಿ ಬೆಳೆಗಳಿಗೆ ನೀರು ನಿಲ್ಲುವುದು ಹಾನಿಕರ. ತೇವಾಂಶವನ್ನು 30-40% ರ ನಡುವೆ ಕಾಪಾಡಿಕೊಳ್ಳಿ. ನೀರು ಉಳಿಸಲು: ಹನಿ ನೀರಾವರಿ ಬಳಸಿ. ತಾಪಮಾನಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಪ್ರತಿ 5 ರಿಂದ 7 ದಿನಗಳಿಗೊಮ್ಮೆ ನೀರು ಹಾಯಿಸಿ. ಮಳೆಯ ಮುನ್ಸೂಚನೆ ಇದ್ದರೆ ನೀರು ಹಾಯಿಸಬೇಡಿ."
  }
};

// Historical datasets for charts
const chartData = {
  daily: {
    labels: ['6 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'],
    moisture: [38, 35, 30, 28, 32, 45],
    water: [0, 0, 0, 0, 4500, 0]
  },
  weekly: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    moisture: [40, 38, 32, 45, 42, 35, 32],
    water: [4200, 0, 0, 4500, 0, 0, 4500]
  },
  monthly: {
    labels: ['W1', 'W2', 'W3', 'W4'],
    moisture: [42, 39, 41, 35],
    water: [18000, 16500, 19000, 13500]
  }
};

// ==========================================
// 3. INITIALIZATION & ROUTING
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Explicitly reset all inputs and forms on page load (refresh) to ensure starting from scratch
  document.querySelectorAll('input').forEach(input => {
    if (input.type === 'checkbox') {
      input.checked = input.id === 'toggle-alert-moisture' || input.id === 'toggle-alert-tank'; // reset switches
    } else if (input.type === 'range') {
      if (input.id === 'slider-moisture') input.value = 32;
      if (input.id === 'slider-tank') input.value = 75;
      if (input.id === 'slider-temp') input.value = 31;
      if (input.id === 'slider-moisture-th') input.value = 35;
    } else {
      input.value = input.defaultValue || '';
    }
  });

  const selectCrop = document.getElementById('select-crop');
  if (selectCrop) selectCrop.value = 'Tomato';

  const otpBoxes = document.querySelectorAll('.otp-box');
  otpBoxes.forEach(box => box.value = box.defaultValue || '');

  // Reset steps
  document.getElementById('login-step-mobile').style.display = 'block';
  document.getElementById('login-step-otp').style.display = 'none';
  document.getElementById('app-bottom-nav').classList.add('hidden');

  // Load other initializations
  initPresenterControls();
  initAppRouting();
  initThemeAndLang();
  initAppStateSimulator();
  renderHistoryLogs();
  renderCharts('daily');
  
  // Route to splash screen
  switchScreen('screen-splash');
  
  logSystem('System initialized. Smart Sprouts AgriTech Node 1 Online.', 'success');
});


function logSystem(message, type = 'info') {
  const consoleLog = document.getElementById('telemetry-log-terminal');
  if (!consoleLog) return;
  const time = new Date().toLocaleTimeString();
  const entry = document.createElement('div');
  entry.className = `log-entry ${type}`;
  entry.innerHTML = `<span class="time">[${time}]</span> ${message}`;
  consoleLog.appendChild(entry);
  consoleLog.scrollTop = consoleLog.scrollHeight;
}

// Phone Time updates
function updatePhoneClock() {
  const clock = document.getElementById('phone-time');
  if (clock) {
    const now = new Date();
    let hours = now.getHours();
    let mins = now.getMinutes();
    mins = mins < 10 ? '0' + mins : mins;
    hours = hours < 10 ? '0' + hours : hours;
    clock.textContent = `${hours}:${mins}`;
  }
}
setInterval(updatePhoneClock, 1000);

// App Navigation routers
function initAppRouting() {
  const navButtons = {
    'nav-btn-home': 'screen-home',
    'nav-btn-analytics': 'screen-analytics',
    'nav-btn-ai': 'screen-ai',
    'nav-btn-notifications': 'screen-notifications',
    'nav-btn-profile': 'screen-profile'
  };

  Object.keys(navButtons).forEach(btnId => {
    document.getElementById(btnId).addEventListener('click', () => {
      switchScreen(navButtons[btnId]);
      
      // Update active nav button
      Object.keys(navButtons).forEach(id => {
        document.getElementById(id).classList.remove('active');
      });
      document.getElementById(btnId).classList.add('active');
    });
  });

  // Skip Splash Screen
  document.getElementById('btn-skip-splash').addEventListener('click', () => {
    switchScreen('screen-login');
  });

  // Auto transition splash screen
  setTimeout(() => {
    if (state.currentScreen === 'splash') {
      switchScreen('screen-login');
    }
  }, 3500);

  // Login Button flow (Send OTP)
  document.getElementById('btn-send-otp').addEventListener('click', () => {
    const phoneInput = document.getElementById('input-phone').value;
    if (phoneInput.trim().length >= 10) {
      document.getElementById('login-step-mobile').style.display = 'none';
      document.getElementById('login-step-otp').style.display = 'flex';
      logSystem(`Simulated SMS Gateway: Sent OTP 4082 to mobile ${phoneInput}`, 'info');
    } else {
      alert("Please enter a valid mobile number.");
    }
  });

  document.getElementById('btn-back-login').addEventListener('click', () => {
    document.getElementById('login-step-mobile').style.display = 'block';
    document.getElementById('login-step-otp').style.display = 'none';
  });

  // Verify OTP button
  document.getElementById('btn-verify-otp').addEventListener('click', () => {
    state.isLoggedIn = true;
    logSystem(`OTP verification successful for +91 99009 12345`, 'success');
    switchScreen('screen-create-profile');
  });

  // Save profile button
  document.getElementById('btn-save-profile').addEventListener('click', () => {
    state.hasProfile = true;
    state.profile.name = document.getElementById('input-farmer-name').value;
    state.profile.farm = document.getElementById('input-farm-name').value;
    state.profile.location = document.getElementById('input-village').value;
    state.profile.crop = document.getElementById('select-crop').value;
    state.profile.size = parseFloat(document.getElementById('input-area').value);
    
    // Sync to UI elements
    updateProfileUIDisplay();
    
    // Unhide bottom navigation
    document.getElementById('app-bottom-nav').classList.remove('hidden');
    
    // Move to Home
    switchScreen('screen-home');
    logSystem(`Profile created for farmer: ${state.profile.name}. Selected crop: ${state.profile.crop}.`, 'success');
    
    // Reset AI recommendations based on crop
    generateAIRecommendationText();
  });

  // Edit Profile button from Profile screen
  document.getElementById('btn-edit-profile').addEventListener('click', () => {
    switchScreen('screen-create-profile');
    // Hide nav bar while editing
    document.getElementById('app-bottom-nav').classList.add('hidden');
  });

  // Chat send button
  document.getElementById('btn-chat-send').addEventListener('click', () => {
    sendChatMessage();
  });
  
  // Enter key press in chat input
  document.getElementById('input-chat-msg').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendChatMessage();
    }
  });

  // Clear logs button
  document.getElementById('btn-clear-logs').addEventListener('click', () => {
    document.getElementById('telemetry-log-terminal').innerHTML = '';
  });
}

function switchScreen(screenId) {
  const screens = document.querySelectorAll('.screen');
  screens.forEach(s => {
    s.classList.remove('active');
  });
  
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
    state.currentScreen = screenId.replace('screen-', '');
    
    // Redraw analytics chart if switching to analytics
    if (state.currentScreen === 'analytics') {
      // Find active tab and render
      const activeTabBtn = document.querySelector('.analytics-tab.active');
      const timePeriod = activeTabBtn ? activeTabBtn.id.replace('tab-', '') : 'daily';
      renderCharts(timePeriod);
    }
    
    // Update active nav button if matching
    const navMapping = {
      'home': 'nav-btn-home',
      'analytics': 'nav-btn-analytics',
      'ai': 'nav-btn-ai',
      'notifications': 'nav-btn-notifications',
      'profile': 'nav-btn-profile'
    };
    const activeNavId = navMapping[state.currentScreen];
    if (activeNavId) {
      document.getElementById('app-bottom-nav').classList.remove('hidden');
      const navItems = document.querySelectorAll('.nav-item');
      navItems.forEach(item => item.classList.remove('active'));
      document.getElementById(activeNavId).classList.add('active');
    } else {
      document.getElementById('app-bottom-nav').classList.add('hidden');
    }
  }
}

function updateProfileUIDisplay() {
  document.getElementById('home-farmer-name').textContent = state.profile.name;
  document.getElementById('profile-farmer-name').textContent = state.profile.name;
  document.getElementById('profile-farmer-loc').textContent = state.profile.location;
  document.getElementById('profile-farm-name').textContent = state.profile.farm;
  document.getElementById('profile-crop-val').textContent = state.profile.crop;
  document.getElementById('profile-area-val').textContent = state.profile.size;
}

// ==========================================
// 4. LANGUAGE & THEME CONTROLS
// ==========================================
function initThemeAndLang() {
  // Lang buttons
  const btnEn = document.getElementById('btn-lang-en');
  const btnKn = document.getElementById('btn-lang-kn');

  btnEn.addEventListener('click', () => {
    setLanguage('en');
    btnEn.classList.add('active');
    btnKn.classList.remove('active');
  });

  btnKn.addEventListener('click', () => {
    setLanguage('kn');
    btnEn.classList.remove('active');
    btnKn.classList.add('active');
  });

  // Dark mode toggle
  const toggleDark = document.getElementById('toggle-dark-mode');
  toggleDark.addEventListener('change', (e) => {
    if (e.target.checked) {
      document.documentElement.setAttribute('data-theme', 'dark');
      state.theme = 'dark';
      logSystem('App theme changed to Dark Mode.', 'info');
    } else {
      document.documentElement.removeAttribute('data-theme');
      state.theme = 'light';
      logSystem('App theme changed to Light Mode.', 'info');
    }
  });

  // Threshold slider change
  const sliderTh = document.getElementById('slider-moisture-th');
  const valTh = document.getElementById('val-moisture-th');
  sliderTh.addEventListener('input', (e) => {
    state.autoMoistureThreshold = parseInt(e.target.value);
    valTh.textContent = `${state.autoMoistureThreshold}%`;
  });
  sliderTh.addEventListener('change', () => {
    logSystem(`Auto pump trigger threshold adjusted to ${state.autoMoistureThreshold}%`, 'info');
  });
}

function setLanguage(lang) {
  state.lang = lang;
  logSystem(`App language changed to ${lang === 'en' ? 'English' : 'Kannada'}`, 'info');
  
  // Translate UI elements
  const translateElements = document.querySelectorAll('[data-translate]');
  translateElements.forEach(el => {
    const key = el.getAttribute('data-translate');
    if (i18n[lang] && i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  // Update specific dynamic alerts
  generateAIRecommendationText();
  renderHistoryLogs();
  renderNotificationsList();
  renderAISuggestedPills();
  
  // Update threshold descriptions
  const sliderVal = document.getElementById('val-moisture-th');
  sliderVal.textContent = `${state.autoMoistureThreshold}%`;
}

// ==========================================
// 5. IOT & SENSOR TELEMETRY SIMULATOR
// ==========================================
function initAppStateSimulator() {
  // Update UI inputs from state
  document.getElementById('toggle-pump').checked = state.pumpState;
  document.getElementById('toggle-auto').checked = state.autoIrrigation;

  // Listeners
  document.getElementById('toggle-pump').addEventListener('change', (e) => {
    setPumpState(e.target.checked, 'App Toggle');
  });

  document.getElementById('toggle-auto').addEventListener('change', (e) => {
    state.autoIrrigation = e.target.checked;
    logSystem(`Auto Irrigation Mode set to ${state.autoIrrigation ? 'ENABLED' : 'DISABLED'}`, 'info');
  });

  // Active Simulation loop (fires every 1 second)
  setInterval(() => {
    simulateMoistureAndWater();
    updateTelemetryDisplay();
  }, 1000);
}

function setPumpState(status, triggerSource = 'System') {
  if (status && !state.internetOnline) {
    // Cannot turn pump on if offline
    logSystem(`Pump toggle blocked: Controller Gateway is offline!`, 'warn');
    alert(state.lang === 'en' ? "Failed to control pump: Device is Offline." : "ಪಂಪ್ ಆನ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಿಲ್ಲ: ಸಾಧನವು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿದೆ.");
    document.getElementById('toggle-pump').checked = false;
    state.pumpState = false;
    return;
  }

  if (state.pumpState === status) return;

  state.pumpState = status;
  document.getElementById('toggle-pump').checked = status;

  const badge = document.getElementById('home-pump-badge');
  const timer = document.getElementById('home-pump-timer');

  if (status) {
    state.pumpRuntime = 0;
    timer.style.display = 'flex';
    badge.textContent = state.lang === 'en' ? i18n.en.pump_on : i18n.kn.pump_on;
    badge.className = 'pump-state-badge active';
    logSystem(`Irrigation pump activated successfully. Flow rate: 45 L/m. Trigger: ${triggerSource}`, 'success');
    addNotification('info', state.lang === 'en' ? 'Pump Activated' : 'ಪಂಪ್ ಆನ್ ಆಗಿದೆ', `${triggerSource} triggered irrigation water pump ON.`);
  } else {
    timer.style.display = 'none';
    badge.textContent = state.lang === 'en' ? i18n.en.pump_off : i18n.kn.pump_off;
    badge.className = 'pump-state-badge inactive';
    
    const minutes = Math.floor(state.pumpRuntime / 60);
    const litersUsed = state.pumpRuntime * 0.75; // Approx 45L/minute = 0.75L/second
    
    // Add runtime to total
    state.totalRuntime += parseFloat((state.pumpRuntime / 3600).toFixed(2));
    state.todayUsage += Math.round(litersUsed);
    state.waterSaved += Math.round(litersUsed * 0.22); // Simulating 22% water saved using AI rules

    logSystem(`Irrigation pump deactivated. Runtime: ${minutes}m. Water used: ${Math.round(litersUsed)} Liters. Trigger: ${triggerSource}`, 'info');
    addNotification('success', state.lang === 'en' ? 'Pump Deactivated' : 'ಪಂಪ್ ಆಫ್ ಆಗಿದೆ', `Watered for ${minutes}m. Consumed ${Math.round(litersUsed)}L.`);
    
    // Add log to history
    addHistoryLog(minutes, Math.round(litersUsed));
    renderHistoryLogs();
    
    // Redraw charts since data updated
    const activeTabBtn = document.querySelector('.analytics-tab.active');
    const timePeriod = activeTabBtn ? activeTabBtn.id.replace('tab-', '') : 'daily';
    renderCharts(timePeriod);

    state.pumpRuntime = 0;
  }
  
  // Sync details to Profile
  document.getElementById('stat-water-saved').textContent = `${state.waterSaved.toLocaleString()} L`;
  document.getElementById('stat-water-today').textContent = `${state.todayUsage.toLocaleString()} L`;
  document.getElementById('stat-runtime-total').textContent = `${state.totalRuntime.toFixed(1)} Hrs`;
  document.getElementById('profile-water-saved').textContent = `${state.waterSaved.toLocaleString()} L`;
}

function simulateMoistureAndWater() {
  // 1. Pump Runtime ticking
  if (state.pumpState && state.internetOnline) {
    state.pumpRuntime += state.timeMultiplier;
    
    // Update timer text
    const display = document.getElementById('pump-time-display');
    if (display) {
      const minutes = Math.floor(state.pumpRuntime / 60);
      const seconds = state.pumpRuntime % 60;
      display.textContent = `${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
    }

    // 2. Moisture level rises when pump runs
    state.moisture = Math.min(95, state.moisture + (0.5 * state.timeMultiplier));
    
    // 3. Tank level drops when pump runs
    state.tankLevel = Math.max(0, state.tankLevel - (0.4 * state.timeMultiplier));
    
    if (state.tankLevel <= 0) {
      setPumpState(false, 'Low Tank Protection');
      logSystem(`Pump safety shutoff: Water Tank is empty!`, 'warn');
      addNotification('alert', state.lang === 'en' ? 'Tank Empty Alert' : 'ಟ್ಯಾಂಕ್ ಖಾಲಿಯಾಗಿದೆ', 'Irrigation stopped. Tank level critical.');
    }
  } else {
    // 4. Moisture depletes slowly when pump is OFF
    let depletionRate = 0.05;
    if (state.weatherCondition === 'rainy') {
      // Rise moisture if raining!
      state.moisture = Math.min(95, state.moisture + (0.8 * state.timeMultiplier));
    } else if (state.weatherCondition === 'drought') {
      depletionRate = 0.2; // Dry spell depletes faster
      state.moisture = Math.max(10, state.moisture - (depletionRate * state.timeMultiplier));
    } else {
      state.moisture = Math.max(10, state.moisture - (depletionRate * state.timeMultiplier));
    }
  }

  // 5. Tank leak simulation
  if (state.tankLeakSim) {
    state.tankLevel = Math.max(0, state.tankLevel - (1.5 * state.timeMultiplier));
    if (state.tankLevel === 20) {
      addNotification('alert', 'Water Tank Leak Alert', 'Water tank level is dropping rapidly. Possible plumbing failure.');
    }
  }

  // 6. Auto Irrigation Control logic
  if (state.autoIrrigation && state.internetOnline) {
    if (state.moisture < state.autoMoistureThreshold && !state.pumpState && state.tankLevel > 10) {
      setPumpState(true, 'Auto Threshold Trigger');
    } else if (state.moisture >= 55 && state.pumpState) {
      setPumpState(false, 'Auto Moisture Cap Trigger');
    }
  }

  // Round moisture for state display
  state.moisture = parseFloat(state.moisture.toFixed(1));
  state.tankLevel = parseFloat(state.tankLevel.toFixed(1));

  // Sync to app UI screen
  document.getElementById('home-moisture-percentage').innerHTML = `${Math.round(state.moisture)}<span class="metric-unit">%</span>`;
  document.getElementById('home-moisture-bar').style.width = `${state.moisture}%`;
  
  // Moisture Status label colors
  const statusLbl = document.getElementById('home-moisture-status');
  if (state.moisture < 35) {
    statusLbl.textContent = state.lang === 'en' ? i18n.en.status_low : i18n.kn.status_low;
    statusLbl.className = 'metric-label-status low';
  } else if (state.moisture <= 55) {
    statusLbl.textContent = state.lang === 'en' ? i18n.en.status_medium : i18n.kn.status_medium;
    statusLbl.className = 'metric-label-status medium';
  } else {
    statusLbl.textContent = state.lang === 'en' ? i18n.en.status_high : i18n.kn.status_high;
    statusLbl.className = 'metric-label-status high';
  }

  // Sync Tank level UI
  document.getElementById('home-tank-label').textContent = `${Math.round(state.tankLevel)}%`;
  document.getElementById('home-tank-liquid').style.height = `${state.tankLevel}%`;

  // Dynamic recommendation check
  generateAIRecommendationText();
}

function updateTelemetryDisplay() {
  // Sync to left/right dashboard panels
  document.getElementById('val-moisture-slider').textContent = `${Math.round(state.moisture)}%`;
  document.getElementById('slider-moisture').value = Math.round(state.moisture);

  document.getElementById('val-tank-slider').textContent = `${Math.round(state.tankLevel)}%`;
  document.getElementById('slider-tank').value = Math.round(state.tankLevel);

  document.getElementById('val-weather-slider').textContent = `${state.temp}°C / ${state.humidity}%`;
  document.getElementById('slider-temp').value = state.temp;

  // Flow rate
  const flowVal = state.pumpState && state.internetOnline ? '45.2 L/m' : '0.0 L/m';
  document.getElementById('tel-flow-rate').textContent = flowVal;
  document.getElementById('tel-total-water').textContent = `${state.todayUsage.toLocaleString()} L`;

  const nodeStatus = state.internetOnline ? '98% / -54dB' : 'Offline / Loss';
  document.getElementById('tel-node-signals').textContent = nodeStatus;
}

// Generate the recommendation dynamically based on soil moisture
function generateAIRecommendationText() {
  const recoBox = document.getElementById('home-ai-recommendation');
  if (!recoBox) return;

  let text = '';
  if (state.weatherCondition === 'rainy') {
    text = state.lang === 'en' 
      ? 'Rain storm active. Soils are saturating. Auto Irrigation suspended to save water.'
      : 'ಭಾರೀ ಮಳೆ ಪ್ರಾರಂಭವಾಗಿದೆ. ಸ್ವಯಂಚಾಲಿತ ನೀರಾವರಿಯನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ. ಮಣ್ಣಿನ ತೇವಾಂಶ ಹೆಚ್ಚುತ್ತಿದೆ.';
  } else if (state.moisture < 35) {
    if (state.lang === 'en') {
      text = `Moisture is low (${Math.round(state.moisture)}%). It is highly recommended to irrigate your ${state.profile.crop} crop today at 6 PM. Estimated quantity: 5,000 Liters.`;
    } else {
      text = `ಮಣ್ಣಿನ ತೇವಾಂಶ ಕಡಿಮೆ ಇದೆ (${Math.round(state.moisture)}%). ಇಂದು ಸಂಜೆ 6:00 ಗಂಟೆಗೆ ${state.profile.crop === 'Tomato' ? 'ಟೊಮ್ಯಾಟೋ' : state.profile.crop} ಬೆಳೆಗೆ ನೀರು ಹಾಯಿಸಲು ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ. ಅಂದಾಜು ನೀರು: 5,000L.`;
    }
  } else if (state.moisture <= 55) {
    if (state.lang === 'en') {
      text = `Moisture is optimal (${Math.round(state.moisture)}%). No immediate watering needed. Next cycle predicted for tomorrow at 8:00 AM.`;
    } else {
      text = `ಮಣ್ಣಿನ ತೇವಾಂಶ ಸೂಕ್ತವಾಗಿದೆ (${Math.round(state.moisture)}%). ನೀರು ಹಾಯಿಸುವ ಅಗತ್ಯವಿಲ್ಲ. ಮುಂದಿನ ಚಕ್ರವು ನಾಳೆ ಬೆಳಿಗ್ಗೆ 8:00 ಕ್ಕೆ ಪ್ರಾರಂಭವಾಗಲಿದೆ.`;
    }
  } else {
    if (state.lang === 'en') {
      text = `Moisture is high (${Math.round(state.moisture)}%). Soil is saturated. Runoff risk. Keep pump OFF.`;
    } else {
      text = `ಮಣ್ಣಿನಲ್ಲಿ ತೇವಾಂಶ ಹೆಚ್ಚಾಗಿದೆ (${Math.round(state.moisture)}%). ನೀರು ಹರಿಯುವ ಅಪಾಯವಿದೆ. ಪಂಪ್ ಆಫ್ ಮಾಡಿ.`;
    }
  }

  recoBox.textContent = text;
}

// ==========================================
// 6. PRESENTER ACTION TRIGGERS
// ==========================================
function initPresenterControls() {
  // Moisture slider manually pulled
  document.getElementById('slider-moisture').addEventListener('input', (e) => {
    state.moisture = parseFloat(e.target.value);
    logSystem(`Presenter: Overrode Soil moisture to ${state.moisture}%`, 'info');
  });

  // Tank slider manually pulled
  document.getElementById('slider-tank').addEventListener('input', (e) => {
    state.tankLevel = parseFloat(e.target.value);
    logSystem(`Presenter: Overrode Water Tank Level to ${state.tankLevel}%`, 'info');
  });

  // Temp slider
  document.getElementById('slider-temp').addEventListener('input', (e) => {
    state.temp = parseInt(e.target.value);
    if (state.temp > 38) {
      state.humidity = 25;
      state.rainProb = 0;
    } else if (state.temp < 25) {
      state.humidity = 85;
    }
    // Sync to Weather widgets
    document.getElementById('home-temp-val').textContent = state.temp;
    document.getElementById('home-weather-humidity').textContent = `${state.humidity}%`;
    document.getElementById('home-weather-rain').textContent = `${state.rainProb}%`;
  });

  // Environmental action triggers
  
  // 1. Rain
  const btnRain = document.getElementById('btn-env-rain');
  btnRain.addEventListener('click', () => {
    if (state.weatherCondition === 'rainy') {
      // Turn off rain
      state.weatherCondition = 'sunny';
      state.rainProb = 10;
      state.temp = 31;
      state.humidity = 78;
      btnRain.classList.remove('active');
      logSystem(`Presenter: Stopped simulated storm. Weather cleared.`, 'info');
    } else {
      // Turn on rain
      state.weatherCondition = 'rainy';
      state.rainProb = 95;
      state.temp = 23;
      state.humidity = 90;
      btnRain.classList.add('active');
      document.getElementById('btn-env-drought').classList.remove('active');
      logSystem(`Presenter: Triggered heavy rainstorm simulation. Air temperature dropping.`, 'warn');
      addNotification('info', state.lang === 'en' ? 'Rain Storm Warning' : 'ಭಾರೀ ಮಳೆಯ ಎಚ್ಚರಿಕೆ', 'Rainfall detected. Irrigation pumps auto-suspended.');
    }
    // Update weather widget UI
    document.getElementById('home-temp-val').textContent = state.temp;
    document.getElementById('home-weather-humidity').textContent = `${state.humidity}%`;
    document.getElementById('home-weather-rain').textContent = `${state.rainProb}%`;
  });

  // 2. Drought
  const btnDrought = document.getElementById('btn-env-drought');
  btnDrought.addEventListener('click', () => {
    if (state.weatherCondition === 'drought') {
      state.weatherCondition = 'sunny';
      state.temp = 31;
      state.humidity = 78;
      btnDrought.classList.remove('active');
      logSystem(`Presenter: Canceled drought heatwave simulation.`, 'info');
    } else {
      state.weatherCondition = 'drought';
      state.temp = 44;
      state.humidity = 20;
      state.rainProb = 0;
      btnDrought.classList.add('active');
      btnRain.classList.remove('active');
      logSystem(`Presenter: Triggered extreme drought heatwave. Soil moisture depleting rapidly.`, 'warn');
      addNotification('alert', state.lang === 'en' ? 'Heatwave Alert' : 'ಬಿಸಿಗಾಳಿ ಎಚ್ಚರಿಕೆ', 'Temperatures reached 44°C. Crops water loss accelerated.');
    }
    document.getElementById('home-temp-val').textContent = state.temp;
    document.getElementById('home-weather-humidity').textContent = `${state.humidity}%`;
    document.getElementById('home-weather-rain').textContent = `${state.rainProb}%`;
  });

  // 3. Go Offline
  const btnOffline = document.getElementById('btn-env-offline');
  btnOffline.addEventListener('click', () => {
    state.internetOnline = !state.internetOnline;
    btnOffline.classList.toggle('active', !state.internetOnline);
    
    const statusPill = document.getElementById('app-net-status');
    const statusLbl = document.getElementById('app-net-lbl');

    if (state.internetOnline) {
      statusPill.className = 'status-pill online';
      statusLbl.textContent = state.lang === 'en' ? 'Online' : 'ಆನ್‌ಲೈನ್';
      logSystem('Presenter: Reconnected Smart Sprouts Gateway to cellular network.', 'success');
    } else {
      statusPill.className = 'status-pill offline';
      statusLbl.textContent = state.lang === 'en' ? 'Offline' : 'ಆಫ್‌ಲೈನ್';
      logSystem('Presenter: Simulated cellular network loss. Node controller offline.', 'warn');
      addNotification('alert', state.lang === 'en' ? 'Gateway Offline' : 'ಗೇಟ್‌ವೇ ಆಫ್‌ಲೈನ್', 'Telemetry communication lost. Edge safeguards active.');
      
      // Safety fail-safe: turn off pump if online is required or alert
      if (state.pumpState) {
        setPumpState(false, 'Network Loss Fail-Safe');
      }
    }
  });

  // 4. Tank Leak
  const btnLeak = document.getElementById('btn-env-leak');
  btnLeak.addEventListener('click', () => {
    state.tankLeakSim = !state.tankLeakSim;
    btnLeak.classList.toggle('active', state.tankLeakSim);
    
    if (state.tankLeakSim) {
      logSystem('Presenter: Simulated main water tank pipe leak anomaly.', 'warn');
    } else {
      logSystem('Presenter: Repaired water tank leak simulation.', 'success');
    }
  });
}

// ==========================================
// 7. NOTIFICATIONS & HISTORY LOGS
// ==========================================
function addNotification(type, title, desc) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  state.notifications.unshift({
    id: Date.now(),
    type: type,
    time: time,
    title_en: title,
    title_kn: title, // Simulating same for simplicity, or localized if mapped
    desc_en: desc,
    desc_kn: desc
  });
  renderNotificationsList();
}

function renderNotificationsList() {
  const list = document.getElementById('notifications-list');
  if (!list) return;

  if (state.notifications.length === 0) {
    list.innerHTML = `<div style="text-align:center; padding:40px; color:var(--text-secondary);">No warnings logged.</div>`;
    return;
  }

  list.innerHTML = '';
  state.notifications.forEach(n => {
    const item = document.createElement('div');
    item.className = `timeline-item ${n.type}`;
    
    const title = state.lang === 'en' ? n.title_en : n.title_kn;
    const desc = state.lang === 'en' ? n.desc_en : n.desc_kn;

    item.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-meta">
          <span>${n.type.toUpperCase()}</span>
          <span>${n.time}</span>
        </div>
        <div class="timeline-title">${title}</div>
        <div class="timeline-desc">${desc}</div>
      </div>
    `;
    list.appendChild(item);
  });
}

// Irrigation Logs
let historyItems = [
  { date_en: 'June 15, 06:10 PM', date_kn: 'ಜೂನ್ 15, ಸಂಜೆ 06:10', min: 20, usage: '4,500 L' },
  { date_en: 'June 13, 06:00 PM', date_kn: 'ಜೂನ್ 13, ಸಂಜೆ 06:00', min: 25, usage: '5,000 L' },
  { date_en: 'June 10, 08:30 AM', date_kn: 'ಜೂನ್ 10, ಬೆಳಿಗ್ಗೆ 08:30', min: 20, usage: '4,500 L' }
];

function addHistoryLog(minutes, liters) {
  const dateStrEn = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + `, ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`;
  
  const dateStrKn = `ಜೂನ್ ${new Date().getDate()}, ` + new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

  historyItems.unshift({
    date_en: dateStrEn,
    date_kn: dateStrKn,
    min: minutes,
    usage: `${liters.toLocaleString()} L`
  });
}

function renderHistoryLogs() {
  const list = document.getElementById('analytics-history-list');
  if (!list) return;

  list.innerHTML = '';
  historyItems.forEach(item => {
    const el = document.createElement('div');
    el.className = 'history-item';
    
    const date = state.lang === 'en' ? item.date_en : item.date_kn;
    const desc = state.lang === 'en' 
      ? `Watered for ${item.min} mins` 
      : `${item.min} ನಿಮಿಷ ನೀರು ಹಾಯಿಸಲಾಗಿದೆ`;

    el.innerHTML = `
      <div class="history-date-group">
        <div class="history-date">${date}</div>
        <div class="history-meta">${desc}</div>
      </div>
      <div class="history-usage-val">${item.usage}</div>
    `;
    list.appendChild(el);
  });
}

// ==========================================
// 8. DYNAMIC SVG ANALYTICS CHARTS RENDER
// ==========================================
function renderCharts(period = 'daily') {
  // Toggle tab visual state
  const tabs = document.querySelectorAll('.analytics-tab');
  tabs.forEach(tab => {
    tab.classList.toggle('active', tab.id === `tab-${period}`);
  });

  // Add listeners to tabs if not done yet
  if (!tabs[0].onclick) {
    document.getElementById('tab-daily').onclick = () => renderCharts('daily');
    document.getElementById('tab-weekly').onclick = () => renderCharts('weekly');
    document.getElementById('tab-monthly').onclick = () => renderCharts('monthly');
  }

  // Draw Soil Moisture Line Chart
  drawMoistureLineChart(period);
  // Draw Water Usage Bar Chart
  drawWaterBarChart(period);
}

function drawMoistureLineChart(period) {
  const svg = document.getElementById('chart-moisture-svg');
  if (!svg) return;
  svg.innerHTML = ''; // Clear

  const data = chartData[period].moisture;
  const labels = chartData[period].labels;

  const width = 310;
  const height = 130;
  const padding = 20;

  // Draw Grid Lines & Axes
  const yGridValues = [20, 40, 60, 80];
  yGridValues.forEach(yVal => {
    const yPos = height - padding - (yVal / 100) * (height - 2 * padding);
    
    // Grid line
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", padding);
    line.setAttribute("y1", yPos);
    line.setAttribute("x2", width - padding);
    line.setAttribute("y2", yPos);
    line.className.baseVal = "chart-grid-line";
    svg.appendChild(line);

    // Text label
    const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
    txt.setAttribute("x", padding - 4);
    txt.setAttribute("y", yPos + 3);
    txt.setAttribute("text-anchor", "end");
    txt.className.baseVal = "chart-axis-text";
    txt.textContent = `${yVal}%`;
    svg.appendChild(txt);
  });

  // Map data coordinates
  const points = [];
  const xStep = (width - 2 * padding) / (data.length - 1);
  
  data.forEach((val, i) => {
    const x = padding + i * xStep;
    const y = height - padding - (val / 100) * (height - 2 * padding);
    points.push({ x, y });
  });

  // Linear path command
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    pathD += ` L ${points[i].x} ${points[i].y}`;
  }

  // Linear area path command for gradient fill
  let areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  // Gradient Definition
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  defs.innerHTML = `
    <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.0"/>
    </linearGradient>
  `;
  svg.appendChild(defs);

  // Draw Area
  const area = document.createElementNS("http://www.w3.org/2000/svg", "path");
  area.setAttribute("d", areaD);
  area.className.baseVal = "chart-area";
  svg.appendChild(area);

  // Draw Line
  const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
  line.setAttribute("d", pathD);
  line.className.baseVal = "chart-line";
  svg.appendChild(line);

  // Draw Dots & Labels
  points.forEach((pt, i) => {
    // Circle dot
    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("cx", pt.x);
    dot.setAttribute("cy", pt.y);
    dot.setAttribute("r", 4);
    dot.setAttribute("fill", "var(--primary)");
    dot.setAttribute("stroke", "var(--bg-card)");
    dot.setAttribute("stroke-width", "1.5");
    svg.appendChild(dot);

    // X Axis text labels
    const lblText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    lblText.setAttribute("x", pt.x);
    lblText.setAttribute("y", height - 4);
    lblText.setAttribute("text-anchor", "middle");
    lblText.className.baseVal = "chart-axis-text";
    lblText.textContent = labels[i];
    svg.appendChild(lblText);
  });
}

function drawWaterBarChart(period) {
  const svg = document.getElementById('chart-water-svg');
  if (!svg) return;
  svg.innerHTML = '';

  const data = chartData[period].water;
  const labels = chartData[period].labels;

  const width = 310;
  const height = 130;
  const padding = 20;

  const maxVal = Math.max(...data) || 5000;
  
  // Draw Grid Lines & Axes
  const gridScales = [0.25, 0.5, 0.75, 1];
  gridScales.forEach(scale => {
    const yVal = Math.round(maxVal * scale);
    const yPos = height - padding - scale * (height - 2 * padding);
    
    // Grid line
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", padding);
    line.setAttribute("y1", yPos);
    line.setAttribute("x2", width - padding);
    line.setAttribute("y2", yPos);
    line.className.baseVal = "chart-grid-line";
    svg.appendChild(line);

    // Text label
    const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
    txt.setAttribute("x", padding - 4);
    txt.setAttribute("y", yPos + 3);
    txt.setAttribute("text-anchor", "end");
    txt.className.baseVal = "chart-axis-text";
    txt.textContent = yVal >= 1000 ? `${(yVal / 1000).toFixed(1)}K` : yVal;
    svg.appendChild(txt);
  });

  // Draw Bars
  const barCount = data.length;
  const availableWidth = width - 2 * padding;
  const barWidth = Math.min(24, (availableWidth / barCount) * 0.6);
  const gap = (availableWidth - (barWidth * barCount)) / (barCount - 1 || 1);

  data.forEach((val, i) => {
    const x = padding + i * (barWidth + gap);
    const barHeight = val > 0 ? (val / maxVal) * (height - 2 * padding) : 4; // minimum height
    const y = height - padding - barHeight;

    const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bar.setAttribute("x", x);
    bar.setAttribute("y", y);
    bar.setAttribute("width", barWidth);
    bar.setAttribute("height", barHeight);
    bar.setAttribute("rx", 3);
    bar.className.baseVal = "chart-bar";
    svg.appendChild(bar);

    // Bar text values on hover or static inside/above bar
    if (val > 0) {
      const valTxt = document.createElementNS("http://www.w3.org/2000/svg", "text");
      valTxt.setAttribute("x", x + barWidth / 2);
      valTxt.setAttribute("y", y - 4);
      valTxt.setAttribute("text-anchor", "middle");
      valTxt.style.fontSize = "8px";
      valTxt.style.fontWeight = "600";
      valTxt.style.fill = "var(--text-primary)";
      valTxt.textContent = val >= 1000 ? `${(val/1000).toFixed(1)}k` : val;
      svg.appendChild(valTxt);
    }

    // X Axis Labels
    const lblText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    lblText.setAttribute("x", x + barWidth / 2);
    lblText.setAttribute("y", height - 4);
    lblText.setAttribute("text-anchor", "middle");
    lblText.className.baseVal = "chart-axis-text";
    lblText.textContent = labels[i];
    svg.appendChild(lblText);
  });
}

// ==========================================
// 9. SIMULATED GEMINI AI CHATBOT ENGINE
// ==========================================
function renderAISuggestedPills() {
  const container = document.getElementById('ai-suggestions');
  if (!container) return;

  container.innerHTML = '';
  const list = suggestedQs[state.lang];

  list.forEach(q => {
    const pill = document.createElement('button');
    pill.className = 'suggested-q-pill';
    pill.textContent = q;
    pill.addEventListener('click', () => {
      document.getElementById('input-chat-msg').value = q;
      sendChatMessage();
    });
    container.appendChild(pill);
  });
}

function sendChatMessage() {
  const input = document.getElementById('input-chat-msg');
  const msg = input.value.trim();
  if (!msg) return;

  // Clear input
  input.value = '';

  const chatBox = document.getElementById('ai-chat-box');
  
  // 1. Append User Bubble
  const userBubble = document.createElement('div');
  userBubble.className = 'chat-bubble user';
  userBubble.textContent = msg;
  chatBox.appendChild(userBubble);
  chatBox.scrollTop = chatBox.scrollHeight;

  // Log system activity
  logSystem(`AI Assistant: User query - "${msg}"`, 'info');

  // 2. Append Typing Indicator
  const typingIndicator = document.createElement('div');
  typingIndicator.className = 'chat-bubble ai typing-indicator-wrap';
  typingIndicator.innerHTML = `
    <div class="chat-avatar-lbl">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:12px;height:12px;"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      <span>Gemini AI</span>
    </div>
    <div class="typing-indicator">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  chatBox.appendChild(typingIndicator);
  chatBox.scrollTop = chatBox.scrollHeight;

  // 3. Simulate Gemini AI reply delay (1.5 seconds)
  setTimeout(() => {
    // Remove typing indicator
    typingIndicator.remove();

    // Determine Response text
    let replyText = '';
    const lowerMsg = msg.toLowerCase();

    // Keywords detection
    if (lowerMsg.includes('tomato') || lowerMsg.includes('ಟೊಮ್ಯಾಟೋ') || lowerMsg.includes('32%') || lowerMsg.includes('moisture')) {
      replyText = aiResponses[state.lang]["tomato"];
    } else if (lowerMsg.includes('paddy') || lowerMsg.includes('rice') || lowerMsg.includes('ಭತ್ತ')) {
      replyText = aiResponses[state.lang]["paddy"];
    } else if (lowerMsg.includes('sugarcane') || lowerMsg.includes('ಕಬ್ಬು')) {
      replyText = aiResponses[state.lang]["sugarcane"];
    } else if (lowerMsg.includes('cotton') || lowerMsg.includes('ಹತ್ತಿ') || lowerMsg.includes('save') || lowerMsg.includes('ಉಳಿಸು')) {
      replyText = aiResponses[state.lang]["cotton"];
    } else {
      replyText = aiResponses[state.lang]["default"];
    }

    // Append AI Bubble
    const aiBubble = document.createElement('div');
    aiBubble.className = 'chat-bubble ai';
    aiBubble.innerHTML = `
      <div class="chat-avatar-lbl">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:12px;height:12px;color:var(--primary);"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        <span>Gemini AI</span>
      </div>
      <span>${replyText}</span>
    `;
    chatBox.appendChild(aiBubble);
    chatBox.scrollTop = chatBox.scrollHeight;
    
    logSystem(`AI Assistant: Replied in ${state.lang === 'en' ? 'English' : 'Kannada'}.`, 'success');
  }, 1500);
}

// Voice mic button simulation
let micPulseInterval = null;
const btnMic = document.getElementById('btn-chat-mic');
btnMic.addEventListener('click', () => {
  if (btnMic.classList.contains('voice-active')) {
    // Cancel voice listening
    btnMic.classList.remove('voice-active');
    document.getElementById('input-chat-msg').placeholder = "Ask about crop water needs...";
    document.getElementById('input-chat-msg').value = '';
    logSystem(`AI Assistant: Voice speech recognition canceled.`, 'info');
  } else {
    // Start listening
    btnMic.classList.add('voice-active');
    document.getElementById('input-chat-msg').value = '';
    
    // Simulate listening text
    let dots = 0;
    const placeholder = document.getElementById('input-chat-msg');
    
    logSystem(`AI Assistant: Voice speech recognition initialized. Listening to speech...`, 'info');
    
    const listenInterval = setInterval(() => {
      if (!btnMic.classList.contains('voice-active')) {
        clearInterval(listenInterval);
        return;
      }
      dots = (dots + 1) % 4;
      placeholder.placeholder = "Listening" + ".".repeat(dots);
    }, 400);

    // After 2.5s, simulate text recognized and auto-send it
    setTimeout(() => {
      if (!btnMic.classList.contains('voice-active')) return;
      btnMic.classList.remove('voice-active');
      placeholder.placeholder = "Ask about crop water needs...";
      
      const recognizedEn = `I have ${state.profile.size} acres of ${state.profile.crop.toLowerCase()} crop. Moisture is ${Math.round(state.moisture)}%.`;
      const recognizedKn = `ನನ್ನ ಬಳಿ ${state.profile.size} ಎಕರೆ ${state.profile.crop === 'Tomato' ? 'ಟೊಮ್ಯಾಟೋ' : state.profile.crop} ಬೆಳೆ ಇದೆ. ತೇವಾಂಶ ${Math.round(state.moisture)}% ಆಗಿದೆ.`;

      placeholder.value = state.lang === 'en' ? recognizedEn : recognizedKn;
      logSystem(`AI Assistant: Speech recognized successfully. Transcribed text.`, 'success');
      
      // Auto-trigger send after 800ms
      setTimeout(sendChatMessage, 800);
    }, 2800);
  }
});

// Render dynamic elements for the first time
renderNotificationsList();
renderAISuggestedPills();
