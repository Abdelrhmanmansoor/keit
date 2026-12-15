/* =====================================================================
   مُدرك للتوعية بأضرار المخدرات بمنطقة جازان — Custom Experience Layer v2
   Salla: تصميم المتجر ← خيارات الثيم ← JS مخصص   (الصق بدون وسم <script>)
   كل النصوص والصور والأرقام قابلة للتعديل من CONFIG بالأسفل
   ===================================================================== */
(function () {
  'use strict';
  if (window.__MDK_LOADED__) return; window.__MDK_LOADED__ = true;

  /* ======================= 1) الإعدادات ======================= */
  const CONFIG = {
    directCheckout: true,          // أزرار "تبرّع الآن" تضيف التبرع وتنقل للدفع مباشرة
    whatsapp: '966555718506',      // واتساب المتجر
    phone: '0555049932',           // هاتف الجمعية (من الملف التعريفي)
    email: 'khat.org@hotmail.com',
    website: 'http://store.aadhj.org.sa',
    hq: 'منطقة جازان - حي المطار',
    social: {                      // الحساب الموحّد: Aadhj07 — تأكدوا من الروابط
      x: 'https://x.com/Aadhj07', instagram: 'https://www.instagram.com/aadhj07',
      tiktok: 'https://www.tiktok.com/@aadhj07', youtube: 'https://www.youtube.com/@aadhj07',
      snapchat: 'https://www.snapchat.com/add/aadhj07'
    },

    /* المشاريع (أرقام المنتجات في سلة). active:false يخفيه من نافذة التبرع */
    projects: [
      { id: 484102673, name: 'مشروع إفطار صائم', img: 'https://cdn.files.salla.network/cdn-cgi/image/fit=scale-down,onerror=redirect,format=auto,width=300/products/1508706402/4a465f61-41e6-4308-b7d6-743eff480094-original.webp' },
      { id: 1478931057, name: 'الزكاة', img: 'https://cdn.files.salla.network/cdn-cgi/image/fit=scale-down,onerror=redirect,format=auto,width=300/products/1508706402/99260cc1-89fc-4e7b-8371-03d99a19728d-original.webp' },
      { id: 275917098, name: 'مشروع كفالة عمرة للمتعافين', img: 'https://cdn.files.salla.network/cdn-cgi/image/fit=scale-down,onerror=redirect,format=auto,width=300/products/1508706402/be85acc4-8f7f-4472-96c5-80e644a8b458-original.webp' },
      { id: 952375894, name: 'فضل الصدقة في العشر الأواخر من رمضان', img: 'https://cdn.files.salla.network/cdn-cgi/image/fit=scale-down,onerror=redirect,format=auto,width=300/products/1508706402/5d42cf0e-9bae-4c10-b8dd-ab11e4dea6c6-original.png' }
    ],
    clearCartBeforeDonate: true,   // يمنع تراكم المبالغ إن كان المشروع نفسه في السلة من محاولة سابقة
    /* رسائل تحفيزية حسب المبلغ (المبلغ الأدنى ← الرسالة) */
    impact: [
      [1, 'كل ريال يصنع فرقًا — شكرًا لأنك بدأت'],
      [50, 'تبرعك يُسهم في دعم برامج التوعية والوقاية'],
      [100, 'تبرعك يُسهم في دعم رحلة تعافٍ وعودة للمجتمع'],
      [500, 'عطاؤك الكبير يصنع أثرًا يمتد لأسرٍ كاملة']
    ],
    boost: [10, 50],
    hadith: '«ما نقصت صدقةٌ من مال»',
    zakatProductId: 1478931057,
    ramadanProductId: 484102673,
    quickAmounts: [10, 50, 100, 500],
    defaultAmountIndex: 1,

    /* رمضان: التاريخ تقريبي (فلكي) — عدّلوه حسب إعلان التقويم الرسمي */
    ramadan: { enabled: true, start: '2027-02-08', days: 30, showBeforeDays: 21, lanterns: true },

    /* الصور: ارفعوا مجلد images ثم ضعوا رابط المجلد في base
       (مثال: 'https://store.aadhj.org.sa/modrek-images/') أو ضعوا رابط كل صورة في urls */
    images: {
      base: 'https://cdn.jsdelivr.net/gh/Abdelrhmanmansoor/keit@77907e2b9b76779b5173fca30bf7e487996ec0c4/modrek/images/',
      urls: {},
      files: {
        king: 'leader-king.webp', crownPrince: 'leader-crown-prince.webp', emir: 'leader-jazan-emir.webp', deputy: 'leader-jazan-deputy-emir.webp',
        chairman: 'chairman.webp',
        board01: 'board-01-sattam-jedah.webp', board02: 'board-02-mohammed-mujarbi.webp', board03: 'board-03-mohammed-maghfouri.webp',
        board04: 'board-04-mohammed-alsharif.webp', board05: 'board-05-mohammed-hakami.webp', board06: 'board-06-hamzah-maqri.webp',
        board07: 'board-07-mohammed-qassadi.webp', board08: 'board-08-haleem-faraji.webp', board09: 'board-09-waleed-rustom.webp',
        board10: 'board-10-ahmed-harisi.webp', board11: 'board-11-alhasan-mukrami.webp',
        staff01: 'staff-01-hussain-qassadi.webp', staff02: 'staff-02-khalid-gharawi.webp'
      }
    },

    /* فيديو أعلى الصفحة (مستضاف على مستودع keit) */
    video: {
      enabled: true,
      desktop: 'https://cdn.jsdelivr.net/gh/Abdelrhmanmansoor/keit@77907e2b9b76779b5173fca30bf7e487996ec0c4/modrek/video/modrek-hero-desktop.mp4',
      mobile: 'https://cdn.jsdelivr.net/gh/Abdelrhmanmansoor/keit@77907e2b9b76779b5173fca30bf7e487996ec0c4/modrek/video/modrek-hero-mobile.mp4',
      posterDesktop: 'https://cdn.jsdelivr.net/gh/Abdelrhmanmansoor/keit@77907e2b9b76779b5173fca30bf7e487996ec0c4/modrek/video/modrek-hero-desktop.jpg',
      posterMobile: 'https://cdn.jsdelivr.net/gh/Abdelrhmanmansoor/keit@77907e2b9b76779b5173fca30bf7e487996ec0c4/modrek/video/modrek-hero-mobile.jpg',
      badge: 'جمعية مُدرك · جازان',
      title: 'مدّ يدك… <span>وكن النور لغيرك</span>',
      sub: 'تبرعك يمنح شابًا فرصة جديدة، وأسرةً أمانًا، ومجتمعًا وعيًا.'
    },
    hero: {
      badge: '<b>جازان</b> جيلٌ آمن ومجتمعٌ واعٍ',
      title: 'صدقتك اليوم <span class="mdk-hl">تحمي جيلًا<svg viewBox="0 0 300 14" preserveAspectRatio="none"><path d="M2 10 C 80 2, 200 2, 298 9" fill="none" stroke="#8DC63F" stroke-width="4" stroke-linecap="round"/></svg></span> كاملًا غدًا',
      sub: 'جمعية مُدرك تُعنى بالتوعية الشاملة بأضرار المخدرات وسبل الوقاية منها، وتأهيل المتعافين ودمجهم في المجتمع، بإشراف رسمي من المركز الوطني لتنمية القطاع غير الربحي ووزارة الداخلية.'
    },
    marquee: ['الوقاية خير من العلاج', 'جيلٌ آمن ومجتمعٌ واعٍ', 'معًا ضد المخدرات', 'كن سببًا في حماية جيل', 'يدٌ تمتد لكل متعافٍ', 'رمضان شهر الخير والعطاء'],

    leaders: [
      { k: 'king', title: 'خادم الحرمين الشريفين', name: 'الملك سلمان بن عبدالعزيز آل سعود', role: '' },
      { k: 'crownPrince', title: 'صاحب السمو الملكي', name: 'الأمير محمد بن سلمان بن عبدالعزيز آل سعود', role: 'ولي العهد رئيس مجلس الوزراء' },
      { k: 'emir', title: 'صاحب السمو الملكي', name: 'الأمير محمد بن عبدالعزيز بن محمد بن عبدالعزيز', role: 'أمير منطقة جازان', sm: true },
      { k: 'deputy', title: 'صاحب السمو الملكي', name: 'الأمير ناصر بن محمد بن عبدالله بن جلوي', role: 'نائب أمير منطقة جازان', sm: true }
    ],

    about: 'هي جمعية تُعنى بالتوعية الشاملة بأضرار المخدرات وسبل الوقاية منها، وتسعى إلى رفع مستوى الوعي لدى سكان منطقة جازان من خلال برامج توعوية وبرامج علاجية، وإجراء البحوث والدراسات والاستبيانات لتقصّي الأسباب التي تستطيع من خلالها المساهمة في معالجة ظاهرة المخدرات، وتقديم النصح والإرشاد للمجتمع بطرق إبداعية.',
    supervision: [
      ['المركز الوطني لتنمية القطاع غير الربحي', 'إشرافًا إداريًا وماليًا', 'ncnp'],
      ['وزارة الداخلية', 'إشرافًا فنيًا', 'moi']
    ],
    vision: 'جيلٌ آمن ومجتمعٌ واعٍ',
    mission: 'بناء وعي مجتمعي بأضرار المخدرات والمؤثرات العقلية ودمج المتعافين في المجتمع، من خلال برامج مبتكرة وشراكات استراتيجية وعمل مؤسسي متميز.',
    values: ['الخصوصية', 'الشراكة', 'الابتكار', 'التميز'],
    scope: 'كافة مناطق المملكة',

    services: [
      ['التوعية والوقاية', 'رفع مستوى وعي أفراد المجتمع بأضرار المخدرات والمؤثرات العقلية، والتعريف بطرق الوقاية منها وتعزيز القيم والهوية الوطنية والرقابة الذاتية، والتوعية عبر الواقع الافتراضي ووسائل التواصل والملتقيات والمعارض وغيرها.', 'shield'],
      ['الاستشارات والإرشاد', 'تقديم النصح والإرشاد والتوجيه عبر ندوات حضوريًا وعن بُعد، وتقديم الاستشارات النفسية والإدمان في نطاق اختصاص الجمعية، ومساعدة المستفيد وأسرته على معرفة الطرق الصحيحة للتعامل مع مشكلة التعاطي والإدمان.', 'chat'],
      ['العلاج والتأهيل', 'تتبنى الجمعية توجهًا يجمع بين الوقاية والبرامج التأهيلية، بما يسهم في مساعدة المستفيد على الوصول إلى التعافي والعودة إلى المجتمع.', 'heart'],
      ['تمكين المتعافين', 'العمل على تطوير مهارات المتعافين وتأهيلهم ورفع قدرتهم على الاندماج في المجتمع وسوق العمل، بما يدعم استقرار رحلة التعافي ويقلل عوامل الانتكاسة.', 'rise'],
      ['دعم وتوعية الأسرة', 'رفع وعي الأسرة حول الإدمان ومسبباته وأساليب الوقاية والتعامل السليم مع المتعافي، وتعزيز دور الأسرة باعتبارها عنصرًا أساسيًا في الوقاية والتعافي.', 'home'],
      ['الأطفال والناشئة', 'تقديم برامج وقائية وتربوية مناسبة للأطفال والناشئة تركز على غرس القيم، وبناء الشخصية، وتعزيز مهارات الحماية والوعي بطريقة مناسبة للفئة العمرية.', 'star'],
      ['التدريب وبناء القدرات', 'إعداد وتدريب أفراد قادرين على المساهمة في نشر الرسائل الوقائية والتوعوية داخل المجتمع، وتأهيل مختصين وسفراء للتوعية بأضرار المخدرات والمؤثرات العقلية والتعامل مع السلوكيات الإدمانية، ثم نقل المعرفة إلى المدارس والكليات والجهات الحكومية والخاصة وغير الربحية.', 'cap'],
      ['البحوث والدراسات', 'الاهتمام بالدراسات والاستبيانات لمعرفة أسباب ظاهرة المخدرات واحتياجات المجتمع، والمساهمة في إعداد برامج وقائية وبناء التدخلات المبكرة ودراسة الحالات.', 'search']
    ],
    goals: [
      'التوعية المستمرة بأضرار المخدرات على الفرد والمجتمع.',
      'العمل على تفعيل وإحياء دور التوعية بأضرار المخدرات مع القطاع الحكومي والخاص وغير الربحي والجهات ذات العلاقة.',
      'تعريف المجتمع وأفراده بطرق وأساليب الوقاية من أضرار المخدرات، وعلاج من وقع تحت تأثيرها لكي يتخلص منها.',
      'مكافحة ظاهرة المخدرات والحد من انتشارها بين أفراد المجتمع.',
      'استقطاب وتأهيل كوادر متخصصة في الاستشارات وعلاج إدمان المخدرات.',
      'بناء جيل واعٍ يمتلك المهارات الحياتية.',
      'تقديم الاستشارات ذات النفع العام والخاص.',
      'عمل ودعم البحوث والدراسات عن أضرار المخدرات والإدمان.',
      'إقامة ندوات وأمسيات ودورات وملتقيات ومؤتمرات عن المخدرات.',
      'استقطاب متطوعين ومتعاونين للجمعية.'
    ],

    chairman: {
      name: 'الدكتور/ سطام بن أحمد يحي جده', role: 'رئيس جمعية مُدرك',
      intro: [
        'الحمد لله رب العالمين، والصلاة والسلام على نبينا محمد وعلى آله وصحبه أجمعين، أما بعد:',
        'فإن الإسلام دين الرحمة والتكافل، ويحفظ الضرورات الخمس: الدين، والنفس، والعقل، والمال، والعرض. وتُعد المخدرات من أخطر ما يهدد هذه الضرورات؛ لما تسببه من تدمير للعقل والجسد، وإهدار للمال والوقت، وإبعاد عن ذكر الله والصلاة. لذلك حرّمتها الشريعة وحذّرت من أضرارها على الفرد والمجتمع.'
      ],
      more: [
        'وقد قامت المملكة العربية السعودية على تحكيم كتاب الله وسنة رسوله، وجعلت حماية الإنسان وكرامته أولوية. ومن هذا المنطلق، تولي القيادة الرشيدة مكافحة المخدرات اهتمامًا كبيرًا، وتسعى إلى توفير مجتمع آمن وصحي ومستقر.',
        'وفي هذا السياق، نفذت الجمعية، بدعم شركائها، مبادرات وبرامج توعوية متنوعة، واستخدمت التقنيات الحديثة لنشر الرسالة الوقائية، كما قدمت برامج تأهيلية للمدمنين والمدمنات. وتفخر الجمعية بدعم القيادة الرشيدة وأمير منطقة جازان ونائبه، مما مكّنها من تنفيذ مشاريعها وخدمة المجتمع.',
        'وفي الختام، نتطلع إلى مواصلة العطاء وتطوير البرامج وتوسيع الشراكات، سائلين الله أن يبارك في الجهود، ويحفظ وطننا، ويديم علينا نعمة الأمن والإيمان.',
        'والسلام عليكم ورحمة الله وبركاته.'
      ]
    },

    board: [
      { k: 'board01', t: 'الدكتور', n: 'سطام بن أحمد يحي جده', r: 'رئيس الجمعية', lead: true },
      { k: 'board02', t: 'الأخصائي', n: 'محمد بن عبدالرحمن مجربي', r: 'نائب رئيس الجمعية', lead: true },
      { k: 'board03', t: 'الشيخ', n: 'محمد بن علي مغفوري', r: 'عضو' },
      { k: 'board04', t: 'الدكتور', n: 'محمد بن حمود علي الشريف', r: 'عضو' },
      { k: 'board05', t: 'الأستاذ', n: 'محمد بن مشني حكمي', r: 'عضو' },
      { k: 'board06', t: 'الأستاذ', n: 'حمزة بن إبراهيم علي مقري', r: 'عضو' },
      { k: 'board07', t: 'الأستاذ', n: 'محمد بن محسن قصادي', r: 'عضو' },
      { k: 'board08', t: 'الأستاذة', n: 'حليم بن محمد حدادي فرجي', r: 'عضو' },
      { k: 'board09', t: 'الأستاذ', n: 'وليد بن أحمد رستم رستم', r: 'عضو' },
      { k: 'board10', t: 'الأستاذ', n: 'أحمد بن محمد جابر حريصي', r: 'عضو' },
      { k: 'board11', t: 'الأخصائي', n: 'الحسن بن محمد حسن مكرمي', r: 'عضو' }
    ],
    staff: [
      { k: 'staff01', t: 'الأستاذ', n: 'حسين بن محسن علي قصادي', r: 'المدير التنفيذي', lead: true },
      { k: 'staff02', t: 'الأستاذ', n: 'خالد بن محمد علي غروي', r: 'المدير المالي', lead: true }
    ],

    banks: [
      { name: 'مصرف الراجحي', iban: 'SA5380000119608010213534', logo: 'rajhi' },
      { name: 'بنك البلاد', iban: 'SA5515000999300001700001', logo: 'bilad' }
    ],
    // شعارات رسمية (ويكيميديا كومنز)
    logos: {
      rajhi: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Al_Rajhi_Bank_Logo.svg',
      bilad: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Bank_Albilad.png/330px-Bank_Albilad.png',
      moi: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Ministry_of_Interior_Logo.svg',
      ncnp: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/%D8%B4%D8%B9%D8%A7%D8%B1_%D8%A7%D9%84%D9%85%D8%B1%D9%83%D8%B2_%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A_%D9%84%D8%AA%D9%86%D9%85%D9%8A%D8%A9_%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D8%B9_%D8%BA%D9%8A%D8%B1_%D8%A7%D9%84%D8%B1%D8%A8%D8%AD%D9%8A_1.jpg'
    },
    // طرق الدفع المفعّلة في المتجر (تُقرأ تلقائيًا من إعدادات سلة، وهذه احتياطية)
    payments: [
      ['mada', 'مدى'], ['apple_pay', 'Apple Pay'], ['credit_card', 'فيزا وماستركارد'], ['bank', 'التحويل البنكي']
    ],

    features: [
      { t: 'جمعية مرخّصة وموثوقة', d: 'تحت إشراف المركز الوطني لتنمية القطاع غير الربحي ووزارة الداخلية.', icon: 'shield' },
      { t: 'تبرّع باسم من تحب', d: 'أهدِ صدقتك لوالديك أو أحبابك عبر خيار «أرسل كهدية» في صفحة المشروع.', icon: 'gift' },
      { t: 'دفع فوري وآمن', d: 'Apple Pay ومدى والبطاقات البنكية، مع تأكيد فوري لتبرعك.', icon: 'lock' }
    ],
    faq: [
      ['كيف أتبرع؟', 'اضغط «تبرّع الآن»، واختر المشروع والمبلغ، وستنتقل مباشرة إلى صفحة الدفع الآمن. العملية تستغرق أقل من دقيقة.'],
      ['هل الجمعية مرخّصة؟', 'نعم. جمعية مُدرك تعمل تحت إشراف المركز الوطني لتنمية القطاع غير الربحي إداريًا وماليًا، ووزارة الداخلية إشرافًا فنيًا.'],
      ['هل يمكنني التحويل البنكي؟', 'نعم، عبر حسابات الجمعية: مصرف الراجحي SA5380000119608010213534، ومصرف البلاد SA5515000999300001700001.'],
      ['هل يمكنني التبرع باسم شخص آخر؟', 'بالتأكيد. من صفحة أي مشروع اختر «أرسل كهدية» وأدخل بيانات من تحب ليصله إشعار بالتبرع عنه.'],
      ['كيف أحسب زكاتي؟', 'استخدم حاسبة الزكاة في هذه الصفحة، ثم أخرج زكاتك مباشرة بضغطة واحدة.'],
      ['كيف أتطوع مع الجمعية؟', 'يسعدنا انضمامك لفريق المتطوعين؛ راسلنا عبر واتساب وسنتواصل معك.']
    ],
    cta: { title: 'كن سببًا في حماية جيل، وصناعة مستقبل أفضل', sub: 'تبرعك مهما كان صغيرًا يصنع فارقًا كبيرًا في حياة أسرة.' }
  };

  /* ======================= 2) أدوات ======================= */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const body = document.body;
  const isHome = body.classList.contains('index');
  const isProduct = body.classList.contains('product-single');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const waLink = 'https://wa.me/' + CONFIG.whatsapp;
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const bigImg = (src, w) => (src || '').replace(/width=\d+/, 'width=' + (w || 600));
  const store = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } };
  const fmt = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
  function waitFor(sel, cb, timeout) {
    const f = $(sel); if (f) return cb(f);
    const obs = new MutationObserver(() => { const x = $(sel); if (x) { obs.disconnect(); cb(x); } });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => obs.disconnect(), timeout || 12000);
  }
  function imgUrl(key) {
    const o = (window.MDK_IMAGES || {})[key]; if (o) return o;
    const I = CONFIG.images; if (I.urls[key]) return I.urls[key];
    return I.base && I.files[key] ? I.base.replace(/\/?$/, '/') + I.files[key] : '';
  }
  function toast(msg) {
    const t = $('.mdk-toast') || body.appendChild(el('<div class="mdk-toast" role="status" aria-live="polite"></div>'));
    t.textContent = msg; t.classList.add('is-on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-on'), 2600);
  }
  async function copy(text, okMsg) {
    try { await navigator.clipboard.writeText(text); toast(okMsg || 'تم النسخ ✓'); } catch (e) { prompt('انسخ:', text); }
  }
  function share(title, url) {
    if (navigator.share) return navigator.share({ title, url }).catch(() => {});
    copy(url, 'تم نسخ الرابط ✓');
  }

  const I = (p, s) => `<svg width="${s || 24}" height="${s || 24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICON = {
    arrow: I('<path d="M17 7 7 17M8 7h9v9"/>', 16),
    shield: I('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
    gift: I('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>'),
    chat: I('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>'),
    heart: I('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'),
    rise: I('<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>'),
    home: I('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
    star: I('<path d="m12 2 3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z"/>'),
    cap: I('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),
    search: I('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
    eye: I('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    flag: I('<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>'),
    gem: I('<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l4-6 4 6z"/>'),
    check: I('<path d="M20 6 9 17l-5-5"/>', 16),
    lock: I('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
    lockSm: I('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', 14),
    copy: I('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', 16),
    phone: I('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>', 20),
    mail: I('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>', 20),
    globe: I('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>', 20),
    pin: I('<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>', 20),
    link: I('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>', 16),
    wa: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-4.1-3.6c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.4zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.5-8.5z"/></svg>',
    x: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.9 2.3h7l4.8 6.3 5.5-6.3zm-1.2 17.9h1.9L7.1 4.2H5.1L17 20.2z"/></svg>',
    instagram: I('<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/>', 18),
    tiktok: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.3v13a2.7 2.7 0 1 1-1.9-2.6V10a6 6 0 1 0 5.2 6V9.4a7.4 7.4 0 0 0 4.3 1.4V7.5a4.3 4.3 0 0 1-3.2-1.7z"/></svg>',
    youtube: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15V9l5.8 3z"/></svg>',
    snapchat: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c3 0 5.4 2.3 5.4 5.6v2.3l1.6-.5c.6 0 1 .4 1 .8 0 .6-.8.9-1.9 1.3-.4.1-.6.4-.5.8.6 1.6 1.8 2.8 3.3 3.3.3.1.4.4.3.7-.3.6-1.4.8-2.4 1-.2.3-.2.9-.6 1.1-.6.2-1.5-.2-2.5 0-1.3.3-2 1.7-3.8 1.7s-2.5-1.4-3.8-1.7c-1-.2-1.9.2-2.5 0-.4-.2-.4-.8-.6-1.1-1-.2-2.1-.4-2.4-1-.1-.3 0-.6.3-.7 1.5-.5 2.7-1.7 3.3-3.3.1-.4-.1-.7-.5-.8C3.8 11 3 10.8 3 10.2c0-.4.4-.8 1-.8l1.6.5V7.6C5.6 4.3 9 2 12 2z"/></svg>'
  };
  function blob(color, cls) {
    return `<svg class="mdk-blob ${cls}" viewBox="0 0 200 200" aria-hidden="true"><path fill="${color}" d="M44.7,-58.6C57.2,-49.6,66.1,-35.3,70.6,-19.6C75.1,-3.9,75.2,13.2,68.3,26.9C61.4,40.6,47.5,50.9,32.6,58.3C17.7,65.7,1.8,70.2,-15.6,69.1C-33,68,-51.9,61.3,-62.6,48.1C-73.3,34.9,-75.8,15.2,-72.5,-2.6C-69.2,-20.4,-60.1,-36.3,-47.2,-45.4C-34.3,-54.5,-17.1,-56.8,-0.3,-56.4C16.5,-56,32.2,-67.6,44.7,-58.6Z" transform="translate(100 100)"/></svg>`;
  }
  // فانوس رمضان
  function lantern(w, chain) {
    const c = chain || 50, y = c;
    return `<div class="mdk-lantern"><svg width="${w}" viewBox="0 0 60 ${y + 110}" aria-hidden="true">
      <line x1="30" y1="0" x2="30" y2="${y}" stroke="#E3B04B" stroke-width="1.5"/>
      <circle cx="30" cy="${y + 4}" r="4.5" fill="none" stroke="#E3B04B" stroke-width="2.4"/>
      <path d="M17 ${y + 22} L30 ${y + 9} L43 ${y + 22} Z" fill="#E3B04B"/>
      <rect x="15" y="${y + 22}" width="30" height="5" rx="2" fill="#C8922F"/>
      <path d="M17 ${y + 27} L43 ${y + 27} L48 ${y + 52} L43 ${y + 80} L17 ${y + 80} L12 ${y + 52} Z" fill="rgba(255,214,130,.2)" stroke="#E3B04B" stroke-width="2"/>
      <path class="mdk-flame" d="M22 ${y + 32} L38 ${y + 32} L41.5 ${y + 52} L38 ${y + 75} L22 ${y + 75} L18.5 ${y + 52} Z" fill="#FFD98A"/>
      <path d="M30 ${y + 27}V${y + 80}M12 ${y + 52}H48" stroke="#E3B04B" stroke-width="1.4"/>
      <rect x="15" y="${y + 80}" width="30" height="5" rx="2" fill="#C8922F"/>
      <path d="M22 ${y + 85} L38 ${y + 85} L30 ${y + 99} Z" fill="#E3B04B"/><circle cx="30" cy="${y + 103}" r="3" fill="#E3B04B"/>
    </svg></div>`;
  }
  const crescent = '<svg class="mdk-crescent" viewBox="0 0 64 64" aria-hidden="true"><path d="M38 6a26 26 0 1 0 20 42A22 22 0 1 1 38 6z" fill="#F3D27A"/><path d="m50 14 1.6 3.4 3.7.5-2.7 2.6.7 3.7-3.3-1.8-3.3 1.8.6-3.7-2.7-2.6 3.8-.5z" fill="#F3D27A"/></svg>';
  const AURORA = '<div class="mdk-aurora" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';
  const loops = '<svg class="mdk-leader__loops" viewBox="0 0 340 300" fill="none" aria-hidden="true"><path d="M60 150c0-70 60-130 130-120s120 60 110 130-70 120-140 110S60 220 60 150z" stroke="#138A4A" stroke-width="1.5"/><path d="M40 170c10-80 90-140 160-120s110 90 90 150-100 90-160 60S30 230 40 170z" stroke="#EE7B52" stroke-width="1.5"/></svg>';

  /* ======================= 3) الدفع المباشر ======================= */
  const ended = new Set();
  const projById = (id) => CONFIG.projects.find((p) => String(p.id) === String(id));
  // بطاقات المنتجات في الثيمات المختلفة (رائد: s-product-card / عطاء: custom-salla-product-card)
  const CARD_SEL = '.s-product-card-entry, custom-salla-product-card';
  const cardOf = (c) => {
    const ataa = c.tagName === 'CUSTOM-SALLA-PRODUCT-CARD';
    const id = (c.id || '').replace(/^product-(card-)?/, '');
    return {
      el: c, id, ataa,
      a: $(ataa ? '.product-entry__title' : '.s-product-card-content-title a', c),
      imgBox: $(ataa ? '.product-entry__image' : '.s-product-card-image', c),
      content: $(ataa ? '.content-wrap' : '.s-product-card-content', c),
      donation: ataa ? !!$('[product-type="donating"]', c) : c.classList.contains('s-product-card-donation')
    };
  };
  const allCards = () => $$(CARD_SEL).map(cardOf).filter((k) => k.id && k.a);
  const cardById = (id) => $('#product-card-' + id) || $('custom-salla-product-card#product-' + id);
  const projUrl = (id) => { const c = cardById(id); const k = c && cardOf(c); if (k && k.a) return k.a.href; const p = projById(id); return (p && p.url) || location.origin; };

  // بيانات الحملات الحقيقية من سلة (المستهدف / المُجمَّع / انتهاء الحملة)
  let donationsReady = null;
  function fetchDonations() {
    if (donationsReady) return donationsReady;
    if (!window.salla || !salla.api || !salla.api.product || !salla.api.product.getDetails) return (donationsReady = Promise.resolve());
    donationsReady = Promise.all(CONFIG.projects.map((p) => salla.api.product.getDetails(p.id, ['donation']).then((r) => {
      const d = r && r.data; if (!d) return;
      p.don = d.donation || null;
      if (d.url) p.url = d.url;
      if ((p.don && p.don.can_donate === false) || d.is_available === false) { p.ended = true; ended.add(String(p.id)); }
    }).catch(() => {}))).then(() => { markEnded(); renderProgress(); });
    return donationsReady;
  }
  function progressHTML(p) {
    const d = p && p.don; if (!d) return '';
    const target = Number(d.target || d.target_amount || 0), got = Number(d.collected_amount || 0);
    if (!target) return '';
    const pct = Math.min(100, Math.round(d.target_percent || (got / target) * 100));
    let left = '';
    if (d.target_end_date && !p.ended) { const days = Math.ceil((new Date(d.target_end_date + 'T23:59:59+03:00') - new Date()) / 864e5); if (days > 0) left = ` · باقي ${days} يوم`; }
    return `<div class="mdk-progress${p.ended ? ' mdk-progress--ended' : ''}" data-mdk-progress="${p.id}">
      <div class="mdk-progress__bar"><i style="width:${pct}%"></i></div>
      <div class="mdk-progress__meta"><span>جُمع <b>${fmt(got)} ر.س</b> من ${fmt(target)}</span><span class="mdk-pct">${p.ended ? 'اكتملت الحملة' : pct + '%' + left}</span></div></div>`;
  }
  function renderProgress() {
    // البطاقات
    allCards().filter((k) => k.donation).forEach(({ el: c, id }) => {
      const p = projById(id); const cta = $('.mdk-card-cta', c);
      if (!p || !cta || $('.mdk-progress', c)) return;
      const h = progressHTML(p); if (h) cta.before(el(h));
    });
    // نماذج التبرع
    $$('[data-qd]').forEach((qd) => qd._refresh && qd._refresh());
  }
  function impactText(a) { let t = ''; CONFIG.impact.forEach((x) => { if (a >= x[0]) t = x[1]; }); return t; }

  async function clearCart() {
    try {
      const d = await salla.api.cart.details();
      const items = (d && d.data && d.data.cart && d.data.cart.items) || [];
      for (const it of items) await salla.api.cart.deleteItem(it.id);
    } catch (e) { /* سلة فارغة أو جديدة */ }
  }
  function cartError(e) {
    const r = e && e.response && e.response.data; const ce = r && r.error && r.error.cart_error;
    if (ce && ce.code === 'unavailable') return 'unavailable';
    return (r && r.error && r.error.message) || '';
  }

  async function donate(id, amount, btn) {
    amount = Math.round(Number(amount) * 100) / 100;
    if (!id) return toast('اختر المشروع أولًا');
    if (!amount || amount < 1) return toast('أدخل مبلغ التبرع (ريال واحد على الأقل)');
    if (ended.has(String(id))) { toast('هذه الحملة اكتملت — اختر مشروعًا آخر 💚'); return openDrawer(); }
    if (!window.salla || !salla.api || !salla.api.cart) { store('mdk_amount', String(amount)); location.href = projUrl(id); return; }
    if (window.__mdkBusy) return;
    const label = btn ? btn.innerHTML : '';
    if (btn) { btn.classList.add('is-loading'); btn.innerHTML = '<span class="mdk-spin"></span> جارِ تحويلك للدفع الآمن…'; }
    const root = btn && btn.closest('[data-qd]'); if (root && root._step) root._step(3);
    window.__mdkBusy = true;
    try {
      if (CONFIG.clearCartBeforeDonate) await clearCart();
      await salla.api.cart.addItem({ id: Number(id), quantity: 1, donating_amount: amount, skip_page_options: true });
      if (CONFIG.directCheckout) await salla.api.cart.submit(); else location.href = '/cart';
    } catch (e) {
      window.__mdkBusy = false;
      if (btn) { btn.classList.remove('is-loading'); btn.innerHTML = label; }
      if (root && root._refresh) root._refresh();
      const err = cartError(e);
      if (err === 'unavailable') { ended.add(String(id)); markEnded(); renderProgress(); return toast('هذه الحملة اكتملت — اختر مشروعًا آخر 💚'); }
      toast(err || 'تعذّر التبرع السريع، سننقلك لصفحة المشروع');
      store('mdk_amount', String(amount));
      setTimeout(() => { location.href = projUrl(id); }, 1500);
    }
  }

  // نموذج التبرع (الهيرو + النافذة)
  function qdHTML(opts) {
    const o = opts || {};
    const list = CONFIG.projects.filter((p) => p.active !== false);
    const sel = o.project || (list.find((p) => !ended.has(String(p.id))) || list[0] || {}).id;
    const amtIdx = CONFIG.defaultAmountIndex;
    return `<div class="mdk-qd${o.compact ? ' mdk-qd--compact' : ''}" data-qd>
      <div class="mdk-qd__top"><span class="mdk-qd__title">${o.title || 'تبرّع سريع'}</span><span class="mdk-qd__live"><i></i> دفع مباشر</span></div>
      <div class="mdk-steps" aria-hidden="true"><div class="mdk-steps__bar"><i></i></div><ol><li data-s="1"><b>1</b>المشروع</li><li data-s="2"><b>2</b>المبلغ</li><li data-s="3"><b>3</b>الدفع الآمن</li></ol></div>
      <span class="mdk-qd__label">اختر المشروع</span>
      <div class="mdk-qd__projects">${list.map((p) => `<button type="button" class="mdk-qd__project" data-id="${p.id}" aria-pressed="${String(p.id) === String(sel)}"><img src="${bigImg(p.img, 160)}" alt="" loading="lazy"><span>${esc(p.name)}</span></button>`).join('')}</div>
      <div class="mdk-qd__prog"></div>
      <span class="mdk-qd__label">مبلغ التبرع</span>
      <div class="mdk-qd__amounts">${CONFIG.quickAmounts.map((v, i) => `<button type="button" class="mdk-qd__amount" data-v="${v}" aria-pressed="${i === amtIdx}">${v} <small>ر.س</small></button>`).join('')}</div>
      <label class="mdk-qd__custom"><input type="number" inputmode="decimal" min="1" step="1" placeholder="أو اكتب مبلغًا آخر" aria-label="مبلغ آخر"><span>ر.س</span></label>
      <div class="mdk-impact" aria-live="polite">${ICON.heart.replace(/24/g, '20')}<span></span></div>
      <div class="mdk-boost"><span>ضاعف أثرك:</span>${CONFIG.boost.map((b) => `<button type="button" data-boost="${b}">+${b} ر.س</button>`).join('')}</div>
      <button type="button" class="mdk-btn mdk-btn--green mdk-qd__go"></button>
      <div class="mdk-qd__secure">${ICON.lockSm} دفع آمن ومشفّر · Apple Pay ومدى والبطاقات</div>
      <a class="mdk-qd__gift" href="${projUrl(sel)}">تريد إهداء التبرع لوالديك أو من تحب؟</a>
      <p class="mdk-hadith">${CONFIG.hadith}<small>رواه مسلم</small></p>
    </div>`;
  }
  function bindQd(root) {
    const go = $('.mdk-qd__go', root), custom = $('.mdk-qd__custom input', root), gift = $('.mdk-qd__gift', root);
    const bar = $('.mdk-steps__bar i', root), impact = $('.mdk-impact span', root), prog = $('.mdk-qd__prog', root);
    const state = () => {
      const p = $('.mdk-qd__project[aria-pressed="true"]', root), a = $('.mdk-qd__amount[aria-pressed="true"]', root);
      return { id: p && p.dataset.id, amount: custom.value ? Number(custom.value) : (a ? Number(a.dataset.v) : 0) };
    };
    root._step = (n) => {
      bar.style.width = (n * 33.34) + '%';
      $$('.mdk-steps li', root).forEach((li) => li.classList.toggle('is-done', Number(li.dataset.s) <= n));
    };
    const refresh = () => {
      const s = state();
      go.innerHTML = `ادفع الآن${s.amount ? ' · ' + fmt(s.amount) + ' ر.س' : ''} <span class="mdk-ico">${ICON.arrow}</span>`;
      if (gift && s.id) gift.href = projUrl(s.id);
      root._step(s.id ? (s.amount ? 2 : 1) : 0);
      impact.textContent = s.amount ? impactText(s.amount) : 'اختر مبلغًا لترى أثر تبرعك';
      prog.innerHTML = s.id ? progressHTML(projById(s.id)) : '';
    };
    root._refresh = refresh;
    root.addEventListener('click', (e) => {
      const p = e.target.closest('.mdk-qd__project');
      if (p && !p.disabled) { $$('.mdk-qd__project', root).forEach((b) => b.setAttribute('aria-pressed', b === p)); return refresh(); }
      const a = e.target.closest('.mdk-qd__amount');
      if (a) { custom.value = ''; $$('.mdk-qd__amount', root).forEach((b) => b.setAttribute('aria-pressed', b === a)); return refresh(); }
      const b = e.target.closest('[data-boost]');
      if (b) { const s = state(); custom.value = (s.amount || 0) + Number(b.dataset.boost); $$('.mdk-qd__amount', root).forEach((x) => x.setAttribute('aria-pressed', 'false')); const m = $(`.mdk-qd__amount[data-v="${custom.value}"]`, root); if (m) { custom.value = ''; m.setAttribute('aria-pressed', 'true'); } return refresh(); }
      if (e.target.closest('.mdk-qd__go')) { const s = state(); donate(s.id, s.amount, go); }
    });
    custom.addEventListener('input', () => { $$('.mdk-qd__amount', root).forEach((b) => b.setAttribute('aria-pressed', 'false')); refresh(); });
    custom.addEventListener('keydown', (e) => { if (e.key === 'Enter') go.click(); });
    root._select = (id, amount) => {
      if (id && !ended.has(String(id))) $$('.mdk-qd__project', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id) === String(id)));
      if (amount) { const m = $(`.mdk-qd__amount[data-v="${amount}"]`, root); if (m) m.click(); else { custom.value = amount; custom.dispatchEvent(new Event('input')); } }
      refresh();
    };
    refresh(); markEnded();
  }
  function markEnded() {
    ended.forEach((id) => $$(`.mdk-qd__project[data-id="${id}"]`).forEach((b) => {
      b.disabled = true; b.title = 'اكتملت الحملة';
      if (b.getAttribute('aria-pressed') === 'true') { b.setAttribute('aria-pressed', 'false'); const n = b.parentElement.querySelector('.mdk-qd__project:not([disabled])'); if (n) n.setAttribute('aria-pressed', 'true'); }
    }));
    $$('[data-qd]').forEach((qd) => qd._refresh && qd._refresh());
    // البطاقات
    ended.forEach((id) => $$(`#product-card-${id}, custom-salla-product-card[id="product-${id}"]`).forEach((c) => {
      if (c.dataset.mdkEnded || !$('.mdk-card-cta', c)) return; c.dataset.mdkEnded = 1;
      const b = $('.mdk-card-badge', c); if (b) { b.textContent = 'اكتملت الحملة'; b.classList.add('mdk-card-badge--ended'); }
      const cta = $('.mdk-card-cta', c); if (cta) { cta.disabled = true; cta.innerHTML = 'اكتملت الحملة · شكرًا للمتبرعين'; }
    }));
  }

  // نافذة التبرع (من الهيدر وأزرار البطاقات وشريط الجوال)
  let drawer;
  function buildDrawer() {
    if (drawer) return drawer;
    drawer = el(`<div class="mdk-drawer" role="dialog" aria-modal="true" aria-label="تبرّع الآن" aria-hidden="true">
      <div class="mdk-drawer__overlay" data-close></div>
      <div class="mdk-drawer__panel">
        <div class="mdk-drawer__head"><b>تبرّع الآن</b><button type="button" class="mdk-drawer__close" data-close aria-label="إغلاق">✕</button></div>
        <div class="mdk-drawer__body">${qdHTML({ title: 'اختر المشروع والمبلغ' })}
          <div class="mdk-drawer__banks"><b>أو بالتحويل البنكي (اضغط للنسخ)</b>${CONFIG.banks.map((b) => `<button type="button" data-copy="${b.iban}"><span>${b.name}</span><bdi dir="ltr">${b.iban}</bdi>${ICON.copy}</button>`).join('')}</div>
        </div>
      </div></div>`);
    body.appendChild(drawer);
    bindQd($('[data-qd]', drawer));
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) closeDrawer();
      const c = e.target.closest('[data-copy]'); if (c) copy(c.dataset.copy, 'تم نسخ رقم الآيبان ✓');
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer(); });
    return drawer;
  }
  function openDrawer(id, amount) {
    const d = buildDrawer(); const qd = $('[data-qd]', d);
    qd._select(id, amount);
    d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false'); body.classList.add('mdk-lock');
    setTimeout(() => { const b = $('.mdk-qd__go', d); if (b) b.focus({ preventScroll: true }); }, 400);
  }
  function closeDrawer() { if (!drawer) return; drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); body.classList.remove('mdk-lock'); }
  window.mdkDonate = openDrawer; // لأي زر: onclick="mdkDonate(484102673, 50)"
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-mdk-donate]');
    if (t) { e.preventDefault(); openDrawer(t.dataset.mdkDonate || null, t.dataset.amount || null); }
  });
  // صور: إن تعذّر تحميل صورة نعرض بديلًا أنيقًا بدل أيقونة مكسورة
  document.addEventListener('error', (e) => {
    const img = e.target; if (!img || img.tagName !== 'IMG' || !img.hasAttribute('data-mdk-img')) return;
    const box = img.parentElement; const fb = img.getAttribute('data-mdk-img');
    if (fb) box.insertAdjacentHTML('beforeend', `<span class="mdk-member__initial">${fb}</span>`);
    img.remove();
  }, true);

  /* ======================= 4) الهيدر / الجوال / واتساب ======================= */
  function headerNav() {
    const pre = isHome ? '' : '/';
    // ثيم عطاء: إضافة روابط الأقسام لقائمة الثيم نفسها (تظهر في الكمبيوتر وقائمة الجوال)
    const ul = $('header.store-header ul.main-menu');
    if (ul && !ul.dataset.mdk) {
      ul.dataset.mdk = 1;
      const tpl = $('li.root-level', ul);
      [['مشاريعنا', '#mdk-projects'], ['عن الجمعية', '#mdk-about'], ['خدماتنا', '#mdk-services'], ['حاسبة الزكاة', '#mdk-zakat'], ['مجلس الإدارة', '#mdk-board'], ['تواصل معنا', '#mdk-banks']].forEach(([t, h]) => {
        const li = document.createElement('li'); li.className = (tpl ? tpl.className : 'root-level') + ' mdk-menu-item';
        const a = document.createElement('a'); a.href = pre + h; a.textContent = t; a.className = tpl && $('a', tpl) ? $('a', tpl).className : '';
        li.appendChild(a); ul.appendChild(li);
      });
      return;
    }
    const menu = $('.site-header__mainmenu'); if (!menu || $('.mdk-nav')) return;
    const items = [['الرئيسية', '/'], ['مشاريعنا', pre + '#mdk-projects'], ['عن الجمعية', pre + '#mdk-about'], ['خدماتنا', pre + '#mdk-services'], ['حاسبة الزكاة', pre + '#mdk-zakat'], ['مجلس الإدارة', pre + '#mdk-board'], ['تواصل معنا', pre + '#mdk-banks']];
    menu.appendChild(el(`<nav class="mdk-nav" aria-label="القائمة الرئيسية">${items.map((i, n) => `<a href="${i[1]}"${n === 0 && isHome ? ' class="is-active"' : ''}>${i[0]}</a>`).join('')}</nav>`));
    menu.classList.add('mdk-has-nav');
  }
  function headerFX() {
    if ($('.mdk-scrollbar')) return;
    const bar = body.appendChild(el('<div class="mdk-scrollbar" aria-hidden="true"><i></i></div>')).firstElementChild;
    const onScroll = () => {
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
      body.classList.toggle('mdk-scrolled', h.scrollTop > 40);
    };
    window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true }); onScroll();
    // الشريحة المتحركة خلف روابط القائمة
    const nav = $('.mdk-nav'); if (!nav) return;
    const pill = nav.insertBefore(el('<span class="mdk-nav__pill" aria-hidden="true"></span>'), nav.firstChild);
    const moveTo = (a) => { if (!a) { pill.classList.remove('is-on'); return; } pill.style.width = a.offsetWidth + 'px'; pill.style.left = a.offsetLeft + 'px'; pill.classList.add('is-on'); };
    const active = () => $('a.is-active', nav);
    $$('a', nav).forEach((a) => a.addEventListener('mouseenter', () => moveTo(a)));
    nav.addEventListener('mouseleave', () => moveTo(active()));
    $$('a[href*="#"]', nav).forEach((a) => a.addEventListener('click', () => { $$('a', nav).forEach((x) => x.classList.toggle('is-active', x === a)); moveTo(a); }));
    requestAnimationFrame(() => moveTo(active()));
    window.addEventListener('resize', () => moveTo(active()));
  }
  function headerCTA() {
    headerNav(); headerFX();
    const actions = $('.site-header__actions') || $('header.store-header .main-nav .left-side'); if (!actions || $('.mdk-header-cta')) return;
    actions.appendChild(el(`<button type="button" class="mdk-header-cta" data-mdk-donate>تبرّع الآن ${ICON.arrow}</button>`));
  }
  function mobileBar() {
    const inner = $('.mobile-bottom-bar__inner'); if (!inner || $('.mdk-bar-donate')) return;
    const btn = el(`<button type="button" class="mdk-bar-donate" data-mdk-donate aria-label="تبرّع الآن">${ICON.heart.replace(/24/g, '20')}<span>تبرّع</span></button>`);
    const items = inner.children; inner.insertBefore(btn, items[Math.min(2, items.length)] || null);
  }
  function ownMobileBar() {
    if ($('.mdk-mbar')) return;
    const pre = isHome ? '' : '/';
    const ic = (d) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const items = [
      ['الرئيسية', '/', ic('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>')],
      ['مشاريعنا', pre + '#mdk-projects', ic('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>')],
      null,
      ['الزكاة', pre + '#mdk-zakat', ic('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h8"/>')],
      ['تواصل', pre + '#mdk-banks', ic('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>')]
    ];
    body.appendChild(el(`<nav class="mdk-mbar" aria-label="التنقل السريع">${items.map((i) => i ? `<a href="${i[1]}"${i[1] === '/' && isHome ? ' class="is-active"' : ''}>${i[2]}<span>${i[0]}</span></a>` : `<button type="button" class="mdk-mbar__donate" data-mdk-donate>${ICON.heart.replace(/24/g, '22')}<span>تبرّع</span></button>`).join('')}</nav>`));
    body.classList.add('mdk-has-mbar');
  }
  function floatingWA() {
    if ($('.mdk-wa')) return;
    body.appendChild(el(`<a class="mdk-wa" href="${waLink}" target="_blank" rel="noopener" aria-label="تواصل معنا عبر واتساب">${ICON.wa}</a>`));
  }

  /* ======================= 5) رمضان ======================= */
  function ramadanState() {
    const R = CONFIG.ramadan; if (!R.enabled) return null;
    const start = new Date(R.start + 'T00:00:00+03:00'), end = new Date(start.getTime() + R.days * 864e5), now = new Date();
    if (now < start) { const d = (start - now) / 864e5; return d <= R.showBeforeDays ? { phase: 'before', start } : null; }
    if (now < end) return { phase: 'during', day: Math.floor((now - start) / 864e5) + 1 };
    return null;
  }
  function ramadanBand(anchor) {
    const st = ramadanState(); if (!st || $('.mdk-ramadan')) return;
    const moon = crescent.replace('class="mdk-crescent"', '');
    let html;
    if (st.phase === 'before') {
      html = `<div class="mdk-ramadan__msg">${moon}<div><b>رمضان على الأبواب</b><span>جهّز صدقتك من الآن، وكن سببًا في إفطار صائم وحماية جيل.</span></div></div>
        <div class="mdk-count" aria-label="العد التنازلي لرمضان"><div><b data-u="d">0</b><small>يوم</small></div><div><b data-u="h">0</b><small>ساعة</small></div><div><b data-u="m">0</b><small>دقيقة</small></div><div><b data-u="s">0</b><small>ثانية</small></div></div>
        <button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate="${CONFIG.ramadanProductId}">فطّر صائمًا <span class="mdk-ico">${ICON.arrow}</span></button>`;
    } else {
      const last10 = st.day >= 21;
      html = `<div class="mdk-ramadan__msg">${moon}<div><b>رمضان كريم · اليوم ${st.day} من رمضان</b><span>${last10 ? 'العشر الأواخر: تحرَّ ليلة القدر بصدقتك، فالعمل فيها خيرٌ من ألف شهر.' : 'ضاعف أجرك في شهر الخير، وفطّر صائمًا.'}</span></div></div>
        <button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate="${last10 ? '' : CONFIG.ramadanProductId}">تبرّع الآن <span class="mdk-ico">${ICON.arrow}</span></button>`;
    }
    const band = el(`<section class="mdk-ramadan" aria-label="رمضان"><div class="container"><div class="mdk-ramadan__inner">${html}</div></div></section>`);
    anchor.after(band);
    if (st.phase === 'before') {
      const tick = () => {
        let s = Math.max(0, Math.floor((st.start - new Date()) / 1000));
        const v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
        Object.keys(v).forEach((k) => { const n = $(`[data-u="${k}"]`, band); if (n) n.textContent = v[k]; });
      };
      tick(); setInterval(tick, 1000);
    }
    return band;
  }

  /* ======================= 6) الصفحة الرئيسية ======================= */
  // عنوان موحّد لكل الأقسام: وسم صغير + عنوان في المنتصف بخطين جانبيين + وصف
  const H = (eyebrow, title, desc) => `<div class="mdk-head mdk-reveal"><span class="mdk-eyebrow">${eyebrow}</span><h2 class="mdk-h2"><span>${title}</span></h2>${desc ? `<p class="mdk-lead">${desc}</p>` : ''}</div>`;
  const logo = (k, alt) => CONFIG.logos && CONFIG.logos[k] ? `<img src="${CONFIG.logos[k]}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : '';
  function readCards() {
    allCards().forEach(({ el: c, id, imgBox }) => {
      const img = imgBox && $('img', imgBox);
      const p = projById(id);
      const src = img && (img.currentSrc || img.src || img.dataset.src || '');
      if (p && src && /^https?:/.test(src) && !/placeholder|data:image/.test(src)) p.img = src;
      if (/انتهت|اكتمل/.test(c.textContent)) ended.add(String(id));
    });
  }

  // دمج الفيديو مع الهيدر: الفيديو يبدأ تحت شريط الهيدر الزجاجي
  function mergeHeader(sec) {
    body.classList.add('mdk-has-video');
    const fit = () => {
      const bar = $('.site-header__bar-outer') || $('header.store-header'); if (!bar) return;
      sec.style.marginTop = '0px';
      const gap = sec.getBoundingClientRect().top - bar.getBoundingClientRect().top;
      if (gap > 0 && gap < 260) sec.style.marginTop = (-gap) + 'px';
      sec.style.setProperty('--mdk-hh', bar.offsetHeight + 'px');
    };
    fit(); setTimeout(fit, 400); setTimeout(fit, 1500); window.addEventListener('resize', fit);
  }
  function videoHero(before) {
    const V = CONFIG.video; if (!V || !V.enabled || !V.desktop || $('.mdk-video')) return;
    const mq = window.matchMedia('(max-width: 767px), (max-width: 1023px) and (orientation: portrait)');
    const pick = () => mq.matches && V.mobile ? [V.mobile, V.posterMobile || V.posterDesktop] : [V.desktop, V.posterDesktop];
    const [src, poster] = pick();
    const sec = el(`<section class="mdk-video" aria-label="مدّ يدك وكن النور لغيرك"><div class="mdk-video__frame">
      <video class="mdk-video__media" muted playsinline loop preload="metadata" poster="${poster || ''}" aria-hidden="true"${reduce ? '' : ' autoplay'}><source src="${src}" type="video/mp4"></video>
      <div class="mdk-video__shade"></div>
      <div class="mdk-video__content">
        <span class="mdk-video__badge">${V.badge}</span>
        <h1 class="mdk-video__title">${V.title}</h1>
        <p class="mdk-video__sub">${V.sub}</p>
        <div class="mdk-video__ctas"><button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate>تبرّع الآن <span class="mdk-ico">${ICON.arrow}</span></button><a href="#mdk-about" class="mdk-btn mdk-btn--glass">تعرّف علينا</a></div>
      </div>
    </div></section>`);
    before.after(sec);
    const v = $('video', sec);
    const play = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    if (!reduce) play();
    // توفير البيانات: يتوقف تلقائيًا خارج الشاشة ويعود عند الرجوع (بدون زر إيقاف)
    if ('IntersectionObserver' in window) new IntersectionObserver((en) => { if (en[0].isIntersecting) { if (!reduce) play(); } else v.pause(); }, { threshold: .1 }).observe(v);
    mergeHeader(sec);
    // تبديل الفيديو عند تغيير حجم الشاشة (أفقي/عمودي)
    mq.addEventListener && mq.addEventListener('change', () => { const [s2, p2] = pick(); v.poster = p2 || ''; $('source', v).src = s2; v.load(); if (!reduce) play(); });
    return sec;
  }

  // صندوق التبرع السريع (تحت القيادة ومباشرة قبل المشاريع)
  function buildHero(anchor) {
    if ($('.mdk-hero')) return $('.mdk-hero');
    const rs = ramadanState();
    const lanterns = rs && CONFIG.ramadan.lanterns ? `<div class="mdk-lanterns">${lantern(40, 30)}${lantern(32, 60)}${lantern(26, 12)}</div>${crescent}` : '';
    const hero = el(`<section class="mdk-hero mdk-section" id="mdk-donate" aria-label="تبرّع سريع"><div class="container">
      ${H('تبرّع سريع', 'تبرّعك يصل <em>بأمان وسهولة</em>', 'اختر المشروع والمبلغ وادفع مباشرة خلال أقل من دقيقة.')}
      <div class="mdk-hero__card">${lanterns}
      <div class="mdk-hero__content">
        <p class="mdk-hero__sub">${CONFIG.hero.sub}</p>
        <div class="mdk-hero__trust"><span>${ICON.check} جمعية مرخّصة بإشراف رسمي</span><span>${ICON.check} Apple Pay ومدى والبطاقات</span><span>${ICON.check} تأكيد فوري لتبرعك</span><span>${ICON.check} تبرّع باسم من تحب</span></div>
      </div>
      ${qdHTML({ compact: true })}
    </div></div></section>`);
    anchor.after(hero);
    bindQd($('[data-qd]', hero));
    return ramadanBand(hero) || hero;
  }
  function enhanceProjects() {
    const block = $('.s-block--fixed-products'); if (!block || block.dataset.mdk) return; block.dataset.mdk = 1;
    block.id = 'mdk-projects';
    const wrap = $('.s-products-list-wrapper', block) || $('salla-products-list', block); if (!wrap) return;
    $$('.s-block__title', block).forEach((t) => t.classList.add('mdk-hidden'));
    const head = el(H('مشاريعنا الخيرية', 'اختر المشروع الذي <em>يلامس قلبك</em>', 'كل مشروع بابٌ من أبواب الخير، وتبرعك يصل مباشرة لمستحقيه عبر الجمعية.'));
    wrap.parentElement.insertBefore(head, wrap);
    if (!head.parentElement.classList.contains('container')) head.style.cssText = 'max-width:1240px;margin-inline:auto;padding-inline:16px';
  }
  function decorateCards() {
    allCards().filter((k) => k.donation).forEach(({ el: c, id, a, imgBox, content, ataa }) => {
      if (!a || !content) return;
      if (ataa) c.classList.add('mdk-card-ataa');
      const isEnded = /انتهت|اكتمل/.test(c.textContent); if (isEnded) ended.add(String(id));
      if (!c.dataset.mdk) {
        c.dataset.mdk = 1;
        const im = imgBox && $('img', imgBox); if (im && /width=\d+/.test(im.src)) im.src = bigImg(im.src, 700);
        if (imgBox) imgBox.appendChild(el('<span class="mdk-card-badge">مشروع خيري</span>'));
        content.appendChild(el(`<button type="button" class="mdk-card-cta" data-mdk-donate="${id}">تبرّع الآن <i>${ICON.arrow}</i></button>`));
        c.classList.add('mdk-reveal');
      }
    });
    markEnded(); renderProgress();
  }

  // سلايدر عام (سحب باللمس + أسهم + تشغيل تلقائي + شريط تقدّم)
  function sliderHTML(cls, items) {
    return `<div class="mdk-slider ${cls}" data-slider><div class="mdk-slider__track" tabindex="0">${items}</div><div class="mdk-slider__progress"><i></i></div></div>`;
  }
  function navHTML() {
    return `<div class="mdk-slider__nav"><button type="button" data-dir="prev" aria-label="السابق"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg></button><button type="button" data-dir="next" aria-label="التالي"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m15 18-6-6 6-6"/></svg></button></div>`;
  }
  // سلايدر يتحرك باستمرار (يتوقف عند المرور أو اللمس)
  function loopHTML(items) {
    const list = items.join('');
    return `<div class="mdk-loop mdk-reveal" data-loop style="--mdk-dur:${Math.max(30, items.length * 4)}s"><div class="mdk-loop__track">${list}${list.replace(/<article /g, '<article aria-hidden="true" ')}</div></div>`;
  }
  function initLoop(sec) {
    const lp = $('[data-loop]', sec); if (!lp) return;
    if (reduce) { lp.style.overflowX = 'auto'; $('.mdk-loop__track', lp).style.animation = 'none'; return; }
    lp.addEventListener('touchstart', () => lp.classList.add('is-paused'), { passive: true });
    lp.addEventListener('touchend', () => setTimeout(() => lp.classList.remove('is-paused'), 1500), { passive: true });
  }
  function initSlider(sec, interval) {
    const sl = $('[data-slider]', sec); if (!sl || sl._init) return; sl._init = true;
    const track = $('.mdk-slider__track', sl), bar = $('.mdk-slider__progress i', sl);
    const rtl = getComputedStyle(track).direction === 'rtl' ? -1 : 1;
    const step = () => { const f = track.firstElementChild; return f ? f.getBoundingClientRect().width + 18 : 300; };
    const atEnd = () => Math.abs(track.scrollLeft) + track.clientWidth >= track.scrollWidth - 6;
    const atStart = () => Math.abs(track.scrollLeft) < 6;
    const go = (dir) => {
      if (dir > 0 && atEnd()) return track.scrollTo({ left: 0, behavior: 'smooth' });
      if (dir < 0 && atStart()) return track.scrollTo({ left: rtl * track.scrollWidth, behavior: 'smooth' });
      track.scrollBy({ left: rtl * dir * step(), behavior: 'smooth' });
    };
    const upd = () => {
      const w = track.clientWidth / track.scrollWidth, pos = Math.abs(track.scrollLeft) / track.scrollWidth;
      bar.style.width = Math.max(8, w * 100) + '%'; bar.style.right = (pos * 100) + '%';
      sl.parentElement.querySelectorAll('.mdk-slider__progress').forEach(() => {});
    };
    track.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); upd(); window.addEventListener('resize', upd);
    $$('[data-dir]', sec).forEach((b) => b.addEventListener('click', () => { go(b.dataset.dir === 'next' ? 1 : -1); pause(6000); }));
    if (track.scrollWidth <= track.clientWidth + 4) $$('.mdk-slider__nav', sec).forEach((n) => n.hidden = true);
    let timer = null, visible = false, hold = 0;
    const pause = (ms) => { hold = Date.now() + (ms || 0); };
    const tick = () => { if (visible && Date.now() > hold && !document.hidden) go(1); };
    if (!reduce && interval) {
      timer = setInterval(tick, interval);
      ['pointerenter', 'focusin', 'touchstart'].forEach((ev) => sl.addEventListener(ev, () => pause(8000), { passive: true }));
      if ('IntersectionObserver' in window) new IntersectionObserver((en) => { visible = en[0].isIntersecting; }, { threshold: .3 }).observe(sl); else visible = true;
    }
  }

  function leadersSection(after) {
    if ($('#mdk-leaders')) return after;
    const cards = CONFIG.leaders.map((l) => {
      const src = imgUrl(l.k);
      return `<article class="mdk-leader ${src ? 'has-photo' : ''}">
        ${src ? `<div class="mdk-leader__media">${loops}<img class="mdk-leader__photo" src="${src}" alt="${esc(l.title + ' ' + l.name)}" decoding="async" data-mdk-img=""></div>` : ''}
        <div class="mdk-leader__text"><span class="mdk-leader__title">${l.title}</span><strong class="mdk-leader__name">${l.name}</strong>${l.role ? `<span class="mdk-leader__role">${l.role}</span>` : ''}</div>
      </article>`;
    });
    const sec = el(`<section id="mdk-leaders" class="mdk-section"><div class="container">
      ${H('بدعم وتوجيه', 'القيادة <em>الرشيدة</em>', 'تفخر جمعية مُدرك بدعم القيادة الرشيدة وأمير منطقة جازان ونائبه، مما مكّنها من تنفيذ مشاريعها وخدمة المجتمع.')}
      <div class="mdk-leaders">${loopHTML(cards).replace('--mdk-dur:30s', '--mdk-dur:34s')}</div></div></section>`);
    after.after(sec); initLoop(sec); return sec;
  }

  function aboutSection(after) {
    if ($('#mdk-about')) return after;
    const sec = el(`<section id="mdk-about" class="mdk-section"><div class="container">
      ${H('من نحن', 'نبذة عن <em>الجمعية</em>', 'جمعية مُدرك للتوعية بأضرار المخدرات بمنطقة جازان — جمعية أهلية مرخّصة تعمل بإشراف رسمي.')}
      <div class="mdk-about__grid">
        <div class="mdk-reveal">
          <p class="mdk-about__text">${CONFIG.about}</p>
          <div class="mdk-supervision">${CONFIG.supervision.map((s) => `<div><span class="mdk-supervision__logo">${logo(s[2], s[0]) || ICON.shield}</span><span><b>${s[0]}</b>${s[1]}</span></div>`).join('')}</div>
        </div>
        <div class="mdk-vmv mdk-reveal">
          <div class="mdk-vmv__item"><div class="mdk-vmv__icon">${ICON.eye}</div><div><h3>الرؤية</h3><p>${CONFIG.vision}</p></div></div>
          <div class="mdk-vmv__item"><div class="mdk-vmv__icon">${ICON.flag}</div><div><h3>الرسالة</h3><p>${CONFIG.mission}</p></div></div>
          <div class="mdk-vmv__item"><div class="mdk-vmv__icon">${ICON.gem}</div><div><h3>القيم</h3><div class="mdk-values">${CONFIG.values.map((v) => `<span>${v}</span>`).join('')}</div></div></div>
        </div>
      </div>
      <div class="mdk-scope mdk-reveal">نطاق خدمات الجمعية: <span>${CONFIG.scope}</span></div>
    </div></section>`);
    after.after(sec); return sec;
  }

  function servicesSection(after) {
    if ($('#mdk-services')) return after;
    const sec = el(`<section id="mdk-services" class="mdk-section"><div class="container">
      ${H('ماذا نقدّم؟', 'خدمات <em>الجمعية</em>', 'ثماني خدمات متكاملة من الوقاية إلى التعافي والتمكين، يدعمها عطاؤكم.')}
      <div class="mdk-services">${CONFIG.services.map((s, i) => `<article class="mdk-service mdk-reveal"><span class="mdk-service__num">${['أولًا', 'ثانيًا', 'ثالثًا', 'رابعًا', 'خامسًا', 'سادسًا', 'سابعًا', 'ثامنًا'][i] || ''}</span><div class="mdk-service__icon">${ICON[s[2]] || ICON.star}</div><h3>${s[0]}</h3><p>${s[1]}</p><button type="button" class="mdk-service__more">اقرأ المزيد</button></article>`).join('')}</div>
    </div></section>`);
    sec.addEventListener('click', (e) => { const b = e.target.closest('.mdk-service__more'); if (!b) return; const card = b.closest('.mdk-service'); card.classList.toggle('is-open'); b.textContent = card.classList.contains('is-open') ? 'إخفاء' : 'اقرأ المزيد'; });
    after.after(sec);
    // إظهار "اقرأ المزيد" فقط عند الحاجة
    requestAnimationFrame(() => $$('.mdk-service', sec).forEach((c) => { const p = $('p', c); if (p.scrollHeight <= p.clientHeight + 2) $('.mdk-service__more', c).hidden = true; }));
    return sec;
  }

  function goalsSection(after) {
    if ($('#mdk-goals')) return after;
    const sec = el(`<section id="mdk-goals" class="mdk-section"><div class="container">
      ${H('إلى أين نمضي؟', 'أهداف <em>الجمعية</em>', 'أهداف واضحة تقود برامجنا نحو مجتمعٍ واعٍ وجيلٍ آمن من آفة المخدرات.')}
      <div class="mdk-goals mdk-reveal">${CONFIG.goals.map((g) => `<div class="mdk-goal">${g}</div>`).join('')}</div>
    </div></section>`);
    after.after(sec); return sec;
  }

  function zakatSection(after) {
    if ($('#mdk-zakat') || !CONFIG.zakatProductId) return after;
    const f = (id, label) => `<div class="mdk-field"><label for="${id}">${label}</label><input id="${id}" type="number" inputmode="decimal" min="0" placeholder="0"></div>`;
    const sec = el(`<section id="mdk-zakat" class="mdk-section"><div class="container">
      ${H('حاسبة الزكاة', 'احسب زكاتك <em>وأخرجها مباشرة</em>', 'أدخل أموالك الزكوية لنحسب مقدار الزكاة (2.5%) وتخرجها عبر مشروع الزكاة بضغطة واحدة.')}
      <div class="mdk-zakat">
      <div class="mdk-zakat__intro mdk-reveal"><div><h3>كيف تعمل الحاسبة؟</h3><p>اجمع أموالك الزكوية التي حال عليها الحول، واخصم الديون الحالّة عليك، وستظهر لك الزكاة الواجبة فورًا.</p></div>
        <div class="mdk-zakat__verse">﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾</div></div>
      <form class="mdk-zakat__form mdk-reveal" novalidate>
        <div class="mdk-zakat__row">${f('mdk-z-cash', 'النقد والأرصدة البنكية (ر.س)')}${f('mdk-z-gold', 'قيمة الذهب والفضة (ر.س)')}</div>
        <div class="mdk-zakat__row">${f('mdk-z-trade', 'عروض التجارة والاستثمارات (ر.س)')}${f('mdk-z-debts', 'ديون لك مرجوّة السداد (ر.س)')}</div>
        ${f('mdk-z-owed', 'ديون حالّة عليك (تُخصم) (ر.س)')}
        <div class="mdk-zakat__result"><div><small>مقدار الزكاة الواجبة</small><b><span data-z>0</span> ر.س</b></div><button type="button" class="mdk-btn mdk-btn--green mdk-zakat__pay">أخرج زكاتك الآن <span class="mdk-ico">${ICON.arrow}</span></button></div>
        <p class="mdk-zakat__note">تجب الزكاة إذا بلغ المال النصاب وحال عليه الحول. الحاسبة تقديرية للمساعدة، وللاستفسارات الشرعية يُرجى الرجوع لأهل العلم.</p>
      </form></div></div></section>`);
    const calc = () => {
      const v = (id) => Number($('#' + id, sec).value) || 0;
      const net = v('mdk-z-cash') + v('mdk-z-gold') + v('mdk-z-trade') + v('mdk-z-debts') - v('mdk-z-owed');
      const z = Math.max(0, net) * 0.025; $('[data-z]', sec).textContent = fmt(Math.round(z * 100) / 100); return z;
    };
    sec.addEventListener('input', calc);
    $('.mdk-zakat__pay', sec).addEventListener('click', (e) => {
      const z = Math.ceil(calc()); if (!z) { toast('أدخل أموالك أولًا لحساب الزكاة'); return; }
      donate(CONFIG.zakatProductId, z, e.currentTarget);
    });
    after.after(sec); return sec;
  }

  function chairmanSection(after) {
    if ($('#mdk-word')) return after;
    const C = CONFIG.chairman, src = imgUrl('chairman');
    const sec = el(`<section id="mdk-word" class="mdk-section"><div class="container">
      ${H('كلمة رئيس المجلس', 'كلمة <em>رئيس مجلس الإدارة</em>', 'رسالة من رئيس مجلس إدارة الجمعية إلى المجتمع والداعمين.')}
      <div class="mdk-word mdk-reveal">
      <div><div class="mdk-word__photo mdk-corners">${src ? `<img src="${src}" alt="${esc(C.name)}" decoding="async" data-mdk-img="">` : ''}</div><div class="mdk-word__sign"><b>${C.name}</b><span>${C.role}</span></div></div>
      <div><div class="mdk-word__body"><span class="mdk-quote-open">"</span>
        ${C.intro.map((p) => `<p>${p}</p>`).join('')}<div class="mdk-word__more">${C.more.map((p) => `<p>${p}</p>`).join('')}</div>
        <button type="button" class="mdk-word__toggle">اقرأ الكلمة كاملة</button></div></div>
    </div></div></section>`);
    $('.mdk-word__toggle', sec).addEventListener('click', (e) => { const w = $('.mdk-word', sec); w.classList.toggle('is-open'); e.currentTarget.textContent = w.classList.contains('is-open') ? 'إخفاء' : 'اقرأ الكلمة كاملة'; });
    after.after(sec); return sec;
  }

  function memberCard(m) {
    const src = imgUrl(m.k);
    return `<article class="mdk-member ${m.lead ? 'mdk-member--lead' : ''} ${m.staff ? 'mdk-member--staff' : ''}"><div class="mdk-member__photo">${src ? `<img src="${src}" alt="${esc(m.t + ' ' + m.n)}" decoding="async" data-mdk-img="${m.n.trim()[0]}">` : `<span class="mdk-member__initial">${m.n.trim()[0]}</span>`}</div>
      <div class="mdk-member__name"><span><small>${m.t}/</small>${m.n}</span></div><span class="mdk-member__role">${m.r}</span></article>`;
  }
  function boardSection(after) {
    if ($('#mdk-board')) return after;
    const sec = el(`<section id="mdk-board" class="mdk-section"><div class="container">
      ${H('الحوكمة والشفافية', 'مجلس الإدارة <em>والقيادات</em>', 'نخبة من المختصين والتربويين وأهل الخبرة يقودون مسيرة الجمعية.')}
      ${loopHTML(CONFIG.board.concat(CONFIG.staff.map((m) => Object.assign({ staff: true }, m, { lead: false }))).map(memberCard))}
    </div></section>`);
    after.after(sec); initLoop(sec); return sec;
  }

  function rewriteFeatures() {
    const block = $('.s-block--store-features'); if (!block || block.dataset.mdk) return; block.dataset.mdk = 1;
    const grid = block.firstElementChild;
    block.insertBefore(el(H('لماذا مُدرك؟', 'عطاؤك في <em>أيدٍ أمينة</em>', 'ثقة وشفافية وسهولة في كل خطوة من خطوات تبرعك.')), grid);
    $$('.s-block--features__item', block).forEach((it, i) => {
      const f = CONFIG.features[i]; if (!f) return;
      const h = $('h2', it), p = $('p', it), ic = $('.feature-icon', it);
      if (h) { const h3 = document.createElement('h3'); h3.className = h.className; h3.textContent = f.t; h.replaceWith(h3); }
      if (p) p.textContent = f.d;
      if (ic) ic.innerHTML = ICON[f.icon].replace('<svg', `<svg style="color:${i === 2 ? '#8DC63F' : '#138A4A'}"`);
      it.classList.add('mdk-reveal');
    });
  }
  function handleTestimonials() {
    const demo = ['ندى الحسيني', 'خالد الأحمد', 'خالد المسعودي', 'عبدالعزيز اليامي'];
    waitFor('.testimonial-card__name', () => {
      const block = $('.s-block--custom-testimonials'); if (!block) return;
      if ($$('.testimonial-card__name', block).some((n) => demo.includes(n.textContent.trim()))) block.classList.add('mdk-hidden');
    });
  }

  function socialHTML() {
    const S = CONFIG.social, names = { x: 'X', instagram: 'إنستغرام', tiktok: 'تيك توك', youtube: 'يوتيوب', snapchat: 'سناب شات' };
    return Object.keys(S).filter((k) => S[k]).map((k) => `<a href="${S[k]}" target="_blank" rel="noopener" aria-label="${names[k]}">${ICON[k]}</a>`).join('');
  }
  function banksSection() {
    const main = $('#main-content'); if (!main || $('#mdk-banks')) return;
    main.appendChild(el(`<section id="mdk-banks" class="mdk-section"><div class="container">
      ${H('التحويل البنكي', 'حسابات <em>الجمعية البنكية</em>', 'يمكنك التبرع بالتحويل المباشر لحسابات الجمعية الرسمية، وسيصلك ما يثبت تبرعك.')}
      <div class="mdk-bank mdk-reveal">${CONFIG.banks.map((b) => `<div class="mdk-bank__card"><div class="mdk-bank__top"><div class="mdk-bank__name">${b.name}<small>باسم: جمعية مُدرك للتوعية بأضرار المخدرات</small></div><span class="mdk-bank__logo">${logo(b.logo, b.name)}</span></div><div class="mdk-bank__iban">${b.iban.replace(/(.{4})/g, '$1 ').trim()}</div><button type="button" class="mdk-bank__copy" data-copy="${b.iban}">${ICON.copy} نسخ الآيبان</button></div>`).join('')}</div>
      <div class="mdk-contact mdk-reveal">
        <a href="tel:${CONFIG.phone}">${ICON.phone}<span><small>الهاتف</small>${CONFIG.phone}</span></a>
        <a href="mailto:${CONFIG.email}">${ICON.mail}<span><small>البريد الإلكتروني</small>${CONFIG.email}</span></a>
        <a href="${CONFIG.website}" target="_blank" rel="noopener">${ICON.globe}<span><small>الموقع الرسمي</small>store.aadhj.org.sa</span></a>
        <div>${ICON.pin}<span><small>مقر الجمعية</small>${CONFIG.hq}</span></div>
      </div>
      <div class="mdk-social mdk-reveal"><b>تابعنا <bdi dir="ltr">@Aadhj07</bdi></b>${socialHTML()}</div>
    </div></section>`));
    main.addEventListener('click', (e) => { const b = e.target.closest('[data-copy]'); if (b) copy(b.dataset.copy, 'تم نسخ رقم الآيبان ✓'); });
  }

  // شريط متحرك بشعارات طرق الدفع المفعّلة في المتجر
  function paymentsStrip(after) {
    if ($('#mdk-pay') || !after) return;
    let list = CONFIG.payments;
    try {
      const on = ((salla.config.get('store') || {}).settings || {}).payments;
      if (Array.isArray(on) && on.length) { const names = Object.fromEntries(CONFIG.payments); list = on.map((k) => [k, names[k] || k]); }
    } catch (e) {}
    const icon = (k) => `https://cdn.salla.network/cdn-cgi/image/fit=scale-down,width=140,height=140,onerror=redirect,format=auto/images/payment/${k}_mini.png`;
    const item = (m) => `<span class="mdk-pay__item"><img src="${icon(m[0])}" alt="${esc(m[1])}" loading="lazy" decoding="async"><b>${m[1]}</b></span>`;
    let row = list.map(item).join('');
    while ((row.match(/mdk-pay__item/g) || []).length < 8) row += list.map(item).join('');
    const sec = el(`<section id="mdk-pay" class="mdk-section"><div class="container">
      ${H('طرق الدفع', 'ادفع بالطريقة <em>التي تناسبك</em>', 'جميع المدفوعات مشفّرة وآمنة عبر بوابة الدفع المعتمدة في سلة.')}
      <div class="mdk-pay mdk-reveal"><div class="mdk-pay__track">${row}<span class="mdk-pay__dup" aria-hidden="true">${row}</span></div></div>
    </div></section>`);
    after.after(sec);
  }

  function faqAndCta() {
    const main = $('#main-content'); if (!main || $('#mdk-faq')) return;
    const qa = CONFIG.faq.map((q, i) => `<details${i === 0 ? ' open' : ''}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');
    main.appendChild(el(`<section id="mdk-faq" class="mdk-section"><div class="container">
      ${H('الأسئلة الشائعة', 'كل ما تحتاج معرفته <em>قبل أن تتبرع</em>', 'إجابات مختصرة لأكثر الأسئلة تكرارًا من الداعمين.')}
      <div class="mdk-faq__list mdk-reveal">${qa}</div>
      <div class="mdk-faq__more mdk-reveal">لم تجد إجابتك؟ <a class="mdk-btn mdk-btn--outline" href="${waLink}" target="_blank" rel="noopener">راسلنا على واتساب</a></div>
    </div></section>`));

    injectLD({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: CONFIG.faq.map((q) => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) });
  }

  function footerExtra() {
    const footer = $('.store-footer'); if (!footer || footer.dataset.mdk) return; footer.dataset.mdk = 1;
    const pre = isHome ? '' : '/';
    const links = [['عن الجمعية', '#mdk-about'], ['خدماتنا', '#mdk-services'], ['القيادة الرشيدة', '#mdk-leaders'], ['مجلس الإدارة', '#mdk-board'], ['حاسبة الزكاة', '#mdk-zakat'], ['الحسابات البنكية', '#mdk-banks'], ['الأسئلة الشائعة', '#mdk-faq']];
    const linksCol = $('.store-footer__links', footer) || ($('salla-menu.footer-list', footer) || {}).parentElement;
    if (linksCol) linksCol.appendChild(el(`<nav class="mdk-flinks" aria-label="روابط سريعة">${links.map((l) => `<a href="${pre}${l[1]}">${l[0]}</a>`).join('')}<a href="#" data-mdk-donate>تبرّع الآن</a></nav>`));
    const contactCol = $('.store-footer__contact-list', footer) || ($('salla-contacts', footer) || {}).parentElement;
    if (contactCol) contactCol.appendChild(el(`<div class="mdk-fcontact">
      <a href="tel:${CONFIG.phone}">${ICON.phone}<bdi dir="ltr">${CONFIG.phone}</bdi></a>
      <a href="mailto:${CONFIG.email}">${ICON.mail}${CONFIG.email}</a>
      <a href="${CONFIG.website}" target="_blank" rel="noopener">${ICON.globe}store.aadhj.org.sa</a>
      <div>${ICON.pin}${CONFIG.hq}</div></div>`));
    const brand = $('.store-footer__brand', footer) || $('.about-store', footer);
    if (brand) { const desc = $('.store-footer__desc', brand); const soc = el(`<div class="mdk-fsocial" aria-label="حسابات التواصل">${socialHTML()}</div>`); if (desc) desc.after(soc); else brand.appendChild(soc); }
    const inner = $('.store-footer__inner', footer);
    if (inner && !$('.mdk-fcta')) {
      const fcta = el(`<div class="mdk-fcta">
        <span class="mdk-eyebrow">كن جزءًا من الأثر</span>
        <h2>${CONFIG.cta.title.replace('حماية جيل', '<em>حماية جيل</em>')}</h2>
        <p>${CONFIG.cta.sub}</p>
        <div class="mdk-fcta__btns"><button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate>تبرّع الآن <span class="mdk-ico">${ICON.arrow}</span></button><button type="button" class="mdk-btn mdk-btn--outline mdk-share-site">شارك الأجر</button></div>
      </div>`);
      inner.before(fcta);
      $('.mdk-share-site', fcta).addEventListener('click', () => share(document.title, location.origin));
    }
    const bottom = $('.store-footer__bottom', footer) || $('.store-footer__info-bar', footer);
    if (bottom && !$('.mdk-totop')) {
      const top = el('<button type="button" class="mdk-totop" aria-label="العودة للأعلى"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg> للأعلى</button>');
      top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      bottom.appendChild(top);
    }
    if (bottom && !$('.mdk-footer-extra')) bottom.parentElement.insertBefore(el(`<div class="mdk-footer-extra container">
      <div>${ICON.shield}<span><b>جهة الإشراف</b>المركز الوطني لتنمية القطاع غير الربحي (إداريًا وماليًا) ووزارة الداخلية (فنيًا)</span></div>
      <div>${ICON.pin}<span><b>مقر الجمعية</b>${CONFIG.hq}</span></div>
      <div>${ICON.globe}<span><b>تابعنا</b><bdi dir="ltr">@Aadhj07</bdi> على جميع المنصات</span></div>
    </div>`), bottom);
  }

  /* ======================= 7) صفحة المشروع ======================= */
  function enhanceProduct() {
    const h1 = $('.main-content h1');
    const btnEl = () => $('salla-add-product-button[product-type="donating"]');
    const pid = () => { const b = btnEl(); return b ? b.getAttribute('product-id') : (($('form.product-form input[name="id"]') || {}).value); };
    const hidePrice = () => $$('.main-content > .flex.whitespace-nowrap').forEach((r) => { if (r.textContent.replace(/[\s-]/g, '') === '') r.classList.add('mdk-price-hidden'); });
    waitFor('.s-product-options-donation-wrapper, salla-add-product-button[product-type="donating"]', hidePrice);
    if (h1 && !$('.mdk-pp-tag')) h1.parentElement.insertBefore(el(`<span class="mdk-pp-tag">${ICON.check.replace(/16/g, '13')} مشروع خيري · جمعية مُدرك</span>`), h1);
    const relabel = () => $$('salla-add-product-button[product-type="donating"] .s-add-product-button-main .s-button-text').forEach((s) => {
      if (s.textContent.trim() !== 'تبرّع الآن — ادفع مباشرة' && !s.querySelector('.s-button-loader')) s.textContent = 'تبرّع الآن — ادفع مباشرة';
    });
    waitFor('salla-add-product-button .s-button-text', () => { relabel(); new MutationObserver(relabel).observe($('.product-form') || body, { childList: true, subtree: true, characterData: true }); });

    // المبلغ المختار حاليًا في صفحة المشروع
    const currentAmount = () => {
      const inp = $('#donating-amount'); if (inp && Number(inp.value)) return Number(inp.value);
      const r = $('input[name="donating_option"]:checked'); return r ? Number(r.value) : 0;
    };
    // زر "تبرّع الآن" → يفرّغ السلة ثم يضيف التبرع وينقل للدفع مباشرة (يمنع تراكم المبالغ)
    if (CONFIG.directCheckout) document.addEventListener('click', (e) => {
      const b = e.target.closest('salla-add-product-button[product-type="donating"] .s-add-product-button-main button');
      if (!b) return;
      e.preventDefault(); e.stopImmediatePropagation();
      const a = currentAmount(); if (!a) { toast('اختر مبلغ التبرع أو اكتبه أولًا'); const f = $('.s-product-options-donation-wrapper'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      donate(pid(), a, b);
    }, true);

    // مبلغ مختار مسبقًا (عند التحويل من نافذة التبرع)
    const amt = store('mdk_amount');
    if (amt) waitFor('input[name="donating_option"], #donating-amount', () => {
      const r = $(`input[name="donating_option"][value="${amt}"]`);
      if (r) r.click(); else { const inp = $('#donating-amount'); if (inp) { inp.value = amt; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); } }
      try { sessionStorage.removeItem('mdk_amount'); } catch (e) {}
    });

    // صندوق التحفيز: تقدّم الحملة الحقيقي + أثر المبلغ
    waitFor('.product-form', (form) => {
      if ($('.mdk-pp-box')) return;
      const id = pid(); if (id && !projById(id)) CONFIG.projects.push({ id: Number(id), name: h1 ? h1.textContent.trim() : '', img: '' });
      const box = el(`<div class="mdk-pp-box"><div class="mdk-pp-prog"></div><div class="mdk-impact" aria-live="polite">${ICON.heart.replace(/24/g, '20')}<span>اختر مبلغًا لترى أثر تبرعك</span></div></div>`);
      form.before(box);
      const upd = () => { const a = currentAmount(); $('.mdk-impact span', box).textContent = a ? impactText(a) : 'اختر مبلغًا لترى أثر تبرعك'; };
      form.addEventListener('change', upd); form.addEventListener('input', upd); form.addEventListener('click', () => setTimeout(upd, 50)); upd();
      fetchDonations().then(() => {
        const p = projById(id); $('.mdk-pp-prog', box).innerHTML = progressHTML(p);
        if (p && p.ended) {
          box.insertAdjacentHTML('afterbegin', '<div class="mdk-pp-ended">اكتملت هذه الحملة، جزاكم الله خيرًا على عطائكم. يمكنك دعم مشاريعنا القائمة الآن.</div>');
          box.insertAdjacentHTML('beforeend', `<button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate style="width:100%">تبرّع لمشروع قائم <span class="mdk-ico">${ICON.arrow}</span></button>`);
        }
      });
      form.after(el(`<div class="mdk-pp-trust"><div>${ICON.shield}جمعية مرخّصة</div><div>${ICON.lock}دفع آمن ومشفّر</div><div>${ICON.gift}تبرّع باسم من تحب</div></div>`));
      const url = location.href.split('?')[0], title = h1 ? h1.textContent.trim() : document.title;
      const msg = encodeURIComponent(`شاركني الأجر في «${title}» مع جمعية مُدرك 💚 ${url}`);
      const sh = el(`<div class="mdk-share"><span>شارك الأجر:</span>
        <a href="https://wa.me/?text=${msg}" target="_blank" rel="noopener" aria-label="مشاركة عبر واتساب">${ICON.wa.replace(/26/g, '18')}</a>
        <a href="https://twitter.com/intent/tweet?text=${msg}" target="_blank" rel="noopener" aria-label="مشاركة عبر X">${ICON.x}</a>
        <button type="button" aria-label="نسخ الرابط">${ICON.link}</button></div>`);
      $('button', sh).addEventListener('click', () => share(title, url));
      $('.mdk-pp-trust').after(sh);
    });
  }

  /* ======================= 8) SEO ======================= */
  function injectLD(obj) { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(obj); document.head.appendChild(s); }
  function orgSchema() {
    const logo = $('.site-header__brand img');
    injectLD({
      '@context': 'https://schema.org', '@type': 'NGO',
      name: 'جمعية مُدرك للتوعية بأضرار المخدرات بمنطقة جازان', alternateName: ['مدرك', 'Modrek'], url: location.origin,
      logo: logo ? logo.src : undefined, email: CONFIG.email, telephone: '+966' + CONFIG.phone.replace(/^0/, ''),
      address: { '@type': 'PostalAddress', addressLocality: 'جازان', streetAddress: 'حي المطار', addressRegion: 'منطقة جازان', addressCountry: 'SA' },
      areaServed: { '@type': 'Country', name: 'المملكة العربية السعودية' },
      description: CONFIG.about,
      sameAs: Object.values(CONFIG.social).concat([CONFIG.website]).filter(Boolean),
      member: CONFIG.board.slice(0, 2).map((m) => ({ '@type': 'OrganizationRole', roleName: m.r, member: { '@type': 'Person', name: m.n } })),
      potentialAction: { '@type': 'DonateAction', target: location.origin + '/#mdk-projects' }
    });
  }
  function fixAlts() {
    $$('img:not([alt]), img[alt=""]').forEach((img) => {
      if (img.closest('.mdk-qd')) return;
      const card = img.closest(CARD_SEL); const t = card && cardOf(card).a;
      img.alt = t ? t.textContent.trim() + ' — جمعية مُدرك' : 'جمعية مُدرك للتوعية بأضرار المخدرات بجازان';
    });
  }

  /* ======================= 9) الحركة ======================= */
  let io;
  function animate() {
    const items = $$('.mdk-reveal:not(.is-in)');
    if (reduce || !('IntersectionObserver' in window)) { items.forEach((i) => i.classList.add('is-in')); return; }
    io = io || new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    items.forEach((i, n) => { i.style.transitionDelay = (n % 4) * 0.06 + 's'; io.observe(i); });
  }

  // كتل ثيم «عطاء» التجريبية أو المكرّرة مع أقسامنا (تُخفى فقط إن كانت بمحتواها الافتراضي)
  function hideThemeDemo() {
    const demo = [
      ['.s-block--main-slider', null],                         // السلايدر: الفيديو بديله
      ['.s-block--best-offers', null],                         // مكرّر مع «مشاريعنا»
      ['.s-block--statistics', /\+15K|\+8K/],                  // أرقام تجريبية
      ['.s-block--about-charity', /نعمل على تمكين المستفيدين/], // نص تجريبي
      ['.s-block--logos', /شركاء النجاح الذين ندعم بهم مسيرتنا/],
      ['.s-block--wide-banner', /كن سببًا في سعادة غيرك/]
    ];
    demo.forEach(([sel, re]) => $$(sel).forEach((b) => { if (!re || re.test(b.textContent)) b.classList.add('mdk-hidden'); }));
  }

  /* ======================= 10) التشغيل ======================= */
  function buildHome() {
    if ($('.mdk-top-anchor')) return;
    readCards();
    const main = $('#main-content'); if (!main) return;
    const slider = $('.s-block--enhanced-slider'); if (slider) slider.classList.add('mdk-hidden');
    hideThemeDemo();
    // الترتيب: الفيديو ← القيادة الرشيدة ← التبرع السريع ← المشاريع ← عن الجمعية ← الخدمات ← حاسبة الزكاة ← الأهداف ← كلمة الرئيس ← مجلس الإدارة ← لماذا مُدرك ← الحسابات والتواصل ← الأسئلة
    const top = el('<div class="mdk-top-anchor" hidden></div>'); main.insertBefore(top, main.firstElementChild);
    const video = videoHero(top) || top;
    const leaders = leadersSection(video);
    buildHero(leaders);
    enhanceProjects(); decorateCards();
    const projects = $('.s-block--fixed-products');
    if (projects) {
      let a = aboutSection(projects);
      a = servicesSection(a); a = zakatSection(a); a = goalsSection(a); a = chairmanSection(a); boardSection(a);
    }
    rewriteFeatures(); banksSection(); paymentsStrip($('#mdk-banks')); faqAndCta(); orgSchema(); fixAlts(); animate();
  }

  function init() {
    headerCTA(); floatingWA(); footerExtra();
    fetchDonations();
    waitFor('.mobile-bottom-bar__inner', mobileBar);
    setTimeout(() => { if (!$('.mobile-bottom-bar')) ownMobileBar(); }, 2500);
    if (isHome) {
      handleTestimonials();
      waitFor('.s-product-card-entry .s-product-card-content-title a, custom-salla-product-card .product-entry__title', buildHome, 6000);
      setTimeout(() => { if (!$('.mdk-video') && !$('.mdk-hero')) buildHome(); }, 6500);
    }
    if (isProduct) enhanceProduct();
    // بطاقات تُحمَّل لاحقًا (تصنيفات / ذات صلة) + اكتشاف الحملات المنتهية بعد التحميل
    let t; new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => { if ($(CARD_SEL)) { decorateCards(); fixAlts(); animate(); } }, 150); })
      .observe(document.getElementById('main-content') || body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
