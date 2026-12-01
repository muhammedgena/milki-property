(() => {
  "use strict";
  const translations = {
    "Property opportunities across Ethiopia": ["Carraa qabeenyaa Itoophiyaa keessatti", "فرص عقارية في أنحاء إثيوبيا"],
    "Simple · Direct · Trusted": ["Salphaa · Ifa · Amanamaa", "بسيط · مباشر · موثوق"],
    "Vehicles": [" konkolaattota", "المركبات"],
    "Explore properties": ["Qabeenya ilaali", "استكشف العقارات"],
    "How it works": ["Akkaataa itti hojjetu", "كيف يعمل"],
    "About": ["Waa'ee", "حول"],
    "Language": ["Afaan", "اللغة"],
    "Owner Dashboard": ["Daashboordii Abbaa Qabeenyaa", "لوحة المالك"],
    "Admin Dashboard": ["Daashboordii Bulchiinsaa", "لوحة الإدارة"],
    "List a property": ["Qabeenya galmeessi", "أضف عقاراً"],
    "A better way to find your place": ["Bakka kee argachuuf karaa salphaa", "طريقة أفضل للعثور على مكانك"],
    "Find a place": ["Bakka barbaadi", "اعثر على مكان"],
    "belong.": ["kan kee ta'e.", "تنتمي إليه."],
    "Discover homes, land and commercial spaces for sale or rent. Connect with property owners and take your next step with confidence.": ["Mana, lafa fi iddoowwan daldalaa gurgurtaa ykn kireeffamaaf jiran barbaadi. Abbootii qabeenyaa waliin wal qunnami; tarkaanfii itti aanu ofitti amanamummaan fudhadhu.", "اكتشف المنازل والأراضي والمساحات التجارية للبيع أو الإيجار. تواصل مع الملاك واتخذ خطوتك التالية بثقة."],
    "Explore properties ↗": ["Qabeenya ilaali ↗", "استكشف العقارات ↗"],
    "Advertise your property": ["Qabeenya kee beeksisi", "أعلن عن عقارك"],
    "Your next chapter starts here.": ["Kutaan jireenyaa kee inni itti aanu as irraa jalqaba.", "فصلك القادم يبدأ من هنا."],
    "Homes · Land · Commercial": ["Manneen · Lafa · Daldala", "منازل · أراضٍ · تجاري"],
    "What are you looking for?": ["Maal barbaaddaa?", "ما الذي تبحث عنه؟"],
    "City, area or property name": ["Maqaa magaalaa, naannoo ykn qabeenyaa", "اسم المدينة أو المنطقة أو العقار"],
    "Property type": ["Gosa qabeenyaa", "نوع العقار"],
    "All property types": ["Gosa qabeenyaa hunda", "جميع أنواع العقارات"],
    "House": ["Mana", "منزل"],
    "Apartment": ["Mana jireenyaa", "شقة"],
    "Land": ["Lafa", "أرض"],
    "Commercial": ["Daldalaa", "تجاري"],
    "Vehicle": ["Konkolaataa", "مركبة"],
    "Listing purpose": ["Kaayyoo beeksisaa", "غرض الإعلان"],
    "Buy or rent": ["Bitachuu ykn kireeffachuu", "شراء أو إيجار"],
    "For sale": ["Gurgurtaaf", "للبيع"],
    "For rent": ["Kireeffamaaf", "للإيجار"],
    "Search properties →": ["Qabeenya barbaadi →", "ابحث عن عقارات →"],
    "Explore opportunities": ["Carraawwan ilaali", "استكشف الفرص"],
    "Find the right property": ["Qabeenya siif malu argadhu", "اعثر على العقار المناسب"],
    "Browse by purpose and discover what suits your plans.": ["Kaayyoo keetiin barbaadi; kan karoora keetiif malu argadhu.", "تصفح حسب الغرض واكتشف ما يناسب خططك."],
    "Have a property? List it →": ["Qabeenya qabdaa? Galmeessi →", "هل لديك عقار؟ أضفه →"],
    "All listings": ["Beeksisa hunda", "جميع الإعلانات"],
    "Houses": ["Manneen", "منازل"],
    "Apartments": ["Manneen jireenyaa", "شقق"],
    "Property listings are coming soon.": ["Beeksisni qabeenyaa yeroo dhiyootti ni mul'ata.", "ستظهر إعلانات العقارات قريباً."],
    "New listings will appear here once owners start publishing on MILKI PROPERTY.": ["Abbootiin qabeenyaa MILKI PROPERTY irratti maxxansuu yeroo jalqaban beeksisni haaraan asitti mul'ata.", "ستظهر الإعلانات الجديدة هنا عندما يبدأ الملاك بالنشر على MILKI PROPERTY."],
    "Listings displayed here will be submitted by property owners and reviewed before publication.": ["Beeksisni asitti mul'atu abbootii qabeenyaatiin dhiyaata; maxxanfamuu dura ni ilaalama.", "الإعلانات المعروضة هنا يقدمها ملاك العقارات وتتم مراجعتها قبل النشر."],
    "MILKI PROPERTY · VEHICLES": ["MILKI PROPERTY · KONKOLAATTOTA", "MILKI PROPERTY · المركبات"],
    "Vehicles for sale & rent": ["Konkolaattota gurgurtaa fi kireeffamaaf", "مركبات للبيع والإيجار"],
    "Cars and other vehicles, all in one MILKI PROPERTY marketplace.": ["Konkolaattotaa fi geejjibawwan biroo gabaa MILKI PROPERTY tokko keessatti.", "السيارات والمركبات الأخرى في سوق MILKI PROPERTY واحد."],
    "List your vehicle ↗": ["Konkolaataa kee galmeessi ↗", "أضف مركبتك ↗"],
    "All vehicles": ["Konkolaattota hunda", "جميع المركبات"],
    "Loading vehicles…": ["Konkolaattota fe'aa jira…", "جارٍ تحميل المركبات…"],
    "No published vehicles yet. List yours from the Dashboard.": ["Konkolaataan maxxanfame amma hin jiru. Daashboordii irraa kan kee galmeessi.", "لا توجد مركبات منشورة بعد. أضف مركبتك من لوحة التحكم."],
    "Your property journey, in one simple dashboard.": ["Imalli qabeenya kee daashboordii salphaa tokko keessatti.", "رحلتك العقارية في لوحة تحكم واحدة بسيطة."],
    "Sign in securely to submit a property, update its details and follow the review status. Every new listing and edit is checked before publication.": ["Qabeenya dhiyeessuuf, odeeffannoo isaa haaromsuuf fi haala ilaalchaa hordofuuf nagaadhaan seeni. Beeksisni haaraan fi gulaalliin hundi maxxanfamuu dura ni ilaalama.", "سجّل الدخول بأمان لإرسال عقار وتحديث تفاصيله ومتابعة حالة المراجعة. تتم مراجعة كل إعلان جديد أو تعديل قبل النشر."],
    "Open owner dashboard ↓": ["Daashboordii abbaa qabeenyaa bani ↓", "افتح لوحة المالك ↓"],
    "Your listings are private to your account. Only approved properties appear publicly.": ["Beeksisni kee akkaawuntii kee qofaaf mul'ata. Qabeenyi ragga'e qofa uummataaf mul'ata.", "إعلاناتك خاصة بحسابك. العقارات المعتمدة فقط تظهر للعامة."],
    "Account": ["Akkaawuntii", "الحساب"],
    "Secure sign-in": ["Seensa nageenya qabu", "تسجيل دخول آمن"],
    "Email and password": ["Imeelii fi jecha darbii", "البريد الإلكتروني وكلمة المرور"],
    "My properties": ["Qabeenya koo", "عقاراتي"],
    "Add & edit": ["Dabali fi gulaali", "إضافة وتعديل"],
    "Manage your listings": ["Beeksisa kee bulchi", "إدارة إعلاناتك"],
    "Review status": ["Haala ilaalchaa", "حالة المراجعة"],
    "Track progress": ["Adeemsa hordofi", "تابع التقدم"],
    "Pending · Published": ["Eegaa jira · Maxxanfame", "قيد الانتظار · منشور"],
    "Owner tools": ["Meeshaalee abbaa qabeenyaa", "أدوات المالك"],
    "Archive": ["Kuusi", "أرشفة"],
    "Manage active listings": ["Beeksisa hojii irra jiru bulchi", "إدارة الإعلانات النشطة"],
    "Clear from start to finish": ["Jalqabaa hanga dhumaatti ifa", "واضح من البداية إلى النهاية"],
    "Property search, made simpler.": ["Barbaacha qabeenyaa salphifame.", "البحث عن العقارات أصبح أسهل."],
    "A straightforward process for people looking and people listing.": ["Adeemsa salphaa namoota barbaadanii fi beeksisa galmeessaniif.", "عملية واضحة للباحثين وأصحاب الإعلانات."],
    "Search with clarity": ["Ifatti barbaadi", "ابحث بوضوح"],
    "Explore property types and compare locations, prices, photos and details.": ["Gosa qabeenyaa ilaali; bakka, gatii, suuraa fi odeeffannoo wal bira qabu.", "استكشف أنواع العقارات وقارن المواقع والأسعار والصور والتفاصيل."],
    "Reach the owner": ["Abbaa qabeenyaa qunnami", "تواصل مع المالك"],
    "Review listing information and contact details shared through the platform.": ["Odeeffannoo beeksisaa fi quunnamtii waltajjii irratti qoodame ilaali.", "راجع معلومات الإعلان وبيانات الاتصال المتاحة عبر المنصة."],
    "Arrange a viewing": ["Daawwannaa qopheessi", "رتب موعداً للمعاينة"],
    "Speak directly, ask questions and arrange a visit before making a decision.": ["Kallattiin dubbadhu, gaaffii gaafadhu; murtii kennuu dura daawwannaa qopheessi.", "تحدث مباشرة واطرح الأسئلة ورتب زيارة قبل اتخاذ القرار."],
    "Have a property to sell or rent?": ["Qabeenya gurguruu ykn kireeffachiisuu qabdaa?", "هل لديك عقار للبيع أو الإيجار؟"],
    "Reach people searching for their next home, land or business space.": ["Namoota mana, lafa ykn iddoowwan daldalaa barbaadan bira ga'i.", "تواصل مع الباحثين عن منزلهم أو أرضهم أو مساحة لأعمالهم."],
    "Open owner dashboard ↗": ["Daashboordii abbaa qabeenyaa bani ↗", "افتح لوحة المالك ↗"],
    "About MILKI PROPERTY": ["Waa'ee MILKI PROPERTY", "حول MILKI PROPERTY"],
    "A clearer connection between property and people.": ["Walitti dhufeenya qabeenyaa fi namootaa ifa ta'e.", "صلة أوضح بين العقارات والناس."],
    "MILKI PROPERTY is being built to make it easier to discover and advertise real estate opportunities in Ethiopia. Our goal is to make property information easier to find and owner connections more straightforward.": ["MILKI PROPERTY carraa qabeenya Itoophiyaa keessatti argamu salphaatti barbaaduu fi beeksisuuf ijaaramaa jira. Kaayyoon keenya odeeffannoo qabeenyaa argachuun fi abbootii qabeenyaa qunnamuun salphaa akka ta'u gochuudha.", "يتم تطوير MILKI PROPERTY لتسهيل اكتشاف الفرص العقارية والإعلان عنها في إثيوبيا. هدفنا تسهيل العثور على معلومات العقارات والتواصل مع الملاك."],
    "Find a place to belong.": ["Bakka kan kee ta'e argadhu.", "اعثر على مكان تنتمي إليه."],
    "Homes, land and commercial property opportunities.": ["Carraawwan manneen, lafa fi qabeenya daldalaa.", "فرص المنازل والأراضي والعقارات التجارية."],
    "Explore": ["Sakatta'i", "استكشف"],
    "Properties": ["Qabeenya", "العقارات"],
    "List a property": ["Qabeenya galmeessi", "أضف عقاراً"],
    "Get in touch": ["Nu qunnami", "تواصل معنا"],
    "Email us": ["Imeelii nuuf ergi", "راسلنا"],
    "All rights reserved.": ["Mirgi hundi eegamaadha.", "جميع الحقوق محفوظة."],
    "Built for clearer property connections in Ethiopia.": ["Itoophiyaa keessatti walitti dhufeenya qabeenyaa ifa ta'eef ijaarame.", "صُمم لتسهيل التواصل العقاري في إثيوبيا."],
    "SECURE OWNER AREA": ["IDDOO ABBAA QABEENYAA NAGEENYA QABU", "منطقة المالك الآمنة"],
    "Your property dashboard": ["Daashboordii qabeenya kee", "لوحة عقاراتك"],
    "Sign in or create an account to manage your property listings.": ["Beeksisa qabeenyaa kee bulchuuf seeni ykn akkaawuntii uumi.", "سجّل الدخول أو أنشئ حساباً لإدارة إعلانات عقاراتك."],
    "Private account": ["Akkaawuntii dhuunfaa", "حساب خاص"],
    "Sign in": ["Seeni", "تسجيل الدخول"],
    "Create owner account": ["Akkaawuntii abbaa qabeenyaa uumi", "إنشاء حساب مالك"],
    "Your name": ["Maqaa kee", "اسمك"],
    "Password": ["Jecha darbii", "كلمة المرور"],
    "Create account": ["Akkaawuntii uumi", "إنشاء حساب"],
    "Verify your email": ["Imeelii kee mirkaneessi", "تحقق من بريدك الإلكتروني"],
    "Enter the one-time code sent to your email address.": ["Koodii yeroo tokkoo imeelii keetti ergamte galchi.", "أدخل الرمز لمرة واحدة المرسل إلى بريدك الإلكتروني."],
    "6-digit code": ["Koodii lakkoofsa 6", "رمز من 6 أرقام"],
    "Verify email": ["Imeelii mirkaneessi", "تحقق من البريد"],
    "Send a new code": ["Koodii haaraa ergi", "أرسل رمزاً جديداً"],
    "Sign out": ["Ba'i", "تسجيل الخروج"],
    "Add a property": ["Qabeenya dabali", "أضف عقاراً"],
    "Property title": ["Mata-duree qabeenyaa", "عنوان العقار"],
    "Type": ["Gosa", "النوع"],
    "Purpose": ["Kaayyoo", "الغرض"],
    "Price (ETB)": ["Gatii (ETB)", "السعر (ETB)"],
    "City": ["Magaalaa", "المدينة"],
    "Area / neighbourhood": ["Naannoo / ganda", "المنطقة / الحي"],
    "Area size (m²)": ["Bal'ina (m²)", "المساحة (م²)"],
    "Bedrooms": ["Kutaa ciisichaa", "غرف النوم"],
    "Bathrooms": ["Kutaa dhiqannaa", "الحمامات"],
    "Contact phone": ["Bilbila quunnamtii", "هاتف الاتصال"],
    "Make": ["Oomishtuu", "الشركة المصنعة"],
    "Model": ["Moodeela", "الطراز"],
    "Year": ["Waggaa", "السنة"],
    "Mileage (km)": ["Fageenya (km)", "المسافة (كم)"],
    "Transmission": ["Geeddaramaa", "ناقل الحركة"],
    "Fuel": ["Boba'aa", "الوقود"],
    "Select": ["Filadhu", "اختر"],
    "Automatic": ["Ofumaan", "أوتوماتيك"],
    "Manual": ["Harkaan", "يدوي"],
    "Other": ["Kan biraa", "أخرى"],
    "Petrol": ["Benzina", "بنزين"],
    "Diesel": ["Diizilii", "ديزل"],
    "Hybrid": ["Makaa", "هجين"],
    "Electric": ["Elektirikii", "كهربائي"],
    "Photo URL (optional)": ["URL suuraa (dirqama miti)", "رابط الصورة (اختياري)"],
    "Description": ["Ibsa", "الوصف"],
    "Submit for review": ["Ilaalchaaf ergi", "إرسال للمراجعة"],
    "Cancel edit": ["Gulaallii dhiisi", "إلغاء التعديل"],
    "Manage photos & videos": ["Suuraa fi viidiyoo bulchi", "إدارة الصور والفيديوهات"],
    "New listings and edits are submitted as Pending until reviewed by the MILKI PROPERTY team.": ["Beeksisni haaraan fi gulaalliin gareen MILKI PROPERTY hanga ilaalutti Eegaa jira jedhamee galmaa'a.", "تظل الإعلانات والتعديلات الجديدة قيد الانتظار حتى يراجعها فريق MILKI PROPERTY."],
    "My properties": ["Qabeenya koo", "عقاراتي"],
    "Refresh": ["Haaromsi", "تحديث"],
    "Loading your properties…": ["Qabeenya kee fe'aa jira…", "جارٍ تحميل عقاراتك…"],
    "Photos & videos": ["Suuraa fi viidiyoo", "الصور والفيديوهات"],
    "Choose photos or videos": ["Suuraa ykn viidiyoo filadhu", "اختر صوراً أو فيديوهات"],
    "Edit property": ["Qabeenya gulaali", "تعديل العقار"],
    "Save changes for review": ["Jijjiirama ilaalchaaf olkaa'i", "احفظ التغييرات للمراجعة"],
    "You have not submitted any properties yet. Use the form to add your first listing.": ["Amma iyyuu qabeenya hin galmeessine. Beeksisa kee isa jalqabaa galmeessuuf foormii fayyadami.", "لم ترسل أي عقارات بعد. استخدم النموذج لإضافة إعلانك الأول."],
    "Edit": ["Gulaali", "تعديل"],
    "Archive": ["Kuusi", "أرشفة"],
    "Delete": ["Haqi", "حذف"],
    "No photos or videos uploaded yet.": ["Amma iyyuu suuraa ykn viidiyoon hin olkaa'amne.", "لم يتم رفع صور أو فيديوهات بعد."],
    "Admin Dashboard": ["Daashboordii Bulchiinsaa", "لوحة الإدارة"],
    "← Back to website": ["← Gara marsariitiitti deebi'i", "← العودة إلى الموقع"],
    "PRIVATE MANAGEMENT AREA": ["IDDOO BULCHIINSA DHUUNFAA", "منطقة الإدارة الخاصة"],
    "Review listings before they become visible to the public.": ["Beeksisa uummataaf mul'achuu dura ilaali.", "راجع الإعلانات قبل ظهورها للعامة."],
    "Admin sign in": ["Seensa bulchaa", "دخول المسؤول"],
    "Use your registered MILKI PROPERTY account. Only approved administrators can continue.": ["Akkaawuntii MILKI PROPERTY galmaa'e fayyadami. Bulchitoonni ragga'an qofti itti fufuu danda'u.", "استخدم حساب MILKI PROPERTY المسجل. يمكن للمسؤولين المعتمدين فقط المتابعة."],
    "Email address": ["Teessoo imeelii", "البريد الإلكتروني"],
    "Sign in securely": ["Nageenyaan seeni", "تسجيل الدخول بأمان"],
    "Having trouble signing in?": ["Seenuun si rakkisaa?", "هل تواجه مشكلة في تسجيل الدخول؟"],
    "Forgot password?": ["Jecha darbii irraanfatte?", "هل نسيت كلمة المرور؟"],
    "Send password reset link": ["Liinkii jecha darbii haaromsuu ergi", "أرسل رابط إعادة تعيين كلمة المرور"],
    "Back to sign in": ["Gara seensaatti deebi'i", "العودة لتسجيل الدخول"],
    "Total listings": ["Beeksisa waliigalaa", "إجمالي الإعلانات"],
    "Pending review": ["Ilaalcha eeggataa", "قيد المراجعة"],
    "Published": ["Maxxanfame", "منشور"],
    "Rejected": ["Didame", "مرفوض"],
    "Archived": ["Kuufame", "مؤرشف"],
    "Listing moderation": ["To'annoo beeksisaa", "مراجعة الإعلانات"],
    "Approve to publish, or reject with a reason.": ["Maxxansuuf raggaasi; ykn sababaa waliin didi.", "وافق للنشر أو ارفض مع ذكر السبب."],
    "Filter listings": ["Beeksisa calali", "تصفية الإعلانات"],
    "All statuses": ["Haala hunda", "جميع الحالات"],
    "Pending": ["Eegaa jira", "قيد الانتظار"],
    "Loading listings…": ["Beeksisa fe'aa jira…", "جارٍ تحميل الإعلانات…"],
    "No listings in this status yet. New submissions will appear here.": ["Haala kanaan beeksisni amma hin jiru. Kan haaraan asitti mul'ata.", "لا توجد إعلانات بهذه الحالة بعد. ستظهر الطلبات الجديدة هنا."],
    "Approve & publish": ["Raggaasi fi maxxansi", "موافقة ونشر"],
    "Reject": ["Didi", "رفض"],
    "Set a new password": ["Jecha darbii haaraa kaa'i", "تعيين كلمة مرور جديدة"],
    "Choose a new password for your MILKI PROPERTY account.": ["Akkaawuntii MILKI PROPERTY keetiif jecha darbii haaraa filadhu.", "اختر كلمة مرور جديدة لحساب MILKI PROPERTY."],
    "New password": ["Jecha darbii haaraa", "كلمة المرور الجديدة"],
    "Confirm new password": ["Jecha darbii haaraa mirkaneessi", "تأكيد كلمة المرور الجديدة"],
    "Update password": ["Jecha darbii haaromsi", "تحديث كلمة المرور"],
    "Return to admin sign in": ["Gara seensa bulchaatti deebi'i", "العودة إلى دخول المسؤول"],
    "Please wait…": ["Maaloo eegi…", "يرجى الانتظار…"]
  };

    "Email": ["Imeelii", "البريد الإلكتروني"],
    "Email address": ["Teessoo imeelii", "البريد الإلكتروني"],
    "Loading available properties…": ["Qabeenya argamu fe'aa jira…", "جارٍ تحميل العقارات المتاحة…"],
    "No published properties yet. Please check again soon.": ["Qabeenyi maxxanfame amma hin jiru. Maaloo yeroo biraa ilaali.", "لا توجد عقارات منشورة بعد. يرجى التحقق لاحقاً."],
    "Could not load listings.": ["Beeksisa fe'uun hin danda'amne.", "تعذر تحميل الإعلانات."],
    "Could not connect to the listings service. Please try again later.": ["Tajaajila beeksisaa waliin wal qunnamuun hin danda'amne. Maaloo booda yaali.", "تعذر الاتصال بخدمة الإعلانات. يرجى المحاولة لاحقاً."],
    "Your session expired. Please sign in again.": ["Yeroon seensa kee darbeera. Maaloo irra deebi'ii seeni.", "انتهت جلستك. يرجى تسجيل الدخول مجدداً."],
    "Request failed.": ["Gaaffiin hin milkoofne.", "فشل الطلب."],
    "Media request failed.": ["Gaaffiin suuraa/viidiyoo hin milkoofne.", "فشل طلب الوسائط."],
    "Upload failed. Please try again.": ["Olkaa'uun hin milkoofne. Maaloo irra deebi'ii yaali.", "فشل الرفع. يرجى المحاولة مجدداً."],
    "Property archived.": ["Qabeenyi kuufameera.", "تمت أرشفة العقار."],
    "Archive this property? It will no longer appear in your active listings.": ["Qabeenya kana kuusuu barbaaddaa? Beeksisa hojii irra jiru keessatti hin mul'atu.", "هل تريد أرشفة هذا العقار؟ لن يظهر بعد ذلك ضمن إعلاناتك النشطة."],
    "Signed in successfully.": ["Milkaa'inaan seenteetta.", "تم تسجيل الدخول بنجاح."],
    "Sign in failed.": ["Seenuun hin milkoofne.", "فشل تسجيل الدخول."],
    "Could not sign in.": ["Seenuun hin danda'amne.", "تعذر تسجيل الدخول."],
    "Account creation failed.": ["Akkaawuntii uumuu hin dandeenye.", "فشل إنشاء الحساب."],
    "Account created. Check your email for the 6-digit verification code.": ["Akkaawuntiin uumameera. Koodii mirkaneessaa lakkoofsa 6 imeelii kee ilaali.", "تم إنشاء الحساب. تحقق من بريدك الإلكتروني للحصول على رمز التحقق المكون من 6 أرقام."],
    "Email verified successfully.": ["Imeeliin milkaa'inaan mirkanaa'eera.", "تم التحقق من البريد الإلكتروني بنجاح."],
    "Verification failed.": ["Mirkaneessuun hin milkoofne.", "فشل التحقق."],
    "A new verification code has been sent.": ["Koodiin mirkaneessaa haaraan ergamameera.", "تم إرسال رمز تحقق جديد."],
    "Could not create account.": ["Akkaawuntii uumuu hin dandeenye.", "تعذر إنشاء الحساب."],
    "Could not save property.": ["Qabeenya olkaa'uun hin danda'amne.", "تعذر حفظ العقار."],
    "Property saved.": ["Qabeenyi olkaa'ameera.", "تم حفظ العقار."],
    "Enter the reason for rejecting this listing (at least 5 characters):": ["Sababa beeksisa kana didduuf barreessi (qubee 5 yoo xiqqaate):", "أدخل سبب رفض هذا الإعلان (5 أحرف على الأقل):"],
    "A rejection reason of at least 5 characters is required.": ["Sababni diduu yoo xiqqaate qubee 5 qabaachuu qaba.", "يجب أن يتكون سبب الرفض من 5 أحرف على الأقل."],
    "Approve this listing and publish it on the public website?": ["Beeksisa kana raggaasitee marsariitii uummataaf maxxansuu barbaaddaa?", "هل توافق على هذا الإعلان وتنشره على الموقع العام؟"],
    "Approve this listing and publish it on the public website?": ["Beeksisa kana raggaasitee marsariitii uummataaf maxxansuu barbaaddaa?", "هل توافق على هذا الإعلان وتنشره على الموقع العام؟"],
    "Listing review saved.": ["Ilaalchi beeksisaa olkaa'ameera.", "تم حفظ مراجعة الإعلان."],
    "Could not update this listing.": ["Beeksisa kana haaromsuun hin danda'amne.", "تعذر تحديث هذا الإعلان."],
    "Admin access is unavailable.": ["Hayyamni bulchaa hin argamu.", "صلاحية المسؤول غير متاحة."],
    "Secure sign-in is not configured for this environment.": ["Seensi nageenya qabu naannoo kanaaf hin qophoofne.", "تسجيل الدخول الآمن غير مُعدّ لهذه البيئة."],
    "Could not initialize admin sign-in.": ["Seensa bulchaa jalqabsiisuun hin danda'amne.", "تعذر تهيئة تسجيل دخول المسؤول."],
    "Signed in. Admin access verified.": ["Seenteetta. Hayyamni bulchaa mirkanaa'eera.", "تم تسجيل الدخول والتحقق من صلاحية المسؤول."],
    "You have signed out.": ["Baateetta.", "لقد سجلت الخروج."],
    "Could not sign out.": ["Ba'uun hin danda'amne.", "تعذر تسجيل الخروج."],
    "Enter the email address for your account. We will send a reset link if an account matches.": ["Teessoo imeelii akkaawuntii kee galchi. Yoo akkaawuntiin walsimu jiraate liinkii haaromsaa ni ergina.", "أدخل البريد الإلكتروني لحسابك. سنرسل رابط إعادة التعيين إذا كان هناك حساب مطابق."],
    "If an account exists for this email, a password reset link has been sent. Please check your inbox and spam folder.": ["Yoo akkaawuntiin imeelii kanaan jiraate liinkiin jecha darbii haaromsuu ergameera. Inbox fi Spam ilaali.", "إذا كان هناك حساب بهذا البريد، فقد أُرسل رابط إعادة تعيين كلمة المرور. تحقق من صندوق الوارد والرسائل غير المرغوب فيها."],
    "This password reset link is invalid or has expired. Return to admin sign in and request a new link.": ["Liinkiin jecha darbii haaromsuu kun sirrii miti ykn yeroon isaa darbeera. Gara seensa bulchaatti deebi'ii liinkii haaraa gaafadhu.", "رابط إعادة تعيين كلمة المرور غير صالح أو منتهي الصلاحية. عُد إلى دخول المسؤول واطلب رابطاً جديداً."],
    "Use at least 8 characters for your new password.": ["Jecha darbii haaraa keessatti yoo xiqqaate qubee 8 fayyadami.", "استخدم 8 أحرف على الأقل لكلمة المرور الجديدة."],
    "The passwords do not match. Please try again.": ["Jechoonni darbii wal hin siman. Maaloo irra deebi'ii yaali.", "كلمتا المرور غير متطابقتين. يرجى المحاولة مجدداً."],
    "Your password has been updated. You can now sign in with your new password.": ["Jechi darbii kee haaromfameera. Amma jecha darbii haaraan seenuu dandeessa.", "تم تحديث كلمة المرور. يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة."],
    "The reset link may have expired. Request a new one and try again.": ["Liinkiin haaromsaa yeroon isaa darbe ta'uu danda'a. Haaraa gaafadhuutii irra deebi'ii yaali.", "قد يكون رابط إعادة التعيين منتهي الصلاحية. اطلب رابطاً جديداً وحاول مجدداً."]

  const reverse = new Map();
  for (const [en, values] of Object.entries(translations)) {
    reverse.set(en, en);
    values.forEach(value => reverse.set(value, en));
  }
  const languageNames = { EN: "English", OR: "Afaan Oromoo", AM: "አማርኛ" };
  const normalize = value => String(value || "").trim();
  let current = "EN";
  try { current = localStorage.getItem("milki-property-language") || "EN"; } catch (_) {}
  if (!["EN", "OR", "AM"].includes(current)) current = "EN";

  function translated(value, lang) {
    const canonical = reverse.get(normalize(value));
    if (!canonical) return value;
    if (lang === "EN") return canonical;
    const values = translations[canonical];
    return values ? values[lang === "OR" ? 0 : 1] : canonical;
  }
  function translateTextNode(node, lang) {
    if (!node || node.nodeType !== Node.TEXT_NODE || !normalize(node.nodeValue)) return;
    const before = node.nodeValue;
    const leading = before.match(/^\s*/)?.[0] || "";
    const trailing = before.match(/\s*$/)?.[0] || "";
    const core = before.slice(leading.length, before.length - trailing.length);
    const next = translated(core, lang);
    if (next !== core) node.nodeValue = leading + next + trailing;
  }
  function translateElement(el, lang) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return;
    if (el.matches("script,style,textarea")) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => translateTextNode(node, lang));
    for (const attr of ["placeholder", "aria-label", "title"]) {
      if (el.hasAttribute(attr)) {
        const old = el.getAttribute(attr);
        const next = translated(old, lang);
        if (next !== old) el.setAttribute(attr, next);
      }
    }
  }
  function applyLanguage(lang) {
    current = ["EN", "OR", "AM"].includes(lang) ? lang : "EN";
    try { localStorage.setItem("milki-property-language", current); } catch (_) {}
    document.documentElement.lang = current === "OR" ? "om" : current === "AM" ? "am" : "en";
    document.querySelectorAll("body *").forEach(el => translateElement(el, current));
    bindControls();
  }
  function bindControls() {
    document.querySelectorAll("select.lang, select[data-language-picker], .mp-language-picker").forEach(select => {
      if (select.dataset.mpI18nBound) return;
      select.dataset.mpI18nBound = "1";
      select.value = current;
      select.addEventListener("change", () => applyLanguage(select.value));
    });
    if (!document.querySelector("select.lang, select[data-language-picker], .mp-language-picker")) {
      const picker = document.createElement("select");
      picker.className = "mp-language-picker";
      picker.setAttribute("aria-label", "Language");
      picker.innerHTML = '<option value="EN">EN</option><option value="OR">OR</option><option value="AM">AM</option>';
      Object.assign(picker.style, { position: "fixed", top: "12px", right: "12px", zIndex: "9999", padding: "8px 10px", borderRadius: "9px", border: "1px solid #dce5da", background: "#fff", color: "#123c35", fontWeight: "700" });
      document.body.appendChild(picker);
      picker.value = current;
      picker.addEventListener("change", () => applyLanguage(picker.value));
    }
  }
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "childList") record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node, current);
        else if (node.nodeType === Node.ELEMENT_NODE) translateElement(node, current);
      });
      else if (record.type === "characterData") translateTextNode(record.target, current);
    }
  });
  function start() {
    applyLanguage(current);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
  window.MilkiI18n = { setLanguage: applyLanguage, getLanguage: () => current, t: (english) => translated(english, current) };
})();