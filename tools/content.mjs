export function content(t) {
  const services = [
    [
      'visual-identity',
      t('الهوية البصرية والتغليف', 'Identity & packaging'),
      t(
        'نبدأ بما يميّز منتجك على الرفّ. نرسم الشعار ونختبر ألوانه وحروفه على العبوة قبل إعداد دليل الاستخدام.',
        'We sketch the mark, test the palette and type on packaging, then document how the identity works across formats.',
      ),
      t(
        'شعار ونسخ بديلة، لوحة ألوان، دليل استخدام، تصوّر للعبوة',
        'Logo suite, palette, usage guide and packaging mockup',
      ),
      'asrad_brand',
    ],
    [
      'web-development',
      t('تصميم المواقع وتطويرها', 'Web design & development'),
      t(
        'نرتّب مسار الزائر من أول نظرة إلى الحجز أو الطلب. نبدأ بشاشة الهاتف، ثم نضبط التفاصيل للعربية والإنكليزية.',
        'We map the path from a first visit to an enquiry or booking. We start on mobile and refine both reading directions.',
      ),
      t(
        'خريطة صفحات، نموذج تفاعلي، واجهة متجاوبة، اختبار وتسليم',
        'Sitemap, interactive prototype, responsive build and QA',
      ),
      'rowdah_web_1',
    ],
    [
      'creative-ads',
      t('الإخراج الفني للحملات', 'Campaign art direction'),
      t(
        'نختار فكرة واحدة ونبني حولها الإضاءة والخامات والتكوين لتبدو الحملة متماسكة في كل مقاس.',
        'One central idea guides the light, materials and compositions across a campaign.',
      ),
      t('لوحة إلهام، مشاهد رئيسية، مقاسات للإعلانات', 'Moodboard, key visuals and ad formats'),
      'taraf_luxury_brand_2',
    ],
    [
      'digital-content',
      t('المحتوى الرقمي', 'Digital content'),
      t(
        'نحوّل مزايا المنتج إلى قصة قصيرة، من اللقطة الأولى إلى الدعوة للتجربة.',
        'We turn a product feature into a short visual narrative, from the first frame to the call to action.',
      ),
      t(
        'سيناريو، تسلسل بصري، مقاطع قصيرة حسب المنصة',
        'Script, storyboard and short edits for each channel',
      ),
      'milan_digital_1',
    ],
    [
      'social-media',
      t('تصميم منصات التواصل', 'Social design'),
      t(
        'نصمّم نظام نشر يتبدّل مع المحتوى ويحافظ على شخصية العلامة بين المنشور والقصة.',
        'A modular system connects posts and stories without making every image look the same.',
      ),
      t(
        'قوالب منشورات وقصص، قواعد الصور، أمثلة تطبيقية',
        'Post and story templates, image guidance and examples',
      ),
      'joud_social_3',
    ],
  ]
  // A project is an independent visual study. No client or revenue claims.
  const projects = [
    [
      'milan',
      0,
      t('ميلان للعطور', 'Milan Parfum'),
      t('كيف تأخذ رائحة العطر شكلاً؟', 'How can a fragrance take shape?'),
      t(
        'اخترنا الأخضر العميق للزجاجة، وحصرنا الذهبي في البطاقة والختم. يترك الفراغ حول الاسم مساحة لملمس الزجاج، وتتكرر النسب نفسها في العبوة والدليل.',
        'A deep green bottle carries a small gold label and seal. Space around the name draws attention to the glass. The same proportions carry into the box and brand guide.',
      ),
      'milan_brand_1 milan_brand_2 milan_brand_3',
      t(
        'زجاجة العطر ودليل الهوية|لوحة الألوان والخطوط|تفاصيل التغليف الأسود',
        'Perfume bottle with brand guide|Colour and typography study|Black packaging details',
      ),
    ],
    [
      'rowdah',
      1,
      t('الروضة للعقارات', 'Rowdah Real Estate'),
      t('من صورة الفيلا إلى طلب المعاينة', 'From a villa photograph to a viewing'),
      t(
        'تقدّم الواجهة الصورة المعمارية أولاً، وتضع البحث والمعلومات الأساسية بجوارها. تختصر نسخة الهاتف المسار إلى اختيار العقار وطلب التواصل.',
        'Architecture leads the page, with search and essential facts close to the image. The mobile concept shortens the route from selecting a property to requesting a call.',
      ),
      'rowdah_web_1 rowdah_web_2 rowdah_web_3 rowdah_web_4',
      t(
        'الموقع على جهاز لوحي|واجهة البحث بالعربية|عرض الهاتف|تخطيط الشاشة الكبيرة',
        'Tablet presentation|Arabic search interface|Mobile view|Desktop layout',
      ),
    ],
    [
      'joud',
      4,
      t('غاليري جود', 'Joud Art Gallery'),
      t('مساحة للعمل الفنّي', 'Room for the artwork'),
      t(
        'تنطلق الشبكة من بطاقة التعريف التي ترافق المنحوتة في المعرض. تتنقل البطاقة بين المنشورات والقصص بينما تبقى المنحوتة في مركز التكوين.',
        'The wall label next to a sculpture informed a flexible social grid. Labels move from post to story while the sculpture keeps the centre of the composition.',
      ),
      'joud_social_1 joud_social_2 joud_social_3',
      t(
        'شبكة المنشورات|المنحوتة وقوالب القصص|دليل المحتوى وعرض الهاتف',
        'Post grid|Sculpture and story templates|Content guide and mobile presentation',
      ),
    ],
    [
      'zaryab',
      0,
      t('دار زرياب', 'Zaryab House'),
      t('إيقاع العود في الحرف العربي', 'An oud’s rhythm in Arabic lettering'),
      t(
        'استعرنا إيقاع الأوتار لخطوط الشعار، ووضعناها على الورق والخشب لنختبر وضوحها بين الطباعة الدقيقة والحفر.',
        'The rhythm of oud strings inspired the letterforms. Paper and wood applications test how fine strokes carry from print to engraving.',
      ),
      'zaryab_identity_3 zaryab_identity_1 zaryab_identity_2',
      t(
        'الخط على جسم العود|تطبيقات ورقية|النقش الذهبي',
        'Lettering on an oud|Stationery applications|Gold detailing',
      ),
    ],
    [
      'aurum',
      1,
      t('أوروم للعقارات', 'Aurum Estates'),
      t('نفس العقار، شاشتان مختلفتان', 'One property, two screens'),
      t(
        'جمعنا معرض الصور وبيانات العقار في إيقاع أفقي على الحاسوب. على الهاتف تتتابع المعلومات عمودياً مع إبقاء السعر والبحث قريبين.',
        'On desktop, photography and details sit side by side. The mobile composition stacks the information and keeps the price and search controls close.',
      ),
      'aurum_2 aurum_1 aurum_3',
      t(
        'معاينة واجهة العقارات|مقارنة الجوال والحاسوب|تفاصيل العرض المكتبي',
        'Property interface|Mobile and desktop comparison|Desk presentation',
      ),
    ],
    [
      'luxury-exp',
      2,
      t('مجموعة الترف', 'Al-Taraf Group'),
      t('حين تحدّد الإضاءة شكل الحملة', 'Light as the campaign signature'),
      t(
        'تجمع المشاهد بين الورق الأسود والرخام والحروف المعدنية. تتغير زاوية الضوء بين لقطة وأخرى لتظهر تفاصيل الخامة.',
        'Black paper, marble and metallic lettering link the compositions. Shifting the light between frames reveals the different material finishes.',
      ),
      'taraf_luxury_brand_3 taraf_luxury_brand_2 taraf_luxury_brand_1',
      t(
        'المشهد الرئيسي|العبوات والمطبوعات|دليل الحملة',
        'Key visual|Packaging and stationery|Campaign guide',
      ),
    ],
    [
      'thuraya',
      0,
      t('ثريّا للمجوهرات', 'Thuraya Jewellery'),
      t('علامة بحجم خاتم', 'A mark the size of a ring'),
      t(
        'صُمّم الرمز ليبقى مقروءاً على الغطاء الصغير. يعطي الأزرق الليلي خلفية هادئة للذهب، ويمتد الخط نفسه إلى بطاقات القطع.',
        'The symbol is designed to read on a small box lid. Midnight blue frames the gold and the same lettering carries onto the jewellery cards.',
      ),
      'thuraya_jewelry_brand_2 thuraya_jewelry_brand_1 thuraya_jewelry_brand_3',
      t(
        'العلبة وبطاقة القطعة|مجموعة التغليف|الرسم الهندسي للرمز',
        'Box and jewellery card|Packaging range|Symbol geometry',
      ),
    ],
    [
      'milan-digital',
      3,
      t('ميلان الرقمية', 'Milan Digital'),
      t('من ملمس الورق إلى الشاشة', 'From paper texture to screen'),
      t(
        'ترجمنا ألوان العبوة إلى نظام قوالب رقمية. تترك التكوينات مساحة كافية لاسم العطر ووصفه عندما تصغر الشاشة.',
        'The packaging palette becomes a series of digital layouts. Each composition leaves space for a readable product name and description at smaller sizes.',
      ),
      'milan_digital_1 milan_digital_2',
      t('لوحة المحتوى الرقمي|تطبيقات الهوية الرقمية', 'Digital content board|Identity applications'),
    ],
  ]
  return { services, projects }
}
