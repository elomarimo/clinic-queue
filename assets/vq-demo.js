/* VQ demo data: fills a demo business with ~2 months of realistic visits, ratings,
   bookings, customers and a live queue, so sales visits show a lived-in system.
   Used from the owner page only (owner rights are needed to write it). */
(function () {
  'use strict';
  var VQ = window.VQ, B = VQ.book;

  var FIRST_F = ['منى', 'هالة', 'سارة', 'نادية', 'ريم', 'لينا', 'أمل', 'رانيا', 'نور', 'مريم', 'سلمى', 'هدى', 'فاطمة', 'عائشة', 'خديجة', 'إيمان', 'أسماء', 'رحاب', 'سمية', 'آمنة', 'وفاء', 'نسرين', 'هناء', 'ليلى', 'دعاء', 'شيماء', 'جميلة', 'زينب', 'حنان', 'غادة'];
  var FIRST_M = ['محمد', 'أحمد', 'علي', 'عمر', 'خالد', 'مصطفى', 'إبراهيم', 'يوسف', 'عبدالله', 'حسن', 'طارق', 'صالح', 'معاذ', 'أنس', 'سالم', 'فرج', 'نوري', 'عادل', 'مهند', 'وليد'];
  var LAST = ['الورفلي', 'المصراتي', 'الزوي', 'الفيتوري', 'بن علي', 'القذافي', 'الترهوني', 'المقريف', 'الشريف', 'العبيدي', 'الكيلاني', 'بن صالح', 'الطرابلسي', 'الغرياني', 'المجبري', 'السويحلي', 'الدرسي', 'البرعصي', 'الحاسي', 'بوخطوة'];
  var COMMENTS = {
    ar: ['خدمة ممتازة وتعامل راقي', 'الانتظار كان قصير، شكراً', 'نظيف ومرتب', 'أكيد بنرجع مرة ثانية', 'التطبيق سهل وما استنيتش واجد', 'شكراً على الاهتمام', 'كان فيه شوية تأخير بس الخدمة ممتازة'],
    en: ['Great service, very friendly', 'Short wait, thank you', 'Clean and well organised', 'Will definitely come back', 'Easy to follow my turn on my phone']
  };
  var PRESETS = {
    spa: { female: true, services: [['Massage', 'مساج', 60, 150], ['Facial', 'تنظيف بشرة', 45, 120], ['Moroccan bath', 'حمام مغربي', 60, 180], ['Body scrub', 'تقشير الجسم', 45, 140]], team: ['Asma', 'Huda', 'Salma'], gift: 'جلسة تنظيف بشرة مجانية', perDay: [14, 24] },
    beauty: { female: true, services: [['Haircut', 'قص شعر', 45, 80], ['Hair styling', 'تسريحة', 60, 120], ['Nails', 'أظافر', 45, 90], ['Makeup', 'مكياج', 60, 200]], team: ['Rania', 'Noor', 'Mariam'], gift: 'تسريحة مجانية', perDay: [16, 28] },
    clinic: { female: false, services: [['Consultation', 'كشف', 20, 100], ['Follow-up', 'مراجعة', 15, 50], ['Procedure', 'إجراء', 40, 250]], team: ['Dr. Ahmed', 'Dr. Mona', 'Dr. Khaled'], gift: 'مراجعة مجانية', perDay: [20, 34] },
    restaurant: { female: false, services: [['Dine-in', 'داخل المطعم', 10, 0], ['Takeaway', 'سفري', 8, 0]], team: [], gift: 'وجبة مجانية', perDay: [45, 80] }
  };
  var OFFERS = {
    spa: [['عرض الأسبوع: مساج + حمام مغربي', 'Weekly offer: massage + Moroccan bath', 'لين نهاية الشهر', 'Until the end of the month', '280 LYD'], ['تنظيف بشرة مجاني مع كل 6 زيارات', 'Free facial every 6 visits', 'بطاقة الولاء', 'Loyalty card', '']],
    beauty: [['باقة العروس', 'Bridal package', 'مكياج + تسريحة + أظافر', 'Makeup + styling + nails', '350 LYD'], ['خصم 20% يوم الأحد', '20% off on Sundays', 'على قص الشعر', 'On haircuts', '']],
    clinic: [['فحص شامل', 'Full check-up', 'كشف + تحاليل أساسية', 'Consultation + basic tests', '180 LYD'], ['المراجعة مجانية خلال أسبوعين', 'Free follow-up within 2 weeks', '', '', '']],
    restaurant: [['وجبة العائلة', 'Family meal', '4 أشخاص', 'For 4 people', '95 LYD'], ['مشروب مجاني مع كل طلب سفري', 'Free drink with every takeaway', '', '', '']]
  };

  var seed = 12345;
  function rnd() { seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function chance(p) { return rnd() < p; }
  function newId(db) { return db.ref().push().key; }
  function phone() { return '09' + pick(['1', '2', '4']) + String(ri(1000000, 9999999)); }
  function pad3(n) { return (n < 10 ? '00' : n < 100 ? '0' : '') + n; }
  function hm(min) { return ('0' + Math.floor(min / 60)).slice(-2) + ':' + ('0' + (min % 60)).slice(-2); }

  /* Builds every node for the business and writes it in one update. Returns a summary. */
  function build(db, slug) {
    var base = db.ref('biz/' + slug);
    return base.child('pub/profile').once('value').then(function (ps) {
      var profile = ps.val() || {};
      var type = PRESETS[profile.type] ? profile.type : 'spa';
      var P = PRESETS[type], isRest = type === 'restaurant';
      seed = 12345 + slug.length * 7;
      var upd = {}, now = Date.now(), today = VQ.dayKey();

      // ---- profile: services, staff, hours, booking, loyalty ----
      var services = {}, team = {};
      return Promise.all([base.child('pub/services').once('value'), base.child('pub/team').once('value')]).then(function (r) {
        services = r[0].val() || {};
        team = r[1].val() || {};
        if (!Object.keys(services).length) P.services.forEach(function (s, i) { services['s' + (i + 1)] = { en: s[0], ar: s[1], min: s[2], price: s[3] || null }; });
        else Object.keys(services).forEach(function (k, i) { if (!services[k].price && P.services[i] && P.services[i][3]) services[k].price = P.services[i][3]; });
        if (!isRest && !Object.keys(team).filter(function (k) { return team[k] && team[k].on !== false; }).length) {
          team = {}; P.team.forEach(function (n, i) { team['t' + (i + 1)] = { name: n, on: true }; });
        }
        upd['pub/services'] = services;
        if (!isRest) upd['pub/team'] = team;
        var hours = profile.hours;
        if (!hours) { hours = {}; for (var d = 0; d < 7; d++) hours[d] = { on: true, o: d === 5 ? '16:00' : (isRest ? '12:00' : '10:00'), c: isRest ? '23:30' : '22:00' }; }
        var pf = { hours: hours, perTeam: !isRest, booking: !isRest, bookDays: profile.bookDays || 14, minNotice: profile.minNotice != null ? profile.minNotice : 1, cur: profile.cur || 'LYD',
          loyal: { on: true, n: 6, gift: P.gift }, ticketMode: isRest ? 'manual' : 'auto', prefix: isRest ? '' : (profile.prefix || 'A') };
        if (!profile.phone) pf.phone = '0913199217';
        Object.keys(pf).forEach(function (k) { upd['pub/profile/' + k] = pf[k]; });
        var prof = Object.assign({}, profile, pf);

        var svcIds = Object.keys(services), tmIds = isRest ? [] : Object.keys(team).filter(function (k) { return team[k] && team[k].on !== false; });
        var svcW = svcIds.map(function (k, i) { return i === 0 ? 4 : i === 1 ? 3 : 2; });
        function pickSvc() { var tot = svcW.reduce(function (a, b) { return a + b; }, 0), x = rnd() * tot; for (var i = 0; i < svcIds.length; i++) { x -= svcW[i]; if (x <= 0) return svcIds[i]; } return svcIds[0]; }
        function svcMin(k) { return +(services[k] && services[k].min) || 30; }
        function svcName(k) { return services[k] ? (services[k].en || services[k].ar || '') : ''; }

        // ---- customers: regulars come back often ----
        var people = [];
        for (var i = 0; i < 140; i++) {
          var fem = P.female ? chance(0.92) : chance(0.45);
          people.push({ name: (fem ? pick(FIRST_F) : pick(FIRST_M)) + ' ' + pick(LAST), phone: phone(), w: i < 25 ? 6 : i < 70 ? 2 : 1 });
        }
        var totW = people.reduce(function (a, p) { return a + p.w; }, 0);
        function person() { var x = rnd() * totW; for (var i = 0; i < people.length; i++) { x -= people[i].w; if (x <= 0) return people[i]; } return people[0]; }

        // ---- history: last 60 days, busier evenings and weekends ----
        var hist = {}, rate = {}, bk = {}, privBk = {}, sec = {}, lock = {}, nVisits = 0, nBk = 0;
        var peaks = isRest ? [[13 * 60, 15 * 60, 3], [19 * 60, 22 * 60, 4]] : [[11 * 60, 13 * 60, 2], [17 * 60, 21 * 60, 3]];
        function visitTime(o, c) {
          for (var tries = 0; tries < 6; tries++) {
            var m = ri(o, c - 20), w = 1;
            peaks.forEach(function (pk) { if (m >= pk[0] && m < pk[1]) w = pk[2]; });
            if (rnd() * 4 < w) return m;
          }
          return ri(o, c - 20);
        }
        for (var back = 60; back >= 0; back--) {
          var d = B.addDays(today, -back), h = B.dayHours(prof, d);
          if (!h) continue;
          var wd = B.dateOf(d).getDay(), busy = (wd === 4 || wd === 6) ? 1.3 : wd === 5 ? 0.7 : 1;
          var n = Math.round(ri(P.perDay[0], P.perDay[1]) * busy);
          var nowMin = new Date().getHours() * 60 + new Date().getMinutes();
          if (back === 0) { if (nowMin <= h.o + 30) continue; n = Math.round(n * Math.min(1, (nowMin - h.o) / (h.c - h.o)) * 0.85); }
          var times = []; for (var v = 0; v < n; v++) times.push(visitTime(h.o, back === 0 ? Math.min(h.c, nowMin - 20) : h.c));
          times.sort(function (a, b) { return a - b; });
          var mk = d.slice(0, 7), dayStart = B.dateOf(d).getTime();
          times.forEach(function (m, idx) {
            var id = newId(db), sv = pickSvc(), tm = tmIds.length ? pick(tmIds) : '', who = chance(isRest ? 0.45 : 0.85) ? person() : null;
            var peak = peaks.some(function (pk) { return m >= pk[0] && m < pk[1]; });
            var wait = isRest ? ri(4, peak ? 22 : 12) : ri(2, peak ? 35 : 15), len = Math.max(5, svcMin(sv) + ri(-8, 12));
            var t0 = dayStart + m * 60000, ns = chance(isRest ? 0.03 : 0.07);
            var fromBk = !isRest && who && chance(0.3);
            hist[mk] = hist[mk] || {};
            hist[mk][id] = { tk: isRest ? String(ri(10, 99)) : (prof.prefix || 'A') + pad3(idx + 1), name: who ? who.name : '', phone: who ? who.phone : '', addr: '', note: '',
              svc: sv, svcName: svcName(sv), tm: tm, tmName: tm ? team[tm].name : '', vip: !!fromBk, t: t0, ct: t0 + wait * 60000, dt: t0 + (wait + (ns ? 2 : len)) * 60000, res: ns ? 'skip' : 'done' };
            nVisits++;
            if (!ns && who && chance(0.35)) {
              var st = rnd(), r = st < 0.62 ? 5 : st < 0.88 ? 4 : st < 0.96 ? 3 : st < 0.99 ? 2 : 1, rv = { r: r, t: t0 + (wait + len + ri(5, 90)) * 60000 };
              if (chance(0.35)) rv.c = r >= 4 ? pick(COMMENTS.ar) : 'كان فيه انتظار شوية';
              rate[mk] = rate[mk] || {}; rate[mk][id] = rv;
            }
            if (fromBk) {   // a booking that came in for this visit
              var bid = newId(db), s = Math.max(h.o, Math.round(m / 15) * 15);
              bk[bid] = { d: d, s: s, e: s + B.roundLen(svcMin(sv)), tm: tm || '_', svc: sv, st: 'arr', src: chance(0.6) ? 'web' : 'staff', k: B.key(s), code: B.shortCode(bid), c: t0 - ri(1, 6) * 86400000 };
              privBk[bid] = { name: who.name, phone: who.phone, note: '' };
              nBk++;
            }
          });
          // missed and cancelled bookings, for the booking report
          if (!isRest && back > 0 && chance(0.5)) {
            var who2 = person(), sv2 = pickSvc(), s2 = Math.round(ri(h.o, h.c - 60) / 15) * 15, b2 = newId(db);
            bk[b2] = { d: d, s: s2, e: s2 + B.roundLen(svcMin(sv2)), tm: tmIds.length ? pick(tmIds) : '_', svc: sv2, st: chance(0.5) ? 'ns' : 'x', src: 'web', k: B.key(s2), code: B.shortCode(b2), c: dayStart - 2 * 86400000, by: 'c' };
            privBk[b2] = { name: who2.name, phone: who2.phone, note: '' };
            nBk++;
          }
        }

        // ---- bookings from now to 7 days ahead, without double-booking a staff member ----
        if (!isRest) {
          var nowMin2 = new Date().getHours() * 60 + new Date().getMinutes(), lateDone = false;
          for (var ahead = 0; ahead <= 7; ahead++) {
            var dd = B.addDays(today, ahead), hh = B.dayHours(prof, dd); if (!hh) continue;
            var want = ahead === 0 ? 4 : ri(4, 9), busyT = {};
            for (var k2 = 0, tries = 0; k2 < want && tries < 60; tries++) {
              var sv3 = pickSvc(), len3 = B.roundLen(svcMin(sv3)), tm3 = tmIds.length ? pick(tmIds) : '_';
              var from = ahead === 0 ? Math.max(hh.o, Math.ceil((nowMin2 + 45) / 15) * 15) : hh.o;
              if (from + len3 > hh.c) break;
              var s3 = from + Math.floor(rnd() * ((hh.c - len3 - from) / 15 + 1)) * 15;
              var keys = B.lockKeys(s3, len3), clash = keys.some(function (k) { return busyT[tm3 + k]; });
              if (clash) continue;
              keys.forEach(function (k) { busyT[tm3 + k] = 1; });
              var who3 = person(), b3 = newId(db);
              bk[b3] = { d: dd, s: s3, e: s3 + len3, tm: tm3, svc: sv3, st: 'ok', src: chance(0.65) ? 'web' : 'staff', k: B.key(s3), code: B.shortCode(b3), c: now - ri(1, 5) * 86400000 };
              if (ahead === 0 && !lateDone && s3 - nowMin2 < 180) { bk[b3].late = 20; bk[b3].lt = now - 600000; lateDone = true; }
              privBk[b3] = { name: who3.name, phone: who3.phone, note: chance(0.2) ? 'أول زيارة' : '' };
              sec[b3] = B.token();
              keys.forEach(function (k) { lock[dd] = lock[dd] || {}; lock[dd][tm3] = lock[dd][tm3] || {}; lock[dd][tm3][k] = b3; });
              nBk++; k2++;
            }
          }
        }

        // ---- the live queue right now: some being served, some waiting ----
        var q = {}, pq = {}, cnt = Object.keys((hist[today.slice(0, 7)] || {})).filter(function (k) { return VQ.dayKey(hist[today.slice(0, 7)][k].t) === today; }).length;
        var lanes = tmIds.length ? tmIds.slice(0, 2) : [''];
        lanes.forEach(function (tm) {
          var id = newId(db), sv = pickSvc(), who = person(); cnt++;
          q[id] = { tk: isRest ? String(ri(10, 99)) : (prof.prefix || 'A') + pad3(cnt), st: 'c', svc: sv, tm: tm, t: now - ri(25, 45) * 60000, ct: now - ri(5, 30) * 60000 };
          pq[id] = { name: who.name, phone: who.phone };
        });
        for (var w = 0; w < (isRest ? 6 : 5); w++) {
          var idw = newId(db), svw = pickSvc(), whow = chance(0.8) ? person() : null; cnt++;
          q[idw] = { tk: isRest ? String(ri(10, 99)) : (prof.prefix || 'A') + pad3(cnt), st: 'w', svc: svw, tm: tmIds.length && chance(0.7) ? pick(tmIds) : '', t: now - (22 - w * 4) * 60000 };
          if (w === 1 && !isRest) q[idw].vip = true;
          pq[idw] = whow ? { name: whow.name, phone: whow.phone } : {};
        }

        // ---- customer notes, waiting list, TV offers ----
        var cust = {}, notes = ['تفضّل نفس المختصة كل مرة', 'حساسية من الزيوت القوية', 'زبونة دائمة، تحب الصبح', 'يفضّل التواصل بالواتساب', 'تجي مع بنتها عادة'];
        people.slice(0, 5).forEach(function (p, i) { cust[VQ.phoneKey(p.phone)] = { note: notes[i], ph: p.phone, by: 'demo', at: now - i * 86400000 }; });
        var wl = {};
        if (!isRest) { var pw = person(); wl[newId(db)] = { d: B.addDays(today, 2), svc: svcIds[0], tm: tmIds[0] || '_', name: pw.name, phone: pw.phone, note: 'أي وقت بعد العصر', lg: 'ar', t: now - 3600000 }; }
        var offers = {};
        (OFFERS[type] || OFFERS.spa).forEach(function (o, i) { offers['o' + (i + 1)] = { t: o[0], te: o[1], dt: o[2], de: o[3], p: o[4], on: true, o: i }; });

        upd['priv/hist'] = hist; upd['priv/rate'] = rate;
        upd['pub/bk'] = bk; upd['priv/bk'] = privBk; upd['sec'] = sec; upd['pub/lock'] = lock;
        upd['pub/q'] = q; upd['priv/q'] = pq; upd['pub/state'] = { day: today, counter: cnt };
        upd['priv/cust'] = cust; upd['priv/wl'] = wl; upd['pub/offers'] = offers; upd['pub/stats'] = null;
        var root = {}; Object.keys(upd).forEach(function (k) { root['biz/' + slug + '/' + k] = upd[k]; });
        return db.ref().update(root).then(function () { return { visits: nVisits, bookings: nBk, customers: people.length }; });
      });
    });
  }
  VQ.demo = { build: build };
})();
