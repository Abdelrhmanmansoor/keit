/* =====================================================================
   مُدرك للتوعية بأضرار المخدرات بمنطقة جازان — طبقة التجربة المخصّصة
   الإصدار 10 · مخصّص لثيم «عطاء» على سلة
   الاستخدام: تصميم المتجر ← خيارات الثيم ← JS مخصص (الصق بدون وسم <script>)
   كل النصوص والصور والأرقام قابلة للتعديل من CONFIG بالأسفل
   ===================================================================== */
(function () {
  'use strict';
  if (window.__MDK_LOADED__) return;
  window.__MDK_LOADED__ = true;

  /* ======================= 1) الإعدادات ======================= */
  const CONFIG = {
    // نسخة احتياطية من ملف التصميم: تُحمَّل تلقائيًا إن لم يُحدَّث CSS المخصص مع هذا الملف
    cssVersion: '11.3',
    cssFallback: 'https://cdn.jsdelivr.net/gh/Abdelrhmanmansoor/keit@448b8d115ca3bd36a51bf7522fdaddfe37f35c66/modrek/mudarik.css',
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
    clearCartBeforeDonate: true,   // يحذف المشروع نفسه من السلة قبل إضافته (يمنع دمج مبلغين) ويُبقي المشاريع الأخرى
    /* رسائل تحفيزية حسب المبلغ (المبلغ الأدنى ← الرسالة) */
    impact: [
      [1, 'كل ريال يصنع فرقًا — شكرًا لأنك بدأت'],
      [50, 'تبرعك يُسهم في دعم برامج التوعية والوقاية'],
      [100, 'تبرعك يُسهم في دعم رحلة تعافٍ وعودة للمجتمع'],
      [500, 'عطاؤك الكبير يصنع أثرًا يمتد لأسرٍ كاملة']
    ],
    zakatProductId: 1478931057,
    ramadanProductId: 484102673,
    quickAmounts: [10, 50, 100, 500],
    defaultAmountIndex: 1,

    /* رمضان: التاريخ تقريبي (فلكي) — عدّلوه حسب إعلان التقويم الرسمي */
    ramadan: { enabled: true, start: '2027-02-08', days: 30, showBeforeDays: 90 },
    // الشريط المتحرك بعد الفيديو
    ticker: ['الوقاية خير من العلاج', 'جيلٌ آمن ومجتمعٌ واعٍ', 'معًا ضد المخدرات', 'كن سببًا في حماية جيل', 'يدٌ تمتد لكل متعافٍ', 'ما نقصت صدقةٌ من مال', 'رمضان شهر الخير والعطاء'],

    /* الصور والفيديو مستضافة على فرع modrek-cdn في مستودع keit (عبر jsDelivr) */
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
      sub: 'جمعية مُدرك تُعنى بالتوعية الشاملة بأضرار المخدرات وسبل الوقاية منها، وتأهيل المتعافين ودمجهم في المجتمع، بإشراف رسمي من المركز الوطني لتنمية القطاع غير الربحي ووزارة الداخلية.'
    },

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
      { t: 'تبرعك يصل لمستحقيه', d: 'كل ريال يُوجَّه للمشروع الذي اخترته، ضمن برامج الجمعية المعتمدة.', icon: 'heart' },
      { t: 'دفع فوري وآمن', d: 'Apple Pay ومدى والبطاقات البنكية، مع تأكيد فوري لتبرعك.', icon: 'lock' }
    ],
    faq: [
      ['كيف أتبرع؟', 'اضغط «تبرّع الآن»، واختر المشروع والمبلغ، وستنتقل مباشرة إلى صفحة الدفع الآمن. العملية تستغرق أقل من دقيقة.'],
      ['هل الجمعية مرخّصة؟', 'نعم. جمعية مُدرك تعمل تحت إشراف المركز الوطني لتنمية القطاع غير الربحي إداريًا وماليًا، ووزارة الداخلية إشرافًا فنيًا.'],
      ['هل يمكنني التحويل البنكي؟', 'نعم، عبر حسابات الجمعية: مصرف الراجحي SA5380000119608010213534، ومصرف البلاد SA5515000999300001700001.'],
      ['كيف أحسب زكاتي؟', 'استخدم حاسبة الزكاة في هذه الصفحة، ثم أخرج زكاتك مباشرة بضغطة واحدة.'],
      ['كيف أتطوع مع الجمعية؟', 'يسعدنا انضمامك لفريق المتطوعين؛ راسلنا عبر واتساب وسنتواصل معك.']
    ],
    // لماذا تتبرع؟
    why: {
      verse: '﴿مَثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ﴾',
      ref: 'سورة البقرة: 261',
      lead: 'المخدرات لا تهدد فردًا واحدًا، بل تمتد آثارها إلى الأسرة والمجتمع بأسره. وتبرعك اليوم هو استثمارٌ في وعي جيل، وأمن أسرة، وعودة إنسانٍ إلى حياته الطبيعية.',
      items: [
        ['تحمي الأبناء قبل الوقوع', 'تُسهم في برامج توعوية ووقائية تصل إلى المدارس والأسر، فتغلق أبواب الخطر قبل أن تُفتح.', 'shield'],
        ['تمنح المتعافي بداية جديدة', 'تدعم برامج التأهيل والتمكين التي تعيد المتعافي إلى أسرته ومجتمعه وسوق العمل.', 'rise'],
        ['تسند أسرةً في أصعب أوقاتها', 'تُوفّر الإرشاد والاستشارة للأسر التي تواجه مشكلة الإدمان، وتعينها على التعامل الصحيح.', 'home'],
        ['صدقةٌ جارية يمتد أجرها', 'كل وعيٍ يُبنى وكل حياةٍ تُنقذ يبقى أثرها وأجرها ممتدًا بإذن الله.', 'heart']
      ]
    },
    // من حسابنا في إنستغرام (روابط المنشورات والمقاطع)
    instagram: {
      account: 'https://www.instagram.com/aadhj07/',
      posts: ['https://www.instagram.com/p/DeoOyudjoCR/', 'https://www.instagram.com/reel/Df4EdHSMVS_/']
    },
    cta: { title: 'كن سببًا في حماية جيل، وصناعة مستقبل أفضل', sub: 'تبرعك مهما كان صغيرًا يصنع فارقًا كبيرًا في حياة أسرة.' }
  };

  /* ======================= 2) أدوات عامة ======================= */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const body = document.body;
  const isHome = body.classList.contains('index');
  const isProduct = body.classList.contains('product-single');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const waLink = 'https://wa.me/' + CONFIG.whatsapp;
  const pre = isHome ? '' : '/';
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const session = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } };

  function waitFor(sel, cb, timeout) {
    const found = $(sel); if (found) return cb(found);
    const obs = new MutationObserver(() => { const x = $(sel); if (x) { obs.disconnect(); cb(x); } });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => obs.disconnect(), timeout || 12000);
  }
  function imgUrl(key) {
    const I = CONFIG.images;
    if (I.urls && I.urls[key]) return I.urls[key];
    return I.base && I.files[key] ? I.base.replace(/\/?$/, '/') + I.files[key] : '';
  }
  function toast(msg) {
    const t = $('.mdk-toast') || body.appendChild(el('<div class="mdk-toast" role="status" aria-live="polite"></div>'));
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-on'), 2600);
  }
  async function copy(text, okMsg) {
    try { await navigator.clipboard.writeText(text); toast(okMsg || 'تم النسخ ✓'); } catch (e) { window.prompt('انسخ:', text); }
  }
  function share(title, url) {
    if (navigator.share) return navigator.share({ title, url }).catch(() => {});
    copy(url, 'تم نسخ الرابط ✓');
  }
  function injectLD(obj) {
    const key = obj['@type']; if ($(`script[data-mdk-ld="${key}"]`)) return;
    const s = document.createElement('script'); s.type = 'application/ld+json'; s.dataset.mdkLd = key; s.textContent = JSON.stringify(obj); document.head.appendChild(s);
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

  // عنوان القسم الموحّد: وسم صغير + عنوان في المنتصف بخطين جانبيين + وصف
  const H = (eyebrow, title, desc) => `<div class="mdk-head mdk-reveal"><span class="mdk-eyebrow">${eyebrow}</span><h2 class="mdk-h2"><span>${title}</span></h2>${desc ? `<p class="mdk-lead">${desc}</p>` : ''}</div>`;
  const logoImg = (k, alt) => (CONFIG.logos[k] ? `<img src="${CONFIG.logos[k]}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : '');
  const section = (id, inner) => el(`<section id="${id}" class="mdk-section"><div class="container">${inner}</div></section>`);

  /* ======================= 3) المشاريع والتبرع ======================= */
  const ended = new Set();
  const projById = (id) => CONFIG.projects.find((p) => String(p.id) === String(id));

  // بطاقات منتجات ثيم عطاء
  const CARD = 'custom-salla-product-card';
  const cardInfo = (c) => ({
    el: c,
    id: (c.id || '').replace(/^product-/, ''),
    title: $('.product-entry__title', c),
    imgBox: $('.product-entry__image', c),
    content: $('.content-wrap', c),
    donation: !!$('[product-type="donating"]', c)
  });
  const cards = () => $$(CARD).map(cardInfo).filter((k) => k.id && k.title);
  const projUrl = (id) => {
    const c = cards().find((k) => k.id === String(id)); if (c) return c.title.href;
    const p = projById(id); return (p && p.url) || location.origin;
  };

  // بيانات الحملات من سلة (المستهدف / المُجمَّع / انتهاء الحملة)
  let donationsReady = null;
  function fetchDonations() {
    if (donationsReady) return donationsReady;
    if (!window.salla || !salla.api || !salla.api.product) return (donationsReady = Promise.resolve());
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
    if (d.target_end_date && !p.ended) {
      const days = Math.ceil((new Date(d.target_end_date + 'T23:59:59+03:00') - new Date()) / 864e5);
      if (days > 0) left = ` · باقي ${days} يوم`;
    }
    return `<div class="mdk-progress${p.ended ? ' is-ended' : ''}">
      <div class="mdk-progress__bar"><i style="width:${pct}%"></i></div>
      <div class="mdk-progress__meta"><span>جُمع <b>${fmt(got)} ر.س</b> من ${fmt(target)}</span><span>${p.ended ? 'اكتملت الحملة' : pct + '%' + left}</span></div></div>`;
  }
  function renderProgress() {
    cards().filter((k) => k.donation).forEach(({ el: c, id }) => {
      const cta = $('.mdk-card-cta', c); const p = projById(id);
      if (!p || !cta || $('.mdk-progress', c)) return;
      const h = progressHTML(p); if (h) cta.before(el(h));
    });
    $$('[data-qd]').forEach((qd) => qd._refresh && qd._refresh());
  }
  function impactText(a) { let t = ''; CONFIG.impact.forEach((x) => { if (a >= x[0]) t = x[1]; }); return t; }

  // السلة: نقرأها بمعرّفها الحالي (details() بدون معرّف قد ترفض رغم وجود سلة)
  async function cartItems() {
    const api = salla.api.cart;
    const cid = await api.getCurrentCartId();
    if (!cid) return [];
    const d = await api.details(cid);
    return (d && d.data && d.data.cart && d.data.cart.items) || [];
  }
  // حذف المشروع نفسه فقط من السلة (يمنع دمج مبلغين لنفس المشروع، ويُبقي تبرعات المشاريع الأخرى)
  async function removeProject(id) {
    try {
      const items = (await cartItems()).filter((it) => String(it.product_id) === String(id));
      await Promise.all(items.map((it) => salla.api.cart.deleteItem(it.id)));
    } catch (e) { /* لا توجد سلة بعد */ }
  }
  // التأكد أن المشروع في السلة بالمبلغ المختار تمامًا قبل الانتقال للدفع
  async function projectIsExactly(id, amount) {
    try {
      const items = (await cartItems()).filter((it) => String(it.product_id) === String(id));
      return items.length === 1 && Math.abs(Number(items[0].total) - amount) < 0.01;
    } catch (e) { return true; } // تعذّر التحقق: لا نوقف المتبرع
  }
  function cartError(e) {
    const r = e && e.response && e.response.data; const ce = r && r.error && r.error.cart_error;
    if (ce && ce.code === 'unavailable') return 'unavailable';
    return (r && r.error && r.error.message) || '';
  }

  let busy = false;
  async function donate(id, amount, btn) {
    amount = Math.round(Number(amount) * 100) / 100;
    if (!id) return toast('اختر المشروع أولًا');
    if (!amount || amount < 1) return toast('أدخل مبلغ التبرع (ريال واحد على الأقل)');
    if (ended.has(String(id))) { toast('هذه الحملة اكتملت — اختر مشروعًا آخر'); return openDrawer(); }
    if (!window.salla || !salla.api || !salla.api.cart) { session('mdk_amount', String(amount)); location.href = projUrl(id); return; }
    if (busy) return;
    busy = true;
    const label = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.classList.add('is-loading'); btn.innerHTML = '<span class="mdk-spin" aria-hidden="true"></span> جارٍ تحويلك لصفحة الدفع…'; }
    try {
      const add = () => salla.api.cart.addItem({ id: Number(id), quantity: 1, donating_amount: amount, skip_page_options: true });
      if (CONFIG.clearCartBeforeDonate) await removeProject(id);
      await add();
      // تحقق: المشروع بالمبلغ المختار تمامًا (وإلا نعيد المحاولة مرة)
      if (CONFIG.clearCartBeforeDonate && !(await projectIsExactly(id, amount))) {
        await removeProject(id); await add();
        if (!(await projectIsExactly(id, amount))) throw new Error('cart-mismatch');
      }
      if (CONFIG.directCheckout) await salla.api.cart.submit(); else location.href = '/cart';
      // إن لم يحدث انتقال للدفع خلال ثوانٍ (بطء شبكة مثلًا) نعيد الزر لحالته حتى لا يبقى معلّقًا
      setTimeout(() => { busy = false; if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); btn.innerHTML = label; } }, 8000);
    } catch (e) {
      busy = false;
      if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); btn.innerHTML = label; }
      const err = cartError(e);
      if (err === 'unavailable') { ended.add(String(id)); markEnded(); return toast('هذه الحملة اكتملت — اختر مشروعًا آخر'); }
      toast(err || 'تعذّر التبرع السريع، سننقلك لصفحة المشروع');
      session('mdk_amount', String(amount));
      setTimeout(() => { location.href = projUrl(id); }, 1500);
    }
  }
  // عند الرجوع للصفحة من الدفع (زر الرجوع) نعيد الأزرار لحالتها
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    busy = false;
    $$('.is-loading').forEach((b) => { b.disabled = false; b.classList.remove('is-loading'); });
    $$('[data-qd]').forEach((qd) => qd._refresh && qd._refresh());
  });

  // نموذج التبرع (قسم التبرع السريع + النافذة)
  function qdHTML() {
    const list = CONFIG.projects.filter((p) => p.active !== false);
    const sel = (list.find((p) => !ended.has(String(p.id))) || list[0] || {}).id;
    return `<div class="mdk-qd" data-qd>
      <span class="mdk-qd__label">اختر المشروع</span>
      <div class="mdk-qd__projects" role="radiogroup">${list.map((p) => `<button type="button" class="mdk-qd__project" role="radio" data-id="${p.id}" aria-checked="${String(p.id) === String(sel)}"><img src="${p.img}" alt="" loading="lazy" decoding="async"><span>${esc(p.name)}</span></button>`).join('')}</div>
      <div class="mdk-qd__prog"></div>
      <span class="mdk-qd__label">مبلغ التبرع</span>
      <div class="mdk-qd__amounts">${CONFIG.quickAmounts.map((v, i) => `<button type="button" class="mdk-qd__amount" data-v="${v}" aria-pressed="${i === CONFIG.defaultAmountIndex}">${v} <small>ر.س</small></button>`).join('')}</div>
      <label class="mdk-qd__custom"><input type="number" inputmode="decimal" min="1" step="1" placeholder="أو اكتب مبلغًا آخر" aria-label="مبلغ آخر"><span>ر.س</span></label>
      <button type="button" class="mdk-btn mdk-btn--green mdk-qd__go"></button>
      <p class="mdk-qd__secure">${ICON.lockSm} دفع آمن ومشفّر · Apple Pay ومدى والبطاقات</p>
    </div>`;
  }
  function bindQd(root) {
    const go = $('.mdk-qd__go', root), custom = $('.mdk-qd__custom input', root), prog = $('.mdk-qd__prog', root);
    const state = () => {
      const p = $('.mdk-qd__project[aria-checked="true"]', root), a = $('.mdk-qd__amount[aria-pressed="true"]', root);
      return { id: p && p.dataset.id, amount: custom.value ? Number(custom.value) : (a ? Number(a.dataset.v) : 0) };
    };
    const refresh = () => {
      const s = state();
      // نغيّر النص فقط عند اختلافه (يمنع حلقة تحديث مع مراقب الصفحة)
      const label = `ادفع الآن${s.amount ? ' · ' + fmt(s.amount) + ' ر.س' : ''}`;
      if (!go.classList.contains('is-loading') && go.textContent !== label) go.textContent = label;
      const ph = s.id ? progressHTML(projById(s.id)) : '';
      if (prog._h !== ph) { prog._h = ph; prog.innerHTML = ph; }
    };
    const pickAmount = (btn) => $$('.mdk-qd__amount', root).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    root._refresh = refresh;
    root._select = (id, amount) => {
      if (id && !ended.has(String(id))) $$('.mdk-qd__project', root).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.id === String(id))));
      if (amount) {
        const m = $(`.mdk-qd__amount[data-v="${amount}"]`, root);
        if (m) { custom.value = ''; pickAmount(m); } else { custom.value = amount; pickAmount(null); }
      }
      refresh();
    };
    root.addEventListener('click', (e) => {
      const p = e.target.closest('.mdk-qd__project');
      if (p && !p.disabled) { $$('.mdk-qd__project', root).forEach((b) => b.setAttribute('aria-checked', String(b === p))); return refresh(); }
      const a = e.target.closest('.mdk-qd__amount');
      if (a) { custom.value = ''; pickAmount(a); return refresh(); }
      if (e.target.closest('.mdk-qd__go')) { const s = state(); donate(s.id, s.amount, go); }
    });
    custom.addEventListener('input', () => { pickAmount(null); refresh(); });
    custom.addEventListener('keydown', (e) => { if (e.key === 'Enter') go.click(); });
    refresh(); markEnded();
  }
  function markEnded() {
    ended.forEach((id) => {
      $$(`.mdk-qd__project[data-id="${id}"]`).forEach((b) => {
        b.disabled = true; b.title = 'اكتملت الحملة';
        if (b.getAttribute('aria-checked') === 'true') {
          b.setAttribute('aria-checked', 'false');
          const next = b.parentElement.querySelector('.mdk-qd__project:not([disabled])'); if (next) next.setAttribute('aria-checked', 'true');
        }
      });
      $$(`${CARD}[id="product-${id}"]`).forEach((c) => {
        const cta = $('.mdk-card-cta', c); if (!cta || c.dataset.mdkEnded) return;
        c.dataset.mdkEnded = 1;
        const badge = $('.mdk-card-badge', c); if (badge) { badge.textContent = 'اكتملت الحملة'; badge.classList.add('is-ended'); }
        cta.disabled = true; cta.textContent = 'اكتملت الحملة · شكرًا للمتبرعين';
      });
    });
    $$('[data-qd]').forEach((qd) => qd._refresh && qd._refresh());
  }

  // نافذة «تبرّع الآن»
  let drawer = null, lastFocus = null;
  function buildDrawer() {
    if (drawer) return drawer;
    drawer = el(`<div class="mdk-drawer" role="dialog" aria-modal="true" aria-label="تبرّع الآن" hidden>
      <div class="mdk-drawer__overlay" data-close></div>
      <div class="mdk-drawer__panel">
        <div class="mdk-drawer__head"><b>تبرّع الآن</b><button type="button" class="mdk-drawer__close" data-close aria-label="إغلاق">✕</button></div>
        <div class="mdk-drawer__body">${qdHTML()}
          <div class="mdk-drawer__banks"><b>أو بالتحويل البنكي (اضغط للنسخ)</b>${CONFIG.banks.map((b) => `<button type="button" data-copy="${b.iban}"><span>${b.name}</span><bdi dir="ltr">${b.iban}</bdi>${ICON.copy}</button>`).join('')}</div>
        </div>
      </div>
    </div>`);
    body.appendChild(drawer);
    bindQd($('[data-qd]', drawer));
    drawer.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeDrawer(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer(); });
    return drawer;
  }
  // قفل تمرير الصفحة خلف النافذة (يعمل على iOS أيضًا)
  let lockY = 0;
  function lockScroll(on) {
    const h = document.documentElement;
    if (on) { lockY = window.scrollY; body.style.top = `-${lockY}px`; h.classList.add('mdk-lock'); }
    else { h.classList.remove('mdk-lock'); body.style.top = ''; window.scrollTo(0, lockY); }
  }
  function openDrawer(id, amount) {
    const d = buildDrawer();
    $('[data-qd]', d)._select(id, amount);
    lastFocus = document.activeElement;
    d.hidden = false; lockScroll(true);
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-open')));
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open'); lockScroll(false);
    setTimeout(() => { if (!drawer.classList.contains('is-open')) drawer.hidden = true; }, 350);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  window.mdkDonate = openDrawer; // لأي زر: onclick="mdkDonate(484102673, 50)"

  // نقرات عامة: فتح النافذة، نسخ الآيبان
  document.addEventListener('click', (e) => {
    const d = e.target.closest('[data-mdk-donate]');
    if (d) { e.preventDefault(); openDrawer(d.dataset.mdkDonate || null, d.dataset.amount || null); return; }
    const c = e.target.closest('[data-copy]');
    if (c) copy(c.dataset.copy, 'تم نسخ رقم الآيبان ✓');
  });
  // صورة تعذّر تحميلها ← حرف أول بدل أيقونة مكسورة
  document.addEventListener('error', (e) => {
    const img = e.target; if (!img || img.tagName !== 'IMG' || !img.hasAttribute('data-mdk-img')) return;
    const fb = img.getAttribute('data-mdk-img');
    if (fb) img.parentElement.insertAdjacentHTML('beforeend', `<span class="mdk-member__initial">${fb}</span>`);
    img.remove();
  }, true);

  /* ======================= 4) الهيدر وشريط الجوال وواتساب ======================= */
  const NAV = [['مشاريعنا', '#mdk-projects'], ['عن الجمعية', '#mdk-about'], ['خدماتنا', '#mdk-services'], ['حاسبة الزكاة', '#mdk-zakat'], ['مجلس الإدارة', '#mdk-board'], ['تواصل معنا', '#mdk-banks']];
  function header() {
    const head = $('header.store-header'); if (!head) return;
    // روابط الأقسام داخل قائمة الثيم (تظهر في الكمبيوتر وفي قائمة الجوال الجانبية)
    const ul = $('ul.main-menu', head);
    if (ul && !$('.mdk-menu-item', ul)) {
      const tpl = $('li.root-level', ul), tplA = tpl && $('a', tpl);
      NAV.forEach(([t, h]) => {
        const li = document.createElement('li'); li.className = (tpl ? tpl.className : 'root-level') + ' mdk-menu-item';
        const a = document.createElement('a'); a.href = pre + h; a.textContent = t; if (tplA) a.className = tplA.className;
        li.appendChild(a); ul.appendChild(li);
      });
    }
    // زر «تبرّع الآن» في الهيدر
    const side = $('.main-nav .left-side', head);
    if (side && !$('.mdk-header-cta', side)) side.appendChild(el(`<button type="button" class="mdk-header-cta" data-mdk-donate>تبرّع الآن</button>`));
    // تبديل الهيدر: شفاف أعلى الصفحة ← أبيض بعد النزول
    if (!window.__mdkScroll) {
      window.__mdkScroll = true;
      const onScroll = () => body.classList.toggle('mdk-scrolled', window.scrollY > 40);
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
  }
  function mobileBar() {
    if ($('.mdk-mbar')) return;
    const ic = (d) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const items = [
      ['الرئيسية', '/', ic('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>')],
      ['مشاريعنا', pre + '#mdk-projects', ic('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>')],
      null,
      ['الزكاة', pre + '#mdk-zakat', ic('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M8 18h8"/>')],
      ['تواصل', pre + '#mdk-banks', ic('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>')]
    ];
    body.appendChild(el(`<nav class="mdk-mbar" aria-label="التنقل السريع">${items.map((i) => (i
      ? `<a href="${i[1]}"${i[1] === '/' && isHome ? ' class="is-active"' : ''}>${i[2]}<span>${i[0]}</span></a>`
      : `<button type="button" class="mdk-mbar__donate" data-mdk-donate>${ICON.heart}<span>تبرّع</span></button>`)).join('')}</nav>`));
    body.classList.add('mdk-has-mbar');
  }
  function whatsapp() {
    if ($('.mdk-wa')) return;
    body.appendChild(el(`<a class="mdk-wa" href="${waLink}" target="_blank" rel="noopener" aria-label="تواصل معنا عبر واتساب">${ICON.wa}</a>`));
  }

  /* ======================= 5) الصفحة الرئيسية ======================= */
  // كتل الثيم التجريبية أو المكرّرة مع أقسامنا (تُخفى فقط إن بقيت بمحتواها الافتراضي)
  function hideThemeDemo() {
    [
      ['.s-block--main-slider', null],                          // السلايدر: الفيديو بديله
      ['.s-block--best-offers', null],                          // مكرّر مع «مشاريعنا»
      ['.s-block--statistics', /\+15K|\+8K/],                   // أرقام تجريبية
      ['.s-block--about-charity', /نعمل على تمكين المستفيدين/],  // نص تجريبي
      ['.s-block--logos', /شركاء النجاح الذين ندعم بهم مسيرتنا/],
      ['.s-block--wide-banner', /كن سببًا في سعادة غيرك/]
    ].forEach(([sel, re]) => $$(sel).forEach((b) => { if (!re || re.test(b.textContent)) b.classList.add('mdk-hidden'); }));
  }
  function readCards() {
    cards().forEach(({ el: c, id, imgBox }) => {
      const img = imgBox && $('img', imgBox), p = projById(id);
      const src = img && (img.currentSrc || img.src || '');
      if (p && /^https?:/.test(src) && !/placeholder/.test(src)) p.img = src;
      if (/انتهت|اكتمل/.test(c.textContent)) ended.add(String(id));
    });
  }

  // الفيديو أعلى الصفحة (الهيدر يطفو فوقه)
  function videoHero(after) {
    const V = CONFIG.video; if (!V.enabled || !V.desktop || $('.mdk-video')) return after;
    const mq = window.matchMedia('(max-width: 767px), (max-width: 1023px) and (orientation: portrait)');
    const pick = () => (mq.matches && V.mobile ? [V.mobile, V.posterMobile] : [V.desktop, V.posterDesktop]);
    const [src, poster] = pick();
    const sec = el(`<section class="mdk-video" aria-label="مدّ يدك وكن النور لغيرك" style="background-image:url('${poster}')">
      <video class="mdk-video__media" muted playsinline webkit-playsinline loop autoplay preload="auto" poster="${poster}" aria-hidden="true"><source src="${src}" type="video/mp4"></video>
      <div class="mdk-video__shade"></div>
      <div class="container mdk-video__content">
        <span class="mdk-video__badge">${V.badge}</span>
        <h1 class="mdk-video__title">${V.title}</h1>
        <p class="mdk-video__sub">${V.sub}</p>
        <div class="mdk-video__ctas"><button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate>تبرّع الآن</button><a href="#mdk-about" class="mdk-btn mdk-btn--glass">تعرّف علينا</a></div>
      </div>
    </section>`);
    after.after(sec);
    body.classList.add('mdk-has-video');
    const v = $('video', sec);
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    const play = () => { if (reduce) return; const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    play();
    // بعض المتصفحات تمنع التشغيل التلقائي: نشغّله عند أول لمسة/تمرير
    const kick = () => { if (v.paused) play(); };
    ['touchstart', 'scroll', 'click'].forEach((ev) => window.addEventListener(ev, kick, { passive: true, once: true }));
    // توفير البيانات: يتوقف خارج الشاشة ويعود عند الرجوع
    if ('IntersectionObserver' in window) new IntersectionObserver((en) => { if (en[0].isIntersecting) play(); else v.pause(); }, { threshold: 0.1 }).observe(sec);
    // تبديل الفيديو عند تغيير اتجاه الشاشة
    if (mq.addEventListener) mq.addEventListener('change', () => { const [s2, p2] = pick(); v.poster = p2; $('source', v).src = s2; v.load(); play(); });
    // ارتفاع الهيدر ليبدأ النص تحته
    const fit = () => { const h = $('header.store-header'); if (h) sec.style.setProperty('--mdk-hh', h.offsetHeight + 'px'); };
    fit(); window.addEventListener('resize', fit); setTimeout(fit, 800);
    return sec;
  }

  function leadersSection(after) {
    const cardsHTML = CONFIG.leaders.map((l) => {
      const src = imgUrl(l.k);
      return `<article class="mdk-leader">
        <div class="mdk-leader__media">${src ? `<img class="mdk-leader__photo" src="${src}" alt="${esc(l.title + ' ' + l.name)}" decoding="async" data-mdk-img="">` : ''}</div>
        <span class="mdk-leader__title">${l.title}</span><strong class="mdk-leader__name">${l.name}</strong>${l.role ? `<span class="mdk-leader__role">${l.role}</span>` : ''}
      </article>`;
    }).join('');
    const sec = section('mdk-leaders', `${H('بدعم وتوجيه', 'القيادة <em>الرشيدة</em>', 'تفخر جمعية مُدرك بدعم القيادة الرشيدة وأمير منطقة جازان ونائبه، مما مكّنها من تنفيذ مشاريعها وخدمة المجتمع.')}
      <div class="mdk-leaders mdk-reveal">${cardsHTML}</div>`);
    after.after(sec); return sec;
  }

  function whySection(after) {
    const W = CONFIG.why;
    const sec = section('mdk-why', `${H('لماذا تتبرع؟', 'عطاؤك اليوم <em>يحمي جيلًا كاملًا</em>', 'أثر تبرعك لا يتوقف عند لحظة الدفع، بل يمتد إلى حياة إنسان وأسرة ومجتمع.')}
      <div class="mdk-why">
        <div class="mdk-why__lead mdk-reveal">
          <p class="mdk-why__verse">${W.verse}<small>${W.ref}</small></p>
          <p class="mdk-why__text">${W.lead}</p>
          <button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate>ساهم الآن في صناعة الأثر</button>
        </div>
        <div class="mdk-why__list">${W.items.map((x, i) => `<div class="mdk-why__item mdk-reveal"><span class="mdk-why__num">${String(i + 1).padStart(2, '0')}</span><span class="mdk-why__icon">${ICON[x[2]]}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div></div>`).join('')}</div>
      </div>`);
    after.after(sec); return sec;
  }

  function instagramSection(after) {
    const G = CONFIG.instagram; if (!G || !G.posts || !G.posts.length) return after;
    const embed = (u) => u.replace(/\?.*$/, '').replace(/\/?$/, '/') + 'embed/captioned/';
    const sec = section('mdk-insta', `${H('من أنشطة الجمعية', 'أثرنا <em>في الميدان</em>', 'لقطات من برامج الجمعية ومبادراتها التوعوية في منطقة جازان.')}
      <div class="mdk-insta">${G.posts.map((u) => `<div class="mdk-insta__item mdk-reveal${/\/reel\//.test(u) ? ' is-reel' : ''}"><iframe src="${embed(u)}" loading="lazy" title="منشور جمعية مُدرك على إنستغرام" allowtransparency="true" scrolling="no" frameborder="0"></iframe></div>`).join('')}</div>
      <p class="mdk-insta__more"><a class="mdk-btn mdk-btn--outline" href="${G.account}" target="_blank" rel="noopener">${ICON.instagram} تابعنا على إنستغرام</a></p>`);
    after.after(sec); return sec;
  }

  function quickDonate(after) {
    const sec = section('mdk-donate', `${H('تبرّع سريع', 'تبرّعك يصل <em>بأمان وسهولة</em>', 'اختر المشروع والمبلغ وادفع مباشرة خلال أقل من دقيقة.')}
      <div class="mdk-hero mdk-reveal">
        <div class="mdk-hero__info">
          <p>${CONFIG.hero.sub}</p>
          <ul>${['جمعية مرخّصة بإشراف رسمي', 'Apple Pay ومدى والبطاقات', 'تأكيد فوري لتبرعك', 'تحويل بنكي متاح'].map((t) => `<li>${ICON.check}${t}</li>`).join('')}</ul>
        </div>
        ${qdHTML()}
      </div>`);
    after.after(sec);
    bindQd($('[data-qd]', sec));
    return sec;
  }

  function projectsSection() {
    const block = $('.s-block--fixed-products'); if (!block) return null;
    block.id = 'mdk-projects';
    if (!$('.mdk-head', block)) {
      $$('.s-block__title', block).forEach((t) => t.classList.add('mdk-hidden'));
      const list = $('salla-products-list', block) || block.firstElementChild;
      list.before(el(H('مشاريعنا الخيرية', 'اختر المشروع الذي <em>يلامس قلبك</em>', 'كل مشروع بابٌ من أبواب الخير، وتبرعك يصل مباشرة لمستحقيه عبر الجمعية.')));
    }
    return block;
  }
  function decorateCards() {
    cards().filter((k) => k.donation).forEach(({ el: c, id, imgBox, content }) => {
      if (/انتهت|اكتمل/.test(c.textContent)) ended.add(String(id));
      if (c.dataset.mdkCard || !content) return;
      c.dataset.mdkCard = 1; c.classList.add('mdk-card');
      if (imgBox) imgBox.appendChild(el('<span class="mdk-card-badge">مشروع خيري</span>'));
      content.appendChild(el(`<button type="button" class="mdk-card-cta" data-mdk-donate="${id}">تبرّع الآن <i>${ICON.arrow}</i></button>`));
    });
    markEnded(); renderProgress();
  }

  function aboutSection(after) {
    const sec = section('mdk-about', `${H('من نحن', 'نبذة عن <em>الجمعية</em>', 'جمعية مُدرك للتوعية بأضرار المخدرات بمنطقة جازان — جمعية أهلية مرخّصة تعمل بإشراف رسمي.')}
      <div class="mdk-about">
        <div class="mdk-reveal">
          <p class="mdk-about__text">${CONFIG.about}</p>
          <div class="mdk-supervision">${CONFIG.supervision.map((s) => `<div><span class="mdk-supervision__logo">${logoImg(s[2], s[0]) || ICON.shield}</span><span><b>${s[0]}</b>${s[1]}</span></div>`).join('')}</div>
        </div>
        <div class="mdk-vmv mdk-reveal">
          <div class="mdk-vmv__item"><span class="mdk-vmv__icon">${ICON.eye}</span><div><h3>الرؤية</h3><p>${CONFIG.vision}</p></div></div>
          <div class="mdk-vmv__item"><span class="mdk-vmv__icon">${ICON.flag}</span><div><h3>الرسالة</h3><p>${CONFIG.mission}</p></div></div>
          <div class="mdk-vmv__item"><span class="mdk-vmv__icon">${ICON.gem}</span><div><h3>القيم</h3><div class="mdk-values">${CONFIG.values.map((v) => `<span>${v}</span>`).join('')}</div></div></div>
          <div class="mdk-vmv__item"><span class="mdk-vmv__icon">${ICON.globe}</span><div><h3>نطاق الخدمات</h3><p>${CONFIG.scope}</p></div></div>
        </div>
      </div>`);
    after.after(sec); return sec;
  }

  function servicesSection(after) {
    const nums = ['أولًا', 'ثانيًا', 'ثالثًا', 'رابعًا', 'خامسًا', 'سادسًا', 'سابعًا', 'ثامنًا'];
    const sec = section('mdk-services', `${H('ماذا نقدّم؟', 'خدمات <em>الجمعية</em>', 'ثماني خدمات متكاملة من الوقاية إلى التعافي والتمكين، يدعمها عطاؤكم.')}
      <div class="mdk-services">${CONFIG.services.map((s, i) => `<article class="mdk-service mdk-reveal">
        <div class="mdk-service__top"><span class="mdk-service__icon">${ICON[s[2]] || ICON.star}</span><span class="mdk-service__num">${nums[i] || ''}</span></div>
        <h3>${s[0]}</h3><p>${s[1]}</p><button type="button" class="mdk-service__more" hidden>اقرأ المزيد</button></article>`).join('')}</div>`);
    sec.addEventListener('click', (e) => {
      const b = e.target.closest('.mdk-service__more'); if (!b) return;
      const card = b.closest('.mdk-service'); card.classList.toggle('is-open');
      b.textContent = card.classList.contains('is-open') ? 'إخفاء' : 'اقرأ المزيد';
    });
    after.after(sec);
    requestAnimationFrame(() => $$('.mdk-service', sec).forEach((c) => { const p = $('p', c); if (p.scrollHeight > p.clientHeight + 2) $('.mdk-service__more', c).hidden = false; }));
    return sec;
  }

  function zakatSection(after) {
    if (!CONFIG.zakatProductId) return after;
    const f = (id, label) => `<div class="mdk-field"><label for="${id}">${label}</label><input id="${id}" type="number" inputmode="decimal" min="0" placeholder="0"></div>`;
    const sec = section('mdk-zakat', `${H('حاسبة الزكاة', 'احسب زكاتك <em>وأخرجها مباشرة</em>', 'أدخل أموالك الزكوية لنحسب مقدار الزكاة (2.5%) وتخرجها عبر مشروع الزكاة بضغطة واحدة.')}
      <div class="mdk-zakat">
        <div class="mdk-zakat__intro mdk-reveal">
          <h3>كيف تعمل الحاسبة؟</h3>
          <p>اجمع أموالك الزكوية التي حال عليها الحول، واخصم الديون الحالّة عليك، وستظهر لك الزكاة الواجبة فورًا.</p>
          <p class="mdk-zakat__verse">﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾</p>
        </div>
        <form class="mdk-zakat__form mdk-reveal" novalidate>
          <div class="mdk-zakat__row">${f('mdk-z-cash', 'النقد والأرصدة البنكية (ر.س)')}${f('mdk-z-gold', 'قيمة الذهب والفضة (ر.س)')}</div>
          <div class="mdk-zakat__row">${f('mdk-z-trade', 'عروض التجارة والاستثمارات (ر.س)')}${f('mdk-z-debts', 'ديون لك مرجوّة السداد (ر.س)')}</div>
          ${f('mdk-z-owed', 'ديون حالّة عليك (تُخصم) (ر.س)')}
          <div class="mdk-zakat__result"><div><small>مقدار الزكاة الواجبة</small><b><span data-z>0</span> ر.س</b></div><button type="button" class="mdk-btn mdk-btn--green mdk-zakat__pay">أخرج زكاتك الآن</button></div>
          <p class="mdk-zakat__note">تجب الزكاة إذا بلغ المال النصاب وحال عليه الحول. الحاسبة تقديرية للمساعدة، وللاستفسارات الشرعية يُرجى الرجوع لأهل العلم.</p>
        </form>
      </div>`);
    const calc = () => {
      const v = (id) => Number($('#' + id, sec).value) || 0;
      const net = v('mdk-z-cash') + v('mdk-z-gold') + v('mdk-z-trade') + v('mdk-z-debts') - v('mdk-z-owed');
      const z = Math.max(0, net) * 0.025; $('[data-z]', sec).textContent = fmt(Math.round(z * 100) / 100); return z;
    };
    sec.addEventListener('input', calc);
    $('.mdk-zakat__pay', sec).addEventListener('click', (e) => {
      const z = Math.ceil(calc()); if (!z) return toast('أدخل أموالك أولًا لحساب الزكاة');
      donate(CONFIG.zakatProductId, z, e.currentTarget);
    });
    after.after(sec); return sec;
  }

  function goalsSection(after) {
    const sec = section('mdk-goals', `${H('إلى أين نمضي؟', 'أهداف <em>الجمعية</em>', 'أهداف واضحة تقود برامجنا نحو مجتمعٍ واعٍ وجيلٍ آمن من آفة المخدرات.')}
      <ol class="mdk-goals mdk-reveal">${CONFIG.goals.map((g) => `<li>${g}</li>`).join('')}</ol>`);
    after.after(sec); return sec;
  }

  function chairmanSection(after) {
    const C = CONFIG.chairman, src = imgUrl('chairman');
    const sec = section('mdk-word', `${H('كلمة رئيس المجلس', 'كلمة <em>رئيس مجلس الإدارة</em>', 'رسالة من رئيس مجلس إدارة الجمعية إلى المجتمع والداعمين.')}
      <div class="mdk-word mdk-reveal">
        <div class="mdk-word__side"><div class="mdk-word__photo">${src ? `<img src="${src}" alt="${esc(C.name)}" decoding="async" data-mdk-img="">` : ''}</div><div class="mdk-word__sign"><b>${C.name}</b><span>${C.role}</span></div></div>
        <div class="mdk-word__body">${C.intro.map((p) => `<p>${p}</p>`).join('')}<div class="mdk-word__more">${C.more.map((p) => `<p>${p}</p>`).join('')}</div>
          <button type="button" class="mdk-word__toggle">اقرأ الكلمة كاملة</button></div>
      </div>`);
    $('.mdk-word__toggle', sec).addEventListener('click', (e) => {
      const w = $('.mdk-word', sec); w.classList.toggle('is-open');
      e.currentTarget.textContent = w.classList.contains('is-open') ? 'إخفاء' : 'اقرأ الكلمة كاملة';
    });
    after.after(sec); return sec;
  }

  function boardSection(after) {
    const people = CONFIG.board.concat(CONFIG.staff);
    const card = (m, hidden) => {
      const src = imgUrl(m.k), first = m.n.trim()[0];
      return `<article class="mdk-member"${hidden ? ' aria-hidden="true"' : ''}><div class="mdk-member__photo">${src ? `<img src="${src}" alt="${hidden ? '' : esc(m.t + ' ' + m.n)}" loading="lazy" decoding="async" data-mdk-img="${first}">` : `<span class="mdk-member__initial">${first}</span>`}</div>
        <span class="mdk-member__name"><small>${m.t}</small>${m.n}</span><span class="mdk-member__role">${m.r}</span></article>`;
    };
    const sec = section('mdk-board', `${H('الحوكمة والشفافية', 'مجلس الإدارة <em>والقيادات</em>', 'نخبة من المختصين والتربويين وأهل الخبرة يقودون مسيرة الجمعية.')}
      <div class="mdk-loop mdk-reveal"><div class="mdk-loop__track" style="--mdk-dur:${people.length * 4}s">${people.map((m) => card(m)).join('')}${people.map((m) => card(m, true)).join('')}</div></div>`);
    after.after(sec); return sec;
  }

  function featuresSection(after) {
    const sec = section('mdk-features', `${H('لماذا مُدرك؟', 'عطاؤك في <em>أيدٍ أمينة</em>', 'ثقة وشفافية وسهولة في كل خطوة من خطوات تبرعك.')}
      <div class="mdk-features">${CONFIG.features.map((f) => `<div class="mdk-feature mdk-reveal"><span class="mdk-feature__icon">${ICON[f.icon]}</span><h3>${f.t}</h3><p>${f.d}</p></div>`).join('')}</div>`);
    after.after(sec); return sec;
  }

  function socialHTML() {
    const S = CONFIG.social, names = { x: 'X', instagram: 'إنستغرام', tiktok: 'تيك توك', youtube: 'يوتيوب', snapchat: 'سناب شات' };
    return Object.keys(S).filter((k) => S[k]).map((k) => `<a href="${S[k]}" target="_blank" rel="noopener" aria-label="${names[k]}">${ICON[k]}</a>`).join('');
  }
  function banksSection(after) {
    const sec = section('mdk-banks', `${H('التحويل البنكي', 'حسابات <em>الجمعية البنكية</em>', 'يمكنك التبرع بالتحويل المباشر لحسابات الجمعية الرسمية.')}
      <div class="mdk-banks mdk-reveal">${CONFIG.banks.map((b) => `<div class="mdk-bank">
        <div class="mdk-bank__top"><div class="mdk-bank__name">${b.name}<small>باسم: جمعية مُدرك للتوعية بأضرار المخدرات</small></div><span class="mdk-bank__logo">${logoImg(b.logo, b.name)}</span></div>
        <div class="mdk-bank__iban" dir="ltr">${b.iban.replace(/(.{4})/g, '$1 ').trim()}</div>
        <button type="button" class="mdk-bank__copy" data-copy="${b.iban}">${ICON.copy} نسخ الآيبان</button></div>`).join('')}</div>
      <div class="mdk-contact mdk-reveal">
        <a href="tel:${CONFIG.phone}">${ICON.phone}<span><small>الهاتف</small><bdi dir="ltr">${CONFIG.phone}</bdi></span></a>
        <a href="mailto:${CONFIG.email}">${ICON.mail}<span><small>البريد الإلكتروني</small>${CONFIG.email}</span></a>
        <a href="${CONFIG.website}" target="_blank" rel="noopener">${ICON.globe}<span><small>الموقع الرسمي</small>store.aadhj.org.sa</span></a>
        <div>${ICON.pin}<span><small>مقر الجمعية</small>${CONFIG.hq}</span></div>
      </div>
      <div class="mdk-social mdk-reveal"><b>تابعنا <bdi dir="ltr">@Aadhj07</bdi></b>${socialHTML()}</div>`);
    after.after(sec); return sec;
  }

  function paymentsSection(after) {
    let list = CONFIG.payments;
    try {
      const on = ((salla.config.get('store') || {}).settings || {}).payments;
      if (Array.isArray(on) && on.length) { const names = Object.fromEntries(CONFIG.payments); list = on.map((k) => [k, names[k] || k]); }
    } catch (e) { /* نستخدم القائمة الاحتياطية */ }
    const icon = (k) => `https://cdn.salla.network/cdn-cgi/image/fit=scale-down,width=140,height=140,onerror=redirect,format=auto/images/payment/${k}_mini.png`;
    const item = (m, hidden) => `<span class="mdk-pay__item"${hidden ? ' aria-hidden="true"' : ''}><img src="${icon(m[0])}" alt="${hidden ? '' : esc(m[1])}" loading="lazy" decoding="async"><b>${m[1]}</b></span>`;
    let row = list; while (row.length < 8) row = row.concat(list);
    const sec = section('mdk-pay', `${H('طرق الدفع', 'ادفع بالطريقة <em>التي تناسبك</em>', 'جميع المدفوعات مشفّرة وآمنة عبر بوابة الدفع المعتمدة في سلة.')}
      <div class="mdk-loop mdk-loop--pay mdk-reveal"><div class="mdk-loop__track" style="--mdk-dur:36s">${row.map((m) => item(m)).join('')}${row.map((m) => item(m, true)).join('')}</div></div>`);
    after.after(sec); return sec;
  }

  function faqSection(after) {
    const sec = section('mdk-faq', `${H('الأسئلة الشائعة', 'كل ما تحتاج معرفته <em>قبل أن تتبرع</em>', 'إجابات مختصرة لأكثر الأسئلة تكرارًا من الداعمين.')}
      <div class="mdk-faq mdk-reveal">${CONFIG.faq.map((q, i) => `<details${i === 0 ? ' open' : ''}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div>
      <p class="mdk-faq__more">لم تجد إجابتك؟ <a class="mdk-btn mdk-btn--outline" href="${waLink}" target="_blank" rel="noopener">راسلنا على واتساب</a></p>`);
    after.after(sec);
    injectLD({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: CONFIG.faq.map((q) => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) });
    return sec;
  }

  /* ======================= 6) رمضان ======================= */
  function ramadanState() {
    const R = CONFIG.ramadan; if (!R.enabled) return null;
    const start = new Date(R.start + 'T00:00:00+03:00'), end = new Date(start.getTime() + R.days * 864e5), now = new Date();
    if (now < start) return (start - now) / 864e5 <= R.showBeforeDays ? { phase: 'before', start } : null;
    if (now < end) return { phase: 'during', day: Math.floor((now - start) / 864e5) + 1 };
    return null;
  }
  // شريط عبارات متحرك بعد الفيديو
  function tickerSection(after) {
    const T = CONFIG.ticker; if (!T || !T.length) return after;
    let row = T; while (row.length < 10) row = row.concat(T);
    const item = (t, hidden) => `<span${hidden ? ' aria-hidden="true"' : ''}>${t}</span>`;
    const sec = el(`<div class="mdk-ticker" role="marquee" aria-label="عبارات الجمعية"><div class="mdk-ticker__track">${row.map((t) => item(t)).join('')}${row.map((t) => item(t, true)).join('')}</div></div>`);
    after.after(sec); return sec;
  }
  // العد التنازلي لرمضان / بطاقة رمضان
  function ramadanSection(after) {
    const st = ramadanState(); if (!st) return after;
    const moon = '<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><path d="M38 6a26 26 0 1 0 20 42A22 22 0 1 1 38 6z" fill="#E3B04B"/><path d="m50 14 1.6 3.4 3.7.5-2.7 2.6.7 3.7-3.3-1.8-3.3 1.8.6-3.7-2.7-2.6 3.8-.5z" fill="#E3B04B"/></svg>';
    const inner = st.phase === 'before'
      ? `<div class="mdk-ramadan__msg">${moon}<div><b>رمضان على الأبواب</b><span>جهّز صدقتك من الآن، وكن سببًا في إفطار صائم وحماية جيل.</span></div></div>
         <div class="mdk-count" aria-label="الوقت المتبقي على رمضان">${[['d', 'يوم'], ['h', 'ساعة'], ['m', 'دقيقة'], ['s', 'ثانية']].map(([k, t]) => `<div><b data-u="${k}">0</b><small>${t}</small></div>`).join('')}</div>
         <button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate="${CONFIG.ramadanProductId}">فطّر صائمًا</button>`
      : `<div class="mdk-ramadan__msg">${moon}<div><b>رمضان كريم · اليوم ${st.day} من رمضان</b><span>${st.day >= 21 ? 'العشر الأواخر: تحرَّ ليلة القدر بصدقتك، فالعمل فيها خيرٌ من ألف شهر.' : 'ضاعف أجرك في شهر الخير، وفطّر صائمًا.'}</span></div></div>
         <button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate="${CONFIG.ramadanProductId}">تبرّع الآن</button>`;
    const sec = el(`<section id="mdk-ramadan" class="mdk-section mdk-section--first"><div class="container"><div class="mdk-ramadan">${inner}</div></div></section>`);
    after.after(sec);
    if (st.phase === 'before') {
      const tick = () => {
        const s = Math.max(0, Math.floor((st.start - new Date()) / 1000));
        const v = { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
        // تحديث النص دون إضافة/حذف عناصر (حتى لا يُطلق مراقب الصفحة كل ثانية)
        Object.keys(v).forEach((k) => { const n = $(`[data-u="${k}"]`, sec); if (n && n.firstChild) n.firstChild.nodeValue = v[k]; });
      };
      tick(); clearInterval(window.__mdkTick); window.__mdkTick = setInterval(tick, 1000);
    }
    return sec;
  }

  /* ======================= 7) الفوتر ======================= */
  function footer() {
    const f = $('footer.store-footer'); if (!f || $('.mdk-fcta', f)) return;
    const inner = $('.store-footer__inner', f);
    // دعوة ختامية فوق الفوتر
    if (inner) {
      const cta = el(`<div class="container"><div class="mdk-fcta">
        <h2>${CONFIG.cta.title.replace('حماية جيل', '<em>حماية جيل</em>')}</h2><p>${CONFIG.cta.sub}</p>
        <div class="mdk-fcta__btns"><button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate>تبرّع الآن</button><button type="button" class="mdk-btn mdk-btn--outline" data-share>شارك الأجر</button></div>
      </div></div>`);
      inner.before(cta);
      $('[data-share]', cta).addEventListener('click', () => share(document.title, location.origin));
    }
    // روابط سريعة
    const links = ($('salla-menu.footer-list', f) || {}).parentElement;
    if (links) links.appendChild(el(`<nav class="mdk-flinks" aria-label="روابط سريعة">${[['القيادة الرشيدة', '#mdk-leaders']].concat(NAV).map(([t, h]) => `<a href="${pre}${h}">${t}</a>`).join('')}</nav>`));
    // بيانات التواصل
    const contacts = $('salla-contacts', f);
    if (contacts) contacts.after(el(`<div class="mdk-fcontact">
      <a href="tel:${CONFIG.phone}">${ICON.phone}<bdi dir="ltr">${CONFIG.phone}</bdi></a>
      <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">${ICON.wa}<bdi dir="ltr">+${CONFIG.whatsapp}</bdi></a>
      <a href="mailto:${CONFIG.email}">${ICON.mail}${CONFIG.email}</a>
      <span>${ICON.pin}${CONFIG.hq}</span></div>`));
    // الحسابات الاجتماعية تحت النبذة
    const about = $('.about-store', f);
    if (about) about.appendChild(el(`<div class="mdk-fsocial" aria-label="حسابات التواصل">${socialHTML()}</div>`));
    // جهة الإشراف في العمود الرابع (فارغ في الثيم)
    const apps = ($('salla-apps-icons', f) || {}).parentElement;
    if (apps) apps.appendChild(el(`<div class="mdk-fsuper"><h3 class="footer-title">جهات الإشراف</h3>
      ${CONFIG.supervision.map((s) => `<div><span class="mdk-supervision__logo">${logoImg(s[2], s[0])}</span><span><b>${s[0]}</b>${s[1]}</span></div>`).join('')}</div>`));
    // زر العودة للأعلى
    const bar = $('.store-footer__info-bar .container', f);
    if (bar) {
      const top = el('<button type="button" class="mdk-totop" aria-label="العودة للأعلى"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg> للأعلى</button>');
      top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      bar.appendChild(top);
    }
  }

  /* ======================= 8) صفحة المشروع ======================= */
  function productPage() {
    const h1 = $('h1');
    const pid = () => { const b = $('salla-add-product-button[product-type="donating"]'); return b ? b.getAttribute('product-id') : ($('form.product-form input[name="id"]') || {}).value; };
    const currentAmount = () => {
      const inp = $('#donating-amount'); if (inp && Number(inp.value)) return Number(inp.value);
      const r = $('input[name="donating_option"]:checked'); return r ? Number(r.value) : 0;
    };
    // تسمية زر الدفع
    const relabel = () => $$('salla-add-product-button[product-type="donating"] .s-button-text').forEach((s) => {
      if (!s.querySelector('.s-button-loader') && s.textContent.trim() !== 'تبرّع الآن — ادفع مباشرة') s.textContent = 'تبرّع الآن — ادفع مباشرة';
    });
    waitFor('form.product-form salla-add-product-button .s-button-text', () => {
      relabel(); new MutationObserver(relabel).observe($('form.product-form'), { childList: true, subtree: true, characterData: true });
    });
    // الدفع المباشر بدل «أضف للسلة»
    if (CONFIG.directCheckout) document.addEventListener('click', (e) => {
      const b = e.target.closest('form.product-form salla-add-product-button[product-type="donating"] button');
      if (!b) return;
      e.preventDefault(); e.stopImmediatePropagation();
      const a = currentAmount();
      if (!a) { toast('اختر مبلغ التبرع أو اكتبه أولًا'); return; }
      donate(pid(), a, b);
    }, true);
    // مبلغ محوَّل من نافذة التبرع
    const amt = session('mdk_amount');
    if (amt) waitFor('input[name="donating_option"], #donating-amount', () => {
      const r = $(`input[name="donating_option"][value="${amt}"]`);
      if (r) r.click();
      else { const inp = $('#donating-amount'); if (inp) { inp.value = amt; inp.dispatchEvent(new Event('input', { bubbles: true })); } }
      session('mdk_amount', null);
    });
    // تقدّم الحملة + أثر المبلغ + الثقة + المشاركة
    waitFor('form.product-form', (form) => {
      if ($('.mdk-pp')) return;
      const id = pid();
      if (id && !projById(id)) CONFIG.projects.push({ id: Number(id), name: h1 ? h1.textContent.trim() : '', img: '' });
      const box = el(`<div class="mdk-pp"><div class="mdk-pp__prog"></div><p class="mdk-pp__impact">${ICON.heart}<span></span></p></div>`);
      form.before(box);
      const upd = () => { const a = currentAmount(); $('.mdk-pp__impact span', box).textContent = a ? impactText(a) : 'اختر مبلغًا لترى أثر تبرعك'; };
      ['change', 'input'].forEach((ev) => form.addEventListener(ev, upd)); upd();
      fetchDonations().then(() => {
        const p = projById(id); $('.mdk-pp__prog', box).innerHTML = progressHTML(p);
        if (p && p.ended) box.insertAdjacentHTML('beforeend', `<div class="mdk-pp__ended">اكتملت هذه الحملة، جزاكم الله خيرًا على عطائكم.<button type="button" class="mdk-btn mdk-btn--green" data-mdk-donate>تبرّع لمشروع قائم</button></div>`);
      });
      const url = location.href.split('?')[0], title = h1 ? h1.textContent.trim() : document.title;
      const msg = encodeURIComponent(`شاركني الأجر في «${title}» مع جمعية مُدرك ${url}`);
      const after = el(`<div class="mdk-pp__after">
        <div class="mdk-pp__trust"><span>${ICON.shield}جمعية مرخّصة</span><span>${ICON.lock}دفع آمن ومشفّر</span></div>
        <div class="mdk-share"><span>شارك الأجر:</span>
          <a href="https://wa.me/?text=${msg}" target="_blank" rel="noopener" aria-label="مشاركة عبر واتساب">${ICON.wa}</a>
          <a href="https://twitter.com/intent/tweet?text=${msg}" target="_blank" rel="noopener" aria-label="مشاركة عبر X">${ICON.x}</a>
          <button type="button" aria-label="نسخ الرابط">${ICON.link}</button></div></div>`);
      $('button', after).addEventListener('click', () => share(title, url));
      form.after(after);
    });
  }

  /* ======================= 9) SEO والحركة ======================= */
  function orgSchema() {
    const logo = $('header.store-header .navbar-brand img');
    injectLD({
      '@context': 'https://schema.org', '@type': 'NGO',
      name: 'جمعية مُدرك للتوعية بأضرار المخدرات بمنطقة جازان', alternateName: ['مدرك', 'Modrek'], url: location.origin,
      logo: logo ? logo.src : undefined, email: CONFIG.email, telephone: '+966' + CONFIG.phone.replace(/^0/, ''),
      address: { '@type': 'PostalAddress', addressLocality: 'جازان', streetAddress: 'حي المطار', addressRegion: 'منطقة جازان', addressCountry: 'SA' },
      areaServed: { '@type': 'Country', name: 'المملكة العربية السعودية' },
      description: CONFIG.about,
      sameAs: Object.values(CONFIG.social).concat([CONFIG.website]).filter(Boolean),
      potentialAction: { '@type': 'DonateAction', target: location.origin + '/#mdk-projects' }
    });
  }
  function fixAlts() {
    $$('img:not([alt]), img[alt=""], img[alt="undefined"]').forEach((img) => {
      if (img.closest('.mdk-qd, [aria-hidden="true"]')) return;
      const c = img.closest(CARD); const t = c && cardInfo(c).title;
      img.alt = t ? t.textContent.trim() + ' — جمعية مُدرك' : 'جمعية مُدرك للتوعية بأضرار المخدرات بجازان';
    });
  }
  let io = null;
  function reveal() {
    const items = $$('.mdk-reveal:not(.is-in)');
    if (reduce || !('IntersectionObserver' in window)) { items.forEach((i) => i.classList.add('is-in')); return; }
    io = io || new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -40px 0px' });
    items.forEach((i) => io.observe(i));
  }

  /* ======================= صفحة السلة ======================= */
  function cartPage() {
    const list = $('.main-content'); if (!list || $('.mdk-cart-head')) return;
    const head = el(`<div class="mdk-cart-head">${H('سلة التبرعات', 'راجع <em>تبرعاتك</em>', 'تأكد من المشروع والمبلغ، ثم أكمل الدفع الآمن.')}</div>`);
    $('.mdk-reveal', head).classList.add('is-in');
    list.parentElement.before(head);
    // تسمية زر الإتمام
    const relabel = () => $$('#s-cart-summary-card-submit .s-button-text, .s-cart-summary-card .s-button-primary .s-button-text').forEach((t) => {
      if (!t.querySelector('.s-button-loader') && t.textContent.trim() === 'إتمام الطلب') t.textContent = 'إتمام التبرع والدفع';
    });
    // زر «أرسل كهدية» يظهر أحيانًا فارغًا أو باسم داخلي (gift-sharing) من سلة
    $$('#cart-gifting .s-gifting-widget-action-content > span:last-child').forEach((g) => {
      const v = g.textContent.trim(); if (!v || v === 'gift-sharing') g.textContent = 'أرسل كهدية';
    });
    waitFor('.s-cart-summary-card .s-button-text, #cart-gifting button', () => {
      relabel(); new MutationObserver(relabel).observe(body, { childList: true, subtree: true, characterData: true });
    });
    // شريط الثقة تحت ملخص الطلب
    waitFor('.s-cart-summary-card--desktop', (card) => {
      card.after(el(`<div class="mdk-cart-trust"><span>${ICON.lock}دفع آمن ومشفّر</span><span>${ICON.shield}جمعية مرخّصة</span><span>${ICON.check}Apple Pay ومدى والبطاقات</span></div>`));
    });
  }

  // إن لم يُحدَّث ملف CSS مع هذا الملف نُحمّل النسخة المطابقة تلقائيًا
  function ensureCSS() {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--mdk-css').trim();
    if (v === CONFIG.cssVersion || !CONFIG.cssFallback || $('link[data-mdk-css]')) return;
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CONFIG.cssFallback; l.dataset.mdkCss = 1;
    document.head.appendChild(l);
  }

  /* ======================= 10) التشغيل ======================= */
  function buildHome() {
    const main = $('#main-content'); if (!main || $('#mdk-leaders')) return;
    readCards(); hideThemeDemo();
    // الترتيب: الفيديو ← الشريط المتحرك ← العد التنازلي لرمضان ← القيادة ← لماذا تتبرع ← تبرّع سريع ← المشاريع ← نبذة ← الخدمات ← الزكاة ← الأهداف ← كلمة الرئيس ← المجلس ← من أنشطتنا ← لماذا مُدرك ← الحسابات ← طرق الدفع ← الأسئلة
    let a = $('.mdk-video') || earlyVideo();
    a = tickerSection(a);
    a = ramadanSection(a);
    a = leadersSection(a);
    a = whySection(a);
    a = quickDonate(a);
    const projects = projectsSection();
    if (projects) a = projects; // كتلة المنتجات الثابتة من الثيم (لا نحرّكها حتى لا يُعاد تحميلها)
    decorateCards();
    [aboutSection, servicesSection, zakatSection, goalsSection, chairmanSection, boardSection, instagramSection, featuresSection, banksSection, paymentsSection, faqSection].forEach((fn) => { a = fn(a); });
    orgSchema(); fixAlts(); reveal();
  }

  // الفيديو يُبنى فور تحميل الصفحة دون انتظار بطاقات المشاريع
  function earlyVideo() {
    const main = $('#main-content'); if (!main) return null;
    const start = $('.mdk-start') || main.insertBefore(el('<div class="mdk-start" hidden></div>'), main.firstChild);
    return videoHero(start);
  }

  // يبني/يُعيد بناء كل العناصر إن لم تكن موجودة — آمن للتكرار.
  // سلة قد تعيد رسم أجزاء من الصفحة (محرر التصميم، التنقل السريع، تحميل الكتل)
  // فنعيد إضافة ما اختفى تلقائيًا بدل أن تختفي العناصر.
  function ensureAll() {
    ensureCSS();
    header(); mobileBar(); whatsapp(); footer();
    if (body.classList.contains('index')) { earlyVideo(); buildHome(); projectsSection(); hideThemeDemo(); }
    if (body.classList.contains('cart')) cartPage();
    decorateCards(); fixAlts(); reveal();
  }

  function init() {
    fetchDonations();
    ensureAll();
    if (isProduct) productPage();
    let t;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(ensureAll, 250); })
      .observe(body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
