/**
 * The three products of the IranExpedia group.
 *
 * Every claim here is taken from the product itself (iran-room.ir, exsora.ir,
 * bidar-app.ir) — prices, limits and channel names. Keep it that way: when a
 * product changes its plan, change it here and nowhere else.
 *
 * `bidar` is listed for the homepage grid but keeps its own dedicated page
 * (src/pages/bidar.mjs + src/data/bidar.mjs), so it carries `ownPage: true`.
 */

export const products = [
  {
    key: 'iranroom',
    route: 'iranroom',
    name: { fa: 'ایران‌روم', en: 'IranRoom' },
    domain: 'iran-room.ir',
    url: 'https://iran-room.ir',
    category: { fa: 'کلاس آنلاین', en: 'Online classroom' },
    audience: { fa: 'معلم‌ها، اساتید و آموزشگاه‌ها', en: 'Teachers, lecturers and institutes' },
    pitch: {
      fa: 'کلاس زنده با اینترنت ملی: تصویر و صدا حتی وقتی اینترنت بین‌الملل قطع است جلو می‌رود، شاگردان با پیامک وارد می‌شوند و شهریه همان‌جا گرفته می‌شود.',
      en: 'A live class that runs on Iran’s national internet — audio and video keep flowing even when international access is down, students sign in by SMS and tuition is collected in the same place.',
    },
    hero: {
      eyebrow: { fa: 'محصول ایران اکسپدیا · آموزش آنلاین', en: 'An IranExpedia product · Online teaching' },
      title: { fa: 'کلاس آنلاین شما، با شاگردان خودتان', en: 'Your online class, with your own students' },
      lead: {
        fa: 'از ساخت درس تا برگزاری جلسه، تکلیف، گواهی‌نامه و دریافت شهریه — همه در یک بستر فارسی که روی اینترنت ملی کار می‌کند.',
        en: 'From building a course to running the session, homework, certificates and tuition — all in one Persian platform that runs on the national internet.',
      },
      bullets: {
        fa: [
          'ورود با پیامک، بدون رمز عبور',
          'پینگ پایین و نیم‌بها ترافیک داخلی',
          'در قطعی اینترنت بین‌الملل هم کلاس برقرار است',
          'پشتیبانی و رابط کاملاً فارسی',
        ],
        en: [
          'SMS sign-in, no passwords to manage',
          'Low ping and half-price internal traffic',
          'The class keeps running when international access is down',
          'Fully Persian interface and support',
        ],
      },
    },
    features: [
      {
        icon: 'presence',
        title: { fa: 'اینترنت ملی، پینگ پایین', en: 'National internet, low latency' },
        text: {
          fa: 'سرورها داخل ایران‌اند؛ تصویر و صدا بدون تأخیر آزاردهنده جریان دارد و ترافیک شاگردان نیم‌بهاست.',
          en: 'The servers are inside Iran, so audio and video stay in sync and your students’ traffic costs half price.',
        },
      },
      {
        icon: 'content',
        title: { fa: 'تخته‌ی مشترک و ویدئو', en: 'Shared whiteboard and video' },
        text: {
          fa: 'تا ۴ ویدئوی همزمان، نوشتن هم‌زمان روی تخته و ضبط جلسه — همان چیزی که کلاس حضوری را شبیه‌سازی می‌کند.',
          en: 'Up to four simultaneous video feeds, a board everyone writes on and session recording — the parts that make a remote class feel like a real one.',
        },
      },
      {
        icon: 'task',
        title: { fa: 'تکلیف و پیگیری', en: 'Homework and follow-up' },
        text: {
          fa: 'تکلیف بگذارید، تحویل‌ها را همان‌جا ببینید و بفهمید کدام شاگرد عقب مانده است.',
          en: 'Set assignments, collect them in the same place and see who is quietly falling behind.',
        },
      },
      {
        icon: 'ai',
        title: { fa: 'هوش مصنوعی کنار معلم', en: 'AI beside the teacher' },
        text: {
          fa: 'پاسخ به سوال‌های تکراری شاگردان و خلاصه‌سازی جلسه، تا وقت معلم صرف توضیح‌های تکراری نشود.',
          en: 'Recurring student questions get answered and sessions get summarised, so the teacher’s time is not spent repeating the same explanations.',
        },
      },
      {
        icon: 'gauge',
        title: { fa: 'پرداخت شهریه', en: 'Tuition collection' },
        text: {
          fa: 'درگاه پرداخت فعال می‌شود و دریافت‌ها با لیست شاگردان در همان پنل دیده می‌شود.',
          en: 'Turn on the payment gateway and see every collection next to the student list, inside the same panel.',
        },
      },
      {
        icon: 'trust',
        title: { fa: 'گواهی‌نامه', en: 'Certificates' },
        text: {
          fa: 'برای پایان دوره گواهی‌نامه صادر می‌شود؛ بدون کار جداگانه در ورد.',
          en: 'Issue a completion certificate at the end of a course — no separate document work.',
        },
      },
    ],
    flow: [
      {
        title: { fa: 'با پیامک وارد شوید', en: 'Sign in by SMS' },
        text: { fa: 'شماره موبایل، کد یک‌بارمصرف، تمام.', en: 'Mobile number, one-time code, done.' },
      },
      {
        title: { fa: 'شاگردان را دعوت کنید', en: 'Invite your students' },
        text: {
          fa: 'گروه کاربری می‌سازید و مشخص می‌کنید چه کسی به کدام کلاس دسترسی دارد.',
          en: 'Create user groups and decide who has access to which class.',
        },
      },
      {
        title: { fa: 'کلاس را برگزار کنید', en: 'Run the class' },
        text: {
          fa: 'پیش از هر جلسه، پیامک یادآوری برای شاگردان می‌رود؛ شما فقط تدریس می‌کنید.',
          en: 'A reminder SMS goes out before every session; you just teach.',
        },
      },
    ],
    pricing: {
      title: { fa: 'تعرفه‌ها', en: 'Pricing' },
      lead: {
        fa: 'زمان برگزاری کلاس در همه‌ی سرویس‌ها نامحدود است؛ فقط تعداد کاربر همزمان فرق می‌کند. قیمت‌ها به تومان.',
        en: 'Class time is unlimited on every plan; only the concurrent-user limit differs. Prices in Toman.',
      },
      tiers: [
        {
          name: { fa: 'سرویس ۵ کاربر همزمان', en: '5 concurrent users' },
          price: { fa: '۵۵۵٬۰۰۰ تومان / ماه', en: '555,000 Toman / month' },
          items: {
            fa: ['۵ کاربر همزمان', 'زمان کلاس نامحدود', 'تخته، تکلیف و ضبط جلسه'],
            en: ['5 concurrent users', 'Unlimited class time', 'Board, homework and recording'],
          },
        },
        {
          name: { fa: 'سرویس ۳۰ کاربر همزمان', en: '30 concurrent users' },
          price: { fa: '۲٬۰۰۰٬۰۰۰ تومان / ماه', en: '2,000,000 Toman / month' },
          featured: true,
          items: {
            fa: ['۳۰ کاربر همزمان', 'زمان کلاس نامحدود', 'پرداخت شهریه و گواهی‌نامه'],
            en: ['30 concurrent users', 'Unlimited class time', 'Tuition payments and certificates'],
          },
        },
        {
          name: { fa: 'سرویس ۵۰ کاربر همزمان', en: '50 concurrent users' },
          price: { fa: '۲٬۹۹۰٬۰۰۰ تومان / ماه', en: '2,990,000 Toman / month' },
          items: {
            fa: ['۵۰ کاربر همزمان', 'زمان کلاس نامحدود', 'گروه‌بندی و دسترسی‌های جدا'],
            en: ['50 concurrent users', 'Unlimited class time', 'Groups and separate permissions'],
          },
        },
      ],
      note: {
        fa: 'خرید سه‌ماهه، شش‌ماهه و یک‌ساله با تخفیف در پنل ایران‌روم موجود است.',
        en: 'Three, six and twelve-month terms with discounts are available inside the IranRoom panel.',
      },
    },
    faq: [
      {
        q: { fa: 'سرویس‌ها در چه چیزی فرق دارند؟', en: 'What differs between the plans?' },
        a: {
          fa: 'تعداد افرادی که می‌توانند همزمان در کلاس باشند: ۵، ۳۰ یا ۵۰ نفر. زمان برگزاری در همه‌ی سرویس‌ها نامحدود است.',
          en: 'How many people can be in the class at once: 5, 30 or 50. Class time is unlimited on every plan.',
        },
      },
      {
        q: { fa: 'چند ویدئو همزمان پشتیبانی می‌شود؟', en: 'How many video feeds at once?' },
        a: { fa: 'در هر سه سرویس تا ۴ ویدئوی همزمان.', en: 'Up to 4 simultaneous videos on all three plans.' },
      },
      {
        q: { fa: 'نرم‌افزار جانب لازم دارد؟', en: 'Do we need any other software?' },
        a: {
          fa: 'نه. از همان مرورگر وارد می‌شوید؛ اپلیکیشن یا نصب جداگانه لازم نیست.',
          en: 'No. You join from the browser — no app or separate install.',
        },
      },
      {
        q: { fa: 'وقتی اینترنت بین‌الملل قطع شود چه می‌شود؟', en: 'What happens when international internet is cut?' },
        a: {
          fa: 'کلاس برقرار می‌ماند؛ ایران‌روم روی اینترنت ملی کار می‌کند و برای شرکت‌کننده‌های داخل کشور لازم نیست ترافیک بین‌الملل باز باشد.',
          en: 'The class keeps running. IranRoom works over the national internet, so participants inside the country do not need international access.',
        },
      },
      {
        q: { fa: 'شهریه را چطور می‌گیرم؟', en: 'How do I collect tuition?' },
        a: {
          fa: 'بخش پرداخت شهریه را در پنل فعال می‌کنید و دریافت‌ها را همان‌جا می‌بینید.',
          en: 'Enable tuition payment in your panel and track every collection there.',
        },
      },
    ],
  },

  {
    key: 'exsora',
    route: 'exsora',
    name: { fa: 'اکسورا', en: 'Exsora' },
    domain: 'exsora.ir',
    url: 'https://exsora.ir',
    category: { fa: 'فروشگاه اینستاگرام', en: 'Instagram storefront' },
    audience: { fa: 'پیج‌های فروشگاهی و اینفلوئنسرهای فروشنده', en: 'Shop pages and selling creators' },
    pitch: {
      fa: 'پیج اینستاگرام را به فروشگاه واقعی تبدیل می‌کند: هر پست یک محصول، پرداخت آنلاین روی آدرس برند شما، و دایرکت‌ها با ورک‌فلو.',
      en: 'Turns an Instagram page into a real shop: every post becomes a product, payment happens online on your own brand address, and Direct runs on workflows.',
    },
    hero: {
      eyebrow: { fa: 'محصول ایران اکسپدیا · تجارت اینستاگرام', en: 'An IranExpedia product · Instagram commerce' },
      title: { fa: 'پیج اینستاگرام خود را به فروشگاه اینترنتی تبدیل کنید', en: 'Turn your Instagram page into an online store' },
      lead: {
        fa: 'عکس و کپشن پست‌ها به محصول تبدیل می‌شود، مشتری از درگاه آنلاین پرداخت می‌کند و دیگر خبری از شماره کارت و عکس رسید نیست.',
        en: 'Your posts’ photos and captions become products, the customer pays through an online gateway, and card numbers and receipt screenshots disappear.',
      },
      bullets: {
        fa: [
          'تحلیل رایگان پیج، بدون ثبت‌نام',
          '۳ روز استفاده از تمام امکانات',
          'نصب بدون دانش فنی',
          '۱۴ روز ضمانت بازگشت وجه',
        ],
        en: [
          'Free page analysis, no signup',
          '3 days with every feature unlocked',
          'No technical setup',
          '14-day money-back guarantee',
        ],
      },
    },
    features: [
      {
        icon: 'search',
        title: { fa: 'تحلیل رایگان پیج', en: 'Free page analysis' },
        text: {
          fa: 'آدرس پیج را می‌دهید؛ بیو، پست‌ها، سرعت پاسخ و مسیر خرید بررسی می‌شود و دقیقاً گفته می‌شود کجا مشتری از دست می‌رود.',
          en: 'Give the page address; the bio, posts, reply speed and buying path are read back to you with the exact places where customers drop off.',
        },
      },
      {
        icon: 'content',
        title: { fa: 'واردسازی محصولات', en: 'Product import' },
        text: {
          fa: 'عکس و کپشن هر پست به یک محصول تبدیل می‌شود و فروشگاه روی آدرس اختصاصی برند شما بالا می‌آید؛ فقط قیمت و موجودی را کامل می‌کنید.',
          en: 'Each post’s photo and caption becomes a product and the store goes live on your own brand address — you only complete price and stock.',
        },
      },
      {
        icon: 'gauge',
        title: { fa: 'پرداخت آنلاین', en: 'Online payment' },
        text: {
          fa: 'سفارش با آدرس و مشخصات کامل در پنل ثبت می‌شود، حتی خارج از ساعت پاسخ‌گویی شما.',
          en: 'Orders land in the panel with the full address and details — including outside your working hours.',
        },
      },
      {
        icon: 'automation',
        title: { fa: 'ورک‌فلو دایرکت', en: 'Direct workflows' },
        text: {
          fa: 'با اتصال از API رسمی متا؛ سوال‌های تکراری پاسخ می‌گیرند و سوال‌های حساس به پشتیبان انسانی منتقل می‌شوند.',
          en: 'Connected through the official Meta API: repeated questions get answered, sensitive ones are handed to a human.',
        },
      },
      {
        icon: 'chart',
        title: { fa: 'آمار و تحلیل فروش', en: 'Sales analytics' },
        text: {
          fa: 'هر هفته می‌بینید چند دایرکت به سفارش تبدیل شد و کدام پست بیشترین فروش را آورد.',
          en: 'Every week you see how many Direct messages became orders and which post actually sold.',
        },
      },
      {
        icon: 'inbox',
        title: { fa: 'پنل بعد از فروش', en: 'Post-sale panel' },
        text: {
          fa: 'فروش‌ها، وضعیت ارسال و درخواست مشتریان در یک جا — بدون جست‌وجو بین دایرکت‌ها.',
          en: 'Sales, shipping status and customer requests in one place — no scrolling back through Direct.',
        },
      },
    ],
    flow: [
      {
        title: { fa: 'پیج را بدهید', en: 'Hand over the page' },
        text: {
          fa: 'تحلیل رایگان می‌گویید کجا مشتری از دست می‌رود؛ بدون ثبت‌نام.',
          en: 'The free analysis shows where you are losing customers, before any signup.',
        },
      },
      {
        title: { fa: 'محصول‌ها ساخته می‌شود', en: 'Products are built' },
        text: {
          fa: 'پست‌ها به محصول تبدیل می‌شوند و فروشگاه روی آدرس اختصاصی شما بالا می‌آید.',
          en: 'Posts become products and the store goes live on your own address.',
        },
      },
      {
        title: { fa: 'فروش و پیگیری', en: 'Sell and track' },
        text: {
          fa: 'پرداخت آنلاین، ثبت سفارش، پیگیری ارسال و گزارش هفتگی فروش.',
          en: 'Online payment, order capture, shipping tracking and a weekly sales report.',
        },
      },
    ],
    pricing: {
      title: { fa: 'قیمت‌گذاری', en: 'Pricing' },
      lead: {
        fa: 'اول رایگان امتحان کنید: تحلیل پیج و سه روز تمام امکانات. بعد از آن یک قیمت ماهانه یا سالانه.',
        en: 'Start free: page analysis plus three days of every feature. After that, one monthly or yearly price.',
      },
      tiers: [
        {
          name: { fa: 'شروع', en: 'Trial' },
          price: { fa: '۰ تومان', en: '0 Toman' },
          items: {
            fa: ['تحلیل رایگان پیج', '۳ روز تمام امکانات', 'بدون نیاز به ثبت‌نام'],
            en: ['Free page analysis', '3 days of every feature', 'No signup needed'],
          },
        },
        {
          name: { fa: 'اشتراک ماهانه', en: 'Monthly' },
          price: { fa: '۸۷۰٬۰۰۰ تومان / ماه', en: '870,000 Toman / month' },
          featured: true,
          items: {
            fa: ['همه‌ی امکانات', 'پرداخت آنلاین و پنل سفارش', 'ورک‌فلو دایرکت', '۱۴ روز ضمانت بازگشت وجه'],
            en: ['Every feature', 'Online payment and order panel', 'Direct workflows', '14-day money-back guarantee'],
          },
        },
        {
          name: { fa: 'اشتراک سالانه', en: 'Yearly' },
          price: { fa: '۸٬۷۰۰٬۰۰۰ تومان / سال', en: '8,700,000 Toman / year' },
          items: {
            fa: ['همه‌ی امکانات', '۱۲ ماه به قیمت دو ماه تخفیف', 'پشتیبانی اختصاصی'],
            en: ['Every feature', '12 months with two months off', 'Priority support'],
          },
        },
      ],
      note: {
        fa: 'قیمت‌ها را از خود صفحه‌ی قیمت اکسورا برداشته‌ایم؛ برای تخفیف‌های فصلی همان صفحه را ببینید.',
        en: 'These prices are read from Exsora’s own pricing page; check there for seasonal offers.',
      },
    },
    faq: [
      {
        q: { fa: 'برای ساخت فروشگاه دانش فنی لازم است؟', en: 'Do I need technical skills?' },
        a: {
          fa: 'نه. پست‌ها به محصول تبدیل می‌شوند و شما فقط قیمت و موجودی را کامل می‌کنید؛ نصب جداگانه لازم نیست.',
          en: 'No. Posts are turned into products and you only complete price and stock — nothing to install.',
        },
      },
      {
        q: { fa: 'اکانت اینستاگرامم به خطر می‌افتد؟', en: 'Is my Instagram account at risk?' },
        a: {
          fa: 'اتصال از API رسمی متا انجام می‌شود، نه ربات یا لاگین ساختگی.',
          en: 'The connection uses the official Meta API — not a bot or a fake login.',
        },
      },
      {
        q: { fa: 'اخر خرید مشتری شماره کارت بفرستد؟', en: 'Can the customer still pay by card number?' },
        a: {
          fa: 'مسیر اصلی پرداخت آنلاین است؛ سفارش با آدرس کامل ثبت می‌شود و نیازی به عکس رسید نیست.',
          en: 'The main path is online payment: the order is captured with a full address, so receipt screenshots are not needed.',
        },
      },
      {
        q: { fa: 'اگر راضی نبودم؟', en: 'What if it is not for me?' },
        a: { fa: '۱۴ روز ضمانت بازگشت وجه روی اشتراک.', en: 'There is a 14-day money-back guarantee on the subscription.' },
      },
    ],
  },

  {
    key: 'bidar',
    ownPage: true,
    route: 'bidar',
    name: { fa: 'بیدار', en: 'Bidar' },
    domain: 'bidar-app.ir',
    url: 'https://bidar-app.ir',
    category: { fa: 'CRM چندکاناله', en: 'Multi-channel CRM' },
    audience: { fa: 'تیم‌های فروشی که روزی ده‌ها پیام می‌دهند', en: 'Sales teams answering dozens of messages a day' },
    pitch: {
      fa: 'واتساپ، دیوار و بله در یک صندوق پیام، با تگ خودکار، پیگیری و پاسخ‌های هوش مصنوعی که روی دانش خودتان تنظیم می‌شود.',
      en: 'WhatsApp, Divar and Bale in one inbox, with automatic tags, follow-ups and AI replies grounded in your own knowledge.',
    },
    bullets: {
      fa: [
        'واتساپ، دیوار و بله در یک صندوق پیام',
        'تگ خودکار لید، وظیفه و پیگیری',
        'پاسخ هوش مصنوعی روی دانش خودتان',
      ],
      en: [
        'WhatsApp, Divar and Bale in one inbox',
        'Automatic lead tags, tasks and follow-up',
        'AI replies grounded in your own knowledge',
      ],
    },
  },
];

export const productByRoute = Object.fromEntries(products.map((p) => [p.route, p]));
