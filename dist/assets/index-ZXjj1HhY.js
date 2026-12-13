(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function a(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=a(n);fetch(n.href,r)}})();const S={hero:{en:{badge:"LEADING DIGITAL MARKETING AGENCY",title:"WE TAKE YOUR BRAND TO THE NEXT LEVEL",subtitle:"Data-driven performance marketing, high-impact video production, and viral social media campaigns built for explosive brand growth.",primaryCta:"Explore Portfolio",secondaryCta:"Book a Consultation"},ar:{badge:"شريكك في النمو والتسويق الرقمي",title:"لا نكتفي بجذب العملاء بل نحول اهتمامهم إلى مبيعات ونمو حقيقي.",subtitle:"نصنع لك استراتيجيات تسويقية متكاملة تبدأ من جذب العميل المناسب، وتمتد إلى إقناعه بالشراء، لنجعل كل استثمار في التسويق خطوة نحو نتائج أقوى وأرباح أكبر.",primaryCta:"استعرض أعمالنا",secondaryCta:"احجز استشارة مجانية"},stats:[{id:"s1",number:"+150",labelEn:"Campaigns Launched",labelAr:"حملة تسويقية ناجحة"},{id:"s2",number:"+380%",labelEn:"Average ROI Boost",labelAr:"متوسط زيادة العائد"},{id:"s3",number:"25M+",labelEn:"Total Ad Reach",labelAr:"وصول الإعلانات"},{id:"s4",number:"18",labelEn:"Industry Awards",labelAr:"جائزة إبداعية"}]},about:{en:{tag:"OUR SERVICES",title:"What Services Does Ninety Nine Offer?",description:"At Ninety Nine, we offer a complete suite of marketing services designed to grow your business and deliver measurable results:"},ar:{tag:"",title:"ما الخدمات التي نقدمها ؟",titleSuffix:"",description:"نقدم في Ninety Nine منظومة متكاملة من الخدمات التسويقية المصممة لدفع أعمالك نحو النمو وتحقيق نتائج ملموسة:"},services:[{id:"service-performance",icon:"Megaphone",titleEn:"Performance Marketing",titleAr:"Performance Marketing",descEn:"Manage campaigns across Meta, TikTok, and Google to get the best return from your ad budget.",descAr:"نصمم وندير حملاتك الإعلانية عبر المنصات المختلفة، ونحسّن أداءها باستمرار لتحقيق أفضل عائد من ميزانيتك."},{id:"service-content-copywriting",icon:"FileText",titleEn:"Content Strategy & Copywriting",titleAr:"Content Strategy & Copywriting",descEn:"Craft marketing messages that speak to your target audience and strengthen their engagement with your brand.",descAr:"نبني استراتيجية محتوى تعكس هوية علامتك التجارية، ونصوغ رسائل تسويقية تخاطب جمهورك وتحفّزه على اتخاذ القرار."},{id:"service-sales-funnels",icon:"TrendingUp",titleEn:"Sales Funnels",titleAr:"Sales Funnels",descEn:"Design a complete customer journey, from seeing an ad to making a purchase and becoming a loyal customer.",descAr:"نصمم تجارب ومسارات بيع متكاملة، من أول تفاعل مع علامتك التجارية حتى إتمام الشراء وبناء ولاء العملاء."}]},whyChooseUs:{en:{tag:"WHY NINETY NINE",title:"You can manage your ads yourself... but why do you need Ninety Nine?",introduction:"We help you shorten a long journey of research and trial and error by identifying the right marketing strategy for your business: Performance Ads, Brand Awareness, or a mix of both.",structureTitle:"Our Structure",structureDescription:"We rely on a proven framework shaped by working with dozens of different businesses, contributing to millions in sales.",structureImpact:"If your business spends EGP 200,000 per month on ads without achieving the desired results, the issue may lie in your funnel. At Ninety Nine, we optimize conversion rates and refine your marketing message to generate more clients and net profit from the same budget.",audienceTitle:"Audience Segmentation"},ar:{tag:"",title:`يمكنك إدارة إعلانـــــاتـــــــــك بنفــســك
لكن هل تستطيع إدارة نموك بنفسك؟`,introduction:"وراء كل حملة ناجحة استراتيجية مدروسة، وقرارات مبنية على البيانات، وخبرة تعرف أين تستثمر ميزانيتك وكيف تحوّل إنفاقك الإعلاني إلى نتائج حقيقية. وهنا يأتي دور Ninetynine.",structureTitle:"منهجية العمل",structureDescription:"نعتمد على Structure مُجرّبة مع عشرات الأنشطة التجارية المختلفة، وأسهمت في تحقيق ملايين المبيعات.",structureImpact:"إذا كان نشاطك التجاري ينفق 200,000 جنيه شهريًا على الإعلانات دون تحقيق النتائج المرجوّة، فقد يكون الخلل في الـ Funnel . في Ninety Nine، نعمل على تحسين الـ Conversion Rate وتطوير رسالتك التسويقية، لنحقق من خلال الميزانية نفسها زيادة ملموسة في عدد الـ Clients وصافي الأرباح.",audienceTitle:""},items:[{id:"partnership",icon:"Users",titleEn:"Strategic Partnership",titleAr:"شراكة استراتيجية متكاملة",descEn:"We act as your growth partner by building the strategy, optimizing funnels, and managing campaigns with measurable business impact.",descAr:"نحن نعمل كشريك نمو لك؛ نضع الاستراتيجيات، ونطور مسارات المبيعات، وندير حملاتك الإعلانية باحترافية لتحقيق نمو مستدام."},{id:"budget",icon:"Sliders",titleEn:"Smart Budget Management",titleAr:"إدارة احترافية للميزانية",descEn:"Our specialists continuously analyze performance to reduce wasted spend and turn your marketing budget into a predictable revenue engine.",descAr:"نوفر لك فريقًا متخصصًا يحلل البيانات باستمرار، ويعمل على تقليل هدر الميزانية وتحويل إنفاقك الإعلاني إلى أرباح حقيقية."},{id:"tracking",icon:"TrendingUp",titleEn:"Performance Tracking",titleAr:"تحكم دقيق في النتائج",descEn:"We give you a clear view of CPL, CPA, conversion rates, and traffic quality so every decision is backed by data.",descAr:"نمنحك رؤية واضحة لأداء حملاتك من خلال تتبع دقيق لـ CPL، وCPA، ومعدلات التحويل وحركة الزوار."},{id:"scaling",icon:"Check",titleEn:"Data-Driven Scaling",titleAr:"نمو مدروس",descEn:"We identify the campaigns and ad sets delivering the strongest results and scale them with confidence using real performance data.",descAr:"نحدد الحملات والمجموعات الإعلانية الأكثر تحقيقًا للنتائج، لنوسّع نطاقها ونزيد الميزانيات بناءً على بيانات فعلية وعائد استثماري واضح."}],audienceSegments:[{id:"ready-to-buy",icon:"Check",titleEn:"Ready to Buy",titleAr:"Ready to Buy (مستعد للشراء)",descEn:"A customer convinced by your product or service and ready to make a purchase decision.",descAr:"عميل مقتنع بمنتجك أو خدمتك، ومستعد لاتخاذ قرار الشراء."},{id:"potential-customer",icon:"Users",titleEn:"Potential Customer",titleAr:"Potential Customer (عميل متردد)",descEn:"A customer who needs more information and trust in your brand before deciding to buy.",descAr:"يحتاج إلى مزيد من المعلومات وبناء الثقة مع علامتك التجارية لاتخاذ قرار الشراء."},{id:"lost-customer",icon:"TrendingUp",titleEn:"Lost Customer",titleAr:"Lost Customer (عميل غادر دون شراء)",descEn:"We reach them again through retargeting to encourage them to complete their purchase.",descAr:"نستهدفه مجددًا من خلال Retargeting (إعادة الاستهداف) لتحفيزه على إتمام عملية الشراء."}]},campaignResults:{en:{title:"Our Results Speak for Themselves",description:"From creative content and campaign management to brand identity, our work reflects the breadth of our experience and our ability to build solutions around every business."},ar:{title:`أرقام تتحدث عن أدائنا
ونتائج تثبت كفاءة استراتيجياتنا.`,description:"من إنتاج المحتوى الإبداعي، وإدارة الحملات الإعلانية إلى بناء الهويات التجارية، نستعرض أعمالًا تعكس تنوع خبراتنا وقدرتنا على تقديم حلول تسويقية تناسب طبيعة كل علامة تجارية."}},works:[{id:"design-one-furniture-home",category:"social",titleEn:"Furnish Your Home with the Latest Styles",titleAr:"أفرش بيتك بأحدث الموديلات",clientEn:"ONE Furniture",clientAr:"ONE Furniture",image:`/designs/${encodeURIComponent("1Artboard 1.jpg_result.webp")}`,summaryEn:"A social media design showcasing modern furniture and highlighting quality, warranty, installation, and delivery.",summaryAr:"تصميم للسوشيال ميديا يستعرض أثاثًا عصريًا مع إبراز الجودة والضمان والتركيب والتوصيل.",metricsEn:"Social Media Design",metricsAr:"تصميم سوشيال ميديا",detailsEn:"A home-furnishing promotion for ONE Furniture, featuring a modern interior and its service benefits.",detailsAr:"تصميم ترويجي لـ ONE Furniture يعرض أثاثًا منزليًا عصريًا ومزايا الخدمة."},{id:"design-shell-helix-offer",category:"social",titleEn:"Shell Helix HX5 Plus Offer",titleAr:"عرض زيت Shell Helix HX5 Plus",clientEn:"Excellence Auto Care",clientAr:"إكسلانس لخدمات السيارات",image:`/designs/${encodeURIComponent("2 copy (1).jpg_result.webp")}`,summaryEn:"A promotional design for Shell Helix HX5 Plus 15W-50, featuring an offer price of EGP 1,550.",summaryAr:"تصميم ترويجي لزيت Shell Helix HX5 Plus 15W-50، يبرز السعر المعلن 1550 جنيهًا.",metricsEn:"Social Media Design",metricsAr:"تصميم سوشيال ميديا",detailsEn:"An automotive promotion pairing Shell Helix engine oil with Excellence Auto Care.",detailsAr:"تصميم ترويجي لزيت Shell Helix بالتعاون مع إكسلانس لخدمات السيارات."},{id:"design-planb-breakfast",category:"social",titleEn:"Breakfast for Two, Discount for You",titleAr:"فطار لشخصين.. وخصم ليك",clientEn:"Plan'B",clientAr:"Plan'B",image:`/designs/${encodeURIComponent("2 copy.jpg_result.webp")}`,summaryEn:"A restaurant promotion inviting guests to enjoy breakfast for two with a discount.",summaryAr:"تصميم ترويجي لمطعم Plan'B يدعو للاستمتاع بوجبة فطار لشخصين مع خصم.",metricsEn:"Social Media Design",metricsAr:"تصميم سوشيال ميديا",detailsEn:"A warm dining scene brings attention to Plan'B’s breakfast offer for two.",detailsAr:"مشهد دافئ لتجربة تناول الطعام يسلط الضوء على عرض الفطار لشخصين من Plan'B."},{id:"project-padel-el-aqrab",category:"video",titleEn:"Padel at Al-Aqrab Mall",titleAr:"أجمد ملعب Padel في مول العقرب 🔥",clientEn:"Al-Aqrab Mall",clientAr:"مول العقرب",image:"",videoUrl:"/videos/al-aqrab-padel.mp4",summaryEn:"A promotional video featuring the Padel court at Al-Aqrab Mall.",summaryAr:"فيديو ترويجي يستعرض ملعب Padel في مول العقرب.",metricsEn:"2.3K Views",metricsAr:"2.3 ألف مشاهدة",detailsEn:"A video project showcasing the Padel court at Al-Aqrab Mall.",detailsAr:"مشروع فيديو يستعرض ملعب Padel في مول العقرب."},{id:"project-berri-kids-room",category:"video",titleEn:"Berri Kids' Room",titleAr:"غرفة أطفال بيري",clientEn:"Berri",clientAr:"بيري",image:"",videoUrl:"/videos/berri-kids-room.mp4",summaryEn:"A promotional video showcasing Berri's kids' room and its design details.",summaryAr:"فيديو ترويجي يستعرض غرفة أطفال بيري وتفاصيل تصميمها.",metricsEn:"22.9K Views",metricsAr:"22.9 ألف مشاهدة",detailsEn:"A product showcase highlighting Berri's kids' room.",detailsAr:"عرض ترويجي يسلط الضوء على غرفة أطفال بيري."},{id:"project-crispy-boom-world-cup",category:"video",titleEn:"Crispy Boom World Cup Offers",titleAr:"عروض المونديال من كريسبي بوم.. مبتصدش ⚽",clientEn:"Crispy Boom",clientAr:"كريسبي بوم",image:"",videoUrl:"/videos/crispy-boom-world-cup.mp4",summaryEn:"A promotional video for Crispy Boom’s World Cup offers.",summaryAr:"فيديو ترويجي لعروض المونديال من كريسبي بوم.",metricsEn:"22.6K Views",metricsAr:"22.6 ألف مشاهدة",detailsEn:"A video project presenting Crispy Boom’s World Cup offers.",detailsAr:"مشروع فيديو يستعرض عروض المونديال من كريسبي بوم."},{id:"w1",category:"video",titleEn:"Neon Velocity Commercial",titleAr:"إعلان تجاري لشركة سرعة النيون",clientEn:"Velocity Motors",clientAr:"فيلوسيتي موتورز",image:"/e8061ace5d994efcd5c1639afceab3ade452469d.webp",videoUrl:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",summaryEn:"A high-octane 4K TV commercial campaign boosting test-drive inquiries by 310%.",summaryAr:"إعلان سينمائي 4K بدقة عالية أدى لزيادة حجز تجارب القيادة بنسبة 310%.",metricsEn:"+310% Leads | 4.2M Views",metricsAr:"+310% عملاء محتملين | 4.2 مليون مشاهدة",detailsEn:"Designed complete storyboard, RED 8K camera shooting, VFX animations, and targeted YouTube Bumper Ads strategy.",detailsAr:"قمنا بكتابة السيناريو، التصوير بريد 8K، إضافة المؤثرات البصرية وتوجيه الحملة الإعلانية على يوتيوب."},{id:"w2",category:"ads",titleEn:"Aura Cosmetics E-Commerce Scaling",titleAr:"مضاعفة مبيعات متجر أورا للتجميل",clientEn:"Aura Beauty Co.",clientAr:"أورا لمنتجات التجميل",image:"/0b1df1b01035c9ce48892cdc9222848d07487fed.webp",summaryEn:"Scaled monthly revenue from $40k to $290k using UGC TikTok Ads & Meta Retargeting.",summaryAr:"زيادة الإيرادات الشهرية من 40 ألف إلى 290 ألف دولار عبر إعلانات تيك توك وفيسبوك.",metricsEn:"$290k Monthly Revenue | 5.4x ROAS",metricsAr:"290$ ألف إيراد شهري | عائد 5.4x",detailsEn:"Created 45+ UGC video variations, built automated WhatsApp funnels, and optimized landing page conversions.",detailsAr:"إنتاج أكثر من 45 فيديو إعلاني مع صناع محتوى، وبناء مسارات تحويل تلقائية لزيادة المبيعات."},{id:"w3",category:"branding",titleEn:"CyberBite Cloud Kitchen Rebrand",titleAr:"إعادة بناء الهوية لكلاود كيتشن سايبر بايت",clientEn:"CyberBite Foods",clientAr:"سلسلة مطاعم سايبر بايت",image:"/633a4cf46b9d76583bccbc1ed2f46e9a96823af9.webp",summaryEn:"Complete brand overhaul, futuristic packaging design, and viral launch campaign.",summaryAr:"إعادة هيكلة الهوية البصرية كاملة، تصميم التغليف المستقبلي وحملة تدشين واسعة.",metricsEn:"12 New Franchise Locations",metricsAr:"افتتاح 12 فرعاً جديداً",detailsEn:"Modern neon aesthetic logo system, packaging engineering, menu photography, and grand opening social buzz.",detailsAr:"تصميم شعار نيوني عصري، علب التغليف، تصوير الأطباق، وحملة إعلامية للافتتاح."},{id:"w4",category:"social",titleEn:"Apex Fitness App 1M Members Campaign",titleAr:"حملة تطبيق آبيكس لفيتنس (مليون مشترك)",clientEn:"Apex Global",clientAr:"تطبيق آبيكس للرياضة",image:"https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",summaryEn:"Generated over 1,000,000 active app downloads across MENA region in 90 days.",summaryAr:"تحقيق أكثر من 1,000,000 تحميل للتطبيق في الشرق الأوسط خلال 90 يوماً فقط.",metricsEn:"1.2M Downloads | #1 Store Rank",metricsAr:"1.2M تحميل | المرتبة الأولى بالمتاجر",detailsEn:"Fitness micro-influencers network, challenge hashtag creation, performance Meta app install ads.",detailsAr:"إدارة شبكة من 80 مؤثر رياضي، إطلاق هاشتاج تحدي تيك توك، وإعلانات تثبيت التطبيق."},{id:"w5",category:"ads",titleEn:"Vertex Real Estate Luxury Launches",titleAr:"إطلاق المجمعات السكنية الفاخرة لـ فيرتكس",clientEn:"Vertex Developments",clientAr:"فيرتكس للتطوير العقاري",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",summaryEn:"Sold out $18M compound phase within 14 days using Google Search & Instagram VIP Ads.",summaryAr:"بيع مرحلة سكنية بقيمة 18 مليون دولار خلال 14 يوماً عبر إعلانات جوجل وانستجرام.",metricsEn:"$18M Inventory Sold Out",metricsAr:"بيع بالكامل بقيمة 18$ مليون",detailsEn:"3D virtual tour video ads, ultra-high-net-worth customer profiling, lead qualification automation.",detailsAr:"إعلانات الجولات الافتراضية ثلاثية الأبعاد، واستخلاص بيانات كبار العملاء المستهدفين."},{id:"w6",category:"branding",titleEn:"FinPulse NeoBank Brand Creation",titleAr:"تأسيس هوية بنك فين بلس الرقمي",clientEn:"FinPulse Global",clientAr:"بنك فين بلس",image:"https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",summaryEn:"Designing a sleek fintech identity for Gen-Z and millennial digital banking users.",summaryAr:"تصميم هوية مالية عصرية لبنك رقمي يستهدف جيل الشباب والمبتكرين.",metricsEn:"+250k Waiting List Signups",metricsAr:"+250 ألف مسجل في قائمة الانتظار",detailsEn:"UI/UX design system, debit card metallic foil design, social brand voice guidelines.",detailsAr:"نظام التصميم الرقمي للتطبيق، تصميم بطاقات الصراف الآلي المعدنية، ودليل لغة العلامة."}],clients:[],teamMembers:[],testimonials:[{id:"t1",nameEn:"Faris Al-Otaibi",nameAr:"فارس العتيبي",roleEn:"CEO, Velocity Motors",roleAr:"الرئيس التنفيذي، فيلوسيتي موتورز",quoteEn:"Ninety Nine completely revolutionized our digital presence. Their video production quality is Hollywood-level, and the ad campaign ROI exceeded all expectations!",quoteAr:"وكالة Ninety Nine غيرت تواجدنا الرقمي بالكامل. جودة إنتاج الفيديوهات لديهم بمستوى سينمائي عالمي، وعائد الإعلانات تجاوز كل توقعاتنا!",rating:5},{id:"t2",nameEn:"Sarah Jenkins",nameAr:"سارة جينكينز",roleEn:"CMO, Aura Cosmetics",roleAr:"مديرة التسويق، أورا للتجميل",quoteEn:"Working with Ninety Nine feels like having a hyper-dedicated growth team. They scaled our store revenue 5x in less than four months. Absolutely incredible execution!",quoteAr:"العمل مع Ninety Nine يشبه امتلاك فريق نمو فائق الشغف. ضاعفوا مبيعات متجرنا 5 مرات خلال أقل من 4 أشهر. تنفيذ خيالي ومحترف!",rating:5},{id:"t3",nameEn:"Eng. Ahmed Mansour",nameAr:"م. أحمد منصور",roleEn:"Managing Director, Vertex Developments",roleAr:"العضو المنتدب، فيرتكس للتطوير",quoteEn:"The speed at which they generated qualified real estate buyers was astonishing. Sold out our compound phase in 2 weeks flat!",quoteAr:"السرعة التي جلبوا بها المشتريين المباشرين لطلب العقارات كانت مذهلة! تم بيع كامل المرحلة في أسبوعين فقط!",rating:5}],plans:[{id:"p1",nameEn:"STARTER LAUNCH",nameAr:"باقة الانطلاق",popular:!1,featuresEn:["Manage 2 Main Social Platforms","12 High-Quality Designed Posts","4 Short Reels / TikTok Videos","Basic Paid Ads Management ($1k Spend)","Monthly ROI Performance Report","Dedicated Account Executive"],featuresAr:["إدارة منصتين على التواصل الاجتماعي","12 تصميم احترافي منشور","4 فيديوهات ريلز / تيك توك قصيرة","إدارة إعلانات ممولة (إنفاق حتى 1000$)","تقرير أداء ونتائج شهري","مدير حساب مخصص لمشروعك"]},{id:"p2",nameEn:"GROWTH SCALE",nameAr:"باقة النمو والتوسع",popular:!0,featuresEn:["Manage 4 Social Platforms","24 Custom Designed Posts / Stories","8 Cinematic Shorts & Reels","Advanced Multi-Channel Meta & TikTok Ads","A/B Landing Page Copywriting & Funnels","Weekly Strategy Meetings & 24/7 Priority Support"],featuresAr:["إدارة 4 منصات تواصل اجتماعي","24 تصميم بوست وستوري مبتكر","8 فيديوهات ريلز وسينمائية واسعة الانتشار","حملات ممولة متطورة فيسبوك، تيك توك وجوجل","كتابة نصوص صفحات الهبوط وتصميم مسارات التحويل","اجتماعات استراتيجية أسبوعية ودعم أولوية"]},{id:"p3",nameEn:"DOMINANCE ENTERPRISE",nameAr:"باقة السيطرة الكاملة",popular:!1,featuresEn:["Omnichannel Total Brand Takeover","Unlimited High-Converting Graphics","16 Commercial 4K Videos & Reels","Full Influencer Network & PR Campaigns","Full SEO Domination & Google Ads Scaling","On-Site Shooting Crew & Full Creative Studio"],featuresAr:["إدارة وتغطية شاملة لكافة المنصات والموقع","تصاميم جرافيك غير محدودة عالية التحويل","16 فيديو إعلاني وسينمائي 4K شهرياً","حملات مؤثرين وعلاقات عامة وتغطية صحفية","تصدر محركات البحث وجوجل بالكامل","طاقم تصوير ميداني مع استديو كامل مخصص"]}],messages:[],settings:{agencyName:"Ninety Nine Marketing Agency",contactEmail:"ninetynineadv@gmail.com",contactPhone:"01066058568 - 01515718223 01012660370",officeAddressEn:"King Fahd Road, Business Tower 14, Riyadh, Saudi Arabia",officeAddressAr:"برج اعمار الدلتا، بجوار مدرسة الزراعة، طنطا، طريق القاهرة اسكندرية الزراعي",instagram:"https://www.instagram.com/nineninenty?lqvp=MXV6bWJlbm5kczJjMQ%3D%3D&utm_source=qr",tiktok:"https://www.tiktok.com/@ninety.nine781?_r=1&_t=ZS-9Bxa7L9PE3j",facebook:"https://www.facebook.com/NinetyNineAgenc",linkedin:"https://linkedin.com",whatsapp:"https://wa.me/message/U562FY2DT4YTB1"}},ft=[{id:"0cc1d361-70ca-4fd8-86c0-69ed49f1c001",image:`/seeds/${encodeURIComponent("WhatsApp Image 2026-12-12 at 3.11.54 PM_result.webp")}`,captionAr:"حملة رمضان للعمرة - الأستاذ للسياحة",captionEn:"Ramadan Umrah Campaign - Alostaz Travel",descriptionAr:"حققت حملة رسائل رمضان للعمرة 761 محادثة بدأت، بمتوسط تكلفة 2.08 جنيه للمحادثة وإنفاق إعلاني إجمالي 1,580 جنيهًا.",descriptionEn:"The Ramadan Umrah messaging campaign generated 761 conversations at an average cost of EGP 2.08 per conversation, with total ad spend of EGP 1,580.",sortOrder:0},{id:"0cc1d361-70ca-4fd8-86c0-69ed49f1c002",image:`/seeds/${encodeURIComponent("WhatsApp Image 2026-12-12 at 3.12.58 PM_result.webp")}`,captionAr:"حملة رسائل ريلز - كريسبي بوم",captionEn:"Crispy Boom Reel Messaging Campaign",descriptionAr:"حققت حملة كريسبي بوم 169 محادثة بدأت، بمتوسط تكلفة 4.41 جنيه للمحادثة وإنفاق إعلاني إجمالي 745.27 جنيهًا.",descriptionEn:"The Crispy Boom campaign generated 169 conversations at an average cost of EGP 4.41 per conversation, with total ad spend of EGP 745.27.",sortOrder:1},{id:"0cc1d361-70ca-4fd8-86c0-69ed49f1c003",image:`/seeds/${encodeURIComponent("WhatsApp Image 2026-12-12 at 3.14.28 PM_result.webp")}`,captionAr:"حملة رسائل السلطان - 6 أكتوبر",captionEn:"El Soltan 6th of October Messaging Campaign",descriptionAr:"حققت حملة السلطان في 6 أكتوبر 229 محادثة بدأت، بمتوسط تكلفة 1.98 جنيه للمحادثة وإنفاق إعلاني إجمالي 452.31 جنيهًا.",descriptionEn:"The El Soltan 6th of October campaign generated 229 conversations at an average cost of EGP 1.98 per conversation, with total ad spend of EGP 452.31.",sortOrder:2}],Je=()=>ft.map(t=>({...t})),me="shot_agency_data",Pe=7,ke=new Set(["project-padel-el-aqrab","project-berri-kids-room","project-crispy-boom-world-cup","design-one-furniture-home","design-shell-helix-offer","design-planb-breakfast"]),vt=new Set(["project-every-pull"]),Ne=new Map([[`/videos/${encodeURIComponent("أجمد ملعب Padel في مول العقرب🔥.webm")}`,"/videos/al-aqrab-padel.mp4"],[`/videos/${encodeURIComponent("غرفة اطفال بيري.webm")}`,"/videos/berri-kids-room.mp4"],[`/videos/${encodeURIComponent("عروض المونديال من كريسبي بوم.. مبتصدش⚽.webm")}`,"/videos/crispy-boom-world-cup.mp4"]]);let s=ht(),$="ar",ye=localStorage.getItem("shot_theme")||"dark",B=rt();"scrollRestoration"in window.history&&(window.history.scrollRestoration="manual");let se="all",oe=!1,de=!1,P="overview",te=!1,M=Je(),ae=null,K=null,R="",le=null,ne=null,H="",be=0,je=null,re=null;const Ye=["669706530_122108342685279335_5289132099115957204_n copy.webp","844394464_1456476196424685_8369739374141327851_n copy.webp","Asset 1@4x (2).webp","Asset 1@4x (4).webp","Asset 1@4x(1).webp","Emkan.webp","Gadallah.webp","Layer 0 copy.webp","Layer 0 copy1.webp","Layer 1 copy.webp","Pizza Taste.webp","logo (2).webp","logo(1).webp","logo.webp","profile copy.webp","profile copy1.webp","بروفايل copy1 copy1.webp"].map((t,e)=>({id:`bundled-client-logo-${e+1}`,image:`/logos/${encodeURI(t)}`}));function bt(t){return typeof t!="string"?t:t.replace(/\bSHOT\b/gi,"Ninety Nine").replace(/\bshot\b/gi,"Ninety Nine")}function u(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $e(t){return t.type.toLowerCase()==="image/svg+xml"||/\.svg$/i.test(t.name)}function Ke(t){if(t==null||t==="")return"";if(typeof t!="string")return null;const e=t.trim();if(!e)return"";try{const a=new URL(e);return a.protocol==="http:"||a.protocol==="https:"?a.href:null}catch{return null}}function ie(t){return!t||typeof t!="object"?t:Array.isArray(t)?t.map(e=>ie(e)):(Object.keys(t).forEach(e=>{const a=t[e];typeof a=="string"?t[e]=bt(a):a&&typeof a=="object"&&(t[e]=ie(a))}),t)}function ht(){const t=localStorage.getItem(me);if(t)try{const e=JSON.parse(t),a=pe(ie(e));return JSON.stringify(a)!==t&&localStorage.setItem(me,JSON.stringify(a)),a}catch(e){console.error("Error parsing storage data",e)}return pe(ie(JSON.parse(JSON.stringify(S))))}function F(){try{return localStorage.setItem(me,JSON.stringify(s)),!0}catch(t){return console.warn("localStorage quota exceeded",t),!1}}window.addEventListener("storage",t=>{if(!(t.key!==me||!t.newValue))try{const e=JSON.parse(t.newValue);s=pe(ie(e)),W()}catch(e){console.error("Error syncing data from another tab",e)}});async function Xe(){try{const t=await fetch(`${ee}/api/site-content`,{cache:"no-store"});if(!t.ok)return!1;const e=await t.json();return e!=null&&e.data?(s=pe(ie(e.data)),F(),!0):!1}catch(t){return console.warn("Remote data sync unavailable:",t.message||t),!1}}async function yt(){try{const t=await fetch(`${ee}/api/campaign-results`,{cache:"no-store"}),e=await t.json();if(!t.ok)throw new Error(e.message||`Request failed (${t.status})`);if(!Array.isArray(e.results))throw new Error("Invalid campaign results response");return M=e.results,!0}catch(t){return console.warn("Campaign results sync unavailable:",t.message||t),M=Je(),!1}}const wt="shot_media_db",ue="media",ce=new Map;let Re=!1;function Qe(){return new Promise((t,e)=>{const a=indexedDB.open(wt,1);a.onupgradeneeded=()=>a.result.createObjectStore(ue),a.onsuccess=()=>t(a.result),a.onerror=()=>e(a.error)})}async function $t(t,e){const a=await Qe();return new Promise((i,n)=>{const r=a.transaction(ue,"readwrite");r.objectStore(ue).put(e,t),r.oncomplete=()=>i(),r.onerror=()=>n(r.error)})}async function Ze(t){const e=await Qe();return new Promise((a,i)=>{const r=e.transaction(ue,"readonly").objectStore(ue).get(t);r.onsuccess=()=>a(r.result||null),r.onerror=()=>i(r.error)})}function N(t){return typeof t=="string"&&t.startsWith("idb:")}function et(t){return t.replace(/^idb:/,"")}function ge(t){const[e,a]=t.split(","),i=(e.match(/:(.*?);/)||[])[1]||"application/octet-stream",n=atob(a),r=new Uint8Array(n.length);for(let c=0;c<n.length;c++)r[c]=n.charCodeAt(c);return new Blob([r],{type:i})}async function tt(t){const e=`media-${Date.now()}-${Math.random().toString(36).slice(2,9)}`;await $t(e,t);const a=`idb:${e}`,i=URL.createObjectURL((t instanceof Blob,t));return ce.set(a,i),a}async function Q(t){if(!N(t))return t;if(ce.has(t))return ce.get(t);const e=await Ze(et(t));if(e){const a=URL.createObjectURL(e);return ce.set(t,a),a}return""}function Z(t){return t&&(N(t)?ce.get(t)||"":t)}function V(t){if(!t)return"";const e=Z(t);return e||(N(t)?"":t)}async function xt(){const t=document.querySelectorAll("[data-media-ref]");await Promise.all([...t].map(async e=>{const a=e.dataset.mediaRef;if(!a||!N(a))return;const i=await Q(a);i&&(e.tagName==="IMG"||e.tagName==="VIDEO")&&(e.src=i)}))}function Et(t){const e=new Set;return(t.works||[]).forEach(a=>{N(a.videoUrl)&&e.add(a.videoUrl),N(a.image)&&e.add(a.image)}),[...e]}async function De(t){return!t||!t.startsWith("data:")?t:tt(ge(t))}async function at(){var e,a;let t=!1;for(const i of s.works)(e=i.videoUrl)!=null&&e.startsWith("data:")&&(i.videoUrl=await De(i.videoUrl),t=!0),(a=i.image)!=null&&a.startsWith("data:")&&i.image.length>1e5&&(i.image=await De(i.image),t=!0);return t}async function At(){try{await at()&&localStorage.setItem(me,JSON.stringify(s));const e=Et(s);await Promise.all(e.map(a=>Q(a))),Re=!0}catch(t){console.error("Media cache init failed",t),Re=!0}}function kt(t){const e=t.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]+)/);return e?e[1]:null}function Ct(t){const e=kt(t);return e?`https://img.youtube.com/vi/${e}/maxresdefault.jpg`:null}async function Tt(t){if(!t.match(/vimeo\.com\/(\d+)/))return null;try{return(await(await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(t)}`)).json()).thumbnail_url||null}catch{return null}}function we(t){return new Promise((e,a)=>{const i=document.createElement("video");i.muted=!0,i.playsInline=!0,i.preload="auto",i.crossOrigin="anonymous";let n=null;t instanceof Blob||t instanceof File?(n=URL.createObjectURL(t),i.src=n):i.src=t,i.onloadedmetadata=()=>{let r=2.5;i.duration<r&&(r=i.duration/2),i.currentTime=r},i.onseeked=()=>{setTimeout(()=>{try{const r=document.createElement("canvas");r.width=i.videoWidth||640,r.height=i.videoHeight||360,r.getContext("2d").drawImage(i,0,0,r.width,r.height);const l=r.toDataURL("image/jpeg",.8);e(l)}catch(r){a(r)}finally{n&&URL.revokeObjectURL(n)}},150)},i.onerror=()=>{n&&URL.revokeObjectURL(n),a(new Error("Video thumbnail failed"))}})}async function it(t){if(!t)return null;const e=Ct(t);if(e)return e;const a=await Tt(t);if(a)return a;if(N(t)){const i=Z(t)||await Q(t);if(i)try{const r=await(await fetch(i)).blob();return we(r)}catch{}}if(t.startsWith("data:video/"))try{return we(ge(t))}catch{}if(/\.(mp4|webm|ogg|mov)(\?|$)/i.test(t))try{return we(t)}catch{}return null}function nt(t){const e=document.getElementById("adm-w-img-preview"),a=document.getElementById("adm-w-img");if(!e||!t)return;const i=Z(t)||t,n=(localStorage.getItem("shot_lang")||"ar")==="ar";e.innerHTML=`
    <div class="media-preview-box" style="margin-top:12px; position:relative; background:rgba(0,0,0,0.5); padding:10px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
      <img src="${i}" alt="preview" style="width:100%; max-height:220px; object-fit:cover; border-radius:var(--radius-md); display:block;" />
      <div style="margin-top:8px; display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:0.8rem; color:var(--accent-green);">${n?"✨ تم إنشاء الصورة تلقائياً من الفيديو":"✨ Auto-generated from video"}</span>
        <button type="button" class="btn-delete-media" style="padding:6px 14px; background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.4); border-radius:var(--radius-md); font-size:0.85rem; font-weight:700; cursor:pointer;">
          ${n?"🗑️ حذف الصورة فقط":"🗑️ Remove Image Only"}
        </button>
      </div>
    </div>
  `;const r=e.querySelector(".btn-delete-media");r&&(r.onclick=()=>{a&&(a.value=""),e.innerHTML=""})}async function It(t){const e=document.getElementById("adm-w-img");if(!e||e.value.trim())return;const a=await it(t);a&&(a.startsWith("data:")&&a.length>15e4?e.value=await X(ge(a)):e.value=a,nt(e.value))}function xe(){const t=[...s.works||[]].sort((e,a)=>{const i=e!=null&&e.createdAt?new Date(e.createdAt).getTime():0,n=a!=null&&a.createdAt?new Date(a.createdAt).getTime():0;return i!==n?n-i:0});return s.works=t,t}function pe(t){var l,o,d,f,p,v,x,b,h,y,A,I,w,k;if(!t)return t;ie(t),Array.isArray(t.works)&&t.works.forEach(m=>{Ne.has(m==null?void 0:m.videoUrl)&&(m.videoUrl=Ne.get(m.videoUrl))}),(!t.campaignResults||typeof t.campaignResults!="object"||Array.isArray(t.campaignResults))&&(t.campaignResults={}),["ar","en"].forEach(m=>{const L=S.campaignResults[m];if(!t.campaignResults[m]||typeof t.campaignResults[m]!="object"||Array.isArray(t.campaignResults[m])){t.campaignResults[m]={...L};return}typeof t.campaignResults[m].title!="string"&&(t.campaignResults[m].title=L.title),typeof t.campaignResults[m].description!="string"&&(t.campaignResults[m].description=L.description)}),Object.entries({en:{tag:"ABOUT NINETY NINE",title:"We Turn Bold Ideas Into Viral Commercial Success",description:"Ninety Nine is a full-service creative marketing agency born to redefine how modern brands communicate, convert, and scale. We combine cutting-edge visual storytelling with ruthless digital ad strategy to dominate market attention."},ar:{tag:"عن وكالة Ninety Nine",title:"لماذا يحتاج مشروعك إلى وكالة تسويق مثل Ninety Nine؟",description:"وكالة Ninety Nine هي وكالة تسويق متكاملة تأسست لتعيد تعريف كيفية تواصل العلامات التجارية الحديثة وتحقيق أعلى نسب مبيعات. نجمع بين السرد البصري المبتكر وإستراتيجيات الإعلانات المدفوعة للسيطرة على السوق."}}).forEach(([m,L])=>{var z;const O=(z=t.about)==null?void 0:z[m];O&&Object.entries(L).forEach(([q,J])=>{O[q]===J&&(O[q]=S.about[m][q])})}),new Set(["ما الخدمات التي نقدمها في Ninety Nine؟",`ما الخدمات التي نقدمها في
Ninety Nine؟`]).has((o=(l=t.about)==null?void 0:l.ar)==null?void 0:o.title)&&(t.about.ar.title=S.about.ar.title),new Set(["حول حملاتك الإعلانية إلى قوة بيعية تغلق الصفقات وتضاعف المبيعات","نطلق علامتك التجارية نحو القمة والتفوق"]).has((f=(d=t.hero)==null?void 0:d.ar)==null?void 0:f.title)&&(t.hero.ar.title=S.hero.ar.title),((v=(p=t.hero)==null?void 0:p.ar)==null?void 0:v.badge)==="وكالة التسويق الرقمي الأولى والرواد في الإبداع"&&(t.hero.ar.badge=S.hero.ar.badge),((b=(x=t.hero)==null?void 0:x.ar)==null?void 0:b.subtitle)==="عزز الـ ROI لنشاطك التجاري من خلال تحسين كل مرحلة في الـ Sales Funnel ، للوصول إلى عملاء مستعدين للشراء بنفس ميزانيتك الإعلانية."&&(t.hero.ar.subtitle=S.hero.ar.subtitle),new Set(["يمكنك إدارة إعلانــاتــك بنفـــسك... لكن لماذا تحتاج إلى Ninety Nine؟","يمكنك إدارة إعلانــــــــاتــــــــك بنفـــــــــسك... لكن لماذا تحتاج إلى Ninety Nine؟",`يمكنك إدارة إعلانــــــــاتــــــــك بنفـــــــــسك
لكن لماذا تحتاج إلى Ninety Nine؟`]).has((y=(h=t.whyChooseUs)==null?void 0:h.ar)==null?void 0:y.title)&&(t.whyChooseUs.ar.title=S.whyChooseUs.ar.title),((I=(A=t.whyChooseUs)==null?void 0:A.ar)==null?void 0:I.introduction)==="نساعدك على اختصار رحلة طويلة من البحث والتجربة، من خلال تحديد الاستراتيجية التسويقية الأنسب لنشاطك التجاري: هل تحتاج إلى Performance Ads ، أم Brand Awareness ، أم مزيج بينهما؟"&&(t.whyChooseUs.ar.introduction=S.whyChooseUs.ar.introduction);const c=new Set(["srv1","srv2","srv3","srv4","srv5","srv6"]);if(Array.isArray((w=t.about)==null?void 0:w.services)&&t.about.services.some(m=>c.has(m==null?void 0:m.id))&&(t.about.services=S.about.services.map(m=>({...m}))),Array.isArray((k=t.about)==null?void 0:k.services)){const m=new Map(S.about.services.map(C=>[C.id,C.titleAr]));t.about.services.forEach(C=>{const Y=m.get(C==null?void 0:C.id);Y&&C.titleAr===`(${Y})`&&(C.titleAr=Y)});const L="صياغة رسائل تسويقية تخاطب جمهورك المستهدف، وتعزز تفاعله مع علامتك التجارية.",O=t.about.services.find(C=>(C==null?void 0:C.id)==="service-content-copywriting");(O==null?void 0:O.descAr)===L&&(O.descAr=S.about.services.find(C=>C.id==="service-content-copywriting").descAr);const z="إدارة الحملات الإعلانية عبر Meta وTikTok وGoogle لتحقيق أفضل عائد من ميزانيتك الإعلانية.",q=t.about.services.find(C=>(C==null?void 0:C.id)==="service-performance");(q==null?void 0:q.descAr)===z&&(q.descAr=S.about.services.find(C=>C.id==="service-performance").descAr);const J="تصميم رحلة متكاملة للعميل، بدءًا من مشاهدة الإعلان وحتى إتمام الشراء وتحويله إلى عميل دائم.",G=t.about.services.find(C=>(C==null?void 0:C.id)==="service-sales-funnels");(G==null?void 0:G.descAr)===J&&(G.descAr=S.about.services.find(C=>C.id==="service-sales-funnels").descAr)}if(t.clients=Array.isArray(t.clients)?t.clients.filter(m=>m&&typeof m=="object"&&typeof(m.image||m.logo)=="string"&&(m.image||m.logo)).map((m,L)=>({id:m.id||`client-logo-${L+1}`,image:m.image||m.logo})):[],t.teamMembers=Array.isArray(t.teamMembers)?t.teamMembers.filter(m=>m&&typeof m=="object").map((m,L)=>({id:typeof m.id=="string"&&m.id?m.id:`team-member-${L+1}`,name:typeof m.name=="string"?m.name:"",jobTitle:typeof m.jobTitle=="string"?m.jobTitle:"",description:typeof m.description=="string"?m.description:"",image:typeof m.image=="string"?m.image:""})).filter(m=>m.name&&m.jobTitle&&m.description&&m.image):[],!(typeof t.portfolioSeedVersion=="number"&&t.portfolioSeedVersion>=Pe)){const m=Array.isArray(t.works)?t.works:[],L=new Map(m.filter(E=>ke.has(E==null?void 0:E.id)).map(E=>[E.id,E])),O=Date.now(),z=S.works.filter(E=>ke.has(E.id)).map(E=>({...L.get(E.id)||E,createdAt:O}));t.works=[...z,...m.filter(E=>!ke.has(E==null?void 0:E.id)&&!vt.has(E==null?void 0:E.id))];const q=S.works.find(E=>E.id==="project-padel-el-aqrab"),J=t.works.find(E=>(E==null?void 0:E.id)==="project-padel-el-aqrab");q&&J&&(J.metricsEn=q.metricsEn,J.metricsAr=q.metricsAr,J.videoUrl=q.videoUrl);const G=S.works.find(E=>E.id==="project-crispy-boom-world-cup"),C=t.works.find(E=>(E==null?void 0:E.id)==="project-crispy-boom-world-cup");G&&C&&(C.metricsEn=G.metricsEn,C.metricsAr=G.metricsAr,C.videoUrl=G.videoUrl);const Y=S.works.find(E=>E.id==="project-berri-kids-room"),ve=t.works.find(E=>(E==null?void 0:E.id)==="project-berri-kids-room");Y&&ve&&(ve.metricsEn=Y.metricsEn,ve.metricsAr=Y.metricsAr,ve.videoUrl=Y.videoUrl),t.portfolioSeedVersion=Pe}return Array.isArray(t.works)&&(t.works=[...t.works].sort((m,L)=>{const O=m!=null&&m.createdAt?new Date(m.createdAt).getTime():0,z=L!=null&&L.createdAt?new Date(L.createdAt).getTime():0;return O!==z?z-O:0})),t}function St(t=3){return xe().slice(0,t)}async function j(){xe();try{return await at(),await Ut(),!0}catch(t){return console.error("Could not save site content to the database:",t),g($==="ar"?`تعذر حفظ التغييرات على الخادم: ${t.message}`:`Could not save changes to the server: ${t.message}`,"error"),await Xe(),!1}finally{W()}}function Ee(){if(s.settings.whatsapp)return s.settings.whatsapp;const t=(s.settings.contactPhone||"").replace(/\D/g,"");return t?`https://wa.me/${t}`:"#"}function Mt(){const t=document.querySelector(".whatsapp-float");t&&(t.href=Ee())}function Bt(t,e){return new Promise((a,i)=>{const n=new FileReader;n.onprogress=r=>{if(r.lengthComputable&&e){const c=Math.round(r.loaded/r.total*100);e(c)}},n.onload=()=>{e&&e(100),a(n.result)},n.onerror=r=>i(r),n.readAsDataURL(t)})}function Ue({urlInputId:t,fileInputId:e,previewId:a,currentValue:i,isVideoMode:n=!1,onUpdate:r}){const c=document.getElementById(t),l=document.getElementById(e),o=document.getElementById(a);if(!o)return;const d=(f,p=!1)=>{if(!f){o.innerHTML="";return}const v=Z(f)||f,x=(localStorage.getItem("shot_lang")||"ar")==="ar",b=p?x?"🗑️ حذف الفيديو فقط":"🗑️ Remove Video Only":x?"🗑️ حذف الصورة فقط":"🗑️ Remove Image Only";p?o.innerHTML=`
        <div class="media-preview-box" style="margin-top:12px; position:relative; background:rgba(0,0,0,0.5); padding:10px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
          <video src="${v}" controls style="width:100%; max-height:220px; border-radius:var(--radius-md); background:#000; display:block;"></video>
          <div style="margin-top:8px; display:flex; justify-content:flex-end;">
            <button type="button" class="btn-delete-media" style="padding:6px 14px; background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.4); border-radius:var(--radius-md); font-size:0.85rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:var(--transition);">
              ${b}
            </button>
          </div>
        </div>
      `:o.innerHTML=`
        <div class="media-preview-box" style="margin-top:12px; position:relative; background:rgba(0,0,0,0.5); padding:10px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
          <img src="${v}" alt="preview" style="width:100%; max-height:220px; object-fit:cover; border-radius:var(--radius-md); display:block;" />
          <div style="margin-top:8px; display:flex; justify-content:flex-end;">
            <button type="button" class="btn-delete-media" style="padding:6px 14px; background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.4); border-radius:var(--radius-md); font-size:0.85rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:var(--transition);">
              ${b}
            </button>
          </div>
        </div>
      `;const h=o.querySelector(".btn-delete-media");h&&(h.onclick=()=>{c&&(c.value=""),l&&(l.value=""),o.innerHTML="",r&&r("");const y=(localStorage.getItem("shot_lang")||"ar")==="ar";g(p?y?"تم حذف الفيديو فقط (تم الاحتفاظ بباقي الخانات)":"Video removed (form preserved)":y?"تم حذف الصورة فقط (تم الاحتفاظ بباقي الخانات)":"Image removed (form preserved)")})};if(i){const f=n||i.includes("video/")||N(i)||/\.(mp4|webm|ogg|mov)(\?|$)/i.test(i);N(i)?Q(i).then(p=>d(p||i,f)):d(i,f)}if(c&&(c.oninput=()=>{const f=c.value.trim();if(f){const p=n||/\.(mp4|webm|ogg|mov)(\?|$)/i.test(f)||f.includes("youtube.com")||f.includes("youtu.be")||f.includes("vimeo.com")||f.includes("drive.google.com")||N(f);N(f)?Q(f).then(v=>d(v||f,p)):d(f,p),n&&It(f)}else d("",!1);r&&r(f)}),l){const f=async v=>{if(!v)return;const x=n,b=(localStorage.getItem("shot_lang")||"ar")==="ar",h=()=>{l.value=""};if($e(v)){h(),g(b?"ملفات SVG غير مدعومة":"SVG files are not supported","error");return}if(x?!v.type.startsWith("video/"):!v.type.startsWith("image/")){h(),g(b?x?"اختر ملف فيديو صالحًا":"اختر ملف صورة صالحًا":x?"Choose a valid video file":"Choose a valid image file","error");return}if(v.size>33554432){h(),g(b?"الحد الأقصى لحجم الملف هو 32 ميجابايت":"The maximum file size is 32 MB","error");return}o.innerHTML=`
        <div class="upload-progress-box" style="background:rgba(18,32,24,0.9); border:1px solid var(--accent-green); border-radius:var(--radius-md); padding:16px; margin-top:10px; box-shadow:0 4px 20px rgba(253,163,2,0.2);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:0.9rem; font-weight:700;">
            <span style="color:var(--accent-green); display:flex; align-items:center; gap:8px;">
              ${x?"🎬":"📁"} ${x?b?"جاري رفع الفيديو...":"Uploading video file...":b?"جاري رفع الصورة...":"Uploading image file..."}
            </span>
            <span id="upload-pct-num" style="color:var(--text-primary); font-family:var(--font-en); font-size:1rem; font-weight:900;">0%</span>
          </div>
          <div style="width:100%; height:10px; background:rgba(255,255,255,0.1); border-radius:5px; overflow:hidden;">
            <div id="upload-pct-bar" style="width:0%; height:100%; background:linear-gradient(90deg, #22c55e, var(--accent-green)); transition:width 0.1s ease; border-radius:5px;"></div>
          </div>
        </div>
      `;const y=o.querySelector("#upload-pct-num"),A=o.querySelector("#upload-pct-bar"),I=w=>{y&&(y.textContent=w+"%"),A&&(A.style.width=w+"%")};try{if(x){I(30);const w=await X(v);I(70),c&&(c.value=w),d(w,!0),r&&r(w);const k=document.getElementById("adm-w-img");if(k&&!k.value.trim())try{const m=await we(v);m.length>15e4?k.value=await X(ge(m)):k.value=m,nt(k.value)}catch(m){console.warn("Auto thumbnail failed",m)}I(100),g(b?"تم رفع الفيديو بنجاح! (الصورة التلقائية من الفيديو)":"Video uploaded! Thumbnail auto-generated.")}else{const w=await Bt(v,I);if(w.length>2e5){const k=await X(v);c&&(c.value=k),d(k,!1),r&&r(k)}else c&&(c.value=w),d(w,!1),r&&r(w);g(b?"تم رفع الصورة بنجاح!":"Image uploaded successfully!")}}catch(w){o.innerHTML="",g(b?`تعذر رفع الملف: ${w.message}`:`Could not upload file: ${w.message}`,"error")}finally{h()}};l.onchange=v=>{var x;return f((x=v.target.files)==null?void 0:x[0])};const p=l.closest(".media-input-group");p&&(p.ondragover=v=>{v.preventDefault(),v.dataTransfer.dropEffect="copy",p.classList.add("drag-active")},p.ondragleave=v=>{p.contains(v.relatedTarget)||p.classList.remove("drag-active")},p.ondrop=v=>{var x;v.preventDefault(),p.classList.remove("drag-active"),f((x=v.dataTransfer.files)==null?void 0:x[0])})}}function Lt(t,e,a){const i=document.getElementById(t),n=document.getElementById(e);if(!i||!n)return;let r=a;n.value=r,i.querySelectorAll(".star-pick").forEach(c=>{c.onclick=()=>{r=Number(c.dataset.val),n.value=r,i.querySelectorAll(".star-pick").forEach(l=>{l.classList.toggle("active",Number(l.dataset.val)<=r)})}})}function rt(){const t=window.location.hash.replace("#","").toLowerCase();return["home","about","works","clients","team","plans","contacts","admin"].includes(t)?t:"home"}function st(){window.scrollTo({top:0,left:0,behavior:"instant"})}function fe(t){B=t,window.location.hash=t,oe=!1,te=!1,W(),st()}window.addEventListener("hashchange",()=>{const t=rt();t!==B&&(B=t,W(),st())});window.addEventListener("keydown",t=>{(t.ctrlKey||t.metaKey)&&t.shiftKey&&(t.key==="A"||t.key==="a")&&(t.preventDefault(),fe("admin"))});function Pt(){be++,clearTimeout(je),be>=3?(be=0,g($==="ar"?"🔑 تم تفعيل الدخول السري للوحة التحكم":"🔑 Secret Admin Activated"),fe("admin")):je=setTimeout(()=>{be=0},800)}const Nt=window.location.origin,ee=Nt.replace(/\/+$/,"");let he="",Oe=0;async function ot(t){if(t.status===204)return{};if(!(t.headers.get("content-type")||"").toLowerCase().includes("json"))throw new Error("The API returned a non-JSON response. Deploy and restart the Node API, and check the API URL/proxy settings.");try{return await t.json()}catch{throw new Error(`The API returned invalid JSON (${t.status})`)}}async function jt(){if(he&&Date.now()<Oe)return he;const t=await fetch(`${ee}/api/csrf-token`,{credentials:"include"}),e=await ot(t);if(!t.ok||typeof e.csrfToken!="string")throw new Error(e.message||"Could not start a secure session");return he=e.csrfToken,Oe=Date.now()+3e3*1e3,he}async function Rt(){try{const t=await fetch(`${ee}/api/admin-check`,{credentials:"include"}),e=await t.json();if(!t.ok||!e.valid)throw new Error(e.message||"Invalid admin token");return!0}catch{return!1}}async function Dt(t,e){try{return{ok:!0,user:(await U("/api/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:t,password:e})})).user}}catch(a){return{ok:!1,message:a.message||"Authentication failed"}}}async function U(t,e={}){const a=(e.method||"GET").toUpperCase(),i=new Headers(e.headers||{});["GET","HEAD","OPTIONS"].includes(a)||i.set("X-CSRF-Token",await jt());const n=await fetch(`${ee}${t}`,{...e,headers:i,credentials:"include"}),r=await ot(n);if(!n.ok)throw new Error(r.message||`Request failed (${n.status})`);return r}async function X(t){const e=await U("/api/media",{method:"PUT",headers:{"Content-Type":t.type||"application/octet-stream","X-Media-Type":t.type||"application/octet-stream"},body:t});return`${ee}${e.url}`}async function Te(t){if(typeof t=="string"&&N(t)){const e=await Ze(et(t));if(!e)throw new Error("A locally stored media file is missing. Re-upload it before saving.");return X(e)}if(Array.isArray(t)){for(let e=0;e<t.length;e++)t[e]=await Te(t[e]);return t}if(t&&typeof t=="object")for(const e of Object.keys(t))t[e]=await Te(t[e]);return t}async function Ut(){const t=await Te(JSON.parse(JSON.stringify(s))),e=await U("/api/site-content",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});return s=pe(t),F(),e}async function lt(){const t=await U("/api/messages");s.messages=t.messages}async function dt(t){return U("/api/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})}function T(t,e=20){return{Megaphone:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8 a3 3 0 1 1-5.8-1.6"/></svg>`,Video:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>`,Share2:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>`,Palette:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.7-.75 1.7-1.67 0-.44-.18-.86-.47-1.16-.3-.3-.47-.72-.47-1.17 0-.92.75-1.67 1.67-1.67H16c3.3 0 6-2.7 6-6 0-4.6-4.5-8.5-10-8.5z"/></svg>`,Search:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,TrendingUp:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,Check:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,Sun:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,Moon:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,Star:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,Trash:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,Menu:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,X:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,LayoutDashboard:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,FileText:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>`,Briefcase:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,Users:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,CreditCard:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,Inbox:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`,Sliders:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="1" x2="7" y1="14" y2="14"/><line x1="9" x2="15" y1="8" y2="8"/><line x1="17" x2="23" y1="16" y2="16"/></svg>`,LogOut:`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`}[t]||""}function g(t,e="success"){let a=document.querySelector(".toast-container");a||(a=document.createElement("div"),a.className="toast-container",document.body.appendChild(a));const i=document.createElement("div");i.className="toast";const n=document.createElement("span");n.textContent=e==="success"?"✅":"ℹ️";const r=document.createElement("span");r.textContent=String(t),i.append(n,document.createTextNode(" "),r),a.appendChild(i),setTimeout(()=>{i.style.opacity="0",setTimeout(()=>i.remove(),300)},3500)}function Ot(t){ye=t,document.documentElement.setAttribute("data-theme",ye),localStorage.setItem("shot_theme",ye),Be()}function qt(t){$=t,document.documentElement.setAttribute("lang",$),document.documentElement.setAttribute("dir",$==="ar"?"rtl":"ltr"),localStorage.setItem("shot_lang",$),W()}function qe(t){re==null||re.disconnect(),re=null;const e=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!t||typeof IntersectionObserver>"u"||e)return;const a=t.querySelectorAll([".hero-container",".page-header-banner",".section-header",".why-choose-card",".conversion-strategy-card",".campaign-result-card",".service-item",".portfolio-filters",".work-card",".client-logo-card",".testimonial-card",".team-card",".plan-card",".contact-info-card",".contact-form",".footer-container > *"].join(","));a.length&&(re=new IntersectionObserver((i,n)=>{i.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-revealed"),n.unobserve(r.target))})},{threshold:.12,rootMargin:"0px 0px -36px 0px"}),a.forEach((i,n)=>{i.classList.add("scroll-reveal"),i.style.setProperty("--reveal-delay",`${n%4*70}ms`),re.observe(i)}))}function W(){const t=$==="ar";Be();let e=document.querySelector(".whatsapp-float");e||(e=document.createElement("a"),e.className="whatsapp-float",e.target="_blank",e.innerHTML='<svg width="35" height="35" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',document.body.appendChild(e)),e.href=Ee();const a=document.getElementById("app-view");if(!a)return;if(B==="admin"){qe(null),D(a);return}let i=`<div class="page-wrapper${B==="home"?" home-page":""}">`;B==="home"?i+=`
      <section class="hero-section">${Ht()}</section>
      ${Ye.length||s.clients.length?`<div class="client-logos-area"><h2 class="client-logos-title">${t?"شركاء نجاح نفتخر بها":"Partners in Success"}</h2><section class="section client-logos-section">${ut()}</section></div>`:""}
      <section class="section">${Ve()}</section>
      <section class="section">${He()}</section>
      <section class="section">${We(3)}</section>
      <section class="section">${Wt()}</section>
      <section class="section">${Fe(!0,!1)}</section>
      <section class="section">${ze()}</section>
      <section class="section">${Ge()}</section>
    `:B==="about"?i+=`
      <div class="page-header-banner">
        <span class="section-tag">${t?"عن وكالة Ninety Nine":"ABOUT NINETY NINE"}</span>
        <h1 class="gradient-text about-page-title">${t?"روّاد التسويق الرقمي والإنتاج الإبداعي":"Leaders in Performance & Creative Media"}</h1>
      </div>
      <section class="section">${Ve()}</section>
      <section class="section">${He()}</section>
    `:B==="works"?i+=`
      <div class="page-header-banner">${ct(!0)}</div>
      <section class="section">${We(null,!1)}</section>
    `:B==="clients"?i+=`
      <div class="page-header-banner">${mt(!0)}</div>
      <section class="section">${Fe(!1)}</section>
    `:B==="team"?i+=`
      <div class="page-header-banner">
        <span class="section-tag">${t?"فريق العمل":"OUR TEAM"}</span>
        <h1 class="gradient-text">${t?"فريقنا":"Meet Our Team"}</h1>
      </div>
      <section class="section">${zt()}</section>
    `:B==="plans"?i+=`
      <div class="page-header-banner">
        <span class="section-tag">${t?"":"PLANS & SERVICES"}</span>
        <h1 class="gradient-text plans-page-title">${t?"باقات نمو متكاملة لمشروعك":"Tailored Growth Packages"}</h1>
      </div>
      <section class="section">${ze()}</section>
    `:B==="contacts"&&(i+=`
      <div class="page-header-banner">
        <span class="section-tag">${t?"تواصل معنا الآن":"GET IN TOUCH"}</span>
        <h1 class="gradient-text contacts-page-title">${t?"دعنا نطلق علامتك التجارية للقمة":"Let’s Shoot Your Brand To The Moon"}</h1>
      </div>
      <section class="section">${Ge()}</section>
    `),i+="</div>",a.innerHTML=i,Gt(),Xt(),qe(document),xt()}function Be(){const t=$==="ar",e=document.getElementById("navbar");if(!e)return;e.innerHTML=`
    <div class="navbar-container">
      <!-- Secret Admin Trigger 1: Triple Click Logo -->
      <div class="brand-logo-container" id="secret-logo-btn">
        <img src="/logo.webp" alt="Ninety Nine Marketing Agency" class="brand-logo-img" />
      </div>
      
      <ul class="nav-menu ${oe?"open":""}">
        <li><a class="nav-link ${B==="home"?"active":""}" data-view="home">${t?"الرئيسية":"Home"}</a></li>
        <li><a class="nav-link ${B==="about"?"active":""}" data-view="about">${t?"عن الشركة":"About"}</a></li>
        <li><a class="nav-link ${B==="works"?"active":""}" data-view="works">${t?"أعمالنا":"Works"}</a></li>
        <li><a class="nav-link ${B==="clients"?"active":""}" data-view="clients">${t?"عملاؤنا":"Clients"}</a></li>
        <li><a class="nav-link ${B==="team"?"active":""}" data-view="team">${t?"فريقنا":"Our Team"}</a></li>
        <li><a class="nav-link ${B==="plans"?"active":""}" data-view="plans">${t?"الباقات":"Plans"}</a></li>
        <li><a class="nav-link ${B==="contacts"?"active":""}" data-view="contacts">${t?"تواصل معنا":"Contacts"}</a></li>
      </ul>

      <div class="nav-actions">
        <button class="btn-primary" onclick="window.location.hash='contacts'; navigateTo('contacts');" style="padding: 9px 16px; font-size: 0.8rem;">
          ${t?"تواصل معنا":"Contact us"}
        </button>

        <!-- Mobile Toggle Button -->
        <button class="mobile-toggle" id="mobile-nav-toggle" title="القائمة">
          ${T(oe?"X":"Menu",22)}
        </button>
      </div>
    </div>
  `,document.getElementById("secret-logo-btn").onclick=Pt;const a=document.getElementById("mobile-nav-toggle");a&&(a.onclick=()=>{oe=!oe,Be()}),e.querySelectorAll(".nav-link").forEach(i=>{i.onclick=()=>fe(i.dataset.view)})}function Ae(){return`
    <div class="section-consultation-cta">
      <button class="btn-primary" type="button" onclick="window.location.hash='contacts'; navigateTo('contacts');">
        ${$==="ar"?"احجز استشارة مجانية":"Book a Free Consultation"}
      </button>
    </div>
  `}function Ht(){const t=$==="ar",e=s.hero[$],a=t?e.title.replace(/\s+/g," ").trim().split(" بل نحول "):[],i=t&&a.length===2?`
      <span class="hero-title-line hero-title-line-with-icon" dir="rtl">
        <span class="gradient-text">${u(`${a[0]} بل نحول`)}</span>
        <img class="hero-title-icon" src="/Frame%202%20%281%29.png" alt="" aria-hidden="true" />
      </span>
      <span class="hero-title-line gradient-text">${u(a[1])}</span>
    `:`<span class="hero-title-line gradient-text">${u(e.title)}</span>`;return`
    <div class="hero-container">
      <div class="hero-badge">${e.badge}</div>
      <h1 class="hero-title">${i}</h1>
      <p class="hero-subtitle">${e.subtitle}</p>
      
      <div class="hero-cta">
        <button class="btn-primary" onclick="window.location.hash='contacts'; navigateTo('contacts');">
          ${e.secondaryCta}
        </button>
        <button class="btn-secondary" onclick="window.location.hash='works'; navigateTo('works');">
          ${e.primaryCta}
        </button>
      </div>

      <div class="hero-stats">
        ${s.hero.stats.map(n=>`
          <div class="stat-card">
            <div class="stat-number">${n.number}</div>
            <div class="stat-label">${t?n.labelAr:n.labelEn}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `}function He(){const t=$==="ar",e=s.about[$],a=["service-content-copywriting","service-performance","service-sales-funnels"],i={"service-performance":"/1c230547ba0584334325c256f5e175c3c69eab42.webp","service-content-copywriting":"/a8d3afe54742367c7be104552b3aed8a7dba8e4a.webp","service-sales-funnels":"/d5e509dfb30d1797d7273fe3319d1e8be035eb75.webp"},n=[...s.about.services].sort((r,c)=>{const l=a.indexOf(r.id),o=a.indexOf(c.id);return(l<0?a.length:l)-(o<0?a.length:o)});return`
    <div class="section-header about-main-header">
      <span class="section-tag">${e.tag}</span>
      <h2 class="section-title gradient-text about-main-title">${e.title}</h2>
      <p class="section-desc">${e.description}</p>
    </div>

    <div class="about-grid">
      <div class="services-list" style="grid-column: span 2">
        ${n.map(r=>`
          <article
            class="service-item${r.id==="service-sales-funnels"?" service-item-featured":""}"
            style="${i[r.id]?`--service-background-image: url('${i[r.id]}')`:""}"
          >
            <div class="service-icon">${T(r.icon,24)}</div>
            <h4 class="service-title">${t?r.titleAr:r.titleEn}</h4>
            <p class="service-desc">${t?r.descAr:r.descEn}</p>
          </article>
        `).join("")}
      </div>
    </div>
    ${Ae()}
  `}function Ve(){var o;const t=$==="ar",e=S.whyChooseUs[$],a={...e,...(o=s.whyChooseUs)==null?void 0:o[$]},i={partnership:"/fa515f81b6da97c1fdb1d477a9f97210b7f54c34.webp",budget:"/2feb351b5f5233db25bd7354706509d6a45b82ff.webp",tracking:"/60134b5389a4bdf261b46d27b94b1cff0584cb5a.webp",scaling:"/0ea0b2bc4b6fee73b832be2a9e3c524faf82bc14.webp"},n=t?[{number:"1",title:"اجعل قرار الشراء أسهل وأسرع.",description:"وفر تجربة شراء سلسة وعرضًا واضحًا يشجعه على إتمام طلبه دون تردد.",image:"/3c35d24c08bd026891eba506759f2d6972ada0ca.webp"},{number:"2",title:"عزز ثقته وحول اهتمامه إلى قرار.",description:"قدم له المعلومات والحوافز المناسبة، وعالج اعتراضاته لتشجيعه على الشراء.",image:"/30fa01e1c00c44d80a91838e745176e2c51e37e7.webp"},{number:"3",title:"استعد اهتمامه وحفزه على الشراء.",description:"أعد استهدافه برسائل وعروض مناسبة، وشجعه على العودة وإتمام طلبه.",image:"/ebbbbde3bbcd000db1cf9161ea5a2c1b2221085e.webp"}]:[{number:"1",title:"Make buying easier and faster.",description:"Offer a smooth purchasing experience and a clear offer that encourages customers to complete their order without hesitation.",image:"/3c35d24c08bd026891eba506759f2d6972ada0ca.webp"},{number:"2",title:"Build trust and turn interest into a decision.",description:"Provide the right information and incentives, and address objections to encourage customers to buy.",image:"/30fa01e1c00c44d80a91838e745176e2c51e37e7.webp"},{number:"3",title:"Re-engage visitors and encourage a purchase.",description:"Retarget them with relevant messages and offers, and encourage them to return and complete their order.",image:"/ebbbbde3bbcd000db1cf9161ea5a2c1b2221085e.webp"}],r=t?"لا تحتاج دائمًا إلى ميزانية إعلانية أكبر بل إلى استراتيجية تحول المزيد من الزوار إلى عملاء.":"You don't always need a bigger ad budget; you need a strategy that turns more visitors into customers.",c=t?"قد تستثمر مئات الآلاف في حملاتك الإعلانية، ومع ذلك تفقد فرصًا بيعية ثمينة بسبب ثغرات في رحلة العميل. في Ninety Nine، نحلل سلوك جمهورك، ونطور رسائلك التسويقية، ونحسن تجربة الشراء؛ لنساعدك على تحقيق أقصى استفادة من ميزانياتك الإعلانية وزيادة العائد من استثماراتك.":"You may invest hundreds of thousands in advertising campaigns and still lose valuable sales opportunities because of gaps in the customer journey. At Ninety Nine, we analyze audience behavior, refine your marketing messages, and improve the buying experience to help you get the most from your ad budget and increase returns.",l=t?"لماذا تختارنا؟":"Why Choose Us?";return a.title===l&&(a.title=e.title),`
    <div class="section-header why-choose-header why-choose-main-header">
      <span class="section-tag">${a.tag}</span>
      <h2 class="section-title gradient-text why-choose-main-title">${a.title}</h2>
      <p class="section-desc why-choose-intro">${a.introduction}</p>
    </div>

    <div class="why-choose-grid">
      ${s.whyChooseUs.items.map(d=>`
        <div class="why-choose-card">
          ${i[d.id]?`<img class="why-choose-image" src="${i[d.id]}" alt="" loading="lazy" />`:""}
          <h3 class="why-choose-title">${t?d.titleAr:d.titleEn}</h3>
          <p class="why-choose-desc">${t?d.descAr:d.descEn}</p>
        </div>
      `).join("")}
    </div>

    <div class="conversion-strategy">
      <h3 class="conversion-strategy-title">${r}</h3>
      <p class="conversion-strategy-description">${c}</p>
      <div class="conversion-strategy-grid">
        ${n.map(d=>`
          <article class="conversion-strategy-card">
            <span class="conversion-strategy-number">${d.number}</span>
            <h4 class="conversion-strategy-card-title">${d.title}</h4>
            <img class="conversion-strategy-image" src="${d.image}" alt="" loading="lazy" />
            <p class="conversion-strategy-card-description">${d.description}</p>
          </article>
        `).join("")}
      </div>
      <button class="btn-primary conversion-strategy-cta" onclick="window.location.hash='contacts'; navigateTo('contacts');">
        ${t?"احجز استشارة مجانية":"Book a Free Consultation"}
      </button>
    </div>
  `}function Le(t){return{video:"فيديو",ads:"إعلانات",branding:"هوية تجارية",social:"تواصل اجتماعي"}[t]||t}function Vt(t){return{"Performance Ads":"الإعلانات الممولة","Media Production":"إنتاج الفيديوهات","Social Media":"إدارة منصات التواصل",Branding:"تصميم الهوية البصرية","Full Package":"باقة متكاملة"}[t]||t}function ct(t=!1){const e=$==="ar",a=t?"h1":"h2";return`
    <span class="section-tag">${e?"":"OUR SUCCESS PARTNERS"}</span>
    <${a} class="${`${t?"gradient-text works-main-title":"section-title gradient-text works-main-title"}${e?" works-main-title-ar":""}`}">${e?"مشاريع صنعت فرقًا حقيقيًا<br>ونتائج تتحدث عن نفسها.":"Projects that made a real difference, with results that speak for themselves."}</${a}>
    <p class="section-desc works-intro-desc">${e?"من بناء العلامات التجارية إلى الحملات الإعلانية وإطلاق المنتجات، نضع استراتيجياتنا موضع التنفيذ لنصنع قصص نجاح تعكس قيمة الإبداع والتسويق القائم على النتائج.":"We are proud to partner with leading companies, showrooms, and brands across diverse industries in Egypt and beyond. They trusted our strategies, and together we have built success stories and achieved measurable growth."}</p>
  `}function We(t=null,e=!0){const a=$==="ar",i=[{id:"all",labelEn:"All Projects",labelAr:"جميع الأعمال"},{id:"video",labelEn:"Video Commercials",labelAr:"إعلانات الفيديو"},{id:"ads",labelEn:"Performance Ads",labelAr:"حملات ممولة"},{id:"branding",labelEn:"Branding Identity",labelAr:"هوية بصريّة"},{id:"social",labelEn:"Social Media",labelAr:"مواقع التواصل"}],n=xe(),r=se==="all"?n:n.filter(A=>A.category===se),c=t?n:r,l=c.filter(A=>A.category==="video"),o=c.filter(A=>A.category!=="video"),d=t?l.slice(0,t):l,f=t?o.slice(0,t):o,p=t?St(t):c,v=p.length>0&&p.every(A=>A.category==="video"),x=t===null?se==="all":l.length>0&&o.length>0,b=(A,I=!1)=>`
    <div class="works-grid${I?" works-grid--videos":""}">
      ${A.map(w=>`
        <div class="work-card${w.category==="video"?" work-card--video":""}" data-id="${w.id}">
          <div class="work-img-wrapper">
            ${w.image?`<img data-media-ref="${w.image}" src="${V(w.image)}" alt="${a?w.titleAr:w.titleEn}" class="work-img" />`:w.videoUrl?`<video src="${V(w.videoUrl)}" class="work-img" muted playsinline preload="metadata" data-frame-preview aria-hidden="true"></video>`:""}
            ${w.videoUrl?'<div class="work-play-overlay">▶</div>':""}
            <span class="work-category-badge">${Le(w.category)}</span>
          </div>
          <div class="work-info">
            <h3 class="work-title">${a?w.titleAr:w.titleEn}</h3>
            <p class="work-summary">${a?w.summaryAr:w.summaryEn}</p>
            <div class="work-metrics">
              <span class="metric-tag">🔥 ${a?w.metricsAr:w.metricsEn}</span>
            </div>
          </div>
        </div>
      `).join("")}
    </div>
  `,h=(A,I,w=!1,k="")=>I.length?`
      <section class="works-category-section">
        ${A?`<h2 class="gradient-text works-category-title${k?" works-category-title--with-description":""}">${A}</h2>`:""}
        ${k?`<p class="works-category-description">${k}</p>`:""}
        ${b(I,w)}
      </section>
    `:"",y=x?`${h("",d,!0)}${h(a?`تصميمات تصنع الانطباع الأول
وتبرز هويـــــــة علامتك التجارية.`:"Designs, Ads & Other Projects",f,!1,a?"نستعرض مجموعة من أعمالنا في تصميم محتوى السوشيال ميديا لمختلف العلامات التجارية والقطاعات، حيث تلتقي الأفكار الإبداعية مع الهوية البصرية لصناعة محتوى يستحق المشاهدة.":"Explore a selection of our social media design work across brands and industries, where creative ideas meet visual identity to create content worth watching.")}`:b(p,v);return`
    ${e?`<div class="section-header works-section-header">${ct()}</div>`:""}

    ${t===null?`
      <div class="portfolio-filters">
        ${i.map(A=>`
          <button class="filter-btn ${se===A.id?"active":""}" data-cat="${A.id}">
            ${a?A.labelAr:A.labelEn}
          </button>
        `).join("")}
      </div>
    `:""}

    ${y}

    ${t!==null?`
      <div style="display:flex; justify-content:center; margin-top:28px;">
        <button class="btn-secondary works-view-more" onclick="navigateTo('works')">
          ${a?"للمزيد":"View More"}
        </button>
      </div>
    `:""}
    ${Ae()}
  `}function Wt(){const t=$==="ar",e=s.campaignResults[t?"ar":"en"];return`
    <div class="section-header campaign-results-header">
      <h2 class="section-title gradient-text campaign-results-title">${u(e.title)}</h2>
      <p class="section-desc">${u(e.description)}</p>
    </div>
    ${M.length?`
      <div class="campaign-results-grid">
        ${M.map(a=>{const i=t?a.captionAr||a.captionEn:a.captionEn||a.captionAr;return`
            <article
              class="campaign-result-card"
              data-result-id="${u(a.id)}"
              role="button"
              tabindex="0"
              aria-haspopup="dialog"
              aria-label="${u(`${i} - ${t?"عرض التفاصيل":"View details"}`)}"
            >
              <img
                class="campaign-result-image"
                data-media-ref="${u(a.image)}"
                src="${u(V(a.image))}"
                alt="${u(i)}"
                loading="lazy"
              />
              <p class="campaign-result-caption">${u(i)}</p>
              <span class="campaign-result-details-link" aria-hidden="true">${t?"عرض التفاصيل":"View details"} <span>↗</span></span>
            </article>
          `}).join("")}
      </div>
    `:""}
    ${Ae()}
  `}function mt(t=!1){const e=$==="ar",a=t?"h1":"h2";return`
    <span class="section-tag">${e?"":"CLIENTS & TESTIMONIALS"}</span>
    <${a} class="${t?"gradient-text clients-intro-title":"section-title gradient-text clients-intro-title"}">${e?"نجاحات عملائنا خير دليل<br>على قيمة مـــــــا نقدمه.":"Our Clients’ Feedback Is the Best Proof of Our Results!"}</${a}>
    <p class="section-desc clients-intro-desc">${e?"استمع إلى تجارب أصحاب الأعمال الذين شهدوا نقلة حقيقية في مبيعاتهم ونمو أعمالهم بعد الشراكة مع Ninety Nine.":"Hear from business owners who saw a real transformation in sales and business growth after partnering with Ninety Nine."}</p>
  `}function ut(){const t=$==="ar",e=[...Ye,...s.clients],a=e.length?Math.max(1,Math.ceil(1200/(e.length*274))):0,i=Array.from({length:a},()=>e).flat();return`
    ${e.length?`
      <div class="clients-marquee" aria-label="${t?"شعارات شركاء النجاح":"Client partner logos"}">
        <div class="clients-marquee-track">
          ${[0,1,2].map(n=>`
            <div class="clients-marquee-group"${n?' aria-hidden="true"':""}>
              ${i.map(r=>`
                <div class="client-logo-card">
                  <img src="${V(r.image)}" alt="" loading="lazy" />
                </div>
              `).join("")}
            </div>
          `).join("")}
        </div>
      </div>
    `:""}
  `}function Ft(){const t=$==="ar";return`
    <div class="testimonials-grid">
      ${s.testimonials.map(e=>`
        <div class="testimonial-card">
          <p class="testimonial-quote">"${t?e.quoteAr:e.quoteEn}"</p>
          <div class="stars">${Array(e.rating).fill(T("Star",18)).join("")}</div>
          <div class="client-profile">
            <div class="client-name">
              <span>${t?e.nameAr:e.nameEn}</span>
              <span class="verified-badge" role="img" aria-label="${t?"حساب موثق":"Verified account"}">${T("Check",9)}</span>
            </div>
            <div class="client-role">${t?e.roleAr:e.roleEn}</div>
          </div>
        </div>
      `).join("")}
    </div>
    ${Ae()}
  `}function Fe(t=!0,e=!0){return`
    ${t?`<div class="section-header clients-section-header">${mt()}</div>`:""}
    ${e?ut():""}
    ${Ft()}
  `}function zt(){const t=$==="ar";return s.teamMembers.length?`
      <div class="team-grid">
        ${s.teamMembers.map(e=>`
          <article class="team-card" data-id="${u(e.id)}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${u(`${e.name} - ${e.jobTitle}`)}">
            <img class="team-card-image" data-media-ref="${u(e.image)}" src="${u(V(e.image))}" alt="${u(e.name)}" loading="lazy" />
            <div class="team-card-content">
              <h2 class="team-card-name">${u(e.name)}</h2>
              <p class="team-card-role">${u(e.jobTitle)}</p>
            </div>
          </article>
        `).join("")}
      </div>
    `:`<p class="team-empty-state">${t?"سيتم إضافة أعضاء فريقنا قريباً.":"Our team will be introduced here soon."}</p>`}function ze(){const t=$==="ar";return`
    <div class="section-header plans-section-header">
      <span class="section-tag">${t?"":"PLANS & SERVICES"}</span>
      <h2 class="section-title gradient-text plans-main-title">${t?`اخـــــــتر البــــــــــــــــــــــــاقة المنـــــــــاسبة
واترك لنا مهمة تطوير حضورك الرقمي.`:`Choose the Right Package
and Let Us Develop Your Digital Presence.`}</h2>
      <p class="section-desc">${t?"سواء كنت تبدأ رحلتك التسويقية أو تسعى لتوسيع نشاطك، نقدم لك باقات متكاملة تجمع بين صناعة المحتوى وإدارة الحملات الإعلانية والاستراتيجيات التسويقية، وفقًا لاحتياجات مشروعك وأهدافه.":"Whether you are starting your marketing journey or looking to scale your business, our integrated packages combine content creation, campaign management, and marketing strategies tailored to your project needs and goals."}</p>
    </div>

    <div class="plans-grid">
      ${s.plans.map(e=>{const a=t?e.featuresAr:e.featuresEn;return`
          <div class="plan-card ${e.popular?"popular":""}">
            ${e.popular?`<span class="popular-tag">${t?"الأكثر طلباً":"MOST POPULAR"}</span>`:""}
            <h3 class="plan-name">${t?e.nameAr:e.nameEn}</h3>
            <ul class="plan-features">
              ${a.map(i=>`<li>${T("Check",18)} <span>${i}</span></li>`).join("")}
            </ul>
            <button class="btn-primary plan-order-btn" data-id="${e.id}" style="width:100%; justify-content:center;">
              ${t?"اطلب الباقة الآن":"Request Plan Now"}
            </button>
          </div>
        `}).join("")}
    </div>
  `}function pt(){return`
    <div class="contact-social-links">
      ${[{url:s.settings.facebook,label:"Facebook",path:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"},{url:s.settings.instagram,label:"Instagram",path:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"},{url:s.settings.tiktok,label:"TikTok",path:"M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.52.63 3.09 1.73 4.12 1.1 1.07 2.6 1.56 4.08 1.72v4c-1.38-.05-2.76-.38-4-.98-.54-.25-1.05-.57-1.55-.9-.01 2.86.01 5.72-.02 8.58-.08 1.37-.53 2.73-1.34 3.84-1.3 1.85-3.55 3.06-5.82 3.1-1.39.08-2.78-.3-3.96-1.05-1.96-1.24-3.29-3.5-3.33-5.83-.13-1.45.27-2.93 1.03-4.17 1.23-2.03 3.49-3.34 5.86-3.4.42-.03.84-.01 1.26.05v4.21c-.94-.31-2-.22-2.85.29-.62.36-1.1.94-1.35 1.61-.21.52-.26 1.1-.16 1.66.17 1.06.98 2 2 2.36.64.22 1.34.23 1.99.04 1.03-.3 1.88-1.17 2.1-2.22.08-.37.09-.76.09-1.14V.02z"},{url:s.settings.linkedin,label:"LinkedIn",path:"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"}].filter(e=>e.url).map(({url:e,label:a,path:i})=>`
        <a href="${u(e)}" target="_blank" rel="noopener noreferrer" class="contact-social-link" aria-label="${a}">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${i}"/></svg>
        </a>
      `).join("")}
    </div>
  `}function Ge(){const t=$==="ar";return`
    <div class="section-header ${t?"contact-section-header-ar":""}">
      <span class="section-tag">${t?"":"GET IN TOUCH"}</span>
      <h2 class="section-title gradient-text ${t?"contact-section-title-ar":""}">${t?"لنجعل أهدافك التسويقية واقعًا ملموسًا.":"Let’s Shoot Your Brand To The Top"}</h2>
      ${t?'<p class="section-desc contact-section-desc">أخبرنا عن مشروعك وطموحاتك، وسيعمل فريقنا على فهم احتياجاتك،<br>واقتراح الحلول التسويقية المناسبة لتحقيق أهدافك.</p>':""}
    </div>

    <div class="contact-container">
      <div class="contact-info-card">
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg>
          </div>
          <div class="info-details">
            <p>${s.settings.contactEmail}</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L9 10.66a16 16 0 0 0 4.34 4.34l1.21-1.2a2 2 0 0 1 2.11-.46c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92z"></path></svg>
          </div>
          <div class="info-details">
            <p class="contact-phone-number" dir="ltr">${u(s.settings.contactPhone).replace(/0(10|11|12|15)(\d{8})/g,'0<span class="phone-prefix">$1</span>$2')}</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>
          </div>
          <div class="info-details">
            <p>${t?s.settings.officeAddressAr:s.settings.officeAddressEn}</p>
          </div>
        </div>

        ${s.settings.contactPhone||s.settings.whatsapp?`
          <a class="contact-whatsapp-link" href="${Ee()}" target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            ${t?"تواصل معنا واتساب":"Chat with us on WhatsApp"}
          </a>
        `:""}

        ${pt()}
      </div>

      <div class="contact-form">
        <form id="public-contact-form">
          <div class="form-group">
            <label class="form-label">${t?"الاسم بالكامل":"Your Name"}</label>
            <input type="text" id="cf-name" class="form-input" required placeholder="${t?"مثال: عبد العزيز علي":"Alex Smith"}" />
          </div>
          <div class="form-group">
            <label class="form-label">${t?"البريد الإلكتروني":"Email Address"}</label>
            <input type="email" id="cf-email" class="form-input" required placeholder="alex@company.com" />
          </div>
          <div class="form-group">
            <label class="form-label">${t?"رقم الجوال":"Phone Number"}</label>
            <input type="tel" id="cf-phone" class="form-input" required placeholder="+966 50 123 4567" />
          </div>
          <div class="form-group">
            <label class="form-label">${t?"الخدمة المطلوبة":"Service Needed"}</label>
            <input type="text" id="cf-service" class="form-input" required placeholder="${t?"مثال: الإعلانات الممولة":"e.g. Performance Ads"}" />
          </div>
          <div class="form-group">
            <label class="form-label">${t?"تفاصيل المشروع":"Project Details"}</label>
            <textarea id="cf-msg" class="form-textarea" rows="4" required placeholder="${t?"اكتب نبذة عن مشروعك وأهدافك...":"Tell us about your brand goals..."}" ></textarea>
          </div>
          <button type="submit" class="btn-primary" style="width:100%; justify-content:center; padding:15px;">
             ${t?"إرسال الرسالة إلى فريق التسويق":"Send Message To Agency"}
          </button>
        </form>
      </div>
    </div>
  `}function Gt(){const t=$==="ar";document.querySelectorAll(".filter-btn").forEach(a=>{a.onclick=()=>{se=a.dataset.cat,document.getElementById("app-view")&&W()}}),document.querySelectorAll(".work-card").forEach(a=>{const i=a.querySelector("video[data-frame-preview]");if(i){const n=()=>{Number.isFinite(i.duration)&&i.duration>0&&(i.currentTime=Math.min(1,i.duration/2))};i.readyState>=1?n():i.addEventListener("loadedmetadata",n,{once:!0})}a.onclick=()=>{const n=s.works.find(r=>r.id===a.dataset.id);n&&Yt(n)}}),document.querySelectorAll(".campaign-result-card").forEach(a=>{const i=()=>{const n=M.find(r=>r.id===a.dataset.resultId);n&&Jt(n,a)};a.onclick=i,a.onkeydown=n=>{n.key!=="Enter"&&n.key!==" "||(n.preventDefault(),i())}}),document.querySelectorAll(".team-card").forEach(a=>{const i=()=>{const n=s.teamMembers.find(r=>r.id===a.dataset.id);n&&_t(n,a)};a.onclick=i,a.onkeydown=n=>{n.key!=="Enter"&&n.key!==" "||(n.preventDefault(),i())}}),document.querySelectorAll(".plan-order-btn").forEach(a=>{a.onclick=()=>{const i=s.plans.find(n=>n.id===a.dataset.id);i&&Kt(i)}});const e=document.getElementById("public-contact-form");e&&(e.onsubmit=async a=>{a.preventDefault();const i={name:document.getElementById("cf-name").value,email:document.getElementById("cf-email").value,phone:document.getElementById("cf-phone").value,service:document.getElementById("cf-service").value,budget:"Standard",message:document.getElementById("cf-msg").value,date:new Date().toISOString().replace("T"," ").slice(0,16),read:!1};try{const n=await dt(i);s.messages.unshift({...i,id:n.id}),F(),e.reset(),g(t?"شكراً لتواصلك! تم استلام رسالتك وسيتم الرد خلال ساعات.":"Thank you! Message sent to Ninety Nine agency inbox.")}catch(n){console.error("Could not submit contact message:",n),g(t?"تعذر إرسال الرسالة. حاول مرة أخرى لاحقاً.":"Could not send your message. Please try again later.","error")}})}function _e(t){if(!t)return null;if(t.includes("...[local-video]"))return`<div style="padding:40px; text-align:center; background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3); border-radius:var(--radius-md); margin-bottom:20px; color:#f87171;">⚠️ ${$==="ar"?"الفيديو تالف — يرجى إعادة رفعه":"Video corrupted — please re-upload"}</div>`;const e=Z(t)||t,a=e.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]+)/);if(a)return`<iframe src="https://www.youtube.com/embed/${a[1]}?autoplay=1" style="width:100%; height:400px; border:none; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;const i=e.match(/vimeo\.com\/(\d+)/);if(i)return`<iframe src="https://player.vimeo.com/video/${i[1]}?autoplay=1" style="width:100%; height:400px; border:none; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" allow="autoplay" allowfullscreen></iframe>`;const n=e.match(/drive\.google\.com\/file\/d\/([\w-]+)/);return n?`<iframe src="https://drive.google.com/file/d/${n[1]}/preview" style="width:100%; height:400px; border:none; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" allow="autoplay" allowfullscreen></iframe>`:/\.(mp4|webm|ogg|mov)(\?|$)/i.test(e)||e.startsWith("data:video/")||e.startsWith("blob:")?`<video controls playsinline webkit-playsinline preload="metadata" style="width:100%; max-height:420px; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" src="${e}"></video>`:N(t)?`<div style="padding:40px; text-align:center; background:rgba(0,0,0,0.3); border-radius:var(--radius-md); margin-bottom:20px;">⏳ ${$==="ar"?"جاري تحميل الفيديو...":"Loading video..."}</div>`:`<video controls playsinline webkit-playsinline preload="metadata" style="width:100%; max-height:420px; border-radius:var(--radius-md); margin-bottom:20px; background:#000;" src="${e}"></video>`}function gt(){const t=document.getElementById("project-modal");if(t){const e=t.querySelector("video");e&&(e.pause(),e.src="");const a=t.querySelector("iframe");a&&(a.src=""),t.classList.remove("active")}}function _t(t,e){const a=$==="ar";let i=document.getElementById("team-member-modal");i||(i=document.createElement("div"),i.id="team-member-modal",i.className="modal-overlay",document.body.appendChild(i)),i.innerHTML=`
    <div class="modal-card team-profile-modal" role="dialog" aria-modal="true" aria-labelledby="team-profile-name">
      <button class="modal-close" type="button" aria-label="${a?"إغلاق":"Close"}">&times;</button>
      <div class="team-profile-layout">
        <img class="team-profile-image" data-media-ref="${u(t.image)}" src="${u(V(t.image))}" alt="${u(t.name)}" />
        <div class="team-profile-details">
          <h2 class="team-profile-name" id="team-profile-name">${u(t.name)}</h2>
          <p class="team-profile-role">${u(t.jobTitle)}</p>
          <p class="team-profile-description">${u(t.description)}</p>
        </div>
      </div>
    </div>
  `,i.classList.add("active");const n=i.querySelector(".modal-close"),r=()=>{i.classList.remove("active"),e.isConnected&&e.focus()};n.onclick=r,i.onclick=c=>{c.target===i&&r()},i.onkeydown=c=>{c.key==="Escape"&&r()},n.focus(),N(t.image)&&!Z(t.image)&&Q(t.image).then(c=>{const l=i.querySelector(".team-profile-image");c&&i.classList.contains("active")&&(l==null?void 0:l.dataset.mediaRef)===t.image&&(l.src=c)}).catch(c=>{console.error("Could not load the team member photo:",c)})}function Jt(t,e){const a=$==="ar",i=a?t.captionAr||t.captionEn:t.captionEn||t.captionAr,n=a?t.descriptionAr||t.descriptionEn:t.descriptionEn||t.descriptionAr;let r=document.getElementById("campaign-result-modal");r||(r=document.createElement("div"),r.id="campaign-result-modal",r.className="modal-overlay",document.body.appendChild(r)),r.innerHTML=`
    <div class="modal-card campaign-result-modal-card" role="dialog" aria-modal="true" aria-labelledby="campaign-result-modal-title">
      <button class="modal-close" type="button" aria-label="${a?"إغلاق":"Close"}">&times;</button>
      <img
        class="campaign-result-modal-image"
        src="${u(V(t.image))}"
        alt="${u(i)}"
      />
      <div class="campaign-result-modal-copy" dir="${a?"rtl":"ltr"}">
        <h2 id="campaign-result-modal-title">${u(i)}</h2>
        ${n?`<p>${u(n)}</p>`:""}
      </div>
    </div>
  `,r.classList.add("active");const c=r.querySelector(".modal-close"),l=()=>{r.classList.remove("active"),e.isConnected&&e.focus()};c.onclick=l,r.onclick=o=>{o.target===r&&l()},r.onkeydown=o=>{o.key==="Escape"&&l()},c.focus()}function Yt(t){const e=$==="ar",a=Ke(t.projectUrl);let i=document.getElementById("project-modal");i||(i=document.createElement("div"),i.id="project-modal",i.className="modal-overlay",document.body.appendChild(i));const n=!!t.videoUrl,r=Z(t.videoUrl);let c;n?N(t.videoUrl)&&!r?c=`<div style="padding:40px; text-align:center; background:rgba(0,0,0,0.3); border-radius:var(--radius-md); margin-bottom:20px;">⏳ ${e?"جاري تحميل الفيديو...":"Loading video..."}</div>`:c=_e(r||t.videoUrl):c=`<img class="project-modal-image" data-media-ref="${t.image||""}" src="${V(t.image)}" alt="${u(e?t.titleAr:t.titleEn)}" />`,i.innerHTML=`
    <div class="modal-card project-modal-card">
      <button class="modal-close" onclick="closeProjectModal()">&times;</button>
      ${c}
      <span class="work-category-badge" style="position:static; display:inline-block; margin-bottom:12px;">${Le(t.category)}</span>
      <h2 style="font-size:1.8rem; margin-bottom:10px;">${e?t.titleAr:t.titleEn}</h2>
      <p style="color:var(--accent-green); font-weight:700; margin-bottom:16px;">👤 ${e?"العميل:":"Client:"} ${e?t.clientAr:t.clientEn}</p>
      <p style="color:var(--text-secondary); margin-bottom:20px; font-size:1.05rem; line-height:1.7;">${e?t.detailsAr:t.detailsEn}</p>
      <div style="background:var(--bg-card); padding:16px; border-radius:var(--radius-md); border:1px solid var(--border-color); display:flex; gap:10px; align-items:center;">
        <span style="font-size:1.3rem;">📊</span>
        <span style="font-weight:800; color:var(--accent-green);">${e?t.metricsAr:t.metricsEn}</span>
      </div>
      ${a?`
        <a class="btn-primary work-project-link" href="${u(a)}" target="_blank" rel="noopener noreferrer">
          ${e?"زيارة المشروع":"Visit Project"}
        </a>
      `:""}
    </div>
  `,i.classList.add("active");const l=i.querySelector("video");if(l){l.muted=!1;const o=l.play();o&&typeof o.catch=="function"&&o.catch(d=>{d.name!=="NotAllowedError"&&console.warn("Could not start project video playback:",d)})}n&&N(t.videoUrl)&&!r?Q(t.videoUrl).then(o=>{if(o&&i.classList.contains("active")){const d=i.querySelector(".modal-card");if(d){const f=d.querySelector("div");f&&(f.outerHTML=_e(o))}}}):!n&&N(t.image)&&!Z(t.image)&&Q(t.image).then(o=>{const d=i.querySelector("img[data-media-ref]");d&&o&&(d.src=o)}),i.onclick=o=>{o.target===i&&gt()}}function Kt(t){const e=$==="ar";let a=document.getElementById("order-modal");a||(a=document.createElement("div"),a.id="order-modal",a.className="modal-overlay",document.body.appendChild(a)),a.innerHTML=`
    <div class="modal-card">
      <button class="modal-close" onclick="document.getElementById('order-modal').classList.remove('active')">&times;</button>
      <h2 style="font-size:1.6rem; margin-bottom:8px;">${e?"طلب الاشتراك في الباقة":"Complete Plan Order"}</h2>
      <p style="color:var(--accent-green); font-size:1.2rem; font-weight:800; margin-bottom:20px;">
        ${e?t.nameAr:t.nameEn}
      </p>

      <form id="order-form">
        <div class="form-group">
          <label class="form-label">${e?"الاسم بالكامل":"Full Name"}</label>
          <input type="text" id="ord-name" class="form-input" required placeholder="${e?"مثال: محمد أحمد":"John Doe"}" />
        </div>
        <div class="form-group">
          <label class="form-label">${e?"البريد الإلكتروني":"Email Address"}</label>
          <input type="email" id="ord-email" class="form-input" required placeholder="name@company.com" />
        </div>
        <div class="form-group">
          <label class="form-label">${e?"رقم الهاتف / الواتساب":"Phone / WhatsApp"}</label>
          <input type="tel" id="ord-phone" class="form-input" required placeholder="+966 50 000 0000" />
        </div>
        <button type="submit" class="btn-primary" style="width:100%; justify-content:center; padding:14px; margin-top:10px;">
          ${e?"تأكيد إرسال الطلب":"Confirm Order"}
        </button>
      </form>
    </div>
  `,a.classList.add("active"),document.getElementById("order-form").onsubmit=async i=>{i.preventDefault();const n={name:document.getElementById("ord-name").value,email:document.getElementById("ord-email").value,phone:document.getElementById("ord-phone").value,service:`Plan Order: ${e?t.nameAr:t.nameEn}`,budget:"-",message:`Subscription requested for ${t.nameEn}`,date:new Date().toISOString().replace("T"," ").slice(0,16),read:!1};try{const r=await dt(n);s.messages.unshift({...n,id:r.id}),F(),a.classList.remove("active"),g(e?"تم استلام طلبك بنجاح! سيتواصل معك فريق التسويق فوراً":"Order received!")}catch(r){console.error("Could not submit plan order:",r),g(e?"تعذر إرسال الطلب. حاول مرة أخرى لاحقاً.":"Could not submit your order. Please try again later.","error")}}}function Xt(){const t=$==="ar",e=document.getElementById("footer");e&&(e.innerHTML=`
    <div class="footer-container">
      <div class="footer-brand">
        <img src="logo.webp" alt="Ninety Nine Logo" style="height:48px;" />
        <p>${t?"وكالة Ninety Nine للتسويق الرقمي وإنتاج الفيديوهات الإعلانية. نبتكر الاستراتيجيات ونحقق العوائد الاستثنائية.":"Ninety Nine Agency - High Impact Digital Marketing & Commercial Media Studio."}</p>
        ${pt()}
      </div>

      <div class="footer-col">
        <h4>${t?"صفحات الموقع":"Pages"}</h4>
        <ul class="footer-links">
          <li><a onclick="navigateTo('home')">${t?"الرئيسية":"Home"}</a></li>
          <li><a onclick="navigateTo('about')">${t?"عن الشركة":"About"}</a></li>
          <li><a onclick="navigateTo('works')">${t?"معرض الأعمال":"Works"}</a></li>
          <li><a onclick="navigateTo('clients')">${t?"عملاؤنا":"Clients"}</a></li>
          <li><a onclick="navigateTo('team')">${t?"فريقنا":"Our Team"}</a></li>
          <li><a onclick="navigateTo('plans')">${t?"الباقات":"Plans"}</a></li>
          <li><a onclick="navigateTo('contacts')">${t?"تواصل معنا":"Contacts"}</a></li>
        </ul>
      </div>

      <div class="footer-col footer-contact-details">
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg>
          </div>
          <div class="info-details">
            <p>${u(s.settings.contactEmail)}</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L9 10.66a16 16 0 0 0 4.34 4.34l1.21-1.2a2 2 0 0 1 2.11-.46c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92z"></path></svg>
          </div>
          <div class="info-details">
            <p class="contact-phone-number" dir="ltr">${u(s.settings.contactPhone).replace(/0(10|11|12|15)(\d{8})/g,'0<span class="phone-prefix">$1</span>$2')}</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>
          </div>
          <div class="info-details">
            <p>${u(t?s.settings.officeAddressAr:s.settings.officeAddressEn)}</p>
          </div>
        </div>
        ${s.settings.contactPhone||s.settings.whatsapp?`
          <a class="contact-whatsapp-link" href="${u(Ee())}" target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            ${t?"تواصل معنا عبر واتساب":"Chat with us on WhatsApp"}
          </a>
        `:""}
      </div>
    </div>

    <div class="footer-bottom">
      <div>© 2026 وكالة Ninety Nine للتسويق. جميع الحقوق محفوظة.</div>
      <div>تم بناؤه بدقة و ابتكار بواسطة <a href="https://wa.me/elsayed.a.esmail?s=p" target="_blank" style="color:var(--accent-green); text-decoration:underline;">Elsayed A Esmail</a></div>
    </div>
  `)}function D(t){const e=$==="ar";if(!de){Rt().then(async a=>{if(a){try{await lt(),de=!0,D(t)}catch(i){console.error("Could not load admin messages:",i),g(e?"تعذر تحميل صندوق الرسائل من قاعدة البيانات":"Could not load the database inbox","error"),await U("/api/logout",{method:"POST"}).catch(n=>{console.error("Could not clear the failed admin session:",n)}),de=!1,t.innerHTML="",Ce(t)}return}t.innerHTML="",Ce(t)}).catch(a=>{console.error("Could not verify admin session:",a),Ce(t)}),t.innerHTML=`
      <div class="admin-login-screen">
        <div class="modal-card" style="max-width:440px; text-align:center;">
          <img src="logo.webp" style="height:60px; margin:0 auto 20px;" />
          <h2 style="font-size:1.6rem; margin-bottom:8px;">${e?"التحقق من صلاحية الدخول":"Verifying Admin Access"}</h2>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:24px;">
            ${e?"جاري التحقق من الجلسة الآمنة...":"Checking secure admin session..."}
          </p>
        </div>
      </div>
    `;return}Qt(t)}function Ce(t){const e=$==="ar";t.innerHTML=`
    <div class="admin-login-screen">
      <div class="modal-card" style="max-width:440px; text-align:center;">
        <img src="logo.webp" style="height:60px; margin:0 auto 20px;" />
        <h2 style="font-size:1.6rem; margin-bottom:8px;">${e?"دخول لوحة التحكم الآمنة":"Secure Admin Login"}</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:24px;">
          ${e?"أدخل اسم المستخدم وكلمة المرور":"Enter your admin username and password"}
        </p>

        <form id="admin-login-form">
          <input type="text" id="admin-username" class="form-input" style="margin-bottom:14px;" placeholder="${e?"اسم المستخدم":"Username"}" required autofocus />
          <input type="password" id="admin-password" class="form-input" style="margin-bottom:20px;" placeholder="${e?"كلمة المرور":"Password"}" required />
          <div style="display:flex; gap:12px;">
            <button type="button" class="btn-secondary" onclick="navigateTo('home')" style="flex:1; justify-content:center;">
              ${e?"إلغاء":"Cancel"}
            </button>
            <button type="submit" class="btn-primary" style="flex:1.5; justify-content:center;">
              🔓 ${e?"دخول اللوحة":"Authenticate"}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,document.getElementById("admin-login-form").onsubmit=async a=>{a.preventDefault();const i=document.getElementById("admin-username").value.trim(),n=document.getElementById("admin-password").value;if(!i||!n){g(e?"يرجى إدخال اسم المستخدم وكلمة المرور":"Please enter username and password","error");return}const r=await Dt(i,n);if(r.ok)try{await lt(),de=!0,D(t),g(e?"مرحباً بك في لوحة تحكم Ninety Nine الإدارية":"Welcome to Ninety Nine Admin Panel")}catch(c){console.error("Could not load admin messages:",c),await U("/api/logout",{method:"POST"}).catch(l=>{console.error("Could not clear the failed admin session:",l)}),g(e?"تعذر تحميل صندوق الرسائل من قاعدة البيانات":"Could not load the database inbox","error")}else g(e?"فشل تسجيل الدخول: "+r.message:"Login failed: "+r.message,"error")}}function Qt(t){const e=$==="ar",a=s.messages.filter(n=>!n.read).length;t.innerHTML=`
    <div class="admin-fullscreen-overlay">
      <!-- Admin Sidebar / Mobile Drawer Menu -->
      <aside class="admin-sidebar ${te?"open":""}">
        <div class="admin-sidebar-header">
          <div class="admin-brand-box">
            <img src="logo.webp" />
            <span style="font-weight:900; font-size:1.15rem; color:var(--accent-green);">الإدارة</span>
          </div>
          <span class="admin-badge-live">مباشر</span>
        </div>

        <ul class="admin-nav-list">
          <li class="admin-nav-item">
            <button class="${P==="overview"?"active":""}" data-tab="overview">
              <span>${T("LayoutDashboard",18)} ${e?"نظرة عامة والإحصائيات":"Overview"}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="stats"?"active":""}" data-tab="stats">
              <span>${T("TrendingUp",18)} ${e?"إحصاءات الصفحة":"Stats Cards"}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="content"?"active":""}" data-tab="content">
              <span>${T("FileText",18)} ${e?"محتوى الواجهة الرئيسية":"Hero Content"}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="about"?"active":""}" data-tab="about">
              <span>${T("FileText",18)} ${e?"محتوى صفحة من نحن":"About Page"}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="works"?"active":""}" data-tab="works">
              <span>${T("Briefcase",18)} ${e?"إدارة معرض الأعمال":"Portfolio Works"}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="campaign-results"?"active":""}" data-tab="campaign-results">
              <span>${T("TrendingUp",18)} ${e?"نتائج الحملات":"Campaign Results"}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="clients"?"active":""}" data-tab="clients">
              <span>${T("Users",18)} ${e?"شعارات العملاء والتقييمات":"Clients & Reviews"}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="team"?"active":""}" data-tab="team">
              <span>${T("Users",18)} ${e?"إدارة فريق العمل":"Team Members"}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="plans"?"active":""}" data-tab="plans">
              <span>${T("CreditCard",18)} ${e?"إدارة الباقات والخدمات":"Plans & Services"}</span>
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="messages"?"active":""}" data-tab="messages">
              <span>${T("Inbox",18)} ${e?"صندوق الوارد والطلبات":"Messages Inbox"}</span>
              ${a>0?`<span class="badge-status badge-red">${a}</span>`:""}
            </button>
          </li>
          <li class="admin-nav-item">
            <button class="${P==="settings"?"active":""}" data-tab="settings">
              <span>${T("Sliders",18)} ${e?"الإعدادات والنسخ":"Settings"}</span>
            </button>
          </li>
        </ul>

        <div class="admin-sidebar-footer">
          <div class="admin-user-info">
            <div class="admin-avatar">S</div>
            <div>
              <div style="font-weight:800; font-size:0.95rem;">إدارة Ninety Nine</div>
              <div style="color:var(--text-muted); font-size:0.78rem;">مدير النظام</div>
            </div>
          </div>
          <button class="btn-secondary" id="admin-exit-btn" style="width:100%; justify-content:center; padding:10px; border-color:rgba(239,68,68,0.4); color:#f87171;">
            ${T("LogOut",18)} ${e?"الخروج للموقع":"Exit Admin"}
          </button>
        </div>
      </aside>

      <!-- Admin Main Viewport -->
      <main class="admin-main-viewport">
        <header class="admin-topbar">
          <div class="admin-topbar-title">
            ${Zt(P)}
          </div>
          
          <div style="display:flex; align-items:center; gap:12px;">
            <button class="btn-secondary" onclick="navigateTo('home')" style="padding:8px 16px; font-size:0.88rem;">
              🌐 ${e?"معاينة الموقع":"View Site"}
            </button>
            
            <!-- Mobile Admin Navigation Hamburger Button -->
            <button class="admin-mobile-toggle" id="admin-mobile-toggle-btn" title="قائمة الإدارة">
              ${T(te?"X":"Menu",22)}
            </button>
          </div>
        </header>

        <div class="admin-content-area">
          ${ea(P)}
        </div>
      </main>
    </div>
  `;const i=document.getElementById("admin-mobile-toggle-btn");i&&(i.onclick=()=>{te=!te,D(t)}),t.querySelectorAll(".admin-nav-list button").forEach(n=>{n.onclick=()=>{P=n.dataset.tab,te=!1,D(t)}}),document.getElementById("admin-exit-btn").onclick=async()=>{try{await U("/api/logout",{method:"POST"}),de=!1,te=!1,fe("home")}catch(n){console.error("Could not end admin session:",n),g(e?"تعذر إنهاء جلسة الإدارة":"Could not end the admin session","error")}},aa(P,t)}function Zt(t){const e=$==="ar";return{overview:e?"📊 نظرة عامة وتحليلات الأداء الحية":"📊 Realtime Performance Analytics",stats:e?"📈 تحكم في إحصاءات الصفحة":"📈 Hero Stats Manager",content:e?"📝 محرر عناوين ونصوص الواجهة":"📝 Main Hero & Text Editor",about:e?"ℹ️ تعديل محتوى صفحة عن الشركة":"ℹ️ About Page Editor",works:e?"💼 إدارة مشاريع وقصص نجاح البورتفوليو":"💼 Portfolio Projects Management","campaign-results":e?"📊 إدارة نتائج الحملات":"📊 Campaign Results Management",clients:e?"👥 إدارة شركاء النجاح وتقييمات العملاء":"👥 Clients & Reviews Management",team:e?"👥 إدارة فريق العمل":"👥 Team Members Management",plans:e?"💳 تخصيص أسعار ومزايا باقات النمو":"💳 Pricing Packages Manager",messages:e?"📬 صندوق رسائل اتصل بنا وطلبات الباقات":"📬 Incoming Inquiries & Orders Inbox",settings:e?"⚙️ إعدادات الحماية وتخزين البيانات":"⚙️ Security & Data Backup Settings"}[t]||""}function ea(t){const e=$==="ar";if(t==="overview"){const a=s.messages.filter(n=>!n.read).length,i=s.messages.slice(0,4);return`
      <!-- Welcome Header Banner -->
      <div style="background: linear-gradient(135deg, rgba(253, 163, 2, 0.15) 0%, rgba(29, 20, 8, 0.95) 100%); border: 1px solid var(--accent-green); border-radius: var(--radius-lg); padding: 24px 30px; margin-bottom: 28px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
        <div>
          <h2 style="font-size: 1.6rem; margin-bottom: 6px;" class="gradient-text">${e?"🚀 مرحباً بك في لوحة تحكم Ninety Nine الإدارية":"🚀 Welcome to Ninety Nine Executive Command Center"}</h2>
          <p style="color: var(--text-secondary); font-size: 0.95rem; margin: 0;">
            ${e?"إليك الملخص التكتيكي للأداء والطلبات والتحليلات الحية للموقع اليوم.":"Here is your live tactical overview of website metrics, portfolio, and leads."}
          </p>
        </div>
        <div style="display: flex; gap: 10px;">
          <span class="pill-badge pill-green">🟢 ${e?"النظام يعمل بكفاءة":"System Operational"}</span>
          ${a>0?`<span class="pill-badge pill-red">📬 ${a} ${e?"طلبات غير مقروءة":"Unread"}</span>`:""}
        </div>
      </div>

      <!-- Top KPI Metric Cards -->
      <div class="admin-metrics-row">
        <div class="admin-metric-box">
          <div class="metric-header">
            <div class="metric-icon-wrap">${T("Inbox",22)}</div>
            <span class="metric-trend pill-badge ${a>0?"pill-red":"pill-green"}">${a>0?`${a} ${e?"جديد":"New"}`:e?"مستقر":"Up to date"}</span>
          </div>
          <div class="metric-val">${s.messages.length}</div>
          <div class="metric-lbl">${e?"إجمالي الطلبات والاستفسارات":"Total Inquiries"}</div>
        </div>

        <div class="admin-metric-box">
          <div class="metric-header">
            <div class="metric-icon-wrap">${T("Briefcase",22)}</div>
            <span class="metric-trend pill-badge pill-blue">🎬 ${s.works.filter(n=>n.category==="video").length} ${e?"فيديو":"Videos"}</span>
          </div>
          <div class="metric-val">${s.works.length}</div>
          <div class="metric-lbl">${e?"مشاريع البورتفوليو النشطة":"Portfolio Projects"}</div>
        </div>

        <div class="admin-metric-box">
          <div class="metric-header">
            <div class="metric-icon-wrap">${T("Users",22)}</div>
            <span class="metric-trend pill-badge pill-green">⭐ 5.0 / 5.0</span>
          </div>
          <div class="metric-val">${s.testimonials.length}</div>
          <div class="metric-lbl">${e?"تقييمات العملاء وشركاء النجاح":"Client Testimonials"}</div>
        </div>

        <div class="admin-metric-box">
          <div class="metric-header">
            <div class="metric-icon-wrap">${T("CreditCard",22)}</div>
            <span class="metric-trend pill-badge pill-purple">${e?"باقات النمو":"Growth Plans"}</span>
          </div>
          <div class="metric-val">${s.plans.length}</div>
          <div class="metric-lbl">${e?"باقات الخدمات المتوفرة":"Active Service Plans"}</div>
        </div>
      </div>

      <!-- Main Overview Content Grid (Quick Actions & System Status) -->
      <div class="overview-grid-two-col">
        <!-- Quick Control Actions Card -->
        <div class="admin-card">
          <div class="admin-card-header">
            <h3 style="font-size: 1.25rem; display: flex; align-items: center; gap: 10px;">
              ⚡ <span>${e?"إجراءات الإدارة السريعة":"Quick Admin Actions"}</span>
            </h3>
            <span style="font-size: 0.82rem; color: var(--accent-green); font-weight: 700;">${e?"نقرة واحدة للتنفيذ":"1-Click Execution"}</span>
          </div>

          <div class="overview-action-grid">
            <button class="action-tile-btn" onclick="openEditWorkModal()">
              <div class="action-tile-icon">➕</div>
              <div>
                <div>${e?"إضافة مشروع جديد":"Add New Work"}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${e?"بورتفوليو، فيديو أو هوية":"Portfolio, Video, Ads"}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="openEditTestimonialModal()">
              <div class="action-tile-icon">⭐</div>
              <div>
                <div>${e?"إضافة تقييم جديد":"Add Testimonial"}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${e?"رأي عميل وتقييم بالنجوم":"Client Review & Rating"}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="openEditPlanModal()">
              <div class="action-tile-icon">💳</div>
              <div>
                <div>${e?"إضافة باقة جديدة":"Add Service Plan"}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${e?"باقة نمو ومزايا جديدة":"New Plan & Features"}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="activeAdminTab='content'; renderApp();">
              <div class="action-tile-icon">📝</div>
              <div>
                <div>${e?"تعديل نصوص الواجهة":"Edit Hero Text"}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${e?"العناوين والأوصاف الرئيسية":"Titles & Descriptions"}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="activeAdminTab='messages'; renderApp();">
              <div class="action-tile-icon">📬</div>
              <div>
                <div>${e?"صندوق الوارد والطلبات":"View All Messages"}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${e?`إجمالي ${s.messages.length} رسالة`:`${s.messages.length} Inquiries`}</div>
              </div>
            </button>

            <button class="action-tile-btn" onclick="activeAdminTab='settings'; renderApp();">
              <div class="action-tile-icon">⚙️</div>
              <div>
                <div>${e?"إعدادات الواتساب والحماية":"Security & WhatsApp"}</div>
                <div style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">${e?"رقم الواتساب والرمز السري":"PIN & Contact Info"}</div>
              </div>
            </button>
          </div>
        </div>

        <!-- System & Security Health Status Card -->
        <div class="admin-card">
          <div class="admin-card-header">
            <h3 style="font-size: 1.25rem; display: flex; align-items: center; gap: 10px;">
              🖥️ <span>${e?"حالة السيرفر والتطبيق":"System Health & Security"}</span>
            </h3>
            <span class="pill-badge pill-green">🟢 مباشر</span>
          </div>

          <div class="sys-status-list">
            <div class="sys-status-item">
              <div class="sys-status-label">
                <span>⚡</span>
                <span>${e?"حالة خادم الويب":"Web Server Status"}</span>
              </div>
              <span style="color: var(--accent-green); font-weight: 800;">متصل بنسبة 100٪</span>
            </div>

            <div class="sys-status-item">
              <div class="sys-status-label">
                <span>💾</span>
                <span>${e?"الحفظ في قاعدة البيانات":"Database Persistence"}</span>
              </div>
              <span class="pill-badge pill-blue">MySQL</span>
            </div>

            <div class="sys-status-item">
              <div class="sys-status-label">
                <span>🔒</span>
                <span>${e?"حماية لوحة التحكم":"Admin Authentication"}</span>
              </div>
              <span style="font-weight: 800; color: var(--accent-green); font-family: var(--font-en);">JWT</span>
            </div>

            <div class="sys-status-item">
              <div class="sys-status-label">
                <span>🌐</span>
                <span>${e?"لغة واجهة الموقع":"Current Language"}</span>
              </div>
              <span class="pill-badge pill-purple">العربية (من اليمين إلى اليسار)</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Inquiries Section -->
      <div class="admin-table-card">
        <div style="padding: 20px 24px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--glass-border);">
          <h3 style="font-size: 1.2rem; display: flex; align-items: center; gap: 10px;">
            📬 <span>${e?"أحدث طلبات الاتصال والاستفسارات":"Recent Incoming Inquiries"}</span>
          </h3>
          <button class="btn-secondary" onclick="activeAdminTab='messages'; renderApp();" style="padding: 6px 14px; font-size: 0.85rem;">
            ${e?"عرض كافة الرسائل ("+s.messages.length+")":"View All Inquiries"}
          </button>
        </div>

        ${i.length===0?`<p style="padding:24px; color:var(--text-muted);">${e?"لا توجد رسائل حالياً":"No recent messages"}</p>`:`
          <table class="admin-table-styled">
            <thead>
              <tr>
                <th>${e?"الراسل":"Sender"}</th>
                <th>${e?"رقم التواصل":"Contact"}</th>
                <th>${e?"نوع الخدمة":"Service"}</th>
                <th>${e?"التاريخ":"Date"}</th>
                <th>${e?"الحالة":"Status"}</th>
              </tr>
            </thead>
            <tbody>
              ${i.map(n=>`
                <tr style="${n.read?"":"background:rgba(253,163,2,0.1);"}">
                  <td><strong style="color:var(--text-primary);">${u(n.name)}</strong></td>
                  <td><span style="font-family:var(--font-en); font-size:0.9rem; color:var(--text-secondary);">📞 ${u(n.phone)}</span></td>
                  <td><span class="pill-badge pill-purple">${u(n.service)}</span></td>
                  <td><span class="pill-badge pill-blue">⏱️ ${u(n.date)}</span></td>
                  <td>
                    ${n.read?`<span class="pill-badge pill-green">${e?"🟢 مقروء":"Read"}</span>`:`<span class="pill-badge pill-red">${e?"🔴 غير مقروء":"Unread"}</span>`}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `}
      </div>
    `}if(t==="stats")return`
      <div class="admin-card">
        <form id="admin-stats-form">
          <h3 style="color:var(--accent-green); margin-bottom:18px;">📈 ${e?"إحصاءات الصفحة الرئيسية":"Hero Statistics Cards"}</h3>
          <p style="color:var(--text-muted); margin-bottom:24px;">${e?"اضبط النص والرقم لكل بطاقة من الأربع بطاقات الإحصاء في الصفحة الرئيسية.":"Manage each of the four stat cards displayed on the homepage."}</p>

          ${s.hero.stats.map((a,i)=>`
            <div class="admin-card" style="padding:20px; margin-bottom:18px; background: rgba(253,163,2,0.03); border: 1px solid var(--border-color);">
              <h4 style="margin-bottom:16px; color:var(--accent-green);">${e?"بطاقة الإحصاء":"Stat Card"} ${i+1}</h4>
              <div class="form-group">
                <label class="form-label">${e?"القيمة/الرقم":"Number / Value"}</label>
                <input type="text" id="stat-number-${i}" class="form-input" value="${a.number}" />
              </div>
              <div class="form-group">
                <label class="form-label">${e?"العنوان بالعربي":"Arabic Label"}</label>
                <input type="text" id="stat-label-ar-${i}" class="form-input" value="${a.labelAr}" />
              </div>
              <div class="form-group">
                <label class="form-label">${e?"العنوان بالإنجليزية":"English Label"}</label>
                <input type="text" id="stat-label-en-${i}" class="form-input" value="${a.labelEn}" />
              </div>
            </div>
          `).join("")}

          <button type="submit" class="btn-primary" style="margin-top:8px;">💾 ${e?"حفظ كل إحصاءات الصفحة":"Save All Stats"}</button>
        </form>
      </div>
    `;if(t==="content")return`
      <div class="admin-card">
        <form id="admin-content-form">
          <h3 style="color:var(--accent-green); margin-bottom:16px;">🇸🇦 ${e?"محتوى الواجهة باللغة العربية":"Arabic Interface Content"}</h3>
          <div class="form-group">
            <label class="form-label">العنوان الرئيسي</label>
            <input type="text" id="adm-hero-title-ar" class="form-input" value="${s.hero.ar.title}" />
          </div>
          <div class="form-group">
            <label class="form-label">الوصف الفرعي</label>
            <textarea id="adm-hero-sub-ar" class="form-textarea" rows="2">${s.hero.ar.subtitle}</textarea>
          </div>

          <h3 style="color:var(--accent-green); margin-top:30px; margin-bottom:16px;">🇺🇸 محتوى الواجهة باللغة الإنجليزية</h3>
          <div class="form-group">
            <label class="form-label">العنوان الرئيسي (بالإنجليزية)</label>
            <input type="text" id="adm-hero-title-en" class="form-input" value="${s.hero.en.title}" />
          </div>
          <div class="form-group">
            <label class="form-label">الوصف الفرعي (بالإنجليزية)</label>
            <textarea id="adm-hero-sub-en" class="form-textarea" rows="2">${s.hero.en.subtitle}</textarea>
          </div>

          <button type="submit" class="btn-primary" style="margin-top:16px;">💾 ${e?"حفظ التعديلات فوراً":"Save Changes"}</button>
        </form>
      </div>
    `;if(t==="about")return`
      <div class="admin-card">
        <form id="admin-about-form">
          <h3 style="color:var(--accent-green); margin-bottom:16px;">🇸🇦 ${e?"عن الشركة (عربي)":"About (Arabic)"}</h3>
          <div class="form-group">
            <label class="form-label">العنوان الفرعي</label>
            <input type="text" id="adm-about-tag-ar" class="form-input" value="${s.about.ar.tag}" />
          </div>
          <div class="form-group">
            <label class="form-label">${e?"العنوان الرئيسي":"Title"}</label>
            <input type="text" id="adm-about-title-ar" class="form-input" value="${s.about.ar.title}" />
          </div>
          <div class="form-group">
            <label class="form-label">${e?"الوصف":"Description"}</label>
            <textarea id="adm-about-desc-ar" class="form-textarea" rows="4">${s.about.ar.description}</textarea>
          </div>

          <h3 style="color:var(--accent-green); margin-top:30px; margin-bottom:16px;">🇺🇸 عن الشركة (بالإنجليزية)</h3>
          <div class="form-group">
            <label class="form-label">العنوان الفرعي (بالإنجليزية)</label>
            <input type="text" id="adm-about-tag-en" class="form-input" value="${s.about.en.tag}" />
          </div>
          <div class="form-group">
            <label class="form-label">العنوان الرئيسي (بالإنجليزية)</label>
            <input type="text" id="adm-about-title-en" class="form-input" value="${s.about.en.title}" />
          </div>
          <div class="form-group">
            <label class="form-label">الوصف (بالإنجليزية)</label>
            <textarea id="adm-about-desc-en" class="form-textarea" rows="4">${s.about.en.description}</textarea>
          </div>

          <button type="submit" class="btn-primary" style="margin-top:16px;">💾 ${e?"حفظ تعديلات صفحة About":"Save About Page"}</button>
        </form>
      </div>
    `;if(t==="works")return`
      <div class="admin-table-card">
        <div style="padding:24px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--glass-border);">
          <h3 style="font-size:1.3rem;">💼 ${e?"مشاريع وقصص نجاح البورتفوليو":"Portfolio Projects"}</h3>
          <button class="btn-primary" id="add-work-trigger">➕ ${e?"إضافة مشروع جديد":"Add Work"}</button>
        </div>

        <table class="admin-table-styled">
          <thead>
            <tr>
              <th>${e?"المشروع والصورة":"Project & Preview"}</th>
              <th>${e?"التصنيف":"Category"}</th>
              <th>${e?"العميل":"Client"}</th>
              <th>${e?"النتائج":"Metrics"}</th>
              <th>${e?"إجراء":"Action"}</th>
            </tr>
          </thead>
          <tbody>
            ${s.works.map(a=>`
              <tr>
                <td>
                  <div class="admin-row-item">
                    <img data-media-ref="${a.image||""}" src="${V(a.image)}" alt="${a.titleAr}" class="admin-row-thumb" />
                    <div class="admin-row-info">
                      <div class="admin-row-title">${e?a.titleAr:a.titleEn}</div>
                    </div>
                  </div>
                </td>
                <td><span class="pill-badge pill-green">🎬 ${Le(a.category)}</span></td>
                <td><span class="pill-badge pill-blue">👤 ${e?a.clientAr:a.clientEn}</span></td>
                <td><span style="font-weight:800; color:var(--accent-green);">${e?a.metricsAr:a.metricsEn}</span></td>
                <td>
                  <div style="display:flex; gap:8px;">
                    <button class="icon-btn edit-work-btn" data-id="${a.id}" style="width:38px; height:38px; color:var(--accent-green); border-color:var(--border-color);" title="${e?"تعديل":"Edit"}">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="icon-btn delete-work-btn" data-id="${a.id}" style="width:38px; height:38px; color:#f87171; border-color:rgba(239,68,68,0.4);" title="${e?"حذف":"Delete"}">
                      ${T("Trash",18)}
                    </button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;if(t==="campaign-results"){const a=M.find(n=>n.id===ae),i=R||(a==null?void 0:a.image)||"";return`
      <div class="admin-card">
        <form id="campaign-results-content-form">
          <h3 style="color:var(--accent-green); margin-bottom:18px;">${e?"عنوان ووصف القسم":"Section Heading & Description"}</h3>
          <div class="form-group">
            <label class="form-label">${e?"العنوان بالعربية":"Arabic title"}</label>
            <input id="campaign-results-title-ar" class="form-input" maxlength="500" value="${u(s.campaignResults.ar.title)}" />
          </div>
          <div class="form-group">
            <label class="form-label">${e?"الوصف بالعربية":"Arabic description"}</label>
            <textarea id="campaign-results-description-ar" class="form-textarea" rows="3" maxlength="3000">${u(s.campaignResults.ar.description)}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">${e?"العنوان بالإنجليزية":"English title"}</label>
            <input id="campaign-results-title-en" class="form-input" maxlength="500" value="${u(s.campaignResults.en.title)}" />
          </div>
          <div class="form-group">
            <label class="form-label">${e?"الوصف بالإنجليزية":"English description"}</label>
            <textarea id="campaign-results-description-en" class="form-textarea" rows="3" maxlength="3000">${u(s.campaignResults.en.description)}</textarea>
          </div>
          <button type="submit" class="btn-primary">💾 ${e?"حفظ عنوان ووصف القسم":"Save Section Copy"}</button>
        </form>
      </div>

      <section class="admin-table-card campaign-results-admin-list">
        <div class="campaign-results-admin-header">
          <h3>${e?"بطاقات نتائج الحملات":"Campaign Result Cards"}</h3>
          <span class="pill-badge pill-green">${M.length} ${e?"بطاقة":"cards"}</span>
        </div>
        <div class="campaign-results-admin-grid">
          ${M.length?M.map(n=>`
            <article class="campaign-result-admin-card">
              <img src="${u(V(n.image))}" alt="" loading="lazy" />
              <p>${u(n.captionAr||n.captionEn)}</p>
              <div class="campaign-result-admin-actions">
                <button class="btn-secondary campaign-result-edit-btn" data-id="${u(n.id)}" type="button">${e?"تعديل":"Edit"}</button>
                <button class="icon-btn campaign-result-delete-btn" data-id="${u(n.id)}" type="button" aria-label="${e?"حذف بطاقة النتيجة":"Delete result card"}" title="${e?"حذف":"Delete"}">${T("Trash",18)}</button>
              </div>
            </article>
          `).join(""):`
            <p class="campaign-results-empty">${e?"لا توجد بطاقات نتائج بعد. أضف صورة وتعليقًا لعرضهما هنا.":"No result cards yet. Add an image and captions to display them here."}</p>
          `}
        </div>
      </section>

      <div class="admin-card campaign-result-editor">
        <h3 style="color:var(--accent-green); margin-bottom:18px;">${a?e?"تعديل بطاقة نتيجة":"Edit Result Card":e?"إضافة بطاقة نتيجة":"Add Result Card"}</h3>
        <form id="campaign-result-form">
          <div class="form-group">
            <label class="form-label" for="campaign-result-image">${e?"صورة نتيجة الحملة":"Campaign result image"}</label>
            <input id="campaign-result-image" class="form-input" type="file" accept="image/*" />
            <small class="campaign-result-upload-status" id="campaign-result-upload-status" aria-live="polite"></small>
            <img class="campaign-result-editor-preview" id="campaign-result-image-preview" src="${u(V(i))}" alt=""${i?"":" hidden"} />
          </div>
          <div class="form-group">
            <label class="form-label" for="campaign-result-caption-ar">${e?"التعليق بالعربية":"Arabic caption"}</label>
            <textarea id="campaign-result-caption-ar" class="form-textarea" rows="2" maxlength="2000">${u((a==null?void 0:a.captionAr)||"")}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="campaign-result-caption-en">${e?"التعليق بالإنجليزية":"English caption"}</label>
            <textarea id="campaign-result-caption-en" class="form-textarea" rows="2" maxlength="2000">${u((a==null?void 0:a.captionEn)||"")}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="campaign-result-description-ar">${e?"الوصف بالعربية":"Arabic description"}</label>
            <textarea id="campaign-result-description-ar" class="form-textarea" rows="4" maxlength="5000">${u((a==null?void 0:a.descriptionAr)||"")}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="campaign-result-description-en">${e?"الوصف بالإنجليزية":"English description"}</label>
            <textarea id="campaign-result-description-en" class="form-textarea" rows="4" maxlength="5000">${u((a==null?void 0:a.descriptionEn)||"")}</textarea>
          </div>
          <div class="campaign-result-editor-actions">
            <button type="submit" class="btn-primary">${e?"💾 حفظ بطاقة النتيجة":"💾 Save Result Card"}</button>
            ${a?`<button type="button" class="btn-secondary" id="campaign-result-cancel-edit">${e?"إلغاء التعديل":"Cancel Edit"}</button>`:""}
          </div>
        </form>
      </div>
    `}if(t==="clients"){const a=s.clients.filter(i=>i.image);return`
      <div class="client-management-stack">
        <section class="admin-table-card client-logo-manager">
          <div class="client-logo-manager-header">
            <div>
              <h3 style="font-size:1.3rem;">🏷️ ${e?"شعارات شركاء النجاح":"Client Brand Logos"}</h3>
              <p>${e?"أضف شعارات العملاء كصور فقط، ويمكنك سحب عدة صور وإفلاتها هنا.":"Add client logos as images. Drag and drop multiple files here."}</p>
            </div>
            <span class="pill-badge pill-green">${a.length} ${e?"شعار":"logos"}</span>
          </div>

          <div class="client-logo-dropzone" id="client-logo-dropzone" role="button" tabindex="0" aria-controls="client-logo-files">
            <input id="client-logo-files" type="file" accept="image/*" multiple hidden />
            <span class="client-logo-drop-icon">↥</span>
            <strong>${e?"اسحب صور الشعارات وأفلتها هنا":"Drop logo images here"}</strong>
            <span>${e?"أو اضغط لاختيار الصور — PNG أو JPG أو WebP":"or click to browse — PNG, JPG, or WebP"}</span>
            <span class="client-logo-upload-status" id="client-logo-upload-status" aria-live="polite"></span>
          </div>

          <div class="client-logo-admin-grid">
            ${a.length?a.map(i=>`
              <div class="client-logo-admin-item">
                <div class="client-logo-admin-preview">
                  <img src="${V(i.image)}" alt="" loading="lazy" />
                </div>
                <button class="icon-btn delete-client-logo-btn" data-id="${i.id}" type="button" title="${e?"حذف الشعار":"Delete logo"}" aria-label="${e?"حذف الشعار":"Delete logo"}">
                  ${T("Trash",18)}
                </button>
              </div>
            `).join(""):`
              <p class="client-logo-empty">${e?"لا توجد شعارات مضافة بعد.":"No logos added yet."}</p>
            `}
          </div>
        </section>

        <div class="admin-table-card">
        <div style="padding:24px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--glass-border);">
          <h3 style="font-size:1.3rem;">👥 ${e?"تقييمات وآراء العملاء":"Client Testimonials"}</h3>
          <button class="btn-primary" id="add-test-trigger">➕ ${e?"إضافة تقييم جديد":"Add Testimonial"}</button>
        </div>

        <table class="admin-table-styled">
          <thead>
            <tr>
              <th>${e?"اسم العميل":"Client Name"}</th>
              <th>${e?"المسمى الوظيفي والشركة":"Role & Company"}</th>
              <th>${e?"التقييم":"Rating"}</th>
              <th>${e?"الرأي":"Quote"}</th>
              <th>${e?"إجراء":"Action"}</th>
            </tr>
          </thead>
          <tbody>
            ${s.testimonials.map(i=>`
              <tr>
                <td>
                  <div class="admin-row-item">
                    <div class="admin-avatar" style="width:42px; height:42px; font-size:1.1rem; flex-shrink:0;">${(e?i.nameAr:i.nameEn).charAt(0)}</div>
                    <div class="admin-row-info">
                      <div class="admin-row-title">${e?i.nameAr:i.nameEn}</div>
                    </div>
                  </div>
                </td>
                <td><span class="pill-badge pill-purple">${e?i.roleAr:i.roleEn}</span></td>
                <td><span class="pill-badge pill-green">⭐ ${i.rating}.0 / 5.0</span></td>
                <td style="max-width:320px; color:var(--text-secondary); font-style:italic;">
                  "${(e?i.quoteAr:i.quoteEn).slice(0,80)}..."
                </td>
                <td>
                  <div style="display:flex; gap:8px;">
                    <button class="icon-btn edit-test-btn" data-id="${i.id}" style="width:38px; height:38px; color:var(--accent-green); border-color:var(--border-color);" title="${e?"تعديل":"Edit"}">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="icon-btn delete-test-btn" data-id="${i.id}" style="width:38px; height:38px; color:#f87171; border-color:rgba(239,68,68,0.4);" title="${e?"حذف الرأي":"Delete Testimonial"}">
                      ${T("Trash",18)}
                    </button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        </div>
      </div>
    `}if(t==="team"){const a=s.teamMembers.find(n=>n.id===le),i=H||(a==null?void 0:a.image)||"";return`
      <div class="team-admin-stack">
        <section class="admin-table-card team-member-manager">
          <div class="team-admin-header">
            <div>
              <h3>${e?a?"تعديل بيانات عضو الفريق":"إضافة عضو جديد للفريق":a?"Edit Team Member":"Add a Team Member"}</h3>
              <p>${e?"أضف صورة العضو واسمه ومسمّاه الوظيفي ووصفاً قصيراً عنه.":"Add a photo, name, job title, and a short description."}</p>
            </div>
            <span class="pill-badge pill-green">${s.teamMembers.length} ${e?"أعضاء":"members"}</span>
          </div>
          <form id="team-member-form" class="team-member-form">
            <div class="team-member-dropzone ${i?"has-image":""}" id="team-member-dropzone" role="button" tabindex="0" aria-controls="team-member-image">
              <input id="team-member-image" type="file" accept="image/*" hidden />
              ${i?`<img id="team-member-image-preview" src="${u(i)}" alt="${e?"معاينة صورة العضو":"Team member image preview"}" />`:`<span class="client-logo-drop-icon">↥</span><strong>${e?"اسحب صورة العضو وأفلتها هنا":"Drop a team member photo here"}</strong><span>${e?"أو اضغط لاختيار صورة":"or click to choose an image"}</span>`}
              <span class="team-member-upload-status" id="team-member-upload-status" aria-live="polite"></span>
            </div>
            <div class="team-member-fields">
              <label class="form-group">
                <span class="form-label">${e?"الاسم":"Name"}</span>
                <input class="form-input" id="team-member-name" type="text" maxlength="255" required value="${u((a==null?void 0:a.name)||"")}" />
              </label>
              <label class="form-group">
                <span class="form-label">${e?"المسمى الوظيفي":"Job title"}</span>
                <input class="form-input" id="team-member-job-title" type="text" maxlength="255" required value="${u((a==null?void 0:a.jobTitle)||"")}" />
              </label>
              <label class="form-group team-member-description-field">
                <span class="form-label">${e?"وصف قصير":"Short description"}</span>
                <textarea class="form-textarea" id="team-member-description" rows="3" maxlength="2000" required>${u((a==null?void 0:a.description)||"")}</textarea>
              </label>
              <div class="team-member-form-actions">
                ${a?`<button class="btn-secondary" id="cancel-team-edit" type="button">${e?"إلغاء التعديل":"Cancel edit"}</button>`:""}
                <button class="btn-primary" type="submit">${e?a?"حفظ التعديلات":"إضافة عضو الفريق":a?"Save changes":"Add team member"}</button>
              </div>
            </div>
          </form>
        </section>

        <section class="admin-table-card team-member-list">
          <h3>${e?"أعضاء الفريق":"Team members"}</h3>
          ${s.teamMembers.length?`
            <div class="team-admin-grid">
              ${s.teamMembers.map(n=>`
                <article class="team-admin-card">
                  <img src="${u(V(n.image))}" alt="" loading="lazy" />
                  <div class="team-admin-card-info">
                    <strong>${u(n.name)}</strong>
                    <span>${u(n.jobTitle)}</span>
                    <p>${u(n.description)}</p>
                  </div>
                  <div class="team-admin-card-actions">
                    <button class="btn-secondary edit-team-member-btn" data-id="${u(n.id)}" type="button">${e?"تعديل":"Edit"}</button>
                    <button class="icon-btn delete-team-member-btn" data-id="${u(n.id)}" type="button" title="${e?"حذف العضو":"Delete member"}" aria-label="${e?"حذف العضو":"Delete member"}">${T("Trash",18)}</button>
                  </div>
                </article>
              `).join("")}
            </div>
          `:`<p class="team-admin-empty">${e?"لم تتم إضافة أعضاء إلى الفريق بعد.":"No team members have been added yet."}</p>`}
        </section>
      </div>
    `}return t==="plans"?`
      <div class="admin-table-card">
        <div style="padding:24px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--glass-border);">
          <h3 style="font-size:1.3rem;">💳 ${e?"إدارة الباقات والخدمات":"Plans & Services Management"}</h3>
          <button class="btn-primary" id="add-plan-trigger">➕ ${e?"إضافة باقة جديدة":"Add Plan"}</button>
        </div>

        <table class="admin-table-styled">
          <thead>
            <tr>
              <th>${e?"اسم الباقة":"Plan Name"}</th>
              <th>${e?"المميزات":"Features"}</th>
              <th>${e?"الحالة":"Status"}</th>
              <th>${e?"إجراء":"Action"}</th>
            </tr>
          </thead>
          <tbody>
            ${s.plans.map(a=>`
              <tr>
                <td>
                  <div class="admin-row-info">
                    <div class="admin-row-title">${e?a.nameAr:a.nameEn}</div>
                    <div class="admin-row-subtitle">${a.nameEn}</div>
                  </div>
                </td>
                <td style="max-width:300px; color:var(--text-muted); font-size:0.85rem;">
                  ${(e?a.featuresAr:a.featuresEn).join(", ").slice(0,80)}...
                </td>
                <td>
                  ${a.popular?`<span class="pill-badge pill-green">${e?"الأكثر طلباً":"Popular"}</span>`:"-"}
                </td>
                <td>
                  <div style="display:flex; gap:8px;">
                    <button class="icon-btn edit-plan-btn" data-id="${a.id}" style="width:38px; height:38px; color:var(--accent-green); border-color:var(--border-color);" title="${e?"تعديل":"Edit"}">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="icon-btn delete-plan-btn" data-id="${a.id}" style="width:38px; height:38px; color:#f87171; border-color:rgba(239,68,68,0.4);" title="${e?"حذف":"Delete"}">
                      ${T("Trash",18)}
                    </button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `:t==="messages"?`
      <div class="admin-table-card">
        <div style="padding:24px; border-bottom:1px solid var(--glass-border);">
          <h3 style="font-size:1.3rem;">📬 ${e?"صندوق الرسائل والطلبات الواردة":"Inbox Inquiries"}</h3>
        </div>

        ${s.messages.length===0?`<p style="padding:30px; color:var(--text-muted);">${e?"لا توجد رسائل حالياً":"No messages yet."}</p>`:`
          <table class="admin-table-styled">
            <thead>
              <tr>
                <th>${e?"التاريخ والوقت":"Date"}</th>
                <th>${e?"بيانات الراسل":"Contact Person"}</th>
                <th>${e?"نوع الخدمة":"Service"}</th>
                <th>${e?"الحالة":"Status"}</th>
                <th>${e?"إجراء":"Action"}</th>
              </tr>
            </thead>
            <tbody>
              ${s.messages.map(a=>`
                <tr style="${a.read?"":"background:rgba(253,163,2,0.12);"}">
                  <td><span class="pill-badge pill-blue">⏱️ ${u(a.date)}</span></td>
                  <td>
                    <div class="admin-row-info">
                      <div class="admin-row-title">${u(a.name)}</div>
                      <div class="admin-row-subtitle">📞 ${u(a.phone)} | ✉️ ${u(a.email)}</div>
                    </div>
                  </td>
                  <td><span class="pill-badge pill-purple">${u(Vt(a.service))}</span></td>
                  <td>
                    ${a.read?'<span class="pill-badge pill-green">🟢 تم الاطلاع</span>':`<button class="pill-badge pill-red mark-read-btn" data-id="${u(a.id)}" style="cursor:pointer;">🔴 غير مقروء (اضغط للتعليم كقراءة)</button>`}
                  </td>
                  <td>
                    <button class="icon-btn delete-msg-btn" data-id="${u(a.id)}" style="width:38px; height:38px; color:#f87171; border-color:rgba(239,68,68,0.4);" title="${e?"حذف الرسالة":"Delete Message"}">
                      ${T("Trash",18)}
                    </button>
                  </td>
                </tr>
                <tr style="${a.read?"":"background:rgba(253,163,2,0.06);"}">
                  <td colspan="5" style="padding-top:0; padding-bottom:20px;">
                    <div style="background:rgba(18,30,24,0.7); padding:16px; border-radius:var(--radius-md); border:1px solid var(--border-color); color:var(--text-secondary); font-style:italic;">
                      💬 "${u(a.message)}"
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `}
      </div>
    `:t==="settings"?`
      <div class="admin-card">
        <h3 style="font-size:1.3rem; margin-bottom:20px;">⚙️ ${e?"إعدادات الحماية والبيانات":"Security Settings"}</h3>
        <form id="admin-settings-form">
          <div class="form-group">
            <label class="form-label">${e?"البريد الإلكتروني الرسمي":"Contact Email"}</label>
            <input type="email" id="adm-email" class="form-input" value="${s.settings.contactEmail}" required />
          </div>
          <div class="form-group">
            <label class="form-label">${e?"رقم الواتساب والاتصال":"WhatsApp Phone"}</label>
            <input type="text" id="adm-phone" class="form-input" value="${s.settings.contactPhone}" required />
          </div>
          <div class="form-group">
            <label class="form-label">${e?"رابط زر الواتساب (اختياري)":"WhatsApp Button Link (optional)"}</label>
            <input type="text" id="adm-whatsapp" class="form-input" value="${s.settings.whatsapp||""}" placeholder="https://wa.me/966500000000" />
            <small style="color:var(--text-muted); font-size:0.8rem; margin-top:6px; display:block;">
              ${e?"اتركه فارغاً ليتم توليد الرابط تلقائياً من رقم الهاتف":"Leave empty to auto-generate from phone number"}
            </small>
          </div>
          <div class="form-group">
            <label class="form-label">${e?"رابط الفيسبوك":"Facebook URL"}</label>
            <input type="text" id="adm-fb" class="form-input" value="${s.settings.facebook||""}" />
          </div>
          <div class="form-group">
            <label class="form-label">${e?"رابط الانستجرام":"Instagram URL"}</label>
            <input type="text" id="adm-insta" class="form-input" value="${s.settings.instagram||""}" />
          </div>
          <div class="form-group">
            <label class="form-label">${e?"رابط تيك توك":"TikTok URL"}</label>
            <input type="text" id="adm-tiktok" class="form-input" value="${s.settings.tiktok||""}" />
          </div>
          <div class="form-group">
            <label class="form-label">${e?"رابط لينكدإن":"LinkedIn URL"}</label>
            <input type="text" id="adm-linkedin" class="form-input" value="${s.settings.linkedin||""}" />
          </div>
          <button type="submit" class="btn-primary" style="margin-top:10px;">💾 ${e?"حفظ الإعدادات":"Save Settings"}</button>
        </form>

        <hr style="border:none; border-top:1px solid var(--glass-border); margin:30px 0;" />
        <h4 style="color:var(--accent-green); margin-bottom:12px;">🔐 ${e?"بيانات دخول لوحة التحكم":"Admin Login Credentials"}</h4>
        <p style="color:var(--text-muted); margin-bottom:20px;">
          ${e?"أدخل كلمة المرور الحالية للتأكيد. اترك اسم المستخدم أو كلمة المرور الجديدة فارغًا إذا كنت لا تريد تغييرها.":"Confirm with your current password. Leave the new username or password blank to keep it unchanged."}
        </p>
        <form id="admin-credentials-form">
          <div class="form-group">
            <label class="form-label" for="admin-current-password">${e?"كلمة المرور الحالية":"Current Password"}</label>
            <input type="password" id="admin-current-password" class="form-input" autocomplete="current-password" maxlength="256" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-new-username">${e?"اسم المستخدم الجديد (اختياري)":"New Username (optional)"}</label>
            <input type="text" id="admin-new-username" class="form-input" autocomplete="username" maxlength="50" />
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-new-password">${e?"كلمة المرور الجديدة (اختياري)":"New Password (optional)"}</label>
            <input type="password" id="admin-new-password" class="form-input" autocomplete="new-password" minlength="12" maxlength="72" />
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-confirm-password">${e?"تأكيد كلمة المرور الجديدة":"Confirm New Password"}</label>
            <input type="password" id="admin-confirm-password" class="form-input" autocomplete="new-password" minlength="12" maxlength="72" />
          </div>
          <button type="submit" class="btn-primary">${e?"تحديث بيانات الدخول":"Update Login Credentials"}</button>
        </form>

        <hr style="border:none; border-top:1px solid var(--glass-border); margin:30px 0;" />
        
        <h4 style="color:#f87171; margin-bottom:12px;">🚨 ${e?"إعادة ضبط البيانات للافتراضي":"Reset All Data"}</h4>
        <button class="btn-secondary" id="reset-data-btn" style="border-color:#f87171; color:#f87171;">
          🔄 ${e?"استعادة البيانات الأصلية بالكامل":"Reset Factory Defaults"}
        </button>
      </div>
    `:""}function ta(t){try{const e=new URL(t,ee);return e.origin!==new URL(ee).origin?null:/^\/api\/media\/[a-f0-9-]+$/i.test(e.pathname)?e.pathname:null}catch{return null}}async function _(t){const e=ta(t);e&&await U(e,{method:"DELETE"})}function aa(t,e){const a=$==="ar";if(t==="campaign-results"){ia(e,a);return}if(t==="team"){na(e,a);return}if(t==="stats"){const i=document.getElementById("admin-stats-form");i&&(i.onsubmit=async n=>{n.preventDefault(),s.hero.stats=s.hero.stats.map((r,c)=>({...r,number:document.getElementById(`stat-number-${c}`).value.trim()||r.number,labelAr:document.getElementById(`stat-label-ar-${c}`).value.trim()||r.labelAr,labelEn:document.getElementById(`stat-label-en-${c}`).value.trim()||r.labelEn})),await j()&&g(a?"تم تحديث إحصاءات الصفحة بنجاح":"Hero stats updated successfully")})}if(t==="content"){const i=document.getElementById("admin-content-form");i&&(i.onsubmit=async n=>{n.preventDefault(),s.hero.ar.title=document.getElementById("adm-hero-title-ar").value,s.hero.ar.subtitle=document.getElementById("adm-hero-sub-ar").value,s.hero.en.title=document.getElementById("adm-hero-title-en").value,s.hero.en.subtitle=document.getElementById("adm-hero-sub-en").value,await j()&&g(a?"تم تحديث المحتوى بنجاح":"Content updated")})}if(t==="about"){const i=document.getElementById("admin-about-form");i&&(i.onsubmit=async n=>{n.preventDefault(),s.about.ar.tag=document.getElementById("adm-about-tag-ar").value,s.about.ar.title=document.getElementById("adm-about-title-ar").value,s.about.ar.description=document.getElementById("adm-about-desc-ar").value,s.about.en.tag=document.getElementById("adm-about-tag-en").value,s.about.en.title=document.getElementById("adm-about-title-en").value,s.about.en.description=document.getElementById("adm-about-desc-en").value,await j()&&g(a?"تم تحديث صفحة About بنجاح":"About page updated")})}if(t==="works"){e.querySelectorAll(".edit-work-btn").forEach(n=>{n.onclick=()=>{const r=s.works.find(c=>c.id===n.dataset.id);r&&Ie(r)}}),e.querySelectorAll(".delete-work-btn").forEach(n=>{n.onclick=async()=>{confirm(a?"هل أنت متأكد من حذف هذا المشروع؟":"Delete this project?")&&(s.works=s.works.filter(r=>r.id!==n.dataset.id),await j()&&g(a?"تم حذف المشروع":"Work deleted"))}});const i=document.getElementById("add-work-trigger");i&&(i.onclick=()=>Ie())}if(t==="clients"){const i=document.getElementById("client-logo-dropzone"),n=document.getElementById("client-logo-files"),r=document.getElementById("client-logo-upload-status"),c=async o=>{var v,x;const d=[...o];if(!d.length)return;const f=[],p=[];for(const[b,h]of d.entries()){if(!h.type.startsWith("image/")||$e(h)){p.push(h.name);continue}if(h.size>32*1024*1024){p.push(h.name);continue}r&&(r.textContent=a?`جاري رفع ${b+1} من ${d.length}: ${h.name}`:`Uploading ${b+1} of ${d.length}: ${h.name}`);try{const y=await X(h),A=((x=(v=globalThis.crypto)==null?void 0:v.randomUUID)==null?void 0:x.call(v))||`client-logo-${Date.now()}-${b}`;f.push({id:A,image:y})}catch(y){console.error(`Could not upload client logo "${h.name}":`,y),p.push(h.name)}}if(f.length&&(s.clients.push(...f),await j()?g(a?`تمت إضافة ${f.length} شعار بنجاح`:`Added ${f.length} logo${f.length===1?"":"s"}`):(s.clients=s.clients.filter(h=>!f.some(y=>y.id===h.id)),F(),await Promise.all(f.map(h=>_(h.image).catch(y=>{console.error("Could not clean up an unsaved client logo:",y)}))),W())),r&&(r.textContent=""),p.length){const b=a?`تعذر رفع ${p.length} ملف. استخدم صورًا غير SVG وحجم كل ملف أقل من 32 ميجابايت.`:`Could not upload ${p.length} file(s). Use non-SVG images under 32 MB each.`;g(b,"error")}n&&(n.value="")};i&&n&&(i.onclick=o=>{o.target!==n&&n.click()},i.onkeydown=o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),n.click())},n.onchange=()=>c(n.files),i.ondragover=o=>{o.preventDefault(),i.classList.add("drag-active")},i.ondragleave=o=>{i.contains(o.relatedTarget)||i.classList.remove("drag-active")},i.ondrop=o=>{o.preventDefault(),i.classList.remove("drag-active"),c(o.dataTransfer.files)}),e.querySelectorAll(".delete-client-logo-btn").forEach(o=>{o.onclick=async()=>{const d=s.clients.find(p=>p.id===o.dataset.id);if(!d)return;if(s.clients=s.clients.filter(p=>p.id!==d.id),!await j()){s.clients.push(d),F(),W();return}try{await _(d.image)}catch(p){console.error("Could not delete the removed client logo asset:",p),g(a?"تم حذف الشعار من الموقع، لكن تعذر حذف ملف الصورة من التخزين":"Logo removed, but its stored image could not be deleted","error");return}g(a?"تم حذف الشعار":"Logo deleted")}}),e.querySelectorAll(".edit-test-btn").forEach(o=>{o.onclick=()=>{const d=s.testimonials.find(f=>f.id===o.dataset.id);d&&Me(d)}}),e.querySelectorAll(".delete-test-btn").forEach(o=>{o.onclick=async()=>{confirm(a?"هل أنت متأكد من حذف هذا التقييم؟":"Delete this testimonial?")&&(s.testimonials=s.testimonials.filter(d=>d.id!==o.dataset.id),await j()&&g(a?"تم حذف التقييم":"Testimonial deleted"))}});const l=document.getElementById("add-test-trigger");l&&(l.onclick=()=>Me())}if(t==="plans"){e.querySelectorAll(".edit-plan-btn").forEach(n=>{n.onclick=()=>{const r=s.plans.find(c=>c.id===n.dataset.id);r&&Se(r)}}),e.querySelectorAll(".delete-plan-btn").forEach(n=>{n.onclick=async()=>{confirm(a?"حذف هذه الباقة؟":"Delete this plan?")&&(s.plans=s.plans.filter(r=>r.id!==n.dataset.id),await j())}});const i=document.getElementById("add-plan-trigger");i&&(i.onclick=()=>Se())}if(t==="messages"&&(e.querySelectorAll(".mark-read-btn").forEach(i=>{i.onclick=async()=>{const n=s.messages.find(r=>r.id===i.dataset.id);if(n)try{await U(`/api/messages/${encodeURIComponent(n.id)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({read:!0})}),n.read=!0,F(),D(e)}catch(r){console.error("Could not update message status:",r),g(a?"تعذر تحديث حالة الرسالة":"Could not update message status","error")}}}),e.querySelectorAll(".delete-msg-btn").forEach(i=>{i.onclick=async()=>{try{await U(`/api/messages/${encodeURIComponent(i.dataset.id)}`,{method:"DELETE"}),s.messages=s.messages.filter(n=>n.id!==i.dataset.id),F(),D(e),g(a?"تم حذف الرسالة":"Message deleted")}catch(n){console.error("Could not delete message:",n),g(a?"تعذر حذف الرسالة":"Could not delete message","error")}}})),t==="settings"){const i=document.getElementById("admin-settings-form");i&&(i.onsubmit=async c=>{c.preventDefault(),s.settings.contactEmail=document.getElementById("adm-email").value,s.settings.contactPhone=document.getElementById("adm-phone").value,s.settings.whatsapp=document.getElementById("adm-whatsapp").value.trim(),s.settings.facebook=document.getElementById("adm-fb").value,s.settings.instagram=document.getElementById("adm-insta").value,s.settings.tiktok=document.getElementById("adm-tiktok").value,s.settings.linkedin=document.getElementById("adm-linkedin").value,await j()&&(Mt(),g(a?"تم حفظ الإعدادات":"Settings saved"))});const n=document.getElementById("admin-credentials-form");n&&(n.onsubmit=async c=>{c.preventDefault();const l=document.getElementById("admin-current-password").value,o=document.getElementById("admin-new-username").value.trim(),d=document.getElementById("admin-new-password").value,f=document.getElementById("admin-confirm-password").value;if(d!==f){g(a?"كلمتا المرور الجديدتان غير متطابقتين":"The new passwords do not match","error");return}if(!o&&!d){g(a?"أدخل اسم مستخدم أو كلمة مرور جديدة":"Enter a new username or password","error");return}const p=n.querySelector('button[type="submit"]');p.disabled=!0;try{await U("/api/admin/credentials",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({currentPassword:l,newUsername:o,newPassword:d})}),n.reset(),g(a?"تم تحديث بيانات الدخول. تم إنهاء الجلسات الأخرى.":"Login credentials updated. Other sessions have been signed out.")}catch(v){console.error("Could not update admin credentials:",v),g(a?`تعذر تحديث بيانات الدخول: ${v.message}`:`Could not update login credentials: ${v.message}`,"error")}finally{p.disabled=!1}});const r=document.getElementById("reset-data-btn");r&&(r.onclick=async()=>{confirm(a?"هل أنت تأكد من استعادة بيانات المصنع الأصلي؟":"Are you sure you want to reset data?")&&(s=JSON.parse(JSON.stringify(S)),await j()&&g(a?"تمت استعادة بيانات المصنع":"Factory reset!"))})}}function ia(t,e){const a=document.getElementById("campaign-results-content-form");a&&(a.onsubmit=async l=>{l.preventDefault(),s.campaignResults.ar.title=document.getElementById("campaign-results-title-ar").value.trim(),s.campaignResults.ar.description=document.getElementById("campaign-results-description-ar").value.trim(),s.campaignResults.en.title=document.getElementById("campaign-results-title-en").value.trim(),s.campaignResults.en.description=document.getElementById("campaign-results-description-en").value.trim(),await j()&&g(e?"تم حفظ محتوى قسم النتائج":"Campaign results section copy saved")}),t.querySelectorAll(".campaign-result-edit-btn").forEach(l=>{l.onclick=()=>{const o=M.find(d=>d.id===l.dataset.id);o&&(R.startsWith("blob:")&&URL.revokeObjectURL(R),ae=o.id,K=null,R="",D(t))}}),t.querySelectorAll(".campaign-result-delete-btn").forEach(l=>{l.onclick=async()=>{const o=M.find(d=>d.id===l.dataset.id);if(!(!o||!confirm(e?"هل تريد حذف بطاقة النتيجة؟":"Delete this result card?")))try{await U(`/api/campaign-results/${encodeURIComponent(o.id)}`,{method:"DELETE"}),M=M.filter(d=>d.id!==o.id),ae===o.id&&(ae=null,K=null,R=""),D(t);try{await _(o.image)}catch(d){console.error("Could not delete the removed campaign result image:",d),g(e?"تم حذف البطاقة، لكن تعذر حذف الصورة من التخزين":"Result card deleted, but its stored image could not be removed","error");return}g(e?"تم حذف بطاقة النتيجة":"Result card deleted")}catch(d){console.error("Could not delete campaign result:",d),g(e?`تعذر حذف بطاقة النتيجة: ${d.message}`:`Could not delete result card: ${d.message}`,"error")}}});const i=document.getElementById("campaign-result-form"),n=document.getElementById("campaign-result-image"),r=document.getElementById("campaign-result-image-preview");n&&r&&(n.onchange=()=>{var o;const l=(o=n.files)==null?void 0:o[0];if(l){if(!l.type.startsWith("image/")||$e(l)||l.size>32*1024*1024){g(e?"اختر صورة غير SVG ولا يتجاوز حجمها 32 ميجابايت":"Choose a non-SVG image under 32 MB","error"),n.value="";return}R.startsWith("blob:")&&URL.revokeObjectURL(R),K=l,R=URL.createObjectURL(l),r.src=R,r.hidden=!1}}),i&&(i.onsubmit=async l=>{l.preventDefault();const o=M.find(y=>y.id===ae),d=document.getElementById("campaign-result-caption-ar").value.trim(),f=document.getElementById("campaign-result-caption-en").value.trim(),p=document.getElementById("campaign-result-description-ar").value.trim(),v=document.getElementById("campaign-result-description-en").value.trim();if(!d&&!f){g(e?"أدخل تعليقًا بالعربية أو الإنجليزية على الأقل":"Enter a caption in Arabic or English","error");return}if(!K&&!(o!=null&&o.image)){g(e?"اختر صورة لبطاقة النتيجة":"Choose an image for the result card","error");return}let x="";const b=(o==null?void 0:o.image)||"",h=document.getElementById("campaign-result-upload-status");try{let y=b;K&&(h&&(h.textContent=e?"جاري رفع الصورة...":"Uploading image..."),y=await X(K),x=y);const A={image:y,captionAr:d,captionEn:f,descriptionAr:p,descriptionEn:v,sortOrder:(o==null?void 0:o.sortOrder)??M.length},w=(await U(o?`/api/campaign-results/${encodeURIComponent(o.id)}`:"/api/campaign-results",{method:o?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(A)})).result;if(M=o?M.map(k=>k.id===o.id?w:k):[...M,w],M.sort((k,m)=>k.sortOrder-m.sortOrder),R.startsWith("blob:")&&URL.revokeObjectURL(R),ae=null,K=null,R="",D(t),b&&b!==y)try{await _(b)}catch(k){console.error("Could not delete the replaced campaign result image:",k),g(e?"تم حفظ البطاقة، لكن تعذر حذف الصورة القديمة":"Card saved, but the previous image could not be removed","error");return}g(e?"تم حفظ بطاقة النتيجة":"Result card saved")}catch(y){console.error("Could not save campaign result:",y),x&&await _(x).catch(A=>{console.error("Could not clean up an unsaved campaign result image:",A)}),h&&(h.textContent=""),g(e?`تعذر حفظ بطاقة النتيجة: ${y.message}`:`Could not save result card: ${y.message}`,"error")}});const c=document.getElementById("campaign-result-cancel-edit");c&&(c.onclick=()=>{R.startsWith("blob:")&&URL.revokeObjectURL(R),ae=null,K=null,R="",D(t)})}function na(t,e){const a=document.getElementById("team-member-form"),i=document.getElementById("team-member-dropzone"),n=document.getElementById("team-member-image"),r=l=>{if(l){if(!l.type.startsWith("image/")||$e(l)||l.size>32*1024*1024){g(e?"اختر صورة غير SVG ولا يتجاوز حجمها 32 ميجابايت":"Choose a non-SVG image under 32 MB","error"),n&&(n.value="");return}H.startsWith("blob:")&&URL.revokeObjectURL(H),ne=l,H=URL.createObjectURL(l),D(t)}};i&&n&&(i.onclick=l=>{l.target!==n&&n.click()},i.onkeydown=l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),n.click())},n.onchange=()=>{var l;return r((l=n.files)==null?void 0:l[0])},i.ondragover=l=>{l.preventDefault(),i.classList.add("drag-active")},i.ondragleave=l=>{i.contains(l.relatedTarget)||i.classList.remove("drag-active")},i.ondrop=l=>{var o;l.preventDefault(),i.classList.remove("drag-active"),r((o=l.dataTransfer.files)==null?void 0:o[0])}),a&&(a.onsubmit=async l=>{var y,A;l.preventDefault();const o=document.getElementById("team-member-name").value.trim(),d=document.getElementById("team-member-job-title").value.trim(),f=document.getElementById("team-member-description").value.trim(),p=s.teamMembers.find(I=>I.id===le),v=[...s.teamMembers];let x=(p==null?void 0:p.image)||"",b="",h=!1;if(!o||!d||!f){g(e?"يرجى استكمال بيانات عضو الفريق":"Please complete all team member fields","error");return}try{if(ne){const k=document.getElementById("team-member-upload-status");k&&(k.textContent=e?"جاري رفع الصورة...":"Uploading image..."),x=await X(ne),b=x}if(!x){g(e?"يرجى اختيار صورة لعضو الفريق":"Please choose a team member photo","error");return}const I={id:(p==null?void 0:p.id)||((A=(y=globalThis.crypto)==null?void 0:y.randomUUID)==null?void 0:A.call(y))||`team-member-${Date.now()}`,name:o,jobTitle:d,description:f,image:x};if(p?s.teamMembers=s.teamMembers.map(k=>k.id===p.id?I:k):s.teamMembers.push(I),h=!0,le=null,ne=null,H.startsWith("blob:")&&URL.revokeObjectURL(H),H="",!await j()){s.teamMembers=v,F(),h=!1,b&&await _(b).catch(k=>{console.error("Could not clean up an unsaved team member image:",k)}),W();return}if(p&&b&&p.image!==b)try{await _(p.image)}catch(k){console.error("Could not delete the replaced team member image:",k),g(e?"تم تحديث العضو، لكن تعذر حذف الصورة القديمة":"Member updated, but the old image could not be deleted","error");return}g(e?p?"تم تحديث بيانات عضو الفريق":"تمت إضافة عضو الفريق":p?"Team member updated":"Team member added")}catch(I){h&&(s.teamMembers=v,F(),W()),b&&await _(b).catch(w=>{console.error("Could not clean up an unsaved team member image:",w)}),console.error("Could not save team member:",I),g(e?`تعذر حفظ عضو الفريق: ${I.message}`:`Could not save team member: ${I.message}`,"error")}});const c=document.getElementById("cancel-team-edit");c&&(c.onclick=()=>{le=null,ne=null,H.startsWith("blob:")&&URL.revokeObjectURL(H),H="",D(t)}),t.querySelectorAll(".edit-team-member-btn").forEach(l=>{l.onclick=()=>{const o=s.teamMembers.find(d=>d.id===l.dataset.id);o&&(le=o.id,ne=null,H.startsWith("blob:")&&URL.revokeObjectURL(H),H="",D(t))}}),t.querySelectorAll(".delete-team-member-btn").forEach(l=>{l.onclick=async()=>{const o=s.teamMembers.find(p=>p.id===l.dataset.id);if(!o||!confirm(e?"هل أنت متأكد من حذف عضو الفريق؟":"Delete this team member?"))return;const d=[...s.teamMembers];if(s.teamMembers=s.teamMembers.filter(p=>p.id!==o.id),!await j()){s.teamMembers=d,F(),W();return}try{await _(o.image)}catch(p){console.error("Could not delete the removed team member image:",p),g(e?"تم حذف العضو، لكن تعذر حذف ملف الصورة من التخزين":"Member removed, but the stored image could not be deleted","error");return}g(e?"تم حذف عضو الفريق":"Team member deleted")}})}function Ie(t=null){const e=$==="ar";let a=document.getElementById("edit-work-modal");a||(a=document.createElement("div"),a.id="edit-work-modal",a.className="modal-overlay",document.body.appendChild(a));const i=!!t,n=t||{id:"",category:"video",titleEn:"",titleAr:"",clientEn:"",clientAr:"",image:"",videoUrl:"",summaryEn:"",summaryAr:"",metricsEn:"",metricsAr:"",detailsEn:"",detailsAr:""};a.innerHTML=`
    <div class="modal-card" style="max-width: 800px;">
      <button class="modal-close" onclick="document.getElementById('edit-work-modal').classList.remove('active')">&times;</button>
      <h2 style="margin-bottom: 24px;">${i?e?"تعديل مشروع":"Edit Project":e?"إضافة مشروع جديد":"Add New Project"}</h2>
      
      <form id="edit-work-form" class="admin-form-grid">
        <div class="form-group grid-col-full">
          <label class="form-label">${e?"تصنيف المشروع":"Category"}</label>
          <select id="adm-w-cat" class="form-select">
            <option value="video" ${n.category==="video"?"selected":""}>فيديو</option>
            <option value="ads" ${n.category==="ads"?"selected":""}>إعلانات</option>
            <option value="branding" ${n.category==="branding"?"selected":""}>هوية تجارية</option>
            <option value="social" ${n.category==="social"?"selected":""}>تواصل اجتماعي</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">${e?"اسم المشروع (عربي)":"Title (Ar)"}</label>
          <input type="text" id="adm-w-title-ar" class="form-input" value="${n.titleAr||""}" placeholder="${e?"أدخل اسم المشروع...":"Project Title"}" />
        </div>
        <div class="form-group">
          <label class="form-label">اسم المشروع (بالإنجليزية)</label>
          <input type="text" id="adm-w-title-en" class="form-input" value="${n.titleEn||""}" placeholder="اسم المشروع باللغة الإنجليزية" />
        </div>

        <div class="form-group">
          <label class="form-label">${e?"اسم العميل (عربي)":"Client (Ar)"}</label>
          <input type="text" id="adm-w-client-ar" class="form-input" value="${n.clientAr||""}" placeholder="${e?"اسم العميل أو الشركة...":"Client Name"}" />
        </div>
        <div class="form-group">
          <label class="form-label">اسم العميل (بالإنجليزية)</label>
          <input type="text" id="adm-w-client-en" class="form-input" value="${n.clientEn||""}" placeholder="اسم العميل باللغة الإنجليزية" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${e?"صورة المعاينة (رابط أو رفع من الجهاز)":"Preview Image (URL or upload)"}</label>
          <div class="media-input-group">
            <input type="text" id="adm-w-img" class="form-input" value="${n.image||""}" placeholder="https://..." />
            <label class="file-upload-btn">
              📁 ${e?"رفع صورة":"Upload Image"}
              <input type="file" id="adm-w-img-file" accept="image/*" hidden />
            </label>
          </div>
          <div id="adm-w-img-preview" class="media-preview"></div>
        </div>

        <div class="form-group grid-col-full" id="video-url-group">
          <label class="form-label">${e?"فيديو المشروع (MP4 يفضل للموبايل، الحد الأقصى 32 ميجابايت)":"Project Video (MP4 recommended for mobile, max 32 MB)"}</label>
          <div class="media-input-group">
            <input type="text" id="adm-w-video" class="form-input" value="${n.videoUrl||""}" placeholder="https://...mp4" />
            <label class="file-upload-btn">
              🎬 ${e?"رفع فيديو":"Upload Video"}
              <input type="file" id="adm-w-video-file" accept="video/*" hidden />
            </label>
          </div>
          <small style="display:block; margin-top:6px; color:var(--text-muted);">${e?"اسحب ملف الفيديو إلى هذه المنطقة أو اضغط على زر رفع فيديو.":"Drop a video file here or click Upload Video."}</small>
          <div id="adm-w-video-preview" class="media-preview"></div>
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${e?"رابط المشروع أو صفحته على السوشيال ميديا (اختياري)":"Project or social media URL (optional)"}</label>
          <input type="url" id="adm-w-project-url" class="form-input" value="${u(n.projectUrl||"")}" maxlength="2048" placeholder="https://..." />
        </div>

        <div class="form-group">
          <label class="form-label">${e?"وصف مختصر (عربي)":"Summary (Ar)"}</label>
          <textarea id="adm-w-sum-ar" class="form-textarea" rows="2" placeholder="${e?"وصف مختصر...":"Summary"}">${n.summaryAr||""}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">الوصف المختصر (بالإنجليزية)</label>
          <textarea id="adm-w-sum-en" class="form-textarea" rows="2" placeholder="الوصف المختصر باللغة الإنجليزية">${n.summaryEn||""}</textarea>
        </div>

        <div class="form-group">
          <label class="form-label">${e?"النتائج/الأرقام (عربي)":"Metrics (Ar)"}</label>
          <input type="text" id="adm-w-met-ar" class="form-input" value="${n.metricsAr||""}" placeholder="${e?"مثال: +300% مبيعات":"e.g. +300% ROI"}" />
        </div>
        <div class="form-group">
          <label class="form-label">النتائج والأرقام (بالإنجليزية)</label>
          <input type="text" id="adm-w-met-en" class="form-input" value="${n.metricsEn||""}" placeholder="مثال: +300% عائد استثمار" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${e?"تفاصيل المشروع (عربي)":"Full Details (Ar)"}</label>
          <textarea id="adm-w-det-ar" class="form-textarea" rows="3" placeholder="${e?"تفاصيل المشروع الكاملة...":"Full details"}">${n.detailsAr||""}</textarea>
        </div>
        <div class="form-group grid-col-full">
          <label class="form-label">تفاصيل المشروع (بالإنجليزية)</label>
          <textarea id="adm-w-det-en" class="form-textarea" rows="3" placeholder="تفاصيل المشروع باللغة الإنجليزية">${n.detailsEn||""}</textarea>
        </div>

        <div class="form-group grid-col-full" style="margin-top: 10px;">
          <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 15px; font-size: 1.1rem;">
            💾 ${e?"حفظ المشروع والتغييرات":"Save Project Changes"}
          </button>
        </div>
      </form>
    </div>
  `,a.classList.add("active"),Ue({urlInputId:"adm-w-img",fileInputId:"adm-w-img-file",previewId:"adm-w-img-preview",currentValue:n.image,isVideoMode:!1}),Ue({urlInputId:"adm-w-video",fileInputId:"adm-w-video-file",previewId:"adm-w-video-preview",currentValue:n.videoUrl,isVideoMode:!0});const r=document.getElementById("edit-work-form");r&&(r.onsubmit=async c=>{c.preventDefault();const l=document.getElementById("adm-w-title-ar").value.trim(),o=document.getElementById("adm-w-title-en").value.trim(),d=document.getElementById("adm-w-client-ar").value.trim(),f=document.getElementById("adm-w-client-en").value.trim();if(!l&&!o){g(e?"يرجى كتابة اسم المشروع على الأقل":"Please enter project title","error");return}const p=document.getElementById("adm-w-cat").value;let v=document.getElementById("adm-w-img").value.trim();const x=document.getElementById("adm-w-video").value.trim(),b=Ke(document.getElementById("adm-w-project-url").value);if(b===null){g(e?"يرجى إدخال رابط صالح يبدأ بـ http أو https":"Enter a valid http or https URL","error");return}if(!v&&x){const y=await it(x);y&&(v=y.startsWith("data:")&&y.length>15e4?await tt(ge(y)):y,document.getElementById("adm-w-img").value=v)}v||(v="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80");const h={id:i?n.id:"w-"+Date.now(),category:p,createdAt:i&&n.createdAt||Date.now(),titleAr:l||o,titleEn:o||l,clientAr:d||(e?"عميل كتم السرية":"Confidential Client"),clientEn:f||d||"Confidential Client",image:v,videoUrl:x,projectUrl:b,summaryAr:document.getElementById("adm-w-sum-ar").value.trim()||l,summaryEn:document.getElementById("adm-w-sum-en").value.trim()||o||l,metricsAr:document.getElementById("adm-w-met-ar").value.trim()||(e?"مشروع متميز 🔥":"Featured Work 🔥"),metricsEn:document.getElementById("adm-w-met-en").value.trim()||"Featured Work 🔥",detailsAr:document.getElementById("adm-w-det-ar").value.trim()||(e?"تم إطلاق هذا المشروع بنجاح بتحقيق نتائج استثنائية.":"Project launched successfully."),detailsEn:document.getElementById("adm-w-det-en").value.trim()||"Project launched successfully."};if(i){const y=s.works.findIndex(A=>A.id===n.id);y!==-1?s.works[y]=h:s.works.unshift(h)}else s.works.push(h);xe(),await j()&&(a.classList.remove("active"),g(e?"تم حفظ التعديلات على المشروع بنجاح! 🚀":"Project saved successfully!"))})}function Se(t=null){const e=$==="ar";let a=document.getElementById("edit-plan-modal");a||(a=document.createElement("div"),a.id="edit-plan-modal",a.className="modal-overlay",document.body.appendChild(a));const i=!!t,n=t||{id:"",nameAr:"",nameEn:"",featuresAr:[],featuresEn:[],popular:!1};a.innerHTML=`
    <div class="modal-card">
      <button class="modal-close" onclick="document.getElementById('edit-plan-modal').classList.remove('active')">&times;</button>
      <h2 style="margin-bottom: 24px;">${i?e?"تعديل الباقة":"Edit Plan":e?"إضافة باقة جديدة":"Add New Plan"}</h2>
      
      <form id="edit-plan-form" class="admin-form-grid">
        <div class="form-group">
          <label class="form-label">${e?"اسم الباقة (عربي)":"Plan Name (Ar)"}</label>
          <input type="text" id="adm-p-name-ar" class="form-input" value="${n.nameAr||""}" placeholder="${e?"أدخل اسم الباقة...":"Plan Name"}" />
        </div>
        <div class="form-group">
          <label class="form-label">اسم الباقة (بالإنجليزية)</label>
          <input type="text" id="adm-p-name-en" class="form-input" value="${n.nameEn||""}" placeholder="اسم الباقة باللغة الإنجليزية" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label" style="display: flex; align-items: center; gap: 10px; cursor: pointer;">
            <input type="checkbox" id="adm-p-popular" ${n.popular?"checked":""} style="width: 18px; height: 18px;" />
            ${e?"باقة مميزة (أكثر طلباً)":"Highlight as Popular"}
          </label>
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${e?"المميزات (عربي) - كل ميزة في سطر":"Features (Ar) - One per line"}</label>
          <textarea id="adm-p-feats-ar" class="form-textarea" rows="4" placeholder="${e?`ميزة 1
ميزة 2`:`Feature 1
Feature 2`}">${(n.featuresAr||[]).join(`
`)}</textarea>
        </div>
        <div class="form-group grid-col-full">
          <label class="form-label">المميزات (بالإنجليزية) - ميزة واحدة في كل سطر</label>
          <textarea id="adm-p-feats-en" class="form-textarea" rows="4" placeholder="الميزة الأولى
الميزة الثانية">${(n.featuresEn||[]).join(`
`)}</textarea>
        </div>

        <div class="form-group grid-col-full" style="margin-top: 10px;">
          <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 14px; font-size: 1.05rem;">
            💾 ${e?"حفظ الباقة":"Save Plan"}
          </button>
        </div>
      </form>
    </div>
  `,a.classList.add("active");const r=document.getElementById("edit-plan-form");r&&(r.onsubmit=async c=>{c.preventDefault();const l=document.getElementById("adm-p-name-ar").value.trim(),o=document.getElementById("adm-p-name-en").value.trim();if(!l&&!o){g(e?"يرجى كتابة اسم الباقة":"Please enter plan name","error");return}const d=document.getElementById("adm-p-feats-ar").value.split(`
`).map(v=>v.trim()).filter(Boolean),f=document.getElementById("adm-p-feats-en").value.split(`
`).map(v=>v.trim()).filter(Boolean),p={id:i?n.id:"p-"+Date.now(),nameAr:l||o,nameEn:o||l,popular:document.getElementById("adm-p-popular").checked,featuresAr:d.length?d:[e?"خدمة مخصصة":"Custom Service"],featuresEn:f.length?f:d.length?d:["Custom Service"]};if(i){const v=s.plans.findIndex(x=>x.id===n.id);v!==-1?s.plans[v]=p:s.plans.push(p)}else s.plans.push(p);await j()&&(a.classList.remove("active"),g(e?"تم حفظ الباقة بنجاح":"Plan saved successfully"))})}function Me(t=null){const e=$==="ar";let a=document.getElementById("edit-test-modal");a||(a=document.createElement("div"),a.id="edit-test-modal",a.className="modal-overlay",document.body.appendChild(a));const i=!!t,n=t||{id:"",nameAr:"",nameEn:"",roleAr:"",roleEn:"",quoteAr:"",quoteEn:"",rating:5};a.innerHTML=`
    <div class="modal-card">
      <button class="modal-close" onclick="document.getElementById('edit-test-modal').classList.remove('active')">&times;</button>
      <h2 style="margin-bottom: 24px;">${i?e?"تعديل التقييم":"Edit Testimonial":e?"إضافة تقييم جديد":"Add New Testimonial"}</h2>
      
      <form id="edit-test-form" class="admin-form-grid">
        <div class="form-group">
          <label class="form-label">${e?"اسم العميل (عربي)":"Client Name (Ar)"}</label>
          <input type="text" id="adm-t-name-ar" class="form-input" value="${n.nameAr||""}" placeholder="${e?"أدخل اسم العميل...":"Client Name"}" />
        </div>
        <div class="form-group">
          <label class="form-label">اسم العميل (بالإنجليزية)</label>
          <input type="text" id="adm-t-name-en" class="form-input" value="${n.nameEn||""}" placeholder="اسم العميل باللغة الإنجليزية" />
        </div>
        <div class="form-group">
          <label class="form-label">${e?"المسمى الوظيفي والشركة (عربي)":"Job Title & Company (Ar)"}</label>
          <input type="text" id="adm-t-role-ar" class="form-input" value="${n.roleAr||""}" placeholder="${e?"مثال: مدير التسويق - شركة ABC":"e.g. CMO - ABC Corp"}" />
        </div>
        <div class="form-group">
          <label class="form-label">المسمى الوظيفي والشركة (بالإنجليزية)</label>
          <input type="text" id="adm-t-role-en" class="form-input" value="${n.roleEn||""}" placeholder="مثال: مدير التسويق - شركة ABC" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${e?"التقييم بالنجوم":"Star Rating"}</label>
          <div class="star-rating-picker" id="star-picker">
            ${[1,2,3,4,5].map(c=>`<span class="star-pick ${c<=n.rating?"active":""}" data-val="${c}">★</span>`).join("")}
          </div>
          <input type="hidden" id="adm-t-rating" value="${n.rating||5}" />
        </div>

        <div class="form-group grid-col-full">
          <label class="form-label">${e?"رأي العميل (عربي)":"Client Review (Ar)"}</label>
          <textarea id="adm-t-quote-ar" class="form-textarea" rows="3" placeholder="${e?"اكتب رأي العميل هنا...":"Write review..."}">${n.quoteAr||""}</textarea>
        </div>
        <div class="form-group grid-col-full">
          <label class="form-label">رأي العميل (بالإنجليزية)</label>
          <textarea id="adm-t-quote-en" class="form-textarea" rows="3" placeholder="اكتب رأي العميل باللغة الإنجليزية">${n.quoteEn||""}</textarea>
        </div>

        <div class="form-group grid-col-full" style="margin-top: 10px;">
          <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 14px; font-size: 1.05rem;">
            💾 ${e?"حفظ التقييم":"Save Testimonial"}
          </button>
        </div>
      </form>
    </div>
  `,a.classList.add("active"),Lt("star-picker","adm-t-rating",n.rating||5);const r=document.getElementById("edit-test-form");r&&(r.onsubmit=async c=>{c.preventDefault();const l=document.getElementById("adm-t-name-ar").value.trim(),o=document.getElementById("adm-t-name-en").value.trim(),d=document.getElementById("adm-t-quote-ar").value.trim(),f=document.getElementById("adm-t-quote-en").value.trim();if(!l&&!o){g(e?"يرجى إدخال اسم العميل":"Please enter client name","error");return}const p=document.getElementById("adm-t-role-ar").value.trim(),v=document.getElementById("adm-t-role-en").value.trim(),x={id:i?n.id:"t-"+Date.now(),nameAr:l||o,nameEn:o||l,roleAr:p||v||(e?"عميل كتم السرية":"Client"),roleEn:v||p||"Client",rating:Number(document.getElementById("adm-t-rating").value)||5,quoteAr:d||f||(e?"تجربة ممتازة وخدمة استثنائية.":"Great experience."),quoteEn:f||d||"Great experience."};if(i){const b=s.testimonials.findIndex(h=>h.id===n.id);b!==-1?s.testimonials[b]=x:s.testimonials.unshift(x)}else s.testimonials.unshift(x);await j()&&(a.classList.remove("active"),g(e?"تم حفظ التقييم بنجاح":"Testimonial saved successfully"))})}window.navigateTo=fe;window.closeProjectModal=gt;window.renderApp=W;window.openEditWorkModal=Ie;window.openEditTestimonialModal=Me;window.openEditPlanModal=Se;Object.defineProperty(window,"activeAdminTab",{get(){return P},set(t){P=t}});document.addEventListener("DOMContentLoaded",async()=>{Ot(ye),await At(),await Xe(),await yt(),qt($),W()});
