/* ============ ICONS (inline SVG) ============ */
var IC = {
  code:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="19" cy="6" r="0.5"/></svg>',
  rocket:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  gauge:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path d="M12 12l4.5-4.5"/><path d="M20.2 16.2A9 9 0 1 0 12 21a9 9 0 0 0 5-.8"/></svg>',
  pen:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>',
  wrench:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  compass:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
  brief:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
  layers:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
};

/* ============ DATA ============ */
var SERVICES = [
 {icon:'code', ar:{t:'تطوير واجهات الويب', s:'مواقع سريعة ومتجاوبة مع كل الشاشات بـ HTML و CSS و JavaScript، بكود نظيف ومنظم.', d:'أبني لك واجهة موقع كاملة من الصفر: هيكل صفحات واضح، تصميم متجاوب يعمل على الجوال والكمبيوتر، وتفاعلات سلسة بـ JavaScript.\nالكود منظم ومعلّق بحيث تستطيع تعديله لاحقاً بسهولة، مع الاهتمام بسرعة التحميل وتجربة المستخدم من أول زيارة.'},
  en:{t:'Front-End Development', s:'Fast, fully responsive websites with HTML, CSS and JavaScript, written in clean, organised code.', d:'I build complete website front-ends from scratch: clear page structure, responsive design for phones and desktops, and smooth JavaScript interactions.\nThe code is organised and commented so you can edit it later easily, with strong attention to loading speed and user experience.'}},
 {icon:'menu', ar:{t:'منيو إلكتروني تفاعلي', s:'منيو للمطاعم والكافيهات بأقسام وصور وأسعار وبحث وطلب عبر واتساب.', d:'خدمتي المتخصصة: صفحة منيو إلكتروني واحدة تشمل قسم تعريفي، أقسام للتصنيفات (حتى 5 أقسام)، وحتى 20 منتجاً، كل منتج بصورته واسمه وسعره ووصفه.\nيشمل بحثاً فورياً وزر طلب عبر واتساب، ويعمل من الجوال والكمبيوتر. الصفحات الإضافية أو أكثر من 20 منتجاً تتوفر كإضافة للخدمة الأساسية.'},
  en:{t:'Interactive E-Menu', s:'An e-menu for restaurants and cafés with categories, photos, prices, search and WhatsApp ordering.', d:'My specialty: a single-page electronic menu with an intro section, up to 5 categories and up to 20 products, each with photo, name, price and description.\nIncludes instant search and a WhatsApp order button, and works on phones and computers. Extra pages or more than 20 products are available as an add-on.'}},
 {icon:'rocket', ar:{t:'صفحات هبوط', s:'صفحة هبوط مركزة هدفها واحد: تحويل الزائر إلى عميل أو مشترك.', d:'أصمم صفحة هبوط برسالة واحدة واضحة: عنوان قوي، فوائد مرتبة، آراء عملاء، وزر إجراء بارز يتكرر في الأماكن الصحيحة.\nمناسبة لإطلاق منتج، خدمة جديدة، أو حملة تسويقية، مع سرعة تحميل عالية لأن كل ثانية تأخير تخسرك عملاء.'},
  en:{t:'Landing Pages', s:'A focused landing page with one goal: turning visitors into customers or subscribers.', d:'I design landing pages with one clear message: a strong headline, ordered benefits, testimonials, and a prominent call-to-action placed where it matters.\nIdeal for launching a product, a new service, or a marketing campaign, with fast loading because every second of delay costs you customers.'}},
 {icon:'cart', ar:{t:'متاجر وعرض منتجات', s:'صفحات عرض منتجات بسلة شراء وتفاعلات جذابة، مثل متجر لوميا.', d:'أبني واجهات متاجر تعرض المنتجات بصور وأسعار وتقييمات، مع فلترة حسب القسم وسلة شراء كاملة وتفاعلات ممتعة مثل طيران المنتج إلى السلة عند الإضافة.\nمناسبة للمنتجات النسائية والإكسسوارات والعطور وأي كتالوج منتجات تريد بيعه بشكل أنيق.'},
  en:{t:'Stores & Product Showcases', s:'Product showcase pages with a cart and delightful interactions, like the LUMÉA store.', d:'I build store front-ends that present products with photos, prices and ratings, category filtering, a full shopping cart, and delightful touches like the product flying to the cart when added.\nPerfect for women\u2019s products, accessories, perfumes, and any product catalogue you want to sell elegantly.'}},
 {icon:'user', ar:{t:'مواقع شخصية', s:'موقع شخصي يعرض أعمالك وخدماتك بشكل احترافي، مثل هذا الموقع.', d:'أصمم موقعاً شخصياً متكاملاً: قسم بطل لافت، نبذة عنك، خدماتك، معرض أعمال مع فلترة، إحصائيات متحركة، مدونة، وقسم تواصل.\nالموقع ثنائي اللغة (عربي/إنجليزي) عند الحاجة، ومتجاوب بالكامل مع الجوال، بحيث يترك انطباعاً احترافياً عند كل عميل محتمل.'},
  en:{t:'Personal Portfolio Sites', s:'A personal site that presents your work and services professionally, like this one.', d:'I design complete personal sites: a striking hero, an about section, your services, a filterable work gallery, animated stats, a blog, and a contact section.\nBilingual (Arabic/English) when needed and fully responsive, so every potential client gets a professional first impression.'}},
 {icon:'gauge', ar:{t:'تحسين السرعة وتجربة المستخدم', s:'تسريع موقعك الحالي وترتيب تجربة التصفح حتى لا يهرب الزوار.', d:'أراجع موقعك الحالي وأحسّن ما يبطئه: ضغط الصور، ترتيب تحميل الملفات، وإصلاح مشاكل العرض على الجوال.\nوأعيد ترتيب العناصر بحيث يصل الزائر لما يريده في أقل عدد من الخطوات، لأن التجربة السلسة تعني بقاء أطول وتحويلاً أعلى.'},
  en:{t:'Speed & UX Improvement', s:'Speeding up your current site and smoothing the browsing experience so visitors stay.', d:'I audit your existing site and fix what slows it down: image compression, asset loading order, and mobile display issues.\nI also reorganise elements so visitors reach what they want in fewer steps, because a smooth experience means longer visits and higher conversion.'}},
 {icon:'pen', ar:{t:'تحويل التصميم إلى كود', s:'عندك تصميم جاهز؟ أحوّله إلى صفحات حقيقية تعمل في المتصفح.', d:'ترسل لي التصميم (صورة أو ملف Figma) وأحوّله إلى كود HTML و CSS و JavaScript مطابق للأصل، متجاوب مع كل الشاشات.\nأهتم بالتفاصيل الصغيرة: المسافات، الألوان، الخطوط، وحالات الأزرار، حتى يخرج التنفيذ نسخة حية من تصميمك.'},
  en:{t:'Design to Code', s:'Have a ready design? I turn it into real pages that run in the browser.', d:'Send me your design (an image or a Figma file) and I convert it into matching HTML, CSS and JavaScript code, responsive on every screen.\nI care about the small details: spacing, colours, fonts and button states, so the result is a living copy of your design.'}},
 {icon:'wrench', ar:{t:'صيانة ودعم المواقع', s:'تعديلات وإصلاحات وتحديثات لموقعك الحالي بدون إعادة بنائه.', d:'إذا كان عندك موقع قائم ويحتاج تعديل نصوص أو صور، إضافة قسم جديد، إصلاح عرض الجوال، أو معالجة أخطاء — أتولى ذلك بدون الحاجة لإعادة البناء من الصفر.\nتشمل الخدمة أيضاً التأكد من عمل الروابط والنماذج وروابط التواصل بشكل صحيح.'},
  en:{t:'Website Maintenance & Support', s:'Edits, fixes and updates for your existing site without rebuilding it.', d:'If your site needs text or image edits, a new section, mobile display fixes, or bug repairs, I handle it without rebuilding from scratch.\nThe service also includes verifying that links, forms and contact buttons all work correctly.'}},
 {icon:'compass', ar:{t:'استشارة بداية مشروع ويب', s:'خطة واضحة قبل أن تصرف جنيهاً واحداً على موقعك.', d:'جلسة استشارية نراجع فيها فكرة مشروعك: ما الصفحات التي تحتاجها فعلاً، ما التقنية المناسبة، وكم مرحلة يحتاج التنفيذ.\nتخرج بخطة مكتوبة مرتبة الأولويات، تساعدك تبدأ صغيراً وبدون تشتت — نفس المبدأ الذي أطبقه على مشاريعي الخاصة.'},
  en:{t:'Web Project Kickoff Consulting', s:'A clear plan before you spend a single pound on your website.', d:'A consulting session where we review your project idea: which pages you actually need, the right technology, and how many phases the build takes.\nYou leave with a written, prioritised plan that helps you start small and focused — the same principle I apply to my own projects.'}}
];

var VALUES = [
 {icon:'code', ar:'كود نظيف ومنظم', en:'Clean, organised code'},
 {icon:'clock', ar:'التزام بالمواعيد', en:'Deadline commitment'},
 {icon:'chat', ar:'تواصل واضح', en:'Clear communication'},
 {icon:'book', ar:'تعلم مستمر', en:'Continuous learning'},
 {icon:'shield', ar:'جودة تثق بها', en:'Quality you can trust'}
];

var ABOUT_STATS = [
 {icon:'brief', n:5, suffix:'+', ar:'مشاريع منجزة', en:'Completed projects'},
 {icon:'layers', n:9, suffix:'', ar:'خدمات أقدمها', en:'Services offered'},
 {icon:'code', n:6, suffix:'', ar:'تقنيات أعمل بها', en:'Technologies I use'},
 {icon:'heart', n:100, suffix:'%', ar:'التزام بجودة العمل', en:'Commitment to quality'}
];

var WORKS = [
 {cat:'apps', grad:'linear-gradient(140deg,#123bd8,#081f7e)', mark:'نبض', ar:{t:'نبض | NABD — حجز الأطباء', s:'منصة لحجز مواعيد الأطباء بالعربية، تعرض 8 أطباء تجريبيين مع البحث والحجز.', d:'منصة حجز أطباء بنيتها بالكامل بواجهة عربية RTL: قائمة أطباء مع التخصصات والتقييمات، بحث وفلترة، وخطوات حجز واضحة.\nالمشروع بنسخته التجريبية (ألفا): الحجوزات تجريبية للعرض، ويشمل خطة للتحقق من الحجوزات الوهمية عبر تأكيد واتساب وحدود للحجوزات المتكررة.'}, en:{t:'NABD — Doctor Booking', s:'An Arabic platform for booking doctor appointments, showcasing 8 demo doctors with search and booking.', d:'A doctor-booking platform I built with a full Arabic RTL interface: a doctors list with specialties and ratings, search and filtering, and clear booking steps.\nIt is an alpha demo: bookings are for demonstration, and it includes a plan against fake bookings via WhatsApp confirmation and repeat-booking limits.'}, tags:['HTML','CSS','JavaScript']},
 {cat:'stores', grad:'linear-gradient(140deg,#b98a1d,#7a5410)', mark:'LUMÉA', ar:{t:'لوميا | LUMÉA — متجر نسائي', s:'صفحة متجر لمنتجات النساء والإكسسوارات: حقائب ومجوهرات وعطور، مع سلة شراء كاملة.', d:'متجر إلكتروني أنيق لمنتجات النساء: أقسام للحقائب والمجوهرات والجمال والعطور والاكسسوارات، 6 منتجات بأسعار وتقييمات وفلترة حسب القسم.\nيشمل سلة شراء كاملة، عدّاد عرض ترويجي، آراء عميلات وأسئلة شائعة، وتفاعلات مثل طيران صورة المنتج إلى السلة ونبض زر المفضلة. اللغة الإنجليزية هي الأساسية مع زر للتبديل للعربية RTL.'}, en:{t:'LUMÉA — Women\u2019s Store', s:'A store page for women\u2019s products and accessories: bags, jewellery and perfumes, with a full cart.', d:'An elegant store for women\u2019s products: sections for bags, jewellery, beauty, perfumes and accessories, 6 products with prices, ratings and category filtering.\nIncludes a full shopping cart, a promo countdown, customer reviews and FAQs, plus interactions like the product image flying to the cart. English is the default with a switch to Arabic RTL.'}, tags:['HTML','CSS','JavaScript']},
 {cat:'stores', grad:'linear-gradient(140deg,#1a1a22,#3d2f05)', mark:'وهج', ar:{t:'وهج للعطور', s:'صفحة عطور فاخرة بهوية سوداء وذهبية شامبين، مع طلب مباشر.', d:'صفحة هبوط فاخرة لبراند عطور بهوية بصرية راقية: أسود عميق وذهبي شامبين وعاجي، ترويسة زجاجية داكنة، وبطل سينمائي بتكبير بطيء.\nبطاقات منتجات داكنة بخطوط ذهبية وأزرار طلب عاجية تتحول للذهبي عند التمرير، مع قسمي قصة البراند وطريقة الطلب.'}, en:{t:'Wahaj Perfumes', s:'A luxury perfume page with a black and champagne-gold identity and direct ordering.', d:'A luxury landing page for a perfume brand: deep black, champagne gold and ivory, a dark glass header, and a cinematic hero with a slow zoom.\nDark product cards with gold lines and ivory order buttons that turn gold on hover, plus brand-story and how-to-order sections.'}, tags:['HTML','CSS','JavaScript']},
 {cat:'menus', grad:'linear-gradient(140deg,#c2451e,#7e2408)', mark:'قنيف', ar:{t:'منيو مطعم قنيف الإلكتروني', s:'منيو تفاعلي لبيتزا وفطائر شامية: أقسام وبحث وتبديل لغة وطلب واتساب.', d:'منيو إلكتروني كامل لمطعم قنيف (بيتزا وفطائر شامية): أقسام تشمل الكل والفطائر الشامية والبيتزا والعصائر والطلبات.\nكل صنف بصورته وسعره، مع بحث فوري وزر تبديل لغة، ويعمل بسلاسة من الجوال أو الكمبيوتر — وهو نموذج العمل الذي أعرض به خدمة المناويو على منصة نفذلي.'}, en:{t:'Qanif Restaurant E-Menu', s:'An interactive menu for pizza and Sham pastries: categories, search, language toggle and WhatsApp ordering.', d:'A complete e-menu for Qanif restaurant (pizza and Sham pastries): categories including All, Sham pastries, Pizza, Juices and Orders.\nEvery item has a photo and price, with instant search and a language toggle, working smoothly on phone or computer — it is the sample I showcase for my e-menu service on Nafidhli.'}, tags:['HTML','CSS','JavaScript']},
 {cat:'apps', grad:'linear-gradient(140deg,#0e7a5f,#084c3b)', mark:'Life Core', ar:{t:'Life Core — تنظيم الحياة', s:'تطبيق متكامل لإدارة المهام والعادات والمالية والصحة في مكان واحد.', d:'تطبيق إدارة حياة متكامل: لوحة تحكم، مهام، عادات يومية، مالية وميزانية، وقسم صحة، مع تسجيل دخول وقاعدة بيانات.\nبنيت منه أيضاً نسخة جاهزة للنشر على Vercel بـ Next.js و TypeScript، بحيث تكون البيانات محفوظة ومتاحة من أي جهاز.'}, en:{t:'Life Core — Life Organiser', s:'A complete app for managing tasks, habits, finance and health in one place.', d:'A complete life-management app: a dashboard, tasks, daily habits, finance and budgeting, and a health section, with login and a database.\nI also built a Vercel-ready version with Next.js and TypeScript so data is saved and reachable from any device.'}, tags:['Next.js','TypeScript','Tailwind']}
];

var FILTERS = [
 {k:'all', ar:'الكل', en:'All'},
 {k:'apps', ar:'تطبيقات ومنصات', en:'Apps & Platforms'},
 {k:'stores', ar:'متاجر', en:'Stores'},
 {k:'menus', ar:'منيوهات', en:'Menus'}
];

var POSTS = [
 {grad:'linear-gradient(140deg,#123bd8,#081f7e)', icon:'code', cat:{ar:'تعلم البرمجة', en:'Learning to Code'}, mins:4, ar:{t:'أخطاء شائعة تخلي تعلمك للجافاسكريبت بطيء', s:'أكبر غلطة؟ تقفز بين الكورسات. دي الأخطاء البتضيع شهور من المبتدئين وكيف تتفاداها.', d:'الخطأ الأول: التنقل بين الكورسات. كل ما تبدأ كورس جديد تحس إنك بتبدأ من الصفر، والحل إنك تلتزم بمصدر واحد لحد ما تنهيه.\nالخطأ الثاني: المشاهدة بدون تطبيق. كل درس تشوفه لازم تكتب كوده بنفسك وتغيّر فيه، لأن الفهم الحقيقي بيجي من الكتابة لا المشاهدة.\nالخطأ الثالث: تأجيل المشاريع لحد ما «تجهز». أنت ما ح تجهز أبداً بالمشاهدة؛ المشاريع الصغيرة من أول شهر هي البتبني مستواك فعلياً.'}, en:{t:'Common Mistakes That Slow Your JavaScript Learning', s:'The biggest mistake? Jumping between courses. These are the traps that waste beginners\u2019 months — and how to avoid them.', d:'Mistake one: jumping between courses. Every new course makes you feel like you start from zero; the fix is committing to one source until you finish it.\nMistake two: watching without practising. Every lesson must be typed by your own hands and modified, because real understanding comes from writing, not watching.\nMistake three: postponing projects until you feel \u201cready\u201d. You never get ready by watching; small projects from the first month are what actually build your level.'}},
 {grad:'linear-gradient(140deg,#0e7a5f,#084c3b)', icon:'layers', cat:{ar:'مسارات التعلم', en:'Learning Paths'}, mins:5, ar:{t:'الفرونت إند والباك إند: الفرق ببساطة', s:'شنو البشوفه المستخدم وشنو البحصل وراء الكواليس؟ شرح بسيط بمثال من الحياة اليومية.', d:'الفرونت إند هو كل ما يراه المستخدم ويلمسه: الأزرار، الألوان، القوائم — مثل واجهة المحل وترتيب البضاعة.\nالباك إند هو ما يحدث خلف الكواليس: حفظ البيانات، تسجيل الدخول، ومعالجة الطلبات — مثل المخزن والمطبخ داخل نفس المحل.\nالخبر الجيد: لغة JavaScript تعمل في الاثنين، فتعلمها اليوم يفتح لك البابين معاً لاحقاً.'}, en:{t:'Front-End vs Back-End, Simply Explained', s:'What does the user see, and what happens behind the scenes? A simple explanation with an everyday example.', d:'The front-end is everything the user sees and touches: buttons, colours, menus — like a shop\u2019s storefront and shelves.\nThe back-end is what happens behind the scenes: saving data, logins, and processing orders — like the storage room and kitchen inside the same shop.\nThe good news: JavaScript works in both, so learning it today opens both doors later.'}},
 {grad:'linear-gradient(140deg,#b98a1d,#7a5410)', icon:'rocket', cat:{ar:'مشاريع عملية', en:'Practical Projects'}, mins:4, ar:{t:'كيف تبني أول مشروع برمجي صغير وتنهيه فعلاً', s:'سر إنهاء المشاريع ما حجمها، بل صغر الخطوة الأولى. خطة عملية من تجربتي مع مشاريعي.', d:'ابدأ بمشروع يخدم حاجة حقيقية حولك: منيو لمطعم قريب، أو صفحة لمنتج تبيعه — الحاجة الحقيقية تعطيك دافعاً للإنهاء.\nقسّم المشروع لمهام صغيرة جداً: صفحة واحدة، ثم قسم واحد، ثم زر واحد يعمل. كل مهمة منتهية وقود للمهمة البعدها.\nوأخيراً: انشر ما بنيته حتى لو ناقصاً. ردود فعل الناس الحقيقية تعلّمك أكثر من أي كورس، وتدفعك للتحسين.'}, en:{t:'How to Build Your First Small Project — and Actually Finish It', s:'The secret to finishing projects is not their size, but how small the first step is. A practical plan from my own projects.', d:'Start with a project that serves a real need around you: a menu for a nearby restaurant, or a page for a product you sell — a real need gives you the drive to finish.\nBreak the project into tiny tasks: one page, then one section, then one working button. Every finished task fuels the next.\nFinally, publish what you built even if incomplete. Real people\u2019s feedback teaches you more than any course and pushes you to improve.'}}
];

var STRIP = [
 {n:5, suffix:'+', ar:'مشاريع منجزة', en:'Completed projects'},
 {n:9, suffix:'', ar:'خدمات متاحة', en:'Services available'},
 {n:6, suffix:'', ar:'تقنيات أعمل بها', en:'Technologies'},
 {n:3, suffix:'', ar:'مقالات منشورة', en:'Published articles'}
];

/* ============ I18N ============ */
var I18N = {
 ar:{brand:'عبدالعزيز الإمام',brandSub:'مطور واجهات أمامية',navHome:'الرئيسية',navAbout:'عني',navServices:'خدماتي',navWorks:'أعمالي',navBlog:'المدونة',navContact:'تواصل معي',langLabel:'اللغة',sideCta:'تواصل معي الآن',welcome:'مرحباً بك في موقعي الشخصي',heroName:'عبدالعزيز الإمام',rolePrefix:'أنا',heroLead:'أبني مواقع سريعة ومتجاوبة بـ HTML و CSS و JavaScript، وأصمم منيوهات إلكترونية تفاعلية للمطاعم والكافيهات تساعد أصحابها يستقبلوا طلبات أكثر بسهولة.',heroCta1:'تواصل معي',heroCta2:'أعمالي',hs1:'مشاريع منجزة',hs2:'خدمات أقدمها',hs3:'تقنيات أعمل بها',photoRole:'مطور واجهات أمامية',photoBadge:'مشاريع منجزة',aboutBadge:'عني',aboutTitle:'من أنا؟',aboutSub:'مطور واجهات أمامية من السودان، أتعلم وأبني كل يوم',aboutH:'رحلتي مع البرمجة',aboutP1:'أنا عبدالعزيز الإمام، مطور واجهات أمامية أعمل بـ HTML و CSS و JavaScript. أنجزت أساسيات HTML و CSS، وأواصل الآن خطة عملية مركزة في JavaScript مع مشاريع تطبيقية، لأن هدفي أن أبني منتجات حقيقية يستخدمها الناس، لا مجرد صفحات تجريبية.',aboutP2:'بنيت مشاريع حقيقية مثل منصة «نبض» لحجز الأطباء، ومتجر «لوميا» لمنتجات النساء، وعطور «وهج»، ومنيو إلكتروني لمطعم قنيف، وتطبيق «Life Core» لتنظيم الحياة. وأشارك رحلتي في التعلم مع المبتدئين بالعربية السودانية البسيطة.',svcBadge:'خدماتي',svcTitle:'ماذا أقدم لك؟',svcSub:'خدمات تطوير واجهات ومنيوهات إلكترونية بكود نظيف ومنظم وسهل التعديل',helpTxt:'دعني أساعدك في اختيار الخدمة المناسبة',helpCta:'تواصل عبر الواتساب',workBadge:'أعمالي',workTitle:'معرض أعمالي',workSub:'مشاريع حقيقية بنيتها من الصفر، اضغط على أي مشروع لعرض تفاصيله',blogBadge:'المدونة',blogTitle:'رؤى ونصائح للمبتدئين',blogSub:'محتوى عملي عن تعلم البرمجة وأدوات الذكاء الاصطناعي، بلغة بسيطة',newsTitle:'اشترك في النشرة البريدية',newsSub:'نصيحة برمجية عملية كل أسبوع، بدون إزعاج',newsPh:'بريدك الإلكتروني',newsBtn:'اشترك',newsOk:'تم تجهيز اشتراكك — أكّده من بريدك الإلكتروني.',contactBadge:'تواصل معي',contactTitle:'عندك مشروع؟ خلينا نتكلم',contactSub:'اطلب خدمة المناسبة لك أو اسأل عن أي خدمة، وأرد عليك بأسرع ما يمكن',cWays:'قنوات التواصل',cWaysP:'تواصل معي مباشرة عبر واتساب أو فيسبوك، أو انضم لمجتمع الواتساب التعليمي، أو راسلني بخصوص خدمة محددة من نموذج الطلب.',cWaDirect:'واتساب',cFb:'فيسبوك: عبدالعزيز الإمام',cFbShort:'فيسبوك',cWhats:'مجتمع الواتساب: تعلم البرمجة والذكاء الاصطناعي مع عزوز',cSvc:'تصفح خدماتي التسع واختر ما يناسبك',cWork:'شاهد أعمالي السابقة قبل أن تطلب',formTitle:'نموذج طلب خدمة',formSub:'املأ النموذج وستتجهز لك رسالة جاهزة تنسخها وترسلها لي.',fName:'الاسم',fService:'الخدمة المطلوبة',fMsg:'تفاصيل المشروع',fBtn:'تجهيز الرسالة',copyBtn:'نسخ الرسالة',footP:'مطور واجهات أمامية من السودان. أبني مواقع ومنيوهات إلكترونية سريعة ومتجاوبة، وأشارك رحلة تعلم البرمجة مع المبتدئين.',footLinks:'روابط سريعة',footSvc:'أبرز الخدمات',footS1:'تطوير واجهات الويب',footS2:'منيو إلكتروني تفاعلي',footS3:'صفحات هبوط',footS4:'مواقع شخصية',rights:'جميع الحقوق محفوظة',mClose:'إغلاق',mOrder:'اطلب هذه الخدمة الآن',setTitle:'الإعدادات',setTheme:'المظهر',setLight:'فاتح',setDark:'داكن',setColor:'اللون الرئيسي',setFont:'الخط',readMore:'اقرأ التفاصيل',orderSvc:'اطلب الخدمة',viewProject:'عرض المشروع',readArticle:'اقرأ المقال',svcDetails:'تفاصيل الخدمة',projectDetails:'تفاصيل المشروع',articleLabel:'مقال من المدونة',mins:'دقائق قراءة',copied:'تم النسخ!',msgIntro:'طلب خدمة جديد',roles:['مطور واجهات أمامية','مصمم منيوهات إلكترونية','يبني مشاريع ويب حقيقية','يشارك رحلة تعلم البرمجة']},
 en:{brand:'Abdalzyz Alemam',brandSub:'Front-End Developer',navHome:'Home',navAbout:'About',navServices:'Services',navWorks:'My Work',navBlog:'Blog',navContact:'Contact',langLabel:'Language',sideCta:'Contact Me Now',welcome:'Welcome to my personal website',heroName:'Abdalzyz Alemam',rolePrefix:'I am a',heroLead:'I build fast, responsive websites with HTML, CSS and JavaScript, and design interactive e-menus for restaurants and cafés that help owners receive more orders with ease.',heroCta1:'Contact Me',heroCta2:'My Work',hs1:'Completed projects',hs2:'Services offered',hs3:'Technologies I use',photoRole:'Front-End Developer',photoBadge:'Completed projects',aboutBadge:'About Me',aboutTitle:'Who Am I?',aboutSub:'A front-end developer from Sudan, learning and building every day',aboutH:'My Programming Journey',aboutP1:'I am Abdalzyz Alemam, a front-end developer working with HTML, CSS and JavaScript. I completed the HTML/CSS foundations and I am now following a focused, practical JavaScript plan with real projects, because my goal is to build real products people use — not just practice pages.',aboutP2:'I built real projects such as NABD, the doctor-booking platform; LUMÉA, the women\u2019s products store; Wahaj perfumes; an e-menu for Qanif restaurant; and Life Core, the life-organising app. I share my learning journey with beginners in simple Sudanese Arabic.',svcBadge:'My Services',svcTitle:'What Can I Do For You?',svcSub:'Front-end development and e-menu services with clean, organised, easy-to-edit code',helpTxt:'Let me help you choose the right service',helpCta:'Chat on WhatsApp',workBadge:'My Work',workTitle:'Work Gallery',workSub:'Real projects I built from scratch — tap any project to see its details',blogBadge:'Blog',blogTitle:'Insights & Tips for Beginners',blogSub:'Practical content about learning programming and AI tools, in simple language',newsTitle:'Subscribe to the Newsletter',newsSub:'One practical programming tip every week, no spam',newsPh:'Your email address',newsBtn:'Subscribe',newsOk:'Your subscription is ready — confirm it from your inbox.',contactBadge:'Contact',contactTitle:'Have a Project? Let\u2019s Talk',contactSub:'Order the service that fits you or ask about any service, and I will reply as soon as I can',cWays:'Contact Channels',cWaysP:'Reach me directly on WhatsApp or Facebook, join my educational WhatsApp community, or send a specific service request through the order form.',cWaDirect:'WhatsApp',cFb:'Facebook: Abdalzyz Alemam',cFbShort:'Facebook',cWhats:'WhatsApp community: Learn Programming & AI with Azouz',cSvc:'Browse my nine services and pick what fits you',cWork:'See my previous work before you order',formTitle:'Service Order Form',formSub:'Fill in the form and a ready message will be prepared for you to copy and send.',fName:'Name',fService:'Requested service',fMsg:'Project details',fBtn:'Prepare the Message',copyBtn:'Copy the Message',footP:'A front-end developer from Sudan. I build fast, responsive websites and e-menus, and share the programming learning journey with beginners.',footLinks:'Quick Links',footSvc:'Top Services',footS1:'Front-End Development',footS2:'Interactive E-Menu',footS3:'Landing Pages',footS4:'Personal Websites',rights:'All rights reserved',mClose:'Close',mOrder:'Order This Service Now',setTitle:'Settings',setTheme:'Theme',setLight:'Light',setDark:'Dark',setColor:'Primary Color',setFont:'Font',readMore:'Read details',orderSvc:'Order service',viewProject:'View project',readArticle:'Read article',svcDetails:'Service details',projectDetails:'Project details',articleLabel:'Blog article',mins:'min read',copied:'Copied!',msgIntro:'New service request',roles:['Front-End Developer','Interactive E-Menu Designer','Builder of Real Web Projects','Sharing the Coding Journey']}
};
var lang = 'ar';
var T = function(k){ return I18N[lang][k]; };

/* ============ RENDER ============ */
function renderDynamic(){
  document.getElementById('valuesRow').innerHTML = VALUES.map(function(v){
    return '<div class="value">'+IC[v.icon]+v[lang]+'</div>';
  }).join('');
  document.getElementById('aboutStats').innerHTML = ABOUT_STATS.map(function(s){
    return '<div class="stat-row"><div class="ic">'+IC[s.icon]+'</div><div><div class="num"><span class="count" data-count="'+s.n+'">0</span>'+s.suffix+'</div><div class="lbl">'+s[lang]+'</div></div></div>';
  }).join('');
  document.getElementById('svcGrid').innerHTML = SERVICES.map(function(s,i){
    return '<article class="svc reveal in"><span class="no">'+String(i+1).padStart(2,'0')+'</span><div class="ic">'+IC[s.icon]+'</div><h3>'+s[lang].t+'</h3><p>'+s[lang].s+'</p><div class="row"><button class="link-btn" data-svc="'+i+'">'+T('readMore')+'</button><button class="mini-btn" data-svc-order="'+i+'">'+T('orderSvc')+'</button></div></article>';
  }).join('');
  document.getElementById('workFilters').innerHTML = FILTERS.map(function(f,i){
    return '<button data-filter="'+f.k+'" class="'+(i===0?'on':'')+'">'+f[lang]+'</button>';
  }).join('');
  document.getElementById('workGrid').innerHTML = WORKS.map(function(w,i){
    return '<article class="work" data-cat="'+w.cat+'"><div class="thumb" style="background:'+w.grad+'"><span class="tag">'+FILTERS.filter(function(f){return f.k===w.cat})[0][lang]+'</span><span class="t">'+w.mark+'</span></div><div class="body"><h3>'+w[lang].t+'</h3><p>'+w[lang].s+'</p><div class="tags">'+w.tags.map(function(t){return '<span>'+t+'</span>'}).join('')+'</div><button class="btn btn-blue" data-work="'+i+'">'+T('viewProject')+'</button></div></article>';
  }).join('');
  document.getElementById('stripStats').innerHTML = STRIP.map(function(s){
    return '<div><div class="num"><span class="count" data-count="'+s.n+'">0</span>'+s.suffix+'</div><div class="lbl">'+s[lang]+'</div></div>';
  }).join('');
  document.getElementById('blogGrid').innerHTML = POSTS.map(function(p,i){
    return '<article class="post reveal in"><div class="thumb" style="background:'+p.grad+'">'+IC[p.icon]+'</div><div class="body"><span class="cat">'+p.cat[lang]+'</span><h3>'+p[lang].t+'</h3><p>'+p[lang].s+'</p><div class="meta">'+p.mins+' '+T('mins')+'</div><button class="link-btn" data-post="'+i+'" style="align-self:flex-start;padding-inline:0">'+T('readArticle')+'</button></div></article>';
  }).join('');
  document.getElementById('fService').innerHTML = SERVICES.map(function(s){
    return '<option>'+s[lang].t+'</option>';
  }).join('');
  bindDynamic();
  observeCounts();
}

function applyLang(){
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var k = el.getAttribute('data-i18n'); if(I18N[lang][k]) el.textContent = I18N[lang][k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
    var k = el.getAttribute('data-i18n-ph'); if(I18N[lang][k]) el.placeholder = I18N[lang][k];
  });
  document.getElementById('langAr').classList.toggle('on', lang==='ar');
  document.getElementById('langEn').classList.toggle('on', lang==='en');
  document.getElementById('topLangBtn').textContent = (lang==='ar') ? 'EN' : 'عربي';
  renderDynamic();
  startType();
  syncSettingsUI();
}
function setLang(l){
  lang = l;
  document.documentElement.lang = l;
  document.documentElement.dir = (l==='ar') ? 'rtl' : 'ltr';
  document.title = (l==='ar') ? 'عبدالعزيز الإمام — مطور واجهات أمامية' : 'Abdalzyz Alemam — Front-End Developer';
  applyLang();
}

/* ============ COUNT-UP ============ */
var counted = new WeakSet();
function animateCount(el){
  var target = parseInt(el.getAttribute('data-count'),10);
  var dur = 1400, start = null;
  function step(ts){
    if(!start) start = ts;
    var p = Math.min((ts-start)/dur, 1);
    el.textContent = Math.round(target * (1-Math.pow(1-p,3)));
    if(p<1) requestAnimationFrame(step);
    else { el.classList.add('done'); setTimeout(function(){el.classList.remove('done')},550); }
  }
  requestAnimationFrame(step);
}
function observeCounts(){
  counted = new WeakSet();
  checkInView();
}
function inView(el, margin){
  var r = el.getBoundingClientRect();
  return r.top < (window.innerHeight + margin) && r.bottom > -margin;
}
function checkInView(){
  document.querySelectorAll('.count').forEach(function(el){
    if(!counted.has(el) && inView(el, 300)){ counted.add(el); animateCount(el); }
  });
  document.querySelectorAll('.reveal:not(.in)').forEach(function(el){
    if(inView(el, 200)) el.classList.add('in');
  });
}
window.addEventListener('scroll', checkInView, {passive:true});
window.addEventListener('resize', checkInView);
var checkTicks = 0;
var checkInt = setInterval(function(){
  checkInView();
  if(++checkTicks > 10) clearInterval(checkInt);
}, 700);
/* Safety sweep: guarantee final values/visibility even if the reader
   jumps straight to a section (e.g. via an anchor) without scrolling. */
setTimeout(function(){
  document.querySelectorAll('.count').forEach(function(el){
    if(!counted.has(el)){ counted.add(el); animateCount(el); }
  });
  document.querySelectorAll('.reveal:not(.in)').forEach(function(el){ el.classList.add('in'); });
}, 2600);

/* ============ TYPEWRITER ============ */
var typeTimer = null;
function startType(){
  var el = document.getElementById('typed');
  var roles = I18N[lang].roles;
  var ri = 0, ci = 0, del = false;
  clearTimeout(typeTimer);
  function tick(){
    var word = roles[ri];
    el.textContent = word.slice(0, ci);
    var delay = del ? 40 : 85;
    if(!del && ci === word.length){ delay = 1600; del = true; }
    else if(del && ci === 0){ del = false; ri = (ri+1)%roles.length; delay = 350; }
    else ci += del ? -1 : 1;
    typeTimer = setTimeout(tick, delay);
  }
  tick();
}

/* ============ MODAL ============ */
var modalWrap = document.getElementById('modalWrap');
function openModal(icon, label, title, body, showOrder){
  document.getElementById('mIcon').innerHTML = IC[icon] || IC.code;
  document.getElementById('mLabel').textContent = label;
  document.getElementById('mTitle').textContent = title;
  document.getElementById('mBody').textContent = body;
  document.getElementById('mOrderBtn').style.display = showOrder ? '' : 'none';
  modalWrap.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(){ modalWrap.classList.remove('open'); document.body.style.overflow=''; }
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('mCloseBtn').addEventListener('click', closeModal);
modalWrap.addEventListener('click', function(e){ if(e.target===modalWrap) closeModal(); });
document.getElementById('mOrderBtn').addEventListener('click', closeModal);

function bindDynamic(){
  document.querySelectorAll('[data-svc]').forEach(function(b){
    b.addEventListener('click', function(){
      var s = SERVICES[+b.getAttribute('data-svc')];
      openModal(s.icon, T('svcDetails'), s[lang].t, s[lang].d, true);
    });
  });
  document.querySelectorAll('[data-svc-order]').forEach(function(b){
    b.addEventListener('click', function(){
      var s = SERVICES[+b.getAttribute('data-svc-order')];
      document.getElementById('fService').value = s[lang].t;
      closeSidebar();
      document.getElementById('contact').scrollIntoView({behavior:'smooth'});
    });
  });
  document.querySelectorAll('[data-work]').forEach(function(b){
    b.addEventListener('click', function(){
      var w = WORKS[+b.getAttribute('data-work')];
      openModal('brief', T('projectDetails'), w[lang].t, w[lang].d, true);
    });
  });
  document.querySelectorAll('[data-post]').forEach(function(b){
    b.addEventListener('click', function(){
      var p = POSTS[+b.getAttribute('data-post')];
      openModal(p.icon, T('articleLabel'), p[lang].t, p[lang].d, false);
    });
  });
  document.querySelectorAll('#workFilters button').forEach(function(b){
    b.addEventListener('click', function(){
      document.querySelectorAll('#workFilters button').forEach(function(x){x.classList.remove('on')});
      b.classList.add('on');
      var f = b.getAttribute('data-filter');
      document.querySelectorAll('#workGrid .work').forEach(function(card){
        card.classList.toggle('hide', f!=='all' && card.getAttribute('data-cat')!==f);
      });
    });
  });
}

/* ============ SIDEBAR ============ */
var sidebar = document.getElementById('sidebar'), overlay = document.getElementById('overlay');
function openSidebar(){ sidebar.classList.add('open'); overlay.classList.add('open'); }
function closeSidebar(){ sidebar.classList.remove('open'); overlay.classList.remove('open'); }
document.getElementById('menuBtn').addEventListener('click', openSidebar);
document.getElementById('sideClose').addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);
document.querySelectorAll('#sideNav a, .side-cta a').forEach(function(a){ a.addEventListener('click', closeSidebar); });
document.getElementById('langAr').addEventListener('click', function(){ setLang('ar'); });
document.getElementById('langEn').addEventListener('click', function(){ setLang('en'); });
document.getElementById('topLangBtn').addEventListener('click', function(){ setLang(lang==='ar' ? 'en' : 'ar'); });

/* ============ SCROLL FX ============ */
window.addEventListener('scroll', function(){
  var y = window.scrollY;
  document.getElementById('topbar').classList.toggle('scrolled', y>40);
  document.getElementById('toTop').classList.toggle('show', y>600);
  var h = document.documentElement.scrollHeight - innerHeight;
  document.getElementById('progress').style.width = (h>0 ? (y/h*100) : 0) + '%';
},{passive:true});
document.getElementById('toTop').addEventListener('click', function(){ window.scrollTo({top:0,behavior:'smooth'}); });

checkInView();

/* ============ FORMS ============ */
document.getElementById('newsForm').addEventListener('submit', function(e){
  e.preventDefault();
  var em = document.getElementById('newsEmail').value.trim();
  if(!em) return;
  var ma = document.createElement('a');
  ma.href = 'mailto:?subject=' + encodeURIComponent(T('newsTitle')) + '&body=' + encodeURIComponent(em);
  document.body.appendChild(ma); ma.click(); document.body.removeChild(ma);
  document.getElementById('newsOk').style.display = 'block';
});
var lastMsg = '';
document.getElementById('orderForm').addEventListener('submit', function(e){
  e.preventDefault();
  var name = document.getElementById('fName').value.trim();
  var svc = document.getElementById('fService').value;
  var msg = document.getElementById('fMsg').value.trim();
  lastMsg = T('msgIntro') + '\n' + T('fName') + ': ' + name + '\n' + T('fService') + ': ' + svc + (msg ? '\n' + T('fMsg') + ': ' + msg : '');
  var out = document.getElementById('msgOut');
  out.textContent = lastMsg;
  out.classList.add('show');
  document.getElementById('copyBtn').style.display = '';
});
document.getElementById('copyBtn').addEventListener('click', function(){
  var btn = this;
  function done(){ var old = btn.textContent; btn.textContent = T('copied'); setTimeout(function(){ btn.textContent = old; },1600); }
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(lastMsg).then(done).catch(done); }
  else {
    var ta = document.createElement('textarea'); ta.value = lastMsg; document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); }catch(e){}
    document.body.removeChild(ta); done();
  }
});

/* ============ SETTINGS (gear panel) ============ */
var SETTINGS_KEY = 'abdalzyzSettings';
var FONT_NAMES = {
  ar:{cairo:'كايرو',tajawal:'تجوّل',readex:'ريدكس برو',almarai:'المراعي'},
  en:{cairo:'Cairo',tajawal:'Tajawal',readex:'Readex Pro',almarai:'Almarai'}
};
var COLOR_NAMES = {
  ar:{blue:'أزرق',purple:'بنفسجي',green:'أخضر',orange:'برتقالي',pink:'وردي'},
  en:{blue:'Blue',purple:'Purple',green:'Green',orange:'Orange',pink:'Pink'}
};
var siteSettings = {
  theme: document.documentElement.getAttribute('data-theme') || 'light',
  color: document.documentElement.getAttribute('data-color') || 'blue',
  font: document.documentElement.getAttribute('data-font') || 'cairo'
};
function saveSettings(){ try{ localStorage.setItem(SETTINGS_KEY, JSON.stringify(siteSettings)); }catch(e){} }
function applySettings(){
  document.documentElement.setAttribute('data-theme', siteSettings.theme);
  document.documentElement.setAttribute('data-color', siteSettings.color);
  document.documentElement.setAttribute('data-font', siteSettings.font);
  syncSettingsUI();
}
function syncSettingsUI(){
  document.querySelectorAll('[data-theme-opt]').forEach(function(b){
    b.classList.toggle('on', b.getAttribute('data-theme-opt') === siteSettings.theme);
  });
  document.querySelectorAll('[data-color-opt]').forEach(function(b){
    var c = b.getAttribute('data-color-opt');
    b.classList.toggle('on', c === siteSettings.color);
    if(COLOR_NAMES[lang] && COLOR_NAMES[lang][c]) b.setAttribute('aria-label', COLOR_NAMES[lang][c]);
  });
  var sel = document.getElementById('fontSelect');
  if(sel){
    sel.innerHTML = Object.keys(FONT_NAMES.ar).map(function(k){
      return '<option value="' + k + '">' + FONT_NAMES[lang][k] + '</option>';
    }).join('');
    sel.value = siteSettings.font;
    sel.setAttribute('aria-label', T('setFont'));
  }
  var gear = document.getElementById('gearBtn');
  if(gear){ gear.title = T('setTitle'); gear.setAttribute('aria-label', T('setTitle')); }
}
var settingsWrap = document.getElementById('settingsWrap');
function openSettings(){ settingsWrap.classList.add('open'); syncSettingsUI(); }
function closeSettings(){ settingsWrap.classList.remove('open'); }
document.getElementById('gearBtn').addEventListener('click', openSettings);
document.getElementById('settingsClose').addEventListener('click', closeSettings);
settingsWrap.addEventListener('click', function(e){ if(e.target === settingsWrap) closeSettings(); });
document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeSettings(); });
document.querySelectorAll('[data-theme-opt]').forEach(function(b){
  b.addEventListener('click', function(){ siteSettings.theme = b.getAttribute('data-theme-opt'); applySettings(); saveSettings(); });
});
document.querySelectorAll('[data-color-opt]').forEach(function(b){
  b.addEventListener('click', function(){ siteSettings.color = b.getAttribute('data-color-opt'); applySettings(); saveSettings(); });
});
document.getElementById('fontSelect').addEventListener('change', function(){ siteSettings.font = this.value; applySettings(); saveSettings(); });
applySettings();

/* ============ INIT ============ */
applyLang();
