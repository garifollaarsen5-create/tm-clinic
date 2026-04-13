// i18n dictionary
const I18N = {
  ru: {
    "nav.about":"О клинике","nav.services":"Услуги","nav.reviews":"Отзывы","nav.contacts":"Контакты",
    "cta.book":"Записаться","cta.wa":"Написать в WhatsApp",
    "hero.eyebrow":"Стоматология · Актобе · 2026",
    "hero.title1":"Здоровая улыбка —","hero.title2":"наше искусство",
    "hero.sub":"TM Clinic — современная стоматология с бережным подходом, передовым оборудованием и безупречной эстетикой.",
    "stats.smiles":"довольных улыбок","stats.exp":"лет опыта","stats.sterile":"стерильность",
    "hours.title":"Режим работы","hours.weekdays":"Пн — Пт","hours.weekends":"Сб — Вс","hours.route":"Построить маршрут →",
    "about.tag":"О клинике","about.title":"Стоматология, которой доверяют",
    "about.sub":"Мы создаём улыбки, которыми гордимся. Комфорт, безопасность и эстетика — в каждом визите.",
    "feat.1.t":"Бережное лечение","feat.1.d":"Современная анестезия и деликатный подход без боли и стресса.",
    "feat.2.t":"Технологии 2026","feat.2.d":"Цифровая диагностика, 3D-снимки и высокоточные материалы.",
    "feat.3.t":"Стерильность 100%","feat.3.d":"Строгие стандарты обработки инструментов и безопасности пациентов.",
    "feat.4.t":"Опытные врачи","feat.4.d":"Команда профессионалов с международной подготовкой.",
    "serv.tag":"Услуги","serv.title":"Полный спектр стоматологии",
    "serv.sub":"От профилактики до сложной имплантации — всё в одной клинике.",
    "s.1.t":"Терапия","s.1.d":"Лечение кариеса, реставрация, эстетические пломбы.",
    "s.2.t":"Эстетика","s.2.d":"Виниры, отбеливание, художественная реставрация.",
    "s.3.t":"Ортодонтия","s.3.d":"Брекеты и элайнеры — ровные зубы в комфорте.",
    "s.4.t":"Имплантация","s.4.d":"Надёжные импланты премиум-систем с гарантией.",
    "s.5.t":"Хирургия","s.5.d":"Безопасное удаление и сложные операции.",
    "s.6.t":"Детская стоматология","s.6.d":"Заботливый приём маленьких пациентов.",
    "rev.tag":"Отзывы","rev.title":"Нам доверяют 50 000+ пациентов",
    "rev.sub":"Истории улыбок из нашего Instagram — актуальные отзывы реальных клиентов.",
    "rev.1":"«Прекрасная клиника! Чисто, современно, врачи очень внимательные. Поставили виниры — результат превзошёл ожидания.»",
    "rev.2":"«Делала отбеливание и чистку. Всё на высшем уровне, абсолютно без боли. Рекомендую всем знакомым!»",
    "rev.3":"«Поставил имплант. Процедура быстрая, врач профессионал. Спасибо TM Clinic за новый зуб и уверенность!»",
    "rev.4":"«Водила ребёнка — персонал нашёл подход, дочка больше не боится стоматолога. Огромная благодарность!»",
    "rev.5":"«Ставил брекеты здесь, результат через год — идеальная улыбка. Сервис, цены, атмосфера — всё отлично.»",
    "rev.6":"«Очень уютно, приятная команда. Лечение кариеса прошло быстро и безболезненно. Буду возвращаться!»",
    "rev.more":"Все отзывы в Instagram",
    "cont.tag":"Контакты","cont.title":"Ждём вас в TM Clinic",
    "cont.sub":"Запишитесь удобным способом — мы на связи каждый день.",
    "cont.wa":"WhatsApp","cont.phone":"Телефон","cont.addr":"Адрес · 2GIS","cont.city":"Актобе, TM Clinic",
    "cont.open2gis":"Открыть в 2GIS →",
    "footer.rights":"Все права защищены"
  },
  kk: {
    "nav.about":"Клиника","nav.services":"Қызметтер","nav.reviews":"Пікірлер","nav.contacts":"Байланыс",
    "cta.book":"Жазылу","cta.wa":"WhatsApp-қа жазу",
    "hero.eyebrow":"Стоматология · Ақтөбе · 2026",
    "hero.title1":"Сау күлкі —","hero.title2":"біздің өнеріміз",
    "hero.sub":"TM Clinic — заманауи жабдықтары, ұқыпты көзқарасы және мінсіз эстетикасы бар стоматология.",
    "stats.smiles":"риза күлкі","stats.exp":"жыл тәжірибе","stats.sterile":"стерильдік",
    "hours.title":"Жұмыс уақыты","hours.weekdays":"Дс — Жм","hours.weekends":"Сб — Жк","hours.route":"Бағыт салу →",
    "about.tag":"Клиника","about.title":"Сенім артылған стоматология",
    "about.sub":"Біз мақтан тұтатын күлкілер жасаймыз. Әр келуде — жайлылық, қауіпсіздік және эстетика.",
    "feat.1.t":"Ұқыпты емдеу","feat.1.d":"Заманауи анестезия, ауырсынусыз және стресссіз.",
    "feat.2.t":"2026 технологиясы","feat.2.d":"Цифрлы диагностика, 3D суреттер және дәл материалдар.",
    "feat.3.t":"100% стерильдік","feat.3.d":"Құралдарды өңдеудің қатаң стандарттары.",
    "feat.4.t":"Тәжірибелі дәрігерлер","feat.4.d":"Халықаралық дайындықтан өткен мамандар тобы.",
    "serv.tag":"Қызметтер","serv.title":"Стоматологияның толық спектрі",
    "serv.sub":"Профилактикадан күрделі имплантацияға дейін — бір клиникада.",
    "s.1.t":"Терапия","s.1.d":"Тіс жегісін емдеу, реставрация, эстетикалық пломба.",
    "s.2.t":"Эстетика","s.2.d":"Винирлер, ағарту, көркемдік реставрация.",
    "s.3.t":"Ортодонтия","s.3.d":"Брекеттер мен элайнерлер — тегіс тістер.",
    "s.4.t":"Имплантация","s.4.d":"Премиум жүйелердің сенімді импланттары.",
    "s.5.t":"Хирургия","s.5.d":"Қауіпсіз жұлу және күрделі операциялар.",
    "s.6.t":"Балалар стоматологиясы","s.6.d":"Кішкентай пациенттерге қамқор қабылдау.",
    "rev.tag":"Пікірлер","rev.title":"50 000+ пациент бізге сенеді",
    "rev.sub":"Instagram-дағы күлкі тарихтары — нақты клиенттердің пікірлері.",
    "rev.1":"«Керемет клиника! Таза, заманауи, дәрігерлер өте мұқият. Винир қойдым — нәтиже күткеннен асып түсті.»",
    "rev.2":"«Ағарту мен тазалау жасадым. Барлығы жоғары деңгейде, мүлдем ауырсынусыз. Барлық таныстарыма ұсынамын!»",
    "rev.3":"«Имплант қойдырдым. Процедура жылдам, дәрігер маман. Жаңа тіс пен сенімділік үшін рақмет!»",
    "rev.4":"«Баламды алып келдім — қызметкерлер жақындасу жолын тапты, қызым енді дәрігерден қорықпайды.»",
    "rev.5":"«Осында брекет қойдым, бір жылдан кейін — мінсіз күлкі. Сервис, баға, атмосфера — бәрі тамаша.»",
    "rev.6":"«Өте жайлы, жағымды топ. Кариесті емдеу жылдам әрі ауырсынусыз өтті. Қайта келемін!»",
    "rev.more":"Барлық пікірлер Instagram-да",
    "cont.tag":"Байланыс","cont.title":"Сізді TM Clinic-те күтеміз",
    "cont.sub":"Ыңғайлы әдіспен жазылыңыз — біз күн сайын байланыстамыз.",
    "cont.wa":"WhatsApp","cont.phone":"Телефон","cont.addr":"Мекенжай · 2GIS","cont.city":"Ақтөбе, TM Clinic",
    "cont.open2gis":"2GIS-те ашу →",
    "footer.rights":"Барлық құқықтары қорғалған"
  }
};

function setLang(lang){
  document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.dataset.i18n;
    if(I18N[lang] && I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  document.querySelectorAll('.lang__btn').forEach(b=>{
    const on = b.dataset.lang === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on);
  });
  try{ localStorage.setItem('tm_lang', lang); }catch(e){}
}

// Init lang
const savedLang = (()=>{try{return localStorage.getItem('tm_lang')}catch(e){return null}})();
setLang(savedLang === 'kk' ? 'kk' : 'ru');

document.querySelectorAll('.lang__btn').forEach(b=>{
  b.addEventListener('click',()=>setLang(b.dataset.lang));
});

// Header scroll
const header = document.getElementById('header');
const onScroll = ()=> header.classList.toggle('scrolled', window.scrollY > 20);
onScroll();
window.addEventListener('scroll', onScroll, {passive:true});

// Burger
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click',()=>{
  burger.classList.toggle('active');
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  burger.classList.remove('active');
  nav.classList.remove('open');
}));

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  });
},{threshold:.12, rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Counters
const counters = document.querySelectorAll('[data-count]');
const cio = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.count,10);
    const dur = 1600;
    const start = performance.now();
    const fmt = n => n >= 1000 ? n.toLocaleString('ru-RU') : n;
    const tick = t=>{
      const p = Math.min(1,(t-start)/dur);
      const eased = 1 - Math.pow(1-p,3);
      el.textContent = fmt(Math.floor(target*eased));
      if(p<1) requestAnimationFrame(tick);
      else el.textContent = fmt(target);
    };
    requestAnimationFrame(tick);
    cio.unobserve(el);
  });
},{threshold:.4});
counters.forEach(c=>cio.observe(c));

// Service card pointer glow
document.querySelectorAll('.service').forEach(card=>{
  card.addEventListener('pointermove',(e)=>{
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left)+'px');
    card.style.setProperty('--my', (e.clientY - r.top)+'px');
  });
});
