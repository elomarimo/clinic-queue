/* VQ shared core: Firebase config, business types, Arabic/English text, helpers */
(function () {
  'use strict';

  var CONFIG = {
    apiKey: 'AIzaSyCKci-05hfyF9JBJPqDiekcaaxy3EEiVFw',
    authDomain: 'vq-platform.firebaseapp.com',
    databaseURL: 'https://vq-platform-default-rtdb.europe-west1.firebasedatabase.app',
    projectId: 'vq-platform',
    storageBucket: 'vq-platform.firebasestorage.app',
    messagingSenderId: '48479241029',
    appId: '1:48479241029:web:fd66937912dc24be71342c'
  };

  /* Business type templates. perTeam = each staff member has their own line. */
  var TYPES = {
    restaurant: {
      icon: '🍔', perTeam: false, ticketMode: 'manual', prefix: '', brand: '#1B2BA6', accent: '#E3101C',
      label: { en: 'Restaurant', ar: 'مطعم' },
      terms: {
        en: { customer: 'Customer', customers: 'customers', ticket: 'Order number', team: 'Staff', service: 'Order type', place: 'the counter' },
        ar: { customer: 'الزبون', customers: 'زبائن', ticket: 'رقم الطلب', team: 'الموظف', service: 'نوع الطلب', place: 'الكاونتر' }
      },
      services: [
        { en: 'Dine-in', ar: 'داخل المطعم', min: 10 },
        { en: 'Takeaway', ar: 'سفري', min: 8 }
      ]
    },
    clinic: {
      icon: '🩺', perTeam: true, ticketMode: 'auto', prefix: 'A', brand: '#0F6E6E', accent: '#E0663B',
      label: { en: 'Clinic', ar: 'عيادة' },
      terms: {
        en: { customer: 'Patient', customers: 'patients', ticket: 'Ticket', team: 'Doctor', service: 'Visit type', place: 'the clinic room' },
        ar: { customer: 'المريض', customers: 'مرضى', ticket: 'رقم التذكرة', team: 'الطبيب', service: 'نوع الزيارة', place: 'غرفة الكشف' }
      },
      services: [
        { en: 'Consultation', ar: 'كشف', min: 15 },
        { en: 'Follow-up', ar: 'متابعة', min: 10 },
        { en: 'Procedure', ar: 'إجراء', min: 25 }
      ]
    },
    spa: {
      icon: '💆', perTeam: true, ticketMode: 'auto', prefix: 'S', brand: '#5B4A7A', accent: '#C9A46A',
      label: { en: 'Spa', ar: 'سبا' },
      terms: {
        en: { customer: 'Client', customers: 'clients', ticket: 'Ticket', team: 'Therapist', service: 'Service', place: 'your therapist' },
        ar: { customer: 'العميل', customers: 'عملاء', ticket: 'رقم التذكرة', team: 'المعالج', service: 'الخدمة', place: 'المعالج' }
      },
      services: [
        { en: 'Massage', ar: 'تدليك', min: 60 },
        { en: 'Facial', ar: 'تنظيف بشرة', min: 45 },
        { en: 'Moroccan bath', ar: 'حمام مغربي', min: 60 }
      ]
    },
    beauty: {
      icon: '💅', perTeam: true, ticketMode: 'auto', prefix: 'B', brand: '#9C2F5E', accent: '#E8A33D',
      label: { en: 'Beauty center', ar: 'مركز تجميل' },
      terms: {
        en: { customer: 'Client', customers: 'clients', ticket: 'Ticket', team: 'Specialist', service: 'Service', place: 'your specialist' },
        ar: { customer: 'العميل', customers: 'عملاء', ticket: 'رقم التذكرة', team: 'المختص', service: 'الخدمة', place: 'المختص' }
      },
      services: [
        { en: 'Haircut', ar: 'قص شعر', min: 30 },
        { en: 'Hair styling', ar: 'تصفيف شعر', min: 45 },
        { en: 'Nails', ar: 'أظافر', min: 40 },
        { en: 'Makeup', ar: 'مكياج', min: 60 }
      ]
    }
  };

  var STR = {
    en: {
      loading: 'Loading…',
      langSwitch: 'العربية',
      poweredBy: 'Powered by',
      // customer
      bizNotFound: 'This page link is not valid',
      bizNotFoundSub: 'Scan the QR code at the business again, or ask the staff for the link.',
      bizOff: 'Queue tracking is not available right now',
      bizOffSub: 'Please ask the staff for your turn.',
      trackTitle: 'Track your turn',
      trackSub: 'Enter your {ticket} to see your place in the line and the estimated wait.',
      yourTicket: 'Your {ticket}',
      checkPosition: 'Check my turn',
      viewGeneral: 'View the whole queue',
      notFound: 'We could not find this number in the queue. Check it and try again.',
      enterTicket: 'Enter your {ticket} first.',
      aheadOfYou: 'ahead of you',
      estWait: 'estimated wait',
      minutes: 'min',
      youAreNext: 'You are next',
      stWaiting: 'Waiting',
      stCalled: "It's your turn — please go to {place}",
      stCalledTeam: "It's your turn — please go to {name}",
      nowServing: 'Now serving',
      waitingList: 'Waiting',
      nobody: 'No one yet',
      emptyQueue: 'The queue is empty',
      keepOpen: 'Keep this page open. Your phone will beep and vibrate when your turn comes.',
      trackOther: 'Track another number',
      doneTitle: 'Thank you!',
      doneSub: 'Your turn is complete. We hope to see you again.',
      back: 'Back',
      yourTurn: "It's your turn!",
      waitingCount: 'waiting',
      upNext: 'Up next',
      // auth
      signInTitle: 'Staff sign in',
      ownerSignInTitle: 'VQ owner sign in',
      email: 'Email',
      password: 'Password',
      signIn: 'Sign in',
      signOut: 'Sign out',
      wrongLogin: 'Wrong email or password.',
      noBiz: 'This account is not linked to any business. Ask VQ support to link it.',
      notOwner: 'This account does not have owner access.',
      // admin
      tabQueue: 'Queue',
      tabHistory: 'History',
      tabReports: 'Monthly report',
      tabSettings: 'Settings',
      waitingStat: 'Waiting',
      servingStat: 'Now serving',
      servedToday: 'Served today',
      avgWaitStat: 'Avg. wait (min)',
      queueTitle: 'Queue',
      resetQueue: 'Reset queue',
      resetConfirm: 'Clear everyone from the queue and restart numbering? Finished visits stay in History.',
      queueEmpty: 'The queue is empty. Add a {customer} to get started.',
      colTicket: '{ticket}',
      colName: 'Name',
      colService: '{service}',
      colTeam: '{team}',
      colWaited: 'Waited',
      colStatus: 'Status',
      colActions: '',
      actCall: 'Call',
      actRecall: 'Call again',
      actDone: 'Done',
      actSkip: 'No-show',
      actQr: 'QR',
      callNext: 'Call next',
      noOneWaiting: 'No one is waiting.',
      addTitle: 'Add {customer}',
      nameOptional: 'Name (optional)',
      ticketManual: '{ticket} (from receipt)',
      ticketAuto: '{ticket} is given automatically',
      phoneOptional: 'Phone (optional)',
      addressOptional: 'Address (optional)',
      noteOptional: 'Note (optional)',
      anyTeam: 'Any',
      vip: 'Priority',
      addToQueue: 'Add to queue',
      ticketRequired: 'Enter the {ticket} from the receipt.',
      ticketDup: 'This {ticket} is already in the queue.',
      added: 'Added {tk}',
      guest: 'Guest',
      customerQr: 'Customer QR code',
      qrHelp: 'Customers scan this to follow their turn on their phone.',
      openCustomer: 'Open customer page',
      openDisplay: 'Open TV display',
      printQr: 'Print QR',
      scanToTrack: 'Scan to track your turn',
      ticketQrTitle: 'QR for {tk}',
      ticketQrHelp: 'The {customer} scans this to follow this exact {ticket}.',
      close: 'Close',
      lockTitle: 'This account is paused',
      lockSub: 'The subscription has ended or was turned off. Contact VQ to reactivate it. Nothing can be added until then.',
      historyDate: 'Date',
      colJoined: 'Joined',
      colCalled: 'Called',
      colFinished: 'Finished',
      colResult: 'Result',
      resDone: 'Done',
      resSkip: 'No-show',
      historyEmpty: 'No finished visits on this day.',
      reportMonth: 'Month',
      totalServed: 'Served',
      totalSkipped: 'No-shows',
      busiestHour: 'Busiest hour',
      topCustomers: 'Top {customers}',
      colRank: '#',
      colPhone: 'Phone',
      colVisits: 'Visits',
      colFirst: 'First visit',
      colLast: 'Last visit',
      exportCsv: 'Export CSV',
      reportEmpty: 'No visits recorded in this month.',
      reportNote: 'Visits are grouped by phone number, or by name when there is no phone. Guests without either are not listed.',
      // settings
      sBusiness: 'Business',
      sNameEn: 'Name in English',
      sNameAr: 'Name in Arabic',
      sLogo: 'Logo',
      sLogoPick: 'Choose image',
      sBrand: 'Main color',
      sAccent: 'Button color',
      sLang: 'Default language for customers',
      sTicketMode: 'Ticket numbers',
      sTicketManual: 'Typed by staff (from POS receipt)',
      sTicketAuto: 'Automatic',
      sPrefix: 'Letter before the number',
      sPerTeam: 'Each {team} has a separate line',
      sServices: '{service} options',
      sSvcEn: 'English',
      sSvcAr: 'Arabic',
      sSvcMin: 'Minutes',
      sAdd: 'Add',
      sRemove: 'Remove',
      sTeam: '{team} list',
      sTeamName: 'Name',
      sTeamOn: 'Working today',
      sSave: 'Save settings',
      saved: 'Saved',
      saveFailed: 'Could not save. Check your connection and try again.',
      actionFailed: 'That did not go through. Check your connection and try again.',
      managerOnly: 'Only the manager can change settings.',
      // super
      superTitle: 'VQ owner',
      businesses: 'Businesses',
      newBusiness: 'New business',
      bType: 'Business type',
      bSlug: 'Link name',
      bSlugHelp: 'Lowercase letters, numbers and dashes. Customers see it in the link.',
      bPaidUntil: 'Paid until',
      bManagerEmail: 'Manager email',
      bManagerPassword: 'Manager password (at least 6 characters)',
      bCreate: 'Create business',
      bCreated: 'Business created',
      bSlugTaken: 'This link name is already used.',
      bSlugBad: 'Use lowercase letters, numbers and dashes only.',
      bNeedName: 'Enter the business name.',
      bEmailUsed: 'This email already has a VQ login.',
      bWeakPw: 'The password must be at least 6 characters.',
      bActive: 'Active',
      bOff: 'Off',
      bExpired: 'Expired',
      bTurnOff: 'Turn off',
      bTurnOn: 'Turn on',
      bAddMonth: '+1 month',
      bLogins: 'Logins',
      bAddLogin: 'Add login',
      bRemoveAccess: 'Remove access',
      roleManager: 'Manager',
      roleStaff: 'Staff',
      bOpenAdmin: 'Open admin',
      noBusinesses: 'No businesses yet. Create the first one.',
      loginAdded: 'Login added',
      removeAccessConfirm: 'Remove this login’s access?'
    },
    ar: {
      loading: 'جارٍ التحميل…',
      langSwitch: 'English',
      poweredBy: 'مدعوم من',
      bizNotFound: 'هذا الرابط غير صحيح',
      bizNotFoundSub: 'امسح رمز QR مرة أخرى، أو اطلب الرابط من الموظفين.',
      bizOff: 'متابعة الدور غير متاحة الآن',
      bizOffSub: 'يرجى سؤال الموظفين عن دورك.',
      trackTitle: 'تابع دورك',
      trackSub: 'أدخل {ticket} لمعرفة ترتيبك في الطابور ووقت الانتظار المتوقع.',
      yourTicket: '{ticket}',
      checkPosition: 'اعرف دوري',
      viewGeneral: 'عرض الطابور كاملاً',
      notFound: 'لم نجد هذا الرقم في الطابور. تأكد منه وحاول مرة أخرى.',
      enterTicket: 'أدخل {ticket} أولاً.',
      aheadOfYou: 'قبلك',
      estWait: 'الانتظار المتوقع',
      minutes: 'دقيقة',
      youAreNext: 'أنت التالي',
      stWaiting: 'في الانتظار',
      stCalled: 'جاء دورك — تفضل إلى {place}',
      stCalledTeam: 'جاء دورك — تفضل إلى {name}',
      nowServing: 'الدور الحالي',
      waitingList: 'في الانتظار',
      nobody: 'لا أحد بعد',
      emptyQueue: 'الطابور فارغ',
      keepOpen: 'أبقِ هذه الصفحة مفتوحة. سيصدر هاتفك صوتاً ويهتز عندما يأتي دورك.',
      trackOther: 'تابع رقماً آخر',
      doneTitle: 'شكراً لك!',
      doneSub: 'انتهى دورك. نتمنى رؤيتك مرة أخرى.',
      back: 'رجوع',
      yourTurn: 'جاء دورك!',
      waitingCount: 'في الانتظار',
      upNext: 'التالي',
      signInTitle: 'دخول الموظفين',
      ownerSignInTitle: 'دخول مالك VQ',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      signIn: 'دخول',
      signOut: 'خروج',
      wrongLogin: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
      noBiz: 'هذا الحساب غير مربوط بأي نشاط. اطلب من دعم VQ ربطه.',
      notOwner: 'هذا الحساب لا يملك صلاحية المالك.',
      tabQueue: 'الطابور',
      tabHistory: 'السجل',
      tabReports: 'التقرير الشهري',
      tabSettings: 'الإعدادات',
      waitingStat: 'في الانتظار',
      servingStat: 'الدور الحالي',
      servedToday: 'تمت خدمتهم اليوم',
      avgWaitStat: 'متوسط الانتظار (دقيقة)',
      queueTitle: 'الطابور',
      resetQueue: 'تصفير الطابور',
      resetConfirm: 'مسح الجميع من الطابور وإعادة الترقيم؟ الزيارات المنتهية تبقى في السجل.',
      queueEmpty: 'الطابور فارغ. أضف {customer} للبدء.',
      colTicket: '{ticket}',
      colName: 'الاسم',
      colService: '{service}',
      colTeam: '{team}',
      colWaited: 'الانتظار',
      colStatus: 'الحالة',
      colActions: '',
      actCall: 'نداء',
      actRecall: 'نداء مجدداً',
      actDone: 'تم',
      actSkip: 'لم يحضر',
      actQr: 'QR',
      callNext: 'نداء التالي',
      noOneWaiting: 'لا أحد في الانتظار.',
      addTitle: 'إضافة {customer}',
      nameOptional: 'الاسم (اختياري)',
      ticketManual: '{ticket} (من الإيصال)',
      ticketAuto: 'يُعطى {ticket} تلقائياً',
      phoneOptional: 'الهاتف (اختياري)',
      addressOptional: 'العنوان (اختياري)',
      noteOptional: 'ملاحظة (اختياري)',
      anyTeam: 'أي أحد',
      vip: 'أولوية',
      addToQueue: 'إضافة إلى الطابور',
      ticketRequired: 'أدخل {ticket} من الإيصال.',
      ticketDup: 'هذا الرقم موجود في الطابور بالفعل.',
      added: 'تمت إضافة {tk}',
      guest: 'ضيف',
      customerQr: 'رمز QR للزبائن',
      qrHelp: 'يمسح الزبائن هذا الرمز لمتابعة دورهم من هواتفهم.',
      openCustomer: 'فتح صفحة الزبون',
      openDisplay: 'فتح شاشة العرض',
      printQr: 'طباعة QR',
      scanToTrack: 'امسح الرمز لمتابعة دورك',
      ticketQrTitle: 'رمز QR للرقم {tk}',
      ticketQrHelp: 'يمسح {customer} هذا الرمز لمتابعة هذا الرقم تحديداً.',
      close: 'إغلاق',
      lockTitle: 'هذا الحساب متوقف',
      lockSub: 'انتهى الاشتراك أو تم إيقافه. تواصل مع VQ لإعادة تفعيله. لا يمكن إضافة أحد حتى ذلك الحين.',
      historyDate: 'التاريخ',
      colJoined: 'وقت الدخول',
      colCalled: 'وقت النداء',
      colFinished: 'وقت الانتهاء',
      colResult: 'النتيجة',
      resDone: 'تم',
      resSkip: 'لم يحضر',
      historyEmpty: 'لا توجد زيارات منتهية في هذا اليوم.',
      reportMonth: 'الشهر',
      totalServed: 'تمت خدمتهم',
      totalSkipped: 'لم يحضروا',
      busiestHour: 'أكثر ساعة ازدحاماً',
      topCustomers: 'أكثر ال{customers} زيارة',
      colRank: '#',
      colPhone: 'الهاتف',
      colVisits: 'الزيارات',
      colFirst: 'أول زيارة',
      colLast: 'آخر زيارة',
      exportCsv: 'تصدير CSV',
      reportEmpty: 'لا توجد زيارات مسجلة في هذا الشهر.',
      reportNote: 'تُجمع الزيارات حسب رقم الهاتف، أو حسب الاسم عند عدم وجود هاتف. الضيوف بدون اسم أو هاتف لا يظهرون.',
      sBusiness: 'النشاط',
      sNameEn: 'الاسم بالإنجليزية',
      sNameAr: 'الاسم بالعربية',
      sLogo: 'الشعار',
      sLogoPick: 'اختر صورة',
      sBrand: 'اللون الرئيسي',
      sAccent: 'لون الأزرار',
      sLang: 'اللغة الافتراضية للزبائن',
      sTicketMode: 'أرقام التذاكر',
      sTicketManual: 'يكتبها الموظف (من إيصال نقطة البيع)',
      sTicketAuto: 'تلقائية',
      sPrefix: 'الحرف قبل الرقم',
      sPerTeam: 'لكل {team} طابور خاص',
      sServices: 'خيارات {service}',
      sSvcEn: 'بالإنجليزية',
      sSvcAr: 'بالعربية',
      sSvcMin: 'الدقائق',
      sAdd: 'إضافة',
      sRemove: 'حذف',
      sTeam: 'قائمة {team}',
      sTeamName: 'الاسم',
      sTeamOn: 'يعمل اليوم',
      sSave: 'حفظ الإعدادات',
      saved: 'تم الحفظ',
      saveFailed: 'تعذر الحفظ. تحقق من الاتصال وحاول مرة أخرى.',
      actionFailed: 'لم تتم العملية. تحقق من الاتصال وحاول مرة أخرى.',
      managerOnly: 'المدير فقط يمكنه تغيير الإعدادات.',
      superTitle: 'مالك VQ',
      businesses: 'الأنشطة',
      newBusiness: 'نشاط جديد',
      bType: 'نوع النشاط',
      bSlug: 'اسم الرابط',
      bSlugHelp: 'حروف إنجليزية صغيرة وأرقام وشرطات. يظهر للزبائن في الرابط.',
      bPaidUntil: 'مدفوع حتى',
      bManagerEmail: 'بريد المدير',
      bManagerPassword: 'كلمة مرور المدير (6 أحرف على الأقل)',
      bCreate: 'إنشاء النشاط',
      bCreated: 'تم إنشاء النشاط',
      bSlugTaken: 'اسم الرابط مستخدم بالفعل.',
      bSlugBad: 'استخدم حروفاً إنجليزية صغيرة وأرقاماً وشرطات فقط.',
      bNeedName: 'أدخل اسم النشاط.',
      bEmailUsed: 'هذا البريد لديه حساب VQ بالفعل.',
      bWeakPw: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.',
      bActive: 'فعّال',
      bOff: 'متوقف',
      bExpired: 'منتهي',
      bTurnOff: 'إيقاف',
      bTurnOn: 'تفعيل',
      bAddMonth: '+ شهر',
      bLogins: 'حسابات الدخول',
      bAddLogin: 'إضافة حساب',
      bRemoveAccess: 'إلغاء الصلاحية',
      roleManager: 'مدير',
      roleStaff: 'موظف',
      bOpenAdmin: 'فتح لوحة الإدارة',
      noBusinesses: 'لا توجد أنشطة بعد. أنشئ أول نشاط.',
      loginAdded: 'تمت إضافة الحساب',
      removeAccessConfirm: 'إلغاء صلاحية هذا الحساب؟'
    }
  };

  function getStored(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function setStored(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  var lang = getStored('vq_lang') || 'ar';
  var hasStoredLang = !!getStored('vq_lang');
  var type = 'restaurant';
  var langListeners = [];

  function terms() { var tp = TYPES[type] || TYPES.restaurant; return tp.terms[lang] || tp.terms.en; }

  function t(k, vars) {
    var s = (STR[lang] && STR[lang][k] != null) ? STR[lang][k] : (STR.en[k] != null ? STR.en[k] : k);
    var tt = terms();
    return s.replace(/\{(\w+)\}/g, function (m, n) {
      if (vars && n in vars) return vars[n];
      if (n in tt) return tt[n];
      return m;
    });
  }

  function applyI18n(root) {
    root = root || document;
    root.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')); });
    root.querySelectorAll('[data-tp]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-tp'))); });
    root.querySelectorAll('.lang-btn').forEach(function (b) { b.textContent = t('langSwitch'); });
  }

  function setLang(l, remember) {
    lang = l === 'en' ? 'en' : 'ar';
    if (remember) { setStored('vq_lang', lang); hasStoredLang = true; }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    applyI18n();
    langListeners.forEach(function (f) { f(lang); });
  }

  function bindLangButtons() {
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar', true); });
    });
  }

  function setType(tp) { type = TYPES[tp] ? tp : 'restaurant'; applyI18n(); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function bizName(p) { if (!p) return ''; return (lang === 'ar' && p.nameAr) ? p.nameAr : (p.name || p.nameAr || ''); }
  function svcName(s) { if (!s) return ''; return (lang === 'ar' && s.ar) ? s.ar : (s.en || s.ar || ''); }

  function applyBrand(p, slug) {
    var brand = (p && p.brand) || '#17181D', accent = (p && p.accent) || '#F08A24';
    var r = document.documentElement.style;
    r.setProperty('--brand', brand);
    r.setProperty('--accent', accent);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', brand);
    if (slug) setStored('vq_brand_' + slug, JSON.stringify([brand, accent]));
  }

  function initFirebase() {
    if (!firebase.apps.length) firebase.initializeApp(CONFIG);
    return { db: firebase.database(), auth: firebase.auth ? firebase.auth() : null };
  }

  var toastTimer = null;
  function toast(msg, bad) {
    var el = document.getElementById('vq-toast');
    if (!el) { el = document.createElement('div'); el.id = 'vq-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg;
    el.className = 'show' + (bad ? ' bad' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = ''; }, 3200);
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dayKey(ts) { var d = ts ? new Date(ts) : new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function monthKey(ts) { var d = ts ? new Date(ts) : new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1); }
  function fmtTime(ts) { if (!ts) return '—'; var d = new Date(ts); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }
  function fmtDate(ts) { if (!ts) return '—'; return dayKey(ts); }
  function minsBetween(a, b) { return Math.max(0, Math.round(((b || Date.now()) - a) / 60000)); }

  function sortQueue(list) {
    return list.sort(function (a, b) {
      if (!!b.vip !== !!a.vip) return b.vip ? 1 : -1;
      return (a.t || 0) - (b.t || 0);
    });
  }

  function toList(obj) {
    return Object.keys(obj || {}).map(function (k) { var v = obj[k] || {}; v.id = k; return v; });
  }

  function siteUrl(path) { return new URL('../' + path, location.href).href; }
  function customerUrl(slug, tk) {
    return siteUrl('c/?b=' + encodeURIComponent(slug) + (tk ? '&t=' + encodeURIComponent(tk) : ''));
  }

  function resizeImage(file, max) {
    max = max || 256;
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onerror = reject;
      fr.onload = function () {
        var img = new Image();
        img.onerror = reject;
        img.onload = function () {
          var s = Math.min(1, max / Math.max(img.width, img.height));
          var c = document.createElement('canvas');
          c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/png'));
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  function downloadCsv(name, rows) {
    var csv = rows.map(function (r) {
      return r.map(function (c) { c = String(c == null ? '' : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(',');
    }).join('\r\n');
    var blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function makeQr(el, text, size) {
    el.innerHTML = '';
    try { new QRCode(el, { text: text, width: size || 160, height: size || 160, correctLevel: QRCode.CorrectLevel.M }); }
    catch (e) { el.textContent = text; }
  }

  window.VQ = {
    CONFIG: CONFIG, TYPES: TYPES, STR: STR,
    t: t, setLang: setLang, getLang: function () { return lang; }, hasStoredLang: function () { return hasStoredLang; },
    onLang: function (f) { langListeners.push(f); }, bindLangButtons: bindLangButtons,
    applyI18n: applyI18n, setType: setType, getType: function () { return type; },
    esc: esc, bizName: bizName, svcName: svcName, applyBrand: applyBrand, initFirebase: initFirebase,
    toast: toast, dayKey: dayKey, monthKey: monthKey, fmtTime: fmtTime, fmtDate: fmtDate, minsBetween: minsBetween,
    sortQueue: sortQueue, toList: toList, siteUrl: siteUrl, customerUrl: customerUrl, resizeImage: resizeImage,
    downloadCsv: downloadCsv, makeQr: makeQr, getStored: getStored, setStored: setStored
  };
})();
