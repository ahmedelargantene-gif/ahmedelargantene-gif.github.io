
var I='assets/img/',V='assets/videos/';
function $(id){return document.getElementById(id)||{}}
var T={
all_proj:{en:'View all projects',ar:'شاهد كل المشاريع'},back:{en:'← All projects',ar:'← كل المشاريع'},nf:{en:'Project not found.',ar:'المشروع غير موجود.'},
s5h:{en:'AI, automation and robotics',ar:'الذكاء الاصطناعي والأتمتة والروبوتات'},s5p:{en:'Engineering projects that combine software with sensors, vision and machines.',ar:'مشاريع هندسية تجمع بين البرمجيات والحساسات والرؤية الحاسوبية والآلات.'},
n_feat:{en:'Featured',ar:'أبرز الأعمال'},n_ind:{en:'Industries',ar:'القطاعات'},n_demos:{en:'Live demos',ar:'عروض مباشرة'},b_demo:{en:'Try live demos',ar:'جرّب العروض المباشرة'},s1n:{en:'01 Featured',ar:'01 أبرز الأعمال'},s1h:{en:'Selected projects',ar:'مشاريع مختارة'},s1p:{en:'Six products built, launched and in use, from a real-estate system to an AI health app.',ar:'ستة منتجات مبنية ومُطلقة وتعمل فعليًا، من نظام عقارات حتى تطبيق صحي بالذكاء الاصطناعي.'},s2n:{en:'02 Industries',ar:'02 القطاعات'},s2h:{en:'Solutions for your industry',ar:'حلول لقطاعك'},s2p:{en:'Pick your field to see what we have built for it.',ar:'اختر مجالك لترى ما نفذناه فيه.'},s3n:{en:'03 Live demos',ar:'03 عروض مباشرة'},s3h:{en:'Try our systems yourself',ar:'جرّب أنظمتنا بنفسك'},s3p:{en:'Open a working copy with sample data. Nothing you change is saved, so click anywhere.',ar:'افتح نسخة تعمل ببيانات تجريبية. لا يُحفظ أي تعديل تقوم به، فجرّب كما تشاء.'},s4n:{en:'04 All projects',ar:'04 كل المشاريع'},s4h:{en:'Everything we have built',ar:'كل ما نفذناه'},s4p:{en:'Choose a category, then select a project to see details. Systems with real customer data show screenshots with sensitive details blurred.',ar:'اختر تصنيفًا ثم اضغط على أي مشروع لعرض تفاصيله. الأنظمة التي تحتوي على بيانات عملاء حقيقية تظهر بلقطات شاشة مع إخفاء البيانات الحساسة.'},s5n:{en:'05 AI and robotics',ar:'05 الذكاء الاصطناعي والروبوتات'},s6n:{en:'06 Services',ar:'06 الخدمات'},s6h:{en:'What we do',ar:'ما نقدمه'},s6p:{en:'Design, engineering and support under one roof.',ar:'التصميم والتطوير والدعم الفني في مكان واحد.'},s7n:{en:'08 How we work',ar:'08 طريقة العمل'},s7h:{en:'From idea to a live product',ar:'من الفكرة إلى منتج يعمل'},
n_price:{en:'Prices',ar:'الأسعار'},
s8n:{en:'07 Prices',ar:'07 الأسعار'},s8h:{en:'Clear starting prices',ar:'أسعار واضحة تبدأ من هنا'},s8p:{en:'These are average market prices in Egypt, shown as starting prices. The final price is always set after we understand your project details, in a written quote after a free consultation.',ar:'هذه متوسطات أسعار السوق المصري، معروضة كأسعار بداية. السعر النهائي يتحدد دائمًا بعد فهم تفاصيل مشروعك، في عرض سعر مكتوب بعد استشارة مجانية.'},
s8m:{en:'Support, hosting and domain are priced separately per project. Larger scopes, such as enterprise systems and full mobile apps, are quoted after we understand your requirements.',ar:'الدعم والاستضافة والدومين يُحسبون منفصلين لكل مشروع. النطاقات الأكبر، مثل الأنظمة المؤسسية والتطبيقات الكاملة، تُسعَّر بعد فهم متطلباتك.'},
pr_from:{en:'From',ar:'تبدأ من'},pr_egp:{en:'EGP',ar:'جنيه'},pr_cta:{en:'Ask about this package',ar:'اسأل عن هذه الباقة'},open_demo:{en:'Open demo',ar:'افتح العرض'},dl:{en:'Download for Android',ar:'تحميل للأندرويد'},see_work:{en:'See projects',ar:'شاهد المشاريع'},more_w:{en:'View details',ar:'عرض التفاصيل'},n_services:{en:'Services',ar:'الخدمات'},n_work:{en:'Our work',ar:'أعمالنا'},n_ai:{en:'AI and robotics',ar:'الذكاء الاصطناعي والروبوتات'},n_process:{en:'How we work',ar:'طريقة العمل'},n_contact:{en:'Contact us',ar:'تواصل معنا'},
n_home:{en:'Home',ar:'الرئيسية'},n_cases:{en:'Case studies',ar:'دراسات حالة'},n_teachers:{en:'For teachers',ar:'للمدرسين'},
f_about:{en:'Software and AI company. We build the systems businesses run on every day.',ar:'شركة برمجيات وذكاء اصطناعي. نبني الأنظمة التي تعتمد عليها الشركات في عملها اليومي.'},
f_team_h:{en:'Team',ar:'الفريق'},f_contact_h:{en:'Contact',ar:'تواصل'},f_rights:{en:'All rights reserved.',ar:'جميع الحقوق محفوظة.'},
s9n:{en:'07 Why us',ar:'07 لماذا نحن'},s9h:{en:'Why companies work with us',ar:'لماذا يعمل العملاء معنا'},s9p:{en:'One team from the first idea to the running system, and a product you own completely.',ar:'فريق واحد من الفكرة الأولى حتى تشغيل النظام، ومنتج تملكه بالكامل.'},
wy1h:{en:'One team, no middlemen',ar:'فريق واحد بدون وسطاء'},wy1p:{en:'Design, development and support all in-house, so nothing is lost between hands.',ar:'التصميم والتطوير والدعم كلهم عندنا، فما يضيع شيء بين الأيدي.'},
wy2h:{en:'Clear stages',ar:'مراحل واضحة'},wy2p:{en:'You see the screens and the plan before we build, then follow the progress week by week.',ar:'ترى الشاشات والخطة قبل البناء، ثم تتابع التقدم أسبوعًا بأسبوع.'},
wy3h:{en:'You own everything',ar:'تملك كل شيء'},wy3p:{en:'The code, the domain and the accounts are in your name, with a dashboard to run the system yourself.',ar:'الكود والدومين والحسابات باسمك، مع لوحة تحكم لتدير النظام بنفسك.'},
wy4h:{en:'Support after launch',ar:'دعم بعد الإطلاق'},wy4p:{en:'We train your team and stay available after the system goes live.',ar:'ندرب فريقك ونبقى متاحين بعد تشغيل النظام.'},
st_p:{en:'projects built and launched',ar:'مشروع تم بناؤه وإطلاقه'},st_i:{en:'industries served',ar:'قطاع نخدمه'},st_c:{en:'project categories',ar:'تصنيف للمشاريع'},st_l:{en:'every project ships in both',ar:'كل مشروع بالعربي والإنجليزي'},
s10n:{en:'09 Contact',ar:'09 تواصل'},ct_h:{en:'Talk to us',ar:'تواصل معنا'},ct_p:{en:'Call, message or follow us. We reply to every message as soon as we can.',ar:'اتصل أو راسلنا أو تابعنا. نرد على كل رسالة في أسرع وقت.'},
ct_phone_l:{en:'Phone',ar:'الهاتف'},ct_call:{en:'Call now',ar:'اتصل الآن'},ct_wa_v:{en:'Message us directly',ar:'راسلنا مباشرة'},ct_wa_b:{en:'Open WhatsApp',ar:'افتح واتساب'},
ct_fb_v:{en:'News, projects and updates',ar:'أخبار ومشاريع وتحديثات'},ct_fb_b:{en:'Open Facebook',ar:'افتح فيسبوك'},ct_fl_v:{en:'Hire us on Freelancer',ar:'تعامل معنا على فريلانسر'},ct_fl_b:{en:'Open Freelancer',ar:'افتح فريلانسر'},ct_kf_v:{en:'Hire us on Kafiil',ar:'تعامل معنا على كفيل'},ct_kf_b:{en:'Open Kafiil',ar:'افتح كفيل'},
ct_loc_l:{en:'Location',ar:'الموقع'},ct_loc_v:{en:'Alexandria, Egypt. We work with clients across Egypt and the Gulf.',ar:'الإسكندرية، مصر. نعمل مع عملاء في مصر والخليج.'},ct_team_l:{en:'Team',ar:'الفريق'},

eyebrow:{en:'Software and AI company in Alexandria, Egypt',ar:'شركة برمجيات وذكاء اصطناعي في الإسكندرية، مصر'},
h1:{en:'We build software and AI that move your business forward',ar:'نبني برمجيات وحلول ذكاء اصطناعي تدفع عملك للأمام'},
lead:{en:'Future Tech designs, builds and runs business systems, web platforms, mobile apps and AI solutions. One team takes your project from idea to a live product.',ar:'فيوتشر تك تصمم وتبني وتشغّل أنظمة الأعمال والمنصات والتطبيقات وحلول الذكاء الاصطناعي. فريق واحد ينقل مشروعك من الفكرة إلى منتج يعمل على الإنترنت.'},
b_work:{en:'See our work',ar:'شاهد أعمالنا'},b_start:{en:'Start a project',ar:'ابدأ مشروعك'},




c_h:{en:'Have a project in mind?',ar:'عندك مشروع في بالك؟'},c_p:{en:'Tell us what your business needs. We reply with a clear plan and price.',ar:'احكِ لنا ما يحتاجه عملك، وسنرد عليك بخطة واضحة وسعر.'},c_b:{en:'Message us on WhatsApp',ar:'راسلنا على واتساب'},
f_loc:{en:'Alexandria, Egypt',ar:'الإسكندرية، مصر'},f_wa:{en:'WhatsApp',ar:'واتساب'},f_team:{en:'Team:',ar:'فريق العمل:'},
all:{en:'All',ar:'الكل'},details:{en:'View details',ar:'عرض التفاصيل'},tryd:{en:'Try the demo',ar:'جرب الديمو'},watch:{en:'Watch demo',ar:'شاهد العرض'},src:{en:'Source code',ar:'الكود المصدري'},close:{en:'Close',ar:'إغلاق'},
st_prod:{en:'Production',ar:'نسخة إنتاج'},st_demo:{en:'Demo (sample data)',ar:'نسخة تجريبية (بيانات وهمية)'},st_both:{en:'Production + demo',ar:'إنتاج + تجريبي'},st_priv:{en:'Private',ar:'خاص'},vsoon:{en:'Video walkthrough: coming soon',ar:'فيديو الشرح: قريبًا'},
privd:{en:'Private system with real data. Screenshots only.',ar:'نظام خاص ببيانات حقيقية. لقطات شاشة فقط.'},
demo:{en:'Private demo on request',ar:'عرض خاص عند الطلب'},
empty_t:{en:'We build company websites for businesses in every field. Tell us about your company and we will show you a plan and a design.',ar:'نصمم مواقع شركات لمختلف المجالات. احكِ لنا عن شركتك وسنعرض عليك خطة وتصميمًا.'},empty_b:{en:'Ask about a company website',ar:'اسأل عن موقع لشركتك'},
bar_demo:{en:'Demo video',ar:'فيديو توضيحي'},bar_shots:{en:'Screenshots',ar:'لقطات شاشة'},bar_over:{en:'Overview',ar:'نظرة عامة'}
};
var SV=[
['AI',{en:'AI solutions',ar:'حلول الذكاء الاصطناعي'},{en:'Assistants and agents that do real work inside your business, not just chat.',ar:'مساعدون ووكلاء يؤدون عملًا حقيقيًا داخل شركتك، وليس مجرد محادثة.'},{en:['AI assistants that answer from your own data','Document, image and voice analysis','Smart agents that take over repetitive team tasks'],ar:['مساعدون يجيبون من بياناتك أنت','تحليل المستندات والصور والصوت','وكلاء أذكياء يتولون مهام الفريق المتكررة']}],
['ERP',{en:'Business systems',ar:'أنظمة الأعمال'},{en:'Systems that run the daily operation: sales, stock, accounts and reports.',ar:'أنظمة تدير التشغيل اليومي: البيع والمخزون والحسابات والتقارير.'},{en:['ERP, point of sale and inventory','Accounts, payroll and treasury','Users, permissions and clear reports'],ar:['أنظمة ERP ونقاط بيع ومخزون','حسابات ورواتب وخزينة','مستخدمون وصلاحيات وتقارير واضحة']}],
['WEB',{en:'Web platforms and websites',ar:'المنصات والمواقع'},{en:'Company sites, stores and platforms that load fast and grow with you.',ar:'مواقع شركات ومتاجر ومنصات سريعة التحميل تنمو معك.'},{en:['Company websites in Arabic and English','Online stores and marketplaces','Learning, booking and ticketing platforms'],ar:['مواقع شركات بالعربي والإنجليزي','متاجر إلكترونية وأسواق','منصات تعليم وحجز وتذاكر']}],
['APP',{en:'Mobile apps',ar:'تطبيقات الموبايل'},{en:'Android apps with a real backend, notifications and an admin panel.',ar:'تطبيقات أندرويد بخادم حقيقي وإشعارات ولوحة تحكم.'},{en:['Android apps with accounts and notifications','Admin panel to manage users and content','Works on phone, tablet and web'],ar:['تطبيقات أندرويد بحسابات وإشعارات','لوحة تحكم لإدارة المستخدمين والمحتوى','تعمل على الموبايل والتابلت والويب']}],
['BOT',{en:'Automation',ar:'الأتمتة'},{en:'Remove the repeated work and catch errors before your customers see them.',ar:'نلغي العمل المتكرر ونكتشف الأخطاء قبل أن يراها عملاؤك.'},{en:['Workflows between the tools you already use','Automated testing for web and API','Reports and alerts that run on their own'],ar:['سير عمل بين الأدوات التي تستخدمها','اختبارات آلية للويب وواجهات API','تقارير وتنبيهات تعمل وحدها']}],
['IoT',{en:'Embedded and robotics',ar:'الأنظمة المدمجة والروبوتات'},{en:'Robots and devices built on ESP32 and Raspberry Pi, with vision and control.',ar:'روبوتات وأجهزة مبنية على ESP32 وRaspberry Pi مع رؤية حاسوبية وتحكم.'},{en:['Robots and devices with sensors','Computer vision and image processing','Firmware plus a control app or website'],ar:['روبوتات وأجهزة بحساسات','رؤية حاسوبية ومعالجة صور','برمجة مدمجة مع تطبيق أو موقع تحكم']}]];
var PR=[
{i:'LP',n:{en:'Landing page',ar:'صفحة هبوط'},p:'10,000',l:{en:['One page that sells one service or product','WhatsApp and contact buttons built in','Ready in about one week'],ar:['صفحة واحدة تسوّق خدمة أو منتجًا واحدًا','أزرار واتساب وتواصل مدمجة','جاهزة في حوالي أسبوع واحد']},wa:'Hello%20Future%20Tech%2C%20I%20need%20a%20landing%20page'},
{i:'WEB',n:{en:'Company website',ar:'موقع شركة'},p:'30,000',l:{en:['5 to 10 pages in Arabic and English','Dashboard to edit your content yourself','Basic search-engine setup (SEO)'],ar:['من 5 إلى 10 صفحات بالعربي والإنجليزي','لوحة تحكم لتعديل المحتوى بنفسك','تهيئة أساسية لمحركات البحث (SEO)']},wa:'Hello%20Future%20Tech%2C%20I%20need%20a%20company%20website'},
{i:'SHOP',n:{en:'Online store',ar:'متجر إلكتروني'},p:'65,000',l:{en:['Products, cart and online payment','Shipping and order management','Coupons, reports and admin panel'],ar:['منتجات وسلة ودفع إلكتروني','شحن وإدارة الطلبات','كوبونات وتقارير ولوحة تحكم']},wa:'Hello%20Future%20Tech%2C%20I%20need%20an%20online%20store'},
{i:'ERP',n:{en:'Custom business system',ar:'نظام إدارة مخصص'},p:'180,000',l:{en:['ERP, point of sale, inventory and accounts','Users, permissions and reports','Priced by modules and scope'],ar:['ERP ونقاط بيع ومخزون وحسابات','مستخدمون وصلاحيات وتقارير','يُسعَّر حسب الوحدات والنطاق']},wa:'Hello%20Future%20Tech%2C%20I%20need%20a%20custom%20business%20system'},
{i:'APP',n:{en:'Mobile app',ar:'تطبيق موبايل'},p:'220,000',l:{en:['Android app with backend and user accounts','Notifications and admin panel','iOS and online payment priced by scope'],ar:['تطبيق أندرويد بخادم وحسابات مستخدمين','إشعارات ولوحة تحكم','iOS والدفع الإلكتروني يُسعَّران حسب النطاق']},wa:'Hello%20Future%20Tech%2C%20I%20need%20a%20mobile%20app'},
{i:'AI',n:{en:'AI and automation',ar:'ذكاء اصطناعي وأتمتة'},q:{en:'Custom quote',ar:'سعر خاص'},l:{en:['AI assistants and smart agents for your team','Workflow and testing automation','Priced after a free technical session'],ar:['مساعدون ووكلاء أذكياء لفريقك','أتمتة سير العمل والاختبارات','يُسعَّر بعد جلسة فنية مجانية']},wa:'Hello%20Future%20Tech%2C%20I%20need%20an%20AI%20solution'}];
var FOCUS=[{en:'Custom software',ar:'برمجيات مخصصة'},{en:'AI solutions',ar:'حلول ذكاء اصطناعي'},{en:'Business systems',ar:'أنظمة أعمال'},{en:'Web platforms',ar:'منصات ويب'},{en:'Mobile apps',ar:'تطبيقات'},{en:'Automation',ar:'أتمتة'}];
var STEPS=[[{en:'Understand',ar:'الفهم'},{en:'We learn your business, your users and what the system must do.',ar:'نتعرف على عملك ومستخدميك وما يجب أن يؤديه النظام.'}],
[{en:'Design',ar:'التصميم'},{en:'You see the screens and the plan before we build.',ar:'ترى الشاشات والخطة قبل أن نبدأ البناء.'}],
[{en:'Build',ar:'التطوير'},{en:'We develop in clear stages and show you progress as we go.',ar:'نطور على مراحل واضحة ونعرض لك التقدم أولًا بأول.'}],
[{en:'Launch and support',ar:'الإطلاق والدعم'},{en:'We deploy online, train your team and stay available after launch.',ar:'ننشر النظام على الإنترنت وندرب فريقك ونبقى بجانبك بعد الإطلاق.'}]];
var IND=[
['realestate','systems','realestate',{en:'Real estate',ar:'العقارات'},{en:'Manage units, owners, tenants, contracts and collections in one system.',ar:'إدارة الوحدات والملاك والمستأجرين والعقود والتحصيل في نظام واحد.'}],
['retail','systems','retail',{en:'Retail and trade',ar:'التجزئة والتجارة'},{en:'Point of sale, branches, stock, attendance and reports.',ar:'نقاط بيع وفروع ومخزون وحضور وتقارير.'}],
['edu','platforms','education',{en:'Education',ar:'التعليم'},{en:'Courses, recorded lectures, exams and progress tracking.',ar:'كورسات ومحاضرات مسجلة واختبارات ومتابعة تقدم.'}],
['health','apps','health',{en:'Health',ar:'الصحة'},{en:'Apps that analyze scans and send a draft report to a doctor.',ar:'تطبيقات تحلل الأشعة وترسل مسودة تقرير إلى الطبيب.'}],
['events','platforms','events',{en:'Events and tickets',ar:'الفعاليات والتذاكر'},{en:'Event listings, booking and QR tickets for organizers.',ar:'عرض الفعاليات والحجز وتذاكر QR للمنظمين.'}],
['shop','platforms','ecommerce',{en:'Online stores',ar:'المتاجر الإلكترونية'},{en:'Marketplaces with stores, products, coupons and orders.',ar:'أسواق إلكترونية بمتاجر ومنتجات وكوبونات وطلبات.'}]];
var DEMOS=[
{n:{en:'Aqarix',ar:'عقاركس'},k:{en:'Real estate system',ar:'نظام عقارات'},img:'poster-aqarix.jpg',u:'https://aqarix-demo.vercel.app'},
{n:{en:'Lamma',ar:'لمة'},k:{en:'Online marketplace',ar:'سوق إلكتروني'},img:'lamma-home.jpg',u:'https://lamma-redesign.vercel.app'},
{n:{en:'Axis ERP: Supermarket',ar:'أكسيس: سوبر ماركت'},k:{en:'Retail demo, sample data',ar:'نسخة تجريبية لسوبر ماركت'},img:'poster-axis-supermarket.jpg',u:'https://retail-supermarket-demo.vercel.app'},
{n:{en:'Axis ERP: Cafe',ar:'أكسيس: كافيه'},k:{en:'Cafe demo, sample data',ar:'نسخة تجريبية لكافيه'},img:'axis-home.jpg',u:'https://retail-cafe-demo.vercel.app'},
{n:{en:'Nike Concept',ar:'نايكي (تصميم مفاهيمي)'},k:{en:'Concept store, fake data',ar:'متجر مفاهيمي ببيانات وهمية'},img:'nike-home.jpg',u:'https://nike-concept-rouge.vercel.app'},
{n:{en:'Pharaoh',ar:'الفرعون'},k:{en:'3D game',ar:'لعبة ثلاثية الأبعاد'},img:'poster-pharaoh.jpg',u:'https://pharaoh-game-production.up.railway.app/'}];
var FEAT=['aqarix','masar','aidoctor','tazkarna','lamma','axis'];
var CATS=[
{id:'systems',n:{en:'Systems',ar:'الأنظمة'},subs:[['realestate',{en:'Real estate',ar:'عقارات'}],['restaurants',{en:'Restaurants and cafes',ar:'مطاعم وكافيهات'}],['retail',{en:'Retail',ar:'تجزئة'}],['trade',{en:'Trading and industry',ar:'تجارة وصناعة'}],['multi',{en:'Multi-business',ar:'أنشطة متعددة'}]]},
{id:'platforms',n:{en:'Platforms',ar:'المنصات'},subs:[['education',{en:'Education',ar:'تعليم'}],['ecommerce',{en:'E-commerce',ar:'تجارة إلكترونية'}],['events',{en:'Events',ar:'فعاليات'}],['community',{en:'Community',ar:'مجتمعات'}],['ai',{en:'AI platforms',ar:'منصات ذكاء اصطناعي'}]]},
{id:'websites',n:{en:'Company websites',ar:'مواقع الشركات'},subs:[]},
{id:'apps',n:{en:'Apps',ar:'التطبيقات'},subs:[['health',{en:'Health',ar:'صحة'}],['games',{en:'Games',ar:'ألعاب'}]]}];
var P=[
{id:'masar',c:'platforms',s:'education',t:'Masar',k:{en:'Online learning platform',ar:'منصة تعليم إلكتروني'},
 d:{en:'An Arabic learning platform where students follow a clear path, lesson by lesson, from the basics to a final project.',ar:'منصة تعليمية عربية يسير فيها الطالب في مسار واضح درسًا بعد درس، من الأساسيات حتى المشروع النهائي.'},
 l:{en:['Recorded lectures with protected video player','Instant-graded exams after every lecture','Step-by-step learning path with progress tracking','Admin panel to publish courses, lectures and exams'],ar:['محاضرات مسجلة بمشغل فيديو محمي','اختبارات تُصحح فورًا بعد كل محاضرة','مسار تعلم متدرج مع متابعة التقدم','لوحة إدارة لنشر الكورسات والمحاضرات والاختبارات']},
 tg:['Next.js','Supabase'],st:'prod',live:'https://masar-delta-five.vercel.app/',ll:{en:'Open platform',ar:'افتح المنصة'},vid:'masar.mp4',poster:'poster-masar.jpg'},
{id:'aqarix',c:'systems',s:'realestate',t:'Aqarix',k:{en:'Real estate management system',ar:'نظام إدارة عقارات'},
 d:{en:'A complete system for real estate companies, plus a public website that lists the company units. Buyers filter by type, area and price, open a unit and apply for it online in a minute.',ar:'نظام متكامل لشركات العقارات، ومعه موقع عام يعرض وحدات الشركة. العميل يفلتر بالنوع والمنطقة والسعر، يفتح الوحدة، ويقدّم طلبًا عليها أونلاين في دقيقة.'},
 l:{en:['Properties, units, projects and clients','Sales, accounts, contracts and installments','Smart import of existing data','Branches and permissions per employee','Public units website with filters and an online application'],ar:['العقارات والوحدات والمشاريع والعملاء','المبيعات والحسابات والعقود والأقساط','استيراد ذكي للبيانات الحالية','فروع وصلاحيات لكل موظف','موقع وحدات عام بفلاتر وطلب أونلاين على الوحدة']},
 tg:['Multi-company','Reports','Units website'],st:'prod',demo:'https://aqarix-demo.vercel.app',live:'https://aqarix.vercel.app/',ll:{en:'System login',ar:'دخول النظام'},
 lk:[{u:'https://aqarix-site.vercel.app',n:{en:'Units website',ar:'موقع الوحدات'}}],
 vid:'aqarix.mp4',poster:'poster-aqarix.jpg',
 im:[['aq-dash',{en:'Dashboard with sample data',ar:'لوحة التحكم ببيانات تجريبية'}],['aq-props',{en:'Properties and units',ar:'العقارات والوحدات'}],['aq-money',{en:'Accounts and collections',ar:'الحسابات والتحصيل'}]]},
{id:'aidoctor',c:'apps',s:'health',t:'AI Doctor',k:{en:'Health app with AI assistant',ar:'تطبيق صحي بمساعد ذكي'},
 d:{en:'AI Doctor for Android: sign up and sign in, chest X-ray and lab analysis with AI on the phone itself, a medical assistant in Arabic and English, a doctors directory and finding the nearest doctor, a doctor portal, reminders and vital measurements, and an admin panel.',ar:'تطبيق AI Doctor لأندرويد: تسجيل ودخول، تحليل أشعة الصدر والتحاليل بالذكاء الاصطناعي على الموبايل نفسه، مساعد طبي بالعربي والإنجليزي، دليل أطباء والبحث عن أقرب دكتور، بوابة للأطباء، تذكيرات وقياسات حيوية، ولوحة إدارة.'},
 l:{en:['X-ray and lab analysis with a report sent to a doctor','Medical AI assistant and doctors directory','Medicine information, nearby pharmacies and pulse measurement','Health tracking, emergency screen and reports','Admin portal to approve doctors and a doctor portal to review cases'],ar:['تحليل الأشعة والتحاليل مع تقرير يصل للطبيب','مساعد طبي بالذكاء الاصطناعي ودليل الأطباء','معلومات الأدوية وأقرب الصيدليات وقياس النبض','متابعة الصحة وشاشة طوارئ وتقارير','بوابة إدارة لاعتماد الأطباء وبوابة للطبيب لمراجعة الحالات']},
 tg:['Mobile app','AI'],st:'prod',live:'https://ai-doctor-eg.vercel.app/',ll:{en:'Open app',ar:'افتح التطبيق'},
 dl:{u:'downloads/ai-doctor.apk',s:'478 KB',n:{en:'Download for Android',ar:'تحميل للأندرويد'}},
 note:{en:'Guidance only, never a replacement for a doctor.',ar:'إرشادي فقط ولا يغني عن الطبيب.'},
 vid:'ai-doctor.mp4',poster:'poster-ai-doctor.jpg'},
{id:'pharaoh',c:'apps',s:'games',t:{en:'Pharaoh',ar:'الفرعون'},k:{en:'3D online game',ar:'لعبة ثلاثية الأبعاد أونلاين'},
 d:{en:'A 3D game set in ancient Egypt: build the pyramid, solve the puzzles and compete with other teams, each player with a team, a character and a role.',ar:'لعبة ثلاثية الأبعاد في مصر القديمة: ابنِ الهرم، حل الألغاز، ونافس فرقًا أخرى، ولكل لاعب فريق وشخصية ودور.'},
 l:{en:['3D world with pyramids, temples and the desert','Teams of five, a lobby, six characters and a store','Horse riding and an inventory of weapons and shields','Build and puzzle mode, and a battle mode','Accounts that keep your team, kingdom and purchases','Plays in the browser and installs as an Android app'],ar:['عالم ثلاثي الأبعاد بأهرامات ومعابد وصحراء','فرق من 5 لاعبين ولوبي و6 شخصيات ومتجر','ركوب الحصان ومخزون من الأسلحة والدروع','وضع البناء والألغاز ووضع المعركة','حسابات تحفظ فريقك ومملكتك ومشترياتك','تعمل من المتصفح وتُثبَّت كتطبيق أندرويد']},
 tg:['3D','Multiplayer','Android'],st:'prod',live:'https://pharaoh-game-production.up.railway.app/',ll:{en:'Play the game',ar:'العب اللعبة'},
 dl:{u:'downloads/pharaoh.apk',s:'200 KB',n:{en:'Download for Android',ar:'تحميل للأندرويد'}},
 poster:'poster-pharaoh.jpg',im:[['pharaoh-game',{en:'Inside the game',ar:'داخل اللعبة'}]],
 note:{en:'Plays in the browser. The Android file is the same game, installed on the phone.',ar:'تُلعب من المتصفح. ملف الأندرويد هو نفس اللعبة، يُثبَّت على الموبايل.'}},
{id:'tazkarna',c:'platforms',s:'events',t:'Tazkarna',k:{en:'Event and match ticketing platform',ar:'منصة حجز تذاكر الفعاليات والمباريات'},
 d:{en:'A platform for finding events and matches and booking tickets, with QR tickets delivered instantly and tools for organizers. Built for the Saudi market in Arabic and English.',ar:'منصة للبحث عن الفعاليات والمباريات وحجز التذاكر، مع تذكرة QR تصل فورًا وأدوات للمنظمين. مبنية للسوق السعودي بالعربي والإنجليزي.'},
 l:{en:['Matches page with league and city filters and match cards','Search events by city and category','QR ticket delivered to the phone','Organizer accounts, ticket tracking and gate scanner','Admin dashboard with commissions and settlements','Arabic and English'],ar:['صفحة مباريات بفلاتر للبطولة والمدينة وكروت للمباريات','بحث عن الفعاليات حسب المدينة والتصنيف','تذكرة QR تصل على الهاتف','حسابات للمنظمين ومتابعة التذاكر وماسح للبوابة','لوحة إدارة بالعمولات والتسويات','عربي وإنجليزي']},
 tg:['Tickets','QR codes','Matches'],st:'demo',note:{en:'Test payments only. Sample events and matches.',ar:'دفع تجريبي فقط. فعاليات ومباريات تجريبية.'},live:'https://tazkarna.vercel.app/',ll:{en:'Open platform',ar:'افتح المنصة'},im:[['tz-matches-en',{en:'Matches page',ar:'صفحة المباريات (إنجليزي)'},'en'],['tz-matches-ar',{en:'Matches page (Arabic)',ar:'صفحة المباريات'},'ar'],['tazkarna',{en:'Home page',ar:'الصفحة الرئيسية'}]],vid:'tazkarna.mp4',poster:'poster-tazkarna.jpg'},
{id:'dwos',c:'platforms',s:'ai',t:'Digital Workforce OS',k:{en:'AI employees for businesses',ar:'موظفون بالذكاء الاصطناعي للشركات'},
 d:{en:'A platform that gives a company a team of AI employees, each with a defined job, working on content, customer replies and daily planning.',ar:'منصة تمنح الشركة فريقًا من الموظفين الأذكياء، لكل منهم وظيفة محددة، يعملون على المحتوى والرد على العملاء والتخطيط اليومي.'},
 l:{en:['12 AI employees, each for a different job','Daily proposals the owner approves with one tap','Automatic replies to customer messages and comments','Posts and stories for social pages'],ar:['12 موظفًا ذكيًا، لكل واحد وظيفة مختلفة','مقترحات يومية يوافق عليها المالك بضغطة واحدة','ردود تلقائية على رسائل العملاء والتعليقات','منشورات وقصص للصفحات الاجتماعية']},
 tg:['AI','Automation','SaaS'],priv:1,vid:'digital-workforce-os.mp4',poster:'poster-dwos.jpg',note:{en:'Available to companies on request.',ar:'متاح للشركات عند الطلب.'}},
{id:'axis',c:'systems',s:'multi',t:'Axis ERP',k:{en:'Multi-tenant SaaS',ar:'نظام SaaS متعدد الأنشطة'},
 d:{en:'One platform that configures itself for each type of business. Every business gets its own isolated workspace and a 5-day free trial.',ar:'منصة واحدة تتهيأ تلقائيًا لكل نوع نشاط. كل نشاط له مساحة عمل معزولة وتجربة مجانية لمدة 5 أيام.'},
 l:{en:['Point of sale with table map and takeaway','Inventory, customers, suppliers and purchases','Treasury and business reports','Appointment booking for salons and offices','Owner panel to manage subscriptions'],ar:['نقطة بيع بخريطة طاولات وطلبات تيك أواي','المخزون والعملاء والموردون والمشتريات','الخزينة وتقارير النشاط','حجز المواعيد للصالونات والمكاتب','لوحة للمالك لإدارة الاشتراكات']},
 tg:['7+ business types','POS','Inventory'],st:'demo',vid:'axis-erp.mp4',poster:'poster-axis.jpg',vid2:['axis-supermarket.mp4','poster-axis-supermarket.jpg',{en:'Supermarket POS demo',ar:'عرض نقطة بيع السوبر ماركت'}],demo:'https://retail-supermarket-demo.vercel.app',note:{en:'Free 5-day trial. Demos use sample data.',ar:'تجربة مجانية 5 أيام. النسخ التجريبية ببيانات وهمية.'},live:'https://axis-erp-jade.vercel.app/',ll:{en:'Live preview',ar:'معاينة مباشرة'},
 im:[['axis-home',{en:'Landing page',ar:'الصفحة الرئيسية'}],['axis-types',{en:'Supported business types',ar:'أنواع الأنشطة المدعومة'}],['axis-pos',{en:'Point of sale with tables',ar:'نقطة البيع بالطاولات'}],['axis-menu',{en:'Product list',ar:'قائمة المنتجات'}]]},
{id:'bmart',c:'systems',s:'retail',t:'B-Mart',k:{en:'Multi-branch retail system',ar:'نظام متاجر متعددة الفروع'},
 d:{en:'Management system for a clothing store with several branches, built around fast checkout and clear accountability for every shift.',ar:'نظام إدارة لمتجر ملابس متعدد الفروع، مبني على سرعة الكاشير ووضوح المسؤولية في كل وردية.'},
 l:{en:['Barcode-scanner point of sale with returns and discounts','Inventory by size and colour','Staff shifts and attendance records','Expense, payroll and profit reports','Side-by-side branch comparison'],ar:['نقطة بيع بقارئ باركود مع المرتجعات والخصومات','مخزون حسب المقاس واللون','ورديات الموظفين وسجل الحضور','تقارير المصروفات والرواتب والأرباح','مقارنة بين الفروع']},
 tg:['Barcode POS','Multi-branch','Attendance'],priv:1,
 im:[['bmart-pos',{en:'Barcode point of sale',ar:'نقطة البيع بالباركود'}],['bmart-charts',{en:'Sales and purchases',ar:'المبيعات والمشتريات'}],['bmart-dash',{en:'Dashboard (blurred)',ar:'لوحة التحكم (مموّه)'}],['bmart-reports',{en:'Reports (blurred)',ar:'التقارير (مموّه)'}],['bmart-attendance',{en:'Attendance (blurred)',ar:'الحضور (مموّه)'}],['bmart-branches',{en:'Branch comparison (blurred)',ar:'مقارنة الفروع (مموّه)'}]]},
{id:'resto',c:'systems',s:'restaurants',t:{en:'Restaurant management system',ar:'نظام إدارة المطاعم'},k:{en:'Restaurants',ar:'مطاعم'},
 d:{en:'Handles orders, menu and daily numbers for a restaurant.',ar:'يدير الطلبات والمنيو وأرقام اليوم للمطعم.'},
 l:{en:['Ordering by table or takeaway','Menu and sauce management','Invoices, expenses and suppliers','Daily dashboard and user accounts with subscription dates'],ar:['طلبات بالطاولة أو تيك أواي','إدارة المنيو والصوصات','الفواتير والمصروفات والموردون','لوحة يومية وحسابات مستخدمين بتواريخ اشتراك']},
 tg:['POS','Menu','Accounts'],priv:1,
 im:[['potato-orders',{en:'Table ordering',ar:'طلبات الطاولات'}],['potato-menu',{en:'Menu management',ar:'إدارة المنيو'}]]},
{id:'lamma',c:'platforms',s:'ecommerce',t:'Lamma',k:{en:'Multi-vendor marketplace',ar:'سوق إلكتروني متعدد البائعين'},
 d:{en:'A marketplace where every seller has a store and buyers check out once for items from different sellers. Mobile first, in Arabic and English.',ar:'سوق إلكتروني لكل بائع فيه متجره، ويشتري العميل من عدة بائعين في طلب واحد. مصمم للموبايل أولًا بالعربي والإنجليزي.'},
 l:{en:['Unified cart across sellers, cash on delivery','Coupon codes and promotions','Shipping rates per governorate','Wishlist, search and categories','Sellers page and a seller admin panel'],ar:['سلة موحدة بين البائعين والدفع عند الاستلام','أكواد خصم وعروض','أسعار شحن لكل محافظة','المفضلة والبحث والتصنيفات','صفحة بائعي لمّة ولوحة إدارة للبائع']},
 tg:['Next.js','Supabase','Vercel'],st:'both',vid:'lamma.mp4',poster:'poster-lamma.jpg',note:{en:'Store: live version, cash on delivery. Demo: test card checkout, no real payment.',ar:'المتجر: النسخة الفعلية بالدفع عند الاستلام. التجريبي: دفع ببطاقة تجريبية بدون دفع حقيقي.'},demo:'https://lamma-redesign.vercel.app',live:'https://lamma-store.vercel.app/',ll:{en:'Live store',ar:'المتجر الفعلي'},
 im:[['lamma-home',{en:'Home',ar:'الرئيسية'}],['lamma-product',{en:'Product page',ar:'صفحة المنتج'}],['lamma-sellers',{en:'Sellers',ar:'بائعي لمّة'}],['lamma-shipping',{en:'Shipping rates',ar:'أسعار الشحن'}]]},
{id:'mal3aby',c:'platforms',s:'community',t:'Mal3aby',k:{en:'Football community platform',ar:'منصة مجتمع كرة القدم'},
 d:{en:'A social platform for Egyptian football: players, coaches, photographers and pitches in one place.',ar:'منصة اجتماعية لكرة القدم المصرية تجمع اللاعبين والمدربين والمصورين والملاعب في مكان واحد.'},
 l:{en:['Social feed and stories','Leagues and tournaments with team registration and payment proof','Stadium and photographer booking requests','Direct chat with voice notes','Notifications and admin dashboard'],ar:['خلاصة اجتماعية وقصص','دوريات وبطولات مع تسجيل الفرق وإثبات الدفع','طلبات حجز الملاعب والمصورين','محادثة مباشرة مع رسائل صوتية','إشعارات ولوحة إدارة']},
 tg:['Social','Real-time chat','Admin panel'],st:'prod',vid:'mal3aby.mp4',poster:'poster-mal3aby.jpg',live:'https://mal3aby-eight.vercel.app/',ll:{en:'Open platform',ar:'افتح المنصة'},
 im:[['mal-feed',{en:'Home feed',ar:'الصفحة الرئيسية'}],['mal-leagues',{en:'Leagues',ar:'الدوريات'}],['mal-admin',{en:'Admin dashboard',ar:'لوحة الإدارة'}]]},
{id:'sidmc',c:'websites',t:'SIDMC 2027',k:{en:'Exhibition profile website',ar:'موقع البروفايل الرسمي لمعرض'},
 d:{en:'The official profile website for the 8th Saudi International E-commerce and Digital Marketing Exhibition, 6 to 8 January 2027, Jeddah. Arabic, with sections for the exhibition story, sectors, sponsorship packages and booth booking.',ar:'الموقع الرسمي لبروفايل النسخة الثامنة من المعرض السعودي الدولي للتسويق الإلكتروني والتجارة الإلكترونية، من 6 إلى 8 يناير 2027 في جدة. بالعربي، مع أقسام للمسيرة والقطاعات وباقات الرعاية وحجز الأجنحة.'},
 l:{en:['Hero with event date and booking call to action','Journey timeline from the first to the seventh edition','Sectors and sponsorship packages','Booth booking and contact section','Responsive on mobile'],ar:['واجهة بتاريخ المعرض وزر الحجز','مسيرة المعرض من النسخة الأولى للسابعة','القطاعات وباقات الرعاية','حجز الأجنحة وقسم التواصل','متجاوب مع الموبايل']},
 tg:['Company website','Arabic','Responsive'],st:'prod',live:'https://sidmc-2027.vercel.app/',ll:{en:'Open website',ar:'افتح الموقع'},im:[['sidmc-home',{en:'Home page',ar:'الصفحة الرئيسية'}]]},
{id:'nikeconcept',c:'websites',t:'Nike Concept Store',k:{en:'Independent concept redesign, not affiliated with Nike',ar:'تصميم مفاهيمي مستقل، غير تابع لنايكي'},
 d:{en:'A portfolio concept that reimagines a sportswear brand storefront. It is an independent design study, not affiliated with or endorsed by Nike, Inc. All photography is AI-generated and nothing is for sale.',ar:'نموذج أعمال يعيد تخيل متجر علامة رياضية. هذه دراسة تصميم مستقلة وغير تابعة لشركة نايكي ولا معتمدة منها. كل الصور مولدة بالذكاء الاصطناعي ولا يوجد أي منتج للبيع.'},
 l:{en:['Full-screen hero with animated typography','Latest drops grid with quick add and cart counter','Collection feature and animated stats','Membership block and full footer','Responsive down to mobile'],ar:['هيرو بملء الشاشة وكتابة متحركة','شبكة أحدث المنتجات مع إضافة سريعة وعداد للسلة','قسم كوليكشن وإحصائيات متحركة','قسم عضوية وفوتر كامل','متجاوب حتى شاشات الموبايل']},
 tg:['Concept','Design study','Front-end only'],live:'https://nike-concept-rouge.vercel.app',ll:{en:'Open concept site',ar:'افتح موقع النموذج'},st:'demo',vid:'nike-concept.mp4',poster:'poster-nike-concept.jpg',note:{en:'Fake-data sandbox: working cart and checkout, no real payment, nothing for sale',ar:'تجربة ببيانات وهمية: سلة ودفع شغالين من غير دفع حقيقي ولا بيع فعلي'},im:[['nike-home',{en:'Concept home page',ar:'الصفحة الرئيسية للنموذج'}]]},
{id:'bankqa',c:'ai',t:'Bank QA Automation',k:{en:'Test automation and CI/CD',ar:'اختبار آلي وCI/CD'},
 d:{en:'Automated tests for a demo banking application, run by a pipeline that publishes a public report after every push.',ar:'اختبارات آلية لتطبيق بنكي تجريبي، يشغلها خط عمل ينشر تقريرًا عامًا بعد كل رفع للكود.'},
 l:{en:['Browser tests with Playwright and the Page Object Model','Data-driven API tests with pytest and requests','GitHub Actions pipeline with a live HTML report'],ar:['اختبارات المتصفح بـ Playwright ونمط Page Object','اختبارات API مبنية على البيانات بـ pytest','خط عمل GitHub Actions مع تقرير HTML مباشر']},
 tg:['Python','Playwright','pytest','GitHub Actions'],live:'https://ahmedelargantene-gif.github.io/bank-qa-automation/',ll:{en:'Live test report',ar:'تقرير الاختبار المباشر'},
 repo:'https://github.com/ahmedelargantene-gif/bank-qa-automation',panel:[[{en:'UI tests, Playwright',ar:'اختبارات الواجهة، Playwright'},{en:'2 passed',ar:'نجح 2'}],[{en:'API tests, pytest',ar:'اختبارات API، pytest'},{en:'7 passed',ar:'نجح 7'}],[{en:'Pipeline, every push',ar:'خط العمل، عند كل رفع'},{en:'Passing',ar:'ناجح'}]]},
{id:'fire',c:'ai',t:{en:'Firefighting robot',ar:'روبوت إطفاء الحرائق'},k:{en:'Robotics and embedded systems',ar:'روبوتات وأنظمة مدمجة'},
 d:{en:'Fires spread within minutes, and sending a person to deal with one is dangerous. This robot finds a fire and puts it out on its own, so nobody has to be put at risk.',ar:'الحرائق تنتشر في دقائق، وإرسال شخص لإخمادها خطر عليه. هذا الروبوت يكتشف الحريق ويطفئه وحده دون تعريض أحد للخطر.'},lh:{en:'How it works',ar:'طريقة العمل'},
 l:{en:['A flame sensor detects the fire','The robot drives toward the fire automatically','A water pump sprays water onto the flames','Firmware written in embedded C for a fast, dependable response'],ar:['حساس اللهب يكتشف الحريق','يتحرك الروبوت نحو الحريق تلقائيًا','مضخة المياه ترش الماء على النيران','برمجة مدمجة بلغة C لاستجابة سريعة وموثوقة']},
 tg:['Flame sensor','Water pump','Embedded C'],vid:'firefighting-robot.mp4',poster:'poster-fire.jpg'},
{id:'beach',c:'ai',t:{en:'Beach-cleaning robot',ar:'روبوت تنظيف الشواطئ'},k:{en:'Robotics and embedded systems',ar:'روبوتات وأنظمة مدمجة'},
 d:{en:'Waste left on beaches harms the sea and the people who use it. This robot cleans a defined area of sand by itself, with no manual effort.',ar:'المخلفات على الشواطئ تضر بالبحر ومرتاديه. هذا الروبوت ينظف مساحة محددة من الرمال وحده دون مجهود يدوي.'},lh:{en:'How it works',ar:'طريقة العمل'},
 l:{en:['The operator sets the cleaning area through a website','The robot covers the area in a zigzag pattern','Front scoops dig into the sand and lift the waste','Collected waste is dropped into an onboard box'],ar:['المشغّل يحدد منطقة التنظيف من خلال موقع','يغطي الروبوت المنطقة بنمط متعرج','مجارف أمامية تغوص في الرمال وترفع المخلفات','تُفرغ المخلفات في صندوق على الروبوت']},
 tg:['Website control','Zigzag coverage','Embedded'],poster:'poster-beach.jpg',live:'https://beachcleaning.vercel.app/',ll:{en:'Open control website',ar:'افتح موقع التحكم'},vid:'beach-cleaning-robot.mp4'},
{id:'sign',c:'ai',t:{en:'Sign language to speech',ar:'من لغة الإشارة إلى كلام'},k:{en:'AI and Raspberry Pi',ar:'ذكاء اصطناعي وRaspberry Pi'},
 d:{en:'People who are deaf or mute are often not understood by those who do not know sign language. This system recognizes their gestures and turns them into words anyone can read or hear.',ar:'كثيرًا ما لا يفهم الناس لغة الإشارة لدى الصم والبكم. يتعرف هذا النظام على الإشارات ويحولها إلى كلمات يقرؤها أو يسمعها الجميع.'},lh:{en:'How it works',ar:'طريقة العمل'},
 l:{en:['MediaPipe tracks the hand movements of the signer','The system recognizes each gesture and translates it into words','The words are shown on a screen','They are also spoken aloud through a speaker','Runs on a Raspberry Pi'],ar:['MediaPipe يتتبع حركة يدي المتحدث بالإشارة','يتعرف النظام على كل إشارة ويترجمها إلى كلمات','تظهر الكلمات على الشاشة','وتُنطق أيضًا عبر سماعة','يعمل على Raspberry Pi']},
 tg:['MediaPipe','Raspberry Pi','Computer vision'],vid:'sign-language.mp4',poster:'poster-sign.jpg'}
];
var L=(function(){var q=location.search.match(/[?&]lang=(ar|en)/);if(q)return q[1];try{var s=localStorage.getItem('ft-lang');if(s)return s}catch(e){}return /^ar/i.test(navigator.language||'')?'ar':'en'})();
var cat=(['systems','platforms','websites','apps'].indexOf(location.hash.slice(1))>=0)?location.hash.slice(1):'all',sub='all';
function g(o){return typeof o==='string'?o:o[L]}
function B(s){return L==='ar'?s.replace(/[A-Za-z][A-Za-z0-9 .+#\/-]*[A-Za-z0-9]/g,'<bdi>$&</bdi>'):s}
function applyStatic(){
 document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(function(e){var _k=T[e.dataset.t];if(_k)e.textContent=_k[L]});
 $('lang').textContent=L==='ar'?'English':'عربي';
 document.querySelectorAll('nav a').forEach(function(a){if(a.dataset.pg===document.body.dataset.pg)a.classList.add('on')});
 var bt=L==='ar'?'فيوتشر تك':'Future Tech';var pt=document.body.dataset.pt;document.title=pt?T[pt][L]+' | '+bt:(L==='ar'?'فيوتشر تك | شركة برمجيات وذكاء اصطناعي':'Future Tech | Software and AI company');
 $('focus').innerHTML=FOCUS.map(function(x){return'<span>'+g(x)+'</span>'}).join('');
 $('svc').innerHTML=SV.map(function(x){return'<div class="rv in"><i translate="no">'+x[0]+'</i><h3>'+g(x[1])+'</h3><p>'+B(g(x[2]))+'</p>'+(x[3]?'<ul class="l">'+x[3][L].map(function(y){return'<li>'+B(y)+'</li>'}).join('')+'</ul>':'')+'</div>'}).join('');
 
 $('steps').innerHTML=STEPS.map(function(x,i){return'<div><b>'+(L==='ar'?'الخطوة ':'Step ')+(i+1)+'</b><h3>'+g(x[0])+'</h3><p>'+g(x[1])+'</p></div>'}).join('');
}
function stH(p){var k=p.st||(p.priv?'priv':'');if(!k)return'';return'<span class="bdg '+(k==='demo'?'d':k==='priv'?'v':'')+'">'+T['st_'+k][L]+'</span>'}
function tagsH(p){return'<div class="tags" translate="no">'+p.tg.map(function(x){return'<span>'+x+'</span>'}).join('')+'</div>'}
function lisH(p){var a=p.l[L];return a.length?(p.lh?'<div style="font-weight:700;margin-top:14px">'+g(p.lh)+'</div>':'')+'<ul class="l">'+a.map(function(x){return'<li>'+B(x)+'</li>'}).join('')+'</ul>':''}
function linksH(p){var h='';if(p.live||p.repo||p.demo||p.dl||p.lk){h='<div class="links">';if(p.live)h+='<a class="btn p" href="'+p.live+'" target="_blank" rel="noopener">'+g(p.ll)+'</a>';if(p.demo)h+='<a class="btn'+(p.live?'':' p')+'" href="'+p.demo+'" target="_blank" rel="noopener">'+T.tryd[L]+'</a>';if(p.dl)h+='<a class="btn" href="'+p.dl.u+'" download>'+g(p.dl.n||T.dl)+(p.dl.s?' <span style="opacity:.65;font-weight:400">'+p.dl.s+'</span>':'')+'</a>';if(p.lk)h+=p.lk.map(function(x){return'<a class="btn" href="'+x.u+'" target="_blank" rel="noopener">'+g(x.n)+'</a>'}).join('');if(p.repo)h+='<a class="btn" href="'+p.repo+'">'+T.src[L]+'</a>';h+='</div>'}
 if(p.priv||p.note)h+='<div class="priv">'+(p.note?g(p.note):T.privd[L])+'</div>';return h}
function mediaH(p){
 var im=p.im?p.im.slice():null;if(im&&im[0][2])im.sort(function(a,b){return (b[2]===L)-(a[2]===L)});
 var bar=p.live?p.live.replace('https://','').replace(/\/$/,''):(p.vid?T.bar_demo[L]:(im?T.bar_shots[L]:T.bar_over[L]));
 var h='<div class="win"><div class="bar" style="direction:ltr"><i></i><i></i><i></i><em>'+bar+'</em></div>';
 if(im)h+='<div class="shot"><img src="'+I+im[0][0]+'.jpg" alt="'+g(im[0][1])+'"></div>'+(im.length>1?'<div class="th">'+im.map(function(x,i){return'<button type="button" class="'+(i?'':'on')+'" data-s="'+I+x[0]+'.jpg" data-a="'+g(x[1])+'"><img src="'+I+x[0]+'.jpg" alt="'+g(x[1])+'" loading="lazy"></button>'}).join('')+'</div>':'');
 if(im&&p.vid)h+='<div class="shot" style="margin-top:10px"><video controls preload="none" playsinline'+(p.poster?' poster="'+I+p.poster+'"':'')+' src="'+V+p.vid+'"></video></div>';
 else if(p.vid)h+='<div class="shot"><video controls preload="none" playsinline'+(p.poster?' poster="'+I+p.poster+'"':'')+' src="'+V+p.vid+'"></video></div>';
 else if(p.panel)h+='<div class="panel">'+p.panel.map(function(x){return'<div><span>'+g(x[0])+'</span><b>'+g(x[1])+'</b></div>'}).join('')+'</div>';
 else if(!im)h+='<div class="shot" style="background:linear-gradient(135deg,var(--dk),#1546b8);color:#fff"><div class="soon" style="display:block;color:#fff;font:800 24px Sora">'+g(p.t)+'<div style="font:400 14px DM Sans;margin-top:8px;color:#c9d8f7">'+T.demo[L]+'</div></div></div>';
 if(p.vid2)h+='<div style="font-weight:700;margin:14px 0 8px;padding:0 4px">'+g(p.vid2[2])+'</div><div class="shot"><video controls preload="none" playsinline poster="'+I+p.vid2[1]+'" src="'+V+p.vid2[0]+'"></video></div>';
 if(p.vsoon&&!p.vid)h+='<div class="vsl">'+T.vsoon[L]+'</div>';
 return h+'</div>'}
function cardH(p){
 var im0=p.im?p.im.slice().sort(function(a,b){return (b[2]===L)-(a[2]===L)})[0]:null;
 var m=p.poster?'<img src="'+I+p.poster+'" alt="" loading="lazy">':im0?'<img src="'+I+im0[0]+'.jpg" alt="" loading="lazy">':'<b class="gt">'+g(p.t)+'</b>';
 var d=g(p.d),short=L==='ar'?d.split('. ')[0]:d.split('. ')[0].replace(/\.$/,'')+'.';
 var u='project.html?id='+p.id;
 var lk='';if(p.live)lk+='<a href="'+p.live+'" target="_blank" rel="noopener">'+g(p.ll)+' ↗</a>';if(p.demo)lk+='<a href="'+p.demo+'" target="_blank" rel="noopener">'+T.tryd[L]+' ↗</a>';
 return'<article class="pc"><a class="pm'+(p.poster||im0?'':' g')+'" href="'+u+'" aria-label="'+g(p.t).replace(/"/g,'')+'">'+m+stH(p)+(p.vid?'<span class="play">'+T.watch[L]+'</span>':'')+'</a><div class="pb"><div class="kind">'+B(g(p.k))+'</div><h3>'+g(p.t)+'</h3><p>'+B(short)+'</p><div class="pf"><a class="btn p" href="'+u+'">'+T.more_w[L]+'</a><div class="pl">'+lk+'</div></div></div></article>'}
function aiRow(p){
 var m;
 if(p.vid){m='<div class="win"><div class="bar" style="direction:ltr"><i></i><i></i><i></i><em>'+T.bar_demo[L]+'</em></div><div class="shot"><video controls preload="none" playsinline'+(p.poster?' poster="'+I+p.poster+'"':'')+' src="'+V+p.vid+'"></video></div></div>'}
 else if(p.panel){m='<div class="win"><div class="bar" style="direction:ltr"><i></i><i></i><i></i><em>'+T.bar_over[L]+'</em></div><div class="panel">'+p.panel.map(function(x){return'<div><span>'+g(x[0])+'</span><b>'+g(x[1])+'</b></div>'}).join('')+'</div></div>'}
 else{m='<div class="win"><div class="shot" style="background:linear-gradient(135deg,var(--dk),#1546b8);color:#fff"><div class="soon" style="display:block;color:#fff;font:800 22px Sora">'+g(p.t)+'</div></div></div>'}
 return'<article class="air"><div class="aim">'+m+'</div><div class="ait"><div class="kind">'+B(g(p.k))+'</div><h3>'+g(p.t)+'</h3><p class="ad">'+B(g(p.d))+'</p>'+lisH(p)+tagsH(p)+linksH(p)+'</div></article>'}
function renderTop(){
 $('dm').innerHTML=DEMOS.map(function(x){return'<a class="dc" href="'+x.u+'" target="_blank" rel="noopener"><div class="dcm"><img src="'+I+x.img+'" alt="'+g(x.n)+'" loading="lazy"><span class="dpl">'+T.open_demo[L]+'</span></div><div class="dcb"><div class="kind">'+g(x.k)+'</div><h3>'+g(x.n)+'</h3><div class="bar2" style="direction:ltr">'+x.u.replace('https://','')+'</div></div></a>'}).join('')}
function renderWork(){
 var tb='<a class="tabh" href="index.html">'+T.n_home[L]+'</a><button type="button" class="'+(cat==='all'?'on':'')+'" data-cat="all">'+T.all[L]+'</button>'+CATS.map(function(c){return'<button type="button" class="'+(cat===c.id?'on':'')+'" data-cat="'+c.id+'">'+g(c.n)+'</button>'}).join('');
 $('tabs').innerHTML=tb;
 var items=P.filter(function(p){return p.c!=='ai'&&(cat==='all'||p.c===cat)});
 $('grid').innerHTML=items.length?items.map(cardH).join(''):'<div class="empty"><p>'+T.empty_t[L]+'</p><a class="btn p" href="https://wa.me/201207178123?text=Hello%20Future%20Tech%2C%20I%20need%20a%20company%20website">'+T.empty_b[L]+'</a></div>';
 $('g-all').innerHTML=P.filter(function(p){return p.c==='ai'}).map(aiRow).join('');
 $('feat').innerHTML=FEAT.map(function(id){return cardH(P.filter(function(x){return x.id===id})[0])}).join('');
 $('allp').textContent=T.all_proj[L]}
function renderProject(){
 var el=document.getElementById('proj');if(!el)return;
 var id=(location.search.match(/[?&]id=([\w-]+)/)||[])[1];var p=P.filter(function(x){return x.id===id})[0];
 $('back').textContent=T.back[L];
 if(!p){el.innerHTML='<p>'+T.nf[L]+'</p>';return}
 document.title=(typeof p.t==='string'?p.t:g(p.t))+' | '+(L==='ar'?'فيوتشر تك':'Future Tech');
 el.innerHTML='<div><div class="kind">'+B(g(p.k))+stH(p)+'</div><h1>'+g(p.t)+'</h1><p class="pd">'+B(g(p.d))+'</p>'+lisH(p)+tagsH(p)+linksH(p)+'</div><div>'+mediaH(p)+'</div>'}
function render(){applyStatic();renderTop();renderWork();renderProject()}
document.addEventListener('click',function(e){
 var t;
 if(e.target.closest('#lang')){L=L==='ar'?'en':'ar';try{localStorage.setItem('ft-lang',L)}catch(x){}render();return}
 if(t=e.target.closest('[data-cat]')){cat=t.dataset.cat;renderWork();return}
 var b=e.target.closest('.th button');
 if(b){var m=b.closest('.win').querySelector('.shot img');m.src=b.dataset.s;m.alt=b.dataset.a;b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.remove('on')});b.classList.add('on')}
});
render();

function fab(){
 var a=document.createElement('a');
 a.className='wa-fab';a.href='https://wa.me/201207178123?text='+encodeURIComponent('Hello Future Tech');
 a.target='_blank';a.rel='noopener';a.title='WhatsApp 01207178123';
 a.setAttribute('aria-label','WhatsApp 01207178123');
 a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
 document.body.appendChild(a);
}
fab();
