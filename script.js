(() => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

  const STORAGE_KEYS = {
    lang: "formauz_lang",
    theme: "formauz_theme",
    users: "formauz_users",
    current: "formauz_current",
    reminders: "formauz_reminders",
    progress: "formauz_progress",
    weather: "formauz_weather",
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || "uz",
    theme: localStorage.getItem(STORAGE_KEYS.theme) || "light",
    users: JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || "{}"),
    currentUser: localStorage.getItem(STORAGE_KEYS.current) || "",
    reminders: JSON.parse(localStorage.getItem(STORAGE_KEYS.reminders) || "[]"),
    progress: JSON.parse(localStorage.getItem(STORAGE_KEYS.progress) || "[]"),
    weather: JSON.parse(localStorage.getItem(STORAGE_KEYS.weather) || "null"),
    metrics: null,
    stepCount: 0,
  };

  const i18n = {
    uz: {
      nav_home: "Bosh sahifa",
      nav_dashboard: "Dashboard",
      nav_calc: "Hisob-kitob",
      nav_steps: "Qadamlar",
      nav_exercises: "Mashqlar",
      nav_videos: "Videolar",
      nav_food: "Oziq-ovqat",
      nav_progress: "Progress",
      nav_reminders: "Eslatmalar",
      hero_title: "FormaUz — real vaqtli fitnes va kaloriyalar platformasi",
      hero_subtitle:
        "Shaxsiy reja, pedometr, mashqlar, ovqat kaloriyalari va AI yordamchi — hammasi telefoningizda.",
      hero_cta_primary: "Boshlash",
      hero_cta_secondary: "Demo ko‘rish",
      live_today: "Bugun",
      live_week: "Hafta",
      live_weather: "Ob-havo",
      live_status: "Holat",
      status_online: "Online",
      status_offline: "Offline",
      auth_title: "Kirish va Ro‘yxatdan o‘tish",
      auth_subtitle: "Gmail bilan ro‘yxatdan o‘ting va profilingizni saqlang.",
      login_tab: "Kirish",
      register_tab: "Ro‘yxat",
      name_label: "Ism",
      email_label: "Gmail",
      password_label: "Parol",
      gender_label: "Jins",
      male_label: "Erkak",
      female_label: "Ayol",
      register_btn: "Ro‘yxatdan o‘tish",
      login_btn: "Kirish",
      otp_label: "Tasdiqlash kodi",
      verify_btn: "Tasdiqlash",
      logout_btn: "Chiqish",
      remembered_note: "Ma’lumotlar qurilmada saqlanadi.",
      auth_demo_note:
        "FormaUz demo rejimida Gmail tasdiqlash kodini ekranda ko‘rsatadi. To‘liq email yuborish uchun server integratsiyasi kerak.",
      dashboard_title: "Kundalik Dashboard",
      dashboard_subtitle: "Rejangiz, qadamlaringiz va ovqat kaloriyalari real vaqtli.",
      dash_plan: "Kaloriya reja",
      dash_water: "Suv me’yori",
      dash_steps: "Qadamlar",
      dash_burn: "Yoqilgan kaloriya",
      dash_calories_eaten: "Bugungi kaloriya",
      dash_log_calories: "Bugungi kaloriya (kcal)",
      dash_log_weight: "Vazn (kg)",
      dash_log_btn: "Saqlash",
      dash_reco_title: "Shaxsiy tavsiyalar",
      calc_title: "Aqlli hisob-kitob",
      calc_subtitle: "BMR, TDEE, vazn tashlash rejasi va suv normasi.",
      height_label: "Bo‘y (sm)",
      weight_label: "Vazn (kg)",
      age_label: "Yosh",
      activity_label: "Faollik",
      activity_sedentary: "Kam harakat",
      activity_light: "Yengil",
      activity_moderate: "O‘rtacha",
      activity_active: "Faol",
      activity_very: "Juda faol",
      bmr_label: "BMR (kcal)",
      tdee_label: "TDEE (kcal)",
      loss_label: "Vazn tashlash reja",
      water_label: "Suv (L/kun)",
      steps_title: "Real vaqtli pedometr",
      steps_subtitle: "Telefon harakati asosida qadamlar, masofa va kaloriya.",
      steps_start: "Boshlash",
      steps_stop: "To‘xtatish",
      steps_add: "Qo‘lda +100",
      steps_reset: "Nolga tushirish",
      steps_total: "Jami qadamlar",
      steps_distance: "Masofa",
      steps_calories: "Yoqilgan kcal",
      exercises_title: "Vazn tashlash mashqlari",
      exercises_subtitle: "30+ mashq, animatsiyali kartalar va taymer.",
      exercise_player_title: "Mashq pleyeri",
      exercise_start: "Start",
      exercise_pause: "Pauza",
      exercise_reset: "Reset",
      exercise_rep_plus: "Rep +",
      exercise_rep_minus: "Rep -",
      videos_title: "Workout videolar",
      videos_subtitle: "30+ YouTube treninglar — telefon uchun qulay.",
      videos_hint: "Videolar ko‘rinishda avtomatik yuklanadi.",
      food_title: "Ovqat kaloriyasi",
      food_subtitle: "Rasm yuklang, nomini yozing yoki kameradan oling.",
      food_photo_label: "Rasm",
      food_name_label: "Ovqat nomi",
      food_portion_label: "Porsiya (gramm)",
      food_find_btn: "Aniqlash",
      food_result_label: "Natija",
      food_burn_label: "Yoqish uchun",
      food_unknown: "Ovqat topilmadi. Iltimos, nomini aniqroq yozing.",
      progress_title: "Kunlik progress",
      progress_subtitle: "Kaloriya, qadam va vazn grafigi.",
      progress_calories: "Kaloriya",
      progress_steps: "Qadamlar",
      progress_weight: "Vazn",
      reminders_title: "Eslatmalar",
      reminders_subtitle: "Suv va mashq vaqtlarini belgilang.",
      reminder_type_label: "Turi",
      reminder_time_label: "Vaqt",
      reminder_msg_label: "Xabar",
      reminder_add_btn: "Qo‘shish",
      reminder_water: "Suv",
      reminder_workout: "Mashq",
      reminder_list_title: "Rejalangan eslatmalar",
      assistant_title: "AI Murabbiy",
      assistant_subtitle: "Savol bering, motivatsiya oling.",
      assistant_placeholder: "Savolingizni yozing...",
      assistant_send: "Yuborish",
      assistant_voice: "Ovoz",
      assistant_gender: "Jins",
      pwa_title: "Offline rejim",
      pwa_subtitle: "Ma’lumotlar qurilmada, internet bo‘lmasa ham ishlaydi.",
      pwa_note:
        "FormaUz PWA sifatida ishlaydi: asosiy resurslar keshlanadi, shaxsiy ma’lumotlar esa faqat qurilmada saqlanadi.",
      footer_text: "FormaUz — sog‘lom hayot uchun shaxsiy platforma.",
    },
    ru: {
      nav_home: "Главная",
      nav_dashboard: "Дашборд",
      nav_calc: "Расчеты",
      nav_steps: "Шаги",
      nav_exercises: "Упражнения",
      nav_videos: "Видео",
      nav_food: "Питание",
      nav_progress: "Прогресс",
      nav_reminders: "Напоминания",
      hero_title: "FormaUz — фитнес и калории в реальном времени",
      hero_subtitle:
        "Персональный план, педометр, упражнения, калории и AI‑помощник — все в телефоне.",
      hero_cta_primary: "Начать",
      hero_cta_secondary: "Демо",
      live_today: "Сегодня",
      live_week: "Неделя",
      live_weather: "Погода",
      live_status: "Статус",
      status_online: "Онлайн",
      status_offline: "Оффлайн",
      auth_title: "Вход и Регистрация",
      auth_subtitle: "Регистрация через Gmail и сохранение профиля.",
      login_tab: "Вход",
      register_tab: "Регистрация",
      name_label: "Имя",
      email_label: "Gmail",
      password_label: "Пароль",
      gender_label: "Пол",
      male_label: "Мужской",
      female_label: "Женский",
      register_btn: "Зарегистрироваться",
      login_btn: "Войти",
      otp_label: "Код подтверждения",
      verify_btn: "Подтвердить",
      logout_btn: "Выйти",
      remembered_note: "Данные сохраняются на устройстве.",
      auth_demo_note:
        "В демо-режиме код подтверждения показывается на экране. Для отправки Gmail нужен сервер.",
      dashboard_title: "Ежедневный дашборд",
      dashboard_subtitle: "План, шаги и калории в реальном времени.",
      dash_plan: "План калорий",
      dash_water: "Норма воды",
      dash_steps: "Шаги",
      dash_burn: "Сожжено",
      dash_calories_eaten: "Калории сегодня",
      dash_log_calories: "Калории сегодня (ккал)",
      dash_log_weight: "Вес (кг)",
      dash_log_btn: "Сохранить",
      dash_reco_title: "Персональные рекомендации",
      calc_title: "Умные расчеты",
      calc_subtitle: "BMR, TDEE, план снижения веса и вода.",
      height_label: "Рост (см)",
      weight_label: "Вес (кг)",
      age_label: "Возраст",
      activity_label: "Активность",
      activity_sedentary: "Минимальная",
      activity_light: "Легкая",
      activity_moderate: "Средняя",
      activity_active: "Активная",
      activity_very: "Очень активная",
      bmr_label: "BMR (ккал)",
      tdee_label: "TDEE (ккал)",
      loss_label: "План снижения",
      water_label: "Вода (л/день)",
      steps_title: "Педометр в реальном времени",
      steps_subtitle: "Шаги, дистанция и калории по движению телефона.",
      steps_start: "Старт",
      steps_stop: "Стоп",
      steps_add: "Вручную +100",
      steps_reset: "Сброс",
      steps_total: "Всего шагов",
      steps_distance: "Дистанция",
      steps_calories: "Сожженные ккал",
      exercises_title: "Упражнения для похудения",
      exercises_subtitle: "30+ упражнений, анимации и таймер.",
      exercise_player_title: "Плеер упражнения",
      exercise_start: "Старт",
      exercise_pause: "Пауза",
      exercise_reset: "Сброс",
      exercise_rep_plus: "Повтор +",
      exercise_rep_minus: "Повтор -",
      videos_title: "Тренировочные видео",
      videos_subtitle: "30+ YouTube тренировок — удобно на телефоне.",
      videos_hint: "Видео загружаются по мере прокрутки.",
      food_title: "Калории еды",
      food_subtitle: "Загрузите фото, введите название или используйте камеру.",
      food_photo_label: "Фото",
      food_name_label: "Название еды",
      food_portion_label: "Порция (грамм)",
      food_find_btn: "Определить",
      food_result_label: "Результат",
      food_burn_label: "Чтобы сжечь",
      food_unknown: "Еда не найдена. Попробуйте точнее.",
      progress_title: "Дневной прогресс",
      progress_subtitle: "Графики калорий, шагов и веса.",
      progress_calories: "Калории",
      progress_steps: "Шаги",
      progress_weight: "Вес",
      reminders_title: "Напоминания",
      reminders_subtitle: "Установите время воды и тренировок.",
      reminder_type_label: "Тип",
      reminder_time_label: "Время",
      reminder_msg_label: "Сообщение",
      reminder_add_btn: "Добавить",
      reminder_water: "Вода",
      reminder_workout: "Тренировка",
      reminder_list_title: "Запланированные напоминания",
      assistant_title: "AI Тренер",
      assistant_subtitle: "Задавайте вопросы и получайте мотивацию.",
      assistant_placeholder: "Введите вопрос...",
      assistant_send: "Отправить",
      assistant_voice: "Озвучка",
      assistant_gender: "Пол",
      pwa_title: "Оффлайн режим",
      pwa_subtitle: "Данные сохраняются на устройстве и доступны без интернета.",
      pwa_note:
        "FormaUz работает как PWA: основные ресурсы кешируются, а личные данные остаются на устройстве.",
      footer_text: "FormaUz — персональная платформа для здоровой жизни.",
    },
  };

  const messages = {
    uz: {
      gmailOnly: "Faqat Gmail ruxsat etiladi.",
      userExists: "Bu Gmail allaqachon ro‘yxatdan o‘tgan.",
      enterOtp: "Tasdiqlash kodini kiriting.",
      otpWrong: "Kod noto‘g‘ri.",
      profileVerified: "Profil tasdiqlandi.",
      profileNotFound: "Profil topilmadi.",
      profileNotVerified: "Profil tasdiqlanmagan.",
      wrongPassword: "Parol noto‘g‘ri.",
      welcome: "Xush kelibsiz!",
      loggedOut: "Chiqildi.",
      sensorMissing: "Bu qurilmada sensori mavjud emas.",
      sensorDenied: "Sensor ruxsati berilmadi.",
      sensorError: "Sensor ruxsati xatosi.",
      pedometerOn: "Pedometr ishlayapti.",
      pedometerOff: "Pedometr to‘xtadi.",
      saved: "Saqlandi.",
      foodGuess: "Rasm nomi asosida taxmin qilindi.",
      reminderAdded: "Eslatma qo‘shildi.",
      timerDone: "Taymer tugadi.",
      cupsShort: "stakan",
    },
    ru: {
      gmailOnly: "Разрешен только Gmail.",
      userExists: "Этот Gmail уже зарегистрирован.",
      enterOtp: "Введите код подтверждения.",
      otpWrong: "Неверный код.",
      profileVerified: "Профиль подтвержден.",
      profileNotFound: "Профиль не найден.",
      profileNotVerified: "Профиль не подтвержден.",
      wrongPassword: "Неверный пароль.",
      welcome: "Добро пожаловать!",
      loggedOut: "Вы вышли.",
      sensorMissing: "На устройстве нет сенсора.",
      sensorDenied: "Нет доступа к сенсору.",
      sensorError: "Ошибка доступа к сенсору.",
      pedometerOn: "Педометр включен.",
      pedometerOff: "Педометр остановлен.",
      saved: "Сохранено.",
      foodGuess: "Предположение по имени файла.",
      reminderAdded: "Напоминание добавлено.",
      timerDone: "Таймер завершен.",
      cupsShort: "стак.",
    },
  };

  function msg(key) {
    return messages[state.lang][key] || "";
  }

  const elements = {
    langUz: $("#langUz"),
    langRu: $("#langRu"),
    themeToggle: $("#themeToggle"),
    userGreeting: $("#userGreeting"),
    liveDate: $("#liveDate"),
    liveWeek: $("#liveWeek"),
    liveWeather: $("#liveWeather"),
    liveStatus: $("#liveStatus"),
    loginForm: $("#loginForm"),
    registerForm: $("#registerForm"),
    loginEmail: $("#loginEmail"),
    loginPassword: $("#loginPassword"),
    regName: $("#regName"),
    regEmail: $("#regEmail"),
    regPassword: $("#regPassword"),
    regGender: $("#regGender"),
    authMsg: $("#authMsg"),
    otpWrap: $("#otpWrap"),
    otpInput: $("#otpInput"),
    otpHint: $("#otpHint"),
    verifyOtp: $("#verifyOtp"),
    logoutBtn: $("#logoutBtn"),
    calcForm: $("#calcForm"),
    heightInput: $("#heightInput"),
    weightInput: $("#weightInput"),
    ageInput: $("#ageInput"),
    genderInput: $("#genderInput"),
    activityInput: $("#activityInput"),
    bmrResult: $("#bmrResult"),
    tdeeResult: $("#tdeeResult"),
    lossResult: $("#lossResult"),
    waterResult: $("#waterResult"),
    dashPlan: $("#dashPlan"),
    dashBmr: $("#dashBmr"),
    dashWater: $("#dashWater"),
    dashWaterHint: $("#dashWaterHint"),
    dashSteps: $("#dashSteps"),
    dashDistance: $("#dashDistance"),
    dashBurn: $("#dashBurn"),
    dashBurnHint: $("#dashBurnHint"),
    logCalories: $("#logCalories"),
    logWeight: $("#logWeight"),
    saveLog: $("#saveLog"),
    heroPlan: $("#heroPlan"),
    heroWater: $("#heroWater"),
    heroSteps: $("#heroSteps"),
    heroCalories: $("#heroCalories"),
    recoList: $("#recoList"),
    startPedometer: $("#startPedometer"),
    stopPedometer: $("#stopPedometer"),
    addSteps: $("#addSteps"),
    resetSteps: $("#resetSteps"),
    stepsTotal: $("#stepsTotal"),
    stepsDistance: $("#stepsDistance"),
    stepsCalories: $("#stepsCalories"),
    pedometerHint: $("#pedometerHint"),
    stepsCoach: $("#stepsCoach"),
    exerciseGrid: $("#exerciseGrid"),
    playerName: $("#playerName"),
    playerMeta: $("#playerMeta"),
    playerTimer: $("#playerTimer"),
    playerReps: $("#playerReps"),
    playerStart: $("#playerStart"),
    playerPause: $("#playerPause"),
    playerReset: $("#playerReset"),
    playerRepPlus: $("#playerRepPlus"),
    playerRepMinus: $("#playerRepMinus"),
    videoGrid: $("#videoGrid"),
    foodImage: $("#foodImage"),
    foodName: $("#foodName"),
    foodPortion: $("#foodPortion"),
    foodLookup: $("#foodLookup"),
    foodHint: $("#foodHint"),
    foodResult: $("#foodResult"),
    foodBurn: $("#foodBurn"),
    caloriesChart: $("#caloriesChart"),
    stepsChart: $("#stepsChart"),
    weightChart: $("#weightChart"),
    reminderForm: $("#reminderForm"),
    reminderType: $("#reminderType"),
    reminderTime: $("#reminderTime"),
    reminderMsg: $("#reminderMsg"),
    reminderList: $("#reminderList"),
    assistantDock: $("#assistantDock"),
    assistantToggle: $("#assistantToggle"),
    assistantPanel: $("#assistantPanel"),
    assistantMessages: $("#assistantMessages"),
    assistantForm: $("#assistantForm"),
    assistantInput: $("#assistantInput"),
    assistantGender: $("#assistantGender"),
    assistantVoice: $("#assistantVoice"),
    toast: $("#toast"),
  };

  const stepSettings = {
    caloriesPerStep: 0.04,
    stepLengthMeters: 1,
  };

  let pendingOtp = null;
  let pedometerOn = false;
  let lastMotion = { value: 0, time: 0 };
  let timerInterval = null;
  let timerRemaining = 30;
  let timerTotal = 30;
  let currentExercise = null;
  let assistantVoiceOn = false;
  const reminderTimers = new Map();

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.lang, state.lang);
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(state.users));
    localStorage.setItem(STORAGE_KEYS.current, state.currentUser);
    localStorage.setItem(STORAGE_KEYS.reminders, JSON.stringify(state.reminders));
    localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(state.progress));
    localStorage.setItem(STORAGE_KEYS.weather, JSON.stringify(state.weather));
  }

  function t(key) {
    return i18n[state.lang][key] || key;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && t(key)) {
        el.textContent = t(key);
      }
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && t(key)) {
        el.setAttribute("placeholder", t(key));
      }
    });
    elements.langUz.classList.toggle("active", state.lang === "uz");
    elements.langRu.classList.toggle("active", state.lang === "ru");
    setTheme(state.theme);
    updateGreeting();
    renderExercises();
    renderVideos();
    renderRecommendations();
    renderReminders();
  }

  function setTheme(mode) {
    state.theme = mode;
    document.body.dataset.theme = mode;
    const label =
      mode === "dark"
        ? state.lang === "ru"
          ? "Темная"
          : "Tungi"
        : state.lang === "ru"
          ? "Светлая"
          : "Yorug";
    elements.themeToggle.querySelector(".label").textContent = label;
    saveState();
  }

  function localDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function getProgressEntry(dateKey) {
    let entry = state.progress.find((item) => item.date === dateKey);
    if (!entry) {
      entry = { date: dateKey, steps: 0, caloriesEaten: 0, weight: null };
      state.progress.push(entry);
      trimProgress();
    }
    return entry;
  }

  function trimProgress() {
    if (state.progress.length > 60) {
      state.progress = state.progress.slice(-60);
    }
  }

  function updateGreeting() {
    if (state.currentUser && state.users[state.currentUser]) {
      const greet = state.lang === "ru" ? "Привет" : "Salom";
      elements.userGreeting.textContent = `${greet}, ${state.users[state.currentUser].name}`;
    } else {
      elements.userGreeting.textContent = state.lang === "ru" ? "Гость" : "Mehmon";
    }
  }

  function updateLiveData() {
    const now = new Date();
    const locale = state.lang === "ru" ? "ru-RU" : "uz-UZ";
    const datePart = new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "2-digit",
      month: "long",
    }).format(now);
    const timePart = new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
    }).format(now);
    elements.liveDate.textContent = `${datePart} · ${timePart}`;
    elements.liveWeek.textContent = `#${getWeekNumber(now)}`;
    elements.liveStatus.textContent = navigator.onLine ? t("status_online") : t("status_offline");
  }

  function getWeekNumber(date) {
    const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNumber = target.getUTCDay() || 7;
    target.setUTCDate(target.getUTCDate() + 4 - dayNumber);
    const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
    return Math.ceil(((target - yearStart) / 86400000 + 1) / 7);
  }

  async function updateWeather() {
    if (state.weather && Date.now() - state.weather.updated < 30 * 60 * 1000) {
      elements.liveWeather.textContent = `${Math.round(state.weather.temp)}°C`;
    }
    if (!navigator.onLine || !navigator.geolocation) {
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`
          );
          const data = await res.json();
          const temp = data?.current?.temperature_2m;
          if (typeof temp === "number") {
            state.weather = { temp, updated: Date.now() };
            elements.liveWeather.textContent = `${Math.round(temp)}°C`;
            saveState();
          }
        } catch (err) {
          // ignore
        }
      },
      () => {
        // permission denied
      }
    );
  }

  function showMessage(msg, type = "info") {
    elements.authMsg.textContent = msg;
    elements.authMsg.style.color = type === "error" ? "#ff4d4d" : "#0bb2a8";
  }

  function validateGmail(email) {
    return email.endsWith("@gmail.com");
  }

  function setAuthTab(tab) {
    $$(".tab").forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === tab));
    elements.loginForm.classList.toggle("hidden", tab !== "login");
    elements.registerForm.classList.toggle("hidden", tab !== "register");
  }

  function registerUser(event) {
    event.preventDefault();
    const name = elements.regName.value.trim();
    const email = elements.regEmail.value.trim().toLowerCase();
    const password = elements.regPassword.value.trim();
    const gender = elements.regGender.value;
    if (!validateGmail(email)) {
      showMessage(msg("gmailOnly"), "error");
      return;
    }
    if (state.users[email]) {
      showMessage(msg("userExists"), "error");
      setAuthTab("login");
      return;
    }
    state.users[email] = { name, email, password, gender, verified: false, profile: {} };
    pendingOtp = String(Math.floor(100000 + Math.random() * 900000));
    elements.otpWrap.classList.remove("hidden");
    elements.otpHint.textContent = `Demo kod: ${pendingOtp}`;
    showMessage(msg("enterOtp"));
    saveState();
  }

  function verifyOtp() {
    const code = elements.otpInput.value.trim();
    if (!pendingOtp || code !== pendingOtp) {
      showMessage(msg("otpWrong"), "error");
      return;
    }
    const email = elements.regEmail.value.trim().toLowerCase();
    if (state.users[email]) {
      state.users[email].verified = true;
      state.currentUser = email;
      pendingOtp = null;
      elements.otpWrap.classList.add("hidden");
      showMessage(msg("profileVerified"));
      saveState();
      updateGreeting();
      loadUserProfile();
    }
  }

  function loginUser(event) {
    event.preventDefault();
    const email = elements.loginEmail.value.trim().toLowerCase();
    const password = elements.loginPassword.value.trim();
    const user = state.users[email];
    if (!user) {
      showMessage(msg("profileNotFound"), "error");
      return;
    }
    if (!user.verified) {
      showMessage(msg("profileNotVerified"), "error");
      return;
    }
    if (user.password !== password) {
      showMessage(msg("wrongPassword"), "error");
      return;
    }
    state.currentUser = email;
    saveState();
    showMessage(msg("welcome"));
    updateGreeting();
    loadUserProfile();
  }

  function logoutUser() {
    state.currentUser = "";
    saveState();
    updateGreeting();
    showMessage(msg("loggedOut"));
  }

  function loadUserProfile() {
    if (!state.currentUser) return;
    const user = state.users[state.currentUser];
    if (!user) return;
    const profile = user.profile || {};
    if (profile.height) elements.heightInput.value = profile.height;
    if (profile.weight) elements.weightInput.value = profile.weight;
    if (profile.age) elements.ageInput.value = profile.age;
    if (profile.gender) elements.genderInput.value = profile.gender;
    if (profile.activity) elements.activityInput.value = profile.activity;
    calculateMetrics();
  }

  function calculateMetrics() {
    const height = parseFloat(elements.heightInput.value);
    const weight = parseFloat(elements.weightInput.value);
    const age = parseFloat(elements.ageInput.value);
    const gender = elements.genderInput.value;
    const activity = parseFloat(elements.activityInput.value || "1.2");
    if (!height || !weight || !age) {
      state.metrics = null;
      renderMetrics();
      return;
    }
    const base = 10 * weight + 6.25 * height - 5 * age;
    const bmr = gender === "male" ? base + 5 : base - 161;
    const tdee = bmr * activity;
    const lossPlan = tdee * 0.8;
    const water = (weight * 35) / 1000;
    state.metrics = { bmr, tdee, lossPlan, water };
    if (state.currentUser && state.users[state.currentUser]) {
      state.users[state.currentUser].profile = {
        height,
        weight,
        age,
        gender,
        activity,
      };
    }
    saveState();
    renderMetrics();
  }

  function renderMetrics() {
    if (!state.metrics) {
      [elements.bmrResult, elements.tdeeResult, elements.lossResult, elements.waterResult].forEach(
        (el) => (el.textContent = "—")
      );
      [elements.dashPlan, elements.dashBmr, elements.dashWater].forEach(
        (el) => (el.textContent = "—")
      );
      [elements.heroPlan, elements.heroWater].forEach((el) => (el.textContent = "—"));
      renderRecommendations();
      return;
    }
    elements.bmrResult.textContent = `${Math.round(state.metrics.bmr)} kcal`;
    elements.tdeeResult.textContent = `${Math.round(state.metrics.tdee)} kcal`;
    elements.lossResult.textContent = `${Math.round(state.metrics.lossPlan)} kcal`;
    elements.waterResult.textContent = `${state.metrics.water.toFixed(1)} L`;
    elements.dashPlan.textContent = `${Math.round(state.metrics.lossPlan)} kcal`;
    elements.dashBmr.textContent = `BMR: ${Math.round(state.metrics.bmr)} kcal`;
    elements.dashWater.textContent = `${state.metrics.water.toFixed(1)} L`;
    elements.dashWaterHint.textContent = `${Math.round(state.metrics.water * 4)} ${msg("cupsShort")}`;
    elements.heroPlan.textContent = `${Math.round(state.metrics.lossPlan)} kcal`;
    elements.heroWater.textContent = `${state.metrics.water.toFixed(1)} L`;
    renderRecommendations();
  }

  function updateStepStats() {
    const entry = getProgressEntry(localDateKey());
    state.stepCount = entry.steps;
    const distance = state.stepCount * stepSettings.stepLengthMeters;
    const calories = state.stepCount * stepSettings.caloriesPerStep;
    elements.stepsTotal.textContent = state.stepCount.toLocaleString();
    elements.stepsDistance.textContent =
      distance > 999 ? `${(distance / 1000).toFixed(2)} km` : `${distance} m`;
    elements.stepsCalories.textContent = Math.round(calories).toString();
    elements.dashSteps.textContent = state.stepCount.toLocaleString();
    elements.dashDistance.textContent =
      distance > 999 ? `${(distance / 1000).toFixed(2)} km` : `${distance} m`;
    elements.dashBurn.textContent = `${Math.round(calories)} kcal`;
    elements.dashBurnHint.textContent = `${Math.round(distance)} m`;
    elements.heroSteps.textContent = state.stepCount.toLocaleString();
    renderRecommendations();
    updateCharts();
    saveState();
  }

  function addSteps(count) {
    const entry = getProgressEntry(localDateKey());
    entry.steps += count;
    updateStepStats();
  }

  function resetSteps() {
    const entry = getProgressEntry(localDateKey());
    entry.steps = 0;
    updateStepStats();
  }

  async function startPedometer() {
    if (pedometerOn) return;
    if (typeof DeviceMotionEvent === "undefined") {
      elements.pedometerHint.textContent = msg("sensorMissing");
      return;
    }
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      try {
        const permission = await DeviceMotionEvent.requestPermission();
        if (permission !== "granted") {
          elements.pedometerHint.textContent = msg("sensorDenied");
          return;
        }
      } catch (err) {
        elements.pedometerHint.textContent = msg("sensorError");
        return;
      }
    }
    window.addEventListener("devicemotion", handleMotion);
    pedometerOn = true;
    elements.pedometerHint.textContent = msg("pedometerOn");
  }

  function stopPedometer() {
    if (!pedometerOn) return;
    window.removeEventListener("devicemotion", handleMotion);
    pedometerOn = false;
    elements.pedometerHint.textContent = msg("pedometerOff");
  }

  function handleMotion(event) {
    const acc = event.accelerationIncludingGravity;
    if (!acc) return;
    const magnitude = Math.sqrt(
      Math.pow(acc.x || 0, 2) + Math.pow(acc.y || 0, 2) + Math.pow(acc.z || 0, 2)
    );
    const delta = Math.abs(magnitude - lastMotion.value);
    const now = Date.now();
    if (delta > 3.5 && magnitude > 10 && now - lastMotion.time > 350) {
      addSteps(1);
      lastMotion.time = now;
    }
    lastMotion.value = magnitude;
  }

  function saveLog() {
    const entry = getProgressEntry(localDateKey());
    const calories = parseFloat(elements.logCalories.value);
    const weight = parseFloat(elements.logWeight.value);
    if (!Number.isNaN(calories)) entry.caloriesEaten = calories;
    if (!Number.isNaN(weight)) entry.weight = weight;
    showToast(msg("saved"));
    updateCharts();
    renderRecommendations();
    updateDashboardCalories();
    saveState();
  }

  function updateDashboardCalories() {
    const entry = getProgressEntry(localDateKey());
    elements.heroCalories.textContent = `${Math.round(entry.caloriesEaten || 0)} kcal`;
  }

  function renderRecommendations() {
    const entry = getProgressEntry(localDateKey());
    const recos = [];
    if (!state.metrics) {
      recos.push(state.lang === "ru" ? "Пожалуйста, заполните профиль." : "Iltimos, profilni to‘ldiring.");
    } else {
      if (entry.caloriesEaten > state.metrics.lossPlan) {
        recos.push(
          state.lang === "ru"
            ? "Сегодня калорий больше плана. Добавьте 20–30 минут интервальной тренировки."
            : "Bugun kaloriya rejasidan oshdi. 20–30 daqiqa HIIT qo‘shing."
        );
      } else {
        recos.push(
          state.lang === "ru"
            ? "Вы в пределах плана. Поддерживайте легкую активность."
            : "Reja ichida. Yengil faoliyatni davom ettiring."
        );
      }
      if (entry.steps < 6000) {
        recos.push(
          state.lang === "ru"
            ? "Добавьте 2–3 тыс. шагов для лучшего жиросжигания."
            : "Yana 2–3 ming qadam qo‘shing."
        );
      } else {
        recos.push(
          state.lang === "ru"
            ? "Отлично! Шаги сегодня на уровне."
            : "Ajoyib! Bugungi qadamlar yaxshi."
        );
      }
      recos.push(
        state.lang === "ru"
          ? `Вода: ${state.metrics.water.toFixed(1)} л/день.`
          : `Suv: kuniga ${state.metrics.water.toFixed(1)} L.`
      );
    }
    elements.recoList.innerHTML = recos.map((item) => `<li>${item}</li>`).join("");
    elements.stepsCoach.textContent = recos[0] || "—";
  }

  const exerciseImages = [
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1526401485004-2aa7d0e1f251?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?auto=format&fit=crop&w=800&q=80",
  ];

  const exercises = [
    { uz: "Jumping Jacks", ru: "Джампинг джек", focus: "Cardio", reps: "3x30", time: 30 },
    { uz: "Mountain Climbers", ru: "Альпинист", focus: "Core", reps: "3x20", time: 30 },
    { uz: "High Knees", ru: "Бег с высокими коленями", focus: "Cardio", reps: "3x40", time: 40 },
    { uz: "Burpees", ru: "Берпи", focus: "Full body", reps: "3x12", time: 30 },
    { uz: "Plank", ru: "Планка", focus: "Core", reps: "3x1 min", time: 60 },
    { uz: "Squats", ru: "Приседания", focus: "Legs", reps: "3x15", time: 40 },
    { uz: "Lunges", ru: "Выпады", focus: "Legs", reps: "3x12", time: 45 },
    { uz: "Push-ups", ru: "Отжимания", focus: "Upper", reps: "3x10", time: 40 },
    { uz: "Russian Twist", ru: "Русские скручивания", focus: "Core", reps: "3x20", time: 40 },
    { uz: "Bicycle Crunch", ru: "Велосипед", focus: "Core", reps: "3x20", time: 40 },
    { uz: "Side Plank", ru: "Боковая планка", focus: "Core", reps: "2x30s", time: 30 },
    { uz: "Glute Bridge", ru: "Ягодичный мост", focus: "Glutes", reps: "3x15", time: 40 },
    { uz: "Step-ups", ru: "Шаги на платформу", focus: "Legs", reps: "3x12", time: 40 },
    { uz: "Skaters", ru: "Конькобежец", focus: "Cardio", reps: "3x30", time: 35 },
    { uz: "Side Lunges", ru: "Боковые выпады", focus: "Legs", reps: "3x12", time: 40 },
    { uz: "Leg Raises", ru: "Подъемы ног", focus: "Core", reps: "3x12", time: 40 },
    { uz: "Wall Sit", ru: "Стенка", focus: "Legs", reps: "3x45s", time: 45 },
    { uz: "Butt Kicks", ru: "Бег с захлестом", focus: "Cardio", reps: "3x40", time: 40 },
    { uz: "Jump Squats", ru: "Прыжковые приседания", focus: "Legs", reps: "3x12", time: 35 },
    { uz: "Plank Jacks", ru: "Планка с прыжками", focus: "Core", reps: "3x20", time: 35 },
    { uz: "Superman", ru: "Супермен", focus: "Back", reps: "3x12", time: 35 },
    { uz: "Dead Bug", ru: "Жук", focus: "Core", reps: "3x12", time: 35 },
    { uz: "Knee Push-ups", ru: "Отжимания с колен", focus: "Upper", reps: "3x12", time: 35 },
    { uz: "Bear Crawl", ru: "Медвежья ходьба", focus: "Full body", reps: "3x20", time: 35 },
    { uz: "Plank Shoulder Tap", ru: "Касания плеч", focus: "Core", reps: "3x20", time: 35 },
    { uz: "Sprint in Place", ru: "Спринт на месте", focus: "Cardio", reps: "3x40", time: 40 },
    { uz: "Toe Touches", ru: "Касание носков", focus: "Abs", reps: "3x15", time: 35 },
    { uz: "Arm Circles", ru: "Круги руками", focus: "Upper", reps: "3x30", time: 30 },
    { uz: "Calf Raises", ru: "Подъемы на икры", focus: "Legs", reps: "3x20", time: 30 },
    { uz: "Side Crunch", ru: "Боковые скручивания", focus: "Abs", reps: "3x15", time: 35 },
    { uz: "Plank Reach", ru: "Планка с вытяжением", focus: "Core", reps: "3x12", time: 35 },
  ];

  function renderExercises() {
    elements.exerciseGrid.innerHTML = "";
    exercises.forEach((exercise, index) => {
      const card = document.createElement("div");
      card.className = "exercise-card reveal";
      const name = state.lang === "ru" ? exercise.ru : exercise.uz;
      card.innerHTML = `
        <img src="${exerciseImages[index % exerciseImages.length]}" alt="${name}" loading="lazy" />
        <div class="ex-body">
          <h4>${name}</h4>
          <p class="muted">${exercise.focus} · ${exercise.reps}</p>
        </div>
        <div class="ex-body">
          <button class="btn primary" type="button">${state.lang === "ru" ? "Старт" : "Start"}</button>
        </div>
      `;
      const btn = card.querySelector("button");
      btn.addEventListener("click", () => selectExercise(exercise));
      elements.exerciseGrid.appendChild(card);
    });
    observeReveals();
  }

  function selectExercise(exercise) {
    currentExercise = exercise;
    const name = state.lang === "ru" ? exercise.ru : exercise.uz;
    elements.playerName.textContent = name;
    elements.playerMeta.textContent = `${exercise.focus} · ${exercise.reps}`;
    timerTotal = exercise.time;
    timerRemaining = exercise.time;
    elements.playerTimer.textContent = formatTime(timerRemaining);
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = String(seconds % 60).padStart(2, "0");
    return `${String(mins).padStart(2, "0")}:${secs}`;
  }

  function startTimer() {
    if (!currentExercise) return;
    if (timerInterval) return;
    timerInterval = setInterval(() => {
      timerRemaining -= 1;
      if (timerRemaining <= 0) {
        timerRemaining = 0;
        stopTimer();
        showToast(msg("timerDone"));
      }
      elements.playerTimer.textContent = formatTime(timerRemaining);
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  function resetTimer() {
    stopTimer();
    timerRemaining = timerTotal;
    elements.playerTimer.textContent = formatTime(timerRemaining);
  }

  const videoTopics = [
    { uz: "10 daqiqa HIIT", ru: "10 минут HIIT", q: "10 minute hiit workout" },
    { uz: "Cardio kuyish", ru: "Кардио жиросжигание", q: "fat burning cardio workout" },
    { uz: "Yengil yoga", ru: "Легкая йога", q: "gentle yoga flow" },
    { uz: "Press uchun", ru: "Пресс", q: "abs workout" },
    { uz: "Butun tana", ru: "Все тело", q: "full body workout" },
    { uz: "Oyoq mashqi", ru: "Тренировка ног", q: "leg workout home" },
    { uz: "HIIT 20", ru: "HIIT 20", q: "20 minute hiit workout" },
    { uz: "Stretching", ru: "Растяжка", q: "stretching routine" },
    { uz: "Core stabil", ru: "Стабилизация кора", q: "core stability workout" },
    { uz: "Yuqori tana", ru: "Верх тела", q: "upper body workout" },
    { uz: "Pilates", ru: "Пилатес", q: "pilates workout" },
    { uz: "Tabata", ru: "Табата", q: "tabata workout" },
    { uz: "Dance cardio", ru: "Танцевальное кардио", q: "dance cardio workout" },
    { uz: "No equipment", ru: "Без оборудования", q: "no equipment workout" },
    { uz: "Bodyweight", ru: "С весом тела", q: "bodyweight workout" },
    { uz: "Morning boost", ru: "Утренний тонус", q: "morning workout routine" },
    { uz: "Evening stretch", ru: "Вечерняя растяжка", q: "evening stretch workout" },
    { uz: "Glutes", ru: "Ягодицы", q: "glute workout" },
    { uz: "Lower abs", ru: "Нижний пресс", q: "lower abs workout" },
    { uz: "Low impact", ru: "Без прыжков", q: "low impact workout" },
    { uz: "Mobility", ru: "Мобилити", q: "mobility routine" },
    { uz: "Power walk", ru: "Быстрая ходьба", q: "power walking workout" },
    { uz: "Kickboxing", ru: "Кикбоксинг", q: "kickboxing workout" },
    { uz: "Core + cardio", ru: "Кор + кардио", q: "core cardio workout" },
    { uz: "Posture", ru: "Осанка", q: "posture workout" },
    { uz: "Neck stretch", ru: "Шея и плечи", q: "neck shoulder stretch" },
    { uz: "Tabata core", ru: "Табата кор", q: "tabata core workout" },
    { uz: "Leg burn", ru: "Сжигание ног", q: "leg burn workout" },
    { uz: "Glute band", ru: "Ягодицы с лентой", q: "glute band workout" },
    { uz: "Boxing cardio", ru: "Бокс кардио", q: "boxing cardio workout" },
  ];

  function renderVideos() {
    elements.videoGrid.innerHTML = "";
    if (videoObserver) {
      videoObserver.disconnect();
    }
    videoObserver = null;
    videoTopics.forEach((topic) => {
      const card = document.createElement("div");
      card.className = "video-card reveal";
      const title = state.lang === "ru" ? topic.ru : topic.uz;
      card.innerHTML = `
        <div class="video-frame" data-src="https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
          topic.q
        )}"></div>
        <h4>${title}</h4>
      `;
      elements.videoGrid.appendChild(card);
    });
    observeReveals();
    initVideoObserver();
  }

  let videoObserver = null;
  function initVideoObserver() {
    if (videoObserver) return;
    videoObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const frame = entry.target;
            const src = frame.getAttribute("data-src");
            if (src) {
              const iframe = document.createElement("iframe");
              iframe.src = src;
              iframe.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
              iframe.allowFullscreen = true;
              frame.appendChild(iframe);
              frame.removeAttribute("data-src");
              observer.unobserve(frame);
            }
          }
        });
      },
      { rootMargin: "100px" }
    );
    $$(".video-frame").forEach((frame) => videoObserver.observe(frame));
  }

  const foodDB = [
    { uz: "Olma", ru: "Яблоко", kcal: 52, aliases: ["apple", "olma", "ябл"] },
    { uz: "Banan", ru: "Банан", kcal: 89, aliases: ["banana", "banan", "банан"] },
    { uz: "Tovuq", ru: "Курица", kcal: 165, aliases: ["chicken", "tovuq", "куриц"] },
    { uz: "Guruch", ru: "Рис", kcal: 130, aliases: ["rice", "guruch", "рис"] },
    { uz: "Non", ru: "Хлеб", kcal: 265, aliases: ["bread", "non", "хлеб"] },
    { uz: "Yogurt", ru: "Йогурт", kcal: 59, aliases: ["yogurt", "йогурт"] },
    { uz: "Salat", ru: "Салат", kcal: 20, aliases: ["salad", "salat", "салат"] },
    { uz: "Plov", ru: "Плов", kcal: 220, aliases: ["plov", "плов"] },
    { uz: "Somsa", ru: "Самса", kcal: 260, aliases: ["somsa", "самса"] },
    { uz: "Lagman", ru: "Лагман", kcal: 180, aliases: ["lagman", "лагман"] },
    { uz: "Manti", ru: "Манты", kcal: 230, aliases: ["manti", "манты"] },
    { uz: "Shashlik", ru: "Шашлык", kcal: 280, aliases: ["shashlik", "шашлык"] },
    { uz: "Tuxum", ru: "Яйцо", kcal: 155, aliases: ["egg", "tuxum", "яйц"] },
    { uz: "Sut", ru: "Молоко", kcal: 60, aliases: ["milk", "sut", "молок"] },
    { uz: "Pishloq", ru: "Сыр", kcal: 402, aliases: ["cheese", "pishloq", "сыр"] },
    { uz: "Kartoshka", ru: "Картофель", kcal: 77, aliases: ["potato", "kartoshka", "картоф"] },
    { uz: "Baliq", ru: "Рыба", kcal: 200, aliases: ["fish", "baliq", "рыб"] },
    { uz: "Suyuq osh", ru: "Суп", kcal: 60, aliases: ["soup", "osh", "суп"] },
    { uz: "Grechka", ru: "Гречка", kcal: 110, aliases: ["buckwheat", "grechka", "греч"] },
    { uz: "Makaron", ru: "Макароны", kcal: 150, aliases: ["pasta", "makaron", "макарон"] },
  ];

  function findFood(query) {
    const q = query.toLowerCase();
    return foodDB.find((item) => item.aliases.some((alias) => q.includes(alias)));
  }

  function handleFoodLookup() {
    const nameInput = elements.foodName.value.trim();
    const portion = parseFloat(elements.foodPortion.value) || 100;
    if (!nameInput) {
      elements.foodHint.textContent = t("food_unknown");
      return;
    }
    const match = findFood(nameInput);
    if (!match) {
      elements.foodHint.textContent = t("food_unknown");
      elements.foodResult.textContent = "—";
      elements.foodBurn.textContent = "—";
      return;
    }
    const calories = (match.kcal * portion) / 100;
    const stepsNeeded = Math.round(calories / stepSettings.caloriesPerStep);
    const minutesNeeded = Math.round(calories / 8);
    const name = state.lang === "ru" ? match.ru : match.uz;
    elements.foodResult.textContent = `${name}: ${Math.round(calories)} kcal`;
    const stepsLabel = state.lang === "ru" ? "шагов" : "qadam";
    const minutesLabel = state.lang === "ru" ? "мин кардио" : "daq kardio";
    elements.foodBurn.textContent = `${stepsNeeded.toLocaleString()} ${stepsLabel} · ${minutesNeeded} ${minutesLabel}`;
    elements.foodHint.textContent = "";
  }

  function handleFoodImage() {
    const file = elements.foodImage.files?.[0];
    if (!file) return;
    const nameGuess = file.name.replace(/\\.[^/.]+$/, "");
    elements.foodName.value = nameGuess;
    elements.foodHint.textContent = msg("foodGuess");
  }

  function updateCharts() {
    const labels = getLastDays(7);
    const calories = labels.map((date) => getProgressEntry(date).caloriesEaten || 0);
    const steps = labels.map((date) => getProgressEntry(date).steps || 0);
    const weight = labels.map((date) => getProgressEntry(date).weight || 0);
    drawBarChart(elements.caloriesChart, calories, "#0bb2a8");
    drawBarChart(elements.stepsChart, steps, "#ff7a59");
    drawLineChart(elements.weightChart, weight, "#3b82f6");
  }

  function getLastDays(count) {
    const days = [];
    for (let i = count - 1; i >= 0; i -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(localDateKey(date));
    }
    return days;
  }

  function setupCanvas(canvas) {
    const ctx = canvas.getContext("2d");
    const scale = window.devicePixelRatio || 1;
    const width = canvas.clientWidth * scale;
    const height = canvas.clientHeight * scale;
    canvas.width = width;
    canvas.height = height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(scale, scale);
    return { ctx, width: canvas.clientWidth, height: canvas.clientHeight };
  }

  function drawBarChart(canvas, values, color) {
    if (!canvas) return;
    const { ctx, width, height } = setupCanvas(canvas);
    ctx.clearRect(0, 0, width, height);
    const max = Math.max(...values, 10);
    const barWidth = width / values.length - 8;
    values.forEach((value, index) => {
      const barHeight = (value / max) * (height - 20);
      ctx.fillStyle = color;
      ctx.fillRect(index * (barWidth + 8) + 4, height - barHeight - 10, barWidth, barHeight);
    });
  }

  function drawLineChart(canvas, values, color) {
    if (!canvas) return;
    const { ctx, width, height } = setupCanvas(canvas);
    ctx.clearRect(0, 0, width, height);
    const max = Math.max(...values, 10);
    ctx.beginPath();
    values.forEach((value, index) => {
      const x = (index / (values.length - 1 || 1)) * (width - 10) + 5;
      const y = height - (value / max) * (height - 20) - 10;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  function showToast(text) {
    elements.toast.textContent = text;
    elements.toast.classList.add("show");
    setTimeout(() => elements.toast.classList.remove("show"), 2500);
  }

  function scheduleReminder(reminder) {
    const now = new Date();
    const [hours, minutes] = reminder.time.split(":").map((val) => parseInt(val, 10));
    const target = new Date();
    target.setHours(hours, minutes, 0, 0);
    if (target <= now) {
      target.setDate(target.getDate() + 1);
    }
    const delay = target.getTime() - now.getTime();
    const id = setTimeout(() => {
      const title =
        reminder.type === "water"
          ? state.lang === "ru"
            ? "Время пить воду"
            : "Suv vaqti"
          : state.lang === "ru"
            ? "Время тренировки"
            : "Mashq vaqti";
      showNotification(title, reminder.message || title);
      scheduleReminder(reminder);
    }, delay);
    reminderTimers.set(reminder.id, id);
  }

  function renderReminders() {
    elements.reminderList.innerHTML = "";
    state.reminders.forEach((reminder) => {
      const item = document.createElement("li");
      item.className = "reminder-item";
      const typeLabel = reminder.type === "water" ? t("reminder_water") : t("reminder_workout");
      item.innerHTML = `
        <div>
          <strong>${reminder.time}</strong> · ${typeLabel}
          <div class="muted">${reminder.message || ""}</div>
        </div>
        <button class="btn ghost" type="button" data-id="${reminder.id}">X</button>
      `;
      const btn = item.querySelector("button");
      btn.addEventListener("click", () => removeReminder(reminder.id));
      elements.reminderList.appendChild(item);
    });
  }

  function addReminder(event) {
    event.preventDefault();
    const reminderId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const reminder = {
      id: reminderId,
      type: elements.reminderType.value,
      time: elements.reminderTime.value,
      message: elements.reminderMsg.value.trim(),
    };
    state.reminders.push(reminder);
    scheduleReminder(reminder);
    renderReminders();
    saveState();
    showToast(msg("reminderAdded"));
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }

  function removeReminder(id) {
    state.reminders = state.reminders.filter((item) => item.id !== id);
    if (reminderTimers.has(id)) {
      clearTimeout(reminderTimers.get(id));
      reminderTimers.delete(id);
    }
    renderReminders();
    saveState();
  }

  function showNotification(title, body) {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body });
    } else {
      showToast(`${title}: ${body}`);
    }
  }

  function initReminders() {
    state.reminders.forEach((reminder) => scheduleReminder(reminder));
    renderReminders();
  }

  const assistantReplies = {
    uz: [
      { keys: ["salom", "assalomu"], text: "Assalomu alaykum! Qanday yordam bera olaman?" },
      {
        keys: ["kalori", "tdee", "bmr"],
        text: "Kaloriya rejangiz uchun bo‘y, vazn, yosh va faollik darajasini kiriting.",
      },
      {
        keys: ["suv", "ichish"],
        text: "Kundalik suv me’yori vaznningizga qarab taxminan 30–35 ml/kg.",
      },
      {
        keys: ["mashq", "trenirovka"],
        text: "Bugun 20–30 daqiqa HIIT yoki 6000+ qadam tavsiya qilaman.",
      },
      {
        keys: ["ovqat", "dieta", "parhez"],
        text: "Oqsil, sabzavot va to‘liq donlarni ko‘paytiring. Shakarni kamaytiring.",
      },
      {
        keys: ["motiv", "ruh"],
        text: "Har kichik qadam muhim. Bugun faqat 10 daqiqa mashq ham katta yutuq.",
      },
    ],
    ru: [
      { keys: ["привет", "здрав"], text: "Здравствуйте! Чем могу помочь?" },
      {
        keys: ["калор", "tdee", "bmr"],
        text: "Для плана калорий укажите рост, вес, возраст и активность.",
      },
      {
        keys: ["вода", "пить"],
        text: "Норма воды примерно 30–35 мл на 1 кг веса.",
      },
      {
        keys: ["трен", "упраж"],
        text: "Сегодня рекомендую 20–30 минут HIIT или 6000+ шагов.",
      },
      {
        keys: ["еда", "диета"],
        text: "Добавьте больше белка, овощей и цельных злаков, меньше сахара.",
      },
      {
        keys: ["мотива", "сил"],
        text: "Каждый шаг важен. Даже 10 минут тренировки — уже прогресс.",
      },
    ],
  };

  function getAssistantReply(input) {
    const text = input.toLowerCase();
    const replies = assistantReplies[state.lang];
    for (const reply of replies) {
      if (reply.keys.some((key) => text.includes(key))) {
        return reply.text;
      }
    }
    return state.lang === "ru"
      ? "Я рядом. Спросите про калории, шаги или план тренировок."
      : "Yordam beraman. Kaloriya, qadam yoki mashq rejasi haqida so‘rang.";
  }

  function addAssistantMessage(text, sender = "bot") {
    const message = document.createElement("div");
    message.className = `message ${sender === "user" ? "user" : ""}`;
    message.textContent = text;
    elements.assistantMessages.appendChild(message);
    elements.assistantMessages.scrollTop = elements.assistantMessages.scrollHeight;
    if (assistantVoiceOn && sender !== "user") {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = state.lang === "ru" ? "ru-RU" : "uz-UZ";
      speechSynthesis.speak(utterance);
    }
  }

  function handleAssistantSubmit(event) {
    event.preventDefault();
    const input = elements.assistantInput.value.trim();
    if (!input) return;
    addAssistantMessage(input, "user");
    elements.assistantInput.value = "";
    const reply = getAssistantReply(input);
    setTimeout(() => addAssistantMessage(reply, "bot"), 300);
  }

  function toggleAssistant() {
    elements.assistantPanel.classList.toggle("open");
  }

  function toggleAssistantGender() {
    elements.assistantDock.classList.toggle("male");
    elements.assistantDock.classList.toggle("female");
  }

  function toggleAssistantVoice() {
    assistantVoiceOn = !assistantVoiceOn;
    elements.assistantVoice.classList.toggle("active", assistantVoiceOn);
  }

  function observeReveals() {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    $$(".reveal").forEach((el) => observer.observe(el));
  }

  function bindEvents() {
    elements.langUz.addEventListener("click", () => {
      state.lang = "uz";
      saveState();
      applyI18n();
      updateLiveData();
    });
    elements.langRu.addEventListener("click", () => {
      state.lang = "ru";
      saveState();
      applyI18n();
      updateLiveData();
    });
    elements.themeToggle.addEventListener("click", () => {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });
    $$(".tab").forEach((tab) =>
      tab.addEventListener("click", () => {
        setAuthTab(tab.dataset.tab);
      })
    );
    elements.registerForm.addEventListener("submit", registerUser);
    elements.verifyOtp.addEventListener("click", verifyOtp);
    elements.loginForm.addEventListener("submit", loginUser);
    elements.logoutBtn.addEventListener("click", logoutUser);
    elements.calcForm.addEventListener("input", calculateMetrics);
    elements.saveLog.addEventListener("click", saveLog);
    elements.startPedometer.addEventListener("click", startPedometer);
    elements.stopPedometer.addEventListener("click", stopPedometer);
    elements.addSteps.addEventListener("click", () => addSteps(100));
    elements.resetSteps.addEventListener("click", resetSteps);
    elements.playerStart.addEventListener("click", startTimer);
    elements.playerPause.addEventListener("click", stopTimer);
    elements.playerReset.addEventListener("click", resetTimer);
    elements.playerRepPlus.addEventListener("click", () => {
      elements.playerReps.textContent = String(parseInt(elements.playerReps.textContent || "0", 10) + 1);
    });
    elements.playerRepMinus.addEventListener("click", () => {
      elements.playerReps.textContent = String(
        Math.max(0, parseInt(elements.playerReps.textContent || "0", 10) - 1)
      );
    });
    elements.foodLookup.addEventListener("click", handleFoodLookup);
    elements.foodImage.addEventListener("change", handleFoodImage);
    elements.reminderForm.addEventListener("submit", addReminder);
    elements.assistantForm.addEventListener("submit", handleAssistantSubmit);
    elements.assistantToggle.addEventListener("click", toggleAssistant);
    elements.assistantGender.addEventListener("click", toggleAssistantGender);
    elements.assistantVoice.addEventListener("click", toggleAssistantVoice);
    window.addEventListener("resize", updateCharts);
    window.addEventListener("online", updateLiveData);
    window.addEventListener("offline", updateLiveData);
  }

  function init() {
    document.body.dataset.theme = state.theme;
    applyI18n();
    updateGreeting();
    updateLiveData();
    updateWeather();
    setInterval(updateLiveData, 1000 * 30);
    setInterval(updateWeather, 1000 * 60 * 15);
    setAuthTab("login");
    loadUserProfile();
    updateStepStats();
    updateDashboardCalories();
    renderExercises();
    renderVideos();
    initReminders();
    observeReveals();
    bindEvents();
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
    if (state.progress.length === 0) {
      getProgressEntry(localDateKey());
      saveState();
    }
    updateCharts();
    addAssistantMessage(
      state.lang === "ru"
        ? "Я FormaUz тренер. Спросите о калориях или шагах."
        : "Men FormaUz murabbiyi. Kaloriya yoki qadamlar haqida so‘rang."
    );
  }

  init();
})();
