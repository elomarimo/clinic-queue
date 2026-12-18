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
      keepOpen: 'Keep this page open. Your phone will beep when your turn comes.',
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
      keepOpen: 'خلي الصفحة مفتوحة، وتلفونك يرن أول ما يجي دورك.',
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

  /* Run fn with another language (used for messages written in the business's customer language) */
  function withLang(l, fn) {
    var keep = lang; lang = l === 'en' ? 'en' : 'ar';
    try { return fn(); } finally { lang = keep; }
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

  function resizeImage(file, max, type) {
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
          resolve(type === 'jpeg' ? c.toDataURL('image/jpeg', 0.8) : c.toDataURL('image/png'));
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
    downloadCsv: downloadCsv, makeQr: makeQr, getStored: getStored, setStored: setStored, withLang: withLang,
    /* WhatsApp: local Libyan numbers (09x...) become 2189x...; other countries need their code typed */
    waNumber: function (phone, cc) {
      var d = String(phone || '').replace(/\D/g, '');
      cc = String(cc || '218');
      if (!d) return '';
      if (d.indexOf('00') === 0) return d.slice(2);
      if (d.indexOf(cc) === 0 && d.length > 9) return d;
      if (d.charAt(0) === '0') return cc + d.slice(1);
      if (d.length <= 9) return cc + d;
      return d;
    },
    /* Phones open the WhatsApp app directly; computers use the wa.me page (WhatsApp Web or Desktop) */
    isMobile: function () {
      return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    },
    waUrl: function (phone, text, cc) {
      var n = window.VQ.waNumber(phone, cc);
      if (!n) return '';
      return window.VQ.isMobile()
        ? 'whatsapp://send?phone=' + n + '&text=' + encodeURIComponent(text)
        : 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
    },
    waOpen: function (phone, text, cc) {
      var u = window.VQ.waUrl(phone, text, cc);
      if (!u) return false;
      if (window.VQ.isMobile()) location.href = u; else window.open(u, '_blank', 'noopener');
      return true;
    }
  };
})();

/* ---------- Booking: texts and availability engine ---------- */
(function () {
  'use strict';
  var VQ = window.VQ;
  Object.assign(VQ.STR.en, {
    bookBtn: 'Book an appointment',
    myBooking: 'My booking',
    bkStepService: 'Choose a service',
    bkStepTeam: 'Choose {team}',
    bkAnyone: 'Anyone available',
    bkStepDay: 'Choose a day',
    bkStepTime: 'Choose a time',
    bkStepDetails: 'Your details',
    bkNoTimes: 'No free times on this day.',
    bkNextAvail: 'Next available days',
    bkNoDays: 'There are no free times in the coming days. Please call the business.',
    bkName: 'Your name',
    bkPhone: 'Phone number',
    bkNote: 'Note (optional)',
    bkNeedName: 'Enter your name and phone number.',
    bkConfirm: 'Confirm booking',
    bkTaken: 'Sorry, this time was just taken. Please choose another time.',
    bkDone: 'Your booking is confirmed',
    bkDoneSub: 'Take a screenshot of this page. Show the code when you arrive.',
    bkCode: 'Booking code',
    bkCallToChange: 'To change or cancel, call',
    bkContactToChange: 'To change or cancel, contact the business.',
    bkAddCal: 'Add to my calendar',
    bkStatus_ok: 'Confirmed',
    bkStatus_arr: 'Checked in',
    bkStatus_ns: 'Missed',
    bkStatus_x: 'Cancelled',
    bkAnother: 'Book another appointment',
    bkMin: 'min',
    bkMorning: 'Morning',
    bkAfternoon: 'Afternoon',
    bkEvening: 'Evening',
    bookingOff: 'Online booking is not available here.',
    tabBookings: 'Bookings',
    bkToday: 'Today',
    bkNoneDay: 'No bookings on this day.',
    colTime: 'Time',
    colSource: 'Source',
    actArrived: 'Arrived',
    actCancel: 'Cancel',
    bkCancelConfirm: 'Cancel this booking? The time becomes free for others.',
    bkAddTitle: 'Add a booking',
    bkAdded: 'Booking added',
    bkFromWeb: 'Online',
    bkFromStaff: 'By staff',
    bkArrivedToast: 'Added {tk} to the queue',
    bkPickTime: 'Choose a time',
    bkUpcoming: 'Upcoming bookings',
    sBooking: 'Online booking',
    sBookingOn: 'Let customers book appointments',
    sPhone: 'Business phone (shown to customers)',
    sBookDays: 'Days ahead customers can book',
    sMinNotice: 'Minimum notice (hours)',
    sHours: 'Working hours',
    sClosedDays: 'Closed dates (holidays)',
    sOpenDay: 'Open'
  });
  Object.assign(VQ.STR.ar, {
    bookBtn: 'احجز موعداً',
    myBooking: 'حجزي',
    bkStepService: 'اختر الخدمة',
    bkStepTeam: 'اختر {team}',
    bkAnyone: 'أي شخص متاح',
    bkStepDay: 'اختر اليوم',
    bkStepTime: 'اختر الوقت',
    bkStepDetails: 'بياناتك',
    bkNoTimes: 'لا توجد أوقات متاحة في هذا اليوم.',
    bkNextAvail: 'أقرب الأيام المتاحة',
    bkNoDays: 'لا توجد أوقات متاحة في الأيام القادمة. يرجى الاتصال بالمركز.',
    bkName: 'الاسم',
    bkPhone: 'رقم الهاتف',
    bkNote: 'ملاحظة (اختياري)',
    bkNeedName: 'أدخل اسمك ورقم هاتفك.',
    bkConfirm: 'تأكيد الحجز',
    bkTaken: 'عذراً، تم حجز هذا الوقت للتو. اختر وقتاً آخر.',
    bkDone: 'تم تأكيد حجزك',
    bkDoneSub: 'التقط صورة لهذه الصفحة، واعرض الرمز عند وصولك.',
    bkCode: 'رمز الحجز',
    bkCallToChange: 'للتعديل أو الإلغاء اتصل على',
    bkContactToChange: 'للتعديل أو الإلغاء تواصل مع المركز.',
    bkAddCal: 'أضف إلى التقويم',
    bkStatus_ok: 'مؤكد',
    bkStatus_arr: 'تم الحضور',
    bkStatus_ns: 'لم يحضر',
    bkStatus_x: 'ملغي',
    bkAnother: 'احجز موعداً آخر',
    bkMin: 'دقيقة',
    bkMorning: 'صباحاً',
    bkAfternoon: 'ظهراً',
    bkEvening: 'مساءً',
    bookingOff: 'الحجز عبر الإنترنت غير متاح هنا.',
    tabBookings: 'الحجوزات',
    bkToday: 'اليوم',
    bkNoneDay: 'لا توجد حجوزات في هذا اليوم.',
    colTime: 'الوقت',
    colSource: 'المصدر',
    actArrived: 'حضر',
    actCancel: 'إلغاء',
    bkCancelConfirm: 'إلغاء هذا الحجز؟ سيصبح الوقت متاحاً للآخرين.',
    bkAddTitle: 'إضافة حجز',
    bkAdded: 'تمت إضافة الحجز',
    bkFromWeb: 'عبر الإنترنت',
    bkFromStaff: 'من الموظف',
    bkArrivedToast: 'تمت إضافة {tk} إلى الطابور',
    bkPickTime: 'اختر الوقت',
    bkUpcoming: 'الحجوزات القادمة',
    sBooking: 'الحجز عبر الإنترنت',
    sBookingOn: 'السماح للعملاء بحجز المواعيد',
    sPhone: 'هاتف النشاط (يظهر للعملاء)',
    sBookDays: 'عدد الأيام المتاحة للحجز مسبقاً',
    sMinNotice: 'أقل مدة قبل الموعد (ساعات)',
    sHours: 'ساعات العمل',
    sClosedDays: 'أيام الإغلاق (العطلات)',
    sOpenDay: 'مفتوح'
  });

  var STEP = 15;
  // 0 = Sunday ... 6 = Saturday. Friday closed by default.
  var DEFAULT_HOURS = {};
  for (var i = 0; i < 7; i++) DEFAULT_HOURS[i] = { on: i !== 5, o: '10:00', c: '20:00' };
  var WEEK_ORDER = [6, 0, 1, 2, 3, 4, 5];   // Saturday first

  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function toMin(s) { var p = String(s || '0:0').split(':'); return (+p[0] || 0) * 60 + (+p[1] || 0); }
  function key(min) { return p2(Math.floor(min / 60)) + p2(min % 60); }
  function dateOf(d) { var p = d.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(d, n) { var x = dateOf(d); x.setDate(x.getDate() + n); return VQ.dayKey(x.getTime()); }
  function locale() { return VQ.getLang() === 'ar' ? 'ar-LY-u-nu-latn' : 'en-GB'; }
  function fmtClock(min) {
    var h = Math.floor(min / 60), m = min % 60, h12 = ((h + 11) % 12) + 1;
    var suf = VQ.getLang() === 'ar' ? (h < 12 ? 'ص' : 'م') : (h < 12 ? 'AM' : 'PM');
    return h12 + ':' + p2(m) + ' ' + suf;
  }
  function fmtDay(d, opts) { return dateOf(d).toLocaleDateString(locale(), opts || { weekday: 'long', day: 'numeric', month: 'long' }); }
  function weekdayName(i, short) { var x = new Date(2024, 0, 7 + i); return x.toLocaleDateString(locale(), { weekday: short ? 'short' : 'long' }); }

  function hoursOf(profile) { return (profile && profile.hours) || DEFAULT_HOURS; }
  function dayHours(profile, d) {
    if (profile.closed && profile.closed[d]) return null;
    var h = hoursOf(profile)[dateOf(d).getDay()];
    if (!h || !h.on) return null;
    var o = toMin(h.o), c = toMin(h.c);
    return c > o ? { o: o, c: c } : null;
  }
  function roundLen(len) { return Math.max(STEP, Math.ceil((+len || 30) / STEP) * STEP); }
  function lockKeys(s, len) { var a = []; for (var b = s; b < s + roundLen(len); b += STEP) a.push(key(b)); return a; }

  /* Start times (minutes from midnight) when this specialist is free for the whole service */
  function freeStarts(profile, locks, d, tm, len, now) {
    var h = dayHours(profile, d); if (!h) return [];
    var taken = (locks && locks[d] && locks[d][tm]) || {};
    var L = roundLen(len), notice = (+profile.minNotice || 0) * 60000 * 60, base = dateOf(d).getTime(), out = [];
    for (var s = Math.ceil(h.o / STEP) * STEP; s + L <= h.c; s += STEP) {
      if (base + s * 60000 < now + notice) continue;
      var ok = true;
      for (var b = s; b < s + L; b += STEP) { if (taken[key(b)]) { ok = false; break; } }
      if (ok) out.push(s);
    }
    return out;
  }
  function teamIds(team) { var k = Object.keys(team || {}); return k.length ? k : ['_']; }
  /* All start times for a choice of specialist ('' = anyone) */
  function slotsFor(profile, locks, team, d, tm, len, now) {
    var ids = tm ? [tm] : teamIds(team), set = {};
    ids.forEach(function (id) { freeStarts(profile, locks, d, id, len, now).forEach(function (s) { set[s] = 1; }); });
    return Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
  }
  /* Pick a free specialist for a time; prefers the one with the fewest bookings that day */
  function pickTeam(profile, locks, team, d, tm, s, len, now) {
    var ids = tm ? [tm] : teamIds(team);
    ids = ids.filter(function (id) { return freeStarts(profile, locks, d, id, len, now).indexOf(s) >= 0; });
    ids.sort(function (a, b) {
      var la = Object.keys((locks[d] || {})[a] || {}).length, lb = Object.keys((locks[d] || {})[b] || {}).length;
      return la - lb;
    });
    return ids[0] || null;
  }
  function shortCode(id) { return id.replace(/[^A-Za-z0-9]/g, '').slice(-5).toUpperCase(); }
  function ics(title, d, s, e, where) {
    function dt(m) { return d.replace(/-/g, '') + 'T' + key(m) + '00'; }
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//VQ//Booking//EN', 'BEGIN:VEVENT',
      'UID:' + Date.now() + '@vqueue.io', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART:' + dt(s), 'DTEND:' + dt(e), 'SUMMARY:' + title, 'LOCATION:' + (where || ''),
      'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', 'DESCRIPTION:' + title, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }

  VQ.book = {
    STEP: STEP, DEFAULT_HOURS: DEFAULT_HOURS, WEEK_ORDER: WEEK_ORDER, toMin: toMin, key: key, dateOf: dateOf, addDays: addDays,
    fmtClock: fmtClock, fmtDay: fmtDay, weekdayName: weekdayName, hoursOf: hoursOf, dayHours: dayHours, roundLen: roundLen,
    lockKeys: lockKeys, freeStarts: freeStarts, slotsFor: slotsFor, pickTeam: pickTeam, teamIds: teamIds, shortCode: shortCode, ics: ics,
    enabledFor: function (p) { return !!p && p.booking === true; }
  };
})();

/* ---------- WhatsApp message texts ---------- */
(function () {
  var VQ = window.VQ;
  Object.assign(VQ.STR.en, {
    actWa: 'WhatsApp',
    waTrack: '{biz}: your number is {tk}.\nTrack your turn here:\n{url}',
    waReady: "{biz}: it's your turn! Number {tk}, please come to {place}.",
    waReadyTeam: "{biz}: it's your turn! Number {tk}, please come to {name}.",
    waBooking: '{biz}: your booking is confirmed.\n{svc}{team}\n{day} at {time}\nBooking code: {code}\nYour booking: {url}',
    waBookingCall: '\nTo change or cancel, call {phone}.',
    waNoPhone: 'Add a phone number first.'
  });
  Object.assign(VQ.STR.ar, {
    actWa: 'واتساب',
    waTrack: '{biz}: رقمك هو {tk}.\nتابع دورك من هنا:\n{url}',
    waReady: '{biz}: جاء دورك! الرقم {tk}، تفضل إلى {place}.',
    waReadyTeam: '{biz}: جاء دورك! الرقم {tk}، تفضل إلى {name}.',
    waBooking: '{biz}: تم تأكيد حجزك.\n{svc}{team}\n{day} الساعة {time}\nرمز الحجز: {code}\nحجزك: {url}',
    waBookingCall: '\nللتعديل أو الإلغاء اتصل على {phone}.',
    waNoPhone: 'أضف رقم الهاتف أولاً.'
  });
})();

/* ---------- Customer cancel / change booking ---------- */
(function () {
  var VQ = window.VQ;
  VQ.book.token = function () {
    var a = new Uint8Array(18), c = window.crypto || window.msCrypto;
    if (c && c.getRandomValues) c.getRandomValues(a); else for (var i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
    return Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  };
  Object.assign(VQ.STR.en, {
    bkCancelBtn: 'Cancel booking',
    bkChangeBtn: 'Change day or time',
    bkCancelAsk: 'Cancel this booking? The time will be given to someone else.',
    bkCancelledToast: 'Your booking was cancelled',
    bkTooLate: 'Your appointment is too close to change it online.',
    bkConfirmChange: 'Confirm new time',
    bkMovedTitle: 'This booking was moved',
    bkOpenNew: 'View my new booking',
    bkMovedTo: 'Moved to {when}',
    bkByCustomer: 'Cancelled by customer',
    bkChangedToast: 'Your booking was changed'
  });
  Object.assign(VQ.STR.ar, {
    bkCancelBtn: 'إلغاء الحجز',
    bkChangeBtn: 'تغيير اليوم أو الوقت',
    bkCancelAsk: 'هل تريد إلغاء هذا الحجز؟ سيصبح الوقت متاحاً لغيرك.',
    bkCancelledToast: 'تم إلغاء حجزك',
    bkTooLate: 'موعدك قريب جداً ولا يمكن تغييره عبر الإنترنت.',
    bkConfirmChange: 'تأكيد الموعد الجديد',
    bkMovedTitle: 'تم نقل هذا الحجز',
    bkOpenNew: 'عرض حجزي الجديد',
    bkMovedTo: 'نُقل إلى {when}',
    bkByCustomer: 'ألغاه العميل',
    bkChangedToast: 'تم تغيير حجزك'
  });
})();

/* ---------- Owner: clear test data ---------- */
(function () {
  var VQ = window.VQ;
  Object.assign(VQ.STR.en, {
    bClear: 'Clear test data',
    bClearAsk: 'This deletes the queue, history, all bookings and ratings of {name}, and restarts ticket numbers at 1. Settings, logo, services, staff and logins are kept. This cannot be undone.\n\nType {slug} to confirm:',
    bClearWrong: 'The name did not match. Nothing was deleted.',
    bClearDone: 'Test data cleared'
  });
  Object.assign(VQ.STR.ar, {
    bClear: 'مسح بيانات التجربة',
    bClearAsk: 'سيتم حذف الطابور والسجل وكل الحجوزات والتقييمات الخاصة بـ {name}، وإعادة ترقيم التذاكر من 1. الإعدادات والشعار والخدمات والموظفون وحسابات الدخول تبقى كما هي. لا يمكن التراجع عن هذا.\n\nاكتب {slug} للتأكيد:',
    bClearWrong: 'الاسم غير مطابق. لم يتم حذف أي شيء.',
    bClearDone: 'تم مسح بيانات التجربة'
  });
})();

/* ---------- Owner page: email check ---------- */
(function () {
  var VQ = window.VQ;
  VQ.STR.en.bEmailBad = 'This email address is not valid. Check it has no spaces, for example manager@business.com';
  VQ.STR.ar.bEmailBad = 'عنوان البريد الإلكتروني غير صحيح. تأكد أنه بدون مسافات، مثل manager@business.com';
})();

/* ---------- Reports & insights, ratings ---------- */
(function () {
  var VQ = window.VQ;
  Object.assign(VQ.STR.en, {
    tabReports: 'Reports',
    rTrendNote: 'Arrows compare with the previous month.',
    rVsLast: 'vs last month',
    rNoShowRate: 'No-show rate',
    rAvgWait: 'Avg. wait',
    rAvgSvc: 'Avg. service time',
    rNewCust: 'New {customers}',
    rReturning: 'Returning {customers}',
    rReturningN: 'Returning',
    rBookingsN: 'Bookings',
    rAvgRating: 'Avg. rating',
    rBusy: 'Busy times',
    rPeak: 'Busiest: {day}, {from} – {to}',
    rFewer: 'Fewer',
    rMore: 'More',
    rCustomersN: '{customers}',
    rWaitSvc: 'Wait vs service time, by hour',
    rWaitSvcSub: 'Long waits with short service times usually mean too few staff at that hour.',
    rWait: 'Wait',
    rService: 'Service',
    rNoShow: 'No-shows by day',
    rNsLead: '{p}% did not show up ({n} of {t}).',
    rNsWorst: 'Highest at {h} ({p}%).',
    rStaff: 'Staff',
    rNoStaff: 'Not assigned',
    rUtil: 'Booked share of hours',
    rUtilNote: 'Booked share = booked minutes ÷ working hours this month (online and staff bookings; walk-ins not included).',
    rBookings: 'Bookings',
    rMoved: 'Moved',
    rCancelStaff: 'Cancelled by staff',
    rSource: 'Where bookings come from',
    rLead: 'How far ahead people book',
    rLtSame: 'Same day',
    rLt13: '1–3 days',
    rLt47: '4–7 days',
    rLt8: '8+ days',
    rTopSvc: 'Most booked services',
    rTopHours: 'Most booked times',
    rFree: 'Free time in the next 7 days',
    rFreeSub: 'Hours still open for booking, all staff together. Good days for offers.',
    rHrs: 'h',
    rCustomers: 'New and returning',
    rFreq: 'Returning {customers} come back about every {d} days.',
    rFreqNone: 'Not enough repeat visits yet to measure how often {customers} return.',
    rCustNote: 'Counted by phone number, or by name when there is no phone.',
    rRatings: 'Ratings',
    rNoRatings: 'No ratings this month yet. Use the WhatsApp button in History to ask for one.',
    rRatingsN: 'from {n} ratings',
    rBySvc: 'By service',
    rComments: 'Latest comments',
    rLapsed: "Haven't come back",
    rLapsedDays: 'No visit for',
    rLapsedSub: 'Regular {customers} (2+ visits) whose last visit was longer ago than the days you choose.',
    rLapsedNone: 'No regular {customers} are missing. Nice!',
    rDaysAgo: 'Days ago',
    rInvite: 'Invite back',
    rLastMonth: 'Last month',
    rEvery: 'Comes every',
    rEveryN: '~{d} days',
    rAskRating: 'Ask for rating',
    rRateAsk: 'How was your visit?',
    rRateComment: 'Anything to add? (optional)',
    rRateSend: 'Send rating',
    rRateThanks: 'Thank you for your feedback!',
    waRate: '{biz}: thank you for your visit! How was it? Rate us in 10 seconds:\n{url}',
    waInvite: '{biz}: we miss you{name, }! It has been a while since your last visit. We would love to see you again.\n{url}',
    waInviteBook: '{biz}: we miss you! It has been a while since your last visit. Book your next appointment here:\n{url}'
  });
  Object.assign(VQ.STR.ar, {
    tabReports: 'التقارير',
    rTrendNote: 'الأسهم للمقارنة مع الشهر السابق.',
    rVsLast: 'عن الشهر الماضي',
    rNoShowRate: 'نسبة عدم الحضور',
    rAvgWait: 'متوسط الانتظار',
    rAvgSvc: 'متوسط مدة الخدمة',
    rNewCust: '{customers} جدد',
    rReturning: '{customers} عائدون',
    rReturningN: 'عائدون',
    rBookingsN: 'الحجوزات',
    rAvgRating: 'متوسط التقييم',
    rBusy: 'أوقات الازدحام',
    rPeak: 'الأكثر ازدحاماً: {day}، من {from} إلى {to}',
    rFewer: 'أقل',
    rMore: 'أكثر',
    rCustomersN: '{customers}',
    rWaitSvc: 'الانتظار مقابل مدة الخدمة، حسب الساعة',
    rWaitSvcSub: 'انتظار طويل مع خدمة قصيرة يعني غالباً قلة الموظفين في تلك الساعة.',
    rWait: 'الانتظار',
    rService: 'الخدمة',
    rNoShow: 'عدم الحضور حسب اليوم',
    rNsLead: '{p}% لم يحضروا ({n} من {t}).',
    rNsWorst: 'الأعلى الساعة {h} ({p}%).',
    rStaff: 'الموظفون',
    rNoStaff: 'غير محدد',
    rUtil: 'نسبة الساعات المحجوزة',
    rUtilNote: 'نسبة الحجز = دقائق الحجوزات ÷ ساعات العمل هذا الشهر (حجوزات الإنترنت والموظفين، بدون الزيارات المباشرة).',
    rBookings: 'الحجوزات',
    rMoved: 'تم نقلها',
    rCancelStaff: 'ألغاها الموظف',
    rSource: 'مصدر الحجوزات',
    rLead: 'كم يوماً مسبقاً يحجز العملاء',
    rLtSame: 'نفس اليوم',
    rLt13: '1–3 أيام',
    rLt47: '4–7 أيام',
    rLt8: '8 أيام أو أكثر',
    rTopSvc: 'الخدمات الأكثر حجزاً',
    rTopHours: 'الأوقات الأكثر حجزاً',
    rFree: 'الوقت المتاح في الأيام السبعة القادمة',
    rFreeSub: 'الساعات المتاحة للحجز لكل الموظفين معاً. أيام مناسبة للعروض.',
    rHrs: 'س',
    rCustomers: 'الجدد والعائدون',
    rFreq: 'يعود ال{customers} المتكررون تقريباً كل {d} يوماً.',
    rFreqNone: 'لا توجد زيارات متكررة كافية بعد لمعرفة معدل العودة.',
    rCustNote: 'يتم العد حسب رقم الهاتف، أو الاسم عند عدم وجود هاتف.',
    rRatings: 'التقييمات',
    rNoRatings: 'لا توجد تقييمات هذا الشهر بعد. استخدم زر واتساب في السجل لطلب تقييم.',
    rRatingsN: 'من {n} تقييم',
    rBySvc: 'حسب الخدمة',
    rComments: 'آخر التعليقات',
    rLapsed: 'لم يعودوا',
    rLapsedDays: 'بدون زيارة منذ',
    rLapsedSub: 'ال{customers} المتكررون (زيارتان أو أكثر) الذين مرّ على آخر زيارة لهم أكثر من عدد الأيام المختار.',
    rLapsedNone: 'لا يوجد {customers} متكررون غائبون. ممتاز!',
    rDaysAgo: 'منذ (يوم)',
    rInvite: 'دعوة للعودة',
    rLastMonth: 'الشهر الماضي',
    rEvery: 'يعود كل',
    rEveryN: '~{d} يوم',
    rAskRating: 'طلب تقييم',
    rRateAsk: 'كيف كانت زيارتك؟',
    rRateComment: 'هل تريد إضافة شيء؟ (اختياري)',
    rRateSend: 'إرسال التقييم',
    rRateThanks: 'شكراً على رأيك!',
    waRate: '{biz}: شكراً لزيارتك! كيف كانت تجربتك؟ قيّمنا في 10 ثوانٍ:\n{url}',
    waInvite: '{biz}: اشتقنا لك! مرّ وقت على آخر زيارة لك، ويسعدنا أن نراك مجدداً.\n{url}',
    waInviteBook: '{biz}: اشتقنا لك! مرّ وقت على آخر زيارة لك. احجز موعدك القادم من هنا:\n{url}'
  });
  VQ.STR.en.waInvite = '{biz}: we miss you! It has been a while since your last visit. We would love to see you again.\n{url}';
})();

/* ---------- Written summary and no-show warning ---------- */
(function () {
  var VQ = window.VQ;
  Object.assign(VQ.STR.en, {
    sumTitle: 'Summary',
    sumEmpty: 'Not enough visits this month yet for a summary.',
    sumServed: 'You served {n} {customers} this month ({chg} vs last month).',
    sumServedNew: 'You served {n} {customers} this month.',
    sumPeak: 'Busiest time: {day}, {from} – {to}.',
    sumPeakWait: 'Waits then average {w} minutes.',
    sumPeakLong: 'That is much longer than your usual {avg} minutes, so consider adding staff at that time.',
    sumNs: '{p}% did not show up. A WhatsApp reminder before visits can reduce this.',
    sumBestStaff: '{name} has the best rating ({r} ★).',
    sumOnline: '{p}% of bookings were made online.',
    sumLapsed: '{n} regular {customers} have not come back in 60 days. Invite them back from the list below.',
    nsBadge: 'Missed {m} of {v} visits'
  });
  Object.assign(VQ.STR.ar, {
    sumTitle: 'الملخص',
    sumEmpty: 'لا توجد زيارات كافية هذا الشهر بعد لإعداد ملخص.',
    sumServed: 'تمت خدمة {n} زيارة هذا الشهر ({chg} عن الشهر الماضي).',
    sumServedNew: 'تمت خدمة {n} زيارة هذا الشهر.',
    sumPeak: 'أكثر وقت ازدحاماً: {day}، من {from} إلى {to}.',
    sumPeakWait: 'ومتوسط الانتظار فيه {w} دقيقة.',
    sumPeakLong: 'وهذا أطول بكثير من المعتاد ({avg} دقيقة)، لذا يُنصح بإضافة موظف في هذا الوقت.',
    sumNs: '{p}% لم يحضروا. تذكير عبر واتساب قبل الموعد يمكن أن يقلل ذلك.',
    sumBestStaff: 'أعلى تقييم: {name} ({r} ★).',
    sumOnline: '{p}% من الحجوزات تمت عبر الإنترنت.',
    sumLapsed: '{n} من ال{customers} المتكررين لم يعودوا منذ 60 يوماً. ادعُهم للعودة من القائمة أدناه.',
    nsBadge: 'لم يحضر {m} {mw} من أصل {v} {vw}'
  });
})();

/* ---------- Staffing tips ---------- */
(function () {
  var VQ = window.VQ;
  Object.assign(VQ.STR.en, {
    tipsTitle: 'Tips for this month',
    tipWhen: '{day} {from}–{to}',
    tipBusy: '{when}: waits average {w} min (usual {avg} min) while service time is normal. Consider adding one staff member at that time.',
    tipQuiet: '{when} is quiet. A good time for offers or discounts to bring in more {customers}.',
    tipNs: '{when}: {p}% did not show up. Send WhatsApp reminders to {customers} booked at that time.',
    tipUtil: '{a} is {pa}% booked while {b} is {pb}%. Suggest {b} to {customers} who have no preference.'
  });
  Object.assign(VQ.STR.ar, {
    tipsTitle: 'نصائح لهذا الشهر',
    tipWhen: '{day} {from}–{to}',
    tipBusy: '{when}: متوسط الانتظار {w} دقيقة (المعتاد {avg} دقيقة) بينما مدة الخدمة طبيعية. يُنصح بإضافة موظف في هذا الوقت.',
    tipQuiet: '{when} وقت هادئ. مناسب للعروض أو الخصومات لجذب المزيد من ال{customers}.',
    tipNs: '{when}: {p}% لم يحضروا. أرسل تذكيراً عبر واتساب لل{customers} المحجوزين في هذا الوقت.',
    tipUtil: '{a} محجوز بنسبة {pa}% بينما {b} بنسبة {pb}%. اقترح {b} على ال{customers} الذين ليس لديهم تفضيل.'
  });
})();

/* ---------- Auto-open WhatsApp setting ---------- */
(function () {
  var VQ = window.VQ;
  VQ.STR.en.sWaAuto = 'Open WhatsApp automatically after adding a customer or booking with a phone number';
  VQ.STR.ar.sWaAuto = 'فتح واتساب تلقائياً بعد إضافة زبون أو حجز برقم هاتف';
})();

/* ---------- Voice announcements ---------- */
(function () {
  var VQ = window.VQ;
  Object.assign(VQ.STR.en, {
    soundBtn: '🔔 Tap to turn on sound alerts',
    voiceTurn: "It's your turn. Number {tk}. Please go to {place}.",
    voiceCall: 'Number {tk}, please go to {place}.',
    placeTerm: '{place}',
    sVoiceName: "Say the customer's first name in voice announcements (the first name becomes visible to anyone who opens your queue link)"
  });
  Object.assign(VQ.STR.ar, {
    soundBtn: '🔔 اضغط لتفعيل التنبيهات الصوتية',
    voiceTurn: 'جاء دورك. رقم {tk}. تفضل إلى {place}.',
    voiceCall: 'رقم {tk}، تفضل إلى {place}.',
    placeTerm: '{place}',
    sVoiceName: 'نطق الاسم الأول للزبون في النداء الصوتي (يصبح الاسم الأول ظاهراً لمن يفتح رابط الطابور)'
  });
})();

Object.assign(VQ.STR.en,{sWaRate:'Ask for a rating automatically: pressing Done opens WhatsApp with the rating message (customers with a phone number)'});
Object.assign(VQ.STR.ar,{sWaRate:'طلب التقييم تلقائياً: الضغط على "تم" يفتح واتساب برسالة التقييم (للزبائن الذين لديهم رقم هاتف)'});

Object.assign(VQ.STR.en,{noArVoice:'⚠ This device has no Arabic voice, so announcements are in English and Arabic names are skipped. Open this screen in Microsoft Edge for Arabic.'});
Object.assign(VQ.STR.ar,{noArVoice:'⚠ لا يوجد صوت عربي على هذا الجهاز، لذلك يكون النداء بالإنجليزية ولا تُنطق الأسماء العربية. افتح هذه الشاشة في متصفح Microsoft Edge للنداء بالعربية.'});

/* ---------- Roles, customer card, loyalty, prices, waiting list, owner dashboard ---------- */
Object.assign(VQ.STR.en, {
  roleStaff: 'Receptionist', roleManager: 'Manager', bRole: 'Role',
  roleHelp: 'Receptionist: Queue and Bookings only. Manager: everything, including History, Reports and Settings.',
  ccTitle: 'Customer card', ccVisits: 'Visits', ccNoShows: 'No-shows', ccLast: 'Last visit', ccRating: 'Rating',
  ccNotes: 'Notes (only staff see these)', ccNotesPh: 'e.g. allergic to X, prefers Asma', ccSave: 'Save notes', ccSaved: 'Notes saved',
  ccHistory: 'Visit history', ccNoVisits: 'No visits yet.', ccUpcoming: 'Upcoming bookings', ccCall: 'Call',
  ccReturning: 'Returning customer · {n} visits', ccNew: 'New customer', ccView: 'Customer card', ccLoading: 'Loading…',
  sLoyal: 'Loyalty stamps', sLoyalOn: 'Reward loyal customers (visits are counted by phone number)',
  sLoyalN: 'Reward on every visit number', sLoyalGift: 'Reward', sLoyalGiftPh: 'Free session',
  loyalDue: '🎁 Visit {n}: {gift}', loyalProg: 'Loyalty: {c} of {n}',
  loyalCard: 'Loyalty card', loyalLeft: '{left} more visits, then: {gift}', loyalNext: 'The next visit is the reward: {gift} 🎁', loyalNow: 'This visit is your reward: {gift} 🎁',
  sSvcPrice: 'Price', sCur: 'Currency', bkPrice: 'Price',
  wlFull: 'This day is fully booked.', wlJoinBtn: 'Join the waiting list', wlJoinSub: "If a time becomes free on this day, we'll contact you on WhatsApp.",
  wlSend: 'Join the waiting list', wlDoneTitle: "You're on the waiting list", wlDoneSub: '{day}. If a time becomes free, {biz} will contact you on WhatsApp.',
  wlFullTag: 'Full', wlTitle: 'Waiting list', wlNone: 'Nobody on the waiting list for this day.', wlFreeNow: '✓ A time is free now',
  wlOffer: 'Offer a time', wlBook: 'Book', wlRemove: 'Remove', wlRemoveAsk: 'Remove from the waiting list?',
  wlAlert: 'A time is free for people on the waiting list:', wlJoined: 'Joined {when}', wlAnyTime: 'Any time',
  waWlOffer: '{biz}: good news! A time is now free on {day}. Book it before someone else does:\n{url}',
  dTitle: 'Overview', dActive: 'Active', dSoon: 'Expire within 7 days', dExpired: 'Expired or off', dVisits30: 'Visits (30 days)',
  dAttention: 'Needs attention', dAllGood: 'All good: nothing needs attention.', dExpires: 'Expires {date}', dExpiredOn: 'Expired {date}',
  dQuiet: 'No activity for {n} days', dNever: 'Not used yet', dRemind: 'Payment reminder', dCheckIn: 'Check in',
  dContact: 'Contact phone (business owner)', dContactShort: 'Owner phone', dNoContact: 'Add the contact phone first', dRefresh: 'Refresh',
  dAct: 'Visits (30 days): {v} · Bookings (30 days): {b} · Last activity: {last}', dActLoading: 'Loading activity…', dTurnedOff: 'Turned off',
  waPayRemind: 'Hello, a reminder that the VQ subscription for {biz} ends on {date}. To renew and avoid any interruption, please contact us. Thank you.',
  waPayExpired: 'Hello, the VQ subscription for {biz} ended on {date}. To turn the service back on, please contact us. Thank you.',
  waCheckIn: 'Hello, we hope VQ is helping {biz}. Do you need any help using it? We are here for you.'
});
Object.assign(VQ.STR.ar, {
  roleStaff: 'موظف استقبال', roleManager: 'مدير', bRole: 'الصلاحية',
  roleHelp: 'موظف الاستقبال: الطابور والحجوزات فقط. المدير: كل شيء، بما في ذلك السجل والتقارير والإعدادات.',
  ccTitle: 'بطاقة الزبون', ccVisits: 'الزيارات', ccNoShows: 'لم يحضر', ccLast: 'آخر زيارة', ccRating: 'التقييم',
  ccNotes: 'ملاحظات (يراها الموظفون فقط)', ccNotesPh: 'مثال: حساسية من ...، تفضّل أسماء', ccSave: 'حفظ الملاحظات', ccSaved: 'تم حفظ الملاحظات',
  ccHistory: 'سجل الزيارات', ccNoVisits: 'لا توجد زيارات بعد.', ccUpcoming: 'الحجوزات القادمة', ccCall: 'اتصال',
  ccReturning: 'زبون سابق · عدد الزيارات: {n}', ccNew: 'زبون جديد', ccView: 'بطاقة الزبون', ccLoading: 'جارٍ التحميل…',
  sLoyal: 'بطاقة الولاء', sLoyalOn: 'مكافأة الزبائن الدائمين (تُحسب الزيارات حسب رقم الهاتف)',
  sLoyalN: 'المكافأة عند كل زيارة رقم', sLoyalGift: 'المكافأة', sLoyalGiftPh: 'جلسة مجانية',
  loyalDue: '🎁 الزيارة رقم {n}: {gift}', loyalProg: 'الولاء: {c} من {n}',
  loyalCard: 'بطاقة الولاء', loyalLeft: 'زيارات متبقية قبل المكافأة: {left} ({gift})', loyalNext: 'الزيارة القادمة هي المكافأة: {gift} 🎁', loyalNow: 'هذه الزيارة مكافأتك: {gift} 🎁',
  sSvcPrice: 'السعر', sCur: 'العملة', bkPrice: 'السعر',
  wlFull: 'هذا اليوم محجوز بالكامل.', wlJoinBtn: 'انضم إلى قائمة الانتظار', wlJoinSub: 'إذا توفر موعد في هذا اليوم سنتواصل معك عبر واتساب.',
  wlSend: 'تأكيد الانضمام', wlDoneTitle: 'تمت إضافتك إلى قائمة الانتظار', wlDoneSub: '{day}. إذا توفر موعد سيتواصل معك {biz} عبر واتساب.',
  wlFullTag: 'محجوز', wlTitle: 'قائمة الانتظار', wlNone: 'لا أحد في قائمة الانتظار لهذا اليوم.', wlFreeNow: '✓ يوجد موعد متاح الآن',
  wlOffer: 'عرض موعد', wlBook: 'حجز', wlRemove: 'حذف', wlRemoveAsk: 'حذف من قائمة الانتظار؟',
  wlAlert: 'توفر موعد لمن في قائمة الانتظار:', wlJoined: 'انضم {when}', wlAnyTime: 'أي وقت',
  waWlOffer: '{biz}: خبر سار! أصبح هناك موعد متاح يوم {day}. احجزه الآن قبل أن يُحجز:\n{url}',
  dTitle: 'نظرة عامة', dActive: 'نشطة', dSoon: 'تنتهي خلال 7 أيام', dExpired: 'منتهية أو متوقفة', dVisits30: 'زيارات (30 يوماً)',
  dAttention: 'تحتاج متابعة', dAllGood: 'كل شيء جيد: لا شيء يحتاج متابعة.', dExpires: 'ينتهي في {date}', dExpiredOn: 'انتهى في {date}',
  dQuiet: 'لا نشاط منذ {n} يوم', dNever: 'لم يُستخدم بعد', dRemind: 'تذكير بالدفع', dCheckIn: 'تواصل',
  dContact: 'هاتف التواصل (صاحب النشاط)', dContactShort: 'هاتف صاحب النشاط', dNoContact: 'أضف هاتف التواصل أولاً', dRefresh: 'تحديث',
  dAct: 'زيارات (30 يوماً): {v} · حجوزات (30 يوماً): {b} · آخر نشاط: {last}', dActLoading: 'جارٍ تحميل النشاط…', dTurnedOff: 'متوقف',
  waPayRemind: 'مرحباً، نود تذكيركم بأن اشتراك {biz} في نظام VQ ينتهي بتاريخ {date}. للتجديد وتجنب توقف الخدمة يرجى التواصل معنا. شكراً لكم.',
  waPayExpired: 'مرحباً، انتهى اشتراك {biz} في نظام VQ بتاريخ {date}. لإعادة تفعيل الخدمة يرجى التواصل معنا. شكراً لكم.',
  waCheckIn: 'مرحباً، نتمنى أن يكون نظام VQ مفيداً لـ{biz}. هل تحتاجون أي مساعدة في الاستخدام؟ نحن في الخدمة.'
});
/* Price text: 150 LYD / 150 د.ل */
VQ.money = function (n, cur) {
  if (n == null || n === '' || isNaN(+n)) return '';
  cur = cur || 'LYD';
  var c = VQ.getLang() === 'ar' && cur === 'LYD' ? 'د.ل' : cur;
  return (+n) + ' ' + c;
};
/* "60 min · 150 LYD" */
VQ.svcMeta = function (s, profile) {
  if (!s) return '';
  var parts = [(+s.min || 30) + ' ' + VQ.t('bkMin')];
  var p = VQ.money(s.price, profile && profile.cur);
  if (p) parts.push(p);
  return parts.join(' · ');
};
/* Same customer = same last 9 digits of the phone number */
VQ.phoneKey = function (ph) { var d = String(ph || '').replace(/\D/g, ''); return d.length >= 7 ? d.slice(-9) : null; };
/* Loyalty: settings and the visit number that earns the reward */
VQ.loyal = function (profile) {
  var l = profile && profile.loyal;
  if (!l || !l.on) return null;
  return { n: Math.max(2, +l.n || 6), gift: l.gift || VQ.t('sLoyalGiftPh') };
};

Object.assign(VQ.STR.en,{hView:'Show',hDay:'One day',hMonth:'Whole month',hMonthLabel:'Month',hCount:'{n} visits',hEmptyMonth:'No visits in this month.',hDel:'Delete',
  hDelAsk:'Delete this visit from history? It will also disappear from reports, loyalty stamps and no-show counts. This cannot be undone.',hDeleted:'Visit deleted'});
Object.assign(VQ.STR.ar,{hView:'العرض',hDay:'يوم واحد',hMonth:'الشهر كاملاً',hMonthLabel:'الشهر',hCount:'عدد الزيارات: {n}',hEmptyMonth:'لا توجد زيارات في هذا الشهر.',hDel:'حذف',
  hDelAsk:'حذف هذه الزيارة من السجل؟ ستختفي أيضاً من التقارير وبطاقة الولاء وعدد مرات عدم الحضور. لا يمكن التراجع عن ذلك.',hDeleted:'تم حذف الزيارة'});

/* Payment grace: the system keeps working 7 days after the paid-until date, then stops */
VQ.GRACE_MS = 7 * 86400000;
VQ.acctState = function (a) {
  if (!a) return { k: 'ok' };
  if (a.active === false) return { k: 'off' };
  var pu = a.paidUntil || 0, now = Date.now();
  if (!pu || pu >= now) return { k: 'ok' };
  var stop = pu + VQ.GRACE_MS;
  return stop > now ? { k: 'grace', stop: stop } : { k: 'stopped', stop: stop };
};
Object.assign(VQ.STR.en,{graceTitle:'Payment overdue',graceSub:'VQ will stop working on {date} unless the subscription is renewed. Please contact VQ.',
  bGrace:'Overdue',dGrace:'Overdue since {date} · stops {stop}',
  waPayGrace:'Hello, the VQ subscription for {biz} was due on {date}. The service will stop on {stop} unless it is renewed. Please contact us. Thank you.'});
Object.assign(VQ.STR.ar,{graceTitle:'الاشتراك متأخر السداد',graceSub:'ستتوقف المنظومة يوم {date} إذا لم يتم تجديد الاشتراك. يرجى التواصل مع VQ.',
  bGrace:'متأخر',dGrace:'متأخر منذ {date} · يتوقف {stop}',
  waPayGrace:'مرحباً، استحق تجديد اشتراك {biz} في نظام VQ بتاريخ {date}. ستتوقف الخدمة يوم {stop} إذا لم يتم التجديد. يرجى التواصل معنا. شكراً لكم.'});

Object.assign(VQ.STR.en,{alNew:'New online booking',alCancel:'Booking cancelled by the customer',alMoved:'Booking changed by the customer',alWl:'New on the waiting list',
  alView:'View',alRecent:'Latest alerts',alNone:'No new alerts since this page was opened.',alTurnOn:'🔔 Turn on alerts on this device'});
Object.assign(VQ.STR.ar,{alNew:'حجز جديد أونلاين',alCancel:'ألغى الزبون الحجز',alMoved:'غيّر الزبون موعده',alWl:'انضم لقائمة الانتظار',
  alView:'عرض',alRecent:'آخر التنبيهات',alNone:'لا توجد تنبيهات جديدة منذ فتح الصفحة.',alTurnOn:'🔔 تفعيل التنبيهات على هذا الجهاز'});

/* ---------- customer page refresh ---------- */
Object.assign(VQ.STR.en, {
  openNow: 'Open now · until {time}', opensToday: 'Closed · opens today {time}', opensOn: 'Closed · opens {day} {time}', closedNow: 'Closed now',
  hBookTile: 'Book an appointment', hBookTileSub: 'Choose a service and time', hTrackTile: 'Track my turn', hTrackTileSub: 'With your ticket number',
  hNextBk: 'Your next appointment', hManage: 'Manage', hSvcs: 'Services and prices', hCall: 'Call', hWa: 'WhatsApp', hMap: 'Location',
  loyalCount: '{c} of {n}', estTime: 'Expected time', estAt: 'About {time}', estIn: 'in {n} min', estNow: 'Any moment now', aheadL: 'Ahead of you',
  ringAhead: '{n} ahead of you', soundOnTitle: 'Sound alerts are on', soundOffTitle: 'Keep this page open',
  turnTitle: "It's your turn!", turnGoTo: 'Please go to', turnHint: 'Your phone keeps beeping until you tap the button below.', turnOk: "OK, I'm coming",
  bkStepDayTime: 'Choose a day and time',
  a2hsTitle: 'Add {biz} to your home screen', a2hsSub: 'Book, track your turn and see your loyalty card in one tap, like an app.',
  a2hsIos: 'On iPhone: tap Share, then "Add to Home Screen"', a2hsAndroid: 'On Android: open the ⋮ menu, then "Add to Home screen"', a2hsBtn: 'Add',
  sMaps: 'Google Maps link (shows a Location button for customers)'
});
Object.assign(VQ.STR.ar, {
  openNow: 'مفتوح الآن · حتى {time}', opensToday: 'مغلق · يفتح اليوم {time}', opensOn: 'مغلق · يفتح {day} {time}', closedNow: 'مغلق الآن',
  hBookTile: 'احجز موعد', hBookTileSub: 'اختر الخدمة والوقت', hTrackTile: 'تابع دورك', hTrackTileSub: 'برقم التذكرة',
  hNextBk: 'موعدك القادم', hManage: 'إدارة', hSvcs: 'الخدمات والأسعار', hCall: 'اتصال', hWa: 'واتساب', hMap: 'الموقع',
  loyalCount: '{c} من {n}', estTime: 'الوقت المتوقع', estAt: 'حوالي {time}', estIn: 'بعد {n} دقيقة', estNow: 'خلال لحظات', aheadL: 'قبلك',
  ringAhead: 'قبلك: {n}', soundOnTitle: 'التنبيه الصوتي مفعّل', soundOffTitle: 'خلي الصفحة مفتوحة',
  turnTitle: 'جاء دورك!', turnGoTo: 'تفضل إلى', turnHint: 'تلفونك يرن لين تضغط الزر اللي تحت.', turnOk: 'تمام، أنا جاي',
  bkStepDayTime: 'اختر اليوم والوقت',
  a2hsTitle: 'أضف {biz} لشاشتك الرئيسية', a2hsSub: 'احجز وتابع دورك وبطاقة الولاء بضغطة وحدة، مثل التطبيق.',
  a2hsIos: 'في الآيفون: زر المشاركة ← «إضافة إلى الشاشة الرئيسية»', a2hsAndroid: 'في أندرويد: القائمة ⋮ ← «إضافة إلى الشاشة الرئيسية»', a2hsBtn: 'إضافة',
  sMaps: 'رابط خرائط Google (يظهر زر «الموقع» للزبائن)'
});
Object.assign(VQ.STR.en, {
  a2BarSub: 'Open it in one tap next time, like an app.',
  a2S1: 'Tap ••• at the bottom of Safari', a2S1b: 'On older iPhones skip this step',
  a2S2: 'Tap Share', a2S2b: 'The square with an arrow pointing up',
  a2S3: 'Choose "Add to Home Screen"', a2S3b: 'Scroll down the list if you don\'t see it, then tap Add',
  a2Note: 'Opened from WhatsApp or Instagram? First choose "Open in Safari".', a2Ok: 'Got it'
});
Object.assign(VQ.STR.ar, {
  a2BarSub: 'افتحها المرة الجاية بضغطة وحدة، مثل التطبيق.',
  a2S1: 'اضغط ••• أسفل Safari', a2S1b: 'في الآيفونات القديمة تخطى هذي الخطوة',
  a2S2: 'اضغط «مشاركة»', a2S2b: 'المربع اللي فيه سهم لفوق',
  a2S3: 'اختر «إضافة إلى الشاشة الرئيسية»', a2S3b: 'انزل في القائمة لو ما لقيتها، وبعدين اضغط «إضافة»',
  a2Note: 'فاتح الرابط من واتساب أو إنستغرام؟ اختر أولاً «فتح في Safari».', a2Ok: 'فهمت'
});

/* ---------- offline, TV offers, running late, delay notice, branches ---------- */
Object.assign(VQ.STR.en, {
  offTitle: 'No internet', offSub: 'Keep working: add, call and finish customers as usual. Everything is sent when the internet is back. Do not refresh or close this page.',
  offBack: 'Internet is back. Your changes are being sent.', offLeave: 'There is no internet. Changes not sent yet will be lost if you leave.',
  offNeedNet: 'This needs the internet. Try again when it is back.',
  sOffers: 'TV offers', sOffersHelp: 'Shown at the bottom of the TV screen, one after another. Up to 6.', sOffersOn: 'Show offers on the TV',
  ofTitle: 'Title', ofDetail: 'Details (optional)', ofPrice: 'Price (optional)', ofImg: 'Picture', ofImgPick: 'Add picture', ofImgRm: 'Remove picture', ofMax: 'Up to 6 offers.', ofOn: 'Show on the TV', ofTitleAr: 'Title in Arabic', ofTitleEn: 'Title in English', ofDetailAr: 'Details in Arabic (optional)', ofDetailEn: 'Details in English (optional)', ofLangHelp: 'Fill Arabic, English or both. The TV shows the language it is set to; if one is empty it shows the other.',
  lateQ: 'Running late?', lateBtn: '{m} min', lateSent: 'We told {biz} you will be about {m} minutes late.', lateChange: 'Change',
  lateTag: 'Late ~{m} min', alLate: 'Customer running late',
  dlBtn: 'Delay notice', dlTitle: 'Tell waiting customers about a delay', dlWho: 'Who is late', dlAll: 'Everyone (the whole place)', dlMins: 'About how late',
  dlSend: 'Announce', dlClear: 'Clear', dlOn: 'Delay notice on:', dlSince: 'since {time}', dlSent: 'Delay notice sent to waiting customers', dlCleared: 'Delay notice cleared',
  dlCust: 'We are running about {m} minutes late. Sorry for the wait.', dlCustTm: '{name} is running about {m} minutes late. Sorry for the wait.',
  dlTv: 'Running about {m} min late', dlAuto: 'It switches off by itself after a while, or press Clear.',
  tabBranches: 'Branches', brTitle: 'All branches, live', brName: 'Branch', brOpen: 'Now', brWaiting: 'Waiting', brServing: 'Being served', brBk: 'Bookings today', brDelay: 'Delay',
  brTotal: 'Total', brOpenPage: 'Customer page', brNone: 'No delay', brOther: 'Our other branches', brNote: 'Numbers update live. Served counts and history are inside each branch\'s own admin.',
  bGroup: 'Branch group', bGroupHelp: 'Same group name = branches of one business (e.g. cocos). Leave empty for none.'
});
Object.assign(VQ.STR.ar, {
  offTitle: 'مافيش إنترنت', offSub: 'كمّل شغلك عادي: زيد الزبائن ونادي عليهم وكمّلهم. كل شي يتبعت أول ما يرجع الإنترنت. لا تعمل تحديث للصفحة ولا تسكرها.',
  offBack: 'رجع الإنترنت. التغييرات قاعدة تتبعت.', offLeave: 'مافيش إنترنت. التغييرات اللي ما تبعتتش بتضيع لو طلعت.',
  offNeedNet: 'هذا يحتاج إنترنت. جرّب لما يرجع.',
  sOffers: 'عروض شاشة التلفزيون', sOffersHelp: 'تظهر أسفل شاشة التلفزيون وحدة ورا وحدة. لين 6 عروض.', sOffersOn: 'اعرض العروض على التلفزيون',
  ofTitle: 'العنوان', ofDetail: 'التفاصيل (اختياري)', ofPrice: 'السعر (اختياري)', ofImg: 'صورة', ofImgPick: 'زيد صورة', ofImgRm: 'شيل الصورة', ofMax: 'لين 6 عروض.', ofOn: 'يظهر على التلفزيون', ofTitleAr: 'العنوان بالعربي', ofTitleEn: 'العنوان بالإنجليزي', ofDetailAr: 'التفاصيل بالعربي (اختياري)', ofDetailEn: 'التفاصيل بالإنجليزي (اختياري)', ofLangHelp: 'اكتب بالعربي أو الإنجليزي أو الاثنين. التلفزيون يعرض اللغة المختارة عليه، ولو وحدة فاضية يعرض الثانية.',
  lateQ: 'بتتأخر؟', lateBtn: '{m} دقيقة', lateSent: 'بلّغنا {biz} إنك بتتأخر حوالي {m} دقيقة.', lateChange: 'تغيير',
  lateTag: 'متأخر ~{m} د', alLate: 'زبون بيتأخر',
  dlBtn: 'إشعار تأخير', dlTitle: 'بلّغ الزبائن اللي يستنوا بالتأخير', dlWho: 'شكون متأخر', dlAll: 'الكل (المكان كامل)', dlMins: 'قداش تقريباً',
  dlSend: 'أرسل', dlClear: 'إلغاء', dlOn: 'إشعار التأخير شغّال:', dlSince: 'من {time}', dlSent: 'تبعت إشعار التأخير للزبائن', dlCleared: 'تلغى إشعار التأخير',
  dlCust: 'عندنا تأخير حوالي {m} دقيقة. نعتذروا على الانتظار.', dlCustTm: '{name}: تأخير حوالي {m} دقيقة. نعتذروا على الانتظار.',
  dlTv: 'تأخير حوالي {m} دقيقة', dlAuto: 'يتسكر وحده بعد شوية، أو اضغط إلغاء.',
  tabBranches: 'الفروع', brTitle: 'كل الفروع، مباشر', brName: 'الفرع', brOpen: 'الآن', brWaiting: 'يستنوا', brServing: 'قاعد يتخدم', brBk: 'حجوزات اليوم', brDelay: 'تأخير',
  brTotal: 'المجموع', brOpenPage: 'صفحة الزبائن', brNone: 'مافيش', brOther: 'فروعنا الأخرى', brNote: 'الأرقام تتحدث مباشرة. عدد اللي تخدموا والسجل موجودين في صفحة إدارة كل فرع.',
  bGroup: 'مجموعة الفروع', bGroupHelp: 'نفس اسم المجموعة = فروع لنفس النشاط (مثلاً cocos). خليه فاضي لو مافيش.'
});

/* ---------- admin, new design ---------- */
Object.assign(VQ.STR.en, {
  tabToday: 'Today', tabCalendar: 'Calendar', share: 'Share', newBtn: 'New', newTitle: 'New customer or booking', modeWalk: 'Walk-in now', modeBk: 'Booking',
  gMorning: 'Good morning', gEvening: 'Good evening', openUntil: 'open until {time}', closedDay: 'Closed', searchPh: 'Search name, phone or booking code',
  kAvg: 'Average wait', kLater: 'Bookings still to come', kServing: 'Being served', upNext: 'Up next', fAll: 'All', fWalk: 'Walk-ins', fBk: 'Bookings', fBkOne: 'Booking',
  laterToday: 'Coming later today', schedTitle: "Today's schedule", weekView: 'Week view', wkThis: 'This week', checkIn: 'Check in',
  doneNext: 'Done & call next', free: 'Free', freeSub: 'Ready for the next customer', servingNow: 'Serving', overTime: 'Over time', ofMin: 'of {m} min',
  nextLbl: 'Next:', posOrder: 'From the till', waitingN: '{n} waiting', walkIn: 'Walk-in', anyoneFree: 'Anyone free', moveTo: 'Move to {name}', ticketQr: 'Ticket QR', noShow: "Didn't show up",
  minShort: 'min', noMatch: 'No one matches your search', noMoreBk: 'No more bookings today', schedEmpty: 'No bookings today',
  alertsT: 'Alerts', markRead: 'Mark all read', copyLink: 'Copy customer link', copied: 'Link copied'
});
Object.assign(VQ.STR.ar, {
  tabToday: 'اليوم', tabCalendar: 'التقويم', share: 'مشاركة', newBtn: 'جديد', newTitle: 'زبون جديد أو حجز', modeWalk: 'زبون الآن', modeBk: 'حجز موعد',
  gMorning: 'صباح الخير', gEvening: 'مساء الخير', openUntil: 'مفتوح لين {time}', closedDay: 'مقفول', searchPh: 'ابحث بالاسم أو الهاتف أو رمز الحجز',
  kAvg: 'متوسط الانتظار', kLater: 'حجوزات جاية اليوم', kServing: 'قاعد يتخدم', upNext: 'التالي', fAll: 'الكل', fWalk: 'بدون حجز', fBk: 'حجوزات', fBkOne: 'حجز',
  laterToday: 'جايين اليوم', schedTitle: 'جدول اليوم', weekView: 'عرض الأسبوع', wkThis: 'هذا الأسبوع', checkIn: 'وصل',
  doneNext: 'تم ← التالي', free: 'فاضي', freeSub: 'جاهز للزبون الجاي', servingNow: 'يخدم', overTime: 'تعدّى الوقت', ofMin: 'من {m} د',
  nextLbl: 'التالي:', posOrder: 'من الكاشير', waitingN: '{n} يستنوا', walkIn: 'بدون حجز', anyoneFree: 'أي حد فاضي', moveTo: 'حوّل لـ {name}', ticketQr: 'QR التذكرة', noShow: 'ما جاش',
  minShort: 'د', noMatch: 'ما فيه حد بهذا البحث', noMoreBk: 'مافيش حجوزات أخرى اليوم', schedEmpty: 'مافيش حجوزات اليوم',
  alertsT: 'التنبيهات', markRead: 'تمت القراءة', copyLink: 'نسخ رابط الزبائن', copied: 'تم نسخ الرابط'
});
Object.assign(VQ.STR.en, { badPhone: 'This phone number is not valid. Enter digits, for example 0912345678.', badPhoneShort: 'Phone "{ph}" is not a valid number, so there is no customer card or WhatsApp' });
Object.assign(VQ.STR.ar, { badPhone: 'رقم الهاتف غير صحيح. اكتب أرقام، مثلاً 0912345678.', badPhoneShort: 'الرقم "{ph}" مش رقم صحيح، فما فيش بطاقة زبون ولا واتساب' });
Object.assign(VQ.STR.en, { hSub: 'Every visit, by day or by month', hVisits: 'Visits', rSub: 'How your month is going, with tips', setSub: 'Your business, services, staff, booking hours, loyalty and TV offers', saveHint: 'Changes apply after you press Save.' });
Object.assign(VQ.STR.ar, { hSub: 'كل الزيارات، باليوم أو بالشهر', hVisits: 'الزيارات', rSub: 'كيف ماشي شهرك، مع نصائح', setSub: 'نشاطك وخدماتك وموظفينك ومواعيد الحجز والولاء وعروض التلفزيون', saveHint: 'التغييرات تتطبق بعد ما تضغط حفظ.' });
Object.assign(VQ.STR.en, { bDemo: 'Fill with demo data', bDemoWorking: 'Building demo data…', bDemoDone: 'Demo data ready: {v} visits and {b} bookings',
  bDemoAsk: 'This REPLACES all data of {name} (queue, bookings, history, ratings, customer notes) with 2 months of sample data. Services, staff and hours are added if missing. Type the code "{slug}" to confirm.' });
Object.assign(VQ.STR.ar, { bDemo: 'تعبئة ببيانات تجريبية', bDemoWorking: 'جاري تجهيز البيانات…', bDemoDone: 'البيانات التجريبية جاهزة: {v} زيارة و{b} حجز',
  bDemoAsk: 'هذا يستبدل كل بيانات {name} (الطابور والحجوزات والسجل والتقييمات وملاحظات الزبائن) ببيانات تجريبية لشهرين. الخدمات والموظفين والمواعيد تتزاد لو ناقصة. اكتب الرمز "{slug}" للتأكيد.' });
Object.assign(VQ.STR.en, { poBtn: 'Print QR poster', poTitle: 'Print QR poster', poLayout: 'Layout', poA4: 'A4 poster', poCards: 'Table cards (4 per page)', poLang: 'Language', poPrices: 'Show services and prices',
  poHelp: 'In the print window choose A4, and turn on "Background graphics" so the colours print.', poPrint: 'Print',
  poHeadBk: 'Scan to book or take your turn', poHeadQ: 'Scan to follow your turn on your phone', poStep1: 'Scan the code with your phone camera', poStep2Bk: 'Book a time, or take your turn now', poStep2Q: 'Take your turn, no app needed',
  poStep3: 'Your phone beeps when it is your turn', poPriceList: 'Services and prices', poContact: 'WhatsApp / call:' });
Object.assign(VQ.STR.ar, { poBtn: 'طباعة ملصق QR', poTitle: 'طباعة ملصق QR', poLayout: 'الشكل', poA4: 'ملصق A4', poCards: 'بطاقات طاولة (4 في الصفحة)', poLang: 'اللغة', poPrices: 'إظهار الخدمات والأسعار',
  poHelp: 'في نافذة الطباعة اختار A4، وفعّل "رسومات الخلفية" باش تطلع الألوان.', poPrint: 'طباعة',
  poHeadBk: 'امسح الرمز واحجز أو خذ دورك', poHeadQ: 'امسح الرمز وتابع دورك من تلفونك', poStep1: 'امسح الرمز بكاميرا التلفون', poStep2Bk: 'احجز موعد أو خذ دورك توا', poStep2Q: 'خذ دورك بدون أي تطبيق',
  poStep3: 'تلفونك يرن أول ما يجي دورك', poPriceList: 'الخدمات والأسعار', poContact: 'واتساب / اتصال:' });
Object.assign(VQ.STR.en, {
  msOpen: 'Morning summary', msTitle: 'Good morning, {biz}', msYesterday: 'Yesterday', msLastDay: 'Last open day ({day})', msNoVisits: 'No visits in the last week.',
  msServed: '{n} customers served', msNs: "{n} didn't show up", msWait: 'Average wait {m} min', msBetter: 'better than last week ({m} min)', msWorse: 'longer than last week ({m} min)',
  msSales: 'Estimated sales:', msRate: 'Rating {r} ★ from {n} customers', msLow: '{r} ★ from {name} at {time}',
  msToday: 'Today', msClosed: 'Closed today', msBk: '{n} bookings', msFirst: 'first at {time}{name}', msWith: 'with {name}', msPeak: 'Busiest expected {from} – {to}',
  msFreeAfter: '{name} has no bookings after {time}, good for walk-ins', msFreeAll: '{name} has no bookings today', msWl: '{n} on the waiting list for today',
  msTodo: 'Worth doing', msLapsed: '{n} regular customers have not come back in 30+ days. Invite them on WhatsApp', msGift: 'Loyalty gift due today: {name}',
  msLowTodo: 'Reply to the low rating to show you care', msNothing: 'Nothing urgent. Have a good day!'
});
Object.assign(VQ.STR.ar, {
  msOpen: 'ملخص الصباح', msTitle: 'صباح الخير، {biz}', msYesterday: 'أمس', msLastDay: 'آخر يوم شغل ({day})', msNoVisits: 'مافيش زيارات في الأسبوع اللي فات.',
  msServed: '{n} زبون تخدموا', msNs: '{n} ما جوش', msWait: 'متوسط الانتظار {m} دقيقة', msBetter: 'أحسن من الأسبوع اللي فات ({m} د)', msWorse: 'أطول من الأسبوع اللي فات ({m} د)',
  msSales: 'المبيعات التقديرية:', msRate: 'التقييم {r} ★ من {n} زبون', msLow: '{r} ★ من {name} الساعة {time}',
  msToday: 'اليوم', msClosed: 'مقفول اليوم', msBk: '{n} حجز', msFirst: 'أول واحد {time}{name}', msWith: 'مع {name}', msPeak: 'أزحم وقت متوقع {from} – {to}',
  msFreeAfter: '{name}: مافيش حجوزات بعد {time}، وقت مناسب لزبائن بدون حجز', msFreeAll: '{name}: مافيش حجوزات اليوم', msWl: '{n} في قائمة الانتظار لليوم',
  msTodo: 'يستاهل تديره', msLapsed: '{n} زبائن دائمين ما رجعوش من أكثر من 30 يوم، ادعوهم بالواتساب', msGift: 'هدية الولاء مستحقة اليوم: {name}',
  msLowTodo: 'رد على التقييم المنخفض باش يحس الزبون بالاهتمام', msNothing: 'مافيش حاجة مستعجلة. نهارك زين!'
});
Object.assign(VQ.STR.en, { ivTitle: 'Invite back', ivSub: 'Regular customers (3+ visits) who have not come in 30 to 90 days. Tap WhatsApp to send them an invite with your booking link.', ivMeta: '{n} visits · last visit {d} days ago', ivSent: 'Sent' });
Object.assign(VQ.STR.ar, { ivTitle: 'ادعوهم يرجعوا', ivSub: 'زبائن دائمين (3 زيارات أو أكثر) ما جوش من 30 لين 90 يوم. اضغط واتساب وتبعتلهم دعوة فيها رابط الحجز.', ivMeta: '{n} زيارات · آخر زيارة من {d} يوم', ivSent: 'تبعتت' });

/* ---------- VQ directory: categories and cities ---------- */
VQ.DIR_CATS = {
  restaurant: { icon: '🍔', en: 'Restaurants', ar: 'المطاعم' },
  spa: { icon: '💆', en: 'Spas', ar: 'مراكز السبا' },
  beauty: { icon: '💅', en: 'Beauty centers and salons', ar: 'مراكز التجميل والصالونات' },
  clinic: { icon: '🩺', en: 'Clinics', ar: 'العيادات' },
  hospital: { icon: '🏥', en: 'Hospitals and medical complexes', ar: 'المستشفيات والمجمعات الطبية' }
};
VQ.CITIES = {
  tripoli: { en: 'Tripoli', ar: 'طرابلس' }, benghazi: { en: 'Benghazi', ar: 'بنغازي' }, misrata: { en: 'Misrata', ar: 'مصراتة' },
  zawiya: { en: 'Zawiya', ar: 'الزاوية' }, zliten: { en: 'Zliten', ar: 'زليتن' }, khoms: { en: 'Khoms', ar: 'الخمس' },
  gharyan: { en: 'Gharyan', ar: 'غريان' }, sabratha: { en: 'Sabratha', ar: 'صبراتة' }, sirte: { en: 'Sirte', ar: 'سرت' },
  bayda: { en: 'Bayda', ar: 'البيضاء' }, tobruk: { en: 'Tobruk', ar: 'طبرق' }, sabha: { en: 'Sabha', ar: 'سبها' },
  derna: { en: 'Derna', ar: 'درنة' }, ajdabiya: { en: 'Ajdabiya', ar: 'أجدابيا' }
};
Object.assign(VQ.STR.en, { bDir: 'Show in VQ directory', bDirCat: 'Category', bDirCity: 'City', bDirNeedCity: 'Choose a city first', bDirLl: 'Map location', bDirLlHelp: 'Optional, for "Near me": in Google Maps, press and hold on the place, then copy the numbers (latitude, longitude).' });
Object.assign(VQ.STR.ar, { bDir: 'يظهر في دليل VQ', bDirCat: 'الفئة', bDirCity: 'المدينة', bDirNeedCity: 'اختار المدينة أولاً', bDirLl: 'الموقع على الخريطة', bDirLlHelp: 'اختياري، لميزة "قريب مني": في خرائط جوجل اضغط مطوّلاً على المكان وانسخ الأرقام (خط العرض، خط الطول).' });
