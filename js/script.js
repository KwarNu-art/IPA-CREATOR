/* Saw Kwar Nu — Personal Profile
   Language toggle (EN / မြန်မာ), day/night theme, hamburger drawer,
   lightweight snow, scroll reveal, stat counters. No libraries. */
(function () {
  'use strict';

  /* ---------- i18n dictionary ---------- */
  var I18N = {
    my: {
      menuTitle: 'မီနူး',
      navHome: 'ပင်မစာမျက်နှာ', navAbout: 'ကျွန်တော့်အကြောင်း',
      navEducation: 'ပညာရေး', navPassions: 'ဝါသနာများ',
      navJourney: 'ခရီးလမ်း', navFamily: 'မွေးရပ်နှင့် မိသားစု',
      navLove: 'ကျွန်တော့်ချစ်သူ',
      navFaith: 'ယုံကြည်ခြင်းနှင့် ခရစ္စမတ်', navGallery: 'ဓာတ်ပုံများ',
      navConnect: 'ဆက်သွယ်ရန်',
      drawerNote: 'Merry Christmas & God Bless You 🎄',
      christmasBanner: '🎄 Merry Christmas & God Bless You',
      heroEyebrow: 'ကိုယ်ပိုင် ပရိုဖိုင်',
      heroSub: 'Business Management ပညာရှင် • App Developer & Tech Modder • အနာဂတ် လုပ်ငန်းရှင်',
      heroBadge: 'အသက် ၂၂ နှစ် | မြောင်းမြ & ဝါးခယ်မ၊ ဧရာဝတီ၊ မြန်မာ',
      ctaJourney: 'ကျွန်တော့်ခရီးလမ်း', ctaConnect: 'ဆက်သွယ်ရန်',
      samplePhoto: 'Saw Kwar Nu',
      aboutEyebrow: 'ကျွန်တော့်အကြောင်း',
      aboutTitle: 'စီးပွားရေး၊ နည်းပညာနှင့် ဘောလုံးကို ချစ်သူ',
      aboutLead: 'ကျွန်တော်က Saw Kwar Nu ပါ။ မြောင်းမြရှိ MUAS မှာ Business Management ကို တတိယနှစ်အဖြစ် သင်ယူနေပြီး app တည်ဆောက်ခြင်း၊ IT နှင့် software modding ကို ဝါသနာပါပါတယ်။ ကျွန်တော့်ရည်မှန်းချက်က ကိုယ်ပိုင် ထုတ်ကုန်တစ်ခုနှင့် ကိုယ်ပိုင် လုပ်ငန်း၊ ဒေသတွင်း ကုမ္ပဏီတစ်ခု တည်ထောင်ဖို့ ဖြစ်ပါတယ်။',
      statAge: 'အသက်', statYearSuffix: 'နှစ်', statYear: 'ကောလိပ် တတိယနှစ်',
      statHeritageNum: 'ကရင် + မြန်မာ', statHeritage: 'လူမျိုး',
      statFaith: 'ခရစ်ယာန် ယုံကြည်ခြင်း',
      eduEyebrow: 'ပညာရေး', eduTitle: 'MUAS — မြောင်းမြ',
      eduBody1: 'Myanmar Union Adventist Seminary (MUAS) မှာ Business Management ကို အထူးပြုသင်ယူနေပြီး လက်ရှိ တတိယနှစ် ဖြစ်ပါတယ်။ GPA 3.48 နှင့်အထက် ရရှိထားပါတယ်။',
      eduBody2: 'စီးပွားရေး အသိပညာနှင့် နည်းပညာ ကျွမ်းကျင်မှုကို ပေါင်းစပ်ပြီး အနာဂတ်မှာ ကိုယ်ပိုင်လုပ်ငန်း တည်ထောင်ဖို့ ပြင်ဆင်နေပါတယ်။',
      chipMajor: 'Business Management', chipYear: 'တတိယနှစ်',
      chipPlace: 'မြောင်းမြ၊ ဧရာဝတီ',
      passEyebrow: 'ဝါသနာများ', passTitle: 'ကျွန်တော် ချစ်တဲ့အရာများ',
      pass1Title: 'App Development',
      pass1Body: 'ကိုယ်ပိုင် app များ ဖန်တီးတည်ဆောက်ရတာကို နှစ်သက်ပါတယ်။',
      pass2Title: 'IT & Software Modding',
      pass2Body: 'ဖုန်းနှင့် software တွေ ဘယ်လိုအလုပ်လုပ်လဲ လေ့လာပြီး ပြင်ဆင်စမ်းသပ်ရတာကို ဝါသနာပါပါတယ်။',
      pass3Title: 'ဘောလုံး',
      pass3Body: 'ဘောလုံးကစားရတာက ကျွန်တော့်အတွက် ပျော်ရွှင်မှုနှင့် စည်းလုံးမှုပါ။',
      pass4Title: 'စီးပွားရေး',
      pass4Body: 'ကိုယ်ပိုင် ထုတ်ကုန်နှင့် ဒေသတွင်း ကုမ္ပဏီတစ်ခု တည်ထောင်ချင်ပါတယ်။',
      journeyEyebrow: 'ခရီးလမ်း', journeyTitle: 'ကျွန်တော့်ခရီးလမ်း',
      j1Title: 'မွေးရပ်မြေ — မြဂိုးကြီးရွာ',
      j1Body: 'ဧရာဝတီတိုင်း၊ ဝါးခယ်မမြို့နယ်၊ မြဂိုးကြီးရွာမှာ မွေးဖွားကြီးပြင်းခဲ့ပါတယ်။',
      j2Title: 'MUAS — မြောင်းမြ',
      j2Body: 'Business Management ကို သင်ယူပြီး GPA 3.48+ ရရှိထားပါတယ်။',
      j3Title: 'App နှင့် နည်းပညာ',
      j3Body: 'App development၊ IT နှင့် software modding ကို ကိုယ်တိုင် လေ့လာတည်ဆောက်နေပါတယ်။',
      j4Title: 'အနာဂတ် လုပ်ငန်းရှင်',
      j4Body: 'ကိုယ်ပိုင် ထုတ်ကုန်တစ်ခုနှင့် ဒေသတွင်း ကုမ္ပဏီတစ်ခု တည်ထောင်ဖို့ ရည်မှန်းထားပါတယ်။',
      ayeyarwadyCaption: 'ဧရာဝတီမြစ် — ကျွန်တော့်မွေးရပ်မြေ',
      familyEyebrow: 'မွေးရပ်နှင့် မိသားစု', familyTitle: 'ဧရာဝတီက လာသူ',
      familyBody: 'ကျွန်တော်က ကရင် + မြန်မာ လူမျိုးဖြစ်ပြီး ဧရာဝတီတိုင်း၊ ဝါးခယ်မမြို့နယ်၊ မြဂိုးကြီးရွာမှာ မွေးဖွားပြီး နေထိုင်ပါတယ်။',
      fatherLabel: 'ဖခင်', motherLabel: 'မိခင်', brotherLabel: 'ညီငယ်',
      loveEyebrow: 'ကျွန်တော့်ချစ်သူ',
      loveTitle: 'Saw Kwar Nu ❤️ Jain Moe',
      loveBody: 'ကျွန်တော့်ဘဝရဲ့ အလှဆုံးအစိတ်အပိုင်းတစ်ခုက Jain Moe ပါ။ အတူတူရှိခဲ့တာ ၁ နှစ် ၅ လ ၁ ရက် ပြည့်ခဲ့ပြီး ဒီဇင်ဘာ ၂၁ ရက်နေ့က ကျွန်တော်တို့ရဲ့ anniversary နေ့ဖြစ်ပါတယ်။ နောက်နှစ်ပေါင်းများစွာ အတူတူ ဆက်လက်လျှောက်လှမ်းချင်ပါတယ်။',
      loveChip1: '❤️ ၁ နှစ် ၅ လ ၁ ရက်',
      loveChip2: 'Anniversary — ဒီဇင်ဘာ ၂၁',
      faithEyebrow: 'ယုံကြည်ခြင်းနှင့် ခရစ္စမတ်',
      faithTitle: 'Merry Christmas & God Bless You 🎄',
      faithBody: 'ကျွန်တော်က Seventh-day Adventist (SDA) ခရစ်ယာန်တစ်ဦး ဖြစ်ပါတယ်။ ဤခရစ္စမတ်ရာသီမှာ သင့်နှင့် သင့်မိသားစုအပေါ် ငြိမ်သက်ခြင်းနှင့် ကောင်းချီးများ ကျရောက်ပါစေလို့ ဆုတောင်းပေးပါတယ်။',
      verseText: '“အမြင့်ဆုံးသော အရပ်၌ ဘုရားသခင်သည် ဘုန်းကြီးတော်မူစေသတည်း။ မြေကြီးပေါ်မှာလည်း ငြိမ်သက်ခြင်းရှိပါစေသော။”',
      verseRef: '— လုကာ ၂:၁၄',
      galleryEyebrow: 'ဓာတ်ပုံများ', galleryTitle: 'ဓာတ်ပုံမှတ်တမ်း',
      g1: 'MUAS ကျောင်းဝင်း', g2: 'ဧရာဝတီ နေဝင်ချိန်', g3: 'ဘောလုံး',
      g4: 'App တည်ဆောက်ခြင်း', g5: 'MUAS ဆိုင်းဘုတ်', g6: 'ဧရာဝတီမြစ်',
      connectEyebrow: 'ဆက်သွယ်ရန်', connectTitle: 'အတူတူ တည်ဆောက်ကြစို့',
      connectBody: 'App idea၊ စီးပွားရေး အခွင့်အလမ်း ဒါမှမဟုတ် မိတ်ဆွေအဖြစ် ဆက်သွယ်ချင်ရင် GitHub မှာ ကျွန်တော့်ကို တွေ့နိုင်ပါတယ်။',
      footerLine: 'မြောင်းမြ & ဝါးခယ်မ၊ ဧရာဝတီ၊ မြန်မာ',
      credits: 'ဓာတ်ပုံများ — MUAS (muas.edu.mm)၊ Pexels နမူနာပုံ၊ Ayeyarwady ပုံများ (Good Tourism Blog / GEO ExPro)၊ Unsplash (Austin Distel) နှင့် အခြားရင်းမြစ်များ။ အသေးစိတ်ကို README.txt မှာ ကြည့်ပါ။'
    },
    en: {
      menuTitle: 'Menu',
      navHome: 'Home', navAbout: 'About Me', navEducation: 'Education',
      navPassions: 'Passions', navJourney: 'My Journey',
      navFamily: 'Roots & Family', navLove: 'My Love', navFaith: 'Faith & Christmas',
      navGallery: 'Gallery', navConnect: 'Connect',
      drawerNote: 'Merry Christmas & God Bless You 🎄',
      christmasBanner: '🎄 Merry Christmas & God Bless You',
      heroEyebrow: 'Personal Profile',
      heroSub: 'Business Management Scholar • App Developer & Tech Modder • Future Founder',
      heroBadge: '22 Years Old | Myaungmya & Wakema, Ayeyarwady, Myanmar',
      ctaJourney: 'Explore My Journey', ctaConnect: 'Connect With Me',
      samplePhoto: 'Saw Kwar Nu',
      aboutEyebrow: 'About Me',
      aboutTitle: 'Business, Technology & Football',
      aboutLead: "I am Saw Kwar Nu, a third-year Business Management student at MUAS in Myaungmya. I love creating apps, IT and software modding. My aim is to build my own business and a local company with my own product.",
      statAge: 'Years Old', statYearSuffix: 'rd Year', statYear: 'College Student',
      statHeritageNum: 'Karen + Burmese', statHeritage: 'Heritage',
      statFaith: 'Christian Faith',
      eduEyebrow: 'Education', eduTitle: 'MUAS — Myaungmya',
      eduBody1: 'I study Business Management at Myanmar Union Adventist Seminary (MUAS) in Myaungmya. I am in my third year, with a GPA of 3.48 and above.',
      eduBody2: 'I am combining business knowledge with technology skills to prepare for founding my own business in the future.',
      chipMajor: 'Business Management', chipYear: 'Third Year',
      chipPlace: 'Myaungmya, Ayeyarwady',
      passEyebrow: 'Passions', passTitle: 'Things I Love',
      pass1Title: 'App Development',
      pass1Body: 'I love creating and building my own apps.',
      pass2Title: 'IT & Software Modding',
      pass2Body: 'I enjoy learning how phones and software work, and modifying them.',
      pass3Title: 'Football',
      pass3Body: 'Playing football brings me joy, energy and teamwork.',
      pass4Title: 'Entrepreneurship',
      pass4Body: 'I want to build my own product and a local company.',
      journeyEyebrow: 'Journey', journeyTitle: 'My Journey',
      j1Title: 'Roots — Mya Goe Gyi Village',
      j1Body: 'I was born and raised in Mya Goe Gyi village, Wakema, Ayeyarwady Region.',
      j2Title: 'MUAS — Myaungmya',
      j2Body: 'Studying Business Management with a GPA of 3.48+.',
      j3Title: 'Apps & Technology',
      j3Body: 'Teaching myself app development, IT and software modding by building.',
      j4Title: 'Future Founder',
      j4Body: 'My goal: my own product and a local company of my own.',
      ayeyarwadyCaption: 'The Ayeyarwady River — my home',
      familyEyebrow: 'Roots & Family', familyTitle: 'From Ayeyarwady',
      familyBody: 'I am Karen + Burmese, born and living in Mya Goe Gyi village, Wakema, Ayeyarwady Region, Myanmar.',
      fatherLabel: 'Father', motherLabel: 'Mother', brotherLabel: 'Younger Brother',
      loveEyebrow: 'My Love',
      loveTitle: 'Saw Kwar Nu ❤️ Jain Moe',
      loveBody: 'One of the most beautiful parts of my life is Jain Moe. We have been together for 1 year, 5 months and 1 day, and December 21 is our anniversary. I hope we keep walking together for many more years.',
      loveChip1: '❤️ 1 Year 5 Months 1 Day',
      loveChip2: 'Anniversary — December 21',
      faithEyebrow: 'Faith & Christmas',
      faithTitle: 'Merry Christmas & God Bless You 🎄',
      faithBody: 'I am a Seventh-day Adventist (SDA) Christian. This Christmas season, I pray peace and blessings over you and your family.',
      verseText: '“Glory to God in the highest heaven, and on earth peace to those on whom his favor rests.”',
      verseRef: '— Luke 2:14',
      galleryEyebrow: 'Gallery', galleryTitle: 'Photo Gallery',
      g1: 'MUAS Campus', g2: 'Ayeyarwady Sunset', g3: 'Football',
      g4: 'Building Apps', g5: 'MUAS Sign', g6: 'Ayeyarwady River',
      connectEyebrow: 'Connect', connectTitle: "Let's Build Together",
      connectBody: 'For app ideas, business opportunities, or simply to say hello, you can find me on GitHub.',
      footerLine: 'Myaungmya & Wakema, Ayeyarwady, Myanmar',
      credits: 'Photos — MUAS (muas.edu.mm), Ayeyarwady photos (Good Tourism Blog / GEO ExPro), Unsplash (Austin Distel) and other sources. See README.txt for details.'
    }
  };

  function store(key, value) {
    try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); }
    catch (e) { return null; }
  }

  /* ---------- language ---------- */
  var lang = store('skn-lang') || 'my';
  var langBtn = document.getElementById('langBtn');
  var langLabel = document.getElementById('langLabel');
  function applyLang(next) {
    lang = I18N[next] ? next : 'my';
    document.documentElement.setAttribute('lang', lang);
    var dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    langLabel.textContent = lang === 'my' ? 'EN' : 'မြန်မာ';
    store('skn-lang', lang);
  }
  langBtn.addEventListener('click', function () { applyLang(lang === 'my' ? 'en' : 'my'); });
  applyLang(lang);

  /* ---------- day / night theme ---------- */
  var themeBtn = document.getElementById('themeBtn');
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store('skn-theme', next);
  });

  /* ---------- hamburger drawer ---------- */
  var burger = document.getElementById('burgerBtn');
  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('scrim');
  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    scrim.hidden = !open;
    requestAnimationFrame(function () { scrim.classList.toggle('show', open); });
    if (open) { var first = drawer.querySelector('a'); if (first) first.focus(); }
    else burger.focus();
  }
  burger.addEventListener('click', function () {
    setDrawer(!drawer.classList.contains('open'));
  });
  scrim.addEventListener('click', function () { setDrawer(false); });
  drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setDrawer(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false);
  });

  /* ---------- scroll reveal + counters ---------- */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (reduced) { el.textContent = target.toFixed(decimals); return; }
    var start = null, duration = 1100;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('[data-count]').forEach(animateCount);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  /* ---------- lightweight snow ---------- */
  var canvas = document.getElementById('snow');
  var ctx = canvas.getContext('2d');
  var snowBtn = document.getElementById('snowBtn');
  var flakes = [], rafId = null, snowOn = !reduced;
  function resize() {
    canvas.width = window.innerWidth;   /* DPR capped at 1 for performance */
    canvas.height = window.innerHeight;
    var count = Math.min(70, Math.round(window.innerWidth / 18));
    flakes = [];
    for (var i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.2,
        s: 0.25 + Math.random() * 0.7,          /* gentle fall speed */
        drift: Math.random() * Math.PI * 2,     /* sway phase */
        o: 0.35 + Math.random() * 0.55
      });
    }
  }
  function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.fillStyle = dark ? '#ffffff' : '#c89b6d';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.s;
      f.drift += 0.008;
      f.x += Math.sin(f.drift) * 0.35;
      if (f.y > canvas.height + 4) { f.y = -4; f.x = Math.random() * canvas.width; }
      if (f.x > canvas.width + 4) f.x = -4;
      if (f.x < -4) f.x = canvas.width + 4;
      ctx.globalAlpha = f.o;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(drawSnow);
  }
  function setSnow(on) {
    snowOn = on;
    snowBtn.setAttribute('aria-pressed', String(on));
    if (on && !rafId) { resize(); rafId = requestAnimationFrame(drawSnow); }
    if (!on && rafId) {
      cancelAnimationFrame(rafId); rafId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  snowBtn.addEventListener('click', function () { setSnow(!snowOn); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = null; }
    else if (!document.hidden && snowOn && !rafId) rafId = requestAnimationFrame(drawSnow);
  });
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { if (snowOn) resize(); }, 200);
  });
  setSnow(snowOn);
})();
