const MAIN_DIRECTOR_TG_ID = 8914149525;
const API_BASE_URL = window.location.origin;
const STORAGE_KEY = "edu_check_v8_data";

const ATTENDANCE_POINTS = {
  present: 4, // Был
  late: 2,    // Опоздал
  absent: 0   // Не был (НБ)
};

const URL_PARAMS = new URLSearchParams(window.location.search);
const PARAM_ROLE = URL_PARAMS.get("role");
const PARAM_PID = URL_PARAMS.get("pid");
const PARAM_LANG = URL_PARAMS.get("lang");

// Векторный логотип коина (тёмно-синий круг + белое дерево с белыми и серыми листьями)
function getCoinIcon(extraClass = "") {
  return `<svg class="coin-icon ${extraClass}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="50" cy="50" r="49" fill="#0d2c54"/>
    <path d="M16 90 Q50 78 84 90 A49 49 0 0 1 16 90 Z" fill="#b4b8be"/>
    <path d="M13 88 Q50 75 87 88 L85 91 Q50 79 15 91 Z" fill="#ffffff"/>
    <path d="M45 83 C47 68 47 54 44 40 C40 31 32 26 23 23 C33 24 41 28 46 35 C47 26 48 19 49 14 C51 20 51 28 50 37 C56 30 65 25 75 23 C65 27 57 33 52 42 C51 50 51 56 51 61 C58 55 67 51 77 50 C67 53 58 58 52 66 C52 72 53 78 56 83 Z" fill="#ffffff"/>
    <path d="M47 55 C38 49 29 47 20 48 C29 49 38 52 46 59 Z" fill="#ffffff"/>
    <ellipse cx="49" cy="11" rx="3.2" ry="6.5" fill="#d0d4da"/>
    <ellipse cx="38" cy="16" rx="3.2" ry="6.2" transform="rotate(-22 38 16)" fill="#ffffff"/>
    <ellipse cx="60" cy="16" rx="3.2" ry="6.2" transform="rotate(22 60 16)" fill="#ffffff"/>
    <ellipse cx="26" cy="21" rx="3.3" ry="6.5" transform="rotate(-48 26 21)" fill="#ffffff"/>
    <ellipse cx="73" cy="21" rx="3.3" ry="6.5" transform="rotate(48 73 21)" fill="#ffffff"/>
    <ellipse cx="18" cy="34" rx="3.3" ry="6.5" transform="rotate(-68 18 34)" fill="#ffffff"/>
    <ellipse cx="81" cy="34" rx="3.3" ry="6.5" transform="rotate(68 81 34)" fill="#ffffff"/>
    <ellipse cx="14" cy="48" rx="3.3" ry="6.5" transform="rotate(-82 14 48)" fill="#ffffff"/>
    <ellipse cx="86" cy="48" rx="3.3" ry="6.5" transform="rotate(82 86 48)" fill="#d0d4da"/>
    <ellipse cx="22" cy="60" rx="3" ry="5.8" transform="rotate(-112 22 60)" fill="#ffffff"/>
    <ellipse cx="78" cy="60" rx="3" ry="5.8" transform="rotate(112 78 60)" fill="#ffffff"/>
    <ellipse cx="36" cy="29" rx="3.1" ry="6" transform="rotate(-28 36 29)" fill="#c8ccd2"/>
    <ellipse cx="63" cy="29" rx="3.1" ry="6" transform="rotate(28 63 29)" fill="#c8ccd2"/>
    <ellipse cx="31" cy="42" rx="3" ry="5.8" transform="rotate(-52 31 42)" fill="#c8ccd2"/>
    <ellipse cx="69" cy="42" rx="3" ry="5.8" transform="rotate(52 69 42)" fill="#c8ccd2"/>
  </svg>`;
}

const I18N = {
  ru: {
    pageTitle: "edu-check — Школьная система",
    subtitle: "Электронный журнал и календарь уроков",
    fullscreenBtn: "На весь экран",
    exitFullscreenBtn: "Обычный экран",
    styleBtn: "Стиль сайта",
    editName: "Изменить имя",
    createBtn: "+ Создать",
    resetBtn: "Сбросить",
    closeBtn: "Закрыть",
    navHome: "Главная",
    navClasses: "Классы и ученики",
    navStaff: "Персонал",
    navParents: "Родители",
    navTimetable: "Календарь уроков",
    navJournal: "Журнал оценок",
    navShop: "Магазин",
    defaultDirectorName: "Директор школы",
    defaultDirectorSubject: "Администрация",
    guestViewerName: "Гость / Просмотр",
    guestViewerSubject: "Режим просмотра",
    roleLabel: "Роль",
    roleDirector: "Директор",
    roleHomeroom: "Классный руководитель",
    roleTeacher: "Учитель",
    roleStudent: "Ученик",
    roleParent: "Родитель",
    roleGuest: "Просмотр",
    days: ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"],
    daysShort: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
    prevWeek: "← Пред. неделя",
    todayBtn: "Сегодня",
    nextWeek: "След. неделя →",
    lessonsShort: "ур.",
    statClasses: "Классы",
    statStaff: "Сотрудники",
    statStudents: "Ученики",
    statParents: "Родители",
    quickStartText: "Создавайте классы, добавляйте руководителей, учителей, учеников и родителей. За «Был» ученик получает +4 коина, за «Опоздал» — +2 коина, за «НБ» — 0.",
    guestStartText: "Вы вошли в режиме просмотра. За «Был» начисляется +4 коина, за «Опоздал» — +2 коина, за «НБ» — 0.",
    noClasses: "Классов пока нет.",
    noStudents: "В этом классе пока нет учеников.",
    noParents: "Родителей пока нет.",
    classLabel: "Класс",
    classNameInput: "Название класса (например, 8-А)",
    roomLabel: "Кабинет",
    subjectLabel: "Предмет",
    phoneOptional: "Телефон (для входа в бота)",
    phonePlaceholder: "+998 90 123 45 67",
    homeroomLabel: "Классный руководитель",
    selectFromList: "— Выбрать из списка —",
    inlineLeaderHint: "Или сразу создать нового классного руководителя:",
    placeholderName: "Каримов Жахон",
    placeholderStudent: "Алиев Вали",
    placeholderParent: "Алиева Нигора",
    placeholderSubject: "Алгебра, Физика...",
    addStudentShort: "+ Ученик",
    studentLabel: "Ученик (привязка)",
    noStudentBound: "Без привязки",
    lessonNum: "Урок",
    clickToAssign: "Нажмите, чтобы назначить",
    emptySlotText: "Нет урока",
    gradesCol: "Оценки (0–10)",
    attendanceCol: "Посещаемость",
    pointsCol: "Коины",
    actionCol: "Действие",
    writeGrade: "Вписать",
    present: "Был",
    late: "Опоздал",
    absent: "НБ",
    createModalTitle: "Создать с нуля",
    ctabClass: "1. Класс",
    ctabStaff: "2. Руководитель",
    ctabStudent: "3. Ученик",
    ctabParent: "4. Родитель",
    themeModalTitle: "Цвета сайта (комфорт для глаз)",
    lightThemesGroup: "Светлые и белые темы",
    darkThemesGroup: "Тёмные и чёрные темы",
    customThemeGroup: "Своя тема (кастомная)",
    customBgLabel: "Фон",
    customCardLabel: "Карточки",
    customAccentLabel: "Кнопки",
    applyCustomThemeBtn: "Применить свою тему",
    editModalTitle: "Изменить данные профиля",
    fullName: "ФИО",
    save: "Сохранить",
    assignLessonTitle: "Назначить урок",
    saveLesson: "Сохранить урок",
    clearSlot: "Очистить слот",
    writeGradeTitle: "Вписать оценку",
    gradeRange: "Оценка (от 0 до 10)",
    noteOptional: "Комментарий (необязательно)",
    savedToast: "Сохранено в базу",
    noAccessToast: "Доступно только директору",
    resetConfirm: "Удалить все классы, учителей, родителей, уроки и оценки и начать заново?",
    shopTitle: "Магазин бонусов",
    shopRuleHint: "За посещение без опозданий («Был») — +4 коина, за «Опоздал» — +2 коина, за «НБ» — 0.",
    addShopItemBtn: "+ Добавить товар",
    shopModalTitle: "Новый товар в магазин",
    shopItemTitleLbl: "Название приза / бонуса",
    shopItemTitlePh: "Например: +1 балл к тесту или Ручка",
    shopItemPriceLbl: "Цена (в коинах)",
    shopItemDescLbl: "Описание (необязательно)",
    shopItemDescPh: "Обмен на уроке у учителя",
    shopItemPhotoLbl: "Фото товара (необязательно, любой размер)",
    yourBalance: "Ваш баланс",
    totalBankLabel: "Банк класса",
    studentsBalancesTitle: "Баланс коинов учеников",
    buyBtn: "Купить",
    deleteBtn: "Удалить",
    noShopItems: "В магазине пока нет товаров.",
    notEnoughPts: "Недостаточно коинов",
    boughtToast: "Успешно куплено!",
    pointsAddedToast: "+{pts} коина начислено!",
    pointsChangedToast: "Баланс обновлён ({diff} коина)",
    purchasesHistory: "История покупок",
    noPurchases: "Покупок пока не было.",
    purchasedAt: "Дата"
  },
  en: {
    pageTitle: "edu-check — School System",
    subtitle: "Digital gradebook and lesson calendar",
    fullscreenBtn: "Full screen",
    exitFullscreenBtn: "Exit full screen",
    styleBtn: "Site style",
    editName: "Edit name",
    createBtn: "+ Create",
    resetBtn: "Reset",
    closeBtn: "Close",
    navHome: "Home",
    navClasses: "Classes & Students",
    navStaff: "Staff",
    navParents: "Parents",
    navTimetable: "Lesson Calendar",
    navJournal: "Gradebook",
    navShop: "Shop",
    defaultDirectorName: "School Director",
    defaultDirectorSubject: "Administration",
    guestViewerName: "Guest / Viewer",
    guestViewerSubject: "View-only mode",
    roleLabel: "Role",
    roleDirector: "Director",
    roleHomeroom: "Homeroom Teacher",
    roleTeacher: "Teacher",
    roleStudent: "Student",
    roleParent: "Parent",
    roleGuest: "Viewer",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    prevWeek: "← Prev week",
    todayBtn: "Today",
    nextWeek: "Next week →",
    lessonsShort: "les.",
    statClasses: "Classes",
    statStaff: "Staff",
    statStudents: "Students",
    statParents: "Parents",
    quickStartText: "Create classes, add leaders, teachers, students, and parents. 'Present' grants +4 coins, 'Late' +2 coins, 'Absent' 0.",
    guestStartText: "You are in view-only mode. 'Present' grants +4 coins, 'Late' +2 coins, 'Absent' 0.",
    noClasses: "No classes yet.",
    noStudents: "No students in this class yet.",
    noParents: "No parents yet.",
    classLabel: "Class",
    classNameInput: "Class name (e.g., 8-A)",
    roomLabel: "Room",
    subjectLabel: "Subject",
    phoneOptional: "Phone number (for bot login)",
    phonePlaceholder: "+998 90 123 45 67",
    homeroomLabel: "Homeroom teacher",
    selectFromList: "— Select from list —",
    inlineLeaderHint: "Or create a new homeroom teacher right here:",
    placeholderName: "Karimov Jakhon",
    placeholderStudent: "Aliev Vali",
    placeholderParent: "Alieva Nigora",
    placeholderSubject: "Algebra, Physics...",
    addStudentShort: "+ Student",
    studentLabel: "Linked student",
    noStudentBound: "Not linked",
    lessonNum: "Lesson",
    clickToAssign: "Click to assign",
    emptySlotText: "No lesson",
    gradesCol: "Grades (0–10)",
    attendanceCol: "Attendance",
    pointsCol: "Coins",
    actionCol: "Action",
    writeGrade: "Enter grade",
    present: "Present",
    late: "Late",
    absent: "Absent",
    createModalTitle: "Create from scratch",
    ctabClass: "1. Class",
    ctabStaff: "2. Leader",
    ctabStudent: "3. Student",
    ctabParent: "4. Parent",
    themeModalTitle: "Site colors (eye comfort)",
    lightThemesGroup: "Light & White themes",
    darkThemesGroup: "Dark & Black themes",
    customThemeGroup: "Custom theme",
    customBgLabel: "Background",
    customCardLabel: "Cards",
    customAccentLabel: "Buttons",
    applyCustomThemeBtn: "Apply custom theme",
    editModalTitle: "Edit profile details",
    fullName: "Full name",
    save: "Save",
    assignLessonTitle: "Assign lesson",
    saveLesson: "Save lesson",
    clearSlot: "Clear slot",
    writeGradeTitle: "Enter grade",
    gradeRange: "Grade (0 to 10)",
    noteOptional: "Note (optional)",
    savedToast: "Saved to database",
    noAccessToast: "Director access only",
    resetConfirm: "Delete all classes, teachers, parents, lessons, and grades to start fresh?",
    shopTitle: "Reward Shop",
    shopRuleHint: "'Present' earns +4 coins, 'Late' +2 coins, 'Absent' 0.",
    addShopItemBtn: "+ Add item",
    shopModalTitle: "New shop item",
    shopItemTitleLbl: "Reward / item name",
    shopItemTitlePh: "e.g., +1 Quiz Bonus or Pen",
    shopItemPriceLbl: "Price (coins)",
    shopItemDescLbl: "Description (optional)",
    shopItemDescPh: "Redeem with your teacher",
    shopItemPhotoLbl: "Item photo (optional, any size)",
    yourBalance: "Your balance",
    totalBankLabel: "Total coins",
    studentsBalancesTitle: "Student Coin Balances",
    buyBtn: "Buy",
    deleteBtn: "Delete",
    noShopItems: "No items in the shop yet.",
    notEnoughPts: "Not enough coins",
    boughtToast: "Purchased!",
    pointsAddedToast: "+{pts} coins added!",
    pointsChangedToast: "Balance updated ({diff} coins)",
    purchasesHistory: "Purchase History",
    noPurchases: "No purchases yet.",
    purchasedAt: "Date"
  },
  uz: {
    pageTitle: "edu-check — Maktab tizimi",
    subtitle: "Elektron jurnal va darslar taqvimi",
    fullscreenBtn: "Toʻliq ekran",
    exitFullscreenBtn: "Oddiy ekran",
    styleBtn: "Sayt uslubi",
    editName: "Ismni oʻzgartirish",
    createBtn: "+ Yaratish",
    resetBtn: "Tozalash",
    closeBtn: "Yopish",
    navHome: "Bosh sahifa",
    navClasses: "Sinflar va oʻquvchilar",
    navStaff: "Xodimlar",
    navParents: "Ota-onalar",
    navTimetable: "Darslar taqvimi",
    navJournal: "Baholar jurnali",
    navShop: "Doʻkon",
    defaultDirectorName: "Maktab direktori",
    defaultDirectorSubject: "Maʼmuriyat",
    guestViewerName: "Mehmon / Koʻrish",
    guestViewerSubject: "Koʻrish rejimi",
    roleLabel: "Lavozim",
    roleDirector: "Direktor",
    roleHomeroom: "Sinf rahbari",
    roleTeacher: "Oʻqituvchi",
    roleStudent: "Oʻquvchi",
    roleParent: "Ota-ona",
    roleGuest: "Koʻrish",
    days: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"],
    daysShort: ["Du", "Se", "Ch", "Pa", "Ju", "Sh"],
    months: ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"],
    prevWeek: "← Oldingi hafta",
    todayBtn: "Bugun",
    nextWeek: "Keyingi hafta →",
    lessonsShort: "dars",
    statClasses: "Sinflar",
    statStaff: "Xodimlar",
    statStudents: "Oʻquvchilar",
    statParents: "Ota-onalar",
    quickStartText: "Sinflar yarating, oʻqituvchi va oʻquvchilarni qoʻshing. «Keldi» uchun +4 koin, «Kechikdi» uchun +2 koin, «Kelmagan» uchun 0 beriladi.",
    guestStartText: "Siz koʻrish rejimidasiz. «Keldi» uchun +4 koin, «Kechikdi» uchun +2 koin, «Kelmagan» uchun 0 beriladi.",
    noClasses: "Hozircha sinflar yoʻq.",
    noStudents: "Bu sinfda hozircha oʻquvchilar yoʻq.",
    noParents: "Hozircha ota-onalar yoʻq.",
    classLabel: "Sinf",
    classNameInput: "Sinf nomi (masalan, 8-A)",
    roomLabel: "Xona",
    subjectLabel: "Fan",
    phoneOptional: "Telefon raqami (botga kirish uchun)",
    phonePlaceholder: "+998 90 123 45 67",
    homeroomLabel: "Sinf rahbari",
    selectFromList: "— Roʻyxatdan tanlang —",
    inlineLeaderHint: "Yoki shu yerda yangi sinf rahbari yarating:",
    placeholderName: "Karimov Jahon",
    placeholderStudent: "Aliyev Vali",
    placeholderParent: "Aliyeva Nigora",
    placeholderSubject: "Algebra, Fizika...",
    addStudentShort: "+ Oʻquvchi",
    studentLabel: "Oʻquvchi (biriktirish)",
    noStudentBound: "Biriktirilmagan",
    lessonNum: "Dars",
    clickToAssign: "Belgilash uchun bosing",
    emptySlotText: "Dars yoʻq",
    gradesCol: "Baholar (0–10)",
    attendanceCol: "Davomat",
    pointsCol: "Koinlar",
    actionCol: "Amal",
    writeGrade: "Baho yozish",
    present: "Keldi",
    late: "Kechikdi",
    absent: "Kelmagan",
    createModalTitle: "Noldan yaratish",
    ctabClass: "1. Sinf",
    ctabStaff: "2. Rahbar",
    ctabStudent: "3. Oʻquvchi",
    ctabParent: "4. Ota-ona",
    themeModalTitle: "Sayt ranglari (koʻzga qulay)",
    lightThemesGroup: "Yorugʻ va oq mavzular",
    darkThemesGroup: "Qorongʻi va qora mavzular",
    customThemeGroup: "Shaxsiy mavzu (kastom)",
    customBgLabel: "Fon",
    customCardLabel: "Kartochkalar",
    customAccentLabel: "Tugmalar",
    applyCustomThemeBtn: "Shaxsiy mavzuni qoʻllash",
    editModalTitle: "Profil maʼlumotlarini oʻzgartirish",
    fullName: "F.I.Sh.",
    save: "Saqlash",
    assignLessonTitle: "Dars belgilash",
    saveLesson: "Darsni saqlash",
    clearSlot: "Boʻshatish",
    writeGradeTitle: "Baho yozish",
    gradeRange: "Baho (0 dan 10 gacha)",
    noteOptional: "Izoh (ixtiyoriy)",
    savedToast: "Bazaga saqlandi",
    noAccessToast: "Faqat direktor uchun",
    resetConfirm: "Barcha sinflar, oʻqituvchilar, ota-onalar, darslar va baholarni oʻchirib noldan boshlaysizmi?",
    shopTitle: "Bonuslar doʻkoni",
    shopRuleHint: "«Keldi» uchun +4 koin, «Kechikdi» uchun +2 koin, «Kelmagan» uchun 0 beriladi.",
    addShopItemBtn: "+ Tovar qoʻshish",
    shopModalTitle: "Doʻkonga yangi tovar",
    shopItemTitleLbl: "Sovgʻa / bonus nomi",
    shopItemTitlePh: "Masalan: Testga +1 ball yoki Ruchka",
    shopItemPriceLbl: "Narxi (koinlarda)",
    shopItemDescLbl: "Tavsif (ixtiyoriy)",
    shopItemDescPh: "Oʻqituvchidan darsda olish mumkin",
    shopItemPhotoLbl: "Tovar rasmi (ixtiyoriy, istalgan oʻlchamda)",
    yourBalance: "Sizning balansingiz",
    totalBankLabel: "Jami koinlar",
    studentsBalancesTitle: "Oʻquvchilar koin balansi",
    buyBtn: "Sotib olish",
    deleteBtn: "Oʻchirish",
    noShopItems: "Doʻkonda hozircha tovarlar yoʻq.",
    notEnoughPts: "Koinlar yetarli emas",
    boughtToast: "Sotib olindi!",
    pointsAddedToast: "+{pts} koin qoʻshildi!",
    pointsChangedToast: "Balans yangilandi ({diff} koin)",
    purchasesHistory: "Xaridlar tarixi",
    noPurchases: "Hozircha xaridlar yoʻq.",
    purchasedAt: "Sana"
  }
};

// 16 готовых палитр (светлые + тёмные)
const THEMES = [
  // Светлые и белые
  { id: "pure-white", group: "light", label: { ru: "Чистый белый", en: "Pure White", uz: "Toza oq" }, colors: ["#f5f6f8", "#ffffff", "#2563eb"] },
  { id: "bw-light", group: "light", label: { ru: "Чёрно-белый", en: "Black & White", uz: "Qora-oq" }, colors: ["#f2f2f2", "#ffffff", "#111111"] },
  { id: "sage", group: "light", label: { ru: "Оливковая бумага", en: "Olive Paper", uz: "Zaytun qogʻoz" }, colors: ["#e5eae1", "#f2f5ef", "#336151"] },
  { id: "sand", group: "light", label: { ru: "Тёплый песок", en: "Warm Sand", uz: "Iliq qum" }, colors: ["#ebe5d8", "#f5f1e8", "#6c5838"] },
  { id: "slate", group: "light", label: { ru: "Спокойный сланец", en: "Calm Slate", uz: "Sokin shifer" }, colors: ["#e2e7ec", "#f0f3f6", "#365975"] },
  { id: "mint", group: "light", label: { ru: "Мятный бриз", en: "Mint Breeze", uz: "Yalpiz shabada" }, colors: ["#e0eeea", "#f0f8f6", "#1f7a68"] },
  { id: "lavender", group: "light", label: { ru: "Лавандовый туман", en: "Lavender Mist", uz: "Lavanda tumani" }, colors: ["#eae7f2", "#f5f3fa", "#5b4b8a"] },
  { id: "peach", group: "light", label: { ru: "Персиковый шёлк", en: "Peach Silk", uz: "Shaftoli ipak" }, colors: ["#f2e6df", "#faf3ef", "#9c4f32"] },
  { id: "sky", group: "light", label: { ru: "Небесная лазурь", en: "Sky Azure", uz: "Moviy osmon" }, colors: ["#e2edf5", "#f1f7fc", "#226699"] },
  // Тёмные и чёрные
  { id: "amoled-black", group: "dark", label: { ru: "Чёрный AMOLED", en: "AMOLED Black", uz: "AMOLED qora" }, colors: ["#050505", "#111111", "#3b82f6"] },
  { id: "bw-dark", group: "dark", label: { ru: "Бело-чёрный (ночь)", en: "White & Black", uz: "Oq-qora (tun)" }, colors: ["#0a0a0a", "#141414", "#ffffff"] },
  { id: "dark", group: "dark", label: { ru: "Тёмный графит", en: "Dark Graphite", uz: "Toʻq grafit" }, colors: ["#181c1a", "#212624", "#52947c"] },
  { id: "midnight", group: "dark", label: { ru: "Полночный синий", en: "Midnight Blue", uz: "Yarim tun koʻki" }, colors: ["#0f1622", "#162030", "#4f8ef7"] },
  { id: "forest-dark", group: "dark", label: { ru: "Ночной лес", en: "Night Forest", uz: "Tungi oʻrmon" }, colors: ["#101914", "#17241d", "#48a878"] },
  { id: "espresso", group: "dark", label: { ru: "Тёмный эспрессо", en: "Dark Espresso", uz: "Toʻq espresso" }, colors: ["#1a1512", "#241e1a", "#c88a55"] },
  { id: "nord", group: "dark", label: { ru: "Северный норд", en: "Arctic Nord", uz: "Shimoliy nord" }, colors: ["#242933", "#2e3440", "#88c0d0"] }
];

// Утилиты цвета для генерации кастомной темы с идеальным контрастом
function hexToRgb(hex) {
  const clean = String(hex || "#000000").replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return "#" + [clamp(r), clamp(g), clamp(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function mixHex(hex1, hex2, weight = 0.5) {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  return rgbToHex(
    c1.r * (1 - weight) + c2.r * weight,
    c1.g * (1 - weight) + c2.g * weight,
    c1.b * (1 - weight) + c2.b * weight
  );
}

function isColorDark(hex) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

function applyCustomThemeVars(customCfg) {
  const root = document.documentElement;
  const cfg = customCfg || { bg: "#1c222d", card: "#252d3b", accent: "#38bdf8" };
  const darkBg = isColorDark(cfg.bg);
  const darkAccent = isColorDark(cfg.accent);

  const elevated = darkBg ? mixHex(cfg.card, "#ffffff", 0.05) : mixHex(cfg.card, "#ffffff", 0.5);
  const subtle = darkBg ? mixHex(cfg.card, "#ffffff", 0.1) : mixHex(cfg.bg, "#000000", 0.06);
  const border = darkBg ? mixHex(cfg.card, "#ffffff", 0.18) : mixHex(cfg.bg, "#000000", 0.15);
  const textMain = darkBg ? "#f1f5f9" : "#182026";
  const textMuted = darkBg ? "#9aa5b4" : "#566370";
  const accentHover = darkAccent ? mixHex(cfg.accent, "#ffffff", 0.15) : mixHex(cfg.accent, "#000000", 0.15);
  const accentSoft = mixHex(cfg.card, cfg.accent, darkBg ? 0.25 : 0.16);
  const accentContrast = darkAccent ? "#ffffff" : "#111111";

  root.setAttribute("data-theme", "custom");
  root.setAttribute("data-is-dark", darkBg ? "true" : "false");
  root.style.setProperty("--bg-page", cfg.bg);
  root.style.setProperty("--bg-card", cfg.card);
  root.style.setProperty("--bg-elevated", elevated);
  root.style.setProperty("--bg-subtle", subtle);
  root.style.setProperty("--border", border);
  root.style.setProperty("--text-main", textMain);
  root.style.setProperty("--text-muted", textMuted);
  root.style.setProperty("--accent", cfg.accent);
  root.style.setProperty("--accent-hover", accentHover);
  root.style.setProperty("--accent-soft", accentSoft);
  root.style.setProperty("--accent-contrast", accentContrast);
}

function clearCustomThemeVars() {
  const root = document.documentElement;
  root.removeAttribute("data-is-dark");
  [
    "--bg-page", "--bg-card", "--bg-elevated", "--bg-subtle", "--border",
    "--text-main", "--text-muted", "--accent", "--accent-hover",
    "--accent-soft", "--accent-contrast"
  ].forEach((v) => root.style.removeProperty(v));
}

function detectTelegramUser() {
  try {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      const isMobile = ["android", "android_x", "ios"].includes(tg.platform);
      document.body.classList.add(isMobile ? "is-mobile" : "is-desktop");
      if (isMobile && typeof tg.requestFullscreen === "function") {
        tg.requestFullscreen();
      }
      if (tg.initDataUnsafe?.user) {
        return tg.initDataUnsafe.user;
      }
    }
  } catch {}
  return null;
}

const TG_USER = detectTelegramUser();

function isOwnerDirector() {
  if (TG_USER) {
    return Number(TG_USER.id) === Number(MAIN_DIRECTOR_TG_ID);
  }
  if (PARAM_ROLE && PARAM_ROLE !== "director") {
    return false;
  }
  return true;
}

function getInitialState() {
  let initialUser = isOwnerDirector() ? "dir_1" : "guest_1";
  if (PARAM_PID && ["teacher", "homeroom", "student", "parent"].includes(PARAM_ROLE)) {
    initialUser = PARAM_PID;
  }
  return {
    lang: ["ru", "en", "uz"].includes(PARAM_LANG) ? PARAM_LANG : "ru",
    theme: "sage",
    customTheme: { bg: "#1c222d", card: "#252d3b", accent: "#38bdf8" },
    activeUserId: initialUser,
    activeTab: "home",
    selectedClassId: null,
    selectedDayIndex: 0,
    weekOffset: 0,
    createModalTab: "class",
    staff: [
      {
        id: "dir_1",
        name: "",
        phone: "",
        isDefaultDirector: true,
        role: "director",
        subject: "",
        room: "101"
      }
    ],
    classes: [],
    students: [],
    parents: [],
    timetable: [],
    grades: [],
    attendance: {},
    shopItems: [],
    purchases: []
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const base = getInitialState();
    if (!raw) return base;
    const merged = { ...base, ...JSON.parse(raw) };
    if (!Array.isArray(merged.shopItems)) merged.shopItems = [];
    if (!Array.isArray(merged.purchases)) merged.purchases = [];
    if (!merged.customTheme) merged.customTheme = base.customTheme;
    if (["ru", "en", "uz"].includes(PARAM_LANG)) {
      merged.lang = PARAM_LANG;
    }
    if (!isOwnerDirector() && merged.activeUserId === "dir_1") {
      merged.activeUserId = PARAM_PID || "guest_1";
    }
    return merged;
  } catch {
    return getInitialState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Storage warning:", e);
  }
  if (API_BASE_URL && API_BASE_URL.startsWith("https://")) {
    fetch(`${API_BASE_URL}/api/state`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state)
    }).catch(() => {});
  }
}

function t(key) {
  return I18N[state.lang]?.[key] ?? I18N.ru[key] ?? key;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getStudentPoints(student) {
  return Number(student?.points || 0);
}

function compressImageFile(file, maxSide = 640, quality = 0.78) {
  return new Promise((resolve) => {
    if (!file) {
      resolve("");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w > h) {
            h = Math.round((h * maxSide) / w);
            w = maxSide;
          } else {
            w = Math.round((w * maxSide) / h);
            h = maxSide;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve("");
      img.src = ev.target.result;
    };
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

function getStaffDisplayName(staffObj) {
  if (!staffObj) return "—";
  if (staffObj.id === "guest_1") {
    if (TG_USER?.first_name) {
      return `${TG_USER.first_name}${TG_USER.last_name ? " " + TG_USER.last_name : ""}`;
    }
    return t("guestViewerName");
  }
  if (staffObj.isDefaultDirector && !staffObj.name) return t("defaultDirectorName");
  return staffObj.name;
}

function getStaffDisplaySubject(staffObj) {
  if (!staffObj) return "";
  if (staffObj.id === "guest_1") return t("guestViewerSubject");
  if (staffObj.isDefaultDirector && !staffObj.subject) return t("defaultDirectorSubject");
  return staffObj.subject || "";
}

function getActiveUser() {
  if (!isOwnerDirector()) {
    const foundStaff = state.staff.find((s) => s.id === state.activeUserId && s.role !== "director");
    if (foundStaff) return foundStaff;
    const pidToFind = PARAM_PID || state.activeUserId;
    if (pidToFind) {
      const stu = state.students.find((s) => s.id === pidToFind);
      if (stu) return { id: stu.id, name: stu.name, role: "student", subject: "", room: "", points: getStudentPoints(stu) };
      const par = state.parents.find((p) => p.id === pidToFind);
      if (par) return { id: par.id, name: par.name, role: "parent", subject: "", room: "" };
    }
    return {
      id: "guest_1",
      name: "",
      role: "guest",
      subject: "",
      room: ""
    };
  }
  const foundInStaff = state.staff.find((s) => s.id === state.activeUserId);
  if (foundInStaff) return foundInStaff;
  const foundStu = state.students.find((s) => s.id === state.activeUserId);
  if (foundStu) return { id: foundStu.id, name: foundStu.name, role: "student", subject: "", room: "", points: getStudentPoints(foundStu) };
  return state.staff[0];
}

function canAdminister() {
  const u = getActiveUser();
  return isOwnerDirector() && u.role === "director";
}

function canGrade() {
  const u = getActiveUser();
  if (u.role === "guest" || u.role === "student" || u.role === "parent") return false;
  if (u.role === "director") return isOwnerDirector();
  return u.role === "teacher" || u.role === "homeroom";
}

function getGradeClass(val) {
  const num = Number(val);
  if (num >= 8) return "grade-green";
  if (num >= 6) return "grade-yellow";
  return "grade-red";
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

function renderCustomSelect(container, options, selectedValue, onSelect, placeholder = "—") {
  if (!container) return;
  const selectedObj = options.find((o) => String(o.value) === String(selectedValue));
  const labelText = selectedObj ? selectedObj.label : placeholder;

  container.innerHTML = `
    <button type="button" class="custom-select-trigger">
      <span>${escapeHtml(labelText)}</span>
      <span class="custom-select-caret">▼</span>
    </button>
    <div class="custom-select-menu">
      ${options
        .map(
          (opt) => `
          <div class="custom-select-option ${String(opt.value) === String(selectedValue) ? "selected" : ""}" data-val="${escapeHtml(opt.value)}">
            <span>${escapeHtml(opt.label)}</span>
            ${opt.sub ? `<span class="custom-select-sub">${escapeHtml(opt.sub)}</span>` : ""}
          </div>
        `
        )
        .join("")}
    </div>
  `;

  const trigger = container.querySelector(".custom-select-trigger");
  trigger.onclick = (e) => {
    e.stopPropagation();
    const wasOpen = container.classList.contains("open");
    closeAllCustomSelects();
    if (!wasOpen) container.classList.add("open");
  };

  container.querySelectorAll(".custom-select-option").forEach((optEl) => {
    optEl.onclick = (e) => {
      e.stopPropagation();
      const val = optEl.dataset.val;
      container.classList.remove("open");
      onSelect(val);
    };
  });
}

function closeAllCustomSelects() {
  document.querySelectorAll(".custom-select.open").forEach((el) => el.classList.remove("open"));
}

document.addEventListener("click", closeAllCustomSelects);

function getWeekDates(weekOffset = 0) {
  const now = new Date();
  const day = now.getDay();
  const diffToMonday = (day === 0 ? -6 : 1 - day) + weekOffset * 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);

  const list = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    list.push({
      dateObj: d,
      dayNum: d.getDate(),
      monthIdx: d.getMonth(),
      year: d.getFullYear(),
      iso: d.toISOString().slice(0, 10)
    });
  }
  return list;
}

function applyActiveTheme() {
  if (state.theme === "custom") {
    applyCustomThemeVars(state.customTheme);
  } else {
    clearCustomThemeVars();
    document.documentElement.setAttribute("data-theme", state.theme || "sage");
  }
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  applyActiveTheme();
  document.title = t("pageTitle");

  document.getElementById("t-subtitle").textContent = t("subtitle");
  const isFs = Boolean(document.fullscreenElement || window.Telegram?.WebApp?.isFullscreen);
  document.getElementById("fullscreenBtn").textContent = isFs ? t("exitFullscreenBtn") : t("fullscreenBtn");
  document.getElementById("openThemeBtn").textContent = t("styleBtn");
  document.getElementById("editNameBtn").textContent = t("editName");
  document.getElementById("openCreateBtn").textContent = t("createBtn");
  document.getElementById("resetAllBtn").textContent = t("resetBtn");

  const isAdmin = canAdminister();
  document.getElementById("openCreateBtn").style.display = isAdmin ? "" : "none";
  document.getElementById("resetAllBtn").style.display = isAdmin ? "" : "none";
  document.getElementById("editNameBtn").style.display = isAdmin ? "" : "none";

  document.getElementById("nav-home").textContent = t("navHome");
  document.getElementById("nav-classes").textContent = t("navClasses");
  document.getElementById("nav-staff").textContent = t("navStaff");
  document.getElementById("nav-parents").textContent = t("navParents");
  document.getElementById("nav-timetable").textContent = t("navTimetable");
  document.getElementById("nav-journal").textContent = t("navJournal");
  document.getElementById("nav-shop").textContent = t("navShop");

  document.getElementById("nav-parents").style.display = isAdmin ? "" : "none";

  ["closeCreateBtn", "closeThemeBtn", "closeEditBtn", "closeLessonBtn", "closeGradeBtn", "closeShopBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t("closeBtn");
  });

  document.getElementById("modalCreateTitle").textContent = t("createModalTitle");
  document.getElementById("ctab-class").textContent = t("ctabClass");
  document.getElementById("ctab-staff").textContent = t("ctabStaff");
  document.getElementById("ctab-student").textContent = t("ctabStudent");
  document.getElementById("ctab-parent").textContent = t("ctabParent");

  document.getElementById("themeModalTitle").textContent = t("themeModalTitle");

  document.getElementById("modalEditTitle").textContent = t("editModalTitle");
  document.getElementById("lbl-edit-name").textContent = t("fullName");
  document.getElementById("lbl-edit-phone").textContent = t("phoneOptional");
  document.getElementById("editPhoneInput").placeholder = t("phonePlaceholder");
  document.getElementById("lbl-edit-subject").textContent = t("subjectLabel");
  document.getElementById("lbl-edit-room").textContent = t("roomLabel");
  document.getElementById("btn-save-name").textContent = t("save");

  document.getElementById("lessonModalTitle").textContent = t("assignLessonTitle");
  document.getElementById("lbl-lesson-subject").textContent = t("subjectLabel");
  document.getElementById("lessonSubjectInput").placeholder = t("placeholderSubject");
  document.getElementById("lbl-lesson-teacher").textContent = t("roleTeacher");
  document.getElementById("lbl-lesson-room").textContent = t("roomLabel");
  document.getElementById("btn-save-lesson").textContent = t("saveLesson");
  document.getElementById("deleteLessonBtn").textContent = t("clearSlot");

  document.getElementById("gradeModalTitle").textContent = t("writeGradeTitle");
  document.getElementById("lbl-grade-subject").textContent = t("subjectLabel");
  document.getElementById("lbl-grade-value").textContent = t("gradeRange");
  document.getElementById("lbl-grade-note").textContent = t("noteOptional");
  document.getElementById("btn-save-grade").textContent = t("writeGradeTitle");

  document.getElementById("shopModalTitle").textContent = t("shopModalTitle");
  document.getElementById("lbl-shop-title").textContent = t("shopItemTitleLbl");
  document.getElementById("shopItemTitleInput").placeholder = t("shopItemTitlePh");
  document.getElementById("lbl-shop-price").textContent = t("shopItemPriceLbl");
  document.getElementById("lbl-shop-desc").textContent = t("shopItemDescLbl");
  document.getElementById("shopItemDescInput").placeholder = t("shopItemDescPh");
  document.getElementById("lbl-shop-photo").textContent = t("shopItemPhotoLbl");
  document.getElementById("btn-save-shop-item").textContent = t("save");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
}

function renderTopbarUserDropdown() {
  const roleMap = {
    director: t("roleDirector"),
    homeroom: t("roleHomeroom"),
    teacher: t("roleTeacher"),
    student: t("roleStudent"),
    parent: t("roleParent"),
    guest: t("roleGuest")
  };

  let visibleProfiles = [];
  if (isOwnerDirector()) {
    visibleProfiles = [
      ...state.staff,
      ...state.students.map((st) => ({
        id: st.id,
        name: st.name,
        role: "student"
      }))
    ];
  } else {
    const activeU = getActiveUser();
    visibleProfiles = [activeU];
  }

  const options = visibleProfiles.map((s) => ({
    value: s.id,
    label: getStaffDisplayName(s),
    sub: roleMap[s.role] || s.role
  }));

  const currentUser = getActiveUser();
  renderCustomSelect(document.getElementById("userDropdown"), options, currentUser.id, (val) => {
    state.activeUserId = val;
    saveState();
    renderApp();
  });
}

window.openShopTab = function () {
  state.activeTab = "shop";
  saveState();
  renderApp();
};

function renderHeaderBalance() {
  const badge = document.getElementById("headerBalanceBadge");
  if (!badge) return;

  const user = getActiveUser();

  if (user.role === "student") {
    const stu = state.students.find((s) => s.id === user.id);
    const pts = stu ? getStudentPoints(stu) : 0;
    badge.innerHTML = `${t("yourBalance")}: <strong>${pts}</strong> ${getCoinIcon()}`;
    badge.style.display = "inline-flex";
  } else if (user.role === "parent") {
    const par = state.parents.find((p) => p.id === user.id);
    const stu = par ? state.students.find((s) => s.id === par.studentId) : null;
    if (stu) {
      badge.innerHTML = `${escapeHtml(stu.name)}: <strong>${getStudentPoints(stu)}</strong> ${getCoinIcon()}`;
      badge.style.display = "inline-flex";
    } else {
      badge.style.display = "none";
    }
  } else {
    const totalPts = state.students.reduce((sum, s) => sum + getStudentPoints(s), 0);
    badge.innerHTML = `${t("totalBankLabel")}: <strong>${totalPts}</strong> ${getCoinIcon()}`;
    badge.style.display = "inline-flex";
  }
}

function renderApp() {
  applyTranslations();
  renderTopbarUserDropdown();
  renderHeaderBalance();

  if (!canAdminister() && state.activeTab === "parents") {
    state.activeTab = "home";
  }

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
  });

  if (!state.selectedClassId && state.classes.length > 0) {
    state.selectedClassId = state.classes[0].id;
  }

  const root = document.getElementById("appRoot");
  if (state.activeTab === "home") root.innerHTML = renderHomeTab();
  else if (state.activeTab === "classes") root.innerHTML = renderClassesTab();
  else if (state.activeTab === "staff") root.innerHTML = renderStaffTab();
  else if (state.activeTab === "parents") root.innerHTML = renderParentsTab();
  else if (state.activeTab === "timetable") root.innerHTML = renderTimetableTab();
  else if (state.activeTab === "journal") root.innerHTML = renderJournalTab();
  else if (state.activeTab === "shop") root.innerHTML = renderShopTab();

  const classDropdown = document.getElementById("pageClassDropdown");
  if (classDropdown && state.classes.length > 0) {
    const clsOptions = state.classes.map((c) => ({
      value: c.id,
      label: `${t("classLabel")} ${c.name}`,
      sub: c.room ? `${t("roomLabel")} ${c.room}` : ""
    }));
    renderCustomSelect(classDropdown, clsOptions, state.selectedClassId, (val) => {
      state.selectedClassId = val;
      saveState();
      renderApp();
    });
  }

  if (!document.getElementById("createModal").classList.contains("hidden")) {
    renderCreateModalBody();
  }
}

function renderHomeTab() {
  const user = getActiveUser();
  const displaySubject = getStaffDisplaySubject(user);
  const isAdmin = canAdminister();

  return `
    <div class="grid-3" style="margin-bottom: 18px;">
      <div class="card">
        <div class="muted">${t("statClasses")}</div>
        <div class="stat-value">${state.classes.length}</div>
      </div>
      <div class="card">
        <div class="muted">${t("statStaff")}</div>
        <div class="stat-value">${state.staff.length}</div>
      </div>
      <div class="card">
        <div class="muted">${t("statStudents")} / ${t("statParents")}</div>
        <div class="stat-value">${state.students.length} / ${state.parents.length}</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title">
            ${escapeHtml(getStaffDisplayName(user))}
            ${user.role === "student" ? `<span class="points-badge" style="margin-left:8px;">${getStudentPoints(user)} ${getCoinIcon()}</span>` : ""}
          </div>
          <div class="muted">
            ${escapeHtml(displaySubject)}
            ${user.room ? " · " + t("roomLabel") + " " + escapeHtml(user.room) : ""}
            ${user.phone ? " · " + escapeHtml(user.phone) : ""}
          </div>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-secondary" onclick="openThemeModal()">${t("styleBtn")}</button>
          ${
            isAdmin
              ? `
                <button type="button" class="btn btn-secondary" onclick="openEditNameModal()">${t("editName")}</button>
                <button type="button" class="btn btn-primary" onclick="openCreateModal('class')">${t("createBtn")}</button>
              `
              : ""
          }
        </div>
      </div>
      <p class="muted">${isAdmin ? t("quickStartText") : t("guestStartText")}</p>
    </div>
  `;
}

function renderClassesTab() {
  const isAdmin = canAdminister();

  if (state.classes.length === 0) {
    return `
      <div class="empty-state">
        <p>${t("noClasses")}</p>
        ${isAdmin ? `<button type="button" class="btn btn-primary" onclick="openCreateModal('class')">${t("createBtn")}</button>` : ""}
      </div>
    `;
  }

  return `
    <div class="grid-2">
      ${state.classes
        .map((cls) => {
          const leader = state.staff.find((s) => s.id === cls.homeroomId);
          const clsStudents = state.students.filter((st) => st.classId === cls.id);
          return `
            <div class="card">
              <div class="card-header">
                <div>
                  <div class="card-title">${t("classLabel")} ${escapeHtml(cls.name)}</div>
                  <div class="muted">${t("homeroomLabel")}: ${leader ? escapeHtml(getStaffDisplayName(leader)) : "—"} · ${t("roomLabel")}: ${escapeHtml(cls.room || "—")}</div>
                </div>
                ${isAdmin ? `<button type="button" class="btn btn-secondary btn-sm" onclick="openCreateModal('student', '${cls.id}')">${t("addStudentShort")}</button>` : ""}
              </div>
              ${
                clsStudents.length === 0
                  ? `<div class="muted">${t("noStudents")}</div>`
                  : `<ul class="student-list">
                      ${clsStudents
                        .map(
                          (st, idx) =>
                            `<li class="student-item">
                              <span>
                                <strong>${idx + 1}. ${escapeHtml(st.name)}</strong>
                                ${st.phone ? `<span class="muted">· ${escapeHtml(st.phone)}</span>` : ""}
                              </span>
                              <span style="display:inline-flex; align-items:center; gap:8px;">
                                <span class="points-badge">${getStudentPoints(st)} ${getCoinIcon()}</span>
                                ${isAdmin ? `<span class="muted">/link ${st.code}</span>` : ""}
                              </span>
                            </li>`
                        )
                        .join("")}
                    </ul>`
              }
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderStaffTab() {
  const isAdmin = canAdminister();
  const roleMap = {
    director: t("roleDirector"),
    homeroom: t("roleHomeroom"),
    teacher: t("roleTeacher")
  };

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${t("navStaff")}</div>
        ${isAdmin ? `<button type="button" class="btn btn-primary btn-sm" onclick="openCreateModal('staff')">${t("createBtn")}</button>` : ""}
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>${t("fullName")}</th>
              <th>${t("roleLabel")}</th>
              <th>${t("subjectLabel")}</th>
              <th>${t("roomLabel")}</th>
              <th>${t("phoneOptional")}</th>
            </tr>
          </thead>
          <tbody>
            ${state.staff
              .map(
                (s) => `
                  <tr>
                    <td><strong>${escapeHtml(getStaffDisplayName(s))}</strong></td>
                    <td>${roleMap[s.role] || s.role}</td>
                    <td>${escapeHtml(getStaffDisplaySubject(s) || "—")}</td>
                    <td>${escapeHtml(s.room || "—")}</td>
                    <td>${escapeHtml(s.phone || "—")}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderParentsTab() {
  if (!canAdminister()) return "";
  if (state.parents.length === 0) {
    return `
      <div class="empty-state">
        <p>${t("noParents")}</p>
        <button type="button" class="btn btn-primary" onclick="openCreateModal('parent')">${t("createBtn")}</button>
      </div>
    `;
  }

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${t("navParents")}</div>
        <button type="button" class="btn btn-primary btn-sm" onclick="openCreateModal('parent')">${t("createBtn")}</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>${t("fullName")}</th>
              <th>${t("phoneOptional")}</th>
              <th>${t("studentLabel")}</th>
            </tr>
          </thead>
          <tbody>
            ${state.parents
              .map((p) => {
                const st = state.students.find((s) => s.id === p.studentId);
                const cls = st ? state.classes.find((c) => c.id === st.classId) : null;
                return `
                  <tr>
                    <td><strong>${escapeHtml(p.name)}</strong></td>
                    <td>${escapeHtml(p.phone || "—")}</td>
                    <td>${st ? `${escapeHtml(st.name)}${cls ? ` (${escapeHtml(cls.name)})` : ""}` : t("noStudentBound")}</td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderTimetableTab() {
  const isAdmin = canAdminister();

  if (state.classes.length === 0) {
    return `
      <div class="empty-state">
        <p>${t("noClasses")}</p>
        ${isAdmin ? `<button type="button" class="btn btn-primary" onclick="openCreateModal('class')">${t("createBtn")}</button>` : ""}
      </div>
    `;
  }

  const days = t("days");
  const daysShort = t("daysShort");
  const months = t("months");
  const weekDates = getWeekDates(state.weekOffset);
  const firstDay = weekDates[0];
  const lastDay = weekDates[5];
  const monthHeader =
    firstDay.monthIdx === lastDay.monthIdx
      ? `${months[firstDay.monthIdx]} ${firstDay.year}`
      : `${months[firstDay.monthIdx]} — ${months[lastDay.monthIdx]} ${lastDay.year}`;

  const lessons = [1, 2, 3, 4, 5, 6];

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${t("navTimetable")}</div>
        <div class="custom-select" id="pageClassDropdown"></div>
      </div>

      <div class="calendar-bar">
        <div class="calendar-top">
          <span class="calendar-month-label">${monthHeader}</span>
          <div class="calendar-nav-btns">
            <button type="button" class="btn btn-secondary btn-sm" onclick="shiftWeek(-1)">${t("prevWeek")}</button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="shiftWeek(0)">${t("todayBtn")}</button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="shiftWeek(1)">${t("nextWeek")}</button>
          </div>
        </div>

        <div class="calendar-week-grid">
          ${weekDates
            .map((dObj, idx) => {
              const count = state.timetable.filter(
                (item) => item.classId === state.selectedClassId && item.dayIndex === idx
              ).length;
              return `
                <div class="cal-day-card ${state.selectedDayIndex === idx ? "active" : ""}" onclick="selectDayAndOpen(${idx})">
                  <span class="cal-day-name">${daysShort[idx]}</span>
                  <span class="cal-day-num">${dObj.dayNum}</span>
                  <span class="cal-day-count">${count} ${t("lessonsShort")}</span>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th style="width:55px;">#</th>
              ${days
                .map(
                  (d, idx) =>
                    `<th style="${idx === state.selectedDayIndex ? "background:var(--accent-soft); color:var(--accent);" : ""}">${d} (${weekDates[idx].dayNum})</th>`
                )
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${lessons
              .map(
                (num) => `
                  <tr>
                    <td><strong>${num}</strong></td>
                    ${days
                      .map((_, dayIdx) => {
                        const slot = state.timetable.find(
                          (item) =>
                            item.classId === state.selectedClassId &&
                            item.dayIndex === dayIdx &&
                            item.lessonNum === num
                        );
                        const teacher = slot ? state.staff.find((s) => s.id === slot.teacherId) : null;
                        return `
                          <td class="slot-cell" onclick="${isAdmin ? `openLessonModal(${dayIdx}, ${num})` : ""}">
                            ${
                              slot
                                ? `<div class="slot-subject">${escapeHtml(slot.subject)}</div>
                                   <div class="slot-meta">${teacher ? escapeHtml(getStaffDisplayName(teacher)) : ""} ${slot.room ? "· " + escapeHtml(slot.room) : ""}</div>`
                                : `<span class="slot-empty">${isAdmin ? t("clickToAssign") : t("emptySlotText")}</span>`
                            }
                          </td>
                        `;
                      })
                      .join("")}
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderJournalTab() {
  const isAdmin = canAdminister();
  const allowGrading = canGrade();

  if (state.classes.length === 0) {
    return `
      <div class="empty-state">
        <p>${t("noClasses")}</p>
        ${isAdmin ? `<button type="button" class="btn btn-primary" onclick="openCreateModal('class')">${t("createBtn")}</button>` : ""}
      </div>
    `;
  }

  const weekDates = getWeekDates(state.weekOffset);
  const activeDateObj = weekDates[state.selectedDayIndex] || weekDates[0];
  const activeDateIso = activeDateObj.iso;
  const clsStudents = state.students.filter((st) => st.classId === state.selectedClassId);

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">${t("navJournal")} · ${t("days")[state.selectedDayIndex]} (${activeDateIso})</div>
        <div class="custom-select" id="pageClassDropdown"></div>
      </div>

      <div class="calendar-bar">
        <div class="calendar-week-grid">
          ${weekDates
            .map(
              (dObj, idx) => `
                <div class="cal-day-card ${state.selectedDayIndex === idx ? "active" : ""}" onclick="selectJournalDay(${idx})">
                  <span class="cal-day-name">${t("daysShort")[idx]}</span>
                  <span class="cal-day-num">${dObj.dayNum}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>

      ${
        clsStudents.length === 0
          ? `<p class="muted">${t("noStudents")}</p>`
          : `
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>${t("fullName")}</th>
                    <th>${t("pointsCol")}</th>
                    <th>${t("gradesCol")}</th>
                    <th>${t("attendanceCol")}</th>
                    ${allowGrading ? `<th>${t("actionCol")}</th>` : ""}
                  </tr>
                </thead>
                <tbody>
                  ${clsStudents
                    .map((st) => {
                      const stGrades = state.grades.filter((g) => g.studentId === st.id);
                      const attKey = `${st.id}_${activeDateIso}`;
                      const attStatus = state.attendance[attKey] || "";
                      return `
                        <tr>
                          <td><strong>${escapeHtml(st.name)}</strong></td>
                          <td><span class="points-badge">${getStudentPoints(st)} ${getCoinIcon()}</span></td>
                          <td>
                            <div class="grades-list">
                              ${
                                stGrades.length === 0
                                  ? `<span class="muted">—</span>`
                                  : stGrades
                                      .map(
                                        (g) =>
                                          `<span class="grade-badge ${getGradeClass(g.value)}" title="${escapeHtml(g.subject)}">${g.value} (${escapeHtml(g.subject)})</span>`
                                      )
                                      .join("")
                              }
                            </div>
                          </td>
                          <td>
                            ${
                              allowGrading
                                ? `<div class="att-group">
                                    <button type="button" class="att-btn ${attStatus === "present" ? "active-present" : ""}" onclick="setAttendance('${st.id}', 'present')">${t("present")} (+4 ${getCoinIcon()})</button>
                                    <button type="button" class="att-btn ${attStatus === "late" ? "active-late" : ""}" onclick="setAttendance('${st.id}', 'late')">${t("late")} (+2 ${getCoinIcon()})</button>
                                    <button type="button" class="att-btn ${attStatus === "absent" ? "active-absent" : ""}" onclick="setAttendance('${st.id}', 'absent')">${t("absent")} (0)</button>
                                  </div>`
                                : `<span class="muted">${attStatus ? t(attStatus) : "—"}</span>`
                            }
                          </td>
                          ${
                            allowGrading
                              ? `<td>
                                  <button type="button" class="btn btn-primary btn-sm" onclick="openGradeModal('${st.id}')">${t("writeGrade")}</button>
                                </td>`
                              : ""
                          }
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>
          `
      }
    </div>
  `;
}

function renderShopTab() {
  const isAdmin = canAdminister();
  const user = getActiveUser();
  const isStudent = user.role === "student";
  const studentRecord = isStudent ? state.students.find((s) => s.id === user.id) : null;
  const currentPts = studentRecord ? getStudentPoints(studentRecord) : 0;

  return `
    <div class="card" style="margin-bottom: 18px;">
      <div class="card-header">
        <div>
          <div class="card-title">${t("shopTitle")}</div>
          <div class="muted">${t("shopRuleHint")}</div>
        </div>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          ${
            isStudent
              ? `<span class="points-badge" style="font-size:14px; padding:6px 12px;">${t("yourBalance")}: ${currentPts} ${getCoinIcon("coin-icon-lg")}</span>`
              : user.role === "parent"
              ? (() => {
                  const par = state.parents.find((p) => p.id === user.id);
                  const child = par ? state.students.find((s) => s.id === par.studentId) : null;
                  return child
                    ? `<span class="points-badge" style="font-size:14px; padding:6px 12px;">${escapeHtml(child.name)}: ${getStudentPoints(child)} ${getCoinIcon("coin-icon-lg")}</span>`
                    : "";
                })()
              : `<span class="points-badge" style="font-size:14px; padding:6px 12px;">${t("totalBankLabel")}: ${state.students.reduce((s, st) => s + getStudentPoints(st), 0)} ${getCoinIcon("coin-icon-lg")}</span>`
          }
          ${
            isAdmin
              ? `<button type="button" class="btn btn-primary btn-sm" onclick="openShopItemModal()">${t("addShopItemBtn")}</button>`
              : ""
          }
        </div>
      </div>

      ${
        state.shopItems.length === 0
          ? `<div class="empty-state">
              <p>${t("noShopItems")}</p>
              ${isAdmin ? `<button type="button" class="btn btn-primary" onclick="openShopItemModal()">${t("addShopItemBtn")}</button>` : ""}
            </div>`
          : `<div class="shop-grid">
              ${state.shopItems
                .map((item) => {
                  const canAfford = isStudent && currentPts >= Number(item.price);
                  return `
                    <div class="shop-card">
                      <div>
                        ${
                          item.photo
                            ? `<div class="shop-card-img-wrap">
                                 <img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.title)}" class="shop-card-img" />
                               </div>`
                            : ""
                        }
                        <div class="shop-card-body">
                          <div class="shop-card-title">${escapeHtml(item.title)}</div>
                          ${item.desc ? `<div class="shop-card-desc">${escapeHtml(item.desc)}</div>` : ""}
                        </div>
                      </div>
                      <div class="shop-card-footer">
                        <span class="shop-price">${item.price} ${getCoinIcon("coin-icon-lg")}</span>
                        <div style="display:flex; gap:6px;">
                          ${
                            isStudent
                              ? `<button type="button" class="btn btn-primary btn-sm" ${canAfford ? "" : "disabled"} onclick="buyShopItem('${item.id}')">${
                                  canAfford ? t("buyBtn") : t("notEnoughPts")
                                }</button>`
                              : ""
                          }
                          ${
                            isAdmin
                              ? `<button type="button" class="btn btn-danger-outline btn-sm" onclick="deleteShopItem('${item.id}')">${t("deleteBtn")}</button>`
                              : ""
                          }
                        </div>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>`
      }
    </div>

    ${
      !isStudent && state.students.length > 0
        ? `<div class="card" style="margin-bottom: 18px;">
            <div class="card-header">
              <div class="card-title">${t("studentsBalancesTitle")}</div>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>${t("fullName")}</th>
                    <th>${t("classLabel")}</th>
                    <th>${t("pointsCol")}</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.students
                    .map((st) => {
                      const cls = state.classes.find((c) => c.id === st.classId);
                      return `
                        <tr>
                          <td><strong>${escapeHtml(st.name)}</strong></td>
                          <td>${cls ? escapeHtml(cls.name) : "—"}</td>
                          <td><span class="points-badge">${getStudentPoints(st)} ${getCoinIcon()}</span></td>
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>`
        : ""
    }

    <div class="card">
      <div class="card-header">
        <div class="card-title">${t("purchasesHistory")}</div>
      </div>
      ${
        state.purchases.length === 0
          ? `<p class="muted">${t("noPurchases")}</p>`
          : `<div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>${t("fullName")}</th>
                    <th>${t("shopItemTitleLbl")}</th>
                    <th>${t("pointsCol")}</th>
                    <th>${t("purchasedAt")}</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.purchases
                    .slice()
                    .reverse()
                    .map(
                      (p) => `
                        <tr>
                          <td><strong>${escapeHtml(p.studentName)}</strong></td>
                          <td>${escapeHtml(p.itemTitle)}</td>
                          <td><span class="points-badge">-${p.price} ${getCoinIcon()}</span></td>
                          <td class="muted">${escapeHtml(p.date)}</td>
                        </tr>
                      `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>`
      }
    </div>
  `;
}

let pendingShopPhotoData = "";

window.openShopItemModal = function () {
  if (!canAdminister()) {
    showToast(t("noAccessToast"));
    return;
  }
  pendingShopPhotoData = "";
  document.getElementById("shopItemTitleInput").value = "";
  document.getElementById("shopItemPriceInput").value = "12";
  document.getElementById("shopItemDescInput").value = "";
  const fileInput = document.getElementById("shopItemPhotoInput");
  if (fileInput) fileInput.value = "";
  const preview = document.getElementById("shopItemPhotoPreview");
  if (preview) {
    preview.innerHTML = "";
    preview.classList.add("hidden");
  }
  document.getElementById("shopItemModal").classList.remove("hidden");
};

window.deleteShopItem = function (itemId) {
  if (!canAdminister()) return;
  state.shopItems = state.shopItems.filter((i) => i.id !== itemId);
  saveState();
  renderApp();
  showToast(t("savedToast"));
};

window.buyShopItem = function (itemId) {
  const user = getActiveUser();
  if (user.role !== "student") return;
  const student = state.students.find((s) => s.id === user.id);
  const item = state.shopItems.find((i) => i.id === itemId);
  if (!student || !item) return;

  const currentPts = getStudentPoints(student);
  const price = Number(item.price);
  if (currentPts < price) {
    showToast(t("notEnoughPts"));
    return;
  }

  student.points = currentPts - price;
  state.purchases.push({
    id: "pur_" + Date.now(),
    studentId: student.id,
    studentName: student.name,
    itemId: item.id,
    itemTitle: item.title,
    price,
    date: new Date().toLocaleString()
  });

  saveState();
  renderApp();
  showToast(t("boughtToast"));
};

window.shiftWeek = function (delta) {
  state.weekOffset = delta === 0 ? 0 : state.weekOffset + delta;
  saveState();
  renderApp();
};

window.selectJournalDay = function (dayIdx) {
  state.selectedDayIndex = dayIdx;
  saveState();
  renderApp();
};

window.selectDayAndOpen = function (dayIdx) {
  state.selectedDayIndex = dayIdx;
  saveState();
  renderApp();
  if (!canAdminister()) return;

  const occupied = state.timetable
    .filter((x) => x.classId === state.selectedClassId && x.dayIndex === dayIdx)
    .map((x) => x.lessonNum);
  const nextFree = [1, 2, 3, 4, 5, 6].find((n) => !occupied.includes(n)) || 1;
  openLessonModal(dayIdx, nextFree);
};

window.openThemeModal = function () {
  const body = document.getElementById("themeModalBody");
  const lightThemes = THEMES.filter((th) => th.group === "light");
  const darkThemes = THEMES.filter((th) => th.group === "dark");
  const custom = state.customTheme || { bg: "#1c222d", card: "#252d3b", accent: "#38bdf8" };

  const renderCard = (th) => `
    <button type="button" class="theme-option ${state.theme === th.id ? "active" : ""}" onclick="setTheme('${th.id}')">
      <div class="theme-swatches">
        ${th.colors.map((c) => `<span class="swatch" style="background:${c};"></span>`).join("")}
      </div>
      <div style="font-weight:600; font-size:13.5px;">${escapeHtml(th.label[state.lang] || th.label.ru)}</div>
    </button>
  `;

  body.innerHTML = `
    <div class="theme-section-label">${t("lightThemesGroup")}</div>
    <div class="theme-grid">
      ${lightThemes.map(renderCard).join("")}
    </div>

    <div class="theme-section-label">${t("darkThemesGroup")}</div>
    <div class="theme-grid">
      ${darkThemes.map(renderCard).join("")}
    </div>

    <div class="custom-theme-box">
      <div style="font-weight:700; font-size:14px;">${t("customThemeGroup")}</div>
      <div class="custom-color-row">
        <label class="color-picker-item">
          <span>${t("customBgLabel")}</span>
          <input type="color" id="customBgInput" value="${escapeHtml(custom.bg)}" oninput="previewCustomTheme()" />
        </label>
        <label class="color-picker-item">
          <span>${t("customCardLabel")}</span>
          <input type="color" id="customCardInput" value="${escapeHtml(custom.card)}" oninput="previewCustomTheme()" />
        </label>
        <label class="color-picker-item">
          <span>${t("customAccentLabel")}</span>
          <input type="color" id="customAccentInput" value="${escapeHtml(custom.accent)}" oninput="previewCustomTheme()" />
        </label>
      </div>
      <button type="button" class="btn btn-primary" onclick="saveCustomTheme()">${t("applyCustomThemeBtn")}</button>
    </div>
  `;
  document.getElementById("themeModal").classList.remove("hidden");
};

window.setTheme = function (themeId) {
  state.theme = themeId;
  saveState();
  renderApp();
  openThemeModal();
};

window.previewCustomTheme = function () {
  const bg = document.getElementById("customBgInput")?.value || "#1c222d";
  const card = document.getElementById("customCardInput")?.value || "#252d3b";
  const accent = document.getElementById("customAccentInput")?.value || "#38bdf8";
  applyCustomThemeVars({ bg, card, accent });
};

window.saveCustomTheme = function () {
  const bg = document.getElementById("customBgInput")?.value || "#1c222d";
  const card = document.getElementById("customCardInput")?.value || "#252d3b";
  const accent = document.getElementById("customAccentInput")?.value || "#38bdf8";
  state.customTheme = { bg, card, accent };
  state.theme = "custom";
  saveState();
  renderApp();
  openThemeModal();
  showToast(t("savedToast"));
};

window.openCreateModal = function (tab = "class", preselectClassId = null) {
  if (!canAdminister()) {
    showToast(t("noAccessToast"));
    return;
  }
  state.createModalTab = tab;
  if (preselectClassId) state.selectedClassId = preselectClassId;
  renderCreateModalBody();
  document.getElementById("createModal").classList.remove("hidden");
};

function renderCreateModalBody() {
  document.querySelectorAll(".modal-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.ctab === state.createModalTab);
  });

  const body = document.getElementById("createModalBody");

  if (state.createModalTab === "class") {
    let selectedLeaderId = "";
    body.innerHTML = `
      <form id="createClassForm" class="form-stack">
        <label class="field">
          <span>${t("classNameInput")}</span>
          <input type="text" id="newClassName" required placeholder="8-A" />
        </label>
        <label class="field">
          <span>${t("roomLabel")}</span>
          <input type="text" id="newClassRoom" placeholder="305" />
        </label>
        <div class="field">
          <span>${t("homeroomLabel")}</span>
          <div class="custom-select full-width" id="modalLeaderDropdown"></div>
        </div>

        <div class="divider-box">
          <span class="muted">${t("inlineLeaderHint")}</span>
          <input type="text" id="inlineLeaderName" placeholder="${t("fullName")} (${t("placeholderName")})" />
          <input type="tel" id="inlineLeaderPhone" placeholder="${t("phoneOptional")}" />
          <input type="text" id="inlineLeaderSubject" placeholder="${t("subjectLabel")} (${t("placeholderSubject")})" />
          <input type="text" id="inlineLeaderRoom" placeholder="${t("roomLabel")} (204)" />
        </div>

        <button type="submit" class="btn btn-primary">${t("save")}</button>
      </form>
    `;

    const leaderOpts = [
      { value: "", label: t("selectFromList") },
      ...state.staff.map((s) => ({ value: s.id, label: getStaffDisplayName(s), sub: s.room || "" }))
    ];
    const renderLeaderSelect = () =>
      renderCustomSelect(document.getElementById("modalLeaderDropdown"), leaderOpts, selectedLeaderId, (v) => {
        selectedLeaderId = v;
        renderLeaderSelect();
      });
    renderLeaderSelect();

    document.getElementById("createClassForm").onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById("newClassName").value.trim();
      const room = document.getElementById("newClassRoom").value.trim();
      let leaderId = selectedLeaderId;

      const inlineName = document.getElementById("inlineLeaderName").value.trim();
      if (inlineName) {
        const newStaffId = "stf_" + Date.now();
        state.staff.push({
          id: newStaffId,
          name: inlineName,
          phone: document.getElementById("inlineLeaderPhone").value.trim(),
          role: "homeroom",
          subject: document.getElementById("inlineLeaderSubject").value.trim(),
          room: document.getElementById("inlineLeaderRoom").value.trim()
        });
        leaderId = newStaffId;
      }

      const newClassId = "cls_" + Date.now();
      state.classes.push({ id: newClassId, name, room, homeroomId: leaderId || null });
      state.selectedClassId = newClassId;
      saveState();
      closeModal("createModal");
      renderApp();
      showToast(t("savedToast"));
    };
  } else if (state.createModalTab === "staff") {
    let selectedRole = "teacher";
    body.innerHTML = `
      <form id="createStaffForm" class="form-stack">
        <div class="field">
          <span>${t("roleLabel")}</span>
          <div class="custom-select full-width" id="modalRoleDropdown"></div>
        </div>
        <label class="field">
          <span>${t("fullName")}</span>
          <input type="text" id="newStaffName" placeholder="${t("placeholderName")}" required />
        </label>
        <label class="field">
          <span>${t("phoneOptional")}</span>
          <input type="tel" id="newStaffPhone" placeholder="${t("phonePlaceholder")}" />
        </label>
        <label class="field">
          <span>${t("subjectLabel")}</span>
          <input type="text" id="newStaffSubject" placeholder="${t("placeholderSubject")}" />
        </label>
        <label class="field">
          <span>${t("roomLabel")}</span>
          <input type="text" id="newStaffRoom" placeholder="302" />
        </label>
        <button type="submit" class="btn btn-primary">${t("save")}</button>
      </form>
    `;

    const roleOpts = [
      { value: "teacher", label: t("roleTeacher") },
      { value: "homeroom", label: t("roleHomeroom") },
      { value: "director", label: t("roleDirector") }
    ];
    const renderRoleSel = () =>
      renderCustomSelect(document.getElementById("modalRoleDropdown"), roleOpts, selectedRole, (v) => {
        selectedRole = v;
        renderRoleSel();
      });
    renderRoleSel();

    document.getElementById("createStaffForm").onsubmit = (e) => {
      e.preventDefault();
      state.staff.push({
        id: "stf_" + Date.now(),
        role: selectedRole,
        name: document.getElementById("newStaffName").value.trim(),
        phone: document.getElementById("newStaffPhone").value.trim(),
        subject: document.getElementById("newStaffSubject").value.trim(),
        room: document.getElementById("newStaffRoom").value.trim()
      });
      saveState();
      closeModal("createModal");
      renderApp();
      showToast(t("savedToast"));
    };
  } else if (state.createModalTab === "student") {
    if (state.classes.length === 0) {
      body.innerHTML = `<p class="muted">${t("noClasses")}</p>`;
      return;
    }
    let selectedCls = state.selectedClassId || state.classes[0].id;
    body.innerHTML = `
      <form id="createStudentForm" class="form-stack">
        <div class="field">
          <span>${t("classLabel")}</span>
          <div class="custom-select full-width" id="modalStudentClassDropdown"></div>
        </div>
        <label class="field">
          <span>${t("fullName")}</span>
          <input type="text" id="newStudentName" placeholder="${t("placeholderStudent")}" required />
        </label>
        <label class="field">
          <span>${t("phoneOptional")}</span>
          <input type="tel" id="newStudentPhone" placeholder="${t("phonePlaceholder")}" />
        </label>
        <button type="submit" class="btn btn-primary">${t("save")}</button>
      </form>
    `;

    const clsOpts = state.classes.map((c) => ({ value: c.id, label: c.name }));
    const renderClsSel = () =>
      renderCustomSelect(document.getElementById("modalStudentClassDropdown"), clsOpts, selectedCls, (v) => {
        selectedCls = v;
        renderClsSel();
      });
    renderClsSel();

    document.getElementById("createStudentForm").onsubmit = (e) => {
      e.preventDefault();
      state.students.push({
        id: "stu_" + Date.now(),
        classId: selectedCls,
        name: document.getElementById("newStudentName").value.trim(),
        phone: document.getElementById("newStudentPhone").value.trim(),
        code: state.students.length + 1,
        points: 0
      });
      saveState();
      closeModal("createModal");
      renderApp();
      showToast(t("savedToast"));
    };
  } else if (state.createModalTab === "parent") {
    let boundStudentId = "";
    body.innerHTML = `
      <form id="createParentForm" class="form-stack">
        <label class="field">
          <span>${t("fullName")}</span>
          <input type="text" id="newParentName" placeholder="${t("placeholderParent")}" required />
        </label>
        <label class="field">
          <span>${t("phoneOptional")}</span>
          <input type="tel" id="newParentPhone" placeholder="${t("phonePlaceholder")}" />
        </label>
        <div class="field">
          <span>${t("studentLabel")}</span>
          <div class="custom-select full-width" id="modalParentStudentDropdown"></div>
        </div>
        <button type="submit" class="btn btn-primary">${t("save")}</button>
      </form>
    `;

    const stOpts = [
      { value: "", label: t("noStudentBound") },
      ...state.students.map((st) => {
        const cls = state.classes.find((c) => c.id === st.classId);
        return { value: st.id, label: st.name, sub: cls ? cls.name : "" };
      })
    ];
    const renderStSel = () =>
      renderCustomSelect(document.getElementById("modalParentStudentDropdown"), stOpts, boundStudentId, (v) => {
        boundStudentId = v;
        renderStSel();
      });
    renderStSel();

    document.getElementById("createParentForm").onsubmit = (e) => {
      e.preventDefault();
      state.parents.push({
        id: "par_" + Date.now(),
        name: document.getElementById("newParentName").value.trim(),
        phone: document.getElementById("newParentPhone").value.trim(),
        studentId: boundStudentId || null
      });
      saveState();
      closeModal("createModal");
      renderApp();
      showToast(t("savedToast"));
    };
  }
}

window.openEditNameModal = function () {
  if (!canAdminister()) return;
  const user = getActiveUser();
  document.getElementById("editNameInput").value = getStaffDisplayName(user);
  document.getElementById("editPhoneInput").value = user.phone || "";
  document.getElementById("editSubjectInput").value = getStaffDisplaySubject(user);
  document.getElementById("editRoomInput").value = user.room || "";
  document.getElementById("editNameModal").classList.remove("hidden");
};

let currentLessonTeacherId = "";

window.openLessonModal = function (dayIdx, lessonNum) {
  if (!canAdminister()) return;
  const days = t("days");
  const cls = state.classes.find((c) => c.id === state.selectedClassId);
  const existing = state.timetable.find(
    (item) =>
      item.classId === state.selectedClassId &&
      item.dayIndex === dayIdx &&
      item.lessonNum === lessonNum
  );

  document.getElementById("lessonDayInput").value = dayIdx;
  document.getElementById("lessonNumInput").value = lessonNum;
  document.getElementById("lessonSlotInfo").textContent = `${t("classLabel")} ${cls ? cls.name : ""} · ${days[dayIdx]} · ${t("lessonNum")} #${lessonNum}`;

  document.getElementById("lessonSubjectInput").value = existing ? existing.subject : "";
  document.getElementById("lessonRoomInput").value = existing ? existing.room || "" : "";
  currentLessonTeacherId = existing ? existing.teacherId || "" : "";

  const teacherOpts = [
    { value: "", label: "—" },
    ...state.staff.map((s) => ({
      value: s.id,
      label: getStaffDisplayName(s),
      sub: getStaffDisplaySubject(s)
    }))
  ];

  const renderTeacherSel = () =>
    renderCustomSelect(document.getElementById("lessonTeacherDropdown"), teacherOpts, currentLessonTeacherId, (val) => {
      currentLessonTeacherId = val;
      const selectedTeacher = state.staff.find((s) => s.id === val);
      if (selectedTeacher) {
        const subj = getStaffDisplaySubject(selectedTeacher);
        if (!document.getElementById("lessonSubjectInput").value && subj) {
          document.getElementById("lessonSubjectInput").value = subj;
        }
        if (!document.getElementById("lessonRoomInput").value && selectedTeacher.room) {
          document.getElementById("lessonRoomInput").value = selectedTeacher.room;
        }
      }
      renderTeacherSel();
    });

  renderTeacherSel();
  document.getElementById("lessonModal").classList.remove("hidden");
};

window.openGradeModal = function (studentId) {
  if (!canGrade()) return;
  const student = state.students.find((s) => s.id === studentId);
  const user = getActiveUser();
  const userSubj = getStaffDisplaySubject(user);
  document.getElementById("gradeStudentId").value = studentId;
  document.getElementById("gradeStudentInfo").textContent = student ? student.name : "";
  document.getElementById("gradeSubjectInput").value = user.isDefaultDirector ? "" : userSubj;
  document.getElementById("gradeValueInput").value = "";
  document.getElementById("gradeNoteInput").value = "";
  updateGradePreview("");
  document.getElementById("gradeModal").classList.remove("hidden");
};

window.setAttendance = function (studentId, status) {
  if (!canGrade()) return;
  const weekDates = getWeekDates(state.weekOffset);
  const activeDateIso = (weekDates[state.selectedDayIndex] || weekDates[0]).iso;
  const attKey = `${studentId}_${activeDateIso}`;
  const prevStatus = state.attendance[attKey] || "";

  if (prevStatus === status) return;

  state.attendance[attKey] = status;

  const student = state.students.find((s) => s.id === studentId);
  if (student) {
    const prevPts = ATTENDANCE_POINTS[prevStatus] ?? 0;
    const newPts = ATTENDANCE_POINTS[status] ?? 0;
    const diff = newPts - prevPts;

    student.points = Math.max(0, getStudentPoints(student) + diff);

    if (diff > 0) {
      showToast(t("pointsAddedToast").replace("{pts}", diff));
    } else if (diff < 0) {
      showToast(t("pointsChangedToast").replace("{diff}", diff));
    }
  }

  saveState();
  renderApp();
};

function updateGradePreview(rawVal) {
  const preview = document.getElementById("gradePreview");
  preview.className = "grade-preview";
  if (rawVal === "" || isNaN(Number(rawVal))) {
    preview.textContent = "—";
    return;
  }
  const num = Math.max(0, Math.min(10, Number(rawVal)));
  preview.textContent = num;
  preview.classList.add(getGradeClass(num));
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
  if (id === "themeModal") {
    applyActiveTheme();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.onclick = () => {
      state.lang = btn.dataset.lang;
      saveState();
      renderApp();
    };
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.onclick = () => {
      state.activeTab = btn.dataset.tab;
      saveState();
      renderApp();
    };
  });

  document.getElementById("fullscreenBtn").onclick = () => {
    const tg = window.Telegram?.WebApp;
    if (tg && typeof tg.requestFullscreen === "function") {
      if (tg.isFullscreen && typeof tg.exitFullscreen === "function") {
        tg.exitFullscreen();
      } else {
        tg.requestFullscreen();
      }
      setTimeout(applyTranslations, 250);
      return;
    }
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  document.addEventListener("fullscreenchange", applyTranslations);
  window.Telegram?.WebApp?.onEvent?.("fullscreenChanged", applyTranslations);

  document.getElementById("openThemeBtn").onclick = () => openThemeModal();
  document.getElementById("editNameBtn").onclick = () => openEditNameModal();
  document.getElementById("openCreateBtn").onclick = () => openCreateModal("class");

  document.getElementById("resetAllBtn").onclick = () => {
    if (!canAdminister()) return;
    if (confirm(t("resetConfirm"))) {
      const keepLang = state.lang;
      const keepTheme = state.theme;
      const keepCustom = state.customTheme;
      state = getInitialState();
      state.lang = keepLang;
      state.theme = keepTheme;
      state.customTheme = keepCustom;
      saveState();
      renderApp();
    }
  };

  document.querySelectorAll(".modal-tab").forEach((btn) => {
    btn.onclick = () => {
      state.createModalTab = btn.dataset.ctab;
      renderCreateModalBody();
    };
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.onclick = () => closeModal(btn.dataset.close);
  });

  document.getElementById("editNameForm").onsubmit = (e) => {
    e.preventDefault();
    if (!canAdminister()) return;
    const user = getActiveUser();
    user.name = document.getElementById("editNameInput").value.trim();
    user.phone = document.getElementById("editPhoneInput").value.trim();
    user.subject = document.getElementById("editSubjectInput").value.trim();
    user.room = document.getElementById("editRoomInput").value.trim();
    user.isDefaultDirector = false;
    saveState();
    closeModal("editNameModal");
    renderApp();
    showToast(t("savedToast"));
  };

  document.getElementById("lessonForm").onsubmit = (e) => {
    e.preventDefault();
    if (!canAdminister()) return;
    const dayIndex = Number(document.getElementById("lessonDayInput").value);
    const lessonNum = Number(document.getElementById("lessonNumInput").value);
    const subject = document.getElementById("lessonSubjectInput").value.trim();
    const room = document.getElementById("lessonRoomInput").value.trim();

    state.timetable = state.timetable.filter(
      (item) =>
        !(
          item.classId === state.selectedClassId &&
          item.dayIndex === dayIndex &&
          item.lessonNum === lessonNum
        )
    );
    state.timetable.push({
      classId: state.selectedClassId,
      dayIndex,
      lessonNum,
      subject,
      teacherId: currentLessonTeacherId,
      room
    });

    saveState();
    closeModal("lessonModal");
    renderApp();
    showToast(t("savedToast"));
  };

  document.getElementById("deleteLessonBtn").onclick = () => {
    if (!canAdminister()) return;
    const dayIndex = Number(document.getElementById("lessonDayInput").value);
    const lessonNum = Number(document.getElementById("lessonNumInput").value);
    state.timetable = state.timetable.filter(
      (item) =>
        !(
          item.classId === state.selectedClassId &&
          item.dayIndex === dayIndex &&
          item.lessonNum === lessonNum
        )
    );
    saveState();
    closeModal("lessonModal");
    renderApp();
  };

  document.getElementById("gradeValueInput").oninput = (e) => updateGradePreview(e.target.value);

  document.getElementById("gradeForm").onsubmit = (e) => {
    e.preventDefault();
    if (!canGrade()) return;
    const studentId = document.getElementById("gradeStudentId").value;
    const subject = document.getElementById("gradeSubjectInput").value.trim();
    const value = Number(document.getElementById("gradeValueInput").value);
    const note = document.getElementById("gradeNoteInput").value.trim();

    if (isNaN(value) || value < 0 || value > 10) return;

    state.grades.push({
      id: "grd_" + Date.now(),
      studentId,
      subject,
      value,
      note
    });

    saveState();
    closeModal("gradeModal");
    renderApp();
    showToast(t("savedToast"));
  };

  const shopPhotoInput = document.getElementById("shopItemPhotoInput");
  if (shopPhotoInput) {
    shopPhotoInput.onchange = async (e) => {
      const file = e.target.files?.[0];
      const preview = document.getElementById("shopItemPhotoPreview");
      if (!file) {
        pendingShopPhotoData = "";
        preview.innerHTML = "";
        preview.classList.add("hidden");
        return;
      }
      pendingShopPhotoData = await compressImageFile(file);
      if (pendingShopPhotoData) {
        preview.innerHTML = `<img src="${pendingShopPhotoData}" alt="Preview" />`;
        preview.classList.remove("hidden");
      }
    };
  }

  document.getElementById("shopItemForm").onsubmit = (e) => {
    e.preventDefault();
    if (!canAdminister()) return;
    const title = document.getElementById("shopItemTitleInput").value.trim();
    const price = Math.max(1, Math.round(Number(document.getElementById("shopItemPriceInput").value)));
    const desc = document.getElementById("shopItemDescInput").value.trim();

    if (!title || isNaN(price)) return;

    state.shopItems.push({
      id: "shp_" + Date.now(),
      title,
      price,
      desc,
      photo: pendingShopPhotoData || ""
    });

    pendingShopPhotoData = "";
    saveState();
    closeModal("shopItemModal");
    renderApp();
    showToast(t("savedToast"));
  };

  if (API_BASE_URL && API_BASE_URL.startsWith("https://")) {
    fetch(`${API_BASE_URL}/api/state`)
      .then((r) => r.json())
      .then((remote) => {
        if (remote && Array.isArray(remote.staff) && remote.staff.length > 0) {
          state = { ...state, ...remote };
          if (!Array.isArray(state.shopItems)) state.shopItems = [];
          if (!Array.isArray(state.purchases)) state.purchases = [];
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          renderApp();
        }
      })
      .catch(() => {});
  }

  renderApp();
});
