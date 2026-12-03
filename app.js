
    const SVG_ICONS = {
      'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
      'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
      'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
      'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
      'arrow-up-left': '<path d="M17 17 7 7"/><path d="M7 17V7h10"/>',
      'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
      'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
      'rocket': '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
      'layers': '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
      'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
      'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
      'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
      'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
      'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
      'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      'pencil': '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
      'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
      'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'
    };
    window.lucide = {
      createIcons: () => {
        document.querySelectorAll('[data-lucide]').forEach((el) => {
          const name = el.getAttribute('data-lucide');
          const path = SVG_ICONS[name];
          if (!path) return;
          const cls = el.getAttribute('class') || 'w-4 h-4';
          el.outerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" data-lucide="${name}">${path}</svg>`;
        });
      }
    };
    function safeUrl(u) {
      const s = String(u || '').trim();
      return /^https?:\/\//i.test(s) ? s : 'https://ahmed-atallah.github.io/';
    }

/* Ahmed Atallah Portfolio — Application Logic */
const PROJECTS_KEY = 'ahmed_atallah_freelance_projects_v3';
    const SETTINGS_KEY = 'ahmed_atallah_freelance_settings_v2';

    // ضع بيانات مشروعك من Supabase هنا ليعمل التحديث المباشر لجميع الزوار
    const SUPABASE_CONFIG = {
      url: '', // مثال: 'https://xyzcompany.supabase.co'
      anonKey: '' // مثال: 'eyJhbGciOi...'
    };
    let sbToken = null;
    const isLiveDb = () => Boolean(SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey);

    async function sbFetch(path, options = {}) {
      const headers = {
        apikey: SUPABASE_CONFIG.anonKey,
        'Content-Type': 'application/json',
        ...(options.headers || {})
      };
      if (sbToken) headers.Authorization = `Bearer ${sbToken}`;
      const res = await fetch(`${SUPABASE_CONFIG.url.replace(/\/$/, '')}${path}`, { ...options, headers });
      if (!res.ok) throw new Error(await res.text());
      return res.status === 204 ? null : res.json();
    }

    async function loadFromSupabase() {
      if (!isLiveDb()) return;
      try {
        const [rows, settingsRows] = await Promise.all([
          sbFetch('/rest/v1/projects?select=*&order=created_at.desc'),
          sbFetch('/rest/v1/site_settings?id=eq.1&select=*')
        ]);
        if (Array.isArray(rows) && rows.length) projects = rows;
        if (Array.isArray(settingsRows) && settingsRows[0]) {
          siteSettings = { ...siteSettings, ...settingsRows[0] };
          applyContactSettings();
        }
        renderProjects();
      } catch (err) {
        console.warn('Supabase load fallback:', err.message);
      }
    }

    /* __SETTINGS_START__ */
    const defaultSettings = {
      whatsapp: '201158454153',
      email: 'ahmed.atallah.ib@gmail.com',
      pin: '2026'
    };
    /* __SETTINGS_END__ */

    /* __PROJECTS_START__ */
    const initialProjects = [
      {
        id: 'p-law-3d',
        title: 'مكتب الشامخ للمحاماة — تجربة ثلاثية الأبعاد',
        titleEn: 'Al Shamekh Law Firm — 3D Experience',
        category: 'Corporate',
        url: 'https://ahmed-atallah.github.io/law-3d/',
        image: '',
        tags: ['3D UI', 'Arabic RTL', 'Navy & Gold'],
        desc: 'موقع مؤسسي لمكتب محاماة بتجربة بصرية ثلاثية الأبعاد وهوية كحلي وذهبي رصينة مع حجز الاستشارات.',
        descEn: 'Authoritative law firm website featuring 3D visual accents, navy-and-gold editorial design, and consultation booking.'
      },
      {
        id: 'p-aurum',
        title: 'AURUM Gym — نادي رياضي فاخر',
        titleEn: 'AURUM Gym — Luxury Fitness Club',
        category: 'Lifestyle',
        url: 'https://ahmed-atallah.github.io/aurum-gym/',
        image: '',
        tags: ['Luxury UI', 'Black & Gold', 'Membership'],
        desc: 'تصميم جريء بالأسود والذهبي لنادٍ رياضي فاخر مع عرض الباقات وبرامج التدريب والاشتراكات.',
        descEn: 'Bold black-and-gold luxury fitness club website showcasing memberships and training programs.'
      },
      {
        id: 'p-savora',
        title: 'Savora — مطعم ونظام طلب أونلاين',
        titleEn: 'Savora — Restaurant & Online Ordering',
        category: 'Restaurant',
        url: 'https://ahmed-atallah.github.io/savora-restaurant/',
        image: '',
        tags: ['AR / EN', 'Cart & Delivery', 'WhatsApp Order'],
        desc: 'موقع مطعم متعدد المطابخ مع قائمة طعام تفاعلية، سلة مشتريات، وإرسال الطلب مباشرة عبر واتساب.',
        descEn: 'Bilingual multi-cuisine restaurant site with interactive menu, cart, delivery, and WhatsApp checkout.'
      }
    ];
    /* __PROJECTS_END__ */

    function loadJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return JSON.parse(JSON.stringify(fallback));
    }
    function saveJSON(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    let siteSettings = loadJSON(SETTINGS_KEY, defaultSettings);
    let projects = loadJSON(PROJECTS_KEY, initialProjects);
    let activeCat = 'all';
    let lang = 'ar';
    let isAdmin = false;

    const i18n = {
      ar: {
        adminActive: 'وضع التحكم الخاص بك (مخفي عن الزوار)',
        openDashBtn: 'فتح لوحة التحكم',
        dashTitle: 'لوحة تحكم الموقع',
        dashSub: 'إدارة المشاريع، بيانات التواصل، وتحديث نسخة النشر',
        dtabProjects: 'المشاريع',
        dtabContact: 'التواصل والأمان',
        dtabPublish: 'تحديث ونشر الموقع',
        totalProjectsLabel: 'إجمالي المشاريع:',
        dashWaLabel: 'رقم الواتساب (بكود الدولة بدون +)',
        dashEmailLabel: 'البريد الإلكتروني',
        dashPinLabel: 'الرمز السري لدخول لوحة التحكم (PIN)',
        publishCardTitle: 'تحديث الموقع للجميع على GitHub Pages',
        publishCardDesc: 'بعد ما تضيف مشاريعك أو ترفع صورها أو تغيّر رقم الواتساب والإيميل، اضغط الزر بالأسفل لتحميل ملف index.html جديد ومحدّث بكل تعديلاتك، وارفعه على GitHub عشان يظهر لكل الزوار فوراً.',
        downloadHtmlBtn: 'تحميل index.html محدّث للنشر',
        backupTitle: 'نسخ احتياطي للبيانات (JSON)',
        uploadImgBtn: 'رفع صورة',
        adminSaveContact: 'حفظ بيانات التواصل',
        adminExit: 'خروج',
        brandName: 'أحمد عطا الله',
        brandRole: 'مصمم ومبرمج مواقع ويب',
        navServices: 'الخدمات',
        navWork: 'معرض الأعمال',
        navProcess: 'آلية العمل',
        navAbout: 'من أنا',
        navContact: 'تواصل معي',
        heroStatus: 'متاح لاستلام مشاريع مواقع جديدة',
        heroTitle1: 'أبني مواقع ويب',
        heroTitle2: 'سريعة، فخمة، ومصممة للنتائج',
        heroDesc: 'أنا أحمد عطا الله، مصمم ومبرمج مواقع ويب. أساعد الشركات ورواد الأعمال على تحويل أفكارهم إلى مواقع متكاملة تجمع بين التصميم الأنيق، سرعة الأداء، والتجربة السلسة على الموبايل والكمبيوتر.',
        heroCta1: 'ابدأ مشروعك الآن',
        heroCta2: 'تواصل عبر واتساب',
        heroCta3: 'تصفح الأعمال',
        feat1: 'متجاوب 100%', feat1Sub: 'موبايل وكمبيوتر',
        feat2: 'أداء فائق', feat2Sub: 'تحميل فوري',
        feat3: 'مهيأ لـ SEO', feat3Sub: 'لمحركات البحث',
        feat4: 'ثنائي اللغة', feat4Sub: 'عربي وإنجليزي',
        cardName: 'أحمد عطا الله',
        cardTitle: 'مصمم ومبرمج مواقع ويب',
        statStackLabel: 'التخصص الأساسي',
        statLangLabel: 'اللغات المدعومة',
        statLangVal: 'العربية (RTL) & English (LTR)',
        statWaLabel: 'التواصل الفوري',
        statWaVal: 'محادثة واتساب مباشرة ↗',
        statEmailLabel: 'البريد الإلكتروني',
        servKicker: 'الخدمات',
        servTitle: 'ما الذي أبنيه لك؟',
        servSub: 'حلول ويب مصممة بعناية لتناسب طبيعة عملك وتترك انطباعاً احترافياً من اللحظة الأولى.',
        s1Title: 'مواقع الشركات والأعمال',
        s1Desc: 'مواقع متعددة الأقسام تعكس هوية شركتك باحترافية وتسهّل على العملاء التواصل وطلب خدماتك.',
        s2Title: 'صفحات الهبوط (Landing Pages)',
        s2Desc: 'صفحات مركّزة برسالة واضحة وسرعة تحميل عالية مصممة لتحويل الزوار إلى عملاء فعليين.',
        s3Title: 'معارض الأعمال والتطبيقات',
        s3Desc: 'مواقع شخصية وتطبيقات ويب تفاعلية تبرز مهاراتك وأعمالك بأحدث معايير الواجهات.',
        workKicker: 'معرض الأعمال',
        workTitle: 'مشاريع ومواقع مختارة',
        workSub: 'نماذج مختارة من مواقع وتطبيقات مصممة بعناية لتناسب مختلف الأنشطة التجارية.',
        addBtn: 'إضافة مشروع جديد',
        exportBtn: 'تصدير',
        importBtn: 'استيراد',
        catAll: 'الكل',
        catRest: 'مطاعم وأنظمة طلب',
        catCorp: 'شركات وعقارات',
        catLife: 'أسلوب حياة ورياضة',
        catCustom: 'مشاريع مضافة',
        phSearch: 'ابحث في المشاريع...',
        procKicker: 'آلية العمل',
        procTitle: 'كيف يكتمل مشروعك؟',
        p1Title: 'فهم المتطلبات', p1Desc: 'نحدد أهداف الموقع، الجمهور المستهدف، والمميزات المطلوبة بدقة قبل البداية.',
        p2Title: 'التصميم والهوية', p2Desc: 'بناء واجهة مستخدم مريحة للعين ومتناسقة مع هويتك البصرية.',
        p3Title: 'البرمجة والتطوير', p3Desc: 'كتابة كود نظيف سريع الاستجابة مع تجربة تفاعلية سلسة على كل الشاشات.',
        p4Title: 'الاختبار والإطلاق', p4Desc: 'مراجعة الأداء وSEO والتوافق مع المتصفحات ثم تسليم المشروع جاهزاً للعمل.',
        aboutKicker: 'من أنا',
        aboutTitle: 'أحمد عطا الله — شغف بالتفاصيل وجودة الكود',
        aboutDesc: 'مصمم ومبرمج مواقع ويب أعمل عن بُعد مع العملاء باللغتين العربية والإنجليزية. أؤمن بأن الموقع الناجح هو الذي يجمع بين البساطة البصرية، وضوح الرسالة، والسرعة الحقيقية في التنفيذ دون تعقيد.',
        aboutBadge1: 'التزام كامل بالمواعيد', aboutBadge1Sub: 'تواصل مستمر وتحديثات دورية',
        aboutBadge2: 'كود قابل للتطوير', aboutBadge2Sub: 'بنية نظيفة ومعايير حديثة',
        contactKicker: 'تواصل مباشر',
        contactTitle: 'جاهز نبدأ مشروعك؟',
        contactSub: 'اكتب تفاصيل مشروعك هنا واضغط إرسال، وهيتفتح لك واتساب مباشرة برسالة منظمة وجاهزة.',
        waLabel: 'واتساب مباشر',
        waCardAction: 'ابدأ محادثة فورية ↗',
        emailLabel: 'البريد الإلكتروني',
        copyBtn: 'نسخ',
        phName: 'اسمك',
        phMsg: 'احكيلي عن مشروعك...',
        waSendBtn: 'إرسال عبر واتساب',
        emailSendBtn: 'إرسال بالإيميل',
        footerText: '© 2026 أحمد عطا الله (Ahmed Atallah). جميع الحقوق محفوظة.',
        modalAdd: 'إضافة مشروع جديد',
        modalEdit: 'تعديل المشروع',
        fTitle: 'اسم المشروع *',
        fCat: 'التصنيف',
        fUrl: 'رابط المشروع *',
        fImg: 'رابط صورة المشروع (اختياري)',
        fTags: 'التقنيات (مفصولة بفاصلة)',
        fDesc: 'وصف المشروع',
        cancelBtn: 'إلغاء',
        saveBtn: 'حفظ',
        pinTitle: 'دخول لوحة التحكم',
        pinDesc: 'أدخل الرمز السري للوصول إلى إعدادات الموقع ومعرض الأعمال.',
        pinUnlock: 'دخول'
      },
      en: {
        adminActive: 'Private Admin Mode (Hidden from Visitors)',
        openDashBtn: 'Open Dashboard',
        dashTitle: 'Website Control Panel',
        dashSub: 'Manage projects, contact settings, and export updated site',
        dtabProjects: 'Projects',
        dtabContact: 'Contact & Security',
        dtabPublish: 'Publish & Export',
        totalProjectsLabel: 'Total Projects:',
        dashWaLabel: 'WhatsApp Number (with country code, no +)',
        dashEmailLabel: 'Email Address',
        dashPinLabel: 'Admin Passcode (PIN)',
        publishCardTitle: 'Publish Updates to Everyone on GitHub Pages',
        publishCardDesc: 'After adding projects, uploading screenshots, or updating your WhatsApp/Email, download your updated index.html below and upload it to GitHub.',
        downloadHtmlBtn: 'Download Updated index.html',
        backupTitle: 'Data Backup (JSON)',
        uploadImgBtn: 'Upload Image',
        adminSaveContact: 'Save Contact Settings',
        adminExit: 'Exit',
        brandName: 'Ahmed Atallah',
        brandRole: 'Web Designer & Developer',
        navServices: 'Services',
        navWork: 'Work',
        navProcess: 'Process',
        navAbout: 'About',
        navContact: 'Contact',
        heroStatus: 'Taking on new website projects',
        heroTitle1: 'Websites built to be',
        heroTitle2: 'fast, refined, and conversion-ready',
        heroDesc: "I'm Ahmed Atallah, a web designer and programmer. I help businesses and founders turn ideas into responsive, high-speed websites with clean design on mobile and desktop.",
        heroCta1: 'Start your project',
        heroCta2: 'Message on WhatsApp',
        heroCta3: 'Explore work',
        feat1: '100% Responsive', feat1Sub: 'Mobile & desktop',
        feat2: 'Fast Loading', feat2Sub: 'Clean performance',
        feat3: 'SEO Ready', feat3Sub: 'Search-friendly',
        feat4: 'Bilingual', feat4Sub: 'Arabic & English',
        cardName: 'Ahmed Atallah',
        cardTitle: 'Web Designer & Developer',
        statStackLabel: 'Core Focus',
        statLangLabel: 'Languages',
        statLangVal: 'Arabic (RTL) & English (LTR)',
        statWaLabel: 'Instant Chat',
        statWaVal: 'Direct WhatsApp Chat ↗',
        statEmailLabel: 'Email',
        servKicker: 'Services',
        servTitle: 'What I build',
        servSub: 'Tailored web solutions crafted to match your brand and convert visitors into clients.',
        s1Title: 'Business Websites',
        s1Desc: 'Multi-section websites reflecting your brand authority with clear navigation and contact flows.',
        s2Title: 'Landing Pages',
        s2Desc: 'Focused, fast-loading pages with a sharp message and strong call to action.',
        s3Title: 'Portfolios & Web Apps',
        s3Desc: 'Personal showcase sites and interactive web applications built with modern standards.',
        workKicker: 'Work',
        workTitle: 'Selected Projects',
        workSub: 'Curated websites and web applications crafted for modern businesses.',
        addBtn: 'Add Project',
        exportBtn: 'Export',
        importBtn: 'Import',
        catAll: 'All',
        catRest: 'Restaurants & Ordering',
        catCorp: 'Corporate & Real Estate',
        catLife: 'Lifestyle & Fitness',
        catCustom: 'Added Projects',
        phSearch: 'Search projects...',
        procKicker: 'Process',
        procTitle: 'How a project runs',
        p1Title: 'Brief', p1Desc: 'Clarify goals, target audience, and required features before writing a line of code.',
        p2Title: 'Design', p2Desc: 'Craft a clean, balanced visual system aligned with your brand.',
        p3Title: 'Build', p3Desc: 'Develop responsive, accessible, fast-loading pages across all viewports.',
        p4Title: 'Launch', p4Desc: 'Audit performance, SEO, and browser compatibility before handover.',
        aboutKicker: 'About me',
        aboutTitle: 'Ahmed Atallah — Craft, Clarity, and Clean Code',
        aboutDesc: 'Web designer and programmer working remotely with clients in Arabic and English. I focus on visual clarity, fast execution, and reliable engineering.',
        aboutBadge1: 'On-time Delivery', aboutBadge1Sub: 'Clear communication & updates',
        aboutBadge2: 'Scalable Codebase', aboutBadge2Sub: 'Clean architecture & modern standards',
        contactKicker: 'Contact',
        contactTitle: 'Ready to start your project?',
        contactSub: 'Share your project details below to open a pre-filled WhatsApp conversation immediately.',
        waLabel: 'Direct WhatsApp',
        waCardAction: 'Start instant chat ↗',
        emailLabel: 'Email',
        copyBtn: 'Copy',
        phName: 'Your name',
        phMsg: 'Tell me about your project...',
        waSendBtn: 'Send on WhatsApp',
        emailSendBtn: 'Send via Email',
        footerText: '© 2026 Ahmed Atallah. All rights reserved.',
        modalAdd: 'Add New Project',
        modalEdit: 'Edit Project',
        fTitle: 'Project Name *',
        fCat: 'Category',
        fUrl: 'Project URL *',
        fImg: 'Screenshot Image URL (optional)',
        fTags: 'Tech Tags (comma-separated)',
        fDesc: 'Description',
        cancelBtn: 'Cancel',
        saveBtn: 'Save',
        pinTitle: 'Admin Access',
        pinDesc: 'Enter your passcode to manage contact settings and portfolio projects.',
        pinUnlock: 'Unlock'
      }
    };

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      clearTimeout(t._tm);
      t._tm = setTimeout(() => t.classList.add('hidden'), 2600);
    }

    function copyVal(val, msg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(() => showToast(msg));
      } else {
        const ta = document.createElement('textarea');
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(msg);
      }
    }

    function applyContactSettings() {
      const cleanWa = String(siteSettings.whatsapp || '').replace(/\D/g, '') || '201158454153';
      const cleanEmail = String(siteSettings.email || '').trim() || 'ahmed.atallah.ib@gmail.com';
      const waHref = `https://wa.me/${cleanWa}`;
      const mailHref = `mailto:${cleanEmail}`;

      ['heroWaLink', 'cardWaLink', 'contactWaCard', 'floatWaBtn'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = waHref;
      });
      document.getElementById('cardEmailDisplay').textContent = cleanEmail;
      document.getElementById('contactEmailDisplay').textContent = cleanEmail;
      document.getElementById('contactMailtoBtn').href = mailHref;

      document.getElementById('adminWaInput').value = cleanWa;
      document.getElementById('adminEmailInput').value = cleanEmail;
      document.getElementById('adminPinInput').value = siteSettings.pin || '2026';
    }

    const adminDashModal = document.getElementById('adminDashModal');
    function openAdminDash() {
      renderDashProjects();
      adminDashModal.classList.remove('hidden');
      adminDashModal.classList.add('flex');
      if (window.lucide) lucide.createIcons();
    }
    function closeAdminDash() {
      adminDashModal.classList.add('hidden');
      adminDashModal.classList.remove('flex');
    }
    document.getElementById('openDashBtn').addEventListener('click', openAdminDash);
    document.getElementById('closeDashBtn').addEventListener('click', closeAdminDash);
    document.getElementById('dashAddProjBtn').addEventListener('click', () => openModal());

    document.querySelectorAll('.dtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.dtab;
        document.querySelectorAll('.dpanel').forEach((p) => p.classList.add('hidden'));
        document.getElementById(`dpanel-${t}`).classList.remove('hidden');
        document.querySelectorAll('.dtab-btn').forEach((b) => {
          const active = b.dataset.dtab === t;
          b.classList.toggle('gold-btn', active);
          b.classList.toggle('surface-card', !active);
        });
      });
    });

    function renderDashProjects() {
      const list = document.getElementById('dashProjectsList');
      document.getElementById('dashProjCount').textContent = projects.length;
      if (!projects.length) {
        list.innerHTML = `<div class="p-6 text-center text-xs text-slate-400 rounded-2xl bg-slate-950/40">${lang === 'ar' ? 'لا توجد مشاريع بعد.' : 'No projects yet.'}</div>`;
        return;
      }
      list.innerHTML = projects.map((p) => `
        <div class="p-3 rounded-2xl bg-slate-950/50 border border-slate-800 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-12 h-12 rounded-xl overflow-hidden bg-slate-900 border border-slate-700/60 shrink-0 flex items-center justify-center">
              ${p.image ? `<img src="${esc(p.image)}" alt="" class="w-full h-full object-cover" />` : `<i data-lucide="globe" class="w-5 h-5 gold-text"></i>`}
            </div>
            <div class="min-w-0">
              <div class="font-semibold text-sm truncate">${esc(lang === 'en' && p.titleEn ? p.titleEn : p.title)}</div>
              <div class="text-[11px] font-mono text-slate-400 truncate" dir="ltr">${esc(p.url)}</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-dedit="${esc(p.id)}" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200">${lang === 'ar' ? 'تعديل' : 'Edit'}</button>
            <button type="button" data-ddel="${esc(p.id)}" class="px-2.5 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900 text-xs text-rose-300">${lang === 'ar' ? 'حذف' : 'Delete'}</button>
          </div>
        </div>
      `).join('');

      list.querySelectorAll('[data-dedit]').forEach((b) => {
        b.addEventListener('click', () => {
          const item = projects.find((x) => x.id === b.dataset.dedit);
          if (item) openModal(item);
        });
      });
      list.querySelectorAll('[data-ddel]').forEach((b) => {
        b.addEventListener('click', async () => {
          const delId = b.dataset.ddel;
          if (isLiveDb() && sbToken) {
            try { await sbFetch(`/rest/v1/projects?id=eq.${encodeURIComponent(delId)}`, { method: 'DELETE' }); } catch (err) {}
          }
          projects = projects.filter((x) => x.id !== delId);
          saveJSON(PROJECTS_KEY, projects);
          renderProjects();
          renderDashProjects();
          showToast(lang === 'ar' ? 'تم حذف المشروع' : 'Project deleted');
        });
      });
      if (window.lucide) lucide.createIcons();
    }

    function setAdminMode(enabled) {
      isAdmin = enabled;
      const bar = document.getElementById('adminBar');
      const toolbar = document.getElementById('adminToolbar');
      bar.classList.toggle('hidden', !enabled);
      toolbar.classList.toggle('hidden', !enabled);
      toolbar.classList.toggle('flex', enabled);
      if (!enabled) closeAdminDash();
      renderProjects();
    }

    function applyLang(l) {
      lang = l;
      document.documentElement.lang = l;
      document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
      document.getElementById('langBtn').textContent = l === 'ar' ? 'English' : 'العربية';
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const k = el.getAttribute('data-i18n');
        if (i18n[l][k]) el.textContent = i18n[l][k];
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const k = el.getAttribute('data-i18n-placeholder');
        if (i18n[l][k]) el.placeholder = i18n[l][k];
      });
      renderProjects();
    }

    document.getElementById('langBtn').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
    document.getElementById('themeBtn').addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      document.getElementById('themeIcon').setAttribute('data-lucide', isDark ? 'sun' : 'moon');
      if (window.lucide) lucide.createIcons();
    });

    function esc(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function renderProjects() {
      const grid = document.getElementById('projectsGrid');
      const q = document.getElementById('searchInput').value.trim().toLowerCase();
      const filtered = projects.filter((p) => {
        const matchCat = activeCat === 'all' || p.category === activeCat;
        const title = (lang === 'en' && p.titleEn ? p.titleEn : p.title).toLowerCase();
        const desc = (lang === 'en' && p.descEn ? p.descEn : p.desc).toLowerCase();
        const tags = (p.tags || []).join(' ').toLowerCase();
        return matchCat && (!q || title.includes(q) || desc.includes(q) || tags.includes(q));
      });

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="col-span-full surface-card rounded-3xl p-10 text-center">
            <p class="text-sm text-slate-400">${lang === 'ar' ? 'لا توجد مشاريع مطابقة حالياً.' : 'No matching projects yet.'}</p>
          </div>`;
        return;
      }

      grid.innerHTML = filtered.map((p) => {
        const title = esc(lang === 'en' && p.titleEn ? p.titleEn : p.title);
        const desc = esc(lang === 'en' && p.descEn ? p.descEn : p.desc);
        const tags = (p.tags || []).map((t) => `<span class="px-2.5 py-0.5 rounded-lg gold-soft gold-text text-[11px] font-mono">${esc(t)}</span>`).join('');
        const adminActions = isAdmin ? `
          <div class="flex items-center gap-1.5">
            <button type="button" data-edit="${esc(p.id)}" class="p-1.5 rounded-lg bg-slate-950/70 text-slate-300 hover:text-amber-400" title="Edit">
              <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
            </button>
            <button type="button" data-del="${esc(p.id)}" class="p-1.5 rounded-lg bg-slate-950/70 text-rose-400 hover:bg-rose-950" title="Delete">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>` : '';

        const previewMarkup = p.image ? `
          <div class="rounded-t-xl overflow-hidden border border-b-0 border-slate-700/70 bg-slate-950 h-32">
            <img src="${esc(p.image)}" alt="${title}" class="w-full h-full object-cover" />
          </div>` : `
          <div class="flex items-end gap-3">
            <div class="flex-1 rounded-t-xl border border-b-0 border-slate-700/70 bg-slate-950 p-3">
              <div class="flex items-center gap-1 mb-2">
                <span class="w-2 h-2 rounded-full bg-rose-400/70"></span>
                <span class="w-2 h-2 rounded-full bg-amber-400/70"></span>
                <span class="w-2 h-2 rounded-full bg-emerald-400/70"></span>
              </div>
              <div class="h-2.5 w-2/3 rounded gold-bg opacity-70 mb-2"></div>
              <div class="h-2 w-full rounded bg-slate-800 mb-1.5"></div>
              <div class="h-2 w-4/5 rounded bg-slate-800"></div>
            </div>
            <div class="w-16 rounded-t-xl border border-b-0 border-slate-700/70 bg-slate-950 p-2 hidden sm:block">
              <div class="h-1.5 w-6 mx-auto rounded bg-slate-700 mb-2"></div>
              <div class="h-2 w-full rounded gold-bg opacity-70 mb-1.5"></div>
              <div class="h-1.5 w-full rounded bg-slate-800 mb-1"></div>
              <div class="h-1.5 w-3/4 rounded bg-slate-800"></div>
            </div>
          </div>`;

        return `
          <article class="surface-card rounded-2xl overflow-hidden flex flex-col">
            <div class="p-5 pb-0 bg-slate-900/60 border-b border-slate-700/40 relative">
              <div class="flex items-center justify-between mb-3">
                <span class="text-[11px] font-mono gold-text uppercase tracking-wider">${esc(p.category)}</span>
                ${adminActions}
              </div>
              ${previewMarkup}
            </div>

            <div class="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 class="font-bold text-lg mb-1.5">${title}</h3>
                <p class="text-xs sm:text-sm text-slate-400 leading-relaxed mb-3">${desc}</p>
                <div class="flex flex-wrap gap-1.5">${tags}</div>
              </div>
              <div class="pt-3 border-t border-slate-700/40">
                <a href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 rounded-xl gold-soft border gold-border gold-text text-xs font-semibold inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all">
                  <span>${lang === 'ar' ? 'فتح المشروع' : 'Open the project'}</span>
                  <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                </a>
              </div>
            </div>
          </article>
        `;
      }).join('');

      if (isAdmin) {
        grid.querySelectorAll('[data-edit]').forEach((b) => {
          b.addEventListener('click', () => {
            const item = projects.find((x) => x.id === b.dataset.edit);
            if (item) openModal(item);
          });
        });
        grid.querySelectorAll('[data-del]').forEach((b) => {
          b.addEventListener('click', async () => {
            const delId = b.dataset.del;
            if (isLiveDb() && sbToken) {
              try {
                await sbFetch(`/rest/v1/projects?id=eq.${encodeURIComponent(delId)}`, { method: 'DELETE' });
              } catch (err) {
                showToast(lang === 'ar' ? 'تعذر الحذف من قاعدة البيانات' : 'Database delete failed');
                return;
              }
            }
            projects = projects.filter((x) => x.id !== delId);
            saveJSON(PROJECTS_KEY, projects);
            renderProjects();
            showToast(lang === 'ar' ? 'تم حذف المشروع' : 'Project deleted');
          });
        });
      }

      if (window.lucide) lucide.createIcons();
    }

    document.querySelectorAll('.cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        document.querySelectorAll('.cat-btn').forEach((b) => {
          const active = b.dataset.cat === activeCat;
          b.classList.toggle('gold-btn', active);
          b.classList.toggle('surface-card', !active);
        });
        renderProjects();
      });
    });
    document.getElementById('searchInput').addEventListener('input', renderProjects);

    // Admin Settings Form
    document.getElementById('adminSettingsForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      siteSettings.whatsapp = document.getElementById('adminWaInput').value.replace(/\D/g, '') || '201158454153';
      siteSettings.email = document.getElementById('adminEmailInput').value.trim() || 'ahmed.atallah.ib@gmail.com';
      const newPin = document.getElementById('adminPinInput').value.trim();
      if (newPin) siteSettings.pin = newPin;
      saveJSON(SETTINGS_KEY, siteSettings);
      applyContactSettings();
      if (isLiveDb() && sbToken) {
        try {
          await sbFetch('/rest/v1/site_settings?id=eq.1', {
            method: 'PATCH',
            body: JSON.stringify({ whatsapp: siteSettings.whatsapp, email: siteSettings.email })
          });
        } catch (err) {
          showToast(lang === 'ar' ? 'تعذر الحفظ في قاعدة البيانات' : 'Database save failed');
          return;
        }
      }
      showToast(lang === 'ar' ? 'تم تحديث بيانات الواتساب والإيميل!' : 'Contact settings updated!');
    });

    document.getElementById('exitAdminBtn').addEventListener('click', () => {
      setAdminMode(false);
      showToast(lang === 'ar' ? 'تم الخروج من وضع التحكم' : 'Exited admin mode');
    });

    // Modal CRUD
    const modal = document.getElementById('projModal');
    function openModal(item = null) {
      document.getElementById('modalTitle').textContent = item ? i18n[lang].modalEdit : i18n[lang].modalAdd;
      document.getElementById('pId').value = item ? item.id : '';
      document.getElementById('pTitle').value = item ? (lang === 'en' && item.titleEn ? item.titleEn : item.title) : '';
      document.getElementById('pCat').value = item ? item.category : 'Custom';
      document.getElementById('pUrl').value = item ? item.url : '';
      const imgVal = item ? (item.image || '') : '';
      document.getElementById('pImg').value = imgVal;
      updateImgPreview(imgVal);
      document.getElementById('pTags').value = item ? (item.tags || []).join(', ') : '';
      document.getElementById('pDesc').value = item ? (lang === 'en' && item.descEn ? item.descEn : item.desc) : '';
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
    function closeModal() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    document.getElementById('addProjBtn').addEventListener('click', () => openModal());
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    document.getElementById('cancelModalBtn').addEventListener('click', closeModal);

    document.getElementById('projForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('pId').value;
      const entry = {
        id: id || 'proj-' + Date.now(),
        title: document.getElementById('pTitle').value.trim(),
        category: document.getElementById('pCat').value,
        url: safeUrl(document.getElementById('pUrl').value),
        image: document.getElementById('pImg').value.trim(),
        tags: document.getElementById('pTags').value.split(',').map((s) => s.trim()).filter(Boolean),
        desc: document.getElementById('pDesc').value.trim()
      };
      if (isLiveDb() && sbToken) {
        try {
          if (id) {
            await sbFetch(`/rest/v1/projects?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(entry) });
          } else {
            await sbFetch('/rest/v1/projects', { method: 'POST', body: JSON.stringify(entry) });
          }
        } catch (err) {
          showToast(lang === 'ar' ? 'تعذر حفظ المشروع في قاعدة البيانات' : 'Failed to save to database');
          return;
        }
      }
      if (id) {
        const idx = projects.findIndex((p) => p.id === id);
        if (idx !== -1) projects[idx] = entry;
      } else {
        projects.unshift(entry);
      }
      saveJSON(PROJECTS_KEY, projects);
      renderProjects();
      renderDashProjects();
      closeModal();
      showToast(lang === 'ar' ? 'تم حفظ المشروع بنجاح!' : 'Project saved!');
    });

    document.getElementById('exportBtn').addEventListener('click', () => {
      const payload = { settings: siteSettings, projects };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const u = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = u;
      a.download = 'ahmed-atallah-config.json';
      a.click();
      URL.revokeObjectURL(u);
      showToast(lang === 'ar' ? 'تم تصدير الإعدادات والمشاريع' : 'Config & projects exported');
    });

    document.getElementById('importInput').addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const data = JSON.parse(r.result);
          if (Array.isArray(data)) {
            projects = data;
          } else if (data && Array.isArray(data.projects)) {
            projects = data.projects;
            if (data.settings) {
              siteSettings = { ...defaultSettings, ...data.settings };
              saveJSON(SETTINGS_KEY, siteSettings);
              applyContactSettings();
            }
          }
          saveJSON(PROJECTS_KEY, projects);
          renderProjects();
          showToast(lang === 'ar' ? 'تم استيراد البيانات بنجاح!' : 'Data imported!');
        } catch (err) {
          showToast(lang === 'ar' ? 'ملف غير صالح' : 'Invalid JSON file');
        }
      };
      r.readAsText(f);
      e.target.value = '';
    });

    document.getElementById('copyEmailBtn').addEventListener('click', () => {
      copyVal(siteSettings.email || 'ahmed.atallah.ib@gmail.com', lang === 'ar' ? 'تم نسخ الإيميل!' : 'Email copied!');
    });

    document.getElementById('waForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      const type = document.getElementById('cType').value;
      const msg = document.getElementById('cMsg').value.trim();
      const cleanWa = String(siteSettings.whatsapp || '').replace(/\D/g, '') || '201158454153';
      const full = `مرحباً أستاذ أحمد،\nالاسم: ${name}\nنوع المشروع: ${type}\nالتفاصيل: ${msg}`;
      window.open(`https://wa.me/${cleanWa}?text=${encodeURIComponent(full)}`, '_blank', 'noopener,noreferrer');
      showToast(lang === 'ar' ? 'جاري فتح واتساب...' : 'Opening WhatsApp...');
    });

    // PIN-gated Admin Access (Ctrl+Shift+A or ?admin=1 / #admin — no accidental footer clicks)
    const pinModal = document.getElementById('pinModal');
    function openPinModal() {
      const emailField = document.getElementById('adminLoginEmail');
      const pinField = document.getElementById('pinInput');
      emailField.classList.toggle('hidden', !isLiveDb());
      emailField.required = isLiveDb();
      pinField.placeholder = isLiveDb() ? 'Supabase Password' : '••••';
      pinField.value = '';
      pinModal.classList.remove('hidden');
      pinModal.classList.add('flex');
      (isLiveDb() ? emailField : pinField).focus();
    }
    function closePinModal() {
      pinModal.classList.add('hidden');
      pinModal.classList.remove('flex');
    }
    document.getElementById('closePinBtn').addEventListener('click', closePinModal);
    document.getElementById('cancelPinBtn').addEventListener('click', closePinModal);

    document.getElementById('pinForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const entered = document.getElementById('pinInput').value.trim();
      if (isLiveDb()) {
        const email = document.getElementById('adminLoginEmail').value.trim();
        try {
          const auth = await sbFetch('/auth/v1/token?grant_type=password', {
            method: 'POST',
            body: JSON.stringify({ email, password: entered })
          });
          sbToken = auth.access_token;
          closePinModal();
          setAdminMode(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          showToast(lang === 'ar' ? 'تم تسجيل الدخول وتفعيل التحديث المباشر' : 'Signed in — live sync active');
        } catch (err) {
          showToast(lang === 'ar' ? 'بيانات الدخول غير صحيحة' : 'Invalid admin credentials');
        }
        return;
      }
      const expected = siteSettings.pin || '2026';
      if (entered === expected) {
        closePinModal();
        setAdminMode(true);
        openAdminDash();
        showToast(lang === 'ar' ? 'تم فتح لوحة التحكم' : 'Admin mode unlocked');
      } else {
        showToast(lang === 'ar' ? 'الرمز السري غير صحيح' : 'Incorrect passcode');
      }
    });


    function updateImgPreview(val) {
      const wrap = document.getElementById('pImgPreviewWrap');
      const img = document.getElementById('pImgPreview');
      if (val) { img.src = val; wrap.classList.remove('hidden'); }
      else { img.src = ''; wrap.classList.add('hidden'); }
    }
    document.getElementById('pImg').addEventListener('input', (e) => updateImgPreview(e.target.value.trim()));
    document.getElementById('clearImgBtn').addEventListener('click', () => {
      document.getElementById('pImg').value = '';
      updateImgPreview('');
    });
    document.getElementById('pImgFile').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 900;
          const scale = Math.min(1, maxW / img.width);
          const c = document.createElement('canvas');
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          const dataUrl = c.toDataURL('image/jpeg', 0.82);
          document.getElementById('pImg').value = dataUrl;
          updateImgPreview(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });

    document.getElementById('dashExportJsonBtn').addEventListener('click', () => {
      document.getElementById('exportBtn').click();
    });
    document.getElementById('dashImportJsonInput').addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const data = JSON.parse(r.result);
          if (Array.isArray(data)) projects = data;
          else if (data && Array.isArray(data.projects)) {
            projects = data.projects;
            if (data.settings) { siteSettings = { ...defaultSettings, ...data.settings }; saveJSON(SETTINGS_KEY, siteSettings); applyContactSettings(); }
          }
          saveJSON(PROJECTS_KEY, projects);
          renderProjects();
          renderDashProjects();
          showToast(lang === 'ar' ? 'تم استيراد البيانات بنجاح!' : 'Data imported!');
        } catch (err) { showToast(lang === 'ar' ? 'ملف غير صالح' : 'Invalid JSON file'); }
      };
      r.readAsText(f);
      e.target.value = '';
    });

    document.getElementById('downloadUpdatedHtmlBtn').addEventListener('click', () => {
      const wasAdmin = isAdmin;
      setAdminMode(false);
      closeModal();
      closePinModal();
      let html = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
      const newSettingsStr = '/* __SETTINGS_START__ */\n    const defaultSettings = ' + JSON.stringify(siteSettings, null, 6) + ';\n    /* __SETTINGS_END__ */';
      const newProjectsStr = '/* __PROJECTS_START__ */\n    const initialProjects = ' + JSON.stringify(projects, null, 6) + ';\n    /* __PROJECTS_END__ */';
      html = html.replace(/\/\* __SETTINGS_START__ \*\/[\s\S]*?\/\* __SETTINGS_END__ \*\//, newSettingsStr);
      html = html.replace(/\/\* __PROJECTS_START__ \*\/[\s\S]*?\/\* __PROJECTS_END__ \*\//, newProjectsStr);
      const blob = new Blob([html], { type: 'text/html' });
      const u = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = u;
      a.download = 'index.html';
      a.click();
      URL.revokeObjectURL(u);
      if (wasAdmin) { setAdminMode(true); openAdminDash(); }
      showToast(lang === 'ar' ? 'تم تحميل index.html محدّث وجاهز للرفع!' : 'Updated index.html downloaded!');
    });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (isAdmin) {
          setAdminMode(false);
          showToast(lang === 'ar' ? 'تم إغلاق لوحة التحكم' : 'Exited admin mode');
        } else {
          openPinModal();
        }
      }
      if (e.key === 'Escape') { closeModal(); closePinModal(); }
    });

    window.addEventListener('load', () => {
      if (window.lucide) lucide.createIcons();
      applyContactSettings();
      setAdminMode(false);
      loadFromSupabase();
      if (window.location.search.includes('admin=1') || window.location.hash === '#admin') {
        openPinModal();
      }
    });
